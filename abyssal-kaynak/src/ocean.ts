import * as T from "three";
import { islands, rand } from "./data";
const r = rand(17);
const noise = new T.DataTexture(
  Uint8Array.from({ length: 256 * 256 }, () => r() * 256),
  256,
  256,
  T.RedFormat,
);
noise.wrapS = noise.wrapT = T.RepeatWrapping;
noise.magFilter = noise.minFilter = T.LinearFilter;
noise.needsUpdate = true;
const common = `
uniform float time,day,storm,sw,sunY;
uniform vec3 sun;
uniform sampler2D noiseMap;
varying vec3 v;
float ns(vec2 p){return texture2D(noiseMap,p/256.).r;}
float fbm(vec2 p){
 mat2 m=mat2(1.64,1.2,-1.2,1.64);
 return ns(p)*.52+ns(m*p)*.27+ns(m*m*p)*.14+ns(m*m*m*p)*.07;
}
vec3 horizon(){return mix(mix(vec3(.055,.16,.29),vec3(1.,.589,.343),day),vec3(.74,.903,.96),sw);}
vec3 lightColor(){return mix(mix(vec3(.43,.84,1),vec3(1.,.68,.33),day),vec3(1.,.98,.84),sw);}
`;
export const wave = (x: number, z: number, t: number, a: number) =>
  a *
    (0.115 * Math.sin(x * 0.65 + z * 0.42 + t * 1.33) +
      0.065 * Math.sin(z * 1.14 - x * 0.31 + t * 1.66) +
      0.045 * Math.sin(x * 1.6 + z * 0.73 - t * 1.9)) +
  0.12 * Math.sin(t * 0.05);
