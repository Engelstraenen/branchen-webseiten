/* Wasserbühne: zeichnet das aktuelle und das nächste Kapitel, legt Wellen nur auf Wasserflächen
   und lässt beim Wechsel das nächste Bild durch das Wasser hindurchlaufen. */
(() => {
  const N = 144, M = 81;                       // Wellengitter
  let hoehe = new Float32Array(N * M), alt = new Float32Array(N * M);
  const bild = new Uint8Array(N * M * 4);

  const VS = 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
  const FS = `precision highp float;varying vec2 v;
uniform sampler2D A,B,W;uniform float t,zeit,seite,sa,sb,ha,hb,fa,fb,warm,naeheA,naeheB;uniform vec2 aus,ein,zeiger;
uniform vec4 qa1,qa2,qb1,qb2;uniform float ra,rb;uniform vec2 px;                     // 1 = gerechneter Raum statt Foto
float hash(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453);}
float rausch(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float wolke(vec2 p){return rausch(p)*.55+rausch(p*2.1+7.)*.3+rausch(p*4.3+3.)*.15;}
// Bildkoordinaten wie object-fit:cover, f = waagerechter Schwerpunkt
vec2 deckend(vec2 u,float s,float f){vec2 r=vec2(min(seite/s,1.),min(s/seite,1.));
 return vec2(clamp(f-r.x*.5,0.,1.-r.x)+u.x*r.x,(1.-r.y)*.5+u.y*r.y);}
float kante(vec2 p,vec2 a,vec2 b){vec2 d=b-a;return (d.x*(p.y-a.y)-d.y*(p.x-a.x))/length(d);}
float viereck(vec2 p,vec4 q,vec4 r){float d=min(min(kante(p,q.xy,q.zw),kante(p,q.zw,r.xy)),min(kante(p,r.xy,r.zw),kante(p,r.zw,q.xy)));return smoothstep(-.006,.012,d);}
// Tageszeit für Fotos: -1 früh, 0 Mittag, 1 Abend
vec3 stunde(vec3 c){float ab=max(warm,0.),fr=max(-warm,0.);
 c=mix(c,c*vec3(1.08,.80,.62)+vec3(.05,.015,.02),ab*.85)*(1.-ab*.2);
 return mix(c,c*vec3(.86,.94,1.06)+vec3(.05,.055,.07),fr*.8);}
vec3 szene(sampler2D T,vec2 u,float h,vec4 q,vec4 r,vec2 g,vec2 schub,float raum){
 if(raum>.5){vec2 k=vec2(u.x,1.-u.y);vec3 c=texture2D(T,k).rgb,o=texture2D(T,k+vec2(0.,px.y)).rgb,n=texture2D(T,k-vec2(0.,px.y)).rgb,l=texture2D(T,k-vec2(px.x,0.)).rgb,r=texture2D(T,k+vec2(px.x,0.)).rgb;
  float a=min(c.g,min(min(o.g,n.g),min(l.g,r.g))),b=max(c.g,max(max(o.g,n.g),max(l.g,r.g))),w=-sqrt(clamp(min(a,1.-b)/max(b,.001),0.,1.))*.165; // nachschärfen, ohne Säume an harten Kanten
  return clamp((c+(o+n+l+r)*w)/(1.+4.*w),0.,1.);}
 vec3 c=texture2D(T,u).rgb;
 float blau=smoothstep(.05,.17,max(c.g,c.b)-c.r)*smoothstep(h,h+.03,u.y);
 float w=max(blau,viereck(u,q,r));
 vec2 ruhe=vec2(wolke(u*vec2(26.,60.)+vec2(0.,-zeit*1.5)),wolke(u*vec2(30.,54.)+vec2(9.,-zeit*1.3)))-.5;
 vec2 n=g*1.5+ruhe*.16;
 c=texture2D(T,u+n*vec2(.022,.03)*w+schub).rgb;
 float glanz=max(0.,dot(n,vec2(-.5,.86)));
 return stunde(c+w*(min(pow(glanz,1.6)*1.0,.34)-max(0.,-dot(g,vec2(-.5,.86)))*.16));}
void main(){
 vec2 u=vec2(v.x,1.-v.y);vec2 g=texture2D(W,u).xy*2.-1.;g*=step(.012,abs(g));g=g/(1.+length(g)*1.9);
 vec2 par=(zeiger-.5)*.006;
 vec2 ma=vec2(aus.x,aus.y),mb=ein;
 float ea=t*t*(3.-2.*t);
 vec2 ua=(u-ma)/(1.+ea*.7+naeheA)+ma, ub=(u-mb)/(1.+(1.-ea)*.45+naeheB)+mb;
 vec2 q=(u-ma)*vec2(seite,1.);
 float n=wolke(u*vec2(5.*seite,5.)+vec2(0.,-zeit*.35));
 float r=pow(t,1.7)*(1.25+seite*.75)*1.35-.34+t*.12;
 float m=smoothstep(r-.16,r+.10,length(q)+(n-.5)*.62);         // 1 = altes Bild
 if(t<=0.)m=1.;if(t>=1.)m=0.;
 float saum=m*(1.-m)*4.;
 vec2 zug=(vec2(n,wolke(u*7.+zeit*.3))-.5)*saum*.11;
 vec3 c=vec3(0.);
 if(m>.001)c+=m*szene(A,deckend(clamp(ua+zug+par*(1.-ra),0.,1.),sa,fa),ha,qa1,qa2,g,vec2(0.),ra);
 if(m<.999)c+=(1.-m)*szene(B,deckend(clamp(ub-zug+par*(1.-rb),0.,1.),sb,fb),hb,qb1,qb2,g,vec2(0.),rb);
 c+=saum*smoothstep(.5,.78,n)*.34;
 gl_FragColor=vec4(c,1.);}`;

  class Wasser {
    constructor(cv) {
      this.cv = cv;
      const art = { alpha: false, antialias: false, powerPreference: 'high-performance' };
      const gl = this.gl = cv.getContext('webgl2', art) || cv.getContext('webgl', art);
      if (!gl) return;
      const bau = (art, q) => { const s = gl.createShader(art); gl.shaderSource(s, q); gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
      const p = gl.createProgram(); gl.attachShader(p, bau(gl.VERTEX_SHADER, VS)); gl.attachShader(p, bau(gl.FRAGMENT_SHADER, FS));
      gl.bindAttribLocation(p, 0, 'p'); gl.linkProgram(p); gl.useProgram(p); this.p = p;
      gl.bindBuffer(gl.ARRAY_BUFFER, this.dreieck = gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      this.u = {};
      for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) { const a = gl.getActiveUniform(p, i).name; this.u[a] = gl.getUniformLocation(p, a); }
      gl.uniform1i(this.u.A, 0); gl.uniform1i(this.u.B, 1); gl.uniform1i(this.u.W, 2);
      this.wellen = this.textur();
      this.messen();
    }
    textur() {
      const gl = this.gl, t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
      for (const [k, w] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, w);
      return t;
    }
    frisch(z) { const gl = this.gl; gl.bindTexture(gl.TEXTURE_2D, z.tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, z.film); }
    laden(quelle, t = this.textur()) {
      const gl = this.gl; gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, quelle); return t;
    }
    messen() {
      const d = Math.min(devicePixelRatio || 1, innerWidth < 900 ? 2 : 1.5), r = this.cv.getBoundingClientRect();
      this.cv.width = Math.round(r.width * d); this.cv.height = Math.round(r.height * d);
      this.seite = r.width / r.height; this.gl.viewport(0, 0, this.cv.width, this.cv.height);
    }
    tropfen(x, y, kraft, weite = 2.4) {
      const cx = x * N, cy = y * M, R = Math.ceil(weite * 2);
      for (let j = Math.max(1, cy - R | 0); j < Math.min(M - 1, cy + R); j++)
        for (let i = Math.max(1, cx - R | 0); i < Math.min(N - 1, cx + R); i++) {
          const d = ((i - cx) ** 2 + (j - cy) ** 2) / (weite * weite); if (d < 4) hoehe[j * N + i] -= kraft * Math.exp(-d);
        }
    }
    schritt() {
      for (let j = 1; j < M - 1; j++) for (let i = 1, k = j * N + 1; i < N - 1; i++, k++)
        alt[k] = ((hoehe[k - 1] + hoehe[k + 1] + hoehe[k - N] + hoehe[k + N]) * .5 - alt[k]) * .978;
      [hoehe, alt] = [alt, hoehe];
    }
    /* Der Raum (Three.js) zeichnet im selben Kontext: danach alles wieder so stellen, wie die Bühne es braucht */
    zurueck() {
      const gl = this.gl; gl.bindFramebuffer(gl.FRAMEBUFFER, null); if (gl.bindVertexArray) gl.bindVertexArray(null); gl.useProgram(this.p);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.dreieck); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); if (gl.vertexAttribDivisor) gl.vertexAttribDivisor(0, 0);
      for (const k of [gl.BLEND, gl.DEPTH_TEST, gl.CULL_FACE, gl.SCISSOR_TEST, gl.STENCIL_TEST, gl.SAMPLE_ALPHA_TO_COVERAGE, gl.POLYGON_OFFSET_FILL]) gl.disable(k);
      gl.colorMask(true, true, true, true); gl.viewport(0, 0, this.cv.width, this.cv.height);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4);
      if (gl.UNPACK_ROW_LENGTH) for (const k of [gl.UNPACK_ROW_LENGTH, gl.UNPACK_SKIP_ROWS, gl.UNPACK_SKIP_PIXELS, gl.UNPACK_SKIP_IMAGES, gl.UNPACK_IMAGE_HEIGHT]) gl.pixelStorei(k, 0);
      for (let i = 0; i < 3; i++) { gl.activeTexture(gl.TEXTURE0 + i); if (gl.bindSampler) gl.bindSampler(i, null); }
    }
    zeichnen(z) {
      const gl = this.gl, u = this.u; this.schritt();
      for (let j = 0, k = 0; j < M; j++) for (let i = 0; i < N; i++, k++) {
        const x = i && i < N - 1 ? hoehe[k + 1] - hoehe[k - 1] : 0, y = j && j < M - 1 ? hoehe[k + N] - hoehe[k - N] : 0;
        bild[k * 4] = Math.max(0, Math.min(255, 127.5 + x * 127)); bild[k * 4 + 1] = Math.max(0, Math.min(255, 127.5 + y * 127)); bild[k * 4 + 3] = 255;
      }
      gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, this.wellen);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, N, M, 0, gl.RGBA, gl.UNSIGNED_BYTE, bild);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, z.b.tex);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, z.a.tex);
      for (const [n, w] of Object.entries({ t: z.t, zeit: z.zeit, seite: this.seite, sa: z.a.s, sb: z.b.s, ha: z.a.k.h, hb: z.b.k.h, fa: z.a.k.fx, fb: z.b.k.fx, warm: z.warm, naeheA: z.na, naeheB: z.nb, ra: z.a.raum ? 1 : 0, rb: z.b.raum ? 1 : 0 })) gl.uniform1f(u[n], w);
      gl.uniform2fv(u.aus, z.a.k.aus); gl.uniform2fv(u.ein, z.b.k.ein); gl.uniform2fv(u.zeiger, z.zeiger); gl.uniform2f(u.px, 1 / this.cv.width, 1 / this.cv.height);
      gl.uniform4fv(u.qa1, z.a.k.quad.slice(0, 4)); gl.uniform4fv(u.qa2, z.a.k.quad.slice(4));
      gl.uniform4fv(u.qb1, z.b.k.quad.slice(0, 4)); gl.uniform4fv(u.qb2, z.b.k.quad.slice(4));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
  }
  window.Wasser = Wasser;
})();
