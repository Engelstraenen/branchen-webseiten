// Strahlenrechner: je Eckpunkt Licht aus drei Kanaelen mit Verschattung und einem Rueckwurf, dazu offene Richtung.
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#include <pthread.h>
typedef struct{float x,y,z;}V; typedef struct{V lo,hi;int l,n;}K;
static int nV,nT,nB,W,H,S,D; static float *P,*N,*A,*E,*L0,*L1,*OUT; static int *I,*ord,*FL; static float auge[3],LED; static K *kn; static int nk=0; static V *ce; static float *dirs;
static V v(float x,float y,float z){V r={x,y,z};return r;} static V sub(V a,V b){return v(a.x-b.x,a.y-b.y,a.z-b.z);} static V cr(V a,V b){return v(a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x);} static float dt(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}
static V p(int i){return v(P[3*i],P[3*i+1],P[3*i+2]);}
#define MI(a,b) ((a)<(b)?(a):(b))
#define MA(a,b) ((a)>(b)?(a):(b))
static void gr(V*lo,V*hi,V a){lo->x=MI(lo->x,a.x);lo->y=MI(lo->y,a.y);lo->z=MI(lo->z,a.z);hi->x=MA(hi->x,a.x);hi->y=MA(hi->y,a.y);hi->z=MA(hi->z,a.z);}
static float ar(V l,V h){float a=h.x-l.x,b=h.y-l.y,c=h.z-l.z;return a*b+b*c+c*a;}
static float co(V a,int k){return k==0?a.x:k==1?a.y:a.z;}
static void bau(int k,int s,int n){V lo=v(1e9,1e9,1e9),hi=v(-1e9,-1e9,-1e9),cl=lo,ch=hi;for(int i=s;i<s+n;i++){int t=ord[i];for(int q=0;q<3;q++)gr(&lo,&hi,p(I[3*t+q]));gr(&cl,&ch,ce[t]);}
 kn[k].lo=lo;kn[k].hi=hi;kn[k].l=s;kn[k].n=n;if(n<=4)return;float best=1e30;int ba=-1,bb=0;
 for(int a=0;a<3;a++){float l=co(cl,a),w=co(ch,a)-l;if(w<1e-9)continue;V bl[16],bh[16];int c[16]={0};for(int b=0;b<16;b++){bl[b]=v(1e9,1e9,1e9);bh[b]=v(-1e9,-1e9,-1e9);}
  for(int i=s;i<s+n;i++){int t=ord[i],b=MI(15,(int)((co(ce[t],a)-l)/w*16));c[b]++;for(int q=0;q<3;q++)gr(&bl[b],&bh[b],p(I[3*t+q]));}
  float ra[16];int rc[16];V x=v(1e9,1e9,1e9),y=v(-1e9,-1e9,-1e9);int m=0;for(int b=15;b>0;b--){gr(&x,&y,bl[b]);gr(&x,&y,bh[b]);m+=c[b];ra[b]=m?ar(x,y):0;rc[b]=m;}
  x=v(1e9,1e9,1e9);y=v(-1e9,-1e9,-1e9);m=0;for(int b=0;b<15;b++){gr(&x,&y,bl[b]);gr(&x,&y,bh[b]);m+=c[b];if(!m||!rc[b+1])continue;float z=m*ar(x,y)+rc[b+1]*ra[b+1];if(z<best){best=z;ba=a;bb=b;}}}
 if(ba<0)return;float l=co(cl,ba),w=co(ch,ba)-l;int i=s,j=s+n-1;while(i<=j){int b=MI(15,(int)((co(ce[ord[i]],ba)-l)/w*16));if(b<=bb)i++;else{int t=ord[i];ord[i]=ord[j];ord[j--]=t;}}
 int nl=i-s;if(!nl||nl==n)return;int c=nk;nk+=2;kn[k].l=c;kn[k].n=0;bau(c,s,nl);bau(c+1,i,n-nl);}