export function ocean(scene: T.Scene, low: boolean) {
  const u = {
    time: { value: 0 },
    day: { value: 1 },
    storm: { value: 0 },
    sw: { value: 0 },
    sunY: { value: 0 },
    sun: { value: new T.Vector3() },
    noiseMap: { value: noise },
    amp: { value: 1 },
    shore: { value: Array.from({ length: 4 }, () => new T.Vector3()) },
  };
  const sky = new T.Mesh(
    new T.SphereGeometry(480, 32, 16),
    new T.ShaderMaterial({
      side: T.BackSide,
      uniforms: u,
      depthWrite: false,
      vertexShader: `varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader:
        common +
        `
 void main(){
 vec3 d=normalize(v);float h=max(0.,d.y),dist=length(d-sun);
 vec3 top=mix(mix(vec3(.012,.029,.105),vec3(.099,.32,.585),day),vec3(.049,.435,.758),sw);
 vec3 mid=mix(mix(vec3(.06,.16,.34),vec3(.91,.466,.515),day),vec3(.32,.745,.97),sw);
 vec3 col=mix(mix(horizon(),mid,smoothstep(.0,.21,h)),top,smoothstep(.06,.6,h));
 vec2 uv=d.xz/(h+.088)*2.25+vec2(time*.017,0.);
 float n=fbm(uv+fbm(uv*1.1)*1.32);
 float c=smoothstep(.46-storm*.17,.60,n)*smoothstep(.001,.095,h);
 vec3 clouds=mix(vec3(1.,.79,.53),vec3(.52,.34,.51),smoothstep(.52,.77,n+.13*h));
 col=mix(col,mix(vec3(.08,.145,.265),mix(clouds,vec3(.993,.986,1),sw),day),c*.93);
 col+=smoothstep(.994,1.,ns(floor(d.xy*450.)))*(1.-day)*smoothstep(0.,.25,h);
 vec3 l=lightColor();
 col+=l*(.66*exp(-dist*5.)+.46*exp(-dist*17.))*(1.-c*.63);
 col=mix(col,l*1.52+.25,1.-smoothstep(.052,.054,dist));
 col=mix(col,vec3(.25,.36,.46)*(.55+n),storm*.84);
 if(cameraPosition.y<0.) {
   float shaft=pow(max(0.,sin(45.*d.x+d.y*9.+time*.31)),8.)*.064;
   col=mix(vec3(.008,.116,.206),vec3(.025,.48,.54),clamp(.56+d.y,0.,1.))+vec3(.15,.66,.83)*shaft;
 }
 gl_FragColor=vec4(col,1.);
 }`,
    }),
  );
  sky.renderOrder = -100;
  scene.add(sky);
  const g = new T.PlaneGeometry(2, 2, low ? 114 : 216, low ? 114 : 216);
  g.rotateX(-Math.PI / 2);
  const water = new T.Mesh(
    g,
    new T.ShaderMaterial({
      uniforms: u,
      transparent: true,
      side: T.DoubleSide,
      vertexShader:
        common +
        `
 uniform float amp;
 void main(){
 vec2 q=position.xz;vec2 p=q*(35.+330.*dot(q,q))+modelMatrix[3].xz;
 vec3 a=vec3(dot(p,vec2(.65,.42))+time*1.33,dot(p,vec2(-.31,1.14))+time*1.66,dot(p,vec2(1.6,.73))-time*1.9);
 float y=amp*dot(sin(a),vec3(.115,.065,.045))+.12*sin(time*.05);
 p+=amp*vec2(.08*cos(a.x)-.025*cos(a.y),.04*cos(a.x)+.065*cos(a.y));
 v=vec3(p.x,y,p.y);gl_Position=projectionMatrix*viewMatrix*vec4(v,1.);
 }`,
      fragmentShader:
        common +
        `
 uniform vec3 shore[4];uniform float amp;
 void main(){
 vec3 ray=v-cameraPosition;float len=length(ray); vec3 dir=ray/len;
 vec2 p=v.xz;float bank=70.;
 for(int i=0;i<4;i++)bank=min(bank,distance(shore[i].xy,p)-shore[i].z);
 vec2 s=p*vec2(1.7,4.);
 float f=fbm(.6*s+time*.44),g=fbm(s*.93-vec2(time*.76,0.));
 vec3 a=vec3(dot(p,vec2(.65,.42))+time*1.33,dot(p,vec2(-.31,1.14))+time*1.66,dot(p,vec2(1.6,.73))-time*1.9);
 vec2 slope=amp*mat3x2(.075,.048,-.02,.074,.072,.033)*cos(a);
 vec3 N=normalize(vec3(-slope.x+(f-.5)*.47,1.,-slope.y+(g-.5)*.52));
 vec3 refl=reflect(dir,N);float fres=pow(1.-max(0.,dot(-dir,N)),3.);
 float shallow=(1.-smoothstep(-.8,14.,bank+f*3.));
 vec3 deep=mix(vec3(.015,.149,.3),vec3(.012,.374,.495),smoothstep(-.23,.28,v.y+f*.23));
 vec3 col=mix(deep,vec3(.02,.814,.765),shallow*.93);
 col*=.32+.68*day;
 col=mix(col,mix(vec3(.094,.38,.56)*(.38+.62*day),horizon(),.65*exp(-abs(refl.y)*6.)),.49*fres+.095);
 float streak=abs(normalize(refl.xz).x-normalize(sun.xz).x);
 float spot=length(refl-sun);
 vec3 l=lightColor();
 col+=l*(exp(-spot*5.)*.53+exp(-spot*15.)*1.28+1.1*(1.-smoothstep(.075,.115,spot))+.31*exp(-streak*11.)*max(0.,-dir.z));
 col+=vec3(.37,.9,1.)*smoothstep(.735,.79,f+.11*v.y)*.82;
 float foam=(1.-smoothstep(.1,2.,abs(bank+sin(time*1.4+f*4.)*.55)+g*1.3-1.15));
 col=mix(col,vec3(.84,1,1),foam*smoothstep(.19,.53,f));
 col=mix(col,vec3(.095,.22,.29),storm*.46);
 col=mix(col,horizon(),smoothstep(45.,295.,len)*.92);
 if(cameraPosition.y<-.12)col=vec3(.02,.36,.42)+.45*f;
 gl_FragColor=vec4(col,1.-shallow*.29);
 }`,
    }),
  );
  water.frustumCulled = false;
  water.renderOrder = 1;
  scene.add(water);
  let next = -1;
  return (
    cam: T.Camera,
    t: number,
    day: number,
    sw: number,
    storm: number,
    amp: number,
    sun: T.Vector3,
  ) => {
    sky.position.copy(cam.position);
    water.position.set(
      Math.round(cam.position.x),
      0,
      Math.round(cam.position.z),
    );
    u.time.value = t;
    u.day.value = day;
    u.sw.value = sw;
    u.storm.value = storm;
    u.sun.value.copy(sun);
    u.amp.value = amp;
    if (t > next) {
      next = t + 0.8;
      const d = (o) => Math.hypot(o.x - cam.position.x, o.z - cam.position.z);
      islands
        .slice()
        .sort((a, b) => d(a) - d(b))
        .slice(0, 4)
        .forEach((o, i) => u.shore.value[i].set(o.x, o.z, o.r));
    }
  };
}
