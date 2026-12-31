// Çizgi film boyaması: iki tonlu gölge, kenar ışığı, saç parlaması, yüz dokusu, vuruş parlaması
import { T, V } from './mat.js';
export const ISIK = { yon: { value: V(.45, .72, .52).normalize() }, renk: { value: new T.Color(1.06, 1.01, .93) }, golge: { value: new T.Color(.5, .52, .74) }, kenar: { value: new T.Color(.85, .93, 1) }, sis: { value: new T.Color(.62, .8, .93) }, sisY: { value: 260 }, sisU: { value: 900 }, zaman: { value: 0 }, golgeT: { value: null }, golgeX: { value: new T.Matrix4() }, golgeA: { value: 0 }, golgeP: { value: 1 / 1024 }, carp: { value: 0 }, nokta: { value: V(0, -999, 0) }, noktaR: { value: new T.Color(0, 0, 0) } };
export const SIS = `uniform vec3 sis; uniform float sisY,sisU,carp; vec3 sisle(vec3 c,float d){ float a=clamp((d-sisY)/(sisU-sisY),0.,1.); c=mix(c,sis,a*a*(3.-2.*a)*.92); if(carp>0.){ float l=dot(c,vec3(.3,.59,.11)); c=mix(c,mix(vec3(.035,.02,.07),vec3(.93,.84,.68),smoothstep(.2,.24,l)),carp); } return c; }`;
export const GLG = `uniform sampler2DShadow golgeT; uniform mat4 golgeX; uniform float golgeA,golgeP; float golgele(vec3 w){ if(golgeA<=0.) return 1.; vec3 c=(golgeX*vec4(w,1.)).xyz; if(c.x<=0.||c.x>=1.||c.y<=0.||c.y>=1.||c.z>=1.) return 1.; float s=texture(golgeT,c+vec3(golgeP*.5,golgeP*.5,0.))+texture(golgeT,c+vec3(-golgeP*.5,golgeP*.5,0.))+texture(golgeT,c+vec3(golgeP*.5,-golgeP*.5,0.))+texture(golgeT,c+vec3(-golgeP*.5,-golgeP*.5,0.)); vec2 e=min(c.xy,1.-c.xy); return mix(1.,smoothstep(.3,.7,s*.25),golgeA*smoothstep(0.,.06,min(e.x,e.y))); }`;
const BAS = `#include <common>
#include <skinning_pars_vertex>
attribute vec4 renk4; varying vec3 vN,vW; varying vec4 vC; varying vec2 vU;
`;
const GOV = `
#include <skinbase_vertex>
vec3 objectNormal=normalize(normal);
#include <skinnormal_vertex>
vec3 transformed=position;
#include <skinning_vertex>
vec4 w=modelMatrix*vec4(transformed,1.); vN=normalize(mat3(modelMatrix)*objectNormal); vC=renk4; vU=uv;`;
export const uni = () => ({ ton: { value: new T.Color(1, 1, 1) }, tonK: { value: 0 }, flas: { value: 0 }, flasR: { value: new T.Color(1, 1, 1) }, aura: { value: 0 }, auraR: { value: new T.Color(1, .6, .2) }, saydam: { value: 1 }, yuz: { value: null }, kare: { value: new T.Vector2(0, 0) } });
export function govdeM(u) { return new T.ShaderMaterial({ uniforms: { ...ISIK, ...u }, vertexShader: BAS + `
#include <shadowmap_pars_vertex>
void main(){` + GOV + ` vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`, fragmentShader: `varying vec3 vN,vW; varying vec4 vC; varying vec2 vU; uniform vec3 yon,renk,golge,kenar,ton,flasR,auraR,nokta,noktaR; uniform float tonK,flas,aura,saydam,zaman; uniform sampler2D yuz; uniform vec2 kare; ${SIS} ${GLG}
vec3 lin(vec3 c){return c*c*(c*.305+.682)+c*.0125;}
void main(){ if(saydam<.99){ vec2 q=floor(gl_FragCoord.xy); if(fract(52.98*fract(dot(q,vec2(.0671,.00584))))>saydam) discard; }
 vec3 n=normalize(vN),v=normalize(cameraPosition-vW); vec3 c=lin(vC.rgb); float kod=vC.a*255.; float me=0.;
 if(vU.x>0.){ vec4 t=texture2D(yuz,(vec2(vU.x,1.-vU.y)+kare)*vec2(.25,.5)); me=t.a; c=mix(c,t.rgb/max(t.a,.001),t.a); }
 c=mix(c,dot(c,vec3(.3,.59,.11))*1.7*lin(ton),tonK*(1.-me));
 float d=dot(n,yon); float g=smoothstep(.02,.07,d)*golgele(vW+n*.09), g2=smoothstep(-.42,-.36,d); vec3 r=c*mix(golge*mix(.8,1.,g2),renk,g);
 if(kod>1.&&kod<3.){ float s=smoothstep(.9,.93,dot(n,normalize(yon+v*.9+vec3(0.,.25,0.)))); r+=c*s*.45*(.4+.6*g)+vec3(.02)*s; }
 float k=1.-max(dot(n,v),0.); r+=kenar*smoothstep(.66,.74,k)*(.10+.22*g)*(1.-me);
 vec3 p=nokta-vW; float pd=length(p); r+=c*noktaR*smoothstep(-.1,.25,dot(n,p/pd))/(1.+pd*pd*.04);
 if(kod>=10.) r=mix(r,c*(1.3+.25*sin(zaman*5.+vW.y*6.)),min(1.,kod/140.));
 if(aura>0.){ float f=smoothstep(.38,.8,k+.1*sin(vW.y*9.-zaman*9.)); r+=auraR*f*aura*1.1; r=mix(r,r*(.75+auraR*.6),aura*.35); }
 r=mix(r,flasR,flas); gl_FragColor=vec4(sisle(r,length(cameraPosition-vW)),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}` }); }