static int trif(V o,V d,float tm,int*ht,float*bu,float*bv){V inv=v(1/d.x,1/d.y,1/d.z);int st[96],sp=0;st[sp++]=0;float b=tm;int f=-1;
 while(sp){K*k=&kn[st[--sp]];float t0=0,t1=b;float a,c;
  a=(k->lo.x-o.x)*inv.x;c=(k->hi.x-o.x)*inv.x;t0=MA(t0,MI(a,c));t1=MI(t1,MA(a,c));a=(k->lo.y-o.y)*inv.y;c=(k->hi.y-o.y)*inv.y;t0=MA(t0,MI(a,c));t1=MI(t1,MA(a,c));a=(k->lo.z-o.z)*inv.z;c=(k->hi.z-o.z)*inv.z;t0=MA(t0,MI(a,c));t1=MI(t1,MA(a,c));if(t0>t1)continue;
  if(k->n==0){int l=k->l;V m1=v((kn[l].lo.x+kn[l].hi.x)*.5f-o.x,(kn[l].lo.y+kn[l].hi.y)*.5f-o.y,(kn[l].lo.z+kn[l].hi.z)*.5f-o.z),m2=v((kn[l+1].lo.x+kn[l+1].hi.x)*.5f-o.x,(kn[l+1].lo.y+kn[l+1].hi.y)*.5f-o.y,(kn[l+1].lo.z+kn[l+1].hi.z)*.5f-o.z);if(dt(m1,d)<dt(m2,d)){st[sp++]=l+1;st[sp++]=l;}else{st[sp++]=l;st[sp++]=l+1;}continue;}
  for(int i=k->l;i<k->l+k->n;i++){int t=ord[i];V a0=p(I[3*t]),e1=sub(p(I[3*t+1]),a0),e2=sub(p(I[3*t+2]),a0),q=cr(d,e2);float de=dt(e1,q);if(fabsf(de)<1e-14)continue;float iv=1/de;V s=sub(o,a0);float u=dt(s,q)*iv;if(u<0||u>1)continue;V r=cr(s,e1);float w=dt(d,r)*iv;if(w<0||u+w>1)continue;float tt=dt(e2,r)*iv;if(tt>1e-5f&&tt<b){b=tt;f=t;*bu=u;*bv=w;}}}
 *ht=f;return f>=0;}
static int pass; static int naechst; static pthread_mutex_t mu=PTHREAD_MUTEX_INITIALIZER;
static void*arbeit(void*x){(void)x;for(;;){pthread_mutex_lock(&mu);int a=naechst;naechst+=256;pthread_mutex_unlock(&mu);if(a>=nB)return 0;for(int i=a;i<MI(nB,a+256);i++){
  if(FL[i]&4){for(int c=0;c<3;c++)L1[3*i+c]=L0[3*i+c];OUT[7*i+3]=1;OUT[7*i+4]=N[3*i];OUT[7*i+5]=N[3*i+1];OUT[7*i+6]=N[3*i+2];continue;} if(pass==2&&(FL[i]&1))continue;
  V n=v(N[3*i],N[3*i+1],N[3*i+2]),o=p(i);o.x+=n.x*2e-4f;o.y+=n.y*2e-4f;o.z+=n.z*2e-4f;
  if(pass==2&&(FL[i]&2)){V d=sub(o,v(auge[0],auge[1],auge[2]));float l=1/sqrtf(dt(d,d));d=v(d.x*l,d.y*l,d.z*l);float k=2*dt(d,n);d=v(d.x-k*n.x,d.y-k*n.y,d.z-k*n.z);int h;float bu,bv;float*z=L1+3*i;if(trif(o,d,30,&h,&bu,&bv)){int A0=I[3*h],B=I[3*h+1],C=I[3*h+2];for(int c=0;c<3;c++)z[c]=(1-bu-bv)*L0[3*A0+c]*A[A0]+bu*L0[3*B+c]*A[B]+bv*L0[3*C+c]*A[C];}else{float g=.5f+.5f*d.y+.35f*d.x;z[0]=.16f+.30f*g;z[1]=.62f;z[2]=.05f;}OUT[7*i+3]=1;OUT[7*i+4]=n.x;OUT[7*i+5]=n.y;OUT[7*i+6]=n.z;continue;}
  float sg=n.z>=0?1:-1,q=-1/(sg+n.z),w=n.x*n.y*q;V t=v(1+sg*n.x*n.x*q,sg*w,-sg*n.x),b=v(w,sg+n.y*n.y*q,-n.y);
  double r[3]={0,0,0},g[3]={0,0,0};int fr=0;V bn=v(0,0,0);
  for(int s=0;s<S;s++){float dx=dirs[3*s],dy=dirs[3*s+1],dz=dirs[3*s+2];V d=v(t.x*dx+b.x*dy+n.x*dz,t.y*dx+b.y*dy+n.y*dz,t.z*dx+b.z*dy+n.z*dz);int h;float bu,bv;
   if(trif(o,d,30,&h,&bu,&bv)){int A0=I[3*h],B=I[3*h+1],C=I[3*h+2];V gn=cr(sub(p(B),p(A0)),sub(p(C),p(A0)));if((pass||(FL[A0]&4))&&dt(gn,d)<0)for(int c=0;c<3;c++)g[c]+=((1-bu-bv)*L0[3*A0+c]*A[A0]+bu*L0[3*B+c]*A[B]+bv*L0[3*C+c]*A[C]);if(dt(gn,d)<0)continue;continue;}
   fr++;bn.x+=d.x;bn.y+=d.y;bn.z+=d.z;int ix=(int)((atan2f(d.z,d.x)/6.2831853f+.5f)*W),iy=(int)((1-acosf(MA(-1,MI(1,d.y)))/3.14159265f)*H);ix=(ix+W)%W;iy=MA(0,MI(H-1,iy));float*e=E+3*(iy*W+ix);for(int c=0;c<3;c++)r[c]+=e[c];}
  for(int c=0;c<3;c++)L1[3*i+c]=(r[c]+g[c])/S;float l=sqrtf(dt(bn,bn))+1e-6f;OUT[7*i+3]=(float)fr/S;OUT[7*i+4]=bn.x/l;OUT[7*i+5]=bn.y/l;OUT[7*i+6]=bn.z/l;}}}
