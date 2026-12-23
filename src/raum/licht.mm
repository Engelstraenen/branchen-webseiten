// Lichtbilder auf der Grafikkarte: verfolgt Lichtwege von jedem Bildpunkt des Lichtbilds aus (nur matte Flächen).
// Bauen: clang++ -isysroot /Library/Developer/CommandLineTools/SDKs/MacOSX26.5.sdk -std=c++17 -O2 -fobjc-arc -framework Metal -framework Foundation licht.mm -o aus/lichtbild
// Aufruf durch licht.py: lichtbild <szene> <ziel.f32> <proben>
#import <Metal/Metal.h>
#import <Foundation/Foundation.h>
#include <vector>
#include <cstdio>
static const char*QUELLE=R"MSL(
#include <metal_stdlib>
#include <metal_raytracing>
using namespace metal; using namespace raytracing;
struct U{uint art;uint start;uint anzahl;uint proben;uint saat;uint lampen;float2 frei;float4 sonne;};
struct Lampe{float4 ort;float4 mass;};
static uint pcg(thread uint&s){s=s*747796405u+2891336453u;uint w=((s>>((s>>28)+4u))^s)*277803737u;return(w>>22)^w;}
static float zuf(thread uint&s){return float(pcg(s))*2.3283064365e-10f;}
static float himmel(float y){ // Leuchtdichte des Himmels, grau
 float p=y*.5+.5;const float a[6]={0.,.485,.5,.58,.75,1.},b[6]={.16,.22,1.35,1.05,.80,.72};for(int i=0;i<5;i++)if(p<=a[i+1])return mix(b[i],b[i+1],(p-a[i])/(a[i+1]-a[i]));return .72;}
