var l0=Object.create;var Bh=Object.defineProperty;var c0=Object.getOwnPropertyDescriptor;var u0=Object.getOwnPropertyNames;var h0=Object.getPrototypeOf,f0=Object.prototype.hasOwnProperty;var Et=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var kh=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var d0=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of u0(e))!f0.call(i,r)&&r!==t&&Bh(i,r,{get:()=>e[r],enumerable:!(n=c0(e,r))||n.enumerable});return i};var p0=(i,e,t)=>(t=i!=null?l0(h0(i)):{},d0(e||!i||!i.__esModule?Bh(t,"default",{value:i,enumerable:!0}):t,i));function vc(i){Bo.setAttribute("aria-expanded",i),Bo.textContent=i?"Schlie\xDFen":"Men\xFC",Is.hidden=!i,document.documentElement.classList.toggle("fest",i)}function x0({von:i,nach:e,paletten:t,kg:n}){let r=_c(i,e),s=t*.4,o=t*1.44,a=wn[i][2]!==wn[e][2],l=[],c=n>0?Math.max(1,n/(t*750)):1;if(a){let u=wn[i][2]==="EU"?wn[e][2]:wn[i][2],[f,h,d]=g0[u];l.push({weg:"See",tage:`${f}\u2013${h} Tage`,preis:190+Math.max(o,n/1e3)*d})}else{let u=r*1.24;l.push({weg:"Land",tage:u<450?"1 Tag":u<1e3?"1\u20132 Tage":"2\u20134 Tage",preis:Math.max(110,u*1.62*Math.pow(Math.min(1,s/13.6),.74)*Math.min(1.4,c))})}return r>900&&l.push({weg:"Luft",tage:a?"2\u20135 Tage":"1\u20132 Tage",preis:140+Math.max(n,o*167)*(a?4.1:2.3)}),{wege:l,ldm:s,km:r}}var st,mr,Vh,gc,Bo,Is,m0,Gh,Hh,wn,_c,g0,xc,zo,ui,Wh,Oo,qh=Et(()=>{st=(i,e=document)=>e.querySelector(i),mr=(i,e=document)=>[...e.querySelectorAll(i)],Vh=matchMedia("(prefers-reduced-motion: reduce)").matches,gc=new Intl.NumberFormat("de-DE"),Bo=st(".kopf__knopf"),Is=st(".menue");Bo?.addEventListener("click",()=>vc(Is.hidden));Is?.addEventListener("click",i=>{i.target.closest("a")&&vc(!1)});addEventListener("keydown",i=>{i.key==="Escape"&&Is&&!Is.hidden&&(vc(!1),Bo.focus())});m0=st(".kopf"),Gh=st(".strecke")||st(".modell")||st(".auftakt")||st(".kopfbild"),Hh=()=>m0.classList.toggle("kopf--grund",!Gh||Gh.getBoundingClientRect().bottom<innerHeight-40);addEventListener("scroll",Hh,{passive:!0});Hh();wn={Hamburg:[53.55,9.99,"EU"],Berlin:[52.52,13.4,"EU"],Dortmund:[51.51,7.47,"EU"],Frankfurt:[50.11,8.68,"EU"],Leipzig:[51.34,12.37,"EU"],M\u00FCnchen:[48.14,11.58,"EU"],Stuttgart:[48.78,9.18,"EU"],Lyon:[45.76,4.84,"EU"],Mailand:[45.46,9.19,"EU"],Posen:[52.41,16.93,"EU"],Rotterdam:[51.92,4.48,"EU"],Wien:[48.21,16.37,"EU"],Barcelona:[41.39,2.17,"EU"],Singapur:[1.35,103.82,"Asien"],Schanghai:[31.23,121.47,"Asien"],"New York":[40.71,-74.01,"Amerika"],Santos:[-23.96,-46.33,"Amerika"],Dubai:[25.2,55.27,"Golf"]},_c=(i,e)=>{let t=Math.PI/180,[n,r]=wn[i],[s,o]=wn[e],a=Math.sin((s-n)*t/2)**2+Math.cos(n*t)*Math.cos(s*t)*Math.sin((o-r)*t/2)**2;return 12742*Math.asin(Math.sqrt(a))},g0={Asien:[30,40,118],Amerika:[14,26,96],Golf:[22,32,104]};xc=st(".rechner");if(xc){let s=function(){let o=st("#von").value,a=st("#nach").value,l=+e.value,c=+t.value;if(st("#paletten-wert").textContent=l,st("#gewicht-wert").textContent=`${gc.format(c)} kg`,mr("button",i).forEach((f,h)=>{f.classList.toggle("voll",h<l),f.setAttribute("aria-pressed",h<l)}),st(".ladeplan__mass").textContent=`${gc.format(Math.round(l*.4*10)/10)} von 13,6 Lademetern`,o===a){n.innerHTML='<p class="ergebnis__hinweis">Start und Ziel sind gleich. W\xE4hlen Sie zwei verschiedene Orte.</p>';return}let{wege:u}=x0({von:o,nach:a,paletten:l,kg:c});n.innerHTML=u.map(f=>`<div class="ergebnis__weg"><h3>${f.weg}</h3><p class="ergebnis__preis">${r(f.preis*.88)}\u2013${r(f.preis*1.14)} \u20AC</p><p>${f.tage} Laufzeit</p></div>`).join("")+(c>24e3?'<p class="ergebnis__hinweis">\xDCber 24 t passt die Ladung nicht mehr auf einen Sattelzug. Wir teilen sie auf zwei Fahrzeuge auf.</p>':"")};for(let o of mr("select[data-orte]"))o.innerHTML=Object.keys(wn).map(a=>`<option>${a}</option>`).join(""),o.value=o.dataset.orte;st(".fracht-kurz")?.addEventListener("click",()=>{(innerWidth<=900||innerHeight<500)&&st("#rechner").scrollIntoView({behavior:"smooth"})});let i=st(".ladeplan__flaeche"),e=st("#paletten"),t=st("#gewicht"),n=st(".ergebnis");i.innerHTML=Array.from({length:33},(o,a)=>`<button type="button" aria-label="${a+1} ${a?"Paletten":"Palette"}" data-n="${a+1}"></button>`).join("");let r=o=>gc.format(Math.round(o/10)*10);xc.addEventListener("input",s),i.addEventListener("click",o=>{let a=o.target.closest("button");a&&(e.value=a.dataset.n,+t.value<e.value*120&&(t.value=e.value*350),s())}),xc.addEventListener("submit",o=>{o.preventDefault();let a=st("#mail");if(!a.checkValidity()){a.reportValidity();return}st(".rechner__danke").textContent=`Demo: Hier ginge die Anfrage ${st("#von").value}\u2013${st("#nach").value} mit ${e.value} Paletten an die Disposition. Es wurde nichts gesendet.`}),st(".fracht-kurz")?.addEventListener("submit",o=>{o.preventDefault(),st("#von").value=st("#k-von").value,st("#nach").value=st("#k-nach").value,e.value=Math.max(1,Math.min(33,+st("#k-paletten").value||1)),t.value=e.value*350,s(),st("#rechner").scrollIntoView({behavior:Vh?"auto":"smooth"})}),s()}zo=st(".spur");if(zo){let i={"LM-4711":["Hamburg \u2013 Singapur","See",3,["Abgeholt in Hamburg-Billbrook","Zoll freigegeben","Auf See, Rotes Meer","Ankunft Hafen Singapur","Zugestellt"],"Ankunft in 11 Tagen"],"LM-2033":["Dortmund \u2013 Lyon","Land",4,["Geladen, 5,2 Lademeter","Grenze passiert","Umschlag Mulhouse","In Zustellung","Zugestellt"],"Heute, 14\u201316 Uhr"],"LM-0815":["Frankfurt \u2013 New York","Luft",5,["Abgeholt","Sicherheitskontrolle bestanden","Abflug Frankfurt","Zoll New York","Zugestellt"],"Zugestellt um 09:42 Uhr"]},e=t=>{let n=i[t.trim().toUpperCase()],r=st(".spur__aus",zo);if(!n){r.innerHTML="<p>Diese Nummer kennt die Demo nicht. Probieren Sie LM-4711, LM-2033 oder LM-0815.</p>";return}r.innerHTML=`<p class="spur__weg"><strong>${n[0]}</strong> ${n[1]} \xB7 ${n[4]}</p><ol>${n[3].map((s,o)=>`<li class="${o<n[2]?"fertig":""}${o===n[2]-1?" jetzt":""}">${s}</li>`).join("")}</ol>`};st("form",zo).addEventListener("submit",t=>{t.preventDefault(),e(st("#nummer").value)}),mr("[data-nr]",zo).forEach(t=>t.addEventListener("click",()=>{st("#nummer").value=t.dataset.nr,e(t.dataset.nr)})),e("LM-4711")}ui=st(".bewerbung");if(ui){let i=mr("fieldset",ui),e=st(".bewerbung__uhr"),t=0,n=0,r=s=>{t=s,i.forEach((o,a)=>{o.hidden=a!==s}),st(".bewerbung__stand").textContent=`Frage ${s+1} von ${i.length}`};ui.addEventListener("change",s=>{if(s.target.type==="radio"){if(!n){n=Date.now();let o=setInterval(()=>{let a=Math.min(60,Math.round((Date.now()-n)/1e3));e.textContent=`${a} s`,(a>=60||ui.dataset.fertig)&&clearInterval(o)},1e3)}t<i.length-1&&setTimeout(()=>r(t+1),220)}}),mr("[data-zurueck]",ui).forEach(s=>s.addEventListener("click",()=>r(Math.max(0,t-1)))),ui.addEventListener("submit",s=>{s.preventDefault(),ui.dataset.fertig=1,ui.innerHTML='<p class="bewerbung__fertig">Fertig.</p><p>Demo: Es wurde nichts gesendet. Im echten Betrieb ruft die Disposition am n\xE4chsten Werktag zur\xFCck.</p>',ui.tabIndex=-1,ui.focus()}),r(0)}Wh=new IntersectionObserver(i=>i.forEach(e=>{e.isIntersecting&&(e.target.classList.add("da"),Wh.unobserve(e.target))}),{threshold:.3});mr(".balken").forEach(i=>Wh.observe(i));Oo=mr(".stimme");if(Oo.length){let i=0,e=t=>{i=(t+Oo.length)%Oo.length,Oo.forEach((n,r)=>{n.classList.toggle("an",r===i),n.inert=r!==i})};st('[data-stimme="1"]').onclick=()=>e(i+1),st('[data-stimme="-1"]').onclick=()=>e(i-1),e(0),Vh||setInterval(()=>{st(".stimmen").matches(":hover,:focus-within")||e(i+1)},7e3)}});var Zh=kh(()=>{qh();var Vt=(i,e=document)=>e.querySelector(i),Xh=(i,e=document)=>[...e.querySelectorAll(i)],Ps=(i,e=0)=>new Intl.NumberFormat("de-DE",{maximumFractionDigits:e}).format(i),$h=i=>Ps(Math.round(i/10)*10),v0={Asien:[30,40,118],Amerika:[14,26,96],Golf:[22,32,104]},_0=[["Sattelauflieger",240,260,1350],["Container, Standard",229,223,1195],["Container, High Cube",229,253,1195],["Passagierflugzeug, Unterdeck",240,158,310],["Frachtflugzeug, Hauptdeck",240,290,600]],y0={Kiste:[120,80,100,350],Maschine:[280,180,210,4200],Ersatzteil:[60,40,40,35],Anlagenteil:[520,220,240,6800]},yc=Vt(".mass");if(yc){let t=function(o,a,l,c,u){let f=_c(o,a),h=wn[o][2]!==wn[a][2],d={};if(h){let[p,m,x]=v0[wn[o][2]==="EU"?wn[a][2]:wn[o][2]];d.See={tage:`${p}\u2013${m} Tage`,preis:190+Math.max(l,c/1e3,1)*x,zaehlt:Math.max(c,l*1e3),grund:l*1e3>c?"das Volumen":"das Gewicht"}}else{let p=f*1.24,m=u*1750;d.Land={tage:p<450?"1 Tag":p<1e3?"1\u20132 Tage":"2\u20134 Tage",preis:Math.max(95,p*1.62*Math.min(1,Math.max(m,c)/23800)**.74),zaehlt:Math.max(c,m),grund:m>c?"die Fl\xE4che":"das Gewicht"}}return f>900&&(d.Luft={tage:h?"2\u20135 Tage":"1\u20132 Tage",preis:140+Math.max(c,l*167)*(h?4.1:2.3),zaehlt:Math.max(c,l*167),grund:l*167>c?"das Volumen":"das Gewicht"}),d},n=function(o,a,l,[,c,u,f]){let h=Math.min(o,a),d=Math.max(o,a);return l>u?`${l-u} cm zu hoch`:h>c?`${h-c} cm zu breit`:d>f?`${d-f} cm zu lang`:""},r=function(){let[o,a,l,c]=["l","b","h","kg"].map(i),u=Vt("#m-von").value,f=Vt("#m-nach").value,h=o*a*l/1e6,d=o*a/24e3;Vt("#m-l-wert").textContent=`${o} cm`,Vt("#m-b-wert").textContent=`${a} cm`,Vt("#m-h-wert").textContent=`${l} cm`,Vt("#m-kg-wert").textContent=`${Ps(c)} kg`,e.style.setProperty("--l",o),e.style.setProperty("--b",a),e.style.setProperty("--h",l),e.style.setProperty("--mass",Math.min(1,300/Math.max(o*.8+a*.62,l*1.25,180))),Vt(".koerper__daten").textContent=`${Ps(h,2)} m\xB3 \xB7 ${Ps(d,2)} Lademeter \xB7 Platz von ${Math.max(1,Math.ceil(d/.4-.01))} ${d<=.404?"Europalette":"Europaletten"}`,Vt(".passt").innerHTML=_0.map(p=>{let m=n(o,a,l,p);return`<li class="${m?"nein":"ja"}"><span>${p[0]}</span><b>${m||"passt"}</b></li>`}).join(""),Vt(".strecken").innerHTML=u===f?"<p>Start und Ziel sind gleich. W\xE4hlen Sie zwei verschiedene Orte.</p>":Object.entries(t(u,f,h,c,d)).map(([p,m])=>`<div><h3>${p}</h3><p class="strecken__preis">${$h(m.preis*.88)}\u2013${$h(m.preis*1.14)} \u20AC</p><p>${m.tage}</p><p class="klein">Berechnet werden ${Ps(Math.round(m.zaehlt))} kg, hier z\xE4hlt ${m.grund}.</p></div>`).join("")};for(let o of Xh("select[data-orte]"))o.innerHTML=Object.keys(wn).map(a=>`<option>${a}</option>`).join(""),o.value=o.dataset.orte;let i=o=>+Vt(`#m-${o}`).value,e=Vt(".koerper"),s=o=>{y0[o].forEach((a,l)=>{Vt(`#m-${["l","b","h","kg"][l]}`).value=a}),r()};yc.addEventListener("input",r),Xh("[data-kiste]").forEach(o=>o.addEventListener("click",()=>s(o.dataset.kiste))),yc.addEventListener("submit",o=>{o.preventDefault();let a=Vt("#m-mail");if(!a.checkValidity()){a.reportValidity();return}Vt(".mass__danke").textContent="Demo: Hier ginge die Anfrage an die Disposition. Es wurde nichts gesendet."}),Vt(".zettel")?.addEventListener("submit",o=>{o.preventDefault(),Vt("#m-von").value=Vt("#z-von").value,Vt("#m-nach").value=Vt("#z-nach").value,s(Vt("#z-art").value),Vt("#kiste").scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}),r()}});function b0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function S0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Gs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sd(){let i=Gs("canvas");return i.style.display="block",i}function Tu(...i){let e="THREE."+i.shift();ts?ts("log",e,...i):console.log(e,...i)}function od(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ye(...i){i=od(i);let e="THREE."+i.shift();if(ts)ts("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function $e(...i){i=od(i);let e="THREE."+i.shift();if(ts)ts("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function pi(...i){let e=i.join(" ");e in Yh||(Yh[e]=!0,Ye(...i))}function ad(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function lo(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[t&63|128]+pn[t>>8&255]+"-"+pn[t>>16&255]+pn[t>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function ct(i,e,t){return Math.max(e,Math.min(t,i))}function w0(i,e){return(i%e+e)%e}function Mc(i,e,t){return(1-t)*i+t*e}function Pl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Eu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function A0(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Eu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function T0(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Eu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}function E0(){let i={enabled:!0,workingColorSpace:Bs,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===xt&&(r.r=Fi(r.r),r.g=Fi(r.g),r.b=Fi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xt&&(r.r=Qr(r.r),r.g=Qr(r.g),r.b=Qr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Vi?ks:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Bs]:{primaries:e,whitePoint:n,transfer:ks,toXYZ:Jh,fromXYZ:Qh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Kt},outputColorSpaceConfig:{drawingBufferColorSpace:Kt}},[Kt]:{primaries:e,whitePoint:n,transfer:xt,toXYZ:Jh,fromXYZ:Qh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Kt}}}),i}function Fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Ac(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ta.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}function Ic(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function Oc(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){vr.fromArray(i,s);let a=r.x*Math.abs(vr.x)+r.y*Math.abs(vr.y)+r.z*Math.abs(vr.z),l=e.dot(vr),c=t.dot(vr),u=n.dot(vr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}function W0(i,e,t,n,r,s,o,a){let l;if(e.side===Ht?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===qn,a),l===null)return null;ra.copy(a),ra.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ra);return c<t.near||c>t.far?null:{distance:c,point:ra.clone(),object:i}}function sa(i,e,t,n,r,s,o,a,l,c){i.getVertexAttribute("position",a,Jo),i.getVertexAttribute("position",l,Qo),i.getVertexAttribute("position",c,jo);let u=W0(i,e,t,n,Jo,Qo,jo,df);if(u){let f=new B;Xs.getBarycoord(df,Jo,Qo,jo,f),r&&(i.getVertexAttribute("uv",a,ea),i.getVertexAttribute("uv",l,ta),i.getVertexAttribute("uv",c,na),u.uv=new ke().addScaledVector(ea,f.x).addScaledVector(ta,f.y).addScaledVector(na,f.z)),s&&(i.getVertexAttribute("uv1",a,ea),i.getVertexAttribute("uv1",l,ta),i.getVertexAttribute("uv1",c,na),u.uv1=new ke().addScaledVector(ea,f.x).addScaledVector(ta,f.y).addScaledVector(na,f.z)),o&&(i.getVertexAttribute("normal",a,uf),i.getVertexAttribute("normal",l,hf),i.getVertexAttribute("normal",c,ff),u.normal=new B().addScaledVector(uf,f.x).addScaledVector(hf,f.y).addScaledVector(ff,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new B,materialIndex:0};Xs.getNormal(Jo,Qo,jo,h.normal),u.face=h,u.barycoord=f}return u}function vf(i,e,t,n,r,s,o){let a=Yc.distanceSqToPoint(i);if(a<t){let l=new B;Yc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function Er(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(_f(r))r.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(_f(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function vn(i){let e={};for(let t=0;t<i.length;t++){let n=Er(i[t]);for(let r in n)e[r]=n[r]}return e}function _f(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function $0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ru(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}function Yr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ua(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function hd(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function K0(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function J0(i,e,t,n,r){let s=(i-e)/(r-e);for(let o=0;o<8;o++){let a=hd(s,e,t,n,r)-i;if(Math.abs(a)<1e-10)break;let l=K0(s,e,t,n,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}function yf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function bf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}function Pu(i,e,t,n){let r=om(n);switch(t){case _u:return i*e;case Ka:return i*e/r.components*r.byteLength;case Ja:return i*e/r.components*r.byteLength;case cr:return i*e*2/r.components*r.byteLength;case Qa:return i*e*2/r.components*r.byteLength;case yu:return i*e*3/r.components*r.byteLength;case xn:return i*e*4/r.components*r.byteLength;case ja:return i*e*4/r.components*r.byteLength;case no:case io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ro:case so:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tl:case il:return Math.max(i,16)*Math.max(e,8)/4;case el:case nl:return Math.max(i,8)*Math.max(e,8)/2;case rl:case sl:case al:case ll:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ol:case oo:case cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case fl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case dl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case pl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ml:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case gl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case xl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case vl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case _l:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case yl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case bl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ml:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Sl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case wl:case Al:case Tl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case El:case Rl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ao:case Cl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function om(i){switch(i){case zt:case mu:return{byteLength:1,components:1};case fs:case gu:case Xt:return{byteLength:2,components:1};case Za:case Ya:return{byteLength:2,components:4};case ii:case $a:case En:return{byteLength:4,components:1};case xu:case vu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var Tf,jc,Ef,wr,Rf,us,qn,Ht,It,ni,hs,eu,tu,nu,Cf,Ar,If,Pf,Lf,Df,Nf,Ff,Uf,zf,iu,ru,Of,Bf,kf,Gf,Vf,Hf,Wf,qf,Xf,ga,xa,va,jr,_a,ya,ba,Ma,su,$f,Zf,Xn,ou,au,lu,cu,uu,hu,fu,du,Gi,lr,eo,to,Hn,di,Sa,Ft,Xa,pu,Rt,Yf,gn,zt,mu,gu,fs,$a,ii,En,Xt,Za,Ya,Tr,xu,vu,_u,yu,xn,mi,yi,Ka,Ja,cr,Qa,ja,no,io,ro,so,el,tl,nl,il,rl,sl,ol,al,ll,oo,cl,ul,hl,fl,dl,pl,ml,gl,xl,vl,_l,yl,bl,Ml,Sl,wl,Al,Tl,El,Rl,ao,Cl,Os,wa,pa,qc,Xc,$c,Zc,Kf,Il,Jf,Vi,Kt,Bs,ks,xt,ma,Qf,jf,ed,td,bu,nd,id,Mu,Su,rd,wu,Au,Vn,es,M0,Yh,ts,ld,gi,pn,bc,Aa,ke,an,B,Sc,Kh,Je,wc,Jh,Qh,ut,Or,Ta,R0,ns,C0,Tc,An,rt,Ea,Ct,Vs,Hs,Ws,Ke,Br,Jn,I0,P0,er,ko,Pn,jh,ef,Tn,qs,L0,tf,kr,Ii,Go,Ls,D0,N0,nf,rf,sf,of,F0,Gr,Ec,Rc,Cc,Cn,lt,U0,is,cd,Qn,gr,Oe,mn,Nn,jn,Pi,Pc,Li,Vr,Hr,af,Lc,Dc,Nc,Fc,Uc,zc,Xs,xi,Di,ei,Vo,Wr,qr,Xr,tr,nr,xr,Ds,Ho,Wo,vr,z0,Yt,qo,O0,Ze,rs,ss,Nt,B0,Ns,Bc,Ui,k0,Gn,kc,$r,Ln,Fs,hi,Xo,$o,dt,Gc,G0,V0,Dn,H0,zi,Ni,Vc,Zo,Yo,$s,Ra,lf,_r,Ko,cf,Jo,Qo,jo,uf,hf,ff,ea,ta,na,Hc,ia,df,ra,ft,Oi,vi,Zr,pf,oa,mf,q0,Us,zs,br,yr,X0,aa,rr,gf,Ca,Ia,xf,Yc,la,ca,os,Zs,_i,Fn,Ys,Ks,Wn,ti,Mr,Ut,Bi,as,ud,Z0,Y0,At,Pa,Sr,ls,La,sr,Da,Na,Fa,Ua,Un,or,za,Oa,Ba,Js,ar,ka,Ga,fd,Va,Ha,Wc,Mf,Sf,Wa,ha,fa,fi,Qs,ir,wf,Af,un,ki,Kc,js,Kr,Jr,cs,qa,Cu,Q0,Iu,j0,em,tm,nm,im,rm,sm,da,Jc,Dt,My,Qc,Lu=Et(()=>{Tf=0,jc=1,Ef=2,wr=1,Rf=2,us=3,qn=0,Ht=1,It=2,ni=0,hs=1,eu=2,tu=3,nu=4,Cf=5,Ar=100,If=101,Pf=102,Lf=103,Df=104,Nf=200,Ff=201,Uf=202,zf=203,iu=204,ru=205,Of=206,Bf=207,kf=208,Gf=209,Vf=210,Hf=211,Wf=212,qf=213,Xf=214,ga=0,xa=1,va=2,jr=3,_a=4,ya=5,ba=6,Ma=7,su=0,$f=1,Zf=2,Xn=0,ou=1,au=2,lu=3,cu=4,uu=5,hu=6,fu=7,du=300,Gi=301,lr=302,eo=303,to=304,Hn=1e3,di=1001,Sa=1002,Ft=1003,Xa=1004,pu=1005,Rt=1006,Yf=1007,gn=1008,zt=1009,mu=1010,gu=1011,fs=1012,$a=1013,ii=1014,En=1015,Xt=1016,Za=1017,Ya=1018,Tr=1020,xu=35902,vu=35899,_u=1021,yu=1022,xn=1023,mi=1026,yi=1027,Ka=1028,Ja=1029,cr=1030,Qa=1031,ja=1033,no=33776,io=33777,ro=33778,so=33779,el=35840,tl=35841,nl=35842,il=35843,rl=36196,sl=37492,ol=37496,al=37488,ll=37489,oo=37490,cl=37491,ul=37808,hl=37809,fl=37810,dl=37811,pl=37812,ml=37813,gl=37814,xl=37815,vl=37816,_l=37817,yl=37818,bl=37819,Ml=37820,Sl=37821,wl=36492,Al=36494,Tl=36495,El=36283,Rl=36284,ao=36285,Cl=36286,Os=2300,wa=2301,pa=2302,qc=2303,Xc=2400,$c=2401,Zc=2402,Kf=3200,Il=0,Jf=1,Vi="",Kt="srgb",Bs="srgb-linear",ks="linear",xt="srgb",ma=7680,Qf=519,jf=512,ed=513,td=514,bu=515,nd=516,id=517,Mu=518,Su=519,rd=35044,wu=35048,Au="300 es",Vn=2e3,es=2001;M0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(M0.Float16Array=Float16Array);Yh={},ts=null;ld={[ga]:ga,[va]:ba,[_a]:_a,[jr]:ya,[xa]:xa,[ba]:va,[Ma]:Ma,[ya]:jr},gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bc=Math.PI/180,Aa=180/Math.PI;ke=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},an=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],f=n[r+3],h=s[o+0],d=s[o+1],p=s[o+2],m=s[o+3];if(f!==m||l!==h||c!==d||u!==p){let x=l*h+c*d+u*p+f*m;x<0&&(h=-h,d=-d,p=-p,m=-m,x=-x);let g=1-a;if(x<.9995){let _=Math.acos(x),T=Math.sin(_);g=Math.sin(g*_)/T,a=Math.sin(a*_)/T,l=l*g+h*a,c=c*g+d*a,u=u*g+p*a,f=f*g+m*a}else{l=l*g+h*a,c=c*g+d*a,u=u*g+p*a,f=f*g+m*a;let _=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=_,c*=_,u*=_,f*=_}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],f=s[o],h=s[o+1],d=s[o+2],p=s[o+3];return e[t]=a*p+u*f+l*d-c*h,e[t+1]=l*p+u*h+c*f-a*d,e[t+2]=c*p+u*d+a*h-l*f,e[t+3]=u*p-a*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),f=a(s/2),h=l(n/2),d=l(r/2),p=l(s/2);switch(o){case"XYZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"YZX":this._x=h*u*f+c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f-h*d*p;break;case"XZY":this._x=h*u*f-c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f+h*d*p;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Kh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Kh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),u=2*(a*t-s*r),f=2*(s*n-o*t);return this.x=t+l*c+o*f-a*u,this.y=n+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Sc.copy(this).projectOnVector(e),this.sub(Sc)}reflect(e){return this.sub(Sc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sc=new B,Kh=new an,Je=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],p=n[8],m=r[0],x=r[3],g=r[6],_=r[1],T=r[4],y=r[7],M=r[2],b=r[5],v=r[8];return s[0]=o*m+a*_+l*M,s[3]=o*x+a*T+l*b,s[6]=o*g+a*y+l*v,s[1]=c*m+u*_+f*M,s[4]=c*x+u*T+f*b,s[7]=c*g+u*y+f*v,s[2]=h*m+d*_+p*M,s[5]=h*x+d*T+p*b,s[8]=h*g+d*y+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,h=a*l-u*s,d=c*s-o*l,p=t*f+n*h+r*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=f*m,e[1]=(r*c-u*n)*m,e[2]=(a*n-r*o)*m,e[3]=h*m,e[4]=(u*t-r*l)*m,e[5]=(r*s-a*t)*m,e[6]=d*m,e[7]=(n*l-c*t)*m,e[8]=(o*t-n*s)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return pi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wc.makeScale(e,t)),this}rotate(e){return pi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wc.makeRotation(-e)),this}translate(e,t){return pi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},wc=new Je,Jh=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qh=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ut=E0();Ta=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Or===void 0&&(Or=Gs("canvas")),Or.width=e.width,Or.height=e.height;let r=Or.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Or}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Gs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Fi(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Fi(t[n]/255)*255):t[n]=Fi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},R0=0,ns=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=lo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ac(r[o].image)):s.push(Ac(r[o]))}else s=Ac(r);n.url=s}return t||(e.images[this.uuid]=n),n}};C0=0,Tc=new B,An=class i extends gi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=di,r=di,s=Rt,o=gn,a=xn,l=zt,c=i.DEFAULT_ANISOTROPY,u=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=lo(),this.name="",this.source=new ns(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Tc).x}get height(){return this.source.getSize(Tc).y}get depth(){return this.source.getSize(Tc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==du)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hn:e.x=e.x-Math.floor(e.x);break;case di:e.x=e.x<0?0:1;break;case Sa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hn:e.y=e.y-Math.floor(e.y);break;case di:e.y=e.y<0?0:1;break;case Sa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=du;An.DEFAULT_ANISOTROPY=1;rt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ct(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],p=l[9],m=l[2],x=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-m)<.01&&Math.abs(p-x)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+m)<.1&&Math.abs(p+x)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,y=(d+1)/2,M=(g+1)/2,b=(u+h)/4,v=(f+m)/4,w=(p+x)/4;return T>y&&T>M?T<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(T),r=b/n,s=v/n):y>M?y<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),n=b/r,s=w/r):M<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),n=v/s,r=w/s),this.set(n,r,s,t),this}let _=Math.sqrt((x-p)*(x-p)+(f-m)*(f-m)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(x-p)/_,this.y=(f-m)/_,this.z=(h-u)/_,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ea=class extends gi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new An({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Rt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++){let a=this.textures[s],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new ns(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ct=class extends Ea{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Vs=class extends An{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Hs=class extends An{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Ws=class extends Ct{constructor(e=1,t=1,n=1,r={}){super(e,t,r),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Hs(null,e,t,n),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}},Ke=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,s,o,a,l,c,u,f,h,d,p,m,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,u,f,h,d,p,m,x)}set(e,t,n,r,s,o,a,l,c,u,f,h,d,p,m,x){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=f,g[14]=h,g[3]=d,g[7]=p,g[11]=m,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Br.setFromMatrixColumn(e,0).length(),s=1/Br.setFromMatrixColumn(e,1).length(),o=1/Br.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let h=o*u,d=o*f,p=a*u,m=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+p*c,t[5]=h-m*c,t[9]=-a*l,t[2]=m-h*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,d=l*f,p=c*u,m=c*f;t[0]=h+m*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=m+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,d=l*f,p=c*u,m=c*f;t[0]=h-m*a,t[4]=-o*f,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=m-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,d=o*f,p=a*u,m=a*f;t[0]=l*u,t[4]=p*c-d,t[8]=h*c+m,t[1]=l*f,t[5]=m*c+h,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,d=o*c,p=a*l,m=a*c;t[0]=l*u,t[4]=m-h*f,t[8]=p*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*f+p,t[10]=h-m*f}else if(e.order==="XZY"){let h=o*l,d=o*c,p=a*l,m=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+m,t[5]=o*u,t[9]=d*f-p,t[2]=p*f-d,t[6]=a*u,t[10]=m*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(I0,e,P0)}lookAt(e,t,n){let r=this.elements;return Pn.subVectors(e,t),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),er.crossVectors(n,Pn),er.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),er.crossVectors(n,Pn)),er.normalize(),ko.crossVectors(Pn,er),r[0]=er.x,r[4]=ko.x,r[8]=Pn.x,r[1]=er.y,r[5]=ko.y,r[9]=Pn.y,r[2]=er.z,r[6]=ko.z,r[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],p=n[2],m=n[6],x=n[10],g=n[14],_=n[3],T=n[7],y=n[11],M=n[15],b=r[0],v=r[4],w=r[8],I=r[12],E=r[1],L=r[5],D=r[9],R=r[13],C=r[2],F=r[6],z=r[10],O=r[14],k=r[3],G=r[7],$=r[11],K=r[15];return s[0]=o*b+a*E+l*C+c*k,s[4]=o*v+a*L+l*F+c*G,s[8]=o*w+a*D+l*z+c*$,s[12]=o*I+a*R+l*O+c*K,s[1]=u*b+f*E+h*C+d*k,s[5]=u*v+f*L+h*F+d*G,s[9]=u*w+f*D+h*z+d*$,s[13]=u*I+f*R+h*O+d*K,s[2]=p*b+m*E+x*C+g*k,s[6]=p*v+m*L+x*F+g*G,s[10]=p*w+m*D+x*z+g*$,s[14]=p*I+m*R+x*O+g*K,s[3]=_*b+T*E+y*C+M*k,s[7]=_*v+T*L+y*F+M*G,s[11]=_*w+T*D+y*z+M*$,s[15]=_*I+T*R+y*O+M*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],p=e[3],m=e[7],x=e[11],g=e[15],_=l*d-c*h,T=a*d-c*f,y=a*h-l*f,M=o*d-c*u,b=o*h-l*u,v=o*f-a*u;return t*(m*_-x*T+g*y)-n*(p*_-x*M+g*b)+r*(p*T-m*M+g*v)-s*(p*y-m*b+x*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(s*u-a*l)+r*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],p=e[12],m=e[13],x=e[14],g=e[15],_=t*a-n*o,T=t*l-r*o,y=t*c-s*o,M=n*l-r*a,b=n*c-s*a,v=r*c-s*l,w=u*m-f*p,I=u*x-h*p,E=u*g-d*p,L=f*x-h*m,D=f*g-d*m,R=h*g-d*x,C=_*R-T*D+y*L+M*E-b*I+v*w;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/C;return e[0]=(a*R-l*D+c*L)*F,e[1]=(r*D-n*R-s*L)*F,e[2]=(m*v-x*b+g*M)*F,e[3]=(h*b-f*v-d*M)*F,e[4]=(l*E-o*R-c*I)*F,e[5]=(t*R-r*E+s*I)*F,e[6]=(x*y-p*v-g*T)*F,e[7]=(u*v-h*y+d*T)*F,e[8]=(o*D-a*E+c*w)*F,e[9]=(n*E-t*D-s*w)*F,e[10]=(p*b-m*y+g*_)*F,e[11]=(f*y-u*b-d*_)*F,e[12]=(a*I-o*L-l*w)*F,e[13]=(t*L-n*I+r*w)*F,e[14]=(m*T-p*M-x*_)*F,e[15]=(u*M-f*T+h*_)*F,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,f=a+a,h=s*c,d=s*u,p=s*f,m=o*u,x=o*f,g=a*f,_=l*c,T=l*u,y=l*f,M=n.x,b=n.y,v=n.z;return r[0]=(1-(m+g))*M,r[1]=(d+y)*M,r[2]=(p-T)*M,r[3]=0,r[4]=(d-y)*b,r[5]=(1-(h+g))*b,r[6]=(x+_)*b,r[7]=0,r[8]=(p+T)*v,r[9]=(x-_)*v,r[10]=(1-(h+m))*v,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let o=Br.set(r[0],r[1],r[2]).length(),a=Br.set(r[4],r[5],r[6]).length(),l=Br.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Jn.copy(this);let c=1/o,u=1/a,f=1/l;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=u,Jn.elements[5]*=u,Jn.elements[6]*=u,Jn.elements[8]*=f,Jn.elements[9]*=f,Jn.elements[10]*=f,t.setFromRotationMatrix(Jn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,r,s,o,a=Vn,l=!1){let c=this.elements,u=2*s/(t-e),f=2*s/(n-r),h=(t+e)/(t-e),d=(n+r)/(n-r),p,m;if(l)p=s/(o-s),m=o*s/(o-s);else if(a===Vn)p=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===es)p=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Vn,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-r),h=-(t+e)/(t-e),d=-(n+r)/(n-r),p,m;if(l)p=1/(o-s),m=o/(o-s);else if(a===Vn)p=-2/(o-s),m=-(o+s)/(o-s);else if(a===es)p=-1/(o-s),m=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Br=new B,Jn=new Ke,I0=new B(0,0,0),P0=new B(1,1,1),er=new B,ko=new B,Pn=new B,jh=new Ke,ef=new an,Tn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],h=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ct(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return jh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(jh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ef.setFromEuler(this),this.setFromQuaternion(ef,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tn.DEFAULT_ORDER="XYZ";qs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},L0=0,tf=new B,kr=new an,Ii=new Ke,Go=new B,Ls=new B,D0=new B,N0=new an,nf=new B(1,0,0),rf=new B(0,1,0),sf=new B(0,0,1),of={type:"added"},F0={type:"removed"},Gr={type:"childadded",child:null},Ec={type:"childremoved",child:null},Rc=!0,Cc=!0,Cn=class i extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=lo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new Tn,n=new an,r=new B(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ke},normalMatrix:{value:new Je}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=Rc,this.matrixWorldAutoUpdate=Cc,this.matrixWorldNeedsUpdate=!1,this.layers=new qs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return kr.setFromAxisAngle(e,t),this.quaternion.multiply(kr),this}rotateOnWorldAxis(e,t){return kr.setFromAxisAngle(e,t),this.quaternion.premultiply(kr),this}rotateX(e){return this.rotateOnAxis(nf,e)}rotateY(e){return this.rotateOnAxis(rf,e)}rotateZ(e){return this.rotateOnAxis(sf,e)}translateOnAxis(e,t){return tf.copy(e).applyQuaternion(this.quaternion),this.position.add(tf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nf,e)}translateY(e){return this.translateOnAxis(rf,e)}translateZ(e){return this.translateOnAxis(sf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Go.copy(e):Go.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt(Ls,Go,this.up):Ii.lookAt(Go,Ls,this.up),this.quaternion.setFromRotationMatrix(Ii),r&&(Ii.extractRotation(r.matrixWorld),kr.setFromRotationMatrix(Ii),this.quaternion.premultiply(kr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(of),Gr.child=e,this.dispatchEvent(Gr),Gr.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(F0),Ec.child=e,this.dispatchEvent(Ec),Ec.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(of),Gr.child=e,this.dispatchEvent(Gr),Gr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,e,D0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,N0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=r,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Cc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Cc=e}};Cn.DEFAULT_UP=new B(0,1,0);lt=class extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},U0={type:"move"},is=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let m of e.hand.values()){let x=t.getJointPose(m,n),g=this._getHandJoint(c,m);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(U0)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new lt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},cd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},gr={h:0,s:0,l:0};Oe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ut.workingColorSpace){if(e=w0(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Ic(o,s,e+1/3),this.g=Ic(o,s,e),this.b=Ic(o,s,e-1/3)}return ut.colorSpaceToWorking(this,r),this}setStyle(e,t=Kt){function n(s){s!==void 0&&parseFloat(s)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kt){let n=cd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}copyLinearToSRGB(e){return this.r=Qr(e.r),this.g=Qr(e.g),this.b=Qr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kt){return ut.workingToColorSpace(mn.copy(this),e),Math.round(ct(mn.r*255,0,255))*65536+Math.round(ct(mn.g*255,0,255))*256+Math.round(ct(mn.b*255,0,255))}getHexString(e=Kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(mn.copy(this),t);let n=mn.r,r=mn.g,s=mn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-n)/f+2;break;case s:l=(n-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=Kt){ut.workingToColorSpace(mn.copy(this),e);let t=mn.r,n=mn.g,r=mn.b;return e!==Kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Qn),this.setHSL(Qn.h+e,Qn.s+t,Qn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qn),e.getHSL(gr),Qn.s===0&&(Qn.h=gr.h),gr.s===0&&(gr.h=Qn.h);let n=Mc(Qn.h,gr.h,t),r=Mc(Qn.s,gr.s,t),s=Mc(Qn.l,gr.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new Oe;Oe.NAMES=cd;Nn=class extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},jn=new B,Pi=new B,Pc=new B,Li=new B,Vr=new B,Hr=new B,af=new B,Lc=new B,Dc=new B,Nc=new B,Fc=new rt,Uc=new rt,zc=new rt,Xs=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),jn.subVectors(e,t),r.cross(jn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){jn.subVectors(r,t),Pi.subVectors(n,t),Pc.subVectors(e,t);let o=jn.dot(jn),a=jn.dot(Pi),l=jn.dot(Pc),c=Pi.dot(Pi),u=Pi.dot(Pc),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let h=1/f,d=(c*l-a*u)*h,p=(o*u-a*l)*h;return s.set(1-d-p,p,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,Li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Li.x),l.addScaledVector(o,Li.y),l.addScaledVector(a,Li.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return Fc.setScalar(0),Uc.setScalar(0),zc.setScalar(0),Fc.fromBufferAttribute(e,t),Uc.fromBufferAttribute(e,n),zc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Fc,s.x),o.addScaledVector(Uc,s.y),o.addScaledVector(zc,s.z),o}static isFrontFacing(e,t,n,r){return jn.subVectors(n,t),Pi.subVectors(e,t),jn.cross(Pi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jn.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),jn.cross(Pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Vr.subVectors(r,n),Hr.subVectors(s,n),Lc.subVectors(e,n);let l=Vr.dot(Lc),c=Hr.dot(Lc);if(l<=0&&c<=0)return t.copy(n);Dc.subVectors(e,r);let u=Vr.dot(Dc),f=Hr.dot(Dc);if(u>=0&&f<=u)return t.copy(r);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(Vr,o);Nc.subVectors(e,s);let d=Vr.dot(Nc),p=Hr.dot(Nc);if(p>=0&&d<=p)return t.copy(s);let m=d*c-l*p;if(m<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Hr,a);let x=u*p-d*f;if(x<=0&&f-u>=0&&d-p>=0)return af.subVectors(s,r),a=(f-u)/(f-u+(d-p)),t.copy(r).addScaledVector(af,a);let g=1/(x+m+h);return o=m*g,a=h*g,t.copy(n).addScaledVector(Vr,o).addScaledVector(Hr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xi=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ei):ei.fromBufferAttribute(s,o),ei.applyMatrix4(e.matrixWorld),this.expandByPoint(ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Vo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vo.copy(n.boundingBox)),Vo.applyMatrix4(e.matrixWorld),this.union(Vo)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ei),ei.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ds),Ho.subVectors(this.max,Ds),Wr.subVectors(e.a,Ds),qr.subVectors(e.b,Ds),Xr.subVectors(e.c,Ds),!Oc(z0,Wr,qr,Xr,Ho)))return!1;tr.subVectors(qr,Wr),nr.subVectors(Xr,qr),xr.subVectors(Wr,Xr);let t=[0,-tr.z,tr.y,0,-nr.z,nr.y,0,-xr.z,xr.y,tr.z,0,-tr.x,nr.z,0,-nr.x,xr.z,0,-xr.x,-tr.y,tr.x,0,-nr.y,nr.x,0,-xr.y,xr.x,0];return Oc(t,Wr,qr,Xr,Ho)?(Wo.crossVectors(tr,nr),t=[Wo.x,Wo.y,Wo.z],Oc(t,Wr,qr,Xr,Ho)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Di=[new B,new B,new B,new B,new B,new B,new B,new B],ei=new B,Vo=new xi,Wr=new B,qr=new B,Xr=new B,tr=new B,nr=new B,xr=new B,Ds=new B,Ho=new B,Wo=new B,vr=new B,z0=[1,0,0,0,1,0,0,0,1];Yt=new B,qo=new ke,O0=0,Ze=class extends gi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:O0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=rd,this.updateRanges=[],this.gpuType=En,this.version=0,this._normalizationScale=e!==void 0?Eu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qo.fromBufferAttribute(this,t),qo.applyMatrix3(e),this.setXY(t,qo.x,qo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):A0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):T0(e,this.array)}},rs=class extends Ze{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ss=class extends Ze{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Nt=class extends Ze{constructor(e,t,n){super(new Float32Array(e),t,n)}},B0=new xi,Ns=new B,Bc=new B,Ui=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):B0.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ns.subVectors(e,this.center);let t=Ns.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Ns,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ns.copy(e.center).add(Bc)),this.expandByPoint(Ns.copy(e.center).sub(Bc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},k0=0,Gn=new Ke,kc=new Cn,$r=new B,Ln=new xi,Fs=new xi,hi=new B,Xo=new B,$o=new B,dt=class i extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=lo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(b0(e)?ss:rs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Je().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Gn.makeRotationFromQuaternion(e),this.applyMatrix4(Gn),this}rotateX(e){return Gn.makeRotationX(e),this.applyMatrix4(Gn),this}rotateY(e){return Gn.makeRotationY(e),this.applyMatrix4(Gn),this}rotateZ(e){return Gn.makeRotationZ(e),this.applyMatrix4(Gn),this}translate(e,t,n){return Gn.makeTranslation(e,t,n),this.applyMatrix4(Gn),this}scale(e,t,n){return Gn.makeScale(e,t,n),this.applyMatrix4(Gn),this}lookAt(e){return kc.lookAt(e),kc.updateMatrix(),this.applyMatrix4(kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($r).negate(),this.translate($r.x,$r.y,$r.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Nt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Ln.setFromBufferAttribute(s),this.morphTargetsRelative?(Xo.addVectors(this.boundingBox.min,Ln.min),$o.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(Xo),this.boundingBox.expandByPoint($o)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Fs.setFromBufferAttribute(a),this.morphTargetsRelative?(Xo.addVectors(Ln.min,Fs.min),$o.addVectors(Ln.max,Fs.max),Ln.expandByPoint(Xo),Ln.expandByPoint($o)):(Ln.expandByPoint(Fs.min),Ln.expandByPoint(Fs.max))}Ln.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)hi.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(hi));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)hi.fromBufferAttribute(a,c),l&&($r.fromBufferAttribute(e,c),hi.add($r)),r=Math.max(r,n.distanceToSquared(hi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ze(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new B,l[I]=new B;let u=new B,f=new B,h=new B,d=new ke,p=new ke,m=new ke,x=new B,g=new B;function _(I,E,L){c[I]=c[E]=c[L]=1,u.fromBufferAttribute(n,I),f.fromBufferAttribute(n,E),h.fromBufferAttribute(n,L),d.fromBufferAttribute(s,I),p.fromBufferAttribute(s,E),m.fromBufferAttribute(s,L),f.sub(u),h.sub(u),p.sub(d),m.sub(d);let D=1/(p.x*m.y-m.x*p.y);isFinite(D)&&(x.copy(f).multiplyScalar(m.y).addScaledVector(h,-p.y).multiplyScalar(D),g.copy(h).multiplyScalar(p.x).addScaledVector(f,-m.x).multiplyScalar(D),a[I].add(x),a[E].add(x),a[L].add(x),l[I].add(g),l[E].add(g),l[L].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let I=0,E=T.length;I<E;++I){let L=T[I],D=L.start,R=L.count;for(let C=D,F=Math.min(e.count,D+R);C<F;C+=3)_(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let y=new B,M=new B,b=new B,v=new B;function w(I){b.fromBufferAttribute(r,I),v.copy(b);let E=a[I];y.copy(E),y.sub(b.multiplyScalar(b.dot(E))).normalize(),y.lengthSq()===0&&(Math.abs(v.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(v,y).normalize()),M.crossVectors(v,E);let D=M.dot(l[I])<0?-1:1;o.setXYZW(I,y.x,y.y,y.z,D)}for(let I=0,E=n.count;I<E;++I)c[I]&&w(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ze(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let r=new B,s=new B,o=new B,a=new B,l=new B,c=new B,u=new B,f=new B;if(e)for(let h=0,d=e.count;h<d;h+=3){let p=e.getX(h+0),m=e.getX(h+1),x=e.getX(h+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,m),o.fromBufferAttribute(t,x),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)hi.fromBufferAttribute(e,t),hi.normalize(),e.setXYZ(t,hi.x,hi.y,hi.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u),d=0,p=0;for(let m=0,x=l.length;m<x;m++){a.isInterleavedBufferAttribute?d=l[m]*a.data.stride+a.offset:d=l[m]*u;for(let g=0;g<u;g++)h[p++]=c[d++]}return new Ze(h,u,f)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=e(h,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],f=s[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gc=new B,G0=new B,V0=new Je,Dn=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Gc.subVectors(n,t).cross(G0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Gc),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||V0.getNormalMatrix(e),r=this.coplanarPoint(Gc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},H0=0,zi=class extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=lo(),this.name="",this.type="Material",this.blending=hs,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=iu,this.blendDst=ru,this.blendEquation=Ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ma,this.stencilZFail=ma,this.stencilZPass=ma,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Oe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Dn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ke().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ke().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ni=new B,Vc=new B,Zo=new B,Yo=new B,$s=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ni.copy(this.origin).addScaledVector(this.direction,t),Ni.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Vc.copy(e).add(t).multiplyScalar(.5),Zo.copy(t).sub(e).normalize(),Yo.copy(this.origin).sub(Vc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Zo),a=Yo.dot(this.direction),l=-Yo.dot(Zo),c=Yo.lengthSq(),u=Math.abs(1-o*o),f,h,d,p;if(u>0)if(f=o*l-a,h=o*a-l,p=s*u,f>=0)if(h>=-p)if(h<=p){let m=1/u;f*=m,h*=m,d=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h=-s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h<=-p?(f=Math.max(0,-(-o*s+a)),h=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+c):h<=p?(f=0,h=Math.min(Math.max(-s,-l),s),d=h*(h+2*l)+c):(f=Math.max(0,-(o*s+a)),h=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+c);else h=o>0?-s:s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Vc).addScaledVector(Zo,h),d}intersectSphere(e,t){if(e.radius<0)return null;Ni.subVectors(e.center,this.origin);let n=Ni.dot(this.direction),r=Ni.dot(Ni)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ni)!==null}intersectTriangle(e,t,n,r,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=e.x-o.x,h=e.y-o.y,d=e.z-o.z,p=t.x-o.x,m=t.y-o.y,x=t.z-o.z,g=n.x-o.x,_=n.y-o.y,T=n.z-o.z,y=Math.abs(l),M=Math.abs(c),b=Math.abs(u),v,w,I,E,L,D,R,C,F,z,O,k;if(y>=M&&y>=b?(I=l,D=f,F=p,k=g,l>=0?(v=c,w=u,E=h,L=d,R=m,C=x,z=_,O=T):(v=u,w=c,E=d,L=h,R=x,C=m,z=T,O=_)):M>=b?(I=c,D=h,F=m,k=_,c>=0?(v=u,w=l,E=d,L=f,R=x,C=p,z=T,O=g):(v=l,w=u,E=f,L=d,R=p,C=x,z=g,O=T)):(I=u,D=d,F=x,k=T,u>=0?(v=l,w=c,E=f,L=h,R=p,C=m,z=g,O=_):(v=c,w=l,E=h,L=f,R=m,C=p,z=_,O=g)),I===0)return null;let G=v/I,$=w/I,K=1/I,ce=E-G*D,ze=L-$*D,Z=R-G*F,ae=C-$*F,Ae=z-G*k,Fe=O-$*k,me=Ae*ae-Fe*Z,Le=ce*Fe-ze*Ae,tt=Z*ze-ae*ce;if(r){if(me<0||Le<0||tt<0)return null}else if((me<0||Le<0||tt<0)&&(me>0||Le>0||tt>0))return null;let _e=me+Le+tt;if(_e===0)return null;let Re=K*(me*D+Le*F+tt*k);return(_e>0?Re<0:Re>0)?null:this.at(Re/_e,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ra=class extends zi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=su,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},lf=new Ke,_r=new $s,Ko=new Ui,cf=new B,Jo=new B,Qo=new B,jo=new B,uf=new B,hf=new B,ff=new B,ea=new ke,ta=new ke,na=new ke,Hc=new rt,ia=new rt,df=new B,ra=new B,ft=class extends Cn{constructor(e=new dt,t=new Ra){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let r=this.geometry,s=r.attributes[e],o=r.morphAttributes[e],a=r.morphTargetsRelative;n.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(o&&l){ia.setScalar(0);for(let c=0,u=o.length;c<u;c++){let f=l[c];f!==0&&(Hc.fromBufferAttribute(o[c],t),a?ia.addScaledVector(Hc,f):ia.addScaledVector(Hc.sub(n),f))}n.add(ia)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ko.copy(n.boundingSphere),Ko.applyMatrix4(s),_r.copy(e.ray).recast(e.near),!(Ko.containsPoint(_r.origin)===!1&&(_r.intersectSphere(Ko,cf)===null||_r.origin.distanceToSquared(cf)>(e.far-e.near)**2))&&(lf.copy(s).invert(),_r.copy(e.ray).applyMatrix4(lf),!(n.boundingBox!==null&&_r.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,_r)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,m=h.length;p<m;p++){let x=h[p],g=o[x.materialIndex],_=Math.max(x.start,d.start),T=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let y=_,M=T;y<M;y+=3){let b=a.getX(y),v=a.getX(y+1),w=a.getX(y+2);r=sa(this,g,e,n,c,u,f,b,v,w),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),m=Math.min(a.count,d.start+d.count);for(let x=p,g=m;x<g;x+=3){let _=a.getX(x),T=a.getX(x+1),y=a.getX(x+2);r=sa(this,o,e,n,c,u,f,_,T,y),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,m=h.length;p<m;p++){let x=h[p],g=o[x.materialIndex],_=Math.max(x.start,d.start),T=Math.min(l.count,Math.min(x.start+x.count,d.start+d.count));for(let y=_,M=T;y<M;y+=3){let b=y,v=y+1,w=y+2;r=sa(this,g,e,n,c,u,f,b,v,w),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),m=Math.min(l.count,d.start+d.count);for(let x=p,g=m;x<g;x+=3){let _=x,T=x+1,y=x+2;r=sa(this,o,e,n,c,u,f,_,T,y),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}}};Oi=class extends An{constructor(e=null,t=1,n=1,r,s,o,a,l,c=Ft,u=Ft,f,h){super(null,o,a,l,c,u,r,s,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},vi=class extends Ze{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Zr=new Ke,pf=new Ke,oa=[],mf=new xi,q0=new Ke,Us=new ft,zs=new Ui,br=class extends ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,q0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zr),mf.copy(e.boundingBox).applyMatrix4(Zr),this.boundingBox.union(mf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ui),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zr),zs.copy(e.boundingSphere).applyMatrix4(Zr),this.boundingSphere.union(zs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Us.geometry=this.geometry,Us.material=this.material,Us.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zs.copy(this.boundingSphere),zs.applyMatrix4(n),e.ray.intersectsSphere(zs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Zr),pf.multiplyMatrices(n,Zr),Us.matrixWorld=pf,Us.raycast(e,oa);for(let o=0,a=oa.length;o<a;o++){let l=oa[o];l.instanceId=s,l.object=this,t.push(l)}oa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new vi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Oi(new Float32Array(r*this.count),r,this.count,Ka,En));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},yr=new Ui,X0=new ke(.5,.5),aa=new B,rr=class{constructor(e=new Dn,t=new Dn,n=new Dn,r=new Dn,s=new Dn,o=new Dn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Vn,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],f=s[5],h=s[6],d=s[7],p=s[8],m=s[9],x=s[10],g=s[11],_=s[12],T=s[13],y=s[14],M=s[15];if(r[0].setComponents(c-o,d-u,g-p,M-_).normalize(),r[1].setComponents(c+o,d+u,g+p,M+_).normalize(),r[2].setComponents(c+a,d+f,g+m,M+T).normalize(),r[3].setComponents(c-a,d-f,g-m,M-T).normalize(),n)r[4].setComponents(l,h,x,y).normalize(),r[5].setComponents(c-l,d-h,g-x,M-y).normalize();else if(r[4].setComponents(c-l,d-h,g-x,M-y).normalize(),t===Vn)r[5].setComponents(c+l,d+h,g+x,M+y).normalize();else if(t===es)r[5].setComponents(l,h,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),yr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),yr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yr)}intersectsSprite(e){yr.center.set(0,0,0);let t=X0.distanceTo(e.center);return yr.radius=.7071067811865476+t,yr.applyMatrix4(e.matrixWorld),this.intersectsSphere(yr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(aa.x=r.normal.x>0?e.max.x:e.min.x,aa.y=r.normal.y>0?e.max.y:e.min.y,aa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(aa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gf=new Ke,Ca=class i{constructor(){this.coordinateSystem=Vn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];gf.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new rr),n[r].setFromProjectionMatrix(gf,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new rr),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}},Ia=class extends zi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},xf=new Ke,Yc=new $s,la=new Ui,ca=new B,os=class extends Cn{constructor(e=new dt,t=new Ia){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(r),la.radius+=s,e.ray.intersectsSphere(la)===!1)return;xf.copy(r).invert(),Yc.copy(e.ray).applyMatrix4(xf);let a=s/r.getMaxScaleOnAxis(),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=h,m=d;p<m;p++){let x=c.getX(p);ca.fromBufferAttribute(f,x),vf(ca,x,l,r,e,t,this)}}else{let h=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=h,m=d;p<m;p++)ca.fromBufferAttribute(f,p),vf(ca,p,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};Zs=class extends An{constructor(e=[],t=Gi,n,r,s,o,a,l,c,u){super(e,t,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_i=class extends An{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Fn=class extends An{constructor(e,t,n=ii,r,s,o,a=Ft,l=Ft,c,u=mi,f=1){if(u!==mi&&u!==yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ns(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ys=class extends Fn{constructor(e,t=ii,n=Gi,r,s,o=Ft,a=Ft,l,c=mi){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,r,s,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ks=class extends An{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Wn=class i extends dt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],f=[],h=0,d=0;p("z","y","x",-1,-1,n,t,e,o,s,0),p("z","y","x",1,-1,n,t,-e,o,s,1),p("x","z","y",1,1,e,n,t,r,o,2),p("x","z","y",1,-1,e,n,-t,r,o,3),p("x","y","z",1,-1,e,t,n,r,s,4),p("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Nt(c,3)),this.setAttribute("normal",new Nt(u,3)),this.setAttribute("uv",new Nt(f,2));function p(m,x,g,_,T,y,M,b,v,w,I){let E=y/v,L=M/w,D=y/2,R=M/2,C=b/2,F=v+1,z=w+1,O=0,k=0,G=new B;for(let $=0;$<z;$++){let K=$*L-R;for(let ce=0;ce<F;ce++){let ze=ce*E-D;G[m]=ze*_,G[x]=K*T,G[g]=C,c.push(G.x,G.y,G.z),G[m]=0,G[x]=0,G[g]=b>0?1:-1,u.push(G.x,G.y,G.z),f.push(ce/v),f.push(1-$/w),O+=1}}for(let $=0;$<w;$++)for(let K=0;K<v;K++){let ce=h+K+F*$,ze=h+K+F*($+1),Z=h+(K+1)+F*($+1),ae=h+(K+1)+F*$;l.push(ce,ze,ae),l.push(ze,Z,ae),k+=6}a.addGroup(d,k,I),d+=k,h+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ti=class i extends dt{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],f=[],h=[],d=[],p=0,m=[],x=n/2,g=0;_(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new Nt(f,3)),this.setAttribute("normal",new Nt(h,3)),this.setAttribute("uv",new Nt(d,2));function _(){let y=new B,M=new B,b=0,v=(t-e)/n;for(let w=0;w<=s;w++){let I=[],E=w/s,L=E*(t-e)+e;for(let D=0;D<=r;D++){let R=D/r,C=R*l+a,F=Math.sin(C),z=Math.cos(C);M.x=L*F,M.y=-E*n+x,M.z=L*z,f.push(M.x,M.y,M.z),y.set(F,v,z).normalize(),h.push(y.x,y.y,y.z),d.push(R,1-E),I.push(p++)}m.push(I)}for(let w=0;w<r;w++)for(let I=0;I<s;I++){let E=m[I][w],L=m[I+1][w],D=m[I+1][w+1],R=m[I][w+1];(e>0||I!==0)&&(u.push(E,L,R),b+=3),(t>0||I!==s-1)&&(u.push(L,D,R),b+=3)}c.addGroup(g,b,0),g+=b}function T(y){let M=p,b=new ke,v=new B,w=0,I=y===!0?e:t,E=y===!0?1:-1;for(let D=1;D<=r;D++)f.push(0,x*E,0),h.push(0,E,0),d.push(.5,.5),p++;let L=p;for(let D=0;D<=r;D++){let C=D/r*l+a,F=Math.cos(C),z=Math.sin(C);v.x=I*z,v.y=x*E,v.z=I*F,f.push(v.x,v.y,v.z),h.push(0,E,0),b.x=F*.5+.5,b.y=z*.5*E+.5,d.push(b.x,b.y),p++}for(let D=0;D<r;D++){let R=M+D,C=L+D;y===!0?u.push(C,C+1,R):u.push(C+1,C,R),w+=3}c.addGroup(g,w,y===!0?1:2),g+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Mr=class i extends dt{constructor(e=[new ke(0,-.5),new ke(.5,0),new ke(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=ct(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/t,f=new B,h=new ke,d=new B,p=new B,m=new B,x=0,g=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:x=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,d.x=g*1,d.y=-x,d.z=g*0,m.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:m.normalize(),l.push(m.x,m.y,m.z);break;default:x=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,d.x=g*1,d.y=-x,d.z=g*0,p.copy(d),d.x+=m.x,d.y+=m.y,d.z+=m.z,d.normalize(),l.push(d.x,d.y,d.z),m.copy(p)}for(let _=0;_<=t;_++){let T=n+_*u*r,y=Math.sin(T),M=Math.cos(T);for(let b=0;b<=e.length-1;b++){f.x=e[b].x*y,f.y=e[b].y,f.z=e[b].x*M,o.push(f.x,f.y,f.z),h.x=_/t,h.y=b/(e.length-1),a.push(h.x,h.y);let v=l[3*b+0]*y,w=l[3*b+1],I=l[3*b+0]*M;c.push(v,w,I)}}for(let _=0;_<t;_++)for(let T=0;T<e.length-1;T++){let y=T+_*e.length,M=y,b=y+e.length,v=y+e.length+1,w=y+1;s.push(M,b,w),s.push(v,w,b)}this.setIndex(s),this.setAttribute("position",new Nt(o,3)),this.setAttribute("uv",new Nt(a,2)),this.setAttribute("normal",new Nt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Ut=class i extends dt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,f=e/a,h=t/l,d=[],p=[],m=[],x=[];for(let g=0;g<u;g++){let _=g*h-o;for(let T=0;T<c;T++){let y=T*f-s;p.push(y,-_,0),m.push(0,0,1),x.push(T/a),x.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){let T=_+c*g,y=_+c*(g+1),M=_+1+c*(g+1),b=_+1+c*g;d.push(T,y,b),d.push(y,M,b)}this.setIndex(d),this.setAttribute("position",new Nt(p,3)),this.setAttribute("normal",new Nt(m,3)),this.setAttribute("uv",new Nt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Bi=class i extends dt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new B,h=new B,d=[],p=[],m=[],x=[];for(let g=0;g<=n;g++){let _=[],T=g/n,y=o+T*a,M=e*Math.cos(y),b=Math.sqrt(e*e-M*M),v=0;g===0&&o===0?v=.5/t:g===n&&l===Math.PI&&(v=-.5/t);for(let w=0;w<=t;w++){let I=w/t,E=r+I*s;f.x=-b*Math.cos(E),f.y=M,f.z=b*Math.sin(E),p.push(f.x,f.y,f.z),h.copy(f).normalize(),m.push(h.x,h.y,h.z),x.push(I+v,1-T),_.push(c++)}u.push(_)}for(let g=0;g<n;g++)for(let _=0;_<t;_++){let T=u[g][_+1],y=u[g][_],M=u[g+1][_],b=u[g+1][_+1];(g!==0||o>0)&&d.push(T,y,b),(g!==n-1||l<Math.PI)&&d.push(y,M,b)}this.setIndex(d),this.setAttribute("position",new Nt(p,3)),this.setAttribute("normal",new Nt(m,3)),this.setAttribute("uv",new Nt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},as=class i extends dt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},n=Math.floor(n),r=Math.floor(r);let l=[],c=[],u=[],f=[],h=new B,d=new B,p=new B;for(let m=0;m<=n;m++){let x=o+m/n*a;for(let g=0;g<=r;g++){let _=g/r*s;d.x=(e+t*Math.cos(x))*Math.cos(_),d.y=(e+t*Math.cos(x))*Math.sin(_),d.z=t*Math.sin(x),c.push(d.x,d.y,d.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),p.subVectors(d,h).normalize(),u.push(p.x,p.y,p.z),f.push(g/r),f.push(m/n)}}for(let m=1;m<=n;m++)for(let x=1;x<=r;x++){let g=(r+1)*m+x-1,_=(r+1)*(m-1)+x-1,T=(r+1)*(m-1)+x,y=(r+1)*m+x;l.push(g,_,y),l.push(_,T,y)}this.setIndex(l),this.setAttribute("position",new Nt(c,3)),this.setAttribute("normal",new Nt(u,3)),this.setAttribute("uv",new Nt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};ud={clone:Er,merge:vn},Z0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Y0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,At=class extends zi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Z0,this.fragmentShader=Y0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Er(e.uniforms),this.uniformsGroups=$0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new Oe().setHex(r.value);break;case"v2":this.uniforms[n].value=new ke().fromArray(r.value);break;case"v3":this.uniforms[n].value=new B().fromArray(r.value);break;case"v4":this.uniforms[n].value=new rt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Je().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Ke().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Pa=class extends At{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Sr=class extends zi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Il,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ls=class extends zi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},La=class extends zi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};sr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Da=class extends sr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xc,endingEnd:Xc}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case $c:s=e,a=2*t-n;break;case Zc:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case $c:o=e,l=2*n-t;break;case Zc:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-t)/(r-t),m=p*p,x=m*p,g=-h*x+2*h*m-h*p,_=(1+h)*x+(-1.5-2*h)*m+(-.5+h)*p+1,T=(-1-d)*x+(1.5+d)*m+.5*p,y=d*x-d*m;for(let M=0;M!==a;++M)s[M]=g*o[u+M]+_*o[c+M]+T*o[l+M]+y*o[f+M];return s}},Na=class extends sr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(r-t),f=1-u;for(let h=0;h!==a;++h)s[h]=o[c+h]*f+o[l+h]*u;return s}},Fa=class extends sr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ua=class extends sr{interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(n-t)/(r-t),m=1-p;for(let x=0;x!==a;++x)s[x]=o[c+x]*m+o[l+x]*p;return s}let h=a*2,d=e-1;for(let p=0;p!==a;++p){let m=o[c+p],x=o[l+p],g=d*h+p*2,_=f[g],T=f[g+1],y=e*h+p*2,M=u[y],b=u[y+1],v=J0(n,t,_,M,r);s[p]=hd(v,m,T,b,x)}return s}};Un=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Yr(t,this.TimeBufferType),this.values=Yr(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Yr(e.times,Array),values:Yr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),ua(e.settings)&&(n.settings={inTangents:Yr(e.settings.inTangents,Array),outTangents:Yr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Fa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Na(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Da(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ua(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Os:t=this.InterpolantFactoryMethodDiscrete;break;case wa:t=this.InterpolantFactoryMethodLinear;break;case pa:t=this.InterpolantFactoryMethodSmooth;break;case qc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ye("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Os;case this.InterpolantFactoryMethodLinear:return wa;case this.InterpolantFactoryMethodSmooth:return pa;case this.InterpolantFactoryMethodBezier:return qc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ua(this.settings)&&(yf(this.settings.inTangents,e),yf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ua(this.settings)&&(bf(this.settings.inTangents,e),bf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&($e("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&($e("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){$e("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){$e("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&S0(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){$e("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===pa,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let f=a*n,h=f-n,d=f+n;for(let p=0;p!==n;++p){let m=t[f+p];if(m!==t[h+p]||m!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,h=o*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,ua(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=wa;or=class extends Un{constructor(e,t,n){super(e,t,n)}};or.prototype.ValueTypeName="bool";or.prototype.ValueBufferType=Array;or.prototype.DefaultInterpolation=Os;or.prototype.InterpolantFactoryMethodLinear=void 0;or.prototype.InterpolantFactoryMethodSmooth=void 0;za=class extends Un{constructor(e,t,n,r){super(e,t,n,r)}};za.prototype.ValueTypeName="color";Oa=class extends Un{constructor(e,t,n,r){super(e,t,n,r)}};Oa.prototype.ValueTypeName="number";Ba=class extends sr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)an.slerpFlat(s,0,o,c-a,o,c,l);return s}},Js=class extends Un{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ba(this.times,this.values,this.getValueSize(),e)}};Js.prototype.ValueTypeName="quaternion";Js.prototype.InterpolantFactoryMethodSmooth=void 0;ar=class extends Un{constructor(e,t,n){super(e,t,n)}};ar.prototype.ValueTypeName="string";ar.prototype.ValueBufferType=Array;ar.prototype.DefaultInterpolation=Os;ar.prototype.InterpolantFactoryMethodLinear=void 0;ar.prototype.InterpolantFactoryMethodSmooth=void 0;ka=class extends Un{constructor(e,t,n,r){super(e,t,n,r)}};ka.prototype.ValueTypeName="vector";Ga=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},fd=new Ga,Va=class{constructor(e){this.manager=e!==void 0?e:fd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Va.DEFAULT_MATERIAL_NAME="__DEFAULT";Ha=class extends Cn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Wc=new Ke,Mf=new B,Sf=new B,Wa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.mapType=zt,this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rr,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Mf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Mf),Sf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Wc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Wc,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===es||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Wc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ha=new B,fa=new an,fi=new B,Qs=class extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ha,fa,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ha,fa,fi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ha,fa,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ha,fa,fi.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},ir=new B,wf=new ke,Af=new ke,un=class extends Qs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Aa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(bc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Aa*2*Math.atan(Math.tan(bc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ir.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ir.x,ir.y).multiplyScalar(-e/ir.z),ir.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ir.x,ir.y).multiplyScalar(-e/ir.z)}getViewSize(e,t){return this.getViewBounds(e,wf,Af),t.subVectors(Af,wf)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(bc*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ki=class extends Qs{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Kc=class extends Wa{constructor(){super(new ki(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},js=class extends Ha{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.target=new Cn,this.shadow=new Kc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Kr=-90,Jr=1,cs=class extends Cn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new un(Kr,Jr,e,t);r.layers=this.layers,this.add(r);let s=new un(Kr,Jr,e,t);s.layers=this.layers,this.add(s);let o=new un(Kr,Jr,e,t);o.layers=this.layers,this.add(o);let a=new un(Kr,Jr,e,t);a.layers=this.layers,this.add(a);let l=new un(Kr,Jr,e,t);l.layers=this.layers,this.add(l);let c=new un(Kr,Jr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===es)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},qa=class extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Cu="\\[\\]\\.:\\/",Q0=new RegExp("["+Cu+"]","g"),Iu="[^"+Cu+"]",j0="[^"+Cu.replace("\\.","")+"]",em=/((?:WC+[\/:])*)/.source.replace("WC",Iu),tm=/(WCOD+)?/.source.replace("WCOD",j0),nm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Iu),im=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Iu),rm=new RegExp("^"+em+tm+nm+im+"$"),sm=["material","materials","bones","map"],da=["__proto__","constructor","prototype"],Jc=class{constructor(e,t,n){let r=n||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Dt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Q0,"")}static parseTrackName(e){let t=rm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);sm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(da.includes(n)||da.includes(t.objectIndex)||da.includes(r)||da.includes(s)){$e("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){$e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){$e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){$e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){$e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){$e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;$e("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(o[s]===void 0){$e("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=Jc;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];My=new Float32Array(1),Qc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function Nd(){let i=null,e=!1,t=null,n=null;function r(s,o){n=i.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function pm(i){let e=new WeakMap;function t(l,c){let u=l.array,f=l.usage,h=u.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,u,f),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let f=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,f);else{h.sort(r);let d=0;for(let p=1;p<h.length;p++){let m=h[d],x=h[p];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,h[d]=x)}h.length=d+1;for(let p=0,m=h.length;p<m;p++){let x=h[p];i.bufferSubData(u,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:s,remove:o,update:a}}function Fl(i,e,t){return new ho(i,{minFilter:gn,generateMipmaps:e,type:Xt,colorSpace:Bs,depthBuffer:t})}function ms(i,e,t){return new At({name:i,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:Ht,blending:ni,depthTest:!1,depthWrite:!1})}function dd(i){return ms(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function pd(i){return ms(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function Kx(){return ms("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function Qx(i,e,t,n,r,s){let o=new Oe(0),a=r===!0?0:1,l,c,u=null,f=0,h=null,d=new WeakMap,p=null;function m(M){let b=M.isScene===!0?M.background:null;if(b&&b.isTexture){let v=b.mapping;(v===Gi||v===lr||v===eo||v===to)&&M.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=x(M):b=e.get(b)}return b}function x(M){let b=M.background,v=d.get(M);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(M,v));let w=M.backgroundBlurriness;if(v.texture!==b||v.version!==b.pmremVersion||v.blurriness!==w){let I=b.image;if(!(I&&(b.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new Fu(i)),v.renderTarget=p.fromTexture(b,w,v.renderTarget),v.texture!==b&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),b.addEventListener("dispose",v.onTextureDispose),v.texture=b),v.version=b.pmremVersion,v.blurriness=w}return v.renderTarget.texture}function g(M){let b=!1,v=m(M);v===null?T(o,a):v&&v.isColor&&(T(v,1),b=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(M,b){let v=m(b);v&&v.isCubeTexture?(c===void 0&&(c=new ft(new Wn(1,1,1),new At({name:"BackgroundCubeMaterial",uniforms:Er(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,I,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Jx.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Fd),c.material.toneMapped=ut.getTransfer(v.colorSpace)!==xt,(u!==v||f!==v.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,h=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ft(new Ut(2,2),new At({name:"BackgroundMaterial",uniforms:Er(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ut.getTransfer(v.colorSpace)!==xt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,f=v.version,h=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function T(M,b){M.getRGB(Ll,Ru(i)),t.buffers.color.setClear(Ll.r,Ll.g,Ll.b,b,s)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(M,b=1){o.set(M),a=b,T(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,T(o,a)},render:g,addToRenderList:_,dispose:y}}function jx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null),s=r,o=!1;function a(L,D,R,C,F){let z=!1,O=f(L,C,R,D);s!==O&&(s=O,c(s.object)),z=d(L,C,R,F),z&&p(L,C,R,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,y(L,D,R,C),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function u(L){return i.deleteVertexArray(L)}function f(L,D,R,C){let F=C.wireframe===!0,z=n[D.id];z===void 0&&(z={},n[D.id]=z);let O=L.isInstancedMesh===!0?L.id:0,k=z[O];k===void 0&&(k={},z[O]=k);let G=k[R.id];G===void 0&&(G={},k[R.id]=G);let $=G[F];return $===void 0&&($=h(l()),G[F]=$),$}function h(L){let D=[],R=[],C=[];for(let F=0;F<t;F++)D[F]=0,R[F]=0,C[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:R,attributeDivisors:C,object:L,attributes:{},index:null}}function d(L,D,R,C){let F=s.attributes,z=D.attributes,O=0,k=R.getAttributes();for(let G in k)if(k[G].location>=0){let K=F[G],ce=z[G];if(ce===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(ce=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(ce=L.instanceColor)),K===void 0||K.attribute!==ce||ce&&K.data!==ce.data)return!0;O++}return s.attributesNum!==O||s.index!==C}function p(L,D,R,C){let F={},z=D.attributes,O=0,k=R.getAttributes();for(let G in k)if(k[G].location>=0){let K=z[G];K===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(K=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(K=L.instanceColor));let ce={};ce.attribute=K,K&&K.data&&(ce.data=K.data),F[G]=ce,O++}s.attributes=F,s.attributesNum=O,s.index=C}function m(){let L=s.newAttributes;for(let D=0,R=L.length;D<R;D++)L[D]=0}function x(L){g(L,0)}function g(L,D){let R=s.newAttributes,C=s.enabledAttributes,F=s.attributeDivisors;R[L]=1,C[L]===0&&(i.enableVertexAttribArray(L),C[L]=1),F[L]!==D&&(i.vertexAttribDivisor(L,D),F[L]=D)}function _(){let L=s.newAttributes,D=s.enabledAttributes;for(let R=0,C=D.length;R<C;R++)D[R]!==L[R]&&(i.disableVertexAttribArray(R),D[R]=0)}function T(L,D,R,C,F,z,O){O===!0?i.vertexAttribIPointer(L,D,R,F,z):i.vertexAttribPointer(L,D,R,C,F,z)}function y(L,D,R,C){m();let F=C.attributes,z=R.getAttributes(),O=D.defaultAttributeValues;for(let k in z){let G=z[k];if(G.location>=0){let $=F[k];if($===void 0&&(k==="instanceMatrix"&&L.instanceMatrix&&($=L.instanceMatrix),k==="instanceColor"&&L.instanceColor&&($=L.instanceColor)),$!==void 0){let K=$.normalized,ce=$.itemSize,ze=e.get($);if(ze===void 0)continue;let Z=ze.buffer,ae=ze.type,Ae=ze.bytesPerElement,Fe=ae===i.INT||ae===i.UNSIGNED_INT||$.gpuType===$a;if($.isInterleavedBufferAttribute){let me=$.data,Le=me.isInterleavedBuffer===!0?me.stride:me.itemSize,tt=$.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let _e=0;_e<G.locationSize;_e++)g(G.location+_e,me.meshPerAttribute);L.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let _e=0;_e<G.locationSize;_e++)x(G.location+_e);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let _e=0;_e<G.locationSize;_e++)T(G.location+_e,ce/G.locationSize,ae,K,Le*Ae,(tt+ce/G.locationSize*_e)*Ae,Fe)}else{if($.isInstancedBufferAttribute){for(let me=0;me<G.locationSize;me++)g(G.location+me,$.meshPerAttribute);L.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let me=0;me<G.locationSize;me++)x(G.location+me);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let me=0;me<G.locationSize;me++)T(G.location+me,ce/G.locationSize,ae,K,ce*Ae,ce/G.locationSize*me*Ae,Fe)}}else if(O!==void 0){let K=O[k];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(G.location,K);break;case 3:i.vertexAttrib3fv(G.location,K);break;case 4:i.vertexAttrib4fv(G.location,K);break;default:i.vertexAttrib1fv(G.location,K)}}}}_()}function M(){I();for(let L in n){let D=n[L];for(let R in D){let C=D[R];for(let F in C){let z=C[F];for(let O in z)u(z[O].object),delete z[O];delete C[F]}}delete n[L]}}function b(L){if(n[L.id]===void 0)return;let D=n[L.id];for(let R in D){let C=D[R];for(let F in C){let z=C[F];for(let O in z)u(z[O].object),delete z[O];delete C[F]}}delete n[L.id]}function v(L){for(let D in n){let R=n[D];for(let C in R){let F=R[C];if(F[L.id]===void 0)continue;let z=F[L.id];for(let O in z)u(z[O].object),delete z[O];delete F[L.id]}}}function w(L){for(let D in n){let R=n[D],C=L.isInstancedMesh===!0?L.id:0,F=R[C];if(F!==void 0){for(let z in F){let O=F[z];for(let k in O)u(O[k].object),delete O[k];delete F[z]}delete R[C],Object.keys(R).length===0&&delete n[D]}}}function I(){E(),o=!0,s!==r&&(s=r,c(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:I,resetDefaultState:E,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:v,initAttributes:m,enableAttribute:x,disableUnusedAttributes:_}}function e1(i,e,t){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];t.update(h,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function t1(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(v){return!(v!==xn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let w=v===Xt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==zt&&v!==En&&!w&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ye("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:m,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:_,maxVaryings:T,maxFragmentUniforms:y,maxSamples:M,samples:b}}function n1(i){let e=this,t=null,n=0,r=!1,s=!1,o=new Dn,a=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||r;return r=h,n=f.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,m=f.clipIntersection,x=f.clipShadows,g=i.get(f);if(!r||p===null||p.length===0||s&&!x)s?u(null):c();else{let _=s?0:n,T=_*4,y=g.clippingState||null;l.value=y,y=u(p,h,T,d);for(let M=0;M!==T;++M)y[M]=t[M];g.clippingState=y,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,p){let m=f!==null?f.length:0,x=null;if(m!==0){if(x=l.value,p!==!0||x===null){let g=d+m*4,_=h.matrixWorldInverse;a.getNormalMatrix(_),(x===null||x.length<g)&&(x=new Float32Array(g));for(let T=0,y=d;T!==m;++T,y+=4)o.copy(f[T]).applyMatrix4(_,a),o.normal.toArray(x,y),x[y+3]=o.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,x}}function l1(){return ms("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ud}u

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
	`)}function c1(){return ms("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zd}},`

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
	`)}function u1(){return ms("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${r1}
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
	`)}function h1(i){let e=new WeakMap,t=new WeakMap,n=null;function r(h,d=!1){return h==null?null:d?o(h):s(h)}function s(h){if(h&&h.isTexture){let d=h.mapping;if(d===eo||d===to)if(e.has(h)){let p=e.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let m=new ho(p.height);return m.fromEquirectangularTexture(i,h),e.set(h,m),h.addEventListener("dispose",c),a(m.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===eo||d===to,m=d===Gi||d===lr;if(p||m){let x=t.get(h),g=x!==void 0?x.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new ps(i)),x=p?n.fromEquirectangular(h,x):n.fromCubemap(h,x),x.texture.pmremVersion=h.pmremVersion,t.set(h,x),x.texture;if(x!==void 0)return x.texture;{let _=h.image;return p&&_&&_.height>0||m&&_&&l(_)?(n===null&&(n=new ps(i)),x=p?n.fromEquirectangular(h):n.fromCubemap(h),x.texture.pmremVersion=h.pmremVersion,t.set(h,x),h.addEventListener("dispose",u),x.texture):null}}}return h}function a(h,d){return d===eo?h.mapping=Gi:d===to&&(h.mapping=lr),h}function l(h){let d=0,p=6;for(let m=0;m<p;m++)h[m]!==void 0&&d++;return d===p}function c(h){let d=h.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:f}}function f1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&pi("WebGLRenderer: "+n+" extension not supported."),r}}}function d1(i,e,t,n){let r={},s=new WeakMap,o=new FinalizationRegistry(p=>delete r[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let x in p.attributes)e.remove(p.attributes[x]);p.removeEventListener("dispose",a),delete r[p.id],o.unregister(p);let m=s.get(p);m&&(e.remove(m),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,m){return r[m.id]!==void 0||(m.addEventListener("dispose",a),r[m.id]=new WeakRef(m),o.register(m,m.id,m),t.memory.geometries++),m}function u(p){let m=p.attributes;for(let x in m)e.update(m[x],i.ARRAY_BUFFER)}function f(p){let m=p.index,x=p.attributes.position,g=0;if(x===void 0)return;let _=m!==null?m.count:x.count-1,T=x.count>=65535?ss:rs,y=new T(Math.ceil(_/3)*6,1),M=y.array;if(m!==null){let v=m.array;g=m.version;for(let w=0,I=0;w<_;w+=3){let E=v[w+0],L=v[w+1],D=v[w+2];M[I++]=E,M[I++]=L,M[I++]=L,M[I++]=D,M[I++]=D,M[I++]=E}}else{g=x.version;for(let v=0,w=0;v<_;v+=3){let I=v+0,E=v+1,L=v+2;M[w++]=I,M[w++]=E,M[w++]=E,M[w++]=L,M[w++]=L,M[w++]=I}}y.version=g;let b=s.get(p);b&&e.remove(b),s.set(p,y)}function h(p){let m=s.get(p);if(m){let x=p.index;x!==null&&m.version<x.version&&f(p)}else f(p);return s.get(p)}function d(){for(let p in r){let m=r[p].deref();m!==void 0&&l(m)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function p1(i,e,t){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,h){i.drawElements(n,h,s,f*o),t.update(h,n,1)}function c(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,s,f*o,d),t.update(h,n,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,f,0,d);let m=0;for(let x=0;x<d;x++)m+=h[x];t.update(m,n,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function m1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:$e("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function g1(i,e,t){let n=new WeakMap,r=new rt;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==f){let I=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",I)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],T=0;d===!0&&(T=1),p===!0&&(T=2),m===!0&&(T=3);let y=a.attributes.position.count*T,M=1;y>e.maxTextureSize&&(M=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let b=new Float32Array(y*M*4*f),v=new Vs(b,y,M,f);v.type=En,v.needsUpdate=!0;let w=T*4;for(let E=0;E<f;E++){let L=x[E],D=g[E],R=_[E],C=y*M*4*E;for(let F=0;F<L.count;F++){let z=F*w;d===!0&&(r.fromBufferAttribute(L,F),b[C+z+0]=r.x,b[C+z+1]=r.y,b[C+z+2]=r.z,b[C+z+3]=0),p===!0&&(r.fromBufferAttribute(D,F),b[C+z+4]=r.x,b[C+z+5]=r.y,b[C+z+6]=r.z,b[C+z+7]=0),m===!0&&(r.fromBufferAttribute(R,F),b[C+z+8]=r.x,b[C+z+9]=r.y,b[C+z+10]=r.z,b[C+z+11]=R.itemSize===4?r.w:1)}}h={count:f,texture:v,size:new ke(y,M)},n.set(a,h),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let m=0;m<c.length;m++)d+=c[m];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function x1(i,e,t,n,r){let s=new WeakMap;function o(c){let u=r.render.frame,f=c.geometry,h=e.get(c,f);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return h}function a(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}function _1(i,e,t,n,r,s){let o=new Ct(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new dt;u.setAttribute("position",new Nt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Nt([0,2,0,0,2,0],2));let f=new Pa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ft(u,f),d=new ki(-1,1,1,-1,0,1),p=null,m=null,x=!1,g,_=null,T=[],y=!1,M=performance.now();this.setSize=function(b,v){o.setSize(b,v),a!==null&&a.setSize(b,v),l!==null&&l.setSize(b,v);for(let w=0;w<T.length;w++){let I=T[w];I.setSize&&I.setSize(b,v)}},this.setEffects=function(b){T=b,y=T.length>0&&T[0].isRenderPass===!0;let v=o.width,w=o.height;T.length>0&&a===null&&(a=new Ct(v,w,{type:Xt,depthBuffer:!1,stencilBuffer:!1}),l=new Ct(v,w,{type:Xt,depthBuffer:!1,stencilBuffer:!1}));let I=r===!0&&T.some(E=>E.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&c===null&&(c=new Fn(v,w),s===!0&&(c.format=yi,c.type=Tr)),o.dispose(),o.depthTexture=I?c:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let E=0;E<T.length;E++){let L=T[E];L.setSize&&L.setSize(v,w),I&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(b,v){if(x||b.toneMapping===Xn&&T.length===0)return!1;if(_=v,v!==null){let w=v.width,I=v.height;(o.width!==w||o.height!==I)&&this.setSize(w,I)}return y===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=Xn,!0},this.hasRenderPass=function(){return y},this.end=function(b){b.toneMapping=g,x=!0;let v=performance.now(),w=(v-M)/1e3;M=v;let I=o,E=a;for(let L=0;L<T.length;L++){let D=T[L];D.enabled!==!1&&(D.render(b,E,I,w),D.needsSwap!==!1&&(I=E,E=E===a?l:a))}if(p!==b.outputColorSpace||m!==b.toneMapping){p=b.outputColorSpace,m=b.toneMapping,f.defines={},ut.getTransfer(p)===xt&&(f.defines.SRGB_TRANSFER="");let L=v1[m];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=I.texture,b.setRenderTarget(_),b.render(h,d),_=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}function gs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=xd[r];if(s===void 0&&(s=new Float32Array(r),xd[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function nn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function rn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function zl(i,e){let t=vd[e];t===void 0&&(t=new Int32Array(e),vd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function y1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function b1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2fv(this.addr,e),rn(t,e)}}function M1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;i.uniform3fv(this.addr,e),rn(t,e)}}function S1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4fv(this.addr,e),rn(t,e)}}function w1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,n))return;bd.set(n),i.uniformMatrix2fv(this.addr,!1,bd),rn(t,n)}}function A1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,n))return;yd.set(n),i.uniformMatrix3fv(this.addr,!1,yd),rn(t,n)}}function T1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,n))return;_d.set(n),i.uniformMatrix4fv(this.addr,!1,_d),rn(t,n)}}function E1(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function R1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2iv(this.addr,e),rn(t,e)}}function C1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3iv(this.addr,e),rn(t,e)}}function I1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4iv(this.addr,e),rn(t,e)}}function P1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function L1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2uiv(this.addr,e),rn(t,e)}}function D1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3uiv(this.addr,e),rn(t,e)}}function N1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4uiv(this.addr,e),rn(t,e)}}function Ol(i){return i.version===0&&(i.compareFunction=Su,i.needsUpdate=!0),i}function F1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=Ol(Bd):s=Od,t.setTexture2D(e||s,r)}function U1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Vd,r)}function z1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Ol(kd):s=Hd,t.setTextureCube(e||s,r)}function O1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Gd,r)}function B1(i){switch(i){case 5126:return y1;case 35664:return b1;case 35665:return M1;case 35666:return S1;case 35674:return w1;case 35675:return A1;case 35676:return T1;case 5124:case 35670:return E1;case 35667:case 35671:return R1;case 35668:case 35672:return C1;case 35669:case 35673:return I1;case 5125:return P1;case 36294:return L1;case 36295:return D1;case 36296:return N1;case 35678:case 36198:case 36298:case 36306:case 35682:return F1;case 35679:case 36299:case 36307:return U1;case 35680:case 36300:case 36308:case 36293:return z1;case 36289:case 36303:case 36311:case 36292:return O1}}function k1(i,e){i.uniform1fv(this.addr,e)}function G1(i,e){let t=gs(e,this.size,2);i.uniform2fv(this.addr,t)}function V1(i,e){let t=gs(e,this.size,3);i.uniform3fv(this.addr,t)}function H1(i,e){let t=gs(e,this.size,4);i.uniform4fv(this.addr,t)}function W1(i,e){let t=gs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function q1(i,e){let t=gs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function X1(i,e){let t=gs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function $1(i,e){i.uniform1iv(this.addr,e)}function Z1(i,e){i.uniform2iv(this.addr,e)}function Y1(i,e){i.uniform3iv(this.addr,e)}function K1(i,e){i.uniform4iv(this.addr,e)}function J1(i,e){i.uniform1uiv(this.addr,e)}function Q1(i,e){i.uniform2uiv(this.addr,e)}function j1(i,e){i.uniform3uiv(this.addr,e)}function ev(i,e){i.uniform4uiv(this.addr,e)}function tv(i,e,t){let n=this.cache,r=e.length,s=zl(t,r);nn(n,s)||(i.uniform1iv(this.addr,s),rn(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=Ol(Bd):o=Od;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function nv(i,e,t){let n=this.cache,r=e.length,s=zl(t,r);nn(n,s)||(i.uniform1iv(this.addr,s),rn(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Vd,s[o])}function iv(i,e,t){let n=this.cache,r=e.length,s=zl(t,r);nn(n,s)||(i.uniform1iv(this.addr,s),rn(n,s));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Ol(kd):o=Hd;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function rv(i,e,t){let n=this.cache,r=e.length,s=zl(t,r);nn(n,s)||(i.uniform1iv(this.addr,s),rn(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Gd,s[o])}function sv(i){switch(i){case 5126:return k1;case 35664:return G1;case 35665:return V1;case 35666:return H1;case 35674:return W1;case 35675:return q1;case 35676:return X1;case 5124:case 35670:return $1;case 35667:case 35671:return Z1;case 35668:case 35672:return Y1;case 35669:case 35673:return K1;case 5125:return J1;case 36294:return Q1;case 36295:return j1;case 36296:return ev;case 35678:case 36198:case 36298:case 36306:case 35682:return tv;case 35679:case 36299:case 36307:return nv;case 35680:case 36300:case 36308:case 36293:return iv;case 36289:case 36303:case 36311:case 36292:return rv}}function Md(i,e){i.seq.push(e),i.map[e.id]=e}function ov(i,e,t){let n=i.name,r=n.length;for(Du.lastIndex=0;;){let s=Du.exec(n),o=Du.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Md(t,c===void 0?new Uu(a,i,e):new zu(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Ou(a),Md(t,f)),t=f}}}function Sd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function cv(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function uv(i){ut._getMatrix(wd,ut.workingColorSpace,i);let e=`mat3( ${wd.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case ks:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ad(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+cv(i.getShaderSource(e),a)}else return s}function hv(i,e){let t=uv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function dv(i,e){let t=fv[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function pv(){ut.getLuminanceCoefficients(Dl);let i=Dl.x.toFixed(4),e=Dl.y.toFixed(4),t=Dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(uo).join(`
`)}function gv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function xv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function uo(i){return i!==""}function Td(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ed(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Bu(i){return i.replace(vv,_v)}function _v(i,e){let t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Bu(t)}function Rd(i){return i.replace(yv,bv)}function bv(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Cd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Sv(i){return Mv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function Av(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":wv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function Ev(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Tv[i.combine]||"ENVMAP_BLENDING_NONE"}function Rv(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Sv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Av(t),f=Ev(t),h=mv(t),d=gv(s),p=r.createProgram(),m,x,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(uo).join(`
`),m.length>0&&(m+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(uo).join(`
`),x.length>0&&(x+=`
`)):(m=[Cd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(uo).join(`
`),x=[Cd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xn?"#define TONE_MAPPING":"",t.toneMapping!==Xn?it.tonemapping_pars_fragment:"",t.toneMapping!==Xn?dv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,hv("linearToOutputTexel",t.outputColorSpace),pv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(uo).join(`
`)),o=Bu(o),o=Td(o,t),o=Ed(o,t),a=Bu(a),a=Td(a,t),a=Ed(a,t),o=Rd(o),a=Rd(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,x=["#define varying in",t.glslVersion===Au?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Au?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let _=g+m+o,T=g+x+a,y=Sd(r,r.VERTEX_SHADER,_),M=Sd(r,r.FRAGMENT_SHADER,T);r.attachShader(p,y),r.attachShader(p,M),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function b(E){if(i.debug.checkShaderErrors){let L=r.getProgramInfoLog(p)||"",D=r.getShaderInfoLog(y)||"",R=r.getShaderInfoLog(M)||"",C=L.trim(),F=D.trim(),z=R.trim(),O=!0,k=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,p,y,M);else{let G=Ad(r,y,"vertex"),$=Ad(r,M,"fragment");$e("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+C+`
`+G+`
`+$)}else C!==""?Ye("WebGLProgram: Program Info Log:",C):(F===""||z==="")&&(k=!1);k&&(E.diagnostics={runnable:O,programLog:C,vertexShader:{log:F,prefix:m},fragmentShader:{log:z,prefix:x}})}r.deleteShader(y),r.deleteShader(M),v=new ds(r,p),w=xv(r,p)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=r.getProgramParameter(p,av)),I},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=lv++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=M,this}function Iv(i){return i===cr||i===oo||i===ao}function Pv(i,e,t,n,r,s){let o=new qs,a=new ku,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,w,I,E,L,D){let R=E.fog,C=L.geometry,F=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?E.environment:null,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,O=e.get(v.envMap||F,z),k=h[v.type],G=n.precision;v.precision!==null&&(G=n.getMaxPrecision(v.precision),G!==v.precision&&Ye("WebGLProgram.getParameters:",v.precision,"not supported, using",G,"instead."));let $=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,K=$!==void 0?$.length:0,ce=0;C.morphAttributes.position!==void 0&&(ce=1),C.morphAttributes.normal!==void 0&&(ce=2),C.morphAttributes.color!==void 0&&(ce=3);let ze,Z,ae,Ae;if(k){let ye=Mi[k];ze=ye.vertexShader,Z=ye.fragmentShader}else{ze=v.vertexShader,Z=v.fragmentShader;let ye=a.getVertexShaderStage(v),nt=a.getFragmentShaderStage(v);a.update(v,ye,nt),ae=ye.id,Ae=nt.id}let Fe=i.getRenderTarget(),me=i.state.buffers.depth.getReversed(),Le=L.isInstancedMesh===!0,tt=L.isBatchedMesh===!0,_e=!!v.map,Re=!!v.matcap,Qe=!!O,Ve=Qe&&O.isPMREMTexture===!0,St=!!v.aoMap,vt=!!v.lightMap,jt=!!v.bumpMap&&v.wireframe===!1,pt=!!v.normalMap,en=!!v.displacementMap,qt=!!v.emissiveMap,kt=!!v.metalnessMap,cn=!!v.roughnessMap,bn=v.anisotropy>0,V=v.clearcoat>0,Mn=v.diffuseRoughness>0,Mt=v.dispersion>0,_t=v.retroreflectivity>0,ge=v.iridescence>0,yt=v.sheen>0,Ge=v.transmission>0,qe=bn&&!!v.anisotropyMap,P=V&&!!v.clearcoatMap,A=V&&!!v.clearcoatNormalMap,X=V&&!!v.clearcoatRoughnessMap,re=Mn&&!!v.diffuseRoughnessMap,te=ge&&!!v.iridescenceMap,pe=ge&&!!v.iridescenceThicknessMap,xe=yt&&!!v.sheenColorMap,j=yt&&!!v.sheenRoughnessMap,ee=!!v.specularMap,he=!!v.specularColorMap,Ce=!!v.specularIntensityMap,U=Ge&&!!v.transmissionMap,J=Ge&&!!v.thicknessMap,se=!!v.gradientMap,fe=!!v.alphaMap,ve=v.alphaTest>0,de=!!v.alphaHash,He=!!v.extensions,oe=Xn;v.toneMapped&&(Fe===null||Fe.isXRRenderTarget===!0)&&(oe=i.toneMapping);let Xe=Ve?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Ie={shaderID:k,shaderType:v.type,shaderName:v.name,vertexShader:ze,fragmentShader:Z,defines:v.defines,customVertexShaderID:ae,customFragmentShaderID:Ae,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:G,batching:tt,batchingColor:tt&&L._colorsTexture!==null,instancing:Le,instancingColor:Le&&L.instanceColor!==null,instancingMorph:Le&&L.morphTexture!==null,outputColorSpace:Fe===null?i.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:_e,matcap:Re,envMap:Qe,envMapMode:Qe&&O.mapping,envMapPMREM:Ve,envMapMaxLod:Ve?Xe.length-1:null,envMapSize:Ve?Xe[0].width:null,aoMap:St,lightMap:vt,bumpMap:jt,normalMap:pt,displacementMap:en,emissiveMap:qt,normalMapObjectSpace:pt&&v.normalMapType===Jf,normalMapTangentSpace:pt&&v.normalMapType===Il,packedNormalMap:pt&&v.normalMapType===Il&&Iv(v.normalMap.format),metalnessMap:kt,roughnessMap:cn,anisotropy:bn,anisotropyMap:qe,clearcoat:V,clearcoatMap:P,clearcoatNormalMap:A,clearcoatRoughnessMap:X,diffuseRoughness:Mn,diffuseRoughnessMap:re,dispersion:Mt,retroreflection:_t,iridescence:ge,iridescenceMap:te,iridescenceThicknessMap:pe,sheen:yt,sheenColorMap:xe,sheenRoughnessMap:j,specularMap:ee,specularColorMap:he,specularIntensityMap:Ce,transmission:Ge,transmissionMap:U,thicknessMap:J,gradientMap:se,opaque:v.transparent===!1&&v.blending===hs&&v.alphaToCoverage===!1,alphaMap:fe,alphaTest:ve,alphaHash:de,combine:v.combine,mapUv:_e&&d(v.map.channel),aoMapUv:St&&d(v.aoMap.channel),lightMapUv:vt&&d(v.lightMap.channel),bumpMapUv:jt&&d(v.bumpMap.channel),normalMapUv:pt&&d(v.normalMap.channel),displacementMapUv:en&&d(v.displacementMap.channel),emissiveMapUv:qt&&d(v.emissiveMap.channel),metalnessMapUv:kt&&d(v.metalnessMap.channel),roughnessMapUv:cn&&d(v.roughnessMap.channel),anisotropyMapUv:qe&&d(v.anisotropyMap.channel),clearcoatMapUv:P&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:A&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:te&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(v.sheenRoughnessMap.channel),specularMapUv:ee&&d(v.specularMap.channel),specularColorMapUv:he&&d(v.specularColorMap.channel),specularIntensityMapUv:Ce&&d(v.specularIntensityMap.channel),transmissionMapUv:U&&d(v.transmissionMap.channel),thicknessMapUv:J&&d(v.thicknessMap.channel),alphaMapUv:fe&&d(v.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(pt||bn),vertexNormals:!!C.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!C.attributes.uv&&(_e||fe),fog:!!R,useFog:v.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||C.attributes.normal===void 0&&pt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:me,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:ce,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(ye=>ye.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:_e&&v.map.isVideoTexture===!0&&ut.getTransfer(v.map.colorSpace)===xt,decodeVideoTextureEmissive:qt&&v.emissiveMap.isVideoTexture===!0&&ut.getTransfer(v.emissiveMap.colorSpace)===xt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===It,flipSided:v.side===Ht,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:He&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&v.extensions.multiDraw===!0||tt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ie.vertexUv1s=l.has(1),Ie.vertexUv2s=l.has(2),Ie.vertexUv3s=l.has(3),l.clear(),Ie}function m(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)w.push(I),w.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(x(w,v),g(w,v)),w.push(v.customProgramCacheKey),w.join()}function x(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapPMREM),v.push(w.envMapMaxLod),v.push(w.envMapSize),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.diffuseRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbeGrids),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function g(v,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function _(v){let w=h[v.type],I;if(w){let E=Mi[w];I=ud.clone(E.uniforms)}else I=v.uniforms;return I}function T(v,w){let I=u.get(w);return I!==void 0?++I.usedTimes:(I=new Rv(i,w,v,r),c.push(I),u.set(w,I)),I}function y(v){if(--v.usedTimes===0){let w=c.indexOf(v);c[w]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function M(v){a.remove(v)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:_,acquireProgram:T,releaseProgram:y,releaseShaderCache:M,programs:c,dispose:b}}function Lv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Dv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Id(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Pd(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,p,m,x,g){let _=i[e];return _===void 0?(_={id:h.id,object:h,geometry:d,material:p,materialVariant:o(h),groupOrder:m,renderOrder:h.renderOrder,z:x,group:g},i[e]=_):(_.id=h.id,_.object=h,_.geometry=d,_.material=p,_.materialVariant=o(h),_.groupOrder=m,_.renderOrder=h.renderOrder,_.z=x,_.group=g),e++,_}function l(h,d,p,m,x,g,_){_.reversedDepth===!0&&(x=-x);let T=a(h,d,p,m,x,g);p.transmission>0?n.push(T):p.transparent===!0?r.push(T):t.push(T)}function c(h,d,p,m,x,g){let _=a(h,d,p,m,x,g);p.transmission>0?n.unshift(_):p.transparent===!0?r.unshift(_):t.unshift(_)}function u(h,d){t.length>1&&t.sort(h||Dv),n.length>1&&n.sort(d||Id),r.length>1&&r.sort(d||Id)}function f(){for(let h=e,d=i.length;h<d;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:f,sort:u}}function Nv(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new Pd,i.set(n,[o])):r>=s.length?(o=new Pd,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Fv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new Oe};break;case"SpotLight":t={position:new B,direction:new B,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function Uv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function Ov(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Bv(i){let e=new Fv,t=Uv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new B,s=new Ke,o=new Ke;function a(c){let u=0,f=0,h=0,d=0,p=0,m=0,x=0,g=0,_=0,T=0,y=0,M=0,b=0,v=0,w=0,I=0;c.sort(Ov);for(let L=0,D=c.length;L<D;L++){let R=c[L],C=R.color,F=R.intensity,z=R.distance,O=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===cr?O=R.shadow.map.texture:O=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=C.r*F,f+=C.g*F,h+=C.b*F;else if(R.isSunLight){let k=e.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let G=R.shadow,$=t.get(R);$.shadowIntensity=G.intensity,$.shadowBias=G.bias,$.shadowNormalBias=G.normalBias,$.shadowRadius=G.radius,$.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[p]=$,n.sunShadowMap[p]=O;let K=G.getViewportCount();for(let ce=0;ce<K;ce++)n.sunShadowMatrix[m+ce]=G.getMatrix(ce),n.sunShadowCascade[m+ce]=G._cascadeData[ce];m+=K,p++}n.sun[d]=k,d++}else if(R.isDirectionalLight){let k=e.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let G=R.shadow,$=t.get(R);$.shadowIntensity=G.intensity,$.shadowBias=G.bias,$.shadowNormalBias=G.normalBias,$.shadowRadius=G.radius,$.shadowMapSize=G.mapSize,n.directionalShadow[x]=$,n.directionalShadowMap[x]=O,n.directionalShadowMatrix[x]=R.shadow.matrix,M++}n.directional[x]=k,x++}else if(R.isSpotLight){let k=e.get(R);k.position.setFromMatrixPosition(R.matrixWorld),k.color.copy(C).multiplyScalar(F),k.distance=z,k.coneCos=Math.cos(R.angle),k.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),k.decay=R.decay,n.spot[_]=k;let G=R.shadow;if(R.map&&(n.spotLightMap[w]=R.map,w++,G.updateMatrices(R),R.castShadow&&I++),n.spotLightMatrix[_]=G.matrix,R.castShadow){let $=t.get(R);$.shadowIntensity=G.intensity,$.shadowBias=G.bias,$.shadowNormalBias=G.normalBias,$.shadowRadius=G.radius,$.shadowMapSize=G.mapSize,n.spotShadow[_]=$,n.spotShadowMap[_]=O,v++}_++}else if(R.isRectAreaLight){let k=e.get(R);k.color.copy(C).multiplyScalar(F),k.halfWidth.set(R.width*.5,0,0),k.halfHeight.set(0,R.height*.5,0),n.rectArea[T]=k,T++}else if(R.isPointLight){let k=e.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),k.distance=R.distance,k.decay=R.decay,R.castShadow){let G=R.shadow,$=t.get(R);$.shadowIntensity=G.intensity,$.shadowBias=G.bias,$.shadowNormalBias=G.normalBias,$.shadowRadius=G.radius,$.shadowMapSize=G.mapSize,$.shadowCameraNear=G.camera.near,$.shadowCameraFar=G.camera.far,n.pointShadow[g]=$,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=R.shadow.matrix,b++}n.point[g]=k,g++}else if(R.isHemisphereLight){let k=e.get(R);k.skyColor.copy(R.color).multiplyScalar(F),k.groundColor.copy(R.groundColor).multiplyScalar(F),n.hemi[y]=k,y++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let E=n.hash;(E.sunLength!==d||E.directionalLength!==x||E.pointLength!==g||E.spotLength!==_||E.rectAreaLength!==T||E.hemiLength!==y||E.numSunShadows!==p||E.numDirectionalShadows!==M||E.numPointShadows!==b||E.numSpotShadows!==v||E.numSpotMaps!==w)&&(n.sun.length=d,n.directional.length=x,n.spot.length=_,n.rectArea.length=T,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=m,n.sunShadowCascade.length=m,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+w-I,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=I,E.sunLength=d,E.directionalLength=x,E.pointLength=g,E.spotLength=_,E.rectAreaLength=T,E.hemiLength=y,E.numSunShadows=p,E.numDirectionalShadows=M,E.numPointShadows=b,E.numSpotShadows=v,E.numSpotMaps=w,n.version=zv++)}function l(c,u){let f=0,h=0,d=0,p=0,m=0,x=0,g=u.matrixWorldInverse;for(let _=0,T=c.length;_<T;_++){let y=c[_];if(y.isSunLight){let M=n.sun[f];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(g),f++}else if(y.isDirectionalLight){let M=n.directional[h];M.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(g),h++}else if(y.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let M=n.rectArea[m];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),o.identity(),s.copy(y.matrixWorld),s.premultiply(g),o.extractRotation(s),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let M=n.hemi[x];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function Ld(i){let e=new Bv(i),t=[],n=[],r=[];function s(f){u.camera=f,t.length=0,n.length=0,r.length=0}function o(f){f.isLightProbeGrid?r.push(f):t.push(f)}function a(f){n.push(f)}function l(){e.setup(t),r.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function kv(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Ld(i),e.set(r,[a])):s>=o.length?(a=new Ld(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function qv(i,e,t){let n=new rr,r=new ke,s=new ke,o=new rt,a=new ls,l=new La,c={},u=t.maxTextureSize,f={[qn]:Ht,[Ht]:qn,[It]:It},h=new At({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:Gv,fragmentShader:Vv}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new dt;p.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new ft(p,h),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wr;let g=this.type;this.render=function(b,v,w){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||b.length===0)return;this.type===Rf&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wr);let I=i.getRenderTarget(),E=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),D=i.state;D.setBlending(ni),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let R=g!==this.type;R&&v.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(F=>F.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,F=b.length;C<F;C++){let z=b[C],O=z.shadow;if(O===void 0){Ye("WebGLShadowMap:",z,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);let k=O.getFrameExtents();r.multiply(k),s.copy(O.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/k.x),r.x=s.x*k.x,O.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/k.y),r.y=s.y*k.y,O.mapSize.y=s.y));let G=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=G,O.map===null||R===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===us){if(z.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Ct(r.x,r.y,{format:cr,type:Xt,minFilter:Rt,magFilter:Rt,generateMipmaps:!1}),O.map.texture.name=z.name+".shadowMap",O.map.depthTexture=new Fn(r.x,r.y,En),O.map.depthTexture.name=z.name+".shadowMapDepth",O.map.depthTexture.format=mi,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ft,O.map.depthTexture.magFilter=Ft}else z.isPointLight?(O.map=new ho(r.x),O.map.depthTexture=new Ys(r.x,ii)):(O.map=new Ct(r.x,r.y),O.map.depthTexture=new Fn(r.x,r.y,ii)),O.map.depthTexture.name=z.name+".shadowMap",O.map.depthTexture.format=mi,this.type===wr?(O.map.depthTexture.compareFunction=G?Mu:bu,O.map.depthTexture.minFilter=Rt,O.map.depthTexture.magFilter=Rt):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ft,O.map.depthTexture.magFilter=Ft);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==r.x||O.map.height!==r.y)&&O.map.setSize(r.x,r.y);let $=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();z.isPointLight!==!0&&O.updateMatrices(z,w);let K=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:w.layers;for(let ce=0;ce<$;ce++){let ze=O.getCamera(ce);if(z.isPointLight){let Z=O.camera,ae=O.matrix,Ae=z.distance||Z.far;Ae!==Z.far&&(Z.far=Ae,Z.updateProjectionMatrix()),co.setFromMatrixPosition(z.matrixWorld),Z.position.copy(co),Nu.copy(Z.position),Nu.add(Hv[ce]),Z.up.copy(Wv[ce]),Z.lookAt(Nu),Z.updateMatrixWorld(),ae.makeTranslation(-co.x,-co.y,-co.z),Dd.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Dd,Z.coordinateSystem,Z.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,ce),i.clear();else{ce===0&&(i.setRenderTarget(O.map),i.clear());let Z=O.getViewport(ce);o.set(s.x*Z.x,s.y*Z.y,s.x*Z.z,s.y*Z.w),D.viewport(o)}n=O.getFrustum(ce),y(v,w,ze,z,K,this.type)}O.isPointLightShadow!==!0&&this.type===us&&_(O,w),O.needsUpdate=!1}g=this.type,x.needsUpdate=!1,i.setRenderTarget(I,E,L)};function _(b,v){let w=e.update(m);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new Ct(r.x,r.y,{format:cr,type:Xt}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(v,null,w,h,m,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(v,null,w,d,m,null)}function T(b,v,w,I){let E=null,L=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)E=L;else if(E=w.isPointLight===!0?l:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let D=E.uuid,R=v.uuid,C=c[D];C===void 0&&(C={},c[D]=C);let F=C[R];F===void 0&&(F=E.clone(),C[R]=F,v.addEventListener("dispose",M)),E=F}if(E.visible=v.visible,E.wireframe=v.wireframe,I===us?E.side=v.shadowSide!==null?v.shadowSide:v.side:E.side=v.shadowSide!==null?v.shadowSide:f[v.side],E.alphaMap=v.alphaMap,E.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,E.map=v.map,E.clipShadows=v.clipShadows,E.clippingPlanes=v.clippingPlanes,E.clipIntersection=v.clipIntersection,E.displacementMap=v.displacementMap,E.displacementScale=v.displacementScale,E.displacementBias=v.displacementBias,E.wireframeLinewidth=v.wireframeLinewidth,E.linewidth=v.linewidth,w.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let D=i.properties.get(E);D.light=w}return E}function y(b,v,w,I,E,L){if(b.visible===!1)return;if(b.layers.test(E)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===us)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let C=e.update(b),F=b.material;if(Array.isArray(F)){let z=C.groups;for(let O=0,k=z.length;O<k;O++){let G=z[O],$=F[G.materialIndex];if($&&$.visible){let K=T(b,$,I,L);b.onBeforeShadow(i,b,v,w,C,K,G),i.renderBufferDirect(w,null,C,K,b,G),b.onAfterShadow(i,b,v,w,C,K,G)}}}else if(F.visible){let z=T(b,F,I,L);b.onBeforeShadow(i,b,v,w,C,z,null),i.renderBufferDirect(w,null,C,z,b,null),b.onAfterShadow(i,b,v,w,C,z,null)}}let R=b.children;for(let C=0,F=R.length;C<F;C++)y(R[C],v,w,I,E,L)}function M(b){b.target.removeEventListener("dispose",M);for(let w in c){let I=c[w],E=b.target.uuid;E in I&&(I[E].dispose(),delete I[E])}}}function Xv(i,e){function t(){let U=!1,J=new rt,se=null,fe=new rt(0,0,0,0);return{setMask:function(ve){se!==ve&&!U&&(i.colorMask(ve,ve,ve,ve),se=ve)},setLocked:function(ve){U=ve},setClear:function(ve,de,He,oe,Xe){Xe===!0&&(ve*=oe,de*=oe,He*=oe),J.set(ve,de,He,oe),fe.equals(J)===!1&&(i.clearColor(ve,de,He,oe),fe.copy(J))},reset:function(){U=!1,se=null,fe.set(-1,0,0,0)}}}function n(){let U=!1,J=!1,se=null,fe=null,ve=null;return{setReversed:function(de){if(J!==de){let He=e.get("EXT_clip_control");de?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),J=de;let oe=ve;ve=null,this.setClear(oe)}},getReversed:function(){return J},setTest:function(de){de?me(i.DEPTH_TEST):Le(i.DEPTH_TEST)},setMask:function(de){se!==de&&!U&&(i.depthMask(de),se=de)},setFunc:function(de){if(J&&(de=ld[de]),fe!==de){switch(de){case ga:i.depthFunc(i.NEVER);break;case xa:i.depthFunc(i.ALWAYS);break;case va:i.depthFunc(i.LESS);break;case jr:i.depthFunc(i.LEQUAL);break;case _a:i.depthFunc(i.EQUAL);break;case ya:i.depthFunc(i.GEQUAL);break;case ba:i.depthFunc(i.GREATER);break;case Ma:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}fe=de}},setLocked:function(de){U=de},setClear:function(de){ve!==de&&(ve=de,J&&(de=1-de),i.clearDepth(de))},reset:function(){U=!1,se=null,fe=null,ve=null,J=!1}}}function r(){let U=!1,J=null,se=null,fe=null,ve=null,de=null,He=null,oe=null,Xe=null;return{setTest:function(Ie){U||(Ie?me(i.STENCIL_TEST):Le(i.STENCIL_TEST))},setMask:function(Ie){J!==Ie&&!U&&(i.stencilMask(Ie),J=Ie)},setFunc:function(Ie,ye,nt){(se!==Ie||fe!==ye||ve!==nt)&&(i.stencilFunc(Ie,ye,nt),se=Ie,fe=ye,ve=nt)},setOp:function(Ie,ye,nt){(de!==Ie||He!==ye||oe!==nt)&&(i.stencilOp(Ie,ye,nt),de=Ie,He=ye,oe=nt)},setLocked:function(Ie){U=Ie},setClear:function(Ie){Xe!==Ie&&(i.clearStencil(Ie),Xe=Ie)},reset:function(){U=!1,J=null,se=null,fe=null,ve=null,de=null,He=null,oe=null,Xe=null}}}let s=new t,o=new n,a=new r,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,p=[],m=null,x=!1,g=null,_=null,T=null,y=null,M=null,b=null,v=null,w=new Oe(0,0,0),I=0,E=!1,L=null,D=null,R=null,C=null,F=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,k=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(G)[1]),O=k>=1):G.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),O=k>=2);let $=null,K={},ce=i.getParameter(i.SCISSOR_BOX),ze=i.getParameter(i.VIEWPORT),Z=new rt().fromArray(ce),ae=new rt().fromArray(ze);function Ae(U,J,se,fe){let ve=new Uint8Array(4),de=i.createTexture();i.bindTexture(U,de),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<se;He++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,fe,0,i.RGBA,i.UNSIGNED_BYTE,ve):i.texImage2D(J+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ve);return de}let Fe={};Fe[i.TEXTURE_2D]=Ae(i.TEXTURE_2D,i.TEXTURE_2D,1),Fe[i.TEXTURE_CUBE_MAP]=Ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[i.TEXTURE_2D_ARRAY]=Ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Fe[i.TEXTURE_3D]=Ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),me(i.DEPTH_TEST),o.setFunc(jr),pt(!1),en(jc),me(i.CULL_FACE),vt(ni);function me(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function Le(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function tt(U,J){return U===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===J&&h[i.READ_FRAMEBUFFER]===J?!1:(i.bindFramebuffer(i.FRAMEBUFFER,J),h[i.DRAW_FRAMEBUFFER]=J,h[i.READ_FRAMEBUFFER]=J,!0):h[U]===J?!1:(i.bindFramebuffer(U,J),h[U]=J,!0)}function _e(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),h[U]||null}function Re(U,J){let se=p,fe=!1;if(U){se=d.get(J),se===void 0&&(se=[],d.set(J,se));let ve=U.textures;if(se.length!==ve.length||se[0]!==i.COLOR_ATTACHMENT0){for(let de=0,He=ve.length;de<He;de++)se[de]=i.COLOR_ATTACHMENT0+de;se.length=ve.length,fe=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,fe=!0);fe&&i.drawBuffers(se)}function Qe(U){return m!==U?(i.useProgram(U),m=U,!0):!1}let Ve={[Ar]:i.FUNC_ADD,[If]:i.FUNC_SUBTRACT,[Pf]:i.FUNC_REVERSE_SUBTRACT};Ve[Lf]=i.MIN,Ve[Df]=i.MAX;let St={[Nf]:i.ZERO,[Ff]:i.ONE,[Uf]:i.SRC_COLOR,[iu]:i.SRC_ALPHA,[Vf]:i.SRC_ALPHA_SATURATE,[kf]:i.DST_COLOR,[Of]:i.DST_ALPHA,[zf]:i.ONE_MINUS_SRC_COLOR,[ru]:i.ONE_MINUS_SRC_ALPHA,[Gf]:i.ONE_MINUS_DST_COLOR,[Bf]:i.ONE_MINUS_DST_ALPHA,[Hf]:i.CONSTANT_COLOR,[Wf]:i.ONE_MINUS_CONSTANT_COLOR,[qf]:i.CONSTANT_ALPHA,[Xf]:i.ONE_MINUS_CONSTANT_ALPHA};function vt(U,J,se,fe,ve,de,He,oe,Xe,Ie){if(U===ni){x===!0&&(Le(i.BLEND),x=!1);return}if(x===!1&&(me(i.BLEND),x=!0),U!==Cf){if(U!==g||Ie!==E){if((_!==Ar||M!==Ar)&&(i.blendEquation(i.FUNC_ADD),_=Ar,M=Ar),Ie)switch(U){case hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case eu:i.blendFunc(i.ONE,i.ONE);break;case tu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$e("WebGLState: Invalid blending: ",U);break}else switch(U){case hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case eu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case tu:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nu:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",U);break}T=null,y=null,b=null,v=null,w.set(0,0,0),I=0,g=U,E=Ie}return}ve=ve||J,de=de||se,He=He||fe,(J!==_||ve!==M)&&(i.blendEquationSeparate(Ve[J],Ve[ve]),_=J,M=ve),(se!==T||fe!==y||de!==b||He!==v)&&(i.blendFuncSeparate(St[se],St[fe],St[de],St[He]),T=se,y=fe,b=de,v=He),(oe.equals(w)===!1||Xe!==I)&&(i.blendColor(oe.r,oe.g,oe.b,Xe),w.copy(oe),I=Xe),g=U,E=!1}function jt(U,J){U.side===It?Le(i.CULL_FACE):me(i.CULL_FACE);let se=U.side===Ht;J&&(se=!se),pt(se),U.blending===hs&&U.transparent===!1?vt(ni):vt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);let fe=U.stencilWrite;a.setTest(fe),fe&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),kt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?me(i.SAMPLE_ALPHA_TO_COVERAGE):Le(i.SAMPLE_ALPHA_TO_COVERAGE)}function pt(U){L!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),L=U)}function en(U){U!==Tf?(me(i.CULL_FACE),U!==D&&(U===jc?i.cullFace(i.BACK):U===Ef?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Le(i.CULL_FACE),D=U}function qt(U){U!==R&&(O&&i.lineWidth(U),R=U)}function kt(U,J,se){U?(me(i.POLYGON_OFFSET_FILL),(C!==J||F!==se)&&(C=J,F=se,o.getReversed()&&(J=-J,se=-se),i.polygonOffset(J,se))):Le(i.POLYGON_OFFSET_FILL)}function cn(U){U?me(i.SCISSOR_TEST):Le(i.SCISSOR_TEST)}function bn(U){U===void 0&&(U=i.TEXTURE0+z-1),$!==U&&(i.activeTexture(U),$=U)}function V(U,J,se){se===void 0&&($===null?se=i.TEXTURE0+z-1:se=$);let fe=K[se];fe===void 0&&(fe={type:void 0,texture:void 0},K[se]=fe),(fe.type!==U||fe.texture!==J)&&($!==se&&(i.activeTexture(se),$=se),i.bindTexture(U,J||Fe[U]),fe.type=U,fe.texture=J)}function Mn(){let U=K[$];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Mt(){try{i.compressedTexImage2D(...arguments)}catch(U){$e("WebGLState:",U)}}function _t(){try{i.compressedTexImage3D(...arguments)}catch(U){$e("WebGLState:",U)}}function ge(){try{i.texSubImage2D(...arguments)}catch(U){$e("WebGLState:",U)}}function yt(){try{i.texSubImage3D(...arguments)}catch(U){$e("WebGLState:",U)}}function Ge(){try{i.compressedTexSubImage2D(...arguments)}catch(U){$e("WebGLState:",U)}}function qe(){try{i.compressedTexSubImage3D(...arguments)}catch(U){$e("WebGLState:",U)}}function P(){try{i.texStorage2D(...arguments)}catch(U){$e("WebGLState:",U)}}function A(){try{i.texStorage3D(...arguments)}catch(U){$e("WebGLState:",U)}}function X(){try{i.texImage2D(...arguments)}catch(U){$e("WebGLState:",U)}}function re(){try{i.texImage3D(...arguments)}catch(U){$e("WebGLState:",U)}}function te(U){return f[U]!==void 0?f[U]:i.getParameter(U)}function pe(U,J){f[U]!==J&&(i.pixelStorei(U,J),f[U]=J)}function xe(U){Z.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Z.copy(U))}function j(U){ae.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),ae.copy(U))}function ee(U,J){let se=c.get(J);se===void 0&&(se=new WeakMap,c.set(J,se));let fe=se.get(U);fe===void 0&&(fe=i.getUniformBlockIndex(J,U.name),i.uniformBlockBinding(J,fe,fe),se.set(U,fe))}function he(U,J,se){let ve=c.get(J).get(U);l[ve]!==se&&(i.bindBufferBase(i.UNIFORM_BUFFER,ve,se),l[ve]=se)}function Ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},$=null,K={},h={},l={},d=new WeakMap,p=[],m=null,x=!1,g=null,_=null,T=null,y=null,M=null,b=null,v=null,w=new Oe(0,0,0),I=0,E=!1,L=null,D=null,R=null,C=null,F=null,Z.set(0,0,i.canvas.width,i.canvas.height),ae.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:me,disable:Le,bindFramebuffer:tt,getBoundFramebuffer:_e,drawBuffers:Re,useProgram:Qe,setBlending:vt,setMaterial:jt,setFlipSided:pt,setCullFace:en,setLineWidth:qt,setPolygonOffset:kt,setScissorTest:cn,activeTexture:bn,bindTexture:V,unbindTexture:Mn,compressedTexImage2D:Mt,compressedTexImage3D:_t,texImage2D:X,texImage3D:re,pixelStorei:pe,getParameter:te,updateUBOMapping:ee,uniformBlockBinding:he,texStorage2D:P,texStorage3D:A,texSubImage2D:ge,texSubImage3D:yt,compressedTexSubImage2D:Ge,compressedTexSubImage3D:qe,scissor:xe,viewport:j,reset:Ce}}function $v(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ke,u=new WeakMap,f=new Set,h,d=new WeakMap,p=new Set,m=new FinalizationRegistry(P=>p.delete(P)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,A){return x?new OffscreenCanvas(P,A):Gs("canvas")}function _(P,A,X){let re=1,te=qe(P);if((te.width>X||te.height>X)&&(re=X/Math.max(te.width,te.height)),re<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let pe=Math.floor(re*te.width),xe=Math.floor(re*te.height);h===void 0&&(h=g(pe,xe));let j=A?g(pe,xe):h;return j.width=pe,j.height=xe,j.getContext("2d").drawImage(P,0,0,pe,xe),Ye("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+pe+"x"+xe+")."),j}else return"data"in P&&Ye("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),P;return P}function T(P){return P.type===En&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function y(P){i.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(P,A,X,re,te,pe=!1){if(P!==null){if(i[P]!==void 0)return i[P];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let xe;re&&(xe=e.get("EXT_texture_norm16"),xe||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=A;if(A===i.RED&&(X===i.FLOAT&&(j=i.R32F),X===i.HALF_FLOAT&&(j=i.R16F),X===i.UNSIGNED_BYTE&&(j=i.R8),X===i.UNSIGNED_SHORT&&xe&&(j=xe.R16_EXT),X===i.SHORT&&xe&&(j=xe.R16_SNORM_EXT)),A===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.R8UI),X===i.UNSIGNED_SHORT&&(j=i.R16UI),X===i.UNSIGNED_INT&&(j=i.R32UI),X===i.BYTE&&(j=i.R8I),X===i.SHORT&&(j=i.R16I),X===i.INT&&(j=i.R32I)),A===i.RG&&(X===i.FLOAT&&(j=i.RG32F),X===i.HALF_FLOAT&&(j=i.RG16F),X===i.UNSIGNED_BYTE&&(j=i.RG8),X===i.UNSIGNED_SHORT&&xe&&(j=xe.RG16_EXT),X===i.SHORT&&xe&&(j=xe.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.RG8UI),X===i.UNSIGNED_SHORT&&(j=i.RG16UI),X===i.UNSIGNED_INT&&(j=i.RG32UI),X===i.BYTE&&(j=i.RG8I),X===i.SHORT&&(j=i.RG16I),X===i.INT&&(j=i.RG32I)),A===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.RGB8UI),X===i.UNSIGNED_SHORT&&(j=i.RGB16UI),X===i.UNSIGNED_INT&&(j=i.RGB32UI),X===i.BYTE&&(j=i.RGB8I),X===i.SHORT&&(j=i.RGB16I),X===i.INT&&(j=i.RGB32I)),A===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),X===i.UNSIGNED_INT&&(j=i.RGBA32UI),X===i.BYTE&&(j=i.RGBA8I),X===i.SHORT&&(j=i.RGBA16I),X===i.INT&&(j=i.RGBA32I)),A===i.RGB&&(X===i.UNSIGNED_SHORT&&xe&&(j=xe.RGB16_EXT),X===i.SHORT&&xe&&(j=xe.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),A===i.RGBA){let ee=pe?ks:ut.getTransfer(te);X===i.FLOAT&&(j=i.RGBA32F),X===i.HALF_FLOAT&&(j=i.RGBA16F),X===i.UNSIGNED_BYTE&&(j=ee===xt?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&xe&&(j=xe.RGBA16_EXT),X===i.SHORT&&xe&&(j=xe.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function v(P,A){let X;return P?A===null||A===ii||A===Tr?X=i.DEPTH24_STENCIL8:A===En?X=i.DEPTH32F_STENCIL8:A===fs&&(X=i.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ii||A===Tr?X=i.DEPTH_COMPONENT24:A===En?X=i.DEPTH_COMPONENT32F:A===fs&&(X=i.DEPTH_COMPONENT16),X}function w(P,A){return T(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ft&&P.minFilter!==Rt?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function I(P){let A=new WeakRef(P);n.get(P).__ref=A,p.add(A),m.register(P,A,A)}function E(P){let A=n.get(P).__ref;A!==void 0&&(p.delete(A),m.unregister(A))}function L(P){R(P.target)}function D(P){C(P.target)}function R(P){P.removeEventListener("dispose",L),E(P),z(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&f.delete(P)}function C(P){P.removeEventListener("dispose",D),E(P),k(P)}function F(){for(let P of p){let A=P.deref();A!==void 0&&(A.isRenderTarget===!0?C(A):R(A))}p.clear(),f.clear()}function z(P){let A=n.get(P);if(A.__webglInit===void 0)return;let X=P.source,re=d.get(X);if(re){let te=re[A.__cacheKey];te.usedTimes--,te.usedTimes===0&&O(P),Object.keys(re).length===0&&d.delete(X)}n.remove(P)}function O(P){let A=n.get(P);i.deleteTexture(A.__webglTexture);let X=P.source,re=d.get(X);delete re[A.__cacheKey],o.memory.textures--}function k(P){let A=n.get(P);A.__depthDisposeCallback&&A.__depthDisposeCallback();let X=P.depthTexture;if(X&&X.renderTarget===P&&R(X),P.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(A.__webglFramebuffer[te]))for(let pe=0;pe<A.__webglFramebuffer[te].length;pe++)i.deleteFramebuffer(A.__webglFramebuffer[te][pe]);else i.deleteFramebuffer(A.__webglFramebuffer[te]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[te])}else{if(Array.isArray(A.__webglFramebuffer))for(let te=0;te<A.__webglFramebuffer.length;te++)i.deleteFramebuffer(A.__webglFramebuffer[te]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let te=0;te<A.__webglColorRenderbuffer.length;te++)A.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[te]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let re=P.textures;for(let te=0,pe=re.length;te<pe;te++){let xe=n.get(re[te]);xe.__webglTexture&&(i.deleteTexture(xe.__webglTexture),o.memory.textures--),n.remove(re[te])}n.remove(P)}let G=0;function $(){G=0}function K(){return G}function ce(P){G=P}function ze(){let P=G;return P>=r.maxTextures&&Ye("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+r.maxTextures),G+=1,P}function Z(P){let A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.mipmapsAutoUpdate),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function ae(P,A){let X=n.get(P);if(P.isVideoTexture&&yt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&X.__version!==P.version){let re=P.image;if(re===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{vt(X,P,A);return}}else P.isExternalTexture&&(X.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+A)}function Ae(P,A){let X=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){vt(X,P,A);return}else P.isExternalTexture&&(X.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+A)}function Fe(P,A){let X=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){vt(X,P,A);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+A)}function me(P,A){let X=n.get(P);if(P.version>0&&X.__version!==P.version){jt(X,P,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+A)}let Le={[Hn]:i.REPEAT,[di]:i.CLAMP_TO_EDGE,[Sa]:i.MIRRORED_REPEAT},tt={[Ft]:i.NEAREST,[Xa]:i.NEAREST_MIPMAP_NEAREST,[pu]:i.NEAREST_MIPMAP_LINEAR,[Rt]:i.LINEAR,[Yf]:i.LINEAR_MIPMAP_NEAREST,[gn]:i.LINEAR_MIPMAP_LINEAR},_e={[jf]:i.NEVER,[Su]:i.ALWAYS,[ed]:i.LESS,[bu]:i.LEQUAL,[td]:i.EQUAL,[Mu]:i.GEQUAL,[nd]:i.GREATER,[id]:i.NOTEQUAL};function Re(P,A){let X=A.magFilter,re=A.minFilter;if(A.type===En&&A.format!==mi&&A.format!==yi&&e.has("OES_texture_float_linear")===!1&&((X!==Ft||re!==Ft&&re!==Xa)&&pi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Ft,re=re!==Ft&&re!==Rt&&A.mipmaps.length>0?Xa:Ft),i.texParameteri(P,i.TEXTURE_WRAP_S,Le[A.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Le[A.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Le[A.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,tt[X]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,tt[re]),A.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,_e[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ft||A.minFilter!==pu&&A.minFilter!==gn||A.type===En&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let te=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Qe(P,A){let X=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",L),I(A));let re=A.source,te=d.get(re);te===void 0&&(te={},d.set(re,te));let pe=Z(A);if(pe!==P.__cacheKey){te[pe]===void 0&&(te[pe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),te[pe].usedTimes++;let xe=te[P.__cacheKey];xe!==void 0&&(te[P.__cacheKey].usedTimes--,xe.usedTimes===0&&O(A)),P.__cacheKey=pe,P.__webglTexture=te[pe].texture}return X}function Ve(P,A,X){return Math.floor(Math.floor(P/X)/A)}function St(P,A,X,re){let pe=P.updateRanges;if(pe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,X,re,A.data);else{pe.sort((Ce,U)=>Ce.start-U.start);let xe=0;for(let Ce=1;Ce<pe.length;Ce++){let U=pe[xe],J=pe[Ce],se=U.start+U.count,fe=Ve(J.start,A.width,4),ve=Ve(U.start,A.width,4);J.start<=se+1&&fe===ve&&Ve(J.start+J.count-1,A.width,4)===fe?U.count=Math.max(U.count,J.start+J.count-U.start):(++xe,pe[xe]=J)}pe.length=xe+1;let j=t.getParameter(i.UNPACK_ROW_LENGTH),ee=t.getParameter(i.UNPACK_SKIP_PIXELS),he=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let Ce=0,U=pe.length;Ce<U;Ce++){let J=pe[Ce],se=Math.floor(J.start/4),fe=Math.ceil(J.count/4),ve=se%A.width,de=Math.floor(se/A.width),He=fe,oe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(i.UNPACK_SKIP_ROWS,de),t.texSubImage2D(i.TEXTURE_2D,0,ve,de,He,oe,X,re,A.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,j),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,he)}}function vt(P,A,X){let re=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(re=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(re=i.TEXTURE_3D);let te=Qe(P,A),pe=A.source;t.bindTexture(re,P.__webglTexture,i.TEXTURE0+X);let xe=n.get(pe);if(pe.version!==xe.__version||te===!0){if(t.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let oe=ut.getPrimaries(ut.workingColorSpace),Xe=A.colorSpace===Vi?null:ut.getPrimaries(A.colorSpace),Ie=A.colorSpace===Vi||oe===Xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let ee=_(A.image,!1,r.maxTextureSize);ee=Ge(A,ee);let he=s.convert(A.format,A.colorSpace),Ce=s.convert(A.type),U=b(A.internalFormat,he,Ce,A.normalized,A.colorSpace,A.isVideoTexture);Re(re,A);let J,se=A.mipmaps,fe=A.isVideoTexture!==!0,ve=xe.__version===void 0||te===!0,de=pe.dataReady,He=w(A,ee);if(A.isDepthTexture)U=v(A.format===yi,A.type),ve&&(fe?t.texStorage2D(i.TEXTURE_2D,1,U,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,U,ee.width,ee.height,0,he,Ce,null));else if(A.isDataTexture)if(se.length>0){fe&&ve&&t.texStorage2D(i.TEXTURE_2D,He,U,se[0].width,se[0].height);for(let oe=0,Xe=se.length;oe<Xe;oe++)J=se[oe],fe?de&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,J.width,J.height,he,Ce,J.data):t.texImage2D(i.TEXTURE_2D,oe,U,J.width,J.height,0,he,Ce,J.data);A.generateMipmaps=!1}else fe?(ve&&t.texStorage2D(i.TEXTURE_2D,He,U,ee.width,ee.height),de&&St(A,ee,he,Ce)):t.texImage2D(i.TEXTURE_2D,0,U,ee.width,ee.height,0,he,Ce,ee.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){fe&&ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,He,U,se[0].width,se[0].height,ee.depth);for(let oe=0,Xe=se.length;oe<Xe;oe++)if(J=se[oe],A.format!==xn)if(he!==null)if(fe){if(de)if(A.layerUpdates.size>0){let Ie=Pu(J.width,J.height,A.format,A.type);for(let ye of A.layerUpdates){let nt=J.data.subarray(ye*Ie/J.data.BYTES_PER_ELEMENT,(ye+1)*Ie/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,ye,J.width,J.height,1,he,nt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,J.width,J.height,ee.depth,he,J.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,U,J.width,J.height,ee.depth,0,J.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?de&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,J.width,J.height,ee.depth,he,Ce,J.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,U,J.width,J.height,ee.depth,0,he,Ce,J.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{fe&&ve&&t.texStorage2D(i.TEXTURE_2D,He,U,se[0].width,se[0].height);for(let oe=0,Xe=se.length;oe<Xe;oe++)J=se[oe],A.format!==xn?he!==null?fe?de&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,J.width,J.height,he,J.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,U,J.width,J.height,0,J.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?de&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,J.width,J.height,he,Ce,J.data):t.texImage2D(i.TEXTURE_2D,oe,U,J.width,J.height,0,he,Ce,J.data)}else if(A.isDataArrayTexture)if(fe){if(ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,He,U,ee.width,ee.height,ee.depth),de)if(A.layerUpdates.size>0){let oe=Pu(ee.width,ee.height,A.format,A.type);for(let Xe of A.layerUpdates){let Ie=ee.data.subarray(Xe*oe/ee.data.BYTES_PER_ELEMENT,(Xe+1)*oe/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xe,ee.width,ee.height,1,he,Ce,Ie)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,he,Ce,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,U,ee.width,ee.height,ee.depth,0,he,Ce,ee.data);else if(A.isData3DTexture)fe?(ve&&t.texStorage3D(i.TEXTURE_3D,He,U,ee.width,ee.height,ee.depth),de&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,he,Ce,ee.data)):t.texImage3D(i.TEXTURE_3D,0,U,ee.width,ee.height,ee.depth,0,he,Ce,ee.data);else if(A.isFramebufferTexture){if(ve)if(fe)t.texStorage2D(i.TEXTURE_2D,He,U,ee.width,ee.height);else{let oe=ee.width,Xe=ee.height;for(let Ie=0;Ie<He;Ie++)t.texImage2D(i.TEXTURE_2D,Ie,U,oe,Xe,0,he,Ce,null),oe>>=1,Xe>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let oe=i.canvas;if(oe.getAttribute("content")!=="drawable"&&oe.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==oe){oe.appendChild(ee),f.add(A),oe.onpaint=nt=>{let Bt=nt.changedElements;for(let Rn of f)Bt.includes(Rn.image)&&(Rn.needsUpdate=!0)},oe.requestPaint();return}let Xe;try{Xe=oe.getElementImageDefaultSize(ee)}catch(nt){if(nt.name!=="InvalidStateError")throw nt;oe.requestPaint();return}let Ie=Math.ceil(Xe.width),ye=Math.ceil(Xe.height);if(Ie===0||ye===0)return;(ve||P.__width!==Ie||P.__height!==ye)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ie,ye,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=Ie,P.__height=ye),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ee,{width:Ie,height:ye}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(se.length>0){if(fe&&ve){let oe=qe(se[0]);t.texStorage2D(i.TEXTURE_2D,He,U,oe.width,oe.height)}for(let oe=0,Xe=se.length;oe<Xe;oe++)J=se[oe],fe?de&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,he,Ce,J):t.texImage2D(i.TEXTURE_2D,oe,U,he,Ce,J);A.generateMipmaps=!1}else if(fe){if(ve){let oe=qe(ee);t.texStorage2D(i.TEXTURE_2D,He,U,oe.width,oe.height)}de&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he,Ce,ee)}else t.texImage2D(i.TEXTURE_2D,0,U,he,Ce,ee);T(A)&&A.mipmapsAutoUpdate===!0&&y(re),xe.__version=pe.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function jt(P,A,X){if(A.image.length!==6)return;let re=Qe(P,A),te=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+X);let pe=n.get(te);if(te.version!==pe.__version||re===!0){t.activeTexture(i.TEXTURE0+X);let xe=ut.getPrimaries(ut.workingColorSpace),j=A.colorSpace===Vi?null:ut.getPrimaries(A.colorSpace),ee=A.colorSpace===Vi||xe===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let he=A.isCompressedTexture||A.image[0].isCompressedTexture,Ce=A.image[0]&&A.image[0].isDataTexture,U=[];for(let ye=0;ye<6;ye++)!he&&!Ce?U[ye]=_(A.image[ye],!0,r.maxCubemapSize):U[ye]=Ce?A.image[ye].image:A.image[ye],U[ye]=Ge(A,U[ye]);let J=U[0],se=s.convert(A.format,A.colorSpace),fe=s.convert(A.type),ve=b(A.internalFormat,se,fe,A.normalized,A.colorSpace),de=A.isVideoTexture!==!0,He=pe.__version===void 0||re===!0,oe=te.dataReady,Xe=w(A,J);Re(i.TEXTURE_CUBE_MAP,A);let Ie;if(A.isDepthTexture){if(ve=v(A.format===yi,A.type),He)if(de)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ve,J.width,J.height);else for(let ye=0;ye<6;ye++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ve,J.width,J.height,0,se,fe,null)}else if(he){de&&He&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,ve,J.width,J.height);for(let ye=0;ye<6;ye++){Ie=U[ye].mipmaps;for(let nt=0;nt<Ie.length;nt++){let Bt=Ie[nt];A.format!==xn?se!==null?de?oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,nt,0,0,Bt.width,Bt.height,se,Bt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,nt,ve,Bt.width,Bt.height,0,Bt.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):de?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,nt,0,0,Bt.width,Bt.height,se,fe,Bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,nt,ve,Bt.width,Bt.height,0,se,fe,Bt.data)}}}else{if(Ie=A.mipmaps,de&&He){Ie.length>0&&Xe++;let ye=qe(U[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,ve,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(Ce){de?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,U[ye].width,U[ye].height,se,fe,U[ye].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ve,U[ye].width,U[ye].height,0,se,fe,U[ye].data);for(let nt=0;nt<Ie.length;nt++){let Rn=Ie[nt].image[ye].image;de?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,nt+1,0,0,Rn.width,Rn.height,se,fe,Rn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,nt+1,ve,Rn.width,Rn.height,0,se,fe,Rn.data)}}else{de?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,se,fe,U[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ve,se,fe,U[ye]);for(let nt=0;nt<Ie.length;nt++){let Bt=Ie[nt];de?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,nt+1,0,0,se,fe,Bt.image[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,nt+1,ve,se,fe,Bt.image[ye])}}}T(A)&&A.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),pe.__version=te.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function pt(P,A,X,re,te,pe){let xe=s.convert(X.format,X.colorSpace),j=s.convert(X.type),ee=b(X.internalFormat,xe,j,X.normalized,X.colorSpace),he=n.get(A),Ce=n.get(X);if(Ce.__renderTarget=A,!he.__hasExternalTextures){let U=Math.max(1,A.width>>pe),J=Math.max(1,A.height>>pe);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,pe,ee,U,J,A.depth,0,xe,j,null):t.texImage2D(te,pe,ee,U,J,0,xe,j,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),ge(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,te,Ce.__webglTexture,0,_t(A)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,re,te,Ce.__webglTexture,pe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function en(P,A,X){if(i.bindRenderbuffer(i.RENDERBUFFER,P),A.depthBuffer){let re=A.depthTexture,te=re&&re.isDepthTexture?re.type:null,pe=v(A.stencilBuffer,te),xe=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ge(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t(A),pe,A.width,A.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t(A),pe,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,pe,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,P)}else{let re=A.textures;for(let te=0;te<re.length;te++){let pe=re[te],xe=s.convert(pe.format,pe.colorSpace),j=s.convert(pe.type),ee=b(pe.internalFormat,xe,j,pe.normalized,pe.colorSpace);ge(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t(A),ee,A.width,A.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t(A),ee,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ee,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function qt(P,A,X){let re=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=n.get(A.depthTexture);te.__renderTarget=A;let pe=re?A.depthTexture.image[0]:A.depthTexture.image;(!te.__webglTexture||pe.width!==A.width||pe.height!==A.height)&&(pe.width=A.width,pe.height=A.height,A.depthTexture.needsUpdate=!0),re?me(A.depthTexture,0):ae(A.depthTexture,0);let xe=te.__webglTexture,j=_t(A),ee=re?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,he=A.depthTexture.format===yi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===mi)ge(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,ee,xe,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,he,ee,xe,0);else if(A.depthTexture.format===yi)ge(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,ee,xe,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,he,ee,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function kt(P){let A=n.get(P),X=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){let re=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),re){let te=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,re.removeEventListener("dispose",te)};re.addEventListener("dispose",te),A.__depthDisposeCallback=te}A.__boundDepthTexture=re}if(P.depthTexture&&!A.__autoAllocateDepthBuffer)if(X)for(let re=0;re<6;re++)qt(A.__webglFramebuffer[re],P,re);else P.texture.mipmaps.length>0?qt(A.__webglFramebuffer[0],P,0):qt(A.__webglFramebuffer,P,0);else if(X){A.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[re]),A.__webglDepthbuffer[re]===void 0)A.__webglDepthbuffer[re]=i.createRenderbuffer(),en(A.__webglDepthbuffer[re],P,!1);else{let te=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=A.__webglDepthbuffer[re];i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,pe)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),en(A.__webglDepthbuffer,P,!1);else{let te=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,pe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function cn(P,A,X){let re=n.get(P);A!==void 0&&pt(re.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&kt(P)}function bn(P){let A=P.texture,X=n.get(P),re=n.get(A);P.addEventListener("dispose",D),I(P);let te=P.textures,pe=P.isWebGLCubeRenderTarget===!0,xe=te.length>1;if(xe||(re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture()),re.__version=A.version,o.memory.textures++),pe){X.__webglFramebuffer=[];for(let j=0;j<6;j++)if(A.mipmaps.length>0){X.__webglFramebuffer[j]=[];for(let ee=0;ee<A.mipmaps.length;ee++)X.__webglFramebuffer[j][ee]=i.createFramebuffer()}else X.__webglFramebuffer[j]=i.createFramebuffer()}else{if(A.mipmaps.length>0){X.__webglFramebuffer=[];for(let j=0;j<A.mipmaps.length;j++)X.__webglFramebuffer[j]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(xe)for(let j=0,ee=te.length;j<ee;j++){let he=n.get(te[j]);he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&ge(P)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let j=0;j<te.length;j++){let ee=te[j];X.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[j]);let he=s.convert(ee.format,ee.colorSpace),Ce=s.convert(ee.type),U=b(ee.internalFormat,he,Ce,ee.normalized,ee.colorSpace,P.isXRRenderTarget===!0),J=_t(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,U,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,X.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),en(X.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pe){t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),Re(i.TEXTURE_CUBE_MAP,A);for(let j=0;j<6;j++)if(A.mipmaps.length>0)for(let ee=0;ee<A.mipmaps.length;ee++)pt(X.__webglFramebuffer[j][ee],P,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ee);else pt(X.__webglFramebuffer[j],P,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);T(A)?y(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(xe){for(let j=0,ee=te.length;j<ee;j++){let he=te[j],Ce=n.get(he),U=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(U=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(U,Ce.__webglTexture),Re(U,he),pt(X.__webglFramebuffer,P,he,i.COLOR_ATTACHMENT0+j,U,0),T(he)&&y(U)}t.unbindTexture()}else{let j=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(j=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,re.__webglTexture),Re(j,A),A.mipmaps.length>0)for(let ee=0;ee<A.mipmaps.length;ee++)pt(X.__webglFramebuffer[ee],P,A,i.COLOR_ATTACHMENT0,j,ee);else pt(X.__webglFramebuffer,P,A,i.COLOR_ATTACHMENT0,j,0);T(A)?y(j):A.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&kt(P)}function V(P){let A=P.textures;for(let X=0,re=A.length;X<re;X++){let te=A[X];if(T(te)&&te.mipmapsAutoUpdate===!0){let pe=M(P),xe=n.get(te).__webglTexture;t.bindTexture(pe,xe),y(pe),t.unbindTexture()}}}let Mn=[];function Mt(P){if(P.samples>0){if(ge(P)===!1){let A=P.textures,X=P.width,re=P.height,te=i.COLOR_BUFFER_BIT,pe=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=n.get(P),j=A.length>1;if(j)for(let he=0;he<A.length;he++)t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let he=0;he<A.length;he++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xe.__webglColorRenderbuffer[he]);let Ce=n.get(A[he]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ce,0)}i.blitFramebuffer(0,0,X,re,0,0,X,re,te,i.NEAREST),l===!0&&(Mn.length=0,Mn.push(i.COLOR_ATTACHMENT0+he),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Mn.push(pe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Mn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let he=0;he<A.length;he++){t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,xe.__webglColorRenderbuffer[he]);let Ce=n.get(A[he]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,Ce,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let A=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function _t(P){return Math.min(r.maxSamples,P.samples)}function ge(P){let A=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function yt(P){let A=o.render.frame;u.get(P)!==A&&(u.set(P,A),P.update())}function Ge(P,A){let X=P.colorSpace,re=P.format,te=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||X!==Bs&&X!==Vi&&(ut.getTransfer(X)===xt?(re!==xn||te!==zt)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",X)),A}function qe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=ze,this.resetTextureUnits=$,this.getTextureUnits=K,this.setTextureUnits=ce,this.setTexture2D=ae,this.setTexture2DArray=Ae,this.setTexture3D=Fe,this.setTextureCube=me,this.rebindTextures=cn,this.setupRenderTarget=bn,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=ge,this.dispose=F}function Zv(i,e){function t(n,r=Vi){let s,o=ut.getTransfer(r);if(n===zt)return i.UNSIGNED_BYTE;if(n===Za)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ya)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===mu)return i.BYTE;if(n===gu)return i.SHORT;if(n===fs)return i.UNSIGNED_SHORT;if(n===$a)return i.INT;if(n===ii)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===Xt)return i.HALF_FLOAT;if(n===_u)return i.ALPHA;if(n===yu)return i.RGB;if(n===xn)return i.RGBA;if(n===mi)return i.DEPTH_COMPONENT;if(n===yi)return i.DEPTH_STENCIL;if(n===Ka)return i.RED;if(n===Ja)return i.RED_INTEGER;if(n===cr)return i.RG;if(n===Qa)return i.RG_INTEGER;if(n===ja)return i.RGBA_INTEGER;if(n===no||n===io||n===ro||n===so)if(o===xt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===no)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===io)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ro)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===so)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===no)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===io)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ro)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===so)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===el||n===tl||n===nl||n===il)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===el)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===tl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===il)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rl||n===sl||n===ol||n===al||n===ll||n===oo||n===cl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===rl||n===sl)return o===xt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ol)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===al)return s.COMPRESSED_R11_EAC;if(n===ll)return s.COMPRESSED_SIGNED_R11_EAC;if(n===oo)return s.COMPRESSED_RG11_EAC;if(n===cl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ul||n===hl||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===vl||n===_l||n===yl||n===bl||n===Ml||n===Sl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ul)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===hl)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fl)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===dl)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pl)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ml)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gl)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xl)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vl)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_l)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yl)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bl)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ml)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sl)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wl||n===Al||n===Tl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===wl)return o===xt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Al)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===El||n===Rl||n===ao||n===Cl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===El)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Rl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ao)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Tr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function Qv(i,e){function t(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function n(x,g){g.color.getRGB(x.fogColor.value,Ru(i)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function r(x,g,_,T,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(x,g):g.isMeshLambertMaterial?(s(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(x,g),f(x,g)):g.isMeshPhongMaterial?(s(x,g),u(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(x,g),h(x,g),g.isMeshPhysicalMaterial&&d(x,g,y)):g.isMeshMatcapMaterial?(s(x,g),p(x,g)):g.isMeshDepthMaterial?s(x,g):g.isMeshDistanceMaterial?(s(x,g),m(x,g)):g.isMeshNormalMaterial?s(x,g):g.isLineBasicMaterial?(o(x,g),g.isLineDashedMaterial&&a(x,g)):g.isPointsMaterial?l(x,g,_,T):g.isSpriteMaterial?c(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,t(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,t(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===Ht&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,t(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===Ht&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,t(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,t(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);let _=e.get(g),T=_.envMap,y=_.envMapRotation;T&&(x.envMap.value=T,x.envMapRotation.value.setFromMatrix4(Jv.makeRotationFromEuler(y)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Wd),x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,x.aoMapTransform))}function o(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,t(g.map,x.mapTransform))}function a(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function l(x,g,_,T){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*_,x.scale.value=T*.5,g.map&&(x.map.value=g.map,t(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function c(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,t(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function u(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function f(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function h(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function d(x,g,_){x.ior.value=g.ior,g.diffuseRoughness>0&&(x.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ht&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.retroreflectivity>0&&(x.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=_.texture,x.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,g){g.matcap&&(x.matcap.value=g.matcap)}function m(x,g){let _=e.get(g).light;x.referencePosition.value.setFromMatrixPosition(_.matrixWorld),x.nearDistance.value=_.shadow.camera.near,x.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function jv(i,e,t,n){let r={},s={};function o(_,T){let y=T.program;n.uniformBlockBinding(_,y,r[_.id])}function a(_,T){let y=r[_.id];y===void 0&&(p(_),y=l(_),r[_.id]=y,_.addEventListener("dispose",x));let M=T.program;n.updateUBOMapping(_,M);let b=e.render.frame;s[_.id]!==b&&(c(_),s[_.id]=b)}function l(_){let T=i.createBuffer(),y=_.__size,M=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,y,M),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(_){let T=r[_.id],y=_.uniforms,M=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let b=0,v=y.length;b<v;b++){let w=y[b];if(Array.isArray(w))for(let I=0,E=w.length;I<E;I++)u(w[I],b,I,M);else u(w,b,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,T,y,M){if(h(_,T,y,M)===!0){let b=_.__offset,v=_.value;if(Array.isArray(v)){let w=0;for(let I=0;I<v.length;I++){let E=v[I],L=m(E,!0);f(E,_.__data,w),w+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,_.__data)}}function f(_,T,y){typeof _=="number"||typeof _=="boolean"?T[y]=_:_.isMatrix3?(T[y]=_.elements[0],T[y+1]=_.elements[1],T[y+2]=_.elements[2],T[y+3]=0,T[y+4]=_.elements[3],T[y+5]=_.elements[4],T[y+6]=_.elements[5],T[y+7]=0,T[y+8]=_.elements[6],T[y+9]=_.elements[7],T[y+10]=_.elements[8],T[y+11]=0):ArrayBuffer.isView(_)?T.set(_.subarray(0,T.length-y),y):_.toArray(T,y)}function h(_,T,y,M){let b=_.value,v=T+"_"+y;if(Array.isArray(b)){M[v]===void 0&&(M[v]=[]);let w=M[v],I=!1;for(let E=0;E<b.length;E++)d(b[E],w,E)===!0&&(I=!0);return I}return d(b,M,v)}function d(_,T,y){if(T[y]===void 0)return typeof _=="number"||typeof _=="boolean"?T[y]=_:ArrayBuffer.isView(_)?T[y]=_.slice():T[y]=_.clone(),!0;{let M=T[y];if(typeof _=="number"||typeof _=="boolean"){if(M!==_)return T[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(M.equals(_)===!1)return M.copy(_),!0}}return!1}function p(_){let T=_.uniforms,y=0,M=16;for(let v=0,w=T.length;v<w;v++){let I=Array.isArray(T[v])?T[v]:[T[v]];for(let E=0,L=I.length;E<L;E++){let D=I[E],R=Array.isArray(D.value)?D.value:[D.value],C=Array.isArray(T[v])||Array.isArray(D.value),F=y;for(let O=0,k=R.length;O<k;O++){let G=R[O],$=m(G,C),K=y%M,ce=K%$.boundary,ze=K+ce;y+=ce,ze!==0&&M-ze<$.storage&&(y+=M-ze),O===0&&(F=y),y+=$.storage}let z=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new z((y-F)/Float32Array.BYTES_PER_ELEMENT),D.__offset=F}}let b=y%M;return b>0&&(y+=M-b),_.__size=y,_.__cache={},this}function m(_,T){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",_),T===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function x(_){let T=_.target;T.removeEventListener("dispose",x),i.deleteBuffer(r[T.id]),delete r[T.id],delete s[T.id]}function g(){for(let _ in r)i.deleteBuffer(r[_]);r={},s={}}return{bind:o,update:a,dispose:g}}function t_(){return bi===null&&(bi=new Oi(e_,16,16,cr,Xt),bi.name="DFG_LUT",bi.minFilter=Rt,bi.magFilter=Rt,bi.wrapS=di,bi.wrapT=di,bi.generateMipmaps=!1,bi.needsUpdate=!0),bi}var mm,gm,xm,vm,_m,ym,bm,Mm,Sm,wm,Am,Tm,Em,Rm,Cm,Im,Pm,Lm,Dm,Nm,Fm,Um,zm,Om,Bm,km,Gm,Vm,Hm,Wm,qm,Xm,$m,Zm,Ym,Km,Jm,Qm,jm,eg,tg,ng,ig,rg,sg,og,ag,lg,cg,ug,hg,fg,dg,pg,mg,gg,xg,vg,_g,yg,bg,Mg,Sg,wg,Ag,Tg,Eg,Rg,Cg,Ig,Pg,Lg,Dg,Ng,Fg,Ug,zg,Og,Bg,kg,Gg,Vg,Hg,Wg,qg,Xg,$g,Zg,Yg,Kg,Jg,Qg,jg,ex,tx,nx,ix,rx,sx,ox,ax,lx,cx,ux,hx,fx,dx,px,mx,gx,xx,vx,_x,yx,bx,Mx,Sx,wx,Ax,Tx,Ex,Rx,Cx,Ix,Px,Lx,Dx,Nx,Fx,Ux,zx,Ox,Bx,kx,Gx,Vx,Hx,Wx,qx,Xx,$x,it,ho,Nl,Zx,md,Yx,Fu,Se,Mi,Ll,Jx,Fd,gd,i1,r1,Ud,zd,s1,o1,a1,ps,v1,Od,Bd,kd,Gd,Vd,Hd,xd,vd,_d,yd,bd,Uu,zu,Ou,Du,ds,av,lv,wd,fv,Dl,vv,yv,Mv,wv,Tv,Cv,ku,Gu,zv,Gv,Vv,Hv,Wv,Dd,co,Nu,Yv,Kv,Vu,Hu,Jv,Wd,e_,bi,Ul,Jt=Et(()=>{Lu();Lu();mm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gm=`#ifdef USE_ALPHAHASH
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
#endif`,xm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_m=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ym=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bm=`#ifdef USE_AOMAP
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
#endif`,Mm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sm=`#ifdef USE_BATCHING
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
#endif`,wm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Am=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Em=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rm=`#ifdef USE_IRIDESCENCE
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
#endif`,Cm=`#ifdef USE_BUMPMAP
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
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Om=`#define PI 3.141592653589793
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
} // validated`,Bm=`vec3 transformedNormal = objectNormal;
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
#endif`,km=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wm="gl_FragColor = linearToOutputTexel( gl_FragColor );",qm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xm=`#ifdef USE_ENVMAP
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
#endif`,$m=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Zm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Km=`#ifdef USE_ENVMAP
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
#endif`,Jm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,eg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tg=`#ifdef USE_GRADIENTMAP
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
}`,ng=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ig=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,og=`#ifdef USE_ANISOTROPY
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
#endif`,ag=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hg=`PhysicalMaterial material;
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
#endif`,fg=`uniform sampler2D dfgLUT;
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
}`,dg=`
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
#endif`,pg=`#if defined( RE_IndirectDiffuse )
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
#endif`,mg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,xg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_g=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wg=`#if defined( USE_POINTS_UV )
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
#endif`,Ag=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Eg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Cg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ig=`#ifdef USE_MORPHTARGETS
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
#endif`,Pg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Dg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ug=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,zg=`#ifdef USE_NORMALMAP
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
#endif`,Og=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$g=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jg=`float getShadowMask() {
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
}`,ex=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tx=`#ifdef USE_SKINNING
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
#endif`,nx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ix=`#ifdef USE_SKINNING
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
#endif`,rx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ox=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ax=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lx=`#ifdef USE_TRANSMISSION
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
#endif`,cx=`#ifdef USE_TRANSMISSION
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
#endif`,ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,px=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mx=`uniform sampler2D t2D;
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
}`,gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xx=`uniform float backgroundBlurriness;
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
}`,vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_x=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yx=`#include <common>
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
}`,bx=`#if DEPTH_PACKING == 3200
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
}`,Mx=`#define DISTANCE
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
}`,Sx=`#define DISTANCE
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
}`,wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ax=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tx=`uniform float scale;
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
}`,Ex=`uniform vec3 diffuse;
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
}`,Rx=`#include <common>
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
}`,Cx=`uniform vec3 diffuse;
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
}`,Ix=`#define LAMBERT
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
}`,Px=`#define LAMBERT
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
}`,Lx=`#define MATCAP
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
}`,Dx=`#define MATCAP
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
}`,Nx=`#define NORMAL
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
}`,Fx=`#define NORMAL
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
}`,Ux=`#define PHONG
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
}`,zx=`#define PHONG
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
}`,Ox=`#define STANDARD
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
}`,Bx=`#define STANDARD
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
}`,kx=`#define TOON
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
}`,Gx=`#define TOON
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
}`,Vx=`uniform float size;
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
}`,Hx=`uniform vec3 diffuse;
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
}`,Wx=`#include <common>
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
}`,qx=`uniform vec3 color;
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
}`,Xx=`uniform float rotation;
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
}`,$x=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:mm,alphahash_pars_fragment:gm,alphamap_fragment:xm,alphamap_pars_fragment:vm,alphatest_fragment:_m,alphatest_pars_fragment:ym,aomap_fragment:bm,aomap_pars_fragment:Mm,batching_pars_vertex:Sm,batching_vertex:wm,begin_vertex:Am,beginnormal_vertex:Tm,bsdfs:Em,iridescence_fragment:Rm,bumpmap_pars_fragment:Cm,clipping_planes_fragment:Im,clipping_planes_pars_fragment:Pm,clipping_planes_pars_vertex:Lm,clipping_planes_vertex:Dm,color_fragment:Nm,color_pars_fragment:Fm,color_pars_vertex:Um,color_vertex:zm,common:Om,defaultnormal_vertex:Bm,displacementmap_pars_vertex:km,displacementmap_vertex:Gm,emissivemap_fragment:Vm,emissivemap_pars_fragment:Hm,colorspace_fragment:Wm,colorspace_pars_fragment:qm,envmap_fragment:Xm,envmap_common_pars_fragment:$m,envmap_pars_fragment:Zm,envmap_pars_vertex:Ym,envmap_physical_pars_fragment:og,envmap_vertex:Km,fog_vertex:Jm,fog_pars_vertex:Qm,fog_fragment:jm,fog_pars_fragment:eg,gradientmap_pars_fragment:tg,lightmap_pars_fragment:ng,lights_lambert_fragment:ig,lights_lambert_pars_fragment:rg,lights_pars_begin:sg,lights_toon_fragment:ag,lights_toon_pars_fragment:lg,lights_phong_fragment:cg,lights_phong_pars_fragment:ug,lights_physical_fragment:hg,lights_physical_pars_fragment:fg,lights_fragment_begin:dg,lights_fragment_maps:pg,lights_fragment_end:mg,lightprobes_pars_fragment:gg,logdepthbuf_fragment:xg,logdepthbuf_pars_fragment:vg,logdepthbuf_pars_vertex:_g,logdepthbuf_vertex:yg,map_fragment:bg,map_pars_fragment:Mg,map_particle_fragment:Sg,map_particle_pars_fragment:wg,metalnessmap_fragment:Ag,metalnessmap_pars_fragment:Tg,morphinstance_vertex:Eg,morphcolor_vertex:Rg,morphnormal_vertex:Cg,morphtarget_pars_vertex:Ig,morphtarget_vertex:Pg,normal_fragment_begin:Lg,normal_fragment_maps:Dg,normal_pars_fragment:Ng,normal_pars_vertex:Fg,normal_vertex:Ug,normalmap_pars_fragment:zg,clearcoat_normal_fragment_begin:Og,clearcoat_normal_fragment_maps:Bg,clearcoat_pars_fragment:kg,iridescence_pars_fragment:Gg,opaque_fragment:Vg,packing:Hg,premultiplied_alpha_fragment:Wg,project_vertex:qg,dithering_fragment:Xg,dithering_pars_fragment:$g,roughnessmap_fragment:Zg,roughnessmap_pars_fragment:Yg,shadowmap_pars_fragment:Kg,shadowmap_pars_vertex:Jg,shadowmap_vertex:Qg,shadowmask_pars_fragment:jg,skinbase_vertex:ex,skinning_pars_vertex:tx,skinning_vertex:nx,skinnormal_vertex:ix,specularmap_fragment:rx,specularmap_pars_fragment:sx,tonemapping_fragment:ox,tonemapping_pars_fragment:ax,transmission_fragment:lx,transmission_pars_fragment:cx,uv_pars_fragment:ux,uv_pars_vertex:hx,uv_vertex:fx,worldpos_vertex:dx,background_vert:px,background_frag:mx,backgroundCube_vert:gx,backgroundCube_frag:xx,cube_vert:vx,cube_frag:_x,depth_vert:yx,depth_frag:bx,distance_vert:Mx,distance_frag:Sx,equirect_vert:wx,equirect_frag:Ax,linedashed_vert:Tx,linedashed_frag:Ex,meshbasic_vert:Rx,meshbasic_frag:Cx,meshlambert_vert:Ix,meshlambert_frag:Px,meshmatcap_vert:Lx,meshmatcap_frag:Dx,meshnormal_vert:Nx,meshnormal_frag:Fx,meshphong_vert:Ux,meshphong_frag:zx,meshphysical_vert:Ox,meshphysical_frag:Bx,meshtoon_vert:kx,meshtoon_frag:Gx,points_vert:Vx,points_frag:Hx,shadow_vert:Wx,shadow_frag:qx,sprite_vert:Xx,sprite_frag:$x},ho=class extends Ct{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Zs(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Wn(5,5,5),s=new At({name:"CubemapFromEquirect",uniforms:Er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ht,blending:ni});s.uniforms.tEquirect.value=t;let o=new ft(r,s),a=t.minFilter;return t.minFilter===gn&&(t.minFilter=Rt),new cs(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},Nl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new cs(1,10,null),this._boxMesh=new ft(new Wn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Gi||e.mapping===lr?(this._cubemapMaterial===null&&(this._cubemapMaterial=pd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=dd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};Zx=256,md=256,Yx=512,Fu=class{constructor(e){this._cubeMapGenerator=new Nl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max(Pl(6/s),16),Zx),a=Math.min(2*o,md),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Fl(o,!1,!1),n.texture.minFilter=Rt);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Kx());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===Gi||e.mapping===lr?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Pl(r),md),Yx);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Fl(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};Se={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Mi={basic:{uniforms:vn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:vn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Oe(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:vn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:vn([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:vn([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Oe(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:vn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:vn([Se.points,Se.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:vn([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:vn([Se.common,Se.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:vn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:vn([Se.sprite,Se.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:vn([Se.common,Se.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:vn([Se.lights,Se.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Mi.physical={uniforms:vn([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};Ll={r:0,b:0,g:0},Jx=new Ke,Fd=new Je;Fd.set(-1,0,0,0,1,0,0,0,1);gd=256,i1=3,r1=20,Ud=256,zd=16,s1=3,o1=new B,a1=new Oe,ps=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Nl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=o1}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,m=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,m===null&&(e.background=l.getClearColor(a1));let x=new cs(n,r,u);return x.position.copy(a),x.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=p,e.background=m,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(gd,Pl(e))}_fromTexture(e,t){e.mapping===Gi||e.mapping===lr?this._setSize(e.image.length===0?gd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Fl(e,!1,!1),n=Math.log2(e)-i1;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Fl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=l1(),this._integrationMaterial=c1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/zd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-s1)s.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Ud*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=u1());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}};v1={[ou]:"LINEAR_TONE_MAPPING",[au]:"REINHARD_TONE_MAPPING",[lu]:"CINEON_TONE_MAPPING",[cu]:"ACES_FILMIC_TONE_MAPPING",[hu]:"AGX_TONE_MAPPING",[fu]:"NEUTRAL_TONE_MAPPING",[uu]:"CUSTOM_TONE_MAPPING"};Od=new An,Bd=new Fn(1,1),kd=new Ys(1),Gd=new Vs,Vd=new Hs,Hd=new Zs,xd=[],vd=[],_d=new Float32Array(16),yd=new Float32Array(9),bd=new Float32Array(4);Uu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=B1(t.type)}},zu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sv(t.type)}},Ou=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},Du=/(\w+)(\])?(\[|\.)?/g;ds=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);ov(a,l,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};av=37297,lv=0;wd=new Je;fv={[ou]:"Linear",[au]:"Reinhard",[lu]:"Cineon",[cu]:"ACESFilmic",[hu]:"AgX",[fu]:"Neutral",[uu]:"Custom"};Dl=new B;vv=/^[ \t]*#include +<([\w\d./]+)>/gm;yv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Mv={[wr]:"SHADOWMAP_TYPE_PCF",[us]:"SHADOWMAP_TYPE_VSM"};wv={[lr]:"ENVMAP_MODE_REFRACTION"};Tv={[su]:"ENVMAP_BLENDING_MULTIPLY",[$f]:"ENVMAP_BLENDING_MIX",[Zf]:"ENVMAP_BLENDING_ADD"};Cv=0,ku=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Gu(e),t.set(e,n)),n}},Gu=class{constructor(e){this.id=Cv++,this.code=e,this.usedTimes=0}};zv=0;Gv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vv=`uniform sampler2D shadow_pass;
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
}`,Hv=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Wv=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Dd=new Ke,co=new B,Nu=new B;Yv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kv=`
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

}`,Vu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ks(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new At({vertexShader:Yv,fragmentShader:Kv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new Ut(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hu=class extends gi{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,p=null,m=typeof XRWebGLBinding<"u",x=new Vu,g={},_=t.getContextAttributes(),T=null,y=null,M=[],b=[],v=new ke,w=null,I=null,E=new un;E.viewport=new rt;let L=new un;L.viewport=new rt;let D=[E,L],R=new qa,C=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ae=M[Z];return ae===void 0&&(ae=new is,M[Z]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(Z){let ae=M[Z];return ae===void 0&&(ae=new is,M[Z]=ae),ae.getGripSpace()},this.getHand=function(Z){let ae=M[Z];return ae===void 0&&(ae=new is,M[Z]=ae),ae.getHandSpace()};function z(Z){let ae=b.indexOf(Z.inputSource);if(ae===-1)return;let Ae=M[ae];Ae!==void 0&&(Ae.update(Z.inputSource,Z.frame,c||o),Ae.dispatchEvent({type:Z.type,data:Z.inputSource}))}function O(){r.removeEventListener("select",z),r.removeEventListener("selectstart",z),r.removeEventListener("selectend",z),r.removeEventListener("squeeze",z),r.removeEventListener("squeezestart",z),r.removeEventListener("squeezeend",z),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",k);for(let Z=0;Z<M.length;Z++){let ae=b[Z];ae!==null&&(b[Z]=null,M[Z].disconnect(ae))}C=null,F=null,x.reset();for(let Z in g)delete g[Z];if(e.setRenderTarget(T),d=null,h=null,f=null,r=null,y=null,ze.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(v.width,v.height,!1),I!==null){let Z=I.camera;Z.fov=I.fov,Z.zoom=I.zoom,Z.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&m&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(T=e.getRenderTarget(),r.addEventListener("select",z),r.addEventListener("selectstart",z),r.addEventListener("selectend",z),r.addEventListener("squeeze",z),r.addEventListener("squeezestart",z),r.addEventListener("squeezeend",z),r.addEventListener("end",O),r.addEventListener("inputsourceschange",k),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(v),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,Fe=null,me=null;_.depth&&(me=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=_.stencil?yi:mi,Fe=_.stencil?Tr:ii);let Le={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(Le),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new Ct(h.textureWidth,h.textureHeight,{format:xn,type:zt,depthTexture:new Fn(h.textureWidth,h.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Ae={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,Ae),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Ct(d.framebufferWidth,d.framebufferHeight,{format:xn,type:zt,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ze.setContext(r),ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function k(Z){for(let ae=0;ae<Z.removed.length;ae++){let Ae=Z.removed[ae],Fe=b.indexOf(Ae);Fe>=0&&(b[Fe]=null,M[Fe].disconnect(Ae))}for(let ae=0;ae<Z.added.length;ae++){let Ae=Z.added[ae],Fe=b.indexOf(Ae);if(Fe===-1){for(let Le=0;Le<M.length;Le++)if(Le>=b.length){b.push(Ae),Fe=Le;break}else if(b[Le]===null){b[Le]=Ae,Fe=Le;break}if(Fe===-1)break}let me=M[Fe];me&&me.connect(Ae)}}function G(Z,ae){ae===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ae.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let ae=Z.near,Ae=Z.far;x.texture!==null&&(x.depthNear>0&&(ae=x.depthNear),x.depthFar>0&&(Ae=x.depthFar)),R.near=L.near=E.near=ae,R.far=L.far=E.far=Ae,(C!==R.near||F!==R.far)&&(r.updateRenderState({depthNear:R.near,depthFar:R.far}),C=R.near,F=R.far),R.layers.mask=Z.layers.mask|6,E.layers.mask=R.layers.mask&-5,L.layers.mask=R.layers.mask&-3;let Fe=Z.parent,me=R.cameras;G(R,Fe);for(let Le=0;Le<me.length;Le++)G(me[Le],Fe);R.projectionMatrix.copy(E.projectionMatrix),R.projectionMatrixInverse.copy(E.projectionMatrixInverse),I===null&&Z.isPerspectiveCamera&&(I={camera:Z,fov:Z.fov,zoom:Z.zoom}),$(Z,R,Fe)};function $(Z,ae,Ae){Ae===null?Z.matrix.copy(ae.matrixWorld):(Z.matrix.copy(Ae.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ae.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ae.projectionMatrix),Z.projectionMatrixInverse.copy(ae.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Aa*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(Z){l=Z,h!==null&&(h.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(R)},this.getCameraTexture=function(Z){return g[Z]};let K=null;function ce(Z,ae){if(u=ae.getViewerPose(c||o),p=ae,u!==null){let Ae=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Fe=!1;Ae.length!==R.cameras.length&&(R.cameras.length=0,Fe=!0);for(let _e=0;_e<Ae.length;_e++){let Re=Ae[_e],Qe=null;if(d!==null)Qe=d.getViewport(Re);else{let St=f.getViewSubImage(h,Re);Qe=St.viewport,_e===0&&(e.setRenderTargetTextures(y,St.colorTexture,St.depthStencilTexture),e.setRenderTarget(y))}let Ve=D[_e];Ve===void 0&&(Ve=new un,Ve.layers.enable(_e),Ve.viewport=new rt,D[_e]=Ve),Ve.matrix.fromArray(Re.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(Re.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(Qe.x,Qe.y,Qe.width,Qe.height),_e===0&&(R.matrix.copy(Ve.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Fe===!0&&R.cameras.push(Ve)}let me=r.enabledFeatures;if(me&&me.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&m){f=n.getBinding();let _e=f.getDepthInformation(Ae[0]);_e&&_e.isValid&&_e.texture&&x.init(_e,r.renderState)}if(me&&me.includes("camera-access")&&m){e.state.unbindTexture(),f=n.getBinding();for(let _e=0;_e<Ae.length;_e++){let Re=Ae[_e].camera;if(Re){let Qe=g[Re];Qe||(Qe=new Ks,g[Re]=Qe);let Ve=f.getCameraImage(Re);Qe.sourceTexture=Ve}}}}for(let Ae=0;Ae<M.length;Ae++){let Fe=b[Ae],me=M[Ae];Fe!==null&&me!==void 0&&me.update(Fe,ae,c||o)}K&&K(Z,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),p=null}let ze=new Nd;ze.setAnimationLoop(ce),this.setAnimationLoop=function(Z){K=Z},this.dispose=function(){}}},Jv=new Ke,Wd=new Je;Wd.set(-1,0,0,0,1,0,0,0,1);e_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bi=null;Ul=class{constructor(e={}){let{canvas:t=sd(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=zt}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let m=d,x=new Set([ja,Qa,Ja]),g=new Set([zt,ii,fs,Tr,Za,Ya]),_=new Uint32Array(4),T=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,b=null,v=[],w=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,L=!1,D=null,R=null,C=null,F=null;this._outputColorSpace=Kt;let z=0,O=0,k=null,G=-1,$=null,K=new rt,ce=new rt,ze=null,Z=new Oe(0),ae=0,Ae=t.width,Fe=t.height,me=1,Le=null,tt=null,_e=new rt(0,0,Ae,Fe),Re=new rt(0,0,Ae,Fe),Qe=!1,Ve=new rr,St=new Ca,vt=!1,jt=!1,pt=new Ke,en=new B,qt=new rt,kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},cn=!1;function bn(){return k===null?me:1}let V=n;function Mn(S,N){return t.getContext(S,N)}let Mt,_t,ge,yt,Ge,qe,P,A,X,re,te,pe,xe,j,ee,he,Ce,U,J,se,fe,ve,de;try{let S={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Xe,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",ye,!1),V===null){let N="webgl2";if(V=Mn(N,S),V===null)throw Mn(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}He()}catch(S){throw t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),$e("WebGLRenderer: "+S.message),S}function He(){Mt=new f1(V),Mt.init(),fe=new Zv(V,Mt),_t=new t1(V,Mt,e,fe),ge=new Xv(V,Mt),_t.reversedDepthBuffer&&h&&ge.buffers.depth.setReversed(!0),R=V.createFramebuffer(),C=V.createFramebuffer(),F=V.createFramebuffer(),yt=new m1(V),Ge=new Lv,qe=new $v(V,Mt,ge,Ge,_t,fe,yt),P=new h1(E),A=new pm(V),ve=new jx(V,A),X=new d1(V,A,yt,ve),re=new x1(V,X,A,ve,yt),U=new g1(V,_t,qe),ee=new n1(Ge),te=new Pv(E,P,Mt,_t,ve,ee),pe=new Qv(E,Ge),xe=new Nv,j=new kv(Mt),Ce=new Qx(E,P,ge,re,p,l),he=new qv(E,re,_t),de=new jv(V,yt,_t,ge),J=new e1(V,Mt,yt),se=new p1(V,Mt,yt),yt.programs=te.programs,E.capabilities=_t,E.extensions=Mt,E.properties=Ge,E.renderLists=xe,E.shadowMap=he,E.state=ge,E.info=yt}m!==zt&&(I=new _1(m,t.width,t.height,a,r,s));let oe=new Hu(E,V);this.xr=oe,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let S=Mt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Mt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(S){S===void 0||S===me||(me=S,this.setSize(Ae,Fe,!1))},this.getSize=function(S){return S.set(Ae,Fe)},this.setSize=function(S,N,H=!0){if(oe.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}Ae=S,Fe=N,t.width=Math.floor(S*me),t.height=Math.floor(N*me),H===!0&&(t.style.width=S+"px",t.style.height=N+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(Ae*me,Fe*me).floor()},this.setDrawingBufferSize=function(S,N,H){Ae=S,Fe=N,me=H,t.width=Math.floor(S*H),t.height=Math.floor(N*H),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,S,N)},this.setEffects=function(S){if(m===zt){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let N=0;N<S.length;N++)if(S[N].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(K)},this.getViewport=function(S){return S.copy(_e)},this.setViewport=function(S,N,H,q){S.isVector4?_e.set(S.x,S.y,S.z,S.w):_e.set(S,N,H,q),ge.viewport(K.copy(_e).multiplyScalar(bn()).round())},this.getScissor=function(S){return S.copy(Re)},this.setScissor=function(S,N,H,q){S.isVector4?Re.set(S.x,S.y,S.z,S.w):Re.set(S,N,H,q),ge.scissor(ce.copy(Re).multiplyScalar(bn()).round())},this.getScissorTest=function(){return Qe},this.setScissorTest=function(S){ge.setScissorTest(Qe=S)},this.setOpaqueSort=function(S){Le=S},this.setTransparentSort=function(S){tt=S},this.getClearColor=function(S){return S.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,H=!0){let q=0;if(S){let W=!1;if(k!==null){let ue=k.texture.format;W=x.has(ue)}if(W){let ue=k.texture.type,be=g.has(ue),le=Ce.getClearColor(),Me=Ce.getClearAlpha(),Te=le.r,Ue=le.g,at=le.b;be?(_[0]=Te,_[1]=Ue,_[2]=at,_[3]=Me,V.clearBufferuiv(V.COLOR,0,_)):(T[0]=Te,T[1]=Ue,T[2]=at,T[3]=Me,V.clearBufferiv(V.COLOR,0,T))}else q|=V.COLOR_BUFFER_BIT}N&&(q|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(q|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&V.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),D=S},this.dispose=function(){t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),I!==null&&I.dispose(),Ce.dispose(),xe.dispose(),j.dispose(),qe.dispose(),Ge.dispose(),P.dispose(),re.dispose(),X.dispose(),ve.dispose(),de.dispose(),te.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",No),oe.removeEventListener("sessionend",Fo),kn.stop()};function Xe(S){S.preventDefault(),Tu("WebGLRenderer: Context Lost."),L=!0}function Ie(){Tu("WebGLRenderer: Context Restored."),L=!1;let S=yt.autoReset,N=he.enabled,H=he.autoUpdate,q=he.needsUpdate,W=he.type;He(),yt.autoReset=S,he.enabled=N,he.autoUpdate=H,he.needsUpdate=q,he.type=W}function ye(S){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function nt(S){let N=S.target;N.removeEventListener("dispose",nt),Bt(N)}function Bt(S){Rn(S),Ge.remove(S)}function Rn(S){let N=Ge.get(S).programs;N!==void 0&&(N.forEach(function(H){te.releaseProgram(H)}),(S.isShaderMaterial||S.isNodeMaterial)&&te.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,H,q,W,ue){N===null&&(N=kt);let be=W.isMesh&&W.matrixWorld.determinantAffine()<0,le=ne(S,N,H,q,W);ge.setMaterial(q,be);let Me=H.index,Te=1;if(q.wireframe===!0){if(Me=X.getWireframeAttribute(H),Me===void 0)return;Te=2}let Ue=H.drawRange,at=H.attributes.position,Ne=Ue.start*Te,je=(Ue.start+Ue.count)*Te;ue!==null&&(Ne=Math.max(Ne,ue.start*Te),je=Math.min(je,(ue.start+ue.count)*Te)),Me!==null?(Ne=Math.max(Ne,0),je=Math.min(je,Me.count)):at!=null&&(Ne=Math.max(Ne,0),je=Math.min(je,at.count));let Gt=je-Ne;if(Gt<0||Gt===1/0)return;ve.setup(W,q,le,H,Me);let Tt,wt=J;if(Me!==null&&(Tt=A.get(Me),wt=se,wt.setIndex(Tt)),W.isMesh)q.wireframe===!0?(ge.setLineWidth(q.wireframeLinewidth*bn()),wt.setMode(V.LINES)):wt.setMode(V.TRIANGLES);else if(W.isLine){let fn=q.linewidth;fn===void 0&&(fn=1),ge.setLineWidth(fn*bn()),W.isLineSegments?wt.setMode(V.LINES):W.isLineLoop?wt.setMode(V.LINE_LOOP):wt.setMode(V.LINE_STRIP)}else W.isPoints?wt.setMode(V.POINTS):W.isSprite&&wt.setMode(V.TRIANGLES);if(W.isBatchedMesh)if(Mt.get("WEBGL_multi_draw"))wt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let fn=W._multiDrawStarts,De=W._multiDrawCounts,Sn=W._multiDrawCount,gt=Me?A.get(Me).bytesPerElement:1,dr=Ge.get(q).currentProgram.getUniforms();for(let dn=0;dn<Sn;dn++)dr.setValue(V,"_gl_DrawID",dn),wt.render(fn[dn]/gt,De[dn])}else if(W.isInstancedMesh)wt.renderInstances(Ne,Gt,W.count);else if(H.isInstancedBufferGeometry){let fn=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,De=Math.min(H.instanceCount,fn);wt.renderInstances(Ne,Gt,De)}else wt.render(Ne,Gt)};function Do(S,N,H,q){D!==null&&S.isNodeMaterial&&D.setObject(q,S),vt===!0&&ee.setState(S,H,!1),S.transparent===!0&&S.side===It&&S.forceSinglePass===!1?(S.side=Ht,S.needsUpdate=!0,Qi(S,N,q),S.side=qn,S.needsUpdate=!0,Qi(S,N,q),S.side=It):Qi(S,N,q)}this.compile=function(S,N,H=null){H===null&&(H=S),D!==null&&D.renderStart(S,N,H),b=j.get(H),b.init(N),w.push(b),H.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(b.pushLight(W),W.castShadow&&b.pushShadow(W))}),S!==H&&S.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(b.pushLight(W),W.castShadow&&b.pushShadow(W))}),b.setupLights(),D!==null&&D.updateLights(b.state.lightsArray),jt=this.localClippingEnabled,vt=ee.init(this.clippingPlanes,jt),vt===!0&&ee.setGlobalState(this.clippingPlanes,N),D!==null&&he.render(b.state.shadowsArray,H,N);let q=new Set;return S.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ue=W.material;if(ue)if(Array.isArray(ue))for(let be=0;be<ue.length;be++){let le=ue[be];Do(le,H,N,W),q.add(le)}else Do(ue,H,N,W),q.add(ue)}),b=w.pop(),D!==null&&D.renderEnd(),q},this.compileAsync=function(S,N,H=null){let q=this.compile(S,N,H);return new Promise(W=>{function ue(){if(q.forEach(function(be){let Me=Ge.get(be).currentProgram;(Me===void 0||Me.isReady())&&q.delete(be)}),q.size===0){W(S);return}setTimeout(ue,10)}Mt.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let Ci=null;function Bn(S){Ci&&Ci(S)}function No(){kn.stop()}function Fo(){kn.start()}let kn=new Nd;kn.setAnimationLoop(Bn),typeof self<"u"&&kn.setContext(self),this.setAnimationLoop=function(S){Ci=S,oe.setAnimationLoop(S),S===null?kn.stop():kn.start()},oe.addEventListener("sessionstart",No),oe.addEventListener("sessionend",Fo),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;D!==null&&D.renderStart(S,N);let H=oe.enabled===!0&&oe.isPresenting===!0,q=I!==null&&(k===null||H)&&I.begin(E,k);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(N),N=oe.getCamera()),S.isScene===!0&&S.onBeforeRender(E,S,N,k),b=j.get(S,w.length),b.init(N),b.state.textureUnits=qe.getTextureUnits(),w.push(b),pt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?St.setFromArrayCamera(N):Ve.setFromProjectionMatrix(pt,Vn,N.reversedDepth),jt=this.localClippingEnabled,vt=ee.init(this.clippingPlanes,jt),M=xe.get(S,v.length),M.init(),v.push(M),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let be=E.xr.getDepthSensingMesh();be!==null&&Es(be,N,-1/0,E.sortObjects)}Es(S,N,0,E.sortObjects),M.finish(),D!==null&&D.updateLights(b.state.lightsArray),E.sortObjects===!0&&M.sort(Le,tt),cn=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,cn&&Ce.addToRenderList(M,S),this.info.autoReset===!0&&this.info.reset(),vt===!0&&ee.beginShadows();let W=b.state.shadowsArray;if(he.render(W,S,N),vt===!0&&ee.endShadows(),(q&&I.hasRenderPass())===!1){let be=M.opaque,le=M.transmissive;if(b.setupLights(),N.isArrayCamera){let Me=N.cameras;if(le.length>0)for(let Te=0,Ue=Me.length;Te<Ue;Te++){let at=Me[Te];Rs(be,le,S,at)}cn&&Ce.render(S);for(let Te=0,Ue=Me.length;Te<Ue;Te++){let at=Me[Te];Fr(M,S,at,at.viewport)}}else le.length>0&&Rs(be,le,S,N),cn&&Ce.render(S),Fr(M,S,N)}k!==null&&O===0&&(qe.updateMultisampleRenderTarget(k),qe.updateRenderTargetMipmap(k)),q&&I.end(E),S.isScene===!0&&S.onAfterRender(E,S,N),ve.resetDefaultState(),G=-1,$=null,w.pop(),w.length>0?(b=w[w.length-1],qe.setTextureUnits(b.state.textureUnits),vt===!0&&ee.setGlobalState(E.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?M=v[v.length-1]:M=null,D!==null&&D.renderEnd()};function Es(S,N,H,q){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)H=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)b.pushLight(S),S.castShadow&&b.pushShadow(S);else if(S.isSprite){let be=N.isArrayCamera?St:Ve;if(!S.frustumCulled||S.intersectsFrustum(be)){q&&qt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(pt);let le=re.update(S),Me=S.material;Me.visible&&M.push(S,le,Me,H,qt.z,null,N)}}else if(S.isMesh||S.isLine||S.isPoints){let be=N.isArrayCamera?St:Ve;if(!S.frustumCulled||S.intersectsFrustum(be)){let le=re.update(S),Me=S.material;if(q&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),qt.copy(S.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),qt.copy(le.boundingSphere.center)),qt.applyMatrix4(S.matrixWorld).applyMatrix4(pt)),Array.isArray(Me)){let Te=le.groups;for(let Ue=0,at=Te.length;Ue<at;Ue++){let Ne=Te[Ue],je=Me[Ne.materialIndex];je&&je.visible&&M.push(S,le,je,H,qt.z,Ne,N)}}else Me.visible&&M.push(S,le,Me,H,qt.z,null,N)}}}let ue=S.children;for(let be=0,le=ue.length;be<le;be++)Es(ue[be],N,H,q)}function Fr(S,N,H,q){let{opaque:W,transmissive:ue,transparent:be}=S;b.setupLightsView(H),vt===!0&&ee.setGlobalState(E.clippingPlanes,H),q&&ge.viewport(K.copy(q)),W.length>0&&Ur(W,N,H),ue.length>0&&Ur(ue,N,H),be.length>0&&Ur(be,N,H),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function Rs(S,N,H,q){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[q.id]===void 0){let Ne=Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[q.id]=new Ct(1,1,{generateMipmaps:!0,type:Ne?Xt:zt,minFilter:gn,samples:Math.max(4,_t.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let ue=b.state.transmissionRenderTarget[q.id],be=q.viewport||K;ue.setSize(be.z*E.transmissionResolutionScale,be.w*E.transmissionResolutionScale);let le=E.getRenderTarget(),Me=E.getActiveCubeFace(),Te=E.getActiveMipmapLevel();E.setRenderTarget(ue),E.getClearColor(Z),ae=E.getClearAlpha(),ae<1&&E.setClearColor(16777215,.5),E.clear(),cn&&Ce.render(H);let Ue=E.toneMapping;E.toneMapping=Xn;let at=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),b.setupLightsView(q),vt===!0&&ee.setGlobalState(E.clippingPlanes,q),Ur(S,H,q),qe.updateMultisampleRenderTarget(ue),qe.updateRenderTargetMipmap(ue),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let je=0,Gt=N.length;je<Gt;je++){let Tt=N[je],{object:wt,geometry:fn,material:De,group:Sn}=Tt;if(De.side===It&&wt.layers.test(q.layers)){let gt=De.side;De.side=Ht,De.needsUpdate=!0,zr(wt,H,q,fn,De,Sn),De.side=gt,De.needsUpdate=!0,Ne=!0}}Ne===!0&&(qe.updateMultisampleRenderTarget(ue),qe.updateRenderTargetMipmap(ue))}E.setRenderTarget(le,Me,Te),E.setClearColor(Z,ae),at!==void 0&&(q.viewport=at),E.toneMapping=Ue}function Ur(S,N,H){let q=N.isScene===!0?N.overrideMaterial:null;for(let W=0,ue=S.length;W<ue;W++){let be=S[W],{object:le,geometry:Me,group:Te}=be,Ue=be.material;Ue.allowOverride===!0&&q!==null&&(Ue=q),le.layers.test(H.layers)&&zr(le,N,H,Me,Ue,Te)}}function zr(S,N,H,q,W,ue){D!==null&&W.isNodeMaterial&&D.setObject(S,W),S.onBeforeRender(E,N,H,q,W,ue),S.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),W.onBeforeRender(E,N,H,q,S,ue),W.transparent===!0&&W.side===It&&W.forceSinglePass===!1?(W.side=Ht,W.needsUpdate=!0,E.renderBufferDirect(H,N,q,W,S,ue),W.side=qn,W.needsUpdate=!0,E.renderBufferDirect(H,N,q,W,S,ue),W.side=It):E.renderBufferDirect(H,N,q,W,S,ue),S.onAfterRender(E,N,H,q,W,ue)}function Ji(S){let N=0;for(let H of S)H.texture!==null&&N++;return N}function Qi(S,N,H){N.isScene!==!0&&(N=kt);let q=Ge.get(S),W=b.state.lights,ue=b.state.shadowsArray,be=W.state.version,le=te.getParameters(S,W.state,ue,N,H,b.state.lightProbeGridArray),Me=te.getProgramCacheKey(le),Te=q.programs;q.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?N.environment:null,q.fog=N.fog;let Ue=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;q.envMap=P.get(S.envMap||q.environment,Ue),q.envMapRotation=q.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Te===void 0&&(S.addEventListener("dispose",nt),Te=new Map,q.programs=Te,q.programVariants=new Map);let at=Te.get(Me);if(at!==void 0){if(q.currentProgram===at&&q.lightsStateVersion===be)return Q(S,le),at}else le.uniforms=te.getUniforms(S),D!==null&&S.isNodeMaterial&&D.build(S,H,le),S.onBeforeCompile(le,E),at=te.acquireProgram(le,Me),Te.set(Me,at),q.uniforms=le.uniforms;let Ne=q.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ne.clippingPlanes=ee.uniform),Q(S,le),q.needsLights=Pe(S),q.lightsStateVersion=be,q.needsLights&&(Ne.ambientLightColor.value=W.state.ambient,Ne.sunLights.value=W.state.sun,Ne.sunLightShadows.value=W.state.sunShadow,Ne.directionalLights.value=W.state.directional,Ne.directionalLightShadows.value=W.state.directionalShadow,Ne.spotLights.value=W.state.spot,Ne.spotLightShadows.value=W.state.spotShadow,Ne.rectAreaLights.value=W.state.rectArea,Ne.ltc_1.value=W.state.rectAreaLTC1,Ne.ltc_2.value=W.state.rectAreaLTC2,Ne.pointLights.value=W.state.point,Ne.pointLightShadows.value=W.state.pointShadow,Ne.hemisphereLights.value=W.state.hemi,Ne.sunShadowMatrix.value=W.state.sunShadowMatrix,Ne.sunShadowCascade.value=W.state.sunShadowCascade,Ne.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ne.spotLightMatrix.value=W.state.spotLightMatrix,Ne.spotLightMap.value=W.state.spotLightMap,Ne.pointShadowMatrix.value=W.state.pointShadowMatrix),q.numLightProbeGrids=Ji(b.state.lightProbeGridArray),q.currentProgram=at,q.uniformsList=null,at}function mc(S,N,H,q,W){let ue=Ge.get(S),be=ue.currentProgram.id+","+q+","+W,le=ue.programVariants.get(be);return le===void 0?(le=Qi(S,N,H),ue.programVariants.set(be,le)):(ue.currentProgram=le,ue.uniformsList=null,ue.outputColorSpace=q,ue.toneMapping=W),le}function Cs(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=ds.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function Q(S,N){let H=Ge.get(S);H.outputColorSpace=N.outputColorSpace,H.batching=N.batching,H.batchingColor=N.batchingColor,H.instancing=N.instancing,H.instancingColor=N.instancingColor,H.instancingMorph=N.instancingMorph,H.skinning=N.skinning,H.morphTargets=N.morphTargets,H.morphNormals=N.morphNormals,H.morphColors=N.morphColors,H.morphTargetsCount=N.morphTargetsCount,H.numClippingPlanes=N.numClippingPlanes,H.numIntersection=N.numClipIntersection,H.vertexAlphas=N.vertexAlphas,H.vertexTangents=N.vertexTangents,H.toneMapping=N.toneMapping}function ne(S,N,H,q,W){N.isScene!==!0&&(N=kt),qe.resetTextureUnits();let ue=N.fog,be=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?N.environment:null,le=k===null?E.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:ut.workingColorSpace,Me=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Te=P.get(q.envMap||be,Me),Ue=q.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,at=!!H.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ne=!!H.morphAttributes.position,je=!!H.morphAttributes.normal,Gt=!!H.morphAttributes.color,Tt=Xn;q.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Tt=E.toneMapping);let wt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,fn=wt!==void 0?wt.length:0,De=Ge.get(q),Sn=b.state.lights;if(vt===!0&&(jt===!0||S!==$)){let Lt=S===$&&q.id===G;ee.setState(q,S,Lt)}let gt=!1,dr=!1;q.version===De.__version?De.needsLights&&De.lightsStateVersion!==Sn.state.version||W.isBatchedMesh&&De.batching===!1||!W.isBatchedMesh&&De.batching===!0||W.isBatchedMesh&&De.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&De.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&De.instancing===!1||!W.isInstancedMesh&&De.instancing===!0||W.isSkinnedMesh&&De.skinning===!1||!W.isSkinnedMesh&&De.skinning===!0||W.isInstancedMesh&&De.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&De.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&De.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&De.instancingMorph===!1&&W.morphTexture!==null||De.envMap!==Te||q.fog===!0&&De.fog!==ue||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==ee.numPlanes||De.numIntersection!==ee.numIntersection)||De.vertexAlphas!==Ue||De.vertexTangents!==at||De.morphTargets!==Ne||De.morphNormals!==je||De.morphColors!==Gt||De.morphTargetsCount!==fn||De.numLightProbeGrids!==Ji(b.state.lightProbeGridArray)?gt=!0:(De.outputColorSpace!==le||De.toneMapping!==Tt)&&(dr=!0):(gt=!0,De.__version=q.version);let dn=De.currentProgram;(gt===!0||dr===!0)&&(dn=dr===!0?mc(q,N,W,le,Tt):Qi(q,N,W),D&&q.isNodeMaterial&&D.onUpdateProgram(q,dn,De));let Uo=!1,ji=!1,pr=!1,mt=dn.getUniforms(),on=De.uniforms;if(ge.useProgram(dn.program)&&(Uo=!0,ji=!0,pr=!0),q.id!==G&&(G=q.id,ji=!0),Uo||$!==S){ge.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),mt.setValue(V,"projectionMatrix",S.projectionMatrix),mt.setValue(V,"viewMatrix",S.matrixWorldInverse);let tn=mt.map.cameraPosition;tn!==void 0&&tn.setValue(V,en.setFromMatrixPosition(S.matrixWorld)),_t.logarithmicDepthBuffer&&mt.setValue(V,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&mt.setValue(V,"isOrthographic",S.isOrthographicCamera===!0),$!==S&&($=S,ji=!0,pr=!0)}if(De.needsLights&&(Sn.state.sunShadowMap.length>0&&mt.setValue(V,"sunShadowMap",Sn.state.sunShadowMap,qe),Sn.state.directionalShadowMap.length>0&&mt.setValue(V,"directionalShadowMap",Sn.state.directionalShadowMap,qe),Sn.state.spotShadowMap.length>0&&mt.setValue(V,"spotShadowMap",Sn.state.spotShadowMap,qe),Sn.state.pointShadowMap.length>0&&mt.setValue(V,"pointShadowMap",Sn.state.pointShadowMap,qe)),W.isSkinnedMesh){mt.setOptional(V,W,"bindMatrix"),mt.setOptional(V,W,"bindMatrixInverse");let Lt=W.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),mt.setValue(V,"boneTexture",Lt.boneTexture,qe))}W.isBatchedMesh&&(mt.setOptional(V,W,"batchingTexture"),mt.setValue(V,"batchingTexture",W._matricesTexture,qe),mt.setOptional(V,W,"batchingIdTexture"),mt.setValue(V,"batchingIdTexture",W._indirectTexture,qe),mt.setOptional(V,W,"batchingColorTexture"),W._colorsTexture!==null&&mt.setValue(V,"batchingColorTexture",W._colorsTexture,qe));let Kn=H.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&U.update(W,H,dn),(ji||De.receiveShadow!==W.receiveShadow)&&(De.receiveShadow=W.receiveShadow,mt.setValue(V,"receiveShadow",W.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&N.environment!==null&&(on.envMapIntensity.value=N.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=t_()),ji){if(mt.setValue(V,"toneMappingExposure",E.toneMappingExposure),De.needsLights&&Ee(on,pr),ue&&q.fog===!0&&pe.refreshFogUniforms(on,ue),pe.refreshMaterialUniforms(on,q,me,Fe,b.state.transmissionRenderTarget[S.id]),De.needsLights&&De.numLightProbeGrids>0){let Lt=y,tn=0;for(let ci of b.state.lightProbeGridArray)ci.texture!==null&&(Lt.textures[tn]=ci.texture,Lt.min[tn]=ci.boundingBox.min,Lt.max[tn]=ci.boundingBox.max,Lt.resolution[tn]=ci.resolution,Lt.intensity[tn]=ci.intensity,tn++);for(let ci in Lt)Lt[ci].length=tn;on.probesSH.value=Lt.textures,on.probesMin.value=Lt.min,on.probesMax.value=Lt.max,on.probesResolution.value=Lt.resolution,on.probesIntensity.value=Lt.intensity}ds.upload(V,Cs(De),on,qe)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(ds.upload(V,Cs(De),on,qe),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&mt.setValue(V,"center",W.center),mt.setValue(V,"modelViewMatrix",W.modelViewMatrix),mt.setValue(V,"normalMatrix",W.normalMatrix),mt.setValue(V,"modelMatrix",W.matrixWorld),q.uniformsGroups!==void 0){let Lt=q.uniformsGroups;for(let tn=0,ci=Lt.length;tn<ci;tn++){let Oh=Lt[tn];de.update(Oh,dn),de.bind(Oh,dn)}}return dn}function Ee(S,N){S.ambientLightColor.needsUpdate=N,S.sunLights.needsUpdate=N,S.sunLightShadows.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function Pe(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(S,N,H){let q=Ge.get(S);q.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Ge.get(S.texture).__webglTexture=N,Ge.get(S.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:H,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){let H=Ge.get(S);H.__webglFramebuffer=N,H.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,H=0){k=S,z=N,O=H;let q=null,W=!1,ue=!1;if(S){let le=Ge.get(S);if(le.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(V.FRAMEBUFFER,le.__webglFramebuffer),K.copy(S.viewport),ce.copy(S.scissor),ze=S.scissorTest,ge.viewport(K),ge.scissor(ce),ge.setScissorTest(ze),G=-1;return}else if(le.__webglFramebuffer===void 0)qe.setupRenderTarget(S);else if(le.__hasExternalTextures)qe.rebindTextures(S,Ge.get(S.texture).__webglTexture,Ge.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ue=S.depthTexture;if(le.__boundDepthTexture!==Ue){if(Ue!==null&&Ge.has(Ue)&&(S.width!==Ue.image.width||S.height!==Ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(S)}}let Me=S.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(ue=!0);let Te=Ge.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Te[N])?q=Te[N][H]:q=Te[N],W=!0):S.samples>0&&qe.useMultisampledRTT(S)===!1?q=Ge.get(S).__webglMultisampledFramebuffer:Array.isArray(Te)?q=Te[H]:q=Te,K.copy(S.viewport),ce.copy(S.scissor),ze=S.scissorTest}else K.copy(_e).multiplyScalar(me).round(),ce.copy(Re).multiplyScalar(me).round(),ze=Qe;if(H!==0&&(q=R),ge.bindFramebuffer(V.FRAMEBUFFER,q)&&ge.drawBuffers(S,q),ge.viewport(K),ge.scissor(ce),ge.setScissorTest(ze),W){let le=Ge.get(S.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+N,le.__webglTexture,H)}else if(ue){let le=N;for(let Me=0;Me<S.textures.length;Me++){let Te=Ge.get(S.textures[Me]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Me,Te.__webglTexture,H,le)}}else if(S!==null&&H!==0){let le=Ge.get(S.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,le.__webglTexture,H)}G=-1};function We(S){let N=Ge.get(S);return(N.__readFormat!==S.format||N.__readType!==S.type)&&(N.__readFormat=S.format,N.__readType=S.type,N.__formatReadable=_t.textureFormatReadable(S.format),N.__typeReadable=_t.textureTypeReadable(S.type)),N}this.readRenderTargetPixels=function(S,N,H,q,W,ue,be,le=0){if(!(S&&S.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Ge.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&be!==void 0&&(Me=Me[be]),Array.isArray(Me)&&(Me=Me[0]),Me){let Te=ge.getBoundFramebuffer(V.READ_FRAMEBUFFER);ge.bindFramebuffer(V.READ_FRAMEBUFFER,Me);try{let Ue=S.textures[le],at=Ue.format,Ne=Ue.type;S.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+le);let je=We(Ue);if(je.__formatReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(je.__typeReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-q&&H>=0&&H<=S.height-W&&V.readPixels(N,H,q,W,fe.convert(at),fe.convert(Ne),ue)}finally{ge.bindFramebuffer(V.READ_FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(S,N,H,q,W,ue,be,le=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Ge.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&be!==void 0&&(Me=Me[be]),Array.isArray(Me)&&(Me=Me[0]),Me)if(N>=0&&N<=S.width-q&&H>=0&&H<=S.height-W){let Te=ge.getBoundFramebuffer(V.READ_FRAMEBUFFER);ge.bindFramebuffer(V.READ_FRAMEBUFFER,Me);let Ue=S.textures[le],at=Ue.format,Ne=Ue.type;S.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+le);let je=We(Ue);if(je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Gt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Gt),V.bufferData(V.PIXEL_PACK_BUFFER,ue.byteLength,V.STREAM_READ),V.readPixels(N,H,q,W,fe.convert(at),fe.convert(Ne),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),ge.bindFramebuffer(V.READ_FRAMEBUFFER,Te);let Tt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await ad(V,Tt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Gt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,ue),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Gt),V.deleteSync(Tt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,H=0){let q=Math.pow(2,-H),W=Math.floor(S.image.width*q),ue=Math.floor(S.image.height*q),be=N!==null?N.x:0,le=N!==null?N.y:0;qe.setTexture2D(S,0),ge.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,H,0,0,be,le,W,ue),ge.unbindTexture()},this.copyTextureToTexture=function(S,N,H=null,q=null,W=0,ue=0){let be,le,Me,Te,Ue,at,Ne,je,Gt,Tt=S.isCompressedTexture?S.mipmaps[ue]:S.image;if(H!==null)be=H.max.x-H.min.x,le=H.max.y-H.min.y,Me=H.isBox3?H.max.z-H.min.z:1,Te=H.min.x,Ue=H.min.y,at=H.isBox3?H.min.z:0;else{let mt=Math.pow(2,-W);be=Math.floor(S.width*mt),le=Math.floor(S.height*mt),S.isDataArrayTexture?Me=Tt.depth:S.isData3DTexture?Me=Math.floor(Tt.depth*mt):Me=1,Te=0,Ue=0,at=0}q!==null?(Ne=q.x,je=q.y,Gt=q.z):(Ne=0,je=0,Gt=0);let wt=fe.convert(N.format),fn=fe.convert(N.type),De;N.isData3DTexture?(qe.setTexture3D(N,0),De=V.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(qe.setTexture2DArray(N,0),De=V.TEXTURE_2D_ARRAY):(qe.setTexture2D(N,0),De=V.TEXTURE_2D),ge.activeTexture(V.TEXTURE0),ge.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,N.flipY),ge.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ge.pixelStorei(V.UNPACK_ALIGNMENT,N.unpackAlignment);let Sn=ge.getParameter(V.UNPACK_ROW_LENGTH),gt=ge.getParameter(V.UNPACK_IMAGE_HEIGHT),dr=ge.getParameter(V.UNPACK_SKIP_PIXELS),dn=ge.getParameter(V.UNPACK_SKIP_ROWS),Uo=ge.getParameter(V.UNPACK_SKIP_IMAGES);ge.pixelStorei(V.UNPACK_ROW_LENGTH,Tt.width),ge.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Tt.height),ge.pixelStorei(V.UNPACK_SKIP_PIXELS,Te),ge.pixelStorei(V.UNPACK_SKIP_ROWS,Ue),ge.pixelStorei(V.UNPACK_SKIP_IMAGES,at);let ji=S.isDataArrayTexture||S.isData3DTexture,pr=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){let mt=Ge.get(S),on=Ge.get(N),Kn=Ge.get(mt.__renderTarget),Lt=Ge.get(on.__renderTarget);ge.bindFramebuffer(V.READ_FRAMEBUFFER,Kn.__webglFramebuffer),ge.bindFramebuffer(V.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let tn=0;tn<Me;tn++)ji&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ge.get(S).__webglTexture,W,at+tn),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ge.get(N).__webglTexture,ue,Gt+tn)),V.blitFramebuffer(Te,Ue,Te+be,Ue+le,Ne,je,Ne+be,je+le,V.DEPTH_BUFFER_BIT,V.NEAREST);ge.bindFramebuffer(V.READ_FRAMEBUFFER,null),ge.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(W!==0||S.isRenderTargetTexture||Ge.has(S)){let mt=Ge.get(S),on=Ge.get(N);ge.bindFramebuffer(V.READ_FRAMEBUFFER,C),ge.bindFramebuffer(V.DRAW_FRAMEBUFFER,F);for(let Kn=0;Kn<Me;Kn++)ji?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,mt.__webglTexture,W,at+Kn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,mt.__webglTexture,W),pr?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,on.__webglTexture,ue,Gt+Kn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,on.__webglTexture,ue),W!==0?V.blitFramebuffer(Te,Ue,Te+be,Ue+le,Ne,je,Ne+be,je+le,V.COLOR_BUFFER_BIT,V.NEAREST):pr?V.copyTexSubImage3D(De,ue,Ne,je,Gt+Kn,Te,Ue,be,le):V.copyTexSubImage2D(De,ue,Ne,je,Te,Ue,be,le);ge.bindFramebuffer(V.READ_FRAMEBUFFER,null),ge.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else pr?S.isDataTexture||S.isData3DTexture?V.texSubImage3D(De,ue,Ne,je,Gt,be,le,Me,wt,fn,Tt.data):N.isCompressedArrayTexture?V.compressedTexSubImage3D(De,ue,Ne,je,Gt,Tt.width,Tt.height,Me,wt,Tt.data):V.texSubImage3D(De,ue,Ne,je,Gt,be,le,Me,wt,fn,Tt):S.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,ue,Ne,je,be,le,wt,fn,Tt.data):S.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,ue,Ne,je,Tt.width,Tt.height,wt,Tt.data):V.texSubImage2D(V.TEXTURE_2D,ue,Ne,je,be,le,wt,fn,Tt);ge.pixelStorei(V.UNPACK_ROW_LENGTH,Sn),ge.pixelStorei(V.UNPACK_IMAGE_HEIGHT,gt),ge.pixelStorei(V.UNPACK_SKIP_PIXELS,dr),ge.pixelStorei(V.UNPACK_SKIP_ROWS,dn),ge.pixelStorei(V.UNPACK_SKIP_IMAGES,Uo),ue===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&V.generateMipmap(De),ge.unbindTexture()},this.initRenderTarget=function(S){Ge.get(S).__webglFramebuffer===void 0&&qe.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?qe.setTextureCube(S,0):S.isData3DTexture?qe.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?qe.setTexture2DArray(S,0):qe.setTexture2D(S,0),ge.unbindTexture()},this.resetState=function(){z=0,O=0,k=null,ge.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}}});function Bl(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new dt;l.morphTargetsRelative=a;let c=0;for(let u=0;u<i.length;++u){let f=i[u],h=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(f.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p]),d++}if(d!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,f=[];for(let h=0;h<i.length;++h){let d=i[h].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+u);u+=i[h].attributes.position.count}l.setIndex(f)}for(let u in s){let f=qd(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<f;++h){let d=[];for(let m=0;m<o[u].length;++m)d.push(o[u][m][h]);let p=qd(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function qd(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=u.isInterleavedBufferAttribute?En:u.gpuType;if(r===-1&&(r=f),r!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new Ze(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let f=l/t;for(let h=0,d=u.count;h<d;h++)for(let p=0;p<t;p++){let m=u.getComponent(h,p);a.setComponent(h+f,p,m)}}else o.set(u.array,l);l+=u.count*t}return r!==void 0&&(a.gpuType=r),a}var n_,$M,Wu=Et(()=>{Jt();n_=new Float64Array(1),$M=new Int32Array(n_.buffer)});function _n(i,e,t,n){if(qu)throw new Error(`Schild ${i} zu sp\xE4t angemeldet`);Wl.set(i,{b:e,h:t,male:n,x:0,y:0})}function $d(){if(qu)return;qu=!0;let i=0,e=0,t=0;for(let n of[...Wl.values()].sort((r,s)=>s.h-r.h))i+n.b+8>Vl&&(i=0,e+=t,t=0),n.x=i+4,n.y=e+4,i+=n.b+8,t=Math.max(t,n.h+8),e+n.h+8>Hl&&console.warn("Schilder-Atlas voll")}function kl(i,e,t){$d();let n=Wl.get(i);if(!n)throw new Error(`Schild ${i} fehlt`);return[(n.x+1+e*(n.b-2))/Vl,1-(n.y+1+(1-t)*(n.h-2))/Hl]}function Zd(i){$d();let e=i?.5:1,t=document.createElement("canvas"),n=new _i(t);n.colorSpace=Kt,n.anisotropy=8;let r=()=>{t.width=t.height=0,n.onUpdate=null};return n.userData.male=()=>{t.width=Vl*e,t.height=Hl*e;let s=t.getContext("2d");s.scale(e,e),s.fillStyle="#fff",s.fillRect(0,0,Vl,Hl);for(let o of Wl.values())s.save(),s.beginPath(),s.rect(o.x-4,o.y-4,o.b+8,o.h+8),s.clip(),s.translate(o.x,o.y),o.male(s,o.b,o.h),s.restore();n.onUpdate=r,n.needsUpdate=!0},n.userData.male(),n}function l_(i,e,t,n){let r=Xd.length,s=new Float32Array(r*3),o=new Float32Array(r*3),a=new Float32Array(r*2),l=[i/2,e/2,t/2];Xd.forEach((u,f)=>{let h=u[3];for(let m=0;m<3;m++)s[f*3+m]=u[m]*(m===h?l[m]:l[m]-n);o[f*3+h]=u[h];let[d,p]=h===0?[2,1]:h===1?[0,2]:[0,1];a[f*2]=(u[d]*(l[d]-n)/l[d]+1)/2,a[f*2+1]=(u[p]*(l[p]-n)/l[p]+1)/2});let c=new dt;return c.setAttribute("position",new Ze(s,3)),c.setAttribute("normal",new Ze(o,3)),c.setAttribute("uv",new Ze(a,2)),c}var fo,$t,Si,ot,Y,ri,Be,Vl,Hl,Wl,qu,wi,ur,i_,r_,s_,o_,a_,Xd,Gl,Pt,si=Et(()=>{Jt();Wu();fo=Math.PI,$t=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Si=i=>i*i*(3-2*i),ot=(i,e,t)=>Si($t((t-i)/(e-i))),Y=(i,e,t)=>i+(e-i)*t,ri=i=>()=>{i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},Be={glatt:0,holzX:1,holzY:2,holzZ:3,beton:4,alu:5,tafel:6,stahl:7,asphalt:8,gummi:9,siebdruck:10,plane:11,glas:12},Vl=4096,Hl=2048,Wl=new Map,qu=!1;_n("weiss",32,32,()=>{});wi='"Helvetica Neue", Helvetica, Arial, "Liberation Sans", sans-serif';ur=new Oe,i_=new Ke,r_=new an,s_=new Tn,o_=new B(1,1,1),a_=new B,Xd=(()=>{let i=[],e=[[0,1,2],[1,2,0],[2,0,1]];for(let[t,n,r]of e)for(let s of[-1,1]){let o=(l,c)=>{let u=[0,0,0];return u[t]=s,u[n]=l,u[r]=c,[...u,t]},a=[o(-1,-1),o(1,-1),o(1,1),o(-1,1)];i.push(...s>0?[a[0],a[1],a[2],a[0],a[2],a[3]]:[a[0],a[2],a[1],a[0],a[3],a[2]])}for(let[t,n,r]of e)for(let s of[-1,1])for(let o of[-1,1]){let a=(c,u)=>{let f=[0,0,0];return f[t]=c,f[n]=s,f[r]=o,[...f,u]},l=[a(-1,n),a(1,n),a(1,r),a(-1,r)];i.push(...s*o>0?[l[0],l[2],l[1],l[0],l[3],l[2]]:[l[0],l[1],l[2],l[0],l[2],l[3]])}for(let t of[-1,1])for(let n of[-1,1])for(let r of[-1,1]){let s=[[t,n,r,0],[t,n,r,1],[t,n,r,2]];i.push(...t*n*r>0?s:[s[0],s[2],s[1]])}return i})();Gl=.5,Pt=class{constructor(e=1){this.t=[],this.f=null,this.w=ri(e)}feld(e=null){return this.f=e,this}rein(e,t,n=0,r=0,s=0,o=0,a=0,l=0){let c=e.index?e.toNonIndexed():e,u=c.attributes.position.count;c.attributes.normal||c.computeVertexNormals();for(let h of Object.keys(c.attributes))["position","normal","color","uv","stoff"].includes(h)||c.deleteAttribute(h);c.morphAttributes={},c.clearGroups(),c.applyMatrix4(i_.compose(a_.set(n,r,s),r_.setFromEuler(s_.set(o,a,l)),o_));let f=Array.isArray(t)?t:t?[t,Gl,0,0]:null;if(f){ur.set(f[0]);let h=new Float32Array(u*3),d=new Float32Array(u*4),p=this.w();for(let m=0;m<u;m++)h[m*3]=ur.r,h[m*3+1]=ur.g,h[m*3+2]=ur.b,d[m*4]=f[1]??Gl,d[m*4+1]=f[2]||0,d[m*4+2]=f[3]||0,d[m*4+3]=p;c.setAttribute("color",new Ze(h,3)),c.setAttribute("stoff",new Ze(d,4))}if(!c.userData.atlas){let h=c.attributes.uv,d=new Float32Array(u*2),p=kl("weiss",.5,.5);for(let m=0;m<u;m++){let x=this.f&&h?kl(this.f,h.getX(m),h.getY(m)):p;d[m*2]=x[0],d[m*2+1]=x[1]}c.setAttribute("uv",new Ze(d,2))}return this.t.push(c),this}box(e,t,n,r,s,o,a,l=0,c=0,u=0,f=0){return this.rein(l?l_(s,o,a,Math.min(l,s/2.1,o/2.1,a/2.1)):new Wn(s,o,a),e,t,n,r,c,u,f)}rolle(e,t,n,r,s,o,a="x",l=16,c=s){return this.rein(new ti(c,s,o,l),e,t,n,r,a==="z"?fo/2:0,0,a==="x"?fo/2:0)}dreh(e,t,n,r,s,o="x",a=24){return this.rein(new Mr(t.map(([l,c])=>new ke(Math.max(l,1e-4),c)),a),e,n,r,s,o==="z"?fo/2:0,0,o==="x"?-fo/2:0)}strebe(e,t,n,r,s=0,o=r){let a=new B(...t),l=new B(...n),c=l.clone().sub(a),u=c.length(),f=s?new ti(r/2,r/2,u,s,1,!0):new Wn(r,u,o);return f.applyQuaternion(new an().setFromUnitVectors(new B(0,1,0),c.normalize())),this.rein(f,e,...a.add(l).multiplyScalar(.5).toArray())}draht(e,t,n,r=5){for(let s=0;s<t.length-1;s++)this.strebe(e,t[s],t[s+1],n,r);return this}flaeche(e,t,n,r,s,o=[0,0,1,1]){let a=new dt,[l,c,u,f]=o;return a.setAttribute("position",new Ze(new Float32Array([...t,...n,...r,...t,...r,...s]),3)),a.setAttribute("uv",new Ze(new Float32Array([l,c,u,c,u,f,l,c,u,f,l,f]),2)),a.computeVertexNormals(),this.rein(a,e)}haut(e,t,n,{stoff:r,uv:s,feld:o,knick:a=38,um:l=!1,ring:c=!1,PN:u=null}){let f=[];for(let E=0;E<=t;E++){f.push([]);for(let L=0;L<=n;L++)f[E].push(e(E,L))}let h=u?f.map((E,L)=>E.map((D,R)=>u(L,R))):f,d=this.w(),p=kl("weiss",.5,.5),m=[],x=(E,L)=>[E[0]-L[0],E[1]-L[1],E[2]-L[2]],g=l?-1:1;for(let E=0;E<t;E++){m.push([]);for(let L=0;L<n;L++){let D=x(h[E+1][L+1],h[E][L]),R=x(h[E][L+1],h[E+1][L]),C=[(D[1]*R[2]-D[2]*R[1])*g,(D[2]*R[0]-D[0]*R[2])*g,(D[0]*R[1]-D[1]*R[0])*g],F=Math.hypot(...C);m[E].push(F>1e-12?[C[0]/F,C[1]/F,C[2]/F]:null)}}let _=Math.cos(a*fo/180),T=[],y=[],M=[],b=[],v=[],w=(E,L,D,R)=>{let C=m[E][L],F=[0,0,0];for(let O=D-1;O<=D;O++)for(let k=R-1;k<=R;k++){let G=c?(k+n)%n:k,$=m[O]?.[G];$&&$[0]*C[0]+$[1]*C[1]+$[2]*C[2]>_&&(F[0]+=$[0],F[1]+=$[1],F[2]+=$[2])}let z=Math.hypot(...F)||1;return[F[0]/z,F[1]/z,F[2]/z]};for(let E=0;E<t;E++)for(let L=0;L<n;L++){let D=typeof r=="function"?r(E,L):r;if(!D||!m[E][L])continue;let[R,C,F,z]=Array.isArray(D)?D:[D,Gl,0,0];ur.set(R);let O=o?typeof o=="function"?o(E,L):o:null;for(let[k,G]of l?[[0,0],[1,1],[1,0],[0,0],[0,1],[1,1]]:[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]])T.push(...f[E+k][L+G]),y.push(...w(E,L,E+k,L+G)),M.push(ur.r,ur.g,ur.b),b.push(C??Gl,F||0,z||0,d),v.push(...O?kl(O,...s(E+k,L+G)):p)}let I=new dt;for(let[E,L,D]of[["position",T,3],["normal",y,3],["color",M,3],["stoff",b,4],["uv",v,2]])I.setAttribute(E,new Ze(new Float32Array(L),D));return I.userData.atlas=!0,this.rein(I,null)}spiegel(e){let t=this.t.length;e();let n=this.t.slice(t);for(let r of n){let s=r.clone();for(let o of["position","normal"]){let a=s.attributes[o].array;for(let l=0;l<a.length;l+=3)a[l]*=-1}for(let o of Object.keys(s.attributes)){let{array:a,itemSize:l}=s.attributes[o];for(let c=0;c<a.length;c+=3*l)for(let u=0;u<l;u++){let f=a[c+l+u];a[c+l+u]=a[c+2*l+u],a[c+2*l+u]=f}}s.userData={atlas:!0},this.t.push(s)}return this}teil(e,t=0,n=0,r=0,s=0,o=0,a=0){let l=e.clone();return l.userData={atlas:!0},this.rein(l,null,t,n,r,s,o,a)}fertig(){let e=Bl(this.t,!1);return e.userData.atlas=!0,e.computeBoundingSphere(),this.t=[],e}}});function Xu(i){let e=new Nn,t=new ki(-1,1,1,-1,0,1),n=new ft(new Ut(2,2));return n.frustumCulled=!1,e.add(n),(r,s,o=0)=>{n.material=r,i.setRenderTarget(s,o),i.render(e,t)}}function Kd(i,e){let t=Xu(i),n={},r=Object.keys(Yd),s=[],o={value:0},a={value:0},l=r.map(d=>Yd[d].replace("void main()",`void mal_${d}()`)).join(`
`),c=new At({vertexShader:po,uniforms:{uArt:o},depthTest:!1,depthWrite:!1,fragmentShader:`${c_} uniform int uArt; ${l}
void main(){ ${r.map((d,p)=>`if(uArt==${p}) mal_${d}();`).join(" else ")} }`});for(let d of r){let p=d==="wasser",m=p?512:e?768:1024,x=new Ct(m,m,{type:p?Xt:zt,format:xn,wrapS:Hn,wrapT:Hn,minFilter:gn,magFilter:Rt,generateMipmaps:!0,depthBuffer:!1,anisotropy:e?4:8});n[d]=x.texture,s.push(x)}let u=e?48:64,f=new Ws(u,u,u,{type:zt,format:xn,depthBuffer:!1,minFilter:Rt,magFilter:Rt,wrapS:Hn,wrapT:Hn,generateMipmaps:!1});f.texture.wrapR=Hn,n.korn=f.texture;let h=new At({vertexShader:po,uniforms:{uTiefe:a},depthTest:!1,depthWrite:!1,fragmentShader:`precision highp float; varying vec2 v; uniform float uTiefe; vec3 h3(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.xxy+p.yxx)*p.zyx); }
    float kopf(vec3 u,float n){ vec3 p=u*n,i=floor(p),f=p-i; float m=0.; for(int z=-1;z<=1;z++) for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec3 g=vec3(x,y,z),o=h3(mod(i+g,n)+n*1.7); vec3 d=g+o-f; float r=.58+.36*fract(o.x*7.+o.y*3.); m=max(m,sqrt(max(0.,1.-dot(d,d)/(r*r)))*(.7+.3*fract(o.z*9.))); } return m; }
    float w3(vec3 p,float n){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); float r=0.; for(int k=0;k<8;k++){ vec3 g=vec3(k&1,(k>>1)&1,(k>>2)&1); vec3 q=mix(1.-f,f,g); r+=q.x*q.y*q.z*h3(mod(i+g,n)+5.).x; } return r; }
    void main(){ vec3 u=(vec3(floor(gl_FragCoord.xy),uTiefe)+.5)/${u}.; gl_FragColor=vec4(kopf(u,4.),kopf(u+.3,8.),kopf(u+.7,14.),(w3(u*4.,4.)*.5+w3(u*9.,9.)*.3+w3(u*19.,19.)*.2)); }`});return n.stoffe=[c,h],n.malen=()=>{let d=i.shadowMap.enabled;i.shadowMap.enabled=!1,s.forEach((p,m)=>{o.value=m,t(c,p)});for(let p=0;p<u;p++)a.value=p,t(h,f,p);i.setRenderTarget(null),i.shadowMap.enabled=d},n}function Jd(i,e=!0){let t=new Nn,n=new At({side:Ht,depthWrite:!1,uniforms:{uS:{value:new B(1,.42,0).normalize()}},vertexShader:"varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 d; uniform vec3 uS;
    void main(){ vec3 n=normalize(d); vec3 c=mix(vec3(1.02,.90,.80),vec3(.62,.66,.70),smoothstep(.02,.75,n.y)); float s=max(dot(n,uS),0.); c+=vec3(1.,.72,.44)*(.55*pow(s,3.)+2.6*pow(s,18.)); 
      float w=smoothstep(.02,-.16,n.y); vec3 b=mix(vec3(.46,.42,.38),vec3(.22,.21,.20),smoothstep(-.1,-.8,n.y)); c=mix(c,b,w); gl_FragColor=vec4(c,1.); }`});t.add(new ft(new Bi(10,48,32),n));let r=new ps(i),s=e?.01:0,o=null,a=[n];try{let l=r._cubeMapGenerator;r._setSize(256),r._getSourceTarget(!0);let c=r._allocateTarget();r._cubeMapGenerator={render(){},dispose(){}},e&&r._blur(c,s),r._applyPMREM(c),r._cubeMapGenerator=l,o=c.texture,a.push(...[r._blurMaterial,r._ggxMaterial,r._integrationMaterial].filter(Boolean))}catch{o=null}return{textur:o,stoffe:a,malen(){return r.fromScene(t,s,.1,100).texture}}}var c_,Yd,po,Qd=Et(()=>{Jt();c_=`
precision highp float; varying vec2 v; const float TAU=6.2831853;
float h1(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec2 h2(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yzx+33.33); return fract((q.xx+q.yz)*q.zy); }
float wertA(vec2 p,vec2 n){ vec2 i=floor(p),f=fract(p); f=f*f*f*(f*(f*6.-15.)+10.); return mix(mix(h1(mod(i,n)),h1(mod(i+vec2(1,0),n)),f.x),mix(h1(mod(i+vec2(0,1),n)),h1(mod(i+vec2(1,1),n)),f.x),f.y); }
float wert(vec2 p,float n){ return wertA(p,vec2(n)); }
float berg(vec2 u,float n){ float s=0.,a=.5; for(int i=0;i<6;i++){ s+=a*wert(u*n+float(i)*7.,n); n*=2.; a*=.5; } return s; }
float bergA(vec2 u,vec2 n){ float s=0.,a=.5; for(int i=0;i<4;i++){ s+=a*wertA(u*n+float(i)*7.,n); n*=2.; a*=.5; } return s; }
vec3 zelle(vec2 u,float n){ vec2 p=u*n,i=floor(p),f=p-i; float a=9.,b=9.,k=0.; for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec2 g=vec2(x,y),z=mod(i+g,n),o=h2(z+n); float d=length(g+o-f); if(d<a){ b=a; a=d; k=h1(z+3.3); } else if(d<b) b=d; } return vec3(a,b,k); }
`,Yd={boden:`void main(){ vec2 u=v; float g=berg(u,9.), hf=berg(u+.3,64.); vec3 z=zelle(u+.012*vec2(wert(u*40.,40.),wert(u*40.+9.,40.)),52.); float halm=.5*hf+.28*(1.-z.x)+.34*g;
    vec3 k=zelle(u,38.),k2=zelle(u+.37,90.); float kies=max(smoothstep(.62,.12,k.x)*(.55+.45*k.z),smoothstep(.6,.1,k2.x)*(.35+.4*k2.z))*.85+.15*hf;
    vec2 w=u+.09*(vec2(berg(u+.1,6.),berg(u+.6,6.))-.5)+.02*(vec2(berg(u+.4,30.),berg(u+.8,30.))-.5); vec3 r=zelle(w*vec2(1.,2.),6.),r2=zelle(w*vec2(1.,3.)+.21,15.); float schicht=wert(vec2(.5,w.y*26.),26.)*.6+wert(vec2(.5,w.y*61.+3.),61.)*.4, kl=abs(berg(u+.15,7.)-.5)*2., kl2=abs(berg(u+.45,17.)-.5)*2.; float fels=.26*schicht+.34*berg(u+.5,26.)+.26*r.z+.2*r2.z; fels*=mix(.78,1.,smoothstep(.0,.10,r.y-r.x))*mix(.45,1.,smoothstep(.0,.10,kl))*mix(.6,1.,smoothstep(.0,.14,kl2));
    gl_FragColor=vec4(halm,kies,fels,berg(u+.77,4.)); }`,beton:`void main(){ vec2 u=v; float f=berg(u,14.),fein=berg(u+.2,96.); vec3 p=zelle(u,46.),q=zelle(u+.5,120.); float pore=smoothstep(.2,.1,p.x)*step(.72,p.z)+.6*smoothstep(.22,.1,q.x)*step(.8,q.z);
    vec3 s=zelle(u,170.); float splitt=mix(.5,s.z,smoothstep(.62,.3,s.x))*.75+.25*fein; float riss=smoothstep(.02,.0,abs(berg(u+.33,6.)-.5))*smoothstep(.5,.62,berg(u+.9,5.));
    gl_FragColor=vec4(clamp(.28+.5*f+.36*(fein-.25)-pore*.35-riss*.18,0.,1.),berg(u+.6,3.),clamp(.6+.3*(fein-.5)-pore*.5-riss*.3,0.,1.),splitt); }`,schaum:`void main(){ vec2 u=v; vec2 w=u+.05*(vec2(berg(u,6.),berg(u+.5,6.))-.5)+.015*(vec2(berg(u,24.),berg(u+.5,24.))-.5); vec3 a=zelle(w,11.),b=zelle(w+.3,27.),c=zelle(w+.6,64.);
    float netz=max(smoothstep(.2,.0,a.y-a.x),.8*smoothstep(.2,.0,b.y-b.x)); netz=max(netz,.55*smoothstep(.24,.0,c.y-c.x)); gl_FragColor=vec4(netz*(.45+.8*berg(u+.2,12.)),1.-c.x,berg(u+.4,5.),.6*wertA(vec2(u.x*70.,u.y*3.),vec2(70.,3.))+.4*wertA(vec2(u.x*190.,u.y*5.),vec2(190.,5.))); }`,holz:`void main(){ vec2 u=v; vec3 k=zelle(u*vec2(1.,1.),5.); float ast=step(.80,k.z), d=k.x; float bieg=ast*exp(-d*d*20.); float w=wertA(u*vec2(3.,4.),vec2(3.,4.))*3.2+wertA(u*vec2(7.,9.)+3.,vec2(7.,9.))*1.1; float y=u.y*17.+w+bieg*2.4;
    float l=.5+.5*sin(TAU*y); l=pow(l,2.4)*(.45+.55*wertA(vec2(u.x*4.,floor(y)*1.),vec2(4.,997.))); float faser=.5*wertA(u*vec2(14.,420.),vec2(14.,420.))+.3*wertA(u*vec2(40.,210.)+5.,vec2(40.,210.))+.2*wert(u*300.,300.);
    float kern=ast*smoothstep(.15,.10,d)*(.75+.25*sin(d*140.)), hof=ast*smoothstep(.24,.12,d); l=mix(l,.8,hof*.6); gl_FragColor=vec4(clamp(l*.8+.2*faser,0.,1.),faser-.35*l,kern,berg(u+.3,4.)); }`,blech:`void main(){ vec2 u=v; float b=.6*wertA(u*vec2(5.,300.),vec2(5.,300.))+.4*wertA(u*vec2(11.,640.)+3.,vec2(11.,640.)); vec2 w=u+.02*vec2(berg(u,5.),berg(u+.4,5.)); float kr=0.; for(int i=0;i<4;i++){ float f=float(i); vec2 q=u*mat2(1.,(f-1.5)*1.,0.,1.); float r=wertA(vec2(q.x*4.+f,q.y*90.),vec2(4.,90.)); kr+=smoothstep(.93,.99,r)*smoothstep(.55,.8,berg(u+f*.2,6.)); }
    float laeufer=pow(wertA(vec2(u.x*46.,u.y*2.),vec2(46.,2.)),2.2)*.7+.4*pow(wertA(vec2(u.x*130.,u.y*4.)+4.,vec2(130.,4.)),3.); gl_FragColor=vec4(clamp(b+kr*.4,0.,1.),berg(w,7.),berg(u+.13,4.),clamp(laeufer,0.,1.)); }`,wasser:`float see(vec2 u){ float h=0.,a=1.,s=0.; vec2 d=vec2(0.); for(int i=0;i<34;i++){ float f=float(i), k=floor(2.+f*1.05+f*f*.022); float w=h1(vec2(f,3.7))*2.4-1.2+(mod(f,2.)<.5?0.:.55); vec2 r=floor(vec2(sin(w),cos(w))*k+.5); float t=dot(u+d*.012,r)*TAU+h1(vec2(f,9.1))*TAU; float e=exp(sin(t)-1.); h+=a*e; d-=normalize(r+1e-4)*a*e*cos(t); s+=a; a*=.905; } return h/s; }
    void main(){ float e=1./512.,h=see(v); gl_FragColor=vec4((see(v+vec2(e,0.))-h)/e,(see(v+vec2(0.,e))-h)/e,h,1.); }`},po="varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }"});function mo(i,e=new Oe){return i.isColor?e.copy(i):Array.isArray(i)?e.setRGB(...i):(e.set(i),e.setRGB($u(e.r),$u(e.g),$u(e.b)))}function tp(i,{ruhig:e=!1,klein:t=!1}={}){let n=new Ul({canvas:i,antialias:!1,alpha:!1,powerPreference:"high-performance"});n.toneMapping=Xn,n.shadowMap.enabled=!0,n.shadowMap.type=wr,n.shadowMap.autoUpdate=!1,n.info.autoReset=!1,n.debug.checkShaderErrors=!1;let r=new Nn,s=new un(35,1,.2,3e3),o=Kd(n,t),a=t||jd,l=Jd(n,!a),c=[];o.tafel=Zd(t),r.environment=l.textur||l.malen();let u=new js("#ffd9ae",2.6);u.castShadow=!0,u.shadow.mapSize.setScalar(t?1536:2560),u.shadow.bias=-3e-4,u.shadow.normalBias=.03,u.shadow.radius=3,r.add(u,u.target);let f=Q=>({value:Q}),h=new Oi(new Uint8Array([200,190,180,255]),1,1);h.needsUpdate=!0;let d={uZeit:f(0),uHorizont:f(new Oe),uZenit:f(new Oe),uGlut:f(new Oe),uSonne:f(new B(.6,.4,.4).normalize()),uSchleierF:f(mo("#efe6df")),uNebel:f(new rt(20,200,0,0)),uBodenN:f(new B),uBeton:f(o.beton),uHolz:f(o.holz),uBlech:f(o.blech),uSchaum:f(o.schaum),uWasser:f(o.wasser),uBoden:f(o.boden),uKorn:f(o.korn),uSpiegel:f(h),uSpiegelM:f(new Ke),uInnen:f(0),uTorE:f(new B),uTorU:f(new B(1,0,0)),uTorV:f(new B(0,1,0)),uTorN:f(new B(0,0,1)),uTorL:f(new Oe(1,1,1)),uInnenM:f(new Ke),uSperre:f(new rt),uTorG:f(0),uSperreM:f(new ke),uInnenA:f(new B),uInnenB:f(new B)},p="{ float m=texture2D(map,vMapUv).r, ab=texture2D(uBeton,vLok.xy*.9+vLok.z*.7).r, f=texture2D(uHolz,vLok.yx*vec2(.55,.9)).g; diffuseColor=vec4(vec3(.80,.79,.73)*(.75+.35*ab),smoothstep(.35,.65,m)*smoothstep(.14,.42,ab+f*.35-.10)*.93); }",m=({druck:Q=!1,...ne}={})=>x(a?{...ne,uniforms:{uDruck:f(Q?1:0)},kopf:"uniform float uDruck;",farbe:`if(uDruck>.5) ${p}`,...Q?{}:{blending:ni}}:Q?{...ne,farbe:p}:ne);function x({vorne:Q="",welle:ne="",kopf:Ee="",farbe:Pe="",normale:We="",ende:S="",schluss:N="",uniforms:H={},eigen:q=1,karte:W=!0,detail:ue=!0,ecken:be=!0,tor:le=!0,map:Me=null,...Te}={}){let Ue=new Sr({vertexColors:be,map:W?Me||o.tafel:null,...Te}),at=p_([Q,ne,Ee,Pe,We,S,N,ue,be,le].join("|")),Ne=f(q);return Ue.userData.uniforms=H,Ue.onBeforeCompile=je=>{Object.assign(je.uniforms,d,H,{uEigen:Ne}),je.vertexShader=je.vertexShader.replace("#include <common>",`#include <common>
${be?"attribute vec4 stoff;":"const vec4 stoff=vec4(.5,0.,0.,0.);"} varying vec3 vWelt,vLok,vNl; varying vec4 vStoff; varying mat3 vDreh; varying float vExemplar; uniform float uZeit;
${Q}`).replace("#include <begin_vertex>",`vec3 transformed=position; vLok=position; vNl=normal; vStoff=stoff; vExemplar=0.;
          ${ne}
          mat3 dreh=normalMatrix;
          #ifdef USE_INSTANCING
          vExemplar=fract(sin(dot(instanceMatrix[3].xyz,vec3(12.99,78.23,37.72)))*4375.85); { mat3 im=mat3(instanceMatrix); im[0]=normalize(im[0]); im[1]=normalize(im[1]); im[2]=normalize(im[2]); dreh=normalMatrix*im; }
          #endif
          vDreh=dreh;`).replace("#include <project_vertex>",`#include <project_vertex>
          { vec4 wP=vec4(transformed,1.);
          #ifdef USE_INSTANCING
          wP=instanceMatrix*wP;
          #endif
          vWelt=(modelMatrix*wP).xyz; }`),je.fragmentShader=je.fragmentShader.replace("#include <common>",`#include <common>
#define sz1(x) fract((x)*5.77)
${f_}
uniform float uEigen${le==="wahl"?",uTorAn":""};
${Ee}`).replace("#include <color_fragment>",`#include <color_fragment>
float rauhB=${be?"vStoff.x":"roughness"}, metallB=${be?"vStoff.y":"metalness"};
${ue?d_:""}
${Pe}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(rauhB,.03,1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor=clamp(metallB,0.,1.);").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal=normalize(normal-vDreh*relief*${Te.side===It?"faceDirection":"1."});
${We}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
          ${le==="wahl"?`if(uTorAn>.5){ ${Zu} }`:le?Zu:""}
          ${S}`).replace("#include <fog_fragment>",`${N}
gl_FragColor.rgb=nebeln(gl_FragColor.rgb,cameraPosition,vWelt,uEigen);`)},Ue.customProgramCacheKey=()=>at,Ue}let g=new WeakSet,_=n.state.setMaterial;a&&(n.state.setMaterial=(Q,ne)=>{_(Q,ne),g.has(Q)&&n.state.enable(n.getContext().CULL_FACE)});function T(Q,{eigen:ne=1,tor:Ee=!0}={}){let Pe=f(Ee?1:0);a&&(Ee=!0);let We=Q.onBeforeCompile,S=Q.customProgramCacheKey?Q.customProgramCacheKey.bind(Q):()=>"",N=Q.isMeshStandardMaterial;return Q.onBeforeCompile=(H,q)=>{We?.call(Q,H,q);for(let ue of Object.keys(d))H.uniforms[ue]||=d[ue];H.vertexShader=H.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWeltB;`).replace("#include <project_vertex>",`#include <project_vertex>
          { vec4 wP=vec4(transformed,1.);
          #ifdef USE_INSTANCING
          wP=instanceMatrix*wP;
          #endif
          vWeltB=(modelMatrix*wP).xyz; }`);let W=H.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWeltB;
${xs}
${ep}`).replace("#include <fog_fragment>",`gl_FragColor.rgb=nebeln(gl_FragColor.rgb,cameraPosition,vWeltB,${Number(ne).toFixed(3)});`);Ee&&N&&(W=W.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
${a?"if(uTorAn>.5)":""}{ ${Zu.replaceAll("vWelt","vWeltB")} }`)),H.fragmentShader=W,a&&(H.uniforms.uTorAn=Pe,H.fragmentShader=`uniform float uTorAn;
${W}`)},a&&N&&(Q.side===qn&&g.add(Q),Q.side=It,Q.shadowSide=Ht),Q.customProgramCacheKey=()=>`${S()}|an|${ne}|${Ee}`,Q}let y=new vi(new Float32Array(new Ke().elements),16),M=new vi(new Float32Array([1,1,1]),3);function b(Q){return a&&Q.traverse(ne=>{!ne.isMesh||!ne.material.isMeshStandardMaterial||(ne.isInstancedMesh?ne.instanceColor||=new vi(new Float32Array(ne.instanceMatrix.count*3).fill(1),3):(ne.isInstancedMesh=!0,ne.count=1,ne.instanceMatrix=y,ne.instanceColor=M,ne.morphTexture=null))}),Q}let v=m();function w(Q,ne=v,{wirft:Ee=!0,faengt:Pe=!0,immer:We=!1}={}){let S=new ft(Q,ne);return S.castShadow=Ee,S.receiveShadow=Pe,S.frustumCulled=!We,S}let I=new an,E=new Tn,L=new B,D=new B,R=new Ke,C=Q=>Q.isMatrix4?Q:R.compose(L.set(Q[0],Q[1],Q[2]),I.setFromEuler(E.set(Q[4]||0,Q[3]||0,Q[5]||0,"YXZ")),D.setScalar(Q[6]??1));function F(Q,ne,Ee=v,{wirft:Pe=!0,faengt:We=!0}={}){let S=typeof ne=="number"?ne:ne.length,N=new br(Q,Ee,S);return Array.isArray(ne)?(ne.forEach((H,q)=>N.setMatrixAt(q,C(H))),N.computeBoundingSphere()):(N.instanceMatrix.setUsage(wu),N.frustumCulled=!1),N.castShadow=Pe,N.receiveShadow=We,N.setze=(H,...q)=>{N.setMatrixAt(H,C(q)),N.instanceMatrix.needsUpdate=!0},N}let z=new ft(new Bi(1,32,24),new At({side:Ht,depthWrite:!1,depthTest:!0,uniforms:{...d,uWolken:f(0)},vertexShader:"varying vec3 d; void main(){ d=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*100.,1.); gl_Position=p.xyww; }",fragmentShader:`${xs} varying vec3 d; uniform sampler2D uBeton,uSchaum,uBoden; uniform float uWolken;
    void main(){ vec3 r=normalize(d), c=himmel(r); if(uWolken>0.&&r.y>0.){ vec2 q=r.xz/(r.y+.11)*.075+uZeit*.0005; vec2 vz=vec2(texture2D(uBeton,q*.8).g,texture2D(uBeton,q*.8+.4).g)-.5; q+=vz*.22; float a=texture2D(uBeton,q*.55).g, b=texture2D(uBoden,q*.9+.3).a, e=texture2D(uBeton,q*2.6+.1).g, f=texture2D(uSchaum,q*4.7).b; float m=a*.45+b*.32+e*.16+f*.09, w=smoothstep(.40,.60,m)*smoothstep(.015,.16,r.y)*(1.-.55*smoothstep(.45,.9,r.y)), dick=smoothstep(.46,.70,m); float s=max(dot(r,uSonne),0.);
        vec3 wf=c*mix(vec3(1.10,1.05,1.0),vec3(.70,.69,.70),dick)+uGlut*.30*pow(s,6.)*(1.-dick); c=mix(c,wf,w*uWolken); }
      gl_FragColor=vec4(mix(c,uSchleierF,uNebel.z),1.); }`}));z.frustumCulled=!1,z.renderOrder=-5,r.add(z);let O=new Ct(4,4,{type:Xt,samples:a?4:0,generateMipmaps:!0,minFilter:gn,magFilter:Rt}),k=new un,G=new Dn,$=new rt,K=new rt;function ce(Q){let ne=s.position,Ee=s.matrixWorld.elements,Pe=new B(-Ee[8],-Ee[9],-Ee[10]),We=new B(Ee[4],Ee[5],Ee[6]);k.position.set(ne.x,2*Q-ne.y,ne.z),k.up.set(We.x,-We.y,We.z),k.lookAt(ne.x+Pe.x,2*Q-ne.y-Pe.y,ne.z+Pe.z),k.near=s.near,k.far=s.far,k.updateMatrixWorld(),k.projectionMatrix.copy(s.projectionMatrix),d.uSpiegelM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(k.projectionMatrix).multiply(k.matrixWorldInverse),G.setFromNormalAndCoplanarPoint(L.set(0,1,0),D.set(0,Q+.004,0)).applyMatrix4(k.matrixWorldInverse),$.set(G.normal.x,G.normal.y,G.normal.z,G.constant);let S=k.projectionMatrix.elements;K.set((Math.sign($.x)+S[8])/S[0],(Math.sign($.y)+S[9])/S[5],-1,(1+S[10])/S[14]),$.multiplyScalar(2/$.dot(K)),S[2]=$.x,S[6]=$.y,S[10]=$.z+1,S[14]=$.w,k.projectionMatrixInverse.copy(k.projectionMatrix).invert(),d.uSpiegel.value=h,n.setRenderTarget(O),n.clear(),n.render(r,k),d.uSpiegel.value=O.texture}let ze="uniform sampler2D uTiefe; uniform vec2 uNF; float tz(vec2 u){ float z=texture2D(uTiefe,u).x*2.-1.; return 2.*uNF.x*uNF.y/(uNF.y+uNF.x-z*(uNF.y-uNF.x)); }",Z=f(new ke(.2,3e3)),ae=f(null),Ae={uProjInv:f(new Ke),uZuWelt:f(new Ke),uAuge:f(new B)};function Fe({code:Q,uniforms:ne={}}){return{mat:new At({vertexShader:po,depthTest:!1,depthWrite:!1,blending:ni,uniforms:{...d,uTiefe:ae,uNF:Z,...Ae,...ne},fragmentShader:`precision highp float; precision highp sampler3D; varying vec2 v; uniform sampler3D uKorn; uniform sampler2D uBeton,uSchaum; uniform mat4 uProjInv,uZuWelt; uniform vec3 uAuge; layout(location=1) out vec4 aTiefe; ${ze} ${xs} ${Q}
      void main(){ vec4 e=uProjInv*vec4(v*2.-1.,1.,1.); vec3 vs=normalize(e.xyz/e.w), rd=normalize((uZuWelt*vec4(vs,0.)).xyz); float weit=0., wurf=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); vec4 f=strahl(uAuge,rd,tz(v)/max(-vs.z,.01),wurf,weit); f.rgb=mix(f.rgb,uSchleierF*f.a,uNebel.z); gl_FragColor=f; aTiefe=vec4(weit*max(-vs.z,.01),0.,0.,1.); }`}),uniforms:ne}}function me({schritte:Q=t?22:34}={}){let ne={uBank:f(new rt(-20,0,.05,.02)),uBankW:f(new rt(6,.6,0,400)),uBankF:f(new B(1,1,1)),uLoch:f(new rt(0,0,0,0))},Ee=`uniform vec4 uBank,uBankW,uLoch; uniform vec3 uBankF;
      float dichte(vec3 p){ vec3 w=vec3(uZeit*uBankW.z,uZeit*uBankW.z*.12,uZeit*uBankW.z*.35); vec4 n=texture(uKorn,(p*vec3(1.,1.35,1.)+w)*uBank.w), g=texture(uKorn,(p*vec3(1.,1.,1.)+w*.5)*uBank.w*.23+.31), f=texture(uKorn,(p+w*1.6)*uBank.w*3.7); float h=uBank.y+uBankW.x*((g.a-.5)*2.6+(n.a-.5)*1.1+(n.r-.5)*.35); float d=smoothstep(0.,uBankW.x*.9+.15,h-p.y)*smoothstep(uBank.x-.01,uBank.x+.01+abs(uBank.x)*.0,p.y); d*=mix(1.,smoothstep(.36,.66,n.a*.62+g.a*.5+(f.a-.5)*.42),uBankW.y); if(uLoch.w>0.) d*=smoothstep(uLoch.w*.5,uLoch.w,length((p-uLoch.xyz)*vec3(1.,.6,1.))); return d; }
      vec4 strahl(vec3 ro,vec3 rd,float ende,float wurf,out float weit){ weit=0.; float o=uBank.y+uBankW.x*1.9, t0=0., t1=min(ende,uBankW.w); if(ro.y>o){ if(rd.y>=-.0005) return vec4(0.); t0=(ro.y-o)/-rd.y; } else if(rd.y>0.) t1=min(t1,(o-ro.y)/rd.y); if(rd.y<0.) t1=min(t1,(uBank.x-ro.y)/rd.y); if(t1<=t0) return vec4(0.);
        float a=0.,s=0.; vec3 f=vec3(0.); vec3 hf=himmel(normalize(vec3(rd.x,max(rd.y,0.)+.02,rd.z)))*uBankF; float L=t1-t0; for(int i=0;i<${Q};i++){ float k0=(float(i)+wurf)/${Q}., k=k0*k0*.65+k0*.35, dk=(2.*k0*.65+.35)/${Q}.; float t=t0+L*k, dt=L*dk; vec3 p=ro+rd*t; float d=dichte(p); if(d<.004) continue; float da=1.-exp(-d*uBank.z*dt); da*=smoothstep(0.,1.2,ende-t+.3); 
          float tief=dichte(p+uSonne*2.5/(uBank.w*40.+.02)); float tief2=dichte(p+uSonne*6./(uBank.w*40.+.02)+vec3(0.,.06/uBank.w,0.)); float li=exp(-tief*1.1-tief2*.7); vec3 c=hf*mix(vec3(.66,.69,.74),vec3(1.10,1.05,1.),li); c=mix(c,himmel(rd),dunst(ro,p)); f+=(1.-a)*da*c; s+=(1.-a)*da*t; a+=(1.-a)*da; if(a>.985) break; }
        weit=a>0.?s/a:0.; return vec4(f,a); }`;return Fe({code:Ee,uniforms:ne})}let Le=Xu(n),tt=new Ct(4,4,{type:Xt,samples:4,depthTexture:new Fn(4,4)}),_e=(Q={})=>new Ct(4,4,{type:Xt,depthBuffer:!1,...Q});ae.value=tt.depthTexture;let Re=_e({count:2}),Qe=_e({type:zt}),Ve=_e({type:zt}),St=_e(),vt=_e(),jt=_e(),pt=_e(),en=_e(),qt=_e({type:zt});Re.textures[1].minFilter=Re.textures[1].magFilter=Ft;let kt=(Q,ne)=>new At({vertexShader:po,fragmentShader:`precision highp float; varying vec2 v; ${Q}`,uniforms:ne,depthTest:!1,depthWrite:!1,blending:ni}),cn={uTiefe:ae,uNF:Z},bn=f(new rt),V=kt(`${ze} uniform vec4 uP; uniform float uR; vec3 ort(vec2 u){ float z=tz(u); return vec3((u*2.-1.+uP.zw)*z/uP.xy,-z); }
    void main(){ vec3 p=ort(v); if(-p.z>400.){ gl_FragColor=vec4(1.); return; } vec2 px=1./vec2(textureSize(uTiefe,0)); vec3 l=p-ort(v-vec2(px.x*1.5,0.)), r=ort(v+vec2(px.x*1.5,0.))-p, u=p-ort(v-vec2(0.,px.y*1.5)), o=ort(v+vec2(0.,px.y*1.5))-p; vec3 n=normalize(cross(abs(l.z)<abs(r.z)?l:r,abs(u.z)<abs(o.z)?u:o));
      ivec2 k=ivec2(gl_FragCoord.xy)&3; float w=float((k.x*5+k.y*7+(k.x^k.y)*3)&15)/16., s=0.; float rad=max(uR,-p.z*.012); vec2 g=rad*uP.xy*.5/-p.z; g*=min(1.,.2/max(g.y,1e-4));
      for(int i=0;i<${t?12:20};i++){ float f=(float(i)+w)/${t?"12.":"20."}, a=f*18.85+w*6.283; vec3 q=ort(v+vec2(cos(a),sin(a))*g*(.05+.95*f*f))-p; float l2=dot(q,q); s+=max(0.,dot(q,n)-.006-.0016*-p.z)/(l2/rad*1.6+.03*rad)*smoothstep(rad*rad*1.3,rad*rad*.3,l2); }
      gl_FragColor=vec4(clamp(1.-s*${t?".135":".082"},0.,1.)); }`,{...cn,uP:bn,uR:f(1)}),Mn=kt(`${ze} uniform sampler2D b; void main(){ float z=tz(v),s=0.,g=0.; vec2 px=1./vec2(textureSize(b,0)); for(int y=-2;y<2;y++) for(int x=-2;x<2;x++){ vec2 u=v+(vec2(x,y)+.5)*px; float w=1./(.004+abs(tz(u)-z)/z); s+=texture2D(b,u).r*w; g+=w; } gl_FragColor=vec4(s/g); }`,{...cn,b:f(Qe.texture)}),Mt=kt(`${ze} ${xs} uniform sampler2D b,ao; uniform mat4 uProjInv,uZuWelt; uniform vec3 uAuge; uniform float uKraft;
    void main(){ float z=tz(v); vec3 c=texture2D(b,v).rgb; if(z<uNF.y*.9){ vec4 e=uProjInv*vec4(v*2.-1.,1.,1.); vec3 vs=e.xyz/e.w; vs*=z/-vs.z; vec3 w=(uZuWelt*vec4(vs,1.)).xyz; float a=(1.-texture2D(ao,v).r)*(1.-dunst(uAuge,w))*(1.-uNebel.z)*uKraft, hell=dot(c,vec3(.3,.6,.1)); c*=mix(vec3(1.),mix(vec3(.26,.27,.31),vec3(.66,.66,.68),smoothstep(.4,1.4,hell)),a); } else z=2500.; gl_FragColor=vec4(min(c,vec3(8.)),z); }`,{...d,...cn,...Ae,b:f(tt.texture),ao:f(Ve.texture),uKraft:f(1)}),_t=kt(`${ze} uniform sampler2D b,wf,wt; uniform float uAn;
    void main(){ vec4 m=texture2D(b,v); float z=tz(v); vec2 gr=vec2(textureSize(wf,0)), p=v*gr-.5, i=floor(p), f=p-i; vec4 w=vec4(0.); float wz=0.,k=0.; for(int y=-1;y<3;y++) for(int x=-1;x<3;x++){ vec2 u=(i+vec2(x,y)+.5)/gr; vec2 q2=abs(vec2(x,y)-f); float dz=tz(u), e=max(0.,2.-q2.x)*max(0.,2.-q2.y)/(1.+80.*abs(dz-z)/z)+1e-5; vec4 q=texture2D(wf,u); w+=q*e; wz+=texture2D(wt,u).r*q.a*e; k+=e; }
      wz/=max(w.a,1e-5); w*=uAn/k; if(w.a>.002) gl_FragColor=vec4(m.rgb*(1.-w.a)+w.rgb,mix(m.a,max(wz,.2),smoothstep(.45,.9,w.a))); else gl_FragColor=m; }`,{...cn,b:f(null),wf:f(Re.textures[0]),wt:f(Re.textures[1]),uAn:f(1)}),ge="uniform float uF,uS; float kreis(float z){ float k=(z-uF)/z; return sign(k)*clamp((abs(k)-.05)*1.5*uS,0.,1.); }",yt={uF:f(30),uS:f(0),uG:f(.02),uAr:f(1),uK:f(1)},Ge=t?24:40,qe=f(null),P=kt(`uniform sampler2D b; uniform float uG,uAr,uK; ${ge} vec4 hol(vec2 u){ ivec2 g=textureSize(b,0); return texelFetch(b,clamp(ivec2(u*vec2(g)),ivec2(0),g-1),0); } void main(){ vec4 m=hol(v); float c=kreis(m.a), ac=abs(c); vec3 s=m.rgb; float g=1., n=ac; float w=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.283;
      for(int i=1;i<${Ge};i++){ float r=pow(float(i)/${Ge}.,.62), a=float(i)*2.39996+w*.12; vec4 q=hol(v+vec2(cos(a)*uAr,sin(a))*r*uG*uK); float k=abs(kreis(q.a)); if(q.a>m.a*1.02) k=min(k,ac); float e=smoothstep(r-.1,r+.1,k/uK)*smoothstep(.02,.07,k); s+=mix(s/g,q.rgb,e); g+=1.; n=max(n,e*k*step(q.a,m.a*.99)*(1.-r*.35)); } gl_FragColor=vec4(s/g,n); }`,{b:qe,...yt}),A=kt("uniform sampler2D b; uniform vec2 uD; uniform float uE; void main(){ vec3 s=vec3(0.); float g=0.; for(int i=-6;i<=6;i++){ float w=exp(-float(i*i)*.07); vec3 c=texture2D(b,v+uD*float(i)).rgb; if(uE>0.){ float l=max(c.r,max(c.g,c.b)); c*=smoothstep(uE,uE+1.2,l); } s+=min(c,vec3(3.))*w; g+=w; } gl_FragColor=vec4(s/g,1.); }",{b:f(null),uD:f(new ke),uE:f(0)}),X=kt(`uniform sampler2D b,u,h; uniform float uGlanz; ${ge} ${h_}
    void main(){ vec4 m=texture2D(b,v); vec3 c=m.rgb; float k=0.; if(uS>.01){ vec4 q=texture2D(u,v); vec2 hp=1.15/vec2(textureSize(u,0)); vec4 a=texture2D(u,v+hp*vec2(1.,.35))+texture2D(u,v+hp*vec2(-1.,-.35))+texture2D(u,v+hp*vec2(-.35,1.))+texture2D(u,v+hp*vec2(.35,-1.)); q=mix(q,q*.3+a*.175,smoothstep(.1,.45,max(q.a,abs(kreis(m.a))))); k=max(abs(kreis(m.a)),q.a); c=mix(c,q.rgb,smoothstep(.03,.12,k)); }
      if(k<.05&&m.a<900.){ vec2 px=1./vec2(textureSize(b,0)); vec3 n=texture2D(b,v+vec2(px.x,0.)).rgb+texture2D(b,v-vec2(px.x,0.)).rgb+texture2D(b,v+vec2(0.,px.y)).rgb+texture2D(b,v-vec2(0.,px.y)).rgb; c=max(c+clamp((c-n*.25)*.45,-c*.12-.004,c*.12+.004),0.); }
      c+=texture2D(h,v).rgb*.10*uGlanz; vec2 r=v-.5; c*=1.-.16*dot(r,r); float l=dot(c,vec3(.25,.65,.1)); c=mix(vec3(l),c,1.04); c+=vec3(.0035,.0045,.0065); // Dunst in den Schatten, leicht k\xFChl
      c=ton(max(c,0.)); gl_FragColor=sRGBTransferOETF(vec4(c,1.)); gl_FragColor.a=dot(gl_FragColor.rgb,vec3(.3,.59,.11)); }`,{b:qe,u:f(jt.texture),h:f(en.texture),uGlanz:f(1),...yt}),re=kt(`uniform sampler2D b; uniform float uZeit; void main(){ vec2 px=1./vec2(textureSize(b,0)); vec4 m=texture2D(b,v); float n=texture2D(b,v+vec2(0.,px.y)).a, s=texture2D(b,v-vec2(0.,px.y)).a, o=texture2D(b,v+vec2(px.x,0.)).a, w=texture2D(b,v-vec2(px.x,0.)).a, h=max(m.a,max(max(n,s),max(o,w))), t=min(m.a,min(min(n,s),min(o,w))), sp=h-t; vec3 c=m.rgb;
      if(sp>max(.035,h*.07)){ float no=texture2D(b,v+px).a, sw=texture2D(b,v-px).a, nw=texture2D(b,v+vec2(-px.x,px.y)).a, so=texture2D(b,v+vec2(px.x,-px.y)).a; bool quer=abs(n+s-2.*m.a)*2.+abs(no+so-2.*o)+abs(nw+sw-2.*w)>=abs(o+w-2.*m.a)*2.+abs(no+nw-2.*n)+abs(so+sw-2.*s);
        float a1=quer?s:w, a2=quer?n:o; bool minus=abs(a1-m.a)>=abs(a2-m.a); float g=.25*max(abs(a1-m.a),abs(a2-m.a)), len=quer?px.y:px.x; if(minus) len=-len; float mit=.5*((minus?a1:a2)+m.a); vec2 u=v; if(quer) u.y+=len*.5; else u.x+=len*.5; vec2 st=quer?vec2(px.x,0.):vec2(0.,px.y);
        float d1=0.,d2=0.,e1=0.,e2=0.; vec2 u1=u,u2=u; for(int i=0;i<9;i++){ float k=i<3?1.:i<6?1.5:3.; if(abs(e1)<g){ u1-=st*k; e1=texture2D(b,u1).a-mit; } if(abs(e2)<g){ u2+=st*k; e2=texture2D(b,u2).a-mit; } }
        d1=quer?v.x-u1.x:v.y-u1.y; d2=quer?u2.x-v.x:u2.y-v.y; bool nah1=d1<d2; float e=nah1?e1:e2; float vers=((m.a-mit<0.)!=(e<0.))?.5-min(d1,d2)/(d1+d2):0.; float mi=(2.*(n+s+o+w)+no+sw+nw+so)/12., sub=smoothstep(0.,1.,clamp(abs(mi-m.a)/sp,0.,1.)); vers=max(vers,sub*sub*.55); vec2 z=v; if(quer) z.y+=vers*len; else z.x+=vers*len; c=texture2D(b,z).rgb; }
      float ko=fract(sin(dot(gl_FragCoord.xy+fract(uZeit)*61.,vec2(12.9898,78.233)))*43758.5453)-.5; float l=dot(c,vec3(.33)); gl_FragColor=vec4(c+ko*(.008+.016*(1.-l)),1.); }`,{b:f(qt.texture),uZeit:d.uZeit}),te=new Nn,pe=new ft(new Ut(2,2)),xe=new un,j={[qn]:Ht,[Ht]:qn,[It]:It},ee=new Map;pe.frustumCulled=!1,te.add(pe);function he(Q,ne=Re){let Ee=n.getRenderTarget();n.setRenderTarget(ne);for(let Pe of Q)pe.material=Pe,n.compile(te,xe);return n.setRenderTarget(Ee),Q}let Ce=Q=>{let ne=Q.map||null,Ee=`${ne?.uuid}|${Q.alphaTest}|${Q.side}|${Q.shadowSide}`,Pe=ee.get(Ee);return Pe||(Pe=new ls,Pe.side=Q.shadowSide??j[Q.side],Pe.map=ne,Pe.alphaTest=Q.alphaTest,ee.set(Ee,Pe)),Pe};function U(Q,ne=[]){let Ee=n.getRenderTarget(),Pe=new Set,We=[];n.setRenderTarget(tt),n.compile(Q,s,r),Q.traverse(S=>{S.material&&(Pe.add(S.material),S.castShadow&&We.push([S,S.material]))});for(let[S,N]of We)S.material=Ce(N);We.length&&n.compile(Q,s,r);for(let[S,N]of We)Pe.add(S.material),S.material=N;return n.setRenderTarget(Ee),[...Pe,...he(ne.filter(Boolean).map(S=>S.mat))]}let J=Q=>Q.flatMap(ne=>[...n.properties.get(ne).programs?.values()||[]]);function se(Q){for(;Q.length&&Q[Q.length-1].isReady();){let ne=Q.pop(),Ee=n.getContext();!Ee.getProgramParameter(ne.program,Ee.LINK_STATUS)&&!Ee.isContextLost()&&console.error("Grafikprogramm fehlerhaft:",Ee.getProgramInfoLog(ne.program),Ee.getShaderInfoLog(ne.fragmentShader)||Ee.getShaderInfoLog(ne.vertexShader))}return Q.length>0}let fe=Q=>new Promise(ne=>{let Ee=J(Q);(function Pe(){n.getContext().isContextLost()||!se(Ee)?ne():setTimeout(Pe,30)})()}),ve=()=>new Promise(Q=>{let ne=n.getContext();if(jd||ne.isContextLost()){Q();return}let Ee=ne.fenceSync(ne.SYNC_GPU_COMMANDS_COMPLETE,0);ne.flush(),(function Pe(){ne.isContextLost()||!Ee||ne.getSyncParameter(Ee,ne.SYNC_STATUS)===ne.SIGNALED?(Ee&&ne.deleteSync(Ee),Q()):setTimeout(Pe,8)})()}),de={ao:{stoffe:[V,Mn]},linse:{stoffe:[P]},glanz:{stoffe:[A]},raum:{stoffe:[_t]}};for(let Q of Object.values(de))Q.an=0;let He=[Mt,X],oe=[re],Xe=null,Ie=[];function ye(Q,ne=[]){let Ee=[...Q.flatMap(Pe=>U(Pe)),...U(z),...he(o.stoffe),...he(l.stoffe),...he(He),...he(oe,null),...he(Ie.map(Pe=>Pe.stoff))];if(!a){Ee.push(...nt(ne)),Xe=null;for(let Pe of Object.values(de))Pe.an=1}return Ee}function nt(Q=[]){let ne=he(Q.filter(Boolean).map(Pe=>Pe.mat)),Ee=Object.values(de).flatMap(Pe=>he(Pe.stoffe)).concat(ne);return Xe=Object.values(de).map(Pe=>[Pe,J(Pe===de.raum?[...Pe.stoffe,...ne]:Pe.stoffe)]),Ee}function Bt(){o.malen(),r.environment=l.malen()}function Rn(){for(let Q of Ie.splice(0))Q.tu()}let Do=Math.sqrt((t?95e4:21e5)/(i.clientWidth*i.clientHeight||1e6)),Ci=Math.min(devicePixelRatio||1,t?1.7:1.5,Math.max(1,Do)),Bn={ort:[0,2,10],blick:[0,1,0],fov:35,rolle:0,versatz:[0,0],fokus:10,unschaerfe:0,schleier:0,nahfern:[.2,3e3],nebel:{farbe:"#eadfd8",nah:20,fern:200},boden:{dichte:0,hoehe:0,abfall:3},himmel:{zenit:"#dcd9d6",glut:1,wolken:0},sonne:{richtung:[.6,.42,.5],farbe:"#ffd9ae",staerke:2.6},umgebung:1,schatten:{mitte:null,radius:20},ao:{radius:.8,kraft:1},tor:null,spiegel:null,raum:null,kiste:null},No=new Oe,Fo=new Oe,kn=new B,Es=new B(0,1,0),Fr=new B;function Rs(Q,ne,Ee,Pe=Bn){if(Ee<=0)return Q;if(Ee>=1)return ne;let We={};for(let S of new Set([...Object.keys(Q),...Object.keys(ne)])){let N=Q[S]??Pe?.[S],H=ne[S]??Pe?.[S];typeof N=="number"&&typeof H=="number"?We[S]=Y(N,H,Ee):typeof N=="string"&&N[0]==="#"&&H?.[0]==="#"?We[S]="#"+No.set(N).lerp(Fo.set(H),Ee).getHexString():Array.isArray(N)&&Array.isArray(H)&&typeof N[0]=="number"&&N.length===H.length?We[S]=N.map((q,W)=>Y(q,H[W],Ee)):N&&H&&typeof N=="object"&&typeof H=="object"&&!Array.isArray(N)?We[S]=Rs(N,H,Ee,Pe?.[S]||null):We[S]=Ee<.5?N:H}return We}function Ur(Q,ne){let Ee=(Array.isArray(Q.drehung)?Q.drehung[1]:Q.drehung)||0,Pe=Q.mass??1,We=Ee-.42,S=ne?.22:.3,N=2*Pe/(2*S*Math.tan(15*u_/180)),H=.13,[q,W,ue]=Q.ort,be=[q,W+Pe,ue],le=Ee+.55;return{...Bn,ort:[be[0]+Math.sin(We)*Math.cos(H)*N,be[1]+Math.sin(H)*N,be[2]+Math.cos(We)*Math.cos(H)*N],blick:be,fov:30,fokus:N,schleier:1,nebel:{farbe:"#eadfd8",nah:N*1.5,fern:N*8},sonne:{richtung:[Math.sin(le)*.86,.5,Math.cos(le)*.86],farbe:"#ffd9ae",staerke:2.2},schatten:{mitte:be,radius:6},kiste:Q}}function zr(){let Q=i.clientWidth,ne=i.clientHeight;n.setPixelRatio(Ci),n.setSize(Q,ne,!1);let Ee=Math.round(Q*Ci),Pe=Math.round(ne*Ci),We=(S,N)=>S.setSize(Math.max(2,Math.round(Ee*N)),Math.max(2,Math.round(Pe*N)));for(let S of[tt,St,vt,qt])S.setSize(Ee,Pe);We(Re,.5),We(Qe,.5),We(Ve,.5),We(jt,.5),We(pt,.25),We(en,.25),We(O,t?.4:.5),yt.uAr.value=Pe/Ee,s.aspect=Q/ne}let Ji=0,Qi="";function mc(Q){let ne={...Bn,...Q},Ee={...Bn.nebel,...Q.nebel},Pe={...Bn.himmel,...Q.himmel},We={...Bn.sonne,...Q.sonne},S={...Bn.boden,...Q.boden},N={...Bn.schatten,...Q.schatten},H={...Bn.ao,...Q.ao};mo(Ee.farbe,d.uHorizont.value),mo(Pe.zenit,d.uZenit.value),d.uNebel.value.set(Ee.nah,Ee.fern,ne.schleier,0),d.uBodenN.value.set(S.dichte,S.hoehe,S.abfall),z.material.uniforms.uWolken.value=Pe.wolken,d.uSonne.value.set(...We.richtung).normalize(),u.color.set(We.farbe),u.intensity=We.staerke,d.uGlut.value.copy(u.color).multiplyScalar(.62*Pe.glut),r.environmentIntensity=ne.umgebung,r.environmentRotation.y=Math.atan2(-d.uSonne.value.z,d.uSonne.value.x),s.position.set(...ne.ort),kn.set(...ne.blick),s.up.copy(Es),Math.abs(Fr.copy(kn).sub(s.position).normalize().y)>.995&&s.up.set(0,0,-1),s.lookAt(kn),ne.rolle&&s.rotateZ(ne.rolle),s.fov=ne.fov,[s.near,s.far]=ne.nahfern;let q=i.clientWidth,W=i.clientHeight;ne.versatz[0]||ne.versatz[1]?s.setViewOffset(q,W,-ne.versatz[0]*q,-ne.versatz[1]*W,q,W):s.clearViewOffset(),s.updateProjectionMatrix(),s.updateMatrixWorld();let ue=N.radius,be=N.mitte?Fr.set(...N.mitte):Fr.copy(kn),le=u.shadow.camera,Me=2*ue/u.shadow.mapSize.x;le.left=le.bottom=-ue,le.right=le.top=ue,le.near=.5,le.far=ue*6,le.updateProjectionMatrix(),u.shadow.normalBias=Math.max(.012,Me*1.6),u.target.position.copy(be),u.position.copy(be).addScaledVector(d.uSonne.value,ue*3);let Te=ne.tor;if(d.uInnen.value=Te?Te.staerke??1:0,Te){if(d.uTorE.value.set(...Te.ecke),d.uTorU.value.set(...Te.breite),d.uTorV.value.set(...Te.hoehe),d.uTorN.value.set(...Te.nach).normalize(),mo(Te.licht||Ee.farbe,d.uTorL.value),Te.sperre){let Ue=Te.sperre;d.uSperre.value.set(Ue[0],Ue[1],Ue[2],Ue[3]),d.uSperreM.value.set(Ue[4],0)}else d.uSperre.value.w=0;Te.matrix?d.uInnenM.value.copy(Te.matrix):d.uInnenM.value.identity(),d.uInnenA.value.set(...Te.innen[0]),d.uInnenB.value.set(...Te.innen[1])}return d.uTorG.value=ne.torGrund||0,Z.value.set(...ne.nahfern),V.uniforms.uR.value=H.radius,Mt.uniforms.uKraft.value=H.kraft*de.ao.an,yt.uF.value=ne.fokus,yt.uS.value=ne.unschaerfe*de.linse.an,_t.uniforms.uAn.value=de.raum.an,X.uniforms.uGlanz.value=de.glanz.an,yt.uK.value=$t(1.43*yt.uS.value,.02,1),yt.uG.value=t?.02:.026,ne}let Cs={gl:n,szene:r,kamera:s,klein:t,ruhig:e,tex:o,U:d,stoff:x,lackStoff:m,anschliessen:T,lack:v,netz:w,schar:F,lage:C,raum:Fe,nebelbank:me,licht:mo,mische:Rs,naht:Ur,NORM:Bn,HIMMEL:xs,groesse:zr,sonne:u,get dichte(){return Ci},set dichte(Q){Ci=Q,zr()},sparsam:a,vereinen:b,bestellen:U,uebersetzt:fe,gemalt:ve,anfang:ye,zutaten:nt,malen:Bt,nachmalen:Rn,nachVerlust:c,auftrag(Q,ne){Ie.push({stoff:Q,tu:ne}),c.push({stoff:Q,tu:ne})},auftragsStoffe:()=>he(Ie.map(Q=>Q.stoff)),neu(){o.tafel.userData.male(),Ie.length=0,Ie.push(...c),Ji=0;for(let Q of Object.values(de))Q.an=0},sofort(){Bt(),Rn(),Xe=null;for(let Q of Object.values(de))Q.an=1},zeichne(Q,ne,{still:Ee=!1,dt:Pe=0}={}){if(Xe){for(let W of Xe)se(W[1])||(W[0].an=Pe?Math.min(1,W[0].an+Pe/.8):1);Xe.every(W=>W[0].an>=1)&&(Xe=null)}d.uZeit.value=ne;let We=mc(Q);r.updateMatrixWorld(),n.info.reset();let S=s.projectionMatrix.elements;bn.value.set(S[0],S[5],S[8],S[9]),Ae.uProjInv.value.copy(s.projectionMatrixInverse),Ae.uZuWelt.value.copy(s.matrixWorld),Ae.uAuge.value.copy(s.position);let N=`${We.ort}${We.schatten.mitte}`;if(n.shadowMap.needsUpdate=!Ee&&(Ji<4||N!==Qi||Ji%2===0),Qi=N,Ji++,We.spiegel!==null&&We.spiegel!==void 0){let W=d.uNebel.value.y;d.uNebel.value.y=W*(We.spiegelNebel??1),ce(We.spiegel),d.uNebel.value.y=W}else d.uSpiegel.value=h;n.setRenderTarget(tt),n.clear(),n.render(r,s),Cs.dreiecke=n.info.render.triangles,de.ao.an&&(Le(V,Qe),Le(Mn,Ve)),Le(Mt,St);let H=St,q=vt;for(let W of de.raum.an&&We.raum||[])W&&(Le(W.mat,Re),_t.uniforms.b.value=H.texture,Le(_t,q),[H,q]=[q,H]);qe.value=H.texture,yt.uS.value>.01&&Le(P,jt),de.glanz.an&&(A.uniforms.b.value=H.texture,A.uniforms.uE.value=1.25,A.uniforms.uD.value.set(1.4/pt.width,0),Le(A,pt),A.uniforms.b.value=pt.texture,A.uniforms.uE.value=0,A.uniforms.uD.value.set(0,1.4/pt.height),Le(A,en)),Le(X,qt),Le(re,null)},neuerSchatten(){Ji=0},spiegelZiel:O,dreiecke:0};return zr(),Cs}var u_,h_,$u,xs,ep,Zu,f_,d_,jd,Yu,p_,np=Et(()=>{Jt();si();Qd();si();u_=Math.PI;it.shadowmap_pars_fragment=it.shadowmap_pars_fragment.replace(/shadow = \(\s*texture\( shadowMap, vec3\( shadowCoord\.xy \+ vogelDiskSample\( 0, 5, phi \)[\s\S]*?\) \* 0\.2;/,"shadow = 0.0; for ( int i = 0; i < 12; i ++ ) shadow += texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( i, 12, phi ) * radius, shadowCoord.z ) ); shadow /= 12.0;");h_="vec3 ton(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }",$u=i=>{i=Math.min(i,.985);let e=2.51-2.43*i,t=.03-.59*i,n=-.14*i;return(-t+Math.sqrt(t*t-4*e*n))/(2*e)};xs=`
uniform vec3 uHorizont,uZenit,uGlut,uSonne,uSchleierF; uniform vec4 uNebel; uniform vec3 uBodenN; uniform float uZeit;
// Himmel in Blickrichtung r (ohne Wolken); derselbe Wert ist die Nebelfarbe, darum gibt es keine Kante am Horizont
vec3 himmel(vec3 r){ float y=max(r.y,0.); vec3 c=mix(uHorizont,uZenit,1.-exp(-y*2.1)); float s=max(dot(normalize(vec3(r.x,y,r.z)),uSonne),0.); return c+uGlut*(.42*pow(s,5.)+.75*pow(s,34.)); }
// Anteil Nebel zwischen Auge a und Punkt w: Luft (nah/fern) und Bodennebel (Dichte, Oberkante, Auslauf)
float dunst(vec3 a,vec3 w){ vec3 d=w-a; float l=length(d), k=max(l-uNebel.x,0.)/max(uNebel.y-uNebel.x,.01), t=k*(.9+2.*k);
  if(uBodenN.x>0.){ float y0=max((a.y-uBodenN.y)/uBodenN.z,-3.), y1=max((w.y-uBodenN.y)/uBodenN.z,-3.), dy=y1-y0; t+=uBodenN.x*l*(abs(dy)<.01?exp(-y0):(exp(-y0)-exp(-y1))/dy); }
  return 1.-exp(-t); }
// uNebel.z = Schleier (alles wei\xDF), eigen = wie stark ein Stoff davon betroffen ist
vec3 nebeln(vec3 c,vec3 a,vec3 w,float eigen){ c=mix(c,himmel(normalize(w-a)),dunst(a,w)); return mix(c,uSchleierF,uNebel.z*eigen); }
`,ep=`
uniform float uInnen; uniform vec4 uSperre; uniform vec2 uSperreM; uniform float uTorG; uniform vec3 uTorE,uTorU,uTorV,uTorN,uTorL,uInnenA,uInnenB; uniform mat4 uInnenM;
// Licht durch eine rechteckige \xD6ffnung (Heckt\xFCr, Bugklappe): Raumwinkel f\xFCr das Streulicht, Spiegelbild f\xFCrs Glanzlicht
float torKante(vec3 a,vec3 b,vec3 n){ vec3 c=cross(a,b); float l=length(c); return l<1e-5?0.:acos(clamp(dot(a,b),-1.,1.))*dot(c/l,n); }
float torFluss(vec3 p,vec3 n){ vec3 a=normalize(uTorE-p),b=normalize(uTorE+uTorU-p),c=normalize(uTorE+uTorU+uTorV-p),d=normalize(uTorE+uTorV-p); return clamp(abs(torKante(a,b,n)+torKante(b,c,n)+torKante(c,d,n)+torKante(d,a,n))/6.2832*step(0.,max(max(dot(a,n),dot(b,n)),max(dot(c,n),dot(d,n)))),0.,1.); }
float torSpiegel(vec3 p,vec3 r,float rauh){ float k=dot(r,uTorN); if(k<=.001) return 0.; float t=dot(uTorE-p,uTorN)/k; if(t<0.) return 0.; vec3 q=p+r*t-uTorE; float lu=length(uTorU),lv=length(uTorV); vec2 u=vec2(dot(q,uTorU/lu),dot(q,uTorV/lv)); float w=.02+t*rauh*rauh*1.5; vec2 e=smoothstep(-w,w,u)*smoothstep(-w,w,vec2(lu,lv)-u); float f=e.x*e.y; if(uSperre.w>0.){ float ts=dot(uSperre.xyz-p,uTorN)/k; if(ts>0.){ vec3 s=p+r*ts-uSperre.xyz; float ws=.03+ts*rauh*rauh; f*=1.-.93*smoothstep(ws,-ws,abs(dot(s,uTorU/lu))-uSperre.w)*smoothstep(ws,-ws,s.y-uSperreM.x)*smoothstep(-ws,ws,s.y); } } return f; }
`,Zu=`
if(uInnen>0.){ vec3 pI=(uInnenM*vec4(vWelt,1.)).xyz, ab=min(pI-uInnenA,uInnenB-pI); float drin=uInnen*smoothstep(-.02,.06,min(ab.x,min(ab.y,ab.z)));
            if(drin>0.){ vec3 nW=inverseTransformDirection(normal,viewMatrix), vW=normalize(cameraPosition-vWelt), rW=reflect(-vW,nW); float tiefe=max(-dot(vWelt-uTorE,uTorN),0.); vec3 streu=uTorL*(torFluss(vWelt,nW)*1.25+(.045+uTorG+.15*exp(-tiefe*.20))*(.85+.25*nW.y));
              vec3 sp=uTorL*(torSpiegel(vWelt,rW,material.roughness)*.95+(.04+.12*exp(-tiefe*.20))); vec3 fr=EnvironmentBRDF(normal,geometryViewDir,material.specularColorBlended,material.specularF90,material.roughness);
              reflectedLight.indirectDiffuse=mix(reflectedLight.indirectDiffuse,material.diffuseContribution*streu,drin); reflectedLight.indirectSpecular=mix(reflectedLight.indirectSpecular,sp*fr,drin); } }`,f_=`
varying vec3 vWelt,vLok,vNl; varying vec4 vStoff; varying mat3 vDreh; varying float vExemplar;
uniform sampler2D uBeton,uHolz,uBlech,uSchaum,uWasser,uBoden; uniform sampler2D uSpiegel; uniform mat4 uSpiegelM; 
${xs}
float linie(float x,float b){ float w=fwidth(x)+1e-5; return smoothstep(b+w,b-w*.3,abs(x)); }
float fuge(float x,float p,float b){ x=abs(fract(x/p+.5)-.5)*p; float w=fwidth(x)+1e-5; return smoothstep(b+w,b-w*.3,x)*clamp(b*2.5/w,0.,1.); }
float zufall2(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
vec3 relief=vec3(0.); // Gef\xE4lle in Modellrichtung, wird der Normalen abgezogen
vec2 gefaelle(sampler2D t,vec2 u,vec2 e,vec4 k){ float m=dot(texture2D(t,u),k); return vec2(dot(texture2D(t,u+vec2(e.x,0.)),k)-m,dot(texture2D(t,u+vec2(0.,e.y)),k)-m); }
${ep}
`,d_=`
{ float art=floor(vStoff.z+.5), sz=vStoff.w+vExemplar; vec3 an=abs(vNl), tu,tv; vec2 p; if(an.y>=an.x&&an.y>=an.z){ p=vLok.xz; tu=vec3(1,0,0); tv=vec3(0,0,1); } else if(an.x>=an.z){ p=vLok.zy; tu=vec3(0,0,1); tv=vec3(0,1,0); } else { p=vLok.xy; tu=vec3(1,0,0); tv=vec3(0,1,0); }
  float steht=1.-smoothstep(.4,.8,an.y); vec2 vs=vec2(sz*7.31,sz*3.17);
  if(art<.5){ // Lack: leichte Ungleichheit im Glanz, Staubschleier, Regenl\xE4ufer
    vec4 b=texture2D(uBlech,p*.21+vs), g=texture2D(uBeton,p*.06+vs); float lf=texture2D(uBlech,p*vec2(.33,.11)+vs).a*steht; diffuseColor.rgb*=(.955+.08*g.g)*(1.-.10*lf*lf); rauhB=clamp(rauhB+.16*(b.g-.42)+.10*lf,.04,1.); }
  else if(art<3.5){ // Holz entlang x, y oder z
    vec3 ax=art<1.5?vec3(1,0,0):art<2.5?vec3(0,1,0):vec3(0,0,1); float hirn=step(.72,dot(an,ax)), laengs=dot(vLok,ax); vec3 qr=normalize(cross(vNl,ax)+1e-4); vec3 qa=abs(tu-ax*dot(tu,ax)); vec3 quer3=dot(qa,qa)>.5?tu:tv; float quer=dot(vLok,quer3);
    vec2 u=vec2(laengs/2.3,quer/.46)+vs; vec4 h=texture2D(uHolz,u); vec2 gf=gefaelle(uHolz,u,vec2(.0012,.0016),vec4(0.,1.,0.,0.));
    if(hirn>.5){ vec2 r=p-vec2(.03,.31)+vs*.02; float ring=.5+.5*sin(length(r)*520.+4.*h.a); h=vec4(ring*.7,h.g,0.,h.a); gf*=.4; }
    vec4 f=texture2D(uHolz,u*.31+.4); vec3 ton=mix(vec3(1.04,1.02,1.),vec3(.70,.57,.44),h.r*.60); ton*=.74+.36*sz1(sz)+.26*(f.a-.45)+.10*(h.g-.4); ton=mix(ton,vec3(.27,.18,.115),h.b*.72); float grau=smoothstep(.30,.72,f.a)*.55; ton=mix(ton,vec3(dot(ton,vec3(.33)))*vec3(1.0,.98,.95),grau); ton*=1.-.24*hirn;
    float dreck=smoothstep(.45,.8,texture2D(uBeton,p*.35+vs).g); ton*=1.-.16*dreck; diffuseColor.rgb*=ton; rauhB=.74+.16*h.g; relief=(ax*gf.x*.4+quer3*gf.y)*(1.6-hirn); }
  else if(art<4.5){ // Beton
    vec2 u=p*.212+vs*.3; vec4 b=texture2D(uBeton,u), g=texture2D(uBeton,u*.25+.3); float lf=texture2D(uSchaum,vec2(p.x*.11+sz,p.y*.05)).a; diffuseColor.rgb*=(.52+.86*b.r)*(.72+.52*g.g)*mix(1.,.62+.68*lf,steht*.8); vec2 gf=gefaelle(uBeton,u,vec2(.0014),vec4(0.,0.,1.,0.)); relief=(tu*gf.x+tv*gf.y)*1.1; }
  else if(art<5.5){ // Aluminium und Blech: geb\xFCrstet, beschlagen, Kratzer
    vec4 b=texture2D(uBlech,p*vec2(.9,.9)+vs), g=texture2D(uBlech,p*.17+vs+.3); float lf=texture2D(uBlech,p*vec2(.4,.13)+vs).a*steht; diffuseColor.rgb*=(.80+.20*b.r+.22*(g.g-.4))*(1.-.22*lf); rauhB=clamp(rauhB+.42*(g.g-.42)+.16*(b.r-.5)+.15*lf,.12,1.); vec2 gf=gefaelle(uBlech,p*.17+vs+.3,vec2(.02),vec4(0.,0.,1.,0.)); relief=(tu*gf.x+tv*gf.y)*.10; vec2 gk=gefaelle(uBlech,p*.9+vs,vec2(.0,.0012),vec4(1.,0.,0.,0.)); relief+=tv*gk.y*.10; }
  else if(art<6.5){ // gestrichene Sperrholztafel: Pinselspur, Poren, matte und blanke Stellen
    vec4 h=texture2D(uHolz,p*vec2(.42,.9)+vs), g=texture2D(uBeton,p*.31+vs), g2=texture2D(uBeton,p*.9+vs*2.); float lf=texture2D(uBlech,p*vec2(.35,.17)+vs).a; vec3 k=diffuseColor.rgb; k*=.78+.30*g.g+.22*(g2.r-.5)+.30*(h.g-.4)-.10*h.r; k=mix(k,k*vec3(.60,.66,.68),lf*.38); k=mix(k,k*1.25+vec3(.012,.018,.017),smoothstep(.50,.85,g.r)*.5); diffuseColor.rgb=k; rauhB=clamp(.56+.30*(g.g-.4)+.18*(h.g-.5),.25,1.);
    vec2 gf=gefaelle(uHolz,p*vec2(.42,.9)+vs,vec2(.0016),vec4(0.,1.,0.,0.)), gb=gefaelle(uBeton,p*.31+vs,vec2(.003),vec4(1.,0.,0.,0.)); relief=(tu*gf.x+tv*gf.y)*.6+(tu*gb.x+tv*gb.y)*.12; }
  else if(art<7.5){ // gestrichener Stahl: Abrieb, Rostl\xE4ufer, Schmutz in gro\xDFen Flecken
    vec4 g=texture2D(uBeton,p*.13+vs), f=texture2D(uBoden,p*.27+vs); float lf=texture2D(uBlech,p*vec2(.24,.08)+vs).a*steht; vec3 k=diffuseColor.rgb*(.82+.30*g.g)*(1.-.26*lf); float ro=smoothstep(.66,.78,g.r*.55+f.a*.45+lf*.12)*smoothstep(.40,.65,f.g+.3*g.a); k=mix(k,vec3(.12,.078,.055)*(.6+.8*g.a),ro*.7); diffuseColor.rgb=k; rauhB=clamp(rauhB+.25*(g.g-.4)+.35*ro+.12*lf,.1,1.); metallB*=1.-ro; vec2 gf=gefaelle(uBlech,p*.06+vs,vec2(.02),vec4(0.,0.,1.,0.)); relief=(tu*gf.x+tv*gf.y)*.10; }
  else if(art<8.5){ // Asphalt
    vec4 a=texture2D(uBeton,p*.42), b=texture2D(uBeton,p*.047); diffuseColor.rgb*=(.55+.9*a.a)*(.72+.6*b.g); vec2 gf=gefaelle(uBeton,p*.42,vec2(.0012),vec4(0.,0.,0.,1.)); relief=(tu*gf.x+tv*gf.y)*.9; }
  else if(art<9.5){ float g=texture2D(uBeton,p*1.3+vs).r; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.088,.072),.35*g+.12); }
  else if(art<10.5){ // Siebdruckboden: feines Riffelmuster, abgelaufen, in Fahrtrichtung verkratzt
    vec2 r=p*vec2(56.,56.); r.x+=.5*mod(floor(r.y),2.); vec2 z=fract(r)-.5; float fw=max(fwidth(r.x),fwidth(r.y)), da=1.-smoothstep(.35,1.1,fw), ho=smoothstep(.36,.14,length(z*vec2(.8,1.15))); vec4 g=texture2D(uBeton,p*.33+vs), b=texture2D(uBlech,p.yx*vec2(.35,.7)+vs); float ab=smoothstep(.35,.7,g.g+.25*b.r); diffuseColor.rgb*=(.72+.5*g.g+.25*b.r)*(1.+.35*ho*da); rauhB=clamp(rauhB+.32*(g.g-.42)-.12*ab,.10,1.); vec2 zz=-z*ho*(1.-ho)*4.; relief=(tu*zz.x+tv*zz.y)*.42*da; }
  else if(art<11.5){ // Plane: Gewebe und weiche Falten
    vec4 g=texture2D(uBlech,p*.16+vs); float lf=texture2D(uBlech,p*vec2(.4,.12)+vs).a*steht; diffuseColor.rgb*=(.92+.12*g.g)*(1.-.12*lf); vec2 gf=gefaelle(uBlech,p*.16+vs,vec2(.012),vec4(0.,0.,1.,0.)); relief=(tu*gf.x+tv*gf.y)*.22; rauhB=clamp(rauhB+.12*(g.g-.4),.1,1.); }
}`,jd=/AppleWebKit/.test(navigator.userAgent)&&!/Chrome|Chromium|Edg|Android/.test(navigator.userAgent),Yu=new Map,p_=i=>{let e=Yu.get(i);return e||Yu.set(i,e=`k${Yu.size}`),e}});function ip(i){let e=new Pt(41),t=new Pt(3),{b:n,h:r,t:s,fuss:o}=g_,a=n/2,l=s/2,c=.042,u=.145,f=.006,h=r,d=o,p=h-d;for(let I of[-a+.09,0,a-.09]){e.box($n.z,I,.013,0,.13,.026,s-.02,.004);for(let E of[-l+.12,0,l-.12])e.box($n.z,I+(E?.002:0),.076,E,.125,.1,.16,f)}for(let I of[-l+.12,0,l-.12])e.box($n.x,0,.138,I,n-.01,.024,.13,.004);for(let I=0;I<9;I++)e.box($n.z,-a+.13+I*(n-.26)/8,.158,0,.2,.018,s-.03,.003);let m=c-.004;e.box(m_,0,d+p/2,0,n-.14,p-.08,s-.14);for(let I of[-1,1])e.box(Ju,0,d+p/2,I*(l-m-.009),n-.06,p-.02,.018),e.box(Ju,I*(a-m-.009),d+p/2,0,.018,p-.02,s-.06);e.box(Ju,0,h-m-.006,0,n-.05,.018,s-.05);let x=(I,E,L,D)=>e.rolle(ju,I,E,L,.0085,.006,D,8);for(let I of[-1,1]){let E=I*(l-c/2),L=I*(a-c/2),D=I*(l+.001),R=I*(a+.001);for(let C of[-1,1]){e.box($n.y,C*(a-u/2),d+p/2,E,u,p,c,f);for(let F of[d+.045,d+.11,h-.045,h-.11])for(let z of[.04,.105])x(C*(a-z),F,D,"z")}for(let C of[d+u/2,h-u/2])e.box($n.x,0,C,E,n-2*u-.004,u,c,f);for(let C of[-1,1])e.box($n.y,L,d+p/2,C*(l-c-u/2+.018),c,p,u-.036,f);for(let C of[d+u/2,h-u/2])e.box($n.z,L,C,0,c,u,s-2*c-2*u+.068,f);e.box($n.y,L,d+p/2,0,c,p-2*u-.004,u*.92,f);for(let C of[d+u+.03,d+u+.09,h-u-.03,h-u-.09])for(let F of[-.035,.035])x(R,C,F,"x");for(let C of[-1,1])for(let F of[d+.045,d+.105,h-.045,h-.105])x(R,F,C*(l-c-.055),"x");for(let C=1;C<6;C++)for(let F of[d+u/2,h-u/2])x(-a+n*C/6,F,D,"z");for(let C=1;C<5;C++)for(let F of[-1,1])x(F*(a-u/2),d+u+(p-2*u)*C/5,D,"z")}for(let I of[-1,1])e.box($n.x,0,h+.004,I*(l-.066),n,.03,.13,f),e.box($n.z,I*(a-.066),h+.004,0,.13,.03,s-.266,f);e.box($n.z,0,h+.002,0,.12,.03,s-.266,f);for(let I of[-1,1])for(let E of[-1,1])for(let L of[h-.055,d+.05]){e.box(Qu,I*(a-.13/2+.004),L,E*(l+.004/2),.13,.085,.004,.0012),e.box(Qu,I*(a+.004/2),L,E*(l-.13/2+.004),.004,.085,.13,.0012);for(let F of[.035,.095])for(let z of[-.022,.022])e.dreh(ju,[[.011,0],[.009,.004],[.001,.006]],I*(a-F),L+z,E*(l+.004),"z",10),e.dreh(ju,[[.011,0],[.009,.004],[.001,.006]],I*(a+.004),L+z,E*(l-F),"x",10);L>1&&e.box(Qu,I*(a-.13/2+.004),h+.021,E*(l-.13/2+.004),.13,.004,.13,.0012)}let g=l-m+.0015,_=.17,T=d+u+.07,y=(I,E,L,D,R,C)=>{t.feld(I);let F=(z,O)=>C===0?[E+z*D,L+O*R,g]:C===2?[E-z*D,L+O*R,-g]:[C*(a-m+.0015),L+O*R,E-C*z*D];t.flaeche(["#e9e6da",.7,0],F(0,0),F(1,0),F(1,1),F(0,1)).feld()};y("oben",a-u-.07-2*_-.03,T,_,_,0),y("zerbrechlich",a-u-.07-_,T,_,_,0),y("oben",a-u-.07-2*_-.03,T,_,_,2),y("zerbrechlich",a-u-.07-_,T,_,_,2),y("ladeschein",-l+u+.2,T,.5,.156,-1),y("oben",.36,T,_,_,1);let M=i.lackStoff({druck:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,eigen:0}),b=new lt,v=i.netz(e.fertig(),i.lackStoff({eigen:0})),w=i.netz(t.fertig(),M,{wirft:!1});return b.add(v,w),b.name="kiste",b}var Ku,$n,Ju,Qu,ju,m_,g_,eh,rp=Et(()=>{Jt();si();Ku="#a58d73",$n={x:[Ku,.8,0,Be.holzX],y:[Ku,.8,0,Be.holzY],z:[Ku,.8,0,Be.holzZ]},Ju=["#0a434f",.6,0,Be.tafel],Qu=["#b9bcb9",.42,.75,Be.alu],ju=["#9b9d9a",.35,.85],m_=["#2a211a",.95,0],g_={b:2.2,h:2,t:2.2,fuss:.165},eh=(i,e,t)=>{i.fillStyle="#000",i.fillRect(-4,-4,e+8,t+8),i.strokeStyle=i.fillStyle="#fff",i.lineJoin="round"};_n("zerbrechlich",256,256,(i,e,t)=>{eh(i,e,t),i.lineWidth=13,i.beginPath(),i.roundRect(16,16,e-32,t-32,14),i.stroke(),i.beginPath(),i.moveTo(80,48),i.lineTo(176,48),i.bezierCurveTo(182,108,168,140,137,146),i.lineTo(137,190),i.lineTo(166,204),i.lineTo(166,212),i.lineTo(90,212),i.lineTo(90,204),i.lineTo(119,190),i.lineTo(119,146),i.bezierCurveTo(88,140,74,108,80,48),i.fill(),i.strokeStyle="#000",i.lineWidth=8,i.beginPath(),i.moveTo(136,44),i.lineTo(122,74),i.lineTo(140,90),i.lineTo(124,120),i.stroke()});_n("oben",256,256,(i,e,t)=>{eh(i,e,t),i.lineWidth=13,i.beginPath(),i.roundRect(16,16,e-32,t-32,14),i.stroke(),i.fillRect(48,198,160,13);for(let n of[88,168])i.beginPath(),i.moveTo(n,46),i.lineTo(n+34,98),i.lineTo(n+11,98),i.lineTo(n+11,184),i.lineTo(n-11,184),i.lineTo(n-11,98),i.lineTo(n-34,98),i.fill()});_n("ladeschein",640,200,(i,e,t)=>{eh(i,e,t),i.textBaseline="middle",i.font=`800 92px ${wi}`,i.fillText("LM 4711",18,56),i.font=`600 46px ${wi}`,i.fillText("640 KG   220 \xD7 220 \xD7 200",20,150)})});async function th(i,{gruppe:e,raeume:t=[],spiegelt:n=!1},r,s){let{gl:o,szene:a,kamera:l}=i,c=new Ct(4,4,{type:Xt,samples:4,depthTexture:new Fn(4,4)}),u=n&&!i.sparsam&&new Ct(4,4,{type:Xt}),f=new Ct(4,4,{type:Xt,depthBuffer:!1,count:2}),h=(y,M)=>{o.setRenderTarget(M),o.render(y,l),o.setRenderTarget(null)},d=new Set;function p(y){let M=[],b=(w,I,E)=>{w[I]!==E&&(M.push([w,I,w[I]]),w[I]=E)};for(let w of a.children)w!==e&&!w.isLight&&!w.target&&b(w,"visible",!1);b(e,"visible",!0),e.traverse(w=>{w.material?(b(w,"visible",y.has(w)),b(w,"frustumCulled",!1)):b(w,"visible",!0)});let v=[...y].filter(w=>w.castShadow).map(v_).filter(w=>!d.has(w));v.forEach(w=>d.add(w)),o.shadowMap.needsUpdate=v.length>0,h(a,c),u&&h(a,u);for(let[w,I,E]of M.reverse())w[I]=E;v.length&&i.neuerSchatten()}let m=new Set,x=[],g=[];e.traverse(y=>{if(!y.material)return;let M=x_(y);m.has(M)?x.push(y):(m.add(M),g.push(new Set([y])))});let _=new Set,T=0;for(let y of x)_.add(y),T+=y.geometry.attributes.position.count,T>6e4&&(g.push(_),_=new Set,T=0);_.size&&g.push(_);for(let y of g){if(await r(),!s())return;p(y)}for(let y of t){if(await r(),!s())return;let M=new Nn,b=new ft(new Ut(2,2),y.mat);b.frustumCulled=!1,M.add(b),h(M,f),b.geometry.dispose()}c.depthTexture.dispose(),c.dispose(),f.dispose(),u&&u.dispose()}var sp,x_,v_,op=Et(()=>{Jt();sp=i=>`${i.isInstancedMesh?i.instanceColor?2:1:0}|${Object.keys(i.geometry.attributes)}|${i.geometry.index?.array.BYTES_PER_ELEMENT||0}`,x_=i=>{let e=i.material;return`${e.isMeshStandardMaterial?e.customProgramCacheKey():e.uuid}|${e.transparent}|${e.blending}|${e.side}|${e.depthWrite}|${e.alphaTest}|${sp(i)}`},v_=i=>`${i.material.alphaTest?i.material.uuid:""}|${i.material.side}|${i.material.shadowSide}|${sp(i)}`});var Xl,vs,nh,ql,ap,$l,Rr,_s=Et(()=>{Xl={kopf:"float nass,see; vec3 kip=vec3(0.);",farbe:`
  { vec2 p=vWelt.xz; vec4 a=texture2D(uBeton,p*.17), b=texture2D(uBeton,p*.031+.2), c=texture2D(uBeton,p*.009+.6), f=texture2D(uSchaum,p*vec2(.05,.05)); see=smoothstep(-62.,-64.,p.y);
    float fu=max(fuge(p.x+1.7,6.,.012),fuge(p.y-2.2,7.5,.012)); vec2 kh=floor(vec2((p.x+1.7)/6.+.5,(p.y-2.2)/7.5+.5)); float ton=.9+.2*zufall2(kh);
    float senke=b.g*.62+c.g*.5+.07*a.r-.05*zufall2(kh); nass=smoothstep(.53,.66,senke); float feucht=smoothstep(.28,.58,senke); nass=max(nass,fu*.8*feucht);
    vec3 k=vec3(.205,.195,.185)*(.50+.86*a.r)*ton*(.80+.35*b.g); k*=mix(1.,.50,feucht); k*=mix(1.,.82,nass); k*=1.-.55*fu; k*=1.-.22*smoothstep(.5,.9,f.a)*smoothstep(.3,.6,c.r); diffuseColor.rgb=mix(k,vec3(.030,.045,.048),see); rauhB=mix(mix(.86,.50,feucht),.10,nass); rauhB=mix(rauhB,.10,see);
    vec2 g1=gefaelle(uBeton,p*.17,vec2(.0014),vec4(0.,0.,1.,0.)); relief=vec3(g1.x,0.,g1.y)*mix(1.4,.10,nass)*(1.-see); vec2 w=texture2D(uWasser,p*.021+uZeit*vec2(.004,.006)).xy+.7*texture2D(uWasser,p*.071-uZeit*vec2(.009,.004)).xy; kip=vec3(w.x,0.,w.y)*mix(.0007*nass,.05,see); relief+=kip; }`,ende:"{ vec4 sp=uSpiegelM*vec4(vWelt,1.); vec2 u=sp.xy/sp.w; float weitB=length(cameraPosition-vWelt), cw=clamp(dot(normalize(cameraPosition-vWelt),vec3(0.,1.,0.)),0.,1.); vec2 gb=(texture2D(uBeton,vWelt.xz*.17).zz-.5); u+=kip.xz*vec2(.6,1.6)/(1.+weitB*.02)+vec2(0.,gb.x)*.012*(1.-nass); float lod=mix(4.6,1.1,max(nass,see)); vec3 sB=textureLod(uSpiegel,u,lod).rgb*.6+textureLod(uSpiegel,u+vec2(0.,.012*(1.-nass)),lod+1.).rgb*.4; float fr=.022+.978*pow(1.-cw,5.); fr=min(fr,mix(.16,.42,nass)+see); float an=mix(.5,.95,nass); an=mix(an,1.,see); reflectedLight.indirectSpecular=mix(reflectedLight.indirectSpecular,sB*fr,an); reflectedLight.directSpecular*=.12; reflectedLight.directDiffuse*=.8; reflectedLight.indirectDiffuse*=mix(.62,1.,see); }"},vs={kopf:"vec3 gRel=vec3(0.); vec4 dreifach(sampler2D t,vec3 p,vec3 n){ n=pow(abs(n),vec3(4.)); n/=n.x+n.y+n.z; return texture2D(t,p.zy)*n.x+texture2D(t,p.xz)*n.y+texture2D(t,p.xy)*n.z; }",farbe:(i,e)=>`
  { vec3 p=vWelt*${i}; vec4 a=dreifach(uBoden,p,vNl), b=dreifach(uBoden,p*.21+.3,vNl), c=dreifach(uBoden,p*3.7,vNl); float steil=1.-smoothstep(.36,.66,vNl.y+(b.a-.5)*.5+(a.b-.5)*.25);
    vec3 fels=mix(vec3(.060,.056,.051),vec3(.30,.275,.245),a.b*.62+b.b*.42+c.b*.12-.10); vec3 moos=mix(vec3(.045,.052,.026),vec3(.16,.150,.075),a.r*.6+c.r*.3+b.a*.2-.1); moos=mix(moos,vec3(.15,.11,.07)*(.5+a.g),smoothstep(.45,.75,b.a)*.5); moos=mix(moos,vec3(.050,.052,.040)*(.7+.6*b.a),smoothstep(60.,130.,length(cameraPosition-vWelt))*.9); diffuseColor.rgb=mix(moos,fels,steil); rauhB=.95;
    float hoeh=mix(a.r*.5+c.r*.3,a.b*1.6+c.b*.22,steil); vec3 dx=dFdx(vWelt), dy=dFdy(vWelt), N=normalize(vNormal); vec3 vx=dFdx(-vViewPosition), vy=dFdy(-vViewPosition); vec3 r1=cross(vy,N), r2=cross(N,vx); float det=dot(vx,r1); vec3 gr=sign(det)*(dFdx(hoeh)*r1+dFdy(hoeh)*r2)*${e}; vec3 reliefS=gr/max(abs(det),1e-6); gRel=reliefS; }`,normale:"normal=normalize(normal-gRel);"},nh={ecken:!1,karte:!1,detail:!1,color:"#ffffff"},ql=i=>({value:i}),ap=(i,e,t,n)=>i.stoff({...nh,tor:"wahl",uniforms:{uArt:ql(e),uTorAn:ql(1-e),uMass:ql(t),uRelief:ql(n)},kopf:`uniform float uArt,uMass,uRelief; ${Xl.kopf} ${vs.kopf}`,farbe:`if(uArt>.5) ${vs.farbe("uMass","uRelief")} else ${Xl.farbe}`,normale:vs.normale,ende:`if(uArt<.5) ${Xl.ende}`}),$l=i=>i.sparsam?ap(i,0,1,1):i.stoff({...nh,...Xl}),Rr=(i,{mass:e=.05,fern:t=!1}={})=>i.sparsam?ap(i,1,e,t?6:.55):i.stoff({...nh,tor:!1,kopf:vs.kopf,farbe:vs.farbe(e.toFixed(4),t?"6.":".55"),normale:vs.normale})});function ih(i,e=ie.alu){let t=new Pt(9),n=.52,r=.31,s=40,o=(u,f)=>{t.dreh(ie.gummi,[[n*.6,u-r/2+.02],[n*.82,u-r/2],[n*.955,u-r/2+.018],[n*.995,u-r/2+.05]],0,0,0,"x",s),t.dreh(ie.gummi,[[n*.995,u+r/2-.05],[n*.955,u+r/2-.018],[n*.82,u+r/2],[n*.58,u+r/2-.02]],0,0,0,"x",s);let h=r-.1;for(let d=0;d<5;d++){let p=u-h/2+d*h/5,m=p+h/5;t.dreh(ie.gummi,[[n*.995,p],[n,p+.003],[n,m-.012],[n*.985,m-.009],[n*.985,m]],0,0,0,"x",s)}f||t.dreh(ie.fuge,[[n*.58,u+r/2-.02],[.02,u+r/2-.06]],0,0,0,"x",20)},a=(u,f)=>t.dreh(u,f,0,0,0,"x",s);i?(o(-.34,!1),o(0,!0),a(e,[[n*.58,.135],[n*.56,.12],[n*.545,.02],[n*.5,-.05],[n*.32,-.055],[n*.3,.02],[n*.25,.1],[n*.2,.125],[0,.13]])):(o(0,!0),a(e,[[n*.58,.135],[n*.565,.13],[n*.545,.075],[n*.5,.1],[n*.36,.155],[n*.3,.16],[n*.28,.2],[n*.2,.215],[0,.22]]));let l=i?-.049:.137,c=i?-.05:.158;for(let u=0;u<10;u++){let f=u/10*2*Zn,h=Math.cos(f),d=Math.sin(f);t.rolle(ie.fuge,l,h*n*.44,d*n*.44,.028,.02,"x",10);let p=f+Zn/10;t.rolle(ie.stahl,c+.012,Math.cos(p)*n*.335,Math.sin(p)*n*.335,.014,.03,"x",6)}return t.fertig()}function ah(i){let e=1;for(;e<Cr.length-1&&Cr[e][0]<i;)e++;let t=Cr[e-1],n=Cr[e],r=Cr[Math.max(0,e-2)],s=Cr[Math.min(Cr.length-1,e+1)],o=n[0]-t[0],a=$t((i-t[0])/o);return[1,2,3].map(l=>{let c=e>1?(n[l]-r[l])/(n[0]-r[0])*o:n[l]-t[l],u=s!==n?(s[l]-t[l])/(s[0]-t[0])*o:n[l]-t[l],f=a*a,h=f*a;return(2*h-3*f+1)*t[l]+(h-2*f+a)*c+(3*f-2*h)*n[l]+(h-f)*u})}function vo(i,e,t=0){let[n,r,s]=ah(e),o=xo-n,a=r-s,l=.15*(a/r)**2;if(i.z!==void 0)return[r+t,e,Math.min(i.z,o-l-s)];if(i<=1){let u=i*a;return[u+t*.15*i,e,o-.15*(u/r)**2+t]}let c=(Math.min(i,2)-1)*Zn/2;return[a+(s+t)*Math.sin(c),e,o-l-s+(s+t)*Math.cos(c)]}function zn(i,e,t,n,r,s,o,{n:a=10,k:l=1,feld:c=null,rand:u=!0,um:f=!1}={}){let h=(p,m)=>Y(typeof r=="function"?r(p):r,typeof s=="function"?s(p):s,m),d=(p,m)=>{let x=Y(t,n,p/a),g=m===0?0:m===l+2?1:(m-1)/l,_=vo(Math.abs(x),h(Math.abs(x),g),m===0||m===l+2?-.02:o);return x<0&&(_[0]*=-1),_};if(u){i.haut(d,a,l+2,{stoff:e,knick:30,um:f,feld:c&&((p,m)=>m>0&&m<l+1?c:null),uv:(p,m)=>[p/a,$t((m-1)/l)]});for(let[p,m]of[[0,0],[a,1]])Math.abs(p?n:t)>0&&i.haut((x,g)=>{let _=m?n:t,T=vo(Math.abs(_),h(Math.abs(_),g/l),x===(m?0:1)?o:-.02);return _<0&&(T[0]*=-1),T},1,l,{stoff:e,um:f})}else i.haut((p,m)=>d(p,m+1),a,l,{stoff:e,knick:30,um:f,feld:c,uv:(p,m)=>[p/a,m/l]})}function y_(i){let e=ie.lack,t=[.3,.38,.5,.62,.8,1.02,1.045,1.06,1.18,1.3,1.6,1.9,1.965,2,2.25,2.5,2.75,2.93,2.965,3.12,3.24,3.36,3.48,3.6,3.68,3.76,3.8,3.84],n=[];for(let h=0;h<=10;h++)n.push(h/10*.985);n.push(1);for(let h=1;h<=8;h++)n.push(1+h/8);let r=[7.62,7.605,7.5];for(let h=1;h<12;h++)r.push(_o+.638*Math.cos(Zn*h/12));r.push(6.42,6.405,6.222,6.1,go),r.sort((h,d)=>d-h);let s=[...n,...r.map(h=>({z:h}))],o=h=>s[h].z!==void 0?s[h].z:9,a=[7.605,6.42],l=[7.4,6.56],c=(h,d)=>{let p=o(d),m=p<9?Math.max(t[h],Math.min(__(p),1.3)):t[h];return vo(s[d],m)};i.spiegel(()=>{i.haut(c,t.length-1,s.length-1,{knick:30,um:!0,stoff:(m,x)=>{let g=(t[m]+t[m+1])/2,_=s[x],T=s[x+1],y=T!==void 0&&T.z===void 0;if(g<.5)return ie.kunst;if(m===5||m===6)return m===6&&!y?e:ie.fuge;if(g>1.965&&g<2.965&&y&&T<=1.51)return g>2&&g<2.93&&T<=1.4?ie.glas:ie.schwarz;if(!y&&_.z!==void 0){let M=(_.z+T.z)/2;if((Math.abs(M-a[0])<.012||Math.abs(M-(a[1]-.008))<.012)&&g>1.05&&g<3.1)return ie.fuge}return e}});let h=t[t.length-1];i.haut((m,x)=>{let g=vo(s[m],h);return x?g:[0,h+.02,g[2]]},s.length-1,1,{stoff:e,knick:60}),i.haut((m,x)=>[x?vo({z:go},t[m])[0]:0,t[m],go],t.length-1,1,{stoff:m=>t[m]<1?null:ie.kunst});let d=1.262,p=(m,x,g,_,T)=>i.haut((y,M)=>[ah(Y(g,_,M))[1]+T,Y(g,_,M),Y(x[0]-(M?.16:0),x[1],y)],1,1,{stoff:m});p(ie.fuge,[7.52,6.5],1.98,2.86,.004),p(ie.glas,[7.485,6.535],2.015,2.825,.008),i.box(ie.fuge,d+.006,2.42,7.2,.012,.82,.02),i.box(ie.schwarz,d+.015,1.78,6.56,.03,.055,.2,.012).box(ie.fuge,d+.006,1.78,6.56,.01,.1,.26,.004);for(let m of[.5,.82])i.box(ie.kunst,1.2,m,7.62,.14,.05,.28,.01);i.box(ie.fuge,1.245,.66,7.62,.05,.24,.27,.01),i.box(ie.gelb,1.275,1.52,7.72,.014,.05,.12,.005),i.haut((m,x)=>[ah(2.93)[1]+.022*(x?1:.4),2.9+.035*x,Y(7.45,6.45,m)],1,1,{stoff:ie.kunst}),i.haut((m,x)=>{let g=Zn*Y(-.06,1.06,m/20),_=[.7,.64,.62][x];return[[1.27,1.288,.72][x],.52+Math.max(-.2,Math.sin(g))*_,_o+Math.cos(g)*_]},20,2,{stoff:ie.kunst,knick:50,um:!0}),i.draht(ie.kunst,[[1.28,1.25,6.33],[1.335,1.32,6.33],[1.335,2.7,6.33],[1.275,2.78,6.33]],.034,7),i.draht(ie.kunst,[[1.2,2.86,7.62],[1.44,2.83,7.82],[1.46,2.7,7.83]],.05,6).draht(ie.kunst,[[1.24,2.02,7.72],[1.44,2.05,7.84],[1.46,2.2,7.84]],.05,6),i.box(e,1.5,2.55,7.86,.25,.46,.15,.055,0,.3).box(ie.schwarz,1.5,2.17,7.86,.24,.27,.14,.05,0,.3),i.box(ie.chrom,1.478,2.55,7.785,.2,.4,.012,.004,0,.3).box(ie.chrom,1.478,2.17,7.785,.19,.21,.012,.004,0,.3),zn(i,ie.schwarz,.8,1.9,m=>.72+.05*$t(m-1),m=>1.03+.05*$t(m-.9),.012,{n:14}),zn(i,[ie.voll[0],.05,.1,Be.glas],.84,1.8,m=>.755+.05*$t(m-1),m=>1+.05*$t(m-.9),.028,{n:14,feld:"scheinwerfer",rand:!1}),zn(i,ie.kunst,.78,1.5,.42,.6,.012,{n:8}),zn(i,ie.licht,.88,1.08,.475,.55,.026,{n:3}),i.strebe(ie.schwarz,[.08,1.985,8.2],[.78,2.16,8.1],.022,0),i.strebe(ie.schwarz,[.35,1.97,8.17],[.42,2.09,8.17],.03,0),i.box(ie.gelb,.86,3.41,7.56,.15,.05,.08,.02,.5),i.haut((m,x)=>[Y(1.262,1.235,x),[1.02,1.05,3.5,3.72][m],Y(go+.02,5.52,x)-(m===3?.05:0)],3,1,{stoff:e,um:!0}),i.haut((m,x)=>[Y(1.245,1.215,x),[1.02,1.05,3.5,3.72][m],Y(go+.02,5.52,x)],3,1,{stoff:ie.kunst}),i.box(ie.schwarz,1.236,2.3,5.5,.02,2.5,.05,.008),i.haut((m,x)=>[[1.2,1.255,1.262,1.262,1.25,1.16][x],[.34,.37,.5,.88,1,1.03][x],Y(6.2,3.96,m)],1,5,{stoff:(m,x)=>x<2?ie.kunst:e,knick:40});for(let m of[5.45,4.7])i.box(ie.fuge,1.264,.68,m,.006,.6,.014);i.box(ie.kunst,1.27,.95,5.05,.02,.03,.5,.008)}),i.box(ie.kunst,0,.72,5,2.3,.56,2.1),zn(i,["#1c2224",.12,0,Be.glas],-1.42,1.42,h=>2.9-.02*h,h=>3.13-.03*h,.17,{n:26,k:2});let u=h=>1.1+.02*h*h;zn(i,ie.fuge,-.93,.93,u,1.8,.004,{n:20,rand:!1});for(let h=0;h<7;h++){let d=1.115+h*.097;zn(i,ie.schwarz,-.95,.95,d,d+.06,.04,{n:20}),zn(i,ie.stahl,-.93,.93,d+.052,d+.06,.047,{n:20})}for(let h of[-.6,0,.6])zn(i,ie.kunst,h-.012,h+.012,1.11,1.79,.03,{n:1});zn(i,ie.kunst,-.97,.97,1.79,1.95,.03,{n:20}),zn(i,ie.voll,-.42,.42,1.815,1.92,.036,{n:8,rand:!1,feld:"marke"}),zn(i,ie.fuge,-.72,.72,.42,.66,.006,{n:14,rand:!1});for(let h=0;h<3;h++)zn(i,ie.kunst,-.71,.71,.44+h*.075,.48+h*.075,.024,{n:14});i.feld("kennzeichen").flaeche(ie.voll,[-.26,.7,xo+.02],[.26,.7,xo+.02],[.26,.81,xo+.02],[-.26,.81,xo+.02]).feld(),i.haut((h,d)=>{let p=h/8,m=d/10*2-1,x=Y(7.3,5.86,p),g=3.72+.34*Math.sin(p*Zn*.46),_=Math.abs(m);return[m*Y(.72,1.06,p),g-.12*_**4-(_===1?.24:0),x-0*_]},8,10,{stoff:ie.lack,knick:45,um:!0}),i.draht(["#7b241c",.5,0,0],[[-.25,1.7,5.98],[-.3,1.25,5.7],[-.25,1.6,5.38]],.035,7).draht(["#26394f",.5,0,0],[[.25,1.7,5.98],[.3,1.2,5.7],[.25,1.6,5.38]],.035,7).draht(ie.schwarz,[[0,1.7,5.98],[0,1.1,5.68],[0,1.6,5.38]],.04,7)}function b_(i){i.spiegel(()=>{i.box(ie.rahmen,.5,.9,-1.7,.16,.36,12.4,.01),i.box(ie.rahmen,.5,.74,-1.7,.24,.025,12.4);for(let e of lh)i.haut((t,n)=>{let r=Zn*Y(.1,.9,t/12);return[Y(.82,1.24,n),.5+Math.sin(r)*.6,e+Math.cos(r)*.6]},12,1,{stoff:ie.kunst,um:!0});for(let e of[.5,.84])i.box(ie.alu,1.225,e,-.55,.035,.12,4.6,.012);for(let e of[-2.6,-.9,.9,1.6])i.box(ie.rahmen,1.18,.75,e,.05,.66,.08);i.box(ie.stahl,.66,.72,2.35,.13,.95,.13,.01).box(ie.rahmen,.66,.24,2.35,.26,.04,.26,.01).strebe(ie.rahmen,[.66,.95,2.35],[.66,.6,1.8],.05),i.box(ie.rahmen,.42,.62,-8.05,.08,.6,.1),i.box(["#d9d6cc",.5,0,Be.stahl],.6,.5,-8.18,1.2,.13,.08,.02),i.box(ie.kunst,.85,.92,-8.19,.62,.2,.08,.02),i.feld("ruecklicht").flaeche(ie.voll,[1.12,.84,-8.235],[.6,.84,-8.235],[.6,.99,-8.235],[1.12,.99,-8.235]).feld(),i.haut((e,t)=>[Y(.75,1.24,t),Y(1,.22,e),lh[2]-.68],1,1,{stoff:ie.gummi,um:!0});for(let e of[-1.8,.4,2.5,-7.4])i.box(ie.gelb,1.262,1.03,e,.02,.04,.11,.008)});for(let e=0;e<24;e++)i.box(ie.rahmen,0,1.03,4.9-e*.56,2.44,.09,.06);i.box(ie.rahmen,0,.98,4.3,1.6,.06,1.8),i.box(ie.rahmen,0,.5,2.35,1.3,.05,.05),i.box(ie.kunst,0,.78,.3,1.5,.34,.6,.03),i.feld("kennzeichen").flaeche(ie.voll,[.26,.6,-8.23],[-.26,.6,-8.23],[-.26,.71,-8.23],[.26,.71,-8.23]).feld()}function M_(i){let{vorn:e,hinten:t,unten:n,oben:r,b:s}=sh,o=s/2,a=.05;for(let l of[-1,1]){i.feld(l<0?"kofferR":"kofferL");let c=l*(o-.012),u=t+.06,f=e-.06,h=20;i.haut((d,p)=>{let m=d/h,x=m*10%1;return[c+l*.004*Math.sin(Zn*(d%2?.5:0))*(p%2),Y(n+.12,r-.07,p/2),Y(u,f,m)]},h,2,{stoff:ie.plane,um:l>0,knick:40,feld:l<0?"kofferR":"kofferL",uv:(d,p)=>[l<0?d/h:1-d/h,p/2]}),i.feld(),i.box(ie.alu,l*(o-.02),n+.06,(e+t)/2,.05,.13,oh-.04,.008),i.box(ie.alu,l*(o-.02),r-.035,(e+t)/2,.05,.075,oh-.04,.012);for(let d of[e-.03,t+.03])i.box(ie.alu,l*(o-.02),(n+r)/2,d,.05,r-n,.07,.014);for(let d=1;d<11;d++)i.box(["#c9c7c1",.5,0,0],l*(o-.009),(n+r)/2+.02,Y(u,f,d/11),.006,r-n-.2,.012);for(let d=0;d<40;d++)i.box(d%3===2?["#d8d4c8",.3,0]:d%3?["#d8d4c8",.3,0]:["#8f1d17",.3,0],l*(o+.006),n+.06,Y(u,f,(d+.5)/40),.003,.05,.3)}i.haut((l,c)=>{let u=c/6*2-1;return[u*(o-.02),r+.012-.025*u*u,Y(t,e,l/24)]},24,6,{stoff:["#d3d2cc",.6,0,Be.beton],um:!1,knick:60});for(let l=1;l<12;l++)i.box(ie.zink,0,r+.008,Y(t,e,l/12),s-.12,.012,.04);i.box(ie.plane,0,(n+r)/2,e-.02,s-.08,r-n-.05,.03,.01),i.box(ie.kunst,0,3.3,e+.02,1.4,.7,.1,.03);for(let l of[-1,1]){i.box(ie.plane,l*.615,(n+r)/2+.03,t+.02,1.2,r-n-.2,.04,.01);for(let c of[.32,.86]){i.strebe(ie.zink,[l*c,n+.06,t-.02],[l*c,r-.05,t-.02],.032,8);for(let u of[n+.1,2.2,r-.12])i.box(ie.zink,l*c,u,t-.012,.1,.07,.04,.008);i.box(ie.zink,l*(c-.13),1.75,t-.03,.3,.035,.025,.008)}for(let c of[1.45,2.1,2.9,3.6])i.box(ie.zink,l*1.2,c,t-.005,.12,.05,.03,.006)}i.box(ie.alu,0,r-.05,t+.01,s-.06,.1,.06,.012).box(ie.alu,0,n+.05,t+.01,s-.06,.1,.06,.012),i.feld("hecktuer").flaeche(ie.voll,[.95,2.9,t-.004],[.55,2.9,t-.004],[.55,3.3,t-.004],[.95,3.3,t-.004]).feld()}function Zl(i,{glas:e=!0}={}){let t=new lt,n=new Pt(17),r=new Pt(23),s=new Ke,o=new Ke,a={value:0};n.box(ie.rahmen,0,.78,4.6,.85,.26,5.4,.01),n.box(ie.rahmen,0,1,3.6,1,.1,1.1,.02),y_(n),b_(n),M_(r),n.spiegel(()=>{n.haut((h,d)=>{let p=Zn*Y(.04,.96,h/14);return[Y(.62,1.27,d),.52+Math.sin(p)*.63,3.05+Math.cos(p)*.63]},14,1,{stoff:ie.kunst,um:!0})});let l=e?i.stoff({transparent:!0,uniforms:{uGlas:a},kopf:"uniform float uGlas;",schluss:"{ float ra=pow(1.-abs(dot(normalize(vNormal),normalize(vViewPosition))),2.); gl_FragColor.a=mix(1.,.10+.45*ra,uGlas); }"}):i.lack,c=i.netz(r.fertig(),l);c.renderOrder=3,t.add(i.netz(n.fertig()),c),t.koffer=c;let u=[ih(!1),ih(!0),ih(!1,ie.stahl)],f=u.map((h,d)=>{let p=i.schar(h,lp.filter(m=>m[3]===d).length);return t.add(p),p});return t.fahre=h=>{let d=[0,0,0];for(let[p,m,x,g]of lp)s.makeRotationX(h/.52),x<0&&(s.premultiply(o.makeRotationY(Zn)),s.multiply(o.makeRotationX(-2*h/.52))),s.setPosition(p,.52,m),f[g].setMatrixAt(d[g]++,s);for(let p of f)p.instanceMatrix.needsUpdate=!0},t.fahre(0),t.durchsicht=h=>{a.value=h,c.castShadow=h<.5},t}function Yl(i){if(!rh){let r=new Pt(77),{b:s,h:o,l:a}=Hi,l=s/2,c=["#8d8a84",.42,.45,Be.alu],u=["#b9bbb9",.32,.8,Be.alu],f=["#2c2723",.34,0,Be.siebdruck],h=["#22211f",.7,0,0],d=["#bdb8ae",.55,.1,Be.alu],p=["#565350",.45,.7,Be.alu];for(let x of[-1,1]){for(let g=0;g<6;g++)r.box(f,x*.39,-.02,1.1+g*2.2,.62,.04,2.192,.003),r.box(f,x*.985,-.02,1.1+g*2.2+(x>0,0),.5,.04,2.192,.003);r.box(u,x*.717,-.012,a/2,.022,.032,a,.004),r.box(h,x*.702,-.016,a/2,.012,.03,a),r.box(h,x*.732,-.016,a/2,.012,.03,a)}r.box(h,0,-.035,a/2,.16,.03,a);for(let x of[-1,1])r.box(u,x*.066,-.012,a/2,.022,.03,a,.004);for(let x=0;x<160;x++)r.box(p,0,-.016,.06+x*a/160,.1,.012,.045,.004);r.box(u,0,-.03,.02,s,.075,.09,.01);for(let x=0;x<46;x++)r.box(p,-l+.03+x*(s-.06)/45,.0085,.02,.018,.005,.07);for(let x of[-1,1]){let g=x*l,_=-x,T=(y,M)=>{r.haut((v,w)=>{let I=v/6;return[g+_*.004*Math.sin(I*Zn)*Math.sin(w/4*Zn),0+w/4*o,Y(y,M,I)]},6,4,{stoff:c,um:x<0,knick:60})};for(let y=0;y<11;y++){T(y*1.2+.004,y*1.2+1.196),r.box(["#8b8983",.4,.6,Be.alu],g+_*.004,o/2,y*1.2,.01,o,.035,.003);for(let M=0;M<16;M++)r.rolle(u,g+_*.01,.12+M*.16,y*1.2-.008,.006,.006,"x",6)}r.box(u,g+_*.018,.13,a/2,.034,.26,a,.008),r.box(h,g+_*.012,.012,a/2,.05,.024,a),r.box(h,g+_*.006,.62,a/2,.012,.15,a);for(let y of[.555,.685])r.box(u,g+_*.014,y,a/2,.028,.034,a,.006);for(let y=0;y<176;y++)r.box(u,g+_*.012,.62,.05+y*a/176,.022,.1,.026,.004);for(let y of[1.36,1.98]){r.box(u,g+_*.011,y,a/2,.022,.15,a,.007);for(let M of[-.05,.05])r.box(["#85857f",.4,.7,Be.alu],g+_*.0235,y+M,a/2,.004,.012,a)}r.haut((y,M)=>[g+_*[0,.1,.13][y],o-[.16,.12,0][y],M*a],2,1,{stoff:u,um:x>0,knick:10}),r.box(u,g-x*.012,o/2,-.02,.075,o,.16,.012),r.box(h,g+_*.056,o/2,-.05,.022,o,.03,.008),r.box(h,g+_*.03,o/2,.085,.05,o,.018,.005);for(let y of[.3,1,1.75,2.4])r.rolle(p,g+_*.03,y,-.115,.022,.16,"y",12),r.box(p,g+_*.03,y,-.09,.07,.05,.03,.006);r.box(c,g+x*.05,o/2,-.75,.04,o-.04,1.2,.008),r.strebe(p,[g+_*.012,.03,-.85],[g+_*.012,o,-.85],.034,10),r.strebe(p,[g+_*.012,.03,-.4],[g+_*.012,o,-.4],.034,10),r.strebe(p,[g+_*.03,o-.34,.12],[g+_*.24,o-.09,.05],.03,8).rolle(h,g+_*.24,o-.09,.05,.03,.12,"x",10)}r.haut((x,g)=>[Y(-l,l,g),o,Y(0,a,x/11)],11,1,{stoff:d,um:!0});for(let x=1;x<22;x++)r.box(u,0,o-.02,x*.6,s-.2,.04,.05,.008);r.box(u,0,o-.075,-.01,s,.16,.14,.012),r.box(h,0,o-.162,-.04,s-.08,.02,.04,.006);for(let x of[-.8,.8])r.box(p,x,o-.17,.05,.09,.05,.08,.01);rh=r.fertig();let m=new Pt(5);m.box(c,0,o/2,a,s,o,.02);for(let x=0;x<7;x++)m.box(u,-l+.2+x*.345,o/2,a-.02,.05,o,.03,.006);cp=m.fertig()}let e=new lt,t=i.netz(rh),n=i.netz(cp,i.lack,{wirft:!1});return e.add(t,n),e.raum=t,e.stirn=n,e}function hp(i){let e=new Pt(12),t=["#a9acab",.42,.75,Be.alu],n=["#4b4f51",.55,.3,Be.stahl];e.box(t,0,-.035,-1.35,2.45,.07,2.6,.006);for(let r=0;r<36;r++)e.box(t,0,.003,-.1-r*.072,2.4,.008,.02,.003);e.flaeche(t,[-1.225,-.07,-2.8],[-1.225,0,-2.65],[1.225,0,-2.65],[1.225,-.07,-2.8]);for(let r of[-1,1])e.box(n,r*1,-.1,-.6,.1,.07,1.2,.01),e.box(["#c8a02a",.5,0,Be.stahl],r*1.19,.004,-2.5,.05,.012,.24,.002),e.box(["#8f1d17",.3,0],r*1.236,-.035,-1.5,.004,.05,.3);return i.netz(e.fertig())}var Zn,ch,ie,sh,oh,ln,up,xo,go,_o,Cr,__,lh,lp,Hi,rh,cp,ys=Et(()=>{Jt();si();Zn=Math.PI,ch="#0f5e6b",ie={lack:["#cfcdc8",.28,0,0],plane:["#cbc9c3",.5,0,0],teal:[ch,.4,0,0],kunst:["#33383a",.62,0,0],schwarz:["#17191a",.5,0,0],fuge:["#0b0d0e",.9,0,0],glas:["#0e1519",.05,0,Be.glas],gummi:["#1d1e1f",.9,0,Be.gummi],stahl:["#8f9596",.42,.7,Be.alu],alu:["#c3c6c5",.36,.85,Be.alu],chrom:["#e8e9e8",.12,1,0],rahmen:["#3b4043",.6,.1,Be.stahl],zink:["#a7aba9",.5,.6,Be.alu],voll:["#ffffff",.4,0,0],rot:["#8f1d17",.22,0,0],gelb:["#c98016",.22,0,0],licht:["#fdf6e6",.15,0,0],beton:["#a9a59d",.9,0,Be.beton],tealStahl:["#15606c",.48,.05,Be.stahl]},sh={vorn:5.35,hinten:-8.25,unten:1.08,oben:4,b:2.55},oh=sh.vorn-sh.hinten,ln=1.2,up=i=>(e,t,n)=>{e.fillStyle="#fff",e.fillRect(-4,-4,t+8,n+8),i||(e.translate(t,0),e.scale(-1,1));let r=t/oh,s=n-.52*r,o=.34*r;e.fillStyle=ch,e.beginPath(),e.moveTo(t+5,s),e.lineTo(t+5,s-o),e.lineTo(2.5*r,s-o),e.lineTo(1.28*r,.62*r),e.lineTo(.88*r,.62*r),e.lineTo(2.18*r,s),e.fill(),i||(e.translate(t,0),e.scale(-1,1)),e.textBaseline="alphabetic",e.font=`700 ${.86*r}px ${wi}`;try{e.letterSpacing=`${.035*r}px`}catch{}e.textAlign="center",e.fillText("lademeter",t*(i?.43:.57),n*.565);try{e.letterSpacing="0px"}catch{}e.fillStyle="rgba(40,46,48,.75)",e.font=`600 ${.13*r}px ${wi}`,e.fillText("Kofferauflieger 13,60 m   \xB7   33 Palettenpl\xE4tze",t*(i?.43:.57),n*.66)};_n("kofferL",2700,520,up(!1));_n("kofferR",2700,520,up(!0));_n("scheinwerfer",420,200,(i,e,t)=>{let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"#5d686c"),n.addColorStop(1,"#20282b"),i.fillStyle=n,i.fillRect(-4,-4,e+8,t+8);for(let[r,s]of[[110,62],[255,52]]){let o=i.createRadialGradient(r-8,92,4,r,100,s);o.addColorStop(0,"#fffdf6"),o.addColorStop(.35,"#e9ecec"),o.addColorStop(.6,"#7f8b90"),o.addColorStop(.85,"#2a3236"),o.addColorStop(1,"#a9b2b5"),i.fillStyle=o,i.beginPath(),i.arc(r,100,s,0,7),i.fill()}i.fillStyle="#fff9ea",i.fillRect(16,168,380,14),i.fillStyle="#d58a22",i.fillRect(332,34,60,104)});_n("ruecklicht",360,110,(i,e,t)=>{i.fillStyle="#1b1c1d",i.fillRect(-4,-4,e+8,t+8),[["#a81c14",8,104],["#c97c18",118,74],["#a81c14",198,74],["#e8e4da",278,74]].forEach(([n,r,s])=>{i.fillStyle=n,i.fillRect(r,10,s,t-20),i.fillStyle="rgba(255,255,255,.22)";for(let o=4;o<s;o+=9)i.fillRect(r+o,10,2,t-20)})});_n("kennzeichen",360,80,(i,e,t)=>{i.fillStyle="#f4f3ee",i.fillRect(-4,-4,e+8,t+8),i.strokeStyle="#17191a",i.lineWidth=4,i.strokeRect(4,4,e-8,t-8),i.fillStyle="#23407a",i.fillRect(6,6,34,t-12),i.fillStyle="#17191a",i.font=`700 58px ${wi}`,i.textBaseline="middle",i.fillText("LM  EK 136",52,t/2+3)});_n("marke",700,120,(i,e,t)=>{i.fillStyle="#33383a",i.fillRect(-4,-4,e+8,t+8),i.fillStyle="#dcdedd",i.font=`700 108px ${wi}`,i.textAlign="center",i.textBaseline="middle",i.fillText("lademeter",e/2,t*.46)});_n("hecktuer",256,256,(i,e,t)=>{i.fillStyle="#fff",i.fillRect(-4,-4,e+8,t+8),i.fillStyle=ch,i.beginPath(),i.moveTo(30,226),i.lineTo(120,30),i.lineTo(226,30),i.lineTo(136,226),i.fill()});xo=8.25,go=6,_o=6.86,Cr=[[.3,.13,1.17,.24],[.38,.05,1.235,.28],[.62,0,1.265,.3],[1.02,0,1.27,.29],[1.3,.035,1.27,.27],[2.02,.1,1.268,.26],[2.95,.33,1.245,.27],[3.12,.39,1.235,.29],[3.36,.55,1.205,.34],[3.6,.85,1.155,.4],[3.76,1.22,1.1,.44],[3.84,1.65,1.05,.44]];__=(i,e=.64)=>Math.abs(i-_o)<e?.52+Math.sqrt(e*e-(i-_o)**2):0;lh=[-3.55,-4.86,-6.17];lp=[...[-1,1].flatMap(i=>[[i*1.04,_o,i,0],[i*1.08,3.05,i,1],...lh.map(e=>[i*1.02,e,i,2])])];Hi={b:2.48,h:2.68,l:13.2};_n("siebdruck",64,64,(i,e,t)=>{i.fillStyle="#fff",i.fillRect(-4,-4,e+8,t+8)});rh=null,cp=null});function S_(){if(Wi)return Wi;let i=document.createElement("canvas");i.width=i.height=yo;let e=i.getContext("2d"),t=r=>mp[r];e.fillStyle="#fff",e.fillRect(0,0,yo,yo);let n=(r,s,o,a,l=0,c="700",u=.5)=>{let[f,h,d,p]=t(r);e.save(),e.beginPath(),e.rect(f,h,d,p),e.clip(),e.fillStyle=a,e.font=`${c} ${o}px "Helvetica Neue", Arial, sans-serif`,e.textAlign="center",e.textBaseline="middle";try{e.letterSpacing=`${l}px`}catch{}e.fillText(s,f+d/2+l/2,h+p*u,d-8),e.restore()};n("schiffsname","LADEMETER HALLIG",74,"#000",14,"600"),n("reederei","LADEMETER",158,"#000",34,"800",.54),n("cname","Lademeter",78,"#0f5e6b",0,"700");{let[r,s,o]=t("cdaten");e.fillStyle="#39454b",e.font='600 25px "Helvetica Neue", Arial, sans-serif',e.fillText("LDMU 471 108 4",r+10,s+30,o-20),e.font='600 22px "Helvetica Neue", Arial, sans-serif',e.fillText("45G1",r+10,s+60),e.font='500 15px "Helvetica Neue", Arial, sans-serif',["MAX GR.   30 480 KG","TARE       3 890 KG","NET       26 590 KG","CU.CAP.   76,4 CU.M"].forEach((a,l)=>e.fillText(a,r+10,s+92+l*24,o-20))}{let[r,s,o,a]=t("warn");e.strokeStyle="#39454b",e.lineWidth=6,e.strokeRect(r+8,s+8,o-16,a-16),e.beginPath(),e.moveTo(r+o/2,s+24),e.lineTo(r+o-26,s+a-28),e.lineTo(r+26,s+a-28),e.closePath(),e.stroke()}n("fluglinie","Lademeter",168,"#0f5e6b",-2,"700",.5);{let[r,s,o,a]=t("tiefgang");e.fillStyle="#000",e.font='700 24px "Helvetica Neue", Arial, sans-serif';for(let l=0;l<6;l++)e.fillText(`${12-l*2}M`,r+6,s+28+l*(a-34)/5.4,o-8)}n("hersteller","AIR CARGO \xB7 MAX 6 804 KG",32,"#4b565b",1,"600");{let[r,s,o,a]=t("schild");e.fillStyle="#eef0ee",e.fillRect(r,s,o,a),e.fillStyle="#0f5e6b",e.fillRect(r,s,o,46),e.fillStyle="#5b676c";for(let l=0;l<5;l++)e.fillRect(r+20,s+70+l*24,o*(.55+.3*(l*37%10)/10),7)}n("kennung","D-ALDM",72,"#2f3c42",2,"600");{let[r,s,o,a]=t("scheibe"),l=e.createLinearGradient(r,s,r+o*.3,s+a);l.addColorStop(0,"#5e7078"),l.addColorStop(.5,"#2a353b"),l.addColorStop(1,"#151c20"),e.fillStyle=l,e.fillRect(r,s,o,a)}return Wi=new _i(i),Wi.colorSpace=Kt,Wi.anisotropy=8,Wi.generateMipmaps=!0,Wi.minFilter=gn,Wi.magFilter=Rt,Wi}function bo(){if(oi)return oi;let i=256,e=new Uint8Array(i*i*4),t=qi(77),n=a=>{let l=new Float32Array(a*a);for(let c=0;c<l.length;c++)l[c]=t();return l},r=a=>{let l=n(a),c=new Float32Array(i*i),u=a/i;for(let f=0;f<i;f++){let h=f*u,d=h|0,p=h-d;p=p*p*(3-2*p);let m=d*a,x=(d+1)%a*a;for(let g=0;g<i;g++){let _=g*u,T=_|0,y=_-T;y=y*y*(3-2*y);let M=(T+1)%a;c[f*i+g]=we(we(l[m+T],l[m+M],y),we(l[x+T],l[x+M],y),p)}}return c},s=[4,8,16,32,64,128].map(r),o=Array.from({length:90},()=>[t()*i,t()*i]);for(let a=0;a<i;a++)for(let l=0;l<i;l++){let c=a*i+l,u=1e9,f=1e9;for(let[h,d]of o){let p=Math.abs(h-l),m=Math.abs(d-a);p>i/2&&(p=i-p),m>i/2&&(m=i-m);let x=p*p+m*m;x<u?(f=u,u=x):x<f&&(f=x)}e[c*4]=255*(.5*s[0][c]+.27*s[1][c]+.14*s[2][c]+.09*s[3][c]),e[c*4+1]=255*(.45*s[2][c]+.33*s[3][c]+.22*s[4][c]),e[c*4+2]=255*(.5*s[4][c]+.5*s[5][c]),e[c*4+3]=255*Ot((Math.sqrt(f)-Math.sqrt(u))/12)}return oi=new Oi(e,i,i,xn,zt),oi.wrapS=oi.wrapT=Hn,oi.generateMipmaps=!0,oi.minFilter=gn,oi.magFilter=Rt,oi.anisotropy=8,oi.needsUpdate=!0,oi}function R_(i,e,t,n){let r=dp.length,s=new Float32Array(r*3),o=new Float32Array(r*3),a=new Float32Array(r*2),l=[i/2,e/2,t/2];dp.forEach((u,f)=>{let h=u[3];for(let m=0;m<3;m++)s[f*3+m]=u[m]*(m===h?l[m]:l[m]-n);o[f*3+h]=u[h];let[d,p]=h===0?[2,1]:h===1?[0,2]:[0,1];a[f*2]=(u[d]+1)/2,a[f*2+1]=(u[p]+1)/2});let c=new dt;return c.setAttribute("position",new Ze(s,3)),c.setAttribute("normal",new Ze(o,3)),c.setAttribute("uv",new Ze(a,2)),c}function Xi({tauch:i=null,instanzen:e=!1,gegen:t={value:new Oe(.3,.31,.31)},...n}={}){let r=new Sr({vertexColors:!0,map:S_(),roughness:1,metalness:1,...n});return r.onBeforeCompile=s=>{s.uniforms.uRausch={value:bo()},s.uniforms.uGegen=t,i&&Object.assign(s.uniforms,i.uniforms),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 stoff; varying vec3 vStoff, vOrt, vNo, vWelt; varying float vLos;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vStoff=stoff; vOrt=position; vNo=normal; vLos=0.;
        #ifdef USE_INSTANCING
          vLos=fract(sin(dot(instanceMatrix[3].xyz,vec3(12.7,31.1,7.3)))*917.3);
          vWelt=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
        #else
          vWelt=(modelMatrix*vec4(position,1.)).xyz;
        #endif`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vStoff, vOrt, vNo, vWelt; varying float vLos; uniform sampler2D uRausch; uniform vec3 uGegen;
      float fuge(float x,float p,float b){ x=abs(fract(x/p+.5)-.5)*p; float w=fwidth(x)+1e-4; return smoothstep(b+w,b-w*.4,x)*clamp(b*3./w,0.,1.); }
      ${i?i.kopf:""}`).replace("#include <map_fragment>",`#include <map_fragment>
        int art=int(vStoff.z+.5); vec3 an=abs(vNo); float rauh=vStoff.x, met=vStoff.y; vec3 stups=vec3(0.);
        float fern=length(vViewPosition);
        if(art==1){ diffuseColor.rgb=mix(vColor.rgb,vec3(.74,.73,.70),smoothstep(.7,.3,texture2D(map,vMapUv).r)); // Schiffswand: Platteng\xE4nge, Beulen zwischen den Spanten, Rostfahnen, Salz \xFCber der Wasserlinie
          vec2 u=vec2(vOrt.z,vOrt.y); vec4 g=texture2D(uRausch,u*.011), f=texture2D(uRausch,u*vec2(.09,.012)+.3), k=texture2D(uRausch,u*.13);
          float naht=max(fuge(vOrt.y+1.1,2.7,.012),fuge(vOrt.z+step(1.35,mod(vOrt.y+1.1,5.4))*4.5,9.,.012));
          diffuseColor.rgb*=.86+.34*g.r; diffuseColor.rgb*=1.-.30*naht;
          float salz=smoothstep(5.5,.0,vOrt.y)*smoothstep(-.4,.3,vOrt.y)*smoothstep(.36,.62,f.g*.7+k.r*.3); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.44,.43),salz*.30);
          float fahne=smoothstep(.60,.78,texture2D(uRausch,vec2(vOrt.z*.21,vOrt.y*.013+.1)).b)*smoothstep(.45,.62,g.g); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.20,.115,.07),fahne*.38);
          float algen=smoothstep(.9,-.6,vOrt.y+(k.g-.5)*1.6)*smoothstep(-2.6,-.4,vOrt.y); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.055,.075,.06),algen*.7);
          float s1=fract(vOrt.z/.82)-.5; stups.z=s1*.07*smoothstep(.5,.3,abs(s1))*smoothstep(.22,.05,fwidth(vOrt.z))*(.3+g.g); stups.y=(k.r-.5)*.05-(fract((vOrt.y+1.1)/2.7)-.5)*.03; rauh+=.22*(f.g-.5)+.18*salz;
        } else if(art==2){ // Containerwand: Sicken stehen, der Schmutz l\xE4uft herunter
          float q=an.x>an.z?vOrt.z:vOrt.x; vec4 g=texture2D(uRausch,vec2(q*.07+vLos*7.,vOrt.y*.05+vLos*3.)), f=texture2D(uRausch,vec2(q*.55+vLos*5.,vOrt.y*.035+vLos));
          if(an.y<.5&&vStoff.z>1.5&&vStoff.z<2.2){ float p=q/.278, t=fract(p); float flanke=smoothstep(.10,.16,t)*smoothstep(.36,.30,t)-smoothstep(.60,.66,t)*smoothstep(.86,.80,t); float nah=smoothstep(1.,.25,fwidth(p)); if(an.x>an.z) stups.z=flanke*.62*nah; else stups.x=flanke*.62*nah; diffuseColor.rgb*=1.-.13*nah*smoothstep(.34,.40,t)*smoothstep(.62,.56,t); }
          diffuseColor.rgb*=.80+.36*g.r; diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.72,.62,.52),smoothstep(.45,.95,f.b)*.45); vec4 h2=texture2D(uRausch,vec2(q,vOrt.y)*.31+vLos*9.); float rost=smoothstep(.62,.86,g.g*.45+h2.g*.35+f.b*.25); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.17,.085,.05),rost*.55); rauh+=.2*(g.g-.5)+.25*rost;
        } else if(art==3||art==6){ // Flugzeughaut: Blechst\xF6\xDFe, Nietreihen, leichte Welligkeit
          if(art==6){ float yo=vOrt.y; float sb=.16+.10*smoothstep(-6.,-30.,vOrt.z); float ys=6.55+.9*smoothstep(-16.,-32.,vOrt.z); float ww=fwidth(yo)+.002; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.0048,.1119,.1470),smoothstep(sb+ww,sb-ww,abs(yo-ys))*step(vOrt.z,26.72)*step(1.5,abs(vOrt.x)+step(vOrt.z,-20.)*2.)); }
          float um=art==6?atan(vOrt.x,vOrt.y-6.)*3.5:vOrt.x*1.1; float s1=max(fuge(vOrt.z,3.05,.006),fuge(um+.4,1.72,.006)*step(an.z,.75)); vec4 g=texture2D(uRausch,vec2(vOrt.z,um)*.035);
          diffuseColor.rgb*=1.-.26*s1; diffuseColor.rgb*=.955+.075*g.r; float niet=(1.-smoothstep(.010,.018,abs(abs(fract(vOrt.z/3.05+.5)-.5)*3.05-.05)))*step(.5,fract(um*9.))*smoothstep(26.,8.,fern); diffuseColor.rgb*=1.-.13*niet; stups.xy=(vec2(g.g,g.b)-.5)*.018; stups.z=(texture2D(uRausch,vec2(vOrt.z,um)*.09).g-.5)*.02; rauh+=.12*(g.g-.5);
        } else if(art==4){ // Blech und Deck: Schmutz in den Fl\xE4chen
          vec4 g=texture2D(uRausch,(an.y>.6?vOrt.xz:an.x>.6?vOrt.zy:vOrt.xy)*.13); diffuseColor.rgb*=.80+.40*g.r; diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.62,.55,.48),smoothstep(.45,.95,g.g)*.45); rauh+=.3*(g.g-.5);
        } else if(art==5){ // geb\xFCrstetes, benutztes Aluminium
          vec4 g=texture2D(uRausch,vOrt.zx*vec2(.25,.6)), f=texture2D(uRausch,vec2(vOrt.x*3.1,vOrt.z*.2+vOrt.y)); diffuseColor.rgb*=.76+.32*g.r+.22*(f.b-.5); rauh+=.34*(g.g-.5)+.2*(f.b-.5); stups=vec3((f.b-.5)*.12,0.,0.);
        }
        ${i?i.farbe:""}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(rauh,.04,1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor=clamp(met,0.,1.);").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        if(dot(stups,stups)>0.){ vec3 dx=dFdx(vOrt), dy=dFdy(vOrt), vx=dFdx(-vViewPosition), vy=dFdy(-vViewPosition); // Stups aus Modellachsen in Sichtachsen drehen
          float a=dot(dx,dx), b=dot(dx,dy), d=dot(dy,dy), det=max(a*d-b*b,1e-12), px=dot(stups,dx), py=dot(stups,dy); vec3 t=vx*(d*px-b*py)/det+vy*(a*py-b*px)/det; normal=normalize(normal+t); }`),s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight+=diffuseColor.rgb*(1.-metalnessFactor)*uGegen*smoothstep(.25,-.9,inverseTransformDirection(normal,viewMatrix).y);
#include <opaque_fragment>`),i&&(s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
${i.ende}`))},r.customProgramCacheKey=()=>`b${i?i.name:""}`,r}var bt,Ot,we,et,qi,pp,yo,mp,uh,fp,Wi,oi,hr,w_,A_,T_,E_,dp,Qt,bs=Et(()=>{Jt();Wu();bt=Math.PI,Ot=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),we=(i,e,t)=>i+(e-i)*t,et=(i,e,t)=>(t=Ot((t-i)/(e-i)),t*t*(3-2*t)),qi=i=>()=>{i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},pp={glatt:0,rumpf:1,wellblech:2,flieger:3,blech:4,alu:5},yo=1024,mp={weiss:[0,0,32,32],schiffsname:[0,40,1024,96],reederei:[0,144,1024,176],cname:[0,330,512,96],cdaten:[520,330,240,200],warn:[770,330,120,120],fluglinie:[0,540,1024,170],tiefgang:[900,330,60,200],hersteller:[0,440,512,60],schild:[0,720,300,200],kennung:[320,720,400,90],scheibe:[740,720,200,200]},uh=(i,e,t)=>{let[n,r,s,o]=mp[i];return[(n+1+e*(s-2))/yo,1-(r+1+(1-t)*(o-2))/yo]},fp=uh("weiss",.5,.5);hr=new Oe,w_=new Ke,A_=new an,T_=new Tn,E_=new B(1,1,1),dp=(()=>{let i=[],e=[[0,1,2],[1,2,0],[2,0,1]];for(let[t,n,r]of e)for(let s of[-1,1]){let o=(l,c)=>{let u=[0,0,0];return u[t]=s,u[n]=l,u[r]=c,[...u,t]},a=[o(-1,-1),o(1,-1),o(1,1),o(-1,1)];i.push(...s>0?[a[0],a[1],a[2],a[0],a[2],a[3]]:[a[0],a[2],a[1],a[0],a[3],a[2]])}for(let[t,n,r]of e)for(let s of[-1,1])for(let o of[-1,1]){let a=(c,u)=>{let f=[0,0,0];return f[t]=c,f[n]=s,f[r]=o,[...f,u]},l=[a(-1,n),a(1,n),a(1,r),a(-1,r)];i.push(...s*o>0?[l[0],l[2],l[1],l[0],l[3],l[2]]:[l[0],l[1],l[2],l[0],l[2],l[3]])}for(let t of[-1,1])for(let n of[-1,1])for(let r of[-1,1]){let s=[0,1,2].map(o=>[t,n,r,o]);i.push(...t*n*r>0?s:[s[0],s[2],s[1]])}return i})();Qt=class{constructor(){this.t=[],this.f=null}feld(e=null){return this.f=e,this}rein(e,t,n=0,r=0,s=0,o=0,a=0,l=0){let c=e.index?e.toNonIndexed():e,u=c.attributes.position.count;for(let f of Object.keys(c.attributes))["position","normal","color","uv","stoff"].includes(f)||c.deleteAttribute(f);if(c.morphAttributes={},c.clearGroups(),c.applyMatrix4(w_.compose(new B(n,r,s),A_.setFromEuler(T_.set(o,a,l)),E_)),t){hr.set(t[0]);let f=new Float32Array(u*3),h=new Float32Array(u*3);for(let m=0;m<u;m++)f[m*3]=hr.r,f[m*3+1]=hr.g,f[m*3+2]=hr.b,h[m*3]=t[1],h[m*3+1]=t[2]??0,h[m*3+2]=t[3]??0;c.setAttribute("color",new Ze(f,3)),c.setAttribute("stoff",new Ze(h,3));let d=c.attributes.uv,p=new Float32Array(u*2);for(let m=0;m<u;m++){let x=this.f&&d?uh(this.f,d.getX(m),d.getY(m)):fp;p[m*2]=x[0],p[m*2+1]=x[1]}c.setAttribute("uv",new Ze(p,2))}return this.t.push(c),this}box(e,t,n,r,s,o,a,l=0,c=0,u=0,f=0){return this.rein(l?R_(s,o,a,Math.min(l,s/2.1,o/2.1,a/2.1)):new Wn(s,o,a),e,t,n,r,c,u,f)}rolle(e,t,n,r,s,o,a="x",l=14,c=s){return this.rein(new ti(c,s,o,l),e,t,n,r,a==="z"?bt/2:0,0,a==="x"?bt/2:0)}dreh(e,t,n,r,s,o="y",a=20){return this.rein(new Mr(t.map(([l,c])=>new ke(Math.max(l,1e-4),c)),a),e,n,r,s,o==="z"?bt/2:0,0,o==="x"?-bt/2:0)}ei(e,t,n,r,s,o,a,l=16){let c=new Bi(1,l,Math.round(l*.7));return c.scale(s,o,a),this.rein(c,e,t,n,r)}strebe(e,t,n,r,s=0){let o=new B(...t),a=new B(...n),l=a.clone().sub(o),c=l.length(),u=s?new ti(r/2,r/2,c,s,1,!0):new Wn(r,c,r);return u.applyQuaternion(new an().setFromUnitVectors(new B(0,1,0),l.normalize())),this.rein(u,e,...o.add(a).multiplyScalar(.5).toArray())}draht(e,t,n,r=4){for(let s=0;s<t.length-1;s++)this.strebe(e,t[s],t[s+1],n,r);return this}flaeche(e,t,n,r,s,o=[0,0,1,1]){let a=new dt,[l,c,u,f]=o;return a.setAttribute("position",new Ze(new Float32Array([...t,...n,...r,...t,...r,...s]),3)),a.setAttribute("uv",new Ze(new Float32Array([l,c,u,c,u,f,l,c,u,f,l,f]),2)),a.computeVertexNormals(),this.rein(a,e)}haut(e,t,n,{stoff:r,uv:s,feld:o,knick:a=38,um:l=!1,ring:c=!1}){let u=[];for(let b=0;b<=t;b++){u.push([]);for(let v=0;v<=n;v++)u[b].push(e(b,v))}let f=[],h=(b,v)=>[b[0]-v[0],b[1]-v[1],b[2]-v[2]],d=l?-1:1;for(let b=0;b<t;b++){f.push([]);for(let v=0;v<n;v++){let w=h(u[b+1][v+1],u[b][v]),I=h(u[b][v+1],u[b+1][v]),E=[(w[1]*I[2]-w[2]*I[1])*d,(w[2]*I[0]-w[0]*I[2])*d,(w[0]*I[1]-w[1]*I[0])*d],L=Math.hypot(...E);f[b].push(L>1e-9?[E[0]/L,E[1]/L,E[2]/L]:null)}}let p=Math.cos(a*bt/180),m=[],x=[],g=[],_=[],T=[],y=(b,v,w,I)=>{let E=f[b][v],L=[0,0,0];for(let R=w-1;R<=w;R++)for(let C=I-1;C<=I;C++){let F=f[R]?.[c?(C+n)%n:C];F&&F[0]*E[0]+F[1]*E[1]+F[2]*E[2]>p&&(L[0]+=F[0],L[1]+=F[1],L[2]+=F[2])}let D=Math.hypot(...L)||1;return[L[0]/D,L[1]/D,L[2]/D]};for(let b=0;b<t;b++)for(let v=0;v<n;v++){let w=typeof r=="function"?r(b,v):r;if(!w||!f[b][v])continue;hr.set(w[0]);let I=typeof o=="function"?o(b,v):o;for(let[E,L]of l?[[0,0],[1,1],[1,0],[0,0],[0,1],[1,1]]:[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]])m.push(...u[b+E][v+L]),x.push(...y(b,v,b+E,v+L)),g.push(hr.r,hr.g,hr.b),_.push(w[1],w[2]??0,w[3]??0),T.push(...I?uh(I,...s(b+E,v+L)):fp)}let M=new dt;for(let[b,v,w]of[["position",m,3],["normal",x,3],["color",g,3],["stoff",_,3],["uv",T,2]])M.setAttribute(b,new Ze(new Float32Array(v),w));return this.rein(M,null)}spiegel(e){let t=this.t.length;e();let n=this.t.slice(t);for(let r of n){let s=r.clone();for(let o of["position","normal"]){let a=s.attributes[o].array;for(let l=0;l<a.length;l+=3)a[l]*=-1}for(let o of Object.keys(s.attributes)){let{array:a,itemSize:l}=s.attributes[o];for(let c=0;c<a.length;c+=3*l)for(let u=0;u<l;u++){let f=a[c+l+u];a[c+l+u]=a[c+2*l+u],a[c+2*l+u]=f}}this.t.push(s)}return this}teil(e,t=0,n=0,r=0,s=0,o=0,a=0){return this.rein(e.clone(),null,t,n,r,s,o,a)}fertig(){let e=Bl(this.t,!1);return e.computeBoundingSphere(),e}}});function gh(i,e){let t=e>=0?Ot(e/15.6):0,n=e>=0?91+8.6*Math.pow(Ot(e/16),1.15):91-1.2*et(0,-5,e)-7*et(-7.5,-10.5,e),r=we(74,33,et(0,1,t)*.55+t*.45),s=Ot((n-i)/r),o=we(1.85,2.25,t),a=we(1,.56,t*t*.75+t*.25),l=P_*Math.pow(1-Math.pow(1-s,o),a);if(e<0){let u=Ot(-e/10.5),f=Ot((u-.62)/.38),h=1-et(30,88,i);l*=we(1-.45*u**1.5,1,h),l*=Math.sqrt(Math.max(0,1-f*f*.985))*we(1,.97,f)}if(i<-52){let u=Ot((-52-i)/46),f=e<0?Ot(-e/10.5):0;l*=1-.1*u*u-.88*f*et(0,1,u)**.8}let c=1-((e+6.1)/3.7)**2;if(c>0&&i>62){let u=Ot((100.2-12.2*(1-Math.sqrt(c))-i)/12.2),f=2.55*Math.sqrt(c)*Math.sqrt(1-(1-u)**2)*et(62,82,i),h=1.5;l=Math.max(l,f)+Math.max(0,h-Math.abs(l-f))**2/(4*h)*Ot(Math.min(l,f))}return l}function Ai(i,e,t,n=0){let r=Ot((i-.45)/.55),s=we(mh,98,i),o=we(mh,98,.45),a=et(0,.12,r),l=1-(1-r)**1.9,c=s,u=0,f=98;for(let h=0;h<4;h++)u=we(-10.4,vp(c),e),f=L_(u),c=we(s,we(o,f,l),a);return i>=1&&(c=f),[t*(i>=1?0:gh(c,u)+n),u,c+(i>=1?n:0)]}function D_(i=!1){let e=new Qt,t=i?34:96,n=Array.from({length:t+1},(h,d)=>{let p=d/t;return p<.35?p/.35*.45:.45+.55*(1-(1-(p-.35)/.65)**1.25)}),r=i?[0,.07,.16,.28,.4,.46,.7,1]:Array.from({length:41},(h,d)=>d/40),s=2*t,o=(h,d)=>{let p=h<=t?1:-1,m=n[h<=t?h:s-h];return Ai(m,r[d],p)};e.haut((h,d)=>o(s-h,d),s,r.length-1,{stoff:ec,knick:46}),e.haut((h,d)=>{let p=Ai(0,r[h],1);return[p[0]*(d-1),p[1],p[2]]},r.length-1,2,{stoff:ec,um:!0});let a=Array.from({length:31},(h,d)=>we(mh,97,1-(1-d/30)**1.3));e.haut((h,d)=>{let p=vp(a[h])-(a[h]>62?1.1:.05);return[(d?1:-1)*Math.max(0,gh(a[h],p)-.1),p,a[h]]},30,1,{stoff:C_});let l=i?24:84,c=dh(56,1),u=(h,d,p)=>{let m=2*h-1,x=1-Math.abs(m)**1.25*(1-c),g=Ai(x,1,Math.sign(m)||1),_=et(56,68,g[2]),T=Math.hypot(g[0],(g[2]-76)*1.1)||1;return[g[0]*(1-p*.062*_),g[1]+d*_,g[2]-p*_*Math.max(0,(g[2]-76)/T)*1]};if(e.haut((h,d)=>u(h/l,[0,1.35,2.75][d],[.02,.62,1.25][d]),l,2,{stoff:Ir,knick:50,um:!0}),e.haut((h,d)=>u(h/l,[0,2.75][d],[.35,1.5][d]),l,1,{stoff:Ir}),e.haut((h,d)=>u(h/l,[2.68,2.86,2.86,2.68][d],[1.18,1.2,1.62,1.6][d]),l,3,{stoff:Ir,knick:20,um:!0}),i)return e.fertig();e.haut((h,d)=>{let p=n[h<=t?h:s-h],m=h<=t?1:-1,x=Ai(p,1,m,[.02,.2,.2,.02][d]);return x[1]+=[-.34,-.26,.02,.1][d],x},s,3,{stoff:["#222c32",.55,.1,0],um:!1,knick:30}),e.spiegel(()=>{let h=(p,m)=>{let x=dh(p,m),g=Ai(x,m,1),_=Ai(Math.min(1,x+.006),m,1),T=Ai(x,m-.05,1),y=_.map((C,F)=>C-g[F]),M=T.map((C,F)=>C-g[F]),b=[M[1]*y[2]-M[2]*y[1],M[2]*y[0]-M[0]*y[2],M[0]*y[1]-M[1]*y[0]],v=Math.hypot(...b);b=b.map(C=>C/v),b[0]<0&&(b=b.map(C=>-C));let w=Math.atan2(b[0],b[2]),I=-Math.asin(b[1]),E=Math.cos(I),L=Math.sin(I),D=Math.cos(w),R=Math.sin(w);return(C,F,z,O,k,G=0)=>{let $=O*E-k*L,K=O*L+k*E;C.rotateZ(G),C.rotateX(I),C.rotateY(w),e.rein(C,F,g[0]+z*D+K*R,g[1]+$,g[2]-z*R+K*D)}},d=p=>{let m=new Qt;return m.dreh(["#0b0f12",.9,0,0],[[p,0],[.001,.02]],0,0,0,"z",20),m.t[0]};for(let p of[58,64,70,76,81,85.5,89.5,93,95.8]){let m=h(p,.958),x=new as(.4,.085,8,20);x.scale(1.4,.85,1),m(x,["#7c8a91",.45,.1,0],0,0,.03);let g=d(.4);g.scale(1.4,.85,1),m(g,["#0b0f12",.9,0,0],0,0,.03)}{let p=h(88.2,.8),m=["#4a545a",.62,.25,4],x=new as(1.12,.3,12,30);x.scale(1,1.12,1.5),p(x,ec,0,0,.12),p(d(1),["#0b0f12",.9,0,0],0,0,.2);let g=(_,T,y,M)=>{let b=new Qt;return b.box(m,0,0,0,_,T,y,M),b.t[0]};p(g(.42,1.9,.42,.1),m,0,.25,.42),p(g(1.9,.62,.72,.16),m,0,-.85,.55);for(let _ of[-1,1])p(g(.5,1.75,.3,.12),m,_*.86,.02,.62,_*-.16),p(g(.34,.5,.26,.1),m,_*.7,.98,.62,_*.3)}});let f=(h,d,p,m,x,g,_,T=gp)=>e.haut((y,M)=>{let b=we(x,g,M/4);return Ai(dh(we(p,m,y/_),b),b,h,.03)},_,4,{stoff:T,feld:d,uv:(y,M)=>[h>0?1-y/_:y/_,M/4],um:h>0,knick:60});for(let h of[-1,1])f(h,"schiffsname",66,84.5,.895,.955,18),f(h,"reederei",-34,34,.56,.93,8);for(let h of[-1,1])e.haut((d,p)=>{let m=we(.44,.66,d/4),x=Ai(.9995,m,h);return[h*(.05+gh(x[2]-.9-p*.75,x[1])),x[1],x[2]-.9-p*.75]},4,1,{stoff:gp,feld:"tiefgang",uv:(d,p)=>[h>0?1-p:p,d/4],um:h<0,knick:60});return e.fertig()}function Jl({stirn:i="sicken",offen:e=!1,fern:t=!1}={}){let n=new Qt,r=sn.b/2,s=sn.h,o=sn.l/2,a=.07;if(n.flaeche(Kl,[r-.03,.1,o-.1],[r-.03,.1,-o+.1],[r-.03,s-.1,-o+.1],[r-.03,s-.1,o-.1]).flaeche(Kl,[-r+.03,.1,-o+.1],[-r+.03,.1,o-.1],[-r+.03,s-.1,o-.1],[-r+.03,s-.1,-o+.1]),n.flaeche(Ti,[-r,s-.03,o],[r,s-.03,o],[r,s-.03,-o],[-r,s-.03,-o]).flaeche(Kl,[r,0,-o+.04],[-r,0,-o+.04],[-r,s,-o+.04],[r,s,-o+.04]).flaeche(Ti,[-r,.02,-o],[r,.02,-o],[r,.02,o],[-r,.02,o]),t){if(n.flaeche(Kl,[-r,0,o-.02],[r,0,o-.02],[r,s,o-.02],[-r,s,o-.02]),t==="mittel")for(let l of[-1,1]){for(let c of[-1,1])n.box(Ti,l*(r-a),s/2,c*(o-a),a*2,s,a*2);for(let c of[.08,s-.07])n.box(Ti,l*(r-.04),c,0,.08,.13,2*o-.3)}return n.fertig()}for(let l of[-1,1]){for(let c of[-1,1]){n.box(Ti,l*(r-a),s/2,c*(o-a),a*2,s,a*2,.012);for(let u of[.06,s-.06])n.box(["#b9bdbb",.6,.1,2.4],l*(r-.085),u,c*(o-.085),.185,.125,.185,.012)}for(let c of[.08,s-.07])n.box(Ti,l*(r-.04),c,0,.08,.13,2*o-.3)}for(let l of[.08,s-.07])for(let c of[-1,1])n.box(Ti,0,l,c*(o-.05),2*r-.3,.14,.09,.01);if(i==="sicken"){let l=[];for(let u=0;u<8;u++)for(let[f,h]of[[0,0],[.24,0],[.38,1],[.76,1],[.9,0]])l.push([(u+f)/8,h]);l.push([1,0]),n.haut((u,f)=>[we(-r+.13,r-.13,l[u][0]),f?s-.13:.14,o-.03-l[u][1]*.045],l.length-1,1,{stoff:Ti,knick:14})}else if(!e)for(let l of[-1,1])yp(n,l);return n.fertig()}function yp(i,e,t=0,n=sn.l/2-.03){let r=sn.b/2,s=sn.h,o=e*(r-.12)/2+t,a=r-.13;i.box(Ti,o,s/2,n,a,s-.3,.05,.012);for(let l of[.42,.95,1.48,2.01,2.5])i.box(Ti,o,l,n+.032,a-.12,.2,.03,.012);for(let l of[.24,.72]){let c=e*(r-.12)*l+t;i.rolle(["#c6cbca",.4,.5,0],c,s/2,n+.085,.021,s-.16,"y",8);for(let u of[.2,.75,1.4,2.1,s-.2])i.box(["#aab0b0",.5,.3,0],c,u,n+.075,.13,.08,.06,.008);i.box(["#c6cbca",.4,.5,0],c-e*.17,1.12,n+.1,.42,.035,.03,.006)}for(let l of[.35,1.05,1.8,s-.35])i.box(["#aab0b0",.5,.3,0],e*(r-.13)+t,l,n+.03,.12,.16,.07,.01);i.box(["#20282c",.8,0,0],.012*e+t,s/2,n+.02,.022,s-.32,.05)}function F_(){let i=new Qt,e=sn.b/2-.09,t=sn.h,n=sn.l/2,r=["#c3cccb",.62,0,2],s=["#8d6d4c",.8,0,4];i.flaeche(r,[-e,.16,n-.05],[-e,.16,-n+.1],[-e,t-.14,-n+.1],[-e,t-.14,n-.05]).flaeche(r,[e,.16,-n+.1],[e,.16,n-.05],[e,t-.14,n-.05],[e,t-.14,-n+.1]).flaeche(r,[-e,.16,-n+.1],[e,.16,-n+.1],[e,t-.14,-n+.1],[-e,t-.14,-n+.1]).flaeche(r,[e,t-.14,n-.05],[-e,t-.14,n-.05],[-e,t-.14,-n+.1],[e,t-.14,-n+.1]);for(let o=0;o<8;o++)i.box(s,-e+.14+o*(2*e)/8,.155,0,2*e/8-.012,.05,2*n-.2,.006);return i.fertig()}function U_(i){let e=new Qt,t=11.2;for(let r=0;r<tc;r++){let s=Mo(r);e.box(["#59646a",.7,.05,4],0,t+.75,s,30,1.5,12.4,.05)}let n=["#7d888b",.55,.15,0];for(let r=0;r<=tc;r++){let s=Mo(0)+7.05-r*Mp,o=6.2;for(let a=-6;a<=6;a+=i?6:1)e.box(n,a*2.51+(a<0?-0:0),t+o/2,s,.14,o,.22);if(!i){for(let a of[1.5,4.4,o])e.box(n,0,t+a,s,31.2,.12,.62);for(let a of[2.5,5.4,7.2])e.box(n,0,t+a,s+.3,31.2,.045,.045)}}if(i)return e.box(Zt,0,25,-76,28,27,11).box(fh,0,36,-70.4,26,1.6,.3),e.fertig();{let r=Mo(0)+6.5,s=["#9aa3a5",.45,.5,0];for(let o=-6;o<=6;o++){let a=o*(sn.b+_p),l=t+1.6;e.strebe(s,[a-1.05,l,r+.3],[a+1.05,l+sn.h+.05,r-.28],.045,5).strebe(s,[a+1.05,l,r+.34],[a-1.05,l+sn.h+.05,r-.24],.045,5)}}{let s=t;for(let a=0;a<7;a++){let l=s+a*2.85,c=a<5?27:24;e.box(Zt,0,l+1.36,-76,c,2.72,11.5,.06),e.box(Ir,0,l+2.78,-76,c+1.6,.12,13,.03);for(let u=0;u<11;u++){let f=(u-5)*c/11.8;e.box(["#b9bcb9",.5,.1,0],f,l+1.6,-76+5.76,1.02,1,.05,.02).box(fh,f,l+1.6,-76+5.79,.84,.82,.05,.02)}for(let u of[-1,1])for(let f=0;f<4;f++)e.box(fh,u*(c/2+.01),l+1.6,-76-3.9+f*2.6,.05,.82,.84);for(let u of[-1,1])e.strebe(n,[u*(c/2+.7),l+3.9,-76-6.4],[u*(c/2+.7),l+3.9,-76+6.4],.05);e.strebe(n,[-c/2-.7,l+3.9,-76+6.4],[c/2+.7,l+3.9,-76+6.4],.05)}let o=s+7*2.85;e.box(Zt,0,o+.55,-75,32.4,1.1,5.4,.1).box(Ir,0,o+3.12,-75,33,.24,6.2,.08),e.box(["#263138",.4,.1,0],0,o+2.05,-75,31.8,1.9,4.8,.05);for(let a=0;a<24;a++){let l=(a-11.5)*1.32;e.flaeche(["#ffffff",.06,.05,0],[l-.58,o+1.15,-76+3.62],[l+.58,o+1.15,-76+3.62],[l+.58,o+2.95,-76+3.98],[l-.58,o+2.95,-76+3.98]),e.strebe(Zt,[l+.66,o+1.1,-76+3.64],[l+.66,o+3,-72],.12)}e.box([jl,.42,0,4],0,o+3.2,-87,8,13,6.4,.5).box(hh,0,o+9.9,-87,7.2,.7,5.6,.2);for(let[a,l]of[[-1.8,1],[0,-.6],[1.7,.9]])e.rolle(hh,a,o+10.9,-87+l,.5,2.2,"y",14);e.box(Zt,0,o+6.2,-76,1,6,1,.1);for(let[a,l]of[[4.6,3],[6.4,4.4],[8.2,2.4]])e.box(Zt,0,o+a,-76+.2,l,.16,.7,.04);e.box(Zt,0,o+7,-76+.6,3.6,.26,.3,.08).box(Zt,0,o+5.1,-76+.6,2.4,.22,.26,.08),e.strebe($i,[0,o+9,-76],[0,o+13,-76],.1,6);for(let a of[-1,1])e.ei(Zt,a*9,o+4.4,-76-.4,1.2,1.25,1.2,18),e.rolle(Zt,a*9,o+3.4,-76-.4,.5,.8,"y",12),e.strebe($i,[a*13,o+3.2,-76],[a*13,o+7,-76],.07,5)}{e.dreh(Zt,[[.85,0],[.62,1.2],[.5,8],[.36,17.5]],0,14.6,87.5,"y",18),e.dreh(Zt,[[.16,0],[.09,4.6]],0,14.6+17.4,87.5,"y",10);for(let[o,a]of[[9.4,1.5],[14.2,2],[17.3,1.3]]){e.box(Zt,0,14.6+o,87.5+.25,a*2,.12,1.5,.03);for(let l of[-1,1])e.strebe(Zt,[l*a,14.6+o,87.5+.95],[l*a,14.6+o+1,87.5+.95],.05).strebe(Zt,[l*a,14.6+o,87.5-.4],[l*a,14.6+o+1,87.5-.4],.05).strebe(Zt,[l*a,14.6+o+1,87.5-.4],[l*a,14.6+o+1,87.5+.95],.045),e.strebe(Zt,[l*.3,14.6+o-.9,87.5+.2],[l*a*.9,14.6+o,87.5+.2],.08);e.strebe(Zt,[-a,14.6+o+1,87.5+.95],[a,14.6+o+1,87.5+.95],.045).strebe(Zt,[-a,14.6+o+.5,87.5+.95],[a,14.6+o+.5,87.5+.95],.035)}for(let o=0;o<40;o++)e.box($i,0,14.6+.8+o*.42,87.5+.72-o*.006,.42,.035,.035);for(let o of[-1,1])e.strebe($i,[o*.21,14.6+.4,87.5+.72],[o*.21,14.6+17.5,87.5+.5],.04);for(let[o,a]of[[10.1,-.9],[10.1,.9],[14.9,0]])e.rolle(["#2c363c",.5,.2,0],a,14.6+o,87.5+.8,.2,.42,"y",12),e.rolle(["#fff6e2",.2,0,0],a,14.6+o,87.5+.8,.205,.2,"y",12);e.box($i,0,14.6+19.6,87.5,1.9,.07,.07).box($i,0,14.6+20.6,87.5,1.2,.06,.06);for(let o of[-1,1])e.rolle($i,o*.9,14.6+19.9,87.5,.05,.6,"y",6);for(let o of[-1,1])e.strebe($i,[0,14.6+16.8,87.5],[o*9.5,15.2,72],.05,4),e.strebe($i,[0,14.6+16.8,87.5],[o*2.6,17.4,95],.045,4);e.spiegel(()=>{e.box(["#5e6b6e",.6,.2,4],4.4,15.7,80,3.2,1.5,3.4,.15).rolle(["#7f8b8d",.5,.3,0],4.4,16,83,.9,2.8,"x",20).rolle(["#7f8b8d",.5,.3,0],8.4,15.8,76,.8,2.4,"x",18);for(let[o,a]of[[7.6,86],[10.6,80],[12.4,73]])for(let l of[-.45,.45])e.rolle(hh,o,15.6,a+l,.26,1.1,"y",14);e.rolle(Zt,11,16.1,66,.35,1.6,"y",14).ei(Zt,11,16.9,66,.55,.35,.55,14)}),e.haut((o,a)=>{let l=(o/12-.5)*29;return[l,12.4+a*4.2,63.6-Math.abs(l)*.22-a*.5]},12,1,{stoff:Ir,knick:60}),e.haut((o,a)=>{let l=(o/12-.5)*29;return[l,12.4+a*4.2,63.4-Math.abs(l)*.22-a*.5]},12,1,{stoff:Ir,um:!0,knick:60})}return e.fertig()}function ic({B:i=null,grob:e=!1,tauch:t=null,offen:n=!1}={}){let r=m=>i?i.anschliessen(m):m,s=new lt,o=r(Xi({tauch:t})),a=r(Xi({tauch:t,instanzen:!0})),l=(m,x=o)=>{let g=new ft(m,x);return g.castShadow=g.receiveShadow=!0,s.add(g),g};s.userData.rumpf=l(D_(e)),l(U_(e));let c=qi(41),u=[],f=[],h=new Oe,d=new Ke;for(let m=0;m<tc;m++){let x=m===0?5:5+(c()>.5?1:0);for(let g=0;g<Ql;g++){let _=g>=xp.spalten[0]&&g<=xp.spalten[1],T=Math.min(g,Ql-1-g),y=m===0?_?6:T===0?4:5:x-(T===0&&c()>.5?1:0);for(let M=0;M<y;M++){let b=m===0?_&&M>2:c()<.05,v=(g-(Ql-1)/2)*(sn.b+_p),w=Sp+M*(sn.h+.02);if(n&&m===0&&g===6&&M===5||!(m===0||M===y-1||g===0||g===Ql-1||M>y-3))continue;let E={x:v,y:w,z:Mo(m)+(c()-.5)*.03,f:b?jl:z_(c),d:c()>.5,tuer:m===0&&(b?!0:c()>.45)};(m===0&&!e?u:f).push(E)}}}let p=(m,x)=>{if(!m.length)return;let g=new br(x,a,m.length);return m.forEach((_,T)=>{d.makeRotationY(0).setPosition(_.x,_.y,_.z),g.setMatrixAt(T,d),h.set(_.f),_.f!==jl&&h.offsetHSL(0,0,(T*7919%13/13-.5)*.06),g.setColorAt(T,h)}),g.castShadow=g.receiveShadow=!0,g.frustumCulled=!1,s.add(g),g};if(p(u.filter(m=>m.tuer),Jl({stirn:"tuer"})),p(u.filter(m=>!m.tuer),Jl()),s.userData.fern=p(f,Jl({fern:e||"mittel"})),n){let[m,x,g]=nc,_=y=>{let M=y.attributes.color,b=y.attributes.stoff;h.set(jl);for(let v=0;v<M.count;v++)b.getZ(v)>1.5&&M.setXYZ(v,M.getX(v)*h.r,M.getY(v)*h.g,M.getZ(v)*h.b);return y};l(_(Jl({stirn:"tuer",offen:!0}))).position.set(m,x,g),l(F_()).position.set(m,x,g);let T=[-1,1].map(y=>{let M=l(_(N_(y)));return M.position.set(m+y*(sn.b/2-.12),x,g+sn.l/2-.03),M});s.userData.tuer=y=>T.forEach((M,b)=>{M.rotation.y=(b?1:-1)*y*bt*.72})}return s.userData.stoffe=[o,a],s}var jl,ec,Ir,Zt,C_,$i,hh,fh,gp,I_,P_,mh,vp,L_,dh,sn,_p,Kl,Ti,N_,bp,tc,Mp,Mo,Ql,Sp,ph,z_,xp,nc,xh=Et(()=>{Jt();bs();jl="#0f5e6b",ec=["#74828a",.4,.04,1],Ir=["#d9dad6",.5,0,4],Zt=["#e4e3de",.48,0,4],C_=["#6d7675",.8,0,4],$i=["#8f989a",.5,.4,0],hh=["#1d2428",.6,.1,0],fh=["#17232a",.08,.1,0],gp=ec,I_={laenge:200,breite:32.2,bugZ:101,tiefgang:10.5,deck:11.2},P_=I_.breite/2,mh=-98,vp=i=>11.2+4.4*et(50,84,i)+.7*et(84,102,i),L_=i=>{let e=i>=0?91+8.6*Math.pow(Ot(i/16),1.15):91-1.2*et(0,-5,i)-7*et(-7.5,-10.5,i),t=1-((i+6.1)/3.7)**2,n=t>0?88+12.2*Math.sqrt(t):-1e3;return Math.max(e,n)+(Math.abs(e-n)<3?(3-Math.abs(e-n))**2/12:0)};dh=(i,e)=>{let t=0,n=1;for(let r=0;r<26;r++){let s=(t+n)/2;Ai(s,e,1)[2]<i?t=s:n=s}return(t+n)/2};sn={b:2.438,h:2.896,l:12.192},_p=.075,Kl=["#ffffff",.56,.02,2],Ti=["#ffffff",.5,.02,2.4];N_=i=>{let e=new Qt;return yp(e,i,-i*(sn.b/2-.12),0),e.fertig()},bp=sn;tc=8,Mp=14.4,Mo=i=>52-i*Mp,Ql=13,Sp=11.2+1.5,ph=[["#d6d7d2",5],["#c4c8c6",3],["#8d9da6",3],["#5f727e",2.4],["#b3aa9d",1.6],["#a9b4b8",2],["#77685d",.7],["#3f5058",1]],z_=i=>{let e=i()*ph.reduce((t,n)=>t+n[1],0);for(let[t,n]of ph)if((e-=n)<0)return t;return ph[0][0]},xp={spalten:[4,8],hoch:6},nc=[0,Sp+5*(sn.h+.02),Mo(0)]});function sc(i){let e=i.attributes.position,t=i.attributes.normal,n=.004,r=new B;for(let s=0;s<e.count;s++){let o=e.getX(s),a=e.getY(s),l=Math.min(e.getZ(s),ht.bug-.02);r.set(Pr(o+n,a,l)-Pr(o-n,a,l),Pr(o,a+n,l)-Pr(o,a-n,l),Pr(o,a,l+n)-Pr(o,a,l-n)),e.getZ(s)>ht.bug-.004&&r.set(0,0,1),r.normalize(),isFinite(r.x)&&t.setXYZ(s,r.x,r.y,r.z)}}function Ap(i,e,t=0){let n=0,r=9,s=ht.bug-7,o=Math.sin(i),a=Math.cos(i);for(let l=0;l<26;l++){let c=(n+r)/2;Pr(o*c,e,s+a*c)>0?r=c:n=c}return[o*(n+t),e+t*.5,s+a*(n+t)]}function Ep(i,e){let t=[];for(let n=0;n<=2*i;n++){let r=n/i*bt,s=.5+.5*Math.cos(r),o=5*e*(.2969*Math.sqrt(s)-.126*s-.3516*s*s+.2843*s**3-.1036*s**4);t.push([s,(n<=i?o*1.12:-o*.88)+.018*Math.sin(bt*s)])}return t}function _h(i,e,t,n,r=!1){let s=e.length-1;i.haut((o,a)=>{let[l,c,u,f,h,d=0]=e[o],[p,m]=Ep(t,h)[a],x=m*f;return r?[l+x,c,u-p*f]:[l-x*Math.sin(d),c+x*Math.cos(d),u-p*f]},s,2*t,{stoff:n,ring:!0,knick:50,um:r})}function B_(i,e,t,n,r){let s=r?24:48,o=["#e4e4e0",.28,0,0];i.dreh(bh,[[1.5,-.45],[1.485,-.2],[1.52,-.04],[1.6,0],[1.68,-.05],[1.74,-.22]].reverse(),e,t,n,"z",s),i.dreh(o,[[1.74,-.22],[1.83,-.8],[1.87,-1.7],[1.8,-2.9],[1.62,-4],[1.42,-4.7]].reverse(),e,t,n,"z",s),i.dreh(["#5b6063",.55,.4,0],[[1.5,-.45],[1.47,-.9],[1.46,-1.4]],e,t,n,"z",s),i.dreh(wp,[[1.46,-1.75],[.3,-1.8]],e,t,n,"z",s),i.dreh(Mh,[[1.38,-4.6],[1,-4.8],[.86,-5.6],[.72,-6.1]].reverse(),e,t,n,"z",s),i.dreh(Mh,[[.6,-5.8],[.34,-6.6],[.02,-7.2]].reverse(),e,t,n,"z",20),i.dreh(wp,[[1.4,-4.6],[.1,-4.62]].reverse(),e,t,n,"z",20);for(let a of[-1.72,-2.95])i.dreh(["#9a9d9c",.5,.1,0],[[a>-2?1.872:1.797,a],[a>-2?1.872:1.792,a-.02]].reverse(),e,t,n,"z",s);i.haut((a,l)=>{let c=[-.9,-2,-4.2,-7.2][a],u=[.05,.24,.26,.05][a],f=[1.7,1.75,1.5,1.5][a],h=[1.9,2.05,1.95,1.75][a];return[e+[-u,-u*.8,0,u*.8,u][l],t+[f,h-.12,h,h-.12,f][l],n+c]},3,4,{stoff:o,um:!0,knick:60})}function k_(i){let e=new Qt,t=22;for(let n=0;n<t;n++){let r=n/t*2*bt,s=Math.cos(r),o=Math.sin(r);e.haut((a,l)=>{let c=we(.42,1.45,a/6),u=we(.55,1.12,a/6),f=.36+.1*Math.sin(a/6*bt),h=(l/3-.5)*f,d=h*Math.sin(u)+.1*(a/6)**2,p=-h*Math.cos(u)-.05*Math.cos((l/3-.5)*bt);return[s*c-o*d,o*c+s*d,p]},6,3,{stoff:["#565c60",.34,.75,0]})}if(e.dreh(["#33383b",.45,.3,0],[[.44,-.25],[.43,0],[.34,.28],[.18,.48],[.001,.56]].reverse(),0,0,0,"z",28),!i){let n=[];for(let r=0;r<=22;r++){let s=r/22,o=we(.08,.36,s),a=we(.55,.26,s*s),l=s*4.6;n.push([o*Math.cos(l),o*Math.sin(l),a])}e.draht(["#e8e8e4",.4,0,0],n,.035,5)}return e.fertig()}function G_(i){let e=new Qt,t=i?12:26,n=i?28:64,r=ht.schnitt,s=ht.bug-r,o=(l,c,u)=>{e.haut((f,h)=>{let d=ht.bug-s*(f/t)**1.9,p=oc(ht.bug-d)>ht.achse?ai(d,ht.achse):0;return On(d-(l?.05:0),we(p,2*bt-p,h/n),l)},t,n,{stoff:c,um:u})};if(o(0,Ms,!0),sc(e.t[0]),!i){o(-.16,Tp,!1);let l=ai(r,ht.achse);for(let[c,u,f,h]of[[.02,0,-.26,["#7e8488",.5,.4,0]],[.03,-.02,-.07,wh]])e.haut((d,p)=>On(r+c,we(l,2*bt-l,d/60),p?f:u),60,1,{stoff:h});for(let c of[27.3,28,28.7,29.3]){let u=Math.max(.2,ai(c,ht.achse));e.haut((f,h)=>On(c+[-.05,-.05,.05,.05][h],we(u,2*bt-u,f/40),[-.16,-.3,-.3,-.16][h]),40,3,{stoff:Sh,knick:30})}}let a=e.fertig();return a.translate(0,-ht.achse,-r),a}function V_(){let i=new Qt,e=-bt/6,t=bt+bt/6,n=ws.vorn,r=ws.hinten,s=23,o=44;i.haut((h,d)=>In(we(n,r,h/s),we(e,t,d/o)),s,o,{stoff:Tp,um:!0});for(let h=0;h<=18;h++){let d=n-.35-h*.88;i.haut((p,m)=>In(d+[.06,.06,-.06,-.06][m],we(e,t,p/44),[0,.15,.15,0][m]),44,3,{stoff:Sh,knick:30})}for(let h of[.12,.42,.72,1.02,1.32])for(let d of[h,bt-h])for(let p=0;p<12;p++)i.strebe(Sh,In(we(n,r,p/12),d,.05),In(we(n,r,(p+1)/12),d,.05),.07);i.spiegel(()=>{for(let h=0;h<12;h++){let d=we(n,r,h/12),p=we(n,r,(h+1)/12);i.strebe(["#8b9396",.5,.5,0],In(d,.55,.2),In(p,.55,.2),.055,6),i.strebe(["#d6d0c2",.6,0,0],In(d,.66,.2),In(p,.66,.2),.035,5)}for(let h=0;h<7;h++){let d=In(n-1.6-h*2.4,1.15,.2);i.box(["#fff6e4",.5,0,0],d[0],d[1],d[2],.34,.06,.9,.02,0,0,-.42)}});let a=ht.boden,l=n-r,c=(n+r)/2;i.haut((h,d)=>{let p=we(n+.02,r,h/12);return[(d*2-1)*(In(Math.min(p,n),e)[0]+.12),a,p]},12,1,{stoff:["#878b8a",.5,.55,5],um:!1});{let h=ai(n,a);i.haut((d,p)=>{let m=On(n-.02,we(h,2*bt-h,d/40),-.01);return p?m:[m[0],a-.02,n-.02]},40,1,{stoff:["#6d7274",.55,.4,4]})}i.box(rc,0,a-.09,n+.05,4.1,.16,.14,.02);for(let h of[-1.3,-.45,.45,1.3]){for(let d of[-.17,.17])i.box(rc,h+d,a+.035,c,.03,.09,l);for(let d=0;d<62;d++)i.rolle(["#b9bcbb",.24,.92,0],h,a+.05,n-.12-d*.27,.036,.3,"x",8)}i.spiegel(()=>{i.box(rc,1.92,a+.09,c,.07,.2,l),i.box(rc,1.86,a+.2,c,.2,.035,l);for(let h=0;h<14;h++)i.box(["#4d5558",.5,.6,0],1.78,a+.1,n-.7-h*1.2,.13,.15,.22,.02)}),i.haut((h,d)=>{let p=In(r+.02,we(e,t,d/30));return h?p:[0,ht.boden-.05,r+.02]},1,30,{stoff:["#a8a294",.7,0,0]});let u=h=>{let[d,p]=In(n,h),m=Math.sin(h),x=Math.atan2(d,p-5.57),g=On(n,x,-.01);return m>0&&g[1]>ht.achse?[Ot(d*1.06,-2.5,2.5),ht.achse]:g},f=(h,d,p)=>{let m=u(d),x=In(n,d);return[we(m[0],x[0],h),we(m[1],x[1],h),n+p]};i.haut((h,d)=>f(d,we(e-.25,t+.25,h/70),0),70,1,{stoff:["#767c7f",.5,.45,0],um:!0});{let h=(d,p,m)=>{let[x,g]=In(n,d),_=Math.hypot(x,g-5.5);return[x*(1+p/_),5.5+(g-5.5)*(1+p/_),n+m]};i.haut((d,p)=>h(we(e,t,d/70),[0,.015,.06,.075][p],[0,.05,.05,0][p]),70,3,{stoff:wh,um:!0})}for(let h=0;h<=26;h++){let d=we(e+.05,t-.05,h/26),p=f(.55,d,.03);i.box(h%2?["#a6abac",.35,.8,0]:["#3a4043",.5,.6,0],...p,.1,.17,.12,.02,0,0,d)}return i.fertig()}function H_(i){let e=new Qt,t=ht.schnitt,n=i?32:72,r=i?24:60,s=f=>{let h=f/r;return h<.4?we(t,20,h/.4):h<.62?we(20,-9,(h-.4)/.22):we(-9,ht.heck+.06,(h-.62)/.38)};e.haut((f,h)=>On(s(f),h/n*2*bt),r,n,{stoff:Ms,ring:!0,um:!0}),sc(e.t.at(-1)),e.ei(Mh,0,8.32,ht.heck+.1,.24,.48,.3,12);let o=ht.bug-1.765,a=i?6:14;e.haut((f,h)=>{let d=we(o,t,f/a),p=ai(d,ht.achse);return On(d,we(-p,p,h/24))},a,24,{stoff:Ms,um:!0}),sc(e.t.at(-1)),e.haut((f,h)=>{let d=we(o,t,f/a),p=ai(d,ht.achse);return[On(d,p)[0]*(h-1),ht.achse+.005,d]},a,2,{stoff:["#8a9092",.5,.3,0]});let l=[[1.2,25,7.62,7.6,8.32,8.36],[27.5,49,7.6,7.6,8.36,8.34],[51.5,68,7.62,7.74,8.33,8.2]],c=bt/180;if(e.spiegel(()=>{for(let[f,h,d,p,m,x]of l)for(let[g,_,T]of[[1,.012,["#70787b",.45,.4,0]],[0,.022,["#1c2529",.06,.25,0]]]){let y=g*.9,M=g*.045;e.haut((b,v)=>{let w=b/8,I=v/5,E=we(f-y,h+y,w),L=we(we(d-M,p-M,w),we(m+M,x+M,w),I);return Ap(E*c,L,_)},8,5,{stoff:T,knick:60})}}),!i){let f=["#8d9291",.6,0,0],h=[],d=[];for(let p=0;p<=60;p++){let m=ai(t,ht.achse);h.push(On(t,we(m,2*bt-m,p/60),.002)),d.push(Ap(we(-72,72,p/60)*c,ht.achse,.004))}e.draht(f,h,.018,3),e.draht(f,d,.016,3),e.spiegel(()=>{let p=(m,x,g,_)=>{let T=[],y=(M,b)=>On(M,ai(M,b),.003);for(let M=0;M<=6;M++)T.push(y(m,we(g,_,M/6)));for(let M=1;M<=4;M++)T.push(y(we(m,x,M/4),_));for(let M=1;M<=6;M++)T.push(y(x,we(_,g,M/6)));for(let M=1;M<=4;M++)T.push(y(we(x,m,M/4),g));e.draht(f,T,.022,3)};p(22.6,21.5,4.3,6.3),p(16,12.8,2.95,4.2),p(-14,-15.1,4.3,6.3);for(let m=0;m<3;m++)e.strebe(O_,On(25.6-m*.1,ai(25.6-m*.1,5+m*.3),0),On(25.9-m*.1,ai(25.9-m*.1,5+m*.3),.16),.03,5)});for(let[p,m]of[[12,9.7],[-2,9.7]])e.haut((x,g)=>[[.03,0,-.03][g],m+x*.42,p+[0,.28-x*.12,0][g]-x*.25],1,2,{stoff:Ms}).strebe(Ms,[0,m,p],[0,m+.4,p-.2],.05);for(let p of[1,-1])e.feld("fluglinie"),e.haut((m,x)=>{let g=we(18.6,7.2,m/14),_=we(6.95,8.75,x/6);return On(g,p*ai(g,_),.006)},14,6,{stoff:["#e9e8e4",.3,0,6],um:p<0,feld:"fluglinie",uv:(m,x)=>[p>0?m/14:1-m/14,x/6]}),e.feld(null),sc(e.t.at(-1))}e.ei(["#dcdbd6",.34,0,3],0,3.15,.2,3.05,1.35,9.2,i?16:36);let u=i?8:16;return e.spiegel(()=>{let f=[[2.2,3.75,9.6,12.4,.135],[3.4,3.88,8.6,11.3,.13],[6.5,4.32,6.4,8.9,.122],[10,4.82,4,7,.115],[15,5.42,.6,5.5,.108],[20,5.98,-2.8,4.3,.103],[25,6.56,-6.2,3.2,.1],[29.2,7.12,-9,2.35,.1],[30.4,7.38,-9.9,2,.1,.45],[31.15,7.85,-10.6,1.65,.1,.95],[31.6,8.55,-11.4,1.2,.1,1.2],[31.85,9.2,-12.1,.72,.1,1.25]];if(_h(e,f,u,h=>h>7?vh:Ss),e.strebe(Ss,[31.85,9.2,-12.2],[31.87,9.23,-12.7],.05),!i){let h=(d,p)=>{let m=0;for(;m<p.length-2&&p[m+1][0]<d;)m++;let x=(d-p[m][0])/(p[m+1][0]-p[m][0]);return[0,1,2,3,4].map(g=>we(p[m][g],p[m+1][g],x))};for(let[d,p]of[[3.6,9.2],[10.8,29]])e.haut((m,x)=>{let g=we(d,p,m/16),_=h(g,f),T=Ep(14,_[4]).slice(10,19)[x];return[g,_[1]+T[1]*_[3]*1.02,_[2]-T[0]*_[3]+.012]},16,8,{stoff:["#c9cac7",.24,.85,0]});for(let d of[6.6,13.6,18.6,23]){let p=h(d,f);e.ei(Ss,d,p[1]-p[3]*.055-.1,p[2]-p[3]*.86,.17,.24,p[3]*.27,12)}for(let d of[12.5,17,21.5]){let p=h(d,f);e.strebe(["#8c9190",.6,0,0],[d,p[1]+.03,p[2]-p[3]*.72],[d+4.2,p[1]+.03+4.2*.115,p[2]-4.2*.68-p[3]*.6],.02)}}_h(e,[[.6,7.6,-23.6,6.2,.1],[4.5,7.95,-26.3,4.3,.095],[9.2,8.4,-29.6,2.3,.09],[9.7,8.45,-30.3,1.6,.06]],u,Ss),B_(e,10,2.95,9.4,i)}),_h(e,[[0,9.2,-19.4,10,.07],[0,10.4,-21.6,8.2,.09],[0,14.2,-25.2,5.9,.09],[0,17.4,-28.2,4,.085],[0,17.75,-28.9,3,.05]],u,f=>f>0?vh:Ms,!0),e.strebe(vh,[0,17.75,-29.2],[0,17.77,-31.5],.09),e.fertig()}function W_(){let i=new Qt,e=["#c9cbc9",.35,.35,0],t=(n,r,s,o,a)=>{i.dreh(wh,[[o*.6,-a/2],[o*.93,-a/2],[o,-a*.3],[o,a*.3],[o*.93,a/2],[o*.6,a/2]],n,r,s,"x",28),i.dreh(["#c2c4c2",.4,.4,0],[[o*.62,a*.36],[o*.42,a*.16],[o*.16,a*.4],[.001,a*.42]].reverse(),n,r,s,"x",20),i.dreh(["#c2c4c2",.4,.4,0],[[o*.62,-a*.36],[o*.42,-a*.16],[o*.16,-a*.4],[.001,-a*.42]],n,r,s,"x",20)};return t(-.36,.55,21.6,.55,.36),t(.36,.55,21.6,.55,.36),i.strebe(e,[0,.55,21.6],[0,3.2,21.3],.24,14),i.strebe(bh,[0,.6,21.6],[0,1.5,21.5],.17,12),i.strebe(e,[0,1.6,21.5],[0,2.8,23.2],.13,8),i.rolle(e,0,.55,21.6,.09,.9,"x",10),i.box(["#fff3dc",.2,0,0],0,1.9,21.72,.6,.2,.12,.04),i.spiegel(()=>{i.box(Ss,.62,2,21.6,.05,.9,2.3,.02,0,0,.18);for(let n of[-1,-2.8])for(let r of[4.9,6])t(r,.72,n,.72,.52);i.strebe(e,[5.45,.72,-.8],[5.45,.72,-3],.3,10);for(let n of[-1,-2.8])i.rolle(e,5.45,.72,n,.12,1.2,"x",10);i.strebe(e,[5.45,.8,-1.9],[5.6,4.2,-1.7],.38,16),i.strebe(bh,[5.45,.8,-1.9],[5.5,1.9,-1.83],.28,14),i.strebe(e,[5.5,2.1,-1.8],[3.2,3.6,-1.6],.17,8),i.strebe(e,[5.5,1.5,-1.8],[5.5,3.7,.4],.14,8),i.box(Ss,6.15,2.6,-1.8,.06,1.9,1.5,.02,0,0,-.1)}),i.fertig()}function ac({B:i=null,grob:e=!1,fahrwerk:t=!0,laderaum:n=!e,gegen:r}={}){let s=(m,x=!1)=>i?i.anschliessen(m,{tor:x}):m,o=new lt,a=s(Xi({gegen:r})),l=s(Xi({side:It,gegen:r})),c=s(Xi({side:It}),!0),u=e?"g":"",f=(m,x,g=a,_=o)=>{let T=new ft(q_(m,x),g);return T.castShadow=T.receiveShadow=!0,_.add(T),T};f("zelle"+u,()=>H_(e));let h=f("klappe"+u,()=>G_(e));h.position.set(0,ht.achse,ht.schnitt);let d=[-10,10].map(m=>{let x=f("fan"+u,()=>k_(e),l);return x.position.set(m,2.95,9.4-1.35),x}),p=f("rad",W_);return p.visible=t,n&&f("raum",V_,c),o.userData={klappe:m=>{h.rotation.x=-m*1.78},raeder:m=>{p.visible=m},schaufeln:m=>{d[0].rotation.z=m,d[1].rotation.z=m+.1},fan:d,rad:p,klappenteil:h},o}var Ms,Ss,O_,wp,bh,Mh,wh,vh,Tp,Sh,rc,ht,oc,Ah,Th,On,Pr,ai,ws,In,yh,q_,Eh=Et(()=>{Jt();bs();Ms=["#e9e8e4",.3,0,6],Ss=["#dcdcd8",.34,.05,pp.flieger],O_=["#a9adad",.42,.25,0],wp=["#1b2023",.75,.1,0],bh=["#d9d9d6",.16,.95,0],Mh=["#6f7476",.36,.8,0],wh=["#1d1e1f",.9,0,0],vh=["#0f5e6b",.32,0,3],Tp=["#c3bcab",.72,0,4],Sh=["#a59d88",.6,.1,4],rc=["#a3a6a5",.42,.7,5],ht={bug:30,heck:-33,schnitt:26.7,achse:7.45,boden:4.3,mitte:6,halb:2.4,spanne:32.5},oc=i=>i<9?5.1+4.6*(1-(1-i/9)**1.9)**.62:i>44?9.7-.95*((i-44)/19)**1.6:9.7,Ah=i=>i<7?5.1-2.8*(1-(1-i/7)**2)**.55:i>39?2.3+5.5*((i-39)/24)**1.35:2.3,Th=i=>i<8?3.35*(1-(1-i/8)**2)**.56:i>38?3.35*(1-.93*((i-38)/25)**1.7):3.35,On=(i,e,t=0)=>{let n=Ot(ht.bug-i,1e-4,62.9),r=oc(n),s=Ah(n);return[(Th(n)+t)*Math.sin(e),(r+s)/2+((r-s)/2+t)*Math.cos(e),i]},Pr=(i,e,t)=>{let n=Ot(ht.bug-t,.002,62.99),r=oc(n),s=Ah(n);return Math.hypot((2*e-r-s)/(r-s),i/Th(n))-1};ai=(i,e)=>{let t=ht.bug-i,n=oc(t),r=Ah(t);return Math.acos(Ot((2*e-n-r)/(n-r),-1,1))};ws={vorn:26.7,hinten:9.7},In=(i,e,t=0)=>{let n=Th(ht.bug-i)-.24-t,r=Math.sin(e);return[n*Math.cos(e),5.5+(r>0?1.9:2.4)*(1-t/2.2)*r,i]};yh=new Map,q_=(i,e)=>(yh.has(i)||yh.set(i,e()),yh.get(i))});function So(i,e){let t=Math.floor(i),n=Math.floor(e),r=i-t,s=e-n;return r=r*r*r*(r*(r*6-15)+10),s=s*s*s*(s*(s*6-15)+10),Y(Y(lc(t,n),lc(t+1,n),r),Y(lc(t,n+1),lc(t+1,n+1),r),s)}function wo(i,e,t=6){let n=0,r=.5,s=1;for(let o=0;o<t;o++){let a=1-Math.abs(So(i,e)*2-1);a*=a,n+=a*r*s,s=$t(a*1.6);let l=i*1.62+e*1.18+3.1;e=e*1.62-i*1.18+7.7,i=l,r*=.5}return n}function Ao(i,e,t=5){let n=0,r=.5;for(let s=0;s<t;s++){n+=r*So(i,e);let o=i*1.6+e*1.2+3.1;e=e*1.6-i*1.2+7.7,i=o,r*=.5}return n}function As(i,e,t,n){let r=new Float32Array((i+1)*(e+1)*3),s=[],o=0;for(let l=0;l<=i;l++)for(let c=0;c<=e;c++){let[u,f]=t(l,c);r[o++]=u,r[o++]=n(u,f),r[o++]=f}for(let l=0;l<i;l++)for(let c=0;c<e;c++){let u=l*(e+1)+c,f=u+e+1;s.push(u,u+1,f,f,u+1,f+1)}let a=new dt;if(a.setAttribute("position",new Ze(r,3)),a.setIndex(s),a.computeVertexNormals(),a.attributes.normal.getY(0)<0){for(let l=0;l<s.length;l+=3)[s[l],s[l+1]]=[s[l+1],s[l]];a.setIndex(s),a.computeVertexNormals()}return a}function Ih(i,{nah:e=700,fern:t=2600,hoehe:n=500,saat:r=1}={}){let s=(l,c)=>{let u=Math.hypot(l,c),f=Math.atan2(l,-c),h=ot(.03,.34,Math.abs(f+.02)),d=$t((u-e)/(t-e));return-6+n*ot(0,.5,d)*(.25+.95*wo(l*.0011+r*7,c*.0011+3))*Y(.42,1,h)*(.6+.6*d)},o=Rr(i,{mass:.006,fern:!0}),a=As(i.klein?110:170,i.klein?40:64,(l,c)=>{let u=Y(-1.35,1.35,l/(i.klein?110:170)),f=Y(e,t,(c/(i.klein?40:64))**1.2);return[Math.sin(u)*f,-Math.cos(u)*f]},s);return i.netz(a,o,{wirft:!1,faengt:!1,immer:!0})}function $_(){let i=document.createElement("canvas");i.width=512,i.height=256;let e=i.getContext("2d"),t=ri(8);e.lineCap="round",e.clearRect(0,0,512,256);let n=(s,o,a,l,c)=>{let u=Math.round(l/2.6),f=Math.cos(a),h=Math.sin(a);e.strokeStyle="#4a3a28",e.lineWidth=c,e.beginPath(),e.moveTo(s,o),e.lineTo(s+f*l,o+h*l),e.stroke();for(let d=0;d<u;d++){let p=d/u,m=s+f*l*p,x=o+h*l*p,g=(13+6*t())*(1-.45*p);for(let _ of[-1,1]){let T=a+_*(.75+.35*t()),y=.5+.5*t()+.25*p;e.strokeStyle=`rgb(${50+62*y|0},${66+68*y|0},${40+36*y|0})`,e.lineWidth=2.3,e.beginPath(),e.moveTo(m,x),e.lineTo(m+Math.cos(T)*g,x+Math.sin(T)*g),e.stroke()}}};for(let s=0;s<15;s++){let o=.05+s/15*.9,a=116*(1-o)**.62*Math.min(1,.45+o*3);for(let l of[-1,1])n(8+o*470,128,l*(.98-.25*o)+(t()-.5)*.12,a*(.85+.3*t()),3)}n(4,128,0,490,5);let r=new _i(i);return r.colorSpace=Kt,r.anisotropy=8,r}function Rh(i,e=1,t=25){let n=ri(i),r=[],s=[],o=[],a=[],l=[],c=(h,d,p,m,x,g,_,T,y,M,b,v)=>{r.push(...h,...d,...p),o.push(...m,...x,...g),s.push(..._,...T,...y);for(let w of[M,b,v])a.push(w,w,w);l.push(.92,0,0,.5,.92,0,0,.5,.92,0,0,.5)},u=(h,d,p)=>{let m=Math.hypot(h,d,p)||1;return[h/m,d/m,p/m]};for(let h=0;h<t;h++){let d=h/(t-1),p=Y(.07,.975,d**.92),m=(.185*(1-d)**.8+.016)*e*(.82+.36*n()),x=d>.85?4:6+(n()*2|0),g=n()*6.28;for(let _=0;_<x;_++){let T=g+_/x*6.283+(n()-.5)*.5,y=m*(.72+.5*n()),M=y*.44,b=Math.cos(T),v=Math.sin(T),w=Y(-.42,.55,d**1.4)+(n()-.5)*.22,I=Math.sin(w)*y*.5,E=I+Math.sin(w-.42)*y*.5,L=y*.52,D=y*.97,R=(Ae,Fe,me)=>[b*Ae-v*Fe,p+me,v*Ae+b*Fe],C=R(0,-M*.55,0),F=R(0,M*.55,0),z=R(L,-M,I-M*.16),O=R(L,M,I-M*.16),k=R(D,-M*.75,E-M*.1),G=R(D,M*.75,E-M*.1),$=u(b*.25,1,v*.25),K=u(b*.7,.8,v*.7),ce=u(b,.55,v),ze=.34,Z=.78,ae=1.12;c(C,z,F,[0,.05],[.52,0],[0,.95],$,K,$,ze,Z,ze),c(F,z,O,[0,.95],[.52,0],[.52,1],$,K,K,ze,Z,Z),c(z,k,O,[.52,0],[1,.05],[.52,1],K,ce,K,Z,ae,Z),c(O,k,G,[.52,1],[1,.05],[1,.95],K,ce,ce,Z,ae,ae)}}for(let h=0;h<6;h++){let d=h/6*6.283,p=(h+1)/6*6.283,m=.0115,x=(T,y,M)=>[Math.cos(T)*m*M,y,Math.sin(T)*m*M],g=T=>[Math.cos(T),0,Math.sin(T)],_=[.02,.5];c(x(d,-.03,1.4),x(d,.95,.15),x(p,-.03,1.4),_,_,_,g(d),g(d),g(p),.6,.6,.6),c(x(p,-.03,1.4),x(d,.95,.15),x(p,.95,.15),_,_,_,g(p),g(d),g(p),.6,.6,.6)}let f=new dt;for(let[h,d,p]of[["position",r,3],["normal",s,3],["color",a,3],["stoff",l,4],["uv",o,2]])f.setAttribute(h,new Ze(new Float32Array(d),p));return f}function Z_(i){if(Ch)return Ch;let e=$_(),t=[Rh(3),Rh(11,.78,27),Rh(29,1.18,22)],n=i.gl,r="diffuseColor.rgb*=mix(vec3(.15,.165,.21),vec3(.33,.295,.31),vExemplar)*(.80+.5*texture2D(uBoden,vWelt.xz*.013).a);",s="normal=normalize(vNormal);",o=i.stoff({tor:!1,map:e,alphaTest:.42,side:It,detail:!1,farbe:r,normale:s,ende:"reflectedLight.indirectSpecular*=.3; reflectedLight.directSpecular*=.3; { float durch=pow(max(dot(-normalize(vViewPosition),normalize((viewMatrix*vec4(uSonne,0.)).xyz)),0.),3.); reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.,.82,.5)*durch*.5; }"}),a=256,l=640,c=new Ct(a*3,l,{type:zt,generateMipmaps:!0,minFilter:gn,magFilter:Rt,anisotropy:4}),u=new Nn,f=new ki(-.21,.21,1.02,-.03,-1,1),h=new At({side:It,uniforms:{t:{value:e}},vertexShader:"attribute vec3 color; varying vec2 u; varying vec3 c; void main(){ u=uv; c=color; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform sampler2D t; varying vec2 u; varying vec3 c; void main(){ vec4 a=texture2D(t,u); if(a.a<.4) discard; gl_FragColor=vec4(a.rgb*c,1.); }"}),d=()=>{let x=new Oe;n.getClearColor(x);let g=n.getClearAlpha();n.setClearColor("#0c100a",0),n.setRenderTarget(c),n.clear(),n.setClearColor("#0c100a",0),t.forEach((_,T)=>{let y=new ft(_,h);y.scale.set(1,1,1),u.add(y),c.viewport.set(T*a,0,a,l),n.setRenderTarget(c),n.autoClear=!1,n.render(u,f),u.remove(y)}),n.autoClear=!0,c.viewport.set(0,0,a*3,l),n.setRenderTarget(null),n.setClearColor(x,g)};i.auftrag(h,d);let p=t.map((x,g)=>{let _=[],T=[],y=[],M=[],b=[],v=[];for(let I=0;I<3;I++){let E=I/3*cc+.3,L=Math.cos(E),D=Math.sin(E),R=_.length/3;for(let[C,F]of[[-1,0],[0,0],[1,0],[-1,1],[0,1],[1,1]]){_.push(L*C*.21,Y(-.03,1.02,F),D*C*.21);let z=new B(L*C*.9-D*.35,.55,D*C*.9+L*.35).normalize();T.push(z.x,z.y,z.z),y.push((g+(C+1)/2)/3,F),M.push(1,1,1),b.push(.92,0,0,.5)}v.push(R,R+1,R+3,R+3,R+1,R+4,R+1,R+2,R+4,R+4,R+2,R+5)}let w=new dt;for(let[I,E,L]of[["position",_,3],["normal",T,3],["color",M,3],["stoff",b,4],["uv",y,2]])w.setAttribute(I,new Ze(new Float32Array(E),L));return w.setIndex(v),w}),m=i.stoff({tor:!1,map:c.texture,alphaTest:.36,side:It,detail:!1,farbe:r,normale:s,ende:"reflectedLight.indirectSpecular*=.2; reflectedLight.directSpecular*=0.;"});return Ch={geos:t,fernGeo:p,nah:o,fern:m}}function To(i,e,{schatten:t=!0}={}){let n=Z_(i),r=new lt;for(let s of[!0,!1])for(let o=0;o<3;o++){let a=e.filter((l,c)=>!!l[5]===s&&c%3===o);a.length&&r.add(i.schar(s?n.geos[o]:n.fernGeo[o],a.map(l=>[l[0],l[1],l[2],l[4],l[0]*7%1*.05,0,l[3]]),s?n.nah:n.fern,{wirft:t,faengt:s}))}return r}function Rp(i){As(1,1,(c,u)=>[c,u],()=>0).dispose();let r=[],s=[],o=(c,u,f)=>1+.55*(wo(c*.9+i,f*.9+u*1.3,4)-.45)+.25*(So(c*3+i,u*3+f*2)-.5);for(let c=0;c<=26;c++)for(let u=0;u<=18;u++){let f=c/26*2*cc,h=u/18*cc,d=Math.sin(h)*Math.cos(f),p=Math.cos(h),m=Math.sin(h)*Math.sin(f),x=_=>Math.round(_*3.2)/3.2*.35+_*.65,g=o(x(d)*1.2,x(p)*1.2,x(m)*1.2);r.push(d*g,p*g*.8,m*g)}for(let c=0;c<26;c++)for(let u=0;u<18;u++){let f=c*19+u,h=f+18+1;s.push(f,h,f+1,h,h+1,f+1)}let a=new dt;a.setAttribute("position",new Ze(new Float32Array(r),3)),a.setIndex(s),a.computeVertexNormals();let l=a.attributes.normal;for(let c=0;c<=18;c++){let u=c,f=494+c,h=new B(l.getX(u)+l.getX(f),l.getY(u)+l.getY(f),l.getZ(u)+l.getZ(f)).normalize();l.setXYZ(u,h.x,h.y,h.z),l.setXYZ(f,h.x,h.y,h.z)}return a}function Ip(i,e){let t=document.createElement("canvas");t.width=256,t.height=128;let n=t.getContext("2d"),r=ri(14);for(let d=0;d<150;d++){let p=14+228*r(),m=40+84*r(),x=(r()-.5)*44,g=r();n.strokeStyle=`rgb(${96+70*g|0},${100+52*g|0},${56+34*g|0})`,n.lineWidth=1.6+1.6*r(),n.beginPath(),n.moveTo(p,130),n.quadraticCurveTo(p+x*.2,128-m*.6,p+x,128-m),n.stroke()}let s=new _i(t);s.colorSpace=Kt,s.anisotropy=4;let o=[],a=[],l=[],c=[],u=[],f=[];for(let d=0;d<3;d++){let p=d/3*cc,m=Math.cos(p)*.7,x=Math.sin(p)*.7,g=d*4;o.push(-m,0,-x,m,0,x,m,.7,x,-m,.7,-x);for(let _=0;_<4;_++){a.push(0,1,0),u.push(.95,0,0,.5);let T=_>1?1:.45;c.push(T,T,T)}l.push(0,0,1,0,1,1,0,1),f.push(g,g+1,g+2,g,g+2,g+3)}let h=new dt;for(let[d,p,m]of[["position",o,3],["normal",a,3],["color",c,3],["stoff",u,4],["uv",l,2]])h.setAttribute(d,new Ze(new Float32Array(p),m));return h.setIndex(f),i.schar(h,e,i.stoff({tor:!1,map:s,alphaTest:.4,side:It,detail:!1,farbe:"diffuseColor.rgb*=.62+.5*vExemplar;",normale:"normal=normalize(vNormal);",ende:"reflectedLight.indirectSpecular*=.2; reflectedLight.directSpecular*=0.;"}),{wirft:!1})}var cc,lc,Ch,Cp,Eo=Et(()=>{_s();Jt();si();cc=Math.PI,lc=(i,e)=>{let t=Math.imul(i|0,374761393)^Math.imul(e|0,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296};Ch=null;Cp=(i,{tief:e="#1c3436",rau:t=1,ruhig:n=!1}={})=>{let r=new Oe(e);return i.stoff({tor:!1,ecken:!1,karte:!1,detail:!1,color:"#000000",farbe:"rauhB=1.;",schluss:`
  { float d=length(cameraPosition-vWelt); vec2 p=vWelt.xz; float t=uZeit; vec2 p2=mat2(.8,.6,-.6,.8)*p; vec3 a=texture2D(uWasser,p2*.043+t*vec2(.010,.007)).xyz, b=texture2D(uWasser,p.yx*vec2(.11,-.11)+t*vec2(-.017,.012)).xyz, e=texture2D(uWasser,p2.yx*.017+t*vec2(.004,-.003)).xyz, f=texture2D(uWasser,p*.37+t*vec2(.03,.05)).xyz; vec2 g=(${n?"a.xy*.045+b.xy*.050+e.xy*.02+f.xy*.045+texture2D(uWasser,p2*.21+t*vec2(-.02,.03)).xy*.07":"a.xy*.055+b.xy*.045+e.xy*.05+f.xy*.028*smoothstep(60.,10.,d)"})*${t.toFixed(2)}/(1.+d*${n?".035":".004"});
    vec3 N=normalize(vec3(-g.x,1.,-g.y)), V=normalize(cameraPosition-vWelt), R=reflect(-V,N); R.y=abs(R.y); float F=.02+.98*pow(1.-max(dot(N,V),0.),5.); vec3 him=himmel(normalize(vec3(R.x,R.y*.8+.08,R.z))); vec3 u=vec3(${r.r.toFixed(4)},${r.g.toFixed(4)},${r.b.toFixed(4)})*(1.+${n?".25":".8"}*smoothstep(.45,.75,e.z+.2*a.z)); float s=max(dot(R,uSonne),0.); vec3 col=mix(u,him,${n?"min(1.,F*1.5)":"F"})+uGlut*(1.1*pow(s,40.)+2.2*pow(s,400.))*${n?".35":"1."}; float sch=smoothstep(.66,.8,a.z*.5+b.z*.3+texture2D(uSchaum,p*.05+t*.003).r*.35); gl_FragColor=vec4(mix(col,vec3(.55,.54,.52),sch*${n?".05":".18"}),1.); }`})}});function Lh(i,e){let t=ot(1.4,1.68,i),n=e?Pp.hoch:Pp.quer;return{h:t,o:[n.o[0],Y(n.o[1],1.42,t),Y(n.o[2],e?13:12.4,t)],b:[n.b[0],Y(n.b[1],1.12,t),Y(n.b[2],5.4,t)],f:n.f,kz:Y(-2.3,5.4,ot(1.4,1.64,i)),dreh:Y(.46,0,ot(1.36,1.5,i))}}function Lp(i){let e=new lt,t=new lt,n=new lt,r=Yl(i),s=hp(i),o=Zl(i,{glas:!1}),a=ic({B:i,grob:!0}),l=ac({B:i,grob:!0});r.position.set(0,ln,Lr),e.add(t,r,s),t.add(n);let c=new Ut(1,1,60,60);c.rotateX(-Math.PI/2);{let m=c.attributes.position;for(let x=0;x<m.count;x++){let g=m.getX(x)*2,_=m.getZ(x)*2;m.setXYZ(x,Math.sign(g)*Math.abs(g)**3*4e3,0,Math.sign(_)*Math.abs(_)**3*4e3)}}let u=i.netz(c,$l(i),{wirft:!1,immer:!0});t.add(u);{let m=a.userData.rumpf?.geometry.attributes,x=m?.color,g=m?.stoff;if(x&&g)for(let _=0;_<x.count;_++)Math.abs(g.getZ(_)-1)<.1&&x.setXYZ(_,x.getX(_)*.3,x.getY(_)*.55,x.getZ(_)*.74)}n.add(o,a,l);let f=Ih(i,{nah:700,fern:2600,hoehe:760,saat:4});t.add(f);let h=Ih(i,{nah:900,fern:2400,hoehe:210,saat:9});n.add(h);let d=i.nebelbank({schritte:i.klein?18:24}),p=d.uniforms;return{gruppe:e,raeume:[d],spiegelt:!0,setze(m,x,g){let _=Si($t((m-.5)/.54)),T=ot(.42,.59,m),y=ot(.68,.93,m),M=ot(.52,.72,m),b=ot(.8,1,m),v=ot(1.44,1.56,m),w=Lh(m,g),I=m<1.36?Y(0,Lr-2.3,ot(.48,.92,m)):Lr+w.kz,E=ln*y,L=m<1.36?Y(.24,.46,ot(.5,.95,m)):w.dreh;s.position.set(0,Y(.075,ln,y),Lr-.05),s.visible=m>.42,r.visible=m>.3,n.visible=m<.8,f.visible=m>.78,g?(o.position.set(-2.7,0,-20),o.rotation.y=-.12,a.position.set(52,-1.2,-290),a.rotation.y=.24,l.position.set(6,40,-190),l.rotation.set(-.05,.05,0)):(o.position.set(-4.7,0,-20.6),o.rotation.y=-.44,a.position.set(62,-1.2,-255),a.rotation.y=.36,l.position.set(41,29,-128),l.rotation.set(-.05,-.1,0));let D=g?{o:[-.35,1.8,8.6],b:[-.12,2.62,0],f:54}:{o:[-.25,.92,7.9],b:[.06,1.78,0],f:37},R=ce=>[ce[0],ce[1]+ln,ce[2]+Lr],C=R(w.o),F=R(w.b),z=[0,1,2].map(ce=>Y(D.o[ce],C[ce],ce===1?T:_)),O=[0,1,2].map(ce=>Y(D.b[ce],F[ce],ce===1?Y(T*.35,1,_):_)),k={f:w.f};p.uBank.value.set(-1.2,Y(Y(.25,14,M),.4,b),Y(.0075,.16,M)*(1-.7*b),.045),p.uBankW.value.set(Y(1.6,6,M),Y(.95,.35,M),.35,420),p.uLoch.value.set(0,0,Y(1,6,M),Y(11,20,M));let G=Y(Y(3e3,42,M),4600,b),$=Y(G,16,v),K=(i.klein,1);return{ort:z,blick:O,fov:Y(D.f,k.f,_),versatz:[0,0],fokus:Math.hypot(z[0],z[2]-I-.9),unschaerfe:Y(.15,.1,_)*K,nebel:{farbe:"#e8dfd6",nah:Y(Y(22,9,M),20,b),fern:$},boden:{dichte:Y(5e-4,2e-4,b),hoehe:.5,abfall:5},himmel:{zenit:"#c9c6c3",glut:Y(.8,.9,_),wolken:Y(1,.05,M)+.95*b},sonne:{richtung:[.52,Y(.36,.4,_),-.78],farbe:"#ffd9b4",staerke:Y(2.3,3.6,_)*(1-.8*v)},umgebung:Y(.92,.85,_),schatten:{mitte:[0,1,Y(-1,Lr+1.5,_)],radius:Y(9,8,_)},ao:{radius:.7,kraft:1},spiegel:r.visible&&_>.97?null:0,spiegelNebel:1-.96*M**.6,torGrund:.32*w.h,tor:_>.02?Ph(ln,Lr,"#ece0d5",.92*ot(0,.1,_),[0,E,I+.6,1.28,1.9]):null,raum:m<1.05?[d]:[],nahfern:[.15,6e3],kiste:{ort:[0,E,I],drehung:L,mass:Y(1,.92,y)}}}}}var Lr,Ph,Pp,Dh=Et(()=>{_s();Jt();si();ys();xh();Eh();Eo();Lr=9,Ph=(i,e,t,n=1,r=null)=>({ecke:[-Hi.b/2,i,e],breite:[Hi.b,0,0],hoehe:[0,Hi.h,0],nach:[0,0,-1],innen:[[-Hi.b/2-.02,i-.1,e-.02],[Hi.b/2+.02,i+Hi.h+.02,e+Hi.l+.1]],licht:t,staerke:n,sperre:r}),Pp={quer:{o:[.1,.78,4.75],b:[.02,1.82,-2.05],f:41},hoch:{o:[.1,1.3,6.6],b:[0,1.52,-1.6],f:50}}});function Ro(i,e){let t=Math.hypot(i,e),n=Math.atan2(e,i),r=K_(n),s=Y(84,101,r),o=wo(i*.012+5,e*.012+2),a=wo(i*.05+1,e*.05+8,4)-.45,l=ot(s+4,14,t)**.8*(96+34*(uc(n,1.1,9)-.5))+26*(o-.4)*ot(s,s-40,t),c=158+26*(uc(n,2.2,4)-.4),u=ot(c,330,t)*(120*(.35+1.1*uc(n,1.6,17))+70*(o-.4)),f=-46+ot(s+12,s,t)*Y(16,41,r)+l*1.05+u*1.25+a*9*(.4+ot(0,40,Math.abs(t-Wt))),h=ot(4,13,Math.abs(t-Wt));return Math.min(f,Y(-7,400,h))}function J_(i){let e=new lt,t=new Pt(51),n=i.klein?180:288,r=["#a39c91",.9,0,Be.beton],s=[[-yn,0],[-yn,.16],[-yn-.28,.16],[-yn-.5,.95],[-yn-.78,.95],[-yn-.84,-.35],[-4,-.75],[-3.1,-2.7],[3.1,-2.7],[4,-.75],[yn+.84,-.35],[yn+.78,.95],[yn+.5,.95],[yn+.28,.16],[yn,.16],[yn,0]];t.haut((m,x)=>{let g=m/n*2*Yn,_=s[x],T=Wt+_[0];return[Math.cos(g)*T,_[1],Math.sin(g)*T]},n,s.length-1,{stoff:r,knick:30});for(let[m,x]of[[.64,1.42],[.64,1.18]])for(let g of[-1,1])t.haut((_,T)=>{let y=_/n*2*Yn,M=T/6*2*Yn,b=Wt+g*(yn+m)+Math.cos(M)*.045;return[Math.cos(y)*b,x+Math.sin(M)*.045,Math.sin(y)*b]},n,6,{stoff:ie.zink,um:!0,ring:!0,knick:80});let o=i.netz(t.fertig(),i.stoff({farbe:`{ float w=atan(vWelt.z,vWelt.x)*${Wt.toFixed(1)}, r=length(vWelt.xz)-${Wt.toFixed(1)}, y=vWelt.y; float fu=fuge(w,${(2*Yn*Wt/36).toFixed(4)},.03)*step(y,.95)+.5*fuge(w,${(2*Yn*Wt/108).toFixed(4)},.010); float lf=texture2D(uSchaum,vec2(w*.11,y*.06)).a; if(vStoff.z>3.5) { diffuseColor.rgb*=(1.-.55*min(fu,1.))*mix(1.,.72+.40*lf,smoothstep(.3,-.6,y)*.75+.25); } }`}),{immer:!0});e.add(o);let a=new Pt(52);a.haut((m,x)=>{let g=m/n*2*Yn,_=Wt+Y(-yn,yn,x/4);return[Math.cos(g)*_,.012,Math.sin(g)*_]},n,4,{stoff:["#33383f",.8,0,Be.asphalt],um:!1}),e.add(i.netz(a.fertig(),i.stoff({farbe:`{ float w=atan(vWelt.z,vWelt.x)*${Wt.toFixed(1)}, r=length(vWelt.xz)-${Wt.toFixed(1)}; vec4 b=texture2D(uBeton,vec2(w,r)*.21), c=texture2D(uBeton,vec2(w*.012,r*.09)); float spur=exp(-pow((abs(abs(r)-2.55)-.98)/.34,2.)); diffuseColor.rgb*=1.-.22*spur; rauhB=.93-.08*spur-.10*smoothstep(.45,.7,c.g);
    float d=fract(w/9.); float st=max(linie(r,.07)*step(d,.45),max(linie(r-4.75,.085),linie(r+4.75,.085))); st*=smoothstep(.22,.42,b.r+.12); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.62,.60,.55),st*.88); rauhB=mix(rauhB,.6,st); diffuseColor.rgb*=1.-.35*smoothstep(4.8,5.6,abs(r)); diffuseColor.rgb*=1.-.5*fuge(w,${(2*Yn*Wt/36).toFixed(4)},.05); }`}),{wirft:!1,immer:!0}));let l=new Pt(3);l.box(ie.zink,0,1.2,0,.07,.55,.09,.01);let c=[],u=216;for(let m=0;m<u;m++)for(let x of[-1,1]){let g=m/u*2*Yn,_=Wt+x*(yn+.64);c.push([Math.cos(g)*_,0,Math.sin(g)*_,-g])}e.add(i.schar(l.fertig(),c));let f=new Pt(6),h=[[-1.55,-2.5],[1.55,-2.5],[1.9,-2.1],[1.9,2.1],[1.55,2.5],[-1.55,2.5],[-1.9,2.1],[-1.9,-2.1]],d=[[-60,1.12],[-9,1],[-4.2,1]];f.haut((m,x)=>{let g=h[x%8],_=d[m];return[g[1]*_[1],_[0],g[0]*_[1]]},d.length-1,8,{stoff:r,knick:25,um:!0,ring:!0}),f.box(r,0,-3.62,0,6.5,1.3,4.5,.12).box(r,0,-4.42,0,5.7,.5,4.1,.1).box(r,0,-2.9,0,4.4,.24,2.6,.04);for(let m of[-1.9,1.9])f.box(ie.rahmen,m,-2.72,0,.9,.12,1.2,.02);let p=18;return e.add(i.schar(f.fertig(),[...Array(p)].map((m,x)=>{let g=(x+.5)/p*2*Yn;return[Math.cos(g)*Wt,0,Math.sin(g)*Wt,-g]}),i.stoff({farbe:"{ float lf=texture2D(uSchaum,vec2(vLok.x*.13+vLok.z*.1+vExemplar*3.,vLok.y*.03)).a; diffuseColor.rgb*=(1.-.45*fuge(vLok.y+1.,4.2,.02))*mix(1.,.66+.5*lf,.8); }"}))),e}function Q_(i){let e=new lt,t=i.klein?[170,62]:[288,104],n=u=>{let f=u/t[1];return f<.55?Y(4,128,f/.55):Y(128,430,((f-.55)/.45)**1.35)};e.add(i.netz(As(t[0],t[1],(u,f)=>{let h=u/t[0]*2*Yn,d=n(f);return[Math.cos(h)*d,Math.sin(h)*d]},Ro),Rr(i,{mass:.085}),{immer:!0}));let r=ri(12),s=[],o=[],a=i.klein?7e3:24e3,l=0,c=0;for(;s.length<a&&l++<a*14;){let u=r()*2*Yn,f=r()<.36,h=f?14+92*Math.sqrt(r()):146+230*r()**1.15,d=Math.cos(u)*h,p=Math.sin(u)*h,m=Ro(d,p),x=1.6;if(m<-22||Math.abs(h-Wt)<9.5)continue;let g=Math.hypot(Ro(d+x,p)-m,Ro(d,p+x)-m)/x;if(g>1.75||So(d*.045,p*.045)<.02+.14*r()||g>1.2&&r()<.35)continue;let _=Math.abs(h-Wt)<21&&c<(i.klein?110:300);_&&c++,s.push([d,m-.5,p,(7+9*r())*(Math.abs(h-Wt)<22?.62:1),r()*6.28,_])}e.add(To(i,s.filter(u=>u[5])),To(i,s.filter(u=>!u[5]),{schatten:!1}));for(let u=0;u<260;u++){let f=r()*2*Yn,h=Wt+(r()<.75?-1:1)*(9+30*r()),d=Math.cos(f)*h,p=Math.sin(f)*h,m=Ro(d,p);m<-20||o.push([d,m,p,r()*6,r()*.5,r()*.5,.8+3.2*r()**2])}return o.length&&e.add(i.schar(Rp(3),o,Rr(i,{mass:.16}))),e}function Np(i){let e=new lt,t=Zl(i),n=Yl(i),r=new lt,s=i.nebelbank({schritte:i.klein?22:28}),o=s.uniforms,a=new Ke,l=new B,c=new Ke;r.add(J_(i),Q_(i)),n.position.set(0,ln,Zi),t.add(n),e.add(r,t);let u=h=>l.set(...h).applyMatrix4(a).toArray(),f=h=>l.set(...h).transformDirection(a).toArray();return{gruppe:e,raeume:[s],setze(h,d,p){let m=.62+d*Dp/Wt,x=Math.cos(m),g=Math.sin(m),_=-2.55;t.position.set(x*(Wt+_),.012,g*(Wt+_)),t.rotation.y=-m,t.updateMatrixWorld(!0),a.copy(t.matrixWorld),t.fahre(d*Dp);let T=Lh(h,p),y=ot(1.64,1.98,h),M=ot(2.45,2.66,h),b=1-ot(1.86,2,h),v=ot(1.6,1.7,h);t.durchsicht(b),n.visible=b>.02,n.stirn.visible=v<.02,r.visible=h>1.6;let w=[T.o[0],T.o[1]+ln,T.o[2]+Zi],I=[T.b[0],T.b[1]+ln,T.b[2]+Zi],E=p?{o:[18,13.5,40],b:[-.6,5,0],f:35}:{o:[27,12.2,27],b:[1.6,-1.2,-10],f:33},L=p?[3.2,9.5,5.5]:[4.6,9.2,5.5],D=Si($t((h-2)/.5))*.5+M*1.2,R=[0,1,2].map(K=>(1-y)**2*w[K]+2*y*(1-y)*L[K]+y*y*E.o[K]),C=[0,1,2].map(K=>Y(I[K],E.b[K],ot(0,1,y)));R[0]+=1.6*D,R[1]-=2.2*D,R[2]+=1.5*D;let F=u(R),z=u(C),O=[Y(.52,-.62,y),Y(.4,.42,y),Y(-.78,-.3,y)],k=ot(1.7,1.98,h),G=[0,1,2].map(K=>F[K]);o.uBank.value.set(-60,Y(-23,24,M),Y(.045,.1,M),.0105),o.uBankW.value.set(Y(10.5,14,M),Y(.7,.2,M),1.1,620),o.uBankF.value.set(1.1,1.12,1.14);let $=b>.02?{...Ph(0,0,"#ece0d5",.92*(1-y*.55)),matrix:c.copy(a).invert()}:null;return $&&($.innen=[[-1.26,ln-.1,Zi-.02],[1.26,ln+2.7,Zi+13.3]],$.ecke=u([-1.24,ln,Zi]),$.breite=f([1,0,0]).map(K=>K*2.48),$.hoehe=[0,2.68,0],$.nach=f([0,0,-1]),$.sperre=[...u([0,ln,T.kz+Zi-.6]),1.28,1.9]),{ort:F,blick:z,fov:Y(T.f,E.f,y),fokus:Math.hypot(R[0],R[1]-2,R[2]-Y(T.kz+Zi+.9,1,ot(.4,1,y))),unschaerfe:Y(.1,.12,y),nebel:{farbe:Y(0,1,y)<.001?"#e4d9cf":"#ebe5de",nah:Y(4,38,k)*(1-M)+3,fern:Y(Y(16,1150,k**2.2),26,M)},boden:{dichte:0,hoehe:0,abfall:3},himmel:{zenit:"#cfcbc7",glut:1,wolken:.8},sonne:{richtung:f(O),farbe:"#ffd8b0",staerke:Y(.72,3.2,k)*(1-M*.6)},umgebung:Y(.85,.92,y),torGrund:.32*(1-y),schatten:{mitte:u([Y(0,-4,y),0,Y(-2,-16,y)]),radius:Y(9,46,k)},ao:{radius:Y(.7,1.6,y),kraft:1},tor:$,raum:[s],nahfern:[.15,2500],kiste:{ort:u([0,ln,T.kz+Zi]),drehung:-m+T.dreh,mass:.92,sichtbar:h<2.05}}}}}var Yn,Wt,yn,Zi,Dp,uc,K_,Fp=Et(()=>{Jt();si();ys();Dh();_s();Eo();Yn=Math.PI,Wt=112,yn=5.6,Zi=-8.2,Dp=9,uc=(i,e,t)=>Ao(Math.cos(i)*e+t,Math.sin(i)*e+t*1.7,3),K_=i=>ot(.5,.6,uc(i,1.5,31))});function Ei(i,e,t,n,r,s=li,o=0){i.strebe(s,e,t,r,0,n);let a=[0,1,2].map(u=>t[u]-e[u]),l=Math.hypot(...a),c=a.map(u=>u/l);for(let u=1;u<o;u++){let f=u/o,h=e.map((p,m)=>p+a[m]*f),d=.035;i.strebe(s,h.map((p,m)=>p-c[m]*d),h.map((p,m)=>p+c[m]*d),r+.07,0,n+.07)}}function Up(i,e=8.2){let t=new Pt(61);for(let n of[-1,1]){let r=n*e;Ei(t,[r,1.75,-11],[r,1.75,8.5],1.25,.95,li,9),Ei(t,[r,2.3,-2.6],[r+n*5.2,26,1.5],1.3,1,li,12),Ei(t,[r,2.3,-10.2],[r+n*5.2,26,-11.5],1.1,.9,li,11),Ei(t,[r+n*.2,3,-3.4],[r+n*2.4,13.2,-10.2],.6,.55,li,6),Ei(t,[r+n*.85,5.5,-11],[r+n*.85,5.5,-.6],.8,.7,li,8);let s=r+n*.75,o=6;for(let a=0;a<22;a++)t.box(Dr,s,o,-10.8+a*.5,1.7,.05,.44,.006);for(let a of[-.86,.86])t.box(Co,s+a,o-.06,-5.6,.07,.2,11);ty(t,[[s-n*.84,o,-11],[s-n*.84,o,-.2],[s+n*.84,o,-.2]]),t.box(["#8d9594",.5,.2,Be.stahl],s+n*.3,o+.95,-7.2,.8,1.8,1.5,.03).box(ie.schwarz,s-n*.11,o+1.2,-7.2,.02,.5,.9,.01),t.box(hn,s+n*.2,o+.45,-4.6,.6,.85,.8,.03),t.rolle(["#8d9594",.5,.2,Be.stahl],s+n*.2,o+.45,-9.2,.35,1,"z",24);for(let a of[.52,.6])t.draht(hc,[[r-n*a,2.6,-2.2],[r-n*(a-2.2),13,-.4]],.05,6);for(let a=0;a<13;a++)t.strebe(hn,[r-n*.62,2+a*.3,-9.6],[r-n*.62,2+a*.3,-10.05],.03,6);for(let a of[-9.6,-10.05])t.strebe(hn,[r-n*.62,1.8,a],[r-n*.62,7,a],.05,6);for(let a of[-9.4,6.4]){t.box(Co,r,1,a,.8,.5,3.2,.05);for(let l of[-1.15,-.4,.4,1.15])t.rolle(Dr,r,.42,a+l,.36,.2,"x",28),t.rolle(Io,r,.42,a+l,.15,.62,"x",14);t.box(Io,r-n*.44,.75,a,.12,.4,2.6,.03),t.rolle(hn,r-n*.62,.85,a-.5,.2,.36,"x",18).rolle(hn,r-n*.62,.85,a+.6,.2,.36,"x",18);for(let l=0;l<6;l++)t.box(l%2?hn:ie.schwarz,r,1,a+(a>0?1.62:-1.62),.8-0,.5,.05).box(l%2?hn:ie.schwarz,r-.33+l*.132,.8,a+(a>0?1.65:-1.65),.132,.36,.04);t.rolle(ie.gummi,r,.95,a+(a>0?1.85:-1.85),.16,.36,"z",16)}for(let a=0;a<5;a++)t.box(hn,r-n*.49,1.8,-8+a*3.6,.03,.34,.9,.005);t.feld("last").flaeche(ie.voll,...n>0?[[r-.485,1.55,3],[r-.485,1.55,4.6],[r-.485,1.95,4.6],[r-.485,1.95,3]]:[[r+.485,1.55,4.6],[r+.485,1.55,3],[r+.485,1.95,3],[r+.485,1.95,4.6]]).feld()}return i.netz(t.fertig())}function zp(i,e=24){let t=new Pt(71),n=new lt;for(let s of[-.72,.72])Ei(t,[-2.05,.55,s],[2.05,.55,s],.34,.26,li,5),t.box(Co,0,.55,s,1.9,.42,.36,.02);for(let s of[-2.12,2.12]){Ei(t,[s,.5,-1.25],[s,.5,1.25],.42,.34,li,5);for(let o of[-1.18,1.18])t.box(Co,s,.36,o,.42,.46,.36,.03),t.rolle(Dr,s,.08,o,.06,.2,"y",12),t.box(Dr,s,0,o,.2,.05,.09,.012),t.haut((a,l)=>[s+Math.sign(s)*Y(.2,.36,a),Y(.34,-.22,a),o+Y(-.17,.17,l)],1,1,{stoff:hn,um:s<0}).haut((a,l)=>[s+Math.sign(s)*Y(.215,.375,a),Y(.34,-.22,a),o+Y(-.17,.17,l)],1,1,{stoff:hn,um:s>0})}for(let s of[-1.05,-.35,.35,1.05])Ei(t,[s,.6,-.72],[s,.6,.72],.2,.16,li);t.box(Io,-.15,.95,-.1,.8,.42,.7,.03).box(["#7f8988",.5,.2,Be.stahl],.65,.92,.12,.45,.36,.5,.03).rolle(Io,-.85,.98,0,.17,.62,"z",20).rolle(Dr,-.85,.98,.33,.1,.1,"z",14);let r=ri(6);for(let s=0;s<9;s++){let o=-1.5+s*.36,a=(s%2?1:-1)*.5,l=.86+.16*r();t.draht(hc,[[o,.72,a],[o+.1,l,a*.8],[o+.3,l+.05,a*.3],[o+.42,.8,-a*.2]],.035,6)}for(let s of[-.9,.9])t.draht(hc,[[-2,.76,s],[-1.2,.8,s],[0,.78,s],[1.2,.8,s],[2,.76,s]],.045,6);t.feld("last").flaeche(ie.voll,[-.38,.46,.903],[.38,.46,.903],[.38,.65,.903],[-.38,.65,.903]).feld();for(let s of[-.6,.6])Ei(t,[-1.35,1.45,s],[1.35,1.45,s],.26,.2,li,5);for(let s of[-1.25,0,1.25])Ei(t,[s,1.45,-.6],[s,1.45,.6],.22,.18,li);for(let s of[-1.25,1.25])for(let o of[-.6,.6]){t.strebe(Co,[s,1.35,o],[s*1.05,.72,o*1.1],.12,0,.09),t.box(hn,s*1.12,1.58,o,.32,.3,.3,.03);for(let a of[-.07,.07])t.dreh(Io,[[.06,-.03],[.27,-.03],[.24,0],[.27,.03],[.06,.03]],s*1.12+a*1.6,1.85,o,"x",28)}for(let s of[-1.4,1.4])for(let o of[-.6,.6])for(let a of[-.11,.11])for(let l of[-.25,.25])t.strebe(hc,[s+a,1.85,o+l],[s*1.25+a,e,o*1.6+l],.032,5);for(let s of[-1,1])for(let o of[-1,1]){let a=[s*1.02,.4,o*.72],l=[s*.95,-.34,o*.95];for(let c=0;c<9;c++){let u=c/9,f=(c+1)/9,h=a.map((p,m)=>Y(p,l[m],u)),d=a.map((p,m)=>Y(p,l[m],f));t.strebe(Dr,h,d,c%2?.045:.02,0,c%2?.02:.045)}t.box(hn,l[0],l[1]-.02,l[2],.12,.1,.05,.015)}return n.add(i.netz(t.fertig())),n}function fc(i,{x:e=13.4,z0:t=-120,z1:n=60}={}){let r=new Pt(81),s=n-t,o=(t+n)/2;r.box(ey,e-.5,-2.4,o,1,5.1,s,.05),r.box(hn,e-.5,.155,o,.24,.01,s),r.box(Dr,e+.02,.06,o,.12,.2,s,.02);for(let a=t+4;a<n;a+=12){r.box(ie.gummi,e+.35,-1,a,.6,1.9,1.5,.1),r.box(["#3b4043",.6,.3,Be.stahl],e+.7,-1,a,.1,2.2,1.9,.03);let l=a+6;r.dreh(hn,[[.32,0],[.32,.06],[.19,.1],[.18,.42],[.3,.5],[.3,.62],[.16,.68],[0,.68]],e-1.25,0,l,"y",20)}return i.netz(r.fertig())}var li,Co,hn,hc,Dr,Io,ey,ty,Op=Et(()=>{Jt();si();ys();li=["#20555d",.5,.05,Be.stahl],Co=["#173c43",.5,.05,Be.stahl],hn=["#b08a30",.5,0,Be.stahl],hc=["#23282a",.55,.3,0],Dr=["#6f6a64",.5,.5,Be.stahl],Io=["#2b3133",.6,.2,Be.stahl],ey=["#a59f95",.9,0,Be.beton];_n("last",360,90,(i,e,t)=>{i.fillStyle="#b08a30",i.fillRect(-4,-4,e+8,t+8),i.fillStyle="#17191a",i.font=`700 60px ${wi}`,i.textAlign="center",i.textBaseline="middle",i.fillText("SWL 41 t",e/2,t/2+3)});ty=(i,e,t=1.1)=>{for(let n=0;n<e.length-1;n++){let r=e[n],s=e[n+1],o=Math.hypot(s[0]-r[0],s[1]-r[1],s[2]-r[2]),a=Math.max(1,Math.round(o/1.1));for(let l of[t,t*.55])i.strebe(hn,[r[0],r[1]+l,r[2]],[s[0],s[1]+l,s[2]],.045,7);for(let l=0;l<=a;l++){let c=r.map((u,f)=>Y(u,s[f],l/a));i.strebe(hn,c,[c[0],c[1]+t,c[2]],.04,6)}i.strebe(hn,[r[0],r[1]+.07,r[2]],[s[0],s[1]+.07,s[2]],.02,0,.12)}}});function ny(i){let e=new Pt(91),t=["#cfcdc7",.5,0,0],n=ie.alu,r=2.55,s=4,o=9.5,a=-4.1;for(let c of[-1,1]){e.box(t,c*(r/2-.02),2.55,a+o/2-0,.04,2.8,13.6),e.box(n,c*(r/2-.03),s-.03,a+o/2,.09,.09,13.6,.01),e.box(n,c*(r/2-.02),1.15,a+o/2,.06,.16,13.6,.01),e.box(["#0f5e6b",.4,0,0],c*(r/2+.003),1.75,a+o/2,.004,.34,13.5);for(let u of[3.6,4.9,6.2])for(let f of[0])e.rolle(ie.gummi,c*1.02,.5,u+f,.5,.36,"x",30).rolle(n,c*1.21,.5,u,.28,.02,"x",24)}e.box(["#4a3f36",.5,0,Be.siebdruck],0,ln-.03,a+o/2,r-.1,.06,13.5),e.box(ie.rahmen,0,.85,.6,1,.4,12.6);let l=(c,u,f)=>{let h=Math.round((u-c)/1.36);e.haut((d,p)=>{let m=p/6*2-1;return[m*(r/2-.05),f-.03*m*m,Y(c,u,d/h)]},h,6,{stoff:["#cbc9c3",.5,0,Be.beton],um:!1,knick:60}),e.haut((d,p)=>{let m=p/6*2-1;return[m*(r/2-.05),f-.03*m*m-.03,Y(c,u,d/h)]},h,6,{stoff:t,um:!0});for(let d=0;d<=h;d++)e.box(["#a9a7a1",.5,.2,Be.alu],0,f+.004,Y(c,u,d/h),r-.12,.012,.035);e.box(n,0,f,c,r-.08,.05,.06,.01).box(n,0,f,u,r-.08,.05,.06,.01)};l(1.45,7.45,4.03),l(-6.15,-1.65,4.03),l(-6.1,-2.6,4.12),e.box(t,0,2.55,7.42,r-.06,2.8,.05),e.box(t,0,2.55,-6.13,r-.06,2.8,.05);for(let c of[-1,1])for(let u of[.32,.86])e.strebe(ie.zink,[c*u,1.2,7.47],[c*u,3.95,7.47],.032,8);return i.netz(e.fertig())}function kp(i){let e=new lt,t=Up(i),n=zp(i),r=ny(i),s=new Ut(100,200,1,1);s.rotateX(-Math.PI/2);let o=i.netz(s,i.stoff({ecken:!1,karte:!1,detail:!1,color:"#ffffff",farbe:`
    { vec2 p=vWelt.xz; vec4 a=texture2D(uBeton,p*.19), b=texture2D(uBeton,p*.037+.2), c=texture2D(uBeton,p*.011+.6), f=texture2D(uBlech,p*vec2(.10,.013)); vec2 kh=floor(vec2(p.x/3.9+.5,p.y/6.+.5)); float fu=max(fuge(p.x,3.9,.012),fuge(p.y,6.,.012)); float ton=.86+.28*zufall2(kh);
      vec3 k=vec3(.265,.25,.23)*(.56+.75*a.r)*ton*(.72+.52*b.g); float spur=exp(-pow((abs(p.x)-1.02)/.36,2.))+.7*exp(-pow((abs(p.x+5.2)-1.05)/.34,2.)); k*=1.-.34*spur*(.6+.6*f.r); k*=1.-.60*fu; float nass=smoothstep(.56,.66,b.g*.6+c.g*.52); k*=1.-.45*nass; rauhB=mix(.88,.34,nass);
      float schiene=linie(abs(p.x)-8.2,.075); float rinne=linie(abs(p.x)-8.2,.17); k=mix(k,vec3(.05),rinne); k=mix(k,vec3(.32,.30,.28),schiene); metallB=schiene*.7; rauhB=mix(rauhB,.35,schiene);
      float gelb=max(linie(abs(p.x)-6.9,.06),linie(p.x+10.6,.06)); gelb=max(gelb,linie(p.y-9.,.06)*step(abs(p.x+13.),2.4)); gelb*=smoothstep(.25,.42,a.r+.08); k=mix(k,vec3(.40,.29,.08),gelb*.75);
      float quer=step(.5,fract((p.x+p.y)/.9))*step(abs(p.x-90.),.9)*smoothstep(.22,.4,a.r); k=mix(k,vec3(.52,.36,.07),quer*.7); diffuseColor.rgb=k; vec2 gf=gefaelle(uBeton,p*.19,vec2(.0014),vec4(0.,0.,1.,0.)); relief=vec3(gf.x,0.,gf.y)*1.3*(1.-nass); }`}),{wirft:!1});o.position.set(Bp-50.2,0,94);let a=i.netz(new Ut(60,220).rotateX(-Math.PI/2),o.material,{wirft:!1});a.position.set(2.2-30.2,0,-116);let l=new Ut(2400,2400);l.rotateX(-Math.PI/2);let c=i.netz(l,Cp(i,{tief:"#17302f",rau:.3,ruhig:!0}),{wirft:!1,faengt:!1,immer:!0});c.position.y=-2.7;let u=fc(i,{x:0,z0:-9.7,z1:-2.2});u.rotation.y=Math.PI/2,u.position.set(0,0,-6),e.add(t,n,r,o,a,c,fc(i,{x:Bp,z0:-6,z1:60}),fc(i,{x:2.2,z0:-200,z1:-6}));let f=i.nebelbank({schritte:24}),h=f.uniforms;return{gruppe:e,raeume:[f],setze(d,p,m){let x=ot(2.74,3.02,d),g=ot(3.42,3.72,d),_=ot(2.68,2.92,d),T=.03*Math.sin(p*.8)+.02*Math.sin(p*.53+1),y=Si($t((d-3.42)/.3)),M=Y(ln+.06,5.3,x)+.35*ot(3,3.45,d)+3.2*g,b=.05*Math.sin(p*.6)+5.5*g,v=T,w={ort:[b,M,0],drehung:v,mass:.92};n.position.set(b,M+2*.92+.36,0),n.rotation.y=v,h.uBank.value.set(-3,Y(20,.6,_),Y(.12,.004,_),.03),h.uBankW.value.set(4,.5,.8,200);let I=M+.6,E=m?[.6,I+11.6,14.5]:[-.35,I+7.7,7.9],L=m?[.15,I+1.9,-.2]:[-.1,I-.15,-.35],D=1-ot(2.66,3,d);E[1]+=5*D,E[2]+=1.5*D;let R={ort:E,blick:L,fov:m?40:38,fokus:Math.hypot(E[0]-b,E[1]-M-1,E[2]-1),unschaerfe:.16,nebel:{farbe:"#ebe4dd",nah:Y(3,22,_),fern:Y(24,420,_**2)},himmel:{zenit:"#c4c6c6",glut:.9,wolken:.6},sonne:{richtung:[.62,.62,-.6],farbe:"#ffd6a8",staerke:Y(.8,3.1,_)},umgebung:.86,schatten:{mitte:[.5,3,-4],radius:21},ao:{radius:1.1,kraft:1},raum:_<.98?[f]:[],nahfern:[.3,2500],kiste:w};return y>0?i.mische(R,i.naht(w,m),y):R}}}var Bp,Gp=Et(()=>{Jt();si();ys();Op();Eo();Bp=9.7});function sy(i){let e=new Pt(33),t=9.4,n=(c,u,f,h,d=ry)=>{let p=Math.max(1,Math.round(Math.abs(u-c)/.3));e.haut((m,x)=>{let g=Math.floor(m/4),_=m%4,T=(g+[0,.62,.72,.9][_])/p;return[Y(c,u,Math.min(1,T)),Y(f,h,x),_===0||_===1?0:-.045]},p*4-1,1,{stoff:d,knick:20})},r=-14,s=-7.2,o=5.8;n(s,0,.45,t),n(r,s,o+.5,t),n(r-1.4,r,4.9,7.1),n(-62,r,.45,5),n(-62,r,7,t),e.box(Yi,s/2,.22,-.02,-s,.46,.2,.02).box(Yi,(r-62)/2,.22,-.02,62+r,.46,.2,.02);for(let c=0;c<26;c++)(c*2.4<7.1||c*2.4>14.2)&&e.box(["#5f5c57",.9,0],-c*2.4-.02,t/2,.012,.022,t-.4,.03);e.box(Vp,(-62+r)/2-.7,6,-.12,62+r-1.4,1.9,.05);for(let c=0;c<27;c++)e.box(Po,r-.9-c*1.85,6,-.05,.07,1.95,.14,.008);for(let c of[5.02,6.98])e.box(Po,(-62+r)/2-.4,c,-.02,62+r-.8,.09,.2,.01);e.box(Ts,(-62+r)/2-.4,4.96,.08,62+r-.8,.03,.26,.006);let a=s-r,l=(r+s)/2;for(let c of[r,s])e.box(Yi,c,o/2+.25,-.15,.5,o+.5,.75,.03);e.box(Yi,l,o+.28,-.15,a+.5,.56,.75,.03),e.box(Vp,l,o/2,-.42,a-.4,o,.03);for(let c=0;c<=6;c++)e.box(Po,Y(r+.28,s-.28,c/6),o/2,-.36,c%3?.07:.13,o,.12,.01);for(let c of[.12,1.1,2.05,3,3.95,4.9,5.7])e.box(Po,l,c,-.355,a-.4,.075,.1,.008);for(let c=0;c<6;c++)e.box(Nh,Y(r+.28,s-.28,(c+.5)/6),.6,-.39,(a-.6)/6-.08,.95,.03,.01);e.box(oy,Y(r,s,.55),1.15,-.27,.03,.4,.05,.01);for(let c of[r-.5,s+.5])e.rolle(["#a9802c",.5,0,Be.stahl],c,.55,.75,.09,1.1,"y",20),e.box(Nh,c,4,.12,.18,.34,.2,.03);for(let c of[-.5,-20,-34,-48]){e.rolle(Ts,c,t/2,.1,.06,t,"y",14);for(let u of[1.5,4,7])e.box(Ts,c,u,.06,.18,.05,.1,.006)}e.box(Ts,-30.4,t+.42,.75,63.6,.62,3.9,.03),e.box(Yi,-30.4,t+.06,.65,63.2,.12,3.5,.01),e.box(Po,-30.4,t+.76,.75,63.7,.06,4,.01);for(let c=0;c<16;c++)e.box(Yi,-c*4-.8,t-.12,.85,.2,.3,2.9,.02);return e.haut((c,u)=>{let h=Math.floor(c/4),d=c%4;return[d<2?0:-.045,Y(0,t,u),-Y(0,27,Math.min(1,(h+[0,.62,.72,.9][d])/90))]},359,1,{stoff:Yi,knick:20,um:!1}),e.box(Ts,1,t+.42,-13,2.4,.62,28,.03),i.netz(e.fertig(),i.stoff({farbe:`if(vStoff.z<.5&&vStoff.x>.8){ vec4 a=texture2D(uBeton,vLok.xy*vec2(.21,.17)), b=texture2D(uBeton,vLok.xy*.043+.3), l=texture2D(uSchaum,vec2(vLok.x*.5,vLok.y*.02)); float pl=zufall2(floor(vec2(vLok.x/2.4,(vLok.y-.45)/3.05))); diffuseColor.rgb*=(.80+.28*a.r)*(.86+.24*b.g)*(.93+.12*pl)*(1.-.14*l.a*smoothstep(3.,9.,vLok.y)); diffuseColor.rgb*=1.-.55*fuge(vLok.y-.45,3.05,.012); }
   if(vStoff.z>11.5&&vLok.z<-.05){ // Scheiben: Halle dahinter angedeutet, mit Versatz nach Blickwinkel
    vec3 v=normalize((inverse(mat3(modelMatrixB))*(vWelt-cameraPosition))); vec3 q=vLok+v*(6./max(-v.z,.15)); float r1=step(.5,fract(q.x*.31))*step(.4,fract(q.y*.42+.2*floor(q.x*.31))); float li=smoothstep(.12,.02,abs(fract(q.x*.13)-.5))*smoothstep(4.8,5.2,q.y); diffuseColor.rgb=mix(vec3(.050,.062,.066),vec3(.13,.118,.10)*(.6+.6*texture2D(uBeton,q.xy*.2).r),r1*.7)+li*.16; float fr=pow(1.-abs(v.z),3.); diffuseColor.rgb+=vec3(.02,.022,.024)*texture2D(uBlech,vLok.xy*.06).g; }`,kopf:"uniform mat4 modelMatrixB;",uniforms:{modelMatrixB:Hp}}))}function Wp(i){let e=new lt,t=sy(i),n=ri(5);t.position.set(7.4,0,-21),t.rotation.y=.5,t.updateMatrixWorld(),Hp.value=t.matrixWorld,e.add(t);let r=Math.cos(.5),s=Math.sin(.5),o=(p,m)=>[7.4+r*p+s*m,-21-s*p+r*m],a=new Ut(260,260);a.rotateX(-Math.PI/2),e.add(i.netz(a,i.stoff({ecken:!1,karte:!1,detail:!1,color:"#ffffff",farbe:`
    { vec2 p=vWelt.xz; p=mat2(${r.toFixed(5)},${s.toFixed(5)},${(-s).toFixed(5)},${r.toFixed(5)})*(p-vec2(7.4,-21.)); vec4 a=texture2D(uBeton,p*.23), b=texture2D(uBeton,p*.047+.2), c=texture2D(uBeton,p*.013+.6), f=texture2D(uSchaum,p*vec2(.06,.04)), d=texture2D(uBeton,p*.9); vec2 kh=floor(p/vec2(4.8,4.8)+.5); float fu=max(fuge(p.x+2.4,4.8,.008),fuge(p.y+2.4,4.8,.008)); float ton=.93+.14*zufall2(kh);
      vec3 k=vec3(.345,.335,.315)*(.44+.90*a.r)*ton*(.72+.52*b.g)*(.84+.30*d.r); k*=1.-.55*fu; float riss=smoothstep(.010,.0,abs(b.r+a.r*.10-.52))*smoothstep(.45,.6,c.g); k*=1.-.35*riss; k*=1.-.34*smoothstep(.50,.78,c.g*.7+a.r*.3); float reifen=smoothstep(.55,.9,f.a)*smoothstep(.5,.3,abs(p.x+10.)*.12); k*=1.-.16*reifen; diffuseColor.rgb=k; rauhB=.86-.10*b.g; vec2 gf=gefaelle(uBeton,p*.23,vec2(.0014),vec4(0.,0.,1.,0.)), gd=gefaelle(uBeton,p*.9,vec2(.0014),vec4(0.,0.,1.,0.)); relief=vec3(gf.x,0.,gf.y)*1.2+vec3(gd.x,0.,gd.y)*.5; }`}),{wirft:!1}));let l=new Pt(4),c=[],u=["#4c4632",.95,0,Be.beton];for(let[p,m,x,g]of[[-58,-16.5,1.2,4],[2.4,26,-4,-1]]){let _=[[p,x],[m,x],[m,g],[p,g]].map(([y,M])=>o(y,M));l.flaeche(u,[_[3][0],.09,_[3][1]],[_[2][0],.09,_[2][1]],[_[1][0],.09,_[1][1]],[_[0][0],.09,_[0][1]]);for(let[y,M]of[[0,1],[1,2],[2,3],[3,0]])l.strebe(Yi,[_[y][0],.06,_[y][1]],[_[M][0],.06,_[M][1]],.16,0,.2);let T=Math.round((m-p)*(g-x)*(i.klein?5:9));for(let y=0;y<T;y++){let[M,b]=o(Y(p+.2,m-.2,n()),Y(x+.2,g-.2,n()));c.push([M,.08,b,n()*6.28,0,0,.35+.45*n()+(n()>.93?.5:0)])}}for(let[p,m]of[o(-26,5.6),o(-46,5.6),o(15,1)])l.strebe(Ts,[p,0,m],[p,7.6,m],.13,14),l.box(Nh,p+.5,7.62,m,1.3,.07,.26,.02).box(Yi,p,.15,m,.5,.3,.5,.03);e.add(i.netz(l.fertig()),Ip(i,c));let f=(p,m)=>{let x=Math.hypot(p,m);return-2+ot(90,520,x)*120*Ao(p*.004+3,m*.004+1)},h=i.netz(As(90,26,(p,m)=>{let x=Y(-1.9,1.5,p/90),g=90*(1+m/26*7);return[Math.sin(x)*g,-Math.cos(x)*g]},f),Rr(i,{mass:.03,fern:!0}),{wirft:!1,faengt:!1}),d=[];e.add(h);for(let p=0;p<420;p++){let m=Y(-1.7,1.3,n()),x=95+190*n(),g=Math.sin(m)*x,_=-Math.cos(m)*x;Ao(g*.02,_*.02)<.42||d.push([g,f(g,_)-.4,_,9+8*n(),n()*6,!1])}return e.add(To(i,d,{schatten:!1})),{gruppe:e,setze(p,m,x){let g=Si($t((p-7.72)/.26)),_={ort:[0,1.5*(1-ot(7.74,7.99,p)),0],drehung:Y(-.02,-.66,ot(7.72,8,p)),mass:1},T=.03*Math.sin(m*.2),y=x?[-1.3+T,1.7,14.6]:[-1.95+T,1.5,7.7],b={ort:y,blick:x?[-.1,.75,0]:[-.98,1.42,0],fov:x?34:35,fokus:Math.hypot(y[0],y[2])-1.3,unschaerfe:.15,nebel:{farbe:"#e9dfd4",nah:14,fern:520},himmel:{zenit:"#ccd0d2",glut:.7,wolken:.7},sonne:{richtung:[-.74,.56,.42],farbe:"#ffe0c0",staerke:2.7},umgebung:.86,schatten:{mitte:[-3,1,-9],radius:24},ao:{radius:.8,kraft:1},nahfern:[.2,2500],kiste:_};return g<1?i.mische(i.naht(_,x),b,g):b}}}var ry,Yi,Nh,Po,Vp,Ts,oy,Hp,qp=Et(()=>{Jt();si();ys();_s();Eo();ry=["#c9c6bf",.88,0,0],Yi=["#cdc9c1",.85,0,Be.beton],Nh=["#2e3537",.5,.2,0],Po=["#3d4648",.45,.3,Be.stahl],Vp=["#161f22",.05,0,Be.glas],Ts=["#8b8f8d",.45,.4,Be.alu];oy=["#b9bcb9",.3,.9,Be.alu],Hp={value:null}});var Xp,$p=Et(()=>{Dh();Fp();Gp();qp();Xp=[{von:0,bis:1.62,baue:Lp},{von:1.62,bis:2.68,baue:Np},{von:2.68,bis:3.72,baue:kp},{von:7.72,bis:99,baue:Wp}]});function Yp(i){let e=new lt,t=R=>({value:R}),n={uLinie:t(new rt(-1,.012,.1,0)),uBild:t(new ke(1440,900)),uTiefL:t(i.licht("#3f8b90").clone()),uTiefD:t(i.licht("#08303c").clone()),uTauchZ:i.U.uZeit},r={name:"tauch",uniforms:n,kopf:fr+Zp,farbe:"bool nass=unterWasser(); if(nass&&vWelt.y>9.) discard; if(!nass&&uLinie.w>.5&&vWelt.y<-1.5) discard;",ende:`if(nass){ vec3 nW=inverseTransformDirection(normal,viewMatrix); float weit=length(vWelt-cameraPosition), kau=texture2D(uRausch,vWelt.xz*.09+vWelt.y*.05+uTauchZ*.02).a*texture2D(uRausch,vWelt.zx*.12-uTauchZ*.017).a; kau=smoothstep(.10,.0,kau); vec2 su=gl_FragCoord.xy/uBild; vec3 wf=wasserraum(su,uRausch);
      vec3 lichtU=uTiefL*(.42+.55*smoothstep(-.7,.5,nW.y)+1.25*smoothstep(-.15,.85,dot(nW,normalize(vec3(.72,.12,.66)))))*exp(min(vWelt.y,0.)*.085); vec3 k=diffuseColor.rgb*3.0*lichtU*(1.+.9*kau*smoothstep(-.35,.25,nW.y)*exp(vWelt.y*.16)); k+=uTiefL*.10*pow(1.-abs(dot(normal,normalize(vViewPosition))),3.); gl_FragColor.rgb=mix(wf,k,exp(-max(weit-72.,0.)*.0095)*(.95-.10*smoothstep(0.,-9.,vWelt.y))); }`},s=ic({B:i,tauch:r,offen:!0});e.add(s);let o={...i.U,...n,uNah:t(0),uSpiegelt:t(0)},a=R=>new At({vertexShader:cy,fragmentShader:uy(i),uniforms:{...o,uNah:t(R)}}),l=(()=>{let R=i.klein?130:200,C=i.klein?120:220,F=[],z=[];for(let k=0;k<=R;k++){let G=.6*Math.pow(10833.333333333334,k/R);for(let $=0;$<=C;$++){let K=($/C-.5)*bt*1.02;F.push(Math.sin(K)*G,0,-Math.cos(K)*G)}}for(let k=0;k<R;k++)for(let G=0;G<C;G++){let $=k*(C+1)+G,K=$+C+1;z.push($,$+1,K,K,$+1,K+1)}let O=new dt;return O.setAttribute("position",new Ze(new Float32Array(F),3)),O.setIndex(z),O})(),c=new ft(l,a(0)),u=new Ut(116,74,i.klein?150:260,i.klein?110:180);u.rotateX(-bt/2),u.translate(0,0,81);let f=new ft(u,a(1));for(let R of[c,f])R.frustumCulled=!1,e.add(R);i.kamera.layers.enable(1);for(let R of[c,f,s.userData.fern])R.layers.set(1);let h=(()=>{let R=[],C=[],F=[],z=qi(9),O=Array.from({length:40},()=>z()*6.28),k=(K,ce)=>{let ze=0;for(let Z=0;Z<9;Z++)ze+=Math.sin(K*(3.1+Z*2.7*(1+Z*.35))+O[Z+ce])/(1+Z*.95);return ze},G=(K,ce,ze,Z,ae)=>{let me=R.length/3,Le=(tt,_e)=>{let Re=Ot(_e),Qe=Math.min(1,(tt-ce)/.12,(ze-tt)/.12),Ve=Math.max(0,Qe)**.6,St=.5+.23*k(tt,ae);return Math.max(0,(St*Math.sin(Re*bt/2)**.8+.06*k(tt*5+Re*1.3,ae+3)*Re+.022*Math.sin(tt*420+Re*17)*Re)*Z*Ve)};for(let tt=0;tt<=260;tt++)for(let _e=0;_e<=12;_e++){let Re=we(ce,ze,tt/260),Qe=_e/12,Ve=K*(1+Qe*.35),St=Le(Re,Qe)-3;R.push(Math.sin(Re)*Ve,St,-Math.cos(Re)*Ve);let vt=.004,jt=(Le(Re+vt,Qe)-Le(Re-vt,Qe))/(2*vt*Ve),pt=(Le(Re,Qe+.04)-Le(Re,Qe-.04))/(.08*.35*K),en=new B(-jt*Math.cos(Re)-pt*Math.sin(Re),1,-jt*Math.sin(Re)+pt*Math.cos(Re)).normalize();C.push(en.x,en.y,en.z)}for(let tt=0;tt<260;tt++)for(let _e=0;_e<12;_e++){let Re=me+tt*13+_e,Qe=Re+12+1;F.push(Re,Qe,Re+1,Qe,Qe+1,Re+1)}};G(2600,-1.25,-.16,210,0),G(4300,-1.3,.05,300,5),G(3500,.2,1.3,250,9),G(5200,.02,1.35,420,13);let $=new dt;return $.setAttribute("position",new Ze(new Float32Array(R),3)),$.setAttribute("normal",new Ze(new Float32Array(C),3)),$.setIndex(F),new ft($,new At({side:It,uniforms:{...i.U,...n,uRausch:t(bo())},vertexShader:"varying vec3 vW,vN; void main(){ vN=normal; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`precision highp float; ${i.HIMMEL} ${fr} uniform sampler2D uRausch; varying vec3 vW,vN; void main(){ if(unterWasser()) discard; vec3 q=vW*.0045; float w=texture2D(uRausch,q.xz+q.y).g*.6+texture2D(uRausch,q.xz*3.1+q.y*2.).b*.4, f=texture2D(uRausch,q.xz*.22).r; vec3 N=normalize(vN+vec3(w-.5,0.,w-.5)*.7); vec3 c=mix(vec3(.050,.066,.046),vec3(.13,.125,.085),smoothstep(.42,.62,f))*(.55+.9*w); float li=max(dot(N,uSonne),0.); c=c*(himmel(vec3(0.,1.,0.))*.75+uGlut*li*2.4); vec3 hh=himmel(normalize(vW-cameraPosition)); c=mix(c,hh*vec3(.60,.70,.76),.42); c=mix(c,hh,clamp(dunst(cameraPosition,vW)*.74+.10*exp(-vW.y*.02),0.,1.)); c*=mix(vec3(.90,.975,1.03),vec3(1.),smoothstep(3200.,6500.,length(vW.xz))); c=mix(c,uSchleierF,uNebel.z); gl_FragColor=vec4(c,1.); }`}))})();h.frustumCulled=!1,h.position.z=60,e.add(h);let d=new ft(new Ut(2,1,1,1),new At({transparent:!0,depthWrite:!1,side:It,uniforms:{...i.U,uRausch:t(bo())},vertexShader:"varying vec3 d; void main(){ d=vec3(position.x*2.4,(position.y+.5)*1.35-.01,-1.); vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(d*100.,1.); gl_Position=p.xyww; }",fragmentShader:`precision highp float; ${i.HIMMEL} ${fr} uniform sampler2D uRausch,uSchaum; varying vec3 d; void main(){ if(unterWasser()) discard; vec3 r=normalize(d); vec2 q=vec2(d.x,d.y); vec2 w=vec2(q.x*.9+q.y*.5,q.y*3.2-q.x*.55); w+=.06*(texture2D(uRausch,q*.8).rg-.5); float z1=texture2D(uRausch,w*vec2(.16,.42)+uTauchZ*.0006).r*.6+texture2D(uRausch,w*vec2(.5,1.5)+.2).g*.28+texture2D(uRausch,w*vec2(1.6,4.)).b*.12; float schl=smoothstep(.42,.72,z1)*smoothstep(.10,.40,q.y);
      vec2 b=vec2(q.x*.55,q.y*2.6); float ba=texture2D(uRausch,b*vec2(.45,.8)+.37).r*.62+texture2D(uRausch,b*vec2(1.6,2.1)+.1).g*.38; float bank=smoothstep(.47,.66,ba+.10*smoothstep(.0,.6,abs(q.x)))*smoothstep(.02,.10,q.y)*smoothstep(.50,.22,q.y); float s=max(dot(r,uSonne),0.);
      vec3 h=himmel(r), hell=h*vec3(1.10,1.05,1.01)+uGlut*.10, dun=h*vec3(.80,.80,.83); float kante=smoothstep(.0,.05,texture2D(uRausch,b*vec2(.45,.8)+.37+vec2(0.,.035)).r-texture2D(uRausch,b*vec2(.45,.8)+.37).r+.02); vec3 cb=mix(hell,dun,kante*.75); float al=max(schl*.55,bank*.8); vec3 c=mix(hell,cb,step(schl*.55,bank*.8)); al*=smoothstep(2.4,1.7,abs(d.x)); gl_FragColor=vec4(mix(c,uSchleierF,uNebel.z),al); }`}));d.material.uniforms={...d.material.uniforms,...n},d.frustumCulled=!1,d.renderOrder=-4,e.add(d);let p=new Ut(2,2),m=(R,C,F,z={})=>{let O=new ft(p,new At({uniforms:{...i.U,...n,uRausch:t(bo())},vertexShader:`varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,${C},1.); }`,fragmentShader:`precision highp float; ${i.HIMMEL} ${fr} ${Zp} uniform sampler2D uRausch,uWasser,uSchaum; varying vec2 v; ${R}`,depthWrite:!1,...z}));return O.frustumCulled=!1,O.renderOrder=F,e.add(O),O},x=m("void main(){ vec2 s=gl_FragCoord.xy/uBild; if(!unterWasser()) discard; vec3 c=wasserraum(s,uRausch); c=mix(c,uSchleierF,uNebel.z); gl_FragColor=vec4(c,1.); }",".99999",-2),g=m(`uniform float uDeck; 
    float kamm(float a){ float t=uTauchZ; return .82+.20*sin(a*2.3+t*.55+.8)+.17*sin(a*5.1-t*.8+2.1)+.11*sin(a*9.7+t*1.2)+.06*sin(a*19.-t*1.7); }
    void main(){ vec2 s=gl_FragCoord.xy/uBild; float a=(s.x-.5)*uBild.x/uBild.y, o=linieBei(s.x), px=1./uBild.y; float d=uLinie.z*kamm(a), y=(s.y-o)/max(d,1e-4); float haut=smoothstep(-px*1.2,px*1.2,s.y-o), oben=1.-smoothstep(1.-.22-.0022/max(d,.004),1.+.10,y); float al=haut*oben;
      vec2 q=vec2(a*1.1,y*.42+a*.12); float n1=texture2D(uWasser,q*vec2(.22,.30)+vec2(uTauchZ*.008,uTauchZ*.013)).b, n2=texture2D(uWasser,q*vec2(.55,.62)+vec2(-uTauchZ*.016,.3)).b, n3=texture2D(uRausch,q*vec2(.9,.55)+uTauchZ*.01).r; float w=n1*1.2+n2*.55+n3*.45;
      float hell=smoothstep(.98,1.55,w+.40*y-.1), dunkel=smoothstep(1.05,.45,w+.10*y); vec3 him=himmel(normalize(vec3(a*.6,.22,-1.)))*vec3(.84,.92,.97); vec3 c=mix(vec3(.030,.052,.060),him*.42,hell); c=mix(c,vec3(.018,.036,.042),dunkel*.75); c+=him*.10*smoothstep(.65,1.05,y);
      c+=uGlut*smoothstep(.0,1.3,a)*.9*pow(clamp(hell,0.,1.),4.)*smoothstep(.2,.8,y);
      // Glanzlichter wie unscharfe Tropfen Sonne
      for(int i=0;i<7;i++){ float f=float(i); vec2 m=vec2(-.35+f*.19+.05*sin(f*7.+uTauchZ*.3),.30+.42*fract(f*.37+.1)); float ax=(a-m.x*1.1), ay=(y-m.y)*d; float R=(.010+.012*fract(f*.71))*(.7+.3*sin(uTauchZ*1.3+f*2.)); float kr=smoothstep(R,R*.45,length(vec2(ax*.8,ay))); c+=uGlut*kr*(.55+.5*fract(f*.53))*smoothstep(-.1,.75,m.x); }
      float menis=exp(-pow((s.y-o)/(px*3.2),2.)); float unten=smoothstep(0.,-px*26.,s.y-o)*0.; c=mix(c,him*.85,menis*.65); al=max(al,exp(-pow((s.y-o+px*1.5)/(px*2.),2.))*.75);
      float schatten=(1.-haut)*exp((s.y-o)/(px*16.))*.55; if(haut<.5&&menis<.2){ c=mix(uTiefL*1.25,him*.5,.25); al=schatten; }
      c=mix(c,uSchleierF,uNebel.z); gl_FragColor=vec4(c,al*uDeck); }`,"0.",60,{transparent:!0,depthTest:!1});g.material.uniforms.uDeck=t(0),g.material.uniforms.uWasser=i.U.uWasser;let _=(()=>{let R=i.klein?500:1100,C=qi(5),F=new Float32Array(R*3),z=new Float32Array(R*3);for(let G=0;G<R;G++){let $=G%5<3,K=C()>.5?1:-1;if($){let ce=Math.floor(C()*4);F[G*3]=K*([9.5,13.2,4.2,15.8][ce]+(C()-.5)*1.5*C()),F[G*3+2]=[84,76,96,66][ce]+(C()-.5)*2}else F[G*3]=(C()-.5)*46,F[G*3+2]=100+C()*90;F[G*3+1]=C(),z[G*3]=.6+C()*C()*2.6,z[G*3+1]=.5+C(),z[G*3+2]=C()*6.28}let O=new dt;O.setAttribute("position",new Ze(F,3)),O.setAttribute("wert",new Ze(z,3));let k=new os(O,new At({transparent:!0,depthWrite:!1,uniforms:{...i.U,...n},vertexShader:"attribute vec3 wert; uniform float uZeit; uniform vec2 uBild; varying float vA; void main(){ vec3 p=position; float y=fract(p.y+uZeit*.055*wert.y); p.x+=sin(uZeit*1.1*wert.y+wert.z)*.18; p.z+=cos(uZeit*.9+wert.z)*.18; p.y=-11.*(1.-y); vA=smoothstep(0.,.15,y)*smoothstep(1.,.93,y); vec4 q=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*q; gl_PointSize=clamp(wert.x*.042*projectionMatrix[1][1]*uBild.y/-q.z,1.4,13.); vA*=.62; }",fragmentShader:`precision highp float; ${fr} varying float vA; uniform vec4 uNebel; void main(){ if(!unterWasser()) discard; vec2 q=gl_PointCoord*2.-1.; float r=length(q); if(r>1.) discard; float ring=smoothstep(.45,.95,r)*smoothstep(1.,.86,r), gl=smoothstep(.45,.0,length(q-vec2(-.35,-.4))); gl_FragColor=vec4(uTiefL*1.5+vec3(.35)*gl,(ring*.75+gl*.8+.12)*vA*(1.-uNebel.z)); }`}));return k.frustumCulled=!1,k.renderOrder=40,e.add(k),k})(),T=(()=>{let R=i.klein?700:1500,C=qi(21),F=new Float32Array(R*3),z=new Float32Array(R*3);for(let G=0;G<R;G++)F[G*3]=C()>.5?1:-1,F[G*3+1]=C()**1.5,F[G*3+2]=C(),z[G*3]=.9+1*C(),z[G*3+1]=C(),z[G*3+2]=C();let O=new dt;O.setAttribute("position",new Ze(F,3)),O.setAttribute("wert",new Ze(z,3));let k=new os(O,new At({transparent:!0,depthWrite:!1,uniforms:{...i.U,...n},vertexShader:`${Fh} attribute vec3 wert; uniform vec2 uBild; varying float vA; void main(){ float t=fract(uZeit/wert.x+wert.y)*wert.x, s=1.+position.y*20.; vec2 a=vec2(position.x*(breite(91.-s)+.6+position.z*.9),91.-s); float hub=(3.2+4.6*wert.z)*exp(-s*.055); vec3 q=vec3(a.x+position.x*(1.2+3.2*wert.z)*t,bugberg(a)*.8+hub*t-4.6*t*t,a.y-4.5*t); vA=smoothstep(0.,.12,t)*(1.-smoothstep(wert.x*.7,wert.x,t)); vec4 v=viewMatrix*vec4(q,1.); gl_Position=projectionMatrix*v; gl_PointSize=clamp((.035+.05*wert.y*wert.y)*projectionMatrix[1][1]*uBild.y/-v.z,1.,9.); }`,fragmentShader:`precision highp float; ${i.HIMMEL} ${fr} varying float vA; void main(){ if(unterWasser()) discard; float r=length(gl_PointCoord*2.-1.); vec3 c=himmel(vec3(0.,.4,-1.))*.86+uGlut*.25; gl_FragColor=vec4(c,vA*.8*smoothstep(1.,.3,r)*(1.-uNebel.z)); }`}));return k.frustumCulled=!1,k.renderOrder=30,k.layers.set(1),e.add(k),k})(),y=i.raum({code:hy().replaceAll("SCHRITTE",i.klein?"24":"32"),uniforms:{...n,uWall:t(new rt(0,0,0,1))}}),M={farbe:"#ede2d7",nah:400,fern:9500},b={zenit:"#cdd2d3",glut:.8,wolken:0},v=nc[2]+bp.l/2-1.5,w=[0,nc[1]+.19,v+2.75],I=R=>R?{ort:[.8,6.4,236],blick:[.8,6.4,60],fov:35,versatz:[0,.18]}:{ort:[2.2,6.4,226],blick:[2.2,6.4,60],fov:21,versatz:[.075,.19]},E={nebel:M,himmel:b,sonne:{richtung:[.74,.34,.42],farbe:"#ffd7ab",staerke:2.5},schatten:{mitte:[0,12,72],radius:48},ao:{radius:1.6,kraft:1},umgebung:1,fokus:130,unschaerfe:0,nahfern:[.3,9e3]},L=(R,C)=>{let F=R.length-1,z=Ot(C)*F,O=Math.min(F-1,Math.floor(z)),k=z-O,G=Z=>R[Ot(Z,0,F)],[$,K,ce,ze]=[G(O-1),G(O),G(O+1),G(O+2)];return K.map((Z,ae)=>.5*(2*K[ae]+(ce[ae]-$[ae])*k+(2*$[ae]-5*K[ae]+4*ce[ae]-ze[ae])*k*k+(3*K[ae]-$[ae]-3*ce[ae]+ze[ae])*k**3))};function D(R,C,F){let z=R,O=i.gl.getDrawingBufferSize(n.uBild.value),k=I(F),G=et(3.85,4,z);s.position.y=.22*Math.sin(C*.55)*G,s.rotation.x=.0045*Math.sin(C*.62+1)*G,s.rotation.z=.005*Math.sin(C*.47)*G,s.userData.fern.castShadow=z<4,s.userData.tuer(1-et(3.86,3.98,z));let $=[0,w[1],we(w[2],v,et(3.725,3.8,z))],K;if(z<4){let _e=et(3.74,4,z),Re=i.naht({ort:w,drehung:0},F),Qe=[Re.ort,[-7,31,84],[-20,27,150],k.ort],Ve=[Re.blick,[0,28,57],[0,17,66],k.blick];K={...E,ort:L(Qe,_e),blick:L(Ve,_e),fov:we(30,k.fov,et(.5,1,_e)),versatz:k.versatz.map(St=>St*et(.6,1,_e)),kiste:{ort:$,drehung:0,sichtbar:z<3.985}},K=i.mische({...Re,kiste:K.kiste},K,et(3.72,3.84,z)),z>3.84&&(K.nebel=M)}else{let _e=et(4.45,5,z),Re=F?{ort:[.8,.34,212],blick:[.8,.34,60],fov:38,versatz:[0,.16]}:{ort:[-1.6,.34,206],blick:[-1.6,.34,60],fov:23,versatz:[.05,.02]},Qe=et(5.45,5.64,z),Ve=Math.exp(we(Math.log(k.ort[1]),Math.log(Re.ort[1]),_e))+Qe*1.2;K={...E,...i.mische({ort:k.ort,blick:k.blick,fov:k.fov,versatz:k.versatz},Re,_e)},K.ort[1]=Ve,K.blick[1]=Ve}let ce=K.ort[1],ze=.05*Math.sin(C*.8)+.03*Math.sin(C*1.37+1),Z=z>=4.45,ae=1/Math.tan(K.fov*bt/360),Fe=Z?we(-.24,F?.37:.53,et(4.8,5,z)):-3,me=Z&&Fe>-.2;n.uLinie.value.set(Fe+ze*.12,F?.008:.012,(F?.075:.105)*et(4.8,5,z),me?1:0),x.visible=_.visible=me,T.visible=z>3.86&&z<5.5,g.visible=me,g.material.uniforms.uDeck.value=1,c.position.set(K.ort[0],0,K.ort[2]);let Le=Ot((z-5.43)/.21);y.uniforms.uWall.value.set(we(-6.2,4.6,Le),Le>0?.62:0,0,et(3.9,4,z));let tt=z>3.84&&z<4.93;for(let _e of[c,f])_e.material.uniforms.uSpiegelt.value=tt?1:0;return z>=4&&(K.kiste=null,K.schleier=et(5.595,5.64,z),z>4.45&&(K.ao={radius:1.6,kraft:1-.75*et(4.8,5,z)},K.sonne={...E.sonne,richtung:[.74,we(.34,.3,et(4.5,5,z)),.42]})),K.spiegel=tt?0:null,K.raum=[y],K}return{gruppe:e,raeume:[y],spiegelt:!0,setze:D}}var dc,Fh,cy,uy,hy,fr,Zp,Kp=Et(()=>{Jt();bs();xh();dc=7.5,Fh=`
uniform float uZeit;
// D\xFCnung: vier Wellenz\xFCge, nach vorn etwas spitzer. p in Metern, l\xE4uft dem Schiff entgegen
const vec4 Z1=vec4(.62,.78,31.,.30), Z2=vec4(-.45,.89,19.,.20), Z3=vec4(.93,.36,11.5,.13), Z4=vec4(-.80,.60,7.3,.075);
void zug(vec4 z,vec2 p,float fein,inout vec3 o,inout vec2 g){ float k=6.2831853/z.z, w=sqrt(9.81*k)*uZeit, f=k*dot(z.xy,p)+w, a=z.w*smoothstep(fein*2.2,fein*5.,z.z*2.); float s=sin(f), c=cos(f); o+=vec3(-z.xy.x*c*a*.8,a*s,-z.xy.y*c*a*.8); g+=z.xy*k*a*c; }
float breite(float z){ float t=clamp((91.-z)/74.,0.,1.); return 16.1*(1.-pow(1.-t,1.85)); }
// Lage zum Rumpf an der Wasserlinie: x = Abstand zur Bordwand, y = Weg hinter dem Steven
vec2 lage(vec2 p){ float s=91.-p.y; float d=s>0.?(abs(p.x)-breite(p.y))*mix(.80,1.,smoothstep(0.,60.,s)):length(vec2(p.x,p.y-91.)); return vec2(d,s); }
// Bugwelle: Wasserberg am Steven, davon laufen zwei K\xE4mme schr\xE4g nach au\xDFen
float bugberg(vec2 p){ vec2 l=lage(p); float s=l.y, d=max(l.x,0.); float vor=smoothstep(-5.,1.5,s); float berg=2.5*exp(-d/(1.7+.06*max(s,0.)))*vor*(.35+.65*exp(-max(s-2.,0.)/17.));
  float m=.9+.27*max(s,0.)+.0010*s*s, w=1.0+.055*max(s,0.); float q=(d-m)/w; float kamm=1.15*exp(-q*q*(q>0.?1.7:.55))*smoothstep(-1.,5.,s)*exp(-max(s,0.)/52.); float tal=-.45*exp(-pow((d-m*.42)/(w*1.1),2.))*smoothstep(4.,14.,s)*exp(-max(s,0.)/60.); return berg+kamm+tal; }
float schaumkraft(vec2 p){ vec2 l=lage(p); float s=l.y, d=max(l.x,0.); float m=.9+.27*max(s,0.)+.0010*s*s, w=1.0+.055*max(s,0.), q=(d-m)/w; float kamm=(q>0.?exp(-q*q*3.2):exp(-q*q*.16))*smoothstep(-1.6,2.5,s)*exp(-max(s,0.)/58.); float wand=exp(-d/(1.1+.022*max(s,0.)))*smoothstep(-2.6,.6,s)*(.45+.55*exp(-max(s,0.)/30.)); return clamp(max(kamm*1.05,wand*1.15),0.,1.); }
`,cy=`
${Fh} uniform float uNah; uniform sampler2D uSchaum; varying vec3 vW; varying vec2 vP, vG; varying float vS, vB;
void main(){
  vec3 w=(modelMatrix*vec4(position,1.)).xyz; vec2 p=w.xz; float r=distance(p,cameraPosition.xz), fein=uNah>.5?.35:max(.6,r*.03); vec2 q=p+vec2(0.,${dc.toFixed(1)}*uZeit); vec3 o=vec3(0.); vec2 g=vec2(0.);
  zug(Z1,q,fein,o,g); zug(Z2,q,fein,o,g); zug(Z3,q,fein,o,g); zug(Z4,q,fein,o,g); float stille=1.-.55*exp(-max(lage(p).x,0.)/5.)*step(p.y,95.); o*=stille; g*=stille;
  float b=bugberg(p), e=.35, S=schaumkraft(p); vec2 gb=vec2(bugberg(p+vec2(e,0.))-b,bugberg(p+vec2(0.,e))-b)/e; float kr=0.;
  if(S>.02){ float s=91.-p.y; vec2 u=vec2(p.x-sign(p.x)*.3*uZeit*2.,p.y+${dc.toFixed(1)}*uZeit); kr=(textureLod(uSchaum,u*.052,1.).r*.55+textureLod(uSchaum,u*.021+.3,1.).b*.9-.55)*S*1.1; }
  w+=o+vec3(0.,b+kr,0.); vW=w; vP=q; vG=g+gb; vS=S; vB=b; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
}`,uy=i=>`
precision highp float; ${i.HIMMEL} ${fr} uniform sampler2D uWasser,uSchaum,uSpiegel; uniform mat4 uSpiegelM; uniform float uNah,uSpiegelt; varying vec3 vW; varying vec2 vP,vG; varying float vS,vB;
float wurf(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
void main(){
  if(unterWasser()) discard; if(uNah<.5&&abs(vW.x)<58.&&vW.z>44.&&vW.z<118.) discard;
  vec3 a=cameraPosition-vW; float weit=length(a); vec3 V=a/weit; vec2 q=vP;
  // Kr\xE4uselung in f\xFCnf Gr\xF6\xDFen, jede l\xE4uft f\xFCr sich
  vec2 n=(texture2D(uWasser,q/43.+vec2(.010,.022)*uZeit).rg*.050+texture2D(uWasser,q.yx/17.3+vec2(-.03,.041)*uZeit).gr*.046+texture2D(uWasser,q/6.1+vec2(.055,-.07)*uZeit).rg*.040+texture2D(uWasser,q.yx/2.3+vec2(.11,.09)*uZeit).gr*.040), n2=texture2D(uWasser,q/.83+vec2(-.13,.21)*uZeit).rg*.034;
  float boe=texture2D(uSchaum,q/310.).b; n=(n+n2)*(.40+1.05*boe); vec2 g=vG+n*1.5; vec3 N=normalize(vec3(-g.x,1.,-g.y)), Nw=normalize(vec3(-vG.x-n.x*.7,1.,-vG.y-n.y*.7)); float rau=clamp(weit/1100.,0.,1.);
  // Fresnel \xFCber die Streuung der Kr\xE4usel gemittelt, sonst zerf\xE4llt das Wasser in Wei\xDF und Petrol
  float vn=clamp(dot(V,Nw),.015,1.), si=.20+.10*rau; float F=.02+.98*pow(1.-vn,5.*exp(-2.69*si))/(1.+22.7*pow(si,1.5)); F*=.86+.55*pow(1.-max(dot(V,N),0.),4.)-.22;
  vec3 R=reflect(-V,N); R.y=abs(R.y)+.05+.12*rau; R=normalize(R); vec3 sp=mix(himmel(R),himmel(normalize(vec3(R.x,.05,R.z))),.55)*mix(vec3(.53,.66,.75),vec3(.68,.79,.87),rau);
  if(uSpiegelt>.5){ vec4 pr=uSpiegelM*vec4(vW.x,0.,vW.z,1.); vec2 u=pr.xy/pr.w+vec2(g.x*.10,-abs(g.y)*.10-g.y*.05)*min(1.,26./weit+.18); vec2 rnd=smoothstep(vec2(0.),vec2(.04),u)*smoothstep(vec2(1.),vec2(.96),u); vec3 s2=textureLod(uSpiegel,u,2.2).rgb*.6+textureLod(uSpiegel,u+vec2(0.,.012),3.6).rgb*.4; s2*=mix(vec3(.55,.68,.77),vec3(.68,.79,.87),rau); sp=mix(sp,s2,rnd.x*rnd.y*.92*smoothstep(46.,19.,abs(vW.x))); }
  float kamm=smoothstep(-.3,.9,vW.y-vB*.4); vec3 tiefe=mix(vec3(.022,.036,.044),vec3(.046,.082,.090),clamp(kamm*.7+.25*boe,0.,1.)); float durch=pow(max(dot(-V.xz,normalize(uSonne.xz)),0.),2.); tiefe+=vec3(.022,.046,.044)*kamm*(.3+.7*durch)*max(uSonne.y+.3,0.);
  vec3 c=mix(tiefe,sp,F);
  float gl=pow(max(dot(normalize(V+uSonne),N),0.),mix(520.,90.,rau)); c+=uGlut*gl*mix(.6,.9,rau)*(1.-smoothstep(1500.,3500.,weit));
  // Schaum: Netz und Blasen auf dem Wasser, dichter Kamm an der Bugwelle
  float s=91.-vW.z; vec2 u=vec2(vW.x-sign(vW.x)*.6*uZeit,vW.z+${dc.toFixed(1)}*uZeit); vec4 t1=texture2D(uSchaum,u*.052), t2=texture2D(uSchaum,u*.17+.3), t3=texture2D(uSchaum,u*.021+.3); float netz=t1.r*.55+t2.r*.40+t2.g*.22;
  float k=vS*(.62+.75*t3.b+.25*t1.b); float schaum=smoothstep(.70-.95*k,1.10-.75*k,netz+.18*k)*smoothstep(.02,.12,vS); schaum=max(schaum,smoothstep(.62,.95,vS*(.7+.5*netz)));
  if(schaum>.003){ vec2 e=vec2(.006,0.); vec2 gs=vec2(texture2D(uSchaum,u*.17+.3+e.xy).r-t2.r,texture2D(uSchaum,u*.17+.3+e.yx).r-t2.r)*1.2+vec2(texture2D(uSchaum,u*.052+e.xy).r-t1.r,texture2D(uSchaum,u*.052+e.yx).r-t1.r)*1.6; vec3 Ns=normalize(vec3(-vG.x*.8-gs.x,1.,-vG.y*.8-gs.y)); float li=max(dot(Ns,uSonne),0.); vec3 sc=himmel(normalize(Ns+vec3(0.,.4,0.)))*.66+uGlut*li*.62; sc*=mix(.72,1.05,smoothstep(.2,.9,netz)); c=mix(c,sc,schaum*.96); }
  c=nebeln(c,cameraPosition,vW,1.); gl_FragColor=vec4(c,1.);
}`,hy=()=>`
${fr} ${Fh.replace("uniform float uZeit;","")} uniform vec4 uWall; // H\xF6he der Gischtwand vor der Linse, Dichte, \u2013, Bugst\xE4rke
float korn=0.;
float bug(vec3 p,bool grob){ vec2 l=lage(p.xz); float s=l.y,d=max(l.x,0.); if(s<-5.||s>46.||d>16.) return 0.; float b=bugberg(p.xz), S=schaumkraft(p.xz); float h=p.y-b-.10; if(S<.03||h>.8+3.4*exp(-abs(s-4.)/8.)||h<-.8) return 0.; if(grob) return S*exp(-max(h,0.)*.9)*.8;
  vec3 q=vec3(p.x-sign(p.x)*2.6*uZeit,p.y*.9-1.1*uZeit,p.z+5.5*uZeit); vec4 n=texture(uKorn,q*.15), v=texture(uKorn,vec3(p.x*.03,.2,(p.z+${dc.toFixed(1)}*uZeit)*.03)); float hoch=(.25+1.9*exp(-abs(s-4.)/8.)*(.35+1.3*v.a)+.6*S)*(.35+.9*n.a+.45*n.r); if(h>hoch) return 0.; vec4 f=texture(uKorn,q*.47+.4); float o=1.-smoothstep(0.,hoch,h); float x=S*o*smoothstep(-.8,.1,h); vec4 k=texture(uKorn,q*1.25+.7); korn=clamp(n.g*.42+f.g*.45+k.g*.38-.12+.30*(h/hoch),0.,1.); return smoothstep(.44,.66,x*(.10+.55*f.g+.42*f.b+.42*n.g+.55*k.g)); }
vec4 strahl(vec3 ro,vec3 rd,float ende,float wurf,out float weit){ weit=0.; vec3 f=vec3(0.); float a=0.,sw=0.; bool nass=uLinie.w>.5&&v.y<linieBei(v.x)+uLinie.z*.95;
  if(uWall.w>0.&&!nass){ vec3 A=vec3(-26.,-.8,48.), E=vec3(26.,6.0,96.5), t0=(A-ro)/rd, t1=(E-ro)/rd, mi=min(t0,t1), ma=max(t0,t1); float vo=max(max(mi.x,mi.y),max(mi.z,0.)), h=min(min(ma.x,ma.y),min(ma.z,ende)); if(h>vo){ float dt=(h-vo)/float(SCHRITTE); dt=max(dt,.22); float t=vo+dt*wurf; for(int i=0;i<SCHRITTE;i++){ if(t>h||a>.97) break; vec3 p=ro+rd*t; float d=bug(p,false); if(d>.01){ float da=(1.-exp(-d*dt*2.6))*smoothstep(0.,.5,ende-t+.15)*uWall.w; float ko=korn, sch=bug(p+uSonne*.7,true); vec3 c=himmel(vec3(rd.x,.5,rd.z))*vec3(.93,.97,1.)*(.26+.50*ko)+uGlut*.85*ko*exp(-sch*1.5); c=mix(c,himmel(rd),dunst(ro,p)); f+=(1.-a)*da*c; sw+=(1.-a)*da*t; a+=(1.-a)*da; } t+=dt; } } }
  if(uWall.y>0.){ // Wand aus Gischt, steigt vor der Kamera hoch und wird zur Wolke
    float A2=a; vec3 F2=vec3(0.); float a2=0.; for(int i=0;i<14;i++){ float t=1.2+(float(i)+wurf)*1.1; vec3 p=ro+rd*t, q=vec3(p.x,p.y-uZeit*.8-uWall.x*.6,p.z); vec4 n=texture(uKorn,q*.055), g=texture(uKorn,q*.16+.3); float o=uWall.x+(n.a-.5)*5.+(n.r-.4)*2.4-(p.y-ro.y); float d=smoothstep(0.,1.6,o-(1.-g.g)*1.1)*(.35+.9*g.g*n.a+.45*g.b); float da=1.-exp(-d*uWall.y*1.1); vec4 l=texture(uKorn,(q+uSonne*1.6)*.055); float hl=clamp(.55+(n.a-l.a)*3.6+(n.r-l.r)*1.0+(g.g-.5)*.8,0.,1.); vec3 c=himmel(vec3(rd.x,.35,rd.z))*mix(.62,1.04,hl)+uGlut*.14*hl; F2+=(1.-a2)*da*c; a2+=(1.-a2)*da; } f=F2+(1.-a2)*f; a=a2+(1.-a2)*a; sw=mix(sw,6.*a,a2); }
  weit=a>0.?sw/a:0.; return vec4(f,a); }`,fr=`
uniform vec4 uLinie; uniform vec2 uBild; uniform vec3 uTiefL,uTiefD; uniform float uTauchZ; // Linie: H\xF6he im Bild, Wellenh\xF6he, Banddicke, an
float linieBei(float x){ float a=(x-.5)*uBild.x/uBild.y; float t=uTauchZ; return uLinie.x+uLinie.y*(.55*sin(a*3.1+t*.9)+.32*sin(a*7.3-t*1.4+1.7)+.20*sin(a*13.1+t*1.9+.6)+.10*sin(a*27.-t*2.3)); }
bool unterWasser(){ return uLinie.w>.5&&gl_FragCoord.y/uBild.y<linieBei(gl_FragCoord.x/uBild.x); }
`,Zp=`
vec3 wasserraum(vec2 s,sampler2D r){ float o=linieBei(s.x), t=clamp((o-s.y)/.62,0.,1.); vec3 c=mix(uTiefL,uTiefD,pow(t,.62)); float a=(s.x-.5)*uBild.x/uBild.y; vec2 q=vec2(a-.55,s.y-1.75); float w=atan(q.x,-q.y); float st=texture2D(r,vec2(w*1.15+uTauchZ*.006,.13+uTauchZ*.004)).r*texture2D(r,vec2(w*2.9-uTauchZ*.010,.61)).g; st=smoothstep(.16,.46,st); c+=uTiefL*st*.95*exp(-t*2.3)*smoothstep(-.9,.9,a); c*=.90+.22*texture2D(r,s*vec2(.6,.4)).r; c*=1.-.22*a*a; return c; }`});function Jp(){let i=new Qt,e=Ri.bis-Ri.von,t=(Ri.von+Ri.bis)/2,n=qi(3);i.box(["#3d4447",.7,.2,4],0,-.24,t,3.72,.1,e);for(let s of[-1.32,-.44,.44,1.32])for(let o of[-.405,.405])i.box(Lo,s+o,-.1,t,.035,.17,e,.008);let r=Math.floor(e/.235);for(let s of[-1.32,-.44,.44,1.32])for(let o=0;o<r;o++){let a=Ri.von+.1+o*.235;i.rein(fy(.062,.73,a>31.5?20:12),[n()>.12?"#bdc0be":"#a9aba8",.2+.14*n(),.95,5],s,-.066,a),a>29&&(i.rolle(Uh,s-.38,-.066,a,.026,.05,"x",8),i.rolle(Uh,s+.38,-.066,a,.026,.05,"x",8))}return i.spiegel(()=>{i.box(Lo,1.9,-.05,t,.1,.34,e,.012);for(let s=0;s<6;s++){let o=Ri.von+1.4+s*2.32;i.box(["#b4b8b6",.4,.55,5],1.93,.17,o,.2,.26,2.05,.03),i.box(["#8c9293",.45,.5,5],1.815,.17,o,.035,.1,1.9,.01);for(let a of[-.8,0,.8])i.rolle(Uh,1.805,.1,o+a,.045,.05,"x",12),i.rolle(["#d5d8d6",.3,.8,0],1.93,.305,o+a,.022,.02,"y",6)}i.box(["#6f7678",.55,.4,4],2.42,-.16,t,.8,.06,e,.01),i.box(pc,2.84,-.24,t,.08,.34,e,.015);for(let s=0;s<=5;s++){let o=Ri.von+1+s*2.55;i.strebe(Lo,[2.8,-.1,o],[2.8,1,o],.045,8)}for(let s of[.5,1])i.strebe(Lo,[2.8,s,Ri.von+1],[2.8,s,Ri.von+13.75],.045,8);i.box(Lo,2.8,0,t+.3,.02,.14,e-1.2);for(let[s,o]of[[28.6,37.6],[37.6,28.6]])i.strebe(pc,[1.45,-3.55,s],[1.45,-.42,o],.24);i.box(pc,1.5,-3.6,33.2,.3,.34,11,.03);for(let s of[29.4,36.6])i.dreh(["#1f2122",.9,0,0],[[.28,-.17],[.5,-.17],[.54,-.1],[.54,.1],[.5,.17],[.28,.17]],1.95,-3.76,s,"x",24)}),i.box(pc,0,-.42,t,3.6,.26,e-.4,.02),i.rolle(["#55595a",.8,0,0],0,-.09,Ri.von-.06,.09,3.7,"x",14),i.fertig()}function fy(i,e,t){let n=new ti(i,i,e,t);return n.rotateZ(Math.PI/2),n}function Qp(){let i=new Qt,e=["#b9bcba",.36,.75,5];i.box(e,0,.055,0,3.18,.05,2.6,.012),i.spiegel(()=>{i.box(e,1.55,.06,0,.09,.085,2.6,.015);for(let t=-4;t<=4;t++)i.box(["#6d7375",.45,.7,0],1.55,.106,t*.28,.04,.012,.12)});for(let t of[-1.27,1.27]){i.box(e,0,.06,t,3.18,.085,.09,.015);for(let n=-5;n<=5;n++)i.box(["#6d7375",.45,.7,0],n*.28,.106,t,.12,.012,.04)}return i.fertig()}function jp(){let i=new Qt,e=["#c9c6bf",.8,0,4];for(let[t,n,r,s,o]of[[-150,-190,110,24,60],[-20,-260,90,20,60],[135,-210,130,27,70]]){i.box(e,t,s/2,n,r,s,o),i.box(["#9aa09f",.7,.1,0],t,s+.8,n,r+2,1.6,o+2);let a=Math.floor(r/9);for(let l=0;l<a;l++)i.box(["#8a9192",.6,.1,0],t-r/2+6+l*9,s*.36,n+o/2+.2,7.4,s*.7,.4)}for(let t of[-85,78])i.strebe(["#8c9293",.6,.2,0],[t,0,-120],[t,28,-120],.55,8),i.box(["#8c9293",.6,.2,0],t,28,-120,5,.7,.6);return i.fertig()}var Lo,pc,Uh,Ri,e0=Et(()=>{Jt();bs();Lo=["#9da2a1",.42,.65,5],pc=["#0f5e6b",.45,.1,4],Uh=["#2a3033",.7,.2,0],Ri={von:26.95,bis:41,breit:4}});function t0(i){let e=new lt,t=new lt,n=i.anschliessen(Xi({})),r=M=>({value:M}),s=(M,b=t)=>{let v=new ft(M,n);return v.castShadow=v.receiveShadow=!0,b.add(v),v},o=r(new Oe),a=ac({B:i,gegen:o});e.add(a,t);let l=new Ut(1,1,60,60);l.rotateX(-Math.PI/2);{let M=l.attributes.position;for(let b=0;b<M.count;b++){let v=M.getX(b)*2,w=M.getZ(b)*2;M.setXYZ(b,Math.sign(v)*Math.abs(v)**3*1600,0,Math.sign(w)*Math.abs(w)**3*1600)}l.setAttribute("position",new Ze(M.array,3))}t.add(i.netz(l,$l(i),{wirft:!1,immer:!0}));let c=s(Jp()),u=s(Qp());s(jp()),c.position.y=ht.boden+.13;let f=ht.boden+.13,h=r(new rt(0,-20,14,.05)),d=r(new rt),p=i.raum({code:dy(i.klein?44:56,i.klein?1:2),uniforms:{uForm:h,uZug:d}}),m=M=>M?{ort:[1.6,7.6,104],blick:[.4,7.2,0],fov:60,versatz:[0,.1]}:{ort:[1.6,7.4,74],blick:[.3,7.6,0],fov:39.5,versatz:[.03,0]},x=M=>M?{ort:[2.2,6.2,52],blick:[.2,5.9,20],fov:52,versatz:[0,.08]}:{ort:[3.2,5.8,49],blick:[.3,6,20],fov:34,versatz:[.03,0]},g=M=>M?{ort:[.55,f+1.75,38.9],blick:[0,f+1.18,27],fov:50,versatz:[0,.18]}:{ort:[.75,f+1.36,35.9],blick:[.06,f+1.02,27],fov:37,versatz:[.04,0]},_={nebel:{farbe:"#f0e4d8",nah:120,fern:900},himmel:{zenit:"#dcd8d3",glut:.9,wolken:0},sonne:{richtung:[.74,.5,.3],farbe:"#ffdcb4",staerke:2.6},umgebung:.5,schatten:{mitte:[0,6,4],radius:36},ao:{radius:1.4,kraft:1},nahfern:[.3,3e3],fokus:60,unschaerfe:0},T={nebel:{farbe:"#eae1d9",nah:45,fern:420},himmel:{zenit:"#d9d8d5",glut:.9,wolken:.5},sonne:{richtung:[-.7,.42,.55],farbe:"#ffd9ae",staerke:2.6},umgebung:.82,schatten:{mitte:[0,5,28],radius:13},ao:{radius:.7,kraft:1.1},nahfern:[.2,3e3],fokus:9.5,unschaerfe:.12};function y(M,b,v){let w=M>=6.71;a.userData.schaufeln(w?.3:b*5.5),a.userData.raeder(w),t.visible=w,p.uniforms.uZug.value.set(b*9,b*1.2,0,0);let I;if(w){a.position.set(0,0,0),a.rotation.set(0,0,0),a.userData.klappe(et(6.74,6.95,M));let E=et(6.72,7,M),L=et(7.45,7.72,M),D=g(v),R={...D,ort:[D.ort[0]+.5,D.ort[1]+1.1,D.ort[2]+9],blick:[D.blick[0],D.blick[1]+.4,D.blick[2]]},C=i.mische(R,D,E),F=we(we(21.6,25.9,et(6.8,7.05,M)),29.4,L)+.05*Math.sin(b*.25)*(1-L),z=[0,f+.11,F];if(u.position.set(0,f,F),I={...T,...C,kiste:{ort:z,drehung:0},spiegel:0,schleier:1-et(6.71,6.84,M)},h.value.set(0,0,0,0),I.tor={ecke:[-2.35,ht.boden,ws.vorn+.05],breite:[4.7,0,0],hoehe:[0,3.1,0],nach:[0,0,1],innen:[[-3.2,ht.boden-.15,ws.hinten-.1],[3.2,7.44,ws.vorn+.02]],licht:"#e9e4de",staerke:.21},M>7.45){let O=i.naht({ort:z,drehung:0},v);C=i.mische(I,O,et(7.47,7.72,M));let k=I.tor;I={...C,kiste:I.kiste,tor:M<7.7?k:null,spiegel:M<7.7?0:null,schleier:et(7.56,7.72,M),raum:null}}}else{let E=1-et(5.66,6,M),L=et(6.45,6.71,M);a.position.set(.7*Math.sin(b*.31)*(1-L),we(0,-16,E)+.5*Math.sin(b*.42),-70*E+1.2*Math.sin(b*.27)),a.rotation.set(-.02-.05*E,.012*Math.sin(b*.23),.02*Math.sin(b*.36)),a.userData.klappe(0),I={..._,...i.mische(m(v),x(v),L)},I.schatten={mitte:[a.position.x,a.position.y+6,a.position.z+4],radius:36},h.value.set(.8*(1-et(5.64,5.9,M))**2+.9*et(6.55,6.71,M),we(-22,60,Math.max(E,et(6.5,6.71,M))),14,.17),I.schleier=Math.max(1-et(5.64,5.7,M),et(6.64,6.71,M)),I.raum=[p]}return o.value.setScalar(w?.18:.1),I}return{gruppe:e,raeume:[p],spiegelt:!0,setze:y}}var dy,n0=Et(()=>{Jt();bs();Eh();e0();_s();dy=(i,e)=>`
uniform vec4 uForm; uniform vec4 uZug;
float feld(vec3 p,float fein){ vec3 q=p; q.z+=uZug.x; q.x+=uZug.y; vec4 g=texture(uKorn,q/vec3(430.,330.,430.)+vec3(.13,.42,.07)), m=texture(uKorn,q/171.+.37); float hoch=(p.y+uForm.z)/62.; float seite=smoothstep(8.,95.,abs(p.x-6.));
  float c=.33-.56*hoch+.52*seite-.16*max(hoch,0.)*hoch; float frei=1.-smoothstep(.55,1.55,length(vec2(p.x/40.,(p.y-7.)/17.))); c-=2.6*frei*smoothstep(uForm.y-55.,uForm.y+10.,p.z); c+=uForm.x*2.2;
  float f=g.r*.62+g.a*.55+m.r*.36+m.a*.20-.92+c; if(f<-.30) return 0.; if(fein>.5){ vec4 k=texture(uKorn,q/61.+.6); f-=(1.-k.r)*.36+(1.-k.g)*.17; if(fein>1.5) f-=(1.-texture(uKorn,q/27.+.2).g)*.17; } else f-=.24; return smoothstep(.0,.13,f); }
vec4 strahl(vec3 ro,vec3 rd,float ende,float wurf,out float weit){ weit=0.; float a=0.,s=0.; vec3 F=vec3(0.); float T0=4., T1=min(ende,560.); float cs=dot(rd,uSonne), hg=.55+.75*pow(max(cs,0.),6.); vec3 oben=himmel(vec3(rd.x*.3,.8,-.5)), rand=himmel(rd);
  for(int i=0;i<${i};i++){ float k0=(float(i)+.2+wurf*.6)/${i}., k=k0*k0*.8+k0*.2; float dk=(2.*k0*.8+.2)/${i}.; float t=T0+(560.-T0)*k; if(t>T1||a>.985) break; float dt=560.*dk; vec3 p=ro+rd*t; float d=feld(p,t<260.?2.:1.); if(d<.004) continue; float da=1.-exp(-d*dt*uForm.w); da*=smoothstep(0.,3.,ende-t+.5);
    float tau=0.; ${e>1?"tau+=feld(p+uSonne*9.,1.)*13.+feld(p+uSonne*30.,0.)*26.;":"tau+=feld(p+uSonne*16.,0.)*32.;"} float li=exp(-tau*.085)*.82+exp(-tau*.018)*.18; if(uForm.x>.01){ vec3 q=p; q.z+=uZug.x; q.x+=uZug.y; vec4 w=texture(uKorn,q/210.+.21), w2=texture(uKorn,q/70.+.5); li=mix(li,.34+.62*smoothstep(.30,.72,w.r*.62+w2.g*.38),clamp(uForm.x*2.4,0.,1.)*.85); } float pulver=1.-.38*exp(-d*3.2); float boden=clamp(.5+.5*(p.y+46.)/70.,0.,1.);
    vec3 c=oben*mix(vec3(.245,.255,.275),vec3(.42,.425,.445),boden)+uGlut*vec3(.98,1.,1.02)*li*pulver*(.98+hg*.55); c=mix(c,rand,clamp(dunst(ro,p)*.62,0.,1.)); F+=(1.-a)*da*c; s+=(1.-a)*da*t; a+=(1.-a)*da; }
  weit=a>0.?s/a:0.; return vec4(F,a); }`});var i0,r0=Et(()=>{Kp();n0();i0=[{von:3.72,bis:5.64,baue:Yp},{von:5.64,bis:7.72,baue:t0}]});function s0(i,{ruhig:e=!1,stand:t=0,klein:n=Math.min(innerWidth,innerHeight)<600}={}){let r=tp(i,{ruhig:e,klein:n}),s=r.vereinen(ip(r)),o=document.documentElement;r.szene.add(s);let a=[...Xp,...i0].map(D=>({...D,fertig:null,bereit:!1})).sort((D,R)=>D.von-R.von),l=D=>a.find(R=>D<R.bis)||a[a.length-1];function c(D){return D.fertig||(D.fertig=D.baue(r),r.vereinen(D.fertig.gruppe).visible=!1,r.szene.add(D.fertig.gruppe)),D.fertig}let u=t||0,f="wartet",h=0,d=null,p=async()=>{await r.gemalt(),await new Promise(D=>requestAnimationFrame(()=>setTimeout(D,d||f!=="laeuft"?0:30)))};async function m(){let D=++h,R=()=>D===h&&f!=="aus",C=l(u),F=c(C);if(f="wartet",await r.uebersetzt(r.anfang([F.gruppe,s],F.raeume)),!!R()&&(r.malen(),r.nachmalen(),!(!r.sparsam&&(await p(),await th(r,F,p,R),!R()||(L(C,u,0,1/60),await p(),!R()))))){C.bereit=!0,b=C,f="laeuft";for(let z=0;z<3;z++)await p();for(r.sparsam&&R()&&await r.uebersetzt(r.zutaten(F.raeume));;){if(!R())return;let z=d&&!d.bereit?d:a.filter(k=>!k.bereit).sort((k,G)=>x(k)-x(G))[0];if(!z)return;let O=c(z);if(await p(),!R()||(await r.uebersetzt([...r.auftragsStoffe(),...r.bestellen(O.gruppe,O.raeume)]),!R())||(r.nachmalen(),await th(r,O,p,R),!R()))return;z.bereit=!0}}}let x=D=>Math.max(D.von-u,u-D.bis,0),g=0,_=0,T=()=>{f="aus",h++,clearTimeout(_),o.classList.add("ohne-3d")};i.addEventListener("webglcontextlost",()=>{f!=="aus"&&(f="verloren",h++,++g>1?T():_=setTimeout(T,4e3))}),i.addEventListener("webglcontextrestored",()=>{if(f!=="aus"){clearTimeout(_);for(let D of a)D.bereit=!1;r.neu(),m()}});let y=.016,M=0,b=null,v=0,w=t||0,I=!1,E=()=>queueMicrotask(()=>{delete i.dataset.fertig});m();function L(D,R,C,F){let z=i.clientWidth<i.clientHeight;for(let G of a)G.fertig&&(G.fertig.gruppe.visible=G===D);let O=D.fertig.setze(R,C,z),k=O.kiste;s.visible=!!k&&k.sichtbar!==!1,s.visible&&(s.position.set(...k.ort),Array.isArray(k.drehung)?s.rotation.set(...k.drehung,"YXZ"):s.rotation.set(0,k.drehung||0,0),s.scale.setScalar(k.mass??1)),v>0&&(O.schleier=Math.max(O.schleier||0,v)),r.zeichne(O,C,{dt:F}),M++,w=R}return{B:r,info:r.gl.info,groesse:r.groesse,get dreiecke(){return r.dreiecke},get dichte(){return r.dichte},get fertig(){return M>0&&f==="laeuft"},get bereit(){return a.filter(D=>D.bereit).length},get gezeigtesT(){return w},alles(){for(let D of a)c(D)},zeichne(D,R,C=0){if(u=D,f==="aus"||f==="verloren"){E();return}let F=l(D);if(C?I=!0:I&&(C=1e-4),!C){f!=="laeuft"&&(h++,c(F),r.sofort(),f="laeuft"),c(F),r.nachmalen(),v=0,b=F,L(F,D,R,0);return}if(f!=="laeuft"){E();return}F.bereit?(F!==b&&d&&(v=1),d=null,b=F,v=Math.max(0,v-C/.6),L(F,D,R,C)):(d=F,v=Math.min(1,v+C/.35),L(b,Math.max(b.von,Math.min(b.bis-.001,D)),R,C)),M>40&&C<.1&&(y=y*.95+C*.05,y>.0225&&r.dichte>(n?1.1:1)&&(r.dichte=Math.max(n?1.1:1,r.dichte-.2),y=.016))}}}var o0=Et(()=>{np();rp();op();$p();r0()});var gy=kh(()=>{var ww=p0(Zh());o0();var Nr=(i,e=document)=>e.querySelector(i),a0=(i,e=document)=>[...e.querySelectorAll(i)],zh=matchMedia("(prefers-reduced-motion: reduce)").matches,Ki=Nr(".buehne__bild");function my(){let i=Nr(".strecke"),e=a0(".szene"),t=Ki.dataset.stand?+Ki.dataset.stand:null;i||(Nr(".kopf").dataset.art=Ki.parentNode.dataset.kopf||"");let n;try{n=s0(Ki,{ruhig:zh,stand:t})}catch{document.documentElement.classList.add("ohne-3d");return}let r=Nr(".weg"),s=Nr(".weg__kiste"),o=a0(".weg a"),a=Nr(".route"),l=Nr(".kopf"),c=e.length-.6,u=t??0,f=u,h=!0,d=0,p=g=>Math.max(0,Math.min(1,g)),m=()=>{f=i?p(-i.getBoundingClientRect().top/(i.offsetHeight-innerHeight))*c:t+p(scrollY/innerHeight)*.35};addEventListener("scroll",m,{passive:!0}),new ResizeObserver(()=>{n.groesse(),m()}).observe(Ki),new IntersectionObserver(([g])=>{h=g.isIntersecting},{rootMargin:"50px"}).observe(i||Ki),m(),u=f,o.forEach(g=>g.addEventListener("click",_=>{_.preventDefault(),scrollTo({top:i.offsetTop+(+g.dataset.zu+.15)/c*(i.offsetHeight-innerHeight),behavior:zh?"auto":"smooth"})}));function x(g){requestAnimationFrame(x);let _=Math.min(.1,(g-d)/1e3);if(d=g,!(!h||document.hidden)){if(u+=(f-u)*(1-Math.exp(-_*6)),Math.abs(f-u)<4e-4&&(u=f),n.zeichne(u,zh?3:g/1e3,_),e.forEach((T,y)=>{let M=u-y,b=M>(y?-.14:-1)&&M<(y===e.length-1?9:.5);T.classList.contains("an")!==b&&(T.classList.toggle("an",b),T.inert=!b,b?l.dataset.art=T.dataset.kopf||"":l.dataset.art===T.dataset.kopf&&(l.dataset.art=""))}),r){r.classList.toggle("an",u>.6&&u<7.6&&!(u>4.8&&u<5.6)),s.style.left=`${p((u-.7)/6.9)*100}%`;let T=u<3.6?0:u<5.7?1:2;o.forEach((y,M)=>y.classList.toggle("an",M===T)),a.style.setProperty("--weg",p((u-4.86)/.5))}Ki.dataset.fertig||(Ki.dataset.fertig="1")}}requestAnimationFrame(x)}Ki&&my()});export default gy();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
