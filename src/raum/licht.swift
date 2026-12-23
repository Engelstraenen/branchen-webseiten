// Lichtbilder auf der Grafikkarte: verfolgt Lichtwege von jedem Bildpunkt des Lichtbilds aus (nur matte Flächen).
// licht <szene.bin> <ziel.f32> <proben>   — Aufruf durch licht.py
import Metal
import Foundation
let QUELLE = """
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
"""
func lies(_ p:String)->Data{ try! Data(contentsOf:URL(fileURLWithPath:p)) }
let A=CommandLine.arguments, D=lies(A[1]), proben=Int(A[3])!
var o=0; func nimm(_ n:Int)->Data{ let d=D.subdata(in:o..<o+n); o+=n; return d }
let K=nimm(16*4).withUnsafeBytes{Array($0.bindMemory(to:Int32.self))}  // Texel, Dreiecke, Lampen, Sonnen
let nT=Int(K[0]),nF=Int(K[1]),nL=Int(K[2]),nS=Int(K[3])
let dev=MTLCreateSystemDefaultDevice()!, q=dev.makeCommandQueue()!
func puf(_ d:Data)->MTLBuffer{ d.withUnsafeBytes{dev.makeBuffer(bytes:$0.baseAddress!,length:max(16,d.count),options:.storageModeShared)!} }
let ort=puf(nimm(nT*12)),nor=puf(nimm(nT*12)),V=puf(nimm(nF*36)),FN=puf(nimm(nF*12)),alb=puf(nimm(nF*4)),la=puf(nimm(max(1,nL)*32));let SO=nimm(nS*16).withUnsafeBytes{Array($0.bindMemory(to:SIMD4<Float>.self))}
let lib=try! dev.makeLibrary(source:QUELLE,options:nil);let ps=try! dev.makeComputePipelineState(function:lib.makeFunction(name:"licht")!)
let gd=MTLAccelerationStructureTriangleGeometryDescriptor();gd.vertexBuffer=V;gd.vertexStride=12;gd.vertexFormat = .float3;gd.triangleCount=nF;gd.opaque=true
let ad=MTLPrimitiveAccelerationStructureDescriptor();ad.geometryDescriptors=[gd];let gr=dev.accelerationStructureSizes(descriptor:ad);let bvh=dev.makeAccelerationStructure(size:gr.accelerationStructureSize)!,sc=dev.makeBuffer(length:gr.buildScratchBufferSize,options:.storageModePrivate)!
do{let c=q.makeCommandBuffer()!,e=c.makeAccelerationStructureCommandEncoder()!;e.build(accelerationStructure:bvh,descriptor:ad,scratchBuffer:sc,scratchBufferOffset:0);e.endEncoding();c.commit();c.waitUntilCompleted()}
struct U{var art:UInt32;var start:UInt32;var anzahl:UInt32;var proben:UInt32;var saat:UInt32;var lampen:UInt32;var frei=SIMD2<Float>(0,0);var sonne:SIMD4<Float>}
var aus=Data();let block=65536,t0=Date()
for (art,so) in [(0,SIMD4<Float>(0,1,0,0))]+SO.map{(1,$0)}+[(2,SIMD4<Float>(0,1,0,0))] {
  let mal=art==1 ? proben*3/4 : proben;var i=0
  while i<nT { let n=min(block,nT-i),b=dev.makeBuffer(length:n*8,options:.storageModeShared)!;memset(b.contents(),0,n*8);var r=0
    while r<mal { let pr=min(32,mal-r);autoreleasepool{let c=q.makeCommandBuffer()!,e=c.makeComputeCommandEncoder()!;e.setComputePipelineState(ps);var u=U(art:UInt32(art),start:UInt32(i),anzahl:UInt32(n),proben:UInt32(pr),saat:UInt32(r+1),lampen:UInt32(nL),sonne:so);e.setBytes(&u,length:MemoryLayout<U>.stride,index:0);for (j,x) in [ort,nor,V,FN,alb,la,b].enumerated(){e.setBuffer(x,offset:0,index:j+1)};e.setAccelerationStructure(bvh,bufferIndex:8);e.dispatchThreads(MTLSize(width:n,height:1,depth:1),threadsPerThreadgroup:MTLSize(width:64,height:1,depth:1));e.endEncoding();c.commit();c.waitUntilCompleted();if let f=c.error{print("Fehler",f);exit(1)}};r+=pr }
    let p=b.contents().bindMemory(to:Float.self,capacity:n*2);for j in 0..<n*2{p[j]/=Float(mal)};aus.append(Data(bytes:p,count:n*8));i+=n }
  print("Licht",art,so,Int(Date().timeIntervalSince(t0)),"s");fflush(stdout)
}
try! aus.write(to:URL(fileURLWithPath:A[2]))
