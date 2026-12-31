(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var rr=1e3,To=1001,Tc=1002,Sl=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,ee=1030,k=1031,te=1033,ne=33776,re=33777,A=33778,ie=33779,ae=35840,oe=35841,j=35842,se=35843,ce=36196,le=37492,ue=37496,de=37488,fe=37489,pe=37490,me=37491,he=37808,ge=37809,_e=37810,ve=37811,ye=37812,be=37813,xe=37814,Se=37815,Ce=37816,we=37817,Te=37818,Ee=37819,et=37820,tt=37821,nt=36492,rt=36494,it=36495,at=36283,ot=36284,st=36285,ct=36286,lt=2300,ut=2301,dt=2302,ft=2303,M=2400,pt=2401,mt=2402,ht=3200,gt=`srgb`,N=`srgb-linear`,_t=`linear`,P=`srgb`,vt=7680,yt=35044,bt=2e3;function xt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var St={};function Ct(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function wt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function F(...e){e=wt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function I(...e){e=wt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Tt(...e){let t=e.join(` `);t in St||(St[t]=!0,F(...e))}var Et={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},en=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},tn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),nn=Math.PI/180,rn=180/Math.PI;function an(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(tn[e&255]+tn[e>>8&255]+tn[e>>16&255]+tn[e>>24&255]+`-`+tn[t&255]+tn[t>>8&255]+`-`+tn[t>>16&15|64]+tn[t>>24&255]+`-`+tn[n&63|128]+tn[n>>8&255]+`-`+tn[n>>16&255]+tn[n>>24&255]+tn[r&255]+tn[r>>8&255]+tn[r>>16&255]+tn[r>>24&255]).toLowerCase()}function L(e,t,n){return Math.max(t,Math.min(n,e))}function on(e,t,n){return(1-n)*e+n*t}function sn(e){return 2**Math.floor(Math.log2(e))}function cn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var R=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=L(this.x,e.x,t.x),this.y=L(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=L(this.x,e,t),this.y=L(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(L(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(L(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ln=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:F(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(L(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=L(this.x,e.x,t.x),this.y=L(this.y,e.y,t.y),this.z=L(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=L(this.x,e,t),this.y=L(this.y,e,t),this.z=L(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(L(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return un.copy(this).projectOnVector(e),this.sub(un)}reflect(e){return this.sub(un.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(L(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},un=new z,dn=new ln,B=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Tt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(fn.makeScale(e,t)),this}rotate(e){return Tt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(fn.makeRotation(-e)),this}translate(e,t){return Tt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(fn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},fn=new B,pn=new B().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mn=new B().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),hn=function(){let e={enabled:!0,workingColorSpace:N,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=gn(e.r),e.g=gn(e.g),e.b=gn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=_n(e.r),e.g=_n(e.g),e.b=_n(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?_t:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[N]:{primaries:t,whitePoint:r,transfer:_t,toXYZ:pn,fromXYZ:mn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:gt},outputColorSpaceConfig:{drawingBufferColorSpace:gt}},[gt]:{primaries:t,whitePoint:r,transfer:P,toXYZ:pn,fromXYZ:mn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:gt}}}),e}();function gn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function _n(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var vn,yn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{vn===void 0&&(vn=xt(`canvas`)),vn.width=e.width,vn.height=e.height;let t=vn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=vn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=xt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=gn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(gn(t[e]/255)*255):t[e]=gn(t[e]);return{data:t,width:e.width,height:e.height}}return F(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},bn=0,xn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bn++}),this.uuid=an(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Sn(r[t].image)):e.push(Sn(r[t]))}else e=Sn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Sn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?yn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(F(`Texture: Unable to serialize Texture.`),{})}var Cn=0,wn=new z,Tn=class e extends en{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=To,i=To,a=o,s=c,u=w,d=l,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cn++}),this.uuid=an(),this.name=``,this.source=new xn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=d,this.offset=new R(0,0),this.repeat=new R(1,1),this.center=new R(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new B,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wn).x}get height(){return this.source.getSize(wn).y}get depth(){return this.source.getSize(wn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){F(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?F(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rr:e.x-=Math.floor(e.x);break;case To:e.x=e.x<0?0:1;break;case Tc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case rr:e.y-=Math.floor(e.y);break;case To:e.y=e.y<0?0:1;break;case Tc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null,Tn.DEFAULT_MAPPING=300,Tn.DEFAULT_ANISOTROPY=1;var En=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=L(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=L(this.x,e.x,t.x),this.y=L(this.y,e.y,t.y),this.z=L(this.z,e.z,t.z),this.w=L(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=L(this.x,e,t),this.y=L(this.y,e,t),this.z=L(this.z,e,t),this.w=L(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(L(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},er=class extends en{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new En(0,0,e,t),this.scissorTest=!1,this.viewport=new En(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Tn({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new xn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},tr=class extends er{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},nr=class extends Tn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Sl,this.minFilter=Sl,this.wrapR=To,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends Tn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Sl,this.minFilter=Sl,this.wrapR=To,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ir=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ar.setFromMatrixColumn(e,0).length(),i=1/ar.setFromMatrixColumn(e,1).length(),a=1/ar.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sr,e,cr)}lookAt(e,t,n){let r=this.elements;return dr.subVectors(e,t),dr.lengthSq()===0&&(dr.z=1),dr.normalize(),lr.crossVectors(n,dr),lr.lengthSq()===0&&(Math.abs(n.z)===1?dr.x+=1e-4:dr.z+=1e-4,dr.normalize(),lr.crossVectors(n,dr)),lr.normalize(),ur.crossVectors(dr,lr),r[0]=lr.x,r[4]=ur.x,r[8]=dr.x,r[1]=lr.y,r[5]=ur.y,r[9]=dr.y,r[2]=lr.z,r[6]=ur.z,r[10]=dr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],te=r[10],ne=r[14],re=r[3],A=r[7],ie=r[11],ae=r[15];return i[0]=a*x+o*T+s*ee+c*re,i[4]=a*S+o*E+s*k+c*A,i[8]=a*C+o*D+s*te+c*ie,i[12]=a*w+o*O+s*ne+c*ae,i[1]=l*x+u*T+d*ee+f*re,i[5]=l*S+u*E+d*k+f*A,i[9]=l*C+u*D+d*te+f*ie,i[13]=l*w+u*O+d*ne+f*ae,i[2]=p*x+m*T+h*ee+g*re,i[6]=p*S+m*E+h*k+g*A,i[10]=p*C+m*D+h*te+g*ie,i[14]=p*w+m*O+h*ne+g*ae,i[3]=_*x+v*T+y*ee+b*re,i[7]=_*S+v*E+y*k+b*A,i[11]=_*C+v*D+y*te+b*ie,i[15]=_*w+v*O+y*ne+b*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ar.set(r[0],r[1],r[2]).length(),o=ar.set(r[4],r[5],r[6]).length(),s=ar.set(r[8],r[9],r[10]).length();i<0&&(a=-a),or.copy(this);let c=1/a,l=1/o,u=1/s;return or.elements[0]*=c,or.elements[1]*=c,or.elements[2]*=c,or.elements[4]*=l,or.elements[5]*=l,or.elements[6]*=l,or.elements[8]*=u,or.elements[9]*=u,or.elements[10]*=u,t.setFromRotationMatrix(or),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=bt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=bt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ar=new z,or=new ir,sr=new z(0,0,0),cr=new z(1,1,1),lr=new z,ur=new z,dr=new z,fr=new ir,pr=new ln,mr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(L(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-L(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(L(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-L(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(L(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-L(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:F(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pr.setFromEuler(this),this.setFromQuaternion(pr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mr.DEFAULT_ORDER=`XYZ`;var hr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},gr=0,_r=new z,vr=new ln,yr=new ir,br=new z,xr=new z,Sr=new z,Cr=new ln,wr=new z(1,0,0),Tr=new z(0,1,0),Er=new z(0,0,1),ei={type:`added`},ti={type:`removed`},ni={type:`childadded`,child:null},ri={type:`childremoved`,child:null},ii=!0,ai=!0,oi=class e extends en{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gr++}),this.uuid=an(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new z,n=new mr,r=new ln,i=new z(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ir},normalMatrix:{value:new B}}),this.matrix=new ir,this.matrixWorld=new ir,this.matrixAutoUpdate=ii,this.matrixWorldAutoUpdate=ai,this.matrixWorldNeedsUpdate=!1,this.layers=new hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.multiply(vr),this}rotateOnWorldAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.premultiply(vr),this}rotateX(e){return this.rotateOnAxis(wr,e)}rotateY(e){return this.rotateOnAxis(Tr,e)}rotateZ(e){return this.rotateOnAxis(Er,e)}translateOnAxis(e,t){return _r.copy(e).applyQuaternion(this.quaternion),this.position.add(_r.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wr,e)}translateY(e){return this.translateOnAxis(Tr,e)}translateZ(e){return this.translateOnAxis(Er,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?br.copy(e):br.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yr.lookAt(xr,br,this.up):yr.lookAt(br,xr,this.up),this.quaternion.setFromRotationMatrix(yr),r&&(yr.extractRotation(r.matrixWorld),vr.setFromRotationMatrix(yr),this.quaternion.premultiply(vr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?I(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ei),ni.child=e,this.dispatchEvent(ni),ni.child=null):I(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ti),ri.child=e,this.dispatchEvent(ri),ri.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yr.multiply(e.parent.matrixWorld)),e.applyMatrix4(yr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ei),ni.child=e,this.dispatchEvent(ni),ni.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,e,Sr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,Cr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Tt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ii}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Tt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ii=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Tt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ai}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Tt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ai=e}};oi.DEFAULT_UP=new z(0,1,0);var si=class extends oi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ci={type:`move`},li=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ci)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new si;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ui={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},di={h:0,s:0,l:0},fi={h:0,s:0,l:0};function pi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var V=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,hn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=hn.workingColorSpace){return this.r=e,this.g=t,this.b=n,hn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=hn.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=L(t,0,1),n=L(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=pi(i,r,e+1/3),this.g=pi(i,r,e),this.b=pi(i,r,e-1/3)}return hn.colorSpaceToWorking(this,r),this}setStyle(e,t=gt){function n(t){t!==void 0&&parseFloat(t)<1&&F(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:F(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);F(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gt){let n=ui[e.toLowerCase()];return n===void 0?F(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gn(e.r),this.g=gn(e.g),this.b=gn(e.b),this}copyLinearToSRGB(e){return this.r=_n(e.r),this.g=_n(e.g),this.b=_n(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gt){return hn.workingToColorSpace(mi.copy(this),e),Math.round(L(mi.r*255,0,255))*65536+Math.round(L(mi.g*255,0,255))*256+Math.round(L(mi.b*255,0,255))}getHexString(e=gt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=hn.workingColorSpace){hn.workingToColorSpace(mi.copy(this),t);let n=mi.r,r=mi.g,i=mi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=hn.workingColorSpace){return hn.workingToColorSpace(mi.copy(this),t),e.r=mi.r,e.g=mi.g,e.b=mi.b,e}getStyle(e=gt){hn.workingToColorSpace(mi.copy(this),e);let t=mi.r,n=mi.g,r=mi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(di),this.setHSL(di.h+e,di.s+t,di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(di),e.getHSL(fi),di.s===0&&(di.h=fi.h),fi.s===0&&(fi.h=di.h);let n=on(di.h,fi.h,t),r=on(di.s,fi.s,t),i=on(di.l,fi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mi=new V;V.NAMES=ui;var hi=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new V(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},gi=class extends oi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mr,this.environmentIntensity=1,this.environmentRotation=new mr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_i=new z,vi=new z,yi=new z,bi=new z,xi=new z,Si=new z,Ci=new z,wi=new z,Ti=new z,Ei=new z,ea=new En,ta=new En,na=new En,ra=class e{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),_i.subVectors(e,t),r.cross(_i);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){_i.subVectors(r,t),vi.subVectors(n,t),yi.subVectors(e,t);let a=_i.dot(_i),o=_i.dot(vi),s=_i.dot(yi),c=vi.dot(vi),l=vi.dot(yi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,bi)!==null&&bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,bi)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,bi.x),s.addScaledVector(a,bi.y),s.addScaledVector(o,bi.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ea.setScalar(0),ta.setScalar(0),na.setScalar(0),ea.fromBufferAttribute(e,t),ta.fromBufferAttribute(e,n),na.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ea,i.x),a.addScaledVector(ta,i.y),a.addScaledVector(na,i.z),a}static isFrontFacing(e,t,n,r){return _i.subVectors(n,t),vi.subVectors(e,t),_i.cross(vi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),_i.cross(vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;xi.subVectors(r,n),Si.subVectors(i,n),wi.subVectors(e,n);let s=xi.dot(wi),c=Si.dot(wi);if(s<=0&&c<=0)return t.copy(n);Ti.subVectors(e,r);let l=xi.dot(Ti),u=Si.dot(Ti);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(xi,a);Ei.subVectors(e,i);let f=xi.dot(Ei),p=Si.dot(Ei);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Si,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Ci.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Ci,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(xi,a).addScaledVector(Si,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ia=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(oa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(oa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=oa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,oa):oa.fromBufferAttribute(r,t),oa.applyMatrix4(e.matrixWorld),this.expandByPoint(oa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),sa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),sa.copy(e.boundingBox)),sa.applyMatrix4(e.matrixWorld),this.union(sa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,oa),oa.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ma),ha.subVectors(this.max,ma),ca.subVectors(e.a,ma),la.subVectors(e.b,ma),ua.subVectors(e.c,ma),!ya(va,ca,la,ua,ha)))return!1;da.subVectors(la,ca),fa.subVectors(ua,la),pa.subVectors(ca,ua);let t=[0,-da.z,da.y,0,-fa.z,fa.y,0,-pa.z,pa.y,da.z,0,-da.x,fa.z,0,-fa.x,pa.z,0,-pa.x,-da.y,da.x,0,-fa.y,fa.x,0,-pa.y,pa.x,0];return ya(t,ca,la,ua,ha)?(ga.crossVectors(da,fa),t=[ga.x,ga.y,ga.z],ya(t,ca,la,ua,ha)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(aa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),aa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),aa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),aa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),aa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),aa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),aa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),aa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(aa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},aa=[new z,new z,new z,new z,new z,new z,new z,new z],oa=new z,sa=new ia,ca=new z,la=new z,ua=new z,da=new z,fa=new z,pa=new z,ma=new z,ha=new z,ga=new z,_a=new z,va=[1,0,0,0,1,0,0,0,1];function ya(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){_a.fromArray(e,a);let o=i.x*Math.abs(_a.x)+i.y*Math.abs(_a.y)+i.z*Math.abs(_a.z),s=t.dot(_a),c=n.dot(_a),l=r.dot(_a);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ba=new z,xa=new R,Sa=0,Ca=class extends en{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sa++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=yt,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:cn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyMatrix3(e),this.setXY(t,xa.x,xa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.applyMatrix3(e),this.setXYZ(t,ba.x,ba.y,ba.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.applyMatrix4(e),this.setXYZ(t,ba.x,ba.y,ba.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.applyNormalMatrix(e),this.setXYZ(t,ba.x,ba.y,ba.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.transformDirection(e),this.setXYZ(t,ba.x,ba.y,ba.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=cn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=cn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},wa=class extends Ca{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ta=class extends Ca{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Ea=class extends Ca{constructor(e,t,n){super(new Float32Array(e),t,n)}},eo=new ia,to=new z,no=new z,ro=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?eo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;to.subVectors(e,this.center);let t=to.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(to,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(no.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(to.copy(e.center).add(no)),this.expandByPoint(to.copy(e.center).sub(no)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},io=0,ao=new ir,oo=new oi,so=new z,co=new ia,lo=new ia,uo=new z,fo=new z,po=new z,mo=class e extends en{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:io++}),this.uuid=an(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?Ta:wa)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new B().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ao.makeRotationFromQuaternion(e),this.applyMatrix4(ao),this}rotateX(e){return ao.makeRotationX(e),this.applyMatrix4(ao),this}rotateY(e){return ao.makeRotationY(e),this.applyMatrix4(ao),this}rotateZ(e){return ao.makeRotationZ(e),this.applyMatrix4(ao),this}translate(e,t,n){return ao.makeTranslation(e,t,n),this.applyMatrix4(ao),this}scale(e,t,n){return ao.makeScale(e,t,n),this.applyMatrix4(ao),this}lookAt(e){return oo.lookAt(e),oo.updateMatrix(),this.applyMatrix4(oo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(so).negate(),this.translate(so.x,so.y,so.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Ea(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&F(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ia);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)I(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];co.setFromBufferAttribute(n),this.morphTargetsRelative?(fo.addVectors(this.boundingBox.min,co.min),po.addVectors(this.boundingBox.max,co.max),this.boundingBox.expandByPoint(fo),this.boundingBox.expandByPoint(po)):(this.boundingBox.expandByPoint(co.min),this.boundingBox.expandByPoint(co.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&I(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ro);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)I(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new z,1/0);else if(e){let n=this.boundingSphere.center;if(co.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];lo.setFromBufferAttribute(n),this.morphTargetsRelative?(fo.addVectors(co.min,lo.min),po.addVectors(co.max,lo.max),co.expandByPoint(fo),co.expandByPoint(po)):(co.expandByPoint(lo.min),co.expandByPoint(lo.max))}co.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)uo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(uo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)uo.fromBufferAttribute(a,t),o&&(so.fromBufferAttribute(e,t),uo.add(so)),r=Math.max(r,n.distanceToSquared(uo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&I(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){I(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Ca(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new z,s[e]=new z;let l=new z,u=new z,d=new z,f=new R,p=new R,m=new R,h=new z,g=new z;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new z,b=new z,x=new z,S=new z;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Ca(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new z,i=new z,a=new z,o=new z,s=new z,c=new z,l=new z,u=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)uo.fromBufferAttribute(e,t),uo.normalize(),e.setXYZ(t,uo.x,uo.y,uo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Ca(a,r,i)}if(this.index===null)return F(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ho=new z,go=new z,_o=new B,vo=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ho.subVectors(n,t).cross(go.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ho),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||_o.getNormalMatrix(e),r=this.coplanarPoint(ho).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},yo=0,bo=class extends en{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yo++}),this.uuid=an(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new V(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vt,this.stencilZFail=vt,this.stencilZPass=vt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){F(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?F(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new V().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new vo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new R().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new R().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},xo=new z,So=new z,Co=new z,wo=new z,t=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xo)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xo.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xo.copy(this.origin).addScaledVector(this.direction,t),xo.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){So.copy(e).add(t).multiplyScalar(.5),Co.copy(t).sub(e).normalize(),wo.copy(this.origin).sub(So);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Co),o=wo.dot(this.direction),s=-wo.dot(Co),c=wo.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(So).addScaledVector(Co,d),f}intersectSphere(e,t){if(e.radius<0)return null;xo.subVectors(e.center,this.origin);let n=xo.dot(this.direction),r=xo.dot(xo)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,xo)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,k,te,ne,re;if(y>=b&&y>=x?(w=s,D=u,k=p,re=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,te=_,ne=v):(S=l,C=c,T=f,E=d,O=h,ee=m,te=v,ne=_)):b>=x?(w=c,D=d,k=m,re=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,te=v,ne=g):(S=s,C=l,T=u,E=f,O=p,ee=h,te=g,ne=v)):(w=l,D=f,k=h,re=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,te=g,ne=_):(S=c,C=s,T=d,E=u,O=m,ee=p,te=_,ne=g)),w===0)return null;let A=S/w,ie=C/w,ae=1/w,oe=T-A*D,j=E-ie*D,se=O-A*k,ce=ee-ie*k,le=te-A*re,ue=ne-ie*re,de=le*ce-ue*se,fe=oe*ue-j*le,pe=se*j-ce*oe;if(r){if(de<0||fe<0||pe<0)return null}else if((de<0||fe<0||pe<0)&&(de>0||fe>0||pe>0))return null;let me=de+fe+pe;if(me===0)return null;let he=ae*(de*D+fe*k+pe*re);return(me>0?he<0:he>0)?null:this.at(he/me,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Eo=class extends bo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new V(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},es=new ir,ts=new t,ns=new ro,rs=new z,is=new z,as=new z,os=new z,ss=new z,cs=new z,ls=new z,us=new R,ds=new R,fs=new R,ps=new En,ms=new En,hs=new z,gs=new z,_s=class extends oi{constructor(e=new mo,t=new Eo){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){ms.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(ps.fromBufferAttribute(a[e],t),o?ms.addScaledVector(ps,r):ms.addScaledVector(ps.sub(n),r))}n.add(ms)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ns.copy(n.boundingSphere),ns.applyMatrix4(i),ts.copy(e.ray).recast(e.near),ns.containsPoint(ts.origin)===!1&&(ts.intersectSphere(ns,rs)===null||ts.origin.distanceToSquared(rs)>(e.far-e.near)**2)||(es.copy(i).invert(),ts.copy(e.ray).applyMatrix4(es),(n.boundingBox===null||ts.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ts)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=vs(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=vs(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=vs(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=vs(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function vs(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,is),e.getVertexAttribute(`position`,c,as),e.getVertexAttribute(`position`,l,os);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;gs.copy(s),gs.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(gs);return c<n.near||c>n.far?null:{distance:c,point:gs.clone(),object:e}}(e,t,n,r,is,as,os,hs);if(u){let t=new z;ra.getBarycoord(hs,is,as,os,t),i&&(e.getVertexAttribute(`uv`,s,us),e.getVertexAttribute(`uv`,c,ds),e.getVertexAttribute(`uv`,l,fs),u.uv=new R().addScaledVector(us,t.x).addScaledVector(ds,t.y).addScaledVector(fs,t.z)),a&&(e.getVertexAttribute(`uv1`,s,us),e.getVertexAttribute(`uv1`,c,ds),e.getVertexAttribute(`uv1`,l,fs),u.uv1=new R().addScaledVector(us,t.x).addScaledVector(ds,t.y).addScaledVector(fs,t.z)),o&&(e.getVertexAttribute(`normal`,s,ss),e.getVertexAttribute(`normal`,c,cs),e.getVertexAttribute(`normal`,l,ls),u.normal=new z().addScaledVector(ss,t.x).addScaledVector(cs,t.y).addScaledVector(ls,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new z,materialIndex:0};ra.getNormal(is,as,os,n.normal),u.face=n,u.barycoord=t}return u}var ys=class extends Tn{constructor(e=null,t=1,n=1,r,i,a,o,s,c=Sl,l=Sl,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bs=class extends Ca{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xs=new ir,Ss=new ir,Cs=[],ws=new ia,Ts=new ir,Es=new _s,ec=new ro,tc=class extends _s{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Ts)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ia),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xs),ws.copy(e.boundingBox).applyMatrix4(xs),this.boundingBox.union(ws)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ro),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xs),ec.copy(e.boundingSphere).applyMatrix4(xs),this.boundingSphere.union(ec)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Es.geometry=this.geometry,Es.material=this.material,Es.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ec.copy(this.boundingSphere),ec.applyMatrix4(n),e.ray.intersectsSphere(ec)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,xs),Ss.multiplyMatrices(n,xs),Es.matrixWorld=Ss,Es.raycast(e,Cs);for(let e=0,n=Cs.length;e<n;e++){let n=Cs[e];n.instanceId=i,n.object=this,t.push(n)}Cs.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new bs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ys(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},nc=new ro,rc=new R(.5,.5),ic=new z,ac=class{constructor(e=new vo,t=new vo,n=new vo,r=new vo,i=new vo,a=new vo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=bt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),nc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),nc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(nc)}intersectsSprite(e){return nc.center.set(0,0,0),nc.radius=.7071067811865476+rc.distanceTo(e.center),nc.applyMatrix4(e.matrixWorld),this.intersectsSphere(nc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ic.x=r.normal.x>0?e.max.x:e.min.x,ic.y=r.normal.y>0?e.max.y:e.min.y,ic.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ic)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},oc=new ir,sc=class e{constructor(){this.coordinateSystem=bt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];oc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ac),n[e].setFromProjectionMatrix(oc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ac),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},cc=class extends bo{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new V(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},lc=new ir,uc=new t,dc=new ro,fc=new z,pc=class extends oi{constructor(e=new mo,t=new cc){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dc.copy(n.boundingSphere),dc.applyMatrix4(r),dc.radius+=i,e.ray.intersectsSphere(dc)===!1)return;lc.copy(r).invert(),uc.copy(e.ray).applyMatrix4(lc);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);fc.fromBufferAttribute(l,n),mc(fc,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)fc.fromBufferAttribute(l,a),mc(fc,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function mc(e,t,n,r,i,a,o){let s=uc.distanceSqToPoint(e);if(s<n){let n=new z;uc.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var hc=class extends Tn{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},gc=class extends Tn{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},_c=class extends Tn{constructor(e,t,n=m,r,i,a,o=Sl,s=Sl,c,l=T,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},vc=class extends _c{constructor(e,t=m,n=301,r,i,a=Sl,o=Sl,s,c=T){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},yc=class extends Tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},bc=class e extends mo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Ea(c,3)),this.setAttribute(`normal`,new Ea(l,3)),this.setAttribute(`uv`,new Ea(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new z;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},xc=class e extends mo{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new z,r=new z,i=new z;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new z;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new z;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new z,t=new z,n=new z,r=new z,o=new R,s=new R,c=new R;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new Ea(i,3)),this.setAttribute(`normal`,new Ea(i.slice(),3)),this.setAttribute(`uv`,new Ea(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Sc=class e extends xc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Cc=class e extends mo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Ea(p,3)),this.setAttribute(`normal`,new Ea(m,3)),this.setAttribute(`uv`,new Ea(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function wc(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Ec(i))i.isRenderTargetTexture?(F(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Ec(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function n(e){let t={};for(let n=0;n<e.length;n++){let r=wc(e[n]);for(let e in r)t[e]=r[e]}return t}function Ec(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function el(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:hn.workingColorSpace}var tl={clone:wc,merge:n},nl=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rl=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,il=class extends bo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nl,this.fragmentShader=rl,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=wc(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new V().setHex(r.value);break;case`v2`:this.uniforms[n].value=new R().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new En().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ir().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},al=class extends il{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},ol=class extends bo{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new V(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new V(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new R(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mr,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},sl=class extends bo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ht,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cl=class extends bo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ll(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function ul(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var dl=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},fl=class extends dl{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:M,endingEnd:M}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case pt:i=e,o=2*t-n;break;case mt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case pt:a=e,s=2*n-t;break;case mt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},pl=class extends dl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ml=class extends dl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},hl=class extends dl{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=vl(n,t,g,y,r);i[p]=gl(x,o,_,b,m)}return i}};function gl(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function _l(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function vl(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=gl(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=_l(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var yl=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ll(t,this.TimeBufferType),this.values=ll(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ll(e.times,Array),values:ll(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),ul(e.settings)&&(n.settings={inTangents:ll(e.settings.inTangents,Array),outTangents:ll(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new hl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case lt:t=this.InterpolantFactoryMethodDiscrete;break;case ut:t=this.InterpolantFactoryMethodLinear;break;case dt:t=this.InterpolantFactoryMethodSmooth;break;case ft:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return F(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lt;case this.InterpolantFactoryMethodLinear:return ut;case this.InterpolantFactoryMethodSmooth:return dt;case this.InterpolantFactoryMethodBezier:return ft}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ul(this.settings)&&(bl(this.settings.inTangents,e),bl(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ul(this.settings)&&(xl(this.settings.inTangents,e),xl(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(I(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(I(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){I(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){I(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){I(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===dt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,ul(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function bl(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function xl(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}yl.prototype.ValueTypeName=``,yl.prototype.TimeBufferType=Float32Array,yl.prototype.ValueBufferType=Float32Array,yl.prototype.DefaultInterpolation=ut;var r=class extends yl{constructor(e,t,n){super(e,t,n)}};r.prototype.ValueTypeName=`bool`,r.prototype.ValueBufferType=Array,r.prototype.DefaultInterpolation=lt,r.prototype.InterpolantFactoryMethodLinear=void 0,r.prototype.InterpolantFactoryMethodSmooth=void 0;var Cl=class extends yl{constructor(e,t,n,r){super(e,t,n,r)}};Cl.prototype.ValueTypeName=`color`;var wl=class extends yl{constructor(e,t,n,r){super(e,t,n,r)}};wl.prototype.ValueTypeName=`number`;var Tl=class extends dl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ln.slerpFlat(i,0,a,c-o,a,c,s);return i}},El=class extends yl{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Tl(this.times,this.values,this.getValueSize(),e)}};El.prototype.ValueTypeName=`quaternion`,El.prototype.InterpolantFactoryMethodSmooth=void 0;var eu=class extends yl{constructor(e,t,n){super(e,t,n)}};eu.prototype.ValueTypeName=`string`,eu.prototype.ValueBufferType=Array,eu.prototype.DefaultInterpolation=lt,eu.prototype.InterpolantFactoryMethodLinear=void 0,eu.prototype.InterpolantFactoryMethodSmooth=void 0;var tu=class extends yl{constructor(e,t,n,r){super(e,t,n,r)}};tu.prototype.ValueTypeName=`vector`;var nu=class extends oi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new V(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ru=class extends nu{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(oi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new V(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},iu=new ir,au=new z,ou=new z,su=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new R(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new ir,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ac,this._frameExtents=new R(1,1),this._viewportCount=1,this._viewports=[new En(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;au.setFromMatrixPosition(e.matrixWorld),t.position.copy(au),ou.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ou),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){iu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(iu,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(iu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},cu=new z,lu=new ln,uu=new z,du=class extends oi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ir,this.projectionMatrix=new ir,this.projectionMatrixInverse=new ir,this.coordinateSystem=bt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(cu,lu,uu),uu.x===1&&uu.y===1&&uu.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cu,lu,uu.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(cu,lu,uu),uu.x===1&&uu.y===1&&uu.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cu,lu,uu.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},fu=new z,pu=new R,mu=new R,hu=class extends du{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=rn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(nn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rn*2*Math.atan(Math.tan(nn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fu.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fu.x,fu.y).multiplyScalar(-e/fu.z),fu.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fu.x,fu.y).multiplyScalar(-e/fu.z)}getViewSize(e,t){return this.getViewBounds(e,pu,mu),t.subVectors(mu,pu)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(nn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},gu=class extends su{constructor(){super(new hu(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=rn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},_u=class extends nu{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(oi.DEFAULT_UP),this.updateMatrix(),this.target=new oi,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new gu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},vu=class extends su{constructor(){super(new hu(90,1,.5,500)),this.isPointLightShadow=!0}},yu=class extends nu{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new vu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},bu=class extends du{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},xu=class extends su{constructor(){super(new bu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Su=class extends nu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(oi.DEFAULT_UP),this.updateMatrix(),this.target=new oi,this.shadow=new xu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Cu=-90,wu=1,Tu=class extends oi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new hu(Cu,wu,e,t);r.layers=this.layers,this.add(r);let i=new hu(Cu,wu,e,t);i.layers=this.layers,this.add(i);let a=new hu(Cu,wu,e,t);a.layers=this.layers,this.add(a);let o=new hu(Cu,wu,e,t);o.layers=this.layers,this.add(o);let s=new hu(Cu,wu,e,t);s.layers=this.layers,this.add(s);let c=new hu(Cu,wu,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Eu=class extends hu{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ed=RegExp(`[\\[\\]\\.:\\/]`,`g`),td=`[^\\[\\]\\.:\\/]`,nd=`((?:WC+[\\/:])*)`.replace(`WC`,td),rd=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,td),id=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,td),ad=RegExp(`^`+nd+`([^\\[\\]:\\/]+)?`+rd+id+`$`),od=[`material`,`materials`,`bones`,`map`],sd=[`__proto__`,`constructor`,`prototype`],cd=class{constructor(e,t,n){let r=n||ld.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ld=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ed,``)}static parseTrackName(e){let t=ad.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);od.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){F(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(sd.includes(r)||sd.includes(n.objectIndex)||sd.includes(i)||sd.includes(a)){I(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){I(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){I(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){I(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){I(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){I(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){I(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){I(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){I(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){I(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){I(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){I(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function ud(e,t,n,r){let i=function(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case ee:case k:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case te:return e*t*4/i.components*i.byteLength;case ne:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case A:case ie:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case oe:case se:return Math.max(e,16)*Math.max(t,8)/4;case ae:case j:return Math.max(e,8)*Math.max(t,8)/2;case ce:case le:case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ue:case pe:case me:case he:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ge:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case _e:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ee:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case et:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case tt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case nt:case rt:case it:return Math.ceil(e/4)*Math.ceil(t/4)*16;case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*8;case st:case ct:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}ld.Composite=cd,ld.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ld.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ld.prototype.GetterByBindingType=[ld.prototype._getValue_direct,ld.prototype._getValue_array,ld.prototype._getValue_arrayElement,ld.prototype._getValue_toArray],ld.prototype.SetterByBindingTypeAndVersioning=[[ld.prototype._setValue_direct,ld.prototype._setValue_direct_setNeedsUpdate,ld.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ld.prototype._setValue_array,ld.prototype._setValue_array_setNeedsUpdate,ld.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ld.prototype._setValue_arrayElement,ld.prototype._setValue_arrayElement_setNeedsUpdate,ld.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ld.prototype._setValue_fromArray,ld.prototype._setValue_fromArray_setNeedsUpdate,ld.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?F(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function dd(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function fd(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var pd={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},md=class extends tr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new hc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new bc(5,5,5),i=new il({name:`CubemapFromEquirect`,uniforms:wc(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new _s(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new Tu(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},hd=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Tu(1,10,null),this._boxMesh=new _s(new bc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=yd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function gd(e,t,n){return new md(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:N,depthBuffer:n})}function _d(e,t,n){return new il({name:e,uniforms:t,vertexShader:pd.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function vd(e){return _d(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function yd(e){return _d(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var bd=256,xd=256,Sd=512,Cd=class{constructor(e){this._cubeMapGenerator=new hd(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(sn(6/i),16),bd),s=Math.min(2*a,xd),c=2/s,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=gd(a,!1,!1),n.texture.minFilter=o);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=_d(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(sn(n),xd),Sd);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=gd(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},H={common:{diffuse:{value:new V(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new B}},envmap:{envMap:{value:null},envMapRotation:{value:new B},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new B}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new B}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new B},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new B},normalScale:{value:new R(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new B},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new B}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new B}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new B}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new V(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new V(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0},uvTransform:{value:new B}},sprite:{diffuse:{value:new V(0xffffff)},opacity:{value:1},center:{value:new R(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}}},wd={basic:{uniforms:n([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.fog]),vertexShader:pd.meshbasic_vert,fragmentShader:pd.meshbasic_frag},lambert:{uniforms:n([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.fog,H.lights,{emissive:{value:new V(0)},envMapIntensity:{value:1}}]),vertexShader:pd.meshlambert_vert,fragmentShader:pd.meshlambert_frag},phong:{uniforms:n([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.fog,H.lights,{emissive:{value:new V(0)},specular:{value:new V(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pd.meshphong_vert,fragmentShader:pd.meshphong_frag},standard:{uniforms:n([H.common,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.roughnessmap,H.metalnessmap,H.fog,H.lights,{emissive:{value:new V(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pd.meshphysical_vert,fragmentShader:pd.meshphysical_frag},toon:{uniforms:n([H.common,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.gradientmap,H.fog,H.lights,{emissive:{value:new V(0)}}]),vertexShader:pd.meshtoon_vert,fragmentShader:pd.meshtoon_frag},matcap:{uniforms:n([H.common,H.bumpmap,H.normalmap,H.displacementmap,H.fog,{matcap:{value:null}}]),vertexShader:pd.meshmatcap_vert,fragmentShader:pd.meshmatcap_frag},points:{uniforms:n([H.points,H.fog]),vertexShader:pd.points_vert,fragmentShader:pd.points_frag},dashed:{uniforms:n([H.common,H.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pd.linedashed_vert,fragmentShader:pd.linedashed_frag},depth:{uniforms:n([H.common,H.displacementmap]),vertexShader:pd.depth_vert,fragmentShader:pd.depth_frag},normal:{uniforms:n([H.common,H.bumpmap,H.normalmap,H.displacementmap,{opacity:{value:1}}]),vertexShader:pd.meshnormal_vert,fragmentShader:pd.meshnormal_frag},sprite:{uniforms:n([H.sprite,H.fog]),vertexShader:pd.sprite_vert,fragmentShader:pd.sprite_frag},background:{uniforms:{uvTransform:{value:new B},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pd.background_vert,fragmentShader:pd.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new B}},vertexShader:pd.backgroundCube_vert,fragmentShader:pd.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pd.cube_vert,fragmentShader:pd.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pd.equirect_vert,fragmentShader:pd.equirect_frag},distance:{uniforms:n([H.common,H.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pd.distance_vert,fragmentShader:pd.distance_frag},shadow:{uniforms:n([H.lights,H.fog,{color:{value:new V(0)},opacity:{value:1}}]),vertexShader:pd.shadow_vert,fragmentShader:pd.shadow_frag}};wd.physical={uniforms:n([wd.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new B},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new B},clearcoatNormalScale:{value:new R(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new B},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new B},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new B},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new B},sheen:{value:0},sheenColor:{value:new V(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new B},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new B},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new B},transmissionSamplerSize:{value:new R},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new B},attenuationDistance:{value:0},attenuationColor:{value:new V(0)},specularColor:{value:new V(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new B},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new B},anisotropyVector:{value:new R},anisotropyMap:{value:null},anisotropyMapTransform:{value:new B}}]),vertexShader:pd.meshphysical_vert,fragmentShader:pd.meshphysical_frag};var Td={r:0,b:0,g:0},Ed=new ir,ef=new B;ef.set(-1,0,0,0,1,0,0,0,1);function tf(e,t,n,r,i,a){let o=new V(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new Cd(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(Td,el(e)),n.buffers.color.setClear(Td.r,Td.g,Td.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new _s(new bc(1,1,1),new il({name:`BackgroundCubeMaterial`,uniforms:wc(wd.backgroundCube.uniforms),vertexShader:wd.backgroundCube.vertexShader,fragmentShader:wd.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ed.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ef),l.material.toneMapped=hn.getTransfer(i.colorSpace)!==P,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new _s(new Cc(2,2),new il({name:`BackgroundMaterial`,uniforms:wc(wd.background.uniforms),vertexShader:wd.background.vertexShader,fragmentShader:wd.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=hn.getTransfer(i.colorSpace)!==P,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function nf(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function rf(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function af(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(F(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&F(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&F(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function of(e){let t=this,n=null,r=0,i=!1,a=!1,o=new vo,s=new B,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var sf=256,cf=3,lf=20,uf=256,df=16,ff=3,pf=new z,mf=new V,hf=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new hd(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=pf}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(mf));let h=new Tu(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(sf,sn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?sf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=gd(e,!1,!1),n=Math.log2(e)-cf;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=gd(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=_d(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${uf}u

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
	`),this._integrationMaterial=_d(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:df}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/df);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ff)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(uf*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=_d(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${lf}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function gf(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new hf(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new hf(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new md(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function _f(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Tt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function vf(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?Ta:wa)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function yf(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function bf(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:I(`WebGLInfo: Unknown draw mode:`,r)}}}}function xf(e,t,n){let r=new WeakMap,i=new En;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new nr(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new R(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function Sf(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var Cf={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function wf(e,t,n,r,i,a){let o=new tr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new mo;u.setAttribute(`position`,new Ea([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Ea([0,2,0,0,2,0],2));let d=new al({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new _s(u,d),p=new bu(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new tr(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new tr(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new _c(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},hn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Cf[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Tf=new Tn,Ef=new _c(1,1),ep=new vc(1),tp=new nr,np=new e,rp=new hc,ip=[],ap=[],op=new Float32Array(16),sp=new Float32Array(9),cp=new Float32Array(4);function lp(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ip[i];if(a===void 0&&(a=new Float32Array(i),ip[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function up(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function dp(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function fp(e,t){let n=ap[t];n===void 0&&(n=new Int32Array(t),ap[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function pp(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function mp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(up(n,t))return;e.uniform2fv(this.addr,t),dp(n,t)}}function hp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(up(n,t))return;e.uniform3fv(this.addr,t),dp(n,t)}}function gp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(up(n,t))return;e.uniform4fv(this.addr,t),dp(n,t)}}function _p(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(up(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),dp(n,t)}else{if(up(n,r))return;cp.set(r),e.uniformMatrix2fv(this.addr,!1,cp),dp(n,r)}}function vp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(up(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),dp(n,t)}else{if(up(n,r))return;sp.set(r),e.uniformMatrix3fv(this.addr,!1,sp),dp(n,r)}}function yp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(up(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),dp(n,t)}else{if(up(n,r))return;op.set(r),e.uniformMatrix4fv(this.addr,!1,op),dp(n,r)}}function bp(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function xp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(up(n,t))return;e.uniform2iv(this.addr,t),dp(n,t)}}function Sp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(up(n,t))return;e.uniform3iv(this.addr,t),dp(n,t)}}function Cp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(up(n,t))return;e.uniform4iv(this.addr,t),dp(n,t)}}function wp(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Tp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(up(n,t))return;e.uniform2uiv(this.addr,t),dp(n,t)}}function Ep(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(up(n,t))return;e.uniform3uiv(this.addr,t),dp(n,t)}}function em(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(up(n,t))return;e.uniform4uiv(this.addr,t),dp(n,t)}}function tm(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function nm(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?tm(Ef):Tf,n.setTexture2D(t||a,i)}function rm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||np,i)}function im(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?tm(ep):rp,n.setTextureCube(t||a,i)}function am(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||tp,i)}function om(e,t){e.uniform1fv(this.addr,t)}function sm(e,t){let n=lp(t,this.size,2);e.uniform2fv(this.addr,n)}function cm(e,t){let n=lp(t,this.size,3);e.uniform3fv(this.addr,n)}function lm(e,t){let n=lp(t,this.size,4);e.uniform4fv(this.addr,n)}function um(e,t){let n=lp(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function dm(e,t){let n=lp(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function fm(e,t){let n=lp(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function pm(e,t){e.uniform1iv(this.addr,t)}function mm(e,t){e.uniform2iv(this.addr,t)}function hm(e,t){e.uniform3iv(this.addr,t)}function gm(e,t){e.uniform4iv(this.addr,t)}function _m(e,t){e.uniform1uiv(this.addr,t)}function vm(e,t){e.uniform2uiv(this.addr,t)}function ym(e,t){e.uniform3uiv(this.addr,t)}function bm(e,t){e.uniform4uiv(this.addr,t)}function xm(e,t,n){let r=this.cache,i=t.length,a=fp(n,i),o;up(r,a)||(e.uniform1iv(this.addr,a),dp(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?tm(Ef):Tf;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Sm(e,t,n){let r=this.cache,i=t.length,a=fp(n,i);up(r,a)||(e.uniform1iv(this.addr,a),dp(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||np,a[e])}function Cm(e,t,n){let r=this.cache,i=t.length,a=fp(n,i),o;up(r,a)||(e.uniform1iv(this.addr,a),dp(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?tm(ep):rp;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function wm(e,t,n){let r=this.cache,i=t.length,a=fp(n,i);up(r,a)||(e.uniform1iv(this.addr,a),dp(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||tp,a[e])}var Tm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return pp;case 35664:return mp;case 35665:return hp;case 35666:return gp;case 35674:return _p;case 35675:return vp;case 35676:return yp;case 5124:case 35670:return bp;case 35667:case 35671:return xp;case 35668:case 35672:return Sp;case 35669:case 35673:return Cp;case 5125:return wp;case 36294:return Tp;case 36295:return Ep;case 36296:return em;case 35678:case 36198:case 36298:case 36306:case 35682:return nm;case 35679:case 36299:case 36307:return rm;case 35680:case 36300:case 36308:case 36293:return im;case 36289:case 36303:case 36311:case 36292:return am}}(t.type)}},Em=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return om;case 35664:return sm;case 35665:return cm;case 35666:return lm;case 35674:return um;case 35675:return dm;case 35676:return fm;case 5124:case 35670:return pm;case 35667:case 35671:return mm;case 35668:case 35672:return hm;case 35669:case 35673:return gm;case 5125:return _m;case 36294:return vm;case 36295:return ym;case 36296:return bm;case 35678:case 36198:case 36298:case 36306:case 35682:return xm;case 35679:case 36299:case 36307:return Sm;case 35680:case 36300:case 36308:case 36293:return Cm;case 36289:case 36303:case 36311:case 36292:return wm}}(t.type)}},eh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},th=/(\w+)(\])?(\[|\.)?/g;function nh(e,t){e.seq.push(t),e.map[t.id]=t}function rh(e,t,n){let r=e.name,i=r.length;for(th.lastIndex=0;;){let a=th.exec(r),o=th.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){nh(n,l===void 0?new Tm(s,e,t):new Em(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new eh(s),nh(n,e)),n=e}}}var ih=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);rh(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function ah(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var oh=37297,sh=0,ch=new B;function lh(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var uh={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},dh=new z;function fh(e){return e!==``}function ph(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function mh(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var hh=/^[ \t]*#include +<([\w\d./]+)>/gm;function gh(e){return e.replace(hh,_h)}function _h(e,t){let n=pd[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return gh(n)}var vh=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yh(e){return e.replace(vh,bh)}function bh(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function xh(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Sh={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},Ch={302:`ENVMAP_MODE_REFRACTION`},wh={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Th(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return Sh[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:Ch[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:wh[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(fh).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(fh).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(fh).join(`
`)).length>0&&(g+=`
`)):(h=[xh(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(fh).join(`
`),g=[xh(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:pd.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=uh[t];return n===void 0?(F(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,pd.colorspace_pars_fragment,function(e,t){let n=function(e){hn._getMatrix(ch,hn.workingColorSpace,e);let t=`mat3( ${ch.elements.map(e=>e.toFixed(4))} )`;switch(hn.getTransfer(e)){case _t:return[t,`LinearTransferOETF`];case P:return[t,`sRGBTransferOETF`];default:return F(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(hn.getLuminanceCoefficients(dh),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${dh.x.toFixed(4)}, ${dh.y.toFixed(4)}, ${dh.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(fh).join(`
`)),o=gh(o),o=ph(o,n),o=mh(o,n),s=gh(s),s=ph(s,n),s=mh(s,n),o=yh(o),s=yh(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=ah(i,i.VERTEX_SHADER,v),x=ah(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=lh(i,b,`vertex`),n=lh(i,x,`fragment`);I(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):F(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new ih(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,oh)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=sh++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Eh=0,eg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new tg(e),t.set(e,n)),n}},tg=class{constructor(e){this.id=Eh++,this.code=e,this.usedTimes=0}};function ng(e,t,n,r,i,a){let o=new hr,s=new eg,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&F(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,ee,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=wd[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,k=t.id}let te=e.getRenderTarget(),ne=e.state.buffers.depth.getReversed(),re=m.isInstancedMesh===!0,A=m.isBatchedMesh===!0,ie=!!i.map,ae=!!i.matcap,oe=!!x,j=oe&&x.isPMREMTexture===!0,se=!!i.aoMap,ce=!!i.lightMap,le=!!i.bumpMap&&i.wireframe===!1,ue=!!i.normalMap,de=!!i.displacementMap,fe=!!i.emissiveMap,pe=!!i.metalnessMap,me=!!i.roughnessMap,he=i.anisotropy>0,ge=i.clearcoat>0,_e=i.diffuseRoughness>0,ve=i.dispersion>0,ye=i.retroreflectivity>0,be=i.iridescence>0,xe=i.sheen>0,Se=i.transmission>0,Ce=he&&!!i.anisotropyMap,we=ge&&!!i.clearcoatMap,Te=ge&&!!i.clearcoatNormalMap,Ee=ge&&!!i.clearcoatRoughnessMap,et=_e&&!!i.diffuseRoughnessMap,tt=be&&!!i.iridescenceMap,nt=be&&!!i.iridescenceThicknessMap,rt=xe&&!!i.sheenColorMap,it=xe&&!!i.sheenRoughnessMap,at=!!i.specularMap,ot=!!i.specularColorMap,st=!!i.specularIntensityMap,ct=Se&&!!i.transmissionMap,lt=Se&&!!i.thicknessMap,ut=!!i.gradientMap,dt=!!i.alphaMap,ft=i.alphaTest>0,M=!!i.alphaHash,pt=!!i.extensions,mt=0;i.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(mt=e.toneMapping);let ht=j?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,gt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:A,batchingColor:A&&m._colorsTexture!==null,instancing:re,instancingColor:re&&m.instanceColor!==null,instancingMorph:re&&m.morphTexture!==null,outputColorSpace:te===null?e.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:hn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ie,matcap:ae,envMap:oe,envMapMode:oe&&x.mapping,envMapPMREM:j,envMapMaxLod:j?ht.length-1:null,envMapSize:j?ht[0].width:null,aoMap:se,lightMap:ce,bumpMap:le,normalMap:ue,displacementMap:de,emissiveMap:fe,normalMapObjectSpace:ue&&i.normalMapType===1,normalMapTangentSpace:ue&&i.normalMapType===0,packedNormalMap:ue&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:pe,roughnessMap:me,anisotropy:he,anisotropyMap:Ce,clearcoat:ge,clearcoatMap:we,clearcoatNormalMap:Te,clearcoatRoughnessMap:Ee,diffuseRoughness:_e,diffuseRoughnessMap:et,dispersion:ve,retroreflection:ye,iridescence:be,iridescenceMap:tt,iridescenceThicknessMap:nt,sheen:xe,sheenColorMap:rt,sheenRoughnessMap:it,specularMap:at,specularColorMap:ot,specularIntensityMap:st,transmission:Se,transmissionMap:ct,thicknessMap:lt,gradientMap:ut,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:dt,alphaTest:ft,alphaHash:M,combine:i.combine,mapUv:ie&&p(i.map.channel),aoMapUv:se&&p(i.aoMap.channel),lightMapUv:ce&&p(i.lightMap.channel),bumpMapUv:le&&p(i.bumpMap.channel),normalMapUv:ue&&p(i.normalMap.channel),displacementMapUv:de&&p(i.displacementMap.channel),emissiveMapUv:fe&&p(i.emissiveMap.channel),metalnessMapUv:pe&&p(i.metalnessMap.channel),roughnessMapUv:me&&p(i.roughnessMap.channel),anisotropyMapUv:Ce&&p(i.anisotropyMap.channel),clearcoatMapUv:we&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Te&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:rt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:it&&p(i.sheenRoughnessMap.channel),specularMapUv:at&&p(i.specularMap.channel),specularColorMapUv:ot&&p(i.specularColorMap.channel),specularIntensityMapUv:st&&p(i.specularIntensityMap.channel),transmissionMapUv:ct&&p(i.transmissionMap.channel),thicknessMapUv:lt&&p(i.thicknessMap.channel),alphaMapUv:dt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ue||he),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ie||dt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ue===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:mt,decodeVideoTexture:ie&&i.map.isVideoTexture===!0&&hn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:fe&&i.emissiveMap.isVideoTexture===!0&&hn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:pt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(pt&&i.extensions.multiDraw===!0||A)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return gt.vertexUv1s=c.has(1),gt.vertexUv2s=c.has(2),gt.vertexUv3s=c.has(3),c.clear(),gt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=wd[t];n=tl.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new Th(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function rg(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function ig(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ag(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function og(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||ig),r.length>1&&r.sort(t||ag),i.length>1&&i.sort(t||ag)}}}function sg(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new og,e.set(t,[i])):n>=r.length?(i=new og,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function cg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new z,color:new V};break;case`SpotLight`:n={position:new z,direction:new z,color:new V,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new z,color:new V,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new z,skyColor:new V,groundColor:new V};break;case`RectAreaLight`:n={color:new V,position:new z,halfWidth:new z,halfHeight:new z}}return e[t.id]=n,n}}}var lg=0;function ug(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function dg(e){let t=new cg,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new z,a=new ir,o=new ir;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(ug);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=H.LTC_FLOAT_1,r.rectAreaLTC2=H.LTC_FLOAT_2):(r.rectAreaLTC1=H.LTC_HALF_1,r.rectAreaLTC2=H.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=lg++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function fg(e){let t=new dg(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function pg(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new fg(e),t.set(n,[a])):r>=i.length?(a=new fg(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var mg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hg=`uniform sampler2D shadow_pass;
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
}`,gg=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],_g=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],vg=new ir,yg=new z,bg=new z;function xg(e,t,n){let r=new ac,i=new R,a=new R,s=new En,c=new sl,l=new cl,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new il({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new R},radius:{value:4}},vertexShader:mg,fragmentShader:hg}),_=p.clone();_.defines.HORIZONTAL_PASS=1;let v=new mo;v.setAttribute(`position`,new Ca(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new _s(v,p),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(t,n,c){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||t.length===0)return;this.type===2&&(F(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let _=x!==this.type;_&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){F(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let v=f.getFrameExtents();i.multiply(v),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/v.x),i.x=a.x*v.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/v.y),i.y=a.y*v.y,f.mapSize.y=a.y));let y=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=y,f.map===null||_===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){F(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new tr(i.x,i.y,{format:ee,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new _c(i.x,i.y,h),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=T,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=Sl,f.map.depthTexture.magFilter=Sl}else u.isPointLight?(f.map=new md(i.x),f.map.depthTexture=new vc(i.x,m)):(f.map=new tr(i.x,i.y),f.map.depthTexture=new _c(i.x,i.y,m)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=T,this.type===1?(f.map.depthTexture.compareFunction=y?518:515,f.map.depthTexture.minFilter=o,f.map.depthTexture.magFilter=o):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=Sl,f.map.depthTexture.magFilter=Sl);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let b=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,c);let x=f.camera.layers.mask&0xfffffffe?f.camera.layers:c.layers;for(let t=0;t<b;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),yg.setFromMatrixPosition(u.matrixWorld),e.position.copy(yg),bg.copy(e.position),bg.add(gg[t]),e.up.copy(_g[t]),e.lookAt(bg),e.updateMatrixWorld(),n.makeTranslation(-yg.x,-yg.y,-yg.z),vg.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(vg,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(s)}r=f.getFrustum(t),w(n,c,i,u,x,this.type)}f.isPointLightShadow!==!0&&this.type===3&&S(f,c),f.needsUpdate=!1}x=this.type,b.needsUpdate=!1,e.setRenderTarget(l,u,f)};function S(n,r){let a=t.update(y);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,_.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0),n.mapPass===null?n.mapPass=new tr(i.x,i.y,{format:ee,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,y,null),_.uniforms.shadow_pass.value=n.mapPass.texture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,_,y,null)}function C(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=C(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=C(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)w(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Sg(e,t){let n=new function(){let t=!1,n=new En,r=null,i=new En(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?le(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Et[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?le(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new V(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,te=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),k=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(ne)[1]),k=te>=1);let re=null,A={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new En().fromArray(ie),j=new En().fromArray(ae);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),le(e.DEPTH_TEST),r.setFunc(3),me(!1),he(1),le(e.CULL_FACE),pe(0);function le(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ue(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let de={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};de[103]=e.MIN,de[104]=e.MAX;let fe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function pe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ue(e.BLEND),p=!1);else if(p===!1&&(le(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:I(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:I(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:I(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:I(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(de[n],de[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(fe[r],fe[i],fe[o],fe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function me(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function he(t){t===0?ue(e.CULL_FACE):(le(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ge(t,n,i){t?(le(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ue(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:le,disable:ue,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:pe,setMaterial:function(t,a){t.side===2?ue(e.CULL_FACE):le(e.CULL_FACE);let o=t.side===1;a&&(o=!o),me(o),t.blending===1&&t.transparent===!1?pe(0):pe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ge(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:me,setCullFace:he,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:ge,setScissorTest:function(t){t?le(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),re!==t&&(e.activeTexture(t),re=t)},bindTexture:function(t,n,r){r===void 0&&(r=re===null?e.TEXTURE0+ee-1:re);let i=A[r];i===void 0&&(i={type:void 0,texture:void 0},A[r]=i),(i.type!==t||i.texture!==n)&&(re!==r&&(e.activeTexture(r),re=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=A[re];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){I(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){I(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}},scissor:function(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))},viewport:function(t){j.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),j.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},re=null,A={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new V(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,oe.set(0,0,e.canvas.width,e.canvas.height),j.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function Cg(e,t,n,r,l,u,d){let f=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,p=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),m=new R,h=new WeakMap,g=new Set,_,v=new WeakMap,y=new Set,b=new FinalizationRegistry(e=>y.delete(e)),x=!1;try{x=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function S(e,t){return x?new OffscreenCanvas(e,t):xt(`canvas`)}function C(e,t,n){let r=1,i=we(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);_===void 0&&(_=S(n,a));let o=t?S(n,a):_;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),F(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&F(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function w(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function T(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];F(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||F(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?_t:hn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function ee(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,F(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function k(e,t){return w(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,y.add(t),b.register(e,t,t)}function ne(e){let t=r.get(e).__ref;t!==void 0&&(y.delete(t),b.unregister(t))}function re(e){ie(e.target)}function A(e){ae(e.target)}function ie(e){e.removeEventListener(`dispose`,re),ne(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=v.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&oe(e),Object.keys(i).length===0&&v.delete(n)}r.remove(e)}(e),e.isVideoTexture&&h.delete(e),e.isHTMLTexture&&g.delete(e)}function ae(t){t.removeEventListener(`dispose`,A),ne(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ie(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),d.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function oe(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=v.get(i);delete a[n.__cacheKey],d.memory.textures--}let j=0;function se(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=d.render.frame;h.get(e)!==t&&(h.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)F(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)F(`WebGLRenderer: Texture marked for update but image is incomplete`);else{he(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ce(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=pe(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=hn.getPrimaries(hn.workingColorSpace),r=i.colorSpace===``?null:hn.getPrimaries(i.colorSpace),d=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=C(i.image[e],!0,l.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=Ce(i,m[e]);let h=m[0],g=u.convert(i.format,i.colorSpace),_=u.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=k(i,h),D;if(fe(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=ee(i.format===E,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){D=m[t].mipmaps;for(let r=0;r<D.length;r++){let a=D[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?F(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(D=i.mipmaps,y&&b){D.length>0&&S++;let t=we(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<D.length;r++){let i=D[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<D.length;r++){let i=D[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}w(i)&&i.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let le={[rr]:e.REPEAT,[To]:e.CLAMP_TO_EDGE,[Tc]:e.MIRRORED_REPEAT},ue={[Sl]:e.NEAREST,[i]:e.NEAREST_MIPMAP_NEAREST,[a]:e.NEAREST_MIPMAP_LINEAR,[o]:e.LINEAR,[s]:e.LINEAR_MIPMAP_NEAREST,[c]:e.LINEAR_MIPMAP_LINEAR},de={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function fe(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&Tt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=Sl,s=s!==1003&&s!==1006&&a.mipmaps.length>0?i:Sl),e.texParameteri(n,e.TEXTURE_WRAP_S,le[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,le[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,le[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ue[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ue[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,de[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,l.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function pe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,re),te(n));let i=n.source,a=v.get(i);a===void 0&&(a={},v.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&oe(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function me(e,t,n){return Math.floor(Math.floor(e/n)/t)}function he(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=pe(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let d=r.get(c);if(c.version!==d.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=hn.getPrimaries(hn.workingColorSpace),r=i.colorSpace===``?null:hn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=C(i.image,!1,l.maxTextureSize);r=Ce(i,r);let f=u.convert(i.format,i.colorSpace),p=u.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);fe(o,i);let h,_=i.mipmaps,v=i.isVideoTexture!==!0,y=d.__version===void 0||s===!0,b=c.dataReady,x=k(i,r);if(i.isDepthTexture)m=ee(i.format===E,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=me(n.start,r.width,4),c=me(t.start,r.width,4);n.start<=i+1&&a===c&&me(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,_[0].width,_[0].height,r.depth);for(let t=0,a=_.length;t<a;t++)if(h=_[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=ud(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else F(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?F(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=ud(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),g.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of g)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=we(_[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=we(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);w(i)&&i.mipmapsAutoUpdate===!0&&T(o),d.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function ge(t,i,a,o,s,c){let l=u.convert(a.format,a.colorSpace),d=u.convert(a.type),p=O(a.internalFormat,l,d,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,p,t,r,i.depth,0,l,d,null):n.texImage2D(s,c,p,t,r,0,l,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Se(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,xe(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function _e(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ee(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Se(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=u.convert(a.format,a.colorSpace),s=u.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);Se(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ve(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?ce(i.depthTexture,0):se(i.depthTexture,0);let l=s.__webglTexture,u=xe(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Se(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else if(i.depthTexture.format===1027)Se(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ye(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ve(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ve(i.__webglFramebuffer[0],t,0):ve(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),_e(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),_e(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let be=[];function xe(e){return Math.min(l.maxSamples,e.samples)}function Se(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ce(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(hn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&F(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):I(`WebGLTextures: Unsupported texture color space:`,n)),t}function we(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(m.width=e.naturalWidth||e.width,m.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(m.width=e.displayWidth,m.height=e.displayHeight):(m.width=e.width,m.height=e.height),m}this.allocateTextureUnit=function(){let e=j;return e>=l.maxTextures&&F(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+l.maxTextures),j+=1,e},this.resetTextureUnits=function(){j=0},this.getTextureUnits=function(){return j},this.setTextureUnits=function(e){j=e},this.setTexture2D=se,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ce,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ge(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ye(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,A),te(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,d.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),d.memory.textures++)}if(t.samples>0&&Se(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=u.convert(r.format,r.colorSpace),o=u.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=xe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),_e(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),fe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ge(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ge(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);w(i)?T(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),fe(l,o),ge(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),w(o)&&T(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),fe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ge(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ge(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);w(i)?T(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ye(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(w(a)&&a.mipmapsAutoUpdate===!0){let t=D(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),T(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Se(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),p===!0&&(be.length=0,be.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&be.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,be))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&p){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=Se,this.dispose=function(){for(let e of y){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ae(t):ie(t))}y.clear(),g.clear()}}function wg(e,t){return{convert:function(n,r=``){let i,a=hn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var Tg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Eg=`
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

}`,e_=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new yc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new il({vertexShader:Tg,fragmentShader:Eg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _s(new Cc(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},t_=class extends en{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new e_,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new R,ee=null,k=null,te=new hu;te.viewport=new En;let ne=new hu;ne.viewport=new En;let re=[te,ne],A=new Eu,ie=null,ae=null;function oe(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function j(){r.removeEventListener(`select`,oe),r.removeEventListener(`selectstart`,oe),r.removeEventListener(`selectend`,oe),r.removeEventListener(`squeeze`,oe),r.removeEventListener(`squeezestart`,oe),r.removeEventListener(`squeezeend`,oe),r.removeEventListener(`end`,j),r.removeEventListener(`inputsourceschange`,se);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}ie=null,ae=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(ee),e.setSize(O.width,O.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}function se(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ce(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new li,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new li,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new li,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&F(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&F(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,oe),r.addEventListener(`selectstart`,oe),r.addEventListener(`selectend`,oe),r.addEventListener(`squeeze`,oe),r.addEventListener(`squeezestart`,oe),r.addEventListener(`squeezeend`,oe),r.addEventListener(`end`,j),r.addEventListener(`inputsourceschange`,se),b.xrCompatible!==!0&&await t.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new tr(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new _c(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new tr(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ue.setContext(r),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),A.near=ne.near=te.near=t,A.far=ne.far=te.far=n,(ie!==A.near||ae!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),ie=A.near,ae=A.far),A.layers.mask=e.layers.mask|6,te.layers.mask=A.layers.mask&-5,ne.layers.mask=A.layers.mask&-3;let i=e.parent,a=A.cameras;ce(A,i);for(let e=0;e<a.length;e++)ce(a[e],i);A.projectionMatrix.copy(te.projectionMatrix),A.projectionMatrixInverse.copy(te.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=rn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,A,i)},this.getCamera=function(){return A},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(A)},this.getCameraTexture=function(e){return v[e]};let le=null,ue=new dd;ue.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=re[n];o===void 0&&(o=new hu,o.layers.enable(n),o.viewport=new En,re[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new yc,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}le&&le(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){le=e},this.dispose=function(){}}},n_=new ir,r_=new B;r_.set(-1,0,0,0,1,0,0,0,1);function i_(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(n_.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(r_),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,el(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function a_(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?F(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):F(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var o_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),s_=null,c_=class{constructor(e={}){let{canvas:t=function(){let e=xt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:b=!1,outputBufferType:x=l}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([te,k,O]),T=new Set([l,m,f,y,_,v]),E=new Uint32Array(4),D=new Int32Array(4),ne={textures:[],min:[],max:[],resolution:[],intensity:[]},re=null,A=null,ie=[],ae=[],oe=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let j=this,se=!1,ce=null,le=null,ue=null,de=null;this._outputColorSpace=gt;let fe=0,pe=0,me=null,he=-1,ge=null,_e=new En,ve=new En,ye=null,be=new V(0),xe=0,Se=t.width,Ce=t.height,we=1,Te=null,Ee=null,et=new En(0,0,Se,Ce),tt=new En(0,0,Se,Ce),nt=!1,rt=new ac,it=new sc,at=!1,ot=!1,st=new ir,ct=new z,lt=new En,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},dt=!1;function ft(){return me===null?we:1}let M=n;function pt(e,n){return t.getContext(e,n)}let mt,ht,N,_t,P,vt,yt,St,wt,Tt,Et,en,tn,nn,rn,an,L,on,sn,cn,R,ln,un;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,fn,!1),t.addEventListener(`webglcontextrestored`,pn,!1),t.addEventListener(`webglcontextcreationerror`,mn,!1),M===null){let t=`webgl2`;if((M=pt(t,e))===null)throw pt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}dn()}catch(e){throw t.removeEventListener(`webglcontextlost`,fn,!1),t.removeEventListener(`webglcontextrestored`,pn,!1),t.removeEventListener(`webglcontextcreationerror`,mn,!1),I(`WebGLRenderer: `+e.message),e}function dn(){mt=new _f(M),mt.init(),R=new wg(M,mt),ht=new af(M,mt,e,R),N=new Sg(M,mt),ht.reversedDepthBuffer&&b&&N.buffers.depth.setReversed(!0),le=M.createFramebuffer(),ue=M.createFramebuffer(),de=M.createFramebuffer(),_t=new bf(M),P=new rg,vt=new Cg(M,mt,N,P,ht,R,_t),yt=new gf(j),St=new fd(M),ln=new nf(M,St),wt=new vf(M,St,_t,ln),Tt=new Sf(M,wt,St,ln,_t),on=new xf(M,ht,vt),rn=new of(P),Et=new ng(j,yt,mt,ht,ln,rn),en=new i_(j,P),tn=new sg,nn=new pg(mt),L=new tf(j,yt,N,Tt,S,u),an=new xg(j,Tt,ht),un=new a_(M,_t,ht,N),sn=new rf(M,mt,_t),cn=new yf(M,mt,_t),_t.programs=Et.programs,j.capabilities=ht,j.extensions=mt,j.properties=P,j.renderLists=tn,j.shadowMap=an,j.state=N,j.info=_t}C!==1009&&(oe=new wf(C,t.width,t.height,s,r,i));let B=new t_(j,M);function fn(e){e.preventDefault(),Ct(`WebGLRenderer: Context Lost.`),se=!0}function pn(){Ct(`WebGLRenderer: Context Restored.`),se=!1;let e=_t.autoReset,t=an.enabled,n=an.autoUpdate,r=an.needsUpdate,i=an.type;dn(),_t.autoReset=e,an.enabled=t,an.autoUpdate=n,an.needsUpdate=r,an.type=i}function mn(e){I(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function gn(e){let t=e.target;t.removeEventListener(`dispose`,gn),function(e){(function(e){let t=P.get(e).programs;t!==void 0&&(t.forEach(function(e){Et.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&Et.releaseShaderCache(e)})(e),P.remove(e)}(t)}function _n(e,t,n,r){ce!==null&&e.isNodeMaterial&&ce.setObject(r,e),at===!0&&rn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,rr(e,t,r),e.side=0,e.needsUpdate=!0,rr(e,t,r),e.side=2):rr(e,t,r)}this.xr=B,this.getContext=function(){return M},this.getContextAttributes=function(){return M.getContextAttributes()},this.forceContextLoss=function(){let e=mt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=mt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(e){e!==void 0&&e!==we&&(we=e,this.setSize(Se,Ce,!1))},this.getSize=function(e){return e.set(Se,Ce)},this.setSize=function(e,n,r=!0){B.isPresenting?F(`WebGLRenderer: Can't change size while VR device is presenting.`):(Se=e,Ce=n,t.width=Math.floor(e*we),t.height=Math.floor(n*we),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),oe!==null&&oe.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(Se*we,Ce*we).floor()},this.setDrawingBufferSize=function(e,n,r){Se=e,Ce=n,we=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),oe!==null&&oe.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)I(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){F(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}oe.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(_e)},this.getViewport=function(e){return e.copy(et)},this.setViewport=function(e,t,n,r){e.isVector4?et.set(e.x,e.y,e.z,e.w):et.set(e,t,n,r),N.viewport(_e.copy(et).multiplyScalar(ft()).round())},this.getScissor=function(e){return e.copy(tt)},this.setScissor=function(e,t,n,r){e.isVector4?tt.set(e.x,e.y,e.z,e.w):tt.set(e,t,n,r),N.scissor(ve.copy(tt).multiplyScalar(ft()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(e){N.setScissorTest(nt=e)},this.setOpaqueSort=function(e){Te=e},this.setTransparentSort=function(e){Ee=e},this.getClearColor=function(e){return e.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(me!==null){let t=me.texture.format;e=w.has(t)}if(e){let e=me.texture.type,t=T.has(e),n=L.getClearColor(),r=L.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,M.clearBufferuiv(M.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,M.clearBufferiv(M.COLOR,0,D))}else r|=M.COLOR_BUFFER_BIT}t&&(r|=M.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=M.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&M.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ce=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,fn,!1),t.removeEventListener(`webglcontextrestored`,pn,!1),t.removeEventListener(`webglcontextcreationerror`,mn,!1),oe!==null&&oe.dispose(),L.dispose(),tn.dispose(),nn.dispose(),vt.dispose(),P.dispose(),yt.dispose(),Tt.dispose(),wt.dispose(),ln.dispose(),un.dispose(),Et.dispose(),B.dispose(),B.removeEventListener(`sessionstart`,yn),B.removeEventListener(`sessionend`,bn),xn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ut);let s=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=ut),vt.resetTextureUnits();let a=t.fog,s=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=me===null?j.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:hn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=yt.get(r.envMap||s,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,_=0;r.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(_=j.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=P.get(r),x=A.state.lights;if(at===!0&&(ot===!0||e!==ge)){let t=e===ge&&r.id===he;rn.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==rn.numPlanes||b.numIntersection!==rn.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===nr(A.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==_)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=P.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=rr(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,_):rr(r,t,i),ce&&r.isNodeMaterial&&ce.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),k=b.uniforms;if(N.useProgram(w.program)&&(D=E=T=!0),r.id!==he&&(he=r.id,E=!0),T||ge!==e){N.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(M,`projectionMatrix`,e.projectionMatrix),O.setValue(M,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(M,ct.setFromMatrixPosition(e.matrixWorld)),ht.logarithmicDepthBuffer&&O.setValue(M,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(M,`isOrthographic`,e.isOrthographicCamera===!0),ge!==e&&(ge=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(M,`sunShadowMap`,x.state.sunShadowMap,vt),x.state.directionalShadowMap.length>0&&O.setValue(M,`directionalShadowMap`,x.state.directionalShadowMap,vt),x.state.spotShadowMap.length>0&&O.setValue(M,`spotShadowMap`,x.state.spotShadowMap,vt),x.state.pointShadowMap.length>0&&O.setValue(M,`pointShadowMap`,x.state.pointShadowMap,vt)),i.isSkinnedMesh){O.setOptional(M,i,`bindMatrix`),O.setOptional(M,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(M,`boneTexture`,e.boneTexture,vt))}i.isBatchedMesh&&(O.setOptional(M,i,`batchingTexture`),O.setValue(M,`batchingTexture`,i._matricesTexture,vt),O.setOptional(M,i,`batchingIdTexture`),O.setValue(M,`batchingIdTexture`,i._indirectTexture,vt),O.setOptional(M,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(M,`batchingColorTexture`,i._colorsTexture,vt));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&on.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(M,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=(s_===null&&(s_=new ys(o_,16,16,ee,g),s_.name=`DFG_LUT`,s_.minFilter=o,s_.magFilter=o,s_.wrapS=To,s_.wrapT=To,s_.generateMipmaps=!1,s_.needsUpdate=!0),s_)),E){if(O.setValue(M,`toneMappingExposure`,j.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(k,D),a&&r.fog===!0&&en.refreshFogUniforms(k,a),en.refreshMaterialUniforms(k,r,we,Ce,A.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=ne,t=0;for(let n of A.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution,k.probesIntensity.value=e.intensity}ih.upload(M,ar(b),k,vt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ih.upload(M,ar(b),k,vt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(M,`center`,i.center),O.setValue(M,`modelViewMatrix`,i.modelViewMatrix),O.setValue(M,`normalMatrix`,i.normalMatrix),O.setValue(M,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];un.update(n,w),un.bind(n,w)}}return w}(e,t,n,r,i);N.setMaterial(r,s);let l=n.index,u=1;if(r.wireframe===!0){if((l=wt.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;ln.setup(i,r,c,n,l);let _,v=sn;if(l!==null&&(_=St.get(l),(v=cn).setIndex(_)),i.isMesh)r.wireframe===!0?(N.setLineWidth(r.wireframeLinewidth*ft()),v.setMode(M.LINES)):v.setMode(M.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),N.setLineWidth(e*ft()),i.isLineSegments?v.setMode(M.LINES):i.isLineLoop?v.setMode(M.LINE_LOOP):v.setMode(M.LINE_STRIP)}else i.isPoints?v.setMode(M.POINTS):i.isSprite&&v.setMode(M.TRIANGLES);if(i.isBatchedMesh){if(mt.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?St.get(l).bytesPerElement:1,o=P.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(M,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),ce!==null&&ce.renderStart(e,t,n),A=nn.get(n),A.init(t),ae.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights(),ce!==null&&ce.updateLights(A.state.lightsArray),ot=this.localClippingEnabled,(at=rn.init(this.clippingPlanes,ot))===!0&&rn.setGlobalState(this.clippingPlanes,t),ce!==null&&an.render(A.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];_n(o,n,t,e),r.add(o)}else _n(i,n,t,e),r.add(i)}}),A=ae.pop(),ce!==null&&ce.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=P.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}mt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let vn=null;function yn(){xn.stop()}function bn(){xn.start()}let xn=new dd;function Sn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?it:rt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&lt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(st);let i=Tt.update(e),a=e.material;a.visible&&re.push(e,i,a,n,lt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?it:rt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Tt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),lt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),lt.copy(e.boundingSphere.center)),lt.applyMatrix4(e.matrixWorld).applyMatrix4(st)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&re.push(e,i,c,n,lt.z,s,t)}}else a.visible&&re.push(e,i,a,n,lt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Sn(i[e],t,n,r)}function Cn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),at===!0&&rn.setGlobalState(j.clippingPlanes,n),r&&N.viewport(_e.copy(r)),i.length>0&&Tn(i,t,n),a.length>0&&Tn(a,t,n),o.length>0&&Tn(o,t,n),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function wn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[r.id]===void 0){let e=mt.has(`EXT_color_buffer_half_float`)||mt.has(`EXT_color_buffer_float`);A.state.transmissionRenderTarget[r.id]=new tr(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,ht.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:hn.workingColorSpace})}let a=A.state.transmissionRenderTarget[r.id],o=r.viewport||_e;a.setSize(o.z*j.transmissionResolutionScale,o.w*j.transmissionResolutionScale);let s=j.getRenderTarget(),u=j.getActiveCubeFace(),d=j.getActiveMipmapLevel();j.setRenderTarget(a),j.getClearColor(be),(xe=j.getClearAlpha())<1&&j.setClearColor(0xffffff,.5),j.clear(),dt&&L.render(n);let f=j.toneMapping;j.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),A.setupLightsView(r),at===!0&&rn.setGlobalState(j.clippingPlanes,r),Tn(e,n,r),vt.updateMultisampleRenderTarget(a),vt.updateRenderTargetMipmap(a),mt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,er(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(vt.updateMultisampleRenderTarget(a),vt.updateRenderTargetMipmap(a))}j.setRenderTarget(s,u,d),j.setClearColor(be,xe),p!==void 0&&(r.viewport=p),j.toneMapping=f}function Tn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&er(o,t,n,s,l,c)}}function er(e,t,n,r,i,a){ce!==null&&i.isNodeMaterial&&ce.setObject(e,i),e.onBeforeRender(j,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(j,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=2):j.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(j,t,n,r,i,a)}function nr(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function rr(e,t,n){t.isScene!==!0&&(t=ut);let r=P.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=Et.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=Et.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=yt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,gn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return or(e,s),d}else s.uniforms=Et.getUniforms(e),ce!==null&&e.isNodeMaterial&&ce.build(e,n,s),e.onBeforeCompile(s,j),d=Et.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=rn.uniform),or(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=nr(A.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ar(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ih.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function or(e,t){let n=P.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function sr(e){let t=P.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ht.textureFormatReadable(e.format),t.__typeReadable=ht.textureTypeReadable(e.type)),t}xn.setAnimationLoop(function(e){vn&&vn(e)}),typeof self<`u`&&xn.setContext(self),this.setAnimationLoop=function(e){vn=e,B.setAnimationLoop(e),e===null?xn.stop():xn.start()},B.addEventListener(`sessionstart`,yn),B.addEventListener(`sessionend`,bn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){I(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(se===!0)return;ce!==null&&ce.renderStart(e,t);let n=B.enabled===!0&&B.isPresenting===!0,r=oe!==null&&(me===null||n)&&oe.begin(j,me);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),B.enabled===!0&&B.isPresenting===!0&&(oe===null||oe.isCompositing()===!1)&&(B.cameraAutoUpdate===!0&&B.updateCamera(t),t=B.getCamera()),e.isScene===!0&&e.onBeforeRender(j,e,t,me),A=nn.get(e,ae.length),A.init(t),A.state.textureUnits=vt.getTextureUnits(),ae.push(A),st.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?it.setFromArrayCamera(t):rt.setFromProjectionMatrix(st,bt,t.reversedDepth),ot=this.localClippingEnabled,at=rn.init(this.clippingPlanes,ot),re=tn.get(e,ie.length),re.init(),ie.push(re),this.info.render.frame++,B.enabled===!0&&B.isPresenting===!0){let e=j.xr.getDepthSensingMesh();e!==null&&Sn(e,t,-1/0,j.sortObjects)}Sn(e,t,0,j.sortObjects),re.finish(),ce!==null&&ce.updateLights(A.state.lightsArray),j.sortObjects===!0&&re.sort(Te,Ee),(dt=B.enabled===!1||B.isPresenting===!1||B.hasDepthSensing()===!1)&&L.addToRenderList(re,e),this.info.autoReset===!0&&this.info.reset(),at===!0&&rn.beginShadows();let i=A.state.shadowsArray;if(an.render(i,e,t),at===!0&&rn.endShadows(),(r&&oe.hasRenderPass())===!1){let n=re.opaque,r=re.transmissive;if(A.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)wn(n,r,e,i[t]);dt&&L.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Cn(re,e,n,n.viewport)}}else r.length>0&&wn(n,r,e,t),dt&&L.render(e),Cn(re,e,t)}me!==null&&pe===0&&(vt.updateMultisampleRenderTarget(me),vt.updateRenderTargetMipmap(me)),r&&oe.end(j),e.isScene===!0&&e.onAfterRender(j,e,t),ln.resetDefaultState(),he=-1,ge=null,ae.pop(),ae.length>0?(A=ae[ae.length-1],vt.setTextureUnits(A.state.textureUnits),at===!0&&rn.setGlobalState(j.clippingPlanes,A.state.camera)):A=null,ie.pop(),re=ie.length>0?ie[ie.length-1]:null,ce!==null&&ce.renderEnd()},this.getActiveCubeFace=function(){return fe},this.getActiveMipmapLevel=function(){return pe},this.getRenderTarget=function(){return me},this.setRenderTargetTextures=function(e,t,n){let r=P.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),P.get(e.texture).__webglTexture=t,P.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=P.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){me=e,fe=t,pe=n;let r=null,i=!1,a=!1;if(e){let o=P.get(e);if(o.__useDefaultFramebuffer!==void 0){N.bindFramebuffer(M.FRAMEBUFFER,o.__webglFramebuffer),_e.copy(e.viewport),ve.copy(e.scissor),ye=e.scissorTest,N.viewport(_e),N.scissor(ve),N.setScissorTest(ye),he=-1;return}if(o.__webglFramebuffer===void 0)vt.setupRenderTarget(e);else if(o.__hasExternalTextures)vt.rebindTextures(e,P.get(e.texture).__webglTexture,P.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&P.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);vt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=P.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&vt.useMultisampledRTT(e)===!1?P.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,_e.copy(e.viewport),ve.copy(e.scissor),ye=e.scissorTest}else _e.copy(et).multiplyScalar(we).round(),ve.copy(tt).multiplyScalar(we).round(),ye=nt;if(n!==0&&(r=le),N.bindFramebuffer(M.FRAMEBUFFER,r)&&N.drawBuffers(e,r),N.viewport(_e),N.scissor(ve),N.setScissorTest(ye),i){let r=P.get(e.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=P.get(e.textures[r]);M.framebufferTextureLayer(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=P.get(e.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,t.__webglTexture,n)}he=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){I(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=P.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=N.getBoundFramebuffer(M.READ_FRAMEBUFFER);N.bindFramebuffer(M.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+s);let u=sr(o);if(u.__formatReadable===!1){I(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){I(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&M.readPixels(t,n,r,i,R.convert(c),R.convert(l),a)}finally{N.bindFramebuffer(M.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=P.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=N.getBoundFramebuffer(M.READ_FRAMEBUFFER);N.bindFramebuffer(M.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+s);let f=sr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=M.createBuffer();M.bindBuffer(M.PIXEL_PACK_BUFFER,p),M.bufferData(M.PIXEL_PACK_BUFFER,a.byteLength,M.STREAM_READ),M.readPixels(t,n,r,i,R.convert(u),R.convert(d),0),M.bindBuffer(M.PIXEL_PACK_BUFFER,null),N.bindFramebuffer(M.READ_FRAMEBUFFER,o);let m=M.fenceSync(M.SYNC_GPU_COMMANDS_COMPLETE,0);return M.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(M,m,4),M.bindBuffer(M.PIXEL_PACK_BUFFER,p),M.getBufferSubData(M.PIXEL_PACK_BUFFER,0,a),M.bindBuffer(M.PIXEL_PACK_BUFFER,null),M.deleteBuffer(p),M.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;vt.setTexture2D(e,0),N.activeTexture(M.TEXTURE0),M.copyTexSubImage2D(M.TEXTURE_2D,n,0,0,o,s,i,a),N.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=R.convert(t.format),_=R.convert(t.type),v;t.isData3DTexture?(vt.setTexture3D(t,0),v=M.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(vt.setTexture2DArray(t,0),v=M.TEXTURE_2D_ARRAY):(vt.setTexture2D(t,0),v=M.TEXTURE_2D),N.activeTexture(M.TEXTURE0),N.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,t.flipY),N.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),N.pixelStorei(M.UNPACK_ALIGNMENT,t.unpackAlignment);let y=N.getParameter(M.UNPACK_ROW_LENGTH),b=N.getParameter(M.UNPACK_IMAGE_HEIGHT),x=N.getParameter(M.UNPACK_SKIP_PIXELS),S=N.getParameter(M.UNPACK_SKIP_ROWS),C=N.getParameter(M.UNPACK_SKIP_IMAGES);N.pixelStorei(M.UNPACK_ROW_LENGTH,h.width),N.pixelStorei(M.UNPACK_IMAGE_HEIGHT,h.height),N.pixelStorei(M.UNPACK_SKIP_PIXELS,l),N.pixelStorei(M.UNPACK_SKIP_ROWS,u),N.pixelStorei(M.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=P.get(e),r=P.get(t),h=P.get(n.__renderTarget),g=P.get(r.__renderTarget);N.bindFramebuffer(M.READ_FRAMEBUFFER,h.__webglFramebuffer),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,P.get(e).__webglTexture,i,d+n),M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,P.get(t).__webglTexture,a,m+n)),M.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,M.DEPTH_BUFFER_BIT,M.NEAREST);N.bindFramebuffer(M.READ_FRAMEBUFFER,null),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||P.has(e)){let n=P.get(e),r=P.get(t);N.bindFramebuffer(M.READ_FRAMEBUFFER,ue),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,de);for(let e=0;e<c;e++)w?M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):M.framebufferTexture2D(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,n.__webglTexture,i),T?M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):M.framebufferTexture2D(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,r.__webglTexture,a),i===0?T?M.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):M.copyTexSubImage2D(v,a,f,p,l,u,o,s):M.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,M.COLOR_BUFFER_BIT,M.NEAREST);N.bindFramebuffer(M.READ_FRAMEBUFFER,null),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?M.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?M.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):M.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?M.texSubImage2D(M.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?M.compressedTexSubImage2D(M.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):M.texSubImage2D(M.TEXTURE_2D,a,f,p,o,s,g,_,h);N.pixelStorei(M.UNPACK_ROW_LENGTH,y),N.pixelStorei(M.UNPACK_IMAGE_HEIGHT,b),N.pixelStorei(M.UNPACK_SKIP_PIXELS,x),N.pixelStorei(M.UNPACK_SKIP_ROWS,S),N.pixelStorei(M.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&M.generateMipmap(v),N.unbindTexture()},this.initRenderTarget=function(e){P.get(e).__webglFramebuffer===void 0&&vt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?vt.setTextureCube(e,0):e.isData3DTexture?vt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?vt.setTexture2DArray(e,0):vt.setTexture2D(e,0),N.unbindTexture()},this.resetState=function(){fe=0,pe=0,me=null,N.reset(),ln.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return bt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=hn._getDrawingBufferColorSpace(e),t.unpackColorSpace=hn._getUnpackColorSpace()}},l_=15e3,U=1e3,u_=-.55,W=(e,t=0,n=1)=>e<t?t:e>n?n:e,G=(e,t,n)=>e+(t-e)*n,d_=e=>(e=W(e))*e*(3-2*e),f_=e=>{let t=e>>>0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}},p_=(e,t)=>{let n=Math.imul(e,374761393)+Math.imul(t,668265263)|0;return(((n=Math.imul(n^n>>>13,0x4bf19f61))^n>>>16)>>>0)/4294967296},m_=(e,t)=>{let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r;return i=i*i*(3-2*i),a=a*a*(3-2*a),G(G(p_(n,r),p_(n+1,r),i),G(p_(n,r+1),p_(n+1,r+1),i),a)},h_=-600,g_=2,__=8301,v_=new Float64Array(__),y_=new Float64Array(__),b_=new Float64Array(__),x_=new Float64Array(__),S_=e=>{let t=Math.abs(e-Math.round(e/U)*U);return e<40||e>14940?0:d_((t-75)/140)},C_=e=>S_(e)*(.2*Math.sin(e/200+.7)+.1*Math.sin(e/90+2.1)),w_=e=>S_(e)*(.015*Math.sin(e/260+.4)+.01*Math.sin(e/140+1));{let e=600/g_;for(let t of[1,-1])for(let n=e+t;n>=0&&n<__;n+=t){let e=h_+(n-t*.5)*g_,r=C_(e);v_[n]=v_[n-t]+Math.sin(r)*g_*t,b_[n]=b_[n-t]-Math.cos(r)*g_*t,y_[n]=y_[n-t]+w_(e)*g_*t}for(let e=0;e<__;e++)x_[e]=C_(h_+e*g_)}function T_(e,t={}){let n=W((e-h_)/g_,0,8299.999),r=Math.floor(n),i=n-r,a=G(x_[r],x_[r+1],i);return t.x=G(v_[r],v_[r+1],i),t.y=G(y_[r],y_[r+1],i),t.z=G(b_[r],b_[r+1],i),t.yaw=-a,t.sn=Math.sin(a),t.cs=Math.cos(a),t}var E_={};function e1(e,t,n={}){return T_(e,E_),n.x=E_.x+E_.cs*t,n.z=E_.z+E_.sn*t,n.yaw=E_.yaw,n.ry=E_.y,n}function t1(e,t,n={}){let r=0,i=8300;for(;i-r>1;){let e=r+i>>1;b_[e]>t?r=e:i=e}let a=h_+r*g_;for(let n=0;n<7;n++){T_(a,E_);let n=(e-E_.x)*E_.sn-(t-E_.z)*E_.cs;if(a+=n*.9,Math.abs(n)<1e-4)break}return T_(a,E_),n.s=a,n.u=(e-E_.x)*E_.cs+(t-E_.z)*E_.sn,n}var n1=1,r1=[],i1=[],a1=[],o1=[],s1=-1.6;function c1(e){n1=e,r1.length=i1.length=a1.length=o1.length=0;let t=f_(e*7+11),n=f_(e*19+5);for(let e=0;e<15;e++){let n=t(),r=t(),i=t(),a=e/3|0;r1.push(a===2?{s:e*U+372+n*26,w:36,d:25}:a===3?{s:e*U+350+n*280,w:22+r*8,d:5.5}:{s:e*U+340+n*300,w:15+r*8,d:9+i*4})}for(let e=6;e<9;e++)a1.push({a:e*U+496,b:e*U+496+4*Math.round(28+n()*11)});for(let e=1;e<15;e++){let t=e/3|0,r=[118+n()*30,884+n()*40,556+n()*44],i=e<4?1:e<9?2:3,a=n();for(let o=0;o<i;o++){let s=i===1?+(a<.5):o,c=e*U+r[s],l=[[`agac`],[`agac`,`barikat`],[`kaya`,`agac`],[`agac`,`agac`,`barikat`],[`barikat`,`kaya`]][t],u=l[n()*l.length|0],d=r1[e];Math.abs(c-d.s)<d.w+18||o1.push({no:e*10+s,s:c,tip:u})}}for(let e=0;e<30;e++)i1.push({no:e,s:(e>>1)*U+(e%2?762:250)+(t()-.5)*22,yn:t()<.5?-1:1})}var l1=()=>i1,u1=()=>o1,d1=(e,t=0)=>{for(let n of a1)if(e>=n.a-t&&e<=n.b+t)return n;return null},f1=3e3,p1=(e,t)=>{let n=t-e*f1;return n<-80||n>3080?0:d_((n+80)/160)*(1-d_((n-f1+80)/160))},m1=e=>i1[W(Math.floor(e/U)*2+ +((e%1e3+1e3)%1e3>500),0,29)],h1=(e,t)=>{if(e<0)return 0;let n=m1(e),r=Math.abs(e-n.s);if(r>76)return 0;let i=t*n.yn;return(1-d_((r-53)/23))*(i>0?1-d_((i-60)/24):1-d_((-i-12)/20))},g1=e=>r1[W(Math.floor(e/U),0,14)],_1=(e,t)=>(1-d_((Math.abs(e-Math.round(e/U)*U)-52)/26))*(1-d_((t-32)/22));function v1(e,t){let n=Math.abs(t),r=e>14800||e<-200?1:1-Math.max(_1(e,n),h1(e,t)),i=d_((n-6)/26)*r,a=n1%977,o=u_-.16*d_((n-2.6)/1.4)*(1-d_((n-5)/3))*r,s=p1(2,e),c=p1(3,e);i>0&&(o+=i*((m_(e/44+a,t/44)-.42)*5.5+(m_(e/15+90,t/15+a)-.5)*1.3-c*.5)),n>70&&(o+=d_((n-70)/110)*(6+24*m_(e/90+33,t/90+a))*(.45+.55*r)*(1-.85*c)),s>0&&n>26&&(o+=s*r*(d_((n-26)/60)*(5+13*m_(e/60+11,t/50+a))+d_((n-80)/90)*34*m_(e/75+5,t/80))),s>0&&n>2.6&&d1(e)&&(o+=12.4*d_((n-3.4)/2.8)*(1-d_((n-60)/70)),n>6.5&&(o+=d_((n-6.5)/26)*(3+11*m_(e/28+7,t/24))*(1-d_((n-60)/70))));let l=g1(e),u=Math.abs(e+(m_(t/30,a)-.5)*9*W(n/14)-l.s);return u<l.w&&(o-=l.d*d_((l.w-u)/(l.w*.62))),c>0&&o<-2.75&&(o=G(o,-2.75,c)),o}function y1(e,t){let n=t0(e);if(n<1)return null;let r=g1(e),i=Math.abs(e-r.s)<r.w*.85;return n===3?i||Math.abs(t)>7?s1:null:!i||Math.abs(t)>200?null:T_(r.s,b1).y-T_(e,b1).y+u_-r.d+1.5}var b1={},x1=e=>{let t=Math.round(e/U)*U;return t>0&&Math.abs(e-t)<80?-28.5:-8.6},S1=(()=>{let e=[2.6,4.2,6.5,9,12,16,21,27,34,42,51,61,73,88,106,130,160,200];return[...e.slice().reverse().map(e=>-e),0,...e]})(),C1=v1;function w1(e,t){let n=Math.floor(e/4)*4,r=0;for(;r<S1.length-2&&S1[r+1]<=t;)r++;let i=W((e-n)/4),a=W((t-S1[r])/(S1[r+1]-S1[r])),o=v1(n,S1[r]),s=v1(n+4,S1[r+1]);if(i>a){let e=v1(n+4,S1[r]);return o+(e-o)*i+(s-e)*a}let c=v1(n,S1[r+1]);return o+(c-o)*a+(s-c)*i}var T1={};function E1(e,t){return t1(e,t,T1),T_(T1.s,E_).y+w1(T1.s,T1.u)}var e0=[{ad:`Rattlesnake Desert`,tr:`Çöl. Zombiler yavaş`,kum:0xd9a066,kum2:0xc98a55,kaya:0xb8653f,kaya2:9850927,sis:0xf0cfa0,gor:1,hava:0,su:4161426},{ad:`Buffalo Prairie`,tr:`Bozkır. Koşan zombiler ve atlı haydutlar`,kum:0xb4ab58,kum2:9804364,kaya:0x9c7f62,kaya2:8217934,sis:0xe6e6c0,gor:1,hava:0,su:4163232},{ad:`Frostfang Mountains`,tr:`Karlı dağ. Gece kurt adam avlanır`,kum:0xf0f4f7,kum2:0xd6e2ec,kaya:7766671,kaya2:6056053,sis:0xd9e6f2,gor:.82,hava:1,su:0x9fd2e6},{ad:`Hollowmoor Swamp`,tr:`Sisli bataklık. Zehirliden uzak dur`,kum:6714175,kum2:5267254,kaya:5988172,kaya2:4672573,sis:0xa3b596,gor:.5,hava:2,su:3952960},{ad:`The Scorched Land`,tr:`Yanık topraklar. Direklere yaklaşma`,kum:5522494,kum2:4010544,kaya:3879734,kaya2:2762024,sis:0xc08a6c,gor:.74,hava:3,su:0xff6a1e}],t0=e=>W(Math.floor(e/3e3),0,4),n0={t:{value:0},isik:{value:1},desen:{value:1}},r0=function(e={}){let t=new ol({vertexColors:!0,...e});return t.onBeforeCompile=e=>{e.uniforms.uIsik=n0.isik,e.uniforms.uT=n0.t,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float tip; attribute vec2 doku; attribute vec4 kenar; flat varying float vTip; varying vec4 vKn; varying vec2 vDk; varying float vUz;`).replace(`#include <fog_vertex>`,`#include <fog_vertex>
vTip = tip; vKn = kenar; vDk = doku; vUz = -mvPosition.z;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>

flat varying float vTip; varying vec4 vKn; varying vec2 vDk; varying float vUz; uniform float uIsik, uT;
float hs(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hs(i), hs(i + vec2(1, 0)), f.x), mix(hs(i + vec2(0, 1)), hs(i + vec2(1, 1)), f.x), f.y); }
float cizgi(float f, float k, float w){ return smoothstep(0., k + w, f) * smoothstep(0., k + w, 1. - f); }
float desen(float t, vec2 p, float uz){
  float w = smoothstep(70., 12., uz);
  if (t < .5 || (t > 5.5 && t < 6.5)) return 1.;
  if (t < 1.5) { float s = p.y / .25, i = floor(s); return mix(.97, (.86 + .22 * hs(vec2(i, 3.7))) * (.7 + .3 * cizgi(fract(s), .05, fwidth(s))) * (.94 + .1 * vn(vec2(p.x * 1.6 + i * 7., p.y * 26.))), max(w, .25)); }
  if (t < 2.5) return .95 + .09 * vn(p * vec2(1.4, 5.)) * w;
  if (t < 3.5) { float r = floor(p.y / .2), x = p.x / .44 + .5 * mod(r, 2.); return mix(.94, (.86 + .22 * hs(vec2(floor(x), r))) * (.72 + .28 * min(cizgi(fract(x), .05, fwidth(x)), cizgi(fract(p.y / .2), .1, fwidth(p.y / .2)))), w); }
  if (t < 4.5) { float dg = p.x * 1.1 + p.y * .5 + 2.6 * vn(p * .35); return (.93 + .07 * sin(dg * 7.) * smoothstep(26., 6., uz)) * (.9 + .1 * vn(p * .55) + .07 * vn(p * 2.3) * w + .05 * hs(floor(p * 9.)) * smoothstep(22., 4., uz)); }
  if (t < 5.5) { float r = floor(p.y / .5), x = p.x / .8 + .37 * r; return mix(.95, (.84 + .24 * hs(vec2(floor(x), r + 5.))) * (.78 + .22 * min(cizgi(fract(x), .05, fwidth(x)), cizgi(fract(p.y / .5), .07, fwidth(p.y / .5)))), w); }
  if (t < 7.5) return mix(.92, .82 + .2 * sin(p.x * 34.), smoothstep(34., 8., uz));
  if (t < 8.5) return .93 + .1 * vn(p * 9.) * w;
  if (t < 9.5) return .93 + .08 * vn(p * 1.7) + .03 * hs(floor(p * 14.)) * w;
  if (t < 10.5) return .7 + .7 * hs(floor(p * 7.) + floor(p.yx * 3.));
  if (t < 11.5) { float k = p.y * .9 + vn(p * .5) * .9; return (.84 + .24 * hs(vec2(floor(k * 1.7), 3.))) * (.86 + .16 * vn(p * vec2(2.2, .5))) * (.93 + .08 * vn(p * 5.) * w); }
  if (t < 12.5) return .74 + .4 * hs(floor(p * 11.)) * w + .16 * (1. - w);
  if (t < 13.5) { float a = vn(p * .5 + vec2(uT * .22, uT * .1)), b = vn(p * 1.3 - vec2(uT * .16, uT * .3)); return .78 + .3 * a + .5 * smoothstep(.66, .8, a * .5 + b * .55) * w; }
  float q = vn(p * .42 + vec2(uT * .12, -uT * .06)) + .5 * vn(p * 1.5 + vec2(0., uT * .1)); return .22 + 1.15 * smoothstep(.55, 1.05, q);
}
float kenarla(vec4 k, float uz){ float m = min(min(k.x, k.y), min(k.z, k.w)), f = max(fwidth(m), .0005), a = 1. - smoothstep(.014, .014 + f * 1.5, m), g = 1. - smoothstep(.03, .16, m); return 1. + (a * .3 - g * .1) * smoothstep(34., 9., uz); }`).replace(`#include <color_fragment>`,`#include <color_fragment>
diffuseColor.rgb *= desen(vTip, vDk, vUz) * kenarla(vKn, vUz);`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
if (vTip > 5.5 && vTip < 6.5) totalEmissiveRadiance += diffuseColor.rgb * uIsik; else if (vTip > 13.5) totalEmissiveRadiance += diffuseColor.rgb * 1.6;`)},t.customProgramCacheKey=()=>`sr3`,t}(),i0=null,a0=`ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZQWXabcçdefgğhıijklmnoöprsştuüvyz0123456789.,:;!?-+/&%()→←★'" `;async function o0(){await Promise.all([`500 40px "Zilla"`,`700 40px "Zilla"`,`400 40px "Tozluca"`].map(e=>document.fonts.load(e,`SığİşŞ0`))).catch(()=>{});let e=document.createElement(`canvas`),t=e.getContext(`2d`);e.width=1024,e.height=512,t.font=`400 47.36px Tozluca, Zilla, serif`,t.fillStyle=`#fff`,t.textBaseline=`middle`;let n=2,r=0,i={};for(let e of a0){let a=Math.ceil(t.measureText(e).width)+4;n+a>1022&&(n=2,r+=64),t.fillText(e,n+2,r+34.56),i[e]=[n/1024,1-(r+64)/512,(n+a)/1024,1-r/512,a/64],n+=a}let a=new gc(e);a.colorSpace=gt,a.anisotropy=4,a.generateMipmaps=!0,i0={G:i,t:a},s0.map=a,s0.needsUpdate=!0}var s0=new ol({vertexColors:!0,transparent:!0,alphaTest:.25,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:0});function c0(e,t=!0){let n=new si,r=new _s(e.geo(),r0);if(r.castShadow=r.receiveShadow=t,n.add(r),n.govde=r,e.yz.length){let t=new _s(function(e){let t=[],n=[],r=[],i=[],a=new z,o=new z;for(let{m:s,boy:c,r:l,K:u,en:d}of e){let e=0;for(let t of s)e+=(i0.G[t]||i0.G[` `])[4];let f=c;d&&e*f>d&&(f=d/e);let p=-e*f/2;o.set(0,0,1).transformDirection(u);for(let e of s){let s=i0.G[e]||i0.G[` `],c=s[4]*f,d=[[p,-f/2,s[0],s[1]],[p+c,-f/2,s[2],s[1]],[p+c,f/2,s[2],s[3]],[p,f/2,s[0],s[3]]];if(p+=c,e!==` `)for(let e of[0,1,2,0,2,3])a.set(d[e][0],d[e][1],0).applyMatrix4(u),t.push(a.x,a.y,a.z),n.push(o.x,o.y,o.z),r.push(...l),i.push(d[e][2],d[e][3])}}let s=new mo,c=(e,t)=>new Ca(new Float32Array(e),t);return s.setAttribute(`position`,c(t,3)),s.setAttribute(`normal`,c(n,3)),s.setAttribute(`color`,c(r,3)),s.setAttribute(`uv`,c(i,2)),s}(e.yz),s0);n.add(t)}return n}var K={duz:0,tahta:1,metal:2,tugla:3,toprak:4,tas:5,isik:6,oluk:7,bez:8,siva:9,komur:10,tas2:11,yaprak:12,su:13,kor:14},l0=()=>new z,u0=l0(),d0=l0(),f0=l0(),p0=new V,m0=new ln,h0=new mr,g0=new z(1,1,1),_0=new Map,v0=e=>{let t=_0.get(e);return t||(p0.setHex(e),_0.set(e,t=[p0.r,p0.g,p0.b])),t},y0=class{constructor(){this.p=[],this.n=[],this.c=[],this.t=[],this.d=[],this.e=[],this.kol=[],this.yz=[],this.M=new ir,this.yi=[],this.yaw=0,this.K=new ir}it(e=0,t=0,n=0,r=0,i=0,a=0){return this.yi.push(this.M.clone(),this.yaw),this.M.multiply(new ir().compose(u0.set(e,t,n).clone(),m0.setFromEuler(h0.set(i,r,a,`YXZ`)),g0)),this.yaw+=r,this}cek(){return this.yaw=this.yi.pop(),this.M=this.yi.pop(),this}yuz(e,t,n,r,i,a){let o=e.map(e=>e.clone().applyMatrix4(this.K));u0.subVectors(o[1],o[0]),d0.subVectors(o[2],o[0]),f0.crossVectors(u0,d0),f0.lengthSq()<1e-12&&o[3]&&(u0.subVectors(o[2],o[0]),d0.subVectors(o[3],o[0]),f0.crossVectors(u0,d0)),f0.normalize();for(let e of o.length===4?[0,1,2,0,2,3]:[0,1,2]){if(this.p.push(o[e].x,o[e].y,o[e].z),this.n.push(f0.x,f0.y,f0.z),this.c.push(t[0],t[1],t[2]),this.d.push(r[e][0],r[e][1]),this.t.push(n),a){d0.copy(a[e]).transformDirection(this.K);let t=this.n.length;this.n[t-3]=d0.x,this.n[t-2]=d0.y,this.n[t-1]=d0.z}i?this.e.push(...[[0,i[0],0,i[1]],[i[0],0,0,i[1]],[i[0],0,i[1],0],[0,i[0],i[1],0]][e]):this.e.push(9,9,9,9)}}kutu(e,t,n,r,i,a,o,s=0,c={}){this.K.compose(u0.set(e,t+i/2,n).clone(),m0.setFromEuler(h0.set(c.rx||0,c.ry||0,c.rz||0,`YXZ`)),g0).premultiply(this.M);let l=r/2,u=i/2,d=a/2,f=c.dar??1,p=c.darz??f,m=c.kx||0,h=c.kz||0,g=v0(o),_=v0(c.ust??o),v=(e,t,n)=>new z(t>0?e*l*f+m:e*l,t*u,t>0?n*d*p+h:n*d),y=(e,t,n)=>n?[[0,0],[0,e],[t,e],[t,0]]:[[0,0],[e,0],[e,t],[0,t]],b=c.yon,x=(e*1.7+n*.9+t)%7,S=e=>e.map(e=>[e[0]+x,e[1]]),C=Math.min(r,i,a)>.09&&s!==6?(e,t)=>[e,t]:()=>null,w=e=>S(y(e,i,b===`y`||!b&&i>e*1.2));this.yuz([v(-1,-1,1),v(1,-1,1),v(1,1,1),v(-1,1,1)],g,s,w(r),C(r,i)),this.yuz([v(1,-1,-1),v(-1,-1,-1),v(-1,1,-1),v(1,1,-1)],g,s,w(r),C(r,i)),this.yuz([v(1,-1,1),v(1,-1,-1),v(1,1,-1),v(1,1,1)],g,s,w(a),C(a,i)),this.yuz([v(-1,-1,-1),v(-1,-1,1),v(-1,1,1),v(-1,1,-1)],g,s,w(a),C(a,i));let T=S(y(r,a,b?b===`z`:a>r));return(f>.01||p>.01)&&this.yuz([v(-1,1,1),v(1,1,1),v(1,1,-1),v(-1,1,-1)],_,s,T,C(r,a)),c.alt!==0&&this.yuz([v(-1,-1,-1),v(1,-1,-1),v(1,-1,1),v(-1,-1,1)],g.map(e=>e*.72),s,T),c.k&&this.engel(e,t,n,r,i,a,c.ry||0,c.k===1?null:c.k),this}engel(e,t,n,r,i,a,o=0,s){let c=new z(e,t+i/2,n).applyMatrix4(this.M),l=this.yaw+o;return this.kol.push({x:c.x,y:c.y,z:c.z,hx:r/2,hy:i/2,hz:a/2,c:Math.cos(l),s:Math.sin(l),yaw:l,...s}),this}sil(e,t,n,r,i,a,o=0,s={}){let c=Math.max(s.n||14,r>.3&&(s.n||9)>8?16:0),l=s.r2??r,u=v0(a),d=v0(s.ust??a),f=s.eks||`y`;this.K.compose(new z(e,t,n),m0.setFromEuler(h0.set(f===`z`?Math.PI/2:s.rx||0,s.ry||0,f===`x`?-Math.PI/2:s.rz||0,`YXZ`)),g0).premultiply(this.M);let p=(e,t,n)=>new z(Math.cos(e/c*Math.PI*2)*t,n,-Math.sin(e/c*Math.PI*2)*t),m=Math.PI*2*r/c,h=(r-l)/(i||1),g=e=>new z(Math.cos(e/c*Math.PI*2),h,-Math.sin(e/c*Math.PI*2)).normalize(),_=c>8;for(let e=0;e<c;e++)this.yuz([p(e,r,0),p(e+1,r,0),p(e+1,l,i),p(e,l,i)],u,o,s.boy?[[0,e*m],[0,e*m+m],[i,e*m+m],[i,e*m]]:[[e*m,0],[e*m+m,0],[e*m+m,i],[e*m,i]],null,_&&[g(e),g(e+1),g(e+1),g(e)]),s.kapak!==0&&(l>.01&&this.yuz([p(e,l,i),p(e+1,l,i),new z(0,i,0)],d,o,[[0,0],[m,0],[0,r]]),this.yuz([p(e+1,r,0),p(e,r,0),new z(0,0,0)],d,o,[[0,0],[m,0],[0,r]]));return s.k&&this.engel(e,t,n,r*1.75,i,r*1.75,0),this}serit(e,t,n,r,i=0,a){let o=new z(...e),s=new z(...t),c=s.clone().sub(o),l=a?new z(...a):new z(c.z,0,-c.x);l.lengthSq()<1e-6&&l.set(1,0,0),l.normalize();let u=(e,t)=>e.clone().addScaledVector(l,t),d=v0(r);this.K.copy(this.M);let f=i?[u(o,-n/2),u(o,n/2),u(s,i/2),u(s,-i/2)]:[u(o,-n/2),u(o,n/2),s],p=new z(c.x*.4,1,c.z*.4).normalize(),m=f.map(()=>[0,0]),h=f.map(()=>p);return this.yuz(f,d.map(e=>e),0,m,null,h),this.yuz([...f].reverse(),d.map(e=>e*.86),0,m,null,h),this}yuz3(e,t,n,r,i=0){return this.K.copy(this.M),this.yuz([e,t,n].map(e=>new z(...e)),v0(r),i,[[0,0],[1,0],[1,1]]),this}tas(e,t,n,r,i,a,o,s=0,c={}){let l=new Sc(1,c.det??1),u=l.attributes.position,d=v0(o),f=v0(c.ust??o),p=c.t||1,m=c.boz??.22;this.K.compose(new z(e,t,n),m0.setFromEuler(h0.set(0,c.ry||0,c.rz||0,`YXZ`)),g0).premultiply(this.M);let h=e=>{let t=new z().fromBufferAttribute(u,e),n=1+m*(Math.sin(t.x*5.1+p*3.7)*Math.sin(t.y*4.3+p*1.9)+Math.sin(t.z*6.7+p*2.3)*.6);return t.multiplyScalar(n)};for(let e=0;e<u.count;e+=3){let t=[h(e),h(e+1),h(e+2)],n=(t[0].y+t[1].y+t[2].y)/3,o=c.yum?t.map(e=>e.clone().normalize()):null;for(let e of t)e.x*=r/2,e.y*=i/2,e.z*=a/2;if(n<-.8&&c.dip!==1)continue;let l=.78+.22*Math.min(1,Math.max(0,n+.8)),u=n>.42?f:d;this.yuz(t,u.map(e=>e*l),s,t.map(e=>[e.x+e.z,e.y]),null,o)}return l.dispose(),c.k&&this.engel(e,t-i*.4,n,r*.72,i*.82,a*.72,c.ry||0),this}kule(e,t,n,r,i={}){let a=i.n||11,o=i.t||1,s=i.ez||.8;this.K.makeTranslation(e,t,n).premultiply(this.M);let c=(e,t,n)=>{let r=e/a*Math.PI*2,i=t*(e=>1+.2*Math.sin(e*2.4+o)+.13*Math.sin(e*5.3+o*2.7))(e%a);return new z(Math.cos(r)*i,n,-Math.sin(r)*i*s)};for(let e=0;e<r.length-1;e++){let[t,n,i]=r[e],[o,s]=r[e+1],l=v0(i);for(let r=0;r<a;r++){let i=n*6.28/a;this.yuz([c(r,n,t),c(r+1,n,t),c(r+1,s,o),c(r,s,o)],l.map(t=>t*(.93+.14*((r*7+e*3)%5)/5)),K.tas2,[[r*i,t],[r*i+i,t],[r*i+i,o],[r*i,o]])}}let l=r[r.length-1],u=v0(l[2]);for(let e=0;e<a;e++)this.yuz([c(e,l[1],l[0]),c(e+1,l[1],l[0]),new z(0,l[0]+l[1]*.05,0)],u,K.toprak,[[0,0],[1,0],[1,1]]);return this}cubuk(e,t,n,r,i=0,a={}){let o=new z(t[0]-e[0],t[1]-e[1],t[2]-e[2]),s=o.length(),c=Math.atan2(o.x,o.z),l=-Math.asin(o.y/s);return this.kutu((e[0]+t[0])/2,(e[1]+t[1])/2-n/2,(e[2]+t[2])/2,a.w||n,n,s,r,i,{rx:l,ry:c,...a})}yazi(e,t,n,r,i,a=0xffffff,o={}){return this.K.compose(new z(t,n,r),m0.setFromEuler(h0.set(o.rx||0,o.ry||0,0,`YXZ`)),g0).premultiply(this.M),this.yz.push({m:e,boy:i,r:v0(a),K:this.K.clone(),en:o.en}),this}geo(){let e=new mo,t=(e,t)=>new Ca(new Float32Array(e),t);for(e.setAttribute(`position`,t(this.p,3)),e.setAttribute(`normal`,t(this.n,3)),e.setAttribute(`color`,t(this.c,3)),e.setAttribute(`doku`,t(this.d,2)),e.setAttribute(`tip`,t(this.t,1));this.e.length<this.t.length*4;)this.e.push(9,9,9,9);return e.setAttribute(`kenar`,t(this.e,4)),e.computeBoundingSphere(),e}},b0={hiz:10.4,geri:3.2,ivme:.85,surtun:.16,sonuk:.42,fren:2.6,ocakMax:10,yakit:.1,komurMax:40,can:100,bosFren:2.5,calis:.25,elOnar:4,elSinir:.35,hurda:40,onarDolar:.4},x0={kazan:{ad:`Boiler Plating`,tr:`Tren canı 40 artar`,fiyat:[70,130,210],can:40},motor:{ad:`Piston Upgrade`,tr:`Tren %8 hızlanır`,fiyat:[80,150,240],hiz:.08},zirh:{ad:`Iron Plow`,tr:`Barikatı kırıp geçer`,fiyat:[120],hasar:.12},ocak:{ad:`Big Firebox`,tr:`Ocak 16 kömür alır, dörtte bir az yakar`,fiyat:[140],max:16,yakit:.75},projektor:{ad:`Searchlight`,tr:`Yolu aydınlatır, ışıkta kalan yavaşlar`,fiyat:[90],yavas:.55,uz:46},kapi:{ad:`Steel Doors`,tr:`Yük vagonuna canavar giremez`,fiyat:[150]},kule:{ad:`Gatling Turret`,tr:`Damda makineli kule, mermi istemez`,fiyat:[260]},saglik:{ad:`Medicine Cabinet`,tr:`Vagonda ilaç dolabı, 3 kez iyileştirir`,fiyat:[110],can:60,kez:3},vagon:{ad:`Crew Car`,tr:`Dördüncü vagon. İçinde canın dolar`,fiyat:[200],sifa:2.2}},S0={agac:{ad:`Devrik ağaç`,can:90,hasar:18},barikat:{ad:`Haydut barikatı`,can:130,hasar:28},kaya:{ad:`Kaya yığını`,can:170,hasar:36}},C0={baslangicOcak:3,baslangicVagon:9,cuval:3,odun:1,sandikCuval:2},w0={yuru:4.6,kos:7.4,zipla:6.1,ivme:46,havaIvme:11,r:.34,h:1.75,goz:1.6,basamak:.5,tirman:3.1,can:100,erisim:2.7},T0={sure:600,basla:.31},E0={cuval:{ad:`Kömür çuvalı`,r:.3,h:.52,komur:3,deger:8},odun:{ad:`Odun`,r:.3,h:.26,komur:1,deger:2},fici:{ad:`Fıçı`,r:.34,h:.86,yakit:1,deger:4},sandik:{ad:`Tahta sandık`,r:.38,h:.66,yakit:1,deger:4},fener:{ad:`Gaz lambası`,r:.16,h:.42,deger:6},altin:{ad:`Altın külçe`,r:.16,h:.12,cep:1,deger:50},gumus:{ad:`Gümüş külçe`,r:.16,h:.12,cep:1,deger:25},heykel:{ad:`Altın at heykeli`,r:.16,h:.36,cep:1,deger:45},tablo:{ad:`Yağlı boya tablo`,r:.3,h:.1,cep:1,deger:30,yakit:.5},saat:{ad:`Köstekli saat`,r:.12,h:.08,cep:1,deger:20},samdan:{ad:`Gümüş şamdan`,r:.13,h:.4,cep:1,deger:15},vazo:{ad:`Çin vazosu`,r:.14,h:.34,cep:1,deger:12},kitap:{ad:`Eski kitap`,r:.15,h:.1,cep:1,deger:4,yakit:.5},mermi:{ad:`Tabanca mermisi`,r:.13,h:.12,mermi:`tabanca`,n:12},fisek:{ad:`Pompalı fişeği`,r:.13,h:.12,mermi:`pompali`,n:6},tufekM:{ad:`Tüfek mermisi`,r:.13,h:.12,mermi:`tufek`,n:8},sargi:{ad:`Sargı bezi`,r:.13,h:.16,iyi:1},tonik:{ad:`Red Elk toniği`,r:.1,h:.26,iyi:1},tabanca:{ad:`Coyote altıpatlar`,r:.2,h:.1,silah:1},pompali:{ad:`Thunderclap pompalı`,r:.3,h:.12,silah:1},tufek:{ad:`Longhorn tüfek`,r:.3,h:.12,silah:1},balta:{ad:`Balta`,r:.25,h:.1,silah:1},bicak:{ad:`Bowie bıçağı`,r:.18,h:.08,silah:1},kilic:{ad:`Saber kılıcı`,r:.3,h:.08,silah:1},cekic:{ad:`Demirci çekici`,r:.22,h:.1,silah:1},durbunlu:{ad:`Eagle Eye dürbünlü`,r:.3,h:.14,silah:1},makineli:{ad:`Buzzsaw makineli`,r:.3,h:.16,silah:1},dinamit:{ad:`Dinamit`,r:.12,h:.1,iyi:1,at:1},molotof:{ad:`Molotof`,r:.1,h:.26,iyi:1,at:1},hurda:{ad:`Hurda demir`,r:.26,h:.24,onar:1,deger:6},kagit:{ad:`Kanlı kâğıt`,r:.14,h:.05,oku:1},les_zombi:{ad:`Zombi leşi`,r:.4,h:.34,deger:5,yakit:1,agir:.92},les_iri:{ad:`Dev zombi leşi`,r:.5,h:.46,deger:18,yakit:2,agir:.75},les_haydut:{ad:`Haydut, ödüllü`,r:.4,h:.34,deger:35,yakit:1,agir:.92},les_zehirli:{ad:`Zehirli leş`,r:.42,h:.36,deger:14,yakit:1,agir:.9},les_elektrikli:{ad:`Elektrikli leş`,r:.4,h:.34,deger:24,yakit:1,agir:.9},les_kurt:{ad:`Kurt adam postu`,r:.46,h:.4,deger:45,yakit:1,agir:.85},les_vampir:{ad:`Vampir, ödüllü`,r:.4,h:.34,deger:60,yakit:1,agir:.92},les_banker:{ad:`Banka görevlisi, ödüllü`,r:.4,h:.34,deger:60,yakit:1,agir:.92},les_at:{ad:`Yaban atı`,r:.6,h:.6,deger:20,yakit:2,agir:.75},les_ozel:{ad:`Lanetli at`,r:.6,h:.6,deger:100,yakit:3,agir:.75},les_tek:{ad:`Tek boynuzlu at`,r:.6,h:.6,deger:200,yakit:3,agir:.75}},ev={bos:{ad:`Yumruk`,hasar:9,ara:.42,menzil:1.9},kurek:{ad:`Kürek`,hasar:24,ara:.55,menzil:2.5,yk:1},bicak:{ad:`Bowie`,hasar:30,ara:.28,menzil:2.1,yk:1},cekic:{ad:`Çekiç`,hasar:36,ara:.5,menzil:2.3,yk:1},balta:{ad:`Balta`,hasar:42,ara:.55,menzil:2.4,yk:1},kilic:{ad:`Saber`,hasar:66,ara:.55,menzil:2.9,yk:1},pence:{ad:`Pençe`,hasar:46,ara:.34,menzil:2.6},tabanca:{ad:`Coyote`,hasar:34,kafa:2.2,ara:.3,sarjor:6,dolum:1.6,menzil:70,sac:.012,tepme:.03,zum:.82},pompali:{ad:`Thunderclap`,hasar:15,kafa:1.5,tane:8,ara:.8,sarjor:5,dolum:2.3,menzil:32,sac:.055,tepme:.075,zum:.85},tufek:{ad:`Longhorn`,hasar:78,kafa:2.2,ara:.75,sarjor:8,dolum:2.2,menzil:150,sac:.006,tepme:.05,zum:.5},durbunlu:{ad:`Eagle Eye`,hasar:190,kafa:2.5,ara:1.45,sarjor:5,dolum:2.8,menzil:260,sac:.03,tepme:.085,zum:.2,m:`tufek`,durbun:1},makineli:{ad:`Buzzsaw`,hasar:21,kafa:1.8,ara:.1,sarjor:40,dolum:2.9,menzil:65,sac:.026,tepme:.011,zum:.8,m:`tabanca`,oto:1},kule:{ad:`Gatling`,hasar:24,kafa:1.6,ara:.09,menzil:95,sac:.016,tepme:.003,oto:1,isi:.05,sogu:.38}},tv=e=>ev[e].m||e,nv={dinamit:{fitil:2.4,r:6.2,hasar:330,hiz:13},molotof:{r:2.9,sure:7,hasar:34,hiz:14}},rv={canta:[`kurek`,`tabanca`,null,null,null,null],sarj:{tabanca:6},mermi:{tabanca:24,pompali:0,tufek:0},heybe:10},iv={sargi:40,tonik:100,sure:1.1},av={can:3,sure:5,bulut:4.5,r:3.2},ov={sure:2.4,yavas:.5,direk:9,direkUz:2.3},sv={zombi:{can:68,hiz:2.1,hasar:9,ara:1.15,menzil:1.45,r:.34,h:1.75,gor:21,les:`les_zombi`,insan:1,dus:1,tren:1},kosan:{can:46,hiz:5.3,hasar:7,ara:.85,menzil:1.4,r:.32,h:1.72,gor:27,les:`les_zombi`,insan:1,dus:1,tren:1},iri:{can:300,hiz:1.7,hasar:24,ara:1.7,menzil:1.9,r:.5,h:2.25,gor:24,les:`les_iri`,insan:1,olcek:1.32,dus:1,tren:4},haydut:{can:80,hiz:3.6,hasar:9,ara:2.1,menzil:30,r:.34,h:1.8,gor:32,les:`les_haydut`,insan:1,dus:1,ates:1,dik:1},banker:{can:260,hiz:3.3,hasar:16,ara:1,menzil:1.5,r:.36,h:1.85,gor:13,les:`les_banker`,insan:1,dus:1,dik:1},zehirli:{can:95,hiz:1.9,hasar:8,ara:1.3,menzil:1.5,r:.38,h:1.75,gor:22,les:`les_zehirli`,insan:1,dus:1,tren:1,zehir:1,patlar:1},elektrikli:{can:115,hiz:2.7,hasar:12,ara:1.2,menzil:1.7,r:.36,h:1.8,gor:25,les:`les_elektrikli`,insan:1,dus:1,tren:3,sok:1},kurt:{can:170,hiz:6.1,hasar:16,ara:.8,menzil:1.7,r:.4,h:1.85,gor:34,les:`les_kurt`,insan:1,dus:1,tren:3,sicrar:1,dik:1},vampir:{can:150,hiz:4.3,hasar:14,ara:.95,menzil:1.5,r:.34,h:1.85,gor:32,les:`les_vampir`,insan:1,dus:1,emer:22,dik:1},atli:{can:125,hiz:12.6,hasar:8,ara:1.9,menzil:36,r:.5,h:2.6,gor:70,les:`les_haydut`,dus:1,ates:1,dik:1,binek:1},at:{can:70,hiz:9,r:.5,h:1.6,gor:24,les:`les_at`,kacar:1},tek:{can:240,hiz:10,r:.5,h:1.6,gor:30,les:`les_tek`,kacar:1},ozel:{can:230,hiz:8.8,hasar:17,ara:1.2,menzil:1.9,r:.52,h:1.65,gor:34,les:`les_ozel`,dus:1,hucum:1}},cv={enCok:4,yerde:40,kaldir:2.4,can:40,canDoktor:75,uyan:50,art:.4,hepsi:3.4},lv=[`Kömür lazım`,`Yardım et`,`Treni durdur`,`Gidelim`];sv.oyuncu={can:100,r:.3,h:1.75,insan:1};var uv=[`Emberhoof`,`Thornmane`,`Frostmane`,`Bogstrider`,`Hellmare`],dv=[[{zombi:91,kosan:6,iri:3},{zombi:80,kosan:15,iri:5}],[{zombi:66,kosan:28,iri:6},{zombi:54,kosan:38,iri:8}],[{zombi:52,kosan:20,iri:8,elektrikli:17,kurt:3},{zombi:38,kosan:20,iri:8,elektrikli:17,kurt:17}],[{zombi:44,kosan:18,iri:8,elektrikli:8,zehirli:22},{zombi:32,kosan:18,iri:8,elektrikli:8,zehirli:20,vampir:14}],[{zombi:34,kosan:26,iri:11,elektrikli:16,zehirli:13},{zombi:24,kosan:24,iri:11,elektrikli:14,zehirli:11,kurt:9,vampir:7}]],fv=.025,pv={enCok:30,gunduz:3,gece:9,kizil:16,bolge:[0,1,2,2,4],trenAra:2.3,atli:[70,60],buyuk:[95,9],koy:7,koyArt:1,koyEnCok:15,ray:5},mv=[[`mermi`,12,12,1],[`sargi`,15,1,1],[`cuval`,14,1,1],[`tonik`,40,1,1],[`balta`,45,1,1],[`pompali`,110,1,1],[`fisek`,18,6,1],[`tufek`,180,1,2],[`tufekM`,22,8,2],[`heybe`,60,6,1],[`hurda`,16,1,1],[`bicak`,30,1,1],[`dinamit`,34,1,2],[`molotof`,26,1,2],[`kilic`,150,1,4],[`durbunlu`,320,1,5],[`makineli`,440,1,7]],hv={engineer:{ad:`Engineer`,tr:`Makinist`,guc:`Kolu tutarken tren %15 hızlı gider, fren iki kat güçlü tutar.`,acik:1,hiz:1.15,fren:2},fireman:{ad:`Fireman`,tr:`Ateşçi`,guc:`Attığı her kürek bir buçuk kürek sayılır.`,acik:1,kurek:1.5},miner:{ad:`Miner`,tr:`Madenci`,guc:`Gece alnındaki lamba yanar. Kömür sandığından 1 çuval fazla çıkarır.`,acik:1,cuval:1},scout:{ad:`Scout`,tr:`İzci`,guc:`Hızlı koşar, yüksek zıplar. Uzaktaki eşyaların üstünde ışık görür.`,acik:1,kos:1.22,zipla:1.15,goz:45},werewolf:{ad:`Werewolf`,tr:`Kurt adam`,guc:`Gece pençeleri çıkar: çok hızlı koşar, yükseğe zıplar, pençesi baltadan güçlüdür. Kızıl Ay çıkınca hepsi ikiye katlanır.`,acik:1,gece:{kos:1.35,zipla:1.25,pence:1},kizil:{kos:1.75,zipla:1.55,pence:2}},gunslinger:{ad:`Gunslinger`,tr:`Silahşor`,guc:`Silahını iki kat hızlı doldurur, altıpatları %30 sert vurur. 18 fazla mermiyle başlar.`,acik:1,dolum:.5,tabanca:1.3,mermi:18},doctor:{ad:`Doctor`,tr:`Doktor`,guc:`Canı kendiliğinden dolar, sargısı iki kat iyileştirir. 2 sargı beziyle başlar.`,acik:1,sifa:1.2,sargi:2},blacksmith:{ad:`Blacksmith`,tr:`Demirci`,guc:`Treni yolda sonuna kadar ve iki kat hızlı onarır. Atölyede her şeyi üçte bir ucuza alır. Çekiçle başlar.`,acik:1,onar:2,indirim:.67}},gv={ilk:2,ara:3},_v={z0:{t:8362600,g:9067080,p:4542558,ask:1,sap:`hasir`,yir:1},z1:{t:9084020,g:0xb7a98a,p:5127472,yel:4866104,sac:3089952,yir:1},z2:{t:7507050,g:6122368,p:5916726,sac:6969930,onl:0xa59a80,yir:1},k0:{t:9674860,g:0xa8503c,p:3816004,sac:3810328,yir:2,ince:.9},i0:{t:7177568,g:5917250,p:3879984,ask:1,yir:2,genis:1.35,kel:1},h0:{t:0xc98f68,g:7024426,p:3355450,yel:2761762,sap:`kovboy`,sr:2038554,mas:0xa8382a,canli:1},b0:{t:9150586,g:0xe4ddcb,p:2369068,yel:2369068,ceket:2369068,sap:`fotr`,sr:1776672,kra:0xa03c2b},zehirli:{t:0x9cb63e,g:6249014,p:4867120,ask:1,yir:2,genis:1.3,kel:1,zhr:1},elektrikli:{t:8230827,g:3424348,p:2830396,yir:1,elk:1,sac:0xbff4ff,sacP:1},kurt:{t:5391934,g:4536883,p:4207918,kurt:1,genis:1.26,canli:1,gz:0xff3a24},vampir:{t:0xdcd6e0,g:6952486,p:1512732,ceket:1841442,kra:0xf0ece4,sac:1315354,plr:1,gz:0xff2a2a,canli:1},h1:{t:0xb57a55,g:5595196,p:3878696,yel:3811872,sap:`kovboy`,sr:4863526,mas:3104618,canli:1},usta:{t:0xc98f68,g:7174790,p:3358796,onl:7031343,sap:`kasket`,sr:5916214,sac:9078144,biy:1,sak:1,canli:1,isli:1},esnaf:{t:0xd9a47c,g:0xe4ddcb,p:4931640,onl:4681820,sac:5913124,biy:1,canli:1},tuccar:{t:0xc08a60,g:5073802,p:3879984,yel:7031343,sap:`kovboy`,sr:7031343,biy:1,canli:1}},vv=[0xd9452f,4163276,0xe5b23c,5941338],yv={engineer:{t:0xd9a47c,g:0xc9bfa6,p:3825541,tul:3825541,sap:`kasket`,sr:3825541,sac:5913124},fireman:{t:0xb98560,g:9194036,p:3355450,ask:1,isli:1,sap:`bere`,sr:2829104,sac:2037780},miner:{t:0xcf9a72,g:0xb0793a,p:5523002,ask:1,sap:`baret`,sr:0xe5b23c,biy:1,sac:6965808},scout:{t:0xc98f68,g:6257995,p:9073488,yel:7031343,sap:`kovboy`,sr:9268546,dur:1,sac:8016432},werewolf:{t:0xc08a64,g:7158320,p:3093568,yel:3811872,sac:2759700,sak:1},werewolfG:{t:7034952,g:6048317,p:3093568,kurt:1,genis:1.12},gunslinger:{t:0xc98f68,g:2369068,p:3816002,yel:5906974,sap:`kovboy`,sr:1513500,biy:1,sac:1512207},doctor:{t:0xdcab86,g:0xf2efe6,p:3884112,ceket:0xf4f1ea,kra:3104655,sap:`fotr`,sr:2763827,hac:1,biy:1,sac:9078144},blacksmith:{t:0xb98560,g:4868688,p:3355450,onl:5913124,sac:2037780,sak:1}},bv={govde(e,t){let n=.5*(t.genis||1)*(t.ince||1);if(e.kutu(0,-.06,0,n*.9,.16,.29,t.p,K.bez),e.kutu(0,.08,0,n*.9,.56,.28,t.ceket||t.g,K.bez,{dar:1.14,darz:1.02}),e.kutu(0,.06,0,n*.95,.07,.305,2760729,0),e.kutu(0,.055,-.155,.08,.08,.02,q.sari,K.metal),e.kutu(0,.62,0,.17,.08,.17,t.t,0),e.kutu(0,.6,0,n*.6,.05,.24,t.g,K.bez),t.ceket){e.kutu(0,.14,-.148,.17,.5,.01,t.g,0,{dar:1.25}),e.kutu(0,.34,-.157,.05,.27,.012,t.kra,0,{dar:.6});for(let t of[-1,1])e.kutu(t*.11,.16,-.156,.07,.46,.015,3224636,0,{rz:t*-.14})}else if(t.yel)for(let r of[-1,1])e.kutu(r*n*.29,.08,-.004,n*.4,.55,.3,t.yel,K.bez,{dar:1.12,darz:1.03});if(t.ful!==void 0&&(e.kutu(0,.555,-.005,n*.68,.11,.31,t.ful,K.bez,{dar:.9}),e.kutu(.05,.4,-.17,.12,.17,.03,t.ful,K.bez,{rz:.2,dar:1.25})),t.tul){e.kutu(0,.1,-.147,n*.66,.36,.02,t.tul,K.bez),e.kutu(0,.28,-.162,.12,.1,.012,2968684,K.bez);for(let n of[-1,1])e.kutu(n*.15,.1,0,.07,.56,.3,t.tul,K.bez),e.kutu(n*.15,.42,-.16,.035,.035,.012,q.sari,K.metal)}if(t.isli&&(e.kutu(-.1,.22,-.149,.14,.12,.01,2762276,0,{rz:.4}),e.kutu(.12,.36,-.149,.1,.08,.01,2762276,0,{rz:-.3})),t.dur){e.cubuk([-.17,.58,-.14],[.06,.2,-.18],.02,2759700,0);for(let t of[-1,1])e.sil(.07+t*.035,.13,-.2,.032,.12,2369068,K.metal,{n:8})}if(t.hac&&(e.kutu(.13,.33,-.168,.11,.035,.012,0xc8322a,0),e.kutu(.13,.2925,-.168,.035,.11,.012,0xc8322a,0),e.kutu(-.3,.02,.05,.1,.24,.3,5911584,K.bez),e.kutu(-.355,.1,.05,.01,.035,.12,0xc8322a,0),e.kutu(-.355,.0575,.05,.01,.12,.035,0xc8322a,0)),t.zhr){e.tas(0,.16,-.1,.56,.46,.42,t.t,0,{yum:1,boz:0,dip:1,det:2});for(let[t,n,r,i]of[[-.16,.2,-.27,.1],[.13,.1,-.3,.13],[.02,.38,-.26,.09],[.2,.34,-.2,.08],[-.2,.02,-.22,.08],[.12,.4,.15,.12],[-.14,.24,.16,.11]])e.tas(t,n,r,i,i,i,0xcfff4a,K.isik,{yum:1,boz:0,dip:1,det:1})}if(t.elk){for(let t of[-1,1])e.cubuk([t*.2,.02,-.16],[t*.08,.6,-.16],.035,2762274,0),e.sil(t*.12,.5,-.2,.045,.07,0xc98a3a,K.metal,{n:8}),e.sil(t*.12,.57,-.2,.03,.04,0x9af4ff,K.isik,{n:8});e.kutu(0,.2,-.17,.2,.16,.05,3817287,K.metal),e.kutu(0,.235,-.2,.13,.09,.02,8384511,K.isik);let t=[-.2,.1,.16];for(let n of[[.02,.3,.17],[-.08,.36,.17],[.17,.56,.17]])e.cubuk(t,n,.03,0xaef8ff,K.isik),t=n}if(t.plr){e.kutu(0,-.7,.19,.92,1.34,.03,1381146,K.bez,{dar:.62}),e.kutu(0,-.7,.17,.88,1.3,.02,9180710,K.bez,{dar:.62});for(let t of[-1,1])e.kutu(t*.2,.56,.05,.05,.3,.3,1381146,K.bez,{rz:t*-.35}),e.kutu(t*.17,.57,.05,.03,.26,.27,9180710,K.bez,{rz:t*-.35});e.kutu(0,.52,-.165,.09,.09,.03,0xe5b23c,K.metal),e.kutu(0,.535,-.18,.05,.055,.012,0xff3040,K.isik)}if(t.kurt){for(let t=0;t<9;t++)e.kutu((t%3-1)*.14,.1+(t/3|0)*.15,t%2?.15:-.15,.12,.15,.05,t%2?4864817:8218710,K.bez,{rx:t%2?.25:-.25,dar:.6});e.cubuk([0,-.02,.14],[0,-.28,.42],.09,6048317,K.bez,{dar:.5})}if(t.ask)for(let t of[-1,1])e.kutu(t*.13,.08,-.148,.05,.56,.02,3812386,0),e.kutu(t*.13,.08,.148,.05,.56,.02,3812386,0);t.onl&&e.kutu(0,-.16,-.155,n*.66,.62,.02,t.onl,K.bez,{dar:.82}),t.yir&&(e.kutu(-.1,.2,-.15,.17,.13,.012,t.t,0,{rz:.3}),e.kutu(-.1,.23,-.158,.13,.02,.01,8138536,0,{rz:.3}),e.kutu(-.1,.28,-.158,.1,.018,.01,8138536,0,{rz:.3}),e.kutu(.14,.4,.148,.14,.12,.012,5906716,0,{rz:-.4}),t.yir>1&&e.kutu(.15,.12,-.152,.12,.16,.012,5906716,0,{rz:-.3}))},bas(e,t){let n=t.t;e.kutu(0,0,0,.33,.36,.33,n,0,{dar:.95}),e.kutu(0,.15,-.175,.07,.1,.05,n,0,{dar:.7});for(let r of[-1,1])e.kutu(r*.178,.13,0,.03,.1,.09,n,0),t.canli?(e.kutu(r*.083,.19,-.163,.06,.045,.014,0xf2efe6,0),e.kutu(r*.083,.192,-.17,.028,.04,.01,2759700,0),e.kutu(r*.083,.25,-.165,.09,.02,.02,t.sac||2759700,0,{rz:r*-.12})):(e.kutu(r*.083,.17,-.158,.095,.085,.014,2894370,0),e.kutu(r*.083,.19,-.167,.042,.042,.01,0xffe27a,K.isik));if(t.canli)t.mas?e.kutu(0,-.02,-.015,.345,.17,.34,t.mas,K.bez,{dar:1.02}):e.kutu(0,.06,-.166,.11,.018,.01,8010288,0);else{e.kutu(0,.02,-.166,.19,.09,.012,2823442,0);for(let t=0;t<4;t++)e.kutu(-.063+t*.042,.082,-.172,.024,.026,.01,0xd9d2a8,0),t%2&&e.kutu(-.063+t*.042,.02,-.172,.024,.026,.01,0xd9d2a8,0);e.kutu(.1,.27,-.16,.1,.07,.015,5906716,0,{rz:.4})}if(t.plr){for(let n of[-1,1])e.kutu(n*.083,.19,-.175,.055,.038,.012,t.gz,K.isik,{rz:n*.25}),e.kutu(n*.035,.03,-.172,.022,.055,.012,0xffffff,0,{dar:.2,ust:0xffffff});e.kutu(0,.3,-.17,.07,.06,.02,t.sac,0,{dar:.1})}if(t.zhr)for(let[t,n,r,i]of[[.12,.3,-.1,.1],[-.13,.24,.1,.11],[-.06,.36,0,.09],[.17,.1,.04,.07]])e.tas(t,n,r,i,i,i,0xcfff4a,K.isik,{yum:1,boz:0,dip:1,det:1});if(t.sacP)for(let t=0;t<9;t++){let n=t*.698;e.cubuk([Math.cos(n)*.09,.33,Math.sin(n)*.09],[Math.cos(n)*.2,.56+t%3*.05,Math.sin(n)*.2],.055,t%2?8384511:0xeafcff,K.isik,{dar:.1})}if(t.biy&&(e.kutu(-.06,.085,-.172,.12,.035,.03,t.sac||4861984,0,{rz:.2}),e.kutu(.06,.085,-.172,.12,.035,.03,t.sac||4861984,0,{rz:-.2})),t.sac!==void 0&&!t.sap&&(e.kutu(0,.3,.015,.355,.1,.35,t.sac,0,{dar:.9}),e.kutu(0,.1,.16,.35,.24,.05,t.sac,0),e.kutu(.08,.28,-.15,.16,.07,.06,t.sac,0,{rz:-.2})),t.sak&&(e.kutu(0,-.04,-.1,.3,.15,.2,t.sac,0,{dar:1.05}),e.kutu(0,.06,-.169,.12,.02,.012,8010288,0)),t.kurt){e.kutu(0,.05,-.25,.17,.13,.2,8218710,0,{dar:.85}),e.kutu(0,.14,-.355,.07,.05,.03,1380364,0);for(let n of[-1,1])e.kutu(n*.05,.03,-.345,.025,.05,.02,0xf2efe0,0,{dar:.4}),e.cubuk([n*.11,.33,.02],[n*.15,.56,.03],.12,4864817,0,{dar:.2}),e.kutu(n*.083,.2,-.17,.06,.04,.014,t.gz||0xffc23a,K.isik,{rz:n*.3}),e.kutu(n*.17,.02,.02,.07,.22,.2,4864817,K.bez,{rz:n*.3,dar:.5})}if(t.sap===`kasket`){e.sil(0,.3,0,.185,.13,t.sr,K.bez,{n:14,r2:.2}),e.kutu(0,.3,-.2,.27,.025,.16,2242639,0,{rx:.16}),e.sil(0,.305,0,.19,.04,0xe4ddcb,0,{n:14});for(let t=0;t<6;t++)e.kutu(Math.cos(t*1.047)*.19,.35,Math.sin(t*1.047)*.19,.02,.08,.02,0xe4ddcb,0)}if(t.sap===`bere`&&(e.sil(0,.27,.01,.19,.16,t.sr,K.bez,{n:12,r2:.13}),e.sil(0,.27,.01,.2,.05,4013380,K.bez,{n:12})),t.sap===`baret`&&(e.sil(0,.29,0,.215,.1,t.sr,K.metal,{n:14,r2:.19}),e.sil(0,.39,0,.19,.07,t.sr,K.metal,{n:14,r2:.1}),e.sil(0,.285,0,.25,.02,t.sr,K.metal,{n:14}),e.kutu(0,.32,-.215,.1,.1,.05,3816e3,K.metal),e.kutu(0,.335,-.246,.07,.07,.02,0xfff0b0,K.isik)),t.sap===`hasir`&&(e.kutu(0,.3,0,.66,.03,.62,0xd2ae5c,K.bez,{ry:.1}),e.kutu(0,.33,0,.36,.15,.35,0xd2ae5c,K.bez,{dar:.78}),e.kutu(0,.33,0,.37,.045,.36,8142645,0)),t.sap===`kovboy`){e.kutu(0,.3,0,.44,.025,.6,t.sr,K.bez);for(let n of[-1,1])e.kutu(n*.27,.3,0,.14,.025,.5,t.sr,K.bez,{rz:n*.55});e.kutu(0,.32,0,.34,.2,.36,t.sr,K.bez,{dar:.8}),e.kutu(0,.325,0,.35,.04,.37,0xb98a4a,0),e.kutu(0,.5,0,.05,.03,.26,0,0)}t.sap===`fotr`&&(e.sil(0,.3,0,.27,.025,t.sr,K.bez,{n:14}),e.sil(0,.32,0,.18,.16,t.sr,K.bez,{n:14,r2:.165}),e.sil(0,.325,0,.184,.045,8138536,0,{n:14}))},kol(e,t){let n=t.ceket||t.g,r=.15*(t.genis||1);e.kutu(0,-.3,0,r,.34,r*1.05,n,K.bez,{dar:1.12}),t.canli||t.ceket?e.kutu(0,-.54,0,r*.92,.26,r*.95,n,K.bez):(e.kutu(0,-.54,0,r*.76,.27,r*.8,t.t,0),e.kutu(.03,-.32,0,r*.9,.06,r*1.1,n,K.bez,{rz:.3}),e.kutu(-.02,-.42,-.07,.05,.09,.012,5906716,0,{rz:.3})),e.kutu(0,-.63,0,r*.8,.1,r*.62,t.t,0);for(let n=0;n<3;n++)e.kutu(0,-.71,(n-1)*.034,r*.34,.09,.026,t.t,0);if(t.kurt)for(let t=0;t<3;t++)e.cubuk([0,-.77,(t-1)*.045],[-.01,-.9,(t-1)*.06],.03,0xeae2cf,0,{dar:.2})},bacak(e,t){let n=.19*(t.genis||1)*(t.ince||1);e.kutu(0,-.42,0,n,.44,.21,t.p,K.bez,{dar:1.06}),e.kutu(0,-.72,.005,n*.84,.32,.18,t.p,K.bez,{dar:1.08}),t.yir&&e.kutu(.01,-.45,-.1,.12,.1,.015,t.t,0,{rz:.2}),e.kutu(0,-.82,-.035,n*.92,.13,.29,2892058,0,{dar:.9}),e.kutu(0,-.72,0,n*.92,.1,.2,3811872,0)}},xv=[[`govde`,[0,.84,0]],[`bas`,[0,1.5,0]],[`kol`,[-.33,1.4,0]],[`kol`,[.33,1.4,0]],[`bacak`,[-.125,.82,0]],[`bacak`,[.125,.82,0]]];function Sv(e,t,n={}){let r=_v[t];for(let[t,i]of xv)e.it(t===`kol`?i[0]*(r.genis?1.25:1):i[0],i[1],i[2],0,t===`kol`?n.kol??0:0,t===`kol`?Math.sign(i[0])*.08:0),bv[t](e,r),e.cek()}var Cv={at0:{g:9066038,y:2890772,a:3810585,al:1},at1:{g:5913130,y:1840144,a:0xe8dcc6,al:0},at2:{g:0xc9a878,y:0xf0e4c8,a:0xa98658,al:1},tek:{g:0xf6f3f0,y:0xf08cc0,y2:8829426,a:0xe9e2ea,boy:1},o0:{g:2759706,y:0xff7a22,y2:0xffc13c,a:1774096,ates:1,goz:0xffb030},o1:{g:4867632,y:0x9fd03a,y2:0xd8e86a,a:2894364,ates:1,goz:0xc8ff50},o2:{g:0x9fb4c6,y:0x9fe4ff,y2:0xffffff,a:6256264,ates:1,goz:0xaef0ff},o3:{g:3096372,y:3724960,y2:0x9affd0,a:1911330,ates:1,goz:7405504},o4:{g:1709336,y:0xff2f2a,y2:0xff9a3a,a:986126,ates:1,goz:0xff4030}},wv={govde(e,t){let n={yum:1,boz:0,dip:1,det:2};if(e.tas(0,0,-.02,.62,.66,1.5,t.g,0,n),e.tas(0,.05,-.5,.58,.74,.72,t.g,0,n),e.tas(0,.06,.5,.64,.74,.76,t.g,0,n),t.ates)for(let n=0;n<5;n++)e.cubuk([.2*(n%2?1:-1),-.1+n*.07,-.35+n*.2],[.27*(n%2?1:-1),.12+n*.03,-.2+n*.2],.035,t.y,K.isik)},bas(e,t){let n={yum:1,boz:0,dip:1,det:2};e.cubuk([0,-.18,.16],[0,.46,-.32],.4,t.g,0,{w:.26,dar:.8}),e.tas(0,.52,-.42,.27,.34,.42,t.g,0,n),e.cubuk([0,.52,-.46],[0,.3,-.86],.22,t.g,0,{w:.2,dar:.9}),e.tas(0,.29,-.87,.2,.2,.2,t.a,0,n);for(let n of[-1,1])e.cubuk([n*.08,.66,-.33],[n*.1,.84,-.35],.07,t.g,0,{dar:.4}),e.tas(n*.125,.53,-.52,.05,.065,.07,t.goz||1380364,t.goz?K.isik:0,{yum:1,boz:0,dip:1}),e.kutu(n*.06,.3,-.965,.03,.035,.02,1314573,0);t.al&&e.cubuk([0,.625,-.6],[0,.43,-.87],.02,0xf2ece0,0,{w:.07});let r=t.ates?K.isik:0;for(let n=0;n<9;n++){let i=n/8,a=n%2&&t.y2?t.y2:t.y;e.cubuk([0,G(.1,.72,i),G(.2,-.24,i)],[(n%3-1)*.09,G(-.02,.62,i)+(t.ates?.3:0),G(.42,.06,i)],.1,a,r,{w:.11,dar:.35}),t.ates||e.cubuk([.03,G(.12,.7,i),G(.18,-.24,i)],[.17,G(-.14,.44,i),G(.12,-.2,i)],.07,a,0,{w:.06,dar:.4})}if(e.cubuk([0,.72,-.34],[0,.56,-.58],.07,t.y,r,{w:.1,dar:.4}),t.boy){e.cubuk([0,.66,-.52],[0,1.18,-.88],.075,0xffd45a,K.isik,{dar:.08});for(let t=0;t<4;t++){let n=.12+t*.18;e.cubuk([-.04*(1-n),.66+.52*n,-.52-.36*n],[.04*(1-n),.69+.52*n,-.55-.36*n],.02,0xfff4cf,K.isik)}}},on(e,t){if(e.kutu(0,-.34,0,.17,.48,.22,t.g,0,{dar:1.3}),e.kutu(0,-.76,0,.105,.44,.12,t.g,0,{dar:1.25}),e.kutu(0,-.5,0,.13,.1,.14,t.g,0),e.kutu(0,-.82,0,.12,.16,.13,t.a,0),t.ates)for(let n of[0,2,4])e.cubuk([Math.cos(n)*.06,-.84,Math.sin(n)*.06],[Math.cos(n)*.12,-.6,Math.sin(n)*.12+.06],.06,t.y,K.isik,{dar:.2});e.kutu(0,-.94,-.01,.14,.13,.16,1840659,0,{dar:.85})},kuyruk(e,t){let n=t.ates?K.isik:0;for(let r=0;r<5;r++){let i=(r-2)*.035;e.cubuk([i*.5,0,0],[i*1.4,-.34,.24],.08,r%2&&t.y2?t.y2:t.y,n),e.cubuk([i*1.4,-.32,.23],[i*2,-.8,.28+r%2*.06],.08,r%2&&t.y2?t.y2:t.y,n,{dar:.3})}}},Tv=[[`govde`,[0,1.18,0]],[`bas`,[0,1.4,-.72]],[`on`,[-.2,1.06,-.55]],[`on`,[.2,1.06,-.55]],[`on`,[-.2,1.06,.58]],[`on`,[.2,1.06,.58]],[`kuyruk`,[0,1.42,.84]]],Ev=e=>e.gor||=e.tip===`zombi`?`z`+e.id%3:e.tip===`kosan`?`k0`:e.tip===`iri`?`i0`:e.tip===`haydut`?`h0`:e.tip===`atli`?`h1`:_v[e.tip]?e.tip:e.tip===`banker`?`b0`:e.tip===`at`?`at`+e.id%3:e.tip===`tek`?`tek`:`o`+(e.bolge||0);function ey(e,t,n,r){let i=r===`insan`?new ir().compose(new z(0,.17*n,-.88*n),new ln().setFromEuler(new mr(Math.PI/2,0,0)),new z(n,n,n)):new ir().compose(new z(1.05,.34,0),new ln().setFromEuler(new mr(0,0,Math.PI/2)),new z(1,1,1));i.premultiply(e.M);let a=new z;for(let n=0;n<t.p.length;n+=3)a.set(t.p[n],t.p[n+1],t.p[n+2]).applyMatrix4(i),e.p.push(a.x,a.y,a.z),a.set(t.n[n],t.n[n+1],t.n[n+2]).transformDirection(i),e.n.push(a.x,a.y,a.z);for(let n of[`c`,`t`,`d`,`e`])for(let r of t[n])e[n].push(r)}var ty=new ir,ny=new ir,ry=new ir,iy=new ln,ay=new ln,oy=new mr,sy=new z,cy=new z,ly=new z,uy=new z(1,1,1),dy=new V,fy=class{constructor(e,t){this.D=e,this.C=t,this.M=new Map,this.sis=0}model(e){let t=this.M.get(e);if(t)return t;let n=!!(_v[e]||e[0]===`j`&&e.includes(`_`)&&(_v[e]={canli:1,...yv[e.slice(1).split(`_`)[0]],ful:vv[+e.split(`_`)[1]||0]})),r=n?xv:Tv,i=n?bv:wv,a=(n?_v:Cv)[e],o=[...new Set(r.map(e=>e[0]))],s=e===`tek`||e[0]===`o`||e===`b0`?3:e===`h0`||e===`h1`||e===`i0`||e===`kurt`||e===`vampir`?12:e[0]===`j`?1:22;t={ins:n,Y:r,k:a,I:{}};for(let e of o){let n=new y0;i[e](n,a);let o=r.filter(t=>t[0]===e).length,c=new tc(n.geo(),r0,s*o);c.count=0,c.frustumCulled=!1,c.castShadow=c.receiveShadow=!0,c.setColorAt(0,dy.setRGB(1,1,1)),this.D.g.add(c),t.I[e]=c}return this.M.set(e,t),t}isit(){for(let e of[`z0`,`z1`,`z2`,`k0`,`i0`,`h0`,`h1`,`b0`,`zehirli`,`elektrikli`,`kurt`,`vampir`,`at0`,`at1`,`at2`,`tek`,`o0`])this.model(e)}guncelle(e,t,n){for(let e of this.M.values())for(let t in e.I)e.I[t].n=0;let r=this.D.mer;for(let i of e?.oyn?.length?[...e.canli.values(),...e.oyn]:e?.canli?.values()||[]){let a=sv[i.tip],o=i.w;if(!o)continue;let s=o.x-n.x,c=o.z-n.z;if(!(s*s+c*c>44100))for(let n=+(i.tip===`atli`);n>=0;n--){let s=i.tip===`atli`,c=this.model(s&&n?`at`+i.id%3:Ev(i)),l=s&&!n,u=a.olcek||1,d=i.hiz||0;i.yg=i.yg===void 0?i.yaw:i.yg+Math.atan2(Math.sin(i.yaw-i.yg),Math.cos(i.yaw-i.yg))*(1-Math.exp(-t*11)),l||(i.fz=(i.fz||i.id)+t*(c.ins?2.2+d*2.1:d>3?5+d*.9:1.5+d*2.2)*(d>.15)),i.ha=G(i.ha||0,W(d/(c.ins?3:5)),1-Math.exp(-t*8));let f=i.fz,p=i.ha,m=i.hal===`ol`&&!(s&&n)?d_(i.t/.5):0,h=i.f>=0?this.C[i.f].yaw:0;iy.setFromAxisAngle(sy.set(0,1,0),i.yg+h),ty.compose(sy.set(o.x-r.x,o.y+(l?(1-m)*(.76+(d>3?.1*Math.sin(f*2)*p:0)):0),o.z-r.z),iy,ly.set(u,u,u)),m&&(c.ins?ny.compose(sy.set(0,.17*m,-.88*m),ay.setFromEuler(oy.set(Math.PI/2*m,0,0)),uy):ny.compose(sy.set(1.05*m,.34*m,0),ay.setFromEuler(oy.set(0,0,Math.PI/2*m)),uy),ty.multiply(ny));let g=i.aci>0?i.aci/.14:0;dy.setRGB(1+g*1.4,1+g*.5,1+g*.4);let _=i.vur>0?Math.sin(W(1-i.vur/.45)*Math.PI):0,v=i.id*1.7+e.t,y=0;for(let[e,t]of c.Y){let n=0,r=0,o=0,s=t[0],u=t[1],h=t[2],g=y++;if(c.ins){let t=i.tip===`oyuncu`,d=!t&&!a.dik,y=i.tip===`kurt`,b=i.tip===`kosan`||y;if(c.k.genis&&e===`kol`&&(s*=1.25),e===`govde`)n=-(d?.14:y?.2:l?.12:.03)-(l?0:p*(b?.3:.1))-_*.25,o=d?Math.sin(v*1.3)*.05:0,u+=Math.abs(Math.sin(f))*.03*p;else if(e===`bas`)n=d?Math.sin(v*.9)*.1:0,o=d?.16*Math.sin(v*.7):0,h-=(d?.09:y?.14:l?.1:.02)+(l?0:p*(b?.19:.06))+_*.14,y&&(u-=.05),t&&(n=m?0:W(i.pi,-.8,.8));else if(e===`kol`){let e=g===2?-1:1;if(h-=d?.07:0,t){let t=e>0,a=W(i.pi,-.9,.9),s=i.sil===`pompali`||i.sil===`tufek`,c=i.sil===`kurek`||i.sil===`balta`;m?o=e*.5:i.tut?(n=1.2,o=-e*.12):i.sur?n=t?1.15:.75:s?(n=(t?1.12:1.3)+a*.9+(i.atT>0?.25:0),r=t?0:-.55):c?(n=(t?.75:.95)+a*.3+Math.sin(f)*.06*p,r=t?.1:-.55):t&&i.sil?n=i.nis||i.atT>0?1.55+a:1+a*.5:(n=e*Math.sin(f)*.65*p,o=e*.07),_&&(t||c)&&(n+=_*1.25)}else l&&!i.nis?(n=.75,o=-e*.25):i.tip===`haydut`||l?(n=i.nis?1.52:e*Math.sin(f)*.6*p,i.nis&&e<0&&(n=1.25,r=-.5)):i.uyan||_?(n=1.25+Math.sin(v*2.1+e)*.13+_*(e>0?.9:.6)-_*1.1*(1-W(i.vur/.2)),o=e*(.1-_*.2),b&&(n=G(n,.9-e*Math.sin(f)*.8,p*(1-_)))):(n=.2+Math.sin(v+e)*.1-e*Math.sin(f)*.3*p,o=e*.08)}else if(e===`bacak`){let e=g===4?1:-1;n=e*Math.sin(f)*(.22+.5*p)*(p>.03),l&&(n=.8*(1-m),o=-e*.62*(1-m),s*=1.7)}}else{let t=d>3,r=t?.1*Math.sin(f*2)*p:0;if(u+=e===`on`?0:r,e===`govde`)n=t?Math.sin(f*2+.6)*.06:0;else if(e===`bas`)n=i.otla?-1.25+Math.sin(v*2)*.05:.35+Math.sin(f*2)*.1*p-(t?.25:0)+Math.sin(v*.8)*.04,i.otla&&(u-=.06),_&&(n-=_*.7);else if(e===`kuyruk`)n=-.1-p*.9+Math.sin(v*1.9)*.1,o=Math.sin(v*1.4)*.22;else{let e=g<4,r=g%2?1:-1;n=t?Math.sin(f*2+(e?0:2.2)+r*.35)*.85*p:Math.sin(f+(e?0:Math.PI/2)+(r>0?Math.PI:0))*.42*p,_&&e&&(n+=_*1.3)}}ny.compose(cy.set(s,u,h),ay.setFromEuler(oy.set(n,r,o,`YXZ`)),uy),ry.multiplyMatrices(ty,ny);let b=c.I[e];b.n<b.instanceMatrix.count&&(i.tip===`oyuncu`&&e===`kol`&&g===3&&(i.elM??=new ir).copy(ry),b.setMatrixAt(b.n,ry),b.setColorAt(b.n++,dy))}}}for(let e of this.M.values())for(let t in e.I){let n=e.I[t];n.count=n.n,n.visible=n.n>0,n.n&&(n.instanceMatrix.needsUpdate=!0,n.instanceColor.needsUpdate=!0)}}govdeler(e){let t=sv[e.tip],n=t.olcek||1,r=e.w,i=(e.yg??e.yaw)+(e.f>=0?this.C[e.f].yaw:0),a=-Math.sin(i),o=-Math.cos(i);if(t.insan){let i=(t.dik?.04:.1+(e.ha||0)*.12)*n;return[[r.x+a*i,r.y+1.68*n,r.z+o*i,.22*n,1],[r.x,r.y+1.2*n,r.z,.33*n,0],[r.x,r.y+.78*n,r.z,.29*n,0],[r.x,r.y+.32*n,r.z,.26*n,0]]}let s=e.otla?.9:1.95;return[...e.tip===`atli`?[[r.x,r.y+2.36,r.z,.24,1],[r.x,r.y+1.9,r.z,.34,0]]:[],[r.x+a*1.25,r.y+s,r.z+o*1.25,.3,1],[r.x+a*.85,r.y+1.55,r.z+o*.85,.3,0],[r.x+a*.45,r.y+1.18,r.z+o*.45,.42,0],[r.x-a*.45,r.y+1.18,r.z-o*.45,.42,0],[r.x+a*.5,r.y+.5,r.z+o*.5,.33,0],[r.x-a*.55,r.y+.5,r.z-o*.55,.33,0]]}},q={tahta:0x9a6a3f,tahta2:8213041,acik:0xc79a62,koyu:5519402,kizil:0xa03c2b,krem:0xe8d9b4,demir:4936282,koyuDemir:3093819,pas:0x9a5534,sari:0xe5b23c,yesil:4681820,mavi:4153990,cam:0xffd98a,camK:3359052,kerpic:0xc98f62,kerpic2:0xb07a50,tas:9143672,ip:0xcbb58a,bez:0xd8cba6,komur:2434603,beyaz:0xf2efe6};function py(e,t,n,r=3.2,i=.7,a=1){return e.kutu(t,0,n,.16,r,.16,q.koyu,K.tahta,{k:1}),e.kutu(t+i/2*a,r-.22,n,i,.1,.1,q.koyu,K.tahta),my(e,t+i*a,r-.78,n),[t+i*a,r-.5,n]}function my(e,t,n,r){e.kutu(t,n,r,.26,.06,.26,q.koyuDemir,K.metal),e.kutu(t,n+.06,r,.18,.28,.18,q.cam,K.isik),e.kutu(t,n+.34,r,.28,.1,.28,q.koyuDemir,K.metal,{dar:.4}),e.kutu(t,n+.44,r,.04,.14,.04,q.koyuDemir,K.metal)}function hy(e,t,n,r,i=.34,a=.9,o=1,s=q.tahta2){let c=[.8,.95,1,.95,.8],l=[0,.22,.5,.78,1];for(let o=0;o<4;o++)e.sil(t,n+a*l[o],r,i*c[o],a*(l[o+1]-l[o]),s,K.tahta,{r2:i*c[o+1],n:14,boy:1,kapak:0});e.sil(t,n+a*.955,r,i*.74,.01,q.acik,K.tahta,{n:14}),e.sil(t,n+a*.93,r,i*.84,a*.07,s,K.tahta,{n:14,r2:i*.8,kapak:0}),e.sil(t,n+a-.001,r,i*.8,.001,5979432,K.tahta,{n:14});for(let[o,s]of[[.05,.86],[.24,.985],[.7,.985],[.89,.86]])e.sil(t,n+a*o,r,i*s,.055,q.koyuDemir,K.metal,{n:14,r2:i*s,kapak:0});o&&e.engel(t,n,r,i*1.8,a,i*1.8)}function gy(e,t,n,r,i=.9,a=.7,o=.7,s=0,c=1,l=q.acik){e.kutu(t,n,r,i,a,o,l,K.tahta,{ry:s,k:c}),e.it(t,n,r,s);for(let t of[-1,1])for(let n of[-1,1])e.kutu(t*(i/2-.05),-.005,o/2*n,.11,a+.01,.05,q.tahta2,K.tahta,{yon:`y`}),e.kutu(t*i/2,-.005,n*(o/2-.05),.05,a+.01,.11,q.tahta2,K.tahta,{yon:`y`});for(let t of[-.01,a-.09])for(let n of[-1,1])e.kutu(0,t,n*o/2,i,.1,.05,q.tahta2,K.tahta),e.kutu(n*i/2,t,0,.05,.1,o,q.tahta2,K.tahta);for(let t of[-1,1])e.cubuk([-i/2+.1,.1,t*(o/2+.012)],[i/2-.1,a-.08,t*(o/2+.012)],.09,q.tahta2,K.tahta,{w:.04});e.cek()}function _y(e,t,n,r,i,a=1.1,o=0,s=Math.random){let c=Math.hypot(r-t,i-n),l=Math.max(1,Math.round(c/2.2)),u=Math.atan2(r-t,i-n);for(let c=0;c<=l;c++){let d=c/l;e.kutu(t+(r-t)*d,-.1,n+(i-n)*d,.14,a+.15,.14,q.tahta2,K.tahta,{ry:u,rz:(s()-.5)*o})}for(let d of[.4,.85])for(let f=0;f<l;f++){if(s()<o)continue;let p=(f+.5)/l;e.kutu(t+(r-t)*p,a*d,n+(i-n)*p,.06,.14,c/l,q.tahta,K.tahta,{ry:u,rx:(s()-.5)*o*.5})}e.engel((t+r)/2,0,(n+i)/2,.2,a,c,u)}function vy(e,t,n,r=5.2){for(let[i,a]of[[-1,-1],[1,-1],[-1,1],[1,1]])e.kutu(t+i*1.15,0,n+a*1.15,.24,r,.24,q.tahta2,K.tahta,{k:1,rz:i*.04,rx:-a*.04});for(let i of[.35,.7])for(let a of[-1,1])e.kutu(t,r*i,n+a*1.18,2.4,.12,.1,q.koyu,K.tahta),e.kutu(t+a*1.18,r*i,n,.1,.12,2.4,q.koyu,K.tahta);e.kutu(t,r,n,3.2,.18,3.2,q.koyu,K.tahta),e.sil(t,r+.18,n,1.45,2.5,q.tahta,K.tahta,{n:12,r2:1.4});for(let i of[.4,1.3,2.2])e.sil(t,r+.18+i,n,1.49,.09,q.koyuDemir,K.metal,{n:12,r2:1.48});e.sil(t,r+2.68,n,1.65,1,q.kizil,K.oluk,{n:12,r2:.05})}function yy(e,t,n,r,i=.9,a=1,o=0,s=0){e.it(t,n,r,s),e.kutu(0,0,0,i,a,.06,o?q.cam:q.camK,o?K.isik:K.metal),e.kutu(0,-.1,.04,i+.24,.1,.16,q.krem,K.tahta),e.kutu(0,a,.04,i+.24,.12,.14,q.krem,K.tahta);for(let t of[-1,1])e.kutu(t*(i/2+.06),0,.03,.12,a,.1,q.krem,K.tahta);e.kutu(0,0,.035,.06,a,.05,q.krem,K.tahta),e.kutu(0,a/2-.03,.035,i,.06,.05,q.krem,K.tahta),e.cek()}function by(e,t){let{w:n,d:r,h:i,renk:a,desen:o=K.tahta,kapi:s=[0,1.3,2.3],zem:c=.15,ic:l=q.acik}=t;e.kutu(0,0,0,n,c,r,q.tahta2,K.tahta,{k:1});let[u,d,f]=s,p=u-d/2+n/2,m=n/2-u-d/2;e.kutu(0,c,-r/2+.09,n,i,.18,a,o,{k:1});for(let t of[-1,1])e.kutu(t*(n/2-.09),c,0,.18,i,r-.36,a,o,{k:1});e.kutu(-n/2+p/2,c,r/2-.09,p,i,.18,a,o,{k:1}),e.kutu(n/2-m/2,c,r/2-.09,m,i,.18,a,o,{k:1}),e.kutu(u,c+f,r/2-.09,d,i-f,.18,a,o,{k:1});for(let t of[-1,1])e.kutu(u+t*(d/2+.07),c,r/2+.02,.16,f+.1,.26,l,K.tahta);e.kutu(u,c+f,r/2+.02,d+.3,.16,.26,l,K.tahta)}function xy(e,t,n,r,i,a=q.kizil,o=.4){let s=Math.hypot(t/2+o,i),c=Math.atan2(i,t/2+o);for(let l of[-1,1])e.kutu(l*(t/4+o/2),r+i/2-.06,0,s+.06,.12,n+o*2,a,K.oluk,{rz:-l*c,yon:`x`});for(let a of[-1,1])e.kutu(0,r,a*(n/2-.09),t,i-.05,.18,q.tahta2,K.tahta,{dar:.02,darz:1});e.engel(0,r,0,t,i*.55,n)}var Sy=[[-1.02,7.16],[1.02,7.16],[-.62,6.26],[.62,6.26]];function Cy(e,t,n,r,i,a,o,s={}){let c=s.ust??o;e.sil(t,n,r,i*.92,a,o,K.oluk,{n:9,r2:i,...s}),e.tas(t,n+a,r,i*2,i*1.3,i*2,c,0,{yum:1,boz:.02,dip:1,det:1});for(let o=0;o<4;o++)for(let s=0;s<a/.34;s++){let a=o*1.57+s*.7;e.serit([t+Math.cos(a)*i,n+.15+s*.34,r+Math.sin(a)*i],[t+Math.cos(a)*(i+.09),n+.2+s*.34,r+Math.sin(a)*(i+.09)],.035,0xf0ead0)}}var wy=(e,t,n,r,i,a=1)=>{for(let o=0;o<5;o++){let s=o*1.257;e.kutu(t+Math.cos(s)*.07*a,n,r+Math.sin(s)*.07*a,.09*a,.035*a,.09*a,i,0,{ry:-s,rz:.4})}e.kutu(t,n+.02,r,.06*a,.05*a,.06*a,0xf6d04d,0)},Ty={kaktus1(e){let t=5016136;Cy(e,0,-.2,0,.27,3.1,t,{ust:6793308}),e.engel(0,-.2,0,.5,3.3,.5);for(let[n,r,i,a]of[[1,1.2,1.05,.17],[-1,1.75,.7,.155]])e.cubuk([n*.2,r,0],[n*.62,r+.08,0],a*1.7,t,K.oluk),e.tas(n*.66,r+.1,0,a*2.2,a*2.2,a*2.2,t,0,{yum:1,boz:0,dip:1,det:0}),Cy(e,n*.66,r+.1,0,a,i,t,{ust:6793308});wy(e,.05,3.07,.06,0xe76a86,1.2),wy(e,.66,2.43,.02,0xe76a86)},kaktus2(e){let t=(t,n,r,i,a,o,s=0)=>{e.it(t,n,r,s,0,o),e.tas(0,a*.5,0,i,a,.17,5937752,K.bez,{yum:1,boz:.03,dip:1,ust:8108908,det:1});for(let t=0;t<9;t++){let n=(t*5%9/9-.45)*i*.7,r=a*(.2+t*4%9/14);e.serit([n,r,.06],[n,r+.02,.15],.03,0xf5efd2,0,[1,0,0])}e.cek()};t(0,-.12,0,.62,.8,0),t(.24,.5,.02,.46,.56,-.55,.3),t(-.22,.5,.03,.42,.52,.5,-.3),t(.05,.62,-.04,.36,.46,.05),t(.55,.86,.04,.3,.36,-.8,.2),wy(e,.74,1.08,.06,0xf2b13f,1.1),wy(e,-.42,.97,.05,0xf2b13f),wy(e,.06,1.06,-.02,0xe8724a)},kaya1(e){e.tas(0,.3,0,2.9,2.3,2.3,0xffffff,K.tas2,{t:2,boz:.16,det:2,k:1}),e.tas(1.35,.05,.8,1.5,1.2,1.4,0xe9e1da,K.tas2,{t:5,boz:.2,det:1}),e.tas(-1.3,-.1,.7,.8,.6,.7,0xf4ece4,K.tas2,{t:9}),e.tas(.4,-.1,1.5,.5,.4,.5,0xe2d8d0,K.tas2,{t:3})},kaya2(e){e.tas(0,.1,0,1.15,.95,1,0xffffff,K.tas2,{t:4,boz:.22}),e.tas(.62,-.02,.3,.42,.34,.4,0xe6ded6,K.tas2,{t:6}),e.tas(-.4,-.04,.5,.26,.22,.28,0xf2eae2,K.tas2,{t:8,det:0})},sivri(e){e.kule(0,0,0,[[-1.5,5.6,0x9aa6b2],[2.2,4.1,8950946],[4.4,3.2,0xa3afba],[4.7,2.9,0xffffff],[7.6,1.7,0xf4f8fb],[8,1.3,0x98a4b0],[11.2,.25,0xffffff]],{t:2.3,n:8}),e.kule(4.2,0,1.6,[[-1.5,3,0x9aa6b2],[2.6,1.9,8950946],[3,1.6,0xffffff],[5.6,.2,0xffffff]],{t:5,n:7}),e.engel(0,-1.5,0,7,9,7),e.engel(4.2,-1.5,1.6,3.4,5,3.4),e.tas(-4.4,-.5,2.6,2.6,1.9,2.2,0xb2bdc7,K.tas2,{t:7,boz:.2})},kaya3(e){e.kule(0,0,0,[[-1.5,6.4,0xead2c0],[1.2,5,0xffffff],[3,4.5,0xf6dcc8],[3.3,4.1,0xe2c0ac],[5.6,3.9,0xffffff],[5.8,4.1,0xffe6cf],[6.7,3.9,0xe6c6b2],[8.9,3.4,0xffffff],[9.3,3.5,0xffeedb]],{t:1.3,n:13}),e.engel(0,-1.5,0,8.6,11,7),e.tas(5,-.4,2.6,3.4,2.6,3,0xeed8ca,K.tas2,{t:2,det:2,boz:.16}),e.tas(-4.6,-.5,3,2.4,1.9,2.6,0xe6ccbd,K.tas2,{t:7,boz:.2}),e.tas(2.4,-.4,4.7,1.5,1.1,1.3,0xf2e2d6,K.tas2,{t:3})},cali(e){e.tas(0,.2,0,1,.86,.92,0xdedede,K.yaprak,{t:1,boz:.2,ust:0xffffff}),e.tas(.42,.14,.2,.7,.6,.62,0xe6e6e6,K.yaprak,{t:3,boz:.2,ust:0xffffff,det:0}),e.tas(-.42,.15,-.12,.76,.62,.7,0xe0e0e0,K.yaprak,{t:2,boz:.2,ust:0xffffff,det:0});for(let t=0;t<22;t++){let n=t*2.4,r=.34+t%4*.08,i=.16+t%5*.11;e.serit([Math.cos(n)*r,i,Math.sin(n)*r],[Math.cos(n)*(r+.26),i+.26,Math.sin(n)*(r+.26)],.13,t%2?0xffffff:0xe9e4d4)}},ot(e){for(let t=0;t<16;t++){let n=t*2.4,r=.03+t%5*.04,i=.36+t*7%5*.1,a=r+.1+t%4*.06;e.serit([Math.cos(n)*r,-.05,Math.sin(n)*r],[Math.cos(n)*a,i,Math.sin(n)*a],.06,t%3?0xffffff:0xdcd2b8)}},agac(e){let t=(t,n,r,i)=>{let a=[n[0]-t[0],n[1]-t[1],n[2]-t[2]],o=Math.hypot(...a);e.it(t[0],t[1],t[2],Math.atan2(a[0],a[2]),Math.acos(a[1]/o)),e.sil(0,0,0,r,o*1.03,8019012,K.oluk,{n:8,r2:i,kapak:0}),e.cek()};e.engel(0,-.3,0,.5,2.6,.5),t([0,-.4,0],[.08,1.1,.05],.32,.22),t([.08,1.05,.05],[0,2.2,0],.22,.17);for(let e=0;e<5;e++){let n=e*1.257;t([0,.1,0],[Math.cos(n)*.62,-.25,Math.sin(n)*.62],.13,.03)}for(let[e,n,r,i]of[[[0,2.1,0],[1.1,3.5,.3],.14,.08],[[0,1.8,0],[-.9,3.1,-.5],.12,.07],[[1,3.4,.28],[1.8,3.9,-.4],.07,.02],[[.6,2.85,.15],[.5,4.4,.7],.08,.02],[[-.8,3,-.45],[-1.6,3.4,.3],.06,.02],[[-.8,3,-.45],[-.7,4.2,-.9],.06,.02],[[1.1,3.5,.3],[1.3,4.5,.6],.06,.015],[[.5,4,.6],[.1,4.7,1],.04,.01],[[-1.2,3.2,-.1],[-1.5,4,-.3],.04,.01],[[.05,1.5,0],[.55,1.9,-.6],.06,.015]])t(e,n,r,i)},cam(e){e.sil(0,-.4,0,.24,2,6178358,K.oluk,{n:8,r2:.16,kapak:0}),e.engel(0,-.4,0,.5,3,.5);for(let t=0;t<5;t++){let n=1.1+t*.98,r=1.75-t*.31;for(let i=0;i<9;i++){let a=(i+t%2*.5)/9*6.283,o=Math.cos(a),s=Math.sin(a),c=6.283*r/9*.72;e.cubuk([o*.1,n+.75,s*.1],[o*r,n-.12-i%2*.14,s*r],.12,i%2?3103300:3631180,K.yaprak,{w:c,dar:1}),e.cubuk([o*r*.3,n+.62,s*r*.3],[o*r*1.01,n+0-i%2*.14,s*r*1.01],.07,0xf4f8fb,0,{w:c*.74})}e.sil(0,n+.1,0,r*.62,.95,2838846,K.yaprak,{n:9,r2:.08,kapak:0})}e.sil(0,5.6,0,.3,.95,0xf4f8fb,0,{n:8,r2:.01,kapak:0})},kavak(e){let t=7230524;e.engel(0,-.3,0,.6,3,.6),e.sil(0,-.4,0,.34,2.9,t,K.oluk,{n:9,r2:.22,kapak:0});for(let n=0;n<5;n++){let r=n*1.257;e.cubuk([0,.1,0],[Math.cos(r)*.7,-.3,Math.sin(r)*.7],.2,t,K.oluk,{dar:.4})}for(let[n,r,i]of[[1.05,3.4,.3],[-1,3.3,-.4],[.1,3.9,.9],[-.2,3.7,-1]])e.cubuk([0,2.2,0],[n,r,i],.2,t,K.oluk,{dar:.5});for(let[t,n,r,i,a,o]of[[0,4.8,0,2.6,2.3,1],[1.25,4,.3,1.9,1.5,2],[-1.25,3.9,-.4,2,1.6,3],[.1,4.1,1.15,1.8,1.4,4],[-.2,4,-1.25,1.9,1.5,5],[.6,5.5,-.4,1.5,1.3,6]])e.tas(t,n,r,i,a,i,7312448,K.yaprak,{t:o,boz:.16,ust:9680210,det:2,dip:1});for(let t=0;t<40;t++){let n=t*2.4,r=1.1+t%5*.22,i=3.4+t*7%23*.1;e.serit([Math.cos(n)*r,i,Math.sin(n)*r],[Math.cos(n)*(r+.34),i+.1-t%3*.14,Math.sin(n)*(r+.34)],.24,t%2?0xa3c25e:8233032)}},selvi(e){let t=5985606;e.engel(0,-.8,0,.9,4,.9),e.sil(0,-1.6,0,.95,1.9,t,K.oluk,{n:9,r2:.42,kapak:0}),e.sil(0,.25,0,.42,4.8,t,K.oluk,{n:9,r2:.2,kapak:0});for(let n=0;n<7;n++){let r=n*.9;e.cubuk([Math.cos(r)*.5,-.1,Math.sin(r)*.5],[Math.cos(r)*1.25,-1.6,Math.sin(r)*1.25],.28,t,K.oluk,{dar:.6})}[[1.9,4.6,.6],[-1.8,4.1,-.7],[.5,5.2,-1.8],[-.6,4.8,1.8],[1.3,5.7,-1],[-1.2,5.6,.8]].forEach(([n,r,i],a)=>{e.cubuk([0,r-1.1,0],[n,r,i],.17,t,K.oluk,{dar:.5}),e.tas(n*.95,r+.15,i*.95,1.9,.75,1.7,5926464,K.yaprak,{t:a+1,boz:.2,ust:7308880,dip:1});for(let t=0;t<6;t++){let a=.45+t*.12,o=.7+t*5%4*.32;e.serit([n*a+(t%3-1)*.3,r-.1,i*a+(t%2-.5)*.4],[n*a+(t%3-1)*.32,r-.1-o,i*a+(t%2-.5)*.4],.2,t%2?9280628:7767903)}}),e.tas(0,5.8,0,2,.9,2,5926464,K.yaprak,{t:8,boz:.2,ust:7637844,dip:1})},saz(e){for(let t=0;t<13;t++){let n=t*2.4,r=.08+t%5*.11,i=1+t*7%5*.17,a=Math.cos(n)*r,o=Math.sin(n)*r;e.serit([a,-.4,o],[a*1.9,i,o*1.9],.07,t%3?8163664:0x9aa862),t%4==0&&(e.sil(a*1.2,-.3,o*1.2,.014,i+.35,9081432,0,{n:5,kapak:0}),e.sil(a*1.2,i-.1,o*1.2,.045,.28,6176038,K.bez,{n:6}))}},nilufer(e){for(let[t,n,r]of[[0,0,.42],[.75,.3,.3],[-.5,.6,.34],[.2,-.7,.27]])for(let i=0;i<7;i++){let a=.5+i*.8,o=a+.8;e.yuz3([t,.02,n],[t+Math.cos(a)*r,.02,n-Math.sin(a)*r],[t+Math.cos(o)*r,.02,n-Math.sin(o)*r],i%2?6262602:7052370)}wy(e,.02,.06,.04,0xf3a9c8,1.6)},yanik(e){let t=2301471,n=(n,r,i)=>e.cubuk(n,r,i,t,K.oluk,{dar:.5});e.engel(0,-.3,0,.55,2.8,.55),e.sil(0,-.4,0,.36,1.7,t,K.oluk,{n:8,r2:.26,kapak:0}),e.sil(.02,1.3,0,.26,1.7,t,K.oluk,{n:8,r2:.13});for(let e=0;e<5;e++){let t=e*1.257;n([0,.05,0],[Math.cos(t)*.75,-.32,Math.sin(t)*.75],.22)}n([0,1.9,0],[1.15,3.2,.35],.2),n([0,1.6,0],[-1,2.7,-.45],.18),n([1,3,.3],[1.3,3.8,-.2],.09),n([-.85,2.6,-.4],[-1.5,2.9,.1],.08),n([0,2.8,0],[-.25,3.9,.3],.13);for(let t=0;t<9;t++){let n=t*2.4,r=.1+t*.24,i=.345-t*.016;e.kutu(Math.cos(n)*i,r,Math.sin(n)*i,.06,.2,.06,t%2?0xff7a22:0xffb347,K.isik,{ry:-n,rz:(t%3-1)*.4})}},catlak(e){let t=-1.7,n=0;for(let r=0;r<7;r++){let i=t+.5,a=(r%2?-.3:.32)*(1+r*5%3*.3),o=.34-Math.abs(r-3)*.07;e.cubuk([t,.05,n],[i,.05,a],.05,0xff6a1e,K.kor,{w:o}),e.cubuk([t,.04,n+o],[i,.04,a+o],.1,1906713,K.tas2,{w:.16}),e.cubuk([t,.04,n-o],[i,.04,a-o],.1,1906713,K.tas2,{w:.16}),r%3==1&&e.cubuk([i,.05,a],[i+.3,.05,a+(r%2?-.8:.8)],.05,0xff8a2e,K.kor,{w:.12,dar:.6}),t=i,n=a}},tumsek(e){e.tas(0,-.1,0,2.6,1,2.1,0xffffff,0,{t:3,boz:.1,yum:1,det:2}),e.tas(1.2,-.12,.5,1.5,.6,1.3,0xf4f8fc,0,{t:5,boz:.1,yum:1,det:2})},cicekler(e){for(let t=0;t<9;t++){let n=t*2.4,r=.12+t%4*.19,i=Math.cos(n)*r,a=Math.sin(n)*r,o=.26+t%3*.1;e.serit([i,-.05,a],[i*1.1,o,a*1.1],.03,7311170,.02),wy(e,i*1.1,o,a*1.1,[0xf2c23a,0xe8724a,0xb98ae0][t%3],.9)}},kemik(e){let t=0xeee6d2;e.tas(0,.2,0,.46,.42,.6,t,0,{boz:.03,yum:1,dip:1}),e.kutu(0,-.02,.4,.24,.24,.42,t,0,{dar:.8});for(let n of[-1,1])e.tas(n*.15,.25,.22,.12,.12,.1,4866100,0,{boz:0,dip:1}),e.kutu(n*.06,.12,.6,.05,.06,.03,4866100),e.cubuk([n*.18,.3,-.06],[n*.5,.36,-.14],.11,t),e.cubuk([n*.48,.36,-.14],[n*.74,.52,-.06],.08,t),e.cubuk([n*.73,.5,-.06],[n*.78,.78,.06],.05,t);for(let n=0;n<6;n++){let r=1-Math.abs(n-2)*.13,i=-.85-n*.24;for(let n of[-1,1])e.cubuk([0,.3,i],[n*.36*r,.42*r,i-.03],.05,t),e.cubuk([n*.36*r,.42*r,i-.03],[n*.46*r,.12,i-.02],.045,t),e.cubuk([n*.46*r,.12,i-.02],[n*.3*r,-.08,i],.04,t)}for(let n=0;n<9;n++)e.kutu(0,.22,-.62-n*.19,.11,.14,.13,t,0,{dar:.6})},misir(e){e.sil(0,-.1,0,.032,1.95,7313983,0,{n:4,r2:.018,kapak:0});for(let t=0;t<9;t++){let n=t*2.5,r=.22+t*.17,i=Math.cos(n),a=Math.sin(n),o=[-a,0,i];e.serit([0,r,0],[i*.27,r+.27,a*.27],.07,7313983,.1,o),e.serit([i*.27,r+.27,a*.27],[i*.58,r+.1,a*.58],.1,9221456,0,o)}for(let[t,n]of[[1,.95],[3.6,1.2]])e.it(Math.cos(t)*.07,n,Math.sin(t)*.07,-t,0,-.3),e.sil(0,0,0,.05,.26,0xecc44c,K.komur,{n:5,r2:.025,kapak:0}),e.sil(0,-.03,0,.062,.13,9221456,0,{n:5,r2:.064,kapak:0}),e.cek();for(let t=0;t<6;t++)e.serit([0,1.78,0],[Math.cos(t*1.05)*.17,2.16,Math.sin(t*1.05)*.17],.04,0xd9b866)}};function Ey(e,t,n,r,i=.55,a=q.tahta2,o=0,s=0){e.it(t,n,r,0,o,s);for(let t=0;t<14;t++){let n=t/14*6.283,r=(t+1)/14*6.283;e.cubuk([0,Math.cos(n)*i,Math.sin(n)*i],[0,Math.cos(r)*i,Math.sin(r)*i],.075,a,K.tahta,{w:.09}),e.cubuk([0,Math.cos(n)*(i+.045),Math.sin(n)*(i+.045)],[0,Math.cos(r)*(i+.045),Math.sin(r)*(i+.045)],.02,q.koyuDemir,K.metal,{w:.1})}for(let t=0;t<8;t++){let n=t/8*6.283;e.cubuk([0,0,0],[0,Math.cos(n)*i,Math.sin(n)*i],.045,q.acik,K.tahta)}e.sil(-.1,0,0,.1,.2,a,K.tahta,{eks:`x`,n:10}),e.sil(-.13,0,0,.045,.26,q.koyuDemir,K.metal,{eks:`x`,n:8}),e.cek()}function e2(e,t,n,r,i=0){e.kutu(t,n,r,1.25,.62,.75,0xd8b04e,K.bez,{ry:i,k:1}),e.it(t,n,r,i);for(let t of[-.32,.32])e.kutu(t,-.005,0,.05,.64,.77,9071162,K.bez);for(let t=0;t<26;t++){let n=t*.618%1,r=t*.381%1;e.kutu((n-.5)*1.2,t%2?.6:r*.55,t%2?(r-.5)*.7:.38,.02,.05,.16,t%3?0xebca6a:0xc49a3e,0,{ry:n*9,rx:r*2})}e.cek()}function t2(e,t){let n=t?.5:.72;e.it(0,n,0,0,0,t?.13:0),e.kutu(0,0,0,1.5,.1,3,q.tahta,K.tahta,{k:1,yon:`z`});for(let t of[-1,1]){for(let n of[.12,.36])e.kutu(t*.76,n,0,.06,.2,3,q.tahta2,K.tahta);for(let n of[-1.3,0,1.3])e.kutu(t*.81,0,n,.06,.62,.09,q.koyu,K.tahta);e.kutu(0,.12,t*1.48,1.46,.44,.06,q.tahta2,K.tahta)}e.kutu(0,.62,-.9,1.5,.07,.4,q.acik,K.tahta),e.kutu(0,-.14,1,1.6,.1,.1,q.koyuDemir,K.metal),e.kutu(0,-.14,-1,1.6,.1,.1,q.koyuDemir,K.metal),e.cubuk([0,0,-1.5],[0,-.35,-3.5],.1,q.koyu,K.tahta),e.cek(),Ey(e,-.98,.58,1,.56),Ey(e,-.98,.58,-1,.56),t?(Ey(e,.95,.5,-1,.5,q.tahta2,0,.2),Ey(e,1.7,.06,1.4,.56,q.tahta2,0,1.5)):(Ey(e,.98,.58,1,.56),Ey(e,.98,.58,-1,.56))}function n2(e){let t=0x9c3b2c,n=q.krem;by(e,{w:7,d:9,h:3.4,renk:t,kapi:[0,2.8,2.9],zem:.06,ic:n}),e.it(0,3.45,0);for(let n of[-1,1])e.kutu(n*2.85,.42,0,2.05,.13,9.9,5982788,K.oluk,{rz:-n*1.05*.92,yon:`x`}),e.kutu(n*1.1,1.82,0,2.5,.13,9.9,5982788,K.oluk,{rz:-n*.42,yon:`x`}),e.kutu(0,0,n*4.41,7,1.3,.18,t,K.tahta,{dar:.66,darz:1,yon:`y`}),e.kutu(0,1.3,n*4.41,4.62,1,.18,t,K.tahta,{dar:.03,darz:1,yon:`y`});e.engel(0,0,0,7,1.6,9),e.kutu(0,.5,4.52,1.3,1.2,.08,q.koyu,K.tahta);for(let t of[-1,1])e.cubuk([t*-.6,.55,4.58],[t*.6,1.65,4.58],.09,n,K.tahta);e.kutu(0,1.72,4.56,1.5,.1,.1,n,K.tahta),e.kutu(0,.42,4.56,1.5,.1,.1,n,K.tahta),e.cek();for(let r of[-1,1]){e.it(r*1.45,.1,4.62,0),e.it(r*.72,0,.04),e.kutu(0,0,0,1.4,2.8,.08,t,K.tahta,{yon:`y`});for(let t of[.02,1.35,2.7])e.kutu(0,t,.05,1.4,.12,.05,n,K.tahta);for(let t of[-.65,.65])e.kutu(t,0,.05,.12,2.8,.05,n,K.tahta);e.cubuk([-.6,.12,.05],[.6,1.36,.05],.1,n,K.tahta,{w:.05}),e.cubuk([.6,1.46,.05],[-.6,2.7,.05],.1,n,K.tahta,{w:.05}),e.cek(),e.cek()}e2(e,-2.4,.06,-3.4),e2(e,-2.4,.68,-3.3,.1),e2(e,-1,.06,-3.6,.2),e2(e,2.5,.06,1.5,1.5);for(let t of[-1.4,1.2])e.kutu(2.4,.06,t-.4,2,1.2,.1,q.tahta2,K.tahta,{k:1});for(let t of[-1.6,1.6])e.kutu(t,.06,-.2,.2,3.4,.2,q.koyu,K.tahta,{k:1})}function r2(e,t){let n=f_(77);e.kutu(5.1,0,14,6.2,1.62,46,q.tahta,K.tahta,{k:1,yon:`x`}),e.kutu(2.02,1.52,14,.24,.14,46,q.sari,K.tahta);for(let t=0;t<12;t++)e.kutu(2.2,0,-8+t*4,.2,1.5,.2,q.koyu,K.tahta);for(let[t,n]of[[-9.2,-1],[37.2,1]])for(let r=0;r<4;r++)e.kutu(5.1,0,t+n*(.4+r*.42),3,1.24-r*.38,.44,q.tahta2,K.tahta,{k:1});e.it(9.2,1.62,13,-Math.PI/2),e.kutu(0,-1.62,-2.1,13,1.62,6.3,q.tas,K.tas,{k:1}),e.it(0,0,-1.9),by(e,{w:12,d:5.2,h:3.1,renk:0xb98b55,kapi:[1,1.5,2.35],zem:.12}),e.it(0,3.2,0,Math.PI/2),xy(e,5.2,12,0,1.5,9194036,.7),e.cek(),yy(e,-3.4,1.15,2.62,1.3,1.1),yy(e,4.2,1.15,2.62,1.1,1.1),e.kutu(-3.4,1.4,2.72,1.7,.18,.06,q.tahta2,K.tahta,{rz:.22}),e.kutu(-3.4,1.85,2.72,1.7,.18,.06,q.tahta2,K.tahta,{rz:-.16}),e.kutu(-3.6,.12,-1.2,1.9,.82,.9,q.tahta2,K.tahta,{k:1}),e.kutu(-3.9,.94,-1.2,.34,.1,.22,q.sari,K.metal),e.kutu(-3.9,1.04,-1.12,.06,.06,.3,q.koyuDemir,K.metal),e.kutu(-3.2,.94,-1.15,.34,.015,.44,q.beyaz,0,{ry:.2}),t.telgraf=[-3.2,.96,-1.15],e.kutu(-3.6,.12,-.2,.55,.5,.5,q.koyu,K.tahta),e.kutu(4.6,.12,-2.1,2,1.9,.5,q.tahta2,K.tahta,{k:1});for(let t of[.5,1.05,1.6])e.kutu(4.6,.12+t,-1.9,1.9,.06,.5,q.acik,K.tahta);hy(e,2.9,.12,-2,.32,.85),my(e,1,2.2,-.2),t.isik=[[1,2.4,-.2]],e.kutu(1.4,.12,-2.25,1.6,.5,.5,q.tahta2,K.tahta,{k:1}),e.cek(),e.kutu(0,2.95,1.9,12.6,.12,2.6,q.tahta2,K.tahta,{rx:.1,yon:`x`});for(let t of[-5.8,-2,2.6,5.8])e.kutu(t,0,2.9,.18,2.9,.18,q.krem,K.tahta,{k:1});e.kutu(-.2,3.2,2.9,5.2,.82,.1,q.krem,K.tahta),e.yazi(`DUSTHAVEN`,-.2,3.62,2.97,.74,q.koyu,{en:4.8}),e.cek(),e.kutu(6.6,1.62,24.5,.5,.48,2.4,q.tahta2,K.tahta,{k:1}),e.kutu(6.95,1.62,24.5,.12,1,2.4,q.tahta2,K.tahta),gy(e,6.8,1.62,1.4,1.1,.8,.8,.2),gy(e,6.9,2.42,1.5,.8,.6,.6,-.2,1,q.tahta),hy(e,7.4,1.62,3),hy(e,6.7,1.62,28.4),gy(e,7.3,1.62,29.6,.8,.7,.7,.6),t.isik.push(null),vy(e,-6.6,6),e.cubuk([-5.2,5.5,6],[-2.6,4.7,6],.26,q.koyuDemir,K.metal),e.kutu(-2.6,3.9,6,.3,.9,.3,q.koyuDemir,K.metal),e.kutu(-6.5,-.1,-3,3.4,.9,2.6,q.komur,K.komur,{dar:.45,k:1}),e.kutu(-8.1,0,-3,.16,.8,3,q.tahta2,K.tahta),e.kutu(-6.5,0,-4.4,3.4,.8,.16,q.tahta2,K.tahta),_y(e,-13,30,-13,-20,1.1,.3,n),_y(e,-13,-20,-5,-24,1.1,.35,n),_y(e,17,30,17,-14,1.1,.25,n),e.it(-10,0,20,.5),t2(e,1),e.cek();for(let t=0;t<4;t++)e.it(13+t*.3,0,-4-t*2.4,-.2+n()*.4),e.kutu(0,0,.8,.9,.22,1.7,0xb98457,K.toprak,{dar:.7}),e.kutu(0,0,-.2,.14,1.2,.14,q.tahta2,K.tahta,{rz:(n()-.5)*.3}),e.kutu(0,.75,-.2,.7,.14,.12,q.tahta2,K.tahta,{rz:(n()-.5)*.3}),e.cek();t.isik.length=1}var i2=0xa3372a,a2={on:45,arka:-45,dur:24};function o2(e,t){e.kutu(t*-1.75,0,0,3.5,4.7,.16,q.tahta,K.tahta,{yon:`y`});for(let n of[.5,2.3,4.1])e.kutu(t*-1.75,n,0,3.4,.3,.28,q.koyuDemir,K.metal);e.cubuk([t*-.2,.7,.16],[t*-3.3,4.2,.16],.22,q.koyu,K.tahta),e.cubuk([t*-.2,.7,-.16],[t*-3.3,4.2,-.16],.22,q.koyu,K.tahta)}var s2={agac(e,t,n){let r=n===4?2761507:7229753,i=n===2?0xf4f8fb:0;e.it(-.4,.82,0,.16,0,0),e.sil(-4.6,0,0,.5,9.6,r,K.oluk,{eks:`x`,n:11,r2:.27,ust:q.acik}),i&&e.kutu(-.2,.32,0,8.4,.16,.5,i,0);for(let t=0;t<9;t++){let n=t*.698;e.cubuk([-4.5,0,0],[-5.2-t%3*.2,Math.cos(n)*1.35,Math.sin(n)*1.35],.2,r,K.oluk,{dar:.3})}e.tas(-4.9,0,0,.9,1.7,1.7,8018498,K.toprak,{t:3,dip:1});for(let t=0;t<9;t++){let a=-1.6+t*.78,o=t*2.1,s=1.7-Math.abs(t-5)*.13,c=Math.cos(o),l=Math.abs(Math.sin(o))*.9+.1;e.cubuk([a,.1,0],[a+.7,l*s,c*s],.14,r,K.oluk,{dar:.4}),n!==4&&n!==2?e.tas(a+.7,l*s,c*s,1.2,.8,1.1,n===3?5926464:8165960,K.yaprak,{t,boz:.22,dip:1,ust:n===3?7374416:0x9bb95c}):n===4&&t%2?e.kutu(a+.5,l*s*.7,c*s*.7,.08,.16,.08,0xff8a2e,K.isik):n===2&&e.cubuk([a+.3,l*s*.5+.1,c*s*.5],[a+.75,l*s+.08,c*s],.07,i,0,{w:.13})}e.cek(),e.engel(-.3,0,0,9.4,1.75,1.1,.16)},barikat(e,t){for(let t of[-1.9,0,1.9]){e.it(t,0,0,t*.07);for(let t of[-1,1])e.cubuk([t*-.85,0,0],[t*.85,1.9,0],.22,t>0?q.tahta:q.tahta2,K.tahta),e.cubuk([t*-.8,0,.9*t],[t*.3,1.7,-.6*t],.16,q.koyu,K.tahta);e.cek()}e.cubuk([-3.1,1.05,.16],[3.1,1.25,.16],.24,q.acik,K.tahta,{w:.12}),e.cubuk([-3,.62,.16],[3,.48,.16],.2,q.tahta,K.tahta,{w:.12});for(let t=0;t<13;t++){let n=-2.9+t*.48;e.cubuk([n,1.2,.24],[n+.14,1.52,.5],.05,0xb4bcc4,K.metal,{dar:.15})}hy(e,-2.9,0,.8),hy(e,2.8,0,1,.36,.95,1,8141356),hy(e,3.4,0,.1);for(let t=0;t<9;t++){let n=t<5?0:1;e.tas(-1.7+t%5*.82+n*.4,.2+n*.3,1.05,.86,.36,.5,t%2?0xb9a071:0xa89062,K.bez,{t,boz:.08,yum:1,dip:1})}Ey(e,1.1,.62,.55,.6,q.tahta2,0,-1.2),e.kutu(-.6,1.42,.32,1.7,.8,.08,q.krem,K.tahta,{rz:-.07}),e.yazi(`PAY OR DIE`,-.6,1.83,.372,.36,q.kizil,{en:1.5}),e.engel(0,0,.2,6.6,1.9,1.7)},kaya(e,t,n){let r=n===2?9082014:4866372,i=n===2?0xf4f8fb:6181460;for(let[t,n,a,o,s,c,l]of[[-.2,.5,0,2.6,2.1,2,2],[1.7,.35,.3,1.9,1.5,1.7,5],[-2,.3,.2,1.8,1.4,1.6,7],[.7,.1,1.3,1.2,.9,1.1,3],[-1,.1,1.35,1,.8,.9,9],[2.9,.1,-.4,1.1,.8,1,4],[-3.1,.1,-.3,1.1,.8,1,6],[.4,1.5,-.1,1.3,1,1.1,8]])e.tas(t,n,a,o,s,c,r,K.tas2,{t:l,boz:.2,ust:i,det:2});if(n===2)for(let t of[-2.6,.2,2.4])e.tas(t,0,.9,2,.7,1.4,0xf7fafc,0,{t:t+4,boz:.12,yum:1});if(n===4)for(let t=0;t<7;t++)e.kutu(-2+t*.66,.5+t%3*.4,1.02,.1,.26,.1,0xff7a22,K.isik,{rz:t});e.engel(0,0,0,6,1.8,2)}},J=[],c2={dunya:()=>[]},l2=()=>new z,u2=l2(),d2=l2(),f2=l2(),p2={},m2={},h2=(e,t,n=l2())=>e<0?n.copy(t):n.copy(t).applyMatrix4(J[e].M),g2=(e,t,n=l2())=>e<0?n.copy(t):n.copy(t).applyMatrix4(J[e].Mi),_2=e=>e<0?0:J[e].yaw;function v2(e,t){let n=Math.cos(t),r=Math.sin(t),i=e.x*n+e.z*r;return e.z=-e.x*r+e.z*n,e.x=i,e}function y2(e,t){if(e.f===t)return;let n=h2(e.f,e.p,u2),r=_2(e.f)-_2(t);v2(e.v,_2(e.f)),e.f>=0&&e.v.add(J[e.f].v),t>=0&&e.v.sub(J[t].v),v2(e.v,-_2(t)),g2(t,n,e.p),e.yaw!==void 0&&(e.yaw+=r),e.f=t,e.degisti=1}var b2=Array.from({length:400},()=>({x:0,y:0,z:0,hx:0,hy:0,hz:0,c:1,s:0,f:-1,a:null})),x2=0;function S2(e,t,n){let r=b2[x2];if(!r)return;let i=e.yaw||0;t===n?(r.x=e.x,r.y=e.y,r.z=e.z,r.c=e.c,r.s=e.s):(u2.set(e.x,e.y,e.z),h2(t,u2,d2),g2(n,d2,u2),r.x=u2.x,r.y=u2.y,r.z=u2.z,i+=_2(t)-_2(n),r.c=Math.cos(i),r.s=Math.sin(i)),r.hx=e.hx,r.hy=e.hy,r.hz=e.hz,r.f=t,r.a=e,x2++}function C2(e,t,n){x2=0;let r=h2(e.f,e.p,f2),i=r.x,a=r.y,o=r.z;for(let a=0;a<J.length;a++){let s=J[a];if(Math.hypot(s.x-i,s.z-o)>s.boy/2+4)continue;let c=g2(a,r,d2),l=c.x,u=c.y,d=c.z;for(let r of s.kol){if(r.kapali)continue;let i=Math.max(r.hx,r.hz)+t+1.1;Math.abs(r.x-l)<i&&Math.abs(r.z-d)<i&&Math.abs(r.y-u-n/2)<r.hy+n/2+1.4&&S2(r,a,e.f)}}for(let r of c2.dunya(i,o))for(let s of r){if(s.kapali)continue;let r=Math.max(s.hx,s.hz)*1.42+t+1.1;Math.abs(s.x-i)<r&&Math.abs(s.z-o)<r&&Math.abs(s.y-a-n/2)<s.hy+n/2+1.4&&S2(s,-1,e.f)}}function w2(e,t,n,r,i){let a=t-e.x,o=n-e.z,s=a*e.c-o*e.s,c=a*e.s+o*e.c,l=Math.max(-e.hx,Math.min(e.hx,s)),u=Math.max(-e.hz,Math.min(e.hz,c)),d=s-l,f=c-u,p=Math.hypot(d,f);if(p>=r)return!1;if(!i)return!0;if(p>1e-6){let e=(r-p)/p;d*=e,f*=e}else{let t=e.hx-Math.abs(s),n=e.hz-Math.abs(c);t<n?(d=(t+r)*Math.sign(s||1),f=0):(f=(n+r)*Math.sign(c||1),d=0)}return i.x=d*e.c+f*e.s,i.z=-d*e.s+f*e.c,!0}var T2={x:0,z:0};function E2(e,t){let n=h2(e,t,u2);t1(n.x,n.z,p2);let r=T_(p2.s,m2).y+w1(p2.s,p2.u);return e<0?r:(n.y=r,g2(e,n,d2).y)}function e4(e,t,n){let{r,h:i}=n,a=n.basamak??.3,o=t;for(e.merdiven=0,e.carp=0;o>1e-5;){let t=Math.min(o,1/60);o-=t,C2(e,r,i);let s=e.p,c=e.v,l=s.y,u=null;if(n.tirman&&n.istek)for(let e=0;e<x2;e++){let t=b2[e];if(!t.a.mer||!w2(t,s.x,s.z,r+.12)||s.y>t.y+t.hy||s.y+i*.8<t.y-t.hy)continue;let a=t.a.mer[0]*t.c+t.a.mer[1]*t.s,o=-t.a.mer[0]*t.s+t.a.mer[1]*t.c;if(n.istek.x*a+n.istek.z*o>.3){u=t;break}}u?(u.f!==e.f&&(y2(e,u.f),C2(e,r,i)),c.y=n.tirman,e.merdiven=1,e.yer=0):c.y-=17*t,s.x+=c.x*t,s.z+=c.z*t;for(let t=0;t<2;t++)for(let t=0;t<x2;t++){let n=b2[t];if(n.a.mer)continue;let o=n.y+n.hy,l=n.y-n.hy;if(o<=s.y+(e.yer||u?a:.12)||l>=s.y+i||!w2(n,s.x,s.z,r,T2))continue;s.x+=T2.x,s.z+=T2.z;let d=Math.hypot(T2.x,T2.z)||1,f=T2.x/d,p=T2.z/d,m=c.x*f+c.z*p;m<0&&(c.x-=f*m,c.z-=p*m),e.carp=1}s.y+=c.y*t;let d=E2(e.f,s),f=-1,p=null;for(let t=0;t<x2;t++){let n=b2[t];if(n.a.mer)continue;let o=n.y+n.hy,u=n.y-n.hy;w2(n,s.x,s.z,r*.8)&&(o<=l+a&&(o>d+.03||o>d-.03&&n.f===e.f)?(d=o,f=n.f,p=n.a):c.y>0&&u>=l+i*.85&&s.y+i>u&&(s.y=u-i,c.y=0))}let m=e.yer;if(e.yer=0,c.y<=.01&&(s.y<=d||m&&s.y-d<.38&&!u))!m&&c.y<-4&&(e.dustu=-c.y),d-s.y>.06?e.bas=(e.bas||0)+(d-s.y):m&&s.y-d>.06&&(e.bas=(e.bas||0)-(s.y-d)),s.y=d,c.y=0,e.yer=1,e.zemin=p,f!==e.f&&y2(e,f);else if(!u){let t=h2(e.f,s,f2),n=-1;for(let r=0;r<J.length;r++){let i=J[r],a=g2(r,t,d2),o=r===e.f?.5:.1;if(Math.abs(a.x)<1.75+o&&Math.abs(a.z)<i.boy/2+.25+o&&a.y>.7){n=r;break}}n!==e.f&&y2(e,n)}}}var t4=l2(),n4=l2(),r4=l2();function i4(e,t){t4.subVectors(t,e);let n=t4.length();if(n<.01)return-1;t4.divideScalar(n);let r=n,i=(e,t,n)=>{let i=e.x-t.x,a=e.y-t.y,o=e.z-t.z,s=Math.max(0,Math.min(r,i*n.x+a*n.y+o*n.z)),c=e.hx+e.hy+e.hz,l=i-n.x*s,u=a-n.y*s,d=o-n.z*s;if(l*l+u*u+d*d>c*c||e.kapali||e.mer)return;let f=-(i*e.c-o*e.s),p=-(i*e.s+o*e.c),m=n.x*e.c-n.z*e.s,h=n.x*e.s+n.z*e.c,g=0,_=r;for(let t=0;t<3;t++){let r=t?t===1?-a:p:f,i=t?t===1?n.y:h:m,o=t?t===1?e.hy:e.hz:e.hx;if(Math.abs(i)<1e-6){if(Math.abs(r)>o)return}else{let e=(-o-r)/i,t=(o-r)/i;if(e>t){let n=e;e=t,t=n}if(e>g&&(g=e),t<_&&(_=t),g>_)return}}g<r&&(r=g)};for(let t=0;t<J.length;t++)if(!(Math.hypot(J[t].x-e.x,J[t].z-e.z)>J[t].boy/2+6+n)){n4.copy(e).applyMatrix4(J[t].Mi),r4.copy(t4).transformDirection(J[t].Mi);for(let e of J[t].kol)i(e,n4,r4)}for(let n of c2.uzun?.(e,t)||[])for(let t of n)i(t,e,t4);return r<n?r:-1}function a4(e,t,n){let r=f2.subVectors(t,e).clone(),i=r.length();r.divideScalar(i);let a=(t,a)=>{if(t.kapali||t.mer||t===n)return!1;let o=g2(a,e,u2).clone(),s=r.clone();a>=0&&s.transformDirection(J[a].Mi);let c=o.x-t.x,l=o.y-t.y,u=o.z-t.z,d=c*t.c-u*t.s,f=c*t.s+u*t.c,p=s.x*t.c-s.z*t.s,m=s.x*t.s+s.z*t.c,h=0,g=i-.3;for(let[e,n,r]of[[d,p,t.hx],[l,s.y,t.hy],[f,m,t.hz]])if(Math.abs(n)<1e-6){if(Math.abs(e)>r)return!1}else{let t=(-r-e)/n,i=(r-e)/n;if(t>i&&([t,i]=[i,t]),h=Math.max(h,t),g=Math.min(g,i),h>g)return!1}return g>.05};for(let t=0;t<J.length;t++)if(Math.hypot(J[t].x-e.x,J[t].z-e.z)<J[t].boy/2+5){for(let e of J[t].kol)if(a(e,t))return!0}for(let t of c2.dunya(e.x,e.z))for(let n of t)if(Math.abs(n.x-e.x)<Math.max(n.hx,n.hz)+5&&Math.abs(n.z-e.z)<Math.max(n.hx,n.hz)+5&&a(n,-1))return!0;return!1}var o4=`Rattler Gulch.Dry Bones.Coffin Creek.Tumbleweed Cross.Vulture Flats.Widow’s Rest.Mercy Hollow.Dustwater.Hangman’s Bend.Prairie Rose.Lost Mule.Silver Tongue.Whitepine.Avalanche.Icebound.Old Timber.Howling Pass.Northstar.Blackwillow.Croaker Bay.Fogmarsh.Drowned Oak.Lantern Bog.Mirewood.Cinderton.Scorched Hill.Burnt Chapel.Coalheart.Emberfall.Last Prayer`.split(`.`),s4=(e,t,n,r,i)=>{e.sil(t,n,r,.045,.17,i,0,{n:6}),e.sil(t,n+.17,r,.018,.08,i,0,{n:6})};function c4(e,t,n,r=.62){e.sil(t,.74,n,r,.07,q.tahta,K.tahta,{n:14}),e.kutu(t,.1,n,.14,.66,.14,q.koyu,K.tahta),e.kutu(t,.1,n,.7,.08,.12,q.koyu,K.tahta),e.kutu(t,.1,n,.12,.08,.7,q.koyu,K.tahta),e.engel(t,.1,n,r*1.5,.72,r*1.5)}function l4(e,t,n,r,i=0){e.it(t,.15+(i?.22:0),n,r,i?1.5:0),e.kutu(0,.42,0,.42,.05,.42,q.acik,K.tahta);for(let t of[-1,1])for(let n of[-1,1])e.kutu(t*.17,0,n*.17,.05,n<0?1:.42,.05,q.koyu,K.tahta);for(let t of[.62,.84])e.kutu(0,t,-.17,.34,.1,.03,q.acik,K.tahta);e.cek()}function u4(e,t,n,r){e.kutu(t,.15,n,1.1,.36,2.1,q.tahta2,K.tahta,{k:1}),e.kutu(t,.15,n-1.05,1.16,1.05,.1,q.koyu,K.tahta),e.kutu(t,.15,n+1.05,1.16,.66,.1,q.koyu,K.tahta),e.kutu(t,.5,n,1,.15,1.95,q.beyaz,K.bez),e.kutu(t,.58,n+.3,1.06,.12,1.3,r,K.bez),e.kutu(t,.64,n-.74,.7,.14,.36,q.beyaz,K.bez,{dar:.85})}function d4(e,t,n,r,i,a=3,o=0){e.it(t,.15,n,o),e.kutu(0,0,-.16,r,.5+a*.52,.06,q.tahta2,K.tahta,{k:1});for(let t of[-1,1])e.kutu(t*r/2,0,0,.06,.5+a*.52,.38,q.koyu,K.tahta);for(let t=0;t<a;t++){let n=.5+t*.52;e.kutu(0,n,0,r,.05,.36,q.acik,K.tahta);for(let t=0;t<r/.3-1;t++)if(i()>.35){let a=-r/2+.24+t*.3;i()<.55?s4(e,a,n+.05,.02,[5012050,9067052,4153990,0xb9a071,0xa03c2b][i()*5|0]):e.kutu(a,n+.05,0,.17,.12+i()*.16,.18,[q.krem,q.kizil,q.yesil,q.sari][i()*4|0],0)}}e.kutu(0,0,0,r,.46,.36,q.tahta,K.tahta),e.cek()}var f4={komodin:[.96,.82,.5],sandik:[.98,.5,.6],cekmece:[.7,1.1,.5]};function p4(e,t,n,r,i,a=0,o=`komodin`){let[s,c,l]=f4[o];if(e.it(n,r,i,a),o===`sandik`){e.kutu(0,0,0,s,c*.62,l,q.tahta2,K.tahta,{k:1});for(let t of[-.36,.36])e.kutu(t,-.005,0,.09,c*.64,l+.03,q.koyuDemir,K.metal);e.kutu(0,c*.6,0,s-.12,.03,l-.12,1840915,0)}else{e.kutu(0,0,0,s,c,l,q.tahta2,K.tahta,{k:1,yon:`x`}),e.kutu(0,c,0,s+.1,.06,l+.08,q.acik,K.tahta);for(let t of[-1,1])e.kutu(t*(s/2-.03),0,l/2,.08,c,.04,q.koyu,K.tahta);o===`cekmece`&&e.kutu(0,.08,l/2+.01,s-.16,.4,.03,q.tahta,K.tahta)}e.cek(),(t.dolap??=[]).push([n,r,i,a,o])}function m4(e,t){let[n,r,i]=f4[t];if(t===`sandik`){e.kutu(0,0,i/2,n+.02,r*.22,i+.02,q.tahta,K.tahta),e.kutu(0,r*.22,i/2,n+.02,r*.16,i+.02,q.tahta,K.tahta,{dar:.96,darz:.6});for(let t of[-.36,.36])e.kutu(t,-.01,i/2,.1,r*.39,i+.05,q.koyuDemir,K.metal,{dar:1,darz:.64});e.kutu(0,-.06,i+.02,.14,.16,.04,q.sari,K.metal)}else{let a=t===`cekmece`?r-.34:r-.3;e.kutu(0,a,i/2-.05,n-.14,.24,.14,q.tahta,K.tahta),e.kutu(0,a-.28,i/2+.005,n-.14,.24,.03,q.tahta,K.tahta);for(let t of[a,a-.28])e.kutu(0,t+.1,i/2+.04,.16,.04,.05,q.sari,K.metal)}}function h4(e,t,n,r){let{w:i,d:a,h:o,kapi:s=[0,1.45,2.35],renk:c,trim:l=q.krem}=r;e.kutu(0,-1.8,0,i+.3,1.82,a+.3,q.tas,K.tas,{k:1}),by(e,{w:i,d:a,h:o,renk:c,desen:r.desen??K.tahta,kapi:s,zem:.15,ic:l}),t.ic={w:i/2,d:a/2,kx:s[0]};for(let t of[-1,1])for(let n of[-1,1])e.kutu(t*i/2,.1,n*a/2,.2,o+.05,.2,l,K.tahta);if(e.kutu(0,.15,-a/2-.02,i,.3,.06,q.koyu,K.tahta),r.besik?(e.it(0,o+.1,0),xy(e,i,a,0,r.besik,r.cati||q.kizil,.45),e.cek()):(e.kutu(0,o+.15,-.1,i+.3,.14,a+.1,r.cati||8276533,K.oluk,{rx:-.035,yon:`z`}),e.engel(0,o+.1,0,i,.3,a)),r.onde){let t=r.onde,n=o+.1,s=a/2+.02;e.kutu(0,n,s,i+.1,t,.16,c,r.desen??K.tahta),e.kutu(0,n+t,s,i+.36,.16,.36,l,K.tahta),r.basamakli&&(e.kutu(0,n+t+.16,s,i*.55,.62,.16,c,r.desen??K.tahta),e.kutu(0,n+t+.78,s,i*.55+.3,.16,.34,l,K.tahta));for(let r=0;r<Math.round(i/1.3);r++)e.kutu(-i/2+.5+r*(i-1)/(Math.round(i/1.3)-1),n+t-.2,s+.12,.14,.22,.12,l,K.tahta);e.kutu(0,n+t*.5-.42,s+.12,Math.min(i-.8,r.ad.length*.56+.9),.94,.08,r.tabela||q.krem,K.tahta),e.yazi(r.ad,0,n+t*.5+.05,s+.18,.84,r.tabelaY||q.koyu,{en:Math.min(i-1.2,r.ad.length*.56+.5)})}if(r.sundurma){let t=r.sundurma,o=a/2+t/2;e.kutu(0,-1.4,o,i+.2,1.55,t,q.tahta,K.tahta,{k:1,yon:`x`}),e.kutu(0,-.3,a/2+t+.22,2.6,.22,.5,q.tahta2,K.tahta,{k:1}),e.kutu(0,2.78,o+.08,i+.4,.1,t+.3,r.sacak||9064758,K.oluk,{rx:.12,yon:`z`});let c=Math.max(2,Math.round(i/3.2));for(let r=0;r<=c;r++){let o=-i/2+.15+r*(i-.3)/c;if(!(Math.abs(o-s[0])<1.1)){e.kutu(o,.15,a/2+t-.14,.15,2.6,.15,l,K.tahta,{k:1});for(let n of[-1,1])e.cubuk([o,2.3,a/2+t-.14],[o+n*.42,2.68,a/2+t-.14],.08,l,K.tahta);if(r<c&&n()<.7&&Math.abs(o+i/c/2-s[0])>2){let n=(i-.3)/c;e.kutu(o+n/2,1,a/2+t-.14,n,.08,.09,l,K.tahta),e.kutu(o+n/2,.4,a/2+t-.14,n,.06,.07,l,K.tahta),e.engel(o+n/2,.15,a/2+t-.14,n,.95,.1)}}}}if(!r.kanatsiz){let t=s[0]-s[1]/2;e.it(t,.16,a/2-.1,1.9),e.kutu(s[1]/2,0,0,s[1]-.08,s[2]-.08,.07,q.tahta2,K.tahta,{yon:`y`}),e.kutu(s[1]-.22,1,.06,.07,.07,.07,q.sari,K.metal),e.cek()}let u=r.pen||[-i/2+1.5,i/2-1.5];for(let t of u)if(yy(e,t,1.1,a/2+.02,1.1,1.15,n()<.3),n()<.4)for(let r=0;r<2;r++)e.kutu(t,1.3+r*.42,a/2+.16,1.7,.17,.05,q.tahta2,K.tahta,{rz:(n()-.5)*.5});for(let t of[-1,1])yy(e,t*(i/2+.01),1.1,-.4,1,1.05,0,t*Math.PI/2)}var g4=(e,t,n,r)=>{for(let i=0;i<4;i++)e.kutu(t+(r()-.5)*.9,.152,n+(r()-.5)*.9,.2+r()*.5,.006,.2+r()*.4,4856856,0,{ry:r()*3})},_4={salon(e,t,n){h4(e,t,n,{w:13,d:10,h:3.7,renk:8142645,kapi:[0,1.9,2.4],ad:`SALOON`,onde:1.9,basamakli:1,sundurma:2.3,kanatsiz:1,pen:[-4.6,-2.6,2.6,4.6],tabelaY:q.kizil});for(let t of[-1,1]){e.it(t*.93,.75,4.95,t*-.7),e.kutu(-t*.42,0,0,.8,1.15,.06,0xb98452,K.tahta,{yon:`y`});for(let n=0;n<4;n++)e.kutu(-t*.42,.18+n*.2,.035,.6,.07,.03,q.koyu,K.tahta);e.cek()}e.kutu(-1.6,.15,-2.4,7.6,1.02,.72,q.koyu,K.tahta,{k:1}),e.kutu(-1.6,1.17,-2.36,7.9,.08,.92,q.acik,K.tahta),e.sil(-5.4,.36,-1.95,.035,7.6,q.sari,K.metal,{eks:`x`,n:8}),d4(e,-1.6,-4.62,7.4,n,4),e.kutu(-1.6,1.5,-4.74,2.4,1.1,.04,0x9fb6bd,K.metal);for(let[t,r]of[[-4,1.2],[3.6,1.9],[3.9,-1.4]]){c4(e,t,r);for(let i=0;i<3;i++){let a=i*2.1+n();l4(e,t+Math.cos(a)*1.05,r+Math.sin(a)*1.05,-a+Math.PI/2,n()<.3)}n()<.8&&s4(e,t+.2,.81,r-.1,5012050);for(let i=0;i<4;i++)e.kutu(t-.2+i*.09,.812,r+.15+n()*.1,.07,.004,.1,q.beyaz,0,{ry:n()*2})}e.kutu(5.6,.15,-3.6,.7,1.35,1.8,4860960,K.tahta,{k:1}),e.kutu(5.15,.85,-3.6,.4,.1,1.7,q.beyaz,0);for(let t=0;t<9;t++)e.kutu(5.08,.95,-4.3+t*.17,.22,.03,.05,1710620,0);e.kutu(0,3.1,.6,.06,.7,.06,q.koyuDemir,K.metal),e.sil(0,3,.6,.8,.07,q.koyu,K.tahta,{n:12});for(let t=0;t<5;t++){let n=t*1.257;my(e,Math.cos(n)*.7,2.66,.6+Math.sin(n)*.7)}t.isik=[[0,2.7,.6]],g4(e,1,-.4,n),p4(e,t,3,.15,-4.6,0,`cekmece`),p4(e,t,-5.9,.15,3.6,Math.PI/2,`komodin`),t.esya=[[`saat`,-4.1,.82,1.1],[n()<.5?`vazo`:`tablo`,-3.8,1.26,-2.35],[`tonik`,.8,1.26,-2.3]],t.canli=[[0,-4.4,3.2],[0,1.6,.4],[0,2.6,-3.2]]},banka(e,t,n){h4(e,t,n,{w:11,d:10,h:3.7,renk:0xa85f48,desen:K.tugla,kapi:[-2.6,1.6,2.5],ad:`BANK`,onde:1.8,sundurma:2,trim:0xd9cdb0,sacak:4151886,pen:[.6,3.4],tabela:3099712,tabelaY:0xf0cf6a}),e.kutu(1,.15,.6,6.2,1.1,.6,q.koyu,K.tahta,{k:1}),e.kutu(1,1.25,.6,6.4,.08,.76,0xd9cdb0,K.tas),e.engel(1,1.3,.6,6.2,1.2,.1);for(let t=0;t<25;t++)e.kutu(-2+t*.25,1.33,.6,.03,1.15,.03,q.sari,K.metal);e.kutu(1,2.45,.6,6.3,.1,.14,q.koyu,K.tahta),e.kutu(-1.35,.15,-1.7,8.1,3.6,.2,0xc7b790,K.siva,{k:1}),e.kutu(4.75,.15,-1.7,1.3,3.6,.2,0xc7b790,K.siva,{k:1}),e.kutu(3.4,2.65,-1.7,1.5,1.1,.2,0xc7b790,K.siva,{k:1}),t.kasa=[-2.6,.15,-3.9],e.kutu(-2.6,.15,-4,1.7,1.9,1.2,3752522,K.metal,{k:1}),e.kutu(-2.6,2.05,-4,1.8,.12,1.3,2765112,K.metal);for(let t of[-1,1])for(let n of[.3,1.75])e.kutu(-2.6+t*.72,n,-3.39,.1,.1,.05,q.sari,K.metal);e.kutu(3.2,.15,-3.9,1.8,.82,.9,q.tahta2,K.tahta,{k:1}),l4(e,3.2,-3,0,1),p4(e,t,.4,.15,-4.6,0,`cekmece`),p4(e,t,4.95,.15,2.4,-Math.PI/2,`komodin`),p4(e,t,-5,.15,.2,Math.PI/2,`cekmece`);for(let t=0;t<3;t++)e.kutu(1.6+t*.32,.15,-4.5,.28,.3,.28,0xb9a071,K.bez,{dar:.7}),e.yazi(`$`,1.6+t*.32,.3,-4.34,.2,q.koyu);my(e,-2.6,2.6,2.6),my(e,1.4,2.5,-3),t.isik=[[-1,2.7,2.2],[0,2.5,-3]],t.esya=[[`gumus`,3.4,.98,-3.9],[`kitap`,2.4,1.36,.6]],t.canli=[[`banker`,1,-1],[0,-3.8,2.6]],g4(e,-2.4,2.2,n)},silahci(e,t,n,r){h4(e,t,n,{w:9,d:8,h:3.4,renk:6255232,ad:`GUNSMITH`,onde:1.7,sundurma:2,kapi:[2,1.4,2.35],pen:[-2,-.2],tabelaY:3097174}),e.kutu(-1.4,.15,-1,5,1,.7,q.koyu,K.tahta,{k:1}),e.kutu(-1.4,1.15,-1,5.2,.07,.86,q.acik,K.tahta),e.kutu(-1.4,1.3,-3.82,5.2,1.5,.06,q.tahta2,K.tahta);for(let t=0;t<4;t++){let n=1.5+t*.32;e.cubuk([-3.6+t*.2,n,-3.74],[-2.3+t*.2,n+.06,-3.74],.05,3752522,K.metal),e.cubuk([-2.3+t*.2,n+.05,-3.74],[-1.7+t*.2,n-.05,-3.74],.1,8014380,K.tahta),t%2&&e.cubuk([-.6,n,-3.74],[.6,n+.1,-3.74],.05,3752522,K.metal)}d4(e,3.2,-3.72,2,n,3),my(e,-1,2.5,.8),t.isik=[[-1,2.6,.8]],p4(e,t,-4,.15,1.6,Math.PI/2,`cekmece`),p4(e,t,-1.4,.15,-3.4,0,`sandik`);let i=n();t.esya=[[`mermi`,-2.6,1.23,-.9],[`fisek`,-.4,1.23,-1],...i<.16?[[`tufek`,-1.5,1.23,-.95]]:i<.4?[[`pompali`,-1.5,1.23,-.95]]:i<.7?[[`balta`,-1.5,1.23,-.95]]:[[`tufekM`,-1.5,1.23,-.9]]],t.canli=[[0,-.6,1.6],[0,.4,-2.6]]},doktor(e,t,n){h4(e,t,n,{w:8.6,d:7.6,h:3.3,renk:0xd9d2bd,ad:`DOCTOR`,onde:1.6,sundurma:1.9,kapi:[-1.8,1.4,2.35],pen:[.6,2.6],trim:8206896,tabelaY:0xa03c2b,cati:6122098}),u4(e,2.9,-2.3,0x9fb6bd),u4(e,.9,-2.3,0x9fb6bd),e.kutu(1.9,.15,-1.2,.05,1.9,2.4,q.beyaz,K.bez),e.kutu(3.6,.15,1.6,.7,.9,1.6,q.tahta2,K.tahta,{k:1});for(let t=0;t<4;t++)s4(e,3.6,1.05,1+t*.3,[4153990,5012050,9067052][t%3]);d4(e,-2.6,-3.55,2.6,n,3),g4(e,.4,.6,n),my(e,0,2.4,.4),t.isik=[[0,2.5,.4]],p4(e,t,-3.9,.15,.4,Math.PI/2,`komodin`),p4(e,t,-.6,.15,-3.4,0,`cekmece`),t.esya=[[`sargi`,3.6,1.05,2.1],[`sargi`,.9,.72,-1.9],...n()<.45?[[`tonik`,-2.6,1.3,-3.4]]:[]],t.canli=[[0,-.4,-1],[0,2.4,.8]]},serif(e,t,n){h4(e,t,n,{w:9.4,d:8,h:3.4,renk:0x9a7a4c,ad:`SHERIFF`,onde:1.7,sundurma:2,kapi:[-2,1.4,2.35],pen:[.8,3],tabela:q.koyu,tabelaY:q.sari});for(let t=0;t<15;t++)e.kutu(1.2+t*.25,.15,-.7,.05,2.6,.05,q.demir,K.metal);for(let t=0;t<8;t++)e.kutu(1.2,.15,-.7-t*.4,.05,2.6,.05,q.demir,K.metal);for(let t of[.2,1.4,2.7])e.kutu(2.95,t,-.7,3.5,.07,.07,q.demir,K.metal);e.engel(3.5,.15,-.7,2.4,2.6,.1),e.engel(1.2,.15,-2.3,.1,2.6,3.2),e.kutu(4,.15,-2.6,.7,.42,2,q.tahta2,K.tahta,{k:1}),e.kutu(-2.8,.15,-1.6,2,.8,.9,q.koyu,K.tahta,{k:1}),l4(e,-2.8,-2.5,0),e.kutu(-4.55,1.3,1.2,.06,1.1,1.8,q.acik,K.tahta);for(let[t,n]of[[.8,1.5],[1.6,1.6]])e.kutu(-4.5,n,t,.02,.62,.46,q.krem,0);e.kutu(-1.6,1.4,-3.85,1.6,1,.06,q.tahta2,K.tahta),e.cubuk([-2.2,1.7,-3.78],[-1,1.85,-3.78],.05,3752522,K.metal),e.cubuk([-2.2,2.05,-3.78],[-1,2.2,-3.78],.05,3752522,K.metal),my(e,-1.4,2.5,.6),t.isik=[[-1.4,2.6,.6]],p4(e,t,.2,.15,-3.55,0,`cekmece`),p4(e,t,3,.15,-3.4,0,`sandik`),t.esya=[[`mermi`,-3.3,.97,-1.6],[`saat`,-2.2,.97,-1.5],...n()<.4?[[`balta`,-2.7,.97,-1.4]]:[]],t.canli=[[0,0,.8],[0,3,-1.9]]},ev(e,t,n){let r=[9399112,7308408,0xb08a4f,8018522][n()*4|0],i=n()<.5?-1.2:1.2;h4(e,t,n,{w:7.8,d:6.8,h:3,renk:r,besik:1.9,cati:n()<.5?7029814:5200736,sundurma:1.8,kapi:[i,1.35,2.3],pen:[-i*1.6]}),e.kutu(-2.6,3,-1.6,.8,2.9,.8,0x9a5a46,K.tugla),e.kutu(-2.6,5.9,-1.6,1,.16,1,q.tas,K.tas),u4(e,3,-1.9,n()<.5?q.kizil:q.mavi),c4(e,-1.6,-.3,.55),l4(e,-1.6,.75,Math.PI,n()<.5),l4(e,-2.6,-.4,Math.PI/2,n()<.4),function(e,t,n,r){e.kutu(t,.15,n,.72,.1,.6,q.tas,K.tas),e.kutu(t,.3,n,.6,.62,.5,q.koyuDemir,K.metal,{k:1}),e.kutu(t,.92,n,.68,.05,.58,q.demir,K.metal),e.kutu(t,.42,-2.54,.32,.26,.02,0xff8a3a,K.isik);for(let t=0;t<4;t++)e.kutu(-3.02+t*.08,.42,-2.525,.02,.26,.02,q.koyuDemir,K.metal);e.sil(t,.97,-2.9,.08,2.2,q.koyuDemir,K.metal,{n:8})}(e,-2.9,-2.8,3),e.kutu(.4,.152,.2,2,.02,1.4,9061430,K.bez),my(e,.4,2.3,-.4),t.isik=[[.4,2.4,-.4]],p4(e,t,1.4,.15,-3,0,n()<.5?`komodin`:`cekmece`),p4(e,t,3.35,.15,.7,-Math.PI/2,`sandik`);let a=[`vazo`,`kitap`,`samdan`,`saat`,`tablo`,`sargi`];t.esya=[[a[n()*6|0],-1.6,.82,-.3],...n()<.4?[[a[n()*5|0],.6,.16,1.6]]:[]],t.canli=n()<.75?[[0,.6,.6]]:[]},kilise(e,t,n){h4(e,t,n,{w:8.4,d:13,h:4.2,renk:0xe2dccb,besik:2.9,cati:5982788,kapi:[0,1.8,2.6],pen:[-2.9,2.9],trim:0xb9b09a}),e.kutu(0,-1.4,7.2,3.4,1.55,1.2,q.tas,K.tas,{k:1}),e.kutu(0,-.3,8,3.4,.22,.5,q.tas,K.tas,{k:1}),e.kutu(0,4.4,5.4,2.3,4.4,2.1,0xe2dccb,K.tahta);for(let t of[-1,1])e.kutu(t*.75,6.9,6.48,.3,1.3,.06,2762274,0),e.kutu(0,6.9,6.48,.8,1.3,.05,2762274,0);e.kutu(0,8.8,5.4,2.7,.18,2.5,0xb9b09a,K.tahta),e.kutu(0,8.98,5.4,2.5,3.2,2.3,5982788,K.oluk,{dar:.02}),e.kutu(0,12,5.4,.1,1.3,.1,q.sari,K.metal),e.kutu(0,12.7,5.4,.66,.1,.1,q.sari,K.metal),e.sil(0,7,6.42,.32,.5,q.sari,K.metal,{r2:.18,n:10});for(let t=0;t<4;t++)for(let r of[-1,1]){let i=3-t*1.7;if(!(n()<.15)){e.it(r*2.1,.15,i,n()<.2?.4:0),e.kutu(0,.4,0,2.6,.06,.42,q.tahta,K.tahta,{k:0}),e.kutu(0,0,.22,2.6,.92,.06,q.tahta2,K.tahta);for(let t of[-1.2,1.2])e.kutu(t,0,0,.08,.42,.42,q.koyu,K.tahta);e.engel(0,0,.05,2.6,.85,.5),e.cek()}}e.kutu(0,.15,-4.9,5.4,.3,2.6,q.tahta,K.tahta,{k:1}),e.kutu(0,.45,-5,1.8,.95,.7,q.koyu,K.tahta,{k:1}),e.kutu(0,1.4,-5,2,.05,.84,q.beyaz,K.bez),e.kutu(0,1.9,-6.3,.16,1.9,.1,q.koyu,K.tahta),e.kutu(0,3,-6.3,1.1,.16,.1,q.koyu,K.tahta);for(let t of[-1,1])e.kutu(t*2.6,1.7,-6.32,.8,1.6,.05,[8035024,0xd08a5a][+(t>0)],K.isik),e.kutu(t*2.6,2.4,-6.28,.8,.06,.04,q.koyuDemir,0),e.kutu(t*2.6,1.7,-6.28,.06,1.6,.04,q.koyuDemir,0);my(e,0,3,0),t.isik=[[0,3,0],[0,2.2,-4.4]],p4(e,t,-3.6,.15,-3,Math.PI/2,`sandik`),t.esya=[[`samdan`,-.6,1.46,-5],[`samdan`,.6,1.46,-5],[`kitap`,0,1.46,-4.9],...n()<.35?[[`heykel`,0,1.46,-5.2]]:[]],t.canli=[[0,0,-2],[0,-2.4,4.6],[0,2.2,1]]},ahir(e,t,n){e.kutu(0,-2,0,7.4,2.02,9.4,q.tas,K.tas,{k:1}),n2(e),t.ic={w:3.5,d:4.5,kx:0},e2(e,-2.2,.06,-3,.2),e2(e,-2.1,.68,-3,.4),my(e,0,2.6,0),t.isik=[[0,2.7,0]],p4(e,t,2.6,.06,-3.4,-.4,`sandik`),t.esya=[[`cuval`,1.2,.1,-3.2],[`odun`,2.4,.1,.6],[`fici`,-2.4,.1,1.6]],t.canli=[[0,.4,-.6]]}},v4={kuyu(e){for(let t=0;t<9;t++){let n=t/9*6.283;e.kutu(Math.cos(n)*.85,-.4,Math.sin(n)*.85,.64,1.2,.3,t%2?q.tas:8090985,K.tas,{ry:-n+Math.PI/2})}e.sil(0,.35,0,.76,.02,1714739,0,{n:12}),e.engel(0,-.4,0,1.8,1.25,1.8);for(let t of[-1,1])e.kutu(t*.95,0,0,.14,2.3,.14,q.koyu,K.tahta);e.sil(-.95,1.8,0,.08,1.9,q.acik,K.tahta,{eks:`x`,n:8}),e.kutu(0,1.05,0,.03,.75,.03,q.ip),e.sil(0,.8,0,.16,.28,q.tahta2,K.tahta,{n:9,r2:.19}),e.it(0,2.3,0,Math.PI/2),xy(e,1.9,2.3,0,.7,q.kizil,.15),e.cek()},yalak(e){e.kutu(0,0,0,2.2,.55,.75,q.tahta2,K.tahta,{k:1}),e.kutu(0,.5,0,2,.03,.56,5210002,K.metal);for(let t of[-1.6,1.6])e.kutu(t,-.2,.9,.14,1.35,.14,q.koyu,K.tahta);e.kutu(0,.92,.9,3.5,.1,.1,q.tahta,K.tahta),e.engel(0,0,.9,3.4,1.05,.14)},mezarlik(e,t){for(let n=0;n<8;n++){let r=-3.9+n%4*2.6,i=n<4?-1.7:1.7;e.it(r,0,i,(t()-.5)*.16),t()<.75?e.kutu(0,-.05,.85,.95,.24,1.8,8215104,K.toprak,{dar:.7}):e.kutu(0,-.04,.85,.95,.07,1.8,2892058,0),n%3?(e.kutu(0,-.2,-.25,.66,1.05,.16,q.tas,K.tas,{rz:(t()-.5)*.2}),e.sil(0,.82,-.33,.33,.16,q.tas,K.tas,{eks:`z`,n:12})):(e.kutu(0,-.2,-.25,.13,1.4,.13,q.tahta2,K.tahta),e.kutu(0,.75,-.25,.72,.13,.11,q.tahta2,K.tahta)),e.cek()}_y(e,-5.6,-3.4,5.6,-3.4,1,.2,t),_y(e,-5.6,4.2,-1,4.2,1,.2,t),_y(e,-5.6,-3.4,-5.6,4.2,1,.2,t),_y(e,5.6,-3.4,5.6,4.2,1,.2,t)},yuk(e,t){gy(e,0,0,0,1,.8,.8,t()),gy(e,1,0,.3,.8,.7,.7,t()),gy(e,.3,.8,.1,.7,.6,.6,t()*2,1,q.tahta),hy(e,-1,0,.2),hy(e,-.9,0,-.6)},levha(e,t,n){for(let t of[-2,2])e.kutu(t,-.5,0,.22,4.4,.22,q.koyu,K.tahta,{k:1});e.kutu(0,2.5,.06,4.9,1.15,.12,q.tahta,K.tahta),e.kutu(0,3.65,.06,5.1,.12,.2,q.koyu,K.tahta),e.kutu(0,2.4,.06,5.1,.12,.2,q.koyu,K.tahta),e.yazi(n.toUpperCase(),0,3.08,.13,.74,q.krem,{en:4.5}),e.yazi(n.toUpperCase(),0,3.08,-.01,.74,q.krem,{en:4.5,ry:Math.PI})},fener(e){py(e,0,0,3.1,.6)},araba(e,t){t2(e,t()<.5)}},y4=(e,t,n)=>{let r=Math.min(4,Math.floor(t/3));r>0&&t%3==0&&e()<.4&&r--;let i=dv[r][+!!n],a=0;for(let e in i)a+=i[e];a*=e();for(let e in i)if((a-=i[e])<0)return e;return`zombi`},b4=[`Lonesome Well`,`Copper Ridge`,`Scorpion Flats`,`Broken Spur`,`Irongate`,`Timberline`,`Frostbite Pass`,`Silver Peak`,`Wolf Hollow`,`Blackwater`,`Mistwood`,`Gallows Creek`,`Ashfall`,`Last Ember`],Y=100,x4=()=>new z,S4=[`WOLFJAW`,`WHITEOUT`,`DEVIL’S THROAT`],C4={ot:1100,cali:360,misir:900,cam:210,saz:300,cicekler:240},w4={ot:1,misir:1,cicekler:1,saz:1,nilufer:1,catlak:1},T4=new V,E4=[0,1,2,3].map(()=>new V),e3=class{constructor(e){this.g=new si,e.add(this.g),this.P=new Map,this.Koy=new Map,this.mer=x4(),this.kapilar=new Map,this.engelM=new Map,this.isiklar=[],this.etk=[],this.gorus=[2,3],this.doga={};for(let[e,t]of Object.entries(Ty)){let n=new y0;t(n);let r=new tc(n.geo(),r0,C4[e]||260);r.count=0,r.frustumCulled=!1,r.castShadow=!w4[e],r.receiveShadow=!0,r.setColorAt(0,new V(1,1,1)),this.g.add(r),this.doga[e]={m:r,kol:n.kol}}{let e=new y0;(function(e){e.kutu(0,-.6,0,.34,8.2,.34,3817287,K.metal,{dar:.55,k:1}),e.kutu(0,-.1,0,.8,.35,.8,q.tas,K.tas),e.kutu(0,6.7,0,2.3,.16,.18,3817287,K.metal),e.kutu(0,5.9,0,1.5,.12,.14,3817287,K.metal);for(let t of[-1,1])e.kutu(t*1.02,6.86,0,.16,.3,.16,0xe6eef0,K.duz,{dar:.7}),e.kutu(t*.62,6.02,0,.13,.24,.13,0xe6eef0,K.duz,{dar:.7});e.sil(0,7.6,0,.2,.5,q.pas,K.oluk,{n:8}),e.kutu(0,8.1,0,.18,.18,.18,8377576,K.isik),e.cubuk([.1,6.1,0],[.95,6.7,0],.08,3817287,K.metal),e.cubuk([-.1,6.1,0],[-.95,6.7,0],.08,3817287,K.metal)})(e),this.direkGeo=e.geo(),this.direkKol=e.kol;let t=new tc(this.direkGeo,r0,40);t.count=0,t.frustumCulled=!1,t.castShadow=!0,this.g.add(t),this.doga.direk={m:t,kol:e.kol}}c2.dunya=(e,t)=>{let n=t1(e,t,this._s??={}).s,r=Math.floor(n/Y),i=this._l??=[];i.length=0;for(let e=r-1;e<=r+1;e++){let t=this.P.get(e);t&&(e===r||Math.abs(n-(e>r?e*Y:(e+1)*Y))<14)&&i.push(t.kol)}for(let n of this.Koy.values())for(let r of n.bin)Math.abs(r.x-e)<r.r+6&&Math.abs(r.z-t)<r.r+6&&i.push(r.kol);return i},c2.uzun=(e,t)=>{let n=[];for(let r of new Set([Math.floor(t1(e.x,e.z,this._s??={}).s/Y),Math.floor(t1(t.x,t.z,this._s).s/Y)])){let e=this.P.get(r);e&&n.push(e.kol)}for(let r of this.Koy.values())for(let i of r.bin){let r=i.x-e.x,a=i.z-e.z,o=t.x-e.x,s=t.z-e.z,c=Math.hypot(o,s)||1,l=W((r*o+a*s)/c,0,c);Math.hypot(r-o/c*l,a-s/c*l)<i.r+1&&n.push(i.kol)}return n},this.cekG={};for(let e of[`komodin`,`sandik`,`cekmece`]){let t=new y0;m4(t,e),this.cekG[e]=t.geo(),this.cekG[e].ortak=1}}temizle(){for(let e of[...this.P.keys()])this.sil(e);for(let e of[...this.Koy.keys()])this.koySil(e);this.kirli=1}merkez(e,t){if(Math.hypot(e-this.mer.x,t-this.mer.z)<300)return!1;this.mer.set(Math.round(e),0,Math.round(t));for(let e of this.P.values())e.g.position.copy(e.o).sub(this.mer);for(let e of this.Koy.values())e.g.position.copy(e.o).sub(this.mer);return this.dogaKur(),!0}guncelle(e,t,n=[]){this._sonS=e;let r=Math.floor(e/Y),i=Math.max(-2,r-this.gorus[0]),a=Math.min(Math.floor(l_/Y)+3,r+this.gorus[1]),o=0,s=n.map(e=>Math.floor(e/Y)).filter(e=>e>-3&&e<15e3/Y+4),c=t=>[e,...n].some(t);for(let e of[...this.P.keys()])(e<i-1||e>a+1)&&!s.some(t=>Math.abs(t-e)<3)&&(this.sil(e),o=1);let l=[];for(let e=i;e<=a;e++)this.P.has(e)||l.push(e);l.sort((e,t)=>Math.abs(e-r)-Math.abs(t-r));for(let e of s)for(let t of[e,e+1,e-1])t>=-2&&!this.P.has(t)&&!l.includes(t)&&l.push(t);for(let e of t?l:l.slice(0,1))this.kur(e),o=1;for(let e of l1()){let t=this.Koy.get(e.no);!t&&c(t=>e.s-t<330&&e.s-t>-230)?this.koyKur(e):t&&!c(t=>e.s-t<400&&e.s-t>-290)&&(this.koySil(e.no),o=1)}for(let e of this.Koy.values())for(;e.q.length&&(e.q.shift()(),o=1,t););if(this._i!==r&&(this._i=r,o=1),o){this.isiklar=[],this.etk=[];for(let e of this.P.values())this.isiklar.push(...e.isik),this.etk.push(...e.etk);for(let e of this.Koy.values())this.isiklar.push(...e.isik),this.etk.push(...e.etk);this.dogaKur()}return l.length}sil(e){let t=this.P.get(e);t.g.traverse(e=>e.geometry&&e.geometry!==this.direkGeo&&e.geometry.dispose()),this.g.remove(t.g),this.P.delete(e);for(let[t,n]of this.kapilar)n.par===e&&this.kapilar.delete(t);for(let[t,n]of this.engelM)n.par===e&&this.engelM.delete(t)}kur(e){let t=e*Y,n=T_(t),r=new z(n.x,0,n.z),i=new si,a={g:i,o:r,kol:[],isik:[],etk:[],doga:[],esya:[]},o=new y0,s=f_(n1*131+e*977+5);i.position.copy(r).sub(this.mer),this.arazi(e,t,r,a,o),this.ray(e,t,r,a,o),this.su(e,t,r,a,o),this.tunel(e,t,r,a,o),i.add(c0(o)),i.children[0].govde.castShadow=!1,a.kol.push(...this.tasi(o.kol,r));let c=Math.round((t+50)/U)*U;for(let t of[c])(Math.floor((t-50)/Y)===e||Math.floor(t/Y)===e)&&(t===0&&Math.floor((t-50)/Y)===e&&this.yapi(a,i,0,e=>{let t={};return r2(e,t),t},`ist0`),t>0&&t<15e3&&Math.floor((t-50)/Y)===e&&this.siginakKur(a,i,t));if((e===0||e>3&&e%10==5&&t0(t)<3)&&this.ciftlik(a,i,e,s),a.durak)this.dogaSec(a,e,t,s);else{let n=e%(U/Y);e>=0&&(n===1||n===4||n===6)&&this.kulubeKur(a,i,e,s),this.dogaSec(a,e,t,s)}this.yabani(a,e,s),this.direkler(a,t,r,i);for(let t of u1())Math.floor(t.s/Y)===e&&this.engelKur(a,i,e,t);this.g.add(i),this.P.set(e,a),this.yeniParca?.(e,a)}tasi(e,t){for(let n of e)n.x+=t.x,n.y+=t.y,n.z+=t.z;return e}yapi(e,t,n,r,i,a=0,o=0,s){let c=e1(n,a),l=s??T_(n).y+-.55,u=new y0;u.it(c.x-e.o.x,l,c.z-e.o.z,c.yaw+o);let d=u.M.clone(),f=r(u)||{};u.cek(),this.boya(u,t0(n),l,i===`ist0`||f.sandik?.45:1);let p=c0(u);t.add(p),e.kol.push(...this.tasi(u.kol,e.o));let m=t=>new z(...t).applyMatrix4(d).add(e.o);for(let t of f.isik||[])t&&e.isik.push({p:m(t),g:1});f.ates&&e.isik.push({p:m(f.ates),g:1.6,ates:1}),f.telgraf&&e.etk.push({id:`telgraf`+n,tip:`telgraf`,s:n,p:m(f.telgraf),r:1.1}),f.sandik&&e.etk.push({id:`sandik`+n,tip:`sandik`,s:n,p:m(f.sandik).setY(m(f.sandik).y+.9),r:1}),f.kol&&e.etk.push({id:`kol`+n,tip:`kapikol`,s:n,p:m(f.kol).setY(m(f.kol).y+1.25),r:.9});for(let[t,r,i,a]of f.etk||[])e.etk.push({id:t+n,tip:t,s:n,p:m([r,i,a])});for(let[t,...n]of f.esya||[])e.esya.push([t,m(n)]);return f.d=m,f.M=d,f}boya(e,t,n,r){if(t<2)return;let i=e.c,a=e.n,o=e.p,s=[.74,.85,.66];for(let c=0;c<e.t.length;c+=3){let l=c*3;if(e.t[c]===K.isik)continue;if(t===2){if(a[l+1]>.66&&(o[l+1]+o[l+4]+o[l+7])/3>n+2.6)for(let e=0;e<9;e+=3)i[l+e]=.86,i[l+e+1]=.92,i[l+e+2]=.97;continue}let u=t===4?G(1,.34+(c/6|0)*7919%13/13*.3,r):1;for(let e=0;e<9;e++)i[l+e]*=t===3?G(1,s[e%3],r):u}}engelKur(e,t,n,r){let i=e.kol.length,a=t0(r.s);this.yapi(e,t,r.s,e=>(s2[r.tip](e,f_(n1+r.no),a),{}),`engel`);let o=t.children[t.children.length-1],s=T_(r.s);if(this.engelM.set(r.no,{par:n,m:o,kol:e.kol.slice(i),p:new z(s.x,s.y+.6,s.z),tip:r.tip,s:r.s}),e.etk.push({id:`engel`+r.no,tip:`engel`,no:r.no,et:r.tip,s:r.s,p:new z(s.x,s.y+.5,s.z)}),r.tip===`barikat`)for(let[t,n]of[[4,4.6],[6,-5.2],[9,6]].slice(0,a>2?3:2)){let i=e1(r.s+t,n);e.canli.push([`haydut`,new z(i.x,i.ry+w1(r.s+t,n)+.1,i.z),{}])}}engelGoster(e){for(let[t,n]of this.engelM){let r=e.engel[t]===0;if(n.v!==r){n.v=r,n.m.visible=!r;for(let e of n.kol)e.kapali=r}}}su(e,t,n,r,i){let a=t0(t+50);if(a<1||t<0||t>=15e3)return;let o=v0(e0[a].su),s={},c=a===4?K.kor:K.su,l=(e,t,r,a)=>{for(let l=e;l<t-.01;){let e=Math.min(t,l+10),u=(e,t)=>(e1(e,t,s),new z(s.x-n.x,s.ry+a(e,t),s.z-n.z));i.K.identity();for(let t=0;t<r.length-1;t++)r[t]!==null&&r[t+1]!==null&&i.yuz([u(l,r[t]),u(l,r[t+1]),u(e,r[t+1]),u(e,r[t])],o,c,[[l,r[t]],[l,r[t+1]],[e,r[t+1]],[e,r[t]]]);l=e}};a===3&&l(t,t+Y,[-200,-120,-60,-30,-7,null,7,30,60,120,200],()=>s1);let u=g1(t+50),d=Math.max(t,u.s-u.w*.84),f=Math.min(t+Y,u.s+u.w*.84);f>d&&l(d,f,a===3?[-7,7]:[-200,-120,-60,-20,20,60,120,200],(e,t)=>y1(e,t)??-40)}tunel(e,t,n,r,i){let a=a1.find(e=>e.a<t+Y&&e.b>t);if(!a)return;let o={},s=[[-3.05,-.7],[-3.05,3.7],[-2.6,5.1],[-1.55,6.15],[0,6.55],[1.55,6.15],[2.6,5.1],[3.05,3.7],[3.05,-.7]],c=(e,t,r)=>(e1(e,t,o),new z(o.x-n.x,o.ry+r,o.z-n.z)),l=v0(9274747),u=v0(0xf0f4f7),d=v0(7766671);for(let e=Math.max(t,a.a);e<Math.min(t+Y,a.b)-.01;e+=4){let t=e===a.a?e-1.2:e,o=e+4===a.b?a.b+1.2:e+4,f=e=>G(.3,.85,(1-W(Math.min(e-a.a,a.b-e)/20))**1.6);i.K.identity();let p=0;for(let e=0;e<s.length-1;e++){let[n,r]=s[e],[a,u]=s[e+1],d=Math.hypot(a-n,u-r),m=i.c.length;i.yuz([c(o,n,r),c(o,a,u),c(t,a,u),c(t,n,r)],l,K.tas,[[o,p],[o,p+d],[t,p+d],[t,p]]),p+=d,[o,o,t,o,t,t].forEach((e,t)=>{for(let n=0;n<3;n++)i.c[m+t*3+n]*=f(e)})}if((e-a.a)%12==8){let t=f(e);for(let n=0;n<s.length-1;n++){let r=c(e,s[n][0]*.965,s[n][1]*.985),a=c(e,s[n+1][0]*.965,s[n+1][1]*.985);i.cubuk([r.x,r.y,r.z],[a.x,a.y,a.z],.26,[4864556,3812900][+(t<.4)],K.tahta,{w:.4})}}if((e-a.a)%24==4){let t=(e-a.a)%48<24?1:-1,o=c(e,t*2.66,0);i.it(o.x,o.y,o.z,T_(e).yaw),i.kutu(t*.2,3.35,0,.4,.07,.07,q.koyuDemir,K.metal),my(i,0,2.86,0,.5),i.cek(),r.isik.push({p:new z(o.x+n.x,o.y+3.1,o.z+n.z),g:1.3})}let m=T_((t+o)/2),h=m.yaw,g=o-t+.2;for(let e of[-1,1]){let n=c((t+o)/2,e*3.45,0);i.engel(n.x,n.y-1,n.z,.8,8,g,h)}i.engel(m.x-n.x,m.y+6.5,m.z-n.z,7.6,1,g,h);let _=(e,t)=>Math.max(C1(e,t),9.5)+.02,v=[-6.5,-3.4,0,3.4,6.5],y=(e,t)=>t===0?_(e,-6.5):t===4?_(e,6.5):G(_(e,-6.5),_(e,6.5),t/4)+(t===2?1.3:.9)+m_(e/9,t*3)*.8,b=Math.max(a.a,e),x=Math.min(a.b,e+4);i.K.identity();for(let t=0;t<4;t++)i.yuz([c(b,v[t],y(b,t)),c(b,v[t+1],y(b,t+1)),c(x,v[t+1],y(x,t+1)),c(x,v[t],y(x,t))],m_(e/7,t)>.72?d:u,K.toprak,[[b,v[t]],[b,v[t+1]],[x,v[t+1]],[x,v[t]]]);let S=Math.min(y(b,1),y(x,3));i.engel(m.x-n.x,m.y+S-2,m.z-n.z,13,2,g,h)}for(let[t,o]of[[a.a-1.2,1],[a.b+1.2,-1]]){if(Math.floor(t/Y)!==e)continue;let c=T_(t);i.it(c.x-n.x,c.y,c.z-n.z,c.yaw+(o>0?0:Math.PI));let l=8748404,u=0x9a9187;for(let e of[-1,1])i.kutu(e*5.05,-.9,0,4,13.4,1.4,l,K.tas,{k:1}),i.kutu(e*8.1,-.9,-.3,2.6,9.6,1.3,l,K.tas,{k:1,dar:.8}),i.kutu(e*8.1,8.6,-.3,2.3,.35,1.4,0xf6f9fb,0),i.kutu(e*6.6,-.9,.5,.9,14,1,u,K.tas),i.kutu(e*6.6,13.1,.5,1.2,.4,1.3,u,K.tas),i.kutu(e*6.6,13.5,.5,1.1,.3,1.2,0xf6f9fb,0),i.kutu(e*2.86,5.1,0,.5,1.6,1.4,l,K.tas),i.kutu(e*2.15,6.05,0,1.3,.9,1.4,l,K.tas),my(i,e*3.75,3.2,1,.5),r.isik.push({p:new z(e*3.75,3.4,1.2).applyMatrix4(i.M).add(n),g:1});i.kutu(0,6.6,0,6.3,5.9,1.4,l,K.tas,{k:1}),i.kutu(0,12.3,.2,14,.5,1.9,u,K.tas),i.kutu(0,12.8,.15,13.8,.4,1.8,0xf6f9fb,0,{dar:.96});for(let e=0;e<s.length-1;e++)for(let t=0;t<2;t++){let n=(t+.5)/2,r=G(s[e][0],s[e+1][0],n),a=G(s[e][1],s[e+1][1],n),o=Math.atan2(s[e+1][1]-s[e][1],s[e+1][0]-s[e][0]),c=Math.hypot(s[e+1][0]-s[e][0],s[e+1][1]-s[e][1])/2;i.kutu(r*1.09,a*1.045-.3,.62,c-.05,.6,.34,(e+t)%2?u:0xaaa196,0,{rz:o})}i.kutu(0,8.4,.76,8.2,1.5,.14,2830390,K.tahta);for(let e of[8.36,9.86])i.kutu(0,e,.82,8.4,.1,.16,q.sari,K.metal);i.yazi(S4[(a.a/U|0)-6]+` TUNNEL`,0,9.2,.85,.95,q.krem,{en:7.6});for(let e=0;e<17;e++){let t=-2.4+e*.3,n=6.55-(Math.abs(t)/3.05)**2.4*1.9;i.kutu(t,n-.5-e*7%5*.14,.3+e%3*.2,.1,.7+e*7%5*.14,.1,0xcfe6f2,0,{ust:0xf4fafd,rz:Math.PI,dar:.1})}i.cek()}}koyKur(e){let t=T_(e.s),n={g:new si,o:new z(t.x,0,t.z),kol:[],isik:[],etk:[],esya:[],canli:[],bin:[],q:[],K:e},r=function(e,t){let n=f_(t*31+e.no*613+9),r=[],i=e.no>>1,a=[`salon`,`silahci`,`doktor`,`serif`,e.no%2||e.no>2&&n()<.35?`banka`:`ev`],o={salon:13,banka:11,silahci:9,doktor:8.6,serif:9.4,ev:7.8};for(let e=a.length-1;e>0;e--){let t=n()*(e+1)|0;[a[e],a[t]]=[a[t],a[e]]}let s=a.reduce((e,t)=>e+o[t],0)+13.6,c=-s/2;for(let e of a)r.push({b:e,s:c+o[e]/2,u:25,ry:(n()-.5)*.05}),c+=o[e]+3.4;r.push({b:`kilise`,s:-34+n()*6,u:47,ry:0},{b:`ev`,s:-13+n()*4,u:44,ry:(n()-.5)*.3},{b:n()<.5?`ahir`:`ev`,s:8+n()*4,u:45,ry:(n()-.5)*.3},{b:`ev`,s:30+n()*4,u:44,ry:(n()-.5)*.3});let l=[[`levha`,-s/2-9,11,.5],[`kuyu`,-4+n()*8,14.5,n()],[`yalak`,-22+n()*5,16.2,0],[`yalak`,20+n()*5,16.2,0],[`araba`,12+n()*4,12.5,1+n()],[`yuk`,-13,15.5,0],[`mezarlik`,-52,44,0],[`fener`,-16,14,0],[`fener`,6,14,0],[`fener`,28,14,0],[`yuk`,38,41,1]],u=Math.min(pv.koyEnCok,pv.koy+i*pv.koyArt),d=[];for(let e=0;e<u;e++)d.push([y4(n,i),-42+n()*84,n()<.7?13+n()*5:33+n()*6]);if(i>=1&&n()<.55||i===0&&e.no===1)for(let e=0;e<2+(i>3);e++)d.push([`haydut`,34+e*3,14+e*2]);return{L:r,S:l,C:d,tur:()=>y4(n,i)}}(e,n1),i=(e,t)=>T_(e).y+w1(e,t);n.g.position.copy(n.o).sub(this.mer),this.g.add(n.g),this.Koy.set(e.no,n);let a=(e,t,r,i)=>{let a=e1(t,r);n.bin.push({kol:n.kol.splice(0),x:a.x,z:a.z,r:i,...e})},o=0;r.L.forEach((t,s)=>n.q.push(()=>{let c=e.s+t.s,l=e.yn*t.u,u=f_(n1*13+e.no*71+s*7),d=this.yapi(n,n.g,c,n=>{let r={};return _4[t.b](n,r,u,e.no),r},`koy`,l,-e.yn*Math.PI/2+t.ry,Math.max(i(c-4,l),i(c+4,l),i(c,l+4),i(c,l-4))+.1),f=T_(c).yaw-e.yn*Math.PI/2+t.ry;a({ic:d.ic,c:Math.cos(f),s:Math.sin(f),w:d.ic.w,d:d.ic.d,kx:d.ic.kx},c,l,10.5);for(let[t,r,i,a,s]of d.dolap||[]){let c=(e.no>>1)*1e5+e.no*100+o++,l=new si,u=new _s(this.cekG[s],r0),f=s===`sandik`?.31:0;l.applyMatrix4(d.M),u.castShadow=!0,u.position.set(t,r+f,i).add(new z(0,0,s===`sandik`?-.3:0).applyAxisAngle(new z(0,1,0),a)),u.rotation.y=a,l.add(u),n.g.add(l);let p=(e,n)=>d.d([t+Math.sin(a)*e,r+n,i+Math.cos(a)*e]);n.etk.push({id:`d`+c,tip:`dolap`,no:c,p:p(.3,s===`sandik`?.4:.6),cik:p(.62,.5),m:u,tur:s,ry:a,z0:u.position.clone(),a:0})}if(d.kasa){let t=new y0;t.kutu(.72,0,0,1.44,1.6,.14,4937054,K.metal),t.kutu(.72,.1,.06,1.2,1.4,.06,3752522,K.metal),t.sil(.62,.8,.09,.2,.05,q.sari,K.metal,{eks:`z`,n:14,rx:0});for(let e=0;e<4;e++){let n=e*Math.PI/4;t.cubuk([.62-Math.cos(n)*.24,.8-Math.sin(n)*.24,.16],[.62+Math.cos(n)*.24,.8+Math.sin(n)*.24,.16],.035,q.sari,K.metal)}t.kutu(1.12,.85,.1,.24,.32,.04,1777700,K.metal);for(let e=0;e<9;e++)t.kutu(1.05+e%3*.07,.89+(e/3|0)*.09,.13,.045,.055,.015,q.krem,0);t.kutu(.06,.25,.06,.1,.24,.1,q.sari,K.metal),t.kutu(.06,1.1,.06,.1,.24,.1,q.sari,K.metal);let r=c0(t),i=new si;i.applyMatrix4(d.M);let[a,o,s]=d.kasa;r.position.set(a-.72,o+.15,s+.52),i.add(r),n.g.add(i),n.etk.push({id:`kasa`+e.no,tip:`kasa`,no:e.no,p:d.d([a+.3,o+1.1,s+.7]),cik:d.d([a,o+.1,s+1.15]),dis:d.d([-2.6,.3,7.4]),m:r,a:0}),n.kasaP=d.d([a,o,s])}for(let[t,i,a]of d.canli||[])n.canli.push([t||r.tur(),d.d([i,.3,a]),{koy:e.no}]);this.yeniParca?.(`koy`+e.no+`_`+s,{esya:n.esya.splice(0),canli:n.canli.splice(0)})})),r.S.forEach(([t,r,o,s],c)=>{let l=()=>{let l=e.s+r,u=e.yn*o,d=f_(n1+e.no*37+c);this.yapi(n,n.g,l,n=>(v4[t](n,d,o4[e.no]),t===`fener`?{isik:[[.6,2.6,0]]}:{}),`sokak`,u,t===`levha`?e.yn*-s:-e.yn*Math.PI/2+s,i(l,u)),a({},l,u,t===`mezarlik`?8:3.5)};if(c%3&&n.q.son){let e=n.q.son;n.q[n.q.length-1]=n.q.son=()=>{e(),l()}}else n.q.push(n.q.son=l)}),n.q.push(()=>{for(let[t,i,a]of r.C){let r=e1(e.s+i,e.yn*a);this.bina(r.x,r.z)||n.canli.push([t,new z(r.x,r.ry+w1(e.s+i,e.yn*a)+.1,r.z),{koy:e.no}])}this.yeniParca?.(`koy`+e.no,{esya:[],canli:n.canli.splice(0)}),n.bitti=1})}koySil(e){let t=this.Koy.get(e);t.g.traverse(e=>e.geometry&&!e.geometry.ortak&&e.geometry.dispose()),this.g.remove(t.g),this.Koy.delete(e)}bina(e,t){for(let n of this.Koy.values())for(let r of n.bin){if(!r.ic)continue;let n=e-r.x,i=t-r.z;if(!(n*n+i*i>90)&&Math.abs(n*r.c-i*r.s)<r.w&&Math.abs(n*r.s+i*r.c)<r.d)return r}return null}acilan(e,t){for(let n of this.Koy.values())for(let r of n.etk){if(!r.m)continue;let n=(r.tip===`kasa`?e.kasaAcik[r.no]:e.arandi[r.no])?1:0;Math.abs(r.a-n)<.002||(r.a=G(r.a,n,1-Math.exp(-t*7)),r.tip===`kasa`?r.m.rotation.y=-r.a*1.9:r.tur===`sandik`?r.m.rotation.set(-r.a*1.5,r.ry,0,`YXZ`):r.m.position.set(r.z0.x+Math.sin(r.ry)*r.a*.24,r.z0.y,r.z0.z+Math.cos(r.ry)*r.a*.24))}}yabani(e,t,n){let r=t*Y,i=Math.floor(t/10),a=(t%10+10)%10;if(e.canli=[],t<1||r>14700)return;let o=f_(n1*53+i*911),s=g1(r),c=(t,n,r,i)=>{let a=e1(n,r);e.canli.push([t,new z(a.x,a.ry+w1(n,r)+.1,a.z),i])},l=o()<.5?-1:1,u=o()<.5?-1:1,d=o(),f=s.s>i*1e3+480?s.s-s.w-42:s.s+s.w+42;Math.floor(f/Y)===t&&c(`ozel`,f,l*27,{bolge:t0(r)});let p=i*U+866;if(Math.floor(p/Y)===t&&(i===0||d<.3)&&c(`tek`,p,u*40),a===1&&(i===0||n()<.6)||(a===5||a===9)&&n()<.3){let e=2+(n()*2|0),t=(n()<.5?-1:1)*(34+n()*14),i=r+30+n()*30;if(Math.abs(i-g1(i).s)>g1(i).w+14)for(let r=0;r<e;r++)c(`at`,i+r*4,t+(n()-.5)*8)}e.kulube&&n()<.7&&c(y4(n,i),e.kulube[0]+4,e.kulube[1]*.75);let m=t0(r);if(m===2&&a===7&&n()<.5&&c(`kurt`,r+50,l*38),m>0&&(a===4||a===8)&&n()<.5)for(let e=0;e<2+(m>2);e++)c(y4(n,i),r+20+n()*60,(n()<.5?-1:1)*(10+n()*16))}siginakKur(e,t,n){let r=n/100,i=this.yapi(e,t,n,e=>{let t={};return function(e,t,n,r){let i=f_(n*91+5),a=(t,n,r,a)=>{let o=Math.hypot(r-t,a-n),s=Math.round(o/.62);for(let o=0;o<s;o++){let c=(o+.5)/s,l=3.7+i()*.55;e.kutu(t+(r-t)*c,-.4,n+(a-n)*c,.58,l,.5,i()<.5?q.tahta:q.tahta2,K.tahta,{yon:`y`,ry:t===r?Math.PI/2:0,alt:0}),e.kutu(t+(r-t)*c,l-.4,n+(a-n)*c,.58,.45,.5,q.acik,K.tahta,{dar:.05,alt:0,ry:t===r?Math.PI/2:0})}e.engel((t+r)/2,-1,(n+a)/2,t===r?.5:o,6.5,t===r?o:.5)};a(-24,45,-24,-45),a(24,45,24,-45);for(let e of[45,-45])a(-24,e,-4,e),a(4,e,24,e);for(let t of[45,-45])for(let n of[-1,1])e.kutu(n*4.3,0,t,1.3,6.4,1.6,q.tahta2,K.tahta,{yon:`y`,k:1}),e.kutu(n*4.3,6.4,t,1.9,.16,2.2,q.koyu,K.tahta),e.kutu(n*4.3,6.56,t,2,.7,2.3,q.kizil,K.oluk,{dar:.1}),my(e,n*3.4,4.5,t+(t>0?1.1:-1.1)),my(e,n*3.4,4.5,t-(t>0?1.1:-1.1));for(let t of[45,-45])e.kutu(0,6.5,t,8,.3,.5,q.koyu,K.tahta),e.kutu(0,6.8,t,6.6,1.1,.16,q.krem,K.tahta),e.yazi(r.toUpperCase(),0,7.36,t+.1,.86,q.koyu,{en:6.2}),e.yazi(`SHELTER `+n,0,7.36,t-.1,.8,q.koyu,{ry:Math.PI,en:6.2});e.kutu(5.3,0,-4,6.6,1.62,42,q.tahta,K.tahta,{k:1,yon:`x`}),e.kutu(2.02,1.52,-4,.24,.14,42,q.sari,K.tahta);for(let t=0;t<11;t++)e.kutu(2.2,0,-24+t*4,.2,1.5,.2,q.koyu,K.tahta);for(let[t,n]of[[17.2,1],[-25.2,-1]])for(let r=0;r<4;r++)e.kutu(5.3,0,t+n*r*.42,3.4,1.24-r*.38,.44,q.tahta2,K.tahta,{k:1});e.kutu(-3.1,0,4,2.2,1.3,3,q.tahta,K.tahta,{k:1});for(let t=0;t<3;t++)e.kutu(-4.5-t*.42,0,4,.44,.95-t*.35,1.8,q.tahta2,K.tahta,{k:1});e.it(12.6,1.62,-12,-Math.PI/2),e.kutu(0,-1.62,-.6,11,1.62,9,q.tas,K.tas,{k:1}),e.it(0,0,.2),by(e,{w:10,d:5.4,h:3.1,renk:6259314,kapi:[-2.6,1.5,2.35],zem:.12}),e.it(0,3.2,0,Math.PI/2),xy(e,5.4,10,0,1.4,q.kizil,.6),e.cek(),yy(e,1.7,1.05,2.72,2.6,1.3,1),e.kutu(0,2.95,3.42,5.6,.84,.12,q.krem,K.tahta);for(let t of[-2.5,2.5])e.kutu(t,3.2,3.1,.1,.1,.7,q.koyu,K.tahta);e.yazi(`GENERAL STORE`,0,3.37,3.49,.74,q.kizil,{en:5.2}),e.kutu(1.4,.12,-.6,5.2,1.02,.7,q.tahta2,K.tahta,{k:1}),e.kutu(1.4,1.14,-.6,5.4,.08,.86,q.acik,K.tahta),e.kutu(1,.12,-2.35,7,2.3,.42,q.tahta2,K.tahta,{k:1});for(let t=0;t<13;t++){let n=t%3,r=-2+Math.floor(t/3)*1.4+i()*.4;e.kutu(r,.62+n*.66,-2.1,.3+i()*.2,.24+i()*.2,.22,[q.kizil,q.yesil,q.mavi,q.sari,q.krem][t%5],K.bez)}for(let t of[.5,1.16,1.82])e.kutu(1,.12+t-.04,-2.1,6.8,.05,.5,q.acik,K.tahta);my(e,1.4,2.35,.6),e.cek(),e.cek(),t.etk=[[`dukkan`,12.5,2.95,-10.6],[`satis`,9.5,2.75,-.6],[`atolye`,-13.6,1.45,-8]],e.it(12.6,1.62,-12,-Math.PI/2),e.it(1.4,.12,-1.35,Math.PI),Sv(e,`esnaf`,{kol:.5}),e.cek(),e.cek(),e.it(10.8,1.62,-.6,-Math.PI/2),e.kutu(0,-1.62,0,6.6,1.62,4.6,q.tas,K.tas,{k:1}),e.kutu(0,-.02,0,6.6,.04,4.6,q.tahta,K.tahta,{yon:`z`});for(let t of[-1,1])e.kutu(t*3.1,0,1.9,.2,3.1,.2,q.koyu,K.tahta,{k:1}),e.kutu(t*3.1,0,-2,.2,3.7,.2,q.koyu,K.tahta,{k:1});for(let t=0;t<9;t++)e.kutu(-3.2+t*.8,3.42,.1,.8,.07,5,t%2?q.krem:q.kizil,K.bez,{rx:.15});for(let t=0;t<9;t++)e.kutu(-3.2+t*.8,2.82,2.56,.74,.34,.05,t%2?q.krem:q.kizil,K.bez,{dar:1.08});e.kutu(0,3.35,2.3,5.6,.95,.12,q.krem,K.tahta),e.yazi(`TRADING POST`,0,3.84,2.37,.8,q.kizil,{en:5.2}),e.kutu(0,0,1.2,5.2,.98,.9,q.tahta2,K.tahta,{k:1}),e.kutu(0,.98,1.2,5.5,.09,1.1,q.acik,K.tahta),e.kutu(0,.22,1.67,3.3,.52,.05,q.krem,K.tahta),e.yazi(`WE BUY ANYTHING`,0,.48,1.7,.4,q.koyu,{en:3.1}),e.kutu(1.7,1.07,1.1,.5,.07,.3,q.sari,K.metal),e.kutu(1.7,1.14,1.1,.05,.62,.05,q.sari,K.metal),e.kutu(1.7,1.72,1.1,.8,.04,.04,q.sari,K.metal);for(let t of[-1,1])e.kutu(1.7+t*.38,1.4,1.1,.015,.33,.015,q.sari),e.sil(1.7+t*.38,1.36,1.1,.15,.03,q.sari,K.metal,{n:12});e.kutu(-1.9,1.07,1.1,.5,.1,.36,4151668,0),e.kutu(-1.9,1.17,1.1,.46,.01,.32,q.beyaz,0),gy(e,-2.4,0,-1.5,.9,.8,.8,.1),gy(e,2.3,0,-1.5,1,.7,.8,-.1),hy(e,2.3,.7,-1.5,.26,.6,0);for(let t=0;t<3;t++)e.kutu(-.9+t*.5,0,-1.8,.42,.56,.4,0xb9a071,K.bez,{dar:.7});e.cubuk([-3.1,2.6,-2],[3.1,2.6,-2],.07,q.koyu,K.tahta);for(let t=0;t<4;t++)e.kutu(-2+t*1.3,1.75,-2,.5,.85,.05,[9066038,5913130,0xc9a878,7301728][t],K.bez,{dar:.7});e.it(-.3,.02,.1,Math.PI),Sv(e,`tuccar`,{kol:.7}),e.cek(),my(e,0,2.5,.6),e.cek(),e.it(-13.5,0,-8,Math.PI/2),e.kutu(0,0,0,12,.12,9,q.tas,K.tas,{k:1});for(let[t,n]of[[-5.6,4],[5.6,4],[-5.6,-4],[5.6,-4],[0,-4]])e.kutu(t,.12,n,.3,4.1,.3,q.koyu,K.tahta,{k:1});e.kutu(0,.12,-4.2,11.6,3.9,.16,0xa4643f,K.oluk,{k:1}),e.kutu(-5.75,.12,0,.16,3.9,8.2,0xa4643f,K.oluk,{k:1}),e.kutu(0,4.3,0,12.6,.14,9.8,9064758,K.oluk,{rx:.06,yon:`z`}),e.kutu(0,3.5,4.35,5,.8,.12,q.krem,K.tahta),e.yazi(`WORKSHOP`,0,3.9,4.42,.7,q.mavi,{en:4.6}),e.kutu(-2.5,.12,-3.4,4.6,.95,1,q.tahta2,K.tahta,{k:1}),e.kutu(-3.4,1.07,-3.4,.5,.34,.3,q.demir,K.metal),e.kutu(-1.6,1.07,-3.5,.7,.1,.16,q.pas,K.metal,{ry:.4}),e.sil(3.4,.12,-2.6,.5,.5,q.koyuDemir,K.metal,{n:8,k:1}),e.kutu(3.4,.62,-2.6,.9,.22,.4,q.demir,K.metal);for(let t=0;t<3;t++)e.sil(1.2+t*.1,.12+t*.22,-3.4,.72,.2,q.koyuDemir,K.metal,{n:14});for(let t=0;t<5;t++)e.kutu(4.6,1.6+t%2*.7,-4.08,.08,.6,.05,q.demir,K.metal,{ry:0,kx:0});my(e,0,3.3,1),e.kutu(.2,.12,-.4,3.4,.9,.8,q.tahta2,K.tahta,{k:1}),e.kutu(.2,1.02,-.4,3.6,.09,1,q.acik,K.tahta),e.kutu(.2,.3,.02,2.6,.5,.05,q.krem,K.tahta),e.yazi(`REPAIRS & PARTS`,.2,.55,.06,.36,q.koyu,{en:2.4}),e.sil(1.4,1.11,-.4,.3,.07,q.demir,K.metal,{n:12}),e.sil(1.4,1.16,-.4,.1,.1,q.sari,K.metal,{n:8}),e.kutu(-.9,1.11,-.3,.62,.05,.09,9344926,K.metal,{ry:.5}),e.kutu(-.9,1.11,-.55,.5,.07,.12,q.kizil,K.metal,{ry:-.3}),e.kutu(.35,1.11,-.45,.66,.012,.46,6262712,0,{ry:.1}),e.kutu(.35,1.122,-.45,.5,.006,.3,0xd6e6f2,0,{ry:.1}),e.sil(4.2,1.6,-4.05,.7,.12,i2,K.metal,{eks:`z`,n:14}),e.sil(4.2,1.6,-3.95,.2,.08,q.sari,K.metal,{eks:`z`,n:10}),e.it(-.3,.12,-1.45,Math.PI),Sv(e,`usta`,{kol:.55}),e.cek(),e.cek(),e.kutu(-5.2,0,-18,.5,5.6,.5,q.koyu,K.tahta,{k:1}),e.cubuk([-5.2,5.4,-18],[-1.2,6,-18],.3,q.koyu,K.tahta),e.cubuk([-5.2,3.6,-18],[-3,5.7,-18],.2,q.koyu,K.tahta),e.kutu(-1.4,4.1,-18,.05,1.8,.05,q.ip),e.kutu(-1.4,3.8,-18,.3,.34,.2,q.koyuDemir,K.metal),e.it(-14.5,0,22,Math.PI/2),by(e,{w:11,d:6,h:3,renk:q.kerpic,desen:K.siva,kapi:[0,1.5,2.3],zem:.16}),e.kutu(0,3.16,0,11.6,.3,6.6,q.kerpic2,K.siva,{k:1});for(let t=0;t<7;t++)e.kutu(-4.8+t*1.6,2.9,3.1,.18,.18,.5,q.tahta2,K.tahta);yy(e,-3.4,1.1,3.02,1,1,1),yy(e,3.4,1.1,3.02,1,1,1),e.kutu(0,2.62,3.4,3,.56,.1,q.krem,K.tahta),e.yazi(`BUNKHOUSE`,0,2.9,3.46,.46,q.koyu);for(let t of[-4.2,-1.6,1.6,4.2])e.kutu(t,.16,-1.5,1.1,.38,2.1,q.tahta2,K.tahta,{k:1}),e.kutu(t,.54,-1.4,1,.16,1.9,t>0?q.kizil:q.mavi,K.bez),e.kutu(t,.56,-2.2,.7,.2,.36,q.beyaz,K.bez);my(e,0,2.5,-.5),e.cek(),t.uyan=[-12,.2,22];for(let t=0;t<8;t++){let n=t/8*6.283;e.kutu(-8+Math.cos(n)*.75,-.05,9+Math.sin(n)*.75,.4,.32,.3,q.tas,K.tas,{ry:-n})}e.cubuk([-8.5,.1,9.2],[-7.5,.3,8.8],.18,q.koyu,K.tahta),e.cubuk([-8.2,.1,8.5],[-7.8,.3,9.5],.18,q.koyu,K.tahta),e.kutu(-8,.12,9,.34,.5,.34,0xff9a3c,K.isik,{dar:.15}),e.kutu(-7.85,.1,9.12,.24,.34,.24,0xffd25e,K.isik,{dar:.1}),e.kutu(-8,0,11,1.9,.42,.46,q.tahta2,K.tahta,{k:1}),e.kutu(-10.2,0,9,.46,.42,1.9,q.tahta2,K.tahta,{k:1}),t.ates=[-8,.5,9],vy(e,15.5,10),e.cubuk([14,5.6,10],[9.6,5.2,10],.24,q.koyuDemir,K.metal),e.kutu(7.6,1.62,3.4,.12,2,.12,q.tahta2,K.tahta,{k:1}),e.kutu(7.6,1.62,5.4,.12,2,.12,q.tahta2,K.tahta,{k:1}),e.kutu(7.62,2.5,4.4,.1,1.2,2.3,q.acik,K.tahta);for(let[t,n,r]of[[3.8,2.75,.5],[4.5,2.95,.6],[5.1,2.65,.44]])e.kutu(7.55,n,t,.02,r*1.2,r,q.krem,0);t.telgraf=[7.5,3.2,4.5],t.telgrafYon=-Math.PI/2,hy(e,8,1.62,-5.7),hy(e,8.1,1.62,-4.8),gy(e,7.9,1.62,8,1,.8,.8,.1),gy(e,7.8,1.62,12,1.2,.9,.9,-.15),gy(e,7.9,2.52,12,.7,.6,.6,.3,1,q.tahta),e.kutu(4.6,1.62,13.6,.5,.46,2.2,q.tahta2,K.tahta,{k:1}),gy(e,-19,0,2,1.2,1,1,.3),gy(e,-18,0,4,1,.8,.8,.9),hy(e,-20,0,3.6),t.isik=[];for(let[n,r,i]of[[8.1,15,-1],[8.1,-21,-1],[-5.4,14,-1],[-5.6,-30,1],[6,-38,-1],[6,36,-1]])t.isik.push(n>7?(e.it(0,1.62,0),py(e,n,r,3.1,.7,i).map((e,t)=>t===1?e+1.62:e)):py(e,n,r,3.4,.7,i)),n>7&&e.cek();t.isik.push([12.6,3.9,-12],[10.4,4.3,-.6],[-13.5,3.4,-8],[-8,.9,9]),t.sandik=[6.9,1.62,-8.2],e.kutu(6.9,1.62,-8.2,1.1,.78,1.7,q.koyuDemir,K.metal,{k:1,ust:q.komur}),e.kutu(6.9,1.6,-8.2,1.16,.12,1.76,q.sari,K.metal),e.kutu(7.52,1.62,-8.2,.1,2,1.7,q.tahta2,K.tahta),e.yazi(`COAL`,7.45,3.24,-8.2,.46,q.krem,{ry:-Math.PI/2}),t.kol=[5.6,0,-36],e.kutu(5.6,0,-36,.7,.9,.5,q.koyuDemir,K.metal,{k:1}),e.kutu(5.6,0,-36,.9,.14,.7,q.tas,K.tas),e.kutu(6.7,0,-36,.12,2,.12,q.tahta2,K.tahta),e.kutu(6.7,1.5,-36,.08,.6,1.4,q.krem,K.tahta),e.yazi(`EXIT GATE`,6.65,1.8,-36,.24,q.kizil,{ry:-Math.PI/2})}(e,t,r,b4[r/10-1]),t});e.durak=n;for(let[a,o]of[[`giris`,a2.on],[`cikis`,a2.arka]]){let s={par:Math.floor((n-50)/Y),ad:a,s:n-o,a:0,kanat:[],kol:[]};for(let e of[-1,1]){let n=new y0;o2(n,e);let r=c0(n),a=new si;a.applyMatrix4(i.M);let c=new si;c.position.set(e*3.6,0,o),c.add(r),a.add(c),t.add(a),s.kanat.push([c,e])}let c=i.d([0,2,o]),l=T_(n),u={x:c.x,y:c.y,z:c.z,hx:3.6,hy:3,hz:.25,c:Math.cos(l.yaw),s:Math.sin(l.yaw),yaw:l.yaw};s.kol.push(u),e.kol.push(u),this.kapilar.set(a+r,s)}let a=new y0;a.kutu(-.55,0,0,1.12,.12,1.72,q.koyuDemir,K.metal),a.kutu(-.55,.1,0,.9,.06,1.3,q.demir,K.metal);let o=c0(a),s=new si;s.applyMatrix4(i.M),o.position.set(i.sandik[0]+.55,i.sandik[1]+.78,i.sandik[2]),s.add(o);let c=new y0;c.kutu(0,0,0,.09,1,.09,q.demir,K.metal),c.kutu(0,.92,0,.14,.26,.14,q.kizil,K.duz);let l=c0(c);l.position.set(i.kol[0],.85,i.kol[2]),s.add(l),t.add(s),e.kapak=o,e.cikisKol=l,e.sandikYer=[i.d([6.75,1.74,-8.65]),i.d([6.75,1.74,-7.75]),i.d([6.2,1.74,-8.2])]}kulubeKur(e,t,n,r){let i=n*Y+30+r()*40,a=g1(i);if(Math.abs(i-a.s)<a.w+14)return;let o=r()<.5?-1:1,s=o*(13+r()*9),c=T_(i).y+w1(i,s)-.1;e.kulube=[i,s],this.yapi(e,t,i,e=>{let t={};return function(e,t,n){let r=f_(n);by(e,{w:5.4,d:4.4,h:2.7,renk:r()<.5?q.tahta:0xa88a5c,kapi:[.6,1.3,2.2],zem:.14}),e.it(0,2.8,0,Math.PI/2),xy(e,4.4,5.4,0,1.1,r()<.5?8210998:q.demir,.45),e.cek(),yy(e,-1.5,1.05,2.22,.9,.9),e.kutu(-1.9,.14,-1.5,1.4,.8,.7,q.tahta2,K.tahta,{k:1}),e.kutu(1.8,.14,-1.3,.9,.42,1.8,q.tahta2,K.tahta,{k:1}),e.kutu(1.8,.56,-1.3,.84,.12,1.7,q.bez,K.bez),hy(e,-3.2,0,1.6),hy(e,-3.3,0,.8,.3,.7),gy(e,3.4,0,1.2,.9,.7,.7,.4),_y(e,-5.5,5,1,5.4,1,.35,r),e.kutu(4.4,0,-1,.14,1.4,.14,q.tahta2,K.tahta),t.esya=[[`cuval`,-.6,.14,-1.2],[`odun`,.5,.14,-.4],...r()<.6?[[`cuval`,2.1,0,3.2]]:[[`odun`,2.1,0,3.4],[`odun`,1.5,0,3]]]}(e,t,n1*7+n),e.kutu(0,-2.4,0,6.6,2.42,5.6,q.tas,K.tas,{k:1}),t},`kul`+n,s,-o*Math.PI/2+(r()-.5)*.5,c+.05)}ciftlik(e,t,n,r){let i=n*Y+(n?50:62),a=n?r()<.5?-1:1:-1,o=a*(n?34:33),s=g1(i);if(Math.abs(i-s.s)<s.w+42)return;e.cift=[i,o];let c=(e,t)=>T_(e).y+w1(e,t),l=(n,r,i,a,o=0)=>this.yapi(e,t,n,i,`cf`,r,a,c(n,r)+o);l(i-23,o+a*2,e=>{e.kutu(0,-2.6,0,7.4,2.62,9.4,q.tas,K.tas,{k:1}),n2(e)},-a*Math.PI/2,.06);let u=l(i+24,o-a*3,e=>{let t={};return function(e,t){for(let[t,n]of[[-1,-1],[1,-1],[-1,1],[1,1]])e.cubuk([t*1.15,-.3,n*1.15],[t*.24,8.2,n*.24],.13,q.tahta2,K.tahta);e.engel(0,-.3,0,1.9,8.2,1.9);for(let t=0;t<5;t++){let n=t*1.55+.4,r=e=>1.15-(e+.3)/8.5*.91,i=r(n),a=r(n+1.5);for(let t of[-1,1])e.kutu(0,n,t*i,i*2,.08,.07,q.tahta,K.tahta),e.kutu(t*i,n,0,.07,.08,i*2,q.tahta,K.tahta),e.cubuk([-i,n,t*i],[a,n+1.5,t*a],.055,q.tahta,K.tahta),e.cubuk([t*i,n,-i],[t*a,n+1.5,a],.055,q.tahta,K.tahta)}e.kutu(0,8.2,0,.9,.1,.9,q.tahta2,K.tahta),e.kutu(0,8.299999999999999,-.1,.34,.4,.9,q.demir,K.metal),e.cubuk([0,8.5,-.5],[0,8.5,-2],.08,q.demir,K.metal),e.kutu(0,8.1,-2.2,.05,.9,1,q.kizil,K.oluk),e.sil(0,0,0,.06,8.2,q.demir,K.metal,{n:6}),t.cark=[0,8.5,.5],e.sil(2.6,0,0,1.1,.62,q.demir,K.oluk,{n:16,k:1,ust:5213859}),e.cubuk([.2,.5,0],[1.7,.72,0],.09,q.demir,K.metal)}(e,t),t},r()*6),d=new y0;for(let e=0;e<16;e++){let t=e/16*6.283;d.it(0,0,0,0,0,t),d.kutu(0,.42,0,.26,1,.02,e%2?0xe9e1cc:0xcfc6ae,K.metal,{dar:1.75,darz:1,ry:.42}),d.cek()}d.sil(0,0,-.06,.15,.16,q.kizil,K.metal,{eks:`z`,n:10});for(let e of[.5,1.32])for(let t=0;t<16;t++){let n=t/16*6.283,r=(t+1)/16*6.283;d.cubuk([Math.cos(n)*e,Math.sin(n)*e,-.03],[Math.cos(r)*e,Math.sin(r)*e,-.03],.03,q.demir,K.metal)}let f=c0(d),p=new si;p.applyMatrix4(u.M),f.position.set(...u.cark),p.add(f),t.add(p),(e.cark??=[]).push(f),l(i-12,o-a*11,e=>t2(e,0),.6*a),l(i-14,o-a*6,e=>{e2(e,0,0,0,.3),e2(e,.3,0,1.2,.1),e2(e,.1,.62,.6,.5)},.4);let m=new y0,h={},g={},_=e.o;for(let t=0;t<=15;t++){let n=o+(t-7.5)*1.15;for(let e=0;e<30;e+=3){let t=i-14+e,r=t+3;e1(t,n,h),e1(r,n,g),m.cubuk([h.x-_.x,h.ry+w1(t,n)+.02,h.z-_.z],[g.x-_.x,g.ry+w1(r,n)+.02,g.z-_.z],.34,8016438,K.toprak,{w:.8,dar:.3,darz:1,alt:0,ust:9265730})}for(let a=.4;a<30-11*(t%3==0)-(t>10?12:0);a+=.95){if(r()<.13)continue;let t=i-14+a;e1(t,n+(r()-.5)*.2,h),e.doga.push([`misir`,h.x,h.ry+w1(t,n)+.12,h.z,r()*6.28,.72+r()*.36,[0xffffff,0xf2e6b0,0xd9d49a,0xe8d08a][r()*4|0]])}}let v=9.925,y=(e,t)=>(e1(e,t,h),[h.x-_.x,h.ry+w1(e,t),h.z-_.z]),b=(e,t,n,i)=>{let a=Math.round(Math.hypot(n-e,i-t)/2.4),o=null;for(let s=0;s<=a;s++){let c=s/a,l=y(G(e,n,c),G(t,i,c));if(m.kutu(l[0],l[1]-.3,l[2],.15,1.45,.15,q.koyu,K.tahta),o&&r()>.08){let e=r()<.12?-.45:0;for(let t of[.42,.88])m.cubuk([o[0],o[1]+t,o[2]],[l[0],l[1]+t+(t>.5?e:0),l[2]],.1,t>.5?q.tahta:q.tahta2,K.tahta,{w:.05})}o=l}};b(i-15.5,o-v,i+17.5,o-v),b(i+17.5,o-v,i+17.5,o+v),b(i+17.5,o+v,i-15.5,o+v),b(i-15.5,o+v,i-15.5,o+2),b(i-15.5,o-2,i-15.5,o-v),t.add(c0(m)),l(i+9,o+a*4.6,e=>function(e){e.kutu(0,-.2,0,.1,2.2,.1,q.tahta2,K.tahta,{k:1}),e.kutu(0,1.32,0,1.7,.08,.08,q.tahta2,K.tahta),e.kutu(0,.78,0,.5,.68,.28,4877196,K.bez,{dar:1.12}),e.kutu(.1,.95,.15,.16,.16,.02,0xb5553c,K.bez);for(let t of[-1,1]){e.cubuk([t*.24,1.36,0],[t*.72,1.26,0],.2,4877196,K.bez);for(let n=0;n<5;n++)e.cubuk([t*.7,1.3,0],[t*(.88+n%2*.06),1.12+n*.07,(n-2)*.05],.025,0xdcb95a);e.kutu(t*.13,.2,0,.19,.62,.22,7031864,K.bez,{dar:1.1})}e.tas(0,1.75,0,.42,.46,.42,0xd9c089,K.bez,{yum:1,boz:.03,dip:1,det:2});for(let t of[-1,1])e.kutu(t*.08,1.78,.19,.05,.06,.04,2761760);for(let t=0;t<5;t++)e.kutu(-.08+t*.04,1.65,.2,.012,.05,.03,2761760);e.sil(0,1.9,0,.4,.04,0xb58b45,K.bez,{n:12}),e.sil(0,1.93,0,.2,.26,0xb58b45,K.bez,{n:12,r2:.14}),e.sil(0,1.94,0,.205,.06,9188647,K.bez,{n:12,kapak:0})}(e),a*-1.2,.1)}arazi(e,t,n,r,i){let a=Y/4,o=S1.length,s=[],c=this.rk??=e0.map(e=>[e.kum,e.kum2,e.kaya,e.kaya2].map(e=>new V(e))),l={},u=new V;for(let e=0;e<=a;e++)for(let r=0;r<o;r++){let i=t+e*4;e1(i,S1[r],l),s.push(new z(l.x-n.x,l.ry+C1(i,S1[r]),l.z-n.z))}let d=new z,f=new z,p=new z,m=(t%500+500)%500,h=g1(t+50);for(let e=0;e<a;e++)for(let n=0;n<o-1;n++)for(let r of[[0,1,3],[0,3,2]]){let a=[[e,n],[e+1,n],[e,n+1],[e+1,n+1]],l=(r[1]===1?[0,3,1]:[0,2,3]).map(e=>a[e]),g=l.map(([e,t])=>s[e*o+t]);d.subVectors(g[1],g[0]),f.subVectors(g[2],g[0]),p.crossVectors(d,f).normalize();let _=t+(e+.5)*4,v=(S1[n]+S1[n+1])/2,y=m_(_/21+7,v/21),b=d_((.86-p.y)/.22),x=t0(_),S=Math.round(_/3e3),C=_/100-S*30,w=S>0&&S<5&&Math.abs(C)<11?W(.5+C/14+(m_(_/16+40,v/16)-.5)*1.5):-1;if(w>=0)for(let e=0;e<4;e++)E4[e].copy(c[S-1][e]).lerp(c[S][e],w);let[T,E,D,O]=w>=0?E4:c[x];if(u.copy(T).lerp(E,y).lerp(m_(_/5,v/5)>.5?D:O,Math.max(b,Math.abs(v)>120&&x!==2&&x!==3?.35:0)),x===3){let e=y1(_,v);e!==null&&(g[0].y+g[1].y+g[2].y)/3-T_(_).y<e+.25&&u.lerp(T4.setHex(3093798),.6)}let ee=(Math.abs(_-h.s)<h.w*.7&&Math.abs(v)<200?.82:1)*(.95+.1*m_(_*3.1,v*2.7));for(let e=0;e<3;e++)i.p.push(g[e].x,g[e].y,g[e].z),i.n.push(p.x,p.y,p.z),i.c.push(u.r*ee,u.g*ee,u.b*ee),i.d.push(m+l[e][0]*4,S1[l[e][1]]),i.t.push(K.toprak),i.e.push(9,9,9,9)}}ray(e,t,n,r,i){let a={},o={},s=g1(t+50),c=e=>Math.abs(e-s.s)<s.w+1.5;if(t>15e3)return;let l=(e,t,r,s,c,l,u,d,f)=>{e1(e,r,a),e1(e+t,r,o),i.cubuk([a.x-n.x,a.ry+s,a.z-n.z],[o.x-n.x,o.ry+s,o.z-n.z],l,u,d,{w:c,alt:0,...f})};for(let e=t;e<t+Y-.01;e+=4){for(let t of[-.76,.76])l(e-.02,4.04,t,-.075,.09,.15,0xa9b0b6,K.metal,{ust:0xd7dce0}),l(e-.02,4.04,t,-.16,.2,.04,8014384,K.metal);c(e+2)||l(e-.02,4.04,0,-.45,4.1,.4,9405301,K.komur,{dar:.72,darz:1})}for(let e=0;e<Y/.72;e++){let r=t+(e+.5)*.72;if(r>t+Y)break;T_(r,a),i.kutu(a.x-n.x,a.y-.3,a.z-n.z,2.5+(e%7==3?.3:0),.16,.26,e%5?7031349:8214591,K.tahta,{ry:a.yaw+(e*37%11-5)*.006,alt:0})}if(Math.floor(s.s/Y)===e||s.s-s.w-4<t+Y&&s.s+s.w+4>t){let e=Math.max(t,s.s-s.w-4),r=Math.min(t+Y,s.s+s.w+4),c=t0(s.s)===2;for(let t=e;t<r;t+=4){let e=Math.min(4,r-t);if(T_(t+e/2,a),i.engel(a.x-n.x,a.y-.55,a.z-n.z,c?2.8:3.7,.45,e+.1,a.yaw),c)for(let n of[-1.2,1.2])l(t,e,n,-.45,.3,.5,q.koyuDemir,K.metal);else{for(let n of[-1.45,1.45])l(t,e,n,-.45,.34,.5,q.koyu,K.tahta);for(let r of[-1.85,1.85])l(t,e,r,.75,.12,.14,q.tahta,K.tahta),e1(t,r,o),i.kutu(o.x-n.x,o.ry-.5,o.z-n.z,.14,1.3,.14,q.tahta2,K.tahta,{ry:a.yaw})}}for(let e=s.s-s.w+1;e<s.s+s.w;e+=5.2){if(e<t||e>=t+Y)continue;T_(e,a);let r=-.7-C1(e,0)+1;if(!(r<1.4)){i.it(a.x-n.x,a.y-.7-r,a.z-n.z,a.yaw);for(let e of[-1,1])i.kutu(e*1.35,0,0,.34,r,.34,q.koyu,K.tahta,{rz:e*.09,k:1}),i.kutu(e*.5,0,0,.3,r,.3,q.koyu,K.tahta),r>14&&i.kutu(e*(1.35+r*.1),0,0,.34,r,.34,q.koyu,K.tahta,{rz:e*.13});i.kutu(0,r-.3,0,c?3:4,.32,.4,q.tahta2,K.tahta);for(let e=.8;e<r-1.5;e+=2.6)i.kutu(0,e,.2,3.6,.2,.14,q.tahta2,K.tahta,{rz:(e*10|0)%2?.5:-.5});i.cek()}}}let u=Math.round(t/100);u>0&&u%10&&u<150&&(e1(t+.5,3.6,a),c(t)||(i.it(a.x-n.x,a.ry+w1(t+.5,3.6),a.z-n.z,a.yaw+.25),i.kutu(0,-.3,0,.14,1.9,.14,q.tahta2,K.tahta),i.kutu(0,1.15,.1,1.05,.72,.08,q.krem,K.tahta),i.yazi(``+u,0,1.52,.145,.62,q.koyu),i.cek()));let d=Math.ceil((t+1)/U)*U,f=d-250;if(d<15e3&&f>=t&&f<t+Y){e1(f,5.4,a),i.it(a.x-n.x,a.ry+w1(f,5.4),a.z-n.z,a.yaw+.3);for(let e of[-1.3,1.3])i.kutu(e,-.4,0,.18,3.3,.18,q.tahta2,K.tahta,{k:1});i.kutu(0,1.5,.1,3.3,1.3,.1,q.kizil,K.tahta),i.yazi(b4[d/U-1].toUpperCase(),0,2.46,.16,.52,q.beyaz,{en:3}),i.yazi(`2.5 KM →`,0,1.88,.16,.44,q.krem),i.cek()}}direkler(e,t,n,r){if(t<-100||t>=15e3)return;let i=new y0;e.direk=[];for(let r=0;r<2;r++){let a=t+25+r*50;Math.round(a/U)*U;let o=this.direkYer(a);o.kiv=t0(a)===4&&x1(a)>-20,e.direk.push(o);for(let t of this.direkKol)e.kol.push({...t,x:o.x,y:o.y+t.y,z:o.z,c:1,s:0,yaw:0});let s=this.direkYer(a+50),c=e=>[e.x-n.x,e.y,e.z-n.z];for(let[e,t]of Sy){let n=c(o),r=c(s),a=Math.cos(o.yaw),l=Math.sin(o.yaw),u=Math.cos(s.yaw),d=Math.sin(s.yaw);n[0]+=e*a,n[2]-=e*l,r[0]+=e*u,r[2]-=e*d,n[1]+=t,r[1]+=t;let f=n;for(let e=1;e<=6;e++){let t=e/6,a=[G(n[0],r[0],t),G(n[1],r[1],t)-6*t*(1-t),G(n[2],r[2],t)];i.cubuk(f,a,.035,2237738,0,{alt:0}),f=a}}}let a=c0(i,!1);r.add(a)}direkYer(e){let t=x1(e),n=e1(e,t);return{x:n.x,y:n.ry+w1(e,t),z:n.z,yaw:n.yaw}}dogaSec(e,t,n,r){let i=t0(n),a={},o=e0[i],s=[o.kaya,o.kaya2],c=g1(n+50),l=(t,n,i,o,s)=>{if(e1(n,i,a),e.doga.push([t,a.x,a.ry+w1(n,i),a.z,r()*6.28,o,s]),this.doga[t].kol.length)for(let r of this.doga[t].kol)e.kol.push({...r,x:a.x,z:a.z,y:a.ry+w1(n,i)+r.y*o,hx:r.hx*o*.85,hy:r.hy*o,hz:r.hz*o*.85,c:1,s:0,yaw:0})},u=(t,n,r)=>{if(Math.abs(n)<5+r||Math.abs(n)<9+r&&d1(t,9))return!1;let i=Math.round(t/U)*U;if(Math.abs(t-i)<54+r&&Math.abs(n)<27+r||Math.abs(n+8.6)<1.2+r&&Math.abs(n)<12)return!1;if(t>0){let e=m1(t),i=n*e.yn;if(Math.abs(t-e.s)<60+r&&i>6-r&&i<60+r)return!1}return!(e.cift&&Math.abs(t-e.cift[0])<31+r&&Math.abs(n-e.cift[1])<15+r||e.kulube&&Math.hypot(t-e.kulube[0],n-e.kulube[1])<7.5+r||Math.abs(t-c.s)<c.w+r&&Math.abs(n)<60)},d=(e,t,i,a,o,s,c=1.6)=>{for(let d=0;d<t;d++){let t=n+r()*Y,d=(r()<.5?-1:1)*(6+r()**+c*a);u(t,d,i)&&l(e,t,d,o[0]+r()*(o[1]-o[0]),s?s[r()*s.length|0]:0xffffff)}};if(i===0)d(`kaktus1`,9,.6,100,[.75,1.35]),d(`kaktus2`,7,.4,60,[.7,1.3]),d(`cali`,34,.4,110,[.7,1.5],[0x9c9a52,0xa88a4a,8358476]),d(`ot`,130,0,46,[.7,1.4],[0xc7ab5a,0xb59a4e,0xd6bb6e]),d(`agac`,1.6*r()+.6,.8,60,[.8,1.3]),d(`kemik`,+(r()<.5),.5,26,[.8,1.2]);else if(i===1)d(`kavak`,7,1.6,100,[.8,1.5],[0xffffff,0xf2f0c8,15266e3],1.1),d(`cicekler`,30,.2,60,[.8,1.5]),d(`cali`,26,.4,110,[.7,1.4],[9413970,8229960,0xa3a85a]),d(`ot`,150,0,50,[.9,1.9],[0xc2c065,0xa9b458,0xd8c870]);else if(i===2)d(`cam`,24,1.2,105,[.8,1.75],[0xffffff,0xe8f0f4,0xf6fff8],1.05),d(`tumsek`,16,.8,90,[.7,1.7]),d(`cali`,10,.4,80,[.6,1.1],[0xcfdad2,0xb8c8c0]),d(`ot`,24,0,40,[.7,1.2],[0xc4bf9a,0xd8d8c4]);else if(i===3){d(`selvi`,13,1.5,100,[.8,1.5],[0xffffff,0xe0ead0,0xd8d8c8],1.1),d(`cali`,16,.4,90,[.8,1.5],[6257224,5007932]),d(`ot`,70,0,60,[.8,1.6],[8229200,6717503]);for(let t=0;t<120;t++){let i=n+r()*Y,o=(r()<.5?-1:1)*(7+r()**1.3*80),s=w1(i,o);u(i,o,.1)&&(s<-1.8&&t%3==0?(e1(i,o,a),e.doga.push([`nilufer`,a.x,a.ry+s1+.02,a.z,r()*6.28,.8+r()*.8,0xffffff])):s<-1.3&&s>-2.35&&l(`saz`,i,o,.9+r()*.7,[0xffffff,0xf0eccc][t%2]))}}else d(`yanik`,13,1.2,100,[.8,1.7],[0xffffff,0xd8d0cc],1.2),d(`catlak`,12,1.2,60,[.8,1.8]),d(`ot`,44,0,50,[.6,1.1],[6115400,4866106]),d(`kemik`,1.2,.5,40,[.9,1.4]);if(i===2&&s.splice(0,2,0xa7b1bb,9279652),d(`kaya1`,6,1.4,120,[.6,1.6],s),d(`kaya2`,20,.5,100,[.5,1.6],s),i!==3){let e=r()<.55?1:2;for(let t=0;t<e;t++){let e=n+r()*Y,t=(r()<.5?-1:1)*(55+r()*110),a=e>0&&m1(e);(!a||Math.abs(e-a.s)>74||t*a.yn<0||Math.abs(t)>84)&&l(i===2?`sivri`:`kaya3`,e,t,.9+r()*1.5,i===2?0xffffff:s[0])}}}dogaKur(){let e=new ir,t=new ln,n=new z(0,1,0),r=x4(),i=x4(),a=new V,o={};for(let e in this.doga)o[e]=0;let s=this._sonS??0,c={ot:200,misir:200,cali:230,kaktus2:230,kaya2:230,cicekler:170,saz:190,nilufer:180,catlak:200,tumsek:230};for(let[l,u]of this.P){let d=Math.max(l*Y-s,s-(l+1)*Y,0);for(let[s,l,f,p,m,h,g]of u.doga){if(c[s]&&d>c[s]-Y)continue;let u=this.doga[s].m;o[s]>=u.instanceMatrix.count||s===`misir`&&this.az&&(h*1e4|0)%2||this.az&&d>60&&(s===`cam`||s===`selvi`||s===`kavak`)&&(h*1e4|0)%2||(e.compose(i.set(l-this.mer.x,f,p-this.mer.z),t.setFromAxisAngle(n,m),r.set(h,h,h)),u.setMatrixAt(o[s],e),u.setColorAt(o[s]++,a.setHex(g)))}for(let a of u.direk||[]){let s=this.doga.direk.m;o.direk<40&&(e.compose(i.set(a.x-this.mer.x,a.y,a.z-this.mer.z),t.setFromAxisAngle(n,a.yaw),r.set(1,1,1)),s.setMatrixAt(o.direk++,e))}}for(let e in this.doga){let t=this.doga[e].m;t.count=o[e],t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0)}}kapiGoster(e){for(let[t,n]of this.kapilar){let r=e.kapi[t]||0;if(n.a!==r){n.a=r;for(let[e,t]of n.kanat)e.rotation.y=t*r*1.75*(n.ad===`giris`?1:-1);n.kol[0].kapali=r>.5}}}},t3=(e=0,t=0,n=0)=>new z(e,t,n),n3=3030855,r3=0xa3372a,i3=0xe0a83a,a3=0xecdcb2,o3=8014380,s3=4157536,c3={lok:{boy:11,b:3.4,kur:function(e,t){d3(e,11),e.kutu(0,.95,-.6,1.9,.5,8.6,q.koyuDemir,K.metal),e.sil(0,2.2,-4.75,.82,6.5,n3,K.metal,{eks:`z`,n:14});for(let t of[-4.2,-2.6,-1,.6])e.sil(0,2.2,t,.85,.14,i3,K.metal,{eks:`z`,n:14,kapak:0});e.engel(0,1.25,-1.55,1.64,1.8,6.6),e.sil(0,2.2,-5.35,.88,.62,2107436,K.metal,{eks:`z`,n:14}),e.sil(0,2.2,-5.43,.62,.1,2831674,K.metal,{eks:`z`,n:14}),e.sil(0,2.2,-5.5,.14,.1,i3,K.metal,{eks:`z`,n:8}),e.sil(0,2.95,-4.95,.25,.8,2107436,K.metal,{n:10}),e.sil(0,3.7,-4.95,.27,.55,2107436,K.metal,{n:10,r2:.52}),e.sil(0,4.25,-4.95,.55,.1,i3,K.metal,{n:10}),t.baca=t3(0,4.45,-4.95),e.sil(0,2.95,-2.9,.34,.42,i3,K.metal,{n:10}),e.sil(0,3.37,-2.9,.34,.2,i3,K.metal,{n:10,r2:.1}),e.sil(0,2.95,-.9,.38,.36,n3,K.metal,{n:10}),e.sil(0,3.31,-.9,.38,.2,i3,K.metal,{n:10,r2:.14}),e.kutu(0,3,-1.85,.36,.12,.3,i3,K.metal),e.kutu(0,3.12,-1.85,.06,.34,.3,i3,K.metal),e.sil(0,3.12,-1.85,.15,.22,i3,K.metal,{n:8,r2:.07}),e.sil(.25,2.95,.35,.05,.42,i3,K.metal,{n:6}),t.duduk=t3(.25,3.45,.35),e.kutu(0,.74,-5.55,2.9,.5,.22,r3,K.duz);for(let t=-4;t<=4;t++)e.cubuk([t*.14,.84,-5.6],[t*.34,.1,-6.35+Math.abs(t)*.11],.1,r3,K.duz);e.cubuk([-1.36,.1,-5.9],[0,.08,-6.38],.12,r3),e.cubuk([1.36,.1,-5.9],[0,.08,-6.38],.12,r3),e.engel(0,.1,-5.9,2.7,1,.7),e.kutu(0,3.02,-5.4,.5,.12,.4,q.koyuDemir,K.metal),e.kutu(0,3.12,-5.42,.52,.52,.5,i3,K.metal),e.kutu(0,3.18,-5.69,.4,.4,.05,0xfff2c4,K.isik),t.far=t3(0,3.38,-5.75);for(let t of[-1,1])e.kutu(t*1.28,1.25,-1.6,.62,.06,7.2,q.demir,K.metal,{k:1}),e.kutu(t*1.22,.55,-4.35,.5,.56,1.1,n3,K.metal),e.kutu(t*1.22,.53,-4.35,.54,.6,.12,i3,K.metal),e.cubuk([t*.86,2.75,-4.6],[t*.86,2.75,1.6],.06,i3,K.metal),e.kutu(t*1.3,.62,1.4,.42,.5,.9,r3,K.duz);let n=1.85,r=1.62;for(let t of[-1,1]){e.kutu(t*r,1.25,2.95,.12,.98,2.2,r3,K.duz,{k:1}),e.kutu(t*r,2.18,2.95,.2,.08,2.2,a3,K.tahta),e.kutu(t*r,3.3,3.55,.12,.5,3.4,r3,K.duz,{k:1});for(let n of[1.92,4.05])e.kutu(t*r,2.2,n,.12,1.12,.14,r3,K.duz,{k:1});e.kutu(t*r,1.25,5.18,.12,2.1,.14,r3,K.duz,{k:1}),e.kutu(t*1.685,1.42,2.95,.02,.62,1.7,i3,K.duz),e.kutu(t*1.695,1.48,2.95,.02,.5,1.58,r3,K.duz),e.yazi(`NIGHTHAWK`,t*1.7100000000000002,1.73,2.95,.4,a3,{ry:t*Math.PI/2,en:1.45}),e.kutu(t*1.6800000000000002,1.6,4.1,.05,1.5,.05,i3,K.metal),p3(e,t*1.62,4.62,.95)}{let t=0x9a6b42,n=1.9200000000000002;e.kutu(0,1.25,n,3.12,1.13,.02,t,K.tahta),e.kutu(0,3.38,n,3.12,.4,.02,t,K.tahta),e.kutu(0,2.41,n,1.52,.95,.02,t,K.tahta);for(let n of[-1,1])e.kutu(n*1.55,1.25,2.95,.02,.92,2.16,t,K.tahta),e.kutu(n*1.55,3.32,3.55,.02,.46,3.36,t,K.tahta);e.kutu(0,3.74,3.55,3.1,.05,3.7,8214070,K.tahta,{yon:`z`})}e.kutu(0,1.25,n,3.3,1.16,.12,r3,K.duz,{k:1}),e.kutu(0,3.36,n,3.3,.44,.12,r3,K.duz,{k:1}),e.kutu(0,2.41,n,1.56,.95,.12,r3,K.duz,{k:1});for(let t of[-1,1])e.kutu(t*1.56,2.41,n,.12,.95,.12,r3,K.duz),e.engel(t*1.2,2.41,n,.8,.95,.08);e.kutu(0,3.8,3.55,3.66,.1,3.9,n3,K.oluk,{k:1,yon:`z`}),e.kutu(0,3.9,3.55,2.3,.1,3.9,n3,K.oluk,{yon:`z`}),e.kutu(0,3.74,5.45,3.66,.12,.1,i3,K.metal),e.sil(0,2.2,1.9,.8,.1,2107436,K.metal,{eks:`z`,n:14}),e.kutu(0,1.34,2,1.16,.92,.2,2567988,K.metal),e.kutu(0,1.52,2.1,.72,.52,.02,0xff7a2a,K.isik),e.kutu(0,1.46,2.12,.84,.07,.08,q.demir,K.metal),e.kutu(0,2.04,2.12,.84,.07,.08,q.demir,K.metal);for(let t of[-1,1])e.kutu(t*.4,1.5,2.12,.07,.56,.08,q.demir,K.metal);t.ocak=t3(0,1.78,2.12);for(let[t,n,r]of[[-.36,2.72,.17],[.05,2.8,.2],[-.36,3.12,.13]])e.sil(t,n,1.98,r+.03,.08,i3,K.metal,{eks:`z`,n:12}),e.sil(t,n,2.06,r,.015,q.beyaz,0,{eks:`z`,n:12});for(let[t,n,r]of[[-.36,2.72,.17],[.05,2.8,.2],[-.36,3.12,.13]]){for(let i=0;i<=8;i++){let a=2.2-i*.55,o=i%2?.82:.76;e.kutu(t-Math.sin(a)*r*o,n+Math.cos(a)*r*o-.012,2.078,i%2?.008:.014,i%2?.024:.036,.004,i>6?q.kizil:2764595,0,{rz:a})}e.sil(t,n,2.07,r*.1,.035,2764595,0,{eks:`z`,n:8})}e.yazi(`COAL`,-.36,2.655,2.081,.036,2764595),e.yazi(`SPEED`,.05,2.72,2.081,.04,2764595),e.yazi(`STEAM`,-.36,3.07,2.081,.028,2764595);for(let t=0;t<6;t++)e.kutu(-.3+t*.12,1.52,2.115,.028,.5,.028,q.koyuDemir,K.metal);for(let t=0;t<9;t++)e.tas(-.3+t*.075,1.555,2.112,.11,.1,.04,t%3?3811878:0xc2481f,K.komur,{t,dip:1,det:0});for(let[t,n]of[[-.18,.16],[.02,.2],[.2,.14]])e.kutu(t,1.6,2.106,n,.3,.006,0xffd25e,K.isik,{dar:.1,darz:1});t.ibre=[t3(-.36,2.72,2.09),t3(.05,2.8,2.09)],e.cubuk([-.7,2.4,2],[-.7,3.3,2],.05,i3,K.metal),e.cubuk([.36,2.4,2],[.36,3.1,2],.05,i3,K.metal),e.kutu(-.62,2.38,2.04,.16,.06,.1,q.kizil),e.kutu(.36,2.36,2.04,.16,.06,.1,q.kizil),e.kutu(1.06,1.25,2.2,.3,.72,.34,q.demir,K.metal,{k:1}),e.kutu(1.06,1.97,2.2,.34,.06,.4,i3,K.metal),e.kutu(.62,1.25,2.1,.2,.66,.24,q.demir,K.metal),e.kutu(1.22,1.25,3.5,.42,.5,.42,q.tahta2,K.tahta,{k:1}),e.kutu(1.22,1.75,3.5,.5,.08,.5,r3,K.bez),e.kutu(.5,3.12,2.35,.025,.68,.025,q.ip,K.bez),e.kutu(.5,3,2.35,.07,.14,.07,q.kizil,K.duz),t.ip=t3(.5,3.08,2.35),t.gaz=t3(1.06,2,2.2),t.frenK=t3(.62,1.9,2.1),t.surucu=t3(1.02,1.25,2.98),my(e,-1.15,3.24,3.2),t.isik=t3(-1.1,3.2,3.2),t.fenerler=[t3(-1.15,3.4,3.2)],f3(e,5.5,1),e.kutu(-1.24,1.25,2.34,.52,.56,.34,q.tahta2,K.tahta,{k:1}),e.kutu(-1.24,1.81,2.34,.5,.2,.27,0xc8322a,K.metal,{k:1}),e.kutu(-1.24,2.01,2.34,.52,.05,.29,0xa3261f,K.metal),e.kutu(-1.24,1.94,2.485,.09,.07,.02,i3,K.metal);for(let t of[-1,1])e.kutu(-1.24+t*.12,2.06,2.34,.025,.06,.025,q.demir,K.metal);e.kutu(-1.24,2.11,2.34,.27,.025,.03,q.demir,K.metal),e.cubuk([-1.42,2.08,2.3],[-1.06,2.09,2.42],.035,0xb8c0c6,K.metal,{w:.02}),e.yazi(`TOOLS`,-1.24,1.875,2.478,.055,a3),t.alet=t3(-1.24,1.95,2.36),t.teker=[[-3.9,.4],[-1.75,.7],[-.1,.7],[1.55,.7],[4.1,.42]],t.kol=[-1.75,-.1,1.55]}},komur:{boy:6.4,b:1.9,kur:function(e,t){d3(e,6.4),f3(e,-3.2,-1),f3(e,3.2,1);let n=r3;e.kutu(-1.55,1.25,-.2,.1,1.5,5,n,K.duz,{k:1}),e.kutu(.5,1.25,.05,.1,1.5,4.5,n,K.duz,{k:1}),e.kutu(-.52,1.25,2.3,2.16,1.5,.1,n,K.duz,{k:1}),e.kutu(-1.55,2.75,-.2,.16,.08,5.05,i3,K.metal),e.kutu(.5,2.75,.05,.16,.08,4.55,i3,K.metal),e.kutu(-.52,2.75,2.3,2.2,.08,.16,i3,K.metal);for(let t of[-1,1])e.kutu(-.52+t*.78,1.25,-2.2,.56,1.1,.1,n,K.duz,{k:1});e.kutu(-.52,1.25,-2.2,1.1,.3,.1,n,K.duz,{k:1}),e.yazi(`9`,-1.61,2,-.2,1.05,a3,{ry:-Math.PI/2}),e.yazi(`9`,.56,2,.3,.9,a3,{ry:Math.PI/2}),e.kutu(1.58,2.15,0,.07,.07,5.2,i3,K.metal),e.kutu(1.58,1.7,0,.05,.05,5.2,q.demir,K.metal);for(let t=-2;t<=2;t++)e.kutu(1.58,1.25,t*1.29,.07,.95,.07,q.demir,K.metal);e.engel(1.6,1.25,0,.08,1,5.2),e.kutu(-1.58,1.25,-2.95,.06,.9,.06,q.demir,K.metal),t.yigin=t3(-.52,1.27,.05),t.al=t3(-.52,1.85,-2.1),t.teker=[[-2.45,.42],[-1.25,.42],[1.25,.42],[2.45,.42]]}},yuk:{boy:11.4,b:3.9,kur:function(e,t){d3(e,11.4),f3(e,-5.7,-1),f3(e,5.7,1);let n=2.55,r=1.25;for(let t of[-1,1]){for(let i of[-1,1]){e.kutu(t*1.56,r,i*4.7,.1,n,1.8,s3,K.tahta,{k:1,yon:`z`}),e.kutu(t*1.56,r,i*2.9,.1,1.1,1.8,s3,K.tahta,{k:1,yon:`z`}),e.kutu(t*1.56,3.15,i*2.9,.1,.65,1.8,s3,K.tahta,{k:1,yon:`z`}),e.kutu(t*1.56,2.35,i*2.9,.18,.07,1.8,a3,K.tahta),e.engel(t*1.56,2.35,i*2.9,.06,.8,1.8),e.kutu(t*1.56,r,i*1.75,.12,n,.5,s3,K.tahta,{k:1,yon:`y`});for(let a of[1.55,3.78,5.55])e.kutu(t*1.63,r,i*a,.07,n,.14,3629907,K.tahta,{yon:`y`})}e.kutu(t*1.56,3.45,0,.1,.35,3.1,s3,K.tahta,{k:1,yon:`z`}),e.kutu(t*1.68,3.53,.9,.06,.1,5.2,q.koyuDemir,K.metal),e.it(t*1.7,1.27,2.62),e.kutu(0,0,0,.07,2.3,2.2,5014642,K.tahta,{yon:`y`}),e.kutu(t*.04,.2,0,.05,.16,2.1,a3,K.tahta),e.kutu(t*.04,1.95,0,.05,.16,2.1,a3,K.tahta),e.cubuk([t*.045,.3,-1],[t*.045,2,1],.14,a3,K.tahta,{w:.04}),e.cek(),p3(e,t*1.6,0,1.3),e.yazi(`SAN ESPERANZA`,t*1.62,2.8,-4.7,.26,a3,{ry:t*Math.PI/2,en:1.6}),e.yazi(`LINE`,t*1.62,2.45,-4.7,.26,a3,{ry:t*Math.PI/2}),e.kutu(-1.08,r,t*5.62,.95,n,.1,s3,K.tahta,{k:1,yon:`y`}),e.kutu(1.08,r,t*5.62,.95,n,.1,s3,K.tahta,{k:1,yon:`y`}),e.kutu(0,3.45,t*5.62,1.3,.35,.1,s3,K.tahta,{k:1});for(let n of[-.66,.66])e.kutu(n,r,t*5.66,.1,2.2,.14,a3,K.tahta);e.kutu(t*.84,3.78,0,1.76,.1,11.8,8276533,K.oluk,{rz:-t*.1,yon:`z`});let i=-t*1.18;for(let n=.5;n<4.1;n+=.36)e.kutu(i,n,t*5.86,.5,.05,.05,q.demir,K.metal);for(let n of[-.27,.27])e.kutu(i+n,.35,t*5.86,.05,3.95,.05,q.demir,K.metal);u3(e,i,.1,t*5.95,.7,4.35,.5,[0,-t])}e.kutu(0,3.9,0,.7,.06,11.6,q.acik,K.tahta,{yon:`z`}),e.engel(0,3.8-.06,0,3.2,.2,11.7);for(let t of[.55,1.25])e.kutu(-1.24,r+t,-4.45,.52,.06,2.1,q.acik,K.tahta,{k:1});for(let t of[-5.4,-3.45])e.kutu(-1.24,r,t,.5,1.5,.08,q.tahta2,K.tahta);e.kutu(1.22,r,-4.45,.5,.46,2.1,q.tahta2,K.tahta,{k:1}),e.kutu(1.22,1.71,-4.45,.54,.06,2.14,q.acik,K.tahta),e.kutu(1.48,2.2,-4.5,.03,.7,1,q.krem,0),e.kutu(1.46,2.5,-4.5,.03,.04,.7,q.kizil,0,{rx:.3}),my(e,0,3.1799999999999997,-2.4),my(e,0,3.1799999999999997,2.4),t.fenerler=[t3(0,3.35,-2.4),t3(0,3.35,2.4)],t.isik=t3(0,3,0),t.teker=[[-4.6,.42],[-3.2,.42],[3.2,.42],[4.6,.42]]}},ekip:{boy:10.6,b:3.6,kur:function(e,t){d3(e,10.6),f3(e,-5.3,-1),f3(e,5.3,1);let n=1.25;for(let t of[-1,1]){e.kutu(t*1.56,n,0,.1,.95,8.8,m3,K.tahta,{k:1,yon:`z`}),e.kutu(t*1.56,3.2,0,.1,.6,8.8,m3,K.tahta,{k:1,yon:`z`}),e.kutu(t*1.63,2.09,0,.08,.1,8.9,a3,K.tahta),e.kutu(t*1.63,3.2,0,.08,.1,8.9,a3,K.tahta),e.kutu(t*1.62,1.37,0,.04,.07,8.6,i3,K.metal);for(let n=0;n<6;n++){let r=-4.05+n*1.62;e.kutu(t*1.56,2.2,r,.12,1,n%5?.42:.7,h3,K.tahta,{k:1,yon:`y`})}for(let n=0;n<5;n++){let r=-3.24+n*1.62;e.kutu(t*1.56,2.67,r,.05,.05,1.2,a3,K.tahta),e.engel(t*1.56,2.2,r,.06,1,1.25),n%2==0&&e.kutu(t*1.48,2.9699999999999998,r,.05,.26,1.2,0xe5b23c,K.bez,{dar:1})}e.yazi(`CREW CAR`,t*1.625,3.52,0,.3,a3,{ry:t*Math.PI/2,en:2.4}),e.kutu(-1.08,n,t*4.4,.95,2.5,.1,m3,K.tahta,{k:1,yon:`y`}),e.kutu(1.08,n,t*4.4,.95,2.5,.1,m3,K.tahta,{k:1,yon:`y`}),e.kutu(0,3.4,t*4.4,1.3,.4,.1,m3,K.tahta,{k:1});for(let r of[-.66,.66])e.kutu(r,n,t*4.46,.1,2.15,.12,a3,K.tahta);for(let r of[-1,1])e.kutu(r*1.1,2.2,t*5.2,.9,.07,.07,i3,K.metal),e.kutu(r*1.1,1.75,t*5.2,.9,.05,.05,q.demir,K.metal),e.kutu(r*.68,n,t*5.2,.07,1,.07,q.demir,K.metal),e.kutu(r*1.52,n,t*5.2,.07,2.55,.07,q.demir,K.metal),e.engel(r*1.1,n,t*5.2,.9,1,.08);p3(e,t*1.62,4.8,.7),p3(e,t*1.62,-4.8,.7),e.kutu(t*.84,3.75,0,1.76,.1,11,3359306,K.oluk,{rz:-t*.1,yon:`z`});for(let r of[-2.9,.1])for(let i of[.28,1.32])if(!(t>0&&r>0)){e.kutu(t*1.12,n+i,r,.78,.1,2,q.tahta2,K.tahta,{k:1}),e.kutu(t*1.12,n+i+.1,r,.74,.13,1.92,i>1?q.mavi:q.kizil,K.bez),e.kutu(t*1.12,n+i+.2,r-.72,.6,.12,.36,q.beyaz,K.bez);for(let i of[-1,1])e.kutu(t*.75,n,r+i,.07,1.75,.07,q.koyu,K.tahta)}}e.kutu(0,3.87,0,.7,.06,10.8,q.acik,K.tahta,{yon:`z`}),e.engel(0,3.71,0,3.2,.2,10.9),e.kutu(0,1.255,0,1,.02,8,8142645,K.bez),e.sil(1.02,n,1,.3,.62,q.koyuDemir,K.metal,{n:10,k:1}),e.kutu(.74,1.45,1,.04,.2,.26,0xff8a32,K.isik),e.sil(1.02,1.87,1,.09,2.5,q.koyuDemir,K.metal,{n:8}),e.sil(1.02,4.25,1,.17,.14,q.koyuDemir,K.metal,{n:8}),t.soba=t3(1.02,4.55,1),e.sil(1.02,1.8900000000000001,1,.12,.16,q.mavi,K.metal,{n:10,r2:.09}),e.kutu(1.12,1.97,3,.76,.07,1.5,q.acik,K.tahta,{k:1});for(let t of[-.6,.6])e.kutu(1.12,n,3+t,.5,.72,.08,q.tahta2,K.tahta);e.sil(1.2,2.04,3.2,.05,.1,q.beyaz,0,{n:8}),e.kutu(1.1,2.04,2.8,.34,.015,.26,q.krem,0,{ry:.3}),e.kutu(.55,n,3,.34,.42,.34,q.tahta2,K.tahta,{k:1}),e.kutu(-1.14,n,3,.74,.5,1.7,q.tahta2,K.tahta,{k:1}),e.kutu(-1.14,1.75,3,.72,.12,1.7,q.yesil,K.bez),my(e,0,3.15,-1.6),my(e,0,3.15,1.8),t.fenerler=[t3(0,3.25,-1.6),t3(0,3.25,1.8)],t.isik=t3(0,2.95,0),t.teker=[[-3.9,.42],[-2.6,.42],[2.6,.42],[3.9,.42]]}}},l3=.5,u3=(e,t,n,r,i,a,o,s)=>e.engel(t,n,r,i,a,o,0,{mer:s});function d3(e,t,n=q.koyuDemir){e.kutu(0,.78,0,1.5,.34,t-.3,n,K.metal),e.kutu(0,1.1,0,3.2,.15,t,q.tahta2,K.tahta,{k:1,yon:`x`});for(let n of[-1,1])e.kutu(n*1.56,.96,0,.12,.2,t,i3,K.metal)}function f3(e,t,n){e.kutu(0,1.12,t+n*.24,1.5,.1,.56,q.demir,K.metal,{k:1})}function p3(e,t,n,r=1){let i=Math.sign(t);for(let[a,o]of[[.02,.2],[.42,.14],[.82,.06]])e.kutu(t+i*o,a,n,.3,.07,r,q.demir,K.metal);for(let a of[-1,1])e.kutu(t+i*.12,0,n+a*r/2,.07,1.15,.07,q.demir,K.metal,{rz:-i*-.1});u3(e,t+i*.16,-.7,n,.5,2.1,r+.1,[-i,0])}var m3=9187129,h3=7611951,g3={zirh:[0,e=>{for(let t of[-1,1]){e.yuz3([0,.05,-7.35],[t*1.75,.05,-5.9],[t*1.75,1.45,-5.8],4937054,K.metal),e.yuz3([0,.05,-7.35],[t*1.75,1.45,-5.8],[t*1.75,.05,-5.9],4937054,K.metal),e.yuz3([0,.05,-7.35],[0,1.75,-6.5],[t*1.75,1.45,-5.8],6121586,K.metal),e.yuz3([0,.05,-7.35],[t*1.75,1.45,-5.8],[0,1.75,-6.5],6121586,K.metal),e.cubuk([t*1.75,1.45,-5.82],[0,1.77,-6.52],.1,q.kizil,K.metal);for(let n of[.3,.6,.85])e.kutu(t*1.75*n,.5+n*.4,G(-7,-5.92,n)-.02,.09,.09,.09,q.sari,K.metal);e.cubuk([t*.9,.8,-6.1],[t*.9,.9,-5.4],.14,q.koyuDemir,K.metal)}e.cubuk([0,.06,-7.38],[0,1.78,-6.52],.1,q.demir,K.metal),e.engel(0,.1,-6.4,3,1.3,1.2)}],projektor:[0,e=>{e.kutu(0,3.66,-5.36,.16,.2,.16,q.koyuDemir,K.metal);for(let t of[-1,1])e.kutu(t*.42,3.86,-5.36,.07,.5,.14,q.koyuDemir,K.metal);e.kutu(0,3.84,-5.36,.9,.07,.14,q.koyuDemir,K.metal),e.sil(0,4.22,-5.75,.36,.62,2964034,K.metal,{eks:`z`,n:14,r2:.27}),e.sil(0,4.22,-5.78,.39,.08,i3,K.metal,{eks:`z`,n:14}),e.sil(0,4.22,-5.8,.33,.03,0xfffbe0,K.isik,{eks:`z`,n:14})}],kapi:[2,()=>{}],kule:[2,e=>{e.sil(0,3.86,0,.72,.1,q.koyuDemir,K.metal,{n:16}),e.sil(0,3.96,0,.16,.62,4015951,K.metal,{n:10}),e.engel(0,3.86,-.35,.5,.9,.3)}],ocak:[0,e=>{let t=3810080;e.kutu(0,1.25,1.94,1.5,.1,.5,t,K.metal);for(let n of[-1,1])e.kutu(n*.71,1.32,2.06,.12,1,.16,t,K.metal),e.kutu(n*.71,1.5,2.15,.08,.08,.04,i3,K.metal),e.kutu(n*.71,2.05,2.15,.08,.08,.04,i3,K.metal);e.kutu(0,2.27,2.06,1.54,.13,.18,t,K.metal),e.yazi(`BIG FIREBOX`,0,2.375,2.155,.085,i3)}],saglik:[2,e=>{e.it(-1.44,2.35,4.6,Math.PI/2),e.kutu(0,0,0,.72,.8,.26,0xf2efe6,K.tahta),e.kutu(0,.03,.135,.64,.74,.02,0xffffff,0),e.kutu(0,.31,.15,.34,.11,.015,0xc8322a,0),e.kutu(0,.195,.15,.11,.34,.015,0xc8322a,0),e.kutu(.26,.35,.155,.03,.12,.03,i3,K.metal),e.cek()}],kazan:[0,e=>{for(let t of[-1,1])for(let n of[-3.9,-2.2,-.5,1]){e.kutu(t*.92,1.72,n,.1,1,1.5,6713722,K.metal,{rz:t*-.06});for(let[r,i]of[[-.6,.12],[.6,.12],[-.6,.84],[.6,.84]])e.kutu(t*.985,1.72+i,n+r,.05,.08,.08,i3,K.metal)}}]},_3=class{constructor(e){this.D=e,this.V=[],this.aci=0;let t={};for(let e of[.4,.42,.7]){let n=new y0;for(let t of[-1,1])if(n.sil(t*.76-.07,0,0,e,.14,e>.6?r3:q.koyuDemir,K.metal,{eks:`x`,n:14}),n.sil(t*.76+(t>0?-.12:.06),0,0,e+.06,.06,q.demir,K.metal,{eks:`x`,n:14}),n.sil(t*.84-.04,0,0,e*.3,.08,e>.6?i3:q.demir,K.metal,{eks:`x`,n:8}),e>.6)for(let r=0;r<3;r++)n.kutu(t*.84,-e*.84,0,.03,e*1.68,.1,0xc75746,0,{rx:r*Math.PI/3});n.sil(-.7,0,0,.07,1.4,q.koyuDemir,K.metal,{eks:`x`,n:6}),t[e]=n.geo()}this.tekG=t,this.takili={},this.takM={};for(let e of[`lok`,`komur`,`yuk`])this.ekle(e,t);let n=new y0;n.kutu(0,-.07,-.1,.06,.14,3.6,0xc9ced2,K.metal);let r=n.geo();this.kol=[-1,1].map(e=>{let t=new _s(r,r0);return t.castShadow=!0,this.V[0].g.add(t),t.userData.i=e,t});let i=(e,t)=>{let n=new y0;return n.kutu(0,0,0,.05,e,.05,q.demir,K.metal),n.kutu(0,e-.02,0,.1,.16,.1,t,0),c0(n)},a=this.V[0].B;this.gazM=i(.46,q.kizil),this.gazM.position.copy(a.gaz),this.frenM=i(.42,i3),this.frenM.position.copy(a.frenK),this.V[0].g.add(this.gazM,this.frenM),this.ibre=a.ibre.map((e,t)=>{let n=new y0;n.kutu(0,-.02,0,.018,t?.18:.15,.01,q.kizil);let r=new _s(n.geo(),r0);return r.position.copy(e),this.V[0].g.add(r),r});{let e=new y0,t=this.V[1].B;e.kutu(0,0,0,1.96,1.2,4.3,q.komur,K.komur,{dar:.7,darz:.82,alt:0});for(let t=0;t<14;t++)e.kutu(-.7+t*37%14/10,1.1,-1.6+t*53%32/10,.3,.22,.3,3355708,K.komur,{ry:t,rx:t*.7});this.yigin=new _s(e.geo(),r0),this.yigin.position.copy(t.yigin),this.V[1].g.add(this.yigin),this.yiginK={x:-.52,y:1.3,z:.05,hx:.95,hy:.05,hz:2.1,c:1,s:0,yaw:0},this.V[1].C.kol.push(this.yiginK)}{let e=new y0,t=new si,n=new si;e.kutu(0,0,0,.5,.1,.5,4015951,K.metal);for(let t of[-1,1])e.kutu(t*.22,.08,0,.07,.42,.2,4015951,K.metal);e.kutu(0,.1,.52,.1,.1,.7,q.koyuDemir,K.metal),e.sil(0,.06,.95,.2,.1,r3,K.bez,{n:10}),e.yuz3([-.62,.1,-.3],[.62,.1,-.3],[.62,.82,-.36],5858670,K.metal),e.kutu(-.44,.05,-.32,.46,.85,.05,5858670,K.metal),e.kutu(.44,.05,-.32,.46,.85,.05,5858670,K.metal);let r=c0(e);t.add(r),t.position.set(0,4.58,0);let i=new y0;for(let e=0;e<6;e++){let t=e*1.047;i.sil(Math.cos(t)*.055,Math.sin(t)*.055,-1.25,.022,1.05,7173758,K.metal,{eks:`z`,n:8})}for(let e of[-1.2,-.75,-.3])i.sil(0,0,e,.095,.05,i3,K.metal,{eks:`z`,n:12});i.sil(0,0,-.24,.13,.5,9398828,K.metal,{eks:`z`,n:12}),i.kutu(0,.12,-.02,.1,.2,.2,9398828,K.metal),i.kutu(.2,-.03,.1,.16,.05,.05,q.demir,K.metal),i.kutu(.28,-.1,.1,.05,.14,.05,o3,K.tahta);for(let e of[-1,1])i.cubuk([e*.07,-.02,.24],[e*.14,-.06,.46],.05,o3,K.tahta);n.add(c0(i)),n.position.set(0,.42,0),t.add(n),this.kule=t,this.namlu=n,t.visible=!1,this.V[2].g.add(t),this.V[2].B.koltuk=t3(0,3.95,1.02),this.V[2].B.kule=t3(0,4.95,.2)}this.kapilar=[];for(let[e,t,n,r]of[[1.52,0,3,0],[-1.52,0,3,0],[0,5.55,1.24,1],[0,-5.55,1.24,1]]){let i=new y0;r?i.kutu(0,0,0,n,2.16,.07,7174530,K.metal):i.kutu(0,0,0,.07,2.18,n,7174530,K.metal);for(let e of[.12,1,1.9])r?i.kutu(0,e,0,n-.04,.12,.11,4937054,K.metal):i.kutu(0,e,0,.11,.12,n-.04,4937054,K.metal);for(let e of[-1,1])for(let t of[.15,1.03,1.93])r?i.kutu(e*n*.42,t,0,.06,.06,.14,i3,K.metal):i.kutu(0,t,e*n*.44,.14,.06,.06,i3,K.metal);let a=new _s(i.geo(),r0);a.castShadow=a.receiveShadow=!0,a.position.set(e,1.27,t),a.visible=!1,this.V[2].g.add(a),this.kapilar.push({m:a,x:e,z:t,w:n,r,a:0})}this.far=new _u(0xffe2ae,0,95,.5,.7,1.1),this.far.position.copy(a.far),this.far.target.position.set(0,.4,-40),this.V[0].g.add(this.far,this.far.target),this.ates=new yu(0xff7a30,4,7,1.6),this.ates.position.copy(a.ocak).add(t3(0,.2,.6)),this.V[0].g.add(this.ates)}ekle(e,t){let n=c3[e],r=new y0,i={};n.kur(r,i);let a=c0(r),o=this.V.length;this.D.g.add(a);let s={M:new ir,Mi:new ir,yaw:0,v:t3(),kol:r.kol,boy:n.boy,x:0,y:0,z:0};J[o]=s;let c=this.V.length?this.V[o-1].on+this.V[o-1].t.boy/2+l3+n.boy/2:n.boy/2+.8;this.V.push({t:n,ad:e,g:a,B:i,C:s,on:c,tk:i.teker.map(([e,n])=>{let r=new _s(t[n],r0);return r.castShadow=!0,r.position.set(0,n,e),a.add(r),r.userData.r=n,r})}),this.boy=c+n.boy/2}tak(e){let t=JSON.stringify(e||{});if(this.takIm!==t){this.takIm=t;for(let t in g3){let n=!!e?.[t],r=this.takM[t];if(n&&!r){let[e,n]=g3[t],r=new y0;n(r);let i={v:e,kol:r.kol,m:r.p.length?c0(r):null};i.m&&this.V[e].g.add(i.m),this.V[e].C.kol.push(...r.kol),this.takM[t]=i}else if(!n&&r){r.m?.removeFromParent(),r.m?.traverse?.(e=>e.geometry?.dispose());let e=this.V[r.v].C.kol;for(let t of r.kol)e.splice(e.indexOf(t),1);delete this.takM[t]}}this.kule.visible=!!e?.kule;for(let t of this.kapilar)t.m.visible=!!e?.kapi;if(this.tk=e||{},e?.vagon&&this.V.length<4)this.ekle(`ekip`,this.tekG),this.V[3].g.position.copy(this.V[2].g.position);else if(!e?.vagon&&this.V.length>3){let e=this.V.pop();J.length=3,e.g.removeFromParent(),e.g.traverse(e=>{e.geometry&&!Object.values(this.tekG).includes(e.geometry)&&e.geometry.dispose()}),this.boy=this.V[2].on+this.V[2].t.boy/2}}}kuleBak(e,t){this.kule.rotation.y=e,this.namlu.rotation.x=W(t,-.6,.9)}kapiOynat(e,t){if(!this.tk?.kapi)return;let n=J[2],r=t3();for(let i of this.kapilar){let a=0;for(let t of e)r.copy(t).applyMatrix4(n.Mi),Math.hypot(r.x-i.x,r.z-i.z)<(i.r?1.5:2.1)&&r.y>.2&&r.y<3.6&&(a=1);i.a=G(i.a,a,1-Math.exp(-t*9)),i.r?i.m.position.x=i.x+i.a*1.2:i.m.position.z=i.z+i.a*-2.9}}guncelle(e,t,n){this.tak(e.parca);let r={},i={},a=new mr,o=new ln,s=t3(),c=t3(1,1,1),l=W(Math.abs(e.v)/8);for(let t=0;t<this.V.length;t++){let n=this.V[t],u=n.C,d=e.s-n.on;T_(d+n.t.b,r),T_(d-n.t.b,i);let f=r.x-i.x,p=r.y-i.y,m=r.z-i.z,h=Math.hypot(f,m),g=Math.atan2(-f,-m),_=Math.sin(d*.42+t)*.0035*l+Math.sin(d*.17+t*2)*.003*l;s.set((r.x+i.x)/2,(r.y+i.y)/2+Math.abs(Math.sin(d*.26+t))*.008*l,(r.z+i.z)/2),a.set(Math.atan2(p,h),g,_,`YXZ`),u.M.compose(s,o.setFromEuler(a),c),u.Mi.copy(u.M).invert(),u.yaw=g,u.x=s.x,u.y=s.y,u.z=s.z,u.v.set(-Math.sin(g)*e.v,p/h*e.v,-Math.cos(g)*e.v),n.g.position.copy(s).sub(this.D.mer),n.g.quaternion.copy(o);for(let t of n.tk)t.rotation.x=-e.s/t.userData.r}let u=-e.s/.7;for(let e of this.kol)e.position.set(e.userData.i*.99,.7+Math.cos(u+(e.userData.i>0?1.57:0))*.36,-.1+Math.sin(u+(e.userData.i>0?1.57:0))*.36);this.gazM.rotation.x=G(this.gazM.rotation.x,.45-e.gaz*1.1,1-Math.exp(-t*14)),this.frenM.rotation.x=G(this.frenM.rotation.x,e.fren?.5:-.4,1-Math.exp(-t*12)),this.ibre[0].rotation.z=G(2.2,-2.2,W(e.ocak/(e.parca?.ocak?x0.ocak.max:10))),this.ibre[1].rotation.z=G(2.2,-2.2,W(Math.abs(e.v)/12))+Math.sin(n*31)*.015*l;let d=W(e.komur/40),f=e.komur>0?.16+d*.95:.01;this.yigin.visible=e.komur>.01,this.yigin.scale.y=G(this.yigin.scale.y,f,1-Math.exp(-t*6)),this.yiginK.hy=f*.6,this.yiginK.y=1.27+f*.6,this.ates.intensity=e.ocak>.02?(1.6+3*W(e.ocak/5))*(.85+.15*Math.sin(n*13)*Math.sin(n*7.3)):.2}},v3=()=>new z,y3=v3(),b3=v3(),x3={},S3={},C3=class{constructor(e){this.sim=e,this.dogT=3,this.temT=5,this.atliT=50,this.surT=70}ekle(e,t,n={}){let r=this.sim.S,i=sv[e];if(r.canli.size>90)return null;let a={id:r.sonNo++,tip:e,f:-1,p:v3().copy(t),v:v3(),w:v3().copy(t),yaw:this.sim.r()*6.28,yer:0,can:i.can*(i.kacar?1:1+fv*Math.max(0,Math.floor(r.tren.s/U))),hal:`bos`,t:0,vur:0,bek:0,tak:0,sap:0,sapT:0,dus:0,...n};return r.canli.set(a.id,a),a}ses(e,t){if(!this.sim.konuk&&e)for(let n of this.sim.S.canli.values())n.hal!==`ol`&&n.w.distanceTo(e)<t&&(sv[n.tip].kacar?this.kac(n,e):this.uyandir(n))}uyandir(e){e.uyan||(e.uyan=1,this.sim.olay(`hirla`,{p:e.w,tip:e.tip}))}kac(e,t){let n=Math.atan2(e.w.x-t.x,e.w.z-t.z)+(this.sim.r()-.5)*.9;e.kx=Math.sin(n),e.kz=Math.cos(n),e.kacT>0||this.sim.olay(`kisne`,{p:e.w,tip:e.tip}),e.kacT=3.6+this.sim.r()*2.2}hasar(e,t,n,r){if(e.hal===`ol`)return!1;e.can-=t,e.aci=.14;let i=sv[e.tip];return i.kacar?this.kac(e,r||e.w):(this.uyandir(e),e.kiz=1),e.can>0?!1:(i.zehir&&this.sim.alanKoy(1,e.w,null),e.hal=`ol`,e.t=0,e.vur=0,e.nis=0,e.hiz=0,e.kim=n,this.sim.olay(`oldurdu`,{kim:n,tip:e.tip,p:e.w,id:e.id}),!0)}hedef(e){let t=null,n=1e9;for(let r of Object.values(this.sim.S.kisi)){if(!r.w||r.can<=0||r.yok)continue;let i=Math.hypot(r.w.x-e.w.x,r.w.z-e.w.z)+Math.abs(r.w.y-e.w.y)*.5;i<n&&(n=i,t=r)}return e.hd=n,t}adim(e){let t=this.sim,n=t.S,r=n.tren,i=Object.values(n.kisi).filter(e=>e.w&&Number.isFinite(e.w.x));if(!i.length)return;let a=[];for(let i of n.canli.values()){let o=sv[i.tip];if(i.aci=Math.max(0,(i.aci||0)-e),i.hal===`ol`){if(i.t+=e,i.v.x*=.9,i.v.z*=.9,e4(i,e,{r:.3,h:.5,basamak:.3}),h2(i.f,i.p,i.w),i.t>.62){if(n.canli.delete(i.id),o.les){let e=t.esyaKoy(o.les,i.f,i.p);e.yaw=i.yaw,e.gor=Ev(i),e.yer=1}if(o.binek){let e=this.ekle(`at`,i.w);e&&(e.gor=`at1`,e.yaw=i.yaw,this.kac(e,E3(this,i)))}if(i.tip===`banker`){let e=t.esyaKoy(`kagit`,i.f,y3.copy(i.p).setY(i.p.y+.6));e.no=i.koy}}continue}i.yanik>0&&(i.yanik-=e);let s=this.hedef(i);if(!s||i.hd>(o.binek?170:105))i.hiz=0,i.uyan=0;else if(a.push(i),i.vurT=Math.max(0,(i.vurT||0)-e),i.dus=Math.max(0,i.dus-e),i.yv=this.yavas(i,r),o.kacar?this.at(i,o,s,e):o.binek?this.atli(i,o,s,e):o.hucum?this.hucum(i,o,s,e):(this.insan(i,o,s,e),this.kapiDisi(i)),i.f<0&&Math.abs(r.v)>1.2&&J.length){let e=g2(0,i.w,y3),n=J[0].boy/2,a=r.v>0?-1:1;if(Math.abs(e.x)<1.9&&e.y<2.6&&e.z*a>n-1.2&&e.z*a<n+1.5){let n=Math.abs(r.v);(n>pv.ray||i.tip!==`iri`)&&(this.hasar(i,n*30*(t.pr(`zirh`)?1.6:1),r.surucu),i.v.set(J[0].v.x*.7+(e.x>0?5:-5),6,J[0].v.z*.7),i.yer=0,r.v*=t.pr(`zirh`)?.985:i.tip===`iri`||!o.insan?.82:.96,t.olay(`carpti`,{p:i.w}))}}}for(let e=0;e<a.length;e++)for(let t=e+1;t<a.length;t++){let n=a[e],r=a[t];if(n.f!==r.f)continue;let i=r.p.x-n.p.x,o=r.p.z-n.p.z,s=sv[n.tip].r+sv[r.tip].r+.12,c=i*i+o*o;if(c<s*s&&c>1e-5&&Math.abs(n.p.y-r.p.y)<1.5){let e=Math.sqrt(c),t=(s-e)/e*5;n.v.x-=i*t,n.v.z-=o*t,r.v.x+=i*t,r.v.z+=o*t}}if(this.dogur(e,i),this.ozelDogur(e,i),(this.azT=(this.azT??1)-e)<0){this.azT=.7;for(let e of i){let t=this.yakinSay(e.w)-pv.enCok;if(t<=0)continue;let r=t=>Math.hypot(t.w.x-e.w.x,t.w.z-e.w.z),a=[...n.canli.values()].filter(e=>(e.dog||![`haydut`,`banker`].includes(e.tip))&&!sv[e.tip].kacar&&e.hal!==`ol`&&r(e)<95&&i.every(t=>t.w.distanceTo(e.w)>(e.dog?24:38))).sort((e,t)=>(t.dog||0)-(e.dog||0)||r(t)-r(e));for(let e of a)if(n.canli.delete(e.id),--t<=0)break}}if(this.temT-=e,this.temT<0){this.temT=5;let e=Math.min(...i.map(e=>t1(e.w.x,e.w.z,x3).s)),t=Math.max(...i.map(e=>t1(e.w.x,e.w.z,x3).s));for(let r of n.canli.values()){let i=t1(r.w.x,r.w.z,x3).s;(i<e-260||r.dog&&(i<e-95||i>t+130)||r.w.y<-300)&&n.canli.delete(r.id)}let r=0,a=[...n.esya.values()].reverse();for(let t of a)t.f>=0||t.kim||(t1(t.p.x,t.p.z,x3).s<e-420||t.tip===`les_zombi`&&++r>34)&&n.esya.delete(t.id)}}yavas(e,t){let n=e.yanik>0?.7:1;if(this.sim.pr(`projektor`)&&e.f<0&&J.length){let t=g2(0,e.w,y3),r=-t.z-J[0].boy/2;r>0&&r<x0.projektor.uz&&Math.abs(t.x)<2.5+r*.42&&(n*=x0.projektor.yavas)}return n}yuru(e,t,n,r,i,a,o=9){if(i*=e.yv??1,e.ho){let a=e.w.x-e.ho.x,s=e.w.z-e.ho.z,c=Math.hypot(a,s),l=.78+t.r;c<l&&Math.abs(e.w.y-e.ho.y)<1.7&&(n=c>.05?a/c:1,r=c>.05?s/c:0,i=1+(l-c)*7,o=16)}if(e.f>=0){let t=J[e.f].yaw,i=Math.cos(-t),a=Math.sin(-t),o=n*i+r*a;r=-n*a+r*i,n=o}let s=e.yer?1-Math.exp(-a*o):.02;e.v.x+=(n*i-e.v.x)*s,e.v.z+=(r*i-e.v.z)*s;let c=e.p.x,l=e.p.z,u=e.f;e4(e,a,{r:t.r,h:t.h,basamak:.55,istek:i>.1?{x:n,z:r}:null,tirman:t.insan?1.9:0}),h2(e.f,e.p,e.w),e.f===u&&(e.hiz=Math.hypot(e.p.x-c,e.p.z-l)/a),i>.1&&e.hiz<i*.3?e.tak+=a:e.tak=Math.max(0,e.tak-a*2),e.dustu&&=0}bak(e,t,n,r,i=7){let a=Math.atan2(-t,-n);e.f>=0&&(a-=J[e.f].yaw),e.yaw+=Math.atan2(Math.sin(a-e.yaw),Math.cos(a-e.yaw))*(1-Math.exp(-r*i))}yol(e,t,n){let r=this.sim.bina;if(!r)return n.copy(t.w);let i=r(e.w.x,e.w.z),a=r(t.w.x,t.w.z);if(i===a)return n.copy(t.w);let o=i||a,s=(e=>e.x*o.c-e.z*o.s)({x:e.w.x-o.x,z:e.w.z-o.z}),c=(e.w.x-o.x)*o.s+(e.w.z-o.z)*o.c,l=Math.abs(s-o.kx)<.5,u=o.kx,d;return d=i?l||c>o.d-.2?o.d+1.6:o.d-1:l&&c>o.d-.4?o.d-1.4:o.d+1.5,!i&&c<o.d+.4&&(!l||c<0)&&(u=(s>0?1:-1)*(o.w+1.1),d=Math.abs(s)>o.w+.5?o.d+1.6:c),n.set(o.x+u*o.c+d*o.s,t.w.y,o.z-u*o.s+d*o.c)}insan(e,t,n,r){let i=this.sim.S,a=this.sim.r,o=e.hd,s=i.kizil?1.35:i.gece?1.15:1,c=n.w.x-e.w.x,l=n.w.z-e.w.z,u=n.w.y-e.w.y;if(e.ho=n.w,e.vur>0){e.vur-=r,this.bak(e,c,l,r),this.yuru(e,t,0,0,0,r,6),e.vur<.2&&!e.vurdu&&(e.vurdu=1,e.vurTr?this.sim.trenHasar(t.tren*(i.kizil?1.3:1),e.w,1):Math.hypot(c,l)<t.menzil+.45&&Math.abs(u)<1.9&&!a4(y3.copy(e.w).setY(e.w.y+1.3),b3.copy(n.w).setY(n.w.y+1.1))&&(t.sok&&(n.sok=ov.sure),t.zehir&&(n.zehir=av.sure),t.emer&&(e.can=Math.min(t.can*1.6,e.can+t.emer)),this.sim.canAzalt(n,t.hasar*(i.kizil?1.3:1),e.w,t.sok?`sok`:t.zehir?`zehir`:t.emer?`emer`:0)));return}if(!e.uyan){let i=t.gor*s*(n.sessiz?.7:1);if(e.lT=(e.lT||0)-r,o<i&&e.lT<=0&&(e.lT=.3)&&(o<5||i4(y3.copy(e.w).setY(e.w.y+1.5),b3.copy(n.w).setY(n.w.y+1.5))<0))this.uyandir(e);else{e.bek-=r,e.bek<0&&(e.bek=2+a()*5,e.gx=a()<.5?0:Math.sin(e.gy=a()*6.28),e.gz=e.gx?Math.cos(e.gy):0),e.gx&&this.bak(e,e.gx,e.gz,r,3),o<60?this.yuru(e,t,e.gx||0,e.gz||0,e.gx?.55:0,r):e.hiz=0;return}}if(o>75){e.uyan=0;return}if(e.sesT=(e.sesT??a()*6)-r,e.sesT<0&&(e.sesT=4+a()*7,this.sim.olay(`hirla`,{p:e.w,tip:e.tip,az:1})),t.ates)return this.haydut(e,t,n,r,c,l,o);if(t.emer&&!i.gece&&!this.sim.bina?.(e.w.x,e.w.z)&&(e.gunT=(e.gunT||0)-r,e.gunT<0&&(e.gunT=.5,e.yanik=1,this.hasar(e,9,null,null),e.hal===`ol`)))return;if(Math.hypot(c,l)<t.menzil&&Math.abs(u)<1.7&&e.vurT<=0){e.vur=.45,e.vurdu=0,e.vurTr=0,e.vurT=t.ara,this.sim.olay(`saldir`,{p:e.w,tip:e.tip});return}let d=this.trenYani(e);if(d&&t.tren&&e.vurT<=0&&e.yer&&(e.f>=0?o>3.2:n.f>=0&&(u>1.3||e.tak>.25)||o>16)&&(e.trT=(e.trT??1.2)-r)<0){e.trT=pv.trenAra*(.75+a()*.5),e.vur=.45,e.vurdu=0,e.vurTr=1,e.vurT=t.ara,this.sim.olay(`saldir`,{p:e.w,tip:e.tip});return}if(t.sicrar&&e.yer&&o>3.5&&o<11&&(e.sicT=(e.sicT??1)-r)<0&&Math.abs(u)<4.5){e.sicT=2.6+a()*2.4;let t=Math.min(1,o/9);e.v.set(c/o*13*t,5.2+Math.max(0,u)*1.5,l/o*13*t),e.f>=0&&e.v.transformDirection(J[e.f].Mi).multiplyScalar(13*t),e.yer=0,e.ucT=.55,this.sim.olay(`hirla`,{p:e.w,tip:e.tip})}if(e.ucT>0){e.ucT-=r,this.bak(e,c,l,r,14),this.yuru(e,t,c/(o||1),l/(o||1),t.sicrar?12:15,r,2);return}t.emer&&o>6&&o<40&&(e.sicT=(e.sicT??2)-r)<0&&(e.sicT=4+a()*3,e.ucT=Math.min(1.1,o/15),e.v.y=4.5+Math.max(0,u)*1.6,e.yer=0,this.sim.olay(`yarasa`,{p:v3().copy(e.w)}));let f=o>16&&d&&t.tren?y3.copy(e.w):this.yol(e,n,y3),p=f.x-e.w.x,m=f.z-e.w.z,h=Math.hypot(p,m)||1;if(p/=h,m/=h,(h>.1&&e.f<0||e.f>=0)&&this.bak(e,p,m,r),e.tak>.4&&(e.tak=0,e.sap=a()<.5?-1:1,e.sapT=.7+a()*.8),e.sapT>0){e.sapT-=r;let t=e.sap*1.25,n=Math.cos(t),i=Math.sin(t),a=p*n+m*i;m=-p*i+m*n,p=a}e.yer&&!(n.f===2&&this.sim.pr(`kapi`)&&n.p&&n.p.y<3.4)&&u>.7&&u<3.4&&Math.hypot(c,l)<5.5&&e.dus<=0&&(n.f>=0||e.sapT>0)&&(e.dus=2+a()*2,e.v.y=Math.min(12.5,Math.max(7.4,Math.sqrt(44*(u+1.1)))),e.v.x=p*4,e.v.z=m*4,e.yer=0),this.yuru(e,t,p,m,Math.hypot(c,l)<t.menzil*.75&&Math.abs(u)<1.7?0:t.hiz*(i.kizil?1.3:i.gece?1.12:1)*(.88+e.id%7*.04),r)}trenYani(e){if(e.f>=0)return 1;for(let t=0;t<J.length;t++){let n=J[t];if(Math.hypot(n.x-e.w.x,n.z-e.w.z)>n.boy/2+3)continue;let r=g2(t,e.w,T3);if(Math.abs(r.x)<2.7&&Math.abs(r.z)<n.boy/2+.8)return 1}return 0}kapiDisi(e){if(e.f!==2||!this.sim.pr(`kapi`))return;let t=e.p;if(t.y<1||t.y>3.5||Math.abs(t.x)>1.45||Math.abs(t.z)>5.5)return;let n=Math.abs(t.z)>3.6;n?t.z=Math.sign(t.z)*5.9:t.x=(t.x<0?-1:1)*2.1,e.v.set(n?0:Math.sign(t.x)*3,1,0),e.yer=0}haydut(e,t,n,r,i,a,o){let s=this.sim.r,c=Math.hypot(i,a)||1,l=e.gorT>0?e.gordu:e.gordu=i4(y3.copy(e.w).setY(e.w.y+1.5),b3.copy(n.w).setY(n.w.y+1.35))<0;e.gorT=e.gorT>0?e.gorT-r:.2;let u=i/c,d=a/c;if(this.bak(e,u,d,r,9),l&&o<t.menzil){if(e.nis=(e.nis||0)+r,e.nis>1.05&&e.vurT<=0){e.vurT=t.ara*(.8+s()*.5),e.nis=.15;let r=s()<W(1.05-o/34,.12,.85)*(n.hizi>5?.5:n.hizi>2?.75:1);this.sim.olay(`haydutates`,{p:v3().copy(e.w).setY(e.w.y+1.4),h:v3().copy(n.w).setY(n.w.y+1.3),is:r}),r?this.sim.canAzalt(n,t.hasar,e.w):n.f>=0&&s()<.5&&this.sim.trenHasar(1,n.w)}e.yan=e.yan||1,(e.yanT=(e.yanT||0)-r)<0&&(e.yanT=1+s()*1.6,e.yan=s()<.5?-1:1,e.dur=s()<.45);let i=o<8?-1:o>18?.8:0,a=u;u=u*i-d*e.yan*.6,d=d*i+a*e.yan*.6;let c=Math.hypot(u,d)||1;this.yuru(e,t,u/c,d/c,e.dur&&o>8||e.nis>.5?0:t.hiz*.7,r)}else{e.nis=0;let i=this.yol(e,n,y3);u=i.x-e.w.x,d=i.z-e.w.z;let a=Math.hypot(u,d)||1;if(u/=a,d/=a,e.tak>.4&&(e.tak=0,e.sap=s()<.5?-1:1,e.sapT=1),e.sapT>0){e.sapT-=r;let t=u;u=-d*e.sap,d=t*e.sap}this.yuru(e,t,u,d,t.hiz,r)}}atli(e,t,n,r){let i=this.sim.r,a=this.sim.S,o=a.tren,s=e.hd;if(!e.uyan){if(s<t.gor)e.uyan=1,this.sim.olay(`hirla`,{p:e.w,tip:`haydut`});else{e.hiz=0;return}}e.yn??=i()<.5?-1:1,e.uz??=8+i()*7,e.kay??=-14+i()*24,(e.degT=(e.degT||0)-r)<0&&(e.degT=3+i()*4,e.uz=7+i()*8,e.kay=-16+i()*26);let c=t1(n.w.x,n.w.z,x3).s,l=t1(e.w.x,e.w.z,S3),u=l.s,d=l.u,f,p,m;if(n.f>=0&&Math.abs(o.v)>2.5){let n=c+e.kay,r=g1(u+24);Math.abs(u+24-r.s)<r.w+26&&o.v>0&&(n=Math.min(n,r.s-r.w-12)),d1(u+26,14)&&(e.git=1);let i=T_(u+8,w3),a=e.yn*e.uz,s=i.x+i.cs*a,l=i.z+i.sn*a;f=s-e.w.x,p=l-e.w.z,m=W(Math.abs(o.v)+(n-u)*.35,0,t.hiz*1.12),n<u-6&&o.v<4&&(m=2)}else{e.aci0=(e.aci0??Math.atan2(e.w.x-n.w.x,e.w.z-n.w.z))+r*.5*e.yn;let t=13+e.uz*.5;f=n.w.x+Math.sin(e.aci0)*t-e.w.x,p=n.w.z+Math.cos(e.aci0)*t-e.w.z,Math.abs(d+p*.1)<4&&(f+=e.yn*3),m=W(Math.hypot(f,p)*1.2,2,8.5)}if(e.git){if(e.can=Math.min(e.can,e.can),s>90){a.canli.delete(e.id);return}m=0}let h=Math.hypot(f,p)||1;if(e.tak>.5&&(e.tak=0,e.v.y=6.2,e.yer=0),this.bak(e,f/h,p/h,r,6),this.yuru(e,t,f/h,p/h,m,r,5),e.gorT=(e.gorT||0)-r,e.gorT<0&&(e.gorT=.3,e.gordu=s<t.menzil&&i4(y3.copy(e.w).setY(e.w.y+2.4),b3.copy(n.w).setY(n.w.y+1.35))<0),e.gordu){if(e.nis=(e.nis||0)+r,e.nis>.9&&e.vurT<=0){e.vurT=t.ara*(.8+i()*.6),e.nis=.2;let r=i()<W(.85-s/42,.1,.6)*(n.hizi>5?.5:.85);this.sim.olay(`haydutates`,{p:v3().copy(e.w).setY(e.w.y+2.2),h:v3().copy(n.w).setY(n.w.y+1.3),is:r}),r?this.sim.canAzalt(n,t.hasar,e.w):n.f>=0&&this.sim.trenHasar(1,n.w)}}else e.nis=0}at(e,t,n,r){let i=this.sim.r,a=e.hd;!(e.kacT>0)&&a<t.gor*(n.sessiz?.55:1)&&this.kac(e,n.w);let o=0,s=0,c=0;if(e.kacT>0){if(e.kacT-=r,e.otla=0,t1(e.w.x,e.w.z,x3),Math.abs(x3.u)>72||Math.abs(x3.u)<7){let t=T_(x3.s,S3),n=Math.sign(x3.u)*(Math.abs(x3.u)>72?-1:1);e.kx+=t.cs*n*r*4,e.kz+=t.sn*n*r*4;let i=Math.hypot(e.kx,e.kz);e.kx/=i,e.kz/=i}if(e.tak>.3){e.tak=0;let t=i()*2+1,n=Math.cos(t),r=Math.sin(t),a=e.kx*n+e.kz*r;e.kz=-e.kx*r+e.kz*n,e.kx=a}o=e.kx,s=e.kz,c=t.hiz*(e.can<t.can*.5?.7:1)}else{if(e.bek-=r,e.bek<0){e.bek=2+i()*5,e.otla=i()<.6;let t=i()*6.28;e.gx=Math.sin(t),e.gz=Math.cos(t)}e.otla||(o=e.gx||0,s=e.gz||0,c=1.1)}c&&this.bak(e,o,s,r,6),a<80||e.kacT>0?this.yuru(e,t,o,s,c,r,5):e.hiz=0}hucum(e,t,n,r){let i=this.sim.r,a=n.w.x-e.w.x,o=n.w.z-e.w.z,s=Math.hypot(a,o)||1;if(!e.uyan){if(e.hd<t.gor*(n.sessiz?.6:1)||e.kiz)e.uyan=1,this.sim.olay(`kisne`,{p:e.w,tip:e.tip});else{e.bek-=r,e.bek<0&&(e.bek=3+i()*4,e.otla=i()<.5,e.gy=i()*6.28),!e.otla&&e.gy?(this.bak(e,Math.sin(e.gy),Math.cos(e.gy),r,4),this.yuru(e,t,Math.sin(e.gy),Math.cos(e.gy),1,r)):e.hiz=0;return}}if(e.hd>80)e.uyan=e.kiz=0;else{if(e.otla=0,e.gecT=Math.max(0,(e.gecT||0)-r),e.vur>0&&(e.vur-=r),e.dx===void 0&&(e.dx=a/s,e.dz=o/s),e.gecT<=0){let t=Math.atan2(e.dx,e.dz),n=Math.atan2(a,o),i=Math.atan2(Math.sin(n-t),Math.cos(n-t)),s=t+W(i,-2.3*r,2.3*r);e.dx=Math.sin(s),e.dz=Math.cos(s),e.yavas=Math.abs(i)>.9}if(e.tak>.35){e.tak=0;let t=Math.atan2(e.dx,e.dz)+(i()<.5?1.6:-1.6);e.dx=Math.sin(t),e.dz=Math.cos(t),e.gecT=.8}s<t.menzil&&e.vurT<=0&&Math.abs(n.w.y-e.w.y)<1.8&&(e.vurT=t.ara,e.vur=.45,e.gecT=1.1,this.sim.canAzalt(n,t.hasar,e.w),this.sim.olay(`tekme`,{p:e.w})),this.bak(e,e.dx,e.dz,r,8),this.yuru(e,t,e.dx,e.dz,t.hiz*(e.yavas?.45:1),r,5)}}yakinSay(e,t=95){let n=0;for(let r of this.sim.S.canli.values())r.hal!==`ol`&&!sv[r.tip].kacar&&Math.hypot(r.w.x-e.x,r.w.z-e.z)<t&&n++;return n}dogur(e,t){let n=this.sim,r=n.S,i=n.r;if(this.dogT-=e,this.dogT>0)return;let a=Math.floor(r.tren.s/U),o=r.kizil?2:+!!r.gece;this.dogT=(o===2?1.5:o?3:7)/n.kat;let s=t[i()*t.length|0];if(s.can<=0)return;let c=t1(s.w.x,s.w.z,x3).s;if(c<90&&!o)return;let l=Math.round(c/U)*U;if(l>0&&Math.abs(c-l)<62||c<60&&!o||c>14940)return;let u=0;for(let e of r.canli.values())e.dog&&e.hal!==`ol`&&u++;if(u>=Math.min(pv.enCok,((o===2?pv.kizil:o?pv.gece:pv.gunduz)+pv.bolge[t0(c)])*n.kat)||r.canli.size>70||this.yakinSay(s.w,190)>=pv.enCok-2)return;let d=r.tren.v,f=s.f>=0&&d>3,p=c+(f?48+i()*34:(i()<.5?-1:1)*(26+i()*22)),m=(i()<.5?-1:1)*(f?3+i()*9:9+i()*26);if(p<40||Math.abs(p-Math.round(p/1e3)*1e3)<60&&p>500)return;let h=g1(p);if(Math.abs(p-h.s)<h.w+3||d1(p,12)||(e1(p,m,S3),n.bina?.(S3.x,S3.z)))return;let g=y4(i,a,o),_=this.ekle(g,y3.set(S3.x,S3.ry+w1(p,m)+.05,S3.z),{dog:1});_&&o&&(_.uyan=1)}ozelDogur(e,t){let n=this.sim,r=n.S,i=n.r,a=r.tren,o=t0(a.s),s=Math.round(a.s/U)*U;if(a.s<200||a.s>14800||s>0&&Math.abs(a.s-s)<90)return;let c=Object.values(r.canli.size?[...r.canli.values()]:[]).filter(e=>e.hal!==`ol`&&e.uyan).length;if((o===1||o===4||o===0&&a.s>2e3)&&(this.atliT-=e*(a.v>4?1:.15)*(o===1?1:.6),this.atliT<0&&a.v>5&&c<16)){this.atliT=pv.atli[0]+i()*pv.atli[1];let e=Math.round((2+(o>0?i()*1.6:0))*(1+(n.kat-1)*.7)),t=a.s-52,r=g1(t+20),s=i()<.5?-1:1;if(Math.abs(t+20-r.s)>r.w+40&&!d1(t,60)&&Math.abs(m1(t+60).s-t-40)>95){for(let n=0;n<e;n++){let e=(n%2?-s:s)*(10+n*2.5);e1(t-n*4,e,S3),this.ekle(`atli`,y3.set(S3.x,S3.ry+w1(t-n*4,e)+.1,S3.z),{uyan:1,yn:Math.sign(e),dog:1})}n.olay(`atlilar`,{n:e})}else this.atliT=6}if((o>=3||r.kizil)&&(this.surT-=e*(r.kizil?1.6:r.gece?1.1:.55),this.surT<0&&c<8)){this.surT=pv.buyuk[0]+i()*50;let e=t[i()*t.length|0],s=t1(e.w.x,e.w.z,x3).s,l=a.v>2&&e.f>=0,u=s+(l?70:42),d=i()<.5?-1:1,f=g1(u);if(Math.abs(u-f.s)<f.w+16||d1(u,20)||Math.abs(u-Math.round(u/1e3)*1e3)<80){this.surT=8;return}let p=Math.min(pv.enCok-Math.max(c,this.yakinSay(e.w,190)),Math.round(pv.buyuk[1]*n.kat)+(o===4?4:0));if(p<5){this.surT=12;return}let m=Math.floor(a.s/U);for(let e=0;e<p;e++){let e=u+(i()-.5)*26,t=d*(l?4+i()*12:14+i()*14);e1(e,t,S3),this.ekle(y4(i,m,r.gece),y3.set(S3.x,S3.ry+w1(e,t)+.05,S3.z),{dog:1,uyan:1})}n.olay(`suru`,{n:p})}}},w3={},T3=v3(),E3=(e,t)=>{let n=e.hedef(t);return n?n.w:t.w},e6=(e,t,n)=>new z(e,t,n),t6=class{constructor(e){this.S=null,this.olay=e,this.bos=0,this.suru=new C3(this),this.cok=0,this.bagli=new Map([[`ben`,{}]]),this.ayrilan={}}basla(e){this.uyar={},c1(e),this.S=function(e){return{tohum:e,t:0,gun:T0.basla,gunNo:0,kizil:0,tren:{s:0,v:0,gaz:0,fren:1,ocak:C0.baslangicOcak,komur:C0.baslangicVagon,can:b0.can,bozuk:0,parca:{},dolap:0,isi:0,kule:null,duduk:0,surucu:null,buhar:1},kapi:{},sandik:{},esya:new Map,sonNo:1,kisi:{},sonSiginak:0,yol:0,gorulen:{},canli:new Map,para:0,arandi:{},kasaAcik:{},kod:{},engel:{},alan:[]}}(e),this.r=f_(e+99),this.ayrilan={},this.hepT=0}gir(e,t,n){let r=this.S;this.bagli.set(e,{ad:t,is:n});let i=r.kisi[e];return i?i.ad=t:((i=this.ayrilan[e])?(delete this.ayrilan[e],r.kisi[e]=i,Object.assign(i,{ad:t,kurek:0,tasi:0,trende:0,yat:0,can:Math.max(i.can,cv.uyan),w:null})):(i=this.kisi(e),i.ad=t,this.istek(e,`is`,{ad:n,ilk:1})),i.korunma=r.t+6),i}cik(e){let t=this.S,n=t.kisi[e];this.bagli.delete(e),n&&(this.birakti(n),n.kurek&&(t.tren.komur=Math.min(b0.komurMax,t.tren.komur+1)),t.tren.surucu===e&&(t.tren.surucu=null,t.tren.duduk=0),delete t.kisi[e],this.ayrilan[e]=n)}birakti(e){let t=this.S.esya.get(e.tasi);e.tasi=0,t&&(t.kim=null,t.uyku=0,t.yer=0,t.f=e.f??-1,e.f>=0&&e.p?t.p.set(e.p.x,e.p.y+.6,e.p.z):e.w&&(t.f=-1,t.p.copy(e.w).y+=.6),t.v.set(0,0,0))}pr(e){return this.S.tren.parca[e]||0}get canMax(){return b0.can+x0.kazan.can*this.pr(`kazan`)}get ocakMax(){return this.pr(`ocak`)?x0.ocak.max:b0.ocakMax}trenHasar(e,t,n){let r=this.S.tren;r.can<=0||e<=0||(r.can=Math.max(0,r.can-e),this.olay(`trenhasar`,{n:e,c:n,p:t&&e6(t.x,t.y,t.z)}),r.can<=0&&(r.bozuk=1,r.gaz=0,this.olay(`bozuldu`,{})))}trenOnar(e){let t=this.S.tren,n=this.canMax;if(t.can>=n)return 0;let r=t.can;return t.can=Math.min(n,t.can+e),t.bozuk&&t.can>=n*b0.calis&&(t.bozuk=0,this.olay(`calisti`,{})),t.can-r}onEngel(e){for(let t of u1())if(t.s>e&&this.S.engel[t.no]!==0)return t;return null}engelVur(e,t,n){let r=this.S,i=(r.engel[e.no]??S0[e.tip].can)-t;r.engel[e.no]=Math.max(0,i);let a=T_(e.s),o=e6(a.x,a.y+.8,a.z);return this.olay(i>0?`engelvur`:`engelkirik`,{kim:n,no:e.no,tip:e.tip,p:o}),i<=0}patla(e,t){let n=this.S,r=nv.dinamit;this.olay(`patladi`,{p:e6(e.x,e.y,e.z)}),this.suru.ses(e,95);for(let i of[...n.canli.values()]){if(i.hal===`ol`)continue;let n=i.w.distanceTo(e);n<r.r&&(i.v.x+=(i.w.x-e.x)/(n+.5)*7,i.v.z+=(i.w.z-e.z)/(n+.5)*7,i.v.y+=5,i.yer=0,this.suru.hasar(i,r.hasar*(1-n/r.r*.7),t,e))}for(let t of Object.values(n.kisi))if(t.w&&t.can>0){let n=t.w.distanceTo(e);n<r.r*.8&&this.canAzalt(t,70*(1-n/r.r),e)}for(let i of u1())if(n.engel[i.no]!==0){let n=T_(i.s);Math.hypot(n.x-e.x,n.z-e.z)<r.r&&this.engelVur(i,999,t)}for(let r of this.kasalar?.()||[])!n.kasaAcik[r.no]&&r.p.distanceTo(e)<4.2&&this.istek(t,`kasa`,{no:r.no,kod:this.kod(r.no),p:r.cik,dis:r.dis});for(let t of n.esya.values())t.yan>.2&&t.tip===`dinamit`&&h2(t.f,t.p).distanceTo(e)<r.r&&(t.yan=.15);let i=99;for(let t of J)i=Math.min(i,Math.hypot(t.x-e.x,t.z-e.z)-t.boy/2);i<3&&this.trenHasar(12,e)}alanKoy(e,t,n){let r=this.S,i={t:e,p:e6(t.x,t.y,t.z),s:e?av.bulut:nv.molotof.sure,r:e?av.r:nv.molotof.r,kim:n,vT:0};r.alan.push(i),this.olay(`alan`,{t:e,p:i.p,s:i.s,r:i.r})}tehlike(e){let t=this.S;for(let n of[...t.esya.values()]){if(!(n.yan>0))continue;n.uyku=0,n.yan-=e;let r=h2(n.f,n.p,e6(0,0,0)),i=0;if(n.tip===`molotof`){if(n.yer)i=1;else for(let e of t.canli.values())if(e.hal!==`ol`&&Math.hypot(e.w.x-r.x,e.w.z-r.z)<.75&&r.y>e.w.y-.2&&r.y<e.w.y+2.3){i=1,this.suru.hasar(e,30,n.at_,r);break}}(i||n.yan<=0)&&(t.esya.delete(n.id),n.tip===`dinamit`?this.patla(r,n.at_):(r.y=Math.max(r.y-1.2,Math.min(r.y,E1(r.x,r.z)+(r.y>E1(r.x,r.z)+2?99:.05))),this.alanKoy(0,r,n.at_),this.suru.ses(r,30)))}for(let n=t.alan.length-1;n>=0;n--){let r=t.alan[n];if(r.s-=e,r.vT-=e,r.s<=0)t.alan.splice(n,1);else if(!(r.vT>0)){if(r.vT=.5,!r.t)for(let e of[...t.canli.values()])e.hal!==`ol`&&Math.hypot(e.w.x-r.p.x,e.w.z-r.p.z)<r.r&&Math.abs(e.w.y-r.p.y)<2.2&&(e.yanik=1.5,this.suru.hasar(e,nv.molotof.hasar*.5,r.kim,r.p));for(let e of Object.values(t.kisi))e.w&&e.can>0&&Math.hypot(e.w.x-r.p.x,e.w.z-r.p.z)<r.r*.85&&Math.abs(e.w.y-r.p.y)<2&&(r.t&&(e.zehir=Math.max(e.zehir||0,1.6)),this.canAzalt(e,r.t?3:7,r.p))}}for(let n of Object.values(t.kisi))n.sok>0&&(n.sok=Math.max(0,n.sok-e)),n.zehir>0&&(n.zehir=Math.max(0,n.zehir-e),(n.zT=(n.zT??.8)-e)<0&&(n.zT=.8,n.can>av.can&&this.canAzalt(n,av.can,null,`zehir`)));if((this.dirT=(this.dirT||0)-e)<0){this.dirT=.55;let e=this.direkler?.()||[];for(let n of e){for(let e of Object.values(t.kisi))e.w&&e.can>0&&Math.hypot(e.w.x-n.x,e.w.z-n.z)<ov.direkUz&&e.w.y-n.y<3&&(e.sok=ov.sure,this.canAzalt(e,ov.direk,n,`sok`));for(let e of t.canli.values())e.hal!==`ol`&&e.tip!==`elektrikli`&&Math.hypot(e.w.x-n.x,e.w.z-n.z)<ov.direkUz&&this.suru.hasar(e,22,null,n)}}}get kat(){return 1+cv.art*Math.max(0,Object.keys(this.S.kisi).length-1)}kisi(e){return this.S.kisi[e]??={kurek:0,tasi:0,trende:0,yuru:0,is:`engineer`,can:w0.can,canta:[...rv.canta],adet:{},sarj:{...rv.sarj},mermi:{...rv.mermi},heybe:[],heybeMax:rv.heybe,w:null,f:-1}}is(e){return hv[this.S.kisi[e]?.is]||{}}esyaKoy(e,t,n,r){let i={id:this.S.sonNo++,tip:e,f:t,p:n.clone?n.clone():new z(n.x,n.y,n.z),v:new z(r?.x||0,r?.y||0,r?.z||0),yaw:this.r()*6.28,yer:0,kim:null,uyku:0};return this.S.esya.set(i.id,i),i}parca(e,t){let n=this.S;if(n&&!n.gorulen[e]){n.gorulen[e]=1;for(let[e,n]of t.esya)this.esyaKoy(e,-1,n);for(let[e,n,r]of t.canli||[])this.suru.ekle(e,n,r),this.cok&&sv[e].insan&&e!==`banker`&&e!==`haydut`&&this.r()<(this.kat-1)*.6&&this.suru.ekle(e,e6(n.x+this.r()-.5,n.y,n.z+this.r()-.5),r)}}kod(e){return String(1e3+Math.floor(f_(this.S.tohum*17+e*971+3)()*9e3))}canAzalt(e,t,n,r){if(e.can<=0||this.S.t<(e.korunma||0))return;let i=Object.keys(this.S.kisi).find(t=>this.S.kisi[t]===e);e.can=Math.max(0,e.can-t),e.sonHasar=this.S.t,this.olay(`hasar`,{kim:i,n:t,p:n,can:e.can,tur:r}),e.can<=0&&(this.S.tren.surucu===i&&(this.S.tren.surucu=null),this.birakti(e),this.cok?(e.yat=cv.yerde,e.kurek=0,this.olay(`yatti`,{kim:i})):this.olay(`oldu`,{kim:i}))}cebe(e,t){let n=E0[t.tip];if(n.mermi)return e.mermi[n.mermi]=(e.mermi[n.mermi]||0)+(t.n||n.n),`+`+(t.n||n.n)+` `+n.ad.toLocaleLowerCase(`tr`);if(n.iyi||n.silah){if(e.canta.indexOf(t.tip)>=0){if(n.silah){if(!ev[t.tip].sarjor)return!1;let n=tv(t.tip);return e.mermi[n]=(e.mermi[n]||0)+ev[t.tip].sarjor,`+`+ev[t.tip].sarjor+` mermi, bu silahın var`}return e.adet[t.tip]>=9?!1:(e.adet[t.tip]++,n.ad)}let r=e.canta.indexOf(null);return r<0?!1:(e.canta[r]=t.tip,n.iyi?e.adet[t.tip]=t.n||1:ev[t.tip].sarjor&&(e.sarj[t.tip]=ev[t.tip].sarjor),n.ad)}return n.cep?e.heybe.length>=e.heybeMax?!1:(e.heybe.push(t.tip),n.ad+`, heybe `+e.heybe.length+` / `+e.heybeMax):!1}istek(e,t,n={}){let r=this.S,i=r.tren,a=this.kisi(e),o=(t,n)=>this.olay(t,{kim:e,...n}),s=n.id&&r.esya.get(n.id);if(a.can<=0&&![`is`,`soz`].includes(t)&&(t!==`sur`&&t!==`duduk`||n.v))return!1;switch(t){case`is`:{let e=hv[n.ad];return e?.acik?(a.is=n.ad,n.ilk&&(e.mermi&&(a.mermi.tabanca+=e.mermi),e.sargi&&(a.canta[2]=`sargi`,a.adet.sargi=e.sargi),e.onar&&(a.canta[2]=`cekic`)),!0):!1}case`soz`:return!lv[n.n]||r.t-(a.sozT??-9)<1?!1:(a.sozT=r.t,o(`soz`,{n:n.n}),!0);case`sal`:return o(`sal`,{s:n.s,p:a.w}),!0;case`kaldir`:{let t=r.kisi[n.kim];return!t||n.kim===e||!(t.yat>0)||!t.w||!a.w||t.w.distanceTo(a.w)>4.5?!1:(t.yat=0,t.can=this.is(e).sifa?cv.canDoktor:cv.can,t.korunma=r.t+2.5,this.olay(`kalkti`,{kim:n.kim,eden:e}),!0)}case`ates`:{let t=ev[n.s];return n.s===`kule`?i.kule!==e||i.isi>=1||i.kizdi?!1:(i.isi=Math.min(1,i.isi+t.isi),this.kuT=r.t,i.isi>=1&&(i.kizdi=1,o(`kizdi`)),this.suru.ses(a.w,60),o(`ates`,{s:n.s,d:n.d,p:a.w}),!0):!t?.sarjor||!(a.sarj[n.s]>0)?!1:(a.sarj[n.s]--,this.suru.ses(a.w,n.s===`tabanca`?38:52),o(`ates`,{s:n.s,d:n.d,p:a.w}),!0)}case`vur`:{let t=r.canli.get(n.id),i=ev[n.s];if(!t||!i)return!1;let o=this.is(e),s=r.kizil?o.kizil:r.gece?o.gece:null,c=i.hasar*W(n.t||1,0,i.tane||1)*(n.k&&i.kafa?1+(i.kafa-1)*(n.kt??1):1);n.s===`tabanca`&&o.tabanca&&(c*=o.tabanca),n.s===`pence`&&(c*=s?.pence||0),a.is===`werewolf`&&s&&!i.sarjor&&n.s!==`pence`&&(c*=1.3);let l=this.suru.hasar(t,c,e,a.w);return this.olay(`vurus`,{kim:e,id:t.id,k:n.k,oldu:l,p:n.p,tip:t.tip}),!0}case`sarj`:{let e=ev[n.s],t=tv(n.s),r=Math.min(e.sarjor-(a.sarj[n.s]||0),a.mermi[t]||0);return r<=0?!1:(a.sarj[n.s]=(a.sarj[n.s]||0)+r,a.mermi[t]-=r,!0)}case`iyiles`:{let t=a.canta.indexOf(n.t);return t<0||!iv[n.t]||a.can>=w0.can||a.can<=0?!1:(a.can=Math.min(w0.can,a.can+iv[n.t]*(this.is(e).sifa&&n.t===`sargi`?2:1)),--a.adet[n.t]<=0&&(a.canta[t]=null),o(`iyiles`,{t:n.t,can:a.can}),!0)}case`at`:{let t=a.canta.indexOf(n.t),r=nv[n.t];if(t<0||!r||!(a.adet[n.t]>0)||!n.p||!n.v)return!1;let i=this.esyaKoy(n.t,-1,n.p,n.v);return i.yan=r.fitil||6,i.at_=e,--a.adet[n.t]<=0&&(a.canta[t]=null),o(`attim`,{t:n.t,p:i.p}),!0}case`onar`:{let t=this.canMax,n=this.is(e);if(i.can>=t)return!1;if(s||a.tasi){let e=r.esya.get(a.tasi);return!e||!E0[e.tip].onar?!1:(r.esya.delete(e.id),a.tasi=0,this.trenOnar(b0.hurda),o(`onardi`,{h:1}),!0)}let c=t*(n.onar?1:b0.elSinir);return i.can>=c-.01?(o(`onarsinir`),!1):(this.trenOnar(Math.min(c-i.can,b0.elOnar*(n.onar||1))),o(`onardi`),!0)}case`atolye`:{let t=this.is(e).indirim||1,a=this.canMax;if(!r.sonSiginak||Math.abs(i.s-r.sonSiginak*100-a2.dur)>70)return o(`trenuzak`),!1;if(n.u===`onar`){let e=Math.ceil(a-i.can),n=Math.ceil(e*b0.onarDolar*t);if(e<=0||r.para<1)return!1;let s=Math.min(n,r.para);return this.trenOnar(e*s/n+.5),r.para-=s,o(`onardi`,{h:1,y:1}),!0}let s=x0[n.u],c=this.pr(n.u);if(!s||c>=s.fiyat.length)return!1;let l=Math.ceil(s.fiyat[c]*t);return r.para<l?!1:(r.para-=l,i.parca[n.u]=c+1,n.u===`kazan`&&(i.can+=s.can),n.u===`saglik`&&(i.dolap=s.kez),this.olay(`parcatak`,{kim:e,u:n.u}),!0)}case`kule`:if(n.v){if(!this.pr(`kule`)||i.kule&&i.kule!==e)return!1;i.kule=e}else i.kule===e&&(i.kule=null);return!0;case`dolap`:return!(i.dolap>0)||a.can>=w0.can?!1:(i.dolap--,a.can=Math.min(w0.can,a.can+x0.saglik.can),a.zehir=0,o(`iyiles`,{t:`dolap`,can:a.can}),!0);case`engelkir`:{let t=u1().find(e=>e.no===n.no);if(!t||r.engel[n.no]===0||!a.w)return!1;let i=T_(t.s);return Math.hypot(i.x-a.w.x,i.z-a.w.z)>6?!1:(this.engelVur(t,16*(a.canta.includes(`balta`)&&t.tip!==`kaya`?1.6:1),e),this.suru.ses(a.w,26),!0)}case`cep`:{if(!s||s.kim||s.yan>0)return!1;let e=E0[s.tip];if(e.oku)return r.kod[s.no]=this.kod(s.no),r.esya.delete(s.id),o(`kagit`,{no:s.no,kod:r.kod[s.no]}),!0;let t=this.cebe(a,s);return t?(r.esya.delete(s.id),o(`cepte`,{y:t,tip:s.tip}),!0):(o(`doldu`,{heybe:e.cep}),!1)}case`cikar`:{if(a.tasi||!a.heybe.length)return!1;let t=a.heybe.pop(),n=this.esyaKoy(t,-1,a.w);return n.kim=e,a.tasi=n.id,o(`al`,{tip:t}),!0}case`ara`:{if(r.arandi[n.id])return!1;r.arandi[n.id]=1;let e=f_(r.tohum*7+n.no*101+13),t=Math.floor(n.no/1e5),i=[],s=e();if(s<.42){let n=4+(e()*9|0)+t;r.para+=n,i.push(`+`+n+`$`)}else if(s<.72){let n=e()<.62||!t?`mermi`:e()<.5?`fisek`:`tufekM`,r=Math.ceil(E0[n].n*(.4+e()*.4));i.push(this.cebe(a,{tip:n,n:r}))}else if(s<.93){let r=t>1&&e()<.16?e()<.5?`dinamit`:`molotof`:e()<.3?`sargi`:e()<.6?[`saat`,`vazo`,`samdan`,`kitap`][e()*4|0]:e()<.8?`gumus`:`altin`;this.esyaKoy(r,-1,n.p).v.y=1.6,i.push(E0[r].ad)}else i.push(`Boş`);return o(`arandi`,{L:i,p:n.p}),!0}case`kasa`:{if(r.kasaAcik[n.no])return!1;if(n.kod!==this.kod(n.no)){this.suru.ses(a.w,80);for(let e=0;e<3;e++)this.suru.ekle(e?`zombi`:`kosan`,n.dis,{uyan:1});return o(`alarm`,{p:n.p}),!1}r.kasaAcik[n.no]=1;let e=f_(r.tohum+n.no*57),t=40+(e()*40|0)+n.no*3;r.para+=t;for(let t=0;t<3;t++)this.esyaKoy(e()<.7?`altin`:`gumus`,-1,e6(n.p.x+(t-1)*.34,n.p.y+.3+t*.1,n.p.z));return e()<.4&&this.esyaKoy(`heykel`,-1,e6(n.p.x,n.p.y+.8,n.p.z)),o(`kasaacildi`,{n:t,p:n.p}),!0}case`sat`:{let e=[],t=r.esya.get(a.tasi),i=0,s=t=>{let n=E0[t].deger||0;return n&&(i+=n,e.push(t)),n};if(t){if(!s(t.tip))return!1;r.esya.delete(t.id),a.tasi=0}else{a.heybe=a.heybe.filter(e=>!s(e));for(let e of[...r.esya.values()])!e.kim&&e.f<0&&n.p&&e.p.distanceTo(n.p)<3.4&&E0[e.tip].deger&&s(e.tip)&&r.esya.delete(e.id)}return e.length?(r.para+=i,o(`satti`,{t:i,L:e}),!0):(o(`satyok`),!1)}case`satinal`:{let t=mv.find(e=>e[0]===n.u),s;if(!t||r.para<t[1]||r.sonSiginak<t[3]*10)return!1;if(t[0]===`heybe`){if(a.heybeMax>=rv.heybe+12)return!1;a.heybeMax+=t[2],s=`Heybe büyüdü: `+a.heybeMax}else if(t[0]===`cuval`){if(i.komur+3>b0.komurMax)return!1;i.komur+=3,s=`Vagona 3 kömür kondu`}else if(E0[t[0]].silah&&a.canta.includes(t[0]))return!1;else if(E0[t[0]].onar){let n=this.esyaKoy(t[0],-1,e6(a.w.x,a.w.y+.9,a.w.z));a.tasi||=(n.kim=e,n.id),s=`Hurda demir. Trende onarıma götür`}else s=this.cebe(a,{tip:t[0],n:t[2]});return s?(r.para-=t[1],o(`aldi`,{y:s}),!0):!1}case`sur`:if(n.v){if(i.surucu&&i.surucu!==e)return!1;i.surucu=e}else i.surucu===e&&(i.surucu=null);return!0;case`gaz`:{if(i.bozuk&&n.v)return r.t-(i.bozH||0)>3&&(i.bozH=r.t,o(`bozukh`)),!1;let e=W(n.v,-1,1);return(Math.sign(e)!==Math.sign(i.gaz)||Math.abs(e-i.gaz)>.2)&&o(`kol`),i.gaz=e,e&&(i.fren=0),!0}case`fren`:return i.fren!==+!!n.v&&(i.fren=+!!n.v,i.fren&&n.kes&&(i.gaz=0),o(`fren`,{v:i.fren})),!0;case`duduk`:return i.duduk!==+!!n.v&&(i.duduk=+!!n.v,o(`duduk`,{v:i.duduk})),!0;case`kurekle`:return a.kurek||i.komur<1?!1:(--i.komur,a.kurek=1,o(`kurekle`),!0);case`ocak`:return a.kurek?i.ocak>this.ocakMax-.5?(o(`dolu`),!1):(a.kurek=0,i.ocak=Math.min(this.ocakMax,i.ocak+(this.is(e).kurek||1)),o(`ocak`),!0):!1;case`kurekBosalt`:return a.kurek?(a.kurek=0,i.komur=Math.min(b0.komurMax,i.komur+1),o(`kurekle`),!0):!1;case`al`:return!s||s.kim||s.yan>0||a.tasi?!1:(s.kim=e,a.tasi=s.id,s.uyku=0,o(`al`,{tip:s.tip}),!0);case`birak`:{let e=r.esya.get(a.tasi);return e?(e.kim=null,a.tasi=0,e.f=n.f,e.p.set(n.p.x,n.p.y,n.p.z),e.v.set(n.v?.x||0,n.v?.y||0,n.v?.z||0),e.yaw=n.yaw||0,e.yer=0,e.uyku=0,o(`birak`,{tip:e.tip}),!0):!1}case`bosalt`:{let e=r.esya.get(a.tasi),t=e&&(E0[e.tip].komur||n.yer===`ocak`&&E0[e.tip].yakit);if(!t)return!1;if(n.yer===`ocak`){if(i.ocak+t>this.ocakMax+.6)return o(`dolu`),!1;i.ocak=Math.min(this.ocakMax,i.ocak+t),o(`ocak`,{m:t})}else{if(i.komur>=b0.komurMax)return o(`dolu`),!1;i.komur=Math.min(b0.komurMax,i.komur+t),o(`bosalt`,{m:t})}return r.esya.delete(e.id),a.tasi=0,!0}case`sandik`:if(r.sandik[n.s])return!1;r.sandik[n.s]=1;for(let t=0;t<C0.sandikCuval+(this.is(e).cuval||0);t++)this.esyaKoy(`cuval`,-1,n.yer[t]);return o(`sandik`,{s:n.s}),!0;case`kapi`:{let e=`cikis`+n.no;return!r.kapi[e]&&(r.kapi[e]=.001,o(`kapi`,{ad:e,no:n.no}),!0)}}return!1}adim(e){let t=this.S,n=t.tren,r=n.v;t.t+=e,t.gun+=e/T0.sure,t.gun>=1&&(--t.gun,t.gunNo++);{let e=t.gunNo+ +(t.gun>.5),n=t.gun>.775||t.gun<.235,r=+(n&&e>=gv.ilk&&(e-gv.ilk)%gv.ara===0);r!==t.kizil&&(t.kizil=r,this.olay(`kizil`,{v:r})),+n!==t.gece&&(t.gece=+n,this.olay(`gece`,{v:+n}))}let i=this.is(n.surucu),a=b0.hiz*(i.hiz||1)*(1+x0.motor.hiz*this.pr(`motor`)),o=b0.yakit*(this.pr(`ocak`)?x0.ocak.yakit:1),s=n.gaz,c=Math.abs(s);n.buhar=W(n.buhar+(n.bozuk?-e/2.5:n.ocak>0?e/1.5:-e/7)),c>.01&&!n.bozuk&&(n.ocak=Math.max(0,n.ocak-o*c**1.35*e*(.35+.65*W(Math.abs(n.v)/a+.2))));let l=s>=0?a*s**.8*n.buhar:-b0.geri*c*n.buhar;Math.abs(l)>Math.abs(n.v)||Math.sign(l)!==Math.sign(n.v||l)?c>.01&&n.buhar>.05&&(n.v+=Math.sign(l-n.v)*Math.min(Math.abs(l-n.v),b0.ivme*e*n.buhar)):n.v-=Math.sign(n.v)*Math.min(Math.abs(n.v-l),(n.buhar<.4?b0.sonuk:b0.surtun+.3*(1-c))*e);let u=n.fren,d=Object.values(t.kisi),f=d.some(e=>e.trende);this.bos=f||!d.length?0:this.bos+e,this.bos>b0.bosFren&&Math.abs(n.v)>.05?(u=1,this.bosD||(this.bosD=1,this.olay(`bosFren`,{}))):f&&(this.bosD=0),this.bosD&&(n.gaz=0),u&&(n.v-=Math.sign(n.v)*Math.min(Math.abs(n.v),b0.fren*(i.fren||1)*e));let p=this.onEngel(n.s-3.2);if(p){let t=p.s-1.3-n.s;if(t<260&&t>0&&!this.uyar?.[p.no]&&((this.uyar??={})[p.no]=1,this.olay(`engelgor`,{no:p.no,tip:p.tip,m:Math.round(t)})),t<=n.v*e&&n.v>0){if(n.v>2.2){let e=this.pr(`zirh`);this.trenHasar(S0[p.tip].hasar*W(n.v/b0.hiz,.3,1.1)*(e?x0.zirh.hasar:1),T_(p.s)),this.engelVur(p,999,n.surucu),this.olay(`engelcarp`,{v:n.v,z:e}),n.v*=e?.86:.4}else n.v=0,n.s=Math.min(n.s,p.s-1.3),n.gaz>0&&(n.gaz=0,n.fren=1,this.olay(`engeldur`,{tip:p.tip}))}}n.isi>0?n.isi=Math.max(0,n.isi-ev.kule.sogu*(n.kizdi?.75:t.t-(this.kuT||0)>.25?1:.2)*e):n.kizdi=0,n.kule&&!(t.kisi[n.kule]?.can>0)&&(n.kule=null);let m=this.durak(n.s),h=m-n.s;if(n.v>0&&h<60){let e=Math.sqrt(Math.max(0,3.1*(h-.05)));n.v>e&&(n.v=Math.max(0,e),h<.4&&(n.v=0,n.gaz>0&&(n.gaz=0,n.fren=1,this.olay(`durdu`,{s:m}))))}n.v<0&&n.s<1&&(n.v=0),n.s=W(n.s+n.v*e,-5,m),m-n.s<.06&&n.gaz>0&&(n.v=0,n.gaz=0,n.fren=1,this.olay(`durdu`,{s:m})),n.a=(n.v-r)/Math.max(e,1e-4),t.yol=Math.max(t.yol,n.s);let g=Math.round(n.s/U)*10;if(g>0&&g<150){let r=g*100,i=`giris`+g,a=`cikis`+g,o=n.s,s=n.s-this.trenBoy,c=r-a2.on,l=r-a2.arka,u=o>c-60&&s<c+2;t.kapi[i]===void 0&&(t.kapi[i]=0);let d=W(t.kapi[i]+(u?e/1.6:-e/2.2));if(u&&t.kapi[i]===0&&this.olay(`kapi`,{ad:i,no:g,giris:1}),!u&&t.kapi[i]===1&&d<1&&this.olay(`kapandi`,{ad:i,no:g}),t.kapi[i]=d,t.kapi[a]>0){let n=s>l+6;t.kapi[a]=W(t.kapi[a]+(n?-e/2.2:e/1.8),n?0:.001)}o>c+20&&t.sonSiginak!==g&&(t.sonSiginak=g,this.pr(`saglik`)&&(n.dolap=x0.saglik.kez),this.olay(`siginak`,{no:g}))}this.suru.adim(e),this.tehlike(e),this.cok&&this.yerdekiler(e);for(let n in t.kisi){let r=t.kisi[n],i=this.is(n);if(r.can<=0||!r.w)continue;let a=g>0&&g<150&&Math.abs(r.sr-g*100)<45;r.can<w0.can&&(r.can=Math.min(w0.can,r.can+(a?5:(t.t-(r.sonHasar||-99)>6&&i.sifa||0)+(r.f===3&&this.pr(`vagon`)?x0.vagon.sifa:0))*e))}for(let n of t.esya.values()){if(n.kim||n.uyku>.6)continue;let r=E0[n.tip];if(n.yaw0=n.yaw,e4(n,e,{r:r.r,h:r.h,basamak:.15}),n.yer){let t=Math.exp(-e*9);n.v.x*=t,n.v.z*=t,Math.hypot(n.v.x,n.v.z)<.06?n.uyku+=e:n.uyku=0,n.dustu&&=(n.dustu>2&&this.olay(`dustu`,{tip:n.tip,e:n.id}),0)}n.p.y<-400&&t.esya.delete(n.id)}}yerdekiler(e){let t=this.S,n=Object.keys(t.kisi),r=0;for(let i of n){let n=t.kisi[i];if(n.can>0)r++;else if(n.yat>0&&(n.yat=Math.max(0,n.yat-e),n.yat<=0)){for(let e of n.heybe.splice(0))if(n.w){let t=this.esyaKoy(e,n.f??-1,n.f>=0&&n.p?n.p:n.w);t.p.y+=.4+this.r()*.5,t.v.set((this.r()-.5)*2,1,(this.r()-.5)*2)}n.can=cv.uyan,n.korunma=t.t+5,n.w=null,this.olay(`uyandi`,{kim:i}),r++}}n.length&&!r&&!this.hepT&&(this.hepT=1,this.olay(`hepsi`,{}))}kayit(){let e=this.S,t=e.tren,n={},r={...this.ayrilan,...e.kisi};for(let e in r){let t=r[e];n[e]=JSON.parse(JSON.stringify({is:t.is,ad:t.ad,canta:t.canta,adet:t.adet,sarj:t.sarj,mermi:t.mermi,heybe:t.heybe,heybeMax:t.heybeMax}))}return{tohum:e.tohum,n:e.sonSiginak,para:e.para,komur:t.komur,ocak:t.ocak,can:t.can,parca:{...t.parca},dolap:t.dolap,engel:Object.fromEntries(Object.entries(e.engel).filter(e=>e[1]===0)),gun:e.gun,gunNo:e.gunNo,sandik:{...e.sandik},kod:{...e.kod},kisi:n,yuk:[...e.esya.values()].filter(e=>e.f>=0&&!e.kim).slice(0,80).map(e=>[e.tip,e.f,+e.p.x.toFixed(2),+e.p.y.toFixed(2),+e.p.z.toFixed(2),+e.yaw.toFixed(2),e.gor||0])}}yukle(e){this.basla(e.tohum);let t=this.S,n=t.tren;Object.assign(t,{para:e.para,gun:e.gun,gunNo:e.gunNo,sandik:{...e.sandik},kod:{...e.kod},sonSiginak:e.n}),n.komur=Math.max(e.komur,6),n.ocak=Math.max(e.ocak,2),n.parca={...e.parca},n.can=Math.max(e.can??b0.can,this.canMax*.4),n.dolap=e.dolap||0,t.engel={...e.engel},n.s=e.n*100+a2.dur;for(let n in e.kisi){let r=this.bagli.has(n),i=this.kisi(n);Object.assign(i,JSON.parse(JSON.stringify(e.kisi[n])),{can:w0.can}),r||(delete t.kisi[n],this.ayrilan[n]=i)}for(let[t,n,r,i,a,o,s]of e.yuk){let e=this.esyaKoy(t,n,e6(r,i,a));e.yaw=o,s&&(e.gor=s)}}durak(e){let t=Math.max(1,Math.round(e/U)),n=t*U;if(n<15e3&&e<n+a2.dur+.5&&!((this.S.kapi[`cikis`+t*10]||0)>.6))return n+a2.dur;let r=(t+1)*U;return n<15e3&&e>=n+a2.dur+.5&&r<15e3?r+a2.dur:l_-12}},n6=()=>new z,r6=n6(),i6=new ln,a6=new ln,o6=new mr,s6=new z(0,1,0),c6=class{constructor(e){this.K=e,this.o={f:-1,p:n6(),v:n6(),yaw:0,yer:0,bas:0},this.pitch=0,this.can=w0.can,this.egik=new ln,this.sal=0,this.salF=0,this.dal=0,this.sars=0,this.ic=0,this.goz=n6(),this.sur=0,this.gorus=75,this.kat={kos:1,zipla:1},this.adimS=0,this.asagi=0}koy(e,t,n=0){let r=this.o;r.f=e,r.p.copy(t),r.v.set(0,0,0),r.yaw=n,r.yer=0,r.bas=0,this.pitch=0}get dunyaYer(){return h2(this.o.f,this.o.p,r6.clone())}bak(e){let t=this.zum??1;this.o.yaw-=e.bx*t,this.pitch=W(this.pitch-e.by*t*(e.ayar.ters?-1:1),-1.5,1.5)}guncelle(e,t,n,r,i=0){let a=this.o;(n||this.yat&&t.acik)&&this.bak(t),this.egil=G(this.egil??1,this.yat?.2:1,1-Math.exp(-e*6));let o=n?t.yon():{x:0,y:0,kos:!1},s=0,c=0;if(r)a.f!==i&&y2(a,i),a.v.set(0,0,0),a.p.lerp(r,1-Math.exp(-e*14)),a.yer=1,a.bas=0,this.hizi=0;else{let r=Math.cos(a.yaw),i=Math.sin(a.yaw),l=(o.kos&&o.y>.1?w0.kos:w0.yuru*.5+w0.yuru*.5/this.kat.kos)*this.kat.kos;s=(o.x*r-o.y*i)*l,c=(-o.x*i-o.y*r)*l,this.kosuyor=o.kos&&o.y>.1;let u=(a.yer?w0.ivme:w0.havaIvme)*e,d=s-a.v.x,f=c-a.v.z,p=Math.hypot(d,f);if(a.yer||Math.hypot(s,c)>.1){let e=p>u?u/p:1;a.v.x+=d*e,a.v.z+=f*e}n&&t.yeni(`zip`)&&(this.zipT=.14),this.zipT>0&&(this.zipT-=e,a.yer||this.yerT>0)&&(a.v.y=w0.zipla*this.kat.zipla,a.yer=0,this.zipT=0,this.yerT=0,this.zipladi=1),this.yerT=a.yer?.1:this.yerT-e;let m=Math.hypot(s,c)||1;e4(a,e,{r:w0.r,h:w0.h,basamak:w0.basamak,istek:{x:s/m*Math.min(1,m),z:c/m*Math.min(1,m)},tirman:w0.tirman}),this.hizi=Math.hypot(a.v.x,a.v.z),a.dustu&&=(this.dal=-Math.min(.32,a.dustu*.028),this.inis=a.dustu,0)}a.bas*=Math.exp(-e*13),Math.abs(a.bas)>.9&&(a.bas=0),this.dal*=Math.exp(-e*8);let l=a.yer&&this.hizi>.5&&!r;l&&(this.sal+=e*(this.hizi*1.05+2.6),this.adimS+=this.hizi*e),this.salF=G(this.salF,l?W(this.hizi/7):0,1-Math.exp(-e*9)),this.sars*=Math.exp(-e*5);let u=a.f>=0?i6.setFromRotationMatrix(J[a.f].M):i6.identity(),d=a.f>=0?J[a.f].yaw:0;a6.setFromAxisAngle(s6,-d);let f=u.multiply(a6);this.egik.slerp(f,1-Math.exp(-e*12));let p=h2(a.f,a.p,this.goz);p.y+=w0.goz*this.egil-a.bas+this.dal+Math.abs(Math.sin(this.sal))*.045*this.salF;let m=this.sars;this.K.quaternion.copy(this.egik).multiply(a6.setFromEuler(o6.set(this.pitch+(Math.random()-.5)*m*.03,a.yaw+d+(Math.random()-.5)*m*.03,Math.cos(this.sal)*.0045*this.salF-(o.x||0)*.008+(1-this.egil)*.55,`YXZ`))),this.K.position.copy(p),this.icT=(this.icT||0)-e,this.icT<0&&(this.icT=.18,this.kapali=+!!a4(p,r6.copy(p).setY(p.y+7))),this.ic=G(this.ic,this.kapali||0,1-Math.exp(-e*5));let h=this.gorus*(this.zum??1)+(this.kosuyor&&this.hizi>5?5:0);Math.abs(this.K.fov-h)>.05&&(this.K.fov=G(this.K.fov,h,1-Math.exp(-e*14)),this.K.updateProjectionMatrix())}},l6=8014380,u6=5660520,d6=3423042,f6={tabanca(e){e.sil(0,.052,-.3,.0145,.2,u6,K.metal,{eks:`z`,n:8}),e.kutu(0,.03,-.2,.02,.018,.17,d6,K.metal),e.kutu(0,.066,-.285,.006,.014,.02,d6,K.metal),e.sil(0,.046,-.115,.031,.072,d6,K.metal,{eks:`z`,n:8});for(let t=0;t<6;t++){let n=t*1.047;e.sil(Math.cos(n)*.021,.046+Math.sin(n)*.021,-.119,.006,.078,0xc9a24a,K.metal,{eks:`z`,n:6})}e.kutu(0,.012,-.075,.03,.018,.13,u6,K.metal),e.kutu(0,.078,-.08,.024,.012,.11,u6,K.metal),e.kutu(0,.02,-.03,.03,.07,.035,u6,K.metal),e.kutu(0,.075,-.016,.012,.035,.016,d6,K.metal,{rx:-.5}),e.kutu(0,-.02,-.07,.008,.034,.008,u6,K.metal,{rx:.3}),e.kutu(0,-.032,-.072,.012,.007,.062,u6,K.metal),e.cubuk([0,.03,-.022],[0,-.085,.034],.05,l6,K.tahta,{w:.034,dar:1.1}),e.kutu(0,-.1,.036,.038,.012,.055,0xc9a24a,K.metal,{rx:-.4})},pompali(e){e.sil(0,.045,-.78,.019,.6,u6,K.metal,{eks:`z`,n:10}),e.sil(0,.004,-.7,.017,.5,d6,K.metal,{eks:`z`,n:8}),e.sil(0,.004,-.58,.032,.2,l6,K.tahta,{eks:`z`,n:8});for(let t=0;t<5;t++)e.sil(0,.004,-.565+t*.038,.034,.01,5911584,K.tahta,{eks:`z`,n:8});e.kutu(0,-.018,-.1,.046,.09,.22,d6,K.metal),e.kutu(.024,.03,-.1,.004,.03,.09,1382427,0),e.kutu(0,-.05,-.06,.01,.008,.08,u6,K.metal),e.cubuk([0,.03,0],[0,-.05,.14],.06,l6,K.tahta,{w:.042}),e.cubuk([0,-.03,.1],[0,-.07,.4],.11,l6,K.tahta,{w:.044,dar:1.15}),e.kutu(0,-.135,.405,.05,.14,.016,2760987,0),e.sil(0,.066,-.775,.006,.006,0xc9a24a,K.metal,{eks:`z`,n:6})},tufek(e){e.kutu(0,.034,-.6,.027,.03,.92,u6,K.metal,{dar:.8,darz:1}),e.sil(0,.012,-.98,.012,.78,d6,K.metal,{eks:`z`,n:8}),e.kutu(0,-.012,-.38,.042,.045,.4,l6,K.tahta);for(let t of[-.58,-.2])e.kutu(0,-.014,t,.046,.062,.02,0xc9a24a,K.metal);e.kutu(0,-.03,-.09,.036,.1,.2,0xc9a24a,K.metal),e.kutu(0,.068,-.99,.006,.022,.02,d6,K.metal),e.kutu(0,.07,-.16,.024,.018,.012,d6,K.metal),e.kutu(0,-.05,-.06,.01,.01,.11,d6,K.metal),e.cubuk([0,-.05,-.01],[0,-.09,.1],.012,d6,K.metal),e.cubuk([0,-.03,.1],[0,-.09,.1],.012,d6,K.metal),e.cubuk([0,.02,0],[0,-.03,.14],.06,l6,K.tahta,{w:.036}),e.cubuk([0,-.02,.1],[0,-.055,.42],.11,l6,K.tahta,{w:.04,dar:1.12}),e.kutu(0,-.12,.425,.046,.135,.014,0xc9a24a,K.metal)},balta(e){e.cubuk([0,0,.12],[0,.03,-.5],.034,l6,K.tahta,{w:.028}),e.kutu(0,-.04,-.47,.034,.13,.085,d6,K.metal),e.kutu(0,-.14,-.475,.022,.13,.12,0xb4bcc4,K.metal,{dar:1.4,darz:.7}),e.kutu(0,-.15,-.475,.008,.02,.165,0xe4eaee,K.metal),e.kutu(0,.08,-.47,.036,.05,.06,d6,K.metal)},bicak(e){e.cubuk([0,-.01,.09],[0,0,-.05],.036,l6,K.tahta,{w:.028}),e.kutu(0,-.022,.09,.032,.046,.02,0xc9a24a,K.metal),e.kutu(0,-.045,-.06,.02,.09,.016,0xc9a24a,K.metal),e.kutu(0,-.026,-.19,.009,.056,.25,0xc4ccd3,K.metal),e.kutu(0,-.03,-.19,.004,.02,.25,0xeef3f6,0),e.cubuk([0,.002,-.31],[0,-.012,-.4],.05,0xc4ccd3,K.metal,{w:.008,dar:.1})},kilic(e){e.cubuk([0,-.01,.1],[0,0,-.05],.036,2762274,K.bez,{w:.03});for(let t=0;t<4;t++)e.kutu(0,-.024,.075-t*.036,.034,.046,.008,0xc9a24a,K.metal);e.sil(0,-.002,.1,.026,.03,0xe5b23c,K.metal,{eks:`z`,n:8}),e.kutu(0,-.05,-.07,.09,.1,.018,0xe5b23c,K.metal),e.cubuk([0,-.05,-.07],[0,-.1,.02],.016,0xe5b23c,K.metal),e.cubuk([0,-.1,.02],[0,-.05,.11],.016,0xe5b23c,K.metal);let t=[0,0,-.08];for(let n=1;n<=6;n++){let r=[0,.012*n*n*.32,-.08-n*.125];e.cubuk(t,r,.045-n*.003,n%2?0xd0d8de:0xc6cfd6,K.metal,{w:.009,dar:n===6?.12:.95}),t=r}},cekic(e){e.cubuk([0,0,.12],[0,.02,-.4],.034,l6,K.tahta,{w:.03}),e.kutu(0,-.075,-.41,.075,.17,.085,d6,K.metal),e.kutu(0,-.095,-.41,.088,.03,.098,9147548,K.metal),e.kutu(0,.085,-.41,.055,.06,.07,9147548,K.metal,{dar:.4}),e.kutu(0,-.012,.1,.04,.045,.03,3811872,0),e.kutu(0,-.012,-.33,.038,.042,.05,0xa3372a,0)},durbunlu(e){e.sil(0,.036,-1.18,.015,.98,u6,K.metal,{eks:`z`,n:10}),e.sil(0,.036,-1.2,.023,.07,d6,K.metal,{eks:`z`,n:10}),e.kutu(0,-.022,-.42,.044,.05,.56,l6,K.tahta),e.kutu(0,-.02,-.09,.042,.085,.24,d6,K.metal),e.cubuk([.03,.025,-.04],[.085,0,-.02],.014,0xb8c0c6,K.metal),e.sil(.085,-.012,-.02,.017,.03,0xb8c0c6,K.metal,{n:8}),e.kutu(0,-.05,-.06,.01,.01,.1,d6,K.metal),e.sil(0,.108,-.31,.021,.38,2304045,K.metal,{eks:`z`,n:12}),e.sil(0,.108,-.4,.032,.12,2304045,K.metal,{eks:`z`,n:12}),e.sil(0,.108,.02,.028,.08,2304045,K.metal,{eks:`z`,n:12}),e.sil(0,.108,-.404,.026,.01,8373480,K.isik,{eks:`z`,n:12}),e.sil(0,.125,-.14,.012,.03,0xc9a24a,K.metal,{n:8});for(let t of[-.22,-.03])e.kutu(0,.055,t,.022,.055,.03,0xc9a24a,K.metal),e.sil(0,.108,t-.015,.027,.03,0xc9a24a,K.metal,{eks:`z`,n:12});e.cubuk([0,.02,0],[0,-.045,.13],.062,l6,K.tahta,{w:.038}),e.cubuk([0,-.03,.1],[0,-.055,.43],.115,l6,K.tahta,{w:.044,dar:1.1}),e.kutu(0,.012,.3,.05,.04,.16,5911584,K.bez),e.kutu(0,-.12,.435,.048,.14,.014,2760987,0)},makineli(e){e.sil(0,.04,-.72,.017,.4,u6,K.metal,{eks:`z`,n:8});for(let t=0;t<9;t++)e.sil(0,.04,-.7+t*.034,.033,.016,t%2?d6:u6,K.metal,{eks:`z`,n:10});e.sil(0,.04,-.75,.028,.05,d6,K.metal,{eks:`z`,n:8}),e.kutu(0,-.02,-.2,.058,.1,.42,d6,K.metal),e.kutu(0,.08,-.2,.044,.02,.34,u6,K.metal),e.kutu(.031,.03,-.2,.004,.03,.1,1382427,0),e.kutu(.045,.062,-.1,.04,.014,.02,0xb8c0c6,K.metal),e.sil(-.035,-.105,-.27,.098,.07,3094076,K.metal,{eks:`x`,n:16}),e.sil(-.04,-.105,-.27,.05,.08,0xc9a24a,K.metal,{eks:`x`,n:12}),e.cubuk([0,-.02,-.44],[0,-.12,-.46],.04,l6,K.tahta,{w:.036}),e.kutu(0,-.02,-.47,.04,.034,.16,l6,K.tahta),e.cubuk([0,-.02,-.03],[0,-.13,.03],.044,l6,K.tahta,{w:.036}),e.kutu(0,-.058,-.085,.01,.008,.07,u6,K.metal),e.cubuk([0,.02,0],[0,-.03,.3],.075,l6,K.tahta,{w:.038,dar:1.2}),e.kutu(0,-.085,.305,.044,.12,.014,2760987,0),e.kutu(0,.1,-.04,.03,.026,.014,d6,K.metal),e.kutu(0,.068,-.74,.006,.03,.012,d6,K.metal)},dinamit(e){for(let[t,n]of[[-.034,0],[.034,0],[0,.055]])e.sil(t,n+.034,-.12,.034,.24,0xb8342a,0,{eks:`z`,n:10}),e.sil(t,n+.034,-.125,.03,.008,0xe8dcc0,0,{eks:`z`,n:10}),e.sil(t,n+.034,.117,.03,.008,0xe8dcc0,0,{eks:`z`,n:10});for(let t of[-.06,.06])e.kutu(0,-.004,t,.15,.13,.022,2762274,0,{dar:.62});e.cubuk([0,.09,-.125],[.02,.13,-.19],.01,0xd8cba8,0),e.cubuk([.02,.13,-.19],[-.01,.17,-.21],.01,0xd8cba8,0)},molotof(e){e.sil(0,0,0,.05,.15,5929546,K.metal,{n:10}),e.sil(0,.15,0,.05,.05,5929546,K.metal,{n:10,r2:.02}),e.sil(0,.2,0,.02,.05,5929546,K.metal,{n:8}),e.sil(0,.03,0,.052,.07,0xecdcb2,0,{n:10,kapak:0}),e.kutu(0,.05,-.05,.05,.03,.006,0xb8342a,0),e.kutu(0,.24,0,.036,.06,.036,0xf0ead8,K.bez,{dar:1.3}),e.cubuk([0,.29,0],[.05,.25,.01],.03,0xf0ead8,K.bez)},sargi(e){e.sil(-.06,.06,0,.06,.12,0xf0ead8,K.bez,{eks:`x`,n:12}),e.kutu(0,0,-.09,.115,.008,.12,0xf0ead8,K.bez),e.kutu(0,.1,.035,.05,.03,.02,q.kizil,0),e.kutu(0,.118,0,.055,.008,.02,q.kizil,0),e.kutu(0,.118,0,.02,.008,.055,q.kizil,0)},tonik(e){e.sil(0,0,0,.048,.16,0xa8452f,0,{n:10}),e.sil(0,.16,0,.048,.03,0xa8452f,0,{n:10,r2:.02}),e.sil(0,.19,0,.018,.045,0xa8452f,0,{n:8}),e.sil(0,.23,0,.022,.03,q.acik,K.tahta,{n:8}),e.sil(0,.04,0,.05,.085,q.krem,0,{n:10,kapak:0}),e.kutu(0,.07,.049,.04,.03,.006,q.kizil,0),e.kutu(0,.07,-.049,.04,.03,.006,q.kizil,0)}},p6=(e,t,n)=>{e.kutu(0,0,0,.24,.1,.17,t,0),e.kutu(0,.1,0,.22,.012,.15,3811868,0);for(let t=0;t<4;t++)for(let r=0;r<3;r++)e.sil(-.075+t*.05,.1,-.045+r*.045,.016,.035,n,K.metal,{n:6});e.kutu(0,.03,.087,.16,.05,.004,q.krem,0)},m6={cuval(e){e.kutu(0,0,0,.56,.3,.44,0xb9a071,K.bez,{dar:1.06}),e.kutu(0,.3,0,.58,.16,.46,0xc6ae7e,K.bez,{dar:.62}),e.kutu(0,.44,0,.2,.1,.16,0xb9a071,K.bez,{dar:1.5}),e.kutu(0,.43,0,.24,.04,.2,q.kizil,0),e.kutu(.05,.1,.225,.26,.18,.01,q.komur,0),e.kutu(.16,.36,.14,.14,.1,.12,q.komur,K.komur,{ry:.4})},odun(e){for(let[t,n,r]of[[-.15,0,.1],[.12,0,.11],[-.02,.17,.1]])e.sil(t,n+r,-.42,r,.84,q.koyu,K.tahta,{eks:`z`,n:7,ust:q.acik,boy:1});e.kutu(0,0,-.2,.5,.36,.05,q.ip,K.bez),e.kutu(0,0,.2,.5,.36,.05,q.ip,K.bez)},fici(e){hy(e,0,0,0,.34,.86,0)},sandik(e){gy(e,0,0,0,.74,.62,.62,0,0)},fener(e){my(e,0,0,0)},...Object.fromEntries([[`altin`,0xf2c23a],[`gumus`,0xc9d2da]].map(([e,t])=>[e,e=>{e.kutu(0,0,0,.3,.11,.15,t,K.metal,{dar:.78}),e.kutu(0,.108,0,.14,.006,.05,t,0)}])),heykel(e){e.kutu(0,0,0,.2,.06,.13,q.koyu,K.tahta);let t=0xf2c23a;e.cubuk([0,.2,.06],[0,.23,-.05],.075,t,K.metal,{w:.06}),e.cubuk([0,.22,-.04],[0,.33,-.08],.05,t,K.metal,{w:.035}),e.cubuk([0,.33,-.07],[0,.3,-.13],.04,t,K.metal,{w:.03});for(let n of[-1,1])e.kutu(n*.02,.06,.055,.02,.14,.025,t,K.metal),e.cubuk([n*.02,.2,-.045],[n*.02,.14+(n>0?.04:0),-.1],.022,t,K.metal);e.cubuk([0,.22,.065],[0,.1,.1],.02,t,K.metal)},tablo(e){e.kutu(0,0,0,.7,.05,.52,0xc99a3a,K.metal),e.kutu(0,.045,0,.56,.012,.38,8828111,0),e.kutu(0,.055,.1,.56,.006,.18,8358476,0),e.kutu(.12,.058,.02,.16,.006,.14,0xb8653f,0,{ry:.7}),e.kutu(-.16,.058,-.1,.09,.006,.09,0xf5d46a,0,{ry:.7})},saat(e){e.sil(0,0,0,.075,.035,0xe5b23c,K.metal,{n:14}),e.sil(0,.035,0,.06,.006,0xf4efe0,0,{n:14}),e.kutu(0,.041,-.02,.008,.004,.045,1710618,0),e.kutu(.015,.041,0,.035,.004,.008,1710618,0),e.sil(0,.01,-.085,.02,.015,0xe5b23c,K.metal,{n:8});for(let t=0;t<7;t++)e.kutu(.01+t*.022,0,-.11-Math.sin(t*.6)*.03,.018,.01,.012,0xe5b23c,K.metal)},samdan(e){let t=0xd4dade;e.sil(0,0,0,.08,.025,t,K.metal,{n:12,r2:.06}),e.sil(0,.025,0,.018,.22,t,K.metal,{n:8}),e.kutu(0,.17,0,.24,.022,.022,t,K.metal);for(let n of[-.11,0,.11]){let r=n?.19:.24;e.sil(n,r,0,.03,.02,t,K.metal,{n:8}),e.sil(n,r+.02,0,.016,.1,0xf4efe0,0,{n:8}),e.kutu(n,r+.12,0,.006,.02,.006,2760987,0)}},vazo(e){let t=[[0,.06],[.04,.1],[.16,.125],[.24,.06],[.3,.05],[.33,.075]];for(let n=0;n<5;n++)e.sil(0,t[n][0],0,t[n][1],t[n+1][0]-t[n][0],n===2?4156840:0xf0f2ee,0,{n:12,r2:t[n+1][1],kapak:+!n});for(let t=0;t<6;t++){let n=t*1.047;e.kutu(Math.cos(n)*.118,.08,Math.sin(n)*.118,.035,.05,.012,4156840,0,{ry:Math.PI/2-n})}},kitap(e){e.kutu(0,0,0,.22,.055,.3,8138536,0),e.kutu(.006,.008,0,.216,.04,.28,0xeadfbe,0),e.kutu(0,.052,0,.22,.01,.3,8138536,0),e.kutu(0,.06,0,.12,.004,.12,0xe5b23c,0),e.kutu(.03,.064,.03,.21,.05,.28,4151668,0,{ry:.3})},mermi(e){p6(e,7031343,0xd8a24a)},fisek(e){p6(e,8138536,0xc94b38)},tufekM(e){p6(e,4681820,0xe5c04a)},kagit(e){e.kutu(0,0,0,.24,.012,.32,0xeadfbe,0,{ry:.2});for(let t=0;t<4;t++)e.kutu(0,.012,-.08+t*.05,.15,.002,.014,4866616,0,{ry:.2});e.kutu(.06,.013,.1,.09,.002,.08,8138536,0,{ry:.7})},tabanca(e){h6(e,`tabanca`)},pompali(e){h6(e,`pompali`)},tufek(e){h6(e,`tufek`)},balta(e){h6(e,`balta`)},...Object.fromEntries([`bicak`,`kilic`,`cekic`,`durbunlu`,`makineli`].map(e=>[e,t=>h6(t,e)])),dinamit:f6.dinamit,molotof:f6.molotof,hurda(e){let t=[7173758,9064758,4870745,0x9a6a48];e.kutu(0,0,0,.5,.05,.36,t[0],K.metal,{ry:.1}),e.kutu(-.05,.05,.02,.42,.04,.26,t[1],K.metal,{ry:-.5}),e.sil(.1,.09,-.04,.14,.05,t[2],K.metal,{n:10}),e.sil(.1,.14,-.04,.05,.03,t[3],K.metal,{n:8});for(let n=0;n<8;n++){let r=n*.785;e.kutu(.1+Math.cos(r)*.15,.095,-.04+Math.sin(r)*.15,.05,.04,.05,t[2],K.metal,{ry:-r})}e.cubuk([-.26,.08,-.1],[.12,.2,.12],.05,t[3],K.metal),e.cubuk([-.2,.1,.14],[.2,.15,.06],.035,t[0],K.metal),e.kutu(-.14,.1,-.02,.16,.09,.12,t[1],K.metal,{ry:.7,rz:.2})},sargi:f6.sargi,tonik:f6.tonik};function h6(e,t){e.it(0,.025,.05,0,0,Math.PI/2),f6[t](e),e.cek()}function g6(e){e.kutu(0,-.02,.02,.036,.036,1,q.acik,K.tahta,{yon:`z`}),e.kutu(0,-.025,.54,.16,.05,.05,q.tahta2,K.tahta),e.kutu(0,-.03,-.5,.05,.055,.12,q.demir,K.metal),e.kutu(0,-.035,-.7,.26,.02,.34,7173758,K.metal,{rx:.06});for(let t of[-1,1])e.kutu(t*.13,-.035,-.69,.02,.06,.33,6121070,K.metal);e.kutu(0,-.02,-.535,.26,.06,.02,6121070,K.metal)}function _6(e){e.kutu(0,-.02,-.7,.22,.1,.28,q.komur,K.komur,{dar:.5}),e.kutu(.04,.04,-.66,.1,.07,.1,3355708,K.komur,{ry:.5}),e.kutu(-.05,.03,-.74,.11,.08,.1,2829363,K.komur,{ry:1.1})}var v6={},y6=e=>v6[e]??=(()=>{let t=new y0;return e===`kurek`||e===`kurekD`?(g6(t),e===`kurekD`&&_6(t)):f6[e](t),t.geo()})(),b6={},x6=(e,t)=>b6[t||e]??=(()=>{let n=new y0;return t?function(e,t){if(_v[t]){let n=t===`i0`?1.32:t===`kurt`?1.1:1,r=new y0;r.it(0,0,0),Sv(r,t,{kol:.25}),ey(e,r,n,`insan`)}else{let n=new y0;(function(e,t){let n=Cv[t];for(let[t,r]of Tv)e.it(r[0],r[1],r[2],0,t===`bas`?.35:0),wv[t](e,n),e.cek()})(n,t),ey(e,n,1,`at`)}}(n,t):m6[e](n),n.geo()})(),S6=class{constructor(e){this.D=e,this.M=new Map}guncelle(e,t,n){for(let[t,n]of this.M)e.esya.has(t)||(n.removeFromParent(),this.M.delete(t));let r=new ln,i=new mr,a=new z;for(let n of e.esya.values()){let e=this.M.get(n.id);e||(e=new _s(x6(n.tip,n.gor),r0),e.castShadow=e.receiveShadow=!0,this.D.g.add(e),this.M.set(n.id,e)),e.visible=n.kim!==t,n.kim?n.elde?(e.position.copy(n.elde.p).sub(this.D.mer),e.rotation.y=n.elde.yaw):e.visible=!1:(r.setFromEuler(i.set(0,n.yaw,0)),n.f>=0?(a.copy(n.p).applyMatrix4(J[n.f].M),r.premultiply(new ln().setFromRotationMatrix(J[n.f].M))):a.copy(n.p),e.position.copy(a).sub(this.D.mer),e.quaternion.copy(r))}}temizle(){for(let e of this.M.values())e.removeFromParent();this.M.clear()}},C6=(e=0,t=0,n=0)=>new z(e,t,n),w6=0xd9a47c,T6=class{constructor(){this.s=new gi,this.k=new hu(75,1,.01,8),this.g=new si,this.s.add(this.g);let e=function(e){let t=new y0;t.kutu(0,-.075,-.1,.15,.15,.2,w6,0),t.kutu(0,-.09,-.28,.18,.18,.2,e,K.bez),t.kutu(0,-.085,-.66,.17,.17,.6,e,K.bez),t.kutu(0,-.095,-.2,.19,.19,.05,3813162,0);for(let e=0;e<4;e++){let n=-.057+e*.038,r=e===0||e===3?.012:0;t.kutu(n,.058-r,-.035,.034,.036,.15-r,e%2?w6:0xdfac85,0),t.kutu(n,-.05,.045-r,.034,.13-r,.036,0xcf9a72,0),t.kutu(n,.09-r,.012,.02,.006,.026,0xf0c9ab,0),t.kutu(n,.088-r,-.105,.024,.012,.03,0xc58f69,0)}t.kutu(0,-.1,-.33,.19,.2,.012,4151668,K.bez),t.kutu(0,0,-.215,.035,.03,.06,0xd8b04e,K.metal),t.cubuk([.085,.01,-.12],[.075,.05,-.02],.05,w6,0);let n=t.geo();return n.rotateY(Math.PI),n}(5073802);{let t=5917246,n=new y0;n.kutu(0,-.09,-.12,.19,.17,.22,t,K.bez),n.kutu(0,-.1,-.4,.22,.21,.42,t,K.bez),n.kutu(0,-.1,-.78,.19,.18,.4,5073802,K.bez);for(let e=0;e<4;e++){let t=-.072+e*.048;n.kutu(t,-.085,.01,.04,.1,.1,3944489,0),n.cubuk([t,-.03,.06],[t,-.075,.19],.026,0xeae2cf,0,{dar:.4})}n.cubuk([.1,0,-.1],[.08,-.03,.06],.05,3944489);for(let e=0;e<26;e++){let r=-.08-e*.618%1*.5,i=e*2.4;n.kutu(Math.cos(i)*.1,-.01+Math.sin(i)*.1,r,.03,.1,.03,e%3?t:7626831,0,{dar:.1,rx:-.9,rz:-Math.cos(i)*.8,alt:0})}this.kurtG=n.geo(),this.kurtG.rotateY(Math.PI),this.insanG=e}this.sag=new _s(e,r0),this.sol=new _s(e,r0),this.sol.scale.x=-1,this.sol.geometry=e,this.g.add(this.sag,this.sol),this.hemi=new ru(0xffffff,8939076,1.5),this.gun=new Su(0xffffff,2),this.ates=new Su(0xff7a30,0),this.s.add(this.hemi,this.gun,this.ates),this.ates.position.set(0,-.2,-1);let t=new y0;g6(t),this.kurek=new _s(t.geo(),r0),this.g.add(this.kurek);let n=new y0;_6(n),this.komur=new _s(n.geo(),r0),this.kurek.add(this.komur),this.sil={};for(let e in f6){let t=new y0;f6[e](t);let n=new _s(t.geo(),r0);n.visible=!1,this.g.add(n),this.sil[e]=n}{let e=new y0;for(let t=0;t<5;t++){let n=t*1.257;e.cubuk([0,0,0],[Math.cos(n)*.1,Math.sin(n)*.1,-.09],.05,t%2?0xffe9a0:0xffb040,K.isik,{dar:.1})}e.cubuk([0,0,.02],[0,0,-.26],.07,0xfff6d0,K.isik,{dar:.1}),this.alev=new _s(e.geo(),r0),this.alev.visible=!1,this.g.add(this.alev)}this.yuk=new _s(x6(`cuval`),r0),this.g.add(this.yuk),this.an=null,this.p=C6(.2,-.34,-.62),this.q=new ln,this.cek=1,this.sway=C6(),this.eld=null}oynat(e,t){this.an={ad:e,t:0,s:t}}kol(e,t,n){e.visible=!0,e.position.copy(t),e.lookAt(nb.copy(t).multiplyScalar(2).sub(n)),e.rotateY(Math.PI)}guncelle(e,t){let n=this.an,r=0;n&&(n.t+=e/n.s,r=Math.min(1,n.t),n.t>=1&&(this.an=null)),this.sway.x=G(this.sway.x,W(-t.bx*1.6,-.09,.09),1-Math.exp(-e*10)),this.sway.y=G(this.sway.y,W(t.by*1.6,-.07,.07),1-Math.exp(-e*10));let i=Math.sin(t.sal)*.016*t.salF,a=-Math.abs(Math.cos(t.sal))*.02*t.salF;this.kurt!==t.kurt&&(this.kurt=t.kurt,this.sag.geometry=this.sol.geometry=t.kurt?this.kurtG:this.insanG,this.cek=1);let o=t.sur?`sur`:t.yuk?`yuk`:t.silah?t.silah:t.kurek?`kurek`:`bos`;o!==this.eld&&(this.eld=o,this.cek=1),this.cek=Math.max(0,this.cek-e*4.2);let s=d_(this.cek)*.5;this.g.position.set(this.sway.x+i,this.sway.y+a-s+t.dy*.3,0);for(let e in this.sil)this.sil[e].visible=e===o;this.alev.visible=!1,this.kurek.visible=o===`kurek`,this.yuk.visible=o===`yuk`,this.komur.visible=!!t.dolu;let c=C6(.4,-.62,.12),l=C6(-.4,-.62,.12);{let e=this.sil[o]?.66:1;this.sag.scale.setScalar(e),this.sol.scale.setScalar(e)}if(this.sil[o]){let i=this.sil[o],a=o===`tabanca`,s=E6[o];if(t.durbun){i.visible=this.sag.visible=this.sol.visible=!1,this.p.set(...s.n);return}let u=t.nis||0;if(eb[o]){let t=eb[o],a=C6(...t.p),s=[...t.e];if(n?.ad===`vur`){let e=r<.28?-d_(r/.28):G(-1,1,d_((r-.28)/.2))*(r>.5?1-d_((r-.5)/.5):1);a.x-=.22*Math.max(0,e),a.z-=.24*Math.max(0,e),a.y+=-.16*e,s[0]+=-1.35*Math.max(0,e)+.5*-Math.min(0,e),s[2]+=.45*Math.max(0,e)}let l=1-Math.exp(-e*(n?34:13));this.p.lerp(a,l),this.q.slerp(ab.setFromEuler(ob.set(s[0],s[1],s[2],`YXZ`)),l),i.position.copy(this.p),i.quaternion.copy(this.q),this.kol(this.sag,C6(0,-.02,.05).applyQuaternion(this.q).add(this.p),c),this.sol.visible=!1;return}if(o===`dinamit`||o===`molotof`){let a=o===`dinamit`,s=t.at>=0?d_(Math.min(1,t.at*2.2)):0,l=n?.ad===`firlat`?Math.sin(r*Math.PI):0,u=C6(.24+.05*s-.12*l,(a?-.24:-.28)+.2*s-.06*l,-.5+.2*s-.5*l);this.p.lerp(u,1-Math.exp(-e*(l?40:13))),i.visible=!(n?.ad===`firlat`&&r>.35),i.position.copy(this.p),i.rotation.set(a?.5:-.2+s*.7,a?.5:.3,0),this.kol(this.sag,rb.copy(this.p).add(C6(.01,a?-.03:.04,.07)),c),this.sol.visible=!1;return}if(o===`sargi`||o===`tonik`){let n=t.iy>=0?Math.sin(Math.min(1,t.iy*1.15)*Math.PI):0,r=o===`sargi`,a=r?C6(.16-.1*n,-.29+.04*n,-.5):C6(.2-.17*n,-.36+.26*n,-.52+.24*n);this.p.lerp(a,1-Math.exp(-e*13)),i.position.copy(this.p),i.rotation.set(r?.3:n*1.5,r?t.iy*14*(t.iy>0):.4,0),this.kol(this.sag,rb.copy(this.p).add(C6(.01,r?-.01:.02,.05)),c),r?this.kol(this.sol,C6(-.1+.05*n,-.33+.04*n,-.5),l):this.sol.visible=!1;return}let d=C6(...s.p).lerp(C6(...s.n),u),f=[0,.05*(1-u),0],p=n?.ad===`ates`?r:1,m=(1-p)**2.2,h=t.dol>=0?Math.sin(Math.min(1,t.dol*1.02)*Math.PI):0,g=t.dol>=0?t.dol:0;if(d.z+=m*s.t[0],d.y+=m*.03,f[0]+=m*s.t[1]-h*.1,o===`pompali`&&p<1){let e=Math.sin(W((p-.35)/.5)*Math.PI);d.z+=e*.035,f[0]+=e*.06}if((o===`tufek`||o===`durbunlu`)&&p<1){let e=Math.sin(W((p-.3)/.55)*Math.PI);f[0]+=e*.16,f[2]-=e*.12}d.y-=h*.06,a?(f[0]+=h*.75,f[2]+=h*.5,d.x-=h*.1):(f[2]+=h*.55,f[0]+=h*.3,d.x-=h*.06);let _=1-Math.exp(-e*(p<1?60:16));this.p.lerp(d,_),this.q.slerp(ab.setFromEuler(ob.set(f[0],f[1],f[2],`YXZ`)),_),i.position.copy(this.p),i.quaternion.copy(this.q),this.kol(this.sag,C6(.004,-.045,.05).applyQuaternion(this.q).add(this.p),C6(.36,-.6,.22));let v=C6(...s.e);if(h>0){let e=Math.sin(g*26)*.035;v.lerp(C6(-.05,-.12+e,-.02),Math.min(1,h*1.6))}o===`pompali`&&p<1&&(v.z+=Math.sin(W((p-.35)/.5)*Math.PI)*.13),a&&h<.05?this.kol(this.sol,rb.set(-.012,-.075,.055).applyQuaternion(this.q).add(this.p),l):this.kol(this.sol,v.applyQuaternion(this.q).add(this.p),l),n?.ad===`ates`&&n.t*n.s<.055&&(this.alev.visible=!0,this.alev.position.set(0,s.u[0],s.u[1]).applyQuaternion(this.q).add(this.p),this.alev.quaternion.copy(this.q),this.alev.rotateZ(Math.random()*6),this.alev.scale.setScalar(a?1:1.7))}else if(o===`kurek`){let i=C6(.27,-.4,-.66),a=[.1,.36,.12];if(t.dolu&&(i.set(.17,-.37,-.66),a[0]=.02,a[1]=.2,a[2]=0),n?.ad===`al`){let e=Math.sin(r*Math.PI);i.z-=.34*e,i.y-=.1*e,a[0]=G(a[0],-.42,e),a[1]*=1-e}if(n?.ad===`at`){let e=r<.3?-r/.3*.3:+Math.sin((r-.3)/.7*Math.PI);i.z-=.42*e,i.y+=.06*Math.max(0,e),a[0]+=.1*e,a[2]=-1.5*d_(W((r-.3)/.25))*(1-d_(W((r-.65)/.35))),this.komur.visible=r<.42}if(n?.ad===`vur`){let e=r<.28?-d_(r/.28):G(-1,1,d_((r-.28)/.24))*(r>.52?1-d_((r-.52)/.48):1);i.x-=.2*e,i.z-=.16*Math.max(0,e),i.y+=.14*-Math.min(0,e),a[1]+=-.95*-e*-1,a[0]+=.55*-Math.min(0,e)-.5*Math.max(0,e),a[2]=-.7*e}let o=1-Math.exp(-e*(n?34:13));this.p.lerp(i,o),this.q.slerp(ab.setFromEuler(ob.set(a[0],a[1],a[2],`YXZ`)),o),this.kurek.position.copy(this.p),this.kurek.quaternion.copy(this.q),this.kol(this.sag,C6(.01,0,.36).applyQuaternion(this.q).add(this.p),c),this.kol(this.sol,C6(-.01,0,-.2).applyQuaternion(this.q).add(this.p),l)}else if(o===`yuk`){this.yuk.geometry=x6(t.yuk,t.yukG);let e=/_(at|ozel|tek)$/.test(t.yuk),n=t.yuk.startsWith(`les_`),r=tb[t.yuk],i=e?.3:n?.4:r||(t.yuk===`fener`?.7:.62),a=e?-.56:n?-.5:t.yuk===`fici`?-.72:r?-.4:-.6;this.yuk.scale.setScalar(i),this.yuk.position.set(e?-.1:0,a,n?-.78:r?-.6:-.72),this.yuk.rotation.set(0,e?.5:n?1.35:0,0),this.kol(this.sag,C6(.19,a+.12,-.64),c),this.kol(this.sol,C6(-.19,a+.12,-.64),l)}else if(o===`sur`){let e=rb.copy(t.sur.gaz);e.z>-.15&&(e.z=-.15);let n=e.length();n>.95&&e.multiplyScalar(.95/n),this.sag.visible=n<1.9,this.sag.visible&&this.kol(this.sag,e.sub(this.g.position),C6(.34,-.6,.1));let r=ib.copy(t.sur.fren),i=r.length();i>.95&&r.multiplyScalar(.95/i),this.sol.visible=!!t.sur.frende&&r.z<-.1,this.sol.visible&&this.kol(this.sol,r.sub(this.g.position),C6(-.3,-.6,.1))}else{let e=t.salF,i=t.sal;if(n?.ad===`pence`){let e=Math.sin(r*Math.PI);this.kol(this.sag,C6(.34-.5*r*e*1.6,-.44+.42*e,-.46-.26*e),c),this.kol(this.sol,C6(-.34+.2*e,-.44+.16*e,-.42-.1*e),l)}else if(n?.ad===`uzan`){let e=Math.sin(r*Math.PI);this.kol(this.sag,C6(.2-.12*e,-.36+.16*e,-.42-.3*e),c),this.sol.visible=!1}else this.kol(this.sag,C6(.34,(t.kurt?-.3:-.47)+Math.sin(i)*.03*e,-.56-Math.sin(i)*.09*e),c),this.kol(this.sol,C6(-.34,(t.kurt?-.3:-.47)-Math.sin(i)*.03*e,-.56+Math.sin(i)*.09*e),l)}}isikla(e,t,n,r){let i=1-n*.82;this.hemi.color.copy(e.hemi.color),this.hemi.groundColor.copy(e.hemi.groundColor),this.hemi.intensity=e.hemi.intensity*(1-n*.35),this.gun.color.copy(e.gunes.color),this.gun.intensity=e.gunes.intensity*i,ab.copy(t.quaternion).invert(),this.gun.position.copy(e.yon).applyQuaternion(ab),this.hemi.position.set(0,1,0).applyQuaternion(ab),this.ates.intensity=r}boyut(e,t){this.k.aspect=e,this.k.fov=t,this.k.updateProjectionMatrix()}},E6={tabanca:{p:[.16,-.17,-.5],n:[0,-.0905,-.46],e:[-.01,-.07,.05],u:[.052,-.32],t:[.07,.4]},pompali:{p:[.17,-.19,-.46],n:[0,-.079,-.34],e:[0,-.03,-.46],u:[.045,-.8],t:[.13,.22]},tufek:{p:[.16,-.19,-.48],n:[0,-.093,-.34],e:[0,-.04,-.4],u:[.034,-1.08],t:[.1,.16]},durbunlu:{p:[.17,-.2,-.46],n:[0,-.109,-.2],e:[0,-.045,-.46],u:[.036,-1.22],t:[.14,.2]},makineli:{p:[.17,-.2,-.46],n:[0,-.118,-.3],e:[0,-.09,-.46],u:[.04,-.78],t:[.022,.02]}},eb={balta:{p:[.27,-.3,-.42],e:[.75,.2,-.1]},cekic:{p:[.27,-.31,-.42],e:[.8,.25,-.1]},bicak:{p:[.24,-.27,-.44],e:[.35,.25,-.2]},kilic:{p:[.28,-.32,-.42],e:[.7,.35,-.25]}},tb={altin:.9,gumus:.9,heykel:.9,saat:1,samdan:.85,vazo:.85,kitap:.85,mermi:.9,fisek:.9,tufekM:.9,sargi:1,tonik:1,kagit:.9,tabanca:1,pompali:.7,tufek:.6,balta:.8,tablo:.6,bicak:1,kilic:.7,cekic:.9,durbunlu:.6,makineli:.7,dinamit:1,molotof:1,hurda:.8},nb=C6(),rb=C6(),ib=C6(),ab=new ln,ob=new mr,sb={1:[900,0xffffff,.09,-2.1,.9],2:[150,0xc8ff7a,.07,.05,.5],3:[420,0xffa050,.06,.55,1]},cb=class{constructor(e){let t=new Float32Array(2700);for(let e=0;e<2700;e++)t[e]=Math.random()*34;let n=new mo;n.setAttribute(`position`,new Ca(t,3)),this.u={t:n0.t,goz:{value:new z},renk:{value:new V},bo:{value:.1},hz:{value:-2},sal:{value:1},sac:{value:0},ek:{value:600}},this.m=new pc(n,new il({transparent:!0,depthWrite:!1,uniforms:this.u,vertexShader:`uniform vec3 goz;uniform float t,bo,hz,sal,ek;varying float a;void main(){float K=34.;vec3 p=position;p.y+=t*hz*(.7+fract(position.x)*.6);p.x+=sin(t*.7+position.z)*sal+t*sal*.5;p.z+=cos(t*.6+position.x)*sal;p=mod(p-goz+K*.5,K)-K*.5+goz;vec4 v=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;gl_PointSize=min(bo*ek/-v.z,ek*.03);a=smoothstep(17.,11.,length(p-goz))*smoothstep(.3,1.4,-v.z);}`,fragmentShader:`uniform vec3 renk;uniform float sac,t;varying float a;void main(){vec2 q=abs(gl_PointCoord-.5);if(max(q.x,q.y)*1.2+min(q.x,q.y)*.6>.56)discard;gl_FragColor=vec4(renk,a*(1.-sac*(.5+.5*sin(t*3.+gl_FragCoord.x*.02))));
#include <colorspace_fragment>
}`})),this.m.frustumCulled=!1,this.m.visible=!1,this.m.renderOrder=5,this.k=0,e.add(this.m)}guncelle(e,t,n,r,i,a){let o=sb[e],s=o&&!r&&(e!==2||i>.3);this.k=G(this.k,+!!s,1-Math.exp(-n*3)),o&&this.tur!==e&&(this.k<.1||!this.tur)&&(this.tur=e);let c=sb[this.tur];this.m.visible=!!c&&this.k>.03,this.m.visible&&(this.m.geometry.setDrawRange(0,c[0]*this.k|0),this.u.goz.value.copy(t),this.u.renk.value.setHex(c[1]),this.tur===1&&this.u.renk.value.multiplyScalar(G(1,.45,i)),this.u.bo.value=c[2],this.u.hz.value=c[3],this.u.sal.value=c[4],this.u.sac.value=+(this.tur===2),this.u.ek.value=innerHeight*(window.O?.R?.getPixelRatio()||1)*.75)}},lb=[[0,726064,1779528,0xa9c0ff,.85,6981324,3815504,1.35],[.215,1055548,2831191,0xa9c0ff,.8,6981324,3815504,1.35],[.255,3955348,0xf0a070,0xff9a5c,1.2,0x9a9ac8,6965824,1.3],[.31,5214936,0xf6d3a4,0xffdca8,2.7,0xb7d2f2,0xa07850,1.6],[.5,4165088,0xe6dcc0,0xfff2d8,3.3,0xc4defa,0xb08a5c,1.75],[.68,4884172,0xf2cf96,0xffd79a,2.9,0xc0d0ea,0xa87a50,1.6],[.745,4018062,0xf0834e,0xff7e42,1.7,0xa58fc0,7620668,1.25],[.79,1318210,4404828,0xa9c0ff,.7,7110852,3946576,1.35],[1,726064,1779528,0xa9c0ff,.85,6981324,3815504,1.35]],ub=e=>new V(e),db=class{constructor(e,t){this.s=e,this.uz=300,this.g=new si,e.add(this.g),this.gun=.3,this.sis=new hi(0xffffff,60,300),e.fog=this.sis,this.R={ust:ub(0),ufuk:ub(0),gun:ub(0),gok:ub(0),yer:ub(0)},this.gece=0,this.u={ust:{value:this.R.ust},ufuk:{value:this.R.ufuk},gu:{value:new z},ay:{value:new z},gc:{value:this.R.gun},gece:{value:0},kz:{value:0},t:n0.t},this.kz=0,this.gorusK=1;let n=new _s(new Sc(1e3,4),new il({side:1,depthWrite:!1,depthTest:!1,uniforms:this.u,vertexShader:`varying vec3 y;void main(){y=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 y;uniform vec3 ust,ufuk,gu,ay,gc;uniform float gece,kz,t;float h(vec3 p){p=fract(p*vec3(.1031,.11369,.13787));p+=dot(p,p.yzx+19.19);return fract((p.x+p.y)*p.z);}
void main(){vec3 d=normalize(y);float e=max(d.y,0.);vec3 r=mix(ufuk,ust,pow(smoothstep(0.,.55,e+.02),.62));float g=dot(d,gu);r+=gc*(pow(max(g,0.),7.)*.16+pow(max(g,0.),60.)*.3)*(1.-gece);if(g>.9988)r=mix(gc,vec3(1.),.6)*1.7*(1.-gece)+r*gece;float a=dot(d,ay);if(a>.9984-kz*.0022){vec3 q=d*70.;r=mix(r,mix(vec3(.93,.94,.86),vec3(1.05,.035,.02),kz)*(.86+.14*step(.5,h(floor(q)))),gece);}r+=mix(vec3(.5,.6,.9)*pow(max(a,0.),50.)*.14,vec3(.9,.04,.03)*(pow(max(a,0.),14.)*.34+pow(max(a,0.),90.)*.4),kz)*gece;
vec3 q=floor(d*190.);float s=h(q);if(gece>.02&&e>.03&&s>.9965)r+=vec3(.95,.95,1.)*gece*smoothstep(.03,.3,e)*(.5+.5*sin(t*2.+s*9e3));gl_FragColor=vec4(r,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));n.renderOrder=-10,n.frustumCulled=!1,this.g.add(n),this.tepeM=new Eo({vertexColors:!0,fog:!1,depthWrite:!0}),this.tepe=[0,1,2].map(e=>{let t=new y0,n=7+e*31,r=()=>(n=n*16807%0x7fffffff)/0x7fffffff;for(let n=0;n<46;n++){let i=n/46*6.283+r()*.1,a=560+r()*220,o=60+r()*130,s=26+r()*r()*120,c=Math.sin(i)*a,l=Math.cos(i)*a,u=r()<.5?0xffffff:0xeae2e0,d=n*1.7+1,f=o*.62;if(e===0)t.kule(c,-30,l,[[0,f*1.5,0xf2e6e0],[30+s*.3,f*1.02,u],[30+s*.55,f*.84,0xe2d2cc],[30+s*.6,f*.7,0xffffff],[30+s*.95,f*.64,u],[30+s,f*.67,0xffffff]],{t:d,n:12});else if(e===1){let e=60+s*1.35;t.kule(c,-30,l,[[0,f*1.9,0xa9b4c4],[30+e*.4,f*1.12,0x98a5b8],[30+e*.52,f*.8,0xf4f8fc],[30+e*.8,f*.34,0xffffff],[30+e,f*.03,0xffffff]],{t:d,n:7})}else if(n%3==0){let e=50+s;t.kule(c,-30,l,[[0,f*2.1,0x9a8c8c],[30+e*.45,f*1.1,9075838],[30+e*.9,f*.46,7299170],[30+e,f*.34,0xff9a5a],[30+e*.93,f*.2,0xffc070]],{t:d,n:9})}else t.kule(c,-30,l,[[0,f*1.5,0xa99a98],[30+s*.3,f*.8,9404544],[30+s*.62,f*.2,8220272]],{t:d,n:6})}let i=t.n,a=t.c;for(let e=0;e<i.length;e+=3){let t=.8+.2*W(i[e]*.7+i[e+1]*.8+.3);a[e]*=t,a[e+1]*=t,a[e+2]*=t}let o=new _s(t.geo(),this.tepeM);return o.renderOrder=-8,o.frustumCulled=!1,this.g.add(o),o});let r=91,i=()=>(r=r*16807%0x7fffffff)/0x7fffffff;this.bulM=new ol({fog:!1,flatShading:!0}),this.bul=new tc(new Sc(.62,1),this.bulM,105),this.bul.frustumCulled=!1,this.bul.renderOrder=-7,this.B=[],this.yag=new cb(e),this.bg={gor:1,k:1},this.tun=0;for(let e=0;e<15;e++){let e=(i()-.5)*1400,t=(i()-.5)*1400,n=150+i()*70,r=30+i()*46;for(let a=0;a<7;a++){let o=1-Math.abs(a-3)/4.2;this.B.push([e+(a-3)*r*.36,n+o*8+i()*4,t+(i()-.5)*26,r*(.55+o*.5),9+o*22,r*(.5+i()*.3)])}}this.g.add(this.bul),this.gunes=new Su(0xffffff,3),this.gunes.castShadow=!0;let a=this.gunes.shadow;a.mapSize.set(2048,2048),a.camera.near=1,a.camera.far=190,a.bias=-6e-4,a.normalBias=.05,e.add(this.gunes,this.gunes.target),this.hemi=new ru(0xffffff,8939076,1.5),e.add(this.hemi),this.golge(46),this.yon=new z(0,1,0),this.isik=[0,1,2].map(()=>{let t=new yu(0xffc070,0,17,1.5);return e.add(t),t})}golge(e){let t=this.gunes.shadow.camera;t.left=t.bottom=-e,t.right=t.top=e,t.updateProjectionMatrix(),this.gr=e}guncelle(e,t,n,r,i=0){this.kz=G(this.kz,i,1-Math.exp(-r*.8)),this.u.kz.value=this.kz,this.gun=e;let a=0;for(;lb[a+1][0]<e;)a++;let o=lb[a],s=lb[a+1],c=d_((e-o[0])/(s[0]-o[0])),l=(e,t)=>t.setHex(o[e]).lerp(fb.setHex(s[e]),c),u=this.R,d=e=>G(o[e],s[e],c);l(1,u.ust),l(2,u.ufuk),l(3,u.gun),l(5,u.gok),l(6,u.yer);let f=1-d_((Math.sin((e-.25)*6.2832)+.13)/.2);this.gece=f,this.u.gece.value=f;let p=e0[t0(t)],m=1-Math.exp(-r*.5);this.bs||=ub(p.sis),this.bs.lerp(pb.setHex(p.sis),r?m:1),this.bg.gor=G(this.bg.gor,p.gor,r?m:1),pb.copy(this.bs),u.ufuk.lerp(mb.copy(u.ufuk).multiply(pb),.5);{let e=this.kz*f;u.ust.lerp(mb.setHex(2755096),e*.75),u.ufuk.lerp(mb.setHex(6954012),e*.72),u.gun.lerp(mb.setHex(0xff8a70),e*.7),u.gok.lerp(mb.setHex(0xb8808e),e*.5)}let h=(e-.25)*6.2832,g=Math.cos(h),_=Math.sin(h),v=this.u.gu.value.set(g*.82,_,.42).normalize(),y=this.u.ay.value.set(-g*.7,Math.max(-_,.02)*.9,-.5).normalize(),b=this.yon.copy(_>-.08?v:y);b.y<.16&&(b.y=.16,b.normalize()),this.gunes.color.copy(u.gun),this.gunes.intensity=d(4)*(_>-.08?W((_+.08)/.12,.15,1):1),this.hemi.color.copy(u.gok),this.hemi.groundColor.copy(u.yer),this.hemi.intensity=d(7)*G(1,this.gorusK,f)*(1+.75*(this.icK||0))*(1-.62*this.tun),this.gunes.intensity*=1-.9*this.tun;let x=this.gr*2/this.gunes.shadow.mapSize.x*4,S=Math.round(n.x/x)*x,C=Math.round(n.z/x)*x;this.gunes.target.position.set(S,n.y-2,C),this.gunes.position.copy(this.gunes.target.position).addScaledVector(b,95),this.sis.color.copy(u.ufuk);let w=this.bg.gor;this.sis.far=this.uz*w,this.sis.near=this.uz*.3*w*w,p.hava===2?u.ust.lerp(u.ufuk,.72):p.hava===1?u.ust.lerp(u.ufuk,.3):p.hava===3&&(u.ust.lerp(mb.setHex(7027248).multiplyScalar(1-f*.8),.78),u.ufuk.lerp(mb.setHex(0xd8743c).multiplyScalar(1-f*.72),.4),this.sis.color.copy(u.ufuk)),this.yag.guncelle(p.hava,n,r,this.tun>.4||this.icK>.6,f);{let e=p.hava,t=!r||!this.tepeK,n=1-Math.exp(-r*.3);this.tepeK??=[0,0,0];for(let r=0;r<3;r++){let i=this.tepeK[r]=G(this.tepeK[r],+(r===0?e===0:r===1?e===1:e===3),t?1:n),a=this.tepe[r];a.visible=i>.02,a.position.y=-190*(1-i)}}this.tepeM.color.copy(u.ufuk).lerp(fb.setHex(p.kaya).multiplyScalar(G(1,.14,f)),.34),this.bulM.color.setRGB(.5,.5,.5),this.bulM.emissive.setRGB(1,1,1).lerp(u.ufuk,p.hava===2?.85:p.hava===3?.92:.45).multiplyScalar(G(.62,.07,f)),n0.isik.value=G(.25,1.5,f),this.g.position.copy(n),this.g.position.y=0;let T=hb;for(let e=0;e<this.B.length;e++){let t=this.B[e],n=((t[0]+n0.t.value*1.6+700)%1400+1400)%1400-700;T.makeScale(t[3],t[4],t[5]),T.setPosition(n,t[1],t[2]),this.bul.setMatrixAt(e,T)}this.bul.count=this.B.length,this.bul.instanceMatrix.needsUpdate=!0}lambalar(e,t,n,r){let i=this.isik.filter(e=>e.visible).length;if(!i)return;let a=e.map(e=>[e,(e.p.x-n.x-t.x)**2+(e.p.z-n.z-t.z)**2]).filter(e=>e[1]<3600).sort((e,t)=>e[1]-t[1]).slice(0,i);for(let e=0;e<this.isik.length;e++){let t=this.isik[e],i=a[e]?.[0];!i||!t.visible?t.intensity=0:(t.position.set(i.p.x-n.x,i.p.y,i.p.z-n.z),t.color.setHex(i.ates?0xff8a3a:0xffc070),t.intensity=G(2+9*(this.icK||0),17,this.gece)*i.g*(i.ates?.85+.15*Math.sin(r*17)*Math.sin(r*9.1):1))}}},fb=ub(0),pb=ub(0),mb=ub(0),hb=new ir,gb=class{constructor(e,t=300){this.D=e,this.n=t,this.L=[];let n=new bc(1,1,1);this.m=new tc(new Sc(.62,1),new ol,t),this.m.frustumCulled=!1,this.m.setColorAt(0,new V),this.k=new tc(n,new Eo,90),this.k.frustumCulled=!1,this.k.setColorAt(0,new V),this.K=[],e.g.add(this.m,this.k),this.m.count=this.k.count=0}at(e,t){let n=t.parlak?this.K:this.L,r=t.yay||0,i=()=>(Math.random()-.5)*2;n.length>=(t.parlak?90:this.n)&&n.shift(),n.push({x:e.x+i()*(t.sac||0),y:e.y+i()*(t.sac||0),z:e.z+i()*(t.sac||0),vx:(t.v?.x||0)+i()*r,vy:(t.v?.y||0)+i()*r,vz:(t.v?.z||0)+i()*r,b0:t.b0??.1,b1:t.b1??.1,t:0,om:(t.om||1)*(.75+Math.random()*.5),r:t.renk??0xffffff,ag:t.ag||0,su:t.sur??.5,d:Math.random()*6,dh:i()*3})}guncelle(e){this.yaz(this.L,this.m,e),this.yaz(this.K,this.k,e)}yaz(e,t,n){let r=this.D.mer,i=0;for(let t=e.length-1;t>=0;t--){let r=e[t];r.t+=n,r.t>r.om&&(e[t]=e[e.length-1],e.pop())}for(let a of e){let e=a.t/a.om,o=Math.exp(-a.su*n);a.vx*=o,a.vz*=o,a.vy=a.vy*o-a.ag*n,a.x+=a.vx*n,a.y+=a.vy*n,a.z+=a.vz*n;let s=(a.b0+(a.b1-a.b0)*Math.min(1,e*1.8))*(e>.55?1-(e-.55)/.45:1);vb.setFromAxisAngle(yb,a.d+a.dh*a.t),_b.compose(bb.set(a.x-r.x,a.y,a.z-r.z),vb,xb.set(s,s,s)),t.setMatrixAt(i,_b),t.setColorAt(i++,Sb.setHex(a.r))}t.count=i,i&&(t.instanceMatrix.needsUpdate=!0,t.instanceColor.needsUpdate=!0)}},_b=new ir,vb=new ln,yb=new z(.4,.8,.45).normalize(),bb=new z,xb=new z,Sb=new V,Cb=class{constructor(){this.c=null,this.guc=.8,this.sR=0,this.sT=0}ac(){if(this.c){this.c.state===`suspended`&&this.c.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.c=new e;this.ana=t.createGain(),this.ana.gain.value=this.guc;let n=t.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=5,this.ana.connect(n).connect(t.destination);let r=t.sampleRate*2,i=(this.bey=t.createBuffer(1,r,t.sampleRate)).getChannelData(0);for(let e=0;e<r;e++)i[e]=Math.random()*2-1;let a=(this.kah=t.createBuffer(1,r*2,t.sampleRate)).getChannelData(0),o=0;for(let e=0;e<r*2;e++)o=(o+.02*(Math.random()*2-1))/1.02,a[e]=o*3.5;this.gum=this.dongu(this.kah,`lowpass`,170,0),this.ruz=this.dongu(this.bey,`bandpass`,420,0,.5),this.ray=this.dongu(this.bey,`bandpass`,2300,0,1.2),this.har=this.dongu(this.kah,`bandpass`,520,0,.7),this.fren=this.dongu(this.bey,`bandpass`,3100,0,9),this.dd=t.createGain(),this.dd.gain.value=0,this.dd.connect(this.ana),this.do=[311,370,466,554].map(e=>{let n=t.createOscillator(),r=t.createGain();return n.type=`triangle`,n.frequency.value=e,r.gain.value=.16,n.connect(r).connect(this.dd),n.start(),[n,e]});let s=t.createBufferSource(),c=t.createBiquadFilter(),l=t.createGain();s.buffer=this.bey,s.loop=!0,c.type=`bandpass`,c.frequency.value=1500,c.Q.value=.8,l.gain.value=.2,s.connect(c).connect(l).connect(this.dd),s.start()}silah(e,t=1){if(!this.c||t<.01)return;let n=.95+Math.random()*.1;e===`tabanca`?(this.vur(1500*n,.16,+t,{q:.4,f2:380}),this.vur(220*n,.26,1.6*t,{b:this.kah,t:`lowpass`,f2:70}),this.ton(170*n,.09,.4*t,{t:`square`,f2:50}),this.vur(700,.7,.14*t,{q:.4,gec:.05,f2:220})):e===`pompali`?(this.vur(900*n,.3,1.4*t,{q:.3,f2:180}),this.vur(140*n,.45,2.4*t,{b:this.kah,t:`lowpass`,f2:45}),this.ton(110,.16,.5*t,{t:`square`,f2:34}),this.vur(500,1,.2*t,{q:.4,gec:.08,f2:160}),this.vur(1500,.06,.3*t,{gec:.32,q:3}),this.vur(1100,.07,.34*t,{gec:.48,q:3})):e===`makineli`||e===`kule`?(this.vur(1700*n,.07,.75*t,{q:.4,f2:420}),this.vur(200*n,.13,1.2*t,{b:this.kah,t:`lowpass`,f2:70}),e===`kule`&&this.ton(210*n,.05,.2*t,{t:`square`,f2:90})):(this.vur(2100*n,.14,1.2*t,{q:.4,f2:500}),this.vur(180*n,.36,2*t,{b:this.kah,t:`lowpass`,f2:55}),this.vur(900,1.3,.2*t,{q:.4,gec:.07,f2:240}),this.vur(1900,.05,.26*t,{gec:.3,q:4}),this.vur(1500,.05,.3*t,{gec:.44,q:4}))}dolum(e){for(let[t,n]of[[.05,1200],[.25,1900],[.4,2100],[.55,1900],[.7,2100],[.95,1e3]])this.vur(n,.045,.26,{gec:t*e,q:5}),this.ton(n*.25,.03,.06,{gec:t*e,t:`square`})}canli(e,t=1){if(!this.c||t<.03)return;let n=this.c,r=n.currentTime,i=.8+Math.random()*.45,a={hirla:[92,.9,.34,420],saldir:[130,.45,.4,700],olum:[120,.9,.38,520],iri:[55,1.3,.55,260],hey:[190,.3,.2,900]}[e];if(e===`kisne`){for(let e=0;e<9;e++)this.ton((1050-e*75)*i*(e%2?1.12:1),.13,.1*t,{t:`sawtooth`,gec:e*.085,f2:(930-e*72)*i});this.vur(1700,.8,.07*t,{q:2,f2:700});return}if(!a)return;let[o,s,c,l]=a,u=n.createOscillator(),d=n.createOscillator(),f=n.createOscillator(),p=n.createGain(),m=n.createBiquadFilter(),h=n.createBiquadFilter(),g=n.createGain();u.type=`sawtooth`,d.type=`square`,u.frequency.setValueAtTime(o*i,r),u.frequency.linearRampToValueAtTime(o*i*(e===`olum`?.5:1.18),r+s*.45),u.frequency.linearRampToValueAtTime(o*i*.7,r+s),d.frequency.value=o*i*.502,f.frequency.value=24+Math.random()*14,p.gain.value=o*.22,f.connect(p),p.connect(u.frequency),p.connect(d.frequency),m.type=`bandpass`,m.Q.value=2.2,m.frequency.setValueAtTime(l*i,r),m.frequency.linearRampToValueAtTime(l*i*1.7,r+s*.4),m.frequency.linearRampToValueAtTime(l*i*.8,r+s),h.type=`lowpass`,h.frequency.value=1700,g.gain.setValueAtTime(0,r),g.gain.linearRampToValueAtTime(c*t*1.5,r+s*.14),g.gain.linearRampToValueAtTime(c*t,r+s*.6),g.gain.exponentialRampToValueAtTime(.001,r+s),u.connect(m),d.connect(m),m.connect(h).connect(g).connect(this.ana);for(let e of[u,d,f])e.start(r),e.stop(r+s+.05);this.vur(l*2,s*.8,.1*t,{q:.8})}ses(e){this.guc=e,this.ana&&(this.ana.gain.value=e)}dongu(e,t,n,r,i=.7){let a=this.c,o=a.createBufferSource(),s=a.createBiquadFilter(),c=a.createGain();return o.buffer=e,o.loop=!0,s.type=t,s.frequency.value=n,s.Q.value=i,c.gain.value=r,o.connect(s).connect(c).connect(this.ana),o.start(),{k:s,v:c}}vur(e,t,n,{t:r=`bandpass`,q:i=1,f2:a,gec:o=0,b:s,pan:c=0}={}){let l=this.c;if(!l||n<.003)return;let u=l.createBufferSource(),d=l.createBiquadFilter(),f=l.createGain(),p=l.currentTime+o;u.buffer=s||this.bey,d.type=r,d.Q.value=i,d.frequency.setValueAtTime(e,p),a&&d.frequency.exponentialRampToValueAtTime(a,p+t),f.gain.setValueAtTime(0,p),f.gain.linearRampToValueAtTime(n,p+.004),f.gain.exponentialRampToValueAtTime(8e-4,p+t),u.connect(d).connect(f);let m=f;if(c){let e=l.createStereoPanner();e.pan.value=W(c,-1,1),f.connect(e),m=e}m.connect(this.ana),u.start(p,Math.random()*1.2,t+.05)}ton(e,t,n,{t:r=`sine`,f2:i,gec:a=0}={}){let o=this.c;if(!o||n<.003)return;let s=o.createOscillator(),c=o.createGain(),l=o.currentTime+a;s.type=r,s.frequency.setValueAtTime(e,l),i&&s.frequency.exponentialRampToValueAtTime(i,l+t),c.gain.setValueAtTime(0,l),c.gain.linearRampToValueAtTime(n,l+.004),c.gain.exponentialRampToValueAtTime(8e-4,l+t),s.connect(c).connect(this.ana),s.start(l),s.stop(l+t+.05)}cal(e,t=1){if(!this.c||t<.02)return;let n=.92+Math.random()*.16;switch(e){case`kurekle`:this.vur(1900*n,.26,.34*t,{f2:700,q:.8}),this.vur(420,.16,.3*t,{gec:.1,b:this.kah,t:`lowpass`});for(let e=0;e<4;e++)this.vur(2600*n+e*300,.05,.12*t,{gec:.12+e*.045,q:3});break;case`ocak`:this.vur(900,.2,.22*t,{gec:.1,q:.7}),this.vur(240,.7,.8*t,{gec:.2,b:this.kah,t:`lowpass`,f2:90}),this.vur(1400,.5,.16*t,{gec:.22,f2:400,q:.5});break;case`et`:this.vur(300*n,.1,.7*t,{b:this.kah,t:`lowpass`}),this.vur(1300*n,.06,.18*t,{q:1});break;case`kafa`:this.vur(420*n,.12,.8*t,{b:this.kah,t:`lowpass`}),this.ton(980,.1,.13*t,{f2:1500});break;case`vurus`:this.vur(130*n,.26,1.5*t,{b:this.kah,t:`lowpass`}),this.vur(800*n,.1,.3*t,{q:.7});break;case`aci`:this.vur(200*n,.16,+t,{b:this.kah,t:`lowpass`}),this.ton(210*n,.22,.16*t,{t:`sawtooth`,f2:120});break;case`dustum`:this.ton(190,1.8,.2*t,{t:`sawtooth`,f2:48}),this.vur(110,.6,1.4*t,{b:this.kah,t:`lowpass`,gec:.5});break;case`bosclik`:this.vur(2600,.03,.3*t,{q:6});break;case`para`:for(let[e,n]of[[0,1900],[.07,2500],[.14,3100]])this.ton(n,.28,.09*t,{gec:e}),this.ton(n*1.5,.16,.04*t,{gec:e});this.vur(3800,.1,.12*t,{q:3});break;case`cekmece`:this.vur(520*n,.2,.4*t,{q:1.2,f2:900}),this.vur(200,.09,.5*t,{gec:.18,b:this.kah,t:`lowpass`});break;case`kasa`:for(let e=0;e<8;e++)this.vur(2400,.025,.2*t,{gec:e*.06,q:7});this.ton(95,1.1,.12*t,{t:`sawtooth`,f2:150,gec:.55}),this.vur(160,.5,+t,{gec:.5,b:this.kah,t:`lowpass`});break;case`alarm`:for(let e=0;e<22;e++)this.ton(e%2?1760:1480,.08,.13*t,{gec:e*.085,t:`square`});break;case`sar`:for(let e=0;e<4;e++)this.vur(2300*n,.16,.1*t,{gec:e*.24,q:.7,f2:3400});break;case`ic`:for(let e=0;e<4;e++)this.ton(260+e*30,.11,.16*t,{gec:.2+e*.19,f2:160});break;case`iyi`:for(let[e,n]of[[0,523],[.09,659],[.18,784]])this.ton(n,.4,.09*t,{gec:e,t:`triangle`});break;case`koy`:this.ton(330,1.6,.1*t,{t:`triangle`,f2:311}),this.ton(220,2.4,.12*t,{t:`triangle`,f2:196,gec:.5}),this.vur(700,2,.05*t,{q:2});break;case`savur`:this.vur(700*n,.24,.2*t,{f2:1600,q:1.2});break;case`al`:this.vur(500*n,.13,.3*t,{q:.8});break;case`birak`:case`dustu`:this.vur(210*n,.2,.8*t,{b:this.kah,t:`lowpass`}),this.vur(900*n,.08,.16*t,{q:.8});break;case`bosalt`:for(let e=0;e<12;e++)this.vur(900+Math.random()*1700,.08,.2*t,{gec:e*.04+Math.random()*.02,q:2});this.vur(260,.5,.5*t,{b:this.kah,t:`lowpass`});break;case`kol`:this.vur(1700,.05,.3*t,{q:4}),this.ton(260,.07,.12*t,{t:`square`,f2:150});break;case`fren`:this.vur(1100,.3,.25*t,{q:.6,f2:3e3}),this.ton(150,.12,.22*t,{t:`triangle`,f2:80});break;case`kapi`:for(let e=0;e<5;e++)this.ton(130+Math.random()*60,.32,.07*t,{t:`sawtooth`,f2:95+Math.random()*70,gec:e*.3});this.vur(180,1.4,.4*t,{b:this.kah,t:`lowpass`});break;case`kapandi`:this.vur(120,.5,1.1*t,{b:this.kah,t:`lowpass`}),this.vur(700,.12,.3*t);break;case`can`:for(let[e,n]of[[880,.2],[1318,.1],[2210,.06],[2950,.03]])this.ton(e,2.2,n*t);break;case`sandik`:this.ton(180,.5,.08*t,{t:`sawtooth`,f2:260}),this.vur(300,.3,.4*t,{gec:.45,b:this.kah,t:`lowpass`});break;case`uluma`:this.ton(210,.5,.16*t,{t:`triangle`,f2:520}),this.ton(520,1.5,.17*t,{t:`triangle`,f2:470,gec:.42}),this.ton(470,.9,.1*t,{t:`triangle`,f2:250,gec:1.7}),this.vur(900,2,.05*t,{q:3,gec:.3});break;case`kizil`:this.ton(55,3.5,.4*t,{t:`sawtooth`,f2:41}),this.ton(82,3.2,.16*t,{t:`square`,f2:58,gec:.2});break;case`patla`:this.vur(520*n,.5,1.6*t,{q:.3,f2:70}),this.vur(90,1.5,3.2*t,{b:this.kah,t:`lowpass`,f2:30}),this.ton(75,.7,.7*t,{t:`square`,f2:22}),this.vur(900,2.2,.24*t,{q:.4,gec:.1,f2:160});for(let e=0;e<7;e++)this.vur(700+Math.random()*1500,.07,.12*t,{gec:.4+Math.random()*.9,q:3});break;case`alevlen`:this.vur(1900,.12,.4*t,{q:2}),this.vur(420,.9,.9*t,{gec:.05,q:.4,f2:900}),this.vur(160,.8,.8*t,{b:this.kah,t:`lowpass`,gec:.05});break;case`alev`:this.vur(500+Math.random()*500,.4,.1*t,{q:.5,f2:260}),this.vur(2600*n,.03,.1*t,{q:5});break;case`kivilcim`:for(let e=0;e<5;e++)this.vur(3300+Math.random()*2400,.03,.16*t,{gec:e*.035+Math.random()*.02,q:3}),this.ton(100,.05,.06*t,{t:`sawtooth`,gec:e*.04,f2:118});break;case`carpil`:this.ton(118,.42,.3*t,{t:`sawtooth`,f2:96});for(let e=0;e<9;e++)this.vur(3600+Math.random()*1800,.04,.26*t,{gec:e*.04,q:2});break;case`onar`:for(let e of[0,.16])this.ton(1250*n,.16,.14*t,{gec:e,f2:1180}),this.ton(2830*n,.1,.06*t,{gec:e}),this.vur(2100*n,.04,.4*t,{gec:e,q:4});break;case`takildi`:for(let e=0;e<4;e++)this.ton(880+e*60,.2,.12*t,{gec:e*.17,f2:820}),this.vur(2e3,.04,.4*t,{gec:e*.17,q:4});for(let[e,n]of[[.75,523],[.85,784]])this.ton(n,.5,.1*t,{gec:e,t:`triangle`});break;case`sacvur`:this.vur(430*n,.13,.8*t,{b:this.kah,t:`lowpass`}),this.ton(330*n,.22,.1*t,{t:`square`,f2:210}),this.vur(1600*n,.07,.24*t,{q:3});break;case`odunkir`:this.vur(800*n,.1,.5*t,{q:1.4,f2:340}),this.vur(240*n,.13,.9*t,{b:this.kah,t:`lowpass`});break;case`carpisma`:this.vur(300,.7,2*t,{b:this.kah,t:`lowpass`,f2:50}),this.vur(1300,.35,.8*t,{q:.5,f2:300});for(let e=0;e<9;e++)this.vur(600+Math.random()*1700,.08,.34*t,{gec:.05+Math.random()*.5,q:2});this.ton(260,.5,.16*t,{t:`sawtooth`,f2:90});break;case`bozul`:this.vur(2400,1.8,.5*t,{q:.4,f2:500}),this.ton(190,1.5,.22*t,{t:`sawtooth`,f2:40}),this.vur(150,.5,1.4*t,{b:this.kah,t:`lowpass`});break;case`yarasa`:for(let e=0;e<9;e++)this.vur(1300*n,.05,.2*t,{gec:e*.055,q:1.4}),e%2&&this.ton(4200+Math.random()*900,.05,.04*t,{gec:e*.055});break;case`tis`:this.vur(3400*n,.6,.26*t,{q:.8,f2:5600}),this.ton(300*n,.5,.1*t,{t:`sawtooth`,f2:190});break;case`boru`:for(let[e,n,r]of[[0,392,.22],[.26,392,.1],[.4,523,.7]])this.ton(n,r,.14*t,{gec:e,t:`sawtooth`}),this.ton(n*1.5,r,.05*t,{gec:e,t:`square`});break;case`fitil`:this.vur(4200*n,.22,.1*t,{q:1.2,f2:5200});break;case`kagit`:this.vur(3600,.16,.16*t,{q:.6,f2:5200});break;case`tik`:this.vur(2400,.035,.16*t,{q:5});break;case`hayir`:this.ton(170,.12,.14*t,{t:`square`,f2:130});break;case`inis`:this.vur(150*n,.16,.7*t,{b:this.kah,t:`lowpass`});break;case`mors`:{let e=0;for(let n of`... --- ...`){if(n===` `){e+=.16;continue}let r=n===`-`?.16:.06;this.ton(720,r,.05*t,{gec:e,t:`square`}),e+=r+.06}}}}adim(e,t=1){let n=.85+Math.random()*.3;e===`tahta`?(this.vur(190*n,.1,.5*t,{b:this.kah,t:`lowpass`}),this.vur(760*n,.05,.1*t,{q:2})):e===`metal`?(this.vur(520*n,.09,.16*t,{q:5}),this.vur(200,.08,.35*t,{b:this.kah,t:`lowpass`})):(this.vur(1500*n,.11,.1*t,{q:.5,f2:800}),this.vur(260,.07,.2*t,{b:this.kah,t:`lowpass`}))}guncelle(e,t,n,r,i){if(!this.c)return;let a=this.c.currentTime,o=Math.abs(t.v),s=1/(1+(n/16)**1.7),c=(e,t)=>e.setTargetAtTime(t,a,.12),l=W(o/10);c(this.gum.v.gain,l*.5*(r?1:s)),c(this.gum.k.frequency,110+l*130),c(this.ray.v.gain,l*l*.035*(r?1:s)),c(this.ruz.v.gain,.012+(r?l*l*.06:.008)),c(this.ruz.k.frequency,330+l*420+Math.sin(a*.4)*90),c(this.har.v.gain,t.ocak>0?.16/(1+(n/4)**2):0),c(this.fren.v.gain,t.fren&&o>.4?W(o/5)*.035*(r?1:s):0),c(this.dd.gain,t.duduk?.55*Math.max(s,.16):0);for(let[e,n]of this.do)c(e.frequency,t.duduk?n:n*.94);if(this.sR+=o*e,this.sR>2.2){if(this.sR%=2.2,t.gaz&&t.buhar>.1){let e=.55*W(1.25-o/13,.28,1)*(.45+.55*Math.abs(t.gaz))*Math.max(s,.02);this.vur(420+o*34,.2+.16*(1-l),e,{f2:170,q:.5}),this.vur(120,.16,e*.9,{b:this.kah,t:`lowpass`}),this.cuf?.()}else o>.5&&this.vur(300,.1,.1*s,{q:.5})}if(this.sT+=o*e,this.sT>12){this.sT%=12;let e=.28*(r?1:s)*W(.3+l);for(let t of[0,.11])this.vur(330,.07,e,{gec:t/Math.max(.45,l),b:this.kah,t:`lowpass`}),this.vur(1500,.035,e*.4,{gec:t/Math.max(.45,l),q:3})}if(i>.5&&(this.cir=(this.cir||0)-e,this.cir<0)){this.cir=.5+Math.random()*1.4;let e=Math.random()*1.6-.8;for(let t=0;t<4;t++)this.vur(4600+Math.random()*200,.035,.018*i,{gec:t*.055,q:22,pan:e})}}},wb=class{constructor(e,t){this.mob=matchMedia(`(pointer:coarse)`).matches&&navigator.maxTouchPoints>0,this.b=new Set,this.bas=new Set,this.ha={x:0,y:0},this.bx=this.by=0,this.kilit=!1,this.ayar={hassas:1,ters:0},this.t=e,this.dok=t,this.acik=!1;let n={KeyE:`kul`,KeyF:`tasi`,KeyR:`sarj`,KeyG:`heybe`,Space:`zip`,ShiftLeft:`kos`,ShiftRight:`kos`,KeyW:`ileri`,ArrowUp:`ileri`,KeyS:`geri`,ArrowDown:`geri`,KeyA:`sol`,ArrowLeft:`sol`,KeyD:`sag`,ArrowRight:`sag`,Escape:`menu`,KeyM:`menu`,KeyT:`soz`,Digit1:`y1`,Digit2:`y2`,Digit3:`y3`,Digit4:`y4`,Digit5:`y5`,Digit6:`y6`};addEventListener(`keydown`,e=>{let t=n[e.code];t&&!/INPUT|TEXTAREA/.test(e.target.tagName)&&(this.acik&&e.preventDefault(),e.repeat||this.don(t))}),addEventListener(`keyup`,e=>{let t=n[e.code];t&&this.birak(t)}),addEventListener(`blur`,()=>this.sifirla()),e.addEventListener(`mousedown`,e=>{!this.mob&&this.acik&&(this.kilit?this.don(e.button===2?`nisan`:`ates`):this.kilitle())}),addEventListener(`mouseup`,e=>this.birak(e.button===2?`nisan`:`ates`)),addEventListener(`contextmenu`,e=>e.preventDefault()),addEventListener(`mousemove`,e=>{if(!this.kilit)return;let t=.0021*this.ayar.hassas;Math.abs(e.movementX)<400&&(this.bx+=e.movementX*t,this.by+=e.movementY*t)}),addEventListener(`wheel`,e=>{this.kilit&&(this.tek=Math.sign(e.deltaY))},{passive:!0}),document.addEventListener(`pointerlockchange`,()=>{let t=document.pointerLockElement===e;this.kilit&&!t&&this.acik&&this.cikti?.(),this.kilit=t,t||this.sifirla()}),this.dokunKur(t)}don(e){this.b.add(e),this.bas.add(e)}birak(e){this.b.delete(e)}var(e){return this.b.has(e)}yeni(e){return this.bas.has(e)}sifirla(){this.b.clear(),this.bas.clear(),this.ha.x=this.ha.y=0,this.kos=0,this.bx=this.by=0,this.cubuk?.(null)}kilitle(){try{this.t.requestPointerLock({unadjustedMovement:!0})?.catch?.(()=>{try{this.t.requestPointerLock()?.catch?.(()=>{})}catch{}})}catch{try{this.t.requestPointerLock()}catch{}}}coz(){document.pointerLockElement&&(this.kilit=!1,document.exitPointerLock())}yon(){if(this.mob)return{x:this.ha.x,y:this.ha.y,kos:this.kos};let e=+this.var(`sag`)-this.var(`sol`),t=+this.var(`ileri`)-this.var(`geri`),n=Math.hypot(e,t)||1;return{x:e/n,y:t/n,kos:this.var(`kos`)}}son(){this.bas.clear(),this.bx=this.by=0,this.tek=0}dokunKur(e){let t=document.createElement(`div`),n=document.createElement(`i`);t.id=`cubuk`,t.append(n),e.append(t);let r=null,i=null;this.cubuk=e=>{e||(t.classList.remove(`a`,`k`),t.style.left=t.style.top=``,n.style.transform=``,r=null)},e.addEventListener(`pointerdown`,n=>{if(this.acik&&(n.pointerType===`touch`&&!this.mob&&this.mobil?.(!0),n.pointerType!==`mouse`&&!n.target.closest(`button`))){n.preventDefault();try{e.setPointerCapture(n.pointerId)}catch{}n.clientX<innerWidth*.42&&!r?(r={id:n.pointerId,x:n.clientX,y:n.clientY},t.classList.add(`a`),t.style.left=n.clientX+`px`,t.style.top=n.clientY+`px`):i||={id:n.pointerId,x:n.clientX,y:n.clientY}}}),e.addEventListener(`pointermove`,e=>{if(r?.id===e.pointerId){let i=W(innerHeight*.15,46,84),a=(e.clientX-r.x)/i,o=(e.clientY-r.y)/i,s=Math.hypot(a,o);s>1&&(s>1.7&&(r.x+=a/s*(s-1.7)*i,r.y+=o/s*(s-1.7)*i,t.style.left=r.x+`px`,t.style.top=r.y+`px`),a/=s,o/=s);let c=s<.16?0:W((Math.min(s,1)-.16)/.74);this.ha.x=a*c/(Math.min(s,1)||1),this.ha.y=-o*c/(Math.min(s,1)||1),this.kos=s>.97&&-o>.3,n.style.transform=`translate(${a*i}px,${o*i}px)`,t.classList.toggle(`k`,!!this.kos)}else if(i?.id===e.pointerId){let t=.0052*this.ayar.hassas*(740/Math.max(innerWidth,560));this.bx+=(e.clientX-i.x)*t,this.by+=(e.clientY-i.y)*t,i.x=e.clientX,i.y=e.clientY}});let a=e=>{r?.id===e.pointerId&&(this.ha.x=this.ha.y=0,this.kos=0,this.cubuk(null)),i?.id===e.pointerId&&(i=null)};e.addEventListener(`pointerup`,a),e.addEventListener(`pointercancel`,a)}dugme(e,t){let n=null,r=0,i=0;e.addEventListener(`pointerdown`,a=>{a.preventDefault(),a.stopPropagation(),n=a.pointerId,r=a.clientX,i=a.clientY;try{e.setPointerCapture(n)}catch{}e.classList.add(`b`),this.don(t)}),e.addEventListener(`pointermove`,e=>{if(e.pointerId!==n)return;let t=.0046*this.ayar.hassas;this.bx+=(e.clientX-r)*t,this.by+=(e.clientY-i)*t,r=e.clientX,i=e.clientY});let a=r=>{r.pointerId===n&&(n=null,e.classList.remove(`b`),this.birak(t))};e.addEventListener(`pointerup`,a),e.addEventListener(`pointercancel`,a),e.addEventListener(`contextmenu`,e=>e.preventDefault())}},Tb=[`#ff8a72`,`#86c2f5`,`#ffd05a`,`#93dc8e`],Eb=(e=0,t=0,n=0)=>new z(e,t,n),e8=Eb(),t8=Eb(),n8=()=>performance.now()/1e3,r8=e=>Math.round(e*100)/100,i8=e=>Math.round(e*1e3)/1e3,a8=Object.keys(sv),o8=[0,`kurek`,`tabanca`,`pompali`,`tufek`,`balta`,`sargi`,`tonik`,`bicak`,`kilic`,`cekic`,`durbunlu`,`makineli`,`dinamit`,`molotof`],s8=e=>e<0?0:J[e].yaw,c8=e=>Array.isArray(e)&&e.every(Number.isFinite),l8=e=>e?.isVector3?{_:[i8(e.x),i8(e.y),i8(e.z)]}:Array.isArray(e)?e.map(l8):e&&typeof e==`object`?Object.fromEntries(Object.entries(e).filter(e=>e[1]!==void 0).map(([e,t])=>[e,l8(t)])):typeof e==`number`?i8(e):e,u8=(e,t=0)=>t>5||typeof e==`function`?null:typeof e==`string`?e.slice(0,80):!e||typeof e!=`object`?e:Array.isArray(e._)?c8(e._)&&e._.length===3?Eb(...e._):Eb():Array.isArray(e)?e.slice(0,40).map(e=>u8(e,t+1)):Object.fromEntries(Object.entries(e).slice(0,20).map(([e,n])=>[e,u8(n,t+1)])),d8=class{constructor(){this.rt=null,this.son=this.al=0,this.ar=.067,this.sap=.012}geldi(e){let t=n8();if(this.al){let n=t-this.al;this.ar=G(this.ar,W(n,0,.6),.1),this.sap=G(this.sap,Math.min(.4,Math.abs(n-(e-this.son))),.1)}this.son=e,this.al=t}ilerle(e){let t=this.son+Math.min(n8()-this.al,.5)-W(this.ar*1.3+this.sap*2.4,.07,.7);return this.rt===null||Math.abs(t-this.rt)>1.2?this.rt=t:this.rt+=e+(t-this.rt-e)*(1-Math.exp(-e*2.2)),this.rt}};function f8(e,t){let n=e.length-1;for(;n>0&&e[n].t>t;)n--;let r=e[n],i=e[n+1]||r;return[r,i,i===r?0:W((t-r.t)/Math.max(.001,i.t-r.t))]}function p8(e,t,n,r){let i=e.x,a=e.y,o=e.z,s=e.yaw;e.f!==t.f&&(e8.set(i,a,o),h2(e.f,e8,t8),g2(t.f,t8,e8),i=e8.x,a=e8.y,o=e8.z,s+=s8(e.f)-s8(t.f)),Math.abs(i-t.x)+Math.abs(o-t.z)>14&&(n=1),r.f=t.f,r.p.set(G(i,t.x,n),G(a,t.y,n),G(o,t.z,n)),r.yaw=s+Math.atan2(Math.sin(t.yaw-s),Math.cos(t.yaw-s))*n}var m8=e=>e>=0&&e<J.length?e|0:-1,h8=class{constructor(e,t,n,r){this.O=e,this.oda=t,this.kod=n,this.ad=r,this.A=new Map,this.tS=this.tD=this.tY=0,this.saatB=n8()}get S(){return this.O.sim.S}ark(e){let t=this.A.get(e);return t||(t={id:1e3+this.A.size*7,kid:e,tip:`oyuncu`,f:-1,p:Eb(),w:Eb(),yaw:0,pi:0,hal:`bos`,t:0,vur:0,hiz:0,aci:0,sil:0,nis:0,sur:0,atT:0},this.A.set(e,t)),t}arkSil(e){let t=this.A.get(e);t&&(t.mesh?.removeFromParent(),this.O.ay.etiketSil(e),this.A.delete(e))}adi(e){return this.S.kisi[e]?.ad||`Arkadaşın`}sonra(e){let t=this.S,n=this.O;for(let e of[...this.A.keys()])t.kisi[e]||this.arkSil(e);for(let r of this.A.values()){let i=t.kisi[r.kid];h2(r.f,r.p,r.w),n.sim.konuk&&(i.w=r.w,i.f=r.f);let a=i.can<=0||i.yat>0;r.hal=a?`ol`:`bos`,r.t=a?r.t+e:0,r.vur=Math.max(0,r.vur-e),r.atT=Math.max(0,r.atT-e),r.aci=Math.max(0,r.aci-e),r.no=i.no||0,r.gor=`j`+i.is+(i.is===`werewolf`&&t.gece?`G`:``)+`_`+r.no,r.tut=i.tasi,r.kd=i.kurek;let o=t.esya.get(i.tasi);if(o){let e=r.yaw+s8(r.f);o.elde={p:Eb(r.w.x-Math.sin(e)*.6,r.w.y+1.2-E0[o.tip].h*.6,r.w.z-Math.cos(e)*.6),yaw:e}}}if(t.oyn=[...this.A.values()],n.sim.konuk)for(let e of t.canli.values())h2(e.f,e.p,e.w)}ciz(){let e=this.O,t=this.S,n=e.kam,r=e.oy.goz,i=n.quaternion.clone().invert(),a=Math.tan(n.fov*Math.PI/360);for(let o of this.A.values()){let s=t.kisi[o.kid];if(!s)continue;let c=o.hal===`ol`||o.sur||o.tut||t.tren.kule===o.kid?0:o.sil===`kurek`&&o.kd?`kurekD`:o.sil;o.mesh||(o.mesh=new _s(y6(`kurek`),r0),o.mesh.matrixAutoUpdate=!1,o.mesh.castShadow=!0,o.mesh.frustumCulled=!1,e.dunya.g.add(o.mesh)),o.mesh.visible=!!c&&!!o.elM,o.mesh.visible&&(o.mesh.geometry=y6(c),o.mesh.matrix.multiplyMatrices(o.elM,g8),o.mesh.matrixWorldNeedsUpdate=!0),e8.copy(o.w),e8.y+=o.hal===`ol`?.9:2.12,e8.sub(r);let l=e8.length();e8.applyQuaternion(i);let u=e8.z<-.3;e.ay.etiket(o.kid,u?.5+e8.x/(-e8.z*a*n.aspect)/2:-1,u?.5-e8.y/(-e8.z*a)/2:-1,s.ad,Tb[o.no],s.yat>0?`Yerde, `+Math.ceil(s.yat)+` sn`:l>26?Math.round(l)+` m`:``,s.yat>0,o.soz&&o.sozT>n8()?o.soz:``)}}bayrak(){let e=this.O;return(e.oy.o.f>=0||e.sur?1:0)|(e.sur?2:0)|(e.nis>.5?4:0)|(document.hidden?8:0)}kendi(){let e=this.O,t=e.oy.o;return[e.sur?0:t.f,i8(t.p.x),i8(t.p.y),i8(t.p.z),r8(t.yaw),r8(e.oy.pitch),this.bayrak(),r8(e.oy.hizi||0),Math.max(0,o8.indexOf(e.canta[e.secili]||0))]}yaz(e,t,n,r){p8(t,n,r,e),e.pi=G(t.pi,n.pi,r),e.hiz=n.hiz,e.sur=n.bay&2,e.nis=n.bay&4,e.sil=o8[n.sil]||0}static an(e,t){return{t,f:m8(e[0]),x:e[1],y:e[2],z:e[3],yaw:e[4],pi:e[5],bay:e[6],hiz:e[7],sil:e[8]}}gorsel(e,t){let n=t.kim&&this.A.get(t.kim);return n?(e===`sal`&&(n.vur=.45),e===`ates`&&(n.atT=.3),e===`hasar`&&(n.aci=.14),n):null}ekler(){return[]}},g8=new ir().makeRotationX(-Math.PI/2).setPosition(0,-.68,0),_8=[`para`,`gunNo`,`gece`,`kizil`,`sonSiginak`,`yol`],v8=[`kapi`,`sandik`,`arandi`,`kasaAcik`,`kod`,`engel`,`parca`],y8=(e,t)=>t===`parca`?e.tren.parca:e[t],b8=class extends h8{constructor(e,t,n,r){super(e,t,n,r),this.host=1,this.P=new Map,this.B=new Map,this.sifirla(),t.onMsg((e,t)=>{try{this.al(e,t)}catch(e){console.warn(`oda mesajı`,e.message)}}),t.onPeers(e=>{let t=new Set(e.peers.map(e=>e.id));for(let e of[...this.P.values()])t.has(e.oda)||this.gitti(e);for(let e of[...this.B.keys()])t.has(e)||(this.B.delete(e),this.O.ay.lobiYaz?.())},()=>this.koptu()),this.ph=()=>this.veda(),addEventListener(`pagehide`,this.ph,!0)}sifirla(){this.ol=[],this.E=new Map,this.G=Object.fromEntries(v8.map(e=>[e,{}])),this.K={},this.sil=[],this.ysi=0}tek(e,t){let n=this.oda.b.get(e);n?.open&&n.send({t:`m`,i:this.oda.ben,v:t})}adlar(){return[this.ad,...[...this.B.values()].map(e=>e.ad)]}al(e,t){if(!t||typeof t!=`object`)return;if(t.j)return this.katil(e,t.j);let n=this.P.get(e);if(n&&this.O.hal===`oyun`){if(n.son=n8(),Array.isArray(t.s)&&t.s.length===10&&c8(t.s)){let[e,...r]=t.s;e>(n.sonT??-1)&&(n.sonT=e,n.saat.geldi(e),n.iz.push(h8.an(r,e)),n.iz.length>24&&n.iz.shift())}if(Array.isArray(t.q))for(let e of t.q.slice(0,40)){let t=e[0]|0,r=String(e[1]),i=u8(e[2])||{};if(n.ack=Math.max(n.ack,t),n.kir=1,r===`is`)continue;`f`in i&&(i.f=m8(i.f));let a=this.S.kisi[n.id]?.tasi,o=!1;try{o=this.O.sim.istek(n.id,r,i)}catch(e){console.warn(`istek`,r,e.message)}o||(this.E.delete(i.id),this.E.delete(a))}}}katil(e,t){let n=n8(),r=this.O;if(t.v!==2)return this.tek(e,{r:`surum`});let i=String(t.id||``).replace(/[^a-z0-9]/gi,``).slice(0,12);if(i.length<4)return;let a=r.temizAd(t.ad),o=hv[t.is]?.acik?t.is:`engineer`;if(!this.basladi){if(!this.B.has(e)&&this.B.size>=cv.enCok-1)return this.tek(e,{r:`dolu`});let n=!this.B.has(e);this.B.set(e,{ad:a,j:t}),this.tek(e,{b:this.adlar()}),n&&(r.ses.cal(`tik`),r.ay.lobiYaz?.());return}let s=this.P.get(e);if(!s){for(let e of[...this.P.values()])e.id===i&&(e.sek===t.sek||n-e.son>4?this.gitti(e,1):i=i.slice(0,10)+`x`+this.P.size%9);if(this.P.size>=cv.enCok-1)return this.tek(e,{r:`dolu`});let c=!!r.sim.ayrilan[i],l=new Set([...this.P.values()].map(e=>e.no)),u=1;for(;l.has(u);)u++;s={oda:e,id:i,sek:t.sek,ad:a,is:o,no:u,saat:new d8,iz:[],son:n,ack:0,tam:-9},this.P.set(e,s),r.sim.gir(i,a,o).no=u,this.yay(`geldi`,{kim:i,ad:a,don:c}),r.olay(`geldi`,{kim:i,ad:a,don:c})}n-s.tam>2.5&&(s.tam=n,s.ack=0,s.sonT=-1,s.iz=[],s.saat=new d8,this.tamYolla(s))}gitti(e,t){this.P.delete(e.oda),this.O.sim.cik(e.id),this.arkSil(e.id),t||(this.yay(`gitti`,{kim:e.id,ad:e.ad}),this.O.olay(`gitti`,{kim:e.id,ad:e.ad}))}yeniden(){let e=this.O.sim;this.basladi=1,this.sifirla(),e.cok=1,e.kisi(`ben`).ad=this.ad,e.kisi(`ben`).no=0;for(let t of this.P.values())e.gir(t.id,t.ad,t.is).no=t.no,t.tam=n8(),t.iz=[],t.sonT=-1,t.saat=new d8,this.tamYolla(t);for(let[e,t]of[...this.B])this.B.delete(e),this.katil(e,t.j)}yay(e,t){this.basladi&&this.P.size&&this.ol.length<400&&this.ol.push([e,l8(t)])}kYaz(e){return{is:e.is,ad:e.ad,no:e.no||0,kurek:e.kurek,tasi:e.tasi,can:Math.ceil(e.can),yat:e.yat>0?Math.ceil(e.yat):0,sok:+(e.sok>0),zehir:+(e.zehir>0),canta:e.canta,adet:e.adet,sarj:e.sarj,mermi:e.mermi,heybe:e.heybe,heybeMax:e.heybeMax}}eYaz(e){let t=e.p,n=[e.id,e.tip,e.f,r8(t.x),r8(t.y),r8(t.z),r8(e.yaw),e.kim||0,e.gor||0,e.no||0,e.n||0,+(e.yan>0)];for(;n[n.length-1]===0&&n.length>7;)n.pop();return n}ackler(){let e={};for(let t of this.P.values())e[t.id]=t.ack;return e}genel(e){let t=this.S,n={};for(let r of _8)(e||this.G[r]!==t[r])&&(n[r]=this.G[r]=t[r]);for(let r of v8){let i=y8(t,r),a=this.G[r];for(let t in i){let o=r===`kapi`?Math.ceil(i[t]*20)/20:i[t];(e||a[t]!==o)&&(a[t]=o,(n[r]??={})[t]=o)}}return n}kisiler(e){let t=this.S,n={};for(let r in t.kisi){let i=this.kYaz(t.kisi[r]),a=JSON.stringify(i),o=[...this.P.values()].find(e=>e.id===r);(e||this.K[r]!==a||o?.kir)&&(e||(this.K[r]=a,o&&(o.kir=0)),n[r]=i)}if(!e)for(let e in this.K)t.kisi[e]||(delete this.K[e],n[e]=null);return n}tamYolla(e){let t=this.S,n=[...t.esya.values()].map(e=>this.eYaz(e)),r={...this.G};this.tek(e.oda,{w:{id:e.id,tohum:t.tohum,t:i8(t.t),s:i8(t.tren.s),n:this.O.kayit?.n||0,gun:t.gun}});for(let t=0;t<n.length;t+=110)this.tek(e.oda,{e:n.slice(t,t+110)});for(let e of v8)r[e]={...this.G[e]};let i=this.kisiler(1),a=this.genel(1);this.G=r,this.tek(e.oda,{g:a,k:i,tam:1,z:1})}degisen(){let e=this.S,t=[],n=[],r=this.E;for(let n of e.esya.values()){let e=r.get(n.id),i=n.uyku>.6,a=n.kim||0,o=n.p;e&&e.kim===a&&(a||i&&e.uy)||(!e||e.kim!==a||e.f!==n.f||Math.abs(e.x-o.x)+Math.abs(e.y-o.y)+Math.abs(e.z-o.z)>.012?(t.push(this.eYaz(n)),r.set(n.id,{kim:a,f:n.f,x:o.x,y:o.y,z:o.z,uy:i})):e.uy=i)}for(let t of[...r.keys()])e.esya.has(t)||(r.delete(t),n.push(t));let i=this.genel(),a=this.kisiler(),o={};for(Object.keys(i).length&&(o.g=i),Object.keys(a).length&&(o.k=a),n.length&&(o.d=n),this.ol.length&&(o.o=this.ol.splice(0,60));t.length>80;)this.yolla({a:this.ackler(),e:t.splice(0,80)});t.length&&(o.e=t),Object.keys(o).length&&(o.a=this.ackler(),this.yolla(o))}yolla(e){this.P.size&&this.oda.send(e)}tazele(){let e=[...this.S.esya.values()];this.ysi>=e.length&&(this.ysi=0);let t=e.slice(this.ysi,this.ysi+60),n=this.ysi+60>=e.length;if(this.yolla({a:this.ackler(),yn:[this.ysi?e[this.ysi-1].id:0,n?1e9:t[t.length-1].id,t.map(e=>this.eYaz(e))]}),this.ysi+=60,++this.ytn%3==0){let e=this.G,t={...e};for(let n of v8)t[n]={...e[n]};let n=this.genel(1);this.G=t,this.yolla({a:this.ackler(),g:n,k:this.kisiler(1),tam:1})}}ytn=0;an(){let e=this.S,t=e.tren,n=[[`ben`,...this.kendi()]],r=[],i=[];for(let e of this.P.values()){let t=this.A.get(e.id),r=e.iz[e.iz.length-1];t&&r&&(i.push(t.w),n.push([e.id,t.f,i8(t.p.x),i8(t.p.y),i8(t.p.z),r8(t.yaw),r8(t.pi),r.bay,r8(t.hiz),r.sil]))}for(let t of e.canli.values()){if(!i.some(e=>Math.abs(e.x-t.w.x)<170&&Math.abs(e.z-t.w.z)<170))continue;let e=[t.id,a8.indexOf(t.tip),t.f,r8(t.p.x),r8(t.p.y),r8(t.p.z),r8(t.yaw),+(t.hal===`ol`)|(t.uyan?2:0)|(t.nis>0?4:0)|(t.otla?8:0)|(t.vur>0?16:0)|(t.aci>0?32:0),r8(t.hiz||0)];t.bolge&&e.push(t.bolge),r.push(e)}return[i8(e.t),[i8(t.s),i8(t.v),i8(t.gaz),t.fren,r8(t.ocak),r8(t.komur),t.duduk,t.surucu,r8(t.buhar),r8(t.a||0),Math.ceil(t.can*10)/10,t.bozuk,r8(t.isi),t.kizdi||0,t.dolap,t.kule],Math.round(e.gun*1e5)/1e5,n,r,this.ackler()]}once(e){let t=this.S,n=n8();for(let r of this.P.values()){let i=t.kisi[r.id];if(!i)continue;let a=n-r.son>3;if(r.iz.length){let[t,n,o]=f8(r.iz,r.saat.ilerle(e)),s=this.ark(r.id);this.yaz(s,t,n,o),a&&(s.hiz=0),i.f=s.f,i.p=s.p,i.w=h2(s.f,s.p,s.w),i.hizi=s.hiz,i.trende=+(s.f>=0),i.sr=t1(i.w.x,i.w.z).s,i.yok=a||n.bay&8}(i.yok||a)&&(i.korunma=Math.max(i.korunma||0,t.t+.7),a&&t.tren.surucu===r.id&&this.O.sim.istek(r.id,`sur`,{v:0}))}this.tS-=e,this.tS<=0&&(this.tS=Math.max(this.tS+.066,0),this.yolla({s:this.an()})),this.tD-=e,this.tD<=0&&(this.tD=.06,this.degisen()),this.tY-=e,this.tY<=0&&(this.tY=1,this.P.size&&this.tazele())}ekler(){let e=[];for(let t of this.P.values()){let n=this.S.kisi[t.id];n?.w&&Number.isFinite(n.sr)&&e.push(n.sr)}return e}liste(){return[...this.P.values()].map(e=>({id:e.id,ad:e.ad,no:e.no}))}veda(){if(!this.bitti)for(let e of[...this.P.keys(),...this.B.keys()])this.tek(e,{x:{n:this.O.kayit?.n||0}})}koptu(){this.bitti||this.O.ay.haber(`Oda bağlantısı koptu. Arkadaşların giremez.`,0,5e3)}kapat(){if(this.bitti)return;this.veda(),this.bitti=1,removeEventListener(`pagehide`,this.ph,!0);for(let e of[...this.A.keys()])this.arkSil(e);let e=this.oda;setTimeout(()=>e.leave(),350)}},x8=new Set([`sur`,`gaz`,`fren`,`duduk`,`kurekle`,`ocak`,`kurekBosalt`,`bosalt`,`al`,`birak`,`ates`,`sarj`,`kule`]),S8=new Set([`sur`,`gaz`,`fren`,`duduk`,`kule`]),C8=new Set([`kurekle`,`ocak`,`kurekBosalt`,`bosalt`]),w8=new Set([`kurekle`,`ocak`,`bosalt`,`dolu`,`al`,`birak`,`kol`,`fren`,`duduk`,`ates`,`sal`,`attim`,`kizdi`]),T8=class extends h8{constructor(e,t,n,r,i){super(e,t,n,r),this.is=i,this.temizle(),this.bagla(t),this.jz=setInterval(()=>this.sor(),1200),this.sor()}temizle(){this.anL=[],this.saat=new d8,this.q=[],this.sq=this.ack=0,this.sK=this.sG=this.sO=0,this.sKt=this.sGt=this.sOt=0,this.esq=new Map,this.kapH={},this.tQ=0}bagla(e){this.oda=e,this.hid=[...e.L.keys()][0],e.onMsg((t,n)=>{if(!(t!==this.hid||this.bitti||e!==this.oda))try{this.al(n)}catch(e){console.warn(`oda mesajı`,e.message)}}),e.onPeers(()=>{(e===this.oda&&!e.h&&!e.host||e===this.oda&&e.host)&&this.koptu()},()=>{e===this.oda&&this.koptu()})}sor(){!this.acik&&this.oda&&!this.bitti&&this.oda.send({j:{v:2,id:this.O.cihazNo,sek:this.O.sekmeNo,ad:this.ad,is:this.is}})}al(e){if(e&&typeof e==`object`){if(this.sonG=n8(),e.r)return this.bit(e.r===`surum`?[`Oyun yenilenmiş`,`Kurucuyla sürümün farklı. İkiniz de sayfayı yenileyin.`]:[`Oda dolu`,`Bir odada en çok 4 kişi oynar.`]);if(e.b)return void this.O.ay.lobiBekle(e.b);if(e.x)return this.bit([`Kurucu odayı kapattı`,this.kayitYazi(e.x.n)],1);if(e.w)this.bek=[e];else if(this.bek){if(this.bek.push(e),e.z){let e=this.bek;this.bek=null,this.kur(e)}}else this.kurulu&&this.isle(e)}}kayitYazi(e){return e?`Yolculuk `+e+`. kilometredeki sığınakta kayıtlı. Kurucu kayıttan yeni oda açınca oradan sürer, çantan da durur.`:`Henüz sığınağa varılmamıştı, kayıt yok.`}kur(e){let t=e[0].w,n=this.O,r=n.sim,i=this.kurulu&&r.S?.tohum===t.tohum&&Math.abs(r.S.tren.s-t.s)<700&&this.don;for(let e of[...this.A.keys()])this.arkSil(e);n.benSec(t.id),r.konuk=1,r.cok=1;let a=r.S?.gun;r.basla(t.tohum);let o=r.S;o.t=t.t,o.gun=t.gun??a,o.tren.s=t.s,this.n=t.n,this.temizle(),this.kurulu=1;for(let t of e.slice(1))t.s||this.isle(t);this.acik=1,this.don=0,this.O.konukBasla(i)}isle(e){let t=this.S,n=this.O.ben,r=n8();if(e.a&&n in e.a&&(this.ack=e.a[n]),e.s){let[i,a,o,s,c,l]=e.s;if(n in l&&(this.ack=l[n]),i<=(this.anL[this.anL.length-1]?.t??-1))return;this.saat.geldi(i),this.anL.push({t:i,s:a[0],v:a[1],P:new Map(s.map(e=>[e[0],h8.an(e.slice(1),i)])),M:new Map(c.map(e=>[e[0],{tip:a8[e[1]],f:m8(e[2]),x:e[3],y:e[4],z:e[5],yaw:e[6],bay:e[7],hiz:e[8],bolge:e[9]}]))}),this.anL.length>24&&this.anL.shift(),t.gun=o;let u=t.tren;u.buhar=a[8],u.a=a[9],(this.ack>=this.sG||r-this.sGt>1.6)&&(u.gaz=a[2],u.fren=a[3],u.duduk=a[6],u.surucu=a[7],u.kule=a[15]),u.can=a[10],u.bozuk=a[11],u.kule!==n&&(u.isi=a[12],u.kizdi=a[13]),u.dolap=a[14],(this.ack>=this.sO||r-this.sOt>1.6)&&(u.ocak=a[4],u.komur=a[5])}if(e.g)for(let n in e.g)if(n===`kapi`)for(let n in e.g.kapi)this.kapH[n]=e.g.kapi[n],e.tam&&t.kapi[n]===void 0&&(t.kapi[n]=e.g.kapi[n]);else v8.includes(n)?Object.assign(y8(t,n),e.g[n]):_8.includes(n)&&(t[n]=e.g[n]);if(e.k){for(let i in e.k){let a=e.k[i];if(!a){delete t.kisi[i];continue}let o=t.kisi[i];o?i===n&&this.ack<this.sK&&r-this.sKt<1.6?(o.can=a.can,o.yat=a.yat,o.heybe=a.heybe):Object.assign(o,a):t.kisi[i]={w:null,f:-1,trende:0,...a}}if(e.tam)for(let n in t.kisi)n in e.k||delete t.kisi[n]}if(e.e)for(let t of e.e)this.esya(t);if(e.d)for(let n of e.d)t.esya.delete(n),this.esq.delete(n);if(e.yn){let[n,r,i]=e.yn,a=new Set;for(let e of i)a.add(e[0]),this.esya(e);for(let e of t.esya.keys())e>n&&e<=r&&!a.has(e)&&!((this.esq.get(e)||0)>this.ack)&&t.esya.delete(e)}if(e.o)for(let[r,i]of e.o){let e=u8(i)||{};e.kim===n&&w8.has(r)||(r===`durdu`&&(t.tren.gaz=0,t.tren.fren=1),r===`hasar`&&e.kim===n&&Number.isFinite(e.can)&&(t.kisi[n].can=e.can),this.O.olay(r,e))}}esya(e){let t=this.S,[n,r,i,a,o,s,c,l=0,u=0,d=0,f=0,p=0]=e,m=m8(i);if(!E0[r])return;let h=this.esq.get(n);if(h){if(h>this.ack)return;this.esq.delete(n)}let g=t.esya.get(n);g?l?(g.kim=l,g.h=null):(g.kim||g.f!==m||g.p.distanceToSquared(e8.set(a,o,s))>9?(g.f=m,g.p.set(a,o,s),g.h=null):g.h=Eb(a,o,s),g.kim=null,g.yaw=c,g.yerel=0):(g={id:n,tip:r,f:m,p:Eb(a,o,s),v:Eb(),yaw:c,yer:0,kim:l||null,uyku:0,h:null},u&&(g.gor=u),d&&(g.no=d),f&&(g.n=f),p&&(g.yan=1),t.esya.set(n,g))}istek(e,t={}){let n=this.S,r=this.O.ben,i=this.O.sim.kisi(r),a=n8();if(!this.acik||!this.oda)return!1;let o=e===`birak`||e===`bosalt`?n.esya.get(i.tasi):e===`al`?n.esya.get(t.id):null;if(x8.has(e)){if(!this.O.sim.istek(r,e,t))return!1;e===`birak`&&o&&(o.yerel=1)}else if(i.can<=0&&e!==`soz`)return!1;e===`cikar`&&this.O.ses.cal(`al`);let s=++this.sq,c=this.q[this.q.length-1];S8.has(e)?(this.sG=s,this.sGt=a):x8.has(e)&&(this.sK=s,this.sKt=a),C8.has(e)&&(this.sO=s,this.sOt=a),o&&this.esq.set(o.id,s);let l=[s,e,l8(t)];return e===`gaz`&&c?.[1]===`gaz`?this.q[this.q.length-1]=l:this.q.push(l),!0}adim(e){let t=this.S,n=t.tren,r=this.O.ben,i=n8();if(n.kule===r&&(n.isi>0?n.isi=Math.max(0,n.isi-ev.kule.sogu*(n.kizdi?.75:t.t-(this.O.sim.kuT||0)>.25?1:.2)*e):n.kizdi=0),this.anL.length){let i=this.saat.ilerle(e),[a,o,s]=f8(this.anL,i);if(t.t=Math.max(t.t,i),a===o){let e=W(i-a.t,0,.5);n.v=a.v,n.s=a.s+a.v*e}else{let e=o.t-a.t,t=s*s,r=t*s;n.s=(2*r-3*t+1)*a.s+(r-2*t+s)*e*a.v+(3*t-2*r)*o.s+(r-t)*e*o.v,n.v=G(a.v,o.v,s)}for(let[e,n]of o.P)e!==r&&t.kisi[e]&&this.yaz(this.ark(e),a.P.get(e)||n,n,s);for(let[n,r]of o.M){if(!r.tip)continue;let i=t.canli.get(n);i||(i={id:n,tip:r.tip,f:r.f,p:Eb(r.x,r.y,r.z),w:Eb(),yaw:r.yaw,hal:`bos`,t:0,vur:0,aci:0,hiz:0,can:1,bolge:r.bolge},t.canli.set(n,i),h2(i.f,i.p,i.w)),p8(a.M.get(n)||r,r,s,i),i.hiz=r.hiz,i.uyan=r.bay&2,i.nis=r.bay&4,i.otla=r.bay&8,r.bay&1&&(i.hal=`ol`,i.t+=e),r.bay&16&&!i.vb&&(i.vur=.45),i.vb=r.bay&16,r.bay&32&&!i.ab&&(i.aci=.14),i.ab=r.bay&32,i.vur=Math.max(0,i.vur-e),i.aci=Math.max(0,i.aci-e)}for(let e of t.canli.keys())o.M.has(e)||t.canli.delete(e)}for(let n of t.esya.values())if(!n.kim){if(n.yerel){let t=E0[n.tip];e4(n,e,{r:t.r,h:t.h,basamak:.15})}else n.h&&(n.p.lerp(n.h,1-Math.exp(-e*15)),n.p.distanceToSquared(n.h)<1e-5&&(n.h=null))}for(let n in this.kapH){let r=this.kapH[n],i=t.kapi[n]??0;t.kapi[n]=i<r?Math.min(r,i+e/1.5):Math.max(r,i-e/1.5)}for(let n in t.kisi)t.kisi[n].yat>0&&(t.kisi[n].yat=Math.max(.01,t.kisi[n].yat-e));this.tS-=e,this.oda&&this.tS<=0&&(this.tS=Math.max(this.tS+.066,0),this.oda.send({s:[i8(i-this.saatB),...this.kendi()]})),this.tQ-=e,this.oda&&this.tQ<=0&&this.q.length&&(this.tQ=.06,this.oda.send({q:this.q.splice(0,30)}));let a=this.oda&&i-(this.sonG||i)>2.5;a!==this.bkY&&(this.bkY=a,this.O.ay.bekle(a?`Kurucu bekleniyor`:``))}once(){}liste(){return Object.entries(this.S.kisi).filter(e=>e[0]!==this.O.ben).map(([e,t])=>({id:e,ad:t.ad,no:t.no}))}async koptu(){if(this.bitti||!this.oda)return;let e=this.oda;if(this.oda=null,e.leave(),!this.kurulu)return this.bit([`Oda kapandı`,`Kurucu odadan çıktı.`]);this.acik=0,this.don=1,this.q=[],this.O.surBirak?.(),this.O.ay.bekle(`Bağlantı koptu, odaya dönülüyor`);let t=n8();for(;!this.bitti&&n8()-t<45;)try{let e=await this.O.odaGir(this.kod);if(this.bitti){e.leave();return}this.bagla(e),this.sonG=n8(),this.bkY=void 0,this.O.ay.bekle(``),this.sor();return}catch{await new Promise(e=>setTimeout(e,1500))}this.bitti||this.bit([`Kurucuya ulaşılamıyor`,this.kayitYazi(this.n)],1,1)}bit(e,t,n){if(this.bitti)return;let r=this.kod;this.O.odaBitti(e[0],e[1],n?r:``)}kapat(){if(this.bitti)return;this.bitti=1,clearInterval(this.jz);for(let e of[...this.A.keys()])this.arkSil(e);let e=this.oda;this.oda=null,e?.leave()}},X=(e,t={},...n)=>{let[r,...i]=e.split(`.`),[a,o]=r.split(`#`),s=document.createElement(a||`div`);o&&(s.id=o),i.length&&(s.className=i.join(` `));for(let e in t)e===`html`?s.innerHTML=t[e]:e.startsWith(`on`)||e in s&&e!==`list`?s[e]=t[e]:s.setAttribute(e,t[e]);return s.append(...n.filter(e=>e!=null&&e!==!1)),s},Z=(e,t=2.6)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`,E8={tabanca:Z(`<path d="M2.500 7.500h16.500l1.500 1.500v2.500h-8.500L10.500 14H8.200L6.800 19.500H3.200L5 12z" fill="currentColor" stroke="none"/><path d="M14 14.500v-3"/>`,1.6),pompali:Z(`<path d="M1.500 9h15v2.200h-15z" fill="currentColor" stroke="none"/><path d="M6 13.500h6"/><path d="M15 9h3l5 4v4l-6-4.500h-2z" fill="currentColor" stroke="none"/>`,2.6),tufek:Z(`<path d="M1 10h16v1.700H1zM15 9h3.500l4.500 3.500V17l-6-4h-2z" fill="currentColor" stroke="none"/><path d="M14 13.500c0 2 2.500 2 2.500 0M3 8.500V10"/>`,1.6),balta:Z(`<path d="M6 21 16 7"/><path d="M12 6.500c1-3 4.500-4.500 7-3.500 1.500 2.500.500 6-2 7.500z" fill="currentColor"/>`,2.4),sargi:Z(`<circle cx="10" cy="11" r="7"/><circle cx="10" cy="11" r="2.200"/><path d="M10 18h11v-3.500"/><path d="M10 6.500v1.500M14.500 11H13"/>`,2),tonik:Z(`<path d="M10 2.500h4v5c2.500 1 3.500 2.500 3.500 5V20a1.500 1.500 0 0 1-1.500 1.500H8A1.500 1.500 0 0 1 6.500 20v-7.500c0-2.500 1-4 3.500-5z"/><path d="M7 13h10v5H7z" fill="currentColor"/>`,2),nisan:Z(`<circle cx="12" cy="12" r="7"/><path d="M12 2v6M12 16v6M2 12h6M16 12h6"/>`,2.2),nokta:Z(`<circle cx="12" cy="12" r="8.500"/><circle cx="12" cy="12" r="3" fill="currentColor"/>`,2.4),sarj:Z(`<path d="M20 12a8 8 0 1 1-2.500-5.800"/><path d="M20.500 2.500v5h-5"/>`,2.6),para:Z(`<path d="M12 2v20M17 6.500C15.500 5 13.500 4.800 12 4.800c-2.500 0-4.700 1-4.700 3.400 0 5 9.700 2.600 9.700 7.700 0 2.400-2.300 3.500-5 3.500-2 0-4-.700-5.300-2.300"/>`,2.6),heybe:Z(`<path d="M8 8c-3 2-5 5.500-5 9 0 3 2.500 4.500 9 4.500s9-1.500 9-4.500c0-3.500-2-7-5-9zM8 8 6.500 3.500 12 5l5.500-1.500L16 8z"/>`,2.2),soz:Z(`<path d="M4 4.500h16v11h-9l-5 4.500v-4.500H4z"/><path d="M8 9h8M8 12h5"/>`,2.2),kurek:Z(`<path d="M19.5 2.5 21.5 4.5M20.5 3.5 11 13"/><path d="M9 11l4 4-2.6 3.8C8.600 21.500 5.500 21.800 2.800 21.200 2.200 18.500 2.500 15.400 5.200 13.600Z" fill="currentColor"/>`,2.2),kul:Z(`<path d="M8 12V5.200a1.700 1.700 0 0 1 3.400 0V11m0-1a1.700 1.700 0 0 1 3.300 0v1.500m0-.500a1.600 1.600 0 0 1 3.200 0v4.500c0 3.500-2.200 5.800-5.500 5.800-2.700 0-4.200-1-5.600-3.300L4.200 14.500c-.900-1.700 1-2.900 2.300-1.700L8 14.300"/>`,2),tasi:Z(`<path d="M4 9.500 12 5l8 4.500v7L12 21l-8-4.500zM4 9.500l8 4.500 8-4.500M12 14v7"/>`,2),zip:Z(`<path d="M12 20V6M5.500 12 12 5l6.500 7"/>`,3),ates:Z(`<path d="M4 20 15 9M13 3c5 .500 8 3.500 8 8-2.500-3-5.500-3.500-8.500-2.500C13.500 6.500 13.800 5 13 3Z"/>`,2.4),menu:Z(`<path d="M4 6.500h16M4 12h16M4 17.500h16"/>`,3),can:Z(`<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" fill="currentColor" stroke="none"/>`),ocak:Z(`<path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-2.500 1.200-4 2.500-5 .200 1.600.900 2.500 1.800 3C10.500 8 10.500 5 12 2Z" fill="currentColor" stroke="none"/>`),komur:Z(`<path d="M3 17l3-7 5-2 3-3 5 4 2 6-3 5H6z" fill="currentColor" stroke="none"/>`),fren:Z(`<circle cx="12" cy="12" r="8.500"/><path d="M8 12h8"/>`,2.6),duduk:Z(`<path d="M4 10h9l5-4v12l-5-4H4zM21 9v6"/>`,2.4),cik:Z(`<path d="M10 4H5v16h5M9 12h11M16 8l4 4-4 4"/>`,2.6),bicak:Z(`<path d="M10 14 20.500 3.500c.700 4-2.500 8-7.500 11.500z" fill="currentColor"/><path d="M8 12.500l4.500 4.500M9.500 15.500 4 21"/>`,2.4),kilic:Z(`<path d="M8 16C14 12 18 7 21 2.500"/><path d="M4.500 13c1 4 3 6 7 6.500M7.500 16.500 3 21"/>`,2.8),cekic:Z(`<path d="M9.500 4h8c2.500 0 4 1.500 4 4h-4v2h-8z" fill="currentColor"/><path d="M12.500 10 6 21"/>`,2.4),durbunlu:Z(`<path d="M1 12h15v1.700H1zM15 11h3.500l4.500 3.500V19l-6-4h-2z" fill="currentColor" stroke="none"/><path d="M7 8h9M8 6.700v2.600M15 6.700v2.600M10 9v2.500M13.500 9v2.500"/>`,2),makineli:Z(`<path d="M1 7.500h17v3H1zM16 8h3l4 3v5l-5-4.500h-2z" fill="currentColor" stroke="none"/><circle cx="10" cy="14" r="3.600"/><path d="M5 10.500V15M14.500 11l-1 5"/>`,2),dinamit:Z(`<path d="M5 9h4v12H5zM10 9h4v12h-4zM15 9h4v12h-4z" fill="currentColor" stroke="none"/><path d="M4 14.800h16" stroke="#d9452f" stroke-width="2.400"/><path d="M12 9V6c0-2 3-1.500 3-3.500"/>`,1.8),molotof:Z(`<path d="M10 9h4v3c2 1 2.500 2 2.500 3.500V21a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1v-5.500C7.500 14 8 13 10 12z"/><path d="M8 16.500h8V21H8z" fill="currentColor"/><path d="M12 9c-2-1.500-1.500-4 .500-6.500C13.500 4.500 15 6.500 12 9z" fill="currentColor"/>`,1.8),hurda:Z(`<circle cx="12" cy="12" r="5"/><path d="M12 2.500V7M12 17v4.500M2.500 12H7M17 12h4.500M5.300 5.300l3.200 3.200M15.500 15.500l3.200 3.200M18.700 5.300l-3.200 3.200M8.500 15.500l-3.200 3.200"/>`,2.6),tren:Z(`<path d="M3 6h7v9H3zM10 9h9.500c1 0 1.500.500 1.500 1.500V15H10zM16 4.500h3V9h-3z" fill="currentColor" stroke="none"/><circle cx="6.500" cy="18" r="2.200"/><circle cx="12.500" cy="18" r="2.200"/><circle cx="18" cy="18" r="2.200"/>`,1.8),anahtar:Z(`<path d="M20.500 6.500a5 5 0 0 1-6.500 6L7 19.500A2.100 2.100 0 0 1 4 16.500L11 9.500a5 5 0 0 1 6-6.500l-3 3.200.700 2.600 2.600.700z"/>`,2.2),kazan:Z(`<rect x="3" y="7" width="18" height="10" rx="4"/><path d="M8 7v10M16 7v10"/><circle cx="12" cy="12" r="1.600" fill="currentColor"/>`,2.2),motor:Z(`<circle cx="7" cy="14" r="5"/><circle cx="7" cy="14" r="1.300" fill="currentColor"/><path d="M7 14l8-5h6.500M18 5.500v7"/>`,2.2),zirh:Z(`<path d="M21 4v13L3 20.500 9 8z" fill="currentColor" stroke="none"/><path d="M12 9v8M16 7.500v9" stroke="#14191d" stroke-width="1.600"/>`,2),projektor:Z(`<path d="M3 8h6l4-3v14l-4-3H3z" fill="currentColor" stroke="none"/><path d="M16 12h5.500M15.500 7.500 20 5M15.500 16.500 20 19"/>`,2.4),kapi:Z(`<rect x="5" y="2.500" width="14" height="19" rx="1"/><path d="M5 9h14M5 15h14"/><circle cx="16" cy="12" r="1.300" fill="currentColor"/>`,2.2),kule:Z(`<path d="M2 8h12M2 11h12M2 9.500h12"/><path d="M13 5.500h5v8h-5z" fill="currentColor" stroke="none"/><path d="M15.500 13.500 11 21M15.500 13.500 20 21M18 8h3v4"/>`,1.9),saglik:Z(`<rect x="3.500" y="3.500" width="17" height="17" rx="2"/><path d="M12 8v8M8 12h8" stroke-width="3.400"/>`,2.2),vagon:Z(`<path d="M2.500 6.500 5 4h14l2.500 2.500V16h-19z"/><path d="M6 8.500h3.500V12H6zM14.500 8.500H18V12h-3.500z" fill="currentColor"/><circle cx="7" cy="18.500" r="1.900"/><circle cx="17" cy="18.500" r="1.900"/>`,2)};E8.ocakB=E8.ocak;var ex={engineer:Z(`<path d="M5 19h14M12 19V8"/><circle cx="12" cy="5.500" r="2.500" fill="currentColor"/><path d="M6 12.500a7 7 0 0 1 1.500-4M18 12.500a7 7 0 0 0-1.500-4"/>`,2.2),fireman:E8.kurek,miner:Z(`<path d="M4 15a8 8 0 0 1 16 0zM2.500 18h19"/><circle cx="12" cy="11" r="2.200" fill="currentColor"/><path d="M12 5V2M7 5.500 5.500 3.500M17 5.500l1.500-2"/>`,2.2),scout:Z(`<circle cx="7" cy="15" r="4"/><circle cx="17" cy="15" r="4"/><path d="M11 15h2M4 12l2-7h3l1 6M20 12l-2-7h-3l-1 6"/>`,2.2),werewolf:Z(`<path d="M4 3l4 4h8l4-4-.500 9L16 18l-4 3.500L8 18l-3.500-6z"/><path d="M8.500 11.500l1.500 1M15.500 11.500l-1.500 1M10.500 16.500h3L12 18z" fill="currentColor"/>`,2),gunslinger:Z(`<path d="M3 7h16l2 2v2h-9l-1.500 3H8l-1.500 6H3l2-9z"/><path d="M12 11v2"/>`,2.2),doctor:E8.can,blacksmith:Z(`<path d="M3 9h12c0 3 2 4 6 4v2h-7l1 4H8l1-4c-3 0-6-2-6-6zM8 5h8"/>`,2.2)},tx=()=>{try{return{...nx,...JSON.parse(localStorage.getItem(`sonray-ayar`)||`{}`)}}catch{return{...nx}}},nx={hassas:1,ses:.8,gorsel:`oto`,ters:!1,fps:!1},rx=class{constructor(e){this.O=e,this.ui=document.querySelector(`#ui`),this.h=document.querySelector(`#hud`),this.a=tx(),this.pen=null;let t=this.h;this.nis=X(`#nis`),this.km=X(`#km`,{html:`<div><b>0</b><span>/ 150 km</span></div><svg viewBox="0 0 200 10" aria-hidden="true"><path d="M2 5h196" stroke="#14191d" stroke-width="2.500"/>`+Array.from({length:14},(e,t)=>`<path d="M${2+(t+1)*196/15} 1.500v7" stroke="#14191d" stroke-width="2"/>`).join(``)+`<path id="kmi" d="M0 0h9l3 5-3 5H0z" fill="#d9452f"/></svg><small></small>`}),this.gor=X(`#gorev`),this.olc=X(`#olc`);let n=(e,t)=>{let n=X(`.cb`,{html:E8[e]+`<i></i><span></span>`,title:t});return this.olc.append(n),n};this.cCan=n(`can`,`Can`),this.cTr=n(`tren`,`Tren`),this.cOcak=n(`ocak`,`Ocak`),this.cKom=n(`komur`,`Kömür vagonu`),this.isE=X(`#is`,{},X(`b`),X(`span`)),this.olc.append(this.isE),this.canta=X(`#canta`),this.yv=Array.from({length:6},(t,n)=>{let r=X(`button`,{type:`button`,onclick:()=>e.yuva(n)});return r.setAttribute(`aria-label`,`Çanta `+(n+1)),this.canta.append(r),r}),this.ip=X(`#ipucu`),this.hab=X(`#haber`,{role:`status`}),this.surg=X(`#surg`,{hidden:!0,html:`<ul><li style="top:0">İleri</li><li style="top:75%">Dur</li><li style="top:100%">Geri</li></ul><div><i></i></div>`}),this.fps=X(`#fps`,{hidden:!0}),this.menud=X(`button#menud`,{html:E8.menu,onclick:()=>e.duraklat()}),this.menud.setAttribute(`aria-label`,`Menü`),this.tus=X(`#tus`),this.T={};for(let[t,n,r]of[[`zip`,`zip`,`Zıpla`],[`ates`,`ates`,`Salla`],[`kul`,`kul`,`Kullan`],[`tasi`,`tasi`,`Taşı`],[`nisan`,`nisan`,`Nişan`],[`sarj`,`sarj`,`Doldur`]]){let i=X(`button#t-`+t,{type:`button`,html:E8[n]+`<span>`+r+`</span>`});e.G.dugme(i,t),this.tus.append(i),this.T[t]=i}this.mr=X(`#mermi`,{hidden:!0},X(`b`),X(`span`)),this.pr=X(`#para`,{html:`<span>${E8.para}<b>0</b></span><span>${E8.heybe}<b></b></span>`}),this.olc.append(this.pr),this.hs=X(`#yara`),this.dl=X(`#dolum`,{hidden:!0},X(`i`)),this.drb=X(`#durbun`,{hidden:!0,html:`<svg viewBox="0 0 200 200" aria-hidden="true"><path d="M0 100h88M112 100h88M100 0v88M100 112v88" stroke="#0b0e10" stroke-width="1.600"/><path d="M93 118h14M95 132h10M96.500 146h7" stroke="#0b0e10" stroke-width="1.200"/><circle cx="100" cy="100" r="1.300" fill="#d9452f"/></svg>`}),t.append(this.drb,this.hs,this.mr,this.dl),this.isim=X(`#isim`),this.ET=new Map,this.ark=X(`#ark`,{hidden:!0}),this.yat=X(`#yat`,{hidden:!0},X(`b`,{},`Yere düştün`),X(`span`)),this.bek=X(`#bek`,{hidden:!0,role:`status`}),this.sozd=X(`button#sozd`,{type:`button`,hidden:!0,html:E8.soz,onclick:()=>e.sozAc()}),this.sozd.setAttribute(`aria-label`,`Hazır mesaj`),this.sozp=X(`#soz`,{hidden:!0},...lv.map((t,n)=>X(`button`,{type:`button`,onclick:()=>e.sozDe(n)},X(`kbd`,{},``+(n+1)),t))),t.append(this.isim),t.append(this.nis,this.km,this.gor,this.olc,this.canta,this.ip,this.hab,this.surg,this.fps,this.ark,this.yat,this.menud,this.sozd,this.tus,this.sozp),this.ui.before(this.bek),this.y={},this.uygula()}uygula(){let e=this.a,t=this.O;t.G.ayar.hassas=e.hassas,t.G.ayar.ters=e.ters,t.ses.ses(e.ses),this.fps.hidden=!e.fps,t.kaliteSec?.(e.gorsel)}ayarla(e,t){this.a[e]=t;try{localStorage.setItem(`sonray-ayar`,JSON.stringify(this.a))}catch{}this.uygula()}yaz(e,t,n){this.y[e]!==n&&(this.y[e]=n,t.textContent=n)}hud(e){let t=Math.floor(Math.max(0,e.s)/100);this.yaz(`km`,this.kmB??=this.km.querySelector(`b`),``+t);let n=2+W(e.s/l_)*196-8;Math.abs((this.y.q??-9)-n)>.3&&(this.y.q=n,(this.kmI??=this.km.querySelector(`#kmi`)).setAttribute(`transform`,`translate(${Math.max(0,n)} 0)`));let r=Math.max(1,Math.ceil((e.s-26)/U))*U,i=Math.max(0,r-e.s)/100,a=e.sigIc,o=r>=15e3?`San Esperanza `+i.toFixed(1).replace(`.`,`,`)+` km`:a?`Sığınaktasın`:`Sığınağa `+i.toFixed(1).replace(`.`,`,`)+` km`;this.yaz(`sg`,this.kmS??=this.km.querySelector(`small`),o);let s=(e,t,n,r,i)=>{let a=n.toFixed(2);this.y[t]!==a&&(this.y[t]=a,e.children[1].style.setProperty(`--v`,a)),e.classList.toggle(`az`,i),this.yaz(t+`y`,e.lastChild,r)};s(this.cCan,`can`,e.can/100,``+Math.ceil(e.can),e.can<30),s(this.cTr,`tr`,e.tcan/e.tmax,e.boz?`Bozuk`:``+Math.ceil(e.tcan),e.boz||e.tcan<e.tmax*.3),this.cCan.classList.toggle(`ze`,!!e.zehir),s(this.cOcak,`oc`,e.ocak/e.ocakMax,e.ocak.toFixed(1).replace(`.`,`,`),e.ocak<1.5),s(this.cKom,`ko`,e.komur/b0.komurMax,``+e.komur,e.komur<3),this.yaz(`is`,this.isE.firstChild,e.is),this.yaz(`isy`,this.isE.lastChild,e.isY),this.y.isg!==e.isG&&(this.y.isg=e.isG,this.isE.dataset.g=e.isG),this.surg.hidden=!e.sur,e.sur&&(this.surg.querySelector(`i`).style.top=(e.gaz>=0?75-e.gaz*75:75-e.gaz*25)+`%`)}ipucu(e){let t=e.map(e=>e.join(`|`)).join(`§`);this.y.ip!==t&&(this.y.ip=t,this.ip.replaceChildren(...e.map(([e,t])=>X(`span`,{},e?X(`kbd`,{},e):null,t))),this.nis.classList.toggle(`h`,e.length>0))}gorev(e,t){let n=e+`|`+t;if(this.y.g===n)return;let r=this.y.gt!==e;this.y.g=n,this.y.gt=e,this.gor.replaceChildren(e,X(`small`,{},t||``)),this.gor.hidden=!e,r&&(this.gor.classList.remove(`y`),this.gor.offsetWidth,this.gor.classList.add(`y`))}savas(e){this.yaz(`pa`,this.pr.children[0].lastChild,e.para+`$`),this.yaz(`he`,this.pr.children[1].lastChild,e.heybe+`/`+e.heybeMax),this.pr.children[1].classList.toggle(`do`,e.heybe>=e.heybeMax);let t=!e.mermi;this.mr.hidden!==t&&(this.mr.hidden=t),t||(this.yaz(`me`,this.mr.firstChild,``+e.mermi[0]),this.yaz(`mk`,this.mr.lastChild,`/ `+e.mermi[1]),this.mr.classList.toggle(`az`,!e.mermi[0])),this.drb.hidden===!!e.durbun&&(this.drb.hidden=!e.durbun,this.nis.hidden=!!e.durbun),this.dl.hidden=!(e.dol>0),e.dol>0&&(this.dl.firstChild.style.width=e.dol*100+`%`),this.nis.classList.toggle(`si`,e.silah),this.nis.style.opacity=e.silah&&e.nis>.6?.25:1}isabet(e){let t=this.nis;t.classList.remove(`v0`,`v1`,`v2`),t.offsetWidth,t.classList.add(`v`+e),clearTimeout(this.isT),this.isT=setTimeout(()=>t.classList.remove(`v0`,`v1`,`v2`),e===2?320:150)}yara(e,t){this.hs.dataset.t=t||``,this.hs.style.transition=`none`,this.hs.style.opacity=Math.min(1,.45+e*.03),this.hs.offsetWidth,this.hs.style.transition=``,this.hs.style.opacity=this.O.oy.can<30?.42:0}yaraSil(){this.hs.style.opacity=0}olum(e,t,n=`Öldün`){this.kapat(1),this.ac(X(`.ek.olum`,{},X(`h2`,{},n),X(`p`,{},e),X(`p.k`,{},t)),`olum`)}tuslar(e,t,n){let r=this.O,i=``,a=X(`.ekr`,{},`••••`),o=()=>{a.textContent=i.padEnd(4,`•`)},s=e=>{r.ses.cal(`tik`),e===`Sil`?i=i.slice(0,-1):i.length<4&&(i+=e),o(),i.length===4&&setTimeout(()=>{this.pen?.ad===`kasa`&&(removeEventListener(`keydown`,c),n(i))},180)},c=e=>{this.pen?.ad===`kasa`?/^[0-9]$/.test(e.key)?s(e.key):e.key===`Backspace`&&s(`Sil`):removeEventListener(`keydown`,c)};addEventListener(`keydown`,c),this.ac(X(`.ek.pen`,{},X(`.kut.kasa`,{},X(`h2`,{},e),X(`p`,{html:t?`Kâğıtta yazan: <b>`+t+`</b>`:`Şifreyi bilmiyorsun. Banka görevlisinin üstünde olmalı.`}),a,X(`.tk`,{},...[`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`Sil`,`0`].map(e=>X(`button`,{type:`button`,onclick:()=>s(e)},e)),X(`button.vz`,{type:`button`,onclick:()=>r.devam()},`Çık`)))),`kasa`)}dukkan(){let e=this.O;e.sim.S;let t={mermi:`tabanca`,fisek:`pompali`,tufekM:`tufek`,cuval:`komur`},n={mermi:`12 kurşun`,fisek:`6 fişek`,tufekM:`8 kurşun`,sargi:`40 can doldurur`,tonik:`Canı tam doldurur`,cuval:`Vagona 3 kömür`,balta:`Kürekten çok daha sert`,pompali:`Yakında en güçlüsü`,tufek:`Uzaktan tek kurşun`,heybe:`6 eşya daha sığar`,hurda:`Treni 40 onarır`,bicak:`Çok hızlı saplar`,kilic:`Yakında en serti`,dinamit:`3 saniyede patlar`,molotof:`Yeri 7 saniye yakar`,durbunlu:`Çok uzaktan tek kurşun`,makineli:`Basılı tut, tarar`},r=X(`.dkl`),i=X(`b.dp`),a=X(`button.dg`,{type:`button`,onclick:()=>{e.istek(`sat`,{p:e.oy.dunyaYer}),s()}}),o,s=()=>{let c=e.sim.S,l=e.sim.kisi(e.ben),u=c.para+`|`+l.heybe.length+`|`+l.heybeMax+`|`+l.canta+`|`+c.tren.komur+JSON.stringify(l.adet);if(u===o)return;o=u,i.textContent=c.para+`$`;let d=l.heybe.reduce((e,t)=>e+(E0[t].deger||0),0);a.textContent=d?`Heybeyi sat, +`+d+`$`:`Heybe boş`,a.disabled=!d,r.replaceChildren(...mv.filter(e=>c.sonSiginak>=e[3]*10).map(r=>{let[i,a]=r,o=E0[i]?.silah&&l.canta.includes(i)||i===`heybe`&&l.heybeMax>=rv.heybe+12,u=i===`cuval`&&c.tren.komur+3>b0.komurMax||(E0[i]?.silah||E0[i]?.iyi)&&!l.canta.includes(i)&&!l.canta.includes(null);return X(`button`,{type:`button`,disabled:o||u||c.para<a,onclick:()=>{e.istek(`satinal`,{u:i})&&s()}},X(`i`,{html:E8[t[i]||i]}),X(`b`,{},i===`heybe`?`Büyük heybe`:i===`cuval`?`Kömür`:E0[i].ad),X(`span`,{},n[i]),X(`em`,{},o?`Sende var`:u?`Yer yok`:a+`$`))}))};this.ac(X(`.ek.pen`,{},X(`.kut.gen`,{},X(`.dkb`,{},X(`h2`,{},`General Store`),i),r,X(`.alt`,{},X(`button.dg.an`,{type:`button`,onclick:()=>e.devam()},`Kapat`),a))),`dukkan`).ciz=0,this.pen.ciz=s,s()}atolye(){let e=this.O,t=hv[e.sim.kisi(e.ben).is].indirim||1,n=X(`b.dp`),r=X(`button.dg`,{type:`button`,onclick:()=>{e.istek(`atolye`,{u:`onar`}),s()}}),i=X(`.tcan`,{html:E8.tren+`<i></i><span></span>`}),a=X(`.dkl.atl`),o,s=()=>{let c=e.sim.S,l=c.tren,u=e.sim.canMax,d=c.para+`|`+Math.ceil(l.can)+JSON.stringify(l.parca);if(d===o)return;o=d,n.textContent=c.para+`$`;let f=Math.ceil(u-l.can),p=Math.ceil(f*b0.onarDolar*t);r.disabled=f<=0||c.para<1,r.textContent=f<=0?`Tren sağlam`:c.para<p?`Paran kadar onar, `+c.para+`$`:`Tamamını onar, `+p+`$`,i.children[1].style.setProperty(`--v`,l.can/u),i.lastChild.textContent=Math.ceil(l.can)+` / `+u,a.replaceChildren(...Object.entries(x0).map(([n,r])=>{let i=l.parca[n]||0,a=r.fiyat.length,o=i>=a,u=o?0:Math.ceil(r.fiyat[i]*t);return X(`button`,{type:`button`,disabled:o||c.para<u,className:o?`tam`:``,onclick:()=>{e.istek(`atolye`,{u:n}),s()}},X(`i`,{html:E8[n===`ocak`?`ocakB`:n]}),X(`b`,{},r.ad),X(`span`,{},r.tr),X(`em`,{},o?`Takılı`:(a>1?i+`/`+a+`, `:``)+u+`$`))}))};this.ac(X(`.ek.pen`,{},X(`.kut.gen`,{},X(`.dkb`,{},X(`h2`,{},`Rail Works`),n),X(`.ats`,{},i,r),a,X(`.alt`,{},X(`button.dg.an`,{type:`button`,onclick:()=>e.devam()},`Kapat`),t<1?X(`p`,{},`Demirci indirimi: üçte bir ucuz`):null))),`atolye`),this.pen.ciz=s,s()}yuvalar(e,t,n={}){this.yv.forEach((r,i)=>{r.classList.toggle(`s`,i===t);let a=`<small>${i+1}</small>`+(e[i]?E8[e[i]]:``)+(n[e[i]]>1?`<u>${n[e[i]]}</u>`:``);r._h!==a&&(r.innerHTML=r._h=a)})}dugme(e,t,n,r,i){let a=this.T[e],o=E8[t]+`<span>`+n+`</span>`;a._h!==o&&(a.innerHTML=a._h=o),a.classList.toggle(`v`,!!r),a.classList.toggle(`x`,!!i)}haber(e,t,n=2600){let r=X(`p`+(t?`.b`:``),{},e,t&&t!==1?X(`small`,{},t):null);for(let e of[...this.hab.children])e.classList.contains(`b`)===!!t&&e.remove();t?this.hab.prepend(r):this.hab.append(r),setTimeout(()=>r.classList.add(`g`),n),setTimeout(()=>r.remove(),n+520)}ac(e,t,n){return this.kapat(1),this.pen={e,ad:t,geri:n},this.ui.append(e),e.querySelector(`[autofocus]`)?.focus({preventScroll:!0}),e}kapat(e){let t=this.pen;t&&(this.pen=null,t.e.remove(),e||t.geri?.())}yukle(e){if(this.yk||(this.yk=X(`#yuk`,{},X(`.logo`,{},X(`span`,{},`SON`),X(`span`,{},`RAY`)),X(`.cu`,{},X(`i`))),this.ui.append(this.yk)),this.yk.querySelector(`i`).style.width=e*100+`%`,e>=1){let e=this.yk;this.yk=null,setTimeout(()=>e.remove(),120)}}anaMenu(){let e=this.O;this.h.hidden=!0;let t=(t,n,r,i=``)=>X(`button`+i,{type:`button`,onclick:()=>{e.ses.ac(),e.ses.cal(`tik`),n()}},t,r?X(`small`,{},r):null);this.ac(X(`#ana.ek`,{},X(`h1.logo`,{},X(`span`,{},`SON`),X(`span`,{},`RAY`)),X(`.ml`,{},this.O.kayitOku()?t(`Devam et`,()=>{let e=this.O.kayitOku();this.O.basla(e.tohum,e)},this.O.kayitOku().n+`. km`,`.an`):null,t(this.O.kayitOku()?`Yeni oyun`:`Oyna`,()=>this.meslek(),`tek başına`,this.O.kayitOku()?``:`.an`),t(`Arkadaşınla oyna`,()=>this.odaMenu(),`2-4 kişi`),t(`Ayarlar`,()=>this.ayarlar(()=>this.anaMenu())),t(`Kontroller`,()=>this.kontroller(()=>this.anaMenu())),t(`Siteye dön`,()=>{location.href=`/`}))),`ana`)}meslek(e){let t=this.O,n=X(`.isl`,{role:`radiogroup`}),r=e=>{t.is=e;try{localStorage.setItem(`sonray-is`,e)}catch{}for(let t of n.children){let n=t.dataset.id===e;t.classList.toggle(`s`,n),t.setAttribute(`aria-checked`,n)}};for(let[e,i]of Object.entries(hv)){let a=X(`button`,{type:`button`,role:`radio`,disabled:!i.acik,onclick:()=>{t.ses.cal(`tik`),r(e)},html:`<i>${ex[e]}</i><b>${i.ad}</b><em>${i.acik?i.tr:i.tr+`, yakında`}</em><span>${i.guc}</span>`});a.dataset.id=e,n.append(a)}this.ac(X(`.ek.pen`,{},X(`.kut.gen`,{},X(`h2`,{},`Mesleğini seç`),n,X(`.alt`,{},X(`button.dg.an`,{type:`button`,onclick:()=>e?e():t.basla()},e?`Tamam`:`Yola çık`),e?null:X(`button.dg`,{type:`button`,onclick:()=>this.anaMenu()},`Geri`)))),`is`),r(t.is)}odaMenu(e=``,t=``){let n=this.O,r=n.kayitOku(1),i=e=>()=>{n.ses.ac(),n.ses.cal(`tik`),e()},a=X(`input`,{type:`text`,maxLength:14,value:n.adOku(),placeholder:`Adın`,autocomplete:`off`,spellcheck:!1,enterKeyHint:`done`,onkeydown:e=>{e.key===`Enter`&&a.blur()}}),o=X(`input.kd`,{type:`text`,maxLength:9,value:e,placeholder:`ABCDE`,autocomplete:`off`,spellcheck:!1,autocapitalize:`characters`,enterKeyHint:`go`,oninput:()=>{o.value=o.value.toUpperCase().replace(/[^A-Z0-9]/g,``)},onkeydown:e=>{e.key===`Enter`&&(o.blur(),l())}}),s=X(`p.hata`,{role:`alert`},t);a.setAttribute(`aria-label`,`Adın`),o.setAttribute(`aria-label`,`Oda kodu`);let c=async(e,t=`Oda açılıyor…`)=>{if(this.mesgul)return;let r=n.temizAd(a.value||`Yolcu `+(10+Math.random()*89|0));a.value=r;try{localStorage.setItem(`sonray-ad`,r)}catch{}this.mesgul=1,s.textContent=t,s.classList.add(`b`);for(let e of d.querySelectorAll(`button`))e.disabled=!0;try{await e(r)}catch(e){s.textContent=e.message,s.classList.remove(`b`);for(let e of d.querySelectorAll(`button`))e.disabled=!1}this.mesgul=0},l=()=>{let e=o.value;e.length!==5&&e.length!==9?s.textContent=`Kod 5 harfli olmalı.`:c(async t=>{await n.odaKatil(e,t),n.ag&&n.hal===`menu`&&!this.lb&&this.lobiBekle([])},`Oda aranıyor, yirmi saniye sürebilir…`)},u=e=>c(async t=>{await n.odaKur(t),this.lobi(e)}),d=X(`.kut.oda`,{},X(`h2`,{},`Arkadaşınla oyna`),X(`.sat`,{},a,X(`button.dg`,{type:`button`,onclick:i(()=>{try{localStorage.setItem(`sonray-ad`,a.value)}catch{}this.meslek(()=>this.odaMenu(o.value))})},X(`i`,{html:ex[n.is]}),hv[n.is].ad,X(`small`,{},`değiştir`))),X(`.iki`,{},X(`section`,{},X(`h3`,{},`Oda kur`),X(`p`,{},`5 harfli bir kod çıkar, arkadaşına gönder.`),r?X(`button.dg.an`,{type:`button`,onclick:i(()=>u(r))},`Kayıttan sür`,X(`small`,{},r.n+`. km`)):null,X(`button.dg`+(r?``:`.an`),{type:`button`,onclick:i(()=>u(null))},r?`Yeni yolculuk`:`Oda kur`)),X(`section`,{},X(`h3`,{},`Koda katıl`),o,X(`button.dg.an`,{type:`button`,onclick:i(l)},`Katıl`))),s,X(`.alt`,{},X(`button.dg`,{type:`button`,onclick:i(()=>this.anaMenu())},`Geri`)));this.ac(X(`.ek.pen`,{},d),`oda`)}kodYaz(){let e=this.O,t=e.ag.kod,n=location.origin+location.pathname+`?oda=`+t,r=X(`button.dg`,{type:`button`,onclick:async()=>{let i=`Son Ray’de trene gel. Oda kodu: `+t;try{navigator.share&&e.G.mob?await navigator.share({title:`Son Ray`,text:i,url:n}):(await navigator.clipboard.writeText(i+`
`+n),r.textContent=`Kopyalandı`,setTimeout(()=>{r.textContent=`Kodu gönder`},1800))}catch(e){e.name!==`AbortError`&&(r.textContent=`Kodu elle yaz`)}}},`Kodu gönder`);return X(`.kods`,{},X(`b`,{},t),r)}lobi(e){let t=this.O,n=X(`ul.kis`),r=X(`button.dg.an`,{type:`button`,onclick:()=>{t.ses.cal(`tik`),this.lobiYaz=null,e?t.basla(e.tohum,e):t.basla()}},`Yola çık`);this.lobiYaz=()=>n.replaceChildren(...t.ag.adlar().map((e,t)=>X(`li`,{style:`color:`+Tb[t%4]},e)),...t.ag.B.size?[]:[X(`li.bo`,{},`Arkadaşın bekleniyor`)]),this.ac(X(`.ek.pen`,{},X(`.kut.oda`,{},X(`h2`,{},`Oda hazır`),this.kodYaz(),X(`p`,{},`Arkadaşın “Arkadaşınla oyna” deyip bu kodu yazsın. Beklemeden de çıkabilirsin, yolda katılır.`),n,X(`.alt`,{},r,X(`button.dg`,{type:`button`,onclick:()=>{this.lobiYaz=null,t.menu()}},`Vazgeç`)))),`lobi`),this.lobiYaz()}lobiBekle(e){let t=this.O;this.lb&&this.pen?.ad===`lobi`||(this.lb=X(`ul.kis`),this.ac(X(`.ek.pen`,{},X(`.kut.oda`,{},X(`h2`,{},`Oda `+t.ag.kod),X(`p`,{},`Kurucu yola çıkınca oyun kendiliğinden açılır.`),this.lb,X(`.alt`,{},X(`button.dg`,{type:`button`,onclick:()=>t.menu()},`Vazgeç`)))),`lobi`)),this.lb.replaceChildren(...(e.length?e:[`Bağlanıyor`]).map((e,t)=>X(`li`,{style:`color:`+Tb[t%4]},e)))}odaSon(e,t,n){this.O,this.ac(X(`.ek.pen`,{},X(`.kut`,{},X(`h2`,{},e),X(`p`,{},t),X(`.alt`,{},n?X(`button.dg.an`,{type:`button`,onclick:()=>this.odaMenu(n)},`Yeniden dene`):null,X(`button.dg`+(n?``:`.an`),{type:`button`,onclick:()=>this.anaMenu()},`Ana menü`)))),`son`)}odaTemiz(){this.lobiYaz=this.lb=null,this.ark.hidden=this.sozd.hidden=this.yat.hidden=!0,this.sozPen(0),this.bekle(``);for(let e of[...this.ET.keys()])this.etiketSil(e);this.y.ark=``}bekle(e){this.bek.hidden=!e,this.bek.textContent=e}sozPen(e){this.sozA=!!e,this.sozp.hidden=!e}yatY(e,t){this.yat.hidden=!e,e&&this.yaz(`yat`,this.yat.lastChild,t?`Arkadaşın yanına gelip seni kaldırabilir. `+e+` saniye sonra trende uyanırsın, heyben burada kalır.`:``)}arkadas(e,t){this.ark.hidden=this.sozd.hidden=!1;let n=t+e.map(e=>e.id+e.ad+e.no+Math.ceil((e.k?.can??0)/4)+(e.k?.yat>0)).join();this.y.ark!==n&&(this.y.ark=n,this.ark.replaceChildren(...e.length?e.map(e=>{let t=X(`.kp`,{style:`color:`+Tb[e.no||0]},X(`b`,{},e.ad||``),e.k?.yat>0?X(`em`,{},`yerde`):X(`i`));return t.style.setProperty(`--v`,(e.k?.can??0)/100),t}):[X(`.kp`,{},`Oda `+t)]))}etiket(e,t,n,r,i,a,o,s){let c=this.ET.get(e);c||(c=X(`div`,{},X(`q`,{hidden:!0}),X(`b`),X(`small`)),this.ET.set(e,c),this.isim.append(c));let l=t>.02&&t<.98&&n>.04&&n<.98;if(c.hidden===l&&(c.hidden=!l),!l)return;c.style.transform=`translate(${(t*innerWidth).toFixed(1)}px,${(n*innerHeight).toFixed(1)}px) translate(-50%,-100%)`;let u=r+i+a+o+s;c._i!==u&&(c._i=u,c.classList.toggle(`yr`,!!o),c.children[0].hidden=!s,c.children[0].textContent=s,c.children[1].textContent=r,c.children[1].style.color=i,c.children[2].textContent=a)}etiketSil(e){this.ET.get(e)?.remove(),this.ET.delete(e)}duraklat(){if(this.O.ag)return this.odaMola();let e=this.O,t=(t,n,r=``)=>X(`button`+r,{type:`button`,onclick:()=>{e.ses.cal(`tik`),n()}},t);this.ac(X(`.ek.pen`,{},X(`.kut`,{},X(`h2`,{},`Mola`),X(`.ml`,{},t(`Devam et`,()=>e.devam(),`.an`),t(`Ayarlar`,()=>this.ayarlar(()=>this.duraklat())),t(`Kontroller`,()=>this.kontroller(()=>this.duraklat())),t(`Ana menüye dön`,()=>e.menu())))),`dur`)}odaMola(){let e=this.O,t=(t,n,r=``,i)=>X(`button`+r,{type:`button`,onclick:()=>{e.ses.cal(`tik`),n()}},t,i?X(`small`,{},i):null);this.ac(X(`.ek.pen`,{},X(`.kut.oda`,{},X(`h2`,{},`Oyun sürüyor`),this.kodYaz(),X(`.ml`,{},t(`Devam et`,()=>e.devam(),`.an`),t(`Ayarlar`,()=>this.ayarlar(()=>this.duraklat())),t(`Kontroller`,()=>this.kontroller(()=>this.duraklat())),e.ag.host?t(`Odayı kapat`,()=>e.menu(),``,e.kayit?.n?`kayıt `+e.kayit.n+`. km`:`kayıt yok`):t(`Odadan çık`,()=>e.menu())))),`dur`)}ayarlar(e){let t=this.a,n=(e,n,r,i)=>X(`input`,{type:`range`,min:n,max:r,step:i,value:t[e],oninput:t=>this.ayarla(e,+t.target.value)}),r=e=>X(`input`,{type:`checkbox`,checked:t[e],onchange:t=>this.ayarla(e,t.target.checked)}),i=X(`select`,{onchange:e=>this.ayarla(`gorsel`,e.target.value)},...[[`oto`,`Otomatik`],[`0`,`Düşük`],[`1`,`Orta`],[`2`,`Yüksek`]].map(([e,n])=>X(`option`,{value:e,selected:t.gorsel===e},n))),a=0,o=(e,t)=>(t.id=`ay`+a++,[X(`label`,{htmlFor:t.id},e),t]);this.ac(X(`.ek.pen`,{},X(`.kut`,{},X(`h2`,{},`Ayarlar`),X(`.ay`,{},...o(`Bakış hızı`,n(`hassas`,.3,2.5,.05)),...o(`Ses`,n(`ses`,0,1,.05)),...o(`Görüntü`,i),...o(`Yukarı-aşağı ters`,r(`ters`)),...o(`Kare sayısını göster`,r(`fps`))),X(`.alt`,{},X(`button.dg.an`,{type:`button`,onclick:e},`Tamam`),document.fullscreenEnabled?X(`button.dg`,{type:`button`,onclick:()=>this.O.tamEkran(1)},`Tam ekran`):null))),`ayar`)}kontroller(e){let t=this.O.G.mob?[[`Sol çubuk`,`Yürü, sonuna kadar itince koş`],[`Sağ taraf`,`Kaydırarak bak`],[`Kullan`,`Kömür al, ocağa at, kolu tut`],[`Taşı`,`Eşyayı kaldır ya da bırak`],[`Ateş`,`Ateş et, küreği salla, yükü fırlat`],[`Nişan, Doldur`,`Silah elindeyken çıkar`],[`Sürerken`,`Çubuk yukarı aşağı: gaz kolu`]]:[[`W A S D`,`Yürü`],[`Fare`,`Bak`],[`Shift`,`Koş`],[`Boşluk`,`Zıpla, sürerken fren`],[`E`,`Kullan ya da heybeye al`],[`F`,`Elinde taşı ya da bırak`],[`Sol tık`,`Ateş et, küreği salla, yükü fırlat`],[`Sağ tık`,`Nişan al`],[`R`,`Silahı doldur`],[`G`,`Heybeden çıkar`],[`W / S`,`Sürerken gaz kolu`],[`1 - 6`,`Çanta`],[`T`,`Arkadaşına hazır mesaj`],[`Esc`,`Menü`]];this.ac(X(`.ek.pen`,{},X(`.kut`,{},X(`h2`,{},`Kontroller`),X(`.ko`,{},...t.flatMap(([e,t])=>[X(`kbd`,{},e),X(`span`,{},t)])),X(`.alt`,{},X(`button.dg.an`,{type:`button`,onclick:e},`Tamam`)))),`kon`)}belge(e,t){this.ac(X(`.ek.pen`,{onclick:e=>{e.target===e.currentTarget&&this.kapat()}},X(`.kag`,{},X(`h3`,{},e.ad),...e.m.map(e=>X(`p`,{},e)),e.im?X(`p.im`,{},e.im):null,X(`button`,{type:`button`,onclick:()=>this.kapat()},this.O.G.mob?`Bırak`:`Bırak (E)`))),`belge`,t)}async perde(e,t=2100){let n=X(`#perde`);this.ui.append(n);let r,i=e=>new Promise(t=>{r=t,setTimeout(t,e)});n.onpointerdown=()=>r?.();let a=()=>r?.();addEventListener(`keydown`,a);for(let r of e)n.replaceChildren(X(`p`,{},r)),await i(t);removeEventListener(`keydown`,a),n.classList.add(`g`),setTimeout(()=>n.remove(),900)}},ix=[`Bu hikaye kurgudur.`,`1899. Kara Humma ölüleri ayağa kaldırdı. Telgraflar bir bir sustu.`],ax={0:{ad:`Telgraf · Dusthaven İstasyonu`,m:[`ÇARE VAR. TEKRAR EDİYORUM, ÇARE VAR.`,`San Esperanza ayakta. Doktorlar çalışıyor. Hattın sonuna, 150. kilometreye gelin.`,`Duraklar her 10 kilometrede bir. Işığı yanan kapı dosttur.`,`Gece direklere yaklaşmayın.`],im:`San Esperanza Telgrafhanesi`},10:{ad:`Telgraf · Lonesome Well`,m:[`Direkleri dikenler geçen bahar geldi. Para verdiler, soru sormadık.`,`Başlarındaki adama herkes Mucit diyordu. Gece direkler uğuldamaya başladı, sabah mezarlık boştu.`,`Telleri kesmeye giden üç kişi dönmedi.`],im:`Hat bekçisi`}},Q=(e=0,t=0,n=0)=>new z(e,t,n),ox=new URLSearchParams(location.search),sx=`ben`,$=window.O={ben:sx,ag:null,yer:e1,ters:t1,zeminDunya:E1,isin:i4,hal:`yuk`,secili:0,nis:0,test:ox.has(`test`)},cx=document.querySelector(`#tuval`);$.G=new wb(cx,document.querySelector(`#dok`)),$.ses=new Cb;var lx=$.R=new c_({canvas:cx,antialias:!0,powerPreference:`high-performance`});lx.toneMapping=4,lx.toneMappingExposure=1.02,lx.shadowMap.enabled=!0,lx.shadowMap.type=1,lx.autoClear=!1,lx.info.autoReset=!1;var ux=$.sahne=new gi,dx=$.kam=new hu(75,1,.06,1300);$.dunya=new e3(ux),$.gok=new db(ux,dx),$.efekt=new gb($.dunya,300),$.eller=new T6,$.oy=new c6(dx),$.esyalar=new S6($.dunya),$.canlilar=new fy($.dunya,J),$.efekt.n=300,Object.defineProperty($,"canta",{get:()=>Cx()?.canta||[]});var fx=[{px:.8,golge:0,uz:235,gor:[2,3],isik:1},{px:1.1,golge:1024,gr:34,uz:290,gor:[2,3],isik:2},{px:1.75,golge:2048,gr:50,uz:350,gor:[2,4],isik:3}],px=$.kal={n:1,oto:!0,o:1,L:[],bek:0};function mx(e){let t=fx[px.n=e],n=$.gok;n.gunes.castShadow=t.golge>0,t.golge&&(n.gunes.shadow.mapSize.set(t.golge,t.golge),n.gunes.shadow.map?.dispose(),n.gunes.shadow.map=null,n.golge(t.gr)),n.uz=t.uz,$.dunya.gorus=t.gor,$.dunya.az!==e<2&&($.dunya.az=e<2,$.dunya.P.size&&$.dunya.dogaKur()),n.isik.forEach((e,n)=>{e.visible=n<t.isik}),hx()}function hx(){let e=innerWidth,t=innerHeight,n=Math.min(devicePixelRatio||1,fx[px.n].px)*px.o;lx.setPixelRatio(n),lx.setSize(e,t,!1),dx.aspect=e/t,$.oy.gorus=e/t>1.9?66:74,dx.fov=$.oy.gorus,dx.updateProjectionMatrix(),$.eller.boyut(e/t,$.oy.gorus)}$.kaliteSec=e=>{px.oto=e===`oto`;let t=px.oto?$.G.mob?1:2:+e;px.sec!==e&&(px.sec=e,px.o=1,mx(t))},addEventListener(`resize`,hx),addEventListener(`orientationchange`,()=>setTimeout(hx,250));var gx=e=>e?1/(1+(e.distanceTo($.oy.goz)/9)**1.6):1,_x=(e,t)=>t.clone().applyMatrix4(J[e].M),vx=$.olay=(e,t={})=>{if($.ag?.gorsel(e,t),$.hal!==`oyun`)return;let n=$.tren.V[0].B,r=$.ses,i=t.kim===sx;switch(e){case`kurekle`:r.cal(`kurekle`),i&&$.eller.oynat(`al`,.42);break;case`ocak`:r.cal(`ocak`),i&&!t.m&&$.eller.oynat(`at`,.5);for(let e=0;e<12;e++)$.efekt.at(_x(0,n.ocak).add(Q(0,.05,0)),{v:Q(0,1.2,0),yay:1.1,b0:.035,b1:.01,om:.7,renk:e%2?0xffb347:0xff6a2a,ag:1.5,parlak:1});$.gorevSay=($.gorevSay||0)+1;break;case`dolu`:i&&(r.cal(`hayir`),$.ay.haber(`Dolu, daha almaz`));break;case`bosalt`:r.cal(`bosalt`);break;case`al`:r.cal(`al`);break;case`kol`:r.cal(`kol`,.7);break;case`fren`:r.cal(`fren`,.8);break;case`sandik`:r.cal(`sandik`);break;case`geldi`:r.cal(`can`),$.ay.haber(t.ad+(t.don?` geri döndü`:` trene katıldı`));break;case`gitti`:r.cal(`kapandi`),$.ay.haber(t.ad+` ayrıldı. Aynı kodla dönebilir`,0,4200);break;case`soz`:{let e=$.ag?.A.get(t.kim);r.cal(`mors`,.8),e&&(e.soz=lv[t.n],e.sozT=performance.now()/1e3+5),$.ay.haber((i?`Sen`:$.ag?.adi(t.kim))+`: `+lv[t.n],0,3400);break}case`yatti`:i?p5():(r.canli(`olum`,.5),$.ay.haber($.ag?.adi(t.kim)+` yere düştü, kaldır!`,0,4200));break;case`kalkti`:r.cal(`iyi`),i?($.ay.yaraSil(),$.ay.haber(($.ag?.adi(t.eden)||`Arkadaşın`)+` seni kaldırdı`)):$.ay.haber($.ag?.adi(t.kim)+` ayağa kalktı`);break;case`uyandi`:i?(T5(),$.ay.yaraSil(),$.ay.haber(`Trende uyandın`,`Heyben düştüğün yerde kaldı`,3600)):$.ay.haber($.ag?.adi(t.kim)+` trende uyandı`);break;case`hepsi`:m5();break;case`sal`:!i&&t.p&&r.cal(`savur`,.6*gx(t.p));break;case`ates`:if(!i&&t.p){let e=t.d||Q(0,0,-1),n=t.p.clone().setY(t.p.y+1.4).addScaledVector(e,.9);r.silah(t.s,.15+.85*gx(t.p)),$.efekt.at(n,{b0:.24,b1:.05,om:.07,renk:0xffd070,parlak:1});for(let t=2;t<34;t+=2.4)$.efekt.at(n.clone().addScaledVector(e,t),{v:e.clone().multiplyScalar(40),b0:.026,b1:.01,om:.06,renk:0xffe9a8,parlak:1})}break;case`dustu`:{let e=$.esyalar.M.get(t.e);r.cal(`dustu`,e?gx(e.position.clone().add($.dunya.mer)):1);break}case`kapi`:r.cal(`kapi`,t.giris?.5:1),t.giris?$.kapiN=t.no:($.ay.haber(`Kapı açılıyor`),d5());break;case`kapandi`:r.cal(`kapandi`,.7);break;case`siginak`:r.cal(`can`),$.ay.haber(b4[t.no/10-1],t.no+`. kilometre, kaydedildi`,4200),d5();break;case`kizil`:t.v&&(r.cal(`kizil`),$.ay.haber(`Kızıl Ay`,$.is===`werewolf`?`Gücün ikiye katlandı`:`Bu gece dışarısı tehlikeli`,4200),$.is===`werewolf`&&setTimeout(()=>r.cal(`uluma`),1500));break;case`gece`:t.v?Sx().kizil||$.ay.haber($.is===`werewolf`?`Gece oldu, pençelerin çıktı`:`Gece oldu`):Sx().t>5&&$.ay.haber(`Gün doğdu`),t.v&&$.is===`werewolf`&&!Sx().kizil&&r.cal(`uluma`),$.is===`werewolf`&&($.oy.sars=.5);break;case`trenhasar`:if(r.cal(`sacvur`,t.p?.25+.75*gx(t.p):.8),t.p)for(let e=0;e<5;e++)$.efekt.at(t.p.clone().setY(t.p.y+1),{v:Q(0,1.2,0),yay:2,b0:.045,b1:.02,om:.4,ag:8,renk:e%2?0xffc860:9064758,parlak:e%2});n0.t.value-($.trH??-99)>25&&t.c&&($.ay.haber(`Canavarlar trene vuruyor`),$.trH=n0.t.value);break;case`bozuldu`:r.cal(`bozul`),$.ay.haber(`Tren bozuldu`,`Kabindeki kırmızı alet kutusunda onar`,5200);break;case`calisti`:r.cal(`takildi`),$.ay.haber(`Tren yeniden çalışıyor`);break;case`bozukh`:i&&(r.cal(`hayir`),$.ay.haber(`Tren bozuk, önce onar`));break;case`onardi`:r.cal(`onar`,i?1:.5),t.h&&i&&$.ay.haber(t.y?`Tren onarıldı`:`Hurdayla onardın, tren `+Math.ceil(Sx().tren.can));{let e=_x(0,n.alet);for(let t=0;t<4;t++)$.efekt.at(e,{v:Q(0,1.4,0),yay:1.6,b0:.035,b1:.01,om:.4,ag:7,renk:0xffd070,parlak:1})}break;case`onarsinir`:i&&($.tut=0,r.cal(`hayir`),$.ay.haber(`Elle ancak bu kadar`,`Gerisi hurda demirle ya da atölyede`,3600));break;case`trenuzak`:i&&(r.cal(`hayir`),$.ay.haber(`Tren peronda değil`));break;case`parcatak`:r.cal(`takildi`),$.ay.haber(x0[t.u].ad+` takıldı`,x0[t.u].tr,3600),d5();break;case`engelgor`:r.cal(`can`,.5),$.ay.haber(`Rayda `+S0[t.tip].ad.toLocaleLowerCase(`tr`),t.m+` metre ileride`,4200);break;case`engeldur`:r.cal(`fren`),$.ay.haber(`Yol kapalı`,`İn, `+S0[t.tip].ad.toLocaleLowerCase(`tr`)+` kırılınca yola devam`,4600);break;case`engelcarp`:r.cal(`carpisma`),$.oy.sars=Math.max($.oy.sars,t.z?.7:1.8),t.z||$.ay.haber(`Çarptın, tren hasar aldı`);break;case`engelvur`:case`engelkirik`:{let n=e===`engelkirik`,a=t.tip===`kaya`;r.cal(a?`sacvur`:`odunkir`,n?1:.8*gx(t.p));for(let e=0;e<(n?26:5);e++)$.efekt.at(t.p,{v:Q(0,n?4:1.6,0),yay:n?4.4:1.8,sac:n?.9:.3,b0:n?.22:.07,b1:.05,om:n?1.3:.6,ag:10,renk:a?[9277332,6974578][e%2]:[0x9a6b42,8014380,0xb98a5a][e%3]});n&&i&&!(Sx().tren.v>2)&&$.ay.haber(`Yol açıldı`);break}case`kizdi`:i&&(r.cal(`bozul`,.4),$.ay.haber(`Namlu kızdı, soğumasını bekle`));break;case`patladi`:{let e=gx(t.p.clone().multiplyScalar(1)),n=t.p.distanceTo($.oy.goz);r.cal(`patla`,W(.15+e*1.2)),$.oy.sars=Math.max($.oy.sars,2*W(1.3-n/26)),$.flas={p:t.p.clone().setY(t.p.y+1.5),t:.45,om:.45};for(let e=0;e<26;e++)$.efekt.at(t.p,{v:Q(0,4.5,0),yay:7,b0:.5,b1:.1,om:.6,renk:[0xffe08a,0xff9a3c,0xff5a2a][e%3],parlak:1,sur:2});for(let e=0;e<30;e++)$.efekt.at(t.p,{v:Q(0,3.4,0),yay:3.8,sac:.6,b0:.5,b1:1.9,om:2.2,renk:[4868686,6971996,3487034][e%3],ag:-.4,sur:1.5});break}case`alan`:($.alanG??=[]).push({t:t.t,p:t.p.clone(),s:t.s,om:t.s,r:t.r}),r.cal(t.t?`tis`:`alevlen`,gx(t.p));break;case`attim`:i||r.cal(`savur`,.6*gx(t.p));break;case`yarasa`:r.cal(`yarasa`,gx(t.p));for(let e=0;e<14;e++)$.efekt.at(t.p.clone().setY(t.p.y+1.2),{v:Q(0,1.4,0),yay:3.4,sac:.3,b0:.14,b1:.05,om:.7,renk:1906208,sur:1});break;case`atlilar`:r.cal(`boru`),r.canli(`kisne`,.5),$.ay.haber(`Atlı haydutlar!`,t.n+` kişi trene yetişiyor`,3800);break;case`suru`:r.cal(`uluma`),$.ay.haber(`Büyük sürü geliyor`,t.n+` canavar`,3800);break;case`bosFren`:$.ay.haber(`Trende kimse yok, fren tuttu`);break;case`hirla`:{let e=gx(t.p)*(t.az?.6:1);t.tip===`kurt`?r.cal(`uluma`,e*.8):t.tip===`vampir`?r.cal(`tis`,e):(t.tip===`elektrikli`&&r.cal(`kivilcim`,e),r.canli(t.tip===`haydut`||t.tip===`atli`?`hey`:t.tip===`iri`?`iri`:`hirla`,e));break}case`kisne`:r.canli(`kisne`,gx(t.p));break;case`saldir`:r.canli(`saldir`,gx(t.p));break;case`tekme`:r.cal(`vurus`,1);break;case`vurus`:{let e=t.p,n=t.tip===`tek`,a=t.tip===`ozel`;if(e)for(let r=0;r<(t.k?13:8);r++)$.efekt.at(e,{v:Q(0,1.4,0),yay:2.3,b0:.055,b1:.025,om:.55,ag:9,renk:n?[0xff9ad0,0x9ad0ff,0xffffff][r%3]:a?0xffa030:r%3?7218720:4872748,parlak:n||a?1:0});i&&($.ay.isabet(t.oldu?2:+!!t.k),r.cal(t.k?`kafa`:`et`,1));break}case`oldurdu`:r.canli(sv[t.tip].insan?`olum`:`kisne`,gx(t.p)),i&&t.tip===`tek`?$.ay.haber(`Tek boynuzlu at düştü`,`Trene taşı, sığınakta 200$ eder`,3600):i&&t.tip===`ozel`?$.ay.haber(uv[t0(Sx().tren.s)]+` düştü`,`Trene taşı, sığınakta 100$ eder`,3600):i&&t.tip===`banker`&&$.ay.haber(`Banka görevlisi öldü`,`Üstünden bir kâğıt düştü`,3200);break;case`carpti`:r.cal(`vurus`,gx(t.p)),$.oy.sars=Math.max($.oy.sars,.3*gx(t.p));for(let e=0;e<12;e++)$.efekt.at(t.p.clone().setY(t.p.y+1),{v:Q(0,2.4,0),yay:3,b0:.07,b1:.03,om:.8,ag:9,renk:e%2?7218720:4872748});break;case`haydutates`:{r.silah(`tabanca`,gx(t.p)*.8+.1);let e=t.h.clone().sub(t.p),n=e.length();e.normalize(),t.is||t.h.add(Q(Math.random()-.5,Math.random()*.6,Math.random()-.5).multiplyScalar(1.6)),$.efekt.at(t.p.clone().addScaledVector(e,.7),{b0:.22,b1:.05,om:.07,renk:0xffd070,parlak:1});for(let r=2;r<n;r+=1.6)$.efekt.at(t.p.clone().addScaledVector(e,r),{v:e.clone().multiplyScalar(26),b0:.03,b1:.01,om:.07,renk:0xffe9a8,parlak:1});break}case`hasar`:i&&($.oy.can=Cx().can,t.tur===`zehir`?(r.cal(`tis`,.25),$.ay.yara(t.n,`zehir`)):($.oy.sars=Math.min(1.4,.5+t.n*.03),r.cal(`aci`),t.tur===`sok`&&r.cal(`carpil`),$.ay.yara(t.n,t.tur),$[`h_`+t.tur]||t.tur!==`sok`&&t.tur!==`emer`||($[`h_`+t.tur]=1,$.ay.haber(t.tur===`sok`?`Çarpıldın, biraz yavaşsın`:`Vampir kanını emdi`))));break;case`oldu`:i&&f5();break;case`iyiles`:r.cal(`iyi`),i&&$.ay.haber(`Canın doldu: `+Math.ceil(Cx().can));break;case`cepte`:i&&(r.cal(`al`),$.ay.haber(t.y),$.eller.oynat(`uzan`,.3));break;case`doldu`:i&&(r.cal(`hayir`),$.ay.haber(t.heybe?`Heybe doldu, elinde taşı`:`Yer yok`));break;case`arandi`:r.cal(`cekmece`),i&&$.ay.haber(t.L.map(e=>e||`Çanta dolu`).join(`, `)),t.L[0]?.endsWith?.(`$`)&&r.cal(`para`,.7);break;case`kagit`:r.cal(`kagit`),i&&$.ay.haber(`Kasa şifresi: `+t.kod,o4[t.no]+` bankası`,4200);break;case`alarm`:r.cal(`alarm`,1),$.ay.haber(`Yanlış şifre! Zil zombileri çağırdı`);break;case`kasaacildi`:r.cal(`kasa`),r.cal(`para`),$.ay.haber(`Kasa açıldı`,`+`+t.n+`$ ve külçeler`,3600);for(let e=0;e<22;e++)$.efekt.at(t.p.clone().setY(t.p.y+.9),{v:Q(0,1.7,0),yay:1.6,b0:.05,b1:.02,om:1.1,ag:3,renk:0xffd45a,parlak:1});break;case`satti`:r.cal(`para`),$.ay.haber(`+`+t.t+`$`,t.L.length>1?t.L.length+` parça satıldı`:E0[t.L[0]].ad+` satıldı`,2600),d5();break;case`satyok`:i&&(r.cal(`hayir`),$.ay.haber(`Satacak bir şeyin yok`));break;case`aldi`:r.cal(`para`,.8),$.ay.haber(t.y),d5();break;case`durdu`:t.s<14980?r.cal(`fren`):$.varis||$.ay.pen?$.ay.haber(`Köprü kalkık. Ray burada bitiyor.`,0,5e3):($.varis=1,$.sur&&$.surBirak(),$.ses.cal(`kagit`),$.G.sifirla(),$.okuyor=1,$.ay.belge({ad:`San Esperanza`,m:[`150 kilometreyi geçtin. Çöl, bozkır, kar, bataklık ve yanık topraklar arkanda kaldı.`,`Şehrin köprüsü kalkık, ray burada bitiyor. Köprünün ardında ne olduğu sonraki güncellemede.`],im:`Varışta kasa: `+Sx().para+`$`},()=>{$.okuyor=0,$.ses.cal(`kagit`,.7)}))}},yx=[],bx=0;$.sim=new t6((e,t={})=>{$.ag?.host&&$.ag.yay(e,t),vx(e,t)}),$.dunya.yeniParca=(e,t)=>{$.hal===`oyun`&&!$.sim.konuk&&$.sim.parca(e,t)},$.sim.direkler=()=>{yx.length=0;for(let e of $.dunya.P.values())for(let t of e.direk||[])t.kiv&&yx.push(t);return yx},$.sim.kasalar=()=>$.dunya.etk.filter(e=>e.tip===`kasa`),$.benSec=e=>{sx=$.ben=e};var xx=$.istek=(e,t)=>$.ag&&!$.ag.host?$.ag.istek(e,t):$.sim.istek(sx,e,t),Sx=()=>$.sim.S,Cx=()=>$.sim.kisi(sx),wx=Q();function Tx(e){let t=Cx(),n=Sx().esya.get(t.tasi);if(!n)return;let r=E0[n.tip],i=$.oy.o,a=$.oy.goz,o=Q(0,0,-1).applyQuaternion(dx.quaternion);e||(o.y=Math.max(o.y,-.6),o.normalize());let s=e?.8:1.15+r.r*.5,c=Q();for(;s>.2&&(c.copy(a).addScaledVector(o,s),a4(a,c.clone().addScaledVector(o,r.r+.3)));s-=.15);let l=c.setY(c.y-r.h*.7),u=g2(i.f,l),d=E2(i.f,u);u.y<d+.02&&(u.y=d+.02);let f=e?o.clone().multiplyScalar(6.4).setY(o.y*6.4+1.6):Q();i.f>=0&&f.transformDirection(J[i.f].Mi).multiplyScalar(e?6.6:0),f.x+=i.v.x*.8,f.z+=i.v.z*.8,xx(`birak`,{f:i.f,p:u,v:f,yaw:i.yaw})&&($.ses.cal(e?`savur`:`al`,.6),$.eller.oynat(`uzan`,.3))}$.yuva=e=>{$.hal!==`oyun`||Cx().tasi||($.secili!==e&&($.dolT=0,$.iyT=0,$.nisT=0,$.vurT=Math.max($.vurT||0,.22)),$.secili=e,$.ses.cal(`tik`,.6))},$.belge=e=>{$.ses.cal(`kagit`),$.ses.cal(`mors`),$.G.sifirla(),$.okuyor=1,$.ay.belge(ax[e],()=>{$.okuyor=0,$.okudu=e,$.ses.cal(`kagit`,.7)})},$.surBirak=()=>{$.sur&&($.sur=0,xx(`duduk`,{v:0}),xx(`sur`,{v:0}),Sx().tren.gaz===0&&($.frenBas=0))};var Ex=()=>{$.ag&&xx(`sal`,{})},e5=Q(),t5=Q(),n5=Q(),r5=Q(),i5=Q();function a5(e,t,n,r){let i=null;for(let a of Sx().canli.values())if(!(a.hal===`ol`||!a.w||Math.hypot(a.w.x-e.x,a.w.z-e.z)>n+2))for(let[o,s,c,l,u]of $.canlilar.govdeler(a)){r5.set(o-e.x,s-e.y,c-e.z);let d=r5.dot(t),f=l+r;if(d<0||d>n||i&&d>i.u)continue;let p=r5.lengthSq()-d*d;p<f*f&&(i={m:a,kafa:u,u:Math.max(.05,d-Math.sqrt(f*f-p)*.7)})}return i&&(i.p=e.clone().addScaledVector(t,i.u)),i}function o5(e,t){$.yakin={ad:e,t}}function s5(e){let t=ev[e],n=t5.copy($.oy.goz).clone();if(!xx(`ates`,{s:e,d:Q(0,0,-1).applyQuaternion(dx.quaternion)})){if(e===`kule`){$.vurT=.2;return}$.ses.cal(`bosclik`),$.vurT=.25,l5(e);return}$.ses.silah(e,1),$.eller.oynat(`ates`,e===`tabanca`?.24:t.oto?.09:.5),$.vurT=t.ara;let r=t.sac*(1-$.nis*(t.durbun?.97:.55))*(1+W($.oy.hizi/7)*.8),i=new Map,a=e===`kule`?$.tren.namlu.localToWorld(Q(0,0,-1.9)).add($.dunya.mer):Q(.16*(1-$.nis),-.1,-.95).applyQuaternion(dx.quaternion).add(n);e===`kule`&&$.efekt.at(a,{b0:.3,b1:.08,om:.06,renk:0xffd070,parlak:1});for(let a=0;a<(t.tane||1);a++){n5.set((Math.random()+Math.random()-1)*r,(Math.random()+Math.random()-1)*r,-1).normalize().applyQuaternion(dx.quaternion);let o=a5(n,n5,t.menzil,($.G.mob?.15:.03)+(t.tane?.05:0)),s=n.clone().addScaledVector(n5,o?o.u:Math.min(t.menzil,90)),c=i4(e===`kule`?e5.copy(n).addScaledVector(n5,2.4):n,s);if(o&&c<0){let e=i.get(o.m.id)||{t:0,k:0,p:o.p};e.t++,e.k+=o.kafa,i.set(o.m.id,e)}else c5(n,n5,c,t);if(a<3)for(let e=3;e<Math.min(o?o.u:40,40);e+=5)$.efekt.at(n.clone().addScaledVector(n5,e).add(Q(0,-.05,0)),{v:n5.clone().multiplyScalar(40),b0:.022,b1:.01,om:.05,renk:0xffe9a8,parlak:1})}for(let[t,n]of i)xx(`vur`,{id:t,s:e,t:n.t,k:n.k>0,kt:n.k/n.t,p:n.p});$.oy.pitch=Math.min(1.5,$.oy.pitch+t.tepme*(1-$.nis*.35)),$.oy.o.yaw+=(Math.random()-.5)*t.tepme*.5,$.oy.sars=Math.max($.oy.sars,t.tepme*6);for(let e=0;e<(t.oto?1:3);e++)$.efekt.at(a,{v:n5.clone().multiplyScalar(1.4).add(Q(0,.5,0)),yay:.4,b0:.05,b1:.22,om:.6,renk:0xc9c6bd,ag:-.3,sur:2})}function c5(e,t,n,r){let i=n;if(i<0){i=0;for(let n=1.5;n<Math.min(r.menzil,60);n+=1.5)if(i5.copy(e).addScaledVector(t,n),i5.y<E1(i5.x,i5.z)){i=n;break}if(!i)return}i5.copy(e).addScaledVector(t,i-.05);for(let e=0;e<4;e++)$.efekt.at(i5,{v:t.clone().multiplyScalar(-1).add(Q(0,.9,0)),yay:1.1,b0:.035,b1:.1,om:.5,renk:n<0?0xcfa878:0x9a6a3f,ag:3,sur:2})}function l5(e){let t=Cx(),n=ev[e];$.dolT>0||!(t.sarj[e]<n.sarjor)||(t.mermi[tv(e)]>0?($.dolS=$.dolT=n.dolum*(hv[$.is].dolum||1),$.ses.dolum($.dolS)):$.ay.haber(`Mermin bitti`))}$.kasa=e=>{$.G.sifirla(),$.G.coz(),$.ay.tuslar(o4[e.no]+` bankası`,Sx().kod[e.no],t=>{xx(`kasa`,{no:e.no,kod:t,p:e.cik,dis:e.dis}),$.devam()})},$.sozAc=e=>{$.hal===`oyun`&&$.ag&&$.ay.sozPen(e??!$.ay.sozA)},$.sozDe=e=>{xx(`soz`,{n:e}),$.ay.sozPen(0)},$.atolye=()=>{$.sigIc&&($[`at`+$.sigIc]=1),$.G.sifirla(),$.G.coz(),$.ay.atolye()},$.kulBirak=()=>{$.kul&&($.kul=0,$.nis=0,$.oy.zum=1,xx(`kule`,{v:0}))},$.dukkan=()=>{$.G.sifirla(),$.G.coz(),$.ay.dukkan()};var u5=e=>e?`sonray-kayit-oda`:`sonray-kayit`;function d5(){if(!($.hal!==`oyun`||$.sim.konuk||!Sx().sonSiginak||!$.ag&&Cx().can<=0||$.oldu)){$.kayit=$.sim.kayit();try{localStorage.setItem(u5($.ag),JSON.stringify($.kayit))}catch{}}}$.kayitOku=e=>{try{let t=JSON.parse(localStorage.getItem(u5(e))||`null`);return t&&t.kisi?.ben?t:null}catch{return null}};function f5(){$.surBirak(),$.kulBirak(),$.tut=$.atB=0,$.oy.can=0,$.giris=1,$.oldu=1,$.G.sifirla(),$.ses.cal(`dustum`);let e=$.kayit;$.ay.olum(e?b4[e.n/10-1]+` sığınağında uyanacaksın`:`Dusthaven’dan yeniden`,e?`Oradan sonra topladıkların kayboldu`:`İlk sığınağa varınca oyun kaydedilir`),$.olT=setTimeout(()=>$.basla(e?e.tohum:Sx().tohum,e,1),$.test?10:3400)}function p5(){$.surBirak(),$.kulBirak(),$.tut=$.atB=0,$.ipte=0,$.nisT=$.dolT=$.iyT=0,$.kal=0,[`dukkan`,`kasa`,`atolye`].includes($.ay.pen?.ad)&&$.devam(),$.G.sifirla(),$.ses.cal(`dustum`)}function m5(){$.surBirak(),$.kulBirak(),$.oldu=1,$.giris=1,$.G.sifirla();let e=$.ag.host?$.kayit?.n:$.ag.n;if($.ay.olum(e?b4[e/10-1]+` sığınağında uyanacaksınız`:`Dusthaven’dan yeniden`,e?`Oradan sonra topladıklarınız kayboldu`:`İlk sığınağa varınca oyun kaydedilir`,`Herkes düştü`),$.ag.host){let e=$.kayit;$.olT=setTimeout(()=>$.basla(e?e.tohum:Sx().tohum,e,1),$.test?60:cv.hepsi*1e3)}}var h5=()=>{for(let e of Sx().esya.values())if(e.f>=0&&!e.kim&&E0[e.tip].deger>9)return 1;return 0},g5=()=>!!ev[$.canta[$.secili]]?.durbun&&$.nis>.82&&!$.kul&&!$.sur&&!Cx().tasi;$.ses.cuf=()=>function(e){let t=Sx()?.tren;if(!t)return;let n=_x(0,$.tren.V[0].B.baca),r=J[0].v,i=Math.abs(t.gaz);for(let e=0;e<2;e++)$.efekt.at(n,{v:Q(r.x*.72,2.6+i*2.6,r.z*.72),yay:.45,sac:.12,b0:.4,b1:1.15+i*.8,om:2.1+i,renk:[5527132,6974578,4474444,8750730][Math.random()*4|0],ag:-.35,sur:.75});$.gok.gece>.4&&Math.random()<.5&&$.efekt.at(n,{v:Q(r.x*.7,3.4,r.z*.7),yay:.9,b0:.06,b1:.02,om:1.3,renk:0xff9a3c,parlak:1,sur:.6})}(1);var _5=0,v5=performance.now(),y5=0,b5=null;function x5(e){let t=$.hal===`oyun`&&!$.ag&&$.ay.pen&&$.ay.pen.ad!==`belge`,n=$.hal===`oyun`&&$.ag;n0.t.value+=e,t||($.hal===`oyun`&&(b5=function(e){let t=$.G,n=Sx(),r=n.tren,i=Cx(),a=$.serbest=!$.ay.pen&&!$.giris&&i.can>0;if(i.trende=$.oy.o.f>=0||$.sur?1:0,$.vurT=Math.max(0,($.vurT||0)-e),$.okuyor&&(t.yeni(`kul`)||t.yeni(`ates`)||t.yeni(`menu`)))return $.ay.kapat(),null;if($.ag){if(t.yeni(`soz`)&&$.sozAc(),$.ay.sozA)for(let e=0;e<lv.length;e++)t.yeni(`y`+(e+1))&&(t.bas.delete(`y`+(e+1)),$.sozDe(e));$.sur&&r.surucu!==sx&&($.sur=0,$.ay.haber(`Kol elinden alındı`))}if(!a)return $.kal=$.tut=0,$.atB=0,$.kul&&$.kulBirak(),null;let o=null;if($.kul)return r.kule!==sx||!r.parca.kule||t.yeni(`kul`)||t.yeni(`tasi`)||t.yeni(`zip`)?($.kulBirak(),null):($.nis=G($.nis,!$.G.mob&&t.var(`nisan`)?1:0,1-Math.exp(-e*13)),$.oy.zum=G(1,.6,$.nis),t.var(`ates`)&&$.vurT<=0&&!r.kizdi&&s5(`kule`),{id:`kule`});if($.sur){let n=t.yon().y,i=r.gaz;if(Math.abs(n)>.15){if(!($.gazKil&&Math.sign(n)===$.gazKil)){let t=i+n*e*.85;(i>0&&t<=0||i<0&&t>=0)&&(t=0,$.gazKil=Math.sign(n),$.ses.cal(`kol`,.5)),xx(`gaz`,{v:t})}}else $.gazKil=0;return t.var(`zip`)?$.frenBas||($.frenBas=1,xx(`fren`,{v:1,kes:1})):$.frenBas&&($.frenBas=0,Math.abs(r.v)>.3&&xx(`fren`,{v:0})),t.var(`ates`)!==!!r.duduk&&xx(`duduk`,{v:t.var(`ates`)}),(t.yeni(`kul`)||t.yeni(`tasi`))&&$.surBirak(),{id:`sur`}}$.ipte&&!t.var(`kul`)&&($.ipte=0,xx(`duduk`,{v:0})),o=function(){let e=Sx(),t=e.tren,n=Cx(),r=n.tasi&&e.esya.get(n.tasi),i=$.oy.goz,a=Q(0,0,-1).applyQuaternion(dx.quaternion),o=[],s=$.tren.V[0],c=$.tren.V[1],l=$.G.mob,u=(e,t,n,r,s,c={})=>{let u=t.clone().sub(i),d=u.length();if(d>w0.erisim+(c.uz||0))return;let f=u.dot(a);if(f<.05)return;let p=Math.sqrt(Math.max(0,d*d-f*f))/n;p>(l?1.7:1.25)||o.push({id:e,p:t,yazi:r,e:s,sk:p+d*.1-(c.on||0),...c})};if(Math.abs(J[0].x-i.x)+Math.abs(J[0].z-i.z)<24){let e=r?E0[r.tip].komur:0,i=r?E0[r.tip].yakit:0,a=_x(0,s.B.ocak),o=_x(1,c.B.al);e?(u(`ocak`,a,.62,`Ocağa boşalt`,()=>xx(`bosalt`,{yer:`ocak`})),u(`komur`,o,.95,`Vagona boşalt`,()=>xx(`bosalt`,{yer:`vagon`}),{uz:.5})):i&&u(`ocak`,a,.62,`Ocakta yak`,()=>xx(`bosalt`,{yer:`ocak`})),t.can<$.sim.canMax-.5&&(!r||E0[r.tip].onar)&&u(`onar`,_x(0,s.B.alet),.6,r?`Treni hurdayla onar`:`Basılı tut, treni onar`,()=>{r?xx(`onar`):$.tut={id:`onar`,t:0}},{uz:.3}),r||(n.kurek&&u(`ocak`,a,.65,`Ocağa at`,()=>xx(`ocak`)),n.kurek?u(`komur`,o,.8,`Kömürü geri bırak`,()=>xx(`kurekBosalt`),{uz:.4,on:-.3}):u(`komur`,o,.95,t.komur>=1?`Kürekle kömür al`:`Kömür kalmadı`,()=>{$.canta[$.secili]!==`kurek`&&$.yuva($.canta.indexOf(`kurek`)),xx(`kurekle`)},{uz:.4}),u(`gaz`,_x(0,Q(0,.42,.1).add(s.B.gaz)),.3,t.surucu&&t.surucu!==sx?`Kolu `+($.ag?.adi(t.surucu)||`biri`)+` tutuyor`:`Gaz kolunu tut`,()=>{xx(`sur`,{v:1})&&($.sur=1,$.ses.cal(`kol`))}),u(`fren`,_x(0,Q(0,.38,-.05).add(s.B.frenK)),.24,t.fren?`Freni bırak`:`Freni çek`,()=>xx(`fren`,{v:!t.fren,kes:1})),u(`ip`,_x(0,Q(0,0,0).add(s.B.ip)),.24,`Düdük`,()=>{$.ipte=1,xx(`duduk`,{v:1})}))}!r&&Math.abs(J[2].x-i.x)+Math.abs(J[2].z-i.z)<14&&(t.parca.saglik&&n.can<w0.can&&u(`ilac`,_x(2,Q(-1.32,2.75,4.6)),.5,t.dolap>0?`İlaç dolabı, `+t.dolap+` kez kaldı`:`İlaç bitti, sığınakta dolar`,()=>xx(`dolap`)),t.parca.kule&&!t.kule&&u(`kule`,_x(2,Q(0,4.75,0)),.75,`Makineli kuleye geç`,()=>{xx(`kule`,{v:1})&&($.kul=1,$.ses.cal(`kol`))},{uz:.8}));for(let t of $.dunya.etk)if(!(t.p.distanceToSquared(i)>30)&&!(r&&t.tip!==`telgraf`&&t.tip!==`satis`)){if(t.tip===`engel`)e.engel[t.no]!==0&&u(t.id,wx.copy(t.p).setY(W(i.y-.5,t.p.y,t.p.y+1)),1.5,`Basılı tut, kır: `+S0[t.et].ad,()=>{$.tut={id:t.id,no:t.no,t:0}},{uz:1.6});else if(t.tip===`atolye`)u(t.id,t.p,1.2,`Atölye: onar, parça tak`,()=>$.atolye(),{uz:1.2});else if(t.tip===`dolap`)e.arandi[t.no]||u(t.id,t.p,.5,t.tur===`sandik`?`Sandığı aç`:`Çekmeceyi ara`,()=>xx(`ara`,{id:t.no,no:t.no,p:t.cik}),{uz:.2,duv:1,mn:.55});else if(t.tip===`kasa`)e.kasaAcik[t.no]||u(t.id,t.p,.6,`Kasanın şifresini gir`,()=>$.kasa(t),{duv:1,mn:.9});else if(t.tip===`satis`){let i=r?E0[r.tip].deger||0:n.heybe.reduce((e,t)=>e+(E0[t].deger||0),0)+[...e.esya.values()].reduce((e,n)=>e+(!n.kim&&n.f<0&&n.p.distanceTo(t.p)<3.4&&E0[n.tip].deger||0),0);u(t.id,t.p,1.3,i?(r?E0[r.tip].ad+` sat, `:`Hepsini sat, `)+i+`$`:`Satacak eşya getir`,()=>xx(`sat`,{p:t.p}),{uz:1.2})}else t.tip===`dukkan`?u(t.id,t.p,1.1,`Alışveriş yap`,()=>$.dukkan(),{uz:1.2}):(t.tip===`telgraf`&&ax[t.s/100]&&u(t.id,t.p,.55,`Telgrafı oku`,()=>$.belge(t.s/100),{duv:1}),t.tip===`sandik`&&!e.sandik[t.s]&&u(t.id,t.p,.95,`Kömür sandığını aç`,()=>{let e=[...$.dunya.P.values()].find(e=>e.durak===t.s);xx(`sandik`,{s:t.s,yer:e.sandikYer})}),t.tip===`kapikol`&&!(e.kapi[`cikis`+t.s/100]>0)&&u(t.id,t.p,.7,`Çıkış kapısını aç`,()=>xx(`kapi`,{no:t.s/100})))}if(!r)for(let t of e.esya.values()){if(t.kim)continue;let e=h2(t.f,t.p);if(e.distanceToSquared(i)>14)continue;let n=E0[t.tip];e.y+=n.h/2;let r=n.cep||n.mermi||n.iyi||n.silah||n.oku;u(`e`+t.id,e,Math.max(.2,n.r)+.12,(t.tip===`les_ozel`?uv[+t.gor?.[1]||0]:n.ad)+(n.deger>9?`, `+n.deger+`$`:``),()=>xx(r?`cep`:`al`,{id:t.id}),{esya:1,cep:r,id2:t.id,duv:1})}for(let t of e.oyn||[])t.hal===`ol`&&u(`kaldir`,Q(t.w.x,t.w.y+.3,t.w.z),.95,`Basılı tut, kaldır: `+$.ag.adi(t.kid),()=>{$.kal={id:t.kid,t:0}},{uz:.8,on:2});o.sort((e,t)=>e.sk-t.sk);for(let e of o){if(!e.duv)return e;let t=e.mn?wx.copy(e.p).sub(i):null;if(!a4(i,t?t.multiplyScalar(Math.max(.1,1-e.mn/t.length())).add(i):e.p))return e}return null}();for(let e=0;e<6;e++)t.yeni(`y`+(e+1))&&$.yuva(e);if(t.tek&&!i.tasi&&$.yuva((($.secili+t.tek)%6+6)%6),$.kal){let r=n.kisi[$.kal.id];return!t.var(`kul`)||!(r?.yat>0)||!r.w||r.w.distanceTo($.oy.dunyaYer)>4?$.kal=0:($.kal.t+=e,$.kalS=cv.kaldir*(hv[$.is].sifa?.5:1),$.kal.t>=$.kalS&&(xx(`kaldir`,{kim:$.kal.id}),$.kal=0,$.eller.oynat(`uzan`,.4))),o}if($.tut){if(!t.var(`kul`)||o?.id!==$.tut.id)$.tut=0;else return $.tut.t+=e,$.tut.t>=.5?($.tut.t=0,$.tut.id===`onar`?xx(`onar`):(xx(`engelkir`,{no:$.tut.no}),$.eller.oynat(`vur`,.45))):$.tut.id===`onar`&&$.tut.t-e<=0&&$.eller.oynat(`uzan`,.4),o}if(function(e,t,n){let r=$.canta[$.secili],i=ev[r],a=!t.tasi&&!$.sur&&i?.sarjor;$.yakin&&($.yakin.t-=n)<=0&&(function(e){let t=ev[e],n=$.oy.goz;n5.set(0,0,-1).applyQuaternion(dx.quaternion);let r=null;for(let e of Sx().canli.values())if(e.hal!==`ol`&&e.w)for(let[i,a,o,s,c]of $.canlilar.govdeler(e)){r5.set(i-n.x,a-n.y,o-n.z);let c=r5.length()-s;if(c>t.menzil)continue;let l=r5.normalize().dot(n5);if(l<.72)continue;let u=c-l*2;(!r||u<r.sk)&&(r={m:e,sk:u,p:i5.set(i,a,o).clone(),kafa:0})}if(r)i4(n,r.p)<0&&(xx(`vur`,{id:r.m.id,s:e,p:r.p}),$.oy.sars=Math.max($.oy.sars,.25));else for(let e of $.dunya.etk)if(e.tip===`engel`&&Sx().engel[e.no]!==0&&Math.hypot(e.p.x-n.x,e.p.z-n.z)<t.menzil+1.2&&r5.set(e.p.x-n.x,0,e.p.z-n.z).normalize().dot(n5)>.5){xx(`engelkir`,{no:e.no}),$.oy.sars=Math.max($.oy.sars,.25);break}}($.yakin.ad),$.yakin=0),a||($.nisT=0,$.dolT=0),$.G.mob&&e.yeni(`nisan`)&&($.nisT=!$.nisT);let o=a&&!($.dolT>0)&&($.G.mob?$.nisT:e.var(`nisan`));if($.nis=G($.nis,+!!o,1-Math.exp(-n*13)),$.oy.zum=a?G(1,i.zum,$.nis):1,a)$.dolT>0?($.dolT-=n,$.dolT<=0&&($.dolT=0,xx(`sarj`,{s:r}))):(e.yeni(`sarj`)&&l5(r),(i.oto&&t.sarj[r]>0?e.var(`ates`):e.yeni(`ates`))&&$.vurT<=0?s5(r):!t.sarj[r]&&t.mermi[tv(r)]>0&&$.vurT<=0&&l5(r));else if(!t.tasi&&nv[r]){$.iyT=0,e.yeni(`ates`)&&$.vurT<=0&&($.atB=.001),$.atB&&($.atB+=n,!e.var(`ates`)&&$.atB>.16&&($.atB=0,function(e,t){let n=$.oy.goz,r=Q(0,0,-1).applyQuaternion(dx.quaternion),i=$.oy.o,a=r.clone().multiplyScalar(nv[e].hiz);a.y+=2.6,i.f>=0?a.add(J[i.f].v):(a.x+=i.v.x,a.z+=i.v.z);let o=n.clone().addScaledVector(r,.7);a4(n,o)&&(o=n.clone()),o.y-=.1,xx(`at`,{t:e,p:o,v:a})&&($.eller.oynat(`firlat`,.32),$.ses.cal(`savur`),e===`dinamit`&&$.ses.cal(`fitil`),$.vurT=.75)}(r,t)));return}else!t.tasi&&iv[r]?$.iyT>0?($.iyT-=n,$.iyT<=0&&($.iyT=0,xx(`iyiles`,{t:r}))):e.yeni(`ates`)&&(t.can>=w0.can?$.ay.haber(`Canın zaten dolu`):($.iyT=iv.sure,$.ses.cal(r===`tonik`?`ic`:`sar`))):$.iyT=0;$.atB=0}(t,i,e),i.tasi)return t.yeni(`kul`)&&o?o.e():t.yeni(`tasi`)?Tx(0):t.yeni(`ates`)&&Tx(1),o;if(t.yeni(`kul`)&&o)o.e(),o.id!==`komur`&&o.id!==`ocak`&&!o.esya&&$.eller.oynat(`uzan`,.32);else if(t.yeni(`tasi`)&&o?.esya)xx(`al`,{id:o.id2});else if((t.yeni(`tasi`)&&!o||t.yeni(`heybe`))&&i.heybe.length)xx(`cikar`);else if(ev[$.canta[$.secili]]?.sarjor||iv[$.canta[$.secili]]||nv[$.canta[$.secili]])return o;else if(t.yeni(`ates`)&&$.vurT<=0){if(o&&(o.id===`ocak`||o.id===`komur`&&!i.kurek)&&$.canta[$.secili]===`kurek`)o.e(),$.vurT=.4;else if($.canta[$.secili]===`kurek`&&!i.kurek)$.eller.oynat(`vur`,.5),$.ses.cal(`savur`),Ex(),$.vurT=ev.kurek.ara,o5(`kurek`,.15);else if($.canta[$.secili]!==`kurek`&&ev[$.canta[$.secili]]?.yk){let e=$.canta[$.secili],t=ev[e];$.eller.oynat(`vur`,Math.min(.5,t.ara+.06)),$.ses.cal(`savur`,e===`bicak`?.7:1),Ex(),$.vurT=t.ara,o5(e,Math.min(.15,t.ara*.4))}else $.canta[$.secili]!==`kurek`&&($.eller.oynat(`pence`,$.kurt?.32:.42),$.ses.cal(`savur`,$.kurt?1:.6),Ex(),$.vurT=$.kurt?ev.pence.ara:ev.bos.ara,o5($.kurt?`pence`:`bos`,.1))}return o}(e)),n&&!n.host?n.adim(e):(n&&n.once(e),$.sim.adim(e)));let r=$.G,i=Sx(),a=i.tren;if($.tren.guncelle(a,e,n0.t.value),$.sim.trenBoy=$.tren.boy,$.dunya.kapiGoster(i),$.dunya.engelGoster(i),n?(n.sonra(e),$.oy.yat=Cx().can<=0):$.oy.yat=0,$.hal===`oyun`){if($.oy.o.f>=J.length&&T5(),!t){if($.kul){let t=$.oy.o.yaw-($.oy.o.f===2?0:J[2].yaw);$.oy.guncelle(e,r,$.serbest,Q(Math.sin(t)*1.02*Math.cos($.oy.pitch),3.95-Math.sin($.oy.pitch)*1.02,Math.cos(t)*1.02*Math.cos($.oy.pitch)),2)}else $.oy.guncelle(e,r,$.serbest,$.sur?$.tren.V[0].B.surucu:null);$.oy.o.p.y<-300&&$.oy.o.f<0&&T5();let t=Cx();if(t.w=(t.w||Q()).copy($.oy.dunyaYer),t.f=$.sur?0:$.oy.o.f,a.parca.kule){let e=a.kule&&a.kule!==sx?$.ag?.A.get(a.kule):0;$.kul?$.tren.kuleBak($.oy.o.yaw,$.oy.pitch):e&&$.tren.kuleBak(e.yaw,e.pi)}if(a.parca.kapi){let t=[];for(let e in i.kisi){let n=i.kisi[e];n.w&&n.can>0&&t.push(n.w)}$.tren.kapiOynat(t,e)}t.p=$.oy.o.p,t.hizi=$.oy.hizi,t.sr=t1(t.w.x,t.w.z).s}}else(function(){let e=n0.t.value,t=h2(2,Q(-.35,5.35,1.2));dx.position.copy(t),$.oy.goz.copy(t),dx.quaternion.setFromRotationMatrix(J[2].M).multiply(new ln().setFromEuler(new mr(-.075+Math.sin(e*.7)*.004,.16+Math.sin(e*.13)*.05,0,`YXZ`)))})(e);let o=$.hal===`oyun`?$.oy.goz:dx.position;$.dunya.merkez(o.x,o.z);let s=t1(o.x,o.z);$.dunya.guncelle($.hal===`oyun`?s.s:a.s-10,!1,n?n.ekler():[]);for(let t of $.dunya.P.values())if(t.durak){let n=t.durak/100,r=+!!i.sandik[t.durak];t.kapak.rotation.z=G(t.kapak.rotation.z,r*-1.9,1-Math.exp(-e*5)),t.cikisKol.rotation.x=G(t.cikisKol.rotation.x,i.kapi[`cikis`+n]>0?.8:-.5,1-Math.exp(-e*6))}$.tren.guncelleYer?.();for(let e of $.tren.V)e.g.position.set(e.C.x,e.C.y,e.C.z).sub($.dunya.mer);t||(function(e){let t=Sx().tren,n=Math.abs(t.v),r=$.oy;if((_5-=e)<0&&(_5=t.gaz&&n>.3?$.ses.c?9:.24:.55,(!$.ses.c||!(t.gaz&&n>.3))&&t.ocak>0&&$.efekt.at(_x(0,$.tren.V[0].B.baca),{v:Q(J[0].v.x*.7,1.7,J[0].v.z*.7),yay:.2,b0:.28,b1:.85,om:2.4,renk:9277332,ag:-.3})),t.gaz&&n<5&&t.buhar>.2&&Math.random()<e*16)for(let e of[-1,1])$.efekt.at(_x(0,Q(e*1.6,.5,-4.6)),{v:J[0].v.clone().multiplyScalar(.7).add(Q(e*1.8,.4,0).applyAxisAngle(Q(0,1,0),J[0].yaw)),yay:.4,b0:.2,b1:.7,om:.9,renk:0xf2f2ee,ag:-.5,sur:1.6});if(t.duduk&&Math.random()<e*40&&$.efekt.at(_x(0,$.tren.V[0].B.duduk),{v:Q(J[0].v.x*.8,3.4,J[0].v.z*.8),yay:.3,b0:.14,b1:.5,om:.6,renk:0xffffff}),n>4&&Math.random()<e*n*.8&&$.efekt.at(_x(2,Q((Math.random()-.5)*2.4,.05,5.4)),{v:Q(0,.6,0),yay:.6,b0:.2,b1:.8,om:1.2,renk:0xcda777,sur:1.4}),t.fren&&n>2)for(let t of[-1,1])Math.random()<e*24&&$.efekt.at(_x(0,Q(t*.8,.1,-1.7)),{v:J[0].v.clone().multiplyScalar(.5),yay:1.4,b0:.05,b1:.02,om:.35,renk:0xffc860,ag:6,parlak:1});for(let t of $.dunya.isiklar)t.ates&&t.p.distanceToSquared(r.goz)<1200&&Math.random()<e*9&&$.efekt.at(t.p,{v:Q(0,1.6,0),yay:.25,b0:.09,b1:.02,om:1,renk:0xffa23c,parlak:1,ag:-.6});{let n=t.can/$.sim.canMax;if(n<.5&&Math.random()<e*(t.bozuk?26:10*(1-n))){let e=_x(0,Q((Math.random()-.5)*1.4,2.7,-3.6+Math.random()*3));$.efekt.at(e,{v:Q(J[0].v.x*.6,1.9,J[0].v.z*.6),yay:.5,b0:.22,b1:.8,om:1.7,renk:t.bozuk?2500138:5921376,ag:-.4}),t.bozuk&&Math.random()<.5&&$.efekt.at(e,{v:Q(0,1.6,0),yay:.7,b0:.14,b1:.03,om:.6,renk:0xff8a2a,parlak:1})}}for(let t=($.alanG||=[]).length-1;t>=0;t--){let n=$.alanG[t];if((n.s-=e)<=0){$.alanG.splice(t,1);continue}if(n.p.distanceToSquared(r.goz)>6400)continue;let i=n.t?9:30;for(let t=0;t<3;t++)if(Math.random()<e*i){let e=Math.random()*6.28,r=Math.sqrt(Math.random())*n.r,i=Q(n.p.x+Math.cos(e)*r,n.p.y+.1,n.p.z+Math.sin(e)*r);n.t?$.efekt.at(i,{v:Q(0,.5,0),yay:.3,b0:.3,b1:.95,om:1.5,renk:[9420602,0xa8cf52,7313966][t],ag:-.1,sur:1}):$.efekt.at(i,{v:Q(0,2,0),yay:.4,b0:.26,b1:.04,om:.6,renk:[0xffc24a,0xff8a2a,0xff5a1e][t],parlak:1,ag:-.8})}!n.t&&Math.random()<e*5&&$.ses.cal(`alev`,gx(n.p))}for(let t of Sx().esya.values())if(t.yan>0&&Math.random()<e*45){let e=h2(t.f,t.p);e.y+=E0[t.tip].h,$.efekt.at(e,{v:Q(0,1,0),yay:.8,b0:.05,b1:.015,om:.35,renk:0xffd070,parlak:1})}if(t0(t.s)===4||yx.length){(bx-=e)<0&&(bx=.4,$.sim.konuk&&$.sim.direkler());for(let t of yx){let n=(t.x-r.goz.x)**2+(t.z-r.goz.z)**2;if(n>8100||Math.random()>e*2.4)continue;let i=Math.random()<.5?.3+Math.random()*1.2:6.6;for(let e=0;e<6;e++)$.efekt.at(Q(t.x,t.y+i,t.z),{v:Q(0,1,0),yay:2.6,b0:.06,b1:.02,om:.5,ag:7,renk:e%2?0xbfe8ff:7324927,parlak:1});n<700&&$.ses.cal(`kivilcim`,.7*gx(Q(t.x,t.y+1,t.z)))}}for(let t of Sx().canli.values())t.tip===`elektrikli`&&t.hal!==`ol`&&t.w&&Math.random()<e*5&&t.w.distanceToSquared(r.goz)<2500&&$.efekt.at(Q(t.w.x,t.w.y+1.1,t.w.z),{v:Q(0,.5,0),yay:1.8,sac:.3,b0:.05,b1:.015,om:.3,renk:9428223,parlak:1});if(r.adimS>(r.kosuyor?2.3:1.75)){r.adimS=0;let e=r.o.zemin,t=r.o.f>=0||e?`tahta`:`kum`;if($.ses.adim(t,r.kosuyor?.9:.6),t===`kum`)for(let e=0;e<3;e++)$.efekt.at(r.dunyaYer.setY(r.goz.y-1.55),{v:Q(0,.5,0),yay:.5,b0:.06,b1:.18,om:.5,renk:0xd0a878,sur:2})}r.inis&&=(r.inis>3.5&&$.ses.cal(`inis`,W(r.inis/9)),0)}(e),$.efekt.guncelle(e)),$.esyalar.guncelle(i,sx,e),$.canlilar.guncelle(i,t?0:e,o),n&&n.ciz(),$.dunya.acilan(i,e),!t&&$.hal===`oyun`&&function(e){for(let t of Sx().canli.values()){if(t.tip!==`tek`&&t.tip!==`ozel`||!t.w||t.w.distanceToSquared($.oy.goz)>4900||Math.random()>e*16)continue;let n=t.tip===`tek`,r=t.yg||0;$.efekt.at(t.w.clone().add(Q(-Math.sin(r)*.7,1.9,-Math.cos(r)*.7)),{v:Q(0,n?.5:1.2,0),yay:.4,sac:.7,b0:n?.05:.09,b1:.015,om:n?1.4:.7,renk:n?[0xff9ad0,0x9ad0ff,0xfff0b0][Math.random()*3|0]:[0xff8a2a,0xb8e040,0x9fe4ff,5300392,0xff3a2a][t.bolge||0],parlak:1})}}(e);let c=S5.copy(o).sub($.dunya.mer);$.gok.tun=G($.gok.tun||0,+!!d1(s.s,-4),1-Math.exp(-e*3)),$.gok.icK=G($.gok.icK||0,+!!$.dunya.bina(o.x,o.z),1-Math.exp(-e*5)),$.gok.guncelle(i.gun,a.s,c,e,$.hal===`oyun`?i.kizil:0),$.hal===`oyun`&&function(e){let t=Sx(),n=hv[$.is],r=$.is===`werewolf`,i=r?t.kizil?n.kizil:t.gece?n.gece:null:n;if($.kurt=r&&!!t.gece,$.oy.kat.kos=i?.kos||1,$.oy.kat.zipla=i?.zipla||1,$.gok.gorusK=$.kurt?1.9:1,$.nis>.5&&($.oy.kat.kos*=.6),Cx().sok>0&&($.oy.kat.kos*=ov.yavas),$.isYazi=r?t.kizil?`Gücün iki kat`:t.gece?`Gece gücü açık`:`Gücün gece açılır`:$.is===`miner`?$.gok.gece>.4?`Lamba yanıyor`:`Lamba gece yanar`:n.tr,$.isGuc=r?t.kizil?2:+!!t.gece:0,E5.visible&&(E5.intensity=420*$.gok.gece*(1-$.oy.ic*.6),E5.position.copy(dx.position).sub($.dunya.mer),E5.target.position.copy(E5.position).add(Q(0,-.05,-10).applyQuaternion(dx.quaternion))),n.goz&&($.izT=($.izT||0)-e,$.izT<0)){$.izT=.3;for(let e of t.esya.values()){if(e.kim)continue;let t=h2(e.f,e.p),r=t.distanceTo($.oy.goz);r<n.goz&&r>4&&$.efekt.at(t.setY(t.y+1),{v:Q(0,1.3,0),yay:.06,b0:.07+r*.003,b1:.03,om:1.1,renk:0xffe06a,parlak:1,sur:.3})}}}(e);for(let t of $.dunya.P.values())if(t.cark)for(let n of t.cark)n.rotation.z-=e*1.5;let l=$.tren.V.flatMap(e=>e.B.isik?[{p:e.B.isik.clone().applyMatrix4(e.C.M),g:.42}]:[]);$.flas&&($.flas.t-=e)<=0&&($.flas=0),$.gok.lambalar([...$.flas?[{p:$.flas.p,g:6*$.flas.t/$.flas.om,ates:1}]:[],...($.alanG||[]).filter(e=>!e.t).map(e=>({p:C5.copy(e.p).setY(e.p.y+1).clone(),g:1.3*W(e.s),ates:1})),...l,...$.dunya.isiklar],c,$.dunya.mer,n0.t.value);{let e=$.tren.far,t=a.parca?.projektor;e.intensity=(60+900*Math.max($.gok.gece,$.gok.tun||0))*(t?2.6:1)*(a.bozuk?.15:1),e.distance=t?150:95,e.angle=t?.62:.5}if($.ses.guncelle(e,t?{...a,v:0,duduk:0,fren:0}:a,Math.hypot(J[0].x-o.x,J[0].z-o.z),$.hal===`oyun`?$.oy.o.f>=0:1,$.gok.gece),y5-=e,$.hal===`oyun`&&y5<0&&!t&&(y5=.07,function(e){let t=Sx(),n=t.tren,r=Cx(),i=$.G,a=i.mob,o=r.tasi&&t.esya.get(r.tasi),s=[],c=$.ay;$.kul?a||s.push([`Sol tık`,n.kizdi?`Namlu soğuyor`:`Basılı tut, tara`],[`E`,`Kuleden in`]):$.sur?a||s.push([`W / S`,`Gaz`],[`Boşluk`,`Fren`],[`Sol tık`,`Düdük`],[`E`,`Kolu bırak`]):e&&(e.esya&&!e.cep?s.push([a?``:`F`,`Taşı: `+e.yazi]):(s.push([`E`,e.cep?`Al: `+e.yazi:e.yazi]),e.cep&&!a&&s.push([`F`,`Elinde taşı`])));let l=$.canta[$.secili],u=ev[l]?.sarjor&&!o&&!$.sur,d=iv[l]&&!o&&!$.sur,f=nv[l]&&!o&&!$.sur;f&&!e&&!a&&s.push([`Sol tık`,$.atB?`Bırak, fırlat`:E0[l].ad+` at`]),d&&!e&&!a&&s.push([`Sol tık`,$.iyT>0?`Kullanılıyor`:l===`tonik`?`Toniği iç`:`Yaranı sar`]),o&&!a&&!$.sur&&s.push([`F`,`Bırak`],[`Sol tık`,`Fırlat`]),c.ipucu(s),a&&($.kul?(c.dugme(`zip`,`zip`,`Zıpla`,0,1),c.dugme(`ates`,`nokta`,`Ateş`,0,0),c.dugme(`kul`,`cik`,`İn`,1,0),c.dugme(`tasi`,`tasi`,`Taşı`,0,1)):$.sur?(c.dugme(`zip`,`fren`,`Fren`,0,0),c.dugme(`ates`,`duduk`,`Düdük`,0,0),c.dugme(`kul`,`cik`,`Bırak`,1,0),c.dugme(`tasi`,`tasi`,`Taşı`,0,1)):(c.dugme(`zip`,`zip`,`Zıpla`,0,0),c.dugme(`ates`,u?`nokta`:d||f?l:`ates`,o||f?`Fırlat`:u?`Ateş`:d?`Kullan`:`Salla`,0,0),c.dugme(`kul`,`kul`,e?.cep?`Al`:`Kullan`,e&&(!e.esya||e.cep),0),c.dugme(`tasi`,`tasi`,o?`Bırak`:`Taşı`,o||e?.esya,0)),c.dugme(`nisan`,`nisan`,`Nişan`,$.nisT,!u||$.kul),c.dugme(`sarj`,`sarj`,`Doldur`,u&&!r.sarj[l],!u||$.kul)),c.savas({para:t.para,heybe:r.heybe.length,heybeMax:r.heybeMax,mermi:u&&!$.kul?[r.sarj[l]||0,r.mermi[tv(l)]||0]:null,durbun:g5(),dol:$.kul?n.isi:$.tut?$.tut.t/.5:$.kal?$.kal.t/$.kalS:$.dolT>0?1-$.dolT/$.dolS:$.iyT>0?1-$.iyT/iv.sure:0,nis:$.nis,silah:!!u||$.kul}),c.yatY(r.yat>0&&!$.oldu?Math.ceil(r.yat):0,$.ag&&Object.keys(t.kisi).length>1),$.ag&&(c.arkadas($.ag.liste().map(e=>({...e,k:t.kisi[e.id]})),$.ag.kod),[`dukkan`,`atolye`].includes(c.pen?.ad)&&c.pen.ciz?.()),a||i.kilit||c.pen||$.giris||(s.push([`Tıkla`,`Bakmak için ekrana tıkla`]),c.ipucu(s)),c.yuvalar($.canta,$.secili,r.adet),$.oy.can=r.can;{let e=t1($.oy.goz.x,$.oy.goz.z),t=e.s>0&&m1(e.s);$.koyde=t&&Math.abs(e.s-t.s)<60&&e.u*t.yn>8&&e.u*t.yn<70?t:0,$.koyde&&$.sonKoy!==t.no&&($.sonKoy=t.no,$.ses.cal(`koy`),c.haber(o4[t.no],`Terk edilmiş köy`,3400)),$.sigIc&&!h5()&&!r.heybe.length&&($[`sat`+$.sigIc]=1)}$.sigIc=(()=>{let e=Math.round(n.s/U);return e>0&&e<15&&n.s>e*1e3-30&&n.s<e*1e3+47?e*10:0})();{let e=t0(n.s);if($.bolge!==e&&n.s>5){let t=$.bolge!==void 0;$.bolge=e,(t||e)&&c.haber(e0[e].ad,e0[e].tr,4600)}}c.hud({s:n.s,can:$.oy.can,tcan:n.can,tmax:$.sim.canMax,boz:n.bozuk,zehir:r.zehir>0,ocakMax:$.sim.ocakMax,ocak:n.ocak,komur:n.komur,sur:$.sur,gaz:n.gaz,sigIc:$.sigIc,is:hv[$.is].ad,isY:$.isYazi,isG:$.isGuc}),function(){let e=Sx(),t=e.tren,n=Cx();e.sonSiginak;let r=$.sigIc,i=``,a=``,o=$.G.mob?`Kullan`:`E`,s=Math.abs(t.v)<.6&&$.dunya.etk.find(n=>n.tip===`engel`&&e.engel[n.no]!==0&&n.s-t.s>-2&&n.s-t.s<14),c=(e.oyn||[]).find(e=>e.hal===`ol`);if(c&&n.can>0)i=$.ag.adi(c.kid)+` yerde, kaldır`,a=Math.round(c.w.distanceTo($.oy.goz))+` m uzakta. Yanında `+($.G.mob?`Kullan’ı`:`E’yi`)+` basılı tut`;else if(t.bozuk)i=`Treni onar `+Math.ceil(t.can)+` / `+Math.ceil($.sim.canMax*b0.calis),a=n.trende?`Kabinin solundaki kırmızı alet kutusunda `+o+` basılı tut`:`Kabindeki kırmızı alet kutusuna git`;else if(s)i=`Rayı aç`,a=S0[s.et].ad+` önünde `+o+` basılı tut`+(n.canta.includes(`dinamit`)?` ya da dinamit at`:``);else if(!$.g1)i=`Trene bin`,a=`Perondan kırmızı kabine geç`,n.trende&&($.g1=1);else if(!$.g2)i=`Ocağı besle `+Math.min(4,$.gorevSay||0)+` / 4`,a=n.kurek?`Kömürü öndeki ocağa at`:`Arkadaki vagondan kömür al`,($.gorevSay||0)>=4&&($.g2=1);else if(!$.g3)i=`Treni yürüt`,a=$.sur?$.G.mob?`Çubuğu yukarı it`:`W ile kolu ileri it`:`Sağdaki kırmızı gaz kolunu tut`,t.s>25&&($.g3=1);else if(r){let o=r;(n.heybe.some(e=>E0[e].deger)||h5())&&!$[`sat`+o]?(i=`Ganimeti sat`,a=`Kırmızı çizgili TRADING POST tezgâhında`):!$[`at`+o]&&$.sim.canMax-t.can>25&&e.para>9?(i=`Treni onart`,a=`RAIL WORKS atölyesinde ustaya git`):e.sandik[o*100]?!$[`cv`+o]&&[...e.esya.values()].some(e=>e.tip===`cuval`&&e.f<0&&Math.abs(e.p.z-T_(o*100).z)<40)?(i=`Çuvalları kömür vagonuna boşalt`,a=$.G.mob?`Taşı ile al, Kullan ile boşalt`:`F ile al, E ile boşalt`):e.kapi[`cikis`+o]>0?(i=`Yola çık`,a=``):(i=`Hazırsan yola çık`,a=`Çıkış kapısının kolunu çek`):(i=`Kömür sandığını aç`,a=`Peronda, lokomotifin arkasında`)}else if($.koyde){let t=$.koyde,r=e.kod[t.no]&&!e.kasaAcik[t.no];i=o4[t.no]+` köyünü yağmala`,a=r?`Kasa şifresi: `+e.kod[t.no]:n.heybe.length>=n.heybeMax?`Heybe doldu. Kalanı trene elinde taşı`:`Çekmeceleri ara, leşleri trene taşı`}else if(t.s<14960&&t.s>0&&m1(t.s)&&t.s<m1(t.s).s+40&&m1(t.s).s-t.s<420){let e=m1(t.s),n=Math.max(0,e.s-t.s)/100;i=n>.35?`Köy `+n.toFixed(1).replace(`.`,`,`)+` km ileride`:`Köye geldin, treni durdur`,a=t.ocak<1.5?`Ocak sönüyor, kömür at`:o4[e.no]+(e.yn>0?`, sağda`:`, solda`)}else if(t.s<14960){let e=Math.max(1,Math.ceil((t.s-26)/U));i=e<15?b4[e-1]+` sığınağına var`:`San Esperanza’ya var`,a=t.ocak<1.5?`Ocak sönüyor, kömür at`:``}$.ay.gorev(i,a)}()}(b5)),$.cizme)r.son();else{if(dx.position.copy(c),lx.info.reset(),lx.clear(),lx.render(ux,dx),$.hal===`oyun`&&!$.elGizle&&!$.kul){let n=Cx(),s=n.tasi&&i.esya.get(n.tasi),c=dx.quaternion.clone().invert(),l=$.tren.V[0],u=(e,t)=>_x(0,Q(0,.5,0).applyEuler(t.rotation).add(e)).sub(o).applyQuaternion(c),d=_x(0,l.B.ocak).distanceTo(o);$.eller.guncelle(t?0:e,$._d={kurt:$.kurt,silah:n.tasi||$.sur?0:(ev[$.canta[$.secili]]||iv[$.canta[$.secili]]||nv[$.canta[$.secili]])&&$.canta[$.secili]!==`kurek`?$.canta[$.secili]:0,at:$.atB?$.atB:-1,durbun:g5(),nis:$.nis,dol:$.dolT>0?1-$.dolT/$.dolS:-1,iy:$.iyT>0?1-$.iyT/iv.sure:-1,kurek:$.canta[$.secili]===`kurek`,dolu:n.kurek,yuk:s?.tip,yukG:s?.gor,sur:$.sur&&{gaz:u(l.B.gaz,$.tren.gazM),fren:u(l.B.frenK,$.tren.frenM),frende:a.fren},sal:$.oy.sal,salF:$.oy.salF,bx:r.bx,by:r.by,dy:$.oy.dal}),$.eller.isikla($.gok,dx,$.oy.ic,a.ocak>0?1.7*W(1.6-d/2.4):0),lx.clearDepth(),lx.render($.eller.s,$.eller.k)}dx.position.copy(o===dx.position?c.add($.dunya.mer):o),r.son()}}var S5=Q(),C5=Q();function w5(){requestAnimationFrame(w5);let e=performance.now(),t=e-v5;v5=e,$.elle||(function(e){if(!px.oto||document.hidden||$.hal===`yuk`||(px.L.push(e),px.L.length<75))return;let t=px.L.sort((e,t)=>e-t)[45];px.L=[];let n=$.G.mob?27:19;px.bek>0?px.bek--:t>n?(px.iyi=0,px.o>.72?(px.o=Math.max(.7,px.o-.15),hx()):px.n>0?(px.o=.85,mx(px.n-1)):px.o>.5&&(px.o=.5,hx()),px.bek=1):t<n*.66&&px.o<1&&++px.iyi>6&&(px.iyi=0,px.o=Math.min(1,px.o+.1),hx())}(t),$.ay.a.fps&&($.fT=($.fT||0)+t,$.fN=($.fN||0)+1,$.fT>500&&($.ay.fps.textContent=Math.round($.fN*1e3/$.fT)+` kare`,$.fT=$.fN=0)),x5(Math.min(.05,t/1e3)))}$.kare=x5;function T5(){$.oy.koy(0,$.tren.V[0].B.surucu.clone().add(Q(-.6,.05,.5)),0)}var E5=new _u(0xfff0c8,0,46,.46,.6,1.1);E5.visible=!1,ux.add(E5,E5.target);var e7=()=>{$.varis=0,$.kul=$.tut=$.atB=0,$.alanG=[],$.flas=0,$.bolge=void 0,$.trH=-99};$.menu=()=>{e7(),$.ag?.kapat(),$.ag=null,$.sim.konuk=$.sim.cok=0,$.sim.bagli=new Map([[`ben`,{}]]),$.benSec(`ben`),$.ay.odaTemiz(),$.oy.yat=0,$.kal=0,clearTimeout($.olT),$.oldu=0,$.nis=0,$.oy.zum=1,$.ay.yaraSil(),$.hal=`menu`,$.G.acik=!1,$.G.coz(),$.sur=0,$.sim.basla(20+Date.now()%9),$.dunya.temizle(),$.esyalar.temizle();let e=Sx(),t=e.tren;e.gun=.728,t.s=1420,t.fren=0,t.gaz=.85,t.v=8,t.ocak=1e6,t.komur=24,e.kisi.x={trende:1},e.gece=0,$.tren.guncelle(t,.016,0),$.dunya.mer.set(J[0].x|0,0,J[0].z|0),$.dunya.guncelle(t.s,!0),$.ay.anaMenu()},$.is=hv[localStorage.getItem(`sonray-is`)]?.acik?localStorage.getItem(`sonray-is`):`engineer`,$.basla=async(e,t,n)=>{e7(),clearTimeout($.olT),$.oldu=0,$.dolT=$.iyT=$.nisT=$.nis=0,$.yakin=0,$.sonKoy=-1,$.koyde=0,$.kayit=t||null,t&&($.is=t.kisi[sx].is);for(let e in $)/^(sat|cv|at)\d/.test(e)&&delete $[e];$.ses.oluk?.(),E5.visible=$.is===`miner`,$.kal=0,$.G.acik=!0,$.G.mob?$.tamEkran():$.G.kilitle(),$.ses.ac(),$.ay.kapat(1);let r=$.test||n||t||$.ag?null:$.ay.perde(ix,2300);$.hal=`oyun`,Object.assign($,{g1:0,g2:0,g3:0,gorevSay:0,sur:0,okuyor:0,secili:0,giris:+!!r,sigIc:0}),$.oy.can=w0.can,t?$.sim.yukle(t):($.sim.basla(e??(Math.random()*1e6|0)+1),$.sim.istek(sx,`is`,{ad:$.is,ilk:1})),$.dunya.temizle(),$.esyalar.temizle();let i=Sx().tren;t?($.g1=$.g2=$.g3=1,$.kapiN=t.n):i.s=0,$.tren.guncelle(i,.016,0),$.dunya.mer.set(Math.round(J[0].x*+!!t),0,Math.round(J[0].z*+!!t)),$.dunya.guncelle(i.s,!0);let a=t?e1(t.n*100-6,4.6):e1(-19,4.7);$.oy.koy(-1,Q(a.x,a.ry-.55+1.7,a.z),.55),$.ay.h.hidden=!1,$.ag&&($.ag.yeniden(),n||$.ay.haber(`Oda `+$.ag.kod,`Arkadaşın bu kodla her an katılabilir`,6e3)),$.G.sifirla(),r?(await r,$.giris=0,$.ay.haber(`Dusthaven`,`Son tren: Nighthawk`,3800)):t&&(n||!$.ag)&&$.ay.haber(b4[t.n/10-1],t.n+`. kilometre`,3200)},$.konukBasla=e=>{let t=Sx().tren,n=Cx(),r=n.no||1;if($.is=n.is,clearTimeout($.olT),$.oldu=$.giris=$.kal=0,e7(),$.dolT=$.iyT=$.nisT=$.nis=0,$.yakin=0,$.sur=0,$.okuyor=0,$.sigIc=0,E5.visible=$.is===`miner`,$.hal=`oyun`,$.oy.can=n.can,$.ay.kapat(1),$.ay.bekle(``),$.G.acik=!0,$.G.sifirla(),$.ay.h.hidden=!1,$.esyalar.temizle(),$.tren.guncelle(t,.016,0),e&&($.oy.o.f>=0||$.oy.dunyaYer.distanceTo(J[0].v.clone().set(J[0].x,J[0].y,J[0].z))<170)){$.ay.haber(`Odaya döndün`);return}if(!e){$.sonKoy=-1,$.koyde=0,$.secili=0,$.gorevSay=0;for(let e in $)/^(sat|cv|at)\d/.test(e)&&delete $[e];$.g1=$.g2=$.g3=+(t.s>25),$.kapiN=$.ag.n}$.dunya.temizle(),$.dunya.mer.set(Math.round(J[0].x),0,Math.round(J[0].z)),$.dunya.guncelle(t.s,!0);let i=Math.round(t.s/U)*10,a=Math.abs(t.v)<.1&&(t.s<2?e1(-19-r*1.3,4.7):i&&Math.abs(t.s-i*100-a2.dur)<2&&$.ag.n===i?e1(i*100-6-r*1.4,4.6):0);a?$.oy.koy(-1,Q(a.x,a.ry-.55+1.7,a.z),.55):(T5(),$.oy.o.p.x+=r*.22-.3),$.G.mob||$.G.kilitle(),$.ay.haber(`Oda `+$.ag.kod,$.ag.adi(`ben`)+` ile aynı trendesin`,3800)};var t7=(e,t=`ABCDEFGHJKMNPRSTUVYZ23456789`)=>[...crypto.getRandomValues(new Uint8Array(e))].map(e=>t[e%t.length]).join(``);$.cihazNo=((e,t,n)=>{try{return e.getItem(t)||(e.setItem(t,t=t7(n,`abcdefghjkmnprstuvyz23456789`)),t)}catch{return t7(n,`abcdefghjkmnprstuvyz23456789`)}})(localStorage,`sonray-cihaz`,10),$.sekmeNo=t7(6),$.temizAd=e=>(window.KryzeOnline?KryzeOnline.temiz(e):String(e||``)).slice(0,14)||`Oyuncu`,$.adOku=()=>{try{return localStorage.getItem(`sonray-ad`)||localStorage.getItem(`kryze-ad`)||``}catch{return``}};var n7,r7=()=>n7||=new Promise((e,t)=>{if(window.KryzeOnline)return e();let n=document.createElement(`script`);n.src=`/online.js?v=sonray2`,n.onload=e,n.onerror=()=>{n7=null,t(Error(`Online açılamadı. İnternetini kontrol et.`))},document.head.append(n)}),i7=(e,t)=>new Promise((n,r)=>{let i=0,a=setTimeout(()=>{i=1,r(Error(`Eşleştirme sunucusu yanıt vermiyor. Biraz sonra dene.`))},t*1e3);e.then(e=>{i?e.leave():(clearTimeout(a),n(e))},e=>{clearTimeout(a),r(e)})});$.odaGir=async e=>(await r7(),KryzeOnline.Oda.gir(`son-ray-`+e,cv.enCok+1,(e=>/^Y[A-Z0-9]{8}$/.test(e))(e)?`relay-guest`:`join`)),$.odaKur=async e=>{await r7();let t,n;try{for(let e=0;e<3&&(t=t7(5),!(n=await i7(KryzeOnline.Oda.gir(`son-ray-`+t,cv.enCok+1),17)).host);e++)n.leave(),n=null}catch(e){t=`Y`+t7(8);try{n=await KryzeOnline.Oda.gir(`son-ray-`+t,cv.enCok+1,`relay-host`)}catch{throw e}}if(!n)throw Error(`Oda açılamadı, yeniden dene.`);$.ag=new b8($,n,t,$.temizAd(e))},$.odaKatil=async(e,t)=>{let n;try{n=await $.odaGir(e)}catch(e){throw/dolu/i.test(e.message)?Error(`Bu oda dolu, en çok 4 kişi.`):/ulaşılamadı|bulunamadı|bağlanılamadı/i.test(e.message)&&!/Sunucu/.test(e.message)?Error(`Bu kodla açık oda bulunamadı. Kodu kontrol et, arkadaşının oyunu ekranda açık kalsın.`):e}$.ag=new T8($,n,e,$.temizAd(t),$.is)},$.odaBitti=(e,t,n)=>{$.menu(),$.ay.odaSon(e,t,n)},$.duraklat=()=>{$.hal!==`oyun`||$.ay.pen||$.oldu||($.G.coz(),$.G.sifirla(),$.ay.duraklat())},$.devam=()=>{$.ay.kapat(1),$.G.sifirla(),$.G.mob||$.G.kilitle()},$.G.cikti=()=>{$.okuyor||$.oldu||$.ay.pen||$.duraklat()},addEventListener(`keydown`,e=>{e.code!==`Escape`&&e.code!==`KeyM`||$.hal!==`oyun`||$.okuyor||($.ay.pen?[`dur`,`dukkan`,`kasa`,`atolye`].includes($.ay.pen.ad)&&!e.repeat&&performance.now()-($.durT||0)>400&&$.devam():$.G.kilit&&e.code!==`KeyM`||$.duraklat())}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&$.hal===`oyun`&&($.ag?($.G.sifirla(),function(){if(!a7)try{a7=new Worker(URL.createObjectURL(new Blob([`setInterval(()=>postMessage(0),50)`],{type:`text/javascript`})))}catch{a7={onmessage:0},setInterval(()=>a7.onmessage?.(),50)}a7.onmessage=()=>{let e=performance.now();if(!document.hidden||!$.ag||$.hal!==`oyun`){o7=e;return}let t=Math.min(.25,(e-o7)/1e3);o7=e,$.cizme=1;try{for(;t>.004;){let e=Math.min(.05,t);t-=e,x5(e)}}finally{$.cizme=0}}}()):$.duraklat())});var a7,o7=0;$.tamEkran=e=>{try{let t=document.documentElement;if(document.fullscreenElement){e&&document.exitFullscreen();return}t.requestFullscreen?.({navigationUI:`hide`})?.then(()=>screen.orientation?.lock?.(`landscape`)?.catch(()=>{})).catch(()=>{})}catch{}};var s7=$.G.mobil=e=>{$.G.mob=e,document.documentElement.classList.toggle(`mobil`,e)};s7($.G.mob),addEventListener(`mousemove`,e=>{$.G.mob&&e.movementX&&!matchMedia(`(pointer:coarse)`).matches&&s7(!1)}),addEventListener(`pointerdown`,e=>{e.pointerType===`touch`&&!$.G.mob&&s7(!0),$.ses.ac()},!0),(async()=>{$.ay=new rx($),$.ay.yukle(.15),await o0(),$.ay.yukle(.45),await new Promise(e=>setTimeout(e)),c1(3),$.canlilar.isit(),$.tren=new _3($.dunya),$.sim.trenBoy=$.tren.boy,$.ay.yukle(.7),await new Promise(e=>setTimeout(e)),$.menu(),$.ay.yukle(.9),lx.compile(ux,dx),x5(.016),$.ay.yukle(1);{let e=(ox.get(`oda`)||``).toUpperCase().replace(/[^A-Z0-9]/g,``);e?$.ay.odaMenu(e):ox.has(`kur`)&&$.ay.odaMenu()}v5=performance.now(),requestAnimationFrame(w5),window.hazir=1})().catch(e=>{console.error(`HATA`,e),document.querySelector(`#ui`).textContent=`Oyun açılamadı. Tarayıcını güncelleyip yeniden dene.`});