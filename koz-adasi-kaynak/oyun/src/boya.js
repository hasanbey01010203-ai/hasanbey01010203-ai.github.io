// Yumuşak gölge, gökyüzü ışığı, metal ve kumaş yansıması, yüz dokusu.
import { T, V } from './mat.js';
export const ISIK = { yon: { value: V(.45, .72, .52).normalize() }, renk: { value: new T.Color(1.06, 1.01, .93) }, golge: { value: new T.Color(.5, .52, .74) }, kenar: { value: new T.Color(.85, .93, 1) }, sis: { value: new T.Color(.62, .8, .93) }, sisY: { value: 260 }, sisU: { value: 900 }, zaman: { value: 0 }, golgeT: { value: null }, golgeX: { value: new T.Matrix4() }, golgeA: { value: 0 }, golgeP: { value: 1 / 1024 }, carp: { value: 0 }, los: { value: 0 }, nokta: { value: V(0, -999, 0) }, noktaR: { value: new T.Color(0, 0, 0) } };
export const SIS = `uniform vec3 sis; uniform float sisY,sisU,carp,los; vec3 sisle(vec3 c,float d){ float a=clamp((d-sisY)/(sisU-sisY),0.,1.); c=mix(c,sis,a*a*(3.-2.*a)*.92); if(carp>0.){ float l=dot(c,vec3(.3,.59,.11)); c=mix(c,mix(vec3(.035,.02,.07),vec3(.93,.84,.68),smoothstep(.2,.24,l)),carp); } if(los>0.) c*=mix(vec3(1.),vec3(.2,.17,.36),los); return c; }`;
export const GLG = `uniform sampler2DShadow golgeT; uniform mat4 golgeX; uniform float golgeA,golgeP; float golgele(vec3 w){ if(golgeA<=0.) return 1.; vec3 c=(golgeX*vec4(w,1.)).xyz; if(c.x<=0.||c.x>=1.||c.y<=0.||c.y>=1.||c.z>=1.) return 1.; float s=texture(golgeT,c+vec3(golgeP*.5,golgeP*.5,0.))+texture(golgeT,c+vec3(-golgeP*.5,golgeP*.5,0.))+texture(golgeT,c+vec3(golgeP*.5,-golgeP*.5,0.))+texture(golgeT,c+vec3(-golgeP*.5,-golgeP*.5,0.)); vec2 e=min(c.xy,1.-c.xy); return mix(1.,smoothstep(.3,.7,s*.25),golgeA*smoothstep(0.,.06,min(e.x,e.y))); }`;
const BAS = `#include <common>
#include <skinning_pars_vertex>
attribute vec4 renk4,renkK; varying vec3 vN,vW,vP; varying vec4 vC,vD; varying vec2 vU;
#ifdef EK
attribute vec3 kok; attribute vec4 hr; uniform float buyu,zaman; mat2 dn2(float a){ float s=sin(a),c=cos(a); return mat2(c,s,-s,c); }
#endif
`;
const GOV = `
#include <skinbase_vertex>
vec3 objectNormal=normalize(normal); vec3 transformed=position;
#ifdef EK
 { vec3 q=position-kok; float b=clamp((buyu*1.75-.1-kok.y*.3)*1.5,0.,1.)-1.; q*=max(.0001,1.+2.4*b*b*b+1.4*b*b); float f=kok.x*7.+kok.y*5.+kok.z*3.;
 if(hr.z!=0.){ mat2 m=dn2(hr.z*sin(zaman*(3.1+hr.y*0.)+f)); q.xy=m*q.xy; objectNormal.xy=m*objectNormal.xy; }
 if(hr.y!=0.){ mat2 m=dn2(hr.y*zaman); q.xy=m*q.xy; objectNormal.xy=m*objectNormal.xy; }
 if(hr.x!=0.){ mat2 m=dn2(hr.x*zaman); q.xz=m*q.xz; objectNormal.xz=m*objectNormal.xz; }
 transformed=kok+q; transformed.y+=hr.w*sin(zaman*2.1+f); }
#endif
#include <skinnormal_vertex>
#include <skinning_vertex>
vec4 w=modelMatrix*vec4(transformed,1.); vN=normalize(mat3(modelMatrix)*objectNormal); vC=renk4; vU=uv; vP=position; vD=renkK;
#ifdef EK
 vD=renk4;
#endif
`;
export const uni = () => ({ ton: { value: new T.Color(1, 1, 1) }, tonK: { value: 0 }, flas: { value: 0 }, flasR: { value: new T.Color(1, 1, 1) }, aura: { value: 0 }, auraR: { value: new T.Color(1, .6, .2) }, saydam: { value: 1 }, los: { value: 0 }, buyu: { value: 0 }, kozY: { value: -1 }, desen: { value: new T.Vector2(1, 10) }, desenR: { value: new T.Color(1, .5, .2) }, yuz: { value: null }, kare: { value: new T.Vector2(0, 0) } });
export function govdeM(u, ek) { return new T.ShaderMaterial({ defines: ek ? { EK: 1 } : {}, uniforms: { ...ISIK, ...u }, vertexShader: BAS + `
#include <shadowmap_pars_vertex>
void main(){` + GOV + ` vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`, fragmentShader: `varying vec3 vN,vW,vP; varying vec4 vC,vD; varying vec2 vU; uniform vec3 yon,renk,golge,kenar,ton,flasR,auraR,nokta,noktaR,desenR; uniform float tonK,flas,aura,saydam,zaman,kozY; uniform vec2 desen; uniform sampler2D yuz; uniform vec2 kare; ${SIS} ${GLG}
vec3 lin(vec3 c){return c*c*(c*.305+.682)+c*.0125;}
float desenle(vec3 p){ p*=desen.y; if(desen.x<1.5){ float a=sin(p.x*3.1+1.7*sin(p.y*2.3+p.z*1.1)),b=sin(p.y*2.7+1.9*sin(p.z*3.3+p.x*1.3)),c=sin(p.z*3.7+1.5*sin(p.x*2.9-p.y*1.7)); float q=abs(a+b+c); return 1.-smoothstep(.13,.2,q); }
 if(desen.x<2.5){ vec3 i=floor(p),f=fract(p)-.5; float h=fract(sin(dot(i,vec3(12.9,78.2,37.7)))*437.585); vec3 o=(vec3(h,fract(h*17.),fract(h*91.))-.5)*.45; float s=.1+.16*fract(h*53.); return step(.42,h)*(1.-smoothstep(s*.75,s,length(f-o)))*(.65+.45*sin(zaman*3.+h*60.)); }
 if(desen.x<3.5){ float q=fract(p.y+.22*sin(p.x*2.1+zaman*1.6)+.18*sin(p.z*2.7)-zaman*.3); return smoothstep(0.,.03,q)*(1.-smoothstep(.15,.19,q)); }
 vec2 a=abs(fract(vec2(p.x+p.z+p.y,p.x+p.z-p.y)*.5)-.5); return 1.-smoothstep(.035,.06,min(a.x,a.y)); }
void main(){ if(saydam<.99){ vec2 q=floor(gl_FragCoord.xy); if(fract(52.98*fract(dot(q,vec2(.0671,.00584))))>saydam) discard; }
 vec3 n=normalize(vN),v=normalize(cameraPosition-vW); float ks=kozY-vP.y+.035*sin(vP.x*31.+zaman*13.)+.03*sin(vP.z*27.-zaman*9.)+.02*sin(vP.x*77.); float kd=step(0.,ks); vec4 R4=kd>.5?vD:vC; vec3 c=lin(R4.rgb); float kod=R4.a*255.; float me=0.;
 if(kod>4.&&kod<6.){ vec2 q=floor(gl_FragCoord.xy); if(mod(q.x+q.y,2.)<.5) discard; }
 if(vU.x>0.){ vec4 t=texture2D(yuz,(vec2(vU.x,1.-vU.y)+kare)*vec2(.25,.5)); me=t.a; c=mix(c,t.rgb/max(t.a,.001),t.a); }
 c=mix(c,dot(c,vec3(.3,.59,.11))*1.7*lin(ton),tonK*(1.-me));
 float d=dot(n,yon), sky=.5+.5*n.y;
 float g=golgele(vW+n*.048)*smoothstep(-.18,.52,d);
 vec3 amb=mix(golge*vec3(.76,.69,.59),golge*vec3(1.07,1.1,1.17),sky);
 vec3 r=c*mix(amb,renk*(.86+.2*max(0.,d)),g);
 float k=1.-clamp(dot(n,v),0.,1.);
 float metal=smoothstep(10.,27.,kod)*(1.-smoothstep(75.,99.,kod));
 float par=max(dot(n,normalize(yon+v)),0.);
 float p2=par*par,p4=p2*p2,p8=p4*p4,p16=p8*p8;
 float sac=step(1.1,kod)*(1.-step(2.9,kod));
 r+=(1.-me)*(.12+.88*g)*(mix(vec3(.028)*p8+(.43*c+.036)*sac*p16,
     (.4+.63*c)*p16*p16+.1*c*p4,metal));
 r+=kenar*k*k*smoothstep(.16,.95,sky)*(.11+.19*g+.17*metal)*(1.-me);
 r=mix(r,c*(.84+.24*g),me*.56);
 vec3 p=nokta-vW; float pd=length(p); r+=c*noktaR*smoothstep(-.1,.25,dot(n,p/max(pd,.001)))/(1.+pd*pd*.04);
 if(kod>=10. && metal<.9) r=mix(r,c*(1.3+.25*sin(zaman*5.+vW.y*6.)),min(1.,kod/140.));
 if(aura>0.){ float f=smoothstep(.38,.8,k+.1*sin(vW.y*9.-zaman*9.)); r+=auraR*f*aura*1.1; r=mix(r,r*(.75+auraR*.6),aura*.35); }
 if(kod>.5&&kod<1.5&&me<.5) r=mix(r,desenR*(1.25+.3*sin(zaman*4.+vW.y*5.)),desenle(vP));
 if(kozY>-.9&&kozY<2.6) r=mix(r,auraR*1.3+.75,1.-smoothstep(.02,.075,abs(ks)));
 r=mix(r,flasR,flas); gl_FragColor=vec4(sisle(r,length(cameraPosition-vW)),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}` }); }