int main(int c,char**a){FILE*f=fopen(a[1],"rb");int h[6];fread(h,4,6,f);nV=h[0];nT=h[1];nB=h[2];W=h[3];H=h[4];S=h[5];int th=c>3?atoi(a[3]):4;P=malloc(12L*nV);N=malloc(12L*nV);A=malloc(4L*nV);I=malloc(12L*nT);E=malloc(12L*W*H);fread(P,12,nV,f);fread(N,12,nV,f);fread(A,4,nV,f);fread(I,12,nT,f);fread(E,12,W*H,f);FL=malloc(4L*nV);fread(FL,4,nV,f);fread(auge,4,3,f);fread(&LED,4,1,f);fclose(f);
 ord=malloc(4L*nT);ce=malloc(sizeof(V)*nT);kn=malloc(sizeof(K)*(2*nT+2));for(int i=0;i<nT;i++){ord[i]=i;V x=p(I[3*i]),y=p(I[3*i+1]),z=p(I[3*i+2]);ce[i]=v((x.x+y.x+z.x)/3,(x.y+y.y+z.y)/3,(x.z+y.z+z.z)/3);}nk=1;bau(0,0,nT);
 L0=calloc(3L*nV,4);L1=calloc(3L*nV,4);OUT=calloc(7L*nV,4);for(int i=0;i<nV;i++)if(FL[i]&4)L0[3*i]=L1[3*i]=LED;int ziel=nB,voll=S;pthread_t ts[16];
 for(pass=0;pass<3;pass++){nB=pass<2?nV:ziel;S=pass<2?MA(48,voll/5):voll;naechst=0;
  dirs=realloc(dirs,12L*S);for(int s=0;s<S;s++){float u=(s+.5f)/S,ph=s*2.39996323f,r=sqrtf(u);dirs[3*s]=r*cosf(ph);dirs[3*s+1]=r*sinf(ph);dirs[3*s+2]=sqrtf(1-u);}
  for(int i=0;i<th;i++)pthread_create(&ts[i],0,arbeit,0);for(int i=0;i<th;i++)pthread_join(ts[i],0);memcpy(L0,L1,12L*(pass<2?nV:nB));}
 for(int i=0;i<nB;i++)for(int q=0;q<3;q++)OUT[7*i+q]=L0[3*i+q];f=fopen(a[2],"wb");fwrite(OUT,28,nB,f);fclose(f);return 0;}