// dış çizgi: ters yüz; rengi gövde renginin koyusu
export function cizgiM(u, k = 1) { return new T.ShaderMaterial({ uniforms: { ...ISIK, ...u, kal: { value: k } }, side: T.BackSide, vertexShader: BAS + ` uniform float kal; void main(){` + GOV + ` vec4 c=projectionMatrix*viewMatrix*w; float q=clamp(c.w,1.,26.); w.xyz+=vN*(.0023*kal*(.55+q*.45)); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; gl_Position.z+=.0004*gl_Position.w; }`, fragmentShader: `varying vec3 vN,vW; varying vec4 vC; uniform float flas,saydam,aura; uniform vec3 flasR,auraR; ${SIS} void main(){ if(saydam<.99){ vec2 q=floor(gl_FragCoord.xy); if(fract(52.98*fract(dot(q,vec2(.0671,.00584))))>saydam) discard; } vec3 r=vC.rgb*vC.rgb*.16+vec3(.008,.004,.014); r=mix(r,auraR*1.4,aura*.6); r=mix(r,flasR*.15,flas); gl_FragColor=vec4(sisle(r,length(cameraPosition-vW)),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}` }); }
// gölge haritası: kendi geçişimiz, sadece 1. katman
export class Golge {
  constructor(n, gen) { this.gen = gen; const t = this.t = new T.WebGLRenderTarget(n, n, { depthBuffer: true, minFilter: T.NearestFilter, magFilter: T.NearestFilter }); t.depthTexture = new T.DepthTexture(n, n, T.UnsignedIntType); t.depthTexture.compareFunction = T.LessEqualCompare; t.depthTexture.minFilter = t.depthTexture.magFilter = T.LinearFilter; this.k = new T.OrthographicCamera(-gen, gen, gen, -gen, 1, 260); this.k.layers.set(1); this.m = new T.MeshBasicMaterial({ colorWrite: false, side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: 2, polygonOffsetUnits: 4 }); ISIK.golgeT.value = t.depthTexture; ISIK.golgeA.value = 1; ISIK.golgeP.value = 1 / n; this.n = n; }
  ciz(r, s, o) { const k = this.k, y = ISIK.yon.value, b = this.gen * 2 / this.n; k.position.copy(o).addScaledVector(y, 120); k.lookAt(o); k.updateMatrixWorld(); const i = k.matrixWorld.clone().invert(), p = V(0, 0, 0).applyMatrix4(i); const dx = p.x - Math.round(p.x / b) * b, dy = p.y - Math.round(p.y / b) * b; k.position.add(V(dx, dy, 0).applyQuaternion(k.quaternion)); k.updateMatrixWorld(); k.updateProjectionMatrix(); ISIK.golgeX.value.makeTranslation(.5, .5, .5).multiply(new T.Matrix4().makeScale(.5, .5, .5)).multiply(k.projectionMatrix).multiply(k.matrixWorldInverse); const e = s.overrideMaterial, bg = s.background; s.background = null; s.overrideMaterial = this.m; r.setRenderTarget(this.t); r.clear(); r.render(s, k); r.setRenderTarget(null); s.overrideMaterial = e; s.background = bg; }
}