static float3 kos(float3 n,thread uint&s){float a=6.2831853*zuf(s),z=zuf(s)*2.-1.,r=sqrt(max(0.,1.-z*z));float3 d=n+float3(r*cos(a),r*sin(a),z)*.9999;return normalize(d);}
kernel void licht(uint i[[thread_position_in_grid]],constant U&u[[buffer(0)]],device const packed_float3*ort[[buffer(1)]],device const packed_float3*nor[[buffer(2)]],device const packed_float3*V[[buffer(3)]],device const packed_float3*FN[[buffer(4)]],device const float*alb[[buffer(5)]],device const Lampe*la[[buffer(6)]],device float2*aus[[buffer(7)]],primitive_acceleration_structure bvh[[buffer(8)]]){
 uint k=i+u.start;float3 P0=ort[k],N0=nor[k];uint s=k*7919u+u.saat*104729u+17u;pcg(s);float sum=0.,innen=0.;intersector<triangle_data> I;I.assume_geometry_type(geometry_type::triangle);
 for(uint q=0;q<u.proben;q++){float3 P=P0,N=N0;float T=1.;
  for(int b=0;b<7;b++){
   if(u.art==1&&b>0){float nl=dot(N,u.sonne.xyz);if(nl>0.){ray r;r.origin=P+N*.002;r.direction=u.sonne.xyz;r.min_distance=.0005;r.max_distance=400.;I.accept_any_intersection(true);if(I.intersect(r,bvh).type==intersection_type::none)sum+=T*nl;}}
   if(u.art==2&&u.lampen>0){uint j=min(u.lampen-1,uint(zuf(s)*u.lampen));Lampe L=la[j];float3 Q=L.ort.xyz+float3((zuf(s)-.5)*L.mass.x,0.,(zuf(s)-.5)*L.mass.y);float3 d=Q-P;float e=length(d);d/=e;float nl=dot(N,d);if(nl>0.){float ab=L.mass.z>.5?1.:max(0.,d.y);ray r;r.origin=P+N*.002;r.direction=d;r.min_distance=.0005;r.max_distance=e-.01-L.mass.w;I.accept_any_intersection(true);if(ab>0.&&I.intersect(r,bvh).type==intersection_type::none)sum+=T*nl*ab*L.ort.w*u.lampen/max(e*e,.04);}}
   float3 d=kos(N,s);ray r;r.origin=P+N*.002;r.direction=d;r.min_distance=.0005;r.max_distance=400.;I.accept_any_intersection(false);auto h=I.intersect(r,bvh);
   if(h.type==intersection_type::none){if(u.art==0)sum+=T*himmel(d.y);break;}
   uint f=h.primitive_id;float3 fn=FN[f];if(dot(fn,d)>0.){if(b==0&&h.distance<.6)innen+=1.;fn=-fn;}
   T*=alb[f];P=r.origin+d*h.distance;N=fn;if(b>2){float w=max(T,.05);if(zuf(s)>w)break;T/=w;}}}
 aus[i]+=float2(sum,innen);}
)MSL";
struct U{uint32_t art,start,anzahl,proben,saat,lampen;float frei[2];float sonne[4];};
int main(int c,char**v){@autoreleasepool{
 NSData*D=[NSData dataWithContentsOfFile:@(v[1])];int proben=atoi(v[3]);size_t o=64;const int32_t*K=(const int32_t*)D.bytes;long nT=K[0],nF=K[1],nL=K[2],nS=K[3];
 id<MTLDevice>dev=MTLCreateSystemDefaultDevice();id<MTLCommandQueue>q=[dev newCommandQueue];
 auto nimm=[&](size_t n){id<MTLBuffer>b=[dev newBufferWithBytes:(const char*)D.bytes+o length:MAX((size_t)16,n) options:MTLResourceStorageModeShared];o+=n;return b;};
 id<MTLBuffer>B[6]={nimm(nT*12),nimm(nT*12),nimm(nF*36),nimm(nF*12),nimm(nF*4),nimm(MAX(1L,nL)*32)};std::vector<float>so(nS*4);memcpy(so.data(),(const char*)D.bytes+o,nS*16);
 NSError*e=nil;id<MTLLibrary>lib=[dev newLibraryWithSource:@(QUELLE) options:nil error:&e];if(!lib){NSLog(@"%@",e);return 1;}id<MTLComputePipelineState>ps=[dev newComputePipelineStateWithFunction:[lib newFunctionWithName:@"licht"] error:&e];if(!ps){NSLog(@"%@",e);return 1;}printf("bereit\n");fflush(stdout);
 MTLAccelerationStructureTriangleGeometryDescriptor*g=[MTLAccelerationStructureTriangleGeometryDescriptor descriptor];g.vertexBuffer=B[2];g.vertexStride=12;g.vertexFormat=MTLAttributeFormatFloat3;g.triangleCount=nF;g.opaque=YES;
 MTLPrimitiveAccelerationStructureDescriptor*ad=[MTLPrimitiveAccelerationStructureDescriptor descriptor];ad.geometryDescriptors=@[g];MTLAccelerationStructureSizes gr=[dev accelerationStructureSizesWithDescriptor:ad];id<MTLAccelerationStructure>bvh=[dev newAccelerationStructureWithSize:gr.accelerationStructureSize];id<MTLBuffer>sc=[dev newBufferWithLength:gr.buildScratchBufferSize options:MTLResourceStorageModePrivate];
 {id<MTLCommandBuffer>cb=[q commandBuffer];id<MTLAccelerationStructureCommandEncoder>en=[cb accelerationStructureCommandEncoder];[en buildAccelerationStructure:bvh descriptor:ad scratchBuffer:sc scratchBufferOffset:0];[en endEncoding];[cb commit];[cb waitUntilCompleted];}
 FILE*f=fopen(v[2],"wb");NSDate*t0=[NSDate date];const long block=65536;
 for(int l=0;l<nS+2;l++){int art=l==0?0:l<=nS?1:2,mal=art==1?proben*3/4:proben;
  for(long i=0;i<nT;i+=block){long n=MIN(block,nT-i);id<MTLBuffer>b=[dev newBufferWithLength:n*8 options:MTLResourceStorageModeShared];memset(b.contents,0,n*8);
   for(int r=0;r<mal;r+=32){@autoreleasepool{int pr=MIN(32,mal-r);U u={(uint32_t)art,(uint32_t)i,(uint32_t)n,(uint32_t)pr,(uint32_t)(r+1),(uint32_t)nL,{0,0},{0,1,0,0}};if(art==1)memcpy(u.sonne,&so[(l-1)*4],16);
     id<MTLCommandBuffer>cb=[q commandBuffer];id<MTLComputeCommandEncoder>en=[cb computeCommandEncoder];[en setComputePipelineState:ps];[en setBytes:&u length:sizeof(U) atIndex:0];for(int j=0;j<6;j++)[en setBuffer:B[j] offset:0 atIndex:j+1];[en setBuffer:b offset:0 atIndex:7];[en setAccelerationStructure:bvh atBufferIndex:8];[en dispatchThreads:MTLSizeMake(n,1,1) threadsPerThreadgroup:MTLSizeMake(64,1,1)];[en endEncoding];[cb commit];[cb waitUntilCompleted];if(cb.error){NSLog(@"%@",cb.error);return 1;}}}
   float*p=(float*)b.contents;for(long j=0;j<n*2;j++)p[j]/=mal;fwrite(p,4,n*2,f);}
  printf("Licht %d nach %.0f s\n",l,-[t0 timeIntervalSinceNow]);fflush(stdout);}
 fclose(f);}return 0;}