// dış çizgi: ters yüz; rengi gövde renginin koyusu
export function cizgiM(u, k = 1, ek) { return new T.ShaderMaterial({ defines: ek ? { EK: 1 } : {}, uniforms: { ...ISIK, ...u, kal: { value: k } }, side: T.BackSide, vertexShader: BAS + ` uniform float kal; void main(){` + GOV + ` vec4 c=projectionMatrix*viewMatrix*w; float q=clamp(c.w,1.,26.); w.xyz+=vN*(.0023*kal*(.55+q*.45)); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; gl_Position.z+=.0004*gl_Position.w; }`, fragmentShader: `varying vec3 vN,vW,vP; varying vec4 vC,vD; uniform float flas,saydam,aura,kozY; uniform vec3 flasR,auraR; ${SIS} void main(){ if(saydam<.99){ vec2 q=floor(gl_FragCoord.xy); if(fract(52.98*fract(dot(q,vec2(.0671,.00584))))>saydam) discard; } vec3 k4=kozY>vP.y?vD.rgb:vC.rgb; if(vD.a*255.>4.&&vD.a*255.<6.&&kozY>vP.y) discard; vec3 r=k4*k4*.16+vec3(.008,.004,.014); r=mix(r,auraR*1.4,aura*.6); r=mix(r,flasR*.15,flas); gl_FragColor=vec4(sisle(r,length(cameraPosition-vW)),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}` }); }
// gölge haritası: kendi geçişimiz, sadece 1. katman
export class Golge {
  constructor(n, gen) { this.gen = gen; const t = this.t = new T.WebGLRenderTarget(n, n, { depthBuffer: true, minFilter: T.NearestFilter, magFilter: T.NearestFilter }); t.depthTexture = new T.DepthTexture(n, n, T.UnsignedIntType); t.depthTexture.compareFunction = T.LessEqualCompare; t.depthTexture.minFilter = t.depthTexture.magFilter = T.LinearFilter; this.k = new T.OrthographicCamera(-gen, gen, gen, -gen, 1, 260); this.k.layers.set(1); this.m = new T.MeshBasicMaterial({ colorWrite: false, side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: 2, polygonOffsetUnits: 4 }); ISIK.golgeT.value = t.depthTexture; ISIK.golgeA.value = 1; ISIK.golgeP.value = 1 / n; this.n = n; }
  ciz(r, s, o) { const k = this.k, y = ISIK.yon.value, b = this.gen * 2 / this.n; k.position.copy(o).addScaledVector(y, 120); k.lookAt(o); k.updateMatrixWorld(); const i = k.matrixWorld.clone().invert(), p = V(0, 0, 0).applyMatrix4(i); const dx = p.x - Math.round(p.x / b) * b, dy = p.y - Math.round(p.y / b) * b; k.position.add(V(dx, dy, 0).applyQuaternion(k.quaternion)); k.updateMatrixWorld(); k.updateProjectionMatrix(); ISIK.golgeX.value.makeTranslation(.5, .5, .5).multiply(new T.Matrix4().makeScale(.5, .5, .5)).multiply(k.projectionMatrix).multiply(k.matrixWorldInverse); const e = s.overrideMaterial, bg = s.background; s.background = null; s.overrideMaterial = this.m; r.setRenderTarget(this.t); r.clear(); r.render(s, k); r.setRenderTarget(null); s.overrideMaterial = e; s.background = bg; }
}
