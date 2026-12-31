(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var ur=`attached`,rs=`detached`,ml=1e3,hl=1001,i=1002,a=1003,o=1004,s=1005,c=1006,l=1007,u=1008,d=1009,f=1010,p=1011,m=1012,h=1013,g=1014,_=1015,v=1016,y=1017,b=1018,x=1020,S=35902,C=35899,w=1021,ee=1022,T=1023,E=1026,te=1027,D=1028,O=1029,ne=1030,re=1031,ie=1033,k=33776,ae=33777,oe=33778,se=33779,A=35840,ce=35841,le=35842,ue=35843,de=36196,fe=37492,pe=37496,me=37488,he=37489,ge=37490,_e=37491,ve=37808,ye=37809,be=37810,xe=37811,Se=37812,Ce=37813,we=37814,Te=37815,Ee=37816,et=37817,tt=37818,nt=37819,rt=37820,it=37821,at=36492,ot=36494,st=36495,ct=36283,lt=36284,ut=36285,dt=36286,ft=2300,pt=2301,j=2302,mt=2303,ht=2400,gt=2401,M=2402,_t=3200,vt=`srgb`,yt=`srgb-linear`,bt=`linear`,xt=`srgb`,St=7680,Ct=35044,wt=35048,Tt=2e3;function Et(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var en={};function tn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function nn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function N(...e){e=nn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function P(...e){e=nn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function rn(...e){let t=e.join(` `);t in en||(en[t]=!0,N(...e))}var an={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},on=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},sn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),cn=Math.PI/180,ln=180/Math.PI;function un(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(sn[e&255]+sn[e>>8&255]+sn[e>>16&255]+sn[e>>24&255]+`-`+sn[t&255]+sn[t>>8&255]+`-`+sn[t>>16&15|64]+sn[t>>24&255]+`-`+sn[n&63|128]+sn[n>>8&255]+`-`+sn[n>>16&255]+sn[n>>24&255]+sn[r&255]+sn[r>>8&255]+sn[r>>16&255]+sn[r>>24&255]).toLowerCase()}function dn(e,t,n){return Math.max(t,Math.min(n,e))}function fn(e,t,n){return(1-n)*e+n*t}function pn(e){return 2**Math.floor(Math.log2(e))}function mn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var F=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dn(this.x,e.x,t.x),this.y=dn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dn(this.x,e,t),this.y=dn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:N(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_n.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_n.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dn(this.x,e.x,t.x),this.y=dn(this.y,e.y,t.y),this.z=dn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dn(this.x,e,t),this.y=dn(this.y,e,t),this.z=dn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gn.copy(this).projectOnVector(e),this.sub(gn)}reflect(e){return this.sub(gn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gn=new I,_n=new hn,vn=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return rn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(yn.makeScale(e,t)),this}rotate(e){return rn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(yn.makeRotation(-e)),this}translate(e,t){return rn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(yn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},yn=new vn,bn=new vn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xn=new vn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Sn=function(){let e={enabled:!0,workingColorSpace:yt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Cn(e.r),e.g=Cn(e.g),e.b=Cn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=wn(e.r),e.g=wn(e.g),e.b=wn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?bt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[yt]:{primaries:t,whitePoint:r,transfer:bt,toXYZ:bn,fromXYZ:xn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:vt},outputColorSpaceConfig:{drawingBufferColorSpace:vt}},[vt]:{primaries:t,whitePoint:r,transfer:xt,toXYZ:bn,fromXYZ:xn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:vt}}}),e}();function Cn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function wn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Tn,En=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Tn===void 0&&(Tn=Et(`canvas`)),Tn.width=e.width,Tn.height=e.height;let t=Tn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Tn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Et(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Cn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Cn(t[e]/255)*255):t[e]=Cn(t[e]);return{data:t,width:e.width,height:e.height}}return N(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},er=0,tr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:er++}),this.uuid=un(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(nr(r[t].image)):e.push(nr(r[t]))}else e=nr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function nr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?En.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(N(`Texture: Unable to serialize Texture.`),{})}var rr=0,ir=new I,ar=class e extends on{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=hl,i=hl,a=c,o=u,s=T,l=d,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rr++}),this.uuid=un(),this.name=``,this.source=new tr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=f,this.format=s,this.internalFormat=null,this.type=l,this.offset=new F(0,0),this.repeat=new F(1,1),this.center=new F(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ir).x}get height(){return this.source.getSize(ir).y}get depth(){return this.source.getSize(ir).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){N(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?N(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ml:e.x-=Math.floor(e.x);break;case hl:e.x=e.x<0?0:1;break;case i:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ml:e.y-=Math.floor(e.y);break;case hl:e.y=e.y<0?0:1;break;case i:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ar.DEFAULT_IMAGE=null,ar.DEFAULT_MAPPING=300,ar.DEFAULT_ANISOTROPY=1;var or=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=dn(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dn(this.x,e.x,t.x),this.y=dn(this.y,e.y,t.y),this.z=dn(this.z,e.z,t.z),this.w=dn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dn(this.x,e,t),this.y=dn(this.y,e,t),this.z=dn(this.z,e,t),this.w=dn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sr=class extends on{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:c,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new or(0,0,e,t),this.scissorTest=!1,this.viewport=new or(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ar({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:c,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new tr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},cr=class extends sr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},lr=class extends ar{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=a,this.minFilter=a,this.wrapR=hl,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends ar{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=a,this.minFilter=a,this.wrapR=hl,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},dr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/fr.setFromMatrixColumn(e,0).length(),i=1/fr.setFromMatrixColumn(e,1).length(),a=1/fr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mr,e,hr)}lookAt(e,t,n){let r=this.elements;return vr.subVectors(e,t),vr.lengthSq()===0&&(vr.z=1),vr.normalize(),gr.crossVectors(n,vr),gr.lengthSq()===0&&(Math.abs(n.z)===1?vr.x+=1e-4:vr.z+=1e-4,vr.normalize(),gr.crossVectors(n,vr)),gr.normalize(),_r.crossVectors(vr,gr),r[0]=gr.x,r[4]=_r.x,r[8]=vr.x,r[1]=gr.y,r[5]=_r.y,r[9]=vr.y,r[2]=gr.z,r[6]=_r.z,r[10]=vr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],ee=r[1],T=r[5],E=r[9],te=r[13],D=r[2],O=r[6],ne=r[10],re=r[14],ie=r[3],k=r[7],ae=r[11],oe=r[15];return i[0]=a*x+o*ee+s*D+c*ie,i[4]=a*S+o*T+s*O+c*k,i[8]=a*C+o*E+s*ne+c*ae,i[12]=a*w+o*te+s*re+c*oe,i[1]=l*x+u*ee+d*D+f*ie,i[5]=l*S+u*T+d*O+f*k,i[9]=l*C+u*E+d*ne+f*ae,i[13]=l*w+u*te+d*re+f*oe,i[2]=p*x+m*ee+h*D+g*ie,i[6]=p*S+m*T+h*O+g*k,i[10]=p*C+m*E+h*ne+g*ae,i[14]=p*w+m*te+h*re+g*oe,i[3]=_*x+v*ee+y*D+b*ie,i[7]=_*S+v*T+y*O+b*k,i[11]=_*C+v*E+y*ne+b*ae,i[15]=_*w+v*te+y*re+b*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,ee=l*g-f*p,T=u*h-d*m,E=u*g-f*m,te=d*g-f*h,D=_*te-v*E+y*T+b*ee-x*w+S*C;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/D;return e[0]=(o*te-s*E+c*T)*O,e[1]=(r*E-n*te-i*T)*O,e[2]=(m*S-h*x+g*b)*O,e[3]=(d*x-u*S-f*b)*O,e[4]=(s*ee-a*te-c*w)*O,e[5]=(t*te-r*ee+i*w)*O,e[6]=(h*y-p*S-g*v)*O,e[7]=(l*S-d*y+f*v)*O,e[8]=(a*E-o*ee+c*C)*O,e[9]=(n*ee-t*E-i*C)*O,e[10]=(p*x-m*y+g*_)*O,e[11]=(u*y-l*x-f*_)*O,e[12]=(o*w-a*T-s*C)*O,e[13]=(t*T-n*w+r*C)*O,e[14]=(m*v-p*b-h*_)*O,e[15]=(l*b-u*v+d*_)*O,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=fr.set(r[0],r[1],r[2]).length(),o=fr.set(r[4],r[5],r[6]).length(),s=fr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),pr.copy(this);let c=1/a,l=1/o,u=1/s;return pr.elements[0]*=c,pr.elements[1]*=c,pr.elements[2]*=c,pr.elements[4]*=l,pr.elements[5]*=l,pr.elements[6]*=l,pr.elements[8]*=u,pr.elements[9]*=u,pr.elements[10]*=u,t.setFromRotationMatrix(pr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Tt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Tt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},fr=new I,pr=new dr,mr=new I(0,0,0),hr=new I(1,1,1),gr=new I,_r=new I,vr=new I,yr=new dr,br=new hn,xr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(dn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-dn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(dn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-dn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(dn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-dn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:N(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return yr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return br.setFromEuler(this),this.setFromQuaternion(br,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xr.DEFAULT_ORDER=`XYZ`;var Sr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Cr=0,wr=new I,Tr=new hn,Er=new dr,ei=new I,ti=new I,ni=new I,ri=new hn,ii=new I(1,0,0),ai=new I(0,1,0),oi=new I(0,0,1),si={type:`added`},ci={type:`removed`},li={type:`childadded`,child:null},ui={type:`childremoved`,child:null},di=!0,fi=!0,pi=class e extends on{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cr++}),this.uuid=un(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new I,n=new xr,r=new hn,i=new I(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new dr},normalMatrix:{value:new vn}}),this.matrix=new dr,this.matrixWorld=new dr,this.matrixAutoUpdate=di,this.matrixWorldAutoUpdate=fi,this.matrixWorldNeedsUpdate=!1,this.layers=new Sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.premultiply(Tr),this}rotateX(e){return this.rotateOnAxis(ii,e)}rotateY(e){return this.rotateOnAxis(ai,e)}rotateZ(e){return this.rotateOnAxis(oi,e)}translateOnAxis(e,t){return wr.copy(e).applyQuaternion(this.quaternion),this.position.add(wr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ii,e)}translateY(e){return this.translateOnAxis(ai,e)}translateZ(e){return this.translateOnAxis(oi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Er.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ei.copy(e):ei.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ti.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Er.lookAt(ti,ei,this.up):Er.lookAt(ei,ti,this.up),this.quaternion.setFromRotationMatrix(Er),r&&(Er.extractRotation(r.matrixWorld),Tr.setFromRotationMatrix(Er),this.quaternion.premultiply(Tr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?P(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(si),li.child=e,this.dispatchEvent(li),li.child=null):P(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ci),ui.child=e,this.dispatchEvent(ui),ui.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Er.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Er.multiply(e.parent.matrixWorld)),e.applyMatrix4(Er),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(si),li.child=e,this.dispatchEvent(li),li.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ti,e,ni),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ti,ri,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return rn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),di}static set DEFAULT_MATRIX_AUTO_UPDATE(e){rn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),di=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return rn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),fi}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){rn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),fi=e}};pi.DEFAULT_UP=new I(0,1,0);var mi=class extends pi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},hi={type:`move`},gi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},_i={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},vi={h:0,s:0,l:0},yi={h:0,s:0,l:0};function bi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var L=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Sn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Sn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Sn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Sn.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=dn(t,0,1),n=dn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=bi(i,r,e+1/3),this.g=bi(i,r,e),this.b=bi(i,r,e-1/3)}return Sn.colorSpaceToWorking(this,r),this}setStyle(e,t=vt){function n(t){t!==void 0&&parseFloat(t)<1&&N(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:N(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);N(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vt){let n=_i[e.toLowerCase()];return n===void 0?N(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Cn(e.r),this.g=Cn(e.g),this.b=Cn(e.b),this}copyLinearToSRGB(e){return this.r=wn(e.r),this.g=wn(e.g),this.b=wn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vt){return Sn.workingToColorSpace(xi.copy(this),e),Math.round(dn(xi.r*255,0,255))*65536+Math.round(dn(xi.g*255,0,255))*256+Math.round(dn(xi.b*255,0,255))}getHexString(e=vt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Sn.workingColorSpace){Sn.workingToColorSpace(xi.copy(this),t);let n=xi.r,r=xi.g,i=xi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Sn.workingColorSpace){return Sn.workingToColorSpace(xi.copy(this),t),e.r=xi.r,e.g=xi.g,e.b=xi.b,e}getStyle(e=vt){Sn.workingToColorSpace(xi.copy(this),e);let t=xi.r,n=xi.g,r=xi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(vi),this.setHSL(vi.h+e,vi.s+t,vi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vi),e.getHSL(yi),vi.s===0&&(vi.h=yi.h),yi.s===0&&(yi.h=vi.h);let n=fn(vi.h,yi.h,t),r=fn(vi.s,yi.s,t),i=fn(vi.l,yi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xi=new L;L.NAMES=_i;var Si=class extends pi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xr,this.environmentIntensity=1,this.environmentRotation=new xr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ci=new I,wi=new I,Ti=new I,Ei=new I,ea=new I,ta=new I,na=new I,ra=new I,ia=new I,aa=new I,oa=new or,sa=new or,ca=new or,la=class e{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ci.subVectors(e,t),r.cross(Ci);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Ci.subVectors(r,t),wi.subVectors(n,t),Ti.subVectors(e,t);let a=Ci.dot(Ci),o=Ci.dot(wi),s=Ci.dot(Ti),c=wi.dot(wi),l=wi.dot(Ti),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ei)!==null&&Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Ei)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Ei.x),s.addScaledVector(a,Ei.y),s.addScaledVector(o,Ei.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return oa.setScalar(0),sa.setScalar(0),ca.setScalar(0),oa.fromBufferAttribute(e,t),sa.fromBufferAttribute(e,n),ca.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(oa,i.x),a.addScaledVector(sa,i.y),a.addScaledVector(ca,i.z),a}static isFrontFacing(e,t,n,r){return Ci.subVectors(n,t),wi.subVectors(e,t),Ci.cross(wi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ci.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Ci.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ea.subVectors(r,n),ta.subVectors(i,n),ra.subVectors(e,n);let s=ea.dot(ra),c=ta.dot(ra);if(s<=0&&c<=0)return t.copy(n);ia.subVectors(e,r);let l=ea.dot(ia),u=ta.dot(ia);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ea,a);aa.subVectors(e,i);let f=ea.dot(aa),p=ta.dot(aa);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ta,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return na.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(na,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ea,a).addScaledVector(ta,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ua=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,fa):fa.fromBufferAttribute(r,t),fa.applyMatrix4(e.matrixWorld),this.expandByPoint(fa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),pa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),pa.copy(e.boundingBox)),pa.applyMatrix4(e.matrixWorld),this.union(pa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,fa),fa.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ba),xa.subVectors(this.max,ba),ma.subVectors(e.a,ba),ha.subVectors(e.b,ba),ga.subVectors(e.c,ba),!Ta(wa,ma,ha,ga,xa)))return!1;_a.subVectors(ha,ma),va.subVectors(ga,ha),ya.subVectors(ma,ga);let t=[0,-_a.z,_a.y,0,-va.z,va.y,0,-ya.z,ya.y,_a.z,0,-_a.x,va.z,0,-va.x,ya.z,0,-ya.x,-_a.y,_a.x,0,-va.y,va.x,0,-ya.y,ya.x,0];return Ta(t,ma,ha,ga,xa)?(Sa.crossVectors(_a,va),t=[Sa.x,Sa.y,Sa.z],Ta(t,ma,ha,ga,xa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(da[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),da[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),da[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),da[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),da[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),da[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),da[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),da[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(da)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},da=[new I,new I,new I,new I,new I,new I,new I,new I],fa=new I,pa=new ua,ma=new I,ha=new I,ga=new I,_a=new I,va=new I,ya=new I,ba=new I,xa=new I,Sa=new I,Ca=new I,wa=[1,0,0,0,1,0,0,0,1];function Ta(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Ca.fromArray(e,a);let o=i.x*Math.abs(Ca.x)+i.y*Math.abs(Ca.y)+i.z*Math.abs(Ca.z),s=t.dot(Ca),c=n.dot(Ca),l=r.dot(Ca);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Ea=new I,eo=new F,to=0,no=class extends on{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:to++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ct,this.updateRanges=[],this.gpuType=_,this.version=0,this._normalizationScale=e===void 0?void 0:mn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)eo.fromBufferAttribute(this,t),eo.applyMatrix3(e),this.setXY(t,eo.x,eo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix3(e),this.setXYZ(t,Ea.x,Ea.y,Ea.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix4(e),this.setXYZ(t,Ea.x,Ea.y,Ea.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyNormalMatrix(e),this.setXYZ(t,Ea.x,Ea.y,Ea.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.transformDirection(e),this.setXYZ(t,Ea.x,Ea.y,Ea.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=mn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=mn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},ro=class extends no{constructor(e,t,n){super(new Uint16Array(e),t,n)}},io=class extends no{constructor(e,t,n){super(new Uint32Array(e),t,n)}},R=class extends no{constructor(e,t,n){super(new Float32Array(e),t,n)}},ao=new ua,oo=new I,so=new I,co=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ao.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;oo.subVectors(e,this.center);let t=oo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(oo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(so.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(oo.copy(e.center).add(so)),this.expandByPoint(oo.copy(e.center).sub(so)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},lo=0,uo=new dr,fo=new pi,po=new I,mo=new ua,ho=new ua,go=new I,_o=new I,vo=new I,yo=class e extends on{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lo++}),this.uuid=un(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?io:ro)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new vn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return uo.makeRotationFromQuaternion(e),this.applyMatrix4(uo),this}rotateX(e){return uo.makeRotationX(e),this.applyMatrix4(uo),this}rotateY(e){return uo.makeRotationY(e),this.applyMatrix4(uo),this}rotateZ(e){return uo.makeRotationZ(e),this.applyMatrix4(uo),this}translate(e,t,n){return uo.makeTranslation(e,t,n),this.applyMatrix4(uo),this}scale(e,t,n){return uo.makeScale(e,t,n),this.applyMatrix4(uo),this}lookAt(e){return fo.lookAt(e),fo.updateMatrix(),this.applyMatrix4(fo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(po).negate(),this.translate(po.x,po.y,po.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new R(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&N(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ua);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)P(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];mo.setFromBufferAttribute(n),this.morphTargetsRelative?(_o.addVectors(this.boundingBox.min,mo.min),vo.addVectors(this.boundingBox.max,mo.max),this.boundingBox.expandByPoint(_o),this.boundingBox.expandByPoint(vo)):(this.boundingBox.expandByPoint(mo.min),this.boundingBox.expandByPoint(mo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&P(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new co);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)P(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new I,1/0);else if(e){let n=this.boundingSphere.center;if(mo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ho.setFromBufferAttribute(n),this.morphTargetsRelative?(_o.addVectors(mo.min,ho.min),vo.addVectors(mo.max,ho.max),mo.expandByPoint(_o),mo.expandByPoint(vo)):(mo.expandByPoint(ho.min),mo.expandByPoint(ho.max))}mo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)go.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(go));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)go.fromBufferAttribute(a,t),o&&(po.fromBufferAttribute(e,t),go.add(po)),r=Math.max(r,n.distanceToSquared(go))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&P(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){P(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new no(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new I,s[e]=new I;let l=new I,u=new I,d=new I,f=new F,p=new F,m=new F,h=new I,g=new I;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new I,b=new I,x=new I,S=new I;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new no(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new I,i=new I,a=new I,o=new I,s=new I,c=new I,l=new I,u=new I;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)go.fromBufferAttribute(e,t),go.normalize(),e.setXYZ(t,go.x,go.y,go.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new no(a,r,i)}if(this.index===null)return N(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},bo=new I,xo=new I,So=new vn,Co=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=bo.subVectors(n,t).cross(xo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(bo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||So.getNormalMatrix(e),r=this.coplanarPoint(bo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},wo=0,To=class extends on{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wo++}),this.uuid=un(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new L(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=St,this.stencilZFail=St,this.stencilZPass=St,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){N(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?N(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new L().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Co().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new F().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new F().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Eo=new I,es=new I,ts=new I,ns=new I,t=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Eo)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Eo.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Eo.copy(this.origin).addScaledVector(this.direction,t),Eo.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){es.copy(e).add(t).multiplyScalar(.5),ts.copy(t).sub(e).normalize(),ns.copy(this.origin).sub(es);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ts),o=ns.dot(this.direction),s=-ns.dot(ts),c=ns.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(es).addScaledVector(ts,d),f}intersectSphere(e,t){if(e.radius<0)return null;Eo.subVectors(e.center,this.origin);let n=Eo.dot(this.direction),r=Eo.dot(Eo)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Eo)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,ee,T,E,te,D,O,ne,re,ie;if(y>=b&&y>=x?(w=s,E=u,O=p,ie=g,s>=0?(S=c,C=l,ee=d,T=f,te=m,D=h,ne=_,re=v):(S=l,C=c,ee=f,T=d,te=h,D=m,ne=v,re=_)):b>=x?(w=c,E=d,O=m,ie=_,c>=0?(S=l,C=s,ee=f,T=u,te=h,D=p,ne=v,re=g):(S=s,C=l,ee=u,T=f,te=p,D=h,ne=g,re=v)):(w=l,E=f,O=h,ie=v,l>=0?(S=s,C=c,ee=u,T=d,te=p,D=m,ne=g,re=_):(S=c,C=s,ee=d,T=u,te=m,D=p,ne=_,re=g)),w===0)return null;let k=S/w,ae=C/w,oe=1/w,se=ee-k*E,A=T-ae*E,ce=te-k*O,le=D-ae*O,ue=ne-k*ie,de=re-ae*ie,fe=ue*le-de*ce,pe=se*de-A*ue,me=ce*A-le*se;if(r){if(fe<0||pe<0||me<0)return null}else if((fe<0||pe<0||me<0)&&(fe>0||pe>0||me>0))return null;let he=fe+pe+me;if(he===0)return null;let ge=oe*(fe*E+pe*O+me*ie);return(he>0?ge<0:ge>0)?null:this.at(ge/he,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},is=class extends To{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new L(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},as=new dr,os=new t,ss=new co,cs=new I,ls=new I,us=new I,ds=new I,fs=new I,ps=new I,ms=new I,hs=new F,gs=new F,_s=new F,vs=new or,ys=new or,bs=new I,xs=new I,Ss=class extends pi{constructor(e=new yo,t=new is){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){ys.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(vs.fromBufferAttribute(a[e],t),o?ys.addScaledVector(vs,r):ys.addScaledVector(vs.sub(n),r))}n.add(ys)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ss.copy(n.boundingSphere),ss.applyMatrix4(i),os.copy(e.ray).recast(e.near),ss.containsPoint(os.origin)===!1&&(os.intersectSphere(ss,cs)===null||os.origin.distanceToSquared(cs)>(e.far-e.near)**2)||(as.copy(i).invert(),os.copy(e.ray).applyMatrix4(as),(n.boundingBox===null||os.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,os)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=Cs(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=Cs(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=Cs(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=Cs(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Cs(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ls),e.getVertexAttribute(`position`,c,us),e.getVertexAttribute(`position`,l,ds);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;xs.copy(s),xs.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(xs);return c<n.near||c>n.far?null:{distance:c,point:xs.clone(),object:e}}(e,t,n,r,ls,us,ds,bs);if(u){let t=new I;la.getBarycoord(bs,ls,us,ds,t),i&&(e.getVertexAttribute(`uv`,s,hs),e.getVertexAttribute(`uv`,c,gs),e.getVertexAttribute(`uv`,l,_s),u.uv=new F().addScaledVector(hs,t.x).addScaledVector(gs,t.y).addScaledVector(_s,t.z)),a&&(e.getVertexAttribute(`uv1`,s,hs),e.getVertexAttribute(`uv1`,c,gs),e.getVertexAttribute(`uv1`,l,_s),u.uv1=new F().addScaledVector(hs,t.x).addScaledVector(gs,t.y).addScaledVector(_s,t.z)),o&&(e.getVertexAttribute(`normal`,s,fs),e.getVertexAttribute(`normal`,c,ps),e.getVertexAttribute(`normal`,l,ms),u.normal=new I().addScaledVector(fs,t.x).addScaledVector(ps,t.y).addScaledVector(ms,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new I,materialIndex:0};la.getNormal(ls,us,ds,n.normal),u.face=n,u.barycoord=t}return u}var ws=new or,Ts=new or,Es=new or,ec=new or,tc=new or,nc=new I,rc=new co,ic=new dr,ac=new t,oc=class extends Ss{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=ur,this.bindMatrix=new dr,this.bindMatrixInverse=new dr,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ua),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,nc),this.boundingBox.expandByPoint(nc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new co),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,nc),this.boundingSphere.expandByPoint(nc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rc.copy(this.boundingSphere),rc.applyMatrix4(r),e.ray.intersectsSphere(rc)!==!1&&(ic.copy(r).invert(),ac.copy(e.ray).applyMatrix4(ic),this.boundingBox===null||ac.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,ac))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(tc.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,tc),n.x=tc.x,n.y=tc.y,n.z=tc.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new or,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():N(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Ts.fromBufferAttribute(r.attributes.skinIndex,e),Es.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(ws.copy(t),t.set(0,0,0,0)):(ws.set(t.x,t.y,t.z,1),t.set(0,0,0)),ws.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=Es.getComponent(e);if(r!==0){let i=Ts.getComponent(e);ec.copy(ws).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(ec,r)}}return t.isVector4&&(t.w=ws.w),t.applyMatrix4(this.bindMatrixInverse)}},sc=class extends pi{constructor(){super(),this.isBone=!0,this.type=`Bone`}},cc=class extends ar{constructor(e=null,t=1,n=1,r,i,o,s,c,l=a,u=a,d,f){super(null,o,s,c,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},lc=new dr,uc=new dr,dc=class e{constructor(e=[],t=[]){this.uuid=un(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){N(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new dr)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new dr;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:uc;lc.multiplyMatrices(i,t[r]),lc.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new cc(t,e,e,T,_);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(N(`Skeleton: No bone found with UUID:`,r),i=new sc),this.bones.push(i),this.boneInverses.push(new dr().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},fc=class extends no{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},pc=new dr,mc=new dr,hc=[],gc=new ua,_c=new dr,vc=new Ss,yc=new co,bc=class extends Ss{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,_c)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ua),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,pc),gc.copy(e.boundingBox).applyMatrix4(pc),this.boundingBox.union(gc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new co),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,pc),yc.copy(e.boundingSphere).applyMatrix4(pc),this.boundingSphere.union(yc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(vc.geometry=this.geometry,vc.material=this.material,vc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yc.copy(this.boundingSphere),yc.applyMatrix4(n),e.ray.intersectsSphere(yc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,pc),mc.multiplyMatrices(n,pc),vc.matrixWorld=mc,vc.raycast(e,hc);for(let e=0,n=hc.length;e<n;e++){let n=hc[e];n.instanceId=i,n.object=this,t.push(n)}hc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new fc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new cc(new Float32Array(r*this.count),r,this.count,D,_));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},xc=new co,Sc=new F(.5,.5),Cc=new I,wc=class{constructor(e=new Co,t=new Co,n=new Co,r=new Co,i=new Co,a=new Co){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Tt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xc)}intersectsSprite(e){return xc.center.set(0,0,0),xc.radius=.7071067811865476+Sc.distanceTo(e.center),xc.applyMatrix4(e.matrixWorld),this.intersectsSphere(xc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Cc.x=r.normal.x>0?e.max.x:e.min.x,Cc.y=r.normal.y>0?e.max.y:e.min.y,Cc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Cc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Tc=new dr,Ec=class e{constructor(){this.coordinateSystem=Tt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Tc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new wc),n[e].setFromProjectionMatrix(Tc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new wc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},el=class extends ar{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},tl=class extends ar{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},nl=class extends ar{constructor(e,t,n=g,r,i,o,s=a,c=a,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new tr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},rl=class extends nl{constructor(e,t=g,n=301,r,i,o=a,s=a,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},il=class extends ar{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},al=class e extends yo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new R(c,3)),this.setAttribute(`normal`,new R(l,3)),this.setAttribute(`uv`,new R(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,ee=0,T=0,E=new I;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)E[e]=(s*v-b)*r,E[t]=o*i,E[n]=S,c.push(E.x,E.y,E.z),E[e]=0,E[t]=0,E[n]=m>0?1:-1,l.push(E.x,E.y,E.z),u.push(s/h),u.push(1-a/g),ee+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),T+=6}o.addGroup(f,T,_),f+=T,d+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ol=class e extends yo{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new I,g=new I;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new R(o,3)),this.setAttribute(`normal`,new R(s,3)),this.setAttribute(`uv`,new R(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},sl=class e extends yo{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new I,l=new F;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new R(a,3)),this.setAttribute(`normal`,new R(o,3)),this.setAttribute(`uv`,new R(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},cl=class e extends yo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new I,_=new I,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new R(u,3)),this.setAttribute(`normal`,new R(d,3)),this.setAttribute(`uv`,new R(f,2));function _(n){let i=p,a=new F,m=new I,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ll=class e extends cl{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ul=class e extends yo{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new I,r=new I,i=new I;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new I;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new I;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new I,t=new I,n=new I,r=new I,o=new F,s=new F,c=new F;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new R(i,3)),this.setAttribute(`normal`,new R(i.slice(),3)),this.setAttribute(`uv`,new R(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},dl=class e extends ul{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},fl=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){N(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new F:new I);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new I,r=[],i=[],a=[],o=new I,s=new dr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new I)}i[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(dn(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(dn(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},pl=class extends fl{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new F){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},n=class extends pl{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function r(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var gl=new I,_l=new I,vl=new r,yl=new r,bl=new r,xl=class extends fl{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new I){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(_l.subVectors(n[0],n[1]).add(n[0]),s=_l);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(gl.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=gl),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),vl.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),yl.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),bl.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(vl.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),yl.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),bl.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(vl.calc(o),yl.calc(o),bl.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new I().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Sl(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Cl(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function wl(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var Tl=class extends fl{constructor(e=new F,t=new F,n=new F,r=new F){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new F){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(wl(e,n.x,r.x,i.x,a.x),wl(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},El=class extends fl{constructor(e=new I,t=new I,n=new I,r=new I){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new I){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(wl(e,n.x,r.x,i.x,a.x),wl(e,n.y,r.y,i.y,a.y),wl(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},eu=class extends fl{constructor(e=new F,t=new F){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new F){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tu=class extends fl{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new I){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nu=class extends fl{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=this.v0,r=this.v1,i=this.v2;return t.set(Cl(e,n.x,r.x,i.x),Cl(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ru=class extends fl{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=this.v0,r=this.v1,i=this.v2;return t.set(Cl(e,n.x,r.x,i.x),Cl(e,n.y,r.y,i.y),Cl(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},iu=class extends fl{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new F){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(Sl(a,o.x,s.x,c.x,l.x),Sl(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new F().fromArray(n))}return this}},au=Object.freeze({__proto__:null,ArcCurve:n,CatmullRomCurve3:xl,CubicBezierCurve:Tl,CubicBezierCurve3:El,EllipseCurve:pl,LineCurve:eu,LineCurve3:tu,QuadraticBezierCurve:nu,QuadraticBezierCurve3:ru,SplineCurve:iu}),ou=class extends fl{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new au[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new au[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},su=class extends ou{constructor(e){super(),this.type=`Path`,this.currentPoint=new F,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new eu(this.currentPoint.clone(),new F(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new nu(this.currentPoint.clone(),new F(e,t),new F(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Tl(this.currentPoint.clone(),new F(e,t),new F(n,r),new F(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new iu([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new pl(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},cu=class extends su{constructor(e){super(e),this.uuid=un(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new su().fromJSON(n))}return this}};function lu(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=uu(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=uu(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(xu(o))}i.sort(_u);for(let e=0;e<i.length;e++)n=vu(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return fu(a,o,n,s,c,l,0),o}function uu(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=ad(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=ad(i/r|0,e[i],e[i+1],a);return a&&Eu(a,a.next)&&(od(a),a=a.next),a}function du(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Eu(n,n.next)||Tu(n.prev,n,n.next)===0)){if(od(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function fu(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=bu(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?mu(e,r,i,a):pu(e))t.push(c.i,e.i,l.i),od(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=hu(du(e),t),fu(e,t,n,r,i,a,2)):o===2&&gu(e,t,n,r,i,a):fu(du(e),t,n,r,i,a,1);break}}}function pu(e){let t=e.prev,n=e.next;if(Tu(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&Cu(r,o,i,s,a,c,p.x,p.y)&&Tu(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function mu(e,t,n,r){let i=e.prev,a=e.next;if(Tu(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=bu(f,p,t,n,r),_=bu(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&Cu(o,l,s,u,c,d,v.x,v.y)&&Tu(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&Cu(o,l,s,u,c,d,y.x,y.y)&&Tu(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&Cu(o,l,s,u,c,d,v.x,v.y)&&Tu(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&Cu(o,l,s,u,c,d,y.x,y.y)&&Tu(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function hu(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Eu(r,i)&&ed(r,n,n.next,i)&&rd(r,i)&&rd(i,r)&&(t.push(r.i,n.i,i.i),od(n),od(n.next),n=e=i),n=n.next}while(n!==e);return du(n)}function gu(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&wu(o,e)){let s=id(o,e);o=du(o,o.next),s=du(s,s.next),fu(o,t,n,r,i,a,0),fu(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function _u(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function vu(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Eu(e,n))return n;do{if(Eu(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Su(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);rd(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&yu(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=id(n,e);return du(r,r.next),du(n,n.next)}function yu(e,t){return Tu(e.prev,e,t.prev)<0&&Tu(t.next,e,e.next)<0}function bu(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function xu(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Su(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Cu(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Su(e,t,n,r,i,a,o,s)}function wu(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&ed(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(rd(e,t)&&rd(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(Tu(e.prev,e,t.prev)||Tu(e,t.prev,t))||Eu(e,t)&&Tu(e.prev,e,e.next)>0&&Tu(t.prev,t,t.next)>0)}function Tu(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Eu(e,t){return e.x===t.x&&e.y===t.y}function ed(e,t,n,r){let i=nd(Tu(e,t,n)),a=nd(Tu(e,t,r)),o=nd(Tu(n,r,e)),s=nd(Tu(n,r,t));return!!(i!==a&&o!==s||i===0&&td(e,n,t)||a===0&&td(e,r,t)||o===0&&td(n,e,r)||s===0&&td(n,t,r))}function td(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function nd(e){return e>0?1:e<0?-1:0}function rd(e,t){return Tu(e.prev,e,e.next)<0?Tu(e,t,e.next)>=0&&Tu(e,e.prev,t)>=0:Tu(e,t,e.prev)<0||Tu(e,e.next,t)<0}function id(e,t){let n=sd(e.i,e.x,e.y),r=sd(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function ad(e,t,n,r){let i=sd(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function od(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function sd(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var cd=class{static triangulate(e,t,n=2){return lu(e,t,n)}},ld=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];ud(e),dd(n,e);let a=e.length;t.forEach(ud);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,dd(n,t[e]);let o=cd.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function ud(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function dd(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var fd=class e extends yo{constructor(e=new cu([new F(.5,.5),new F(-.5,.5),new F(-.5,-.5),new F(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new R(r,3)),this.setAttribute(`uv`,new R(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?pd:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new I,b=new I,x=new I}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;ld.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];ld.isClockWise(t)&&(w[e]=t.reverse())}function ee(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}ee(C),w.forEach(ee);let T=w.length,E=C;for(let e=0;e<T;e++){let t=w[e];C=C.concat(t)}function te(e,t,n){return t||P(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let D=C.length;function O(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new F(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new F(r/a,i/a)}let ne=[];for(let e=0,t=E.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),ne[e]=O(E[e],E[n],E[r]);let re=[],ie,k=ne.concat();for(let e=0,t=T;e<t;e++){let t=w[e];ie=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),ie[e]=O(t[e],t[r],t[i]);re.push(ie),k=k.concat(ie)}let ae;if(p===0)ae=ld.triangulateShape(E,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=E.length;t<n;t++){let n=te(E[t],ne[t],a);ce(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=T;e<n;e++){let n=w[e];ie=re[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=te(n[e],ie[e],a);ce(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ae=ld.triangulateShape(e,t)}let oe=ae.length,se=d+f;for(let e=0;e<D;e++){let t=l?te(C[e],k[e],se):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ce(x.x,x.y,x.z)):ce(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<D;t++){let n=l?te(C[t],k[t],se):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ce(x.x,x.y,x.z)):ce(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=E.length;e<t;e++){let t=te(E[e],ne[e],r);ce(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];ie=re[e];for(let e=0,i=t.length;e<i;e++){let i=te(t[e],ie[e],r);_?ce(i.x,i.y+g[s-1].y,g[s-1].x+n):ce(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=D*e;for(let e=0;e<oe;e++){let n=ae[e];le(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=D*e;for(let e=0;e<oe;e++){let n=ae[e];le(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<oe;e++){let t=ae[e];le(t[2],t[1],t[0])}for(let e=0;e<oe;e++){let t=ae[e];le(t[0]+D*s,t[1]+D*s,t[2]+D*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;A(E,t),t+=E.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];A(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function A(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=D*e,a=D*(e+1);ue(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ce(e,t,n){a.push(e),a.push(t),a.push(n)}function le(e,t,i){de(e),de(t),de(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);fe(o[0]),fe(o[1]),fe(o[2])}function ue(e,t,i,a){de(e),de(t),de(a),de(t),de(i),de(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);fe(s[0]),fe(s[1]),fe(s[3]),fe(s[1]),fe(s[2]),fe(s[3])}function de(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function fe(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new au[i.type]().fromJSON(i)),new e(r,t.options)}},pd={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new F(a,o),new F(s,c),new F(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new F(o,1-c),new F(l,1-d),new F(f,1-m),new F(h,1-_)]:[new F(s,1-c),new F(u,1-d),new F(p,1-m),new F(g,1-_)]}},md=class e extends ul{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},hd=class e extends yo{constructor(e=[new F(0,-.5),new F(.5,0),new F(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=dn(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new I,d=new F,f=new I,p=new I,m=new I,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new R(a,3)),this.setAttribute(`uv`,new R(o,2)),this.setAttribute(`normal`,new R(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},gd=class e extends yo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new R(p,3)),this.setAttribute(`normal`,new R(m,3)),this.setAttribute(`uv`,new R(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},_d=class e extends yo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new I,d=new I,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new R(p,3)),this.setAttribute(`normal`,new R(m,3)),this.setAttribute(`uv`,new R(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},vd=class e extends yo{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new I,f=new I,p=new I;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new R(c,3)),this.setAttribute(`normal`,new R(l,3)),this.setAttribute(`uv`,new R(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},yd=class e extends yo{constructor(e=new ru(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,s=new I,c=new F,l=new I,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new R(u,3)),this.setAttribute(`normal`,new R(d,3)),this.setAttribute(`uv`,new R(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new au[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function bd(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Sd(i))i.isRenderTargetTexture?(N(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Sd(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function xd(e){let t={};for(let n=0;n<e.length;n++){let r=bd(e[n]);for(let e in r)t[e]=r[e]}return t}function Sd(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Cd(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Sn.workingColorSpace}var wd={clone:bd,merge:xd},Td=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ed=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ef=class extends To{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Td,this.fragmentShader=Ed,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bd(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new L().setHex(r.value);break;case`v2`:this.uniforms[n].value=new F().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new I().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new or().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new vn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new dr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},tf=class extends ef{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},nf=class extends To{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=_t,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},rf=class extends To{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function af(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function of(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var sf=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},cf=class extends sf{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ht,endingEnd:ht}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case gt:i=e,o=2*t-n;break;case M:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case gt:a=e,s=2*n-t;break;case M:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},lf=class extends sf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},uf=class extends sf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},df=class extends sf{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=mf(n,t,g,y,r);i[p]=ff(x,o,_,b,m)}return i}};function ff(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function pf(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function mf(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=ff(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=pf(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var hf=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=af(t,this.TimeBufferType),this.values=af(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:af(e.times,Array),values:af(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),of(e.settings)&&(n.settings={inTangents:af(e.settings.inTangents,Array),outTangents:af(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new uf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new df(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ft:t=this.InterpolantFactoryMethodDiscrete;break;case pt:t=this.InterpolantFactoryMethodLinear;break;case j:t=this.InterpolantFactoryMethodSmooth;break;case mt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return N(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ft;case this.InterpolantFactoryMethodLinear:return pt;case this.InterpolantFactoryMethodSmooth:return j;case this.InterpolantFactoryMethodBezier:return mt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;of(this.settings)&&(gf(this.settings.inTangents,e),gf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;of(this.settings)&&(_f(this.settings.inTangents,e),_f(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(P(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(P(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){P(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){P(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){P(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===j,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,of(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function gf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function _f(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}hf.prototype.ValueTypeName=``,hf.prototype.TimeBufferType=Float32Array,hf.prototype.ValueBufferType=Float32Array,hf.prototype.DefaultInterpolation=pt;var vf=class extends hf{constructor(e,t,n){super(e,t,n)}};vf.prototype.ValueTypeName=`bool`,vf.prototype.ValueBufferType=Array,vf.prototype.DefaultInterpolation=ft,vf.prototype.InterpolantFactoryMethodLinear=void 0,vf.prototype.InterpolantFactoryMethodSmooth=void 0;var yf=class extends hf{constructor(e,t,n,r){super(e,t,n,r)}};yf.prototype.ValueTypeName=`color`;var bf=class extends hf{constructor(e,t,n,r){super(e,t,n,r)}};bf.prototype.ValueTypeName=`number`;var xf=class extends sf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)hn.slerpFlat(i,0,a,c-o,a,c,s);return i}},Sf=class extends hf{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new xf(this.times,this.values,this.getValueSize(),e)}};Sf.prototype.ValueTypeName=`quaternion`,Sf.prototype.InterpolantFactoryMethodSmooth=void 0;var Cf=class extends hf{constructor(e,t,n){super(e,t,n)}};Cf.prototype.ValueTypeName=`string`,Cf.prototype.ValueBufferType=Array,Cf.prototype.DefaultInterpolation=ft,Cf.prototype.InterpolantFactoryMethodLinear=void 0,Cf.prototype.InterpolantFactoryMethodSmooth=void 0;var wf=class extends hf{constructor(e,t,n,r){super(e,t,n,r)}};wf.prototype.ValueTypeName=`vector`;var Tf=new I,Ef=new hn,ep=new I,tp=class extends pi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new dr,this.projectionMatrix=new dr,this.projectionMatrixInverse=new dr,this.coordinateSystem=Tt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Tf,Ef,ep),ep.x===1&&ep.y===1&&ep.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tf,Ef,ep.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Tf,Ef,ep),ep.x===1&&ep.y===1&&ep.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tf,Ef,ep.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},np=new I,rp=new F,ip=new F,ap=class extends tp{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ln*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(cn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ln*2*Math.atan(Math.tan(cn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){np.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(np.x,np.y).multiplyScalar(-e/np.z),np.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(np.x,np.y).multiplyScalar(-e/np.z)}getViewSize(e,t){return this.getViewBounds(e,rp,ip),t.subVectors(ip,rp)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(cn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},op=class extends tp{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},sp=class extends yo{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},cp=-90,lp=1,up=class extends pi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ap(cp,lp,e,t);r.layers=this.layers,this.add(r);let i=new ap(cp,lp,e,t);i.layers=this.layers,this.add(i);let a=new ap(cp,lp,e,t);a.layers=this.layers,this.add(a);let o=new ap(cp,lp,e,t);o.layers=this.layers,this.add(o);let s=new ap(cp,lp,e,t);s.layers=this.layers,this.add(s);let c=new ap(cp,lp,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},dp=class extends ap{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},fp=RegExp(`[\\[\\]\\.:\\/]`,`g`),pp=`[^\\[\\]\\.:\\/]`,mp=`((?:WC+[\\/:])*)`.replace(`WC`,pp),hp=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,pp),gp=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,pp),_p=RegExp(`^`+mp+`([^\\[\\]:\\/]+)?`+hp+gp+`$`),vp=[`material`,`materials`,`bones`,`map`],yp=[`__proto__`,`constructor`,`prototype`],bp=class{constructor(e,t,n){let r=n||xp.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xp=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(fp,``)}static parseTrackName(e){let t=_p.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);vp.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){N(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(yp.includes(r)||yp.includes(n.objectIndex)||yp.includes(i)||yp.includes(a)){P(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){P(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){P(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){P(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){P(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){P(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){P(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){P(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){P(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){P(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){P(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){P(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function Sp(e,t,n,r){let i=function(e){switch(e){case d:case f:return{byteLength:1,components:1};case m:case p:case v:return{byteLength:2,components:1};case y:case b:return{byteLength:2,components:4};case g:case h:case _:return{byteLength:4,components:1};case S:case C:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case w:return e*t;case D:case O:return e*t/i.components*i.byteLength;case ne:case re:return e*t*2/i.components*i.byteLength;case ee:return e*t*3/i.components*i.byteLength;case T:case ie:return e*t*4/i.components*i.byteLength;case k:case ae:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case oe:case se:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ce:case ue:return Math.max(e,16)*Math.max(t,8)/4;case A:case le:return Math.max(e,8)*Math.max(t,8)/2;case de:case fe:case me:case he:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case pe:case ge:case _e:case ve:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ye:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case be:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Ce:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case we:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Te:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ee:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case et:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case tt:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case nt:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case rt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case it:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case at:case ot:case st:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ct:case lt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ut:case dt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}xp.Composite=bp,xp.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},xp.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},xp.prototype.GetterByBindingType=[xp.prototype._getValue_direct,xp.prototype._getValue_array,xp.prototype._getValue_arrayElement,xp.prototype._getValue_toArray],xp.prototype.SetterByBindingTypeAndVersioning=[[xp.prototype._setValue_direct,xp.prototype._setValue_direct_setNeedsUpdate,xp.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xp.prototype._setValue_array,xp.prototype._setValue_array_setNeedsUpdate,xp.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xp.prototype._setValue_arrayElement,xp.prototype._setValue_arrayElement_setNeedsUpdate,xp.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xp.prototype._setValue_fromArray,xp.prototype._setValue_fromArray_setNeedsUpdate,xp.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?N(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function Cp(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function wp(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var Tp={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Ep=class extends cr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new el(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new al(5,5,5),i=new ef({name:`CubemapFromEquirect`,uniforms:bd(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Ss(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=c),new up(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},em=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new up(1,10,null),this._boxMesh=new Ss(new al(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=im(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=im(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function tm(e,t,n){return new Ep(e,{minFilter:u,generateMipmaps:t,type:v,colorSpace:yt,depthBuffer:n})}function nm(e,t,n){return new ef({name:e,uniforms:t,vertexShader:Tp.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function rm(e){return nm(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function im(e){return nm(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var am=256,om=256,sm=512,cm=class{constructor(e){this._cubeMapGenerator=new em(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(pn(6/i),16),am),o=Math.min(2*a,om),s=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-s*s/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=tm(a,!1,!1),n.texture.minFilter=c);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=nm(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(pn(n),om),sm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=tm(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},z={common:{diffuse:{value:new L(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new vn},alphaMap:{value:null},alphaMapTransform:{value:new vn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vn}},envmap:{envMap:{value:null},envMapRotation:{value:new vn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vn},normalScale:{value:new F(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new L(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new L(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vn},alphaTest:{value:0},uvTransform:{value:new vn}},sprite:{diffuse:{value:new L(0xffffff)},opacity:{value:1},center:{value:new F(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vn},alphaMap:{value:null},alphaMapTransform:{value:new vn},alphaTest:{value:0}}},lm={basic:{uniforms:xd([z.common,z.specularmap,z.envmap,z.aomap,z.lightmap,z.fog]),vertexShader:Tp.meshbasic_vert,fragmentShader:Tp.meshbasic_frag},lambert:{uniforms:xd([z.common,z.specularmap,z.envmap,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.fog,z.lights,{emissive:{value:new L(0)},envMapIntensity:{value:1}}]),vertexShader:Tp.meshlambert_vert,fragmentShader:Tp.meshlambert_frag},phong:{uniforms:xd([z.common,z.specularmap,z.envmap,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.fog,z.lights,{emissive:{value:new L(0)},specular:{value:new L(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Tp.meshphong_vert,fragmentShader:Tp.meshphong_frag},standard:{uniforms:xd([z.common,z.envmap,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.roughnessmap,z.metalnessmap,z.fog,z.lights,{emissive:{value:new L(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tp.meshphysical_vert,fragmentShader:Tp.meshphysical_frag},toon:{uniforms:xd([z.common,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.gradientmap,z.fog,z.lights,{emissive:{value:new L(0)}}]),vertexShader:Tp.meshtoon_vert,fragmentShader:Tp.meshtoon_frag},matcap:{uniforms:xd([z.common,z.bumpmap,z.normalmap,z.displacementmap,z.fog,{matcap:{value:null}}]),vertexShader:Tp.meshmatcap_vert,fragmentShader:Tp.meshmatcap_frag},points:{uniforms:xd([z.points,z.fog]),vertexShader:Tp.points_vert,fragmentShader:Tp.points_frag},dashed:{uniforms:xd([z.common,z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tp.linedashed_vert,fragmentShader:Tp.linedashed_frag},depth:{uniforms:xd([z.common,z.displacementmap]),vertexShader:Tp.depth_vert,fragmentShader:Tp.depth_frag},normal:{uniforms:xd([z.common,z.bumpmap,z.normalmap,z.displacementmap,{opacity:{value:1}}]),vertexShader:Tp.meshnormal_vert,fragmentShader:Tp.meshnormal_frag},sprite:{uniforms:xd([z.sprite,z.fog]),vertexShader:Tp.sprite_vert,fragmentShader:Tp.sprite_frag},background:{uniforms:{uvTransform:{value:new vn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tp.background_vert,fragmentShader:Tp.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vn}},vertexShader:Tp.backgroundCube_vert,fragmentShader:Tp.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tp.cube_vert,fragmentShader:Tp.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tp.equirect_vert,fragmentShader:Tp.equirect_frag},distance:{uniforms:xd([z.common,z.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tp.distance_vert,fragmentShader:Tp.distance_frag},shadow:{uniforms:xd([z.lights,z.fog,{color:{value:new L(0)},opacity:{value:1}}]),vertexShader:Tp.shadow_vert,fragmentShader:Tp.shadow_frag}};lm.physical={uniforms:xd([lm.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vn},clearcoatNormalScale:{value:new F(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new vn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vn},sheen:{value:0},sheenColor:{value:new L(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vn},transmissionSamplerSize:{value:new F},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vn},attenuationDistance:{value:0},attenuationColor:{value:new L(0)},specularColor:{value:new L(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vn},anisotropyVector:{value:new F},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vn}}]),vertexShader:Tp.meshphysical_vert,fragmentShader:Tp.meshphysical_frag};var um={r:0,b:0,g:0},dm=new dr,fm=new vn;fm.set(-1,0,0,0,1,0,0,0,1);function pm(e,t,n,r,i,a){let o=new L(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new cm(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(um,Cd(e)),n.buffers.color.setClear(um.r,um.g,um.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new Ss(new al(1,1,1),new ef({name:`BackgroundCubeMaterial`,uniforms:bd(lm.backgroundCube.uniforms),vertexShader:lm.backgroundCube.vertexShader,fragmentShader:lm.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(dm.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(fm),l.material.toneMapped=Sn.getTransfer(i.colorSpace)!==xt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Ss(new gd(2,2),new ef({name:`BackgroundMaterial`,uniforms:bd(lm.background.uniforms),vertexShader:lm.background.vertexShader,fragmentShader:lm.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Sn.getTransfer(i.colorSpace)!==xt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function mm(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function hm(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function gm(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(N(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&N(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&N(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function _m(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Co,s=new vn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var vm=256,ym=3,bm=20,xm=256,Sm=16,Cm=3,wm=new I,Tm=new L,Em=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new em(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=wm}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Tm));let h=new up(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(vm,pn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?vm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=tm(e,!1,!1),n=Math.log2(e)-ym;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=tm(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=nm(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${xm}u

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
	`),this._integrationMaterial=nm(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Sm}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Sm);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Cm)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(xm*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=nm(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${bm}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function eh(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new Em(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new Em(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new Ep(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function th(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&rn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function nh(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?io:ro)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function rh(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ih(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:P(`WebGLInfo: Unknown draw mode:`,r)}}}}function ah(e,t,n){let r=new WeakMap,i=new or;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new lr(h,p,m,u);g.type=_,g.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function y(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:g,size:new F(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function oh(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var sh={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function ch(e,t,n,r,i,a){let o=new cr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new yo;u.setAttribute(`position`,new R([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new R([0,2,0,0,2,0],2));let d=new tf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ss(u,d),p=new op(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,y=null,b=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,S=b.length>0&&b[0].isRenderPass===!0;let t=o.width,n=o.height;b.length>0&&s===null&&(s=new cr(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}),c=new cr(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new nl(t,n),a===!0&&(l.format=te,l.type=x)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&b.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<b.length;t++){let a=b[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Sn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=sh[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var lh=new ar,uh=new nl(1,1),dh=new rl(1),fh=new lr,ph=new e,mh=new el,hh=[],gh=[],_h=new Float32Array(16),vh=new Float32Array(9),yh=new Float32Array(4);function bh(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=hh[i];if(a===void 0&&(a=new Float32Array(i),hh[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function xh(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Sh(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Ch(e,t){let n=gh[t];n===void 0&&(n=new Int32Array(t),gh[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function wh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Th(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(xh(n,t))return;e.uniform2fv(this.addr,t),Sh(n,t)}}function Eh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(xh(n,t))return;e.uniform3fv(this.addr,t),Sh(n,t)}}function eg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(xh(n,t))return;e.uniform4fv(this.addr,t),Sh(n,t)}}function tg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(xh(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Sh(n,t)}else{if(xh(n,r))return;yh.set(r),e.uniformMatrix2fv(this.addr,!1,yh),Sh(n,r)}}function ng(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(xh(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Sh(n,t)}else{if(xh(n,r))return;vh.set(r),e.uniformMatrix3fv(this.addr,!1,vh),Sh(n,r)}}function rg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(xh(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Sh(n,t)}else{if(xh(n,r))return;_h.set(r),e.uniformMatrix4fv(this.addr,!1,_h),Sh(n,r)}}function ig(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ag(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(xh(n,t))return;e.uniform2iv(this.addr,t),Sh(n,t)}}function og(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(xh(n,t))return;e.uniform3iv(this.addr,t),Sh(n,t)}}function sg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(xh(n,t))return;e.uniform4iv(this.addr,t),Sh(n,t)}}function cg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function lg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(xh(n,t))return;e.uniform2uiv(this.addr,t),Sh(n,t)}}function ug(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(xh(n,t))return;e.uniform3uiv(this.addr,t),Sh(n,t)}}function dg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(xh(n,t))return;e.uniform4uiv(this.addr,t),Sh(n,t)}}function fg(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function pg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?fg(uh):lh,n.setTexture2D(t||a,i)}function mg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ph,i)}function hg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?fg(dh):mh,n.setTextureCube(t||a,i)}function gg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||fh,i)}function _g(e,t){e.uniform1fv(this.addr,t)}function vg(e,t){let n=bh(t,this.size,2);e.uniform2fv(this.addr,n)}function yg(e,t){let n=bh(t,this.size,3);e.uniform3fv(this.addr,n)}function bg(e,t){let n=bh(t,this.size,4);e.uniform4fv(this.addr,n)}function xg(e,t){let n=bh(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Sg(e,t){let n=bh(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Cg(e,t){let n=bh(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function wg(e,t){e.uniform1iv(this.addr,t)}function Tg(e,t){e.uniform2iv(this.addr,t)}function Eg(e,t){e.uniform3iv(this.addr,t)}function e_(e,t){e.uniform4iv(this.addr,t)}function t_(e,t){e.uniform1uiv(this.addr,t)}function n_(e,t){e.uniform2uiv(this.addr,t)}function r_(e,t){e.uniform3uiv(this.addr,t)}function i_(e,t){e.uniform4uiv(this.addr,t)}function a_(e,t,n){let r=this.cache,i=t.length,a=Ch(n,i),o;xh(r,a)||(e.uniform1iv(this.addr,a),Sh(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?fg(uh):lh;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function o_(e,t,n){let r=this.cache,i=t.length,a=Ch(n,i);xh(r,a)||(e.uniform1iv(this.addr,a),Sh(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ph,a[e])}function s_(e,t,n){let r=this.cache,i=t.length,a=Ch(n,i),o;xh(r,a)||(e.uniform1iv(this.addr,a),Sh(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?fg(dh):mh;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function c_(e,t,n){let r=this.cache,i=t.length,a=Ch(n,i);xh(r,a)||(e.uniform1iv(this.addr,a),Sh(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||fh,a[e])}var l_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return wh;case 35664:return Th;case 35665:return Eh;case 35666:return eg;case 35674:return tg;case 35675:return ng;case 35676:return rg;case 5124:case 35670:return ig;case 35667:case 35671:return ag;case 35668:case 35672:return og;case 35669:case 35673:return sg;case 5125:return cg;case 36294:return lg;case 36295:return ug;case 36296:return dg;case 35678:case 36198:case 36298:case 36306:case 35682:return pg;case 35679:case 36299:case 36307:return mg;case 35680:case 36300:case 36308:case 36293:return hg;case 36289:case 36303:case 36311:case 36292:return gg}}(t.type)}},u_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return _g;case 35664:return vg;case 35665:return yg;case 35666:return bg;case 35674:return xg;case 35675:return Sg;case 35676:return Cg;case 5124:case 35670:return wg;case 35667:case 35671:return Tg;case 35668:case 35672:return Eg;case 35669:case 35673:return e_;case 5125:return t_;case 36294:return n_;case 36295:return r_;case 36296:return i_;case 35678:case 36198:case 36298:case 36306:case 35682:return a_;case 35679:case 36299:case 36307:return o_;case 35680:case 36300:case 36308:case 36293:return s_;case 36289:case 36303:case 36311:case 36292:return c_}}(t.type)}},d_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},f_=/(\w+)(\])?(\[|\.)?/g;function p_(e,t){e.seq.push(t),e.map[t.id]=t}function m_(e,t,n){let r=e.name,i=r.length;for(f_.lastIndex=0;;){let a=f_.exec(r),o=f_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){p_(n,l===void 0?new l_(s,e,t):new u_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new d_(s),p_(n,e)),n=e}}}var h_=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);m_(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function g_(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var __=37297,v_=0,y_=new vn;function b_(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var x_={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},S_=new I;function C_(e){return e!==``}function w_(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function T_(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var E_=/^[ \t]*#include +<([\w\d./]+)>/gm;function e1(e){return e.replace(E_,t1)}function t1(e,t){let n=Tp[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return e1(n)}var n1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function r1(e){return e.replace(n1,i1)}function i1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function a1(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var o1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},s1={302:`ENVMAP_MODE_REFRACTION`},c1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function l1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return o1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:s1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:c1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(C_).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(C_).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(C_).join(`
`)).length>0&&(g+=`
`)):(h=[a1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(C_).join(`
`),g=[a1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Tp.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=x_[t];return n===void 0?(N(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Tp.colorspace_pars_fragment,function(e,t){let n=function(e){Sn._getMatrix(y_,Sn.workingColorSpace,e);let t=`mat3( ${y_.elements.map(e=>e.toFixed(4))} )`;switch(Sn.getTransfer(e)){case bt:return[t,`LinearTransferOETF`];case xt:return[t,`sRGBTransferOETF`];default:return N(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(Sn.getLuminanceCoefficients(S_),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${S_.x.toFixed(4)}, ${S_.y.toFixed(4)}, ${S_.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(C_).join(`
`)),o=e1(o),o=w_(o,n),o=T_(o,n),s=e1(s),s=w_(s,n),s=T_(s,n),o=r1(o),s=r1(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=g_(i,i.VERTEX_SHADER,v),x=g_(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=b_(i,b,`vertex`),n=b_(i,x,`fragment`);P(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):N(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new h_(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let ee=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return ee===!1&&(ee=i.getProgramParameter(m,__)),ee},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=v_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var u1=0,d1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new f1(e),t.set(e,n)),n}},f1=class{constructor(e){this.id=u1++,this.code=e,this.usedTimes=0}};function p1(e,t,n,r,i,a){let o=new Sr,s=new d1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&N(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,ee=w===void 0?0:w.length,T=0,E,te,D,O;if(v.morphAttributes.position!==void 0&&(T=1),v.morphAttributes.normal!==void 0&&(T=2),v.morphAttributes.color!==void 0&&(T=3),S){let e=lm[S];E=e.vertexShader,te=e.fragmentShader}else{E=i.vertexShader,te=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),D=e.id,O=t.id}let ne=e.getRenderTarget(),re=e.state.buffers.depth.getReversed(),ie=m.isInstancedMesh===!0,k=m.isBatchedMesh===!0,ae=!!i.map,oe=!!i.matcap,se=!!x,A=se&&x.isPMREMTexture===!0,ce=!!i.aoMap,le=!!i.lightMap,ue=!!i.bumpMap&&i.wireframe===!1,de=!!i.normalMap,fe=!!i.displacementMap,pe=!!i.emissiveMap,me=!!i.metalnessMap,he=!!i.roughnessMap,ge=i.anisotropy>0,_e=i.clearcoat>0,ve=i.diffuseRoughness>0,ye=i.dispersion>0,be=i.retroreflectivity>0,xe=i.iridescence>0,Se=i.sheen>0,Ce=i.transmission>0,we=ge&&!!i.anisotropyMap,Te=_e&&!!i.clearcoatMap,Ee=_e&&!!i.clearcoatNormalMap,et=_e&&!!i.clearcoatRoughnessMap,tt=ve&&!!i.diffuseRoughnessMap,nt=xe&&!!i.iridescenceMap,rt=xe&&!!i.iridescenceThicknessMap,it=Se&&!!i.sheenColorMap,at=Se&&!!i.sheenRoughnessMap,ot=!!i.specularMap,st=!!i.specularColorMap,ct=!!i.specularIntensityMap,lt=Ce&&!!i.transmissionMap,ut=Ce&&!!i.thicknessMap,dt=!!i.gradientMap,ft=!!i.alphaMap,pt=i.alphaTest>0,j=!!i.alphaHash,mt=!!i.extensions,ht=0;i.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(ht=e.toneMapping);let gt=A?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,M={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:te,defines:i.defines,customVertexShaderID:D,customFragmentShaderID:O,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:k,batchingColor:k&&m._colorsTexture!==null,instancing:ie,instancingColor:ie&&m.instanceColor!==null,instancingMorph:ie&&m.morphTexture!==null,outputColorSpace:ne===null?e.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Sn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ae,matcap:oe,envMap:se,envMapMode:se&&x.mapping,envMapPMREM:A,envMapMaxLod:A?gt.length-1:null,envMapSize:A?gt[0].width:null,aoMap:ce,lightMap:le,bumpMap:ue,normalMap:de,displacementMap:fe,emissiveMap:pe,normalMapObjectSpace:de&&i.normalMapType===1,normalMapTangentSpace:de&&i.normalMapType===0,packedNormalMap:de&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:me,roughnessMap:he,anisotropy:ge,anisotropyMap:we,clearcoat:_e,clearcoatMap:Te,clearcoatNormalMap:Ee,clearcoatRoughnessMap:et,diffuseRoughness:ve,diffuseRoughnessMap:tt,dispersion:ye,retroreflection:be,iridescence:xe,iridescenceMap:nt,iridescenceThicknessMap:rt,sheen:Se,sheenColorMap:it,sheenRoughnessMap:at,specularMap:ot,specularColorMap:st,specularIntensityMap:ct,transmission:Ce,transmissionMap:lt,thicknessMap:ut,gradientMap:dt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ft,alphaTest:pt,alphaHash:j,combine:i.combine,mapUv:ae&&p(i.map.channel),aoMapUv:ce&&p(i.aoMap.channel),lightMapUv:le&&p(i.lightMap.channel),bumpMapUv:ue&&p(i.bumpMap.channel),normalMapUv:de&&p(i.normalMap.channel),displacementMapUv:fe&&p(i.displacementMap.channel),emissiveMapUv:pe&&p(i.emissiveMap.channel),metalnessMapUv:me&&p(i.metalnessMap.channel),roughnessMapUv:he&&p(i.roughnessMap.channel),anisotropyMapUv:we&&p(i.anisotropyMap.channel),clearcoatMapUv:Te&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ee&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:it&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:at&&p(i.sheenRoughnessMap.channel),specularMapUv:ot&&p(i.specularMap.channel),specularColorMapUv:st&&p(i.specularColorMap.channel),specularIntensityMapUv:ct&&p(i.specularIntensityMap.channel),transmissionMapUv:lt&&p(i.transmissionMap.channel),thicknessMapUv:ut&&p(i.thicknessMap.channel),alphaMapUv:ft&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(de||ge),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ae||ft),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&de===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:re,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ht,decodeVideoTexture:ae&&i.map.isVideoTexture===!0&&Sn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:pe&&i.emissiveMap.isVideoTexture===!0&&Sn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:mt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(mt&&i.extensions.multiDraw===!0||k)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return M.vertexUv1s=c.has(1),M.vertexUv2s=c.has(2),M.vertexUv3s=c.has(3),c.clear(),M},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=lm[t];n=wd.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new l1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function m1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function h1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function g1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function _1(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||h1),r.length>1&&r.sort(t||g1),i.length>1&&i.sort(t||g1)}}}function v1(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new _1,e.set(t,[i])):n>=r.length?(i=new _1,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function y1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new I,color:new L};break;case`SpotLight`:n={position:new I,direction:new I,color:new L,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new I,color:new L,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new I,skyColor:new L,groundColor:new L};break;case`RectAreaLight`:n={color:new L,position:new I,halfWidth:new I,halfHeight:new I}}return e[t.id]=n,n}}}var b1=0;function x1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function S1(e){let t=new y1,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new F};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new F,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new I,a=new dr,o=new dr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(x1);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,ee=null;if(x.shadow&&x.shadow.map&&(ee=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=ee;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=ee,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=ee,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=ee,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=z.LTC_FLOAT_1,r.rectAreaLTC2=z.LTC_FLOAT_2):(r.rectAreaLTC1=z.LTC_HALF_1,r.rectAreaLTC2=z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=b1++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function C1(e){let t=new S1(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function w1(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new C1(e),t.set(n,[a])):r>=i.length?(a=new C1(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var T1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E1=`uniform sampler2D shadow_pass;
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
}`,e0=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],t0=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],n0=new dr,r0=new I,i0=new I;function a0(e,t,n){let r=new wc,i=new F,o=new F,s=new or,l=new nf,u=new rf,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new ef({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new F},radius:{value:4}},vertexShader:T1,fragmentShader:E1}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let y=new yo;y.setAttribute(`position`,new no(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ss(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(N(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=S!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){N(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let y=p.getFrameExtents();i.multiply(y),o.copy(p.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(o.x=Math.floor(f/y.x),i.x=o.x*y.x,p.mapSize.x=o.x),i.y>f&&(o.y=Math.floor(f/y.y),i.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){N(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new cr(i.x,i.y,{format:ne,type:v,minFilter:c,magFilter:c,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new nl(i.x,i.y,_),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=a,p.map.depthTexture.magFilter=a}else d.isPointLight?(p.map=new Ep(i.x),p.map.depthTexture=new rl(i.x,g)):(p.map=new cr(i.x,i.y),p.map.depthTexture=new nl(i.x,i.y,g)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=c,p.map.depthTexture.magFilter=c):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=a,p.map.depthTexture.magFilter=a);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),r0.setFromMatrixPosition(d.matrixWorld),e.position.copy(r0),i0.copy(e.position),i0.add(e0[t]),e.up.copy(t0[t]),e.lookAt(i0),e.updateMatrixWorld(),n.makeTranslation(-r0.x,-r0.y,-r0.z),n0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(n0,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);s.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(s)}r=p.getFrustum(t),ee(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let a=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new cr(i.x,i.y,{format:ne,type:v}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,b,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,T)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function ee(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)ee(l[e],i,a,o,s,c)}function T(e){e.target.removeEventListener(`dispose`,T);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function o0(e,t){let n=new function(){let t=!1,n=new or,r=null,i=new or(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ue(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=an[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ue(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new L(0,0,0),S=0,C=!1,w=null,ee=null,T=null,E=null,te=null,D=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,ne=0,re=e.getParameter(e.VERSION);re.indexOf(`WebGL`)===-1?re.indexOf(`OpenGL ES`)!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),O=ne>=2):(ne=parseFloat(/^WebGL (\d)/.exec(re)[1]),O=ne>=1);let ie=null,k={},ae=e.getParameter(e.SCISSOR_BOX),oe=e.getParameter(e.VIEWPORT),se=new or().fromArray(ae),A=new or().fromArray(oe);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ue(e.DEPTH_TEST),r.setFunc(3),he(!1),ge(1),ue(e.CULL_FACE),me(0);function ue(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function de(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let fe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};fe[103]=e.MIN,fe[104]=e.MAX;let pe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function me(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(de(e.BLEND),p=!1);else if(p===!1&&(ue(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:P(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:P(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:P(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:P(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(fe[n],fe[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(pe[r],pe[i],pe[o],pe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function he(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ge(t){t===0?de(e.CULL_FACE):(ue(e.CULL_FACE),t!==ee&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),ee=t}function _e(t,n,i){t?(ue(e.POLYGON_OFFSET_FILL),(E!==n||te!==i)&&(E=n,te=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):de(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ue,disable:de,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:me,setMaterial:function(t,a){t.side===2?de(e.CULL_FACE):ue(e.CULL_FACE);let o=t.side===1;a&&(o=!o),he(o),t.blending===1&&t.transparent===!1?me(0):me(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),_e(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ue(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:he,setCullFace:ge,setLineWidth:function(t){t!==T&&(O&&e.lineWidth(t),T=t)},setPolygonOffset:_e,setScissorTest:function(t){t?ue(e.SCISSOR_TEST):de(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+D-1),ie!==t&&(e.activeTexture(t),ie=t)},bindTexture:function(t,n,r){r===void 0&&(r=ie===null?e.TEXTURE0+D-1:ie);let i=k[r];i===void 0&&(i={type:void 0,texture:void 0},k[r]=i),(i.type!==t||i.texture!==n)&&(ie!==r&&(e.activeTexture(r),ie=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=k[ie];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){P(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){P(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){P(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){P(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){P(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){P(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){P(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){P(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){P(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){P(`WebGLState:`,e)}},scissor:function(t){se.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),se.copy(t))},viewport:function(t){A.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),A.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},ie=null,k={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new L(0,0,0),S=0,C=!1,w=null,ee=null,T=null,E=null,te=null,se.set(0,0,e.canvas.width,e.canvas.height),A.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function s0(e,t,n,r,d,f,p){let m=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,h=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),g=new F,_=new WeakMap,v=new Set,y,b=new WeakMap,x=new Set,S=new FinalizationRegistry(e=>x.delete(e)),C=!1;try{C=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function w(e,t){return C?new OffscreenCanvas(e,t):Et(`canvas`)}function ee(e,t,n){let r=1,i=et(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);y===void 0&&(y=w(n,a));let o=t?w(n,a):y;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),N(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&N(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function E(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];N(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||N(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?bt:Sn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function ne(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,N(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function re(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ie(e){let t=new WeakRef(e);r.get(e).__ref=t,x.add(t),S.register(e,t,t)}function k(e){let t=r.get(e).__ref;t!==void 0&&(x.delete(t),S.unregister(t))}function ae(e){se(e.target)}function oe(e){A(e.target)}function se(e){e.removeEventListener(`dispose`,ae),k(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=b.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ce(e),Object.keys(i).length===0&&b.delete(n)}r.remove(e)}(e),e.isVideoTexture&&_.delete(e),e.isHTMLTexture&&v.delete(e)}function A(t){t.removeEventListener(`dispose`,oe),k(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&se(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),p.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function ce(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=b.get(i);delete a[n.__cacheKey],p.memory.textures--}let le=0;function ue(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=p.render.frame;_.get(e)!==t&&(_.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)N(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)N(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ve(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function de(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=ge(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=Sn.getPrimaries(Sn.workingColorSpace),r=i.colorSpace===``?null:Sn.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let u=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!u&&!p?m[e]=ee(i.image[e],!0,d.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=Ee(i,m[e]);let h=m[0],g=f.convert(i.format,i.colorSpace),_=f.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=re(i,h),C;if(he(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=ne(i.format===te,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(u){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?N(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=et(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}T(i)&&i.mipmapsAutoUpdate===!0&&E(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let fe={[ml]:e.REPEAT,[hl]:e.CLAMP_TO_EDGE,[i]:e.MIRRORED_REPEAT},pe={[a]:e.NEAREST,[o]:e.NEAREST_MIPMAP_NEAREST,[s]:e.NEAREST_MIPMAP_LINEAR,[c]:e.LINEAR,[l]:e.LINEAR_MIPMAP_NEAREST,[u]:e.LINEAR_MIPMAP_LINEAR},me={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function he(n,i){let s=i.magFilter,c=i.minFilter;if(i.type===1015&&i.format!==1026&&i.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((s!==1003||c!==1003&&c!==1004)&&rn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),s=a,c=c!==1003&&c!==1006&&i.mipmaps.length>0?o:a),e.texParameteri(n,e.TEXTURE_WRAP_S,fe[i.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,fe[i.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,fe[i.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,pe[s]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,pe[c]),i.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,me[i.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(i.magFilter===1003||i.minFilter!==1005&&i.minFilter!==1008||i.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(i.anisotropy>1||r.get(i).__currentAnisotropy){let a=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(i.anisotropy,d.getMaxAnisotropy())),r.get(i).__currentAnisotropy=i.anisotropy}}}function ge(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ae),ie(n));let i=n.source,a=b.get(i);a===void 0&&(a={},b.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},p.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ce(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function _e(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ve(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=ge(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=Sn.getPrimaries(Sn.workingColorSpace),r=i.colorSpace===``?null:Sn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=ee(i.image,!1,d.maxTextureSize);r=Ee(i,r);let u=f.convert(i.format,i.colorSpace),p=f.convert(i.type),m=O(i.internalFormat,u,p,i.normalized,i.colorSpace,i.isVideoTexture);he(o,i);let h,g=i.mipmaps,_=i.isVideoTexture!==!0,y=l.__version===void 0||s===!0,b=c.dataReady,x=re(i,r);if(i.isDepthTexture)m=ne(i.format===te,i.type),y&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,u,p,null));else if(i.isDataTexture){if(g.length>0){_&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],_?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,u,p,h.data);i.generateMipmaps=!1}else _?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=_e(n.start,r.width,4),c=_e(t.start,r.width,4);n.start<=i+1&&a===c&&_e(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,u,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,u,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){_&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,a=g.length;t<a;t++)if(h=g[t],i.format!==1023){if(u!==null){if(_){if(b){if(i.layerUpdates.size>0){let r=Sp(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,u,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,u,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else N(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,u,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,u,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{_&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],i.format===1023?_?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,u,p,h.data):u===null?N(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(_){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=Sp(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,u,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,u,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,u,p,r.data)}else if(i.isData3DTexture)_?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,u,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,u,p,r.data);else if(i.isFramebufferTexture){if(y){if(_)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,u,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),v.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of v)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&y){let t=et(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],_?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,u,p,h):n.texImage2D(e.TEXTURE_2D,t,m,u,p,h);i.generateMipmaps=!1}else if(_){if(y){let t=et(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,u,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,u,p,r);T(i)&&i.mipmapsAutoUpdate===!0&&E(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function ye(t,i,a,o,s,c){let l=f.convert(a.format,a.colorSpace),u=f.convert(a.type),d=O(a.internalFormat,l,u,a.normalized,a.colorSpace),p=r.get(i),h=r.get(a);if(h.__renderTarget=i,!p.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,d,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,d,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Te(i)?m.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,we(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function be(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ne(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Te(n)?m.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,we(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,we(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=f.convert(a.format,a.colorSpace),s=f.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);Te(n)?m.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,we(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,we(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function xe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?de(i.depthTexture,0):ue(i.depthTexture,0);let l=s.__webglTexture,u=we(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Te(i)?m.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)Te(i)?m.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Se(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)xe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?xe(i.__webglFramebuffer[0],t,0):xe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),be(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),be(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let Ce=[];function we(e){return Math.min(d.maxSamples,e.samples)}function Te(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ee(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Sn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&N(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):P(`WebGLTextures: Unsupported texture color space:`,n)),t}function et(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(g.width=e.naturalWidth||e.width,g.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(g.width=e.displayWidth,g.height=e.displayHeight):(g.width=e.width,g.height=e.height),g}this.allocateTextureUnit=function(){let e=le;return e>=d.maxTextures&&N(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+d.maxTextures),le+=1,e},this.resetTextureUnits=function(){le=0},this.getTextureUnits=function(){return le},this.setTextureUnits=function(e){le=e},this.setTexture2D=ue,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ve(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ve(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=de,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ye(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Se(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,oe),ie(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,p.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),p.memory.textures++)}if(t.samples>0&&Te(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=f.convert(r.format,r.colorSpace),o=f.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=we(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),be(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),he(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ye(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ye(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);T(i)?E(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),he(l,o),ye(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),T(o)&&E(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),he(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ye(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ye(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);T(i)?E(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Se(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(T(a)&&a.mipmapsAutoUpdate===!0){let t=D(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),E(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Te(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),h===!0&&(Ce.length=0,Ce.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Ce.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ce))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&h){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Te,this.dispose=function(){for(let e of x){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):se(t))}x.clear(),v.clear()}}function c0(e,t){return{convert:function(n,r=``){let i,a=Sn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var l0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,u0=`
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

}`,d0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new il(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ef({vertexShader:l0,fragmentShader:u0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ss(new gd(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},f0=class extends on{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,f=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,_=new d0,v={},y=t.getContextAttributes(),b=null,S=null,C=[],w=[],ee=new F,D=null,O=null,ne=new ap;ne.viewport=new or;let re=new ap;re.viewport=new or;let ie=[ne,re],k=new dp,ae=null,oe=null;function se(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function A(){r.removeEventListener(`select`,se),r.removeEventListener(`selectstart`,se),r.removeEventListener(`selectend`,se),r.removeEventListener(`squeeze`,se),r.removeEventListener(`squeezestart`,se),r.removeEventListener(`squeezeend`,se),r.removeEventListener(`end`,A),r.removeEventListener(`inputsourceschange`,ce);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}ae=null,oe=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(b),p=null,f=null,u=null,r=null,S=null,de.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(ee.width,ee.height,!1),O!==null){let e=O.camera;e.fov=O.fov,e.zoom=O.zoom,e.updateProjectionMatrix(),O=null}n.dispatchEvent({type:`sessionend`})}function ce(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function le(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new gi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new gi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new gi,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&N(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&N(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,se),r.addEventListener(`selectstart`,se),r.addEventListener(`selectend`,se),r.addEventListener(`squeeze`,se),r.addEventListener(`squeezestart`,se),r.addEventListener(`squeezeend`,se),r.addEventListener(`end`,A),r.addEventListener(`inputsourceschange`,ce),y.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(ee),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?te:E,a=y.stencil?x:g);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),f=u.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new cr(f.textureWidth,f.textureHeight,{format:T,type:d,depthTexture:new nl(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new cr(p.framebufferWidth,p.framebufferHeight,{format:T,type:d,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),de.setContext(r),de.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),k.near=re.near=ne.near=t,k.far=re.far=ne.far=n,(ae!==k.near||oe!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),ae=k.near,oe=k.far),k.layers.mask=e.layers.mask|6,ne.layers.mask=k.layers.mask&-5,re.layers.mask=k.layers.mask&-3;let i=e.parent,a=k.cameras;le(k,i);for(let e=0;e<a.length;e++)le(a[e],i);k.projectionMatrix.copy(ne.projectionMatrix),k.projectionMatrixInverse.copy(ne.projectionMatrixInverse),O===null&&e.isPerspectiveCamera&&(O={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ln*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,k,i)},this.getCamera=function(){return k},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(k)},this.getCameraTexture=function(e){return v[e]};let ue=null,de=new Cp;de.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==k.cameras.length&&(k.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=u.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=ie[n];o===void 0&&(o=new ap,o.layers.enable(n),o.viewport=new or,ie[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(k.matrix.copy(o.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),i===!0&&k.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new il,v[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ue&&ue(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){ue=e},this.dispose=function(){}}},p0=new dr,m0=new vn;m0.set(-1,0,0,0,1,0,0,0,1);function h0(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(p0.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(m0),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,Cd(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function g0(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?N(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):N(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var _0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),v0=null,y0=class{constructor(e={}){let{canvas:t=function(){let e=Et(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:l=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:_=d}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=_,w=new Set([ie,re,O]),ee=new Set([d,g,m,x,y,b]),T=new Uint32Array(4),E=new Int32Array(4),te={textures:[],min:[],max:[],resolution:[],intensity:[]},D=null,k=null,ae=[],oe=[],se=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,ce=!1,le=null,ue=null,de=null,fe=null;this._outputColorSpace=vt;let pe=0,me=0,he=null,ge=-1,_e=null,ve=new or,ye=new or,be=null,xe=new L(0),Se=0,Ce=t.width,we=t.height,Te=1,Ee=null,et=null,tt=new or(0,0,Ce,we),nt=new or(0,0,Ce,we),rt=!1,it=new wc,at=new Ec,ot=!1,st=!1,ct=new dr,lt=new I,ut=new or,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ft=!1;function pt(){return he===null?Te:1}let j=n;function mt(e,n){return t.getContext(e,n)}let ht,gt,M,_t,yt,bt,xt,St,Ct,wt,en,nn,rn,an,on,sn,cn,ln,un,dn,fn,pn,mn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,gn,!1),t.addEventListener(`webglcontextrestored`,_n,!1),t.addEventListener(`webglcontextcreationerror`,vn,!1),j===null){let t=`webgl2`;if((j=mt(t,e))===null)throw mt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}F()}catch(e){throw t.removeEventListener(`webglcontextlost`,gn,!1),t.removeEventListener(`webglcontextrestored`,_n,!1),t.removeEventListener(`webglcontextcreationerror`,vn,!1),P(`WebGLRenderer: `+e.message),e}function F(){ht=new th(j),ht.init(),fn=new c0(j,ht),gt=new gm(j,ht,e,fn),M=new o0(j,ht),gt.reversedDepthBuffer&&h&&M.buffers.depth.setReversed(!0),ue=j.createFramebuffer(),de=j.createFramebuffer(),fe=j.createFramebuffer(),_t=new ih(j),yt=new m1,bt=new s0(j,ht,M,yt,gt,fn,_t),xt=new eh(A),St=new wp(j),pn=new mm(j,St),Ct=new nh(j,St,_t,pn),wt=new oh(j,Ct,St,pn,_t),ln=new ah(j,gt,bt),on=new _m(yt),en=new p1(A,xt,ht,gt,pn,on),nn=new h0(A,yt),rn=new v1,an=new w1(ht),cn=new pm(A,xt,M,wt,S,s),sn=new a0(A,wt,gt),mn=new g0(j,_t,gt,M),un=new hm(j,ht,_t),dn=new rh(j,ht,_t),_t.programs=en.programs,A.capabilities=gt,A.extensions=ht,A.properties=yt,A.renderLists=rn,A.shadowMap=sn,A.state=M,A.info=_t}C!==1009&&(se=new ch(C,t.width,t.height,o,r,i));let hn=new f0(A,j);function gn(e){e.preventDefault(),tn(`WebGLRenderer: Context Lost.`),ce=!0}function _n(){tn(`WebGLRenderer: Context Restored.`),ce=!1;let e=_t.autoReset,t=sn.enabled,n=sn.autoUpdate,r=sn.needsUpdate,i=sn.type;F(),_t.autoReset=e,sn.enabled=t,sn.autoUpdate=n,sn.needsUpdate=r,sn.type=i}function vn(e){P(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function yn(e){let t=e.target;t.removeEventListener(`dispose`,yn),function(e){(function(e){let t=yt.get(e).programs;t!==void 0&&(t.forEach(function(e){en.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&en.releaseShaderCache(e)})(e),yt.remove(e)}(t)}function bn(e,t,n,r){le!==null&&e.isNodeMaterial&&le.setObject(r,e),ot===!0&&on.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ar(e,t,r),e.side=0,e.needsUpdate=!0,ar(e,t,r),e.side=2):ar(e,t,r)}this.xr=hn,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let e=ht.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ht.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Te},this.setPixelRatio=function(e){e!==void 0&&e!==Te&&(Te=e,this.setSize(Ce,we,!1))},this.getSize=function(e){return e.set(Ce,we)},this.setSize=function(e,n,r=!0){hn.isPresenting?N(`WebGLRenderer: Can't change size while VR device is presenting.`):(Ce=e,we=n,t.width=Math.floor(e*Te),t.height=Math.floor(n*Te),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),se!==null&&se.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(Ce*Te,we*Te).floor()},this.setDrawingBufferSize=function(e,n,r){Ce=e,we=n,Te=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),se!==null&&se.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)P(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){N(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}se.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ve)},this.getViewport=function(e){return e.copy(tt)},this.setViewport=function(e,t,n,r){e.isVector4?tt.set(e.x,e.y,e.z,e.w):tt.set(e,t,n,r),M.viewport(ve.copy(tt).multiplyScalar(pt()).round())},this.getScissor=function(e){return e.copy(nt)},this.setScissor=function(e,t,n,r){e.isVector4?nt.set(e.x,e.y,e.z,e.w):nt.set(e,t,n,r),M.scissor(ye.copy(nt).multiplyScalar(pt()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(e){M.setScissorTest(rt=e)},this.setOpaqueSort=function(e){Ee=e},this.setTransparentSort=function(e){et=e},this.getClearColor=function(e){return e.copy(cn.getClearColor())},this.setClearColor=function(){cn.setClearColor(...arguments)},this.getClearAlpha=function(){return cn.getClearAlpha()},this.setClearAlpha=function(){cn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(he!==null){let t=he.texture.format;e=w.has(t)}if(e){let e=he.texture.type,t=ee.has(e),n=cn.getClearColor(),r=cn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,j.clearBufferuiv(j.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,j.clearBufferiv(j.COLOR,0,E))}else r|=j.COLOR_BUFFER_BIT}t&&(r|=j.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&j.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),le=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,gn,!1),t.removeEventListener(`webglcontextrestored`,_n,!1),t.removeEventListener(`webglcontextcreationerror`,vn,!1),se!==null&&se.dispose(),cn.dispose(),rn.dispose(),an.dispose(),bt.dispose(),yt.dispose(),xt.dispose(),wt.dispose(),Ct.dispose(),pn.dispose(),mn.dispose(),en.dispose(),hn.dispose(),hn.removeEventListener(`sessionstart`,Cn),hn.removeEventListener(`sessionend`,wn),Tn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=dt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=dt),bt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=he===null?A.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:Sn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=xt.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(g=A.toneMapping);let _=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=_===void 0?0:_.length,b=yt.get(r),x=k.state.lights;if(ot===!0&&(st===!0||e!==_e)){let t=e===_e&&r.id===ge;on.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==on.numPlanes||b.numIntersection!==on.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===ir(k.state.lightProbeGridArray)?(b.outputColorSpace!==s||b.toneMapping!==g)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=yt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=ar(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,g):ar(r,t,i),le&&r.isNodeMaterial&&le.onUpdateProgram(r,w,b));let ee=!1,T=!1,E=!1,D=w.getUniforms(),O=b.uniforms;if(M.useProgram(w.program)&&(E=T=ee=!0),r.id!==ge&&(ge=r.id,T=!0),ee||_e!==e){M.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),D.setValue(j,`projectionMatrix`,e.projectionMatrix),D.setValue(j,`viewMatrix`,e.matrixWorldInverse);let t=D.map.cameraPosition;t!==void 0&&t.setValue(j,lt.setFromMatrixPosition(e.matrixWorld)),gt.logarithmicDepthBuffer&&D.setValue(j,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&D.setValue(j,`isOrthographic`,e.isOrthographicCamera===!0),_e!==e&&(_e=e,E=T=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&D.setValue(j,`sunShadowMap`,x.state.sunShadowMap,bt),x.state.directionalShadowMap.length>0&&D.setValue(j,`directionalShadowMap`,x.state.directionalShadowMap,bt),x.state.spotShadowMap.length>0&&D.setValue(j,`spotShadowMap`,x.state.spotShadowMap,bt),x.state.pointShadowMap.length>0&&D.setValue(j,`pointShadowMap`,x.state.pointShadowMap,bt)),i.isSkinnedMesh){D.setOptional(j,i,`bindMatrix`),D.setOptional(j,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),D.setValue(j,`boneTexture`,e.boneTexture,bt))}i.isBatchedMesh&&(D.setOptional(j,i,`batchingTexture`),D.setValue(j,`batchingTexture`,i._matricesTexture,bt),D.setOptional(j,i,`batchingIdTexture`),D.setValue(j,`batchingIdTexture`,i._indirectTexture,bt),D.setOptional(j,i,`batchingColorTexture`),i._colorsTexture!==null&&D.setValue(j,`batchingColorTexture`,i._colorsTexture,bt));let re=n.morphAttributes;if((re.position!==void 0||re.normal!==void 0||re.color!==void 0)&&ln.update(i,n,w),(T||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,D.setValue(j,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=(v0===null&&(v0=new cc(_0,16,16,ne,v),v0.name=`DFG_LUT`,v0.minFilter=c,v0.magFilter=c,v0.wrapS=hl,v0.wrapT=hl,v0.generateMipmaps=!1,v0.needsUpdate=!0),v0)),T){if(D.setValue(j,`toneMappingExposure`,A.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(O,E),a&&r.fog===!0&&nn.refreshFogUniforms(O,a),nn.refreshMaterialUniforms(O,r,Te,we,k.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=te,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution,O.probesIntensity.value=e.intensity}h_.upload(j,sr(b),O,bt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(h_.upload(j,sr(b),O,bt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&D.setValue(j,`center`,i.center),D.setValue(j,`modelViewMatrix`,i.modelViewMatrix),D.setValue(j,`normalMatrix`,i.normalMatrix),D.setValue(j,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];mn.update(n,w),mn.bind(n,w)}}return w}(e,t,n,r,i);M.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=Ct.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;pn.setup(i,r,s,n,l);let g,_=un;if(l!==null&&(g=St.get(l),(_=dn).setIndex(g)),i.isMesh)r.wireframe===!0?(M.setLineWidth(r.wireframeLinewidth*pt()),_.setMode(j.LINES)):_.setMode(j.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),M.setLineWidth(e*pt()),i.isLineSegments?_.setMode(j.LINES):i.isLineLoop?_.setMode(j.LINE_LOOP):_.setMode(j.LINE_STRIP)}else i.isPoints?_.setMode(j.POINTS):i.isSprite&&_.setMode(j.TRIANGLES);if(i.isBatchedMesh){if(ht.get(`WEBGL_multi_draw`))_.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?St.get(l).bytesPerElement:1,o=yt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(j,`_gl_DrawID`,r),_.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)_.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);_.renderInstances(p,h,t)}else _.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),le!==null&&le.renderStart(e,t,n),k=an.get(n),k.init(t),oe.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),le!==null&&le.updateLights(k.state.lightsArray),st=this.localClippingEnabled,(ot=on.init(this.clippingPlanes,st))===!0&&on.setGlobalState(this.clippingPlanes,t),le!==null&&sn.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];bn(o,n,t,e),r.add(o)}else bn(i,n,t,e),r.add(i)}}),k=oe.pop(),le!==null&&le.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=yt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ht.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let xn=null;function Cn(){Tn.stop()}function wn(){Tn.start()}let Tn=new Cp;function En(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?at:it;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ut.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ct);let i=wt.update(e),a=e.material;a.visible&&D.push(e,i,a,n,ut.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?at:it;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=wt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ut.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ut.copy(e.boundingSphere.center)),ut.applyMatrix4(e.matrixWorld).applyMatrix4(ct)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&D.push(e,i,c,n,ut.z,s,t)}}else a.visible&&D.push(e,i,a,n,ut.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)En(i[e],t,n,r)}function er(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),ot===!0&&on.setGlobalState(A.clippingPlanes,n),r&&M.viewport(ve.copy(r)),i.length>0&&nr(i,t,n),a.length>0&&nr(a,t,n),o.length>0&&nr(o,t,n),M.buffers.depth.setTest(!0),M.buffers.depth.setMask(!0),M.buffers.color.setMask(!0),M.setPolygonOffset(!1)}function tr(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=ht.has(`EXT_color_buffer_half_float`)||ht.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new cr(1,1,{generateMipmaps:!0,type:e?v:d,minFilter:u,samples:Math.max(4,gt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Sn.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||ve;a.setSize(o.z*A.transmissionResolutionScale,o.w*A.transmissionResolutionScale);let s=A.getRenderTarget(),c=A.getActiveCubeFace(),l=A.getActiveMipmapLevel();A.setRenderTarget(a),A.getClearColor(xe),(Se=A.getClearAlpha())<1&&A.setClearColor(0xffffff,.5),A.clear(),ft&&cn.render(n);let f=A.toneMapping;A.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),ot===!0&&on.setGlobalState(A.clippingPlanes,r),nr(e,n,r),bt.updateMultisampleRenderTarget(a),bt.updateRenderTargetMipmap(a),ht.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,rr(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(bt.updateMultisampleRenderTarget(a),bt.updateRenderTargetMipmap(a))}A.setRenderTarget(s,c,l),A.setClearColor(xe,Se),p!==void 0&&(r.viewport=p),A.toneMapping=f}function nr(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&rr(o,t,n,s,l,c)}}function rr(e,t,n,r,i,a){le!==null&&i.isNodeMaterial&&le.setObject(e,i),e.onBeforeRender(A,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(A,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=2):A.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(A,t,n,r,i,a)}function ir(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function ar(e,t,n){t.isScene!==!0&&(t=dt);let r=yt.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=en.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=en.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=xt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,yn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return lr(e,s),d}else s.uniforms=en.getUniforms(e),le!==null&&e.isNodeMaterial&&le.build(e,n,s),e.onBeforeCompile(s,A),d=en.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=on.uniform),lr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ir(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function sr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=h_.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function lr(e,t){let n=yt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ur(e){let t=yt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=gt.textureFormatReadable(e.format),t.__typeReadable=gt.textureTypeReadable(e.type)),t}Tn.setAnimationLoop(function(e){xn&&xn(e)}),typeof self<`u`&&Tn.setContext(self),this.setAnimationLoop=function(e){xn=e,hn.setAnimationLoop(e),e===null?Tn.stop():Tn.start()},hn.addEventListener(`sessionstart`,Cn),hn.addEventListener(`sessionend`,wn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){P(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ce===!0)return;le!==null&&le.renderStart(e,t);let n=hn.enabled===!0&&hn.isPresenting===!0,r=se!==null&&(he===null||n)&&se.begin(A,he);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),hn.enabled===!0&&hn.isPresenting===!0&&(se===null||se.isCompositing()===!1)&&(hn.cameraAutoUpdate===!0&&hn.updateCamera(t),t=hn.getCamera()),e.isScene===!0&&e.onBeforeRender(A,e,t,he),k=an.get(e,oe.length),k.init(t),k.state.textureUnits=bt.getTextureUnits(),oe.push(k),ct.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?at.setFromArrayCamera(t):it.setFromProjectionMatrix(ct,Tt,t.reversedDepth),st=this.localClippingEnabled,ot=on.init(this.clippingPlanes,st),D=rn.get(e,ae.length),D.init(),ae.push(D),this.info.render.frame++,hn.enabled===!0&&hn.isPresenting===!0){let e=A.xr.getDepthSensingMesh();e!==null&&En(e,t,-1/0,A.sortObjects)}En(e,t,0,A.sortObjects),D.finish(),le!==null&&le.updateLights(k.state.lightsArray),A.sortObjects===!0&&D.sort(Ee,et),(ft=hn.enabled===!1||hn.isPresenting===!1||hn.hasDepthSensing()===!1)&&cn.addToRenderList(D,e),this.info.autoReset===!0&&this.info.reset(),ot===!0&&on.beginShadows();let i=k.state.shadowsArray;if(sn.render(i,e,t),ot===!0&&on.endShadows(),(r&&se.hasRenderPass())===!1){let n=D.opaque,r=D.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)tr(n,r,e,i[t]);ft&&cn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];er(D,e,n,n.viewport)}}else r.length>0&&tr(n,r,e,t),ft&&cn.render(e),er(D,e,t)}he!==null&&me===0&&(bt.updateMultisampleRenderTarget(he),bt.updateRenderTargetMipmap(he)),r&&se.end(A),e.isScene===!0&&e.onAfterRender(A,e,t),pn.resetDefaultState(),ge=-1,_e=null,oe.pop(),oe.length>0?(k=oe[oe.length-1],bt.setTextureUnits(k.state.textureUnits),ot===!0&&on.setGlobalState(A.clippingPlanes,k.state.camera)):k=null,ae.pop(),D=ae.length>0?ae[ae.length-1]:null,le!==null&&le.renderEnd()},this.getActiveCubeFace=function(){return pe},this.getActiveMipmapLevel=function(){return me},this.getRenderTarget=function(){return he},this.setRenderTargetTextures=function(e,t,n){let r=yt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),yt.get(e.texture).__webglTexture=t,yt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=yt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){he=e,pe=t,me=n;let r=null,i=!1,a=!1;if(e){let o=yt.get(e);if(o.__useDefaultFramebuffer!==void 0){M.bindFramebuffer(j.FRAMEBUFFER,o.__webglFramebuffer),ve.copy(e.viewport),ye.copy(e.scissor),be=e.scissorTest,M.viewport(ve),M.scissor(ye),M.setScissorTest(be),ge=-1;return}if(o.__webglFramebuffer===void 0)bt.setupRenderTarget(e);else if(o.__hasExternalTextures)bt.rebindTextures(e,yt.get(e.texture).__webglTexture,yt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&yt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);bt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=yt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&bt.useMultisampledRTT(e)===!1?yt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ve.copy(e.viewport),ye.copy(e.scissor),be=e.scissorTest}else ve.copy(tt).multiplyScalar(Te).round(),ye.copy(nt).multiplyScalar(Te).round(),be=rt;if(n!==0&&(r=ue),M.bindFramebuffer(j.FRAMEBUFFER,r)&&M.drawBuffers(e,r),M.viewport(ve),M.scissor(ye),M.setScissorTest(be),i){let r=yt.get(e.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=yt.get(e.textures[r]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=yt.get(e.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,t.__webglTexture,n)}ge=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){P(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=yt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=M.getBoundFramebuffer(j.READ_FRAMEBUFFER);M.bindFramebuffer(j.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+s);let u=ur(o);if(u.__formatReadable===!1){P(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){P(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&j.readPixels(t,n,r,i,fn.convert(c),fn.convert(l),a)}finally{M.bindFramebuffer(j.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=yt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=M.getBoundFramebuffer(j.READ_FRAMEBUFFER);M.bindFramebuffer(j.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+s);let f=ur(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,p),j.bufferData(j.PIXEL_PACK_BUFFER,a.byteLength,j.STREAM_READ),j.readPixels(t,n,r,i,fn.convert(u),fn.convert(d),0),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),M.bindFramebuffer(j.READ_FRAMEBUFFER,o);let m=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(j,m,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,p),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,a),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),j.deleteBuffer(p),j.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;bt.setTexture2D(e,0),M.activeTexture(j.TEXTURE0),j.copyTexSubImage2D(j.TEXTURE_2D,n,0,0,o,s,i,a),M.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=fn.convert(t.format),_=fn.convert(t.type),v;t.isData3DTexture?(bt.setTexture3D(t,0),v=j.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(bt.setTexture2DArray(t,0),v=j.TEXTURE_2D_ARRAY):(bt.setTexture2D(t,0),v=j.TEXTURE_2D),M.activeTexture(j.TEXTURE0),M.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,t.flipY),M.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),M.pixelStorei(j.UNPACK_ALIGNMENT,t.unpackAlignment);let y=M.getParameter(j.UNPACK_ROW_LENGTH),b=M.getParameter(j.UNPACK_IMAGE_HEIGHT),x=M.getParameter(j.UNPACK_SKIP_PIXELS),S=M.getParameter(j.UNPACK_SKIP_ROWS),C=M.getParameter(j.UNPACK_SKIP_IMAGES);M.pixelStorei(j.UNPACK_ROW_LENGTH,h.width),M.pixelStorei(j.UNPACK_IMAGE_HEIGHT,h.height),M.pixelStorei(j.UNPACK_SKIP_PIXELS,l),M.pixelStorei(j.UNPACK_SKIP_ROWS,u),M.pixelStorei(j.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,ee=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=yt.get(e),r=yt.get(t),h=yt.get(n.__renderTarget),g=yt.get(r.__renderTarget);M.bindFramebuffer(j.READ_FRAMEBUFFER,h.__webglFramebuffer),M.bindFramebuffer(j.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,yt.get(e).__webglTexture,i,d+n),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,yt.get(t).__webglTexture,a,m+n)),j.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,j.DEPTH_BUFFER_BIT,j.NEAREST);M.bindFramebuffer(j.READ_FRAMEBUFFER,null),M.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||yt.has(e)){let n=yt.get(e),r=yt.get(t);M.bindFramebuffer(j.READ_FRAMEBUFFER,de),M.bindFramebuffer(j.DRAW_FRAMEBUFFER,fe);for(let e=0;e<c;e++)w?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,n.__webglTexture,i),ee?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,r.__webglTexture,a),i===0?ee?j.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):j.copyTexSubImage2D(v,a,f,p,l,u,o,s):j.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,j.COLOR_BUFFER_BIT,j.NEAREST);M.bindFramebuffer(j.READ_FRAMEBUFFER,null),M.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else ee?e.isDataTexture||e.isData3DTexture?j.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?j.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):j.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):j.texSubImage2D(j.TEXTURE_2D,a,f,p,o,s,g,_,h);M.pixelStorei(j.UNPACK_ROW_LENGTH,y),M.pixelStorei(j.UNPACK_IMAGE_HEIGHT,b),M.pixelStorei(j.UNPACK_SKIP_PIXELS,x),M.pixelStorei(j.UNPACK_SKIP_ROWS,S),M.pixelStorei(j.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&j.generateMipmap(v),M.unbindTexture()},this.initRenderTarget=function(e){yt.get(e).__webglFramebuffer===void 0&&bt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?bt.setTextureCube(e,0):e.isData3DTexture?bt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?bt.setTexture2DArray(e,0):bt.setTexture2D(e,0),M.unbindTexture()},this.resetState=function(){pe=0,me=0,he=null,M.reset(),pn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Tt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Sn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Sn._getUnpackColorSpace()}},B=(e=0,t=0,n=0)=>new I(e,t,n),V=(e,t=0,n=1)=>e<t?t:e>n?n:e,b0=(e,t,n)=>e+(t-e)*n,x0=(e,t,n)=>(n=V((n-e)/(t-e)))*n*(3-2*n),S0=e=>()=>{e|=0,e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296},C0=(e,t)=>{let n=(t-e)%6.283185;return n>3.141593&&(n-=6.283185),n<-3.141593&&(n+=6.283185),n},w0=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-n*r)),T0=Math.PI/180,E0=Math.PI*2,H=(e=1,t)=>t===void 0?Math.random()*e:e+Math.random()*(t-e),ev={yon:{value:B(.45,.72,.52).normalize()},renk:{value:new L(1.06,1.01,.93)},golge:{value:new L(.5,.52,.74)},kenar:{value:new L(.85,.93,1)},sis:{value:new L(.62,.8,.93)},sisY:{value:260},sisU:{value:900},zaman:{value:0},golgeT:{value:null},golgeX:{value:new dr},golgeA:{value:0},golgeP:{value:1/1024},carp:{value:0},nokta:{value:B(0,-999,0)},noktaR:{value:new L(0,0,0)}},tv=`uniform vec3 sis; uniform float sisY,sisU,carp; vec3 sisle(vec3 c,float d){ float a=clamp((d-sisY)/(sisU-sisY),0.,1.); c=mix(c,sis,a*a*(3.-2.*a)*.92); if(carp>0.){ float l=dot(c,vec3(.3,.59,.11)); c=mix(c,mix(vec3(.035,.02,.07),vec3(.93,.84,.68),smoothstep(.2,.24,l)),carp); } return c; }`,nv=`uniform sampler2DShadow golgeT; uniform mat4 golgeX; uniform float golgeA,golgeP; float golgele(vec3 w){ if(golgeA<=0.) return 1.; vec3 c=(golgeX*vec4(w,1.)).xyz; if(c.x<=0.||c.x>=1.||c.y<=0.||c.y>=1.||c.z>=1.) return 1.; float s=texture(golgeT,c+vec3(golgeP*.5,golgeP*.5,0.))+texture(golgeT,c+vec3(-golgeP*.5,golgeP*.5,0.))+texture(golgeT,c+vec3(golgeP*.5,-golgeP*.5,0.))+texture(golgeT,c+vec3(-golgeP*.5,-golgeP*.5,0.)); vec2 e=min(c.xy,1.-c.xy); return mix(1.,smoothstep(.3,.7,s*.25),golgeA*smoothstep(0.,.06,min(e.x,e.y))); }`,rv=`#include <common>
#include <skinning_pars_vertex>
attribute vec4 renk4; varying vec3 vN,vW; varying vec4 vC; varying vec2 vU;
`,iv=`
#include <skinbase_vertex>
vec3 objectNormal=normalize(normal);
#include <skinnormal_vertex>
vec3 transformed=position;
#include <skinning_vertex>
vec4 w=modelMatrix*vec4(transformed,1.); vN=normalize(mat3(modelMatrix)*objectNormal); vC=renk4; vU=uv;`;function av(e,t=1){return new ef({uniforms:{...ev,...e,kal:{value:t}},side:1,vertexShader:rv+` uniform float kal; void main(){`+iv+` vec4 c=projectionMatrix*viewMatrix*w; float q=clamp(c.w,1.,26.); w.xyz+=vN*(.0023*kal*(.55+q*.45)); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; gl_Position.z+=.0004*gl_Position.w; }`,fragmentShader:`varying vec3 vN,vW; varying vec4 vC; uniform float flas,saydam,aura; uniform vec3 flasR,auraR; ${tv} void main(){ if(saydam<.99){ vec2 q=floor(gl_FragCoord.xy); if(fract(52.98*fract(dot(q,vec2(.0671,.00584))))>saydam) discard; } vec3 r=vC.rgb*vC.rgb*.16+vec3(.008,.004,.014); r=mix(r,auraR*1.4,aura*.6); r=mix(r,flasR*.15,flas); gl_FragColor=vec4(sisle(r,length(cameraPosition-vW)),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`})}var ov=class{constructor(e,t){this.gen=t;let n=this.t=new cr(e,e,{depthBuffer:!0,minFilter:a,magFilter:a});n.depthTexture=new nl(e,e,g),n.depthTexture.compareFunction=515,n.depthTexture.minFilter=n.depthTexture.magFilter=c,this.k=new op(-t,t,t,-t,1,260),this.k.layers.set(1),this.m=new is({colorWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:4}),ev.golgeT.value=n.depthTexture,ev.golgeA.value=1,ev.golgeP.value=1/e,this.n=e}ciz(e,t,n){let r=this.k,i=ev.yon.value,a=this.gen*2/this.n;r.position.copy(n).addScaledVector(i,120),r.lookAt(n),r.updateMatrixWorld();let o=r.matrixWorld.clone().invert(),s=B(0,0,0).applyMatrix4(o),c=s.x-Math.round(s.x/a)*a,l=s.y-Math.round(s.y/a)*a;r.position.add(B(c,l,0).applyQuaternion(r.quaternion)),r.updateMatrixWorld(),r.updateProjectionMatrix(),ev.golgeX.value.makeTranslation(.5,.5,.5).multiply(new dr().makeScale(.5,.5,.5)).multiply(r.projectionMatrix).multiply(r.matrixWorldInverse);let u=t.overrideMaterial,d=t.background;t.background=null,t.overrideMaterial=this.m,e.setRenderTarget(this.t),e.clear(),e.render(t,r),e.setRenderTarget(null),t.overrideMaterial=u,t.background=d}},sv={x:0,z:0,r:27,y:9},cv={meydan:[0,0],liman:[6,132],gol:[-112,26],orman:[-120,-52],zirve:[-22,-150],yanardag:[128,-106],peri:[138,26],degirmen:[88,108],kumsal:[-108,122],harabe:[58,-62]},lv=(e,t)=>{let n=Math.imul(e,374761393)+Math.imul(t,668265263)|0;return(((n=Math.imul(n^n>>>13,0x4bf19f61))^n>>>16)>>>0)/4294967296},uv=(e,t)=>{let n=Math.floor(e),r=Math.floor(t),i=x0(0,1,e-n),a=x0(0,1,t-r);return b0(b0(lv(n,r),lv(n+1,r),i),b0(lv(n,r+1),lv(n+1,r+1),i),a)},dv=(e,t,n=4)=>{let r=0,i=.5;for(let a=0;a<n;a++)r+=uv(e,t)*i,e=e*2.03+17.1,t=t*2.03+9.7,i*=.5;return r},fv=(e,t,[n,r])=>Math.hypot(e-n,t-r),pv=[[[0,24],[4,60],[-3,92],[5,118]],[[-24,4],[-60,14],[-84,20]],[[22,-10],[44,-38],[58,-58],[84,-78],[102,-92]],[[26,6],[70,14],[104,22],[128,26]],[[-8,-26],[-18,-60],[8,-80],[6,-95],[-56,-101],[12,-115],[-54,-126],[2,-136],[-26,-145]],[[14,22],[46,60],[80,96]],[[-14,22],[-52,70],[-92,108]],[[-60,14],[-86,-18],[-112,-44]]],mv=(e,t,n,r)=>{let i=r[0]-n[0],a=r[1]-n[1],o=V(((e-n[0])*i+(t-n[1])*a)/(i*i+a*a));return Math.hypot(e-n[0]-i*o,t-n[1]-a*o)},hv=(e,t)=>{let n=99;for(let r of pv)for(let i=1;i<r.length;i++){let a=mv(e,t,r[i-1],r[i]);a<n&&(n=a)}return n+(uv(e*.3,t*.3)-.5)*1.6},gv=[[-15,-43,7.9],[-18,-60,9.8],[8,-80,17],[6,-95,23],[-56,-101,38],[12,-115,50],[-54,-126,63],[2,-136,75],[-26,-145,84]],_v=(e,t,n)=>{if(t>-44||t<-160||e<-72||e>26)return n;let r=99,i=0,a=0;for(let n=1;n<gv.length;n++){let o=gv[n-1],s=gv[n],c=s[0]-o[0],l=s[1]-o[1],u=V(((e-o[0])*c+(t-o[1])*l)/(c*c+l*l)),d=Math.hypot(e-o[0]-c*u,t-o[1]-l*u),f=1/(d*d*d+.6);a+=f,i+=f*b0(o[2],s[2],u),d<r&&(r=d)}return i/=a,n=b0(n,i,x0(8.4,4.2,r)),b0(n,84.5,x0(17,9,Math.hypot(e+27,t+148)))};function vv(e,t){let n=Math.hypot(e,t),r=Math.atan2(t,e),i=214+16*Math.sin(r*3+1.1)+11*Math.sin(r*5+2.3)+26*(dv(e*.013+5,t*.013)-.5),a=x0(i+6,i-30,n),o=b0(-15,5.2,a)+(dv(e*.017+40,t*.017+11)-.42)*17*x0(i,i-70,n),s=fv(e,t,cv.zirve),c=1-Math.abs(dv(e*.028,t*.028,4)*2-1),l=1-Math.abs(dv(e*.075+3,t*.075,3)*2.2-1);o+=66*x0(90,0,s)**1.45*(.5+.62*c)+15*(l-.5)*x0(74,40,s)*x0(2,16,s),o+=13*x0(118,40,s)*a;let u=fv(e,t,cv.yanardag);o=b0(o,6+49*x0(66,9,u)**1.35*(.86+.24*c),x0(72,40,u)),u<15&&(o=b0(34,o,x0(9,14.5,u)));let d=fv(e,t,cv.peri);o=b0(o,11+(dv(e*.05,t*.05)-.5)*7,x0(56,30,d));let f=fv(e,t,cv.gol);o=b0(o,b0(-4.5,5,x0(18,30,f+(dv(e*.06,t*.06)-.5)*14)),x0(48,26,f));let p=fv(e,t,cv.liman);o=b0(o,3.1,x0(62,42,p)*x0(178,166,t)),t>160&&Math.abs(e-6)<50&&(o=Math.min(o,b0(3.1,-7,x0(163,172,t+Math.abs(e-6)*.06))));let m=fv(e,t,cv.degirmen);o=b0(o,7.5+(dv(e*.02,t*.02)-.5)*6,x0(48,26,m));let h=fv(e,t,cv.harabe);o=b0(o,12,x0(30,17,h));let g=fv(e,t,cv.kumsal);o=b0(o,1.6+(dv(e*.04,t*.04)-.5)*2.4,x0(54,24,g)*a),o=b0(o,sv.y,x0(56,34,n)),o=_v(e,t,o);let _=hv(e,t);return{h:o,y:_,R:i,r:n,d1:s,d2:u,d3:d,d4:f,d5:p,d6:m,d8:g,rd:c}}var yv=class{constructor(e){let{guc:t=2}=e,n=this.H=new Float32Array(78961),r=this.Z=new Float32Array(315844),i=this.Y=new Float32Array(78961);for(let e=0;e<281;e++)for(let t=0;t<281;t++){let a=vv(t*2-280,e*2-280),o=e*281+t;n[o]=a.h,i[o]=x0(3.4,1.7,a.y)*x0(-.2,1,a.h)*x0(20,34,a.r+6),r[o*4]=Math.max(x0(3.4,1.4,a.h),x0(40,22,a.d8)*x0(5,2.6,a.h))*(1-x0(46,34,a.d5)),r[o*4+1]=Math.max(x0(30,40,a.h)*x0(100,70,a.d1),0),r[o*4+2]=x0(54,34,a.d3),r[o*4+3]=x0(62,40,a.d2)}for(let e=0;e<3;e++){let e=n.slice();for(let t=2;t<279;t++)for(let r=2;r<279;r++){let a=t*281+r,o=i[a];if(o>.05){let t=0,r=0;for(let n=-2;n<=2;n++)for(let i=-2;i<=2;i++)t+=e[a+n*281+i],r++;n[a]=b0(e[a],t/r,o*.8)}}}for(let e=0;e<281;e++)for(let t=0;t<281;t++){let r=e*281+t;n[r]=_v(t*2-280,e*2-280,n[r])}let a=this.grup=new mi,o=t?1:2;this.mat=new ef({uniforms:ev,vertexShader:`attribute vec4 zem; attribute float yol; varying vec4 vZ; varying float vY; varying vec3 vN,vW; void main(){ vZ=zem; vY=yol; vN=normal; vW=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec4 vZ; varying float vY; varying vec3 vN,vW; uniform vec3 yon,renk,golge,nokta,noktaR; uniform float zaman; ${tv} ${nv}
float hs(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); } float nz(vec2 p){ vec2 i=floor(p),f=p-i; f=f*f*(3.-2.*f); return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y); }
void main(){ vec2 p=vW.xz; vec3 n=normalize(vN); float a=nz(p*.07),b=nz(p*.45),c3=nz(p*2.3); float e=(a-.5)*.5+(b-.5)*.35+(c3-.5)*.12; float u=length(cameraPosition-vW);
 vec3 c=mix(vec3(.17,.36,.075),vec3(.27,.45,.095),smoothstep(.48,.5,a+(b-.5)*.3)); c=mix(c,vec3(.36,.52,.12),smoothstep(.66,.68,a+(b-.5)*.3)*.8); c*=.95+.1*step(.6,c3);
 vec3 kum=mix(vec3(.80,.62,.36),vec3(.88,.72,.46),smoothstep(.45,.5,b)); c=mix(c,kum,smoothstep(.46,.52,vZ.x+e*.6)); c=mix(c,vec3(.55,.42,.24),smoothstep(.5,.2,vW.y)*.6);
 vec3 per=mix(vec3(.72,.50,.33),vec3(.82,.62,.42),smoothstep(.45,.5,b)); per=mix(per,vec3(.62,.36,.24),smoothstep(.35,.4,fract(vW.y*.22+a*.4))*.35); c=mix(c,per,smoothstep(.46,.52,vZ.z+e*.7));
 vec3 kul=mix(vec3(.10,.085,.10),vec3(.17,.135,.15),smoothstep(.45,.5,b)); c=mix(c,kul,smoothstep(.46,.52,vZ.w+e*.6)); float lv=smoothstep(.035,.0,abs(nz(p*.13+3.)-.5))*smoothstep(.8,.95,vZ.w); c=mix(c,vec3(1.5,.42,.06)*(1.+.25*sin(zaman*2.+p.x)),lv*step(18.,vW.y));
 float yk=smoothstep(.40,.46,vY+e*.5); vec3 yl=mix(vec3(.52,.38,.22),vec3(.62,.47,.29),smoothstep(.45,.5,b)); yl*=.92+.14*step(.72,c3); c=mix(c,yl,yk);
 float dik=1.-n.y; vec3 ky=mix(vec3(.30,.27,.27),vec3(.40,.36,.34),smoothstep(.4,.6,fract(vW.y*.28+a*1.3+b*.3))); ky=mix(ky,per*.86,step(.5,vZ.z)); ky=mix(ky,kul*1.25,step(.5,vZ.w)); c=mix(c,ky,smoothstep(.27,.30,dik+(b-.5)*.1));
 float kr=smoothstep(.5,.54,vZ.y*(1.+e*1.3+(n.y-.72)*1.7)); c=mix(c,vec3(.86,.92,1.),kr); c=mix(c,mix(vec3(.50,.46,.48),vec3(.63,.60,.63),smoothstep(.45,.5,b)),kr*smoothstep(.42,.5,vY+e*.5)*.85);
 for(int kk=0;kk<2;kk++){ vec2 pp=kk==0?p:p-vec2(6.,126.); float r=length(pp), sn=kk==0?28.:25.; if(r<sn+5.){ float k=floor(r/2.6), ac=atan(pp.y,pp.x), m=max(6.,floor((k+.5)*6.)), t=(ac/6.2832+.5)*m+mod(k,2.)*.5; vec2 f=vec2(fract(r/2.6),fract(t)); float dz=min(min(f.x,1.-f.x)*2.6,min(f.y,1.-f.y)*6.2832*r/m); float g=hs(vec2(k,floor(mod(t,m)))); vec3 ts=kk==0?mix(vec3(.43,.38,.34),vec3(.55,.50,.44),g):mix(vec3(.50,.40,.30),vec3(.60,.50,.38),g); ts=mix(ts,vec3(.33,.38,.25),step(.86,g)*.4); if(kk==0&&(abs(r-20.8)<1.3||r<2.6)) ts=mix(vec3(.55,.22,.15),vec3(.62,.29,.20),g); ts*=.93+.1*step(.6,c3); ts=mix(vec3(.19,.16,.155),ts,smoothstep(.04,.075,dz)); c=mix(c,ts,1.-smoothstep(sn,sn+.4,r+(b-.5)*3.)); } }
 float d=dot(n,yon); float g=smoothstep(.05,.12,d+(b-.5)*.06)*golgele(vW+vec3(0.,.05,0.)); vec3 s=c*mix(golge,renk,g); vec3 q=nokta-vW; float pd=length(q); s+=c*noktaR*max(0.,dot(n,q/pd))/(1.+pd*pd*.04); gl_FragColor=vec4(sisle(s,u),1.);
 #include <colorspace_fragment>
}`});let s=(e,t)=>n[t*281+Math.min(280,e+1)]-n[t*281+Math.max(0,e-1)],c=(e,t)=>n[Math.min(280,t+1)*281+e]-n[Math.max(0,t-1)*281+e];for(let e=0;e<7;e++)for(let t=0;t<7;t++){let l=40/o+1,u=[],d=[],f=[],p=[],m=[],h=1;for(let a=0;a<l;a++)for(let m=0;m<l;m++){let l=t*40+m*o,g=e*40+a*o,_=g*281+l;u.push(l*2-280,n[_],g*2-280),n[_]>-9&&(h=0);let v=B(-s(l,g),4,-c(l,g)).normalize();d.push(v.x,v.y,v.z),f.push(r[_*4],r[_*4+1],r[_*4+2],r[_*4+3]),p.push(i[_])}if(h)continue;for(let e=0;e<l-1;e++)for(let t=0;t<l-1;t++){let n=e*l+t;Math.abs(u[n*3+1]-u[(n+l+1)*3+1])<Math.abs(u[(n+1)*3+1]-u[(n+l)*3+1])?m.push(n,n+l,n+l+1,n,n+l+1,n+1):m.push(n,n+l,n+1,n+1,n+l,n+l+1)}let g=new yo;g.setAttribute(`position`,new R(u,3)),g.setAttribute(`normal`,new R(d,3)),g.setAttribute(`zem`,new R(f,4)),g.setAttribute(`yol`,new R(p,1)),g.setIndex(m),g.computeBoundingSphere();let _=new Ss(g,this.mat);a.add(_)}let l=new Float32Array(315844);for(let e=0;e<78961;e++){let t=e%281,a=e/281|0,o=Math.hypot(s(t,a),c(t,a))/4,u=Math.hypot(t*2-280,a*2-280);l[e*4]=n[e],l[e*4+1]=V(1-r[e*4]*1.4)*(1-r[e*4+1])*V(1-r[e*4+2]*1.15)*V(1-r[e*4+3]*1.3)*V(1-i[e]*1.6)*x0(.75,.45,o)*x0(28.5,31,u)*x0(24,28,Math.hypot(t*2-280-6,a*2-280-126))}this.D=l;let u=this.doku=new cc(l,281,281,T,_);u.needsUpdate=!0,t&&this.cimen(t>1?88:56),this.su(),this.gok()}h(e,t){let n=V((e+280)/2,0,279.999),r=V((t+280)/2,0,279.999),i=n|0,a=r|0,o=n-i,s=r-a,c=a*281+i,l=this.H,u=l[c],d=l[c+1],f=l[c+281],p=l[c+281+1];return Math.abs(u-p)<Math.abs(d-f)?o>s?u+(d-u)*o+(p-d)*s:u+(p-f)*o+(f-u)*s:o+s<1?u+(d-u)*o+(f-u)*s:p+(f-p)*(1-o)+(d-p)*(1-s)}nor(e,t,n=B()){return n.set(this.h(e-.7,t)-this.h(e+.7,t),1.4,this.h(e,t-.7)-this.h(e,t+.7)).normalize()}ot(e,t){let n=Math.round((e+280)/2),r=Math.round((t+280)/2);return n<0||r<0||n>=281||r>=281?0:this.D[(r*281+n)*4+1]}tur(e,t){let n=V(Math.round((e+280)/2),0,280),r=(V(Math.round((t+280)/2),0,280)*281+n)*4,i=this.Z;return Math.hypot(e,t)<28?`tas`:i[r+1]>.5?`kar`:i[r+3]>.5?`kul`:i[r+2]>.5||i[r]>.5?`kum`:this.Y[r/4]>.5?`yol`:`ot`}cimen(e){let t=new sp,n=[],r=[];for(let e=0;e<5;e++){let t=e*2.4,i=e?.16:0,a=Math.cos(t)*i,o=Math.sin(t)*i,s=Math.cos(t*1.7+1)*.05,c=Math.sin(t*1.7+1)*.05,l=.3+e%3*.12,u=n.length/4;n.push(a-s,0,o-c,0,a+s,0,o+c,0,a+Math.cos(t)*.09,l,o+Math.sin(t)*.09,1),r.push(u,u+1,u+2)}t.setAttribute(`position`,new R(n,4)),t.setIndex(r);let i=Math.floor(e/.82),a=new Float32Array(i*i*4),o=S0(5);for(let e=0;e<i*i;e++)a.set([(e%i+o())*.82,((e/i|0)+o())*.82,o(),o()],e*4);t.setAttribute(`ofs`,new fc(a,4)),t.instanceCount=i*i;let s=new ef({side:2,uniforms:{...ev,yuk:{value:this.doku},oy:{value:B()},L:{value:e}},vertexShader:`attribute vec4 position_; attribute vec4 ofs; uniform sampler2D yuk; uniform vec3 oy; uniform float zaman,L; varying float vT,vO; varying vec3 vW; varying float vR; 
vec2 al(vec2 p){ vec2 g=(p+${280 .toFixed(1)})/${2 .toFixed(1)}; vec2 i=floor(g),f=g-i; ivec2 q=ivec2(i); vec4 a=texelFetch(yuk,q,0),b=texelFetch(yuk,q+ivec2(1,0),0),c=texelFetch(yuk,q+ivec2(0,1),0),d=texelFetch(yuk,q+ivec2(1,1),0); return mix(mix(a.xy,b.xy,f.x),mix(c.xy,d.xy,f.x),f.y); }
void main(){ vec2 m=oy.xz, p=mod(ofs.xy-m,L)-L*.5+m; vec2 h=al(p); float u=length(p-m)/(L*.5); float s=step(.5+ofs.z*.35,h.y)*(1.-smoothstep(.72,1.,u))*(.75+ofs.w*.75); float a=ofs.z*6.28; mat2 R=mat2(cos(a),sin(a),-sin(a),cos(a)); vec3 q=position; q.xz=R*q.xz; q*=s; vT=q.y>.01?1.:0.; float rz=sin(zaman*1.7+p.x*.16+p.y*.11)+.5*sin(zaman*3.1+p.x*.4); q.x+=vT*rz*.07*s; q.z+=vT*rz*.05*s; vec2 dk=p-oy.xz; float dl=length(dk); if(dl<1.1&&vT>.5) q.xz+=normalize(dk+.001)*(1.1-dl)*.4; vW=vec3(p.x+q.x,h.x+q.y-.02,p.y+q.z); vO=ofs.w; vR=rz; if(s<.05){ gl_Position=vec4(2.,2.,2.,1.); return; } gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`,fragmentShader:`varying float vT,vO,vR; varying vec3 vW; uniform vec3 golge,renk; ${tv} ${nv} void main(){ vec3 a=vec3(.105,.26,.06), b=mix(vec3(.30,.50,.10),vec3(.44,.58,.13),vO); vec3 c=mix(a,b,vT*(.85+.15*vR)); float g=golgele(vW+vec3(0.,.12,0.)); gl_FragColor=vec4(sisle(c*mix(golge,renk,g),length(cameraPosition-vW)),1.);
 #include <colorspace_fragment>
}`}),c=this.ot_=new Ss(t,s);c.frustumCulled=!1,this.grup.add(c)}su(){let e=new gd(1400,1400,1,1).rotateX(-Math.PI/2),t=new ef({uniforms:{...ev,yuk:{value:this.doku}},vertexShader:`varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`varying vec3 vW; uniform sampler2D yuk; uniform float zaman; uniform vec3 renk,golge,yon; ${tv} ${nv} float al(vec2 p){ vec2 g=(p+${280 .toFixed(1)})/${2 .toFixed(1)}; if(g.x<0.||g.y<0.||g.x>=${280 .toFixed(1)}||g.y>=${280 .toFixed(1)}) return -15.; vec2 i=floor(g),f=g-i; ivec2 q=ivec2(i); return mix(mix(texelFetch(yuk,q,0).x,texelFetch(yuk,q+ivec2(1,0),0).x,f.x),mix(texelFetch(yuk,q+ivec2(0,1),0).x,texelFetch(yuk,q+ivec2(1,1),0).x,f.x),f.y); }
float hs(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); } vec2 hs2(vec2 p){ return vec2(hs(p),hs(p+37.7)); }
float hucre(vec2 p){ vec2 i=floor(p),f=p-i; float a=9.,b=9.; for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec2 g=vec2(x,y); vec2 o=hs2(i+g); o=.5+.42*sin(zaman*.7+6.28*o); float d=length(g+o-f); if(d<a){ b=a; a=d; } else b=min(b,d); } return b-a; }
void main(){ vec2 p=vW.xz; float d=-al(p); float u=length(cameraPosition-vW); vec3 c=mix(vec3(.10,.60,.62),vec3(.018,.23,.44),smoothstep(.3,7.,d)); float w=hucre(p*.16+vec2(zaman*.05,zaman*.03)); float ince=1.-smoothstep(60.,220.,u); c=mix(c,c*1.45+.05,(1.-smoothstep(.03,.075,w))*.55*ince); float w2=hucre(p*.05-vec2(zaman*.02)); c*=.94+.12*smoothstep(.1,.5,w2); float s=sin(d*3.4-zaman*1.5+sin(p.x*.4+p.y*.3)*1.2); float kp=smoothstep(1.5,0.,d)*smoothstep(.55,.72,s)+1.-smoothstep(.08,.3,d+.12*sin(p.x*1.1+zaman)+.1*sin(p.y*1.3-zaman)); c=mix(c,vec3(.93,.98,1.),clamp(kp,0.,1.)); c*=mix(golge*1.15,renk,golgele(vW)); vec3 v=normalize(cameraPosition-vW); float f=pow(1.-max(v.y,0.),4.); c=mix(c,vec3(.50,.76,.92),f*.55); vec3 rr=reflect(-v,vec3(0.,1.,0.)); float gn=pow(max(dot(rr,yon),0.),60.); c+=step(.35,gn*(.4+hs(floor(p*1.7)+floor(zaman*2.))))*.5; gl_FragColor=vec4(sisle(c,u*.8),1.);
 #include <colorspace_fragment>
}`}),n=this.deniz=new Ss(e,t);n.frustumCulled=!1,this.grup.add(n)}gok(){let e=new ef({side:1,depthWrite:!1,uniforms:ev,vertexShader:`varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }`,fragmentShader:`varying vec3 vD; uniform vec3 yon,sis; uniform float zaman,carp; float hs(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); } float nz(vec2 p){ vec2 i=floor(p),f=p-i; f=f*f*(3.-2.*f); return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y); } float fb(vec2 p){ float s=0.,a=.5; for(int i=0;i<4;i++){ s+=a*nz(p); p=p*2.03+7.1; a*=.5; } return s; }
void main(){ vec3 d=normalize(vD); float y=max(d.y,0.); vec3 c=mix(sis,vec3(.10,.36,.78),smoothstep(0.,.55,y)); c=mix(c,vec3(.05,.22,.60),smoothstep(.5,1.,y)); float s=dot(d,yon); c+=vec3(1.,.8,.5)*.35*smoothstep(.75,1.,s); c=mix(c,vec3(1.4,1.3,1.05),smoothstep(.9975,.998,s)); if(d.y>.02){ vec2 p=d.xz/(d.y+.14)*1.15+vec2(zaman*.006,0.); float f=fb(p*1.5), a=smoothstep(.54,.57,f), g=fb((p+yon.xz*.09)*1.5); vec3 b=mix(vec3(.72,.82,.96),vec3(1.05,1.04,1.02),smoothstep(-.015,.02,f-g+.012)); b=mix(b,vec3(1.08),smoothstep(.62,.64,f)); c=mix(c,b,a*smoothstep(.02,.16,d.y)*.94); } if(carp>0.) c=mix(c,vec3(1.),carp); gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
}`}),t=new Ss(new _d(10,24,16),e);t.frustumCulled=!1,t.renderOrder=-10,this.grup.add(t)}},bv=new L,xv=new dr,Sv=new hn,Cv=new xr,wv=class{constructor(e=1){this.p=[],this.n=[],this.c=[],this.i=[],this.M=new dr,this.r=S0(e),this.y=[]}it(e,t,n,r=0,i=1){return this.y.push(this.M.clone()),this.M.multiply(xv.compose(B(e,t,n),Sv.setFromEuler(Cv.set(0,r,0)),typeof i==`number`?B(i,i,i):B(...i))),this}cik(){return this.M=this.y.pop(),this}ekle(e,t,n={}){let r=e.attributes.position,i=e.attributes.normal,a=this.p.length/3,o=this.M.clone().multiply(xv.compose(B(...n.k||[0,0,0]),Sv.setFromEuler(Cv.set(...n.r||[0,0,0])),B(...n.s||[1,1,1]))),s=new vn().getNormalMatrix(o),c=B(),l=n.ust===void 0?0:new L(n.ust),u=new L(t);e.computeBoundingBox();let d=e.boundingBox.min.y,f=e.boundingBox.max.y;for(let e=0;e<r.count;e++){c.fromBufferAttribute(r,e);let t=(c.y-d)/(f-d||1);n.boz&&c.addScalar(0).add(B(this.r()-.5,this.r()-.5,this.r()-.5).multiplyScalar(n.boz)),c.applyMatrix4(o),this.p.push(c.x,c.y,c.z),c.fromBufferAttribute(i,e).applyMatrix3(s).normalize(),this.n.push(c.x,c.y,c.z),bv.copy(u),l&&bv.lerp(l,t),this.c.push(bv.r,bv.g,bv.b,n.par||0)}let p=e.index;if(p)for(let e=0;e<p.count;e++)this.i.push(p.getX(e)+a);else for(let e=0;e<r.count;e++)this.i.push(e+a);return this}kutu(e,t,n,r,i,a,o,s={}){return this.ekle(new al(r,i,a),o,{k:[e,t+i/2,n],...s})}sil(e,t,n,r,i,a,o,s={}){return this.ekle(new cl(i,r,a,s.n||10,1,s.acik),o,{k:[e,t+a/2,n],...s})}kon(e,t,n,r,i,a,o={}){return this.ekle(new ll(r,i,o.n||9),a,{k:[e,t+i/2,n],...o})}kur(e,t,n,r,i,a={}){let o=new md(r,a.d??1);return this.ekle(o,i,{k:[e,t,n],...a})}cati(e,t,n,r,i,a,o,s={}){let c=r/2,l=a/2,u=s.kirma||0,d=[[-c,0,-l],[c,0,-l],[c,0,l],[-c,0,l],[-c+u,i,0],[c-u,i,0]],f=[[3,2,5,4],[1,0,4,5],[0,3,4],[2,1,5],[0,1,2,3]],p=[],m=[],h=[];for(let e of f){let t=p.length/3,n=B(...d[e[0]]),r=B(...d[e[1]]).sub(n).cross(B(...d[e[2]]).sub(n)).normalize();for(let t of e)p.push(...d[t]),h.push(r.x,r.y,r.z);for(let n=2;n<e.length;n++)m.push(t,t+n-1,t+n)}let g=new yo;return g.setAttribute(`position`,new R(p,3)),g.setAttribute(`normal`,new R(h,3)),g.setIndex(m),this.ekle(g,o,{k:[e,t,n],...s})}geo(){let e=new yo;return e.setAttribute(`position`,new R(this.p,3)),e.setAttribute(`normal`,new R(this.n,3)),e.setAttribute(`renk`,new R(this.c,4)),e.setIndex(this.i),e.computeBoundingSphere(),e}},Tv=`attribute vec4 renk; varying vec3 vN,vW; varying vec4 vC; uniform float zaman; uniform float salin;
void main(){ vec4 w=vec4(position,1.); vec3 n=normal;
#ifdef USE_INSTANCING
 w=instanceMatrix*w; n=mat3(instanceMatrix)*n;
#endif
 w=modelMatrix*w; if(salin>0.){ float y=max(0.,position.y-1.); w.x+=sin(zaman*1.3+w.x*.2+w.z*.17)*y*salin; w.z+=cos(zaman*1.1+w.z*.21)*y*salin*.7; } vN=normalize(mat3(modelMatrix)*n); vC=renk;
#ifdef USE_INSTANCING_COLOR
 vC.rgb*=instanceColor.rgb;
#endif
 vW=w.xyz; `;function Ev(e={}){return new ef({uniforms:{...ev,salin:{value:e.salin||0},flas:{value:0}},side:e.iki?2:0,vertexShader:Tv+`gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`varying vec3 vN,vW; varying vec4 vC; uniform vec3 yon,renk,golge,nokta,noktaR; uniform float zaman; ${tv} ${nv} void main(){ vec3 n=normalize(vN); ${e.iki?`if(!gl_FrontFacing) n=-n;`:``} float d=dot(n,yon); float g=smoothstep(.0,.06,d)*golgele(vW+n*.14); vec3 c=vC.rgb*(.94+.06*smoothstep(-.2,.6,n.y)); vec3 r=c*mix(golge*(.86+.2*n.y),renk,g); vec3 p=nokta-vW; float pd=length(p); r+=c*noktaR*smoothstep(-.1,.25,dot(n,p/pd))/(1.+pd*pd*.04); if(vC.a>0.) r=mix(r,vC.rgb*(1.15+.15*sin(zaman*2.+vW.x)),vC.a); gl_FragColor=vec4(sisle(r,length(cameraPosition-vW)),1.);
 #include <colorspace_fragment>
}`})}function ey(e={}){return new ef({uniforms:{...ev,salin:{value:e.salin||0},kal:{value:e.kal||1}},side:1,vertexShader:`uniform float kal; `+Tv+` vec4 c=projectionMatrix*viewMatrix*w; w.xyz+=vN*(.0045*kal*clamp(c.w,3.,40.)*.5+.004); gl_Position=projectionMatrix*viewMatrix*w; gl_Position.z+=.0006*gl_Position.w; }`,fragmentShader:`varying vec3 vN,vW; varying vec4 vC; ${tv} void main(){ gl_FragColor=vec4(sisle(vC.rgb*vC.rgb*.14+vec3(.012,.008,.02),length(cameraPosition-vW)*1.6),1.);
 #include <colorspace_fragment>
}`})}var ty=8,ny=(e,t)=>(Math.floor(e/ty)+500)*1e3+Math.floor(t/ty)+500,ry=class{constructor(e,t){this.o=t,this.s=e,this.ar=new yv(t),e.add(this.ar.grup),this.iz=new Map,this.kir=[],this.oyn=[],this.t=0,this.mat=Ev(),this.yap=Ev({salin:.018,iki:0}),this.cz=t.guc>0?ey():0,this.czY=t.guc>1?ey({salin:.018,kal:.8}):0;let n=this.r=S0(77);this.kur(n)}h(e,t){return this.ar.h(e,t)}carp(e){let t=e.r??Math.hypot(e.a,e.b);e.yon!==void 0&&(e.c=Math.cos(e.yon),e.s=Math.sin(e.yon));for(let n=Math.floor((e.x-t-1)/ty);n<=Math.floor((e.x+t+1)/ty);n++)for(let r=Math.floor((e.z-t-1)/ty);r<=Math.floor((e.z+t+1)/ty);r++){let t=(n+500)*1e3+r+500,i=this.iz.get(t);i||this.iz.set(t,i=[]),i.push(e)}return e}yer(e,t,n=1e9){let r=this.h(e,t),i=this.iz.get(ny(e,t));if(i)for(let a of i)a.yok||a.y1>n+.55||a.y1<r||(a.r===void 0?Math.abs((e-a.x)*a.c-(t-a.z)*a.s)<a.a&&Math.abs((e-a.x)*a.s+(t-a.z)*a.c)<a.b:(e-a.x)**2+(t-a.z)**2<a.r*a.r)&&(r=a.y1);return r}it(e,t=.42,n=1.6){let r=null,i=this.iz.get(ny(e.x,e.z));if(i)for(let a of i){if(a.yok||e.y>a.y1-.5||e.y+n<a.y0)continue;let i=e.x-a.x,o=e.z-a.z;if(a.r!==void 0){let n=a.r+t,s=i*i+o*o;if(s<n*n){let t=Math.sqrt(s)||.001;e.x=a.x+i/t*n,e.z=a.z+o/t*n,r={x:i/t,z:o/t,c:a}}}else{let n=i*a.c-o*a.s,s=i*a.s+o*a.c,c=a.a+t-Math.abs(n),l=a.b+t-Math.abs(s);if(c>0&&l>0){let t=0,i=0;c<l?t=Math.sign(n)||1:i=Math.sign(s)||1;let o=t*a.c+i*a.s,u=-t*a.s+i*a.c,d=c<l?c:l;e.x+=o*d,e.z+=u*d,r={x:o,z:u,c:a}}}}let a=Math.hypot(e.x,e.z);return a>262&&(e.x*=262/a,e.z*=262/a),r}isin(e,t,n){let r=n;for(let i=.4;i<n;i+=.35){let n=e.x+t.x*i,a=e.y+t.y*i,o=e.z+t.z*i;if(a<this.h(n,o)+.25){r=i;break}let s=this.iz.get(ny(n,o));if(s){let e=0;for(let t of s)if(!t.yok&&!t.ince&&a>t.y0&&a<t.y1&&(t.r===void 0?Math.abs((n-t.x)*t.c-(o-t.z)*t.s)<t.a&&Math.abs((n-t.x)*t.s+(o-t.z)*t.c)<t.b:(n-t.x)**2+(o-t.z)**2<t.r*t.r)){e=1;break}if(e){r=i-.3;break}}}return Math.max(.6,r)}ag(e,t,n=0,r=0,i=0,a=0,o=1,s=this.cz){let c=new mi,l=new Ss(e,t||this.mat);return l.layers.enable(1),c.add(l),s&&c.add(new Ss(e,s)),c.position.set(n,r,i),c.rotation.y=a,c.scale.setScalar(o),c.updateMatrixWorld(!0),c.traverse(e=>{e.matrixAutoUpdate=!1}),this.s.add(c),c}suru(e,t,n={}){let r=n.salin?this.yap:this.mat,i=n.salin?this.czY:this.cz,a=n.hucre||70,o=new Map;for(let e of t){let t=Math.floor(e.x/a)+`,`+Math.floor(e.z/a);o.has(t)||o.set(t,[]),o.get(t).push(e)}let s=new dr,c=new hn,l=new xr;for(let t of o.values()){let a=new bc(e,r,t.length),o=i&&n.ciz!==0?new bc(e,i,t.length):0;t.forEach((e,t)=>{c.setFromEuler(l.set(e.rx||0,e.ry||0,e.rz||0)),s.compose(B(e.x,e.y,e.z),c,typeof e.s==`object`?B(...e.s):B(e.s,e.s,e.s)),a.setMatrixAt(t,s),o&&o.setMatrixAt(t,s),a.setColorAt(t,new L(e.renk??0xffffff)),e.I=a,e.C=o,e.i=t,e.m=s.clone()}),a.layers.enable(1);for(let e of[a,o])e&&(e.computeBoundingSphere(),e.matrixAutoUpdate=!1,this.s.add(e))}return t}gizle(e,t){let n=t?new dr().makeScale(0,0,0).setPosition(e.x,-50,e.z):e.m;for(let t of[e.I,e.C])t&&(t.setMatrixAt(e.i,n),t.instanceMatrix.needsUpdate=!0)}kirilir(e,t,n,r,i,a){return e.tip=t,e.can=e.tam=i,e.kr=a,e.R=n,e.H=r,e.c=this.carp({x:e.x,z:e.z,r:n,y0:e.y-1,y1:e.y+r,ince:1,kir:e}),this.kir.push(e),e}vur(e,t,n=1){let r=[];for(let i=Math.floor((e.x-t)/ty);i<=Math.floor((e.x+t)/ty);i++)for(let a=Math.floor((e.z-t)/ty);a<=Math.floor((e.z+t)/ty);a++){let o=this.iz.get((i+500)*1e3+a+500);if(o)for(let i of o){let a=i.kir;a&&!i.yok&&a.vt!==this.t&&(Math.hypot(a.x-e.x,a.z-e.z)>t+a.R||e.y>i.y1+1.2||e.y+2<i.y0||(a.vt=this.t,a.can-=n,a.can<=0&&(i.yok=1,a.geri=this.t+45,this.gizle(a,1),r.push(a))))}}return r}guncelle(e,t){this.t+=e;for(let e of this.kir)e.c.yok&&this.t>e.geri&&(!t||Math.hypot(e.x-t.x,e.z-t.z)>14)&&(e.c.yok=0,e.can=e.tam,this.gizle(e,0));for(let t of this.oyn)t(this.t,e)}kur(e){let t=this,n=(e,n,r={})=>{let i=t.h(e,n),a=t.ar.nor(e,n);if(i<(r.alt??2.2)||i>(r.ust??40)||a.y<(r.dik??.84)||Math.hypot(e,n)<(r.mey??34)||hv(e,n)<(r.yol??4))return null;for(let[t,i]of[[`liman`,44],[`degirmen`,24],[`harabe`,20]])if(r.bos!==0&&Math.hypot(e-cv[t][0],n-cv[t][1])<i)return null;return i},r=new wv(3);r.sil(0,-.4,0,.24,.17,2.2,6109989,{n:7}),[[1.5,2.05,2.1],[2.75,1.65,2],[3.95,1.22,1.9],[5.05,.8,1.8]].forEach(([e,t,n],i)=>r.kon(0,e,0,t,n,1855284,{ust:[3110727,3704400,4428890,5547366][i],n:10,r:[0,i,0]}));let i=new wv(4);i.sil(0,-.4,0,.34,.2,2.9,7031344,{n:8}).sil(.35,2,.1,.15,.1,1.5,7031344,{n:6,r:[0,0,-.6]});for(let[e,t,n,r]of[[0,4,0,1.7],[1.2,3.4,.4,1.15],[-1.15,3.5,-.3,1.25],[.2,3.3,-1.2,1.1],[-.3,3.3,1.2,1.15],[.3,5.1,.1,1.15]])i.kur(e,t,n,r,4160044,{d:2,ust:8369479,s:[1,.86,1]});let a=new wv(5);a.sil(0,-.3,0,.16,.12,1,6109989,{n:6}).ekle(new _d(1,10,9),2050607,{k:[0,3.9,0],s:[.78,3.5,.78],ust:4160840});let o=new wv(6);for(let e=0;e<6;e++)o.sil(Math.sin(e*.28)*e*.16,e*.9-.3,0,.22-e*.018,.18-e*.014,.98,e%2?9071172:8018745,{n:8,r:[0,0,-e*.05]});for(let e=0;e<8;e++){let t=e*E0/8+.2,n=new ll(.34,3,4,1);n.scale(1,1,.16),o.ekle(n,4164154,{k:[.95+Math.cos(t)*1.25,4.86-e%2*.1,Math.sin(t)*1.25],r:[0,0,0],ust:9093196});let r=o.p.length/3,i=n.attributes.position.count,a=new hn().setFromUnitVectors(B(0,1,0),B(Math.cos(t),-.32-e%2*.16,Math.sin(t)).normalize());for(let n=r-i;n<r;n++){let r=B(o.p[n*3]-.95-Math.cos(t)*1.25,o.p[n*3+1]-4.86+e%2*.1,o.p[n*3+2]-Math.sin(t)*1.25).applyQuaternion(a),i=B(o.n[n*3],o.n[n*3+1],o.n[n*3+2]).applyQuaternion(a);o.p.splice(n*3,3,r.x+.95+Math.cos(t)*1.25,r.y+4.9,r.z+Math.sin(t)*1.25),o.n.splice(n*3,3,i.x,Math.abs(i.y)+.3,i.z)}}for(let[e,t]of[[.75,.2],[1.15,.1],[.95,-.2]])o.kur(e,4.62,t,.16,5912608,{d:1});let s=new wv(8);{let e=new md(1,1),t=e.attributes.position,n=S0(9),r=new Map;for(let e=0;e<t.count;e++){let i=[t.getX(e),t.getY(e),t.getZ(e)].map(e=>e.toFixed(2)).join();r.has(i)||r.set(i,.78+n()*.42);let a=r.get(i);t.setXYZ(e,t.getX(e)*a,t.getY(e)*a*.8,t.getZ(e)*a)}e.computeVertexNormals(),s.ekle(e,7301740,{ust:0xa29a94})}let c=[r,i,a,o,s].map(e=>e.geo()),l=[[],[],[],[],[]],u=this.o.guc>1?1:this.o.guc?.8:.55,d=(n,r,i,a,o={})=>{let s=t.h(r,i),c={x:r,y:s-.1,z:i,ry:e()*6.28,s:a,...o};return l[n].push(c),n<4?t.kirilir(c,`agac`,[.34,.42,.3,.3][n]*a,[6.5,4.5,6.6,5][n]*a,3,n?6265404:3504458):a<1.25?t.kirilir(c,`kaya`,.8*a,.72*a,3,9275011):t.carp({x:r,z:i,r:.84*a,y0:s-2,y1:s+.66*a}),c};for(let t=0;t<1700*u;t++){let r=e()*E0,i=34+Math.sqrt(e())*176,a=Math.cos(r)*i,o=Math.sin(r)*i,s=Math.hypot(a-cv.orman[0],o-cv.orman[1]),c=Math.hypot(a-cv.peri[0],o-cv.peri[1]),l=Math.hypot(a-cv.yanardag[0],o-cv.yanardag[1]),u=Math.hypot(a-cv.kumsal[0],o-cv.kumsal[1]),f=n(a,o);if(f===null||c<46||l<56)continue;let p=Math.hypot(a-cv.zirve[0],o-cv.zirve[1]);if(u<36||f<3.2){e()<.2&&d(3,a,o,.85+e()*.4);continue}let m=s<62||p<100?.95:dv(a*.03,o*.03,2)>.5?.5:.12;e()>m||(s<60&&e()<.5||p<100?d(0,a,o,.85+e()*.75,{renk:f>26?0xcfe6f2:[0xffffff,0xe8f2d8,0xd8eadc][t%3]}):d(e()<.14?2:1,a,o,.8+e()*.5,{renk:[0xffffff,0xfff0c8,0xe6f5d0,0xffe0b0][t%4]}))}for(let t=0;t<230*u;t++){let t=e()*E0,r=36+Math.sqrt(e())*176,i=Math.cos(t)*r,a=Math.sin(t)*r,o=n(i,a,{alt:.3,dik:.6,ust:70});if(o===null)continue;let s=Math.hypot(i-cv.yanardag[0],a-cv.yanardag[1])<60,c=Math.hypot(i-cv.peri[0],a-cv.peri[1])<48;d(4,i,a,.4+e()*e()*2.6,{ry:e()*6,renk:s?5918808:c?0xffc79a:o>34?0xe8f4ff:0xffffff})}c.forEach((e,t)=>l[t].length&&this.suru(e,l[t],{salin:t<4})),this.liman(e),this.meydan(e),this.peri(e),this.degirmen(e),this.harabe(e),this.lav(e),this.kucuk(e,n)}ev(e,t,n,r,i,a,o,s={}){let c=this.h(t,n),l=o*2.7,u=s.dv||0xf1e8d6,d=s.ct||0xb8492f,f=5912098;e.it(t,c,n,r),e.kutu(0,-1.2,0,i+.2,1.9,a+.2,9406076).kutu(0,.7,0,i,l-.7,a,u);let p=o>1?.5:0;if(o>1){e.kutu(0,2.75,0,i+p*2,l-2.6,a+p*2,u),e.kutu(0,2.62,0,i+p*2+.1,.2,a+p*2+.1,f);for(let t of[-1,1])for(let n=-1;n<=1;n++)e.kutu(n*i*.36,2.1,t*(a/2+.25),.14,.7,.14,f,{r:[t*.7,0,0]})}let m=i/2+p,h=a/2+p;for(let t of[-1,1])for(let n of[-1,1])e.kutu(t*(m-.05),o>1?2.8:.7,n*(h-.05),.2,l-(o>1?2.7:.7),.2,f);e.cati(0,l,0,m*2+1.1,1.5+i*.13,h*2+1.1,d,{kirma:1.5}),e.kutu(0,l-.06,0,m*2+.9,.16,h*2+.9,f),e.kutu(i*.24,l+.5,-a*.1,.6,1.7,.6,0xa3978a).kutu(i*.24,l+2.2,-a*.1,.76,.14,.76,f);let g=(t,n,r,i,a=1)=>{if(e.it(t,n,r,i),e.kutu(0,0,0,.92,1.36,.1,f).kutu(0,.09,.02,.72,1.18,.1,3102067,{ust:7976144}).kutu(0,.62,.05,.72,.06,.1,f).kutu(0,.09,.05,.06,1.18,.1,f),a)for(let t of[-1,1])e.kutu(t*.72,.04,.06,.42,1.28,.07,s.kp||4161414);e.cik()};for(let e=0;e<o;e++){let t=e?p:0,n=e*2.75+(e?.75:1.05);for(let r of[-1,1])for(let o=0;o<3;o++)!e&&r>0&&o===1||g((o-1)*i*.32,n,r*(a/2+t),r>0?0:Math.PI);for(let e of[-1,1])for(let r of[-1,1])g(e*(i/2+t),n,r*a*.24,e*Math.PI/2)}e.kutu(0,.1,a/2+.03,1.4,2.3,.14,f).kutu(0,.15,a/2+.07,1.1,2.1,.14,9064234).kutu(.3,1.1,a/2+.15,.09,.09,.09,0xe0b94a).kutu(0,-.15,a/2+.5,1.8,.3,1,0x9d948a).kutu(0,2.35,a/2+.35,1.9,.12,.8,d,{r:[.25,0,0]});for(let t of[-1,1])e.kutu(t*1.15,.1,a/2+.35,.5,.4,.5,0xa8583a),e.kur(t*1.15,.72,a/2+.35,.36,4160044,{d:1,ust:8829770});e.cik(),this.carp({x:t,z:n,a:i/2+p*.4,b:a/2+p*.4,yon:r,y0:c-2,y1:c+l}),this.carp({x:t,z:n,a:i/2-.6,b:a*.2,yon:r,y0:c+l-.5,y1:c+l+.9+i*.07})}liman(e){let t=new wv(21),[n,r]=cv.liman;for(let[e,i,a,o,s,c,l]of[[-26,-26,.5,7,6,2],[-31,-8,1.35,7.5,6,2,{ct:0x9c3f2c,dv:0xe8c98a}],[-33,12,1.6,6.4,6,1,{dv:0xd9e2e0}],[27,-27,-.5,7.5,6.4,2,{dv:0xe7b9a0,kp:9060154}],[33,-8,-1.4,7,6,2,{kp:5204538}],[33,12,-1.62,7,6,1,{dv:0xf0d9a8,ct:0xa5452f}],[-13,-35,.1,6.4,5.6,1,{dv:0xe9d6bb}],[17,-36,-.1,6.6,5.6,2,{dv:0xcfdde0,kp:3498106}]])this.ev(t,n+e,r+i,a,o,s,c,l);t.kutu(n,.2,r+30.4,88,3.05,3,0x9b9186,{ust:0xb7ada0}),this.carp({x:n,z:r+30.4,a:44,b:1.5,yon:0,y0:-3,y1:3.25});for(let e of[-20,8,30]){t.kutu(n+e,2.55,r+43,3.6,.28,24,9068600);for(let i=0;i<12;i++)t.kutu(n+e,2.82,r+32+i*2,3.7,.06,1.8,i%2?0x9a6e42:9528891);for(let i=0;i<5;i++)for(let a of[-1,1])t.sil(n+e+a*1.7,-5,r+33+i*5.2,.2,.18,8.9,5979429,{n:7});this.carp({x:n+e,z:r+43,a:1.85,b:12.2,yon:0,y0:2,y1:2.9})}for(let[e,i,a,o]of[[-15,-12,.5,0xc9403c],[-17,2,1.4,3112842],[16,-12,-.5,0xe0a030],[18,3,-1.4,5933628]]){let s=n+e,c=r+i,l=this.h(s,c);t.it(s,l,c,a),t.kutu(0,0,0,3.4,.95,1.3,9067572).kutu(0,.95,0,3.6,.1,1.5,0xa8743f);for(let e of[-1,1])for(let n of[-1,1])t.sil(e*1.7,0,n*.9,.06,.06,2.5+(n<0?.4:0),5979429,{n:6});for(let e=0;e<7;e++)t.kutu(-1.71+e*.57,2.62,0,.57,.07,2.4,e%2?0xf5ead2:o,{r:[.19,0,0]});for(let e=0;e<9;e++)t.kur(-1.3+e%5*.62,1.16,e>4?.3:-.22,.17,[0xd8432f,0xf09a2a,8367674,0xe8c83a][e%4],{d:1});t.cik(),this.carp({x:s,z:c,a:1.7,b:.7,yon:a,y0:l,y1:l+1.05,ince:1})}let i=n+47,a=r+26;t.sil(i,-4.8,a,5.4,4.8,8.2,9406076,{n:14}),this.carp({x:i,z:a,r:4.9,y0:-6,y1:3.4000000000000004});for(let e=0;e<6;e++)t.sil(i,3.4000000000000004+e*2.6,a,2.5-e*.2,2.3-e*.2,2.6,e%2?0xc9403c:0xf4efe4,{n:16});this.carp({x:i,z:a,r:2.1,y0:0,y1:19.2}),t.sil(i,19,a,2.2,2.3,.35,3814720,{n:16}).sil(i,19.3,a,1,1,1.9,0xffe9a0,{n:10,par:1}).kon(i,21.2,a,1.7,1.7,0xb03a34,{n:12});for(let e=0;e<10;e++){let n=e*E0/10;t.sil(i+Math.cos(n)*2.1,19.3,a+Math.sin(n)*2.1,.05,.05,1,3814720,{n:5})}{let e=this.h(n,r-6);t.sil(n,e-.4,r-6,3,2.9,1,0xa89e92,{n:12}).sil(n,e+.52,r-6,2.5,2.5,.1,5223620,{n:12}).sil(n,e,r-6,.5,.36,2,0xb7ada0,{n:8}).sil(n,e+1.9,r-6,.5,1.1,.4,0xa89e92,{n:10}).sil(n,e+2.24,r-6,.95,.95,.08,5223620,{n:10}),this.carp({x:n,z:r-6,r:2.95,y0:e-1,y1:e+.62,ince:1}),this.carp({x:n,z:r-6,r:.7,y0:e,y1:e+2.3,ince:1})}for(let[e,i,a,o]of[[-22,-20,22,-21],[-25,6,26,6]])for(let s=0;s<15;s++){let c=s/14,l=7.6-Math.sin(c*Math.PI)*1.7;t.kur(n+b0(e,a,c),l,r+b0(i,o,c),.2,[0xff8a4a,0xffd36a,7000264,0xf06a7a][s%4],{d:1,par:.7})}this.ag(t.geo());let o=e=>{let t=new wv(23),n=new _d(1,14,8,0,E0,Math.PI/2,Math.PI/2);t.ekle(n,e,{s:[1.5,1.25,4],k:[0,.9,0]}).kutu(0,.82,0,2.7,.12,6.4,0x9a6e42).kutu(0,.9,-1.2,1.5,1.2,1.7,0xf4efe4).kutu(0,2.1,-1.2,1.8,.14,2,e).sil(0,.9,.9,.09,.06,5.4,5979429,{n:7});let r=new yo;return r.setAttribute(`position`,new R([0,0,0,0,0,-3,0,4.3,0,.05,0,0,.05,4.3,0,.05,0,-3],3)),r.setAttribute(`normal`,new R([-1,0,0,-1,0,0,-1,0,0,1,0,0,1,0,0,1,0,0],3)),t.ekle(r,0xf2e6cc,{k:[0,1.7,.8]}),t.geo()};[[3112842,-14,44,.1],[0xc9403c,14.4,47,.05],[0xe0a030,25,40,-.1],[4153242,62,52,.9]].forEach(([e,t,i,a],s)=>{let c=this.ag(o(e),0,n+t,0,r+i,a,1.15);this.oyn.push(e=>{c.position.y=-.15+Math.sin(e*.9+s*2)*.13,c.rotation.set(Math.sin(e*.7+s)*.03,a,Math.sin(e*.8+s*3)*.05),c.updateMatrix(),c.updateMatrixWorld(!0);for(let e of c.children)e.matrixWorld.copy(c.matrixWorld)}),this.carp({x:n+t,z:r+i,a:1.4,b:3.7,yon:a,y0:-2,y1:.95,ince:1})})}meydan(){let e=new wv(31);for(let t=0;t<28;t++){let n=(t+.5)/28*E0,r=0;for(let e of pv){let t=e[0];Math.hypot(t[0],t[1])<40&&Math.abs(Math.atan2(Math.sin(n-Math.atan2(t[1],t[0])),Math.cos(n-Math.atan2(t[1],t[0]))))<.2&&(r=1)}if(!r&&(e.kutu(Math.cos(n)*30,8.2,Math.sin(n)*30,1.5,1.35,6.2,0xa1968a,{r:[0,-n,0],ust:0xb9aea0}),e.kutu(Math.cos(n)*31.5,8.2,Math.sin(n)*31.5,1.6,2.1,6.5,9800318,{r:[0,-n,0],ust:0xb0a596}),this.carp({x:Math.cos(n)*30,z:Math.sin(n)*30,a:.75,b:3.1,yon:-n,y0:7,y1:9.55,ince:1}),this.carp({x:Math.cos(n)*31.5,z:Math.sin(n)*31.5,a:.8,b:3.25,yon:-n,y0:7,y1:10.3,ince:1}),t%4==1)){let r=Math.cos(n)*34,i=Math.sin(n)*34;e.sil(r,8,i,.12,.1,7.4,5979429,{n:7}).kur(r,15.5,i,.2,0xe0b94a,{d:1});let a=[0xc9403c,3112842,0xe0a030,6965920,5212732,0xd86a9a,4153242][t/4|0],o=new gd(2.6,1.5,6,1).translate(1.3,0,0),s=new wv(1);s.ekle(o,a).ekle(new gd(2.6,.34,6,1).translate(1.3,0,.01),0xf5ead2);let c=new Ss(s.geo(),this.bay||=iy());c.position.set(r,14.5,i),c.rotation.y=n*2,c.layers.enable(1),this.s.add(c)}}let t=new wv(33);t.kutu(0,0,0,1.5,.4,1.5,0xb0a596).sil(0,.4,0,.56,.5,3.4,0xc9bfae,{n:12,ust:0xe0d6c4}).kutu(0,3.8,0,1.35,.4,1.35,0xb0a596);let n=[];for(let e=0;e<8;e++){let t=e*E0/8+.39;n.push(this.kirilir({x:Math.cos(t)*24.4,y:9,z:Math.sin(t)*24.4,ry:t,s:1},`sutun`,.62,4.2,4,0xc9bfae))}this.suru(t.geo(),n,{hucre:200});{let t=this.h(-15,-43);for(let n=0;n<5;n++)e.sil(-15,t-1.5+n*.5,-43,7.6-n*.9,7.4-n*.9,1.5,n%2?0x9a8f84:0xaca194,{n:9});this.carp({x:-15,z:-43,r:6.6,y0:t-3,y1:t+1.3});let n=new _d(4.4,72,50),r=n.attributes.position,i=B(),a=[];for(let e=0;e<r.count;e++){i.fromBufferAttribute(r,e);let t=Math.atan2(i.z,i.x),n=i.y/4.4,o=Math.abs(Math.sin(t*5+Math.sin(n*5)*1.4)),s=1+(o-.5)*.16-.1*Math.exp(-((Math.sin(t)*Math.cos(Math.asin(V(n,-1,1))))**2)*90);a.push(o),r.setXYZ(e,i.x*s,i.y*s*1.18,i.z*s)}n.computeVertexNormals();let o=e.p.length/3;e.ekle(n,9068608,{k:[-15,t+6.4,-43],r:[.12,.5,.1],ust:0xb98a58}),a.forEach((t,n)=>{if(t<.085){let t=(o+n)*4;e.c[t]=1.5,e.c[t+1]=.72,e.c[t+2]=.16,e.c[t+3]=1}}),this.carp({x:-15,z:-43,r:4.2,y0:t,y1:t+11.4}),this.koz=B(-15,t+6,-43)}this.ag(e.geo())}peri(e){let[t,n]=cv.peri,r=new wv(41);[[0,0,1.5],[9,6,1.1],[-10,8,1.25],[6,-12,1.3],[-8,-10,.95],[18,-4,1.4],[-20,-2,1.1],[15,17,1],[-4,20,1.35],[27,9,1.15],[-16,20,.9],[24,-17,1],[-22,-17,1.2],[2,-25,1],[32,-5,.9],[10,30,1.1]].forEach(([e,i,a],o)=>{let s=t+e,c=n+i,l=this.h(s,c)-.6;7.5*a,r.it(s,l,c,o*1.3,a),r.ekle(new cl(1.05,2.5,7.4,11,4),0xc88a5c,{k:[0,3.7,0],ust:0xe8bf90,boz:.16}),r.ekle(new cl(.7,1.12,1.2,10,1),0xd9a878,{k:[0,7.9,0]}),r.ekle(new ll(1.75,2.1,9,1),7227964,{k:[.1,9.2,0],ust:9266e3,boz:.12,r:[.08,0,.1]}),o%2==0&&r.kutu(0,.4,2.12,.95,1.7,.5,4860962,{r:[-.18,0,0]}).kutu(.7,3.6,1.5,.5,.62,.5,3809820,{r:[-.18,.5,0]}).kutu(-.6,4.7,1.25,.44,.55,.5,3809820,{r:[-.18,-.5,0]}),r.cik(),this.carp({x:s,z:c,r:2*a,y0:l-1,y1:l+4*a}),this.carp({x:s,z:c,r:1.35*a,y0:l+3*a,y1:l+9.4*a})}),this.ag(r.geo()),[[0xd8432f,0xf5ead2],[3112842,0xf0c24a],[0xe08a2a,8011658],[5212732,0xf5ead2],[4153262,0xf09aa8],[0xc93f6a,0xffd98a]].forEach(([e,r],i)=>{let a=new wv(50+i);for(let t=0;t<12;t++)a.ekle(new _d(3.6,3,12,t*E0/12,E0/12,0,2.5),t%2?e:r,{s:[1,1.12,1]});a.sil(0,-4.1,0,1.2,2.15,.75,r,{n:12,acik:!0}).kutu(0,-7,0,1.4,1.1,1.4,0x9a6a38,{ust:0xb98a4c}).kutu(0,-5.95,0,1.55,.16,1.55,5979429);for(let e of[-1,1])for(let t of[-1,1])a.sil(e*.78,-5.9,t*.78,.03,.03,2,5979429,{n:4});let o=this.ag(a.geo());this.oyn.push(e=>{let r=e*.012+i*1.05,a=34+i%3*13;o.position.set(t-20+Math.cos(r)*a,37+i%4*5+Math.sin(e*.3+i*2)*2,n+Math.sin(r)*a*1.4),o.rotation.set(Math.sin(e*.4+i)*.04,r,0),o.updateMatrix(),o.matrixWorld.copy(o.matrix);for(let e of o.children)e.matrixWorld.copy(o.matrix)})})}degirmen(e){let[t,n]=cv.degirmen,r=new wv(61);for(let[e,[i,a]]of[[-9,-6],[9,-10],[3,11]].entries()){let o=t+i,s=n+a,c=this.h(o,s);r.it(o,c,s,e*2.1),r.sil(0,-1.5,0,3.4,2.5,8.6,0xeee6d6,{n:14,ust:0xfaf5ea}).sil(0,-1.6,0,3.6,3.5,2.2,0x9b9186,{n:14}).kon(0,7,0,3,2.9,9062959,{n:14}).kutu(0,.5,3,1.2,2,.5,5912098).kutu(0,4.2,2.6,.8,1,.5,3102067).kutu(0,6.2,2.6,.5,.5,1.6,5912098),r.cik(),this.carp({x:o,z:s,r:3.1,y0:c-2,y1:c+7});let l=new wv(62);for(let e=0;e<8;e++){let t=e*E0/8;l.kutu(0,0,0,.14,5.1,.14,5912098,{k:[Math.cos(t)*2.5,Math.sin(t)*2.5,0],r:[0,0,t-Math.PI/2]}).kutu(0,0,0,1.25,3.6,.05,e%2?0xf5ead2:0xe7d4ac,{k:[Math.cos(t+.2)*3.1,Math.sin(t+.2)*3.1,.02],r:[0,0,t-Math.PI/2]})}let u=l.geo(),d=this.ag(u,this.ikiM||=Ev({iki:1}),0,0,0,0,1,0),f=e*2.1,p=B(Math.sin(f)*4.1+o,c+6.45,Math.cos(f)*4.1+s);this.oyn.push(t=>{d.position.copy(p),d.rotation.set(0,f,t*(.5+e*.13),`YXZ`),d.updateMatrix(),d.matrixWorld.copy(d.matrix),d.children[0].matrixWorld.copy(d.matrix)})}this.ev(r,t-16,n+10,1.9,7,6,1,{ct:0x9c3f2c}),this.ag(r.geo());let i=new wv(63);i.ekle(new cl(.85,.85,1.3,14).rotateZ(Math.PI/2),0xd9ad4a,{k:[0,.84,0],ust:0xf0cd6c});let a=[];for(let r=0;r<11;r++){let r=e()*6.28,i=7+e()*15,o=t+Math.cos(r)*i,s=n+Math.sin(r)*i;[[-9,-6],[9,-10],[3,11],[-16,10]].some(e=>Math.hypot(t+e[0]-o,n+e[1]-s)<6.5)||a.push(this.kirilir({x:o,y:this.h(o,s),z:s,ry:e()*6,s:1},`saman`,.9,1.7,1,0xe0b850))}this.suru(i.geo(),a)}harabe(e){let[t,n]=cv.harabe,r=new wv(71);r.kutu(t,10.6,n,19,1.8,13,0xa89c8a,{r:[0,.5,0],ust:0xc2b6a2}).kutu(t,12.4,n,16.5,.4,10.5,0xc9bfae,{r:[0,.5,0]}),this.carp({x:t,z:n,a:9.5,b:6.5,yon:.5,y0:9,y1:12.4}),this.carp({x:t,z:n,a:8.25,b:5.25,yon:.5,y0:11,y1:12.8});let i=new wv(72);i.kutu(0,0,0,1.3,.3,1.3,0xb7ab98).sil(0,.3,0,.5,.43,4.8,0xd6cbb8,{n:12,ust:0xeae0cd}).kutu(0,5.1,0,1.2,.35,1.2,0xb7ab98);let a=[],o=Math.cos(.5),s=Math.sin(.5),c=[];for(let e=0;e<6;e++)for(let r of[-1,1]){let i=-7.2+e*2.9,l=r*4.3,u=t+i*o+l*s,d=n-i*s+l*o;(e*7+(r>0?3:0))%5==1?(c.push({x:u,y:12.8,z:d,ry:.5,s:[1,.34,1]}),this.carp({x:u,z:d,r:.55,y0:12,y1:14.6,ince:1})):a.push(this.kirilir({x:u,y:12.8,z:d,ry:.5,s:1},`sutun`,.55,5.4,4,0xd6cbb8))}this.suru(i.geo(),a,{hucre:200}),this.suru(i.geo(),c,{hucre:200}),this.ag(r.geo())}lav(){let[e,t]=cv.yanardag,n=new Ss(new sl(13.5,40).rotateX(-Math.PI/2),this.lavM=new ef({uniforms:ev,vertexShader:`varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`varying vec3 vW; uniform float zaman; float hs(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); } vec2 h2(vec2 p){ return vec2(hs(p),hs(p+31.)); } void main(){ vec2 p=vW.xz*.42+vec2(zaman*.06,0.),i=floor(p),f=p-i; float a=9.,b=9.; for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec2 g=vec2(x,y),o=.5+.4*sin(zaman*.5+6.28*h2(i+g)); float d=length(g+o-f); if(d<a){ b=a; a=d; } else b=min(b,d); } float e=b-a; vec3 c=mix(vec3(1.6,.75,.12),vec3(1.1,.26,.03),smoothstep(.04,.14,e)); c=mix(c,vec3(.30,.05,.03),smoothstep(.2,.32,e)); gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
}`}));n.position.set(e,37.2,t),this.s.add(n),this.lavY=37.2}kucuk(e,t){let n=new wv(81);n.kutu(0,0,0,1,1,1,0xa9753f,{ust:0xc08d50});for(let e of[-1,1]){for(let t of[-1,1])n.kutu(e*.46,0,t*.46,.14,1.03,.14,7292966);n.kutu(0,e>0?.9:0,.46,.96,.14,.12,7292966).kutu(0,e>0?.9:0,-.46,.96,.14,.12,7292966).kutu(.46,e>0?.9:0,0,.12,.14,.96,7292966).kutu(-.46,e>0?.9:0,0,.12,.14,.96,7292966)}let r=new wv(82);r.ekle(new cl(.42,.36,.58,12),0x9a6233,{k:[0,.29,0]}).ekle(new cl(.36,.42,.58,12),0xa86d3b,{k:[0,.87,0]}).sil(0,.16,0,.4,.405,.08,4867664,{n:12}).sil(0,.92,0,.405,.4,.08,4867664,{n:12}).sil(0,.52,0,.435,.435,.1,4867664,{n:12});let i=new wv(83);i.ekle(new hd([[.02,0],[.2,0],[.34,.28],[.36,.46],[.2,.74],[.13,.82],[.2,.95]].map(e=>new F(...e)),12),0xb8603a,{ust:0xd98a55});let a=[],o=[],s=[],c=(t,n,r=3)=>{for(let i=0;i<r;i++){let r=t+(e()-.5)*3.4,i=n+(e()-.5)*3.4,c=this.h(r,i);if(c<.6)continue;let l=e();if(l<.45){let t=.8+e()*.35;a.push(this.kirilir({x:r,y:c,z:i,ry:e()*1.5,s:t},`sandik`,.56*t,t,1,0xb07a43)),e()<.25&&a.push(this.kirilir({x:r+.1,y:c+t,z:i,ry:e()*1.5,s:t*.8},`sandik`,.45*t,t*.8,1,0xb07a43))}else l<.8?o.push(this.kirilir({x:r,y:c,z:i,ry:0,s:1},`fici`,.42,1.16,1,0x9a6233)):s.push(this.kirilir({x:r,y:c,z:i,ry:0,s:1.1},`testi`,.36,1,1,0xc4704a))}},[l,u]=cv.liman;for(let[e,t]of[[-22,24],[-5,25],[14,26],[36,24],[-8,-24],[9,-26],[22,-16],[-22,-16],[-24,18],[24,20],[0,18]])c(l+e,u+t,4);for(let e of[.6,1.9,3.5,4.4,5.6])c(Math.cos(e)*22,Math.sin(e)*22,2);for(let[t,n]of[[`kumsal`,5],[`harabe`,3],[`peri`,4],[`degirmen`,4],[`orman`,4]])for(let r=0;r<n;r++){let n=e()*6.28,r=12+e()*16;c(cv[t][0]+Math.cos(n)*r,cv[t][1]+Math.sin(n)*r,3)}this.suru(n.geo(),a),this.suru(r.geo(),o),this.suru(i.geo(),s);let d=new wv(84);d.sil(0,-.3,0,.13,.09,3.7,4862754,{n:7}).kutu(.3,3.2,0,.8,.1,.1,4862754).kutu(.62,2.55,0,.3,.42,.3,0xffd27a,{par:1}).kutu(.62,2.95,0,.42,.1,.42,3814720).kutu(.62,2.48,0,.38,.08,.38,3814720);let f=new wv(85);for(let e of[-1.1,1.1])f.kutu(e,-.3,0,.16,1.45,.16,8016432);f.kutu(0,.35,0,2.5,.13,.08,9725504).kutu(0,.8,0,2.5,.13,.08,9725504,{r:[0,0,.03]});let p=[],m=[];for(let e of pv){let t=0;for(let n=1;n<e.length;n++){let r=e[n-1],i=e[n],a=Math.hypot(i[0]-r[0],i[1]-r[1]),o=(i[0]-r[0])/a,s=(i[1]-r[1])/a;for(let n=6;n<a;n+=2.6){t++;let i=(t/16|0)%2?1:-1,c=e===pv[4]&&r[1]<-58,d=c?4:3.3,f=r[0]+o*n-s*d*i,h=r[1]+s*n+o*d*i,g=this.h(f,h);c&&(n<15||n>a-15)||Math.hypot(f,h)<38||g<2||this.ar.nor(f,h).y<.9||(t%8==0?p.push(this.kirilir({x:f,y:g,z:h,ry:Math.atan2(-s,o)+(i>0?1.57:-1.57),s:1},`direk`,.15,3.4,2,5914672)):t%16>9&&Math.hypot(f-l,h-u)>40&&m.push(this.kirilir({x:f,y:g-.05,z:h,ry:Math.atan2(-s,o),s:1},`cit`,.9,1.05,1,9725504)))}}}this.suru(d.geo(),p),this.suru(f.geo(),m);let h=new wv(86);for(let e=0;e<4;e++){let t=e*1.9,n=Math.cos(t)*.22*(e%2+.5),r=Math.sin(t)*.24;h.kutu(n,0,r,.025,.32+e*.04,.025,5016116);for(let t=0;t<5;t++)h.ekle(new _d(.05,5,3),0xffffff,{k:[n+Math.cos(t*1.257)*.062,.34+e*.04,r+Math.sin(t*1.257)*.062],s:[1,.5,1]});h.kur(n,.36+e*.04,r,.036,0xf4c63a,{d:0})}let g=[];for(let t=0;t<900;t++){let t=e()*E0,n=32+Math.sqrt(e())*150,r=Math.cos(t)*n,i=Math.sin(t)*n;dv(r*.06+8,i*.06,2)>.43&&this.ar.ot(r,i)>.7&&g.push({x:r,y:this.h(r,i),z:i,ry:e()*6,s:1+e()*.6,renk:[0xffffff,0xff9ab0,0xc9a0ff,0xffe27a,0xff8a6a][Math.floor(dv(r*.02,i*.02,1)*40)%5]})}this.o.guc&&this.suru(h.geo(),g,{ciz:0})}};function iy(){let e=Ev({iki:1});return e.vertexShader=e.vertexShader.replace(`vec4 w=vec4(position,1.);`,`vec4 w=vec4(position,1.); w.z+=sin(position.x*2.6-zaman*6.)*.16*position.x; w.y-=position.x*position.x*.05;`),e}var ay=new hn,oy=B(0,0,1),sy=e=>e instanceof L?e:new L(e);B(0,1,0);var cy=`float hs(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); } float nz(vec2 p){ vec2 i=floor(p),f=p-i; f=f*f*(3.-2.*f); return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y); }`,ly=`
 #include <colorspace_fragment>
}`,uy=class{constructor(e){this.n=e,this.i=0;let t=this.G=new sp;t.setAttribute(`position`,new R([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]),this.A=[4,4,4,4,4].map((n,r)=>{let i=new fc(new Float32Array(e*4).fill(r?0:-99),4).setUsage(wt);return t.setAttribute(`a`+r,i),i}),t.instanceCount=e;let n=new ef({side:2,uniforms:{...ev,zz:{value:0}},vertexShader:`attribute vec4 a0,a1,a2,a3,a4; uniform float zz; varying vec2 vP; varying vec3 vR,vW; varying float vT,vK,vS; void main(){ float t=zz-a0.w,k=t/a1.w; if(k<0.||k>=1.){ gl_Position=vec4(2.,2.,2.,1.); return; } float dr=max(a4.x,.001); float e=(1.-exp(-dr*t))/dr; vec3 v=a1.xyz*exp(-dr*t)+vec3(0.,a3.w*t,0.); vec3 p=a0.xyz+a1.xyz*e+vec3(0.,.5*a3.w*t*t*(dr>1.?1./dr:1.),0.); float tp=a2.z; float s=mix(a2.x,a2.y,tp<.5?1.-pow(1.-k,2.5):k); if(tp>.5&&tp<1.5) s*=1.-k*k; if(tp>1.5&&tp<2.5) s*=sin(min(1.,k*1.15)*3.14); vP=position.xy; vR=a3.rgb; vT=tp; vK=k; vS=a4.w; vec4 c=viewMatrix*vec4(p,1.); if(tp>.5&&tp<1.5||tp>4.5&&tp<5.5){ vec3 vv=(viewMatrix*vec4(v,0.)).xyz; vec2 d=length(vv.xy)>.01?normalize(vv.xy):vec2(0.,1.); float u=1.+a4.y*length(v)*.06; c.xy+=d*position.y*s*u+vec2(-d.y,d.x)*position.x*s*.3; } else { float r=tp>9.5?(a4.w-.5)*.9:a4.w*6.28+a2.w*t; float C=cos(r),S=sin(r); vec2 q=position.xy; if(tp>2.5&&tp<4.5) q.x*=.35+.65*abs(cos(t*5.+a4.w*9.)); q=vec2(q.x*C-q.y*S,q.x*S+q.y*C); c.xy+=q*s; } vW=p; gl_Position=projectionMatrix*c; }`,fragmentShader:`varying vec2 vP; varying vec3 vR,vW; varying float vT,vK,vS; uniform vec3 golge; ${tv} ${cy} void main(){ vec3 c=vR; float r=length(vP);
 if(vT<.5){ float a=atan(vP.y,vP.x); float R=.76+.17*abs(sin(a*2.5+vS*30.))+.06*sin(a*3.+vS*50.); if(r>R) discard; if(vK>.4){ vec2 q=vP+vec2(.5*sin(vS*40.),.45*cos(vS*31.)); if(length(q)<(vK-.4)*2.3+.1*nz(vP*4.+vS*20.)) discard; } float g=dot(vP,vec2(.45,.8)); c=g>-.12?c:c*golge*1.35; if(g>.42) c=min(c*1.12,vec3(1.3)); }
 else if(vT<1.5){ if(abs(vP.x)>1.-abs(vP.y)) discard; c=mix(c,vec3(1.35),step(abs(vP.x)*2.2+abs(vP.y),.55)); }
 else if(vT<2.5){ vec2 q=abs(vP); float s=pow(q.x,.55)+pow(q.y,.55); if(s>1.) discard; c=mix(c,vec3(1.4),step(s,.7)); }
 else if(vT<3.5){ if(abs(vP.x)>.55*(1.-vP.y*vP.y)) discard; c*=vP.x>0.?1.:.72; }
 else if(vT<4.5){ if(vP.y<-.8||abs(vP.x)>(1.-vP.y)*.42) discard; c*=vP.x>0.?1.15:.7; }
 else if(vT<5.5){ if(r>1.||abs(vP.x)>.9-.6*max(vP.y,0.)) discard; c=mix(c,vec3(1.2),step(.25,vP.x*.5+vP.y*.5)*.5); }
 else if(vT<6.5){ if(max(abs(vP.x),abs(vP.y))>.75*(1.-vK)) discard; c=mix(vec3(1.5,1.1,.5),c,vK); }
 else if(vT<7.5){ if(r>1.||r<.72+.26*vK) discard; }
 else if(vT<8.5){ if(r>.8*(1.-vK*vK)) discard; c*=vP.y>-.2?1.:.75; }
 else if(vT>9.5){ vec2 q=vP; float w=nz(vec2(q.x*2.2+vS*30.,q.y*1.8-vK*4.+vS*17.)); float R=.92-.55*max(q.y,0.)-.35*vK; if(length(q*vec2(1.15,.85))>R*(.62+.6*w)) discard; float z=length(q)+vK*.75+w*.25; c=z<.42?vec3(1.35,1.2,.75):z<.72?mix(vec3(1.25,.8,.2),c,.35):z<1.02?c:c*vec3(.62,.3,.34); }
 else { bool n=length((vP-vec2(-.3,-.55))*vec2(1.,1.3))<.32||(vP.x>-.06&&vP.x<.08&&vP.y>-.55&&vP.y<.75)||(vP.x>-.06&&vP.x<.5&&abs(vP.y-.62+vP.x*.5)<.14); if(!n) discard; }
 gl_FragColor=vec4(sisle(c,length(cameraPosition-vW)),1.);`+ly});this.M=new Ss(t,n),this.M.frustumCulled=!1,this.zz=n.uniforms.zz,this.kirli=[1e9,-1]}at(e,t,n){let r=this.i=(this.i+1)%this.n,i=this.A,a=sy(n.r??0xffffff);i[0].setXYZW(r,e.x,e.y,e.z,this.zz.value+(n.ge||0)),i[1].setXYZW(r,t.x,t.y,t.z,n.t||.5),i[2].setXYZW(r,n.s??.3,n.s2??n.s??.3,n.tip||0,n.don||0),i[3].setXYZW(r,a.r,a.g,a.b,n.g||0),i[4].setXYZW(r,n.dr??2,n.uz??1,0,Math.random()),this.kirli[0]=Math.min(this.kirli[0],r),this.kirli[1]=Math.max(this.kirli[1],r)}yukle(){let[e,t]=this.kirli;if(!(t<e)){for(let n of this.A)n.clearUpdateRanges(),n.addUpdateRange(e*4,(t-e+1)*4),n.needsUpdate=!0;this.kirli=[1e9,-1]}}},dy=(e,t,n=1,r=1)=>new gd(e,t,n,r),fy=`varying vec2 vU; varying vec3 vW,vN; void main(){ vU=uv; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }`,py={kesik:{g:(()=>{let e=new yo,t=[],n=[],r=[];for(let e=0;e<=40;e++)for(let r=0;r<2;r++)t.push(e/40,r,0),n.push(e/40,r);for(let e=0;e<40;e++)r.push(e*2,e*2+1,e*2+2,e*2+1,e*2+3,e*2+2);return e.setAttribute(`position`,new R(t,3)),e.setAttribute(`uv`,new R(n,2)),e.setIndex(r),e})(),v:`varying vec2 vU; varying vec3 vW; uniform vec4 pr; void main(){ vU=uv; float a=(uv.x-.5)*pr.x; float k=sin(uv.x*3.1416); float r=1.-uv.y*pr.y*k; vec3 p=vec3(sin(a)*r,0.,cos(a)*r); vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,f:`float b=smoothstep(0.,.42,u)*1.25, q=smoothstep(.22,1.,u)*1.2; float n=nz(vec2(vU.x*9.,vU.y*2.+u*3.))*.22; if(vU.x+n>b+.02||vU.x+n<q) discard; float y=vU.y; if(y>.62&&nz(vec2(vU.x*26.,y*3.+7.))<(y-.62)*2.4) discard; c=mix(vec3(1.35),r1,smoothstep(.16,.2,y)); c=mix(c,r2,smoothstep(.52,.56,y));`},halka:{g:dy(2,2,24,24).rotateX(-Math.PI/2),f:`vec2 p=vU*2.-1.; float r=length(p),a=atan(p.y,p.x); float R=.18+.8*(1.-pow(1.-u,3.)); float w=pr.x*(1.-u)*(1.+.5*nz(vec2(a*5.,u*2.))); float n=nz(vec2(a*7.+3.,r*3.))*.05; if(r>R+n||r<R-w+n) discard; c=mix(r1,r2,smoothstep(.5,.6,(R-r)/w)); c=mix(c,vec3(1.35),step((R-r)/w,.16));`},dalga:{g:new cl(1,1,1,48,1,!0).translate(0,.5,0),v:`varying vec2 vU; varying vec3 vW; uniform float u; uniform vec4 pr; void main(){ vU=uv; float R=.2+.8*(1.-pow(1.-u,2.5)); vec3 p=position; p.xz*=R*(1.+uv.y*pr.x); p.y*=sin(min(1.,u*1.25+.2)*3.14)*(1.+.25*sin(uv.x*50.)); vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,f:`float n=nz(vec2(vU.x*34.,vU.y*2.5-u*5.)); if(n<vU.y*.95+u*.5-.08) discard; c=mix(r1,r2,smoothstep(.3,.36,vU.y+n*.2)); c=mix(c,vec3(1.35),step(vU.y,.07));`},kure:{g:new md(1,5),buy:1,f:`vec3 v=normalize(cameraPosition-vW); float k=1.-abs(dot(normalize(vN),v)); float n=nz(vU*vec2(18.,10.)+u*3.); if(k<mix(.42,.97,pow(u,.6))+n*.12) discard; c=mix(r1,r2,smoothstep(.72,.78,k)); c=mix(c,vec3(1.4),step(.93,k)); if(u<.1) c=vec3(1.4);`},sutun:{g:new cl(1,1,1,28,14,!0).translate(0,.5,0),v:`varying vec2 vU; varying vec3 vW; uniform float u,sd; uniform vec4 pr; void main(){ vU=uv; vec3 p=position; float s=min(1.,u*9.)*(1.-smoothstep(.6,1.,u)); float e=uv.y; p.xz*=s*(1.-.55*e*e+.13*sin(e*9.-u*46.+sd*6.)+pr.x*(1.-e)*(1.-e)); p.x+=sin(e*5.-u*24.+sd*9.)*.22*e; p.z+=cos(e*4.-u*21.+sd*5.)*.22*e; p.y*=min(1.,u*7.); vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,f:`float n=nz(vec2(vU.x*11.,vU.y*pr.y*.9-u*pr.z))*.62+nz(vec2(vU.x*25.,vU.y*pr.y*1.9-u*pr.z*1.7))*.38; float e=.3+vU.y*vU.y*.42+u*.1; if(n<e) discard; float q=n-e; c=mix(r2,r1,smoothstep(.09,.12,q)); c=mix(c,vec3(1.4),smoothstep(.3,.33,q));`},huni:{g:new cl(1,.16,1,32,10,!0).translate(0,.5,0),v:`varying vec2 vU; varying vec3 vW; uniform float u; uniform vec4 pr; void main(){ vU=uv; vec3 p=position; float s=smoothstep(0.,.14,u)*(1.-smoothstep(.85,1.,u)); float e=uv.y; p.xz*=s*(.35+.65*e*e); p.x+=sin(e*4.+u*pr.x)*.09*e; p.z+=cos(e*3.4+u*pr.x*1.2)*.09*e; vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,f:`float x=vU.x*4.+vU.y*2.6-u*pr.x*.7; float n=nz(vec2(fract(x/3.)*12.,vU.y*13.-u*9.)); float s=fract(x+n*.35); if(s>.46-.14*vU.y) discard; c=mix(r1,r2,smoothstep(.3,.34,s)); c=mix(c,vec3(1.3),step(s,.06));`},isin:{g:new cl(1,1,1,28,26,!0).rotateX(Math.PI/2).translate(0,0,.5),vn:1,on:`varying vec3 vE;`,v:`varying vec2 vU; varying vec3 vW,vN,vE; uniform float u; uniform vec4 pr; void main(){ vU=uv; vec3 p=position; float s=min(1.,u*8.)*(1.-smoothstep(.72,1.,u)); float z=p.z*pr.x; p.xy*=s*smoothstep(-.15,1.5,z)*(1.-.75*smoothstep(pr.x-1.6,pr.x,z))*(1.+.08*sin(z*2.6-u*90.)); p.z*=min(1.,u*7.); vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*vec3(position.xy,0.)); vE=normalize(modelMatrix[2].xyz); gl_Position=projectionMatrix*viewMatrix*w; }`,f:`float z=vU.y*pr.x; if(pr.y>.5){ float s=fract(vU.x*3.+z*.22+t*5.); if(s>.34+.12*sin(z*.7-t*20.)) discard; c=mix(r1,r2,smoothstep(.2,.24,s)); c=mix(c,vec3(1.35),step(s,.05)); } else { vec3 v=normalize(cameraPosition-vW); v-=normalize(vE)*dot(v,normalize(vE)); float k=abs(dot(normalize(vN),normalize(v))); k+=.12*(nz(vec2(vU.x*9.,z*.9+t*22.))-.5); c=mix(r2,r1,smoothstep(.34,.38,k)); c=mix(c,vec3(1.5),smoothstep(.6,.64,k)); }`},patlak:{g:dy(2,2),bak:1,f:`vec2 p=vU*2.-1.; float a=atan(p.y,p.x)+sd*6.28,r=length(p); float k=floor(a/6.2832*pr.x),q=abs(fract(a/6.2832*pr.x)-.5)*2.; float L=.42+.58*hs(vec2(k,sd*9.)); float R=mix(.17,L,pow(q,2.2)); float b=1.-pow(1.-min(1.,u*3.),3.); float ic=smoothstep(.3,1.,u)*.95; if(r>R*b||r<ic*R+ic*.12) discard; float o=r/(R*b); c=mix(vec3(1.45),r1,smoothstep(.5,.54,o)); c=mix(c,r2,smoothstep(.8,.84,o));`},catlak:{g:null,f:`vec2 p=vU*2.-1.; float r=length(p),a=atan(p.y,p.x); float m=9.; float s=a/6.2832*m+sd*5.+(nz(vec2(r*5.,sd*20.))-.5)*1.1+(nz(vec2(r*17.,sd*7.+a))-.5)*.35; float k=floor(s),q=abs(fract(s)-.5)*6.2832*r/m; float L=(.5+.5*hs(vec2(k,sd*3.)))*min(1.,u*14.); float w=.05*(1.-r/L)+.004; float h=.2*min(1.,u*14.)*(1.+.35*nz(vec2(a*3.+sd,2.))); float g=(1.-smoothstep(.72,1.,u)); float rr=abs(r-L*.55+.1*nz(vec2(a*4.,sd)))-.012; if(!((r<L&&q<w*g)||r<h*g||(rr<0.&&hs(vec2(k,9.))>.45&&u<.8))) discard; c=r<h*.8?r2*.55:r2*.32; if(pr.x>0.) c=mix(c,r1*1.5,smoothstep(.5,0.,q/w)*(1.-smoothstep(.1,.6,u)));`},perde:{g:dy(1,1),f:`float n=nz(vU*vec2(8.,6.)+u*4.); if(n<smoothstep(.5,1.,u)*1.2||vU.y>min(1.,u*6.)) discard; c=mix(r1,r2,step(.5,n));`},taban:{f:`vec2 p=vU*2.-1.; float r=length(p),a=atan(p.y,p.x); if(r>1.) discard; float g=min(1.,u*9.)*(1.-smoothstep(.86,1.,u)); float R=r/max(g,.001); if(R>1.) discard; float n=nz(vec2(a*3.,r*5.)+t*.4); bool h=R>.93+.02*n; float s=fract((a+t*pr.z)/6.2832*8.); bool k=R>.8&&R<.86&&s<.6; float w=fract((a-t*pr.z*.6)/6.2832*3.-R*pr.y*.16); bool q=pr.x<.75&&R<.76&&w<.2*smoothstep(.08,.5,R)+.05*n; vec2 f=floor(gl_FragCoord.xy); if(!h&&!k&&!q&&mod(f.x+f.y*2.,4.)>.5) discard; c=h||k?r1:q?mix(r1,r2,.35):r2; if(R>.975) c=vec3(1.35);`},kubbe:{g:new md(1,6),f:`vec3 v=normalize(cameraPosition-vW); float k=1.-abs(dot(normalize(vN),v)); float s=nz(vec2(atan(vN.z,vN.x)*7.,vN.y*12.+t*pr.x)); float yk=length(cameraPosition-vW); bool cz=abs(s-.5)<.022*smoothstep(5.,13.,yk); if(!(k>.72||cz)) discard; c=k>.9?vec3(1.35):k>.72?r1:r2;`}},my=class{constructor(e,t,n){this.s=e,this.d=t,this.guc=n,this.toz=new uy(n>1?3e3:n?1800:900),e.add(this.toz.M),this.L=[],this.H={},this.t=0,this.izler=[],this.nes=[],this.kam={s:0,x:0,y:0},this.mol=this.molozYap(),this.mat=Ev(),this.matI=Ev({iki:1}),this.cz=n?ey():0,this.NG={},this.ek=n>1?1:n?.7:.45}sars(e,t){let n=t&&this.goz?t.distanceTo(this.goz):0;this.kam.s=Math.max(this.kam.s,e*V(1.25-n/34))}sek(e,t,n={}){let r=py[e],i=(this.H[e]||=[]).pop();if(!i){let t=new ef({side:2,uniforms:{sis:ev.sis,sisY:ev.sisY,sisU:ev.sisU,carp:ev.carp,u:{value:0},t:{value:0},sd:{value:0},r1:{value:new L},r2:{value:new L},pr:{value:new or}},vertexShader:r.v||fy,fragmentShader:`varying vec2 vU; varying vec3 vW; ${r.v&&!r.vn?``:`varying vec3 vN;`} uniform float u,sd,t; uniform vec3 r1,r2; uniform vec4 pr; ${r.on||``} ${tv} ${cy} void main(){ vec3 c; ${r.f} gl_FragColor=vec4(sisle(c,length(cameraPosition-vW)),1.);`+ly,polygonOffset:!r.g,polygonOffsetFactor:-2,polygonOffsetUnits:-6});i=new Ss(r.g||dy(2,2,14,14).rotateX(-Math.PI/2),t),i.frustumCulled=!1,i.tip=e,i.renderOrder=r.g?2:1}let a=i.material.uniforms;a.u.value=0,a.t.value=0,a.sd.value=Math.random(),a.r1.value.copy(sy(n.r1??0xffffff)),a.r2.value.copy(sy(n.r2??8947848)),a.pr.value.set(...[0,1,2,3].map(e=>n.pr?.[e]??0)),i.position.copy(t),i.quaternion.identity(),n.q&&i.quaternion.copy(n.q);let o=n.s??1;if(typeof o==`number`?i.scale.setScalar(o):i.scale.set(...o),i.visible=!0,!r.g){let e=i.geometry.attributes.position,n=i.scale.x;i.scale.set(n,1,n);for(let r=0;r<e.count;r++){let i=r%15/7-1,a=(r/15|0)/7-1;e.setXYZ(r,i,this.d.yer(t.x+i*n,t.z+a*n,t.y+.6)-t.y+.045,a)}e.needsUpdate=!0}let s={m:i,y:0,t:n.t||.4,o:n,S:r};return this.s.add(i),this.L.push(s),s}kesik(e,t,n,r,i,a,o={}){let s=new hn().setFromEuler(new xr(o.x||0,t,n,`YXZ`));return this.sek(`kesik`,e,{q:s,s:[r*(o.ters?-1:1),r,r],t:o.t||.24,r1:i,r2:a,pr:[o.a||2.6,o.k||.5],...o.e})}halka(e,t,n,r,i=.4,a=.3){return this.sek(`halka`,e.clone().add(B(0,.12,0)),{s:t,t:i,r1:n,r2:r,pr:[a]})}dalga(e,t,n,r,i,a=.5,o=.15){return this.sek(`dalga`,e,{s:[t,n*.62,t],t:a,r1:r,r2:i,pr:[o]})}kure(e,t,n,r,i=.35){return this.sek(`kure`,e,{s:t,t:i,r1:n,r2:r})}sutun(e,t,n,r,i,a=.7,o={}){return this.sek(`sutun`,e,{s:[t,n,t],t:a,r1:r,r2:i,pr:[o.a??.5,o.f??5,o.h??14]})}huni(e,t,n,r,i,a=1.5){return this.sek(`huni`,e,{s:[t,n,t],t:a,r1:r,r2:i,pr:[a*14]})}isin(e,t,n,r,i,a,o=.7,s=0){return this.sek(`isin`,e,{q:t,s:[n,n,r],t:o,r1:i,r2:a,pr:[r,s]})}patlak(e,t,n=0xffe27a,r=0xff7a2a,i=.2,a=11){return this.sek(`patlak`,e,{s:t,t:i,r1:n,r2:r,pr:[a]})}catlak(e,t,n=5,r,i=4864564){if(e=e.clone(),e.y=this.d.yer(e.x,e.z,e.y+1.2),e.y<.1)return;let a=this.d.ar.tur(e.x,e.z),o=r===void 0?{ot:3811868,kum:9069624,kar:8362168,kul:1708566,tas:3945520,yol:4862494}[a]:i;return this.sek(`catlak`,e,{s:t,t:n,r1:r??0,r2:o,pr:[r===void 0?0:1]})}taban(e,t,n,r,i=2,a=[.5,3,1,0]){return e=e.clone(),this.sek(`taban`,e,{s:t,t:i,r1:n,r2:r,pr:a})}sac(e,t,n){e=Math.max(1,Math.round(e*this.ek));let r=n.yon,i=B();for(let a=0;a<e;a++){let e=H(E0),o=n.duz?0:H(-1,1),s=Math.sqrt(1-o*o);i.set(Math.cos(e)*s,o,Math.sin(e)*s),n.kub&&(i.y=Math.abs(i.y)),i.multiplyScalar(H(n.h*.4,n.h)),r&&i.addScaledVector(r,H(.5,1)),n.yu&&(i.y+=H(n.yu*.5,n.yu));let c=t.clone();n.dag&&c.add(B(H(-1,1)*n.dag,H(-1,1)*n.dag*(n.dy??1),H(-1,1)*n.dag));let l=n.s*H(.6,1.25);this.toz.at(c,i,{...n,r:Array.isArray(n.r)?n.r[a%n.r.length]:n.r,s:l,s2:(n.s2??n.s)*l/n.s,t:n.t*H(.65,1.15),don:n.don?H(-n.don,n.don):0,ge:n.gec?H(n.gec):0})}}duman(e,t=8,n=.5,r=0xe9e2d6,i=3,a={}){this.sac(t,e,{tip:0,h:i,s:n*.5,s2:n*1.5,t:.7,r,dr:4,g:1.2,kub:1,...a})}kiv(e,t=10,n=0xffd36a,r=12,i={}){this.sac(t,e,{tip:1,h:r,s:.34,t:.34,r:n,dr:5,uz:1.4,...i})}zemRenk(e){return{ot:0xa8906a,kum:0xe8cc94,kar:0xf2f8ff,kul:5917778,tas:0xd6ccbe,yol:0xc09a6a}[this.d.ar.tur(e.x,e.z)]}toprak(e,t=10,n=.6,r=5){let i=e.y<.15?0xe8f8ff:this.zemRenk(e);this.duman(e,t,n,i,r,{yu:r*.35}),this.sac(t*.6,e,{tip:8,h:r*1.3,yu:r*1.4,s:.09,t:.8,r:sy(i).clone().multiplyScalar(.75),g:-20,dr:.6,kub:1})}vurus(e,t,n=1,r){let[i,a,o]=hy[t]||hy.yumruk;this.patlak(e,.75+n*.55,i,a,.16+n*.04,9+(n*3|0)),this.kiv(e,5+n*6,i,9+n*6,r?{yon:r.clone().multiplyScalar(6+n*5)}:{}),n>.9&&this.sek(`kure`,e,{s:.9+n*.7,t:.22,r1:i,r2:a});let s={ates:{tip:6,r:[0xff8a2a,0xffc24a,0xe04a1a],g:4},buz:{tip:4,r:[0xd8f4ff,9425136],g:-14},su:{tip:5,r:[8379632,0xe0fbff],g:-16},kum:{tip:8,r:[0xe8c98a,0xc99a5a],g:-10},ruzgar:{tip:3,r:[0xd8fff4,9429200],g:-2},yildiz:{tip:2,r:[0xffe9a0,0xd8c0ff],g:0},golge:{tip:0,r:[2759226,0xc9403c],g:1},davul:{tip:9,r:[0xffd36a,0xff8a4a],g:2},demir:{tip:4,r:[0xb8c0cc,0xffc24a],g:-18}}[t];s&&this.sac(5+n*7,e,{h:5+n*3,s:.16+n*.04,t:.6,dr:1.6,don:9,yu:2,...s})}iz(e={}){let t=new yo;t.setAttribute(`position`,new no(new Float32Array(108),3).setUsage(wt)),t.setAttribute(`uv`,new no(new Float32Array(Array.from({length:18},(e,t)=>[t/17,0,t/17,1]).flat()),2));let n=[];for(let e=0;e<17;e++)n.push(e*2,e*2+1,e*2+2,e*2+1,e*2+3,e*2+2);t.setIndex(n);let r=new ef({side:2,uniforms:{sis:ev.sis,sisY:ev.sisY,sisU:ev.sisU,carp:ev.carp,r1:{value:sy(e.r1)},r2:{value:sy(e.r2)},a:{value:0}},vertexShader:`varying vec2 vU; varying vec3 vW; void main(){ vU=uv; vW=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 vU; varying vec3 vW; uniform vec3 r1,r2; uniform float a; ${tv} ${cy} void main(){ float k=1.-vU.x; float e=abs(vU.y-.62)*1.7; if(e>k*a||nz(vec2(vU.x*16.,vU.y*5.))<vU.x*1.1-.18) discard; vec3 c=mix(vec3(1.35),r1,smoothstep(.12,.16,vU.x+e*.25)); c=mix(c,r2,smoothstep(.42,.46,vU.x+e*.2)); gl_FragColor=vec4(sisle(c,length(cameraPosition-vW)),1.);`+ly}),i=new Ss(t,r);i.frustumCulled=!1,i.visible=!1,this.s.add(i);let a={m:i,n:18,G:t,a:r.uniforms.a,ac:0,ilk:1,renk:(e,t)=>{r.uniforms.r1.value.set(e),r.uniforms.r2.value.set(t)}};return this.izler.push(a),a}izKoy(e,t,n,r){let i=e.G.attributes.position,a=i.array;if(e.a.value=w0(e.a.value,+!!e.ac,e.ac?40:14,r),e.a.value<.03&&!e.ac)e.m.visible=!1,e.ilk=1;else{if(e.ilk){for(let r=0;r<e.n;r++)a.set([t.x,t.y,t.z,n.x,n.y,n.z],r*6);e.ilk=0,e.bi=0}e.bi=(e.bi||0)+r,e.bi>.011&&(a.copyWithin(6,0,(e.n-1)*6),e.bi=0),a.set([t.x,t.y,t.z,n.x,n.y,n.z],0),i.needsUpdate=!0,e.m.visible=!0}}izSil(e){e.m.removeFromParent(),e.G.dispose(),e.m.material.dispose(),this.izler=this.izler.filter(t=>t!==e)}molozYap(){let e=new dl(.5,0),t=new wv(2);t.ekle(e,0xffffff);let n=new bc(t.geo(),Ev(),150);n.frustumCulled=!1,n.layers.enable(1);let r=Array.from({length:150},()=>({t:0})),i=new dr().makeScale(0,0,0);for(let e=0;e<150;e++)n.setMatrixAt(e,i),n.setColorAt(e,new L(1,1,1));return this.s.add(n),{m:n,L:r,i:0,n:150,Z:i}}moloz(e,t,n,r,i=7,a={}){let o=this.mol;t=Math.round(t*this.ek);for(let s=0;s<t;s++){let t=o.i=(o.i+1)%o.n,s=H(E0),c=H(.3,1)*i;Object.assign(o.L[t],{t:H(1.4,2.6),p:e.clone().add(B(Math.cos(s)*n,H(.4),Math.sin(s)*n)),v:B(Math.cos(s)*c*.6,H(.5,1.1)*i,Math.sin(s)*c*.6).add(a.yon||B()),q:new hn().setFromEuler(new xr(H(6),H(6),0)),w:B(H(-9,9),H(-9,9),H(-9,9)),s:a.uzun?[n*H(.2,.4),n*H(.7,1.7),n*H(.2,.4)]:[n*H(.4,1),n*H(.3,.8),n*H(.4,1)]}),o.m.setColorAt(t,sy(r).clone().multiplyScalar(H(.8,1.12)))}o.m.instanceColor.needsUpdate=!0}kirik(e){let t=B(e.x,e.y+e.H*.4,e.z),n={agac:[9,.5,1],kaya:[9,.55,0],sutun:[12,.6,0],sandik:[7,.45,1],fici:[7,.4,1],testi:[8,.22,0],saman:[5,.3,0],direk:[5,.3,1],cit:[6,.35,1]}[e.tip]||[6,.4,0];this.moloz(t,n[0],n[1],e.tip===`agac`?7031344:e.kr,6,{uzun:n[2]}),this.duman(t,7,.8,e.tip===`saman`?0xf0d080:0xe6dccb,4),e.tip===`agac`&&this.sac(26,t.setY(e.y+e.H*.6),{tip:3,h:6,s:.22,t:1.6,r:[e.kr,0x9acb5a,5934906],g:-3,dr:2,don:6,dag:1.4}),e.tip===`saman`&&this.sac(20,t,{tip:4,h:6,s:.13,t:1.1,r:0xf0cd6c,g:-9,dr:2,don:8})}nesG(e){if(this.NG[e])return this.NG[e];let t=new wv(9);return _y[e](t),this.NG[e]=t.geo()}nesne(e,t,n={}){let r=this.nesG(e),i=new mi;i.add(new Ss(r,n.iki?this.matI:this.mat)),this.cz&&n.cz!==0&&i.add(new Ss(r,this.cz)),i.children[0].layers.enable(1);for(let e of i.children)e.frustumCulled=!1;i.position.copy(t),n.q&&i.quaternion.copy(n.q),i.rotation.order=`YXZ`,n.ry!==void 0&&(i.rotation.y=n.ry);let a=n.s??1;i.scale.setScalar(n.gir?.001:a),this.s.add(i);let o={g:i,y:0,t:n.t||1,S:a,o:n,sc:1};return this.nes.push(o),o}sil(e){e.y=e.t+(e.o.cik||0),e.zor=1}guncelle(e,t){this.t+=e;let n=this.toz;n.zz.value+=e,this.goz=t.position;for(let n=this.L.length-1;n>=0;n--){let r=this.L[n];r.y+=e;let i=r.y/r.t;i>=1?(r.m.visible=!1,r.m.removeFromParent(),this.H[r.m.tip].push(r.m),this.L.splice(n,1)):(r.m.material.uniforms.u.value=i,r.m.material.uniforms.t.value=r.y,r.S.buy&&r.m.scale.copy(r.sc0||=r.m.scale.clone()).multiplyScalar(.25+.75*(1-(1-i)**3)),r.S.bak&&r.m.quaternion.copy(t.quaternion),r.o.fn?.(r,i,e))}for(let n=this.nes.length-1;n>=0;n--){let r=this.nes[n],i=r.o;r.y+=e;let a=i.cik||0;if(r.y>r.t+a||r.zor){r.g.removeFromParent(),this.nes.splice(n,1),i.son?.(r);continue}let o=1;if(i.gir){let e=V(r.y/i.gir);o=1+2.70158*(e-1)**3+1.70158*(e-1)**2}a&&r.y>r.t&&(o*=1-((r.y-r.t)/a)**2),r.sc=o,r.g.scale.setScalar(Math.max(.001,r.S*o)),i.bak&&r.g.quaternion.copy(t.quaternion).multiply(ay.setFromAxisAngle(oy,r.y*i.bak)),i.fn?.(r,e,r.y)}let r=this.mol,i=new dr,a=new hn,o=0;for(let t=0;t<r.n;t++){let n=r.L[t];if(n.t<=0)continue;if(o=1,n.t-=e,n.t<=0){r.m.setMatrixAt(t,r.Z);continue}n.v.y-=24*e,n.p.addScaledVector(n.v,e);let s=this.d.h(n.p.x,n.p.z)+n.s[1]*.4;n.p.y<s&&(n.p.y=s,n.v.y=Math.abs(n.v.y)>2.5?-n.v.y*.38:0,n.v.x*=.7,n.v.z*=.7,n.w.multiplyScalar(.6));let c=n.w.length();c>.1&&n.q.premultiply(a.setFromAxisAngle(n.w.clone().divideScalar(c),c*e));let l=Math.min(1,n.t*3);r.m.setMatrixAt(t,i.compose(n.p,n.q,B(n.s[0]*l,n.s[1]*l,n.s[2]*l)))}o&&(r.m.instanceMatrix.needsUpdate=!0),this.kam.s=Math.max(0,this.kam.s-e*(2.4+this.kam.s*3));let s=this.kam.s**1.3;this.kam.x=(Math.sin(this.t*71)+Math.sin(this.t*43+1))*.5*s,this.kam.y=(Math.sin(this.t*61+2)+Math.sin(this.t*37))*.5*s,ev.carp.value>0&&(this.cp=(this.cp||0)-e,this.cp<=0&&(ev.carp.value=0)),this.isk>0&&(this.isk-=e*this.ish,ev.noktaR.value.copy(this.isr).multiplyScalar(Math.max(0,this.isk)))}carp(e=.07){this.sade||this.t-(this.cpS??-9)<.6||(this.cpS=this.t,ev.carp.value=1,this.cp=Math.min(e,.09))}isik(e,t,n=2,r=.5){ev.nokta.value.copy(e),this.isr=sy(t).clone(),this.isk=n,this.ish=n/r}},hy={yumruk:[0xffe27a,0xff8a2a,0xc9402a],tokat:[0xffe9b0,0xf0a040,0xb8562a],tekme:[0xc8f0ff,4892904,2777006],agir:[0xffd98a,0xe0622a,9054746],kesik:[0xe8fff8,5820608,2064278],ruzgar:[0xe8fff8,5820608,2064278],ates:[0xffd35a,0xff6a1a,0xb02a10],buz:[0xe8faff,8375794,3833808],davul:[0xffe08a,0xff8a3a,0xc9403c],su:[0xc8f8ff,4178140,1732526],demir:[0xffe9a0,0xf0a020,5923952],golge:[0xff6a5a,8007598,1708070],kum:[0xffeebc,0xe0b060,0xa8703a],yildiz:[0xfff2b0,0xb890ff,5914560],koz:[0xfff2c0,0xffb02a,0xe0561a]},gy=(e=5,t=1,n=.42,r=.3)=>{let i=new cu;for(let r=0;r<e*2;r++){let a=r*Math.PI/e+Math.PI/2,o=r%2?n:t;i[r?`lineTo`:`moveTo`](Math.cos(a)*o,Math.sin(a)*o)}return i.closePath(),new fd(i,{depth:r,bevelEnabled:!0,bevelSize:.07,bevelThickness:.07,bevelSegments:1}).translate(0,0,-r/2).toNonIndexed()},_y={kristal(e){for(let[t,n,r,i,a,o]of[[0,0,.5,2.7,0,0],[.55,.1,.33,1.8,.1,-.38],[-.5,.15,.36,1.9,-.12,.36],[.1,.5,.3,1.5,.42,.06],[-.1,-.5,.32,1.7,-.4,-.06],[.42,-.42,.22,1.1,-.4,-.4],[-.45,-.35,.2,1,-.3,.45]])e.ekle(new cl(r*.8,r,i*.72,6),6272230,{k:[t,i*.3,n],r:[a,t*3,o],ust:0xbfeaff,par:.25}).ekle(new ll(r*.8,i*.42,6),0xbfeaff,{k:[t-Math.sin(o)*i*.87*Math.cos(a),i*.3+i*.57*Math.cos(a)*Math.cos(o),n+Math.sin(a)*i*.57],r:[a,t*3,o],ust:0xf4fdff,par:.3})},buzul(e){_y.kristal(e)},sivri(e){e.ekle(new ll(.62,2.6,6),5916220,{k:[0,1.1,0],ust:0x9a8474,boz:.08}).ekle(new ll(.4,1.6,5),5916220,{k:[.5,.6,.1],r:[0,0,-.35],ust:9073766}).ekle(new ll(.36,1.4,5),5916220,{k:[-.45,.5,-.1],r:[0,0,.4],ust:9073766})},kor(e){e.ekle(new md(.5,1),3807764,{boz:.12}).ekle(new md(.42,0),0xff7a1a,{par:1,r:[1,1,0],s:[1.15,1.15,1.15]})},yildiz(e){e.ekle(gy(),0xffe27a,{par:.8})},capa(e){let t=4871272;e.sil(0,0,0,.11,.11,1.7,t,{n:8}).kutu(0,1.38,0,.9,.13,.13,t).ekle(new vd(.17,.055,6,12),0xc9403c,{k:[0,1.86,0]}).ekle(new vd(.72,.11,7,16,Math.PI*.86),t,{k:[0,.72,0],r:[0,0,Math.PI*1.07]});for(let t of[-1,1])e.ekle(new ll(.21,.5,5),0xe8eef4,{k:[t*.74,.62,0],r:[0,0,t*-.12]})},bomba(e){e.ekle(new _d(.32,12,9),3817808).ekle(new vd(.32,.05,6,16),0xf2c23e,{r:[Math.PI/2,0,0]}).sil(0,.28,0,.09,.09,.14,0xf2c23e,{n:8}).ekle(new md(.08,0),0xff5a2a,{k:[0,.5,0],par:1}).kutu(0,-.06,.3,.16,.12,.06,8384736,{par:1})},cekic(e){e.kutu(0,-.55,0,1.15,1.1,1.9,7172477,{ust:9080732}).kutu(0,-.62,.98,1.3,1.24,.22,4867664).kutu(0,-.62,-1.2,1.3,1.24,.22,4867664).sil(0,-3.2,0,.13,.12,2.7,5911847,{n:8}).sil(0,-3.35,0,.2,.2,.25,4867664,{n:8});for(let t of[-1,1])for(let[n,r]of[[.3,-.5],[0,0],[-.3,.5],[.25,.55]])e.kutu(t*.57,n-.05,r,.05,.1,.62,0xff8a2a,{par:1,r:[n*2,0,0]})},davul(e){e.ekle(new cl(1,1,1.35,26,1,!0),0xa83c2a,{ust:0xc9502f}).ekle(new sl(.98,26).rotateX(-Math.PI/2),0xf5ead2,{k:[0,.66,0]}).ekle(new sl(.98,26).rotateX(Math.PI/2),0xf5ead2,{k:[0,-.66,0]});for(let t of[-.62,.62])e.ekle(new vd(1.01,.08,7,26).rotateX(Math.PI/2),0xe0b94a,{k:[0,t,0]});for(let t=0;t<14;t++)e.it(0,0,0,t*.4488),e.kutu(1.01,-.62,0,.05,1.24,.05,0xf5ead2,{r:[t%2?.19:-.19,0,0]}),e.cik()},yumruk(e){let t=[9067066,7172477,0xf2c23e,0xc9403c,8032154,0xa9753f],n=0,r=(r,i,a,o,s,c)=>e.kutu(r,i-s/2,a,o,s,c,t[n++%6],{r:[vy(e),vy(e),vy(e)]});for(let e=0;e<4;e++)r((e-1.5)*.52,.15,.95,.5,.56,.7),r((e-1.5)*.52,-.45,.85,.47,.5,.6);for(let e=0;e<12;e++)r((e%3-1)*.66,((e/3|0)%2-.5)*.85,(e/6|0)*-.72+.2,.75,.8,.8);r(-1.05,-.2,.5,.46,.5,.95);for(let e=0;e<6;e++)r((e%2-.5)*.7,((e>>1)%2-.5)*.7,-1.3-(e/3|0)*.6,.7,.7,.8);e.ekle(new vd(.85,.13,7,18),0xe8772e,{k:[0,0,-1.05]})},el(e){let t=1839664;e.ekle(new _d(.72,12,9),t,{s:[1,1.05,.5],k:[0,.2,0],ust:4860522});for(let n=0;n<4;n++){let r=(n-1.5)*.36,i=[.8,1.05,1,.75][n];e.ekle(new ol(.15,i,4,8),t,{k:[r*1.12,.95+i*.42,.05],r:[.18,0,-r*.34],ust:0xff5a4a,par:.2})}e.ekle(new ol(.16,.6,4,8),t,{k:[.85,.45,.1],r:[.1,0,-.95],ust:0xff5a4a,par:.2}).ekle(new cl(.36,.62,1.8,10),t,{k:[0,-1.1,0]})},kukla(e){let t=2102318,n=0xd8432f,r=0xe8a83a,i=(t,n,r,i,a,o=0)=>e.kutu(0,-n/2,0,t,n,.06,a,{k:[r,i,0],r:[0,0,o]});i(.62,.78,0,1.16,n),i(.5,.2,0,1.44,r),i(.7,.5,0,.66,t),i(.26,.72,-.2,.28,t,.08),i(.26,.72,.22,.28,t,-.1),i(.4,.16,-.12,-.06,r),i(.4,.16,.3,-.06,r),i(.2,.7,-.46,1.2,n,-.5),i(.2,.7,.5,1.3,n,.9),e.ekle(new cl(.27,.27,.06,14).rotateX(Math.PI/2),0xe8bf90,{k:[.03,1.8,0]}),e.ekle(new ll(.3,.72,3,1),n,{k:[-.02,2.25,0],s:[1,1,.12],r:[0,0,.14]}),i(.12,.12,.16,1.84,t),i(.24,.05,.28,1.68,t);for(let t of[.9,1.1,1.3])e.kutu(0,t,0,.07,.07,.08,r)},saat(e){for(let t of[0,3.3])e.sil(0,t,0,1.15,1.15,.2,0xc9963a,{n:16}).sil(0,t+(t?-.12:.2),0,.98,.98,.12,9067050,{n:16});for(let t=0;t<4;t++){let n=t*1.5708+.785;e.sil(Math.cos(n)*1.02,.2,Math.sin(n)*1.02,.07,.07,3.1,0xc9963a,{n:6})}e.ekle(new ll(.75,.8,14),0xe8c070,{k:[0,.72,0],ust:0xffe6a8}),e.sil(0,.6,0,.035,.035,1.4,0xffe6a8,{n:5}).ekle(new ll(.62,.8,14),0xe8c070,{k:[0,2.3,0],r:[Math.PI,0,0]})},mizrak(e){e.ekle(new ll(.2,1.5,6).rotateX(Math.PI/2),0xe0b060,{k:[0,0,.3],ust:0xffeebc}).ekle(new ll(.2,.7,6).rotateX(-Math.PI/2),0xc08a4a,{k:[0,0,-.8]})},hurda(e){e.kutu(0,-.2,0,.5,.4,.6,7172477).kutu(.1,.05,.1,.3,.3,.5,0xe8772e,{r:[.4,.6,0]}).ekle(new vd(.24,.08,6,10),0xf2c23e,{k:[-.15,.1,.2],r:[.4,.8,0]})}},vy=e=>(e.r()-.5)*.28,yy={k:[0,3,1],kr:[3,3,T0],b:[6,3,T0],g:[9,3,T0],h:[12,3,T0],R:[15,4,1],Re:[19,1,T0],Rw:[20,3,T0],L:[23,4,1],Le:[27,1,T0],Lw:[28,3,T0],fR:[31,3,1],Rd:[34,1,T0],Ra:[35,2,T0],fL:[37,3,1],Ld:[40,1,T0],La:[41,2,T0],t:[43,3,T0],yR:[46,1,1],yL:[47,1,1],es:[48,1,1],eR:[49,3,T0],eRb:[52,1,1],eL:[53,3,T0],eLb:[56,1,1],oR:[57,1,1],oL:[58,1,1]},by=new Float32Array(64),xy=(e,t,n)=>{let[r,i,a]=yy[t];if(typeof n==`number`)e[r]=n*a;else for(let t=0;t<i;t++)n[t]!==void 0&&(e[r+t]=n[t]*a)};for(let[e,t]of Object.entries({R:[-.34,-.9,.12,.93],L:[.34,-.9,.12,.93],fR:[-.13,0,0],fL:[.13,0,0],yR:1,yL:1,es:1,eRb:1,eLb:1}))xy(by,e,t);var Sy=new Int32Array(64).map((e,t)=>t),Cy=new Float32Array(64).fill(1);{let e=(e,t,n,r)=>{for(let i=0;i<n;i++)Sy[e+i]=t+i,Sy[t+i]=e+i,Cy[e+i]=Cy[t+i]=r[i]};e(15,23,8,[-1,1,1,1,-1,1,-1,-1]),e(31,37,6,[-1,1,1,-1,1,-1]),e(46,47,1,[1]),e(49,53,4,[1,-1,-1,1]),e(57,58,1,[1]);for(let e of[0,4,5,7,8,10,11,13,14,44,45])Cy[e]=-1}var wy=e=>{let t=new Float32Array(64),n=new Uint8Array(64);for(let r=0;r<64;r++)t[r]=e.v[Sy[r]]*Cy[r],n[r]=e.m[Sy[r]];return{v:t,m:n}},Ty=new Float32Array(64).fill(9),Ey=new Float32Array(64).fill(.82),e2=(e,t,n,r)=>{for(let i=0;i<t;i++)Ty[e+i]=n,Ey[e+i]=r};e2(0,3,8.5,.85),e2(3,3,9.5,.8),e2(6,3,8.8,.78),e2(9,3,8,.74),e2(12,3,5.6,.72),e2(15,4,7.6,.74),e2(19,1,6,.8),e2(20,3,6,.6),e2(23,4,7.4,.74),e2(27,1,6,.8),e2(28,3,6,.6),e2(31,6,13,.92),e2(37,6,13,.92),e2(43,3,14,1),e2(46,2,20,1),e2(48,1,7,.42),e2(49,4,8,.6),e2(53,4,8,.6),e2(57,2,7,.7);var t2=new Float32Array(64);{let e=(e,t,n)=>{for(let r=0;r<t;r++)t2[e+r]=n};e(0,6,.03),e(6,3,.02),e(9,3,.01),e(12,3,-.02),e(20,3,-.025),e(28,3,-.025),e(31,12,.02),e(49,8,-.03)}var n2={kalca:0,bel:1,gogus:2,boyun:3,bas:4,kolSag:5,onSag:6,elSag:7,kolSol:8,onSol:9,elSol:10,butSag:11,balSag:12,ayakSag:13,butSol:14,balSol:15,ayakSol:16,acikSag:17,acikSol:18,esyaSag:19,esyaSol:20},r2=new xr,i2=new hn,a2=new hn,o2=B(),s2=B(),c2=B(),l2=B(),u2=B(),d2=new dr,f2=new dr;B(1,1,1);var p2=B(1e-4,1e-4,1e-4),m2=(e,t,n,r)=>e.setFromEuler(r2.set(t,n,r,`YXZ`)),h2=(e,t,n)=>(l2.crossVectors(t,n).normalize(),u2.crossVectors(l2,t),e.makeBasis(t,u2,l2)),g2=class{constructor(e){let t=this.r=e.r.map(e=>B(...e)),n=t.length;this.n=n,this.z=e.z,this.kemik=t.map(()=>{let e=new sc;return e.matrixAutoUpdate=e.matrixWorldAutoUpdate=!1,e}),this.sk=new dc(this.kemik,t.map(e=>new dr().makeTranslation(-e.x,-e.y,-e.z))),this.P=t.map(e=>e.clone()),this.Q=t.map(()=>new hn),this.x=new Float32Array(by),this.h=new Float32Array(64),this.hed=new Float32Array(by),this.boy=t[4].y/.858,this.kolB=[5,8].map(e=>t[e].distanceTo(t[e+1])+t[e+1].distanceTo(t[e+2])),this.ay=t[13].y,this.dinle={};for(let[e,n]of[[5,1],[8,1],[11,0],[14,0]]){let r=e===5||e===11?-1:1;this.dinle[e]=[t[e+1].clone().sub(t[e]).normalize(),t[e+2].clone().sub(t[e+1]).normalize(),n?B(0,-r,0):B(1,0,0)]}this.zp=this.z.map(e=>Array.from({length:e.n+1},()=>B())),this.ze=this.zp.map(e=>e.map(e=>e.clone())),this.ilk=1,this.kok=new hn,this.kp=B(),this.zy=this.z.map(e=>B(...e.yon))}yay(e,t=1){let{x:n,h:r,hed:i}=this,a=Math.max(1,Math.ceil(e/.0045)),o=e/a;for(let e=0;e<64;e++){let s=Ty[e]*6.2832*t,c=s*s*o,l=1/(1+2*(t>1.4?Math.max(Ey[e],.8):Ey[e])*s*o+c*o),u=n[e],d=r[e],f=i[e];for(let e=0;e<a;e++)d=(d+c*(f-u))*l,u+=d*o;n[e]=u,r[e]=d}}cak(e){this.hed.set(e.v),this.x.set(e.v),this.h.fill(0),this.ilk=1}kur(e,t,n={}){let{P:r,Q:i,r:a,x:o}=this,s=n.olc||1,c=V(o[48],.6,1.5),l=this.kok;m2(l,0,t,0),n.eg&&l.multiply(n.eg),this.kp.copy(e);let u=a[0].y,d=c2.set(0,u,0).clone();m2(i2,o[43],o[44],o[45]);let f=this.gq||=new hn;f.copy(l).multiply(i2);let p=(t,r,i,a)=>(a.set(t,r*c,i).sub(d).applyQuaternion(i2).add(d).multiplyScalar(s),n.eg,a.applyQuaternion(l),a.add(e));p(o[0],u+o[1],o[2],r[0]),i[0].copy(f).multiply(m2(a2,o[3],o[4],o[5])),i[1].copy(i[0]).multiply(m2(a2,o[6],o[7],o[8])),i[2].copy(i[1]).multiply(m2(a2,o[9],o[10],o[11]));let m=(e,t)=>{r[e].copy(a[e]).sub(a[t]).multiplyScalar(s).applyQuaternion(i[t]).add(r[t])};m(1,0),m(2,1),m(3,2),i[3].copy(i[2]).multiply(m2(a2,o[12]*.4,o[13]*.4,o[14]*.4)),m(4,3),i[4].copy(i[3]).multiply(m2(a2,o[12]*.6,o[13]*.6,o[14]*.6));for(let e=0;e<2;e++){let t=e?1:-1,n=e?8:5,a=e?14:11,c=e?23:15,l=e?37:31;m(n,2);let u=o[57+e];u&&r[n].add(o2.set(0,u*.06*s,0).applyQuaternion(i[2])),o2.set(o[c],o[c+1],o[c+2]);let d=o2.length()||1;o2.divideScalar(d);let h=V(o[c+3],.22,1.06);h>.9&&r[n].add(s2.copy(o2).multiplyScalar((h-.9)*.28*s).applyQuaternion(i[2])),o2.applyQuaternion(i[2]);let g=s2.copy(r[n]).addScaledVector(o2,Math.min(h,.999)*this.kolB[e]*s),_=B(t*.72,-.62,-.55);_.applyAxisAngle(c2.set(o[c],o[c+1],o[c+2]).normalize(),o[c+4]),_.applyQuaternion(i[2]),this.iki(n,g,_,s),i[n+2].multiply(m2(a2,o[c+5],o[c+6],o[c+7])),m(a,0);let v=p(o[l],this.ay+o[l+1],o[l+2],B()),y=B(t*.2+Math.sin(o[l+3]),0,Math.cos(o[l+3])).applyQuaternion(f);this.iki(a,v,y,s);let b=V((o[l+1]-.03)*6);m2(a2,0,t*.2+o[l+5],0),i[a+2].copy(f).multiply(a2).slerp(i[a+1],b*.8).multiply(m2(a2,o[l+4]+b*.5,0,0))}let h=this.kemik,g=(e,t)=>h[e].matrixWorld.compose(r[e],i[e],t),_=u2.set(s,s,s).clone(),v=p2,y=_.clone();y.y*=c;for(let e=0;e<17;e++)g(e,_);g(4,l2.copy(_).multiplyScalar(_2).clone());let b=o[46]<.5,x=o[47]<.5;for(let[e,t,n]of[[17,7,b],[18,10,x]])r[e].copy(r[t]),i[e].copy(i[t]),g(e,n?_:v),n&&g(t,v);for(let[e,t,c]of[[19,7,49],[20,10,53]]){let l=o[c+3],u=t-1,d=n.esya?.[e-19];d?(r[e].copy(d.p),i[e].copy(d.q),g(e,l2.copy(_).multiplyScalar(Math.max(1e-4,d.s??l)).clone())):(o2.copy(a[t]).sub(a[u]).normalize().multiplyScalar(.06*s).applyQuaternion(i[t]).add(r[t]),r[e].copy(o2),i[e].copy(i[t]).multiply(this.tutQ(e)).multiply(m2(a2,o[c],o[c+1],o[c+2])),g(e,l<.01?v:l2.copy(_).multiplyScalar(l).clone()))}}tutQ(e){let t=this.tq||={};if(t[e])return t[e];let n=e===19?7:10,r=this.r[n].clone().sub(this.r[n-1]).normalize(),i=B(0,0,1),a=B().crossVectors(r,i).negate();return t[e]=new hn().setFromRotationMatrix(new dr().makeBasis(B().crossVectors(i,a),i,a))}iki(e,t,n,r){let{P:i,Q:a,r:o}=this,s=i[e],c=o[e].distanceTo(o[e+1])*r,l=o[e+1].distanceTo(o[e+2])*r,u=o2.copy(t).sub(s),d=u.length();u.divideScalar(d||1),d=V(d,Math.abs(c-l)+.03,(c+l)*.998);let f=V((c*c+d*d-l*l)/(2*c*d),-1,1),p=Math.sqrt(1-f*f);n.addScaledVector(u,-n.dot(u)),n.lengthSq()<1e-6&&n.set(0,0,1).addScaledVector(u,-u.z),n.normalize();let m=c2.crossVectors(n,u).normalize().clone(),h=u.clone().multiplyScalar(f).addScaledVector(n,p);i[e+1].copy(s).addScaledVector(h,c),i[e+2].copy(s).addScaledVector(u,d);let g=i[e+2].clone().sub(i[e+1]).normalize(),[_,v,y]=this.dinle[e];a[e].setFromRotationMatrix(h2(d2,h,m).multiply(h2(f2,_,y).transpose())),a[e+1].setFromRotationMatrix(h2(d2,g,m).multiply(h2(f2,v,y).transpose())),a[e+2].copy(a[e+1])}zincir(e,t,n=1,r=-1e9){let i=Math.min(3,Math.max(1,Math.ceil(e/.012))),a=e/i,{P:o,Q:s,r:c}=this;this.z.forEach((e,l)=>{let u=this.zp[l],d=this.ze[l],f=e.d*n,p=s[e.bag],m=o2.copy(c[e.b]).sub(c[e.bag]).multiplyScalar(e.bag===4?n*_2:n).applyQuaternion(p).add(o[e.bag]).clone(),h=s2.copy(this.zy[l]).applyQuaternion(p).clone();if(this.ilk||u[0].distanceToSquared(m)>9)for(let t=0;t<=e.n;t++)u[t].copy(m).addScaledVector(h,f*t),d[t].copy(u[t]);for(let s=0;s<i;s++){u[0].copy(m);for(let n=1;n<=e.n;n++){c2.copy(u[n]).sub(d[n]).multiplyScalar(e.sur);let r=c2.length();r>.5&&c2.multiplyScalar(.5/r),d[n].copy(u[n]),u[n].add(c2),u[n].y-=9*e.agir*a*a,u[n].addScaledVector(t,e.hafif*a*a*(1+.5*Math.sin(this.t*6+l*2-n))),c2.copy(m).addScaledVector(h,f*n).sub(u[n]),u[n].addScaledVector(c2,e.sert*(n===1?1.6:1/n)*(a*60))}for(let t=0;t<2;t++)for(let t=1;t<=e.n;t++){c2.copy(u[t]).sub(u[t-1]);let e=c2.length()||1e-5;u[t].copy(u[t-1]).addScaledVector(c2,f/e);for(let[e,r]of v2){l2.copy(u[t]).sub(o[e]),e===0&&(l2.y*=.8);let i=l2.lengthSq(),a=r*n*this.boy;if(i<a*a){let e=Math.sqrt(i)||1e-4;u[t].addScaledVector(l2,(a-e)/e)}}u[t].y<r+.03&&(u[t].y=r+.03)}}for(let t=0;t<e.n;t++){let r=e.b+t;c2.copy(u[t+1]).sub(u[t]).normalize(),l2.copy(this.zy[l]).applyQuaternion(p),s[r].setFromUnitVectors(l2,c2).multiply(p),o[r].copy(u[t]),this.kemik[r].matrixWorld.compose(o[r],s[r],u2.set(n,n,n))}}),this.ilk=0}t=0;nok(e,t=0,n=0,r=0,i=B()){return i.set(t,n,r).applyQuaternion(this.Q[e]).add(this.P[e])}},_2=1.13,v2=[[0,.075],[2,.085]],y2={normal:0,kizgin:1,bagir:2,aci:3,gulus:4,goz:5,baygin:6,koz:7},b2=[{ac:1,kas:.15,agiz:`duz`},{ac:.82,kas:1,agiz:`dis`},{ac:.95,kas:1.1,agiz:`bagir`},{ac:.3,kas:-.5,agiz:`dis`,tek:1},{ac:.95,kas:.1,agiz:`gulus`},{ac:.02,kas:.1,agiz:`duz`},{ac:.02,kas:-.7,agiz:`saskin`},{ac:1.06,kas:1.15,agiz:`sirit`,parla:1}],x2=new Map,S2=new Map,C2={},w2=(e,t=`./dov/`)=>(x2.has(e)||x2.set(e,(async()=>{let n=await fetch(t+e+`.bin`);if(!n.ok)throw Error(e+` yüklenemedi`);let r=await n.arrayBuffer(),i=new Uint8Array(r);i[0]===31&&i[1]===139&&(r=await new Response(new Blob([r]).stream().pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer());let a=new DataView(r).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(r,4,a))),{nv:s,ni:c,B:l}=o,u=4+a,d=(e,t)=>{let n=new e(r.slice(u,u+t*e.BYTES_PER_ELEMENT));return u+=t*e.BYTES_PER_ELEMENT,n},f=d(Uint16Array,s*4),p=new yo,m=new Float32Array(s*3);for(let e=0;e<s;e++)for(let t=0;t<3;t++)m[e*3+t]=l[t]+f[e*4+t]/65535*(l[t+3]-l[t]);return p.setAttribute(`position`,new no(m,3)),p.setAttribute(`normal`,new no(d(Int8Array,s*4),4,!0)),p.setAttribute(`renk4`,new no(d(Uint8Array,s*4),4,!0)),p.setAttribute(`skinIndex`,new no(d(Uint8Array,s*4),4)),p.setAttribute(`skinWeight`,new no(d(Uint8Array,s*4),4,!0)),p.setAttribute(`uv`,new no(d(Uint16Array,s*2),2,!0)),p.setIndex(new no(d(o.buyuk?Uint32Array:Uint16Array,c),1)),p.boundingSphere=new co(B(0,1,0),99),{G:p,bl:o}})().catch(t=>{throw x2.delete(e),t})),x2.get(e)),T2=class{constructor(e,t,n={}){this.ad=e;let r=this.u={ton:{value:new L(1,1,1)},tonK:{value:0},flas:{value:0},flasR:{value:new L(1,1,1)},aura:{value:0},auraR:{value:new L(1,.6,.2)},saydam:{value:1},yuz:{value:null},kare:{value:new F(0,0)}},i=this.is=new g2(t.bl);S2.has(e)||S2.set(e,function(e){let t=document.createElement(`canvas`);t.width=1024,t.height=640;let n=t.getContext(`2d`),r=e.ink||`#1d1019`,i=e.gw??.0265,a=e.gh??.0235,o=e.gx??.043,s=e.gy??.103,c=e.ay??.0385,l=e.by??.064;b2.forEach((t,u)=>{n.save(),n.beginPath(),n.rect(u%4*256,(u>>2)*320,256,320),n.clip(),n.translate(u%4*256+128,(u>>2)*320+320),n.scale(256/.24,-1066.6666666666667),n.lineCap=n.lineJoin=`round`;for(let c of e.tekGoz?[e.tekGoz]:[-1,1]){n.save(),n.translate(o*c,s),n.scale(c,1);let l=t.ac*(t.tek&&c<0?.2:1),u=a*l,d=a*.62*(l>.1?.75+l*.25:.12),f=()=>{n.beginPath(),n.moveTo(-i*.92,-a*.02),n.bezierCurveTo(-i*.7,u*1.02,i*.25,u*1.22,i,u*.42+a*.1),n.bezierCurveTo(i*.86,-d*.55,i*.3,-d*1.12,-i*.15,-d),n.bezierCurveTo(-i*.6,-d*.86,-i*.8,-d*.4,-i*.92,-a*.02)};if(l>.16){f(),n.fillStyle=`#f7f3f6`,n.fill(),n.save(),f(),n.clip(),n.fillStyle=`rgba(110,90,140,.4)`,n.fillRect(-i*1.2,u*.42,i*2.4,a);let o=a*.98,s=-a*.02,l=n.createLinearGradient(0,s+o,0,s-o);t.parla?l.addColorStop(0,`#fff`):(l.addColorStop(0,e.iris[0]),l.addColorStop(.55,e.iris[1])),l.addColorStop(1,e.iris[2]),n.beginPath(),n.ellipse(-i*.02,s,o*.74,o,0,0,7),n.fillStyle=l,n.fill(),n.lineWidth=.003,n.strokeStyle=r,n.stroke(),t.parla||(n.fillStyle=r,n.beginPath(),n.ellipse(-i*.02,s+o*.05,o*.3,o*.46,0,0,7),n.fill(),n.fillStyle=`#fff`,n.beginPath(),n.ellipse(-i*.02-o*.3*c,s+o*.42,o*.25,o*.3,0,0,7),n.fill()),n.restore()}n.fillStyle=r,n.beginPath(),l>.16?(n.moveTo(-i,-a*.06),n.bezierCurveTo(-i*.72,u*1.12,i*.25,u*1.36,i*1.1,u*.5+a*.12),n.lineTo(i*1.32,u*.62+a*.34),n.bezierCurveTo(i*.5,u*1.7+a*.14,-i*.72,u*1.58+a*.06,-i,-a*.06)):(n.moveTo(-i,a*.1),n.quadraticCurveTo(0,-a*.55,i*1.15,a*.14),n.lineTo(i*1.3,a*.36),n.quadraticCurveTo(0,-a*.14,-i,a*.1)),n.fill(),l>.3&&(n.strokeStyle=r,n.lineWidth=.0026,n.beginPath(),n.moveTo(i*.75,-d*.62),n.quadraticCurveTo(i*.2,-d*1.2,-i*.3,-d*.98),n.stroke());let p=a*(1.75+.4*l),m=t.kas,h=e.kk??.0062;n.fillStyle=e.kas,n.beginPath(),n.moveTo(-i*.85,p-m*a*.8),n.quadraticCurveTo(i*.1,p+a*.25,i*1.25,p+m*a*.55-a*.1),n.quadraticCurveTo(i*.1,p+a*.25+h,-i*.95,p-m*a*.8+h*.85),n.fill(),n.restore()}if(!e.agizsiz){n.strokeStyle=r,n.lineWidth=.0024,n.beginPath(),n.moveTo(.004,l+.012),n.quadraticCurveTo(.0085,l+.002,.001,l),n.stroke(),n.lineWidth=.0032;let e=t.agiz,i=(e,t,r)=>{n.save(),e(),n.fillStyle=`#5b1526`,n.fill(),n.clip(),t&&(n.fillStyle=`#d6616b`,n.beginPath(),n.ellipse(0,c-t,.017,.012,0,0,7),n.fill()),r&&(n.fillStyle=`#fbf6f2`,n.fillRect(-.05,c+r,.1,.03)),n.restore(),e(),n.stroke()};n.beginPath(),e===`duz`?(n.moveTo(-.014,c),n.quadraticCurveTo(0,c-.002,.015,c+.001),n.stroke()):e===`gulus`?(n.moveTo(-.018,c+.003),n.quadraticCurveTo(.002,c-.008,.023,c+.008),n.stroke()):e===`sirit`?i(()=>{n.beginPath(),n.moveTo(-.026,c+.006),n.quadraticCurveTo(0,c+.001,.03,c+.013),n.quadraticCurveTo(.012,c-.018,-.008,c-.013),n.quadraticCurveTo(-.02,c-.009,-.026,c+.006),n.closePath()},0,-.006):e===`bagir`?i(()=>{n.beginPath(),n.moveTo(-.024,c+.012),n.quadraticCurveTo(0,c+.019,.024,c+.012),n.quadraticCurveTo(.025,c-.022,0,c-.028),n.quadraticCurveTo(-.025,c-.022,-.024,c+.012),n.closePath()},.022,.0085):e===`dis`?i(()=>{n.beginPath(),n.moveTo(-.022,c+.006),n.lineTo(.022,c+.006),n.quadraticCurveTo(.025,c-.003,.019,c-.009),n.lineTo(-.019,c-.009),n.quadraticCurveTo(-.025,c-.003,-.022,c+.006),n.closePath()},0,-.03):i(()=>{n.beginPath(),n.ellipse(0,c-.004,.009,.013,0,0,7)},.015,0)}e.ek?.(n,t,u),n.restore()});let d=new tl(t);return d.colorSpace=vt,d.flipY=!1,d.generateMipmaps=!0,d.minFilter=u,d.anisotropy=4,d.premultiplyAlpha=!0,d}(C2[e]||{iris:[`#333`,`#666`,`#aaa`],kas:`#222`})),r.yuz.value=S2.get(e),this.g=new mi,this.M=[function(e){return new ef({uniforms:{...ev,...e},vertexShader:rv+`
#include <shadowmap_pars_vertex>
void main(){`+iv+` vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`varying vec3 vN,vW; varying vec4 vC; varying vec2 vU; uniform vec3 yon,renk,golge,kenar,ton,flasR,auraR,nokta,noktaR; uniform float tonK,flas,aura,saydam,zaman; uniform sampler2D yuz; uniform vec2 kare; ${tv} ${nv}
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
}`})}(r),av(r,n.cizgi??1)];for(let e of this.M){let n=new oc(t.G,e);n.bindMode=rs,n.bind(i.sk,new dr),n.frustumCulled=!1,this.g.add(n),e===this.M[0]?(this.ana=n,n.layers.enable(1)):this.cz=n}this.ifade(0),this.kirp=2+Math.random()*3}ifade(e){this.if=e,this.u.kare.value.set(e%4,e>>2)}goz(e){this.kirp-=e;let t=this.if;this.kirp<0&&t<2&&(this.u.kare.value.set(1,1),this.kirp<-.11&&(this.kirp=1.5+Math.random()*4,this.u.kare.value.set(t%4,t>>2)))}sil(){this.g.removeFromParent(),this.is.sk.dispose();for(let e of this.M)e.dispose()}},E2=(e,t,n)=>new hn().setFromEuler(new xr(e,t,n,`YXZ`));function e4(e,t){let{Rk:n,Lk:r,...i}=e,a=function(e,t){let n=new Float32Array(t?.v||by),r=new Uint8Array(64);t&&r.set(t.m);for(let t in e){if(!yy[t])throw Error(`kanal? `+t);xy(n,t,e[t]);let[i,a]=yy[t],o=typeof e[t]==`number`?1:Math.min(a,e[t].length);for(let e=0;e<o;e++)r[i+e]=1}return{v:n,m:r}}(i,t);if(n||r){let e=a.v,t=E2(e[3],e[4],e[5]).multiply(E2(e[6],e[7],e[8])).multiply(E2(e[9],e[10],e[11])).invert();for(let[i,o]of[[n,15],[r,23]])if(i){let n=B(i[0],i[1],i[2]).normalize().applyQuaternion(t);e[o]=n.x,e[o+1]=n.y,e[o+2]=n.z,e[o+3]=i[3]??1,a.m.fill(1,o,o+4)}}return a}var t4={s:e=>e*e*(3-2*e),x:e=>e*e*e,o:e=>1-(1-e)**3,l:e=>e,z:e=>e<1?0:1},n4=class e{constructor(e,t,n={}){let r=n.taban||i4;this.sure=e,this.K=t.map(([e,t,n=`s`,i=1])=>({t:e,p:t.v?t:e4(t,r),e:t4[n],s:i})),this.don=n.don,this.o=n}oku(e,t){let n=this.K,r=n.length,i=this.sure,a=1;for(let o=0;o<r4.length;o++){let s=e+r4[o][0];this.don&&(s%=i)<0&&(s+=i);let c=0;for(;c<r-1&&n[c+1].t<=s;)c++;let l=n[c],u=n[c+1]||(this.don?n[0]:l),d=l.t,f=n[c+1]?u.t:this.don?i:d+1,p=u===l?0:u.e(V((s-d)/(f-d||1))),m=l.p.v,h=u.p.v,g=r4[o][1];for(let e=0;e<g.length;e++){let n=g[e];t[n]=m[n]+(h[n]-m[n])*p}o||(a=u===l?l.s:u.s)}return a}ters(){let t=new e(this.sure,[],this.o);return t.K=this.K.map(e=>({...e,p:wy(e.p)})),t}},r4=(()=>{let e=new Map;for(let t=0;t<64;t++){let n=+t2[t].toFixed(3);e.has(n)||e.set(n,[]),e.get(n).push(t)}return[...e].sort((e,t)=>t[0]-e[0])})(),i4=e4({k:[0,-.07,0],kr:[4,-28,0],b:[6,-4,0],g:[6,-4,0],h:[-10,32,0],Rk:[-.28,-.28,.55,.62],Lk:[.22,-.02,.8,.72],Re:-10,Le:10,Rw:[-10,0,0],Lw:[-10,0,0],fR:[-.17,0,-.24],fL:[.13,0,.22],Ra:[0,-28],La:[0,6]}),a4=(e,t=i4)=>e4(e,t),o4={yumruk:i4,pehlivan:a4({k:[0,-.13,.02],kr:[14,0,0],b:[10,0,0],g:[4,0,0],h:[-22,0,0],Rk:[-.62,-.35,.72,.78],Lk:[.62,-.35,.72,.78],Re:25,Le:-25,yR:0,yL:0,fR:[-.27,0,-.06],fL:[.27,0,.08],Ra:[0,-14],La:[0,14]}),yelpaze:a4({k:[0,-.05,0],kr:[2,-40,0],b:[2,-4,3],g:[0,-8,4],h:[0,46,-4],Rk:[-.55,.28,-.5,.74],Lk:[.3,-.12,.9,.86],Rw:[0,0,-20],Lw:[10,0,0],fR:[-.12,0,-.26],fL:[.1,0,.2],eR:[20,0,40],eL:[-10,0,0]}),cekic:a4({k:[0,-.06,0],kr:[4,-34,0],b:[4,-6,0],g:[4,-10,0],h:[-6,44,0],Rk:[-.42,.18,-.05,.56],Lk:[.34,-.35,.72,.62],eR:[-70,0,20],fR:[-.2,0,-.24],fL:[.17,0,.22]}),tekme:a4({k:[0,-.04,0],kr:[0,-46,0],b:[2,-4,0],g:[2,-4,0],h:[-4,50,0],Rk:[-.36,-.5,.3,.72],Lk:[.4,-.3,.7,.7],fR:[-.1,0,-.24],fL:[.08,0,.24]}),davul:a4({k:[0,-.05,0],kr:[-4,0,0],b:[-2,0,0],g:[2,0,0],h:[0,0,0],Rk:[-.6,-.16,.5,.7],Lk:[.66,-.45,.5,.72],eR:[-40,0,30],eL:[-20,0,-30],fR:[-.2,0,.02],fL:[.2,0,.06],Ra:[0,-10],La:[0,10]}),capa:a4({k:[0,-.03,0],kr:[0,-24,0],b:[0,-4,4],g:[-2,-6,4],h:[2,32,-6],Rk:[-.5,.55,-.12,.5],Lk:[.7,-.6,.06,.74],eR:[120,0,0],yL:0,fR:[-.16,0,-.14],fL:[.14,0,.16]}),eldiven:a4({k:[0,-.06,0],kr:[4,-30,0],b:[4,-4,0],g:[4,-6,0],h:[-4,38,0],Rk:[-.5,-.42,.2,.66],Lk:[.28,0,.7,.66],fR:[-.17,0,-.2],fL:[.14,0,.2]}),kukla:a4({k:[0,0,0],kr:[0,-18,0],b:[-2,-2,2],g:[-2,-4,0],h:[4,22,-6],Rk:[-.42,.1,.7,.74],Lk:[.5,.34,.62,.74],yR:1,yL:1,eR:[30,0,0],eL:[30,0,0],fR:[-.08,0,-.06],fL:[.08,0,.08]}),kum:a4({k:[0,-.05,0],kr:[2,-34,0],b:[2,-4,0],g:[0,-6,0],h:[-2,42,0],Rk:[-.36,-.42,.4,.62],Lk:[.12,.02,.95,.84],Lw:[-50,0,0],yR:0,yL:0,fR:[-.13,0,-.28],fL:[.1,0,.22],eLb:0}),asa:a4({k:[0,-.02,0],kr:[0,-30,0],b:[0,-4,3],g:[-2,-4,2],h:[2,38,-4],Rk:[-.6,-.3,.5,.74],Lk:[.5,-.5,.4,.62],yL:0,eR:[-8,0,0],eLb:0,fR:[-.1,0,-.18],fL:[.09,0,.16]})},s4=(e={})=>{let t=e.e??14,n=e.a??1,r=e.dz??1,i=e4({k:[0,-.075,0],kr:[t,-13*n,0],b:[6,7*n,0],g:[4,20*n,0],h:[-t-4,-14*n,0],R:[-.42,-.5,.76,.62],L:[.55,-.62,-.62,.62],Re:0,Le:0,fR:[-.08,.05,-.46],Ra:[38,0],fL:[.07,.07,.42],La:[-22,0],...e.A},c4),a=e4({k:[0,-.115,0],kr:[t+2,-4*n,-3],b:[8,2*n,0],g:[4,8*n,0],h:[-t-6,-6*n,0],R:[-.5,-.75,.34,.6],L:[.55,-.8,-.25,.6],fR:[-.07,.34*r,-.36],Ra:[60,0],fL:[.05,0,.1],La:[0,0],...e.B},c4),o=e4({k:[0,-.03,0],kr:[t,6*n,-2],b:[6,-4*n,0],g:[3,-12*n,0],h:[-t-4,8*n,0],R:[-.55,-.72,-.35,.6],L:[.46,-.7,.42,.6],fR:[-.05,.3*r,.18],Ra:[10,0],fL:[.05,0,-.22],La:[14,0],...e.C},c4),s=e4({k:[0,.045,0],kr:[t-2,12*n,0],b:[4,-6*n,0],g:[3,-18*n,0],h:[-t-2,12*n,0],R:[-.55,-.6,-.6,.62],L:[.42,-.48,.76,.62],fR:[-.06,.3*r,.44],Ra:[-14,0],fL:[.07,.14,-.5],La:[52,0],...e.D},c4);return new n4(1,[[0,i,`l`],[.125,a,`l`],[.25,o,`l`],[.375,s,`l`],[.5,wy(i),`l`],[.625,wy(a),`l`],[.75,wy(o),`l`],[.875,wy(s),`l`]],{don:1})},c4=e4({yR:1,yL:1}),l4={yumruk:s4(),pehlivan:s4({e:20,a:1.3,A:{yR:0,yL:0},B:{yR:0,yL:0},C:{yR:0,yL:0},D:{yR:0,yL:0}}),yelpaze:(()=>{let e={R:[-.62,-.28,-.74,.96],L:[.62,-.28,-.74,.96],g:[10,6,0],eR:[0,0,-30],eL:[0,0,30]};return s4({e:32,a:.5,A:e,B:{...e,g:[10,3,0]},C:{...e,g:[10,-3,0]},D:{...e,g:[10,-6,0]}})})(),cekic:(()=>{let e={R:[-.55,.1,-.5,.6],eR:[-120,0,40]};return s4({e:18,a:1,A:e,B:e,C:e,D:e})})(),capa:(()=>{let e={R:[-.4,.5,-.3,.52],eR:[130,0,0]};return s4({e:16,a:1,A:e,B:e,C:e,D:e})})(),davul:(()=>{let e={R:[-.72,-.2,.5,.7],L:[.75,-.4,.4,.7]};return s4({e:2,a:.8,dz:.8,A:e,B:{...e,R:[-.72,.1,.5,.7]},C:e,D:{...e,L:[.75,-.1,.4,.7]}})})(),eldiven:s4({e:16,a:1.1,A:{R:[-.5,-.5,.5,.7]},D:{R:[-.6,-.5,-.6,.8]}}),kukla:(()=>{let e={R:[-.55,.2,-.55,.8],L:[.55,.2,-.55,.8]};return s4({e:26,a:.4,dz:.5,A:e,B:e,C:e,D:e})})(),kum:(()=>{let e={R:[-.6,-.5,-.6,.86],L:[.6,-.5,-.6,.86],yR:0,yL:0,eLb:0};return s4({e:28,a:.5,A:e,B:e,C:e,D:e})})(),asa:(()=>{let e={R:[-.6,-.6,-.4,.8],eR:[60,0,0],eLb:0};return s4({e:18,a:.9,A:e,B:e,C:e,D:e})})()};{let e=e4({k:[-.1,-.17,.05],kr:[26,-20,-9],b:[10,8,0],g:[6,22,0],h:[-30,-8,6],R:[-.6,-.1,.8,.86],L:[.72,.1,-.7,.96],fR:[-.1,0,.1],Ra:[0,-8],fL:[.42,.17,-.5],La:[34,40]},c4),t=e4({k:[-.05,-.21,.05],kr:[28,-8,-4],b:[10,2,0],g:[6,8,0],h:[-32,-4,2],R:[-.75,-.3,.3,.8],L:[.8,-.2,-.1,.84],fR:[-.13,0,-.02],fL:[.14,.12,-.1],La:[10,4]},c4);l4.tekme=new n4(1,[[0,e,`s`],[.3,e,`s`],[.5,t,`s`],[.55,wy(e),`s`],[.8,wy(e),`s`],[.97,wy(t),`s`]],{don:1})}var u4=new n4(1,(()=>{let e=e4({k:[0,-.03,0],kr:[4,-8,0],b:[2,4,0],g:[2,10,0],h:[-4,-6,0],R:[-.3,-.85,.38,.86],L:[.32,-.88,-.3,.88],fR:[-.09,.03,-.26],Ra:[24,0],fL:[.09,.04,.27],La:[-18,0]},c4),t=e4({k:[0,0,0],kr:[4,0,-2],b:[2,0,0],g:[2,0,0],h:[-4,0,0],R:[-.32,-.92,.05,.88],L:[.32,-.92,.05,.88],fR:[-.08,.13,.02],Ra:[20,0],fL:[.08,0,0]},c4);return[[0,e,`l`],[.25,t,`l`],[.5,wy(e),`l`],[.75,wy(t),`l`]]})(),{don:1}),d4={taban:c4},f4={kalk:e4({k:[0,.02,0],kr:[-6,-10,0],b:[-6,0,0],g:[-8,0,0],h:[-4,6,0],R:[-.7,.5,.4,.86],L:[.7,.35,.5,.84],fR:[-.1,.16,-.24],Ra:[40,0],fL:[.1,.42,.2],La:[18,0]},c4),dus:e4({k:[0,.02,0],kr:[10,-6,0],b:[4,0,0],g:[2,0,0],h:[10,4,0],R:[-.86,.4,-.1,.92],L:[.86,.5,.06,.92],fR:[-.15,.2,.1],Ra:[6,0],fL:[.13,.3,-.2],La:[30,0]},c4),in:e4({k:[0,-.32,0],kr:[24,-12,0],b:[16,0,0],g:[8,0,0],h:[-26,8,0],R:[-.7,-.6,.1,.84],L:[.6,-.7,.5,.8],fR:[-.2,0,-.18],fL:[.17,0,.16]},c4)},p4=new n4(.52,[[0,{k:[0,0,0],t:[0,0,0],R:[-.5,-.5,.6,.5],L:[.5,-.5,.6,.5],fR:[-.1,.42,.16],fL:[.1,.46,.2],kr:[20,0,0],b:[24,0,0],g:[14,0,0],h:[20,0,0]}],[.44,{t:[360,0,0],R:[-.5,-.5,.6,.5],L:[.5,-.5,.6,.5],fR:[-.1,.42,.16],fL:[.1,.46,.2],kr:[20,0,0],b:[24,0,0],g:[14,0,0],h:[20,0,0]},`l`],[.52,{t:[360,0,0],R:[-.8,.3,.1,.9],L:[.8,.3,.1,.9],fR:[-.12,.1,-.1],fL:[.12,.2,.1]}]],d4),m4={on:new n4(.34,[[0,{k:[0,-.2,.1],kr:[44,-14,0],b:[8,0,0],g:[4,0,0],h:[-44,8,0],R:[-.6,-.2,-.8,.95],L:[.6,-.35,-.75,.95],fR:[-.08,.08,-.62],Ra:[50,0],fL:[.1,.16,.24],La:[-6,0]},`s`,2],[.26,{k:[0,-.16,.04],kr:[36,-10,0],b:[8,0,0],g:[4,0,0],h:[-38,8,0],R:[-.62,-.3,-.75,.95],L:[.62,-.45,-.7,.95],fR:[-.1,.05,-.5],Ra:[40,0],fL:[.1,.02,.36],La:[-6,0]}]],d4),geri:new n4(.36,[[0,{k:[0,-.12,-.06],kr:[-20,-10,0],b:[8,0,0],g:[14,0,0],h:[6,10,0],R:[-.5,-.2,.8,.8],L:[.5,-.05,.85,.82],fR:[-.13,.05,-.3],fL:[.12,.24,.46],La:[-24,0]},`s`,2],[.28,{k:[0,-.14,0],kr:[10,-14,0],b:[8,0,0],g:[6,0,0],h:[-8,12,0],R:[-.55,-.5,.6,.74],L:[.4,-.2,.8,.76],fR:[-.16,0,-.3],fL:[.13,0,.24]}]],d4),yan:new n4(.34,[[0,{k:[.05,-.2,0],kr:[14,0,24],b:[4,0,8],g:[2,0,6],h:[-10,0,-22],R:[-.8,.1,.3,.86],L:[.6,-.6,.4,.7],fR:[-.44,.06,0],Ra:[0,0],fL:[.16,.2,.06],La:[10,10]},`s`,2],[.26,{k:[-.02,-.18,0],kr:[12,0,-12],b:[4,0,-4],g:[4,0,0],h:[-12,0,8],R:[-.7,-.4,.5,.74],L:[.7,-.3,.5,.74],fR:[-.2,0,0],fL:[.36,0,0]}]],d4)},h4=e4({k:[0,-.13,-.02],kr:[10,-18,0],b:[12,0,0],g:[10,0,0],h:[6,16,0],Rk:[.16,.34,.72,.52],Lk:[-.12,.2,.84,.56],Re:-40,Le:40,fR:[-.19,0,-.22],fL:[.16,0,.2]}),g4=e4({k:[0,-.17,-.1],kr:[2,-20,0],b:[8,0,0],g:[2,0,0],h:[2,16,0],Rk:[.16,.5,.6,.46],Lk:[-.12,.36,.7,.5],fR:[-.2,0,-.34],fL:[.16,0,.14]}),_4={sag:new n4(.36,[[0,{k:[.03,-.05,-.06],kr:[-8,20,6],b:[-8,14,4],g:[-10,18,6],h:[-16,46,20],R:[-.7,-.2,.4,.74],L:[.8,-.2,-.1,.8],fR:[-.18,.05,-.1],fL:[.15,0,-.18]},`s`,2.4],[.16,{k:[.02,-.09,-.05],kr:[0,8,3],b:[4,6,2],g:[2,8,3],h:[4,24,14],R:[-.5,-.5,.5,.7],L:[.7,-.4,.1,.76]}]]),sol:null,karin:new n4(.4,[[0,{k:[0,-.1,-.16],kr:[26,0,0],b:[26,0,0],g:[18,0,0],h:[18,0,0],R:[-.4,-.4,.9,.84],L:[.4,-.3,.9,.86],fR:[-.15,0,.06],fL:[.14,.03,.16]},`s`,2.4],[.2,{k:[0,-.13,-.08],kr:[18,0,0],b:[16,0,0],g:[10,0,0],h:[8,0,0],R:[-.4,-.6,.6,.66],L:[.3,-.55,.65,.6]}]]),yukari:new n4(.4,[[0,{k:[0,.04,-.04],kr:[-22,0,0],b:[-18,0,0],g:[-16,0,0],h:[-34,0,0],R:[-.7,.1,.5,.9],L:[.7,-.1,.5,.9],fR:[-.12,.1,.06],fL:[.12,.16,.14]},`s`,2.4],[.24,{kr:[-6,0,0],b:[-4,0,0],g:[-2,0,0],h:[-8,0,0]}]])};_4.sol=_4.sag.ters();var v4=[e4({k:[0,0,0],kr:[-62,0,0],b:[16,6,0],g:[18,8,0],h:[26,-10,8],R:[-.62,.1,.8,.96],L:[.55,.3,.8,.94],fR:[-.14,.18,.44],Ra:[10,0],fL:[.16,.36,.4],La:[-10,0],yR:0,yL:0},c4),e4({k:[0,0,0],kr:[-70,20,10],b:[-14,-8,0],g:[-12,-10,0],h:[-26,10,-12],R:[-.9,.5,.1,1],L:[.8,.7,-.1,.96],fR:[-.18,.3,.1],Ra:[40,0],fL:[.2,.16,.34],La:[10,0],yR:0,yL:0},c4)],y4=e4({k:[0,-.79,-.1],kr:[-88,0,0],b:[2,0,0],g:[2,4,0],h:[6,26,0],R:[-.94,-.1,-.1,.92],L:[.8,.5,-.1,.84],fR:[-.2,.02,.62],Ra:[-60,-20],fL:[.16,.2,.46],La:[-20,10],yR:0,yL:0},c4),b4=new n4(.62,[[0,y4],[.2,{k:[.02,-.5,-.12],kr:[-20,26,10],b:[22,0,0],g:[18,10,0],h:[10,-10,0],R:[-.5,-.8,-.3,.92],L:[.4,-.2,.8,.7],fR:[-.2,0,.1],fL:[.2,.06,.3],yR:0},`s`,1.5],[.42,{k:[0,-.3,0],kr:[34,0,0],b:[16,0,0],g:[8,0,0],h:[-24,0,0],R:[-.4,-.8,.4,.8],L:[.4,-.8,.5,.8],fR:[-.18,0,-.2],fL:[.16,0,.16]}],[.62,i4]],d4),x4=e4({k:[0,0,0],kr:[-8,0,0],b:[-10,0,0],g:[-12,0,0],h:[-30,0,0],R:[-.3,.66,.7,.6],L:[.3,.66,.7,.6],fR:[-.1,.1,-.06],Ra:[50,0],fL:[.12,.16,.02],La:[40,0]},c4),S4=new n4(1.1,[[0,{k:[0,-.1,-.05],kr:[-12,0,0],b:[-8,0,0],g:[-8,0,0],h:[-24,10,10]}],[.4,{k:[0,-.42,.02],kr:[10,10,0],b:[16,0,0],g:[14,0,0],h:[34,10,8],R:[-.4,-.9,.1,.92],L:[.4,-.9,.1,.92],fR:[-.14,0,-.34],Ra:[50,0],fL:[.14,0,-.3],La:[50,0],yR:0,yL:0}],[.95,{k:[0,-.8,.3],kr:[86,10,0],b:[2,0,0],g:[0,0,0],h:[-6,40,0],R:[-.8,.5,.1,.8],L:[.7,-.6,.1,.8],fR:[-.14,.03,-.6],Ra:[70,0],fL:[.16,.02,-.56],La:[70,0],yR:0,yL:0},`x`]],d4),C4=(e,t,n,r,i={})=>({k:new n4(t,r,{taban:o4[e]}),v:n,sure:t,ileri:5,iz:`elSag`,tip:`yumruk`,...i}),U=(e,t=8,n=0)=>({kr:[t,e*.46,n],b:[t*.5,e*.22,n*.4],g:[t*.5,e*.32,n*.4],h:[-t*1.5,-e*.82,-n*1.2]}),w4={fR:[-.17,.03,-.44],Ra:[34,-20],fL:[.13,0,.34],La:[0,4]},T4={fL:[.17,.03,-.4],La:[34,20],fR:[-.13,0,.34],Ra:[0,-4]},E4={yumruk:[C4(`yumruk`,.4,.13,[[0,{...U(-62,8),k:[0,-.1,-.04],Rk:[-.5,.02,-.35,.5],Lk:[.1,.05,1,.8]}],[.12,{...U(66,12),k:[0,-.11,.16],Rk:[.08,.05,1,1.05],Lk:[.4,-.1,-.1,.5],...w4},`x`,2.6],[.2,{...U(72,12),k:[0,-.11,.17],Rk:[.05,.03,1,1],Lk:[.4,-.1,-.1,.5],...w4},`o`],[.4,o4.yumruk]]),C4(`yumruk`,.4,.13,[[0,{...U(58,8,4),k:[0,-.12,.06],Lk:[.95,.1,.1,.7],Le:80,Rk:[-.2,.1,.8,.5],...w4}],[.12,{...U(-64,6,-6),k:[0,-.08,.14],Lk:[-.42,.12,.95,.86],Le:95,Rk:[-.4,0,.2,.5],...T4},`x`,2.6],[.21,{...U(-78,6,-6),k:[0,-.08,.14],Lk:[-.8,.1,.6,.82],Le:95,Rk:[-.4,0,.2,.5],...T4},`o`],[.4,o4.yumruk]],{iz:`elSol`}),C4(`yumruk`,.42,.15,[[0,{...U(-50,26,8),k:[0,-.3,.02],Rk:[-.35,-.9,.1,.7],Lk:[.1,.3,.9,.6],...T4}],[.14,{...U(52,-12,-6),k:[0,.06,.14],Rk:[.06,.86,.62,.86],Re:40,Lk:[.4,-.4,0,.6],fR:[-.13,.1,-.24],Ra:[50,0],fL:[.12,0,.26]},`x`,2.8],[.24,{...U(58,-16,-6),k:[0,.08,.12],Rk:[.04,1,.3,.95],Re:40,Lk:[.4,-.4,0,.6],fR:[-.13,.12,-.2],Ra:[54,0],fL:[.12,.02,.24]},`o`],[.42,o4.yumruk]]),C4(`yumruk`,.62,.24,[[0,{...U(40,14,0),k:[0,-.24,0],Rk:[.3,-.2,.8,.6],Lk:[.6,-.3,.2,.6]}],[.12,{t:[0,120,0],...U(30,0,14),k:[0,.1,.04],Rk:[-.6,.1,.3,.6],Lk:[.6,.2,.4,.6],fR:[-.1,.34,.1],fL:[.12,.12,-.1]},`l`,2],[.23,{t:[0,300,0],kr:[4,0,34],b:[2,0,10],g:[4,0,6],h:[0,40,-20],k:[0,.16,.06],R:[-.6,.1,.3,.7],L:[.8,.1,.2,.8],fR:[-.5,.98,.62],Ra:[20,0],fL:[.06,.1,-.12]},`l`,2.4],[.34,{t:[0,372,0],kr:[4,0,26],b:[2,0,10],g:[4,0,6],h:[0,20,-18],k:[0,.08,.06],R:[-.6,.1,.3,.7],L:[.8,.1,.2,.8],fR:[-.2,.8,.74],Ra:[20,0],fL:[.06,.02,-.1]},`o`],[.62,{t:[0,360,0]}]],{iz:`ayakSag`,tip:`tekme`,ileri:6,son:1})],pehlivan:[C4(`pehlivan`,.44,.15,[[0,{...U(-74,8),k:[0,-.1,-.03],R:[-.96,.35,-.5,1],L:[.4,-.4,.8,.7],yR:0}],[.14,{...U(66,14),k:[0,-.12,.14],Rk:[.35,.16,.92,1.02],Lk:[.6,-.4,-.3,.7],yR:0,...w4},`x`,2.6],[.25,{...U(96,16),k:[0,-.13,.14],Rk:[.98,.02,.3,1],Lk:[.6,-.4,-.3,.7],yR:0,...w4},`o`],[.44,o4.pehlivan]],{tip:`tokat`}),C4(`pehlivan`,.44,.15,[[0,{...U(80,10),k:[0,-.12,.05],L:[.96,.35,-.5,1],R:[-.4,-.4,.8,.7],yL:0,...w4}],[.14,{...U(-66,14),k:[0,-.12,.16],Lk:[-.35,.1,.92,1.02],Rk:[-.6,-.4,-.3,.7],yL:0,...T4},`x`,2.6],[.25,{...U(-96,16),k:[0,-.13,.14],Lk:[-.98,0,.3,1],Rk:[-.6,-.4,-.3,.7],yL:0,...T4},`o`],[.44,o4.pehlivan]],{iz:`elSol`,tip:`tokat`}),C4(`pehlivan`,.46,.17,[[0,{kr:[-16,0,0],b:[-16,0,0],g:[-14,0,0],h:[-24,0,0],k:[0,-.06,-.1],R:[-.7,.1,.7,.8],L:[.7,.1,.7,.8],yR:0,yL:0}],[.16,{kr:[32,0,0],b:[24,0,0],g:[18,0,0],h:[26,0,0],k:[0,-.12,.26],R:[-.7,-.5,.1,.6],L:[.7,-.5,.1,.6],fR:[-.2,.03,-.36],Ra:[40,0],fL:[.2,0,.4]},`x`,3],[.26,{kr:[34,0,0],b:[24,0,0],g:[18,0,0],h:[20,0,0],k:[0,-.14,.26],R:[-.7,-.5,.1,.6],L:[.7,-.5,.1,.6],fR:[-.2,.03,-.36],Ra:[40,0],fL:[.2,0,.4]},`o`],[.46,o4.pehlivan]],{iz:`bas`,tip:`agir`}),C4(`pehlivan`,.68,.28,[[0,{kr:[10,0,0],k:[0,-.26,-.1],b:[12,0,0],g:[8,0,0],h:[-26,0,0],R:[-.6,-.3,-.7,.8],L:[.6,-.3,-.7,.8],yR:0,yL:0,fR:[-.24,0,-.3],fL:[.22,0,.1]}],[.18,{kr:[6,0,0],k:[0,-.3,-.12],b:[10,0,0],g:[2,0,0],h:[-16,0,0],R:[-.8,.1,-.6,.84],L:[.8,.1,-.6,.84],yR:0,yL:0,fR:[-.24,0,-.3],fL:[.22,0,.1]}],[.28,{kr:[22,0,0],k:[0,-.1,.28],b:[10,0,0],g:[2,0,0],h:[-28,0,0],Rk:[-.12,.12,1,1.06],Lk:[.12,.12,1,1.06],Rw:[-70,0,0],Lw:[-70,0,0],yR:0,yL:0,fR:[-.2,.02,-.5],Ra:[30,0],fL:[.18,0,.5]},`x`,3],[.44,{kr:[24,0,0],k:[0,-.12,.28],b:[10,0,0],g:[2,0,0],h:[-30,0,0],Rk:[-.12,.08,1,1.02],Lk:[.12,.08,1,1.02],Rw:[-70,0,0],Lw:[-70,0,0],yR:0,yL:0,fR:[-.2,.02,-.5],Ra:[30,0],fL:[.18,0,.5]},`o`],[.68,o4.pehlivan]],{tip:`agir`,ileri:6.5,son:1,iz:`iki`})],yelpaze:[C4(`yelpaze`,.38,.12,[[0,{...U(-80,-4,6),k:[0,-.04,-.02],R:[-.7,.75,-.3,.8],Rw:[-30,0,0]}],[.12,{...U(60,12,-6),k:[0,-.1,.16],Rk:[.45,-.1,.9,1.02],Rw:[40,0,0],Lk:[.6,.2,-.6,.9],...w4},`x`,2.6],[.2,{...U(92,16,-8),k:[0,-.12,.16],Rk:[.9,-.55,.3,1],Rw:[40,0,0],Lk:[.6,.2,-.7,.9],...w4},`o`],[.38,o4.yelpaze]],{tip:`kesik`}),C4(`yelpaze`,.38,.12,[[0,{...U(84,8,-4),k:[0,-.1,.06],Lk:[-.75,.2,.6,.7],Lw:[0,-40,0],Rk:[.6,-.4,.5,.8],...w4}],[.12,{...U(-40,0,4),k:[0,-.06,.16],Lk:[.4,.25,.95,1.04],Lw:[0,20,0],Rk:[-.6,.2,-.6,.9],fR:[-.14,0,-.1],fL:[.14,0,.4]},`x`,2.6],[.21,{...U(-78,-4,6),k:[0,-.05,.14],Lk:[.96,.5,.1,1],Lw:[0,30,0],Rk:[-.6,.2,-.6,.9],fR:[-.14,0,-.1],fL:[.14,0,.4]},`o`],[.38,o4.yelpaze]],{iz:`elSol`,tip:`kesik`}),C4(`yelpaze`,.46,.17,[[0,{...U(-60,14,0),k:[0,-.22,0],t:[0,0,0],R:[-.5,.1,.7,.6],L:[.5,-.2,.7,.6]}],[.17,{t:[0,-250,0],...U(0,4,0),k:[0,.06,.06],R:[-1,.05,.2,1],L:[1,.05,.2,1],fR:[-.1,.16,-.02],fL:[.1,.05,.05],h:[0,-40,0]},`l`,2.2],[.27,{t:[0,-360,0],...U(0,4,0),k:[0,0,.06],R:[-1,.1,-.1,1],L:[1,.1,-.1,1],fR:[-.14,.02,-.1],fL:[.12,0,.1]},`o`],[.46,{t:[0,-360,0]}]],{iz:`iki`,tip:`kesik`,cevre:1}),C4(`yelpaze`,.62,.24,[[0,{kr:[-12,0,0],k:[0,.1,-.06],b:[-10,0,0],g:[-14,0,0],h:[4,0,0],R:[-.5,.95,-.2,.9],L:[.5,.95,-.2,.9],fR:[-.1,.3,-.3],Ra:[50,0],fL:[.1,.42,.05],La:[30,0]}],[.14,{kr:[-16,0,0],k:[0,.3,-.02],b:[-12,0,0],g:[-16,0,0],h:[8,0,0],R:[-.45,.95,-.4,.95],L:[.45,.95,-.4,.95],fR:[-.1,.5,-.3],Ra:[50,0],fL:[.1,.6,.05],La:[30,0]}],[.24,{kr:[30,0,0],k:[0,-.2,.2],b:[20,0,0],g:[16,0,0],h:[-36,0,0],Rk:[.35,-.25,.95,1.02],Lk:[-.35,-.25,.95,1.02],fR:[-.2,0,-.34],Ra:[20,0],fL:[.18,0,.36]},`x`,3],[.38,{kr:[32,0,0],k:[0,-.24,.2],b:[22,0,0],g:[18,0,0],h:[-40,0,0],Rk:[-.7,-.55,-.3,1],Lk:[.7,-.55,-.3,1],fR:[-.2,0,-.34],Ra:[20,0],fL:[.18,0,.36]},`o`],[.62,o4.yelpaze]],{iz:`iki`,tip:`kesik`,ileri:6,son:1})],cekic:[C4(`cekic`,.5,.19,[[0,{...U(-96,4),k:[0,-.1,-.04],Rk:[-.9,.05,-.6,.9],Lk:[-.7,-.1,.2,.7],eR:[0,0,20]}],[.18,{...U(50,12),k:[0,-.14,.14],Rk:[.18,-.04,1,.96],Lk:[.2,-.1,.8,.7],eR:[20,0,-20],...w4},`x`,2.4],[.3,{...U(110,14),k:[0,-.14,.14],Rk:[.95,-.05,.2,.9],Lk:[.7,-.1,-.3,.7],eR:[20,0,-40],...w4},`o`],[.5,o4.cekic]],{tip:`agir`,iz:`esyaSag`}),C4(`cekic`,.5,.18,[[0,{...U(104,10),k:[0,-.14,.05],Rk:[.9,-.1,.1,.8],Lk:[.7,0,-.2,.7],eR:[20,0,-50],...w4}],[.17,{...U(-34,6),k:[0,-.1,.14],Rk:[-.3,.02,1,.98],Lk:[.3,.1,.7,.6],eR:[10,0,30],fR:[-.2,0,-.1],fL:[.18,0,.42]},`x`,2.4],[.3,{...U(-100,0),k:[0,-.08,.1],Rk:[-.95,.2,-.2,.95],Lk:[.4,.1,.4,.6],eR:[10,0,50],fR:[-.2,0,-.1],fL:[.18,0,.42]},`o`],[.5,o4.cekic]],{tip:`agir`,iz:`esyaSag`}),C4(`cekic`,.46,.16,[[0,{...U(-50,10),k:[0,-.2,-.06],Rk:[-.3,-.4,-.5,.6],Lk:[.1,-.1,.5,.5],eR:[110,0,0]}],[.15,{...U(56,10),k:[0,-.12,.24],Rk:[.05,.1,1,1.04],Lk:[.1,0,.7,.6],eR:[100,0,0],...w4},`x`,2.8],[.25,{...U(60,10),k:[0,-.13,.24],Rk:[.05,.08,1,1],Lk:[.1,0,.7,.6],eR:[100,0,0],...w4},`o`],[.46,o4.cekic]],{tip:`agir`,iz:`esyaSag`}),C4(`cekic`,.8,.34,[[0,{...U(-20,-6),k:[0,-.16,-.04],Rk:[-.3,.5,-.6,.7],Lk:[.2,.5,.1,.6],eR:[-30,0,0]}],[.2,{kr:[-20,-6,0],b:[-16,0,0],g:[-18,0,0],h:[16,0,0],k:[0,.2,0],Rk:[-.08,.95,-.5,.96],Lk:[.08,.95,-.4,.9],eR:[-60,0,0],fR:[-.14,.26,-.2],Ra:[40,0],fL:[.13,.36,.12],La:[20,0]}],[.33,{kr:[38,0,0],b:[28,0,0],g:[18,0,0],h:[-44,0,0],k:[0,-.32,.22],Rk:[-.06,-.35,1,1],Lk:[.1,-.35,.95,.92],eR:[22,0,0],fR:[-.24,0,-.34],Ra:[24,0],fL:[.2,0,.3]},`x`,3],[.54,{kr:[38,0,0],b:[28,0,0],g:[18,0,0],h:[-40,0,0],k:[0,-.33,.22],Rk:[-.06,-.38,1,.98],Lk:[.1,-.38,.95,.92],eR:[22,0,0],fR:[-.24,0,-.34],Ra:[24,0],fL:[.2,0,.3]},`o`],[.8,o4.cekic]],{tip:`agir`,iz:`esyaSag`,son:1,yer:1})],tekme:[C4(`tekme`,.42,.15,[[0,{...U(-40,6),k:[0,-.08,0],fR:[-.2,.1,-.4],Ra:[40,0]}],[.14,{kr:[-6,74,14],b:[-4,8,6],g:[6,-20,4],h:[0,-50,-14],k:[0,.03,.06],R:[-.7,-.4,-.5,.9],L:[.4,.1,.8,.6],fR:[.12,.74,.82],Ra:[20,60],fL:[.03,0,-.06],La:[0,60]},`x`,2.8],[.24,{kr:[-6,100,12],b:[-4,10,6],g:[6,-26,4],h:[0,-64,-14],k:[0,.02,.06],R:[-.7,-.4,-.5,.9],L:[.4,.1,.8,.6],fR:[.55,.66,.5],Ra:[20,80],fL:[.03,0,-.06],La:[0,70]},`o`],[.42,o4.tekme]],{iz:`ayakSag`,tip:`tekme`}),C4(`tekme`,.46,.18,[[0,{...U(50,8),k:[0,-.12,.04],t:[0,0,0]}],[.09,{t:[0,170,0],...U(30,14),k:[0,-.04,.04],fL:[.1,.36,.1],La:[10,0],fR:[-.04,0,.02],R:[-.6,-.3,.5,.6],L:[.6,-.3,.5,.6]},`l`,2],[.18,{t:[0,330,0],kr:[4,0,-30],b:[2,0,-10],g:[4,0,-6],h:[0,40,20],k:[0,.02,.06],R:[-.8,.1,.1,.8],L:[.7,.1,.5,.7],fL:[.42,.92,.66],La:[20,0],fR:[-.05,0,-.06]},`l`,2.6],[.28,{t:[0,400,0],kr:[4,0,-24],b:[2,0,-10],g:[4,0,-6],h:[0,20,16],k:[0,0,.06],R:[-.8,.1,.1,.8],L:[.7,.1,.5,.7],fL:[.3,.66,.6],La:[20,0],fR:[-.05,0,-.06]},`o`],[.46,{t:[0,360,0]}]],{iz:`ayakSol`,tip:`tekme`}),C4(`tekme`,.48,.2,[[0,{...U(-20,4),k:[0,-.14,0],fR:[-.14,.1,-.3]}],[.11,{kr:[-22,0,0],b:[-6,0,0],g:[10,0,0],h:[10,0,0],k:[0,.08,0],R:[-.8,.2,-.2,.9],L:[.8,.2,-.2,.9],fR:[-.06,1.42,.5],Ra:[-40,0],fL:[.06,.06,-.04],La:[20,0]},`s`,2],[.2,{kr:[16,0,0],b:[14,0,0],g:[10,0,0],h:[-24,0,0],k:[0,-.1,.14],R:[-.8,.3,-.4,.9],L:[.8,.3,-.4,.9],fR:[-.05,.3,.8],Ra:[-10,0],fL:[.08,0,-.2],La:[20,0]},`x`,3],[.48,o4.tekme]],{iz:`ayakSag`,tip:`tekme`}),C4(`tekme`,.7,.26,[[0,{...U(-30,16),k:[0,-.3,0],R:[-.6,-.5,-.4,.8],L:[.6,-.5,-.4,.8]}],[.14,{t:[0,200,0],kr:[10,0,20],k:[0,.3,.02],R:[-.5,.1,.6,.5],L:[.5,.1,.6,.5],fR:[-.2,.6,.3],fL:[.1,.5,-.1],h:[0,40,0]},`l`,2],[.26,{t:[0,480,0],kr:[4,0,50],b:[2,0,8],g:[2,0,4],h:[0,30,-30],k:[0,.42,.06],R:[-.9,.3,0,.9],L:[.9,.3,0,.9],fR:[-.56,1.12,.66],Ra:[30,0],fL:[.2,.5,0],La:[50,0]},`l`,2.4],[.4,{t:[0,720,0],kr:[4,0,26],b:[2,0,8],g:[2,0,4],h:[0,0,-16],k:[0,.1,.06],R:[-.9,.4,0,.9],L:[.9,.4,0,.9],fR:[-.3,.5,.5],Ra:[30,0],fL:[.12,.06,-.1]},`o`],[.7,{t:[0,720,0]}]],{iz:`ayakSag`,tip:`tekme`,son:1,ileri:6.5})],davul:[C4(`davul`,.42,.14,[[0,{kr:[-10,-20,0],b:[-8,-6,0],g:[-6,-16,0],h:[6,34,0],k:[0,-.02,-.04],R:[-.55,.9,-.2,.86],eR:[-80,0,0]}],[.13,{kr:[14,22,0],b:[12,6,0],g:[10,12,0],h:[-20,-34,0],k:[0,-.12,.14],Rk:[.05,-.05,1,1.02],eR:[30,0,0],...w4},`x`,2.8],[.42,o4.davul]],{iz:`esyaSag`,tip:`davul`}),C4(`davul`,.42,.14,[[0,{kr:[0,34,0],b:[2,10,0],g:[0,20,0],h:[0,-52,0],k:[0,-.08,0],Lk:[.96,.3,-.3,.96],eL:[0,0,-40]}],[.13,{kr:[8,-30,0],b:[4,-10,0],g:[4,-16,0],h:[-10,46,0],k:[0,-.1,.14],Lk:[-.25,.1,.95,1.02],eL:[20,0,20],...T4},`x`,2.8],[.22,{kr:[8,-40,0],b:[4,-14,0],g:[4,-20,0],h:[-10,58,0],k:[0,-.1,.14],Lk:[-.9,0,.4,1],eL:[20,0,40],...T4},`o`],[.42,o4.davul]],{iz:`esyaSol`,tip:`davul`}),C4(`davul`,.5,.2,[[0,{kr:[14,0,0],b:[14,0,0],g:[8,0,0],h:[-28,0,0],k:[0,-.2,-.16],R:[-.8,.1,-.4,.9],L:[.8,.1,-.4,.9]}],[.19,{kr:[-20,0,0],b:[-18,0,0],g:[-10,0,0],h:[16,0,0],k:[0,-.06,.34],R:[-.95,.3,-.4,1],L:[.95,.3,-.4,1],fR:[-.24,.04,-.2],Ra:[30,0],fL:[.24,0,.34]},`x`,2.8],[.3,{kr:[-22,0,0],b:[-20,0,0],g:[-10,0,0],h:[18,0,0],k:[0,-.06,.34],R:[-.95,.3,-.4,1],L:[.95,.3,-.4,1],fR:[-.24,.04,-.2],Ra:[30,0],fL:[.24,0,.34]},`o`],[.5,o4.davul]],{iz:0,tip:`davul`,ileri:7}),C4(`davul`,.7,.28,[[0,{kr:[-6,0,0],k:[0,-.16,0],R:[-.6,.4,.3,.7],L:[.6,.4,.3,.7]}],[.16,{kr:[-16,0,0],b:[-16,0,0],g:[-14,0,0],h:[10,0,0],k:[0,.18,-.02],R:[-.45,.95,-.3,1],L:[.45,.95,-.3,1],eR:[-90,0,0],eL:[-90,0,0],fR:[-.2,.3,-.1],fL:[.2,.36,.06]}],[.27,{kr:[30,0,0],b:[22,0,0],g:[16,0,0],h:[-40,0,0],k:[0,-.26,.16],Rk:[-.2,-.25,.95,1.02],Lk:[.2,-.25,.95,1.02],eR:[30,0,0],eL:[30,0,0],fR:[-.28,0,-.24],fL:[.26,0,.26]},`x`,3],[.42,{kr:[30,0,0],b:[22,0,0],g:[16,0,0],h:[-36,0,0],k:[0,-.26,.16],Rk:[-.2,-.25,.95,1],Lk:[.2,-.25,.95,1],eR:[30,0,0],eL:[30,0,0],fR:[-.28,0,-.24],fL:[.26,0,.26]},`o`],[.7,o4.davul]],{iz:`iki`,tip:`davul`,son:1,yer:1})],eldiven:[C4(`eldiven`,.36,.11,[[0,{...U(20,6),Lk:[.3,0,.3,.5]}],[.1,{...U(-50,8),k:[0,-.08,.12],Lk:[-.05,.06,1,1.05],Rk:[-.5,-.2,-.2,.6],...T4},`x`,2.8],[.36,o4.eldiven]],{iz:`elSol`}),C4(`eldiven`,.5,.19,[[0,{...U(-90,6,6),k:[0,-.12,-.06],Rk:[-.95,0,-.5,.95],Lk:[.2,.1,.9,.7]}],[.18,{...U(60,10,-6),k:[0,-.12,.16],Rk:[.3,.06,.95,.95],Re:70,Lk:[.6,0,-.3,.6],...w4},`x`,2.5],[.3,{...U(108,10,-8),k:[0,-.12,.16],Rk:[.96,.04,.2,.9],Re:70,Lk:[.6,0,-.3,.6],...w4},`o`],[.5,o4.eldiven]],{tip:`agir`,iz:`esyaSag`}),C4(`eldiven`,.4,.14,[[0,{...U(50,24,-8),k:[0,-.28,.04],Lk:[.4,-.85,.1,.7]}],[.13,{...U(-46,-10,6),k:[0,.06,.14],Lk:[0,.85,.6,.86],Le:-40,Rk:[-.5,-.4,0,.7],fL:[.13,.1,-.2],La:[50,0],fR:[-.12,0,.28]},`x`,2.8],[.4,o4.eldiven]],{iz:`elSol`}),C4(`eldiven`,.74,.3,[[0,{...U(-60,8),k:[0,-.16,-.08],Rk:[-.4,-.1,-.8,.7],Lk:[.1,.05,1,.9],eRb:1}],[.2,{...U(-88,10),k:[0,-.2,-.14],Rk:[-.35,-.05,-.95,.8],Lk:[.05,.08,1,1],eRb:1.12}],[.29,{...U(70,14),k:[0,-.14,.26],Rk:[.02,.06,1,1.06],Lk:[.5,-.1,-.4,.6],eRb:1.5,...w4},`x`,3],[.42,{...U(76,14),k:[0,-.14,.26],Rk:[.02,.04,1,1.02],Lk:[.5,-.1,-.4,.6],eRb:1.35,...w4},`o`],[.74,o4.eldiven]],{tip:`agir`,iz:`esyaSag`,son:1,ileri:7,yay:1})],kukla:[C4(`kukla`,.4,.14,[[0,{...U(-46,-6,6),Rk:[-.5,.7,.1,.7],eR:[-40,0,0]}],[.13,{...U(36,8,-4),k:[0,-.04,.1],Rk:[.1,.05,1,1.02],eR:[50,0,0],Lk:[.7,.3,-.5,.9],fR:[-.1,.02,-.3],Ra:[30,0],fL:[.08,0,.28]},`x`,2.6],[.4,o4.kukla]],{iz:`esyaSag`,tip:`golge`}),C4(`kukla`,.4,.14,[[0,{...U(46,-6,-6),Lk:[.6,.6,-.1,.8],eL:[-40,0,0]}],[.13,{...U(-40,8,4),k:[0,-.04,.1],Lk:[-.1,.1,1,1.02],eL:[50,0,0],Rk:[-.7,.3,-.5,.9],fL:[.1,.02,-.26],La:[30,0],fR:[-.08,0,.28]},`x`,2.6],[.4,o4.kukla]],{iz:`esyaSol`,tip:`golge`}),C4(`kukla`,.46,.18,[[0,{...U(0,14),k:[0,-.14,-.04],Rk:[.4,-.4,.8,.6],Lk:[-.4,-.4,.8,.6]}],[.17,{...U(0,-10),k:[0,.05,.08],Rk:[-.8,.6,.5,1],Lk:[.8,.6,.5,1],eR:[20,0,30],eL:[20,0,-30],fR:[-.08,.03,-.2],Ra:[30,0],fL:[.08,0,.16]},`x`,2.6],[.46,o4.kukla]],{iz:`iki`,tip:`golge`}),C4(`kukla`,.7,.28,[[0,{kr:[-10,-10,0],b:[-8,0,0],g:[-10,0,0],h:[6,10,0],k:[0,.03,-.04],Rk:[-.6,.9,-.1,.95],Lk:[.6,.9,-.1,.95]}],[.17,{kr:[-14,-10,0],b:[-10,0,0],g:[-12,0,0],h:[10,10,0],k:[0,.06,-.06],Rk:[-.5,.95,-.3,1],Lk:[.5,.95,-.3,1]}],[.27,{kr:[34,0,0],b:[18,0,0],g:[12,0,0],h:[-14,0,0],k:[0,-.12,.16],Rk:[-.35,-.2,.95,1.04],Lk:[.35,-.2,.95,1.04],eR:[50,0,0],eL:[50,0,0],fR:[-.1,.02,-.34],Ra:[34,0],fL:[.1,0,.3]},`x`,2.8],[.44,{kr:[36,0,0],b:[18,0,0],g:[12,0,0],h:[-14,0,0],k:[0,-.13,.16],Rk:[-.6,-.3,.8,1],Lk:[.6,-.3,.8,1],eR:[50,0,0],eL:[50,0,0],fR:[-.1,.02,-.34],Ra:[34,0],fL:[.1,0,.3]},`o`],[.7,o4.kukla]],{iz:`iki`,tip:`golge`,son:1})],kum:[C4(`kum`,.38,.13,[[0,{...U(-60,6),Rk:[-.4,-.2,-.4,.5],yR:0}],[.12,{...U(60,8),k:[0,-.1,.16],Rk:[.05,.1,1,1.03],Rw:[-70,0,0],Lk:[.4,-.2,0,.5],yR:0,...w4},`x`,2.7],[.38,o4.kum]],{tip:`kum`}),C4(`kum`,.38,.13,[[0,{...U(66,8),Lk:[.6,-.1,-.3,.5],...w4}],[.12,{...U(-60,8),k:[0,-.1,.18],Lk:[-.05,.1,1,1.03],Lw:[-70,0,0],Rk:[-.4,-.2,0,.5],...T4},`x`,2.7],[.38,o4.kum]],{iz:`elSol`,tip:`kum`}),C4(`kum`,.5,.2,[[0,{...U(-40,26),k:[0,-.44,0],fR:[-.3,0,-.3],fL:[.16,0,.1],R:[-.6,-.8,0,.9],yR:0}],[.2,{t:[0,250,0],kr:[26,0,18],k:[0,-.5,.02],b:[10,0,0],g:[6,0,0],h:[-20,30,0],R:[-.6,-.8,.1,.95],L:[.8,.3,0,.9],fR:[-.5,.03,.7],Ra:[0,0],fL:[.05,0,-.05]},`l`,2.4],[.3,{t:[0,360,0],kr:[26,0,8],k:[0,-.4,.02],R:[-.6,-.8,.1,.95],L:[.8,.3,0,.9],fR:[-.3,.02,.5],fL:[.05,0,-.05]},`o`],[.5,{t:[0,360,0]}]],{iz:`ayakSag`,tip:`kum`,cevre:1}),C4(`kum`,.68,.28,[[0,{...U(-40,6),k:[0,-.2,-.06],Rk:[-.5,.1,-.4,.6],Lk:[-.2,.3,.3,.5]}],[.17,{...U(-60,8),k:[0,-.26,-.12],Rk:[-.5,0,-.6,.6],Lk:[-.4,.1,-.1,.5]}],[.27,{...U(10,14),k:[0,-.14,.28],Rk:[-.05,-.08,1,1.05],Lk:[.05,.16,1,1.05],Rw:[-70,0,0],Lw:[-70,0,0],...w4},`x`,3],[.42,{...U(12,14),k:[0,-.15,.28],Rk:[-.05,-.1,1,1],Lk:[.05,.14,1,1],Rw:[-70,0,0],Lw:[-70,0,0],...w4},`o`],[.68,o4.kum]],{iz:`iki`,tip:`kum`,son:1,ileri:6.5})],asa:[C4(`asa`,.42,.15,[[0,{...U(-80,2,4),Rk:[-.9,.5,-.3,.95],eR:[-20,0,30],Lk:[-.4,.1,.6,.6]}],[.14,{...U(56,10,-4),k:[0,-.08,.14],Rk:[.3,-.05,.95,1],eR:[20,0,-30],Lk:[.6,.1,.2,.6],...w4},`x`,2.6],[.25,{...U(90,12,-4),k:[0,-.09,.14],Rk:[.95,-.25,.2,1],eR:[20,0,-50],Lk:[.7,.2,-.3,.7],...w4},`o`],[.42,o4.asa]],{iz:`esyaSag`,tip:`yildiz`}),C4(`asa`,.42,.15,[[0,{...U(84,8,-4),Rk:[.8,.2,.2,.8],eR:[20,0,-60],...w4}],[.14,{...U(-40,0,4),k:[0,-.06,.14],Rk:[-.3,.2,.95,1.02],eR:[10,0,40],Lk:[.6,.2,-.3,.8],fR:[-.13,0,-.1],fL:[.12,0,.38]},`x`,2.6],[.25,{...U(-80,-6,6),k:[0,-.05,.12],Rk:[-.95,.5,.1,1.02],eR:[10,0,60],Lk:[.6,.2,-.3,.8],fR:[-.13,0,-.1],fL:[.12,0,.38]},`o`],[.42,o4.asa]],{iz:`esyaSag`,tip:`yildiz`}),C4(`asa`,.48,.18,[[0,{...U(-40,4),k:[0,-.12,-.04],Rk:[-.3,.1,-.4,.5],eR:[80,0,0],t:[0,0,0]}],[.17,{...U(50,8),k:[0,-.06,.2],t:[0,360,0],Rk:[0,.1,1,1.05],eR:[90,0,0],Lk:[.7,.3,-.6,1],...w4},`l`,2.4],[.48,{t:[0,360,0]}]],{iz:`esyaSag`,tip:`yildiz`}),C4(`asa`,.74,.31,[[0,{...U(-10,6),k:[0,-.2,0],Rk:[-.4,.2,.3,.6]}],[.19,{kr:[-16,0,0],b:[-12,0,0],g:[-14,0,0],h:[12,0,0],k:[0,.34,0],Rk:[-.1,1,-.2,1],Lk:[.2,.9,-.1,.9],eR:[-60,0,0],fR:[-.1,.5,-.3],Ra:[50,0],fL:[.1,.64,0],La:[30,0]}],[.3,{kr:[32,0,0],b:[22,0,0],g:[14,0,0],h:[-36,0,0],k:[0,-.26,.18],Rk:[-.04,-.15,1,1.02],Lk:[.12,-.1,.9,.8],eR:[30,0,0],fR:[-.16,0,-.34],Ra:[30,0],fL:[.15,0,.3]},`x`,3],[.48,{kr:[32,0,0],b:[22,0,0],g:[14,0,0],h:[-34,0,0],k:[0,-.27,.18],Rk:[-.04,-.18,1,1],Lk:[.12,-.12,.9,.8],eR:[30,0,0],fR:[-.16,0,-.34],Ra:[30,0],fL:[.15,0,.3]},`o`],[.74,o4.asa]],{iz:`esyaSag`,tip:`yildiz`,son:1,yer:1})]};E4.capa=[C4(`capa`,.5,.19,[[0,{...U(-86,0,6),Rk:[-.7,.7,-.4,.9],eR:[-20,0,10],Lk:[.2,-.1,.9,.8]}],[.18,{...U(50,16,-4),k:[0,-.14,.14],Rk:[.2,-.15,1,1],eR:[20,0,-10],Lk:[.6,.2,-.3,.7],...w4},`x`,2.4],[.3,{...U(100,20,-6),k:[0,-.16,.14],Rk:[.85,-.5,.3,.95],eR:[20,0,-30],Lk:[.6,.2,-.5,.8],...w4},`o`],[.5,o4.capa]],{tip:`agir`,iz:`esyaSag`}),C4(`capa`,.5,.18,[[0,{...U(100,14),Rk:[.8,-.4,.2,.85],eR:[20,0,-40],...w4}],[.17,{...U(-36,-4),k:[0,-.06,.14],Rk:[-.2,.3,1,1],eR:[0,0,20],Lk:[.7,0,-.3,.8],fR:[-.18,0,-.1],fL:[.16,0,.4]},`x`,2.4],[.3,{...U(-90,-10),k:[0,-.04,.1],Rk:[-.8,.8,0,1],eR:[-10,0,30],Lk:[.7,0,-.3,.8],fR:[-.18,0,-.1],fL:[.16,0,.4]},`o`],[.5,o4.capa]],{tip:`agir`,iz:`esyaSag`}),C4(`capa`,.42,.15,[[0,{...U(-20,-8),k:[0,-.08,-.08],fR:[-.14,.06,-.3]}],[.14,{kr:[-16,30,0],b:[4,6,0],g:[10,0,0],h:[0,-30,0],k:[0,.05,.18],Rk:[-.8,.2,-.3,.8],Lk:[.3,.3,.8,.7],fR:[-.04,.72,.56],Ra:[30,0],fL:[.08,.02,-.14],La:[20,0]},`x`,2.8],[.42,o4.capa]],{tip:`tekme`,iz:`ayakSag`}),C4(`capa`,.82,.34,[[0,{...U(-70,8),k:[0,-.16,0],Rk:[-.9,0,-.5,1],eR:[0,0,60],t:[0,0,0]}],[.34,{t:[0,360,0],...U(20,14,-8),k:[0,-.16,.08],R:[-.9,.05,.5,1.05],eR:[0,0,70],Lk:[.8,.2,.1,.9],fR:[-.24,0,.1],fL:[.22,0,-.05]},`l`,2.2],[.52,{t:[0,540,0],...U(30,16,-8),k:[0,-.18,.08],R:[-.9,0,.5,1.05],eR:[0,0,70],L:[.8,.2,.1,.9],fR:[-.24,0,.1],fL:[.22,0,-.05]},`o`],[.82,{t:[0,720,0]}]],{tip:`agir`,iz:`esyaSag`,son:1,cevre:1})];var e3={},t3=26,n3=B(),r3=B(),i3=B();new hn,new xr;var a3=class{constructor(e,t,n,r={}){this.oy=e,this.id=t,this.p=B(r.x||0,0,r.z||0),this.p.y=r.y??e.dunya.yer(this.p.x,this.p.z),this.v=B(),this.yon=r.yon||0,this.hy=this.yon,this.takim=r.takim||t,this.uzak=!!r.uzak,this.bot=r.bot,this.isim=r.isim||e3[n]?.isim||n,this.olc=r.olc||1,this.gd={mx:0,mz:0},this.cd=[0,0,0,0],this.koz=0,this.st=`serbest`,this.stT=0,this.fz=Math.random(),this.yer=!0,this.w=0,this.kz=1,this.hazir=0,this.dk=0,this.dtt=0,this.iz=[],this.sonv=-9,this.kim=0,this.guc=r.guc||1,this.kis(n,r)}kis(e,t={}){this.ad=e;let n=this.k=e3[e];this.tz=n.tz,this.tam=t.can||n.can,this.can=this.tam,this.dur=o4[this.tz],this.kos=l4[this.tz],this.seri=E4[this.tz],this.cd.fill(0),this.birak(),this.kl=0,this.st=`serbest`,this.kozA=0,this.y=0,this.gec_=[],this.esya=0;let r=this.no=(this.no||0)+1;this.hazir=0;let i=this.oy.guc,a=n.model||e;w2(a+(i>1||i&&this===this.oy.ben?``:`_d`),this.oy.kok).then(e=>{if(this.no!==r||this.gitti)return;this.m?.sil();let t=this.m=new T2(a,e,{cizgi:i?1:.8});if(this.is=t.is,t.is.cak(this.dur),this.oy.sahne.add(t.g),this.tonA&&(t.u.ton.value.set(this.tonA),t.u.tonK.value=.4),this.hazir=1,this.iz.length)for(let e of this.iz)e.renk(n.renk[0],n.renk[1]);else for(let e=0;e<4;e++)this.iz.push(this.oy.fx.iz({r1:n.renk[0],r2:n.renk[1]}));this.canla(0,0)}).catch(n=>{console.warn(`gövde`,a,n.message),setTimeout(()=>this.no===r&&!this.gitti&&this.kis(e,t),2500)})}sil(){this.gitti=1,this.birak(),this.tutan&&this.tutan.birak(),this.m?.sil();for(let e of this.iz)this.oy.fx.izSil(e);this.iz=[],this.aur&&=0}get canli(){return this.st!==`olu`}ileri(e=n3){return e.set(Math.sin(this.yon),0,Math.cos(this.yon))}on(e=1,t=1,n=B()){return n.set(this.p.x+Math.sin(this.yon)*e,this.p.y+t,this.p.z+Math.cos(this.yon)*e)}gogus(e=B()){return this.is?e.copy(this.is.P[2]):e.set(this.p.x,this.p.y+1.2,this.p.z)}el(e=`elSag`,t=B()){return this.is?t.copy(this.is.P[n2[e]]):this.on(.6,1.2,t)}bak(e){this.hy=this.yon=Math.atan2(e.x-this.p.x,e.z-this.p.z)}oyna(e,t={}){this.kl=e,this.kt=t.t||0,this.kh=t.hiz||1}gec(e,t=0){this.st=e,this.stT=t}ifade(e,t=.4){this.ifN=y2[e],this.ifT=t}get dolu(){return this.st!==`serbest`}hedefBul(e=14,t=1.2){let n=null,r=1e9,i=this.oy.bakis&&this===this.oy.ben?this.oy.bakis:this.yon;for(let a of this.oy.dl){if(a===this||!a.canli||a.takim===this.takim||a.gizli||a.dmz>2)continue;let o=a.p.x-this.p.x,s=a.p.z-this.p.z,c=Math.hypot(o,s);if(c>e||Math.abs(a.p.y-this.p.y)>7)continue;let l=Math.abs(C0(i,Math.atan2(o,s)));if(l>t&&c>2.6)continue;let u=c*(1+l*1.1)+(a===this.kilit?-4:0);u<r&&(r=u,n=a)}return n}saldir(){let e=this.seri;if(this.st===`vurus`){this.stT>this.vk.v+.05&&(this.sira=1);return}if(this.dolu)return;this.oy.t-this.sonv>.75&&(this.kn=0);let t=this.kn,n=e[t];this.vuruBasla(t,n)}vuruBasla(e,t,n){this.vk=t,this.vn=e,this.vt=0,this.sira=0,this.gec(`vurus`);let r=n?null:this.hedefBul(5.5,1.5);if(n||(r?this.bak(r.p):(this.gd.mx||this.gd.mz)&&(this.yon=this.hy=Math.atan2(this.gd.mx,this.gd.mz))),this.vh=r,this.oyna(t.k,{hiz:1.06*(this.kozA?1.12:1)}),!n){let e=r?Math.hypot(r.p.x-this.p.x,r.p.z-this.p.z):9;this.vileri=r?V((e-1.35)/Math.max(.1,t.v),0,15):t.ileri,r&&!this.yer&&(this.v.y=V((r.p.y-this.p.y)*5,-4,6))}this.hava4=!this.yer,this.oy.ses(`sav`,this.p,t.son?.8:1.05,t.tip),e===0&&this.ifade(`kizgin`,1.2),t.son&&this.ifade(`bagir`,.5),n||this.oy.bildir(this,[`v`,e,+this.yon.toFixed(2)])}vurAni(){let e=this.vk,t=this.vn,n=e.son,r=this.oy,i=e.tip,a=n&&this.gd.zipla&&this.yer,o=n&&!this.yer&&this.hava4||n&&!this.yer&&this.p.y-r.dunya.yer(this.p.x,this.p.z,this.p.y)>.8,s=(e.cevre?2.6:1.75)*(this.k.erim||1)*this.olc,c=e.cevre?.2:1.35*(this.k.erim||1)*this.olc;if(this.ileri().clone(),this.vurSes(e),e.yer){let e=this.on(1.7,0);r.fx.toprak(e,9,.6,5),this.yer&&r.fx.catlak(e,1.7,3),r.fx.halka(e,2.3,this.k.renk[0],this.k.renk[1],.3)}this.vh&&!this.uzak&&this.vh.canli&&(Math.hypot(this.vh.p.x-this.p.x,this.vh.p.z-this.p.z),s+c+.5),this.alan(this.on(c,1),s,{h:[3.2,3.2,3.6,5.6][t],it:n?a?2:o?4:15:2.6,yu:n?a?14:o?-24:6.5:this.yer?0:2.5,ss:.46,savur:+!!n,cak:o,don:n?.13:.055+t*.012,tip:i,yan:t%2?`sol`:`sag`,g:n?1.5:.55+t*.16,kisa:1,dy:2.1}).length&&(n&&(r.fx.sars(.55,this.p),this===r.ben&&r.cizgi(.22)),!this.yer&&!this.uzak&&(this.v.y=Math.max(this.v.y,3.4)),a&&(this.v.y=12.4,this.yer=!1,this.kn=0))}vurSes(){}yetenek(e,t){let n=e===4?this.k.son:this.k.yet[e];if(n){if(!t){if(this.st!==`serbest`&&!(this.st===`vurus`&&this.stT>this.vk.v)||e<4&&this.cd[e]>0)return;e<4&&(this.cd[e]=n.cd*(this.kozA?.55:1)*(this.bot?1.5:1)),this.hdf=this.hedefBul(n.men||16,1.4),this.hdf&&!n.bakma?this.bak(this.hdf.p):!this.hdf&&this===this.oy.ben&&(this.yon=this.hy=this.oy.bakis),this.oy.bildir(this,[`y`,e,+this.yon.toFixed(2),this.hdf?.id||0])}this.y=n,this.yi=e,this.yt=0,this.yo=0,this.gec(`yetenek`),this.yv={},this.hv=0,this.oyna(n.klip,{hiz:1}),this.ifade(e===4?`koz`:`bagir`,n.sure*.8),(this===this.oy.ben||this.oy.goster?.(this))&&this.oy.yazi(this,n.ad),n.gir?.(this,this.oy.fx)}}hp(e=8,t=0){let n=this.hdf;if(n&&n.canli)return n.p.clone().setY(n.p.y+t);let r=this.on(e,0);return r.y=this.oy.dunya.yer(r.x,r.z,this.p.y+3)+t,r}alanBul(e,t){if(this.uzak)return null;let n=this.on(e,0),r=null,i=1e9;for(let e of this.oy.dl){if(e===this||e.takim===this.takim||!e.canli||e.dmz>0||e.st===`tut`)continue;let a=Math.hypot(e.p.x-n.x,e.p.z-n.z);a<t+.3*e.olc&&Math.abs(e.p.y-this.p.y)<2.2&&a<i&&(i=a,r=e)}return r}hiz(e,t){let n=this.ileri();this.v.x=n.x*e,this.v.z=n.z*e,t!==void 0&&(this.v.y=t,t>0&&(this.yer=!1))}yetBit(){this.y?.bit?.(this,this.oy.fx),this.birak(),this.y=0,this.hv=0,this.gorun(1),this.st===`yetenek`&&this.gec(`serbest`),this.kl=0}gorun(e){this.m&&(this.m.u.saydam.value=e),this.gizli=e<.3}alan(e,t,n={}){let r=this.oy.dunya.vur(e,t*.9,(n.h||1)>5?3:1);for(let t of r)this.oy.fx.kirik(t),this.oy.ses(t.tip===`kaya`||t.tip===`sutun`?`tas`:t.tip===`testi`?`cam`:`tahta`,e,1);let i=[];if(this.uzak)return i;for(let r of this.oy.dl){if(r===this||r.takim===this.takim||!r.canli||n.haric?.has(r))continue;let a=r.p.x-e.x,o=r.p.z-e.z,s=Math.hypot(a,o),c=r.p.y+.9*r.olc-e.y;if(s>t+.35*r.olc||Math.abs(c)>(n.dy??2.4)+.5*r.olc||r.dmz>0)continue;let l=n.merkez?r3.set(a,0,o).normalize():this.ileri(r3);n.cek&&l.set(-a,0,-o).normalize(),r.al(this,{...n,fx:+l.x.toFixed(2),fz:+l.z.toFixed(2)}),n.haric?.add(r),i.push(r)}return i.length&&n.kisa&&(this.dk=Math.max(this.dk,n.don??.06)),i}tek(e,t){if(this.uzak||!e||!e.canli)return;let n=this.ileri(r3);e.al(this,{...t,fx:+n.x.toFixed(2),fz:+n.z.toFixed(2)})}tut(e,t,n){return this.uzak||!e||!e.canli||e.dmz>0?!1:(this.oy.tut(this,e,t,n),!0)}tutla(e,t,n){e.y&&e.yetBit(),this.tt=e,e.tutan=this,e.tb=t,e.tbt=n,e.gec(`tut`),e.kl=0,e.ifade(`aci`,n)}birak(){let e=this.tt;e&&(this.tt=0,e.tutan=0,e.st===`tut`&&(e.gec(`savrul`),e.v.set(0,0,0),e.ss=0))}al(e,t){let n=this.oy;if(this.korun)return;if(this.uzak){let r=this.st===`blok`&&!t.kir&&Math.abs(C0(this.yon,Math.atan2(-t.fx,-t.fz)))<1.5,i=t.h*(e?.guc??1)*(e?.kozA?1.3:1);if(n.vurGonder(e,this,t,r),r){this.blk=.12;let r=this.on(.55,1.3);n.fx.patlak(r,.5,0xe8f4ff,7317728,.14,8),n.fx.kiv(r,5,0xcfe6ff,9),n.ses(`blok`,this.p,1),n.hasarYaz(this,i*(t.kisa?.08:.25),1,e);return}n.hasarYaz(this,i,0,e),this.gorsel(e,t),t.savur&&this.st!==`olu`&&(this.tutan&&this.tutan.birak(),this.y&&this.yetBit(),this.gec(`savrul`),this.kl=0,this.sd=Math.random()*9,this.zp=0,this.cakil=t.cak);return}if(this.dmz>0||!this.canli)return;let r=t.h*(e?.guc??1)*(e?.kozA?1.3:1),i=Math.abs(C0(this.yon,Math.atan2(-t.fx,-t.fz)))<1.5;if(this.st===`blok`&&i&&!t.kir){r*=t.kisa?.08:.25,this.can=Math.max(1,this.can-r),this.blk=.12,this.v.x+=t.fx*(t.savur?8:3),this.v.z+=t.fz*(t.savur?8:3),this.bc=(this.bc||0)+(t.savur?2.4:1);let i=this.on(.55,1.3);n.fx.patlak(i,.5,0xe8f4ff,7317728,.14,8),n.fx.kiv(i,5,0xcfe6ff,9),n.ses(`blok`,this.p,1),this.bc>7&&(this.bc=0,this.gec(`hasar`,0),this.ss=1.1,this.oyna(_4.yukari,{hiz:.5}),n.fx.patlak(i,1.4,0xffffff,4886752,.3,14),n.ses(`kir`,this.p,1)),n.hasarYaz(this,r,1,e)}else this.can-=r,this.koz=Math.min(100,this.koz+r*.55),e&&(e.koz=Math.min(100,e.koz+r*(e.kozA?0:1.05)),this.sonVur=e,this.sonVurT=n.t),n.hasarYaz(this,r,0,e),this.gorsel(e,t),this.y&&this.yetBit(),t.dondur&&(this.dondu=t.dondur),t.agir&&(this.agr=t.agir),this.can<=0?(this.can=0,this.olum(e,t)):this.dev&&!t.kir&&(this.dv=(this.dv||0)+r)<this.dev?(this.oyna(_4.karin,{t:.1}),this.kl=(this.st,this.kl)):(this.dv=0,(this.st!==`tut`||t.savur)&&(t.savur?this.savrul(t):(this.tutan&&this.tutan.birak(),this.gec(`hasar`),this.ss=t.ss||.4,this.v.x=t.fx*(t.it||0),this.v.z=t.fz*(t.it||0),t.yu&&(this.v.y=t.yu,t.yu>0&&(this.yer=!1)),this.hy=this.yon=Math.atan2(-t.fx,-t.fz))))}savrul(e){this.tutan&&this.tutan.birak(),this.gec(`savrul`),this.kl=0;let t=1/Math.sqrt(this.olc);this.v.set(e.fx*(e.it||0)*t,(e.yu||5)*t,e.fz*(e.it||0)*t),this.yer=!1,this.zp=0,this.cakil=e.cak,this.sd=Math.random()*9,Math.hypot(e.fx,e.fz)>.1&&(this.hy=this.yon=Math.atan2(-e.fx,-e.fz))}gorsel(e,t){let n=this.gogus(B());e&&(i3.copy(e.p).sub(this.p).setY(0).normalize().multiplyScalar(.32),n.add(i3)),n.y+=H(-.1,.25);let r=t.g??V(t.h/9,.5,2);this.oy.fx.vurus(n,t.tip||`yumruk`,r,r3.set(t.fx,.15,t.fz)),this.oy.ses(`vur`,this.p,r,t.tip),this.flas=t.kisa?.03:.075;let i=t.don??.08;this.dk=Math.max(this.dk,i),this.ttr=i+.05,this.ifade(`aci`,.5),this===this.oy.ben?(this.oy.fx.sars(.22+r*.3),this.oy.kizar?.(V(t.h/22,.12,.6))):e===this.oy.ben&&this.oy.fx.sars(.08+r*.2),r>1.75&&(e===this.oy.ben||this===this.oy.ben)&&this.oy.guc>=0&&this.oy.fx.carp(.05);let a=t.yan||(Math.random()<.5?`sag`:`sol`);this.oyna(t.yu>3?_4.yukari:t.h>6&&!t.kisa?_4.karin:_4[a],{hiz:V(.36/(t.ss||.4),.5,1.2)})}olum(e,t={}){this.birak(),this.tutan&&this.tutan.birak(),this.gec(`olu`),this.kl=0,this.kozA&&this.kozBit(),t.savur||Math.random()<.8?(this.v.set((t.fx||0)*Math.max(9,t.it||0),Math.max(7,t.yu||0),(t.fz||0)*Math.max(9,t.it||0)),this.yer=!1,this.ucus=1):(this.ucus=0,this.oyna(S4)),this.ifade(`baygin`,99),this.oy.yenildi(this,e)}dogur(e,t,n){this.p.set(e,0,t),this.p.y=n??this.oy.dunya.yer(e,t),this.v.set(0,0,0),this.can=this.tam,this.koz=Math.min(this.koz,40),this.gec(`serbest`),this.kl=0,this.kozA=0,this.dmz=1.6,this.dondu=this.agr=0,this.ucus=0,this.ifT=0,this.is?.cak(this.dur),this.m&&(this.m.u.aura.value=0,this.gorun(1)),this.oy.fx.sutun(this.p.clone(),.8,7,0xfff2c0,this.k.renk[0],.6),this.oy.fx.halka(this.p,2.4,this.k.renk[0],this.k.renk[1])}kozBas(e){if(!e){if(this.kozA){this.st===`serbest`&&!this.sonK&&(this.sonK=1,this.yetenek(4));return}if(this.koz<100||this.st!==`serbest`&&this.st!==`vurus`)return;this.oy.bildir(this,[`k`])}this.gec(`kozac`),this.kozT=0,this.kl=this.k.koz.klip,this.kt=0,this.kh=1,this.v.set(0,0,0),this.dmz=1.5,this.ifade(`koz`,2),this.oy.kozAni(this)}kozAc(){let e=this.oy.fx,t=this.k.renk;this.kozA=1,this.kozS=16,this.sonK=0,this.koz=100,this.can=Math.min(this.tam,this.can+this.tam*.12),e.carp(.09),e.sars(1.1,this.p),e.kure(this.gogus(),5,t[0],t[1],.5),e.dalga(this.p,7,2.6,t[0],t[1],.6),e.halka(this.p,9,t[0],t[1],.55),e.sutun(this.p.clone(),1.5,22,t[0],t[1],.9),e.catlak(this.p,4.4,7,t[1]),e.isik(this.gogus(),t[0],3,1),e.kiv(this.gogus(),30,t[0],22),e.toprak(this.p,22,1,9),this.oy.ses(`koz`,this.p,1),this.alan(this.on(0,1),5.5,{h:4,it:13,yu:7,savur:1,merkez:1,tip:`koz`,g:1.2}),this.gec(`serbest`),this.kl=0}kozBit(){this.kozA=0,this.koz=0,this.m&&(this.m.u.aura.value=0)}atil(){if(this.cdA>0)return;if(this.st===`hasar`||this.st===`savrul`&&this.stT>.1){if(this.cdS>0)return;this.cdS=12,this.oy.fx.patlak(this.gogus(),1.5,0xffffff,this.k.renk[1],.22,8),this.v.y=0}else if(this.st!==`serbest`&&this.st!==`blok`&&!(this.st===`vurus`&&this.stT>this.vk.v))return;this.cdA=this.kozA?.45:.85;let e=this.gd,t=e.mx||e.mz?Math.atan2(e.mx,e.mz):this.yon;this.atilBas(t),this.oy.bildir(this,[`a`,+t.toFixed(2)])}atilBas(e){let t=C0(this.yon,e),n=m4.on;this.kilit&&Math.abs(t)>2.2?n=m4.geri:this.kilit&&Math.abs(t)>.8?n=t>0?m4.yan:m4.yan2||=m4.yan.ters():this.yon=this.hy=e,this.oyna(n),this.gec(`atil`),this.ah=e,this.dmz=Math.max(this.dmz||0,.2);let r=this.oy.fx;r.duman(this.p,7,.55,r.zemRenk(this.p),3.5,{yon:B(-Math.sin(e)*5,1,-Math.cos(e)*5)}),r.sek(`halka`,this.on(0,.9),{q:new hn().setFromEuler(new xr(Math.PI/2,e,0,`YXZ`)),s:1.5,t:.25,r1:0xffffff,r2:this.k.renk[1],pr:[.3]}),this.oy.ses(`atil`,this.p,1)}guncelle(e){let t=this.oy;this.dk>0&&(this.dk-=e);let n=this.dk>0?e*.04:e;this.agr>0&&(this.agr-=e,n*=.32),this.dondu>0&&(this.dondu-=e,this.dondu<=0&&(t.fx.sac(14,this.gogus(),{tip:4,h:7,s:.2,t:.7,r:[0xd8f4ff,9425136],g:-16,dr:1,don:9}),t.ses(`cam`,this.p,1)),n*=.02),this.dt=n,this.stT+=n;for(let t of[`dmz`,`cdA`,`cdS`,`blk`])this[t]>0&&(this[t]-=e);for(let t=0;t<4;t++)this.cd[t]>0&&(this.cd[t]-=e);if(this.bc>0&&(this.bc-=e*.8),this.kozA&&(this.kozS-=e,this.koz=V(this.kozS/16)*100,this.kozS<=0&&this.st!==`yetenek`&&this.kozBit()),this.uzak?this.uzakGun(e):this.canli&&this.karar(n),this.akis(n),this.uzak&&this.st!==`tut`||this.fizik(n,e),this.tz===`kum`&&(this.gt=(this.gt||0)+e,this.gt>.1&&this.st!==`yetenek`)){this.gt=0;let e=this.gec_||=[];e.push({x:this.p.x,y:this.p.y,z:this.p.z,c:this.can}),e.length>30&&e.shift()}this.canla(n,e)}karar(e){let t=this.gd,n=this.st;if(t.atil&&(t.atil=0,this.atil()),n===`serbest`||n===`vurus`){if(t.koz&&(t.koz=0,this.kozBas()),t.yet>=0&&t.yet!==null&&t.yet!==void 0){let e=t.yet;t.yet=null,this.yetenek(e)}t.vur&&(t.vur=0,this.saldir())}if(t.blok&&this.st===`serbest`&&this.yer){this.gec(`blok`);let e=this.hedefBul(9,3);e&&this.bak(e.p)}!t.blok&&this.st===`blok`&&this.stT>.12&&this.gec(`serbest`),t.zipla1&&(t.zipla1=0,this.st===`serbest`||this.st===`atil`)&&(this.yer?(this.v.y=9.6,this.yer=!1,this.zp=1,o3(this,0)):this.zp<2&&(this.zp=2,this.v.y=9.2,this.oyna(p4),o3(this,1)))}akis(e){let t=this.st,n=this.oy;if(this.kl&&(this.kt+=e*this.kh,this.kt>=this.kl.sure&&t!==`olu`&&t!==`yetenek`&&t!==`kozac`&&(this.kl=0)),t===`vurus`){let t=this.vk,r=this.kt;if(!this.vt&&r>=t.v&&(this.vt=1,this.vurAni()),r<t.v){let e=this.ileri();if(!this.uzak){let t=this.vh,n=(t?Math.hypot(t.p.x-this.p.x,t.p.z-this.p.z):9)<1.3?0:this.vileri;this.v.x=e.x*n,this.v.z=e.z*n}}else{let t=Math.exp(-10*e);this.v.x*=t,this.v.z*=t}if(this.vt&&r>t.v+(t.son?.26:.1)&&!this.uzak&&this.sira&&!t.son){this.kn=(this.vn+1)%4,this.sonv=n.t,this.st=`serbest`,this.vuruBasla(this.kn,this.seri[this.kn]);return}r>=t.sure-(t.son?.05:.1)&&(this.kn=t.son?0:(this.vn+1)%4,this.sonv=n.t,this.gec(`serbest`),this.kl=0,t.son&&(this.cdV=.25))}else if(t===`yetenek`){let t=this.y;for(this.yt+=e;this.yo<t.olay.length&&this.yt>=t.olay[this.yo][0];)if((0,t.olay[this.yo++][1])(this,n.fx,n),this.y!==t)return;t.her?.(this,n.fx,this.yt,e),this.y===t&&this.yt>=t.sure&&this.yetBit()}else if(t===`hasar`)this.stT>this.ss&&(this.gec(`serbest`),this.kl=0);else if(t===`yerde`)this.stT>(this.yss||.45)&&(this.gec(`kalk`),this.oyna(b4,{hiz:1.15}),this.dmz=.75);else if(t===`kalk`)this.stT>.5&&(this.gec(`serbest`),this.kl=0);else if(t===`atil`){let e=this.stT/.3;if(e>=1)this.gec(`serbest`),this.kl=0;else if(!this.uzak){let t=20*(1-e*e*.85)*(this.kozA?1.2:1);this.v.x=Math.sin(this.ah)*t,this.v.z=Math.cos(this.ah)*t,this.v.y<0&&(this.v.y*=.6)}}else if(t===`kozac`){if(this.kozT+=e,this.kozT>.95)this.kozAc();else if(Math.random()<e*40*n.fx.ek){let e=H(E0),t=H(2,4);n.fx.toz.at(B(this.p.x+Math.cos(e)*t,this.p.y+H(2.4),this.p.z+Math.sin(e)*t),B(-Math.cos(e)*t*2.4,H(1,3),-Math.sin(e)*t*2.4),{tip:1,s:.3,t:.38,r:this.k.renk[0],dr:.5,uz:2})}}else t===`tut`&&(this.stT>(this.tbt||1.5)+.4&&this.tutan?this.tutan.birak():!this.tutan&&this.gec(`serbest`))}uzakGun(e){let t=this.ag;if(!t||this.st===`tut`)return;Math.hypot(t.x-this.p.x,t.z-this.p.z)>14&&this.p.set(t.x,t.y,t.z);let n=this.st===`yetenek`?9:13,r=t.x+t.vx*.07,i=t.z+t.vz*.07;this.p.x,this.p.z,this.p.x=w0(this.p.x,r,n,e),this.p.z=w0(this.p.z,i,n,e),this.p.y=w0(this.p.y,t.y,16,e),this.v.set(t.vx,t.vy,t.vz);let a=this.oy.dunya.yer(this.p.x,this.p.z,this.p.y+.5);this.yer=t.yer,this.yer&&this.p.y<a&&(this.p.y=a),this.hy=t.yon,this.st!==`vurus`&&this.st!==`yetenek`&&(this.yon+=C0(this.yon,t.yon)*(1-Math.exp(-16*e)))}fizik(e,t){let n=this.oy,r=n.dunya,i=this.gd,a=this.st,o=this.v,s=this.p;if(a===`tut`){let e=this.tutan;if(!e||!e.is)return;let n=this.tb,r=i3;n===`bas`?(r.copy(e.is.P[7]).add(e.is.P[10]).multiplyScalar(.5),r.y+=.1):n===`el`?r.copy(e.is.P[7]):n===`yakin`?e.on(.75,.1,r):n===`ip`&&(e.on(4.5,0,r),r.y=e.tuY??r.y+2,e.tuP&&(r.x=e.tuP.x,r.z=e.tuP.z)),this.p.set(w0(s.x,r.x,24,t),w0(s.y,n===`bas`?r.y-.1:n===`el`?r.y-1.25:r.y,24,t),w0(s.z,r.z,24,t)),this.yon=n===`bas`?e.yon:e.yon+Math.PI,this.v.set(0,0,0);return}let c=a===`serbest`&&this.canli,l=Math.hypot(i.mx,i.mz),u=this.k.hiz*(this.kozA?1.22:1)*(i.yuru?.42:1);if(c){let t=i.mx*u,r=i.mz*u,a=n.pist,c=this.yer?a&&n.t<a.t&&a.F!==this&&Math.hypot(s.x-a.p.x,s.z-a.p.z)<a.r?1.6:13:5;o.x=w0(o.x,t,c,e),o.z=w0(o.z,r,c,e),l>.1&&(this.hy=Math.atan2(i.mx,i.mz))}else if(a===`blok`)o.x=w0(o.x,i.mx*1.6,9,e),o.z=w0(o.z,i.mz*1.6,9,e);else if(a===`hasar`||a===`kalk`||a===`kozac`||a===`yerde`||a===`olu`){let t=this.yer?Math.exp(-(a===`olu`?5:6)*e):Math.exp(-.4*e);o.x*=t,o.z*=t}else if(a===`yetenek`&&!this.y.kay){let t=Math.exp(-(this.yer?5:1.4)*e);o.x*=t,o.z*=t}this.yon+=V(C0(this.yon,this.hy),-1,1)*(1-Math.exp(-(c?14:20)*e)),this.hv||(o.y-=t3*e*(a===`savrul`&&o.y<0?1.08:a===`hasar`?.62:1),o.y<-46&&(o.y=-46)),s.x+=o.x*e,s.y+=o.y*e,s.z+=o.z*e;let d=Math.hypot(o.x,o.z),f=r.it(s,.42*this.olc,1.7*this.olc);if(f){let e=o.x*f.x+o.z*f.z;if(e<0){if(a===`savrul`&&d>7.5&&!this.dvr)this.duvar(f,d);else if(a===`atil`||a===`yetenek`||d>13){let e=r.vur(s,1,3);for(let t of e)n.fx.kirik(t),n.ses(`tahta`,s,1)}o.x-=e*f.x,o.z-=e*f.z}c&&this.yer&&s.y<2.6&&f.c&&f.c.y1-s.y<4.2&&-(i.mx*f.x+i.mz*f.z)>.5&&r.h(s.x,s.z)<2.6&&(o.y=Math.sqrt(52*(f.c.y1-s.y+.4)),this.yer=!1,this.zp=1)}this.dvr>0&&(this.dvr-=e);let p=r.yer(s.x,s.z,s.y);this.yh=p;let m=p<-.75;if(m&&s.y<-.62&&!this.hv)s.y=Math.max(s.y,-.72),o.y<0&&(o.y=0),this.suda||(this.suda=1,n.fx.sac(16,B(s.x,0,s.z),{tip:5,h:6,yu:6,s:.16,t:.8,r:[0xffffff,9429232],g:-18,kub:1,dr:.5}),n.fx.halka(B(s.x,-.05,s.z),2,0xffffff,9429232,.6),n.ses(`su`,s,1)),this.yer=!0,this.zp=0,a===`savrul`&&this.inis(o.y);else if(s.y<=p){let e=o.y;s.y=p,o.y=0,this.suda=0,this.yer||(this.yer=!0,this.inis(e))}else this.yer&&s.y-p<.55&&o.y<=0&&!this.hv&&a!==`savrul`?(s.y=p,o.y=0,this.suda=0):s.y>p+.05&&(this.yer=!1,m||(this.suda=0));if(this.yer&&!m&&p===r.h(s.x,s.z)){let t=r.ar.nor(s.x,s.z,n3);if(t.y<(s.y<20?.3:.46)&&(s.x+=t.x*5*e,s.z+=t.z*5*e,c)){let e=o.x*t.x+o.z*t.z;e<0&&(o.x-=e*t.x*1.3,o.z-=e*t.z*1.3)}}r.lavY&&s.y<r.lavY+.3&&Math.hypot(s.x-128,s.z+106)<13.4&&this.canli&&!(this.lvt>n.t)&&(this.lvt=n.t+.6,this.v.set(H(-6,6),15,H(-6,6)),this.yer=!1,this.al(null,{h:9,tip:`ates`,fx:0,fz:1,savur:1,yu:16,it:5}))}duvar(e,t){let n=this.oy,r=this.gogus(B()),i=n.dunya.vur(this.p,1.1,5);this.dvr=.4;for(let e of i)n.fx.kirik(e),n.ses(`tas`,r,1);if(i.length){this.v.x*=.72,this.v.z*=.72;return}r.x-=e.x*.4,r.z-=e.z*.4,n.fx.sars(.5,r),n.fx.duman(r,12,.8,0xe0d6c8,6,{yon:B(e.x*4,1,e.z*4)}),n.fx.moloz(r,7,.3,0xb0a596,5,{yon:B(e.x*5,0,e.z*5)}),n.fx.patlak(r,1.5,0xffffff,0xffb04a,.2,12),n.ses(`tas`,r,1);let a=this.v.x*e.x+this.v.z*e.z;this.v.x-=1.45*a*e.x,this.v.z-=1.45*a*e.z,this.v.x*=.5,this.v.z*=.5,this.v.y=4.5,this.dk=.09,!this.uzak&&this.canli&&(this.can=Math.max(1,this.can-V(t*.22,1,5)))}inis(e){let t=this.oy,n=t.fx;if(Math.hypot(this.v.x,this.v.z),this.st===`savrul`||this.st===`olu`&&this.ucus){let r=this.cakil||e<-17;if((r||e<-7&&!this.zp)&&(n.toprak(this.p,r?16:8,r?.9:.6,r?7:4),e<-9&&n.catlak(this.p,r?2.9:1.7,r?5:3),r&&(n.dalga(this.p,3.4,1,n.zemRenk(this.p),0xb8a68c,.4),n.moloz(this.p,8,.3,n.zemRenk(this.p),7),n.sars(.6,this.p)),t.ses(r?`cak`:`dus`,this.p,1),this.is&&(this.is.h[48]=-9),e<-7)){this.zp=9,this.cakil=0,this.v.y=Math.min(8,-e*(r?.36:.38)),this.yer=!1,this.v.x*=.72,this.v.z*=.72;return}if(n.duman(this.p,5,.5,n.zemRenk(this.p),2.5),this.st===`olu`){this.ucus=2;return}this.gec(`yerde`),this.yss=.42,t.ses(`dus`,this.p,.6)}else this.zp=0,this.st!==`atil`&&this.st!==`yetenek`&&(e<-6&&(this.inT=V(-e*.009,.08,.26),this.inT0=this.inT,n.duman(this.p,e<-14?12:5,.5,n.zemRenk(this.p),3),t.ses(`adim`,this.p,1.4),e<-20&&(n.catlak(this.p,2.2,3),n.sars(.3,this.p))),this.kl===p4&&(this.kl=0))}canla(e,t){let n=this.is;if(!n||!this.hazir)return;let r=this.oy.kam?this.oy.kam.position.distanceTo(this.p):0;if(this.m.g.visible=r<170,!this.m.g.visible)return;if(r>70){if(this.ata=(this.ata||0)+e,(this.fr=(this.fr||0)+1)%3)return;e=this.ata,this.ata=0}else this.ata=0;let i=n.hed,a=this.st,o=this.v,s=Math.hypot(o.x,o.z),c=this.dur.v,l=1;n.t+=e;let u=n.t,d=this.olc;n.boyS=d;let f=()=>{i.set(c);let e=Math.sin(u*2.3),t=this.kozA?1.8:1;i[1]+=e*.011*t-.004,i[9]+=e*.03*t,i[12]-=e*.02,i[17]+=Math.sin(u*2.3-.5)*.02,i[25]+=Math.sin(u*2.3-.7)*.025,i[0]+=Math.sin(u*1.1)*.012,i[4]+=Math.sin(u*.9)*.03,i[13]+=Math.sin(u*.63)*.06+Math.sin(u*.27)*.1,this.k.salla&&this.k.salla(i,u)};if(this.kl&&a!==`blok`)l=this.kl.oku(this.kt,i),a===`yetenek`&&this.y?.her2&&this.y.her2(this,i,this.yt),this.kl===p4&&(l=Math.max(l,1.8));else if(a===`blok`)i.set((this.blk>0?g4:h4).v),l=1.7;else if(a===`savrul`||a===`olu`&&this.ucus===1){let e=(Math.sin(this.stT*5+(this.sd||0))+1)/2,t=v4[0].v,n=v4[1].v;for(let r=0;r<64;r++)i[r]=t[r]+(n[r]-t[r])*e;let r=V(-o.y/22,-.7,1.1);i[3]+=r*.8,this.zp===9&&(i[45]=Math.sin(this.stT*7)*.4),this.cakil&&(i[3]=-1.2),l=1.1}else if(a===`yerde`||a===`olu`&&this.ucus===2)i.set(y4.v),l=1.4;else if(a===`tut`)i.set(x4.v),this.tb===`bas`&&(i[3]=-1.5,i[1]=.1,i[15]=-.9,i[16]=.1,i[23]=.9,i[24]=.1),i[33]+=Math.sin(u*9)*.1,i[39]-=Math.sin(u*9)*.1;else if(this.yer){f();let t=V(s/2.2),n=V((s-2.6)/3);if(t>.02){let r=this.yg||=new Float32Array(64),a=this.kg||=new Float32Array(64),o=b0(1.55,this.tz===`tekme`?5.2:3.7,n)*d*(s>9?1.18:1),l=this.fz;if(this.fz=(this.fz+s*e/o)%1,e>0)for(let e of[.12,.62])(l<e&&this.fz>=e||l>this.fz&&(e>l||e<this.fz))&&this.adim(e>.5,n);u4.oku(this.fz,r),this.kos.oku(this.fz,a);for(let e=0;e<64;e++)i[e]=b0(i[e],b0(r[e],a[e],n),t);i[52]=c[52],i[56]=c[56],n<.5&&(i[46]=c[46],i[47]=c[47]),s>9&&(i[3]+=.08)}let r=V(C0(this.oy_??this.yon,this.yon)/Math.max(e,.004),-9,9);if(this.dn=w0(this.dn||0,r,9,e),i[5]-=this.dn*.042*t,i[13]+=V(this.dn*.09,-.5,.5),this.inT>0){this.inT-=e;let n=Math.min(1,this.inT/this.inT0*1.6)*(1-t*.55),r=f4.in.v;for(let e=0;e<46;e++)i[e]=b0(i[e],r[e],n);l=1.4}}else{let e=x0(4,-5,o.y),t=f4.kalk.v,n=f4.dus.v;for(let r=0;r<64;r++)i[r]=t[r]+(n[r]-t[r])*e;i[52]=c[52],i[56]=c[56],i[46]=c[46],i[47]=c[47],l=1.15;let r=Math.sin(u*9)*.05*e;i[16]+=r,i[24]-=r}if(this.oy_=this.yon,this.suda&&this.yer&&(i[32]+=.1,i[38]+=.1),a===`serbest`&&this.yer&&s<1.5){let e=this.hdf2&&this.hdf2.canli?this.hdf2:null;if(e){let t=C0(this.yon,Math.atan2(e.p.x-this.p.x,e.p.z-this.p.z));Math.abs(t)<1.9&&(i[13]=V(t-i[4]-i[7]-i[10],-1.1,1.1))}}if(this.yer&&r<34&&a!==`olu`&&Math.abs(n.x[43])<.2&&this.yh!==void 0){let e=Math.sin(this.yon),t=Math.cos(this.yon),r=1-V((s-3)/4)*.6,a=0;for(let o of[31,37]){let s=n.x[o],c=n.x[o+2],l=this.p.x+(s*t+c*e)*d,u=this.p.z+(c*t-s*e)*d,f=V(this.oy.dunya.yer(l,u,this.p.y+.3)-this.p.y,-.38,.4)*r/d;i[o+1]+=f,f<a&&(a=f)}i[1]+=a*.7}n.yay(e,l*(this.kozA?1.08:1)),n.x[43]>6.1&&i[43]<.3&&this.kl!==p4&&(n.x[43]-=E0);for(let e of[43,44,45])i[e]===0&&Math.abs(n.x[e])>4.4&&(n.x[e]-=Math.round(n.x[e]/E0)*E0);let p=r3.copy(this.p);if(this.ttr>0){this.ttr-=t;let e=.055*(this.ttr>0);p.x+=H(-e,e),p.z+=H(-e,e)}this.suda&&(p.y+=Math.sin(u*2)*.04),n.kur(p,this.yon,{olc:d,esya:this.esya,eg:null}),n.zincir(Math.min(e,.05),this.oy.ruzgar,d,this.yh??this.p.y);let m=this.m.u;m.flas.value=this.flas>0?.8:0,this.flas>0&&(this.flas-=t),this.dondu>0?(m.flas.value=.45,m.flasR.value.set(0x9fe0ff)):m.flasR.value.set(0xffffff),this.dmz>.25&&a!==`atil`&&a!==`kozac`&&(m.flas.value=Math.max(m.flas.value,.16+.16*Math.sin(this.oy.t*28)));let h=this.kozA?1:a===`kozac`?V(this.kozT):0;if(m.aura.value=w0(m.aura.value,h,6,t),h&&(m.auraR.value.set(this.k.koz.renk||this.k.renk[1]),this.kozA&&Math.random()<t*26*this.oy.fx.ek&&r<40&&this.kozToz()),this.ifT>0)this.ifT-=t,this.m.if!==this.ifN&&this.m.ifade(this.ifN);else{let e=this.kozA?7:+(a===`blok`||this.oy.t-(this.sonv||0)<2);this.m.if!==e&&this.m.ifade(e)}this.m.goz(t);let g=a===`vurus`&&this.vk.iz&&this.kt<this.vk.v+.12?this.vk.iz:a===`yetenek`&&this.y?.iz?typeof this.y.iz==`function`?this.y.iz(this.yt):this.y.iz:this.kozA&&s>6?`iki`:0;if(this.iz.length){let e=[[`elSag`,`esyaSag`],[`elSol`,`esyaSol`],[`ayakSag`],[`ayakSol`]];for(let r=0;r<4;r++){let i=this.iz[r],a,o;if(i.ac=g&&(e[r].includes(g)||g===`iki`&&r<2||g===`hepsi`)?1:0,!i.ac&&i.a.value<.03)i.m.visible&&this.oy.fx.izKoy(i,n3,n3,t),i.ilk=1;else{if(r<2){let e=r?`esyaSol`:`esyaSag`,t=this.k.silah?.[r];t?(a=n.nok(n2[e],...t[0]),o=n.nok(n2[e],...t[1])):(a=n.nok(n2[r?`elSol`:`elSag`],0,.06*d,0),o=n.nok(n2[r?`elSol`:`elSag`],0,-.1*d,0),a.y+=.1,o.y-=.1)}else a=n.nok(n2[r>2?`ayakSol`:`ayakSag`],0,.1,0),o=n.nok(n2[r>2?`ayakSol`:`ayakSag`],0,-.08,.14);this.oy.fx.izKoy(i,a,o,t)}}}}kozToz(){let e=this.k.renk,t=H(E0),n=B(this.p.x+Math.cos(t)*.6,this.p.y+H(.2),this.p.z+Math.sin(t)*.6),r=this.k.koz.toz??1;this.oy.fx.toz.at(n,B(Math.cos(t)*.5,H(2,5),Math.sin(t)*.5),{tip:r,s:r===1?.22:.13,t:.7,r:Math.random()<.5?e[0]:e[1],g:2,dr:.6,uz:1,don:H(-6,6)})}adim(e,t){let n=this.oy,r=n.fx;n.kam&&n.kam.position.distanceTo(this.p)>32||(this.suda||(this.yh??1)<.05?(r.sac(5,B(this.p.x,.02,this.p.z),{tip:5,h:2.5,yu:3,s:.1,t:.5,r:0xffffff,g:-16,kub:1}),r.halka(B(this.p.x,-.08,this.p.z),.9,0xffffff,0x9fe6f4,.5,.2),n.ses(`su`,this.p,.25)):(t>.5&&(r.toz.at(B(this.p.x,this.p.y+.08,this.p.z),B(-this.v.x*.12,.7,-this.v.z*.12),{tip:0,s:.13,s2:.42,t:.45,r:r.zemRenk(this.p),dr:3}),this.tz===`tekme`&&r.toz.at(B(this.p.x,this.p.y+.1,this.p.z),B(-this.v.x*.3,1.4,-this.v.z*.3),{tip:4,s:.1,t:.5,r:0xd8f4ff,g:-9,dr:1})),n.ses(`adim`,this.p,.5+t*.4)))}},o3=(e,t)=>{let n=e.oy.fx;t?(n.halka(B(e.p.x,e.p.y-.1,e.p.z),1.7,0xffffff,e.k.renk[1],.3),n.duman(e.p,5,.4,0xffffff,2.5)):n.duman(e.p,6,.45,n.zemRenk(e.p),2.6),e.oy.ses(`zip`,e.p,t?1.25:1)},W=(e,t,n,r)=>new n4(t,[[0,o4[e]],...n,[t,o4[e]]],{taban:o4[e],...r}),G=(e,t=8,n=0)=>({kr:[t,e*.46,n],b:[t*.5,e*.22,n*.4],g:[t*.5,e*.32,n*.4],h:[-t*1.5,-e*.82,-n*1.2]}),K=(e,t=0)=>({kr:[e,0,0],b:[e*.7,0,0],g:[e*.5,0,0],h:[t-e*1.2,0,0]}),q={fR:[-.18,.02,-.46],Ra:[34,-20],fL:[.16,0,.4],La:[0,4]},J={fR:[-.28,0,-.1],fL:[.28,0,.1],Ra:[0,-10],La:[0,10]},s3={fR:[-.12,.34,-.24],Ra:[40,0],fL:[.12,.5,.1],La:[20,0]},c3=(e,t,n)=>new hn().setFromEuler(new xr(e,t,n,`YXZ`));function l3(e,t,n,r){let i=e.oy.fx,a=n.clone().normalize(),o=new Set,s=i.nesne(r.nes,t,{t:r.t||1.2,s:r.s||1,bak:r.bak,gir:r.gir??.08,iki:r.iki,cz:r.cz,fn(t,n){let s=t.g;if(e.gitti||t.bitti){i.sil(t);return}if(r.hdf&&r.hdf.canli&&r.donus){let e=r.hdf.p.clone();e.y+=.9,e.sub(s.position).normalize(),a.lerp(e,1-Math.exp(-r.donus*n)).normalize()}r.g?(t.vy=(t.vy??a.y*r.v)-r.g*n,s.position.x+=a.x*r.v*n,s.position.z+=a.z*r.v*n,s.position.y+=t.vy*n):s.position.addScaledVector(a,r.v*n);let c=e.oy.dunya.yer(s.position.x,s.position.z,s.position.y+.4);if(s.position.y<c+(r.yk??.2)){if(r.sek&&(t.sk=(t.sk||0)+1)<=r.sek)s.position.y=c+.25,t.vy=Math.abs(t.vy)*.55;else if(r.yer)s.position.y=c+(r.yk??.2);else{t.bitti=1,r.bit?.(s.position.clone(),null);return}}if(r.donme?(s.rotation.x+=r.donme[0]*n,s.rotation.y+=r.donme[1]*n,s.rotation.z+=r.donme[2]*n):r.yonel!==0&&!r.bak&&s.quaternion.setFromUnitVectors(B(0,0,1),a),r.fn?.(t,n),r.vur){let n=e.alan(s.position,r.r||.8,{dy:1.6,haric:o,...r.vur});n.length&&!r.delip&&(t.bitti=1,r.bit?.(s.position.clone(),n[0]))}},son(){s.bitti||r.bit?.(s.g.position.clone(),null)}});return r.yonel!==0&&!r.donme&&s.g.quaternion.setFromUnitVectors(B(0,0,1),a),s}var u3=(e,t,n,r,i,a,o={})=>{let s=0,c=0;e.oy.is(r,r=>{s+=r;let l=typeof t==`function`?t():t;o.fn?.(l,r,s),s>=c*i&&(c++,e.alan(l,n,{dy:3,...a}))})},d3=(e,t,n,r,i,a)=>{let o=e.yon,s=e.p.clone();for(let c=0;c<r;c++)e.oy.sonra(c*i,()=>{let r=t+c*n,i=B(s.x+Math.sin(o)*r,0,s.z+Math.cos(o)*r);i.y=e.oy.dunya.yer(i.x,i.z,s.y+3),a(i,c)})},f3=(e,t,n,r,i,a=.02)=>{let o=new cl(a,a,1,5,1,!0).translate(0,.5,0),s=new is({color:i}),c=new Ss(o,s),l=B();c.frustumCulled=!1,e.oy.sahne.add(c),e.oy.is(r,()=>{let e=t(),r=n();l.copy(r).sub(e);let i=l.length()||.01;c.position.copy(e),c.quaternion.setFromUnitVectors(B(0,1,0),l.divideScalar(i)),c.scale.set(1,i,1)},()=>{c.removeFromParent(),o.dispose(),s.dispose()})},p3=new vd(.085,.028,5,9).scale(.75,1.25,1),m3=new is({color:5858684}),h3=(e,t,n,r)=>{let i=new bc(p3,m3,90),a=new dr,o=B(),s=B(),c=new hn,l=new hn().setFromAxisAngle(B(0,1,0),Math.PI/2),u=new hn,d=B(1,1,1);i.frustumCulled=!1,e.oy.sahne.add(i);let f=0;e.oy.is(r,e=>{f+=e;let r=t(),p=n();o.copy(p).sub(r);let m=o.length()||.01;o.divideScalar(m),c.setFromUnitVectors(B(0,1,0),o);let h=i.count=Math.min(90,Math.ceil(m/.17));for(let e=0;e<h;e++){let t=(e+.5)/h;s.copy(r).addScaledVector(o,t*m),s.y+=Math.sin(t*9+f*26)*.1*Math.sin(t*3.14),a.compose(s,e%2?u.copy(c).multiply(l):c,d),i.setMatrixAt(e,a)}i.instanceMatrix.needsUpdate=!0},()=>{i.removeFromParent(),i.dispose()})},g3=`x`,_3=(e,t,n)=>W(e,1.1,[[.25,{...K(24),k:[0,-.26,0],...J,...t},`o`],[.88,{...K(28),k:[0,-.3,0],...J,...t},`s`],[.98,{...K(-14,4),k:[0,.02,0],...J,R:[-.9,.35,.1,1],L:[.9,.35,.1,1],...n},`x`,2.6]]);e3.bogac={isim:`Boğaç`,unvan:`Pehlivan`,tz:`pehlivan`,renk:[0xffe08a,6270538],can:135,hiz:7.3,zor:`Kolay`,ses:.82,tanit:`Yakaladığını havaya kaldırıp fırlatır.`,yet:[{ad:`Künde`,ac:`Yakala, başının üstüne kaldır, fırlat`,cd:8,sure:1.75,men:9,kay:1,klip:W(`pehlivan`,1.75,[[.1,{...K(34),k:[0,-.2,.1],Rk:[-.4,-.1,.9,.7],Lk:[.4,-.1,.9,.7],yR:0,yL:0,...q},`o`],[.32,{...K(30),k:[0,-.22,.2],Rk:[-.2,.05,1,1.05],Lk:[.2,.05,1,1.05],yR:0,yL:0,...q},g3,2],[.55,{...K(14),k:[0,-.36,0],Rk:[-.3,.3,.9,.7],Lk:[.3,.3,.9,.7],yR:0,yL:0,...J}],[.85,{...K(-8,20),k:[0,.02,0],R:[-.42,.95,.1,.95],L:[.42,.95,.1,.95],yR:0,yL:0,...J},`s`,1.4],[1.05,{...K(-16,24),k:[0,-.08,-.06],R:[-.42,.95,-.25,.92],L:[.42,.95,-.25,.92],yR:0,yL:0,...J}],[1.18,{...K(34),k:[0,-.2,.26],Rk:[-.25,-.1,1,1.04],Lk:[.25,-.1,1,1.04],yR:0,yL:0,...q},g3,2.8],[1.4,{...K(30),k:[0,-.2,.24],Rk:[-.35,-.4,.9,.9],Lk:[.35,-.4,.9,.9],yR:0,yL:0,...q}]]),olay:[[.1,e=>{let t=e.hdf?.canli?Math.hypot(e.hdf.p.x-e.p.x,e.hdf.p.z-e.p.z):9;e.hiz(V((t-1.2)/.2,0,17)),e.oy.ses(`atil`,e.p,.8)}],[.3,(e,t)=>{e.hiz(1);let n=e.alanBul(1.2,1.9);n&&e.tut(n,`bas`,1.1)?(e.yv.d=n,t.patlak(n.gogus(),.8,0xffffff,0xffb04a),e.oy.ses(`tut`,e.p,1)):e.uzak||(e.yv.bos=1)}],[.62,(e,t)=>{e.tt&&(t.toprak(e.p,6,.5,3),e.oy.ses(`agir`,e.p,1))}],[1.17,(e,t,n)=>{let r=e.tt;r&&(e.birak(),e.tek(r,{h:14,it:19,yu:5,savur:1,tip:`agir`,g:1.7,don:.12,kir:1})),t.sars(.5,e.p),t.duman(e.on(1),8,.6),n.ses(`sav`,e.p,.6)}]]},{ad:`Yer Sarsan`,ac:`İki yumrukla yere vurur, önü yarılır`,cd:9,sure:1.15,men:13,klip:W(`pehlivan`,1.15,[[.18,{...K(12),k:[0,-.24,0],R:[-.6,-.3,.4,.8],L:[.6,-.3,.4,.8]}],[.42,{...K(-20,14),k:[0,.34,0],R:[-.3,1,-.3,1],L:[.3,1,-.3,1],...s3},`s`,1.4],[.55,{...K(46),k:[0,-.46,.16],Rk:[-.16,-.75,.8,1.02],Lk:[.16,-.75,.8,1.02],fR:[-.3,0,-.2],fL:[.3,0,.24]},g3,3],[.85,{...K(44),k:[0,-.46,.16],Rk:[-.16,-.8,.8,1],Lk:[.16,-.8,.8,1],fR:[-.3,0,-.2],fL:[.3,0,.24]}]]),olay:[[.55,(e,t,n)=>{let r=e.on(1.1,0);t.catlak(r,3.4,6),t.dalga(r,4.2,1.7,t.zemRenk(r),0xb8a68c),t.sars(.9,r),t.toprak(r,16,.9,7),n.ses(`cak`,r,1.2),e.alan(r,3,{h:9,it:5,yu:11,savur:1,merkez:1,tip:`agir`,g:1.4,don:.11});let i=new Set;d3(e,3.2,1.7,6,.065,(r,a)=>{t.nesne(`sivri`,r.setY(r.y-.2),{s:1+a*.13,ry:H(6),t:1.5,gir:.13,cik:.3}),t.toprak(r,6,.6,5),n.ses(`tas`,r,.5),e.alan(r,1.9,{h:8,it:5,yu:11,savur:1,tip:`agir`,haric:i})})}]]},{ad:`Topaç`,ac:`Yakındakini ayaklarından tutup döndürür`,cd:11,sure:1.9,men:7,kay:1,iz:`iki`,klip:W(`pehlivan`,1.9,[[.22,{...K(28),k:[0,-.24,.16],Rk:[-.2,-.05,1,1.05],Lk:[.2,-.05,1,1.05],yR:0,yL:0,...q},g3,2],[.4,{t:[0,0,0],...K(-14,4),k:[0,-.2,-.05],Rk:[-.15,.1,1,1.05],Lk:[.15,.1,1,1.05],yR:0,yL:0,...J}],[1.4,{t:[0,1440,0],...K(-18,4),k:[0,-.2,-.08],Rk:[-.15,.1,1,1.05],Lk:[.15,.1,1,1.05],yR:0,yL:0,...J},`x`,2],[1.62,{t:[0,1500,0],...K(16),k:[0,-.16,.2],Rk:[-.3,.1,1,1],Lk:[.3,.1,1,1],yR:0,yL:0,...q},`o`,2],[1.9,{t:[0,1440,0]}]]),olay:[[.08,e=>e.hiz(12)],[.24,(e,t)=>{e.hiz(0);let n=e.alanBul(1.4,1.8);n&&e.tut(n,`yakin`,1.5)&&e.oy.ses(`tut`,e.p,1)}],[1.42,(e,t,n)=>{let r=e.tt;e.birak(),r&&e.tek(r,{h:13,it:24,yu:8,savur:1,tip:`agir`,g:1.7,don:.12,kir:1}),t.halka(e.p,5,0xffffff,0xffe08a,.4),n.ses(`sav`,e.p,.5)}]],her(e,t,n,r){if(n>.4&&n<1.42){let r=(n-.4)/1.02;if(e.yv.a=r*r*E0*4+e.yon,e.tt){let t=e.is?e.yon+e.is.x[44]:e.yon;e.tt.p.set(e.p.x+Math.sin(t)*1.5,e.p.y+.5+r*.5,e.p.z+Math.cos(t)*1.5)}e.oy.her(e,`topac`,.1)&&(t.duman(e.p,3,.5,t.zemRenk(e.p),7),e.alan(e.p.clone().setY(e.p.y+1),2.6,{h:1.6,it:8,yu:3,ss:.35,merkez:1,tip:`tokat`,kisa:1,haric:e.tt?new Set([e.tt]):void 0})),e.oy.her(e,`topacs`,.22)&&e.oy.ses(`sav`,e.p,.7+r*.5)}}},{ad:`Koçbaşı`,ac:`Omuz atarak ileri fırlar, blok kırar`,cd:7,sure:.85,men:14,kay:1,klip:W(`pehlivan`,.85,[[.16,{...G(-30,26),k:[0,-.26,-.14],R:[-.5,-.3,.5,.5],L:[.5,-.6,-.4,.7],fR:[-.22,0,-.36],fL:[.18,0,.1]}],[.26,{...G(-58,34),k:[0,-.2,.12],R:[-.3,-.2,.8,.45],L:[.5,-.6,-.5,.8],fR:[-.14,.16,-.6],Ra:[50,0],fL:[.14,.06,.3]},g3,2.6],[.56,{...G(-58,34),k:[0,-.2,.12],R:[-.3,-.2,.8,.45],L:[.5,-.6,-.5,.8],fR:[-.14,.1,.3],fL:[.14,.16,-.5],La:[50,0]}]]),gir(e){e.dv=-20},olay:[[.2,(e,t,n)=>{e.hiz(26),n.ses(`atil`,e.p,.7),t.toprak(e.p,10,.7,5),e.yv.h=new Set}],[.56,e=>{e.hiz(3),e.yv.h=0}]],her(e,t,n,r){e.yv.h&&(e.hiz(26),e.alan(e.on(.9,1),1.5,{h:12,it:20,yu:7,savur:1,tip:`agir`,g:1.6,don:.1,kir:1,haric:e.yv.h}).length&&t.sars(.6,e.p),e.oy.her(e,`koc`,.04)&&t.duman(e.p,2,.6,t.zemRenk(e.p),2))}}],koz:{ad:`ULU ÇINAR`,ac:`Büyür, toprağın gücünü alır`,renk:7327834,toz:3,klip:_3(`pehlivan`,{R:[-.7,-.5,.5,.7],L:[.7,-.5,.5,.7]})},son:{ad:`ER MEYDANI`,ac:`Göğe sıçrar, meydanı yere geçirir`,cd:1,sure:2.5,men:22,bakma:0,klip:W(`pehlivan`,2.5,[[.3,{...K(24),k:[0,-.42,0],R:[-.7,-.5,-.4,.9],L:[.7,-.5,-.4,.9],...J}],[.5,{...K(-16,10),k:[0,.1,0],R:[-.5,.9,.1,1],L:[.5,.9,.1,1],...s3},g3,2],[1.2,{...K(30),t:[360,0,0],k:[0,.1,0],R:[-1,.1,.2,1],L:[1,.1,.2,1],fR:[-.3,.3,-.3],fL:[.3,.3,-.3]}],[1.5,{...K(70),t:[360,0,0],k:[0,.1,0],R:[-1,.2,.3,1],L:[1,.2,.3,1],fR:[-.3,.5,-.6],fL:[.3,.5,-.6]},`s`,2],[1.62,{...K(40),t:[360,0,0],k:[0,-.52,.1],Rk:[-.5,-.7,.5,1],Lk:[.5,-.7,.5,1],fR:[-.34,0,-.2],fL:[.34,0,.2]},g3,3],[2.1,{...K(36),t:[360,0,0],k:[0,-.5,.1],Rk:[-.5,-.75,.5,1],Lk:[.5,-.75,.5,1],fR:[-.34,0,-.2],fL:[.34,0,.2]}],[2.5,{t:[360,0,0]}]]),kay:1,gir(e){e.dmz=1.8},olay:[[.42,(e,t,n)=>{let r=e.hp(9);e.yv.p=r,e.hv=1,e.yv.b=e.p.clone(),t.toprak(e.p,18,1,9),t.catlak(e.p,3.4,5),t.sutun(e.p.clone(),1.2,16,0xffe08a,6270538,.5),n.ses(`zip`,e.p,.5)}],[1.6,(e,t,n)=>{e.hv=0;let r=e.p.clone();t.carp(.1),t.sars(1.8,r),t.catlak(r,9,9,9101146),t.dalga(r,13,4.5,t.zemRenk(r),0x9a8468,.8),t.kure(r,9,0xffe08a,6270538,.5),t.sutun(r,3.4,26,0xffe08a,6270538,.8),t.moloz(r,40,.7,t.zemRenk(r),15),t.toprak(r,34,1.6,14),t.isik(r,0xaaff6a,4,1),n.ses(`patla`,r,1.2),e.alan(r,10,{h:38,it:17,yu:15,savur:1,merkez:1,tip:`agir`,g:2.4,don:.2,kir:1,dy:6});for(let e=0;e<12;e++){let i=e*E0/12,a=B(r.x+Math.cos(i)*5.4,0,r.z+Math.sin(i)*5.4);a.y=n.dunya.h(a.x,a.z)-.2,n.sonra(.05+e%3*.04,()=>t.nesne(`sivri`,a,{s:1.7,ry:i,t:2,gir:.16,cik:.4}))}}]],her(e,t,n,r){if(n>.42&&n<1.6&&e.yv.p){let r=V((n-.42)/1.16),i=e.yv.b,a=e.yv.p,o=r*r*(3-2*r);e.p.set(b0(i.x,a.x,o),b0(i.y,a.y,r)+(r<.6?15*(1-(1-r/.6)**2):15*(1-((r-.6)/.4)**2)),b0(i.z,a.z,o)),e.v.set(0,0,0),r>.6&&t.toz.at(e.p.clone(),B(H(-2,2),9,H(-2,2)),{tip:1,s:.6,t:.4,r:0xffe08a,uz:3})}}}};var v3=(e,t,n,r,i,a)=>e.oy.fx.kesik(t,n,i,r,0xe8fff8,3520688,a);e3.poyraz={isim:`Poyraz`,unvan:`Yel Yelpazesi`,tz:`yelpaze`,renk:[0xd8fff4,3125424],can:105,hiz:8.6,zor:`Orta`,ses:1.15,silah:[[[0,.1,0],[0,.5,0]],[[0,.1,0],[0,.5,0]]],tanit:`Uzaktan rüzgâr keser, havada kalır.`,yet:[{ad:`Yel Bıçağı`,ac:`Art arda üç rüzgâr bıçağı yollar`,cd:6,sure:.95,men:24,iz:`iki`,klip:W(`yelpaze`,.95,[[.14,{...G(-70,0,6),Rk:[-.8,.6,-.4,.9],Lk:[.3,.1,.8,.7]}],[.22,{...G(60,10),k:[0,-.08,.12],Rk:[.4,-.1,.9,1],Lk:[.6,.2,-.5,.9],...q},g3,2.6],[.42,{...G(-60,6),k:[0,-.08,.1],Lk:[-.4,0,.95,1],Rk:[-.6,.2,-.5,.9]},g3,2.4],[.64,{t:[0,360,0],...G(30,6),k:[0,.04,.06],Rk:[.3,.1,1,1],Lk:[-.3,.1,1,1]},`l`,2.2],[.95,{t:[0,360,0]}]]),olay:[.2,.4,.62].map((e,t)=>[e,(e,n,r)=>{let i=e.ileri(B()),a=e.hdf,o=e.on(1,1.15);a&&a.canli&&i.copy(a.gogus()).sub(o).normalize(),r.ses(`ruzgar`,o,1+t*.12);let s=[.5,-.5,0][t],c=new Set,l=n.kesik(o,e.yon,s,1.5+t*.5,0xe8fff8,3520688,{t:.75,a:2.2,k:.55}),u=0;l.m.material.uniforms.u.value=.4,r.is(.7,a=>{u+=a,o.addScaledVector(i,27*a),l.m.position.copy(o),l.y=.3+Math.max(0,u-.5)*1.8,e.alan(o,1.15+t*.3,{h:t===2?6:4,it:t===2?11:4,yu:t===2?6:2,savur:t===2,ss:.4,tip:`kesik`,haric:c,dy:1.8}),r.her(e,`yb`+t,.03)&&n.toz.at(o.clone().add(B(H(-1,1),H(-.6,.6),H(-1,1))),i.clone().multiplyScalar(6),{tip:3,s:.12,t:.5,r:0xbff0e4,don:8})})}])},{ad:`Hortum`,ac:`Düşmanın altından hortum çıkar`,cd:11,sure:1,men:18,klip:W(`yelpaze`,1,[[.24,{...K(20),k:[0,-.26,0],Rk:[-.6,-.6,.5,.9],Lk:[.6,-.6,.5,.9],...J}],[.38,{...K(-18,16),k:[0,.04,0],R:[-.5,.95,.2,1],L:[.5,.95,.2,1],...J},g3,2.4],[.8,{...K(-16,14),k:[0,.02,0],R:[-.6,.9,.2,1],L:[.6,.9,.2,1],...J}]]),olay:[[.34,(e,t,n)=>{let r=e.hp(7);t.huni(r,3,8,0xeafffa,5227708,2.1),t.huni(r,1.7,6.6,0xffffff,3121312,2.1),t.halka(r,4,0xeafffa,5227708,.5),n.ses(`hortum`,r,1),u3(e,r,2.7,1.7,.17,{h:1.7,it:2.4,yu:4.6,cek:1,ss:.34,tip:`ruzgar`,kisa:1,g:.5,dy:6},{fn(e,n,r){if(Math.random()<n*60*t.ek){let n=H(E0),r=H(.6,2.6);t.toz.at(B(e.x+Math.cos(n)*r,e.y+H(3),e.z+Math.sin(n)*r),B(-Math.sin(n)*9,H(3,8),Math.cos(n)*9),{tip:Math.random()<.5?3:0,s:.14,s2:.3,t:.7,r:[0xeafffa,9101264][Math.random()*2|0],dr:1,don:8})}}}),n.sonra(1.78,()=>{e.alan(r.clone().setY(r.y+2),3.4,{h:6,it:8,yu:12,savur:1,merkez:1,tip:`ruzgar`,g:1.4,dy:6}),t.dalga(r,5,2,0xeafffa,5227708)})}]]},{ad:`Tüy Adım`,ac:`Düşmanın içinden defalarca keserek geçer`,cd:9,sure:1.15,men:13,kay:1,iz:`iki`,klip:W(`yelpaze`,1.15,[[.1,{...G(-50,24),k:[0,-.2,0],R:[-.8,0,-.7,1],L:[.7,-.1,-.7,1],...q}],[.8,{...G(-40,30),k:[0,-.16,0],R:[-.9,.1,-.6,1],L:[.9,.1,-.6,1],fR:[-.1,.16,-.6],Ra:[50,0],fL:[.1,.2,.4]}],[.92,{...G(80,8),k:[0,-.2,.1],Rk:[.8,-.2,.4,1],Lk:[.8,.3,-.6,1],fR:[-.24,0,-.4],Ra:[10,0],fL:[.2,0,.3]},g3,2.6]]),gir(e){e.dmz=1},olay:[[.1,e=>{e.yv.m=e.hdf?e.hp():e.on(5,0),e.yv.n=0,e.gorun(.35)}],[.82,(e,t,n)=>{e.gorun(1),e.hiz(0,0),e.hdf&&e.hdf.canli&&e.bak(e.hdf.p);let r=e.yv.m.clone();e.hdf?.canli&&r.copy(e.hdf.p),r.y+=1;for(let t=0;t<3;t++)v3(e,r,H(6),3,H(-1,1),{t:.3});e.alan(r,2.6,{h:7,it:12,yu:7,savur:1,tip:`kesik`,g:1.6,don:.13}),t.sars(.5,r),n.ses(`kes`,r,.8)}]],her(e,t,n,r){if(n>.1&&n<.82&&e.yv.m){let t=e.hdf?.canli?e.hdf.p:e.yv.m,r=Math.floor((n-.1)/.12);if(r!==e.yv.k){e.yv.k=r;let n=r*2.5+.4;e.yv.a=e.p.clone(),e.yv.c=B(t.x+Math.cos(n)*3.4,0,t.z+Math.sin(n)*3.4),e.yv.c.y=e.oy.dunya.yer(e.yv.c.x,e.yv.c.z,t.y+2);let i=Math.atan2(e.yv.c.x-e.p.x,e.yv.c.z-e.p.z);e.yon=e.hy=i,v3(e,B(t.x,t.y+H(.7,1.5),t.z),i+H(-.6,.6),2.1,H(-1.2,1.2),{t:.22}),e.oy.ses(`kes`,e.p,1.1+r*.07),e.alan(t.clone().setY(t.y+1),1.9,{h:2.2,it:.4,ss:.4,tip:`kesik`,kisa:1,g:.7,don:.03})}let i=V((n-.1)%.12/.12);e.p.lerpVectors(e.yv.a,e.yv.c,i),e.v.set(0,0,0)}}},{ad:`Gök Yarığı`,ac:`Havalanıp iki yelpazeyle dev çapraz indirir`,cd:10,sure:1.35,men:18,kay:1,klip:W(`yelpaze`,1.35,[[.16,{...K(20),k:[0,-.3,0]}],[.45,{...K(-22,12),k:[0,.1,0],R:[-.5,.9,-.4,1],L:[.5,.9,-.4,1],...s3},`o`,1.4],[.72,{...K(-26,14),k:[0,.1,0],R:[-.5,.85,-.6,1],L:[.5,.85,-.6,1],...s3}],[.82,{...K(34),k:[0,0,.1],Rk:[.5,-.3,.8,1],Lk:[-.5,-.3,.8,1],fR:[-.14,.3,-.4],Ra:[50,0],fL:[.14,.3,-.3],La:[50,0]},g3,3],[1.1,{...K(20),k:[0,0,0],Rk:[.6,-.4,.6,.9],Lk:[-.6,-.4,.6,.9],...s3}]]),olay:[[.16,(e,t)=>{e.hiz(-3,13),t.duman(e.p,12,.7),e.oy.ses(`zip`,e.p,1.1)}],[.5,e=>{e.hv=1,e.v.set(0,0,0),e.yv.h=e.hp(8),e.hdf&&e.bak(e.hdf.p)}],[.8,(e,t,n)=>{let r=e.on(.8,1),i=e.yv.h.clone().setY(e.yv.h.y+.8),a=i.clone().sub(r),o=a.length();a.normalize(),n.ses(`ruzgar`,r,.7);let s=r.clone(),c=[1,-1].map(n=>t.kesik(s,e.yon,n*.8,4,0xf4fffb,3125424,{t:.8,a:2.4,k:.5,x:Math.asin(V(-a.y,-1,1))})),l=new Set;n.is(V(o/40,.1,.5),t=>{s.addScaledVector(a,40*t);for(let e of c)e.m.position.copy(s),e.y=.3;e.alan(s,2.6,{h:9,it:9,yu:6,savur:1,tip:`kesik`,haric:l})},()=>{e.yv.h,t.catlak(i,4.4,6,7008480),t.dalga(i,6,2.4,0xeafffa,5227708),t.toprak(i,18,1,8),t.sars(.9,i),t.kiv(i,20,0xd8fff4,18),n.ses(`cak`,i,1),e.alan(i,4,{h:6,it:10,yu:9,savur:1,merkez:1,tip:`ruzgar`,haric:l})})}],[.98,e=>{e.hv=0}]]}],koz:{ad:`ALTIN YEL`,ac:`Rüzgâr altına döner`,renk:5234896,toz:3,klip:_3(`yelpaze`,{},{R:[-1,.1,-.2,1],L:[1,.1,-.2,1]})},son:{ad:`BORA KAFESİ`,ac:`Rüzgârdan kafes kurar, içini biçer`,cd:1,sure:2.6,men:20,kay:1,iz:`iki`,klip:W(`yelpaze`,2.6,[[.35,{...K(-10,6),k:[0,.06,0],R:[-.7,.8,.2,1],L:[.7,.8,.2,1],...J}],[.6,{t:[0,360,0],...K(6),k:[0,.1,0],R:[-1,0,.2,1],L:[1,0,.2,1],...s3},`l`],[1.9,{t:[0,2520,0],...K(0),k:[0,.1,0],R:[-1,.1,.1,1],L:[1,.1,.1,1],...s3},`l`],[2.05,{t:[0,2520,0],...K(30),k:[0,-.2,.1],Rk:[.4,-.4,.9,1],Lk:[-.4,-.4,.9,1],...q},g3,3],[2.6,{t:[0,2520,0]}]]),gir(e){e.dmz=2.5},olay:[[.35,(e,t,n)=>{let r=e.hp(8);e.yv.p=r,e.hv=1,e.v.set(0,0,0),t.sek(`kubbe`,r.clone(),{s:7.5,t:1.8,r1:0xeafffa,r2:3125424,pr:[6]}),t.huni(r,7,10,0xeafffa,5227708,1.8),n.ses(`hortum`,r,.7),u3(e,r.clone().setY(r.y+1.5),7.2,1.5,.15,{h:1.9,it:3,yu:3,cek:1,ss:.4,tip:`kesik`,kisa:1,g:.7,dy:6},{fn(t){if(n.her(e,`bk`,.045)){let r=H(E0),i=H(5);v3(e,B(t.x+Math.cos(r)*i,t.y+H(-1,3),t.z+Math.sin(r)*i),H(6),H(1.6,3.2),H(-1.5,1.5),{t:.24}),Math.random()<.4&&n.ses(`kes`,t,H(.9,1.4))}}})}],[2.02,(e,t,n)=>{e.hv=0;let r=e.yv.p;t.carp(.1),t.sars(1.6,r);for(let t of[-.9,.9])v3(e,r.clone().setY(r.y+2),e.yon,10,t,{t:.5,a:2.8});t.kure(r,9,0xffffff,5234896,.5),t.dalga(r,12,5,0xeafffa,5227708,.7),t.catlak(r,7,7,7008480),n.ses(`patla`,r,1.1),e.alan(r.clone().setY(r.y+1.5),8.4,{h:23,it:20,yu:13,savur:1,merkez:1,tip:`ruzgar`,g:2.4,don:.2,kir:1,dy:8})}]]}};var y3=[0xffe07a,0xff6a1a];e3.koz={isim:`Köz`,unvan:`Kor Demirci`,tz:`cekic`,renk:y3,can:130,hiz:7,zor:`Kolay`,ses:.78,silah:[[[0,.3,0],[0,1.3,0]]],erim:1.2,tanit:`Ağır ve ateşli. Her vuruşu yeri sallar.`,yet:[{ad:`Örs`,ac:`Çekici indirir, yerden ateş fışkırır`,cd:8,sure:1.2,men:15,iz:`esyaSag`,klip:W(`cekic`,1.2,[[.38,{...K(-20,14),k:[0,.16,0],Rk:[-.08,.95,-.5,.96],Lk:[.08,.95,-.4,.9],eR:[-60,0,0],...s3}],[.52,{...K(42),k:[0,-.36,.2],Rk:[-.06,-.4,1,1],Lk:[.1,-.4,.95,.92],eR:[22,0,0],fR:[-.26,0,-.34],Ra:[24,0],fL:[.22,0,.3]},g3,3],[.85,{...K(40),k:[0,-.36,.2],Rk:[-.06,-.42,1,1],Lk:[.1,-.42,.95,.92],eR:[22,0,0],fR:[-.26,0,-.34],Ra:[24,0],fL:[.22,0,.3]}]]),olay:[[.52,(e,t,n)=>{let r=e.on(1.9,0);t.catlak(r,3.6,7,0xff7a1a),t.sars(.9,r),t.dalga(r,3.6,1.6,...y3),t.isik(r.clone().setY(r.y+1),0xff8a2a,3,.8),n.ses(`cekic`,r,1),e.alan(r,2.8,{h:10,it:6,yu:10,savur:1,merkez:1,tip:`ates`,g:1.6,don:.12});let i=new Set;d3(e,4,1.9,6,.07,(r,a)=>{t.sutun(r,.85+a*.1,3.4+a*.7,...y3,.55),t.toprak(r,5,.5,5),t.sac(6,r,{tip:6,h:5,yu:9,s:.15,t:.8,r:[0xff8a2a,0xffd36a],g:-8,don:9}),n.ses(`ates`,r,.8+a*.06),e.alan(r,1.9,{h:8,it:5,yu:12,savur:1,tip:`ates`,haric:i})})}]]},{ad:`Kıvılcım Yağmuru`,ac:`Kor parçaları gökten yağar`,cd:11,sure:1.05,men:20,iz:`esyaSag`,klip:W(`cekic`,1.05,[[.22,{...G(-60,12),k:[0,-.26,0],Rk:[-.6,-.5,-.4,.9],Lk:[-.1,-.4,.5,.6]}],[.38,{...G(50,-16,-4),k:[0,.06,.1],Rk:[.2,.8,.8,1],Lk:[.5,.3,.3,.7],eR:[-30,0,0],...q},g3,2.6],[.75,{...G(60,-18,-4),k:[0,.04,.1],Rk:[.3,.95,.4,.95],Lk:[.5,.3,.3,.7],eR:[-40,0,0],...q}]]),olay:[[.36,(e,t,n)=>{let r=e.hp(9),i=e.on(1.6,1.5);t.kiv(i,26,0xffd36a,20,{yon:B(0,14,0)}),t.patlak(i,1.6,...y3),n.ses(`ates`,i,.7);for(let i=0;i<9;i++)n.sonra(.3+i*.13,()=>{let a=i*2.4,o=Math.sqrt(i/9)*4.2,s=e.hdf?.canli&&i<6?e.hdf.p:r,c=B(s.x+Math.cos(a)*o,0,s.z+Math.sin(a)*o);c.y=n.dunya.yer(c.x,c.z,s.y+3),t.taban(c,1.5,0xff8a2a,5904906,.42,[.7,4,2,.5]);let l=c.clone().add(B(-5,17,-3));l3(e,l,c.clone().sub(l),{v:42,nes:`kor`,s:1.5,t:.8,donme:[9,5,3],fn:e=>{t.toz.at(e.g.position.clone(),B(H(-1,1),2,H(-1,1)),{tip:10,s:.6,s2:.2,t:.4,r:0xff6a1a})},bit:r=>{t.patlak(r,2,...y3,.22),t.halka(r,2.4,...y3),t.toprak(r,6,.6,5),t.catlak(r,1.5,3,0xff7a1a),t.sars(.24,r),n.ses(`patla`,r,.5),e.alan(r.setY(r.y+.6),2.1,{h:5,it:4,yu:5,ss:.5,merkez:1,tip:`ates`})}})})}]]},{ad:`Körük`,ac:`Önündekilere alev üfler`,cd:9,sure:1.45,men:8,klip:W(`cekic`,1.45,[[.26,{...K(-16,10),k:[0,-.06,-.1],Rk:[-.7,-.3,-.3,.7],Lk:[.3,.3,.7,.5]}],[.4,{...K(28,6),k:[0,-.2,.14],Rk:[-.8,-.4,-.4,.9],Lk:[.24,.5,.8,.46],...q},g3,2.4],[1.2,{...K(28,6),k:[0,-.2,.14],Rk:[-.8,-.4,-.4,.9],Lk:[.24,.5,.8,.46],...q}]]),olay:[[.38,e=>e.oy.ses(`alev`,e.p,1)]],her(e,t,n,r){if(n<.38||n>1.2)return;e.ifade(`bagir`,.2);let i=e.ileri(B()),a=e.is?e.is.nok(4,0,.06,.16):e.on(.4,1.5);for(let e=0;e<Math.ceil(7*t.ek);e++){let e=H(-.32,.32),n=B(i.x+i.z*e,H(-.14,.16),i.z-i.x*e).multiplyScalar(H(13,19));t.toz.at(a.clone(),n,{tip:10,s:.2,s2:H(.7,1.3),t:H(.35,.55),r:[0xff8a2a,0xe8481a,0xff6a1a][Math.random()*3|0],dr:1.8,g:4})}if(Math.random()<.3&&t.kiv(a,2,0xffd36a,5,{yon:i.clone().multiplyScalar(16)}),t.isik(e.on(3,1.4),0xff8a2a,2,.3),e.oy.her(e,`kor`,.12)){let t=new Set;for(let[n,r]of[[1.7,1.3],[3.6,1.8],[5.8,2.3]])e.alan(e.on(n,1),r,{h:2.1,it:5,yu:1.5,ss:.34,tip:`ates`,kisa:1,g:.55,don:.02,haric:t})}}},{ad:`Harman`,ac:`Çekiçle dönerek ilerler`,cd:9,sure:1.55,men:11,kay:1,iz:`esyaSag`,klip:W(`cekic`,1.55,[[.2,{...G(-80,10),k:[0,-.18,0],Rk:[-.9,0,-.4,1],Lk:[-.6,0,.3,.8],eR:[0,0,40]}],[1.2,{t:[0,1440,0],...K(6),k:[0,-.16,0],R:[-.7,0,.75,1.04],L:[-.1,-.05,.95,.8],eR:[20,0,10],...J},`l`,2],[1.36,{t:[0,1440,0],...G(60,16),k:[0,-.2,.16],Rk:[.4,-.2,.9,1],Lk:[.4,-.1,.5,.6],eR:[20,0,-20],...q},g3,2.8],[1.55,{t:[0,1440,0]}]]),olay:[[1.3,(e,t,n)=>{let r=e.on(1.4,1);t.sars(.7,r),t.dalga(r.clone().setY(e.p.y),4,1.5,...y3),n.ses(`cekic`,r,1),e.alan(r,3,{h:8,it:18,yu:7,savur:1,tip:`ates`,g:1.7,don:.12})}]],her(e,t,n,r){if(n>.2&&n<1.25&&(e.hdf?.canli&&!e.uzak&&e.bak(e.hdf.p),e.hiz(8),e.oy.her(e,`hr`,.13)&&(e.oy.ses(`sav`,e.p,.7),e.alan(e.p.clone().setY(e.p.y+1),2.7,{h:2.6,it:4,ss:.36,tip:`ates`,kisa:1,g:.7,don:.03})),e.is))for(let n=0;n<2;n++)t.toz.at(e.is.nok(19,0,H(.6,1.3),0),B(0,2,0),{tip:10,s:.55,s2:.2,t:.4,r:[0xff8a2a,0xff5a1a][n]})}}],koz:{ad:`YANARDAĞ`,ac:`İçindeki kor taşar`,renk:0xff7a1a,toz:6,klip:_3(`cekic`,{Rk:[-.6,-.4,.5,.8]},{eR:[-60,0,0]})},son:{ad:`KIZIL DÖKÜM`,ac:`Gökten dev erimiş çekiç iner`,cd:1,sure:2.7,men:24,klip:W(`cekic`,2.7,[[.4,{...K(20),k:[0,-.34,0],Rk:[-.5,-.7,.3,.9],Lk:[.4,-.7,.3,.8],...J}],[.62,{...K(-24,20),k:[0,.06,0],R:[-.2,1,.1,1.05],L:[.5,.6,.3,.9],eR:[-20,0,0],...J},g3,2.4],[1.45,{...K(-24,20),k:[0,.04,0],R:[-.2,1,.1,1.05],L:[.4,.8,.3,.9],eR:[-20,0,0],...J}],[1.62,{...K(40),k:[0,-.36,.2],Rk:[-.06,-.5,.9,1],Lk:[.1,-.5,.9,.9],eR:[20,0,0],...q},g3,3],[2.2,{...K(38),k:[0,-.36,.2],Rk:[-.06,-.5,.9,1],Lk:[.1,-.5,.9,.9],eR:[20,0,0],...q}]]),gir(e){e.dmz=2.4},olay:[[.6,(e,t,n)=>{let r=e.hp(10);e.yv.p=r,t.taban(r,7,0xff8a2a,5903368,1.1,[.6,5,1.4,.5]),t.sutun(e.p.clone(),.8,24,...y3,.9),n.ses(`alev`,e.p,.6),e.yv.n=t.nesne(`cekic`,B(r.x,r.y+26,r.z),{s:3.6,t:2.4,gir:.4,cik:.3,ry:e.yon,fn(e,n,i){let a=i<.82?0:V((i-.82)/.2);if(e.g.position.y=r.y+1.9+(i<.82?15+Math.sin(i*4)*.4:15*(1-a*a)),e.g.rotation.x=i<.82?-.5+i*.2:b0(-.35,0,a),i<1.1)for(let n=0;n<2;n++)t.toz.at(e.g.position.clone().add(B(H(-3,3),H(-2,2),H(-3,3))),B(0,5,0),{tip:n?6:10,s:n?.4:.9,s2:1.4,t:.5,r:n?0xffd36a:0xff6a1a})}})}],[1.62,(e,t,n)=>{let r=e.yv.p;t.carp(.1),t.sars(2,r),t.kure(r,10,0xfff0b0,0xff6a1a,.55),t.dalga(r,14,5,...y3,.8),t.catlak(r,9.5,10,0xff7a1a),t.sutun(r,4,20,...y3,1),t.moloz(r,36,.7,3810336,15),t.toprak(r,26,1.5,13),t.sac(50,r,{tip:6,h:14,yu:14,s:.22,t:1.5,r:[0xff8a2a,0xffd36a],g:-12,dr:.6,don:9}),t.isik(r,0xff8a2a,5,1.4),n.ses(`patla`,r,1.3),e.alan(r.clone().setY(r.y+1),10,{h:40,it:18,yu:15,savur:1,merkez:1,tip:`ates`,g:2.5,don:.2,kir:1,dy:6})}]]}};var b3=[0xe8faff,6273258];e3.ayaz={isim:`Ayaz`,unvan:`Buz Patencisi`,tz:`tekme`,renk:b3,can:105,hiz:8.9,zor:`Orta`,ses:1.3,tanit:`En hızlı ayaklar. Düşmanı dondurur.`,yet:[{ad:`Buz Dilimi`,ac:`Tekmesinden buz dalgası çıkar`,cd:7,sure:.95,men:18,iz:`ayakSag`,klip:W(`tekme`,.95,[[.2,{...G(-50,14),k:[0,-.24,0],fR:[-.24,.06,-.5],Ra:[30,0],R:[-.6,-.2,-.5,.9],L:[.5,0,.7,.8]}],[.36,{...G(40,-18,8),k:[0,.02,.1],fR:[.1,.95,.85],Ra:[-10,0],fL:[.05,0,-.1],R:[-.8,.2,-.4,.9],L:[.7,.3,-.2,.9]},g3,2.8],[.6,{...G(50,-14,8),k:[0,0,.1],fR:[.16,.8,.7],Ra:[-10,0],fL:[.05,0,-.1],R:[-.8,.2,-.4,.9],L:[.7,.3,-.2,.9]}]]),olay:[[.32,(e,t,n)=>{n.ses(`buz`,e.p,1),t.kesik(e.on(.6,.9),e.yon,1.45,2,...b3,{t:.3});let r=new Set;d3(e,1.8,1.45,9,.045,(i,a)=>{t.nesne(`kristal`,i.clone().setY(i.y-.15),{s:.55+a*.075,ry:H(6),t:1.2+a*.05,gir:.12,cik:.3}),t.sac(4,i,{tip:4,h:3,yu:6,s:.12,t:.6,r:b3,g:-14,don:9}),a%2&&n.ses(`buz`,i,1.2),e.alan(i.setY(i.y+.5),1.6,{h:10,it:9,yu:8,savur:1,tip:`buz`,haric:r,g:1.2})})}]]},{ad:`Ayna Pist`,ac:`Yeri buz yapar, üstünde kayarak biçer`,cd:11,sure:1.7,men:12,kay:1,iz:`ayakSag`,klip:W(`tekme`,1.7,[[.2,{...K(20),k:[0,-.3,0],fR:[-.24,.3,-.2],R:[-.8,.3,0,.9],L:[.8,.3,0,.9]}],[.3,{...K(14),k:[0,-.24,0],fR:[-.2,0,.1],fL:[.2,0,0],R:[-.8,-.2,.2,.9],L:[.8,-.2,.2,.9]},g3,2.4],[1.3,{t:[0,1080,0],kr:[30,0,10],b:[10,0,0],g:[4,0,0],h:[-30,0,0],k:[0,-.3,0],R:[-1,.1,0,1],L:[1,.1,0,1],fR:[-.4,.5,.5],Ra:[10,0],fL:[.06,0,0]},`l`,1.6],[1.45,{t:[0,1080,0],...G(30,-10),k:[0,.1,.08],fR:[0,1.05,.7],Ra:[-10,0],fL:[.05,.1,-.1],R:[-.9,.4,-.3,1],L:[.9,.4,-.3,1]},g3,2.8],[1.7,{t:[0,1080,0]}]]),olay:[[.28,(e,t,n)=>{let r=e.p.clone();t.taban(r,7.5,0xe8faff,0x9fdcf6,3.4,[.5,2,.12,0]),t.halka(r,8,...b3,.5),n.ses(`buz`,r,.7),n.pist={p:r,t:n.t+3.4,r:7.5,F:e},e.yv.a=e.yon}],[1.42,(e,t,n)=>{let r=e.on(1,1.2);e.alan(r,2.6,{h:7,it:11,yu:11,savur:1,tip:`buz`,g:1.6,don:.12}),t.kesik(r,e.yon,1.4,2.6,...b3),t.nesne(`kristal`,e.on(1.6,-.2),{s:1.3,t:1,gir:.1,cik:.3}),n.ses(`buz`,r,.8)}]],her(e,t,n,r){if(n>.3&&n<1.36){let n=e.hdf;n?.canli&&!e.uzak&&(e.yon+=C0(e.yon,Math.atan2(n.p.x-e.p.x,n.p.z-e.p.z))*(1-Math.exp(-5*r)),e.hy=e.yon),e.hiz(13),e.oy.her(e,`pist`,.16)&&(e.alan(e.p.clone().setY(e.p.y+.8),2.2,{h:2.6,it:2,ss:.4,tip:`buz`,kisa:1,g:.7,don:.03}),e.oy.ses(`sav`,e.p,1.3),t.kesik(B(e.p.x,e.p.y+.7,e.p.z),H(6),.1,1.7,...b3,{t:.2})),Math.random()<.7&&t.toz.at(e.p.clone().setY(e.p.y+.1),B(H(-3,3),H(2,4),H(-3,3)),{tip:4,s:.12,t:.6,r:0xe8faff,g:-10})}}},{ad:`Kar Sarmalı`,ac:`Dönerek göğe yükselir, düşmanı da çeker`,cd:9,sure:1.35,men:7,kay:1,iz:`ayakSag`,klip:W(`tekme`,1.35,[[.16,{...G(-40,20),k:[0,-.34,0]}],[.95,{t:[0,1440,0],kr:[0,0,24],b:[0,0,6],g:[0,0,4],h:[0,0,-20],k:[0,.06,0],R:[-.6,.2,.4,.6],L:[.6,.2,.4,.6],fR:[-.6,.8,.5],Ra:[20,0],fL:[.04,.2,-.05],La:[40,0]},`l`,2],[1.08,{t:[0,1440,0],...K(24),k:[0,0,.1],R:[-.9,.4,-.3,1],L:[.9,.4,-.3,1],fR:[-.05,.2,.8],Ra:[-20,0],fL:[.1,.4,-.2],La:[40,0]},g3,3],[1.35,{t:[0,1440,0]}]]),olay:[[.16,(e,t,n)=>{e.hiz(5,13.5),t.huni(e.p.clone(),2,6.5,...b3,1),n.ses(`ruzgar`,e.p,1.2)}],[1.04,(e,t,n)=>{e.hiz(2,1);let r=e.on(.9,.8);e.alan(r,2.6,{h:8,it:5,yu:-26,savur:1,cak:1,tip:`buz`,g:1.7,don:.13}),t.kesik(r,e.yon,1.5,2.6,...b3)}]],her(e,t,n,r){if(n>.16&&n<1&&(e.v.y=Math.max(e.v.y,1.5),e.oy.her(e,`sarm`,.1)&&(e.alan(e.p.clone().setY(e.p.y+1),2.3,{h:1.7,it:1.5,yu:Math.max(4,e.v.y+1.4),cek:1,ss:.45,tip:`buz`,kisa:1,g:.55,don:.015,dy:2.8}),e.oy.ses(`sav`,e.p,1.2)),Math.random()<.8)){let n=H(E0);t.toz.at(B(e.p.x+Math.cos(n)*1.4,e.p.y+H(1.6),e.p.z+Math.sin(n)*1.4),B(-Math.sin(n)*6,3,Math.cos(n)*6),{tip:4,s:.13,t:.6,r:b3[0],don:8})}}},{ad:`Zemheri`,ac:`Düşmanı buz kütlesinde dondurur`,cd:13,sure:.9,men:15,klip:W(`tekme`,.9,[[.22,{...K(-12,6),k:[0,.1,0],fR:[-.1,.8,.2],Ra:[-10,0],fL:[.06,0,0],R:[-.8,.3,.1,.9],L:[.8,.3,.1,.9]}],[.34,{...K(30),k:[0,-.26,.1],fR:[-.2,0,.3],fL:[.2,0,-.2],Rk:[-.6,-.5,.5,.9],Lk:[.6,-.5,.5,.9]},g3,3],[.66,{...K(26),k:[0,-.26,.1],fR:[-.2,0,.3],fL:[.2,0,-.2],Rk:[-.6,-.5,.5,.9],Lk:[.6,-.5,.5,.9]}]]),olay:[[.34,(e,t,n)=>{let r=e.hp(6);t.catlak(e.on(.4,0),1.6,3,0xbfeaff),t.halka(r,3,...b3,.4),n.ses(`buz`,e.p,.8),n.sonra(.18,()=>{let i=e.hdf?.canli?e.hdf.p.clone():r;for(let e=0;e<5;e++){let n=e*E0/5;t.nesne(`kristal`,B(i.x+Math.cos(n)*1.05,i.y-.2,i.z+Math.sin(n)*1.05),{s:.8,ry:n,t:1.5,gir:.12,cik:.1})}t.sac(16,i,{tip:4,h:5,yu:7,s:.15,t:.8,r:b3,g:-14,don:9}),n.ses(`buz`,i,.6),e.alan(i.setY(i.y+.8),2.1,{h:8,it:0,ss:1.6,dondur:1.35,tip:`buz`,g:1.2,kir:1})})}]]}],koz:{ad:`AK TİPİ`,ac:`Etrafında kar fırtınası döner`,renk:0x9fe0ff,toz:4,klip:_3(`tekme`,{},{})},son:{ad:`BUZUL ÇIĞI`,ac:`Göğe tırmanır, buzdağıyla iner`,cd:1,sure:2.5,men:20,kay:1,iz:`ayakSag`,klip:W(`tekme`,2.5,[[.24,{...K(24),k:[0,-.4,0]}],[.9,{t:[0,1080,0],...K(-6),k:[0,.1,0],R:[-.3,1,.1,1],L:[.3,1,.1,1],fR:[-.06,.12,0],Ra:[60,0],fL:[.06,.12,0],La:[60,0]},`l`],[1.2,{t:[360,1080,0],...K(10),k:[0,.1,0],R:[-.9,.3,0,1],L:[.9,.3,0,1],fR:[-.05,.9,.5],fL:[.1,.3,-.2]}],[1.5,{t:[360,1080,0],kr:[-10,0,0],b:[0,0,0],g:[10,0,0],h:[20,0,0],k:[0,.1,0],R:[-.9,.5,-.3,1],L:[.9,.5,-.3,1],fR:[-.03,-.04,.3],Ra:[40,0],fL:[.12,.5,-.1],La:[40,0]},`s`,2],[2.1,{t:[360,1080,0],...K(30),k:[0,-.4,0],fR:[-.3,0,.4],fL:[.2,0,-.3],R:[-.8,-.3,.2,.9],L:[.8,.3,-.2,.9]}],[2.5,{t:[360,1080,0]}]]),gir(e){e.dmz=2},olay:[[.24,(e,t,n)=>{e.hv=1,e.yv.b=e.p.clone(),e.yv.p=e.hp(8),t.huni(e.p.clone(),2.6,15,...b3,1.2),t.taban(e.yv.p,9,0xe8faff,8375794,1.9,[.5,3,.5,.4]),n.ses(`ruzgar`,e.p,.8)}],[1.22,e=>{e.oy.ses(`atil`,e.p,1.3)}],[1.55,(e,t,n)=>{e.hv=0;let r=e.yv.p;e.p.copy(r),t.carp(.1),t.sars(1.8,r),t.kure(r,9,...b3,.5),t.dalga(r,12,4,...b3,.7),t.catlak(r,8,8,0xbfeaff),n.ses(`patla`,r,1.1),n.ses(`buz`,r,.5);for(let e=0;e<16;e++){let i=e?1.8+e%3*2.4:0,a=e*2.4,o=B(r.x+Math.cos(a)*i,0,r.z+Math.sin(a)*i);o.y=n.dunya.h(o.x,o.z)-.3,n.sonra(i*.02,()=>t.nesne(`kristal`,o,{s:e?1.5+H(.8):3,ry:a,t:1.7+H(.3),gir:.14,cik:.4}))}t.sac(50,r,{tip:4,h:13,yu:13,s:.22,t:1.4,r:b3,g:-14,don:9,dr:.6}),e.alan(r.clone().setY(r.y+1),9.4,{h:37,it:14,yu:14,savur:1,merkez:1,tip:`buz`,g:2.4,don:.2,kir:1,dy:8})}]],her(e,t,n,r){if(n<.24||n>1.55||!e.yv.p)return;let i=e.yv.b,a=e.yv.p;if(n<1.22){let t=V((n-.24)/.9);e.p.set(i.x,i.y+15*(1-(1-t)**2),i.z)}else{let r=V((n-1.22)/.32);e.p.set(b0(i.x,a.x,r),b0(i.y+15,a.y,r*r),b0(i.z,a.z,r)),e.bak(a);for(let n=0;n<3;n++)t.toz.at(e.p.clone().add(B(H(-.5,.5),H(1),H(-.5,.5))),B(0,7,0),{tip:n?4:0,s:.3,s2:.7,t:.5,r:b3[n%2]})}e.v.set(0,0,0)}}};var x3=[0xffe08a,0xff8a3a],S3=(e,t,n,r,i=.4)=>e.oy.fx.sek(`halka`,t,{q:n,s:r,t:i,r1:x3[0],r2:x3[1],pr:[.28]});e3.gumbur={isim:`Gümbür`,unvan:`Davulcu`,tz:`davul`,renk:x3,can:140,hiz:6.9,zor:`Orta`,ses:.7,silah:[[[0,.1,0],[0,.48,0]],[[0,.1,0],[0,.5,0]]],tanit:`Ritimle vurur, ses dalgasıyla savurur.`,salla(e,t){e[1]+=Math.abs(Math.sin(t*4.6))*.02,e[5]+=Math.sin(t*4.6)*.035,e[17]+=Math.sin(t*9.2)*.03},yet:[{ad:`GÜM!`,ac:`Davuldan ileri ses topu atar`,cd:6,sure:.95,men:18,klip:W(`davul`,.95,[[.24,{...K(-18,12),k:[0,.06,-.06],R:[-.5,.95,-.2,1],L:[.6,-.3,.5,.7],eR:[-80,0,0]}],[.36,{...K(16),k:[0,-.18,.06],Rk:[-.1,-.45,.9,.8],Lk:[.5,-.3,.6,.7],eR:[30,0,0],...J},g3,3],[.62,{...K(-6),k:[0,-.08,0],Rk:[-.5,.3,.6,.9],Lk:[.6,.1,.6,.8],...J}]]),olay:[[.36,(e,t,n)=>{let r=e.on(1.1,1.05),i=e.yon;n.ses(`davul`,r,1),t.patlak(r,1.6,...x3,.2,10),t.sars(.45,r);let a=c3(Math.PI/2,i,0),o=e.ileri(B()),s=new Set,c=0,l=0;n.is(.42,t=>{c+=t;let n=c*30;if(n>l*2.4){l++;let t=r.clone().addScaledVector(o,n);S3(e,t,a,1.2+n*.2,.32),e.alan(t,1.5+n*.15,{h:9,it:17,yu:6,savur:1,tip:`davul`,haric:s,g:1.4})}})}]]},{ad:`Tokmak Yağmuru`,ac:`Önündekine durmadan davul gibi vurur`,cd:9,sure:1.6,men:6,kay:1,iz:`iki`,klip:(()=>{let e=[];for(let t=0;t<9;t++){let n=t%2;e.push([.16+t*.125,{...G(n?-30:30,16),k:[0,-.12+t%2*.03,.08],Rk:n?[-.5,.8,.1,.8]:[.05,-.1,1,1.02],Lk:n?[-.05,-.1,1,1.02]:[.5,.8,.1,.8],eR:[n?-70:30,0,0],eL:[n?30:-70,0,0],...q},`s`,2.4])}return e.push([1.3,{...K(-16,12),k:[0,.04,0],R:[-.4,.95,-.3,1],L:[.4,.95,-.3,1],eR:[-80,0,0],eL:[-80,0,0]}],[1.4,{...K(28),k:[0,-.24,.14],Rk:[-.12,-.1,1,1.04],Lk:[.12,-.1,1,1.04],eR:[30,0,0],eL:[30,0,0],...q},g3,3]),W(`davul`,1.6,e)})(),olay:[...Array.from({length:9},(e,t)=>[.16+t*.125,(e,n,r)=>{let i=e.on(1.3,1.1);e.hdf?.canli&&!e.uzak&&(e.bak(e.hdf.p),e.hiz(e.hdf.p.distanceTo(e.p)>1.7?7:1.5)),e.alan(i,1.7,{h:1.8,it:1.8,ss:.4,tip:`davul`,kisa:1,g:.6,don:.02,yan:t%2?`sag`:`sol`}),r.ses(`davulk`,i,1+t*.05)}]),[1.4,(e,t,n)=>{let r=e.on(1.4,1);n.ses(`davul`,r,.9),e.alan(r,2.4,{h:6,it:17,yu:7,savur:1,tip:`davul`,g:1.7,don:.13,kir:1}),t.sars(.6,r),S3(e,r,c3(Math.PI/2,e.yon,0),3)}]]},{ad:`Halay Başı`,ac:`Ritimle etraftakileri yanına çeker, savurur`,cd:12,sure:1.7,men:11,klip:W(`davul`,1.7,[[.2,{...K(-8),k:[0,.02,0],R:[-.8,.6,.2,.95],L:[.8,.6,.2,.95],...J}],[.45,{...K(8,0),k:[.1,-.12,0],kr:[8,0,10],R:[-.7,-.4,.5,.8],L:[.8,.7,.2,.95],fR:[-.1,.3,.1],fL:[.2,0,0]}],[.7,{...K(8,0),k:[-.1,-.12,0],kr:[8,0,-10],L:[.7,-.4,.5,.8],R:[-.8,.7,.2,.95],fL:[.1,.3,.1],fR:[-.2,0,0]}],[.95,{...K(8,0),k:[.1,-.12,0],kr:[8,0,10],R:[-.7,-.4,.5,.8],L:[.8,.7,.2,.95],fR:[-.1,.3,.1],fL:[.2,0,0]}],[1.18,{...K(-20,12),k:[0,.1,0],R:[-.4,1,-.2,1],L:[.4,1,-.2,1],eR:[-80,0,0],eL:[-80,0,0],...s3}],[1.3,{...K(30),k:[0,-.3,.06],Rk:[-.3,-.5,.8,1],Lk:[.3,-.5,.8,1],...J},g3,3]]),olay:[...[.2,.45,.7,.95].map((e,t)=>[e,(e,n,r)=>{let i=e.p.clone();n.halka(i,9.5-t,...x3,.5,.2),n.taban(i,9-t,x3[0],x3[1],.3,[.85,1,2,.5]),n.sac(6,e.gogus(),{tip:9,h:6,yu:3,s:.28,t:.9,r:[0xffd36a,0xff8a4a,7000264],g:1,dr:2}),r.ses(`davulk`,i,.8+t*.1),e.alan(i.clone().setY(i.y+1),9.5,{h:1.8,it:12,yu:2,cek:1,ss:.5,tip:`davul`,kisa:1,g:.5,don:0,dy:4})}]),[1.3,(e,t,n)=>{let r=e.p.clone();n.ses(`davul`,r,.8),t.dalga(r,6,2.4,...x3),t.catlak(r,3.6,5),t.sars(.9,r),e.alan(r.clone().setY(r.y+1),4.8,{h:9,it:17,yu:9,savur:1,merkez:1,tip:`davul`,g:1.7,don:.12})}]]},{ad:`Zelzele`,ac:`Üç katlı yer dalgası yayar`,cd:11,sure:1.35,men:10,klip:W(`davul`,1.35,[[.26,{...K(-14,10),k:[0,.3,0],R:[-.4,1,-.2,1],L:[.4,1,-.2,1],eR:[-80,0,0],eL:[-80,0,0],...s3}],[.38,{...K(40),k:[0,-.4,.06],Rk:[-.4,-.75,.7,1],Lk:[.4,-.75,.7,1],...J},g3,3],[1,{...K(36),k:[0,-.38,.06],Rk:[-.4,-.75,.7,1],Lk:[.4,-.75,.7,1],...J}]]),olay:[[.38,(e,t,n)=>{let r=e.p.clone();t.catlak(r,5,6),n.ses(`cak`,r,1.1),[0,1,2].forEach(i=>n.sonra(i*.2,()=>{let a=4+i*3.2;t.dalga(r,a,1.4+i*.5,t.zemRenk(r),x3[1],.45),t.sars(.7,r),n.ses(`davul`,r,.8+i*.12);let o=new Set;for(let e of n.dl)e.p.distanceTo(r)<a-3.4&&i&&o.add(e);for(let e=0;e<8+i*4;e++){let o=e*E0/(8+i*4),s=B(r.x+Math.cos(o)*(a-1.2),0,r.z+Math.sin(o)*(a-1.2));s.y=n.dunya.h(s.x,s.z),t.toprak(s,2,.6,5)}e.alan(r.clone().setY(r.y+.6),a,{h:6,it:7,yu:8,savur:1,merkez:1,tip:`davul`,haric:o,dy:1.9})}))}]]}],koz:{ad:`BAŞ DAVULCU`,ac:`Her adımı güm güm öter`,renk:0xffb03a,toz:9,klip:_3(`davul`,{R:[-.5,.8,.2,.9],L:[.5,.8,.2,.9]},{})},son:{ad:`GÖK GÜMBÜRTÜSÜ`,ac:`Dev davul iner, üç kez güm eder`,cd:1,sure:3,men:22,klip:W(`davul`,3,[[.3,{...K(-20,16),k:[0,.1,0],R:[-.4,1,0,1],L:[.4,1,0,1],...J}],[.9,{...K(20),k:[0,-.2,0],Rk:[-.3,-.4,.8,.9],Lk:[.3,-.4,.8,.9],...J},g3,2.4],...[1.1,1.5,1.9].flatMap((e,t)=>[[e,{...K(-20,14),k:[0,.1+t*.1,0],R:[-.4,1,-.3,1],L:[.4,1,-.3,1],eR:[-80,0,0],eL:[-80,0,0],...J}],[e+.16,{...K(34),k:[0,-.3,.06],Rk:[-.2,-.4,.9,1],Lk:[.2,-.4,.9,1],...J},g3,3]]),[2.5,{...K(20),k:[0,-.2,.06],Rk:[-.3,-.4,.9,.9],Lk:[.3,-.4,.9,.9],...J}]]),gir(e){e.dmz=2.8},olay:[[.3,(e,t,n)=>{let r=e.hp(9);e.yv.p=r,t.taban(r,7.5,...x3,1,[.6,3,1,.5]),n.ses(`ruzgar`,r,.6),e.yv.n=t.nesne(`davul`,B(r.x,r.y+22,r.z),{s:4.6,t:2.4,gir:.3,cik:.3,fn(t,i,a){let o=V((a-.1)/.5);t.g.position.y=r.y+2.6+20*(1-o*o);let s=e.yv.vz?Math.max(0,1-(n.t-e.yv.vz)*5):0;t.g.scale.set(t.S*t.sc*(1+s*.22),t.S*t.sc*(1-s*.3),t.S*t.sc*(1+s*.22))}})}],[.9,(e,t,n)=>{let r=e.yv.p;t.sars(1,r),t.toprak(r,20,1.2,10),t.catlak(r,7,8),n.ses(`cak`,r,1.2),e.alan(r.clone().setY(r.y+1),6.5,{h:8,it:3,ss:1,merkez:1,tip:`davul`,g:1.4,dy:5})}],...[1.26,1.66,2.06].map((e,t)=>[e,(e,n,r)=>{let i=e.yv.p;e.yv.vz=r.t,n.sars(1.1+t*.4,i),n.dalga(i,8+t*3.4,3+t*1.3,...x3,.6),n.halka(i,10+t*4,...x3,.5),n.kure(i.clone().setY(i.y+2),6+t*2.4,...x3,.4),n.sac(16,i.clone().setY(i.y+4),{tip:9,h:11,yu:7,s:.5,t:1.2,r:[0xffd36a,0xff8a4a,7000264],g:-4,dr:1.4}),r.ses(`davul`,i,.7-t*.08),t===2&&(n.carp(.1),r.ses(`patla`,i,1)),e.alan(i.clone().setY(i.y+1),9+t,{h:t===2?16:8,it:t===2?20:2,yu:t===2?13:5,savur:t===2,ss:.7,merkez:1,tip:`davul`,g:1.4+t*.5,don:.1+t*.05,kir:1,dy:6})}])]}};var C3=(e,t,n)=>W(e,1.1,[[.25,{...K(24),k:[0,-.26,0],...J,...t},`o`],[.88,{...K(28),k:[0,-.3,0],...J,...t},`s`],[.98,{...K(-14,4),k:[0,.02,0],...J,R:[-.9,.35,.1,1],L:[.9,.35,.1,1],...n},`x`,2.6]]),w3=[0xc8f8ff,3126488],T3=(e,t,n,r=6,i=.18)=>e.sac(n,t,{tip:5,h:r,yu:r*1.2,s:i,t:.9,r:[0xffffff,9430774,4178140],g:-17,kub:1,dr:.5,uz:1.5});e3.mercan={isim:`Mercan`,unvan:`Çapa Reisi`,tz:`capa`,renk:w3,can:120,hiz:7.7,zor:`Orta`,ses:1.08,silah:[[[0,.4,0],[0,1.25,0]]],erim:1.2,tanit:`Çapasını atıp çeker, dalgayla süpürür.`,yet:[{ad:`Çapa At`,ac:`Zincirli çapa uzaktakini yakalar, çeker`,cd:8,sure:1.25,men:22,klip:W(`capa`,1.25,[[.24,{...G(-80,0,6),k:[0,-.1,-.04],Rk:[-.8,.6,-.6,1],Lk:[.2,.1,.9,.8],eR:[-30,0,0]}],[.34,{...G(60,14),k:[0,-.14,.16],Rk:[.05,.1,1,1.05],Lk:[.6,.1,-.4,.8],eRb:0,yR:0,...q},`x`,2.8],[.62,{...G(50,12),k:[0,-.14,.16],Rk:[.05,.1,1,1],Lk:[.4,.1,.6,.6],eRb:0,...q}],[.82,{...G(-60,-14),k:[0,-.16,-.14],Rk:[-.5,-.1,.1,.5],Lk:[-.1,-.1,.8,.5],eRb:0,fR:[-.2,0,-.3],fL:[.2,0,.34]},`x`,2.4],[1.05,{...G(-50,-8),eRb:0,k:[0,-.12,-.1],Rk:[-.5,-.1,.1,.5],Lk:[-.1,-.1,.8,.5]}]]),olay:[[.33,(e,t,n)=>{n.ses(`zincir`,e.p,1);let r=l3(e,e.on(1,1.3),e.hdf?.canli?e.hdf.gogus().sub(e.on(1,1.3)):e.ileri(B()),{v:46,nes:`capa`,s:1.1,t:.42,r:1.1,gir:.01,don:0,fn:e=>{e.g.rotation.x+=Math.PI/2},bit(t){e.yv.uc=t}});e.yv.e=r,h3(e,()=>e.el(`elSag`),()=>e.yv.uc&&!e.yv.tut?e.yv.uc:e.yv.tut?e.yv.tut.gogus():r.g.position,.85),n.is(.42,()=>{if(e.yv.tut||e.yv.uc)return;let i=r.g.position;for(let a of n.dl)if(a!==e&&a.takim!==e.takim&&a.canli&&!(a.dmz>0)&&a.p.clone().setY(a.p.y+1).distanceTo(i)<1.5){e.yv.tut=a,r.bitti=1,e.yv.uc=i.clone(),t.patlak(i,1.2,0xffffff,w3[1]),n.ses(`zincir`,i,.7),e.alan(i,1.6,{h:6,it:0,ss:.8,tip:`su`});break}})}],[.76,(e,t,n)=>{let r=e.yv.tut;if(r){let n=r.p.distanceTo(e.p);e.tek(r,{h:5,it:-Math.min(26,n*2.7),yu:5.5,ss:.9,tip:`su`,g:.9,kir:1}),t.duman(r.p,8,.6,0xe8f8ff,3)}n.ses(`zincir`,e.p,1.3)}]]},{ad:`Dalga`,ac:`Önündekileri dalgayla sürükler`,cd:9,sure:1.05,men:15,iz:`esyaSag`,klip:W(`capa`,1.05,[[.26,{...G(-70,16),k:[0,-.24,-.04],Rk:[-.7,-.5,-.6,1],Lk:[.2,-.1,.9,.7]}],[.42,{...G(60,-8,-4),k:[0,-.04,.16],Rk:[.3,.4,.9,1.02],Lk:[.6,.2,-.4,.9],eR:[30,0,0],...q},`x`,2.8],[.75,{...G(80,-10,-4),k:[0,-.04,.16],Rk:[.6,.7,.5,1],Lk:[.6,.2,-.4,.9],...q}]]),olay:[[.38,(e,t,n)=>{n.ses(`dalga`,e.p,1),e.yon;let r=e.ileri(B()),i=e.p.clone(),a=new Set,o=0;n.is(.75,s=>{o+=s;let c=1.2+o*19,l=Math.min(1,o*5)*(o>.55?1-(o-.55)*4.4:1),u=B(i.x+r.x*c,0,i.z+r.z*c);u.y=n.dunya.yer(u.x,u.z,i.y+3);for(let e=-4;e<=4;e++){let n=e*.62,i=B(u.x+r.z*n,u.y+H(.4),u.z-r.x*n);for(let e=0;e<Math.ceil(2*t.ek);e++)t.toz.at(i.clone(),B(r.x*15+H(-1,1),H(4,8.5)*l,r.z*15+H(-1,1)),{tip:e?5:0,s:e?.26:.55*l,s2:e?.3:1.1*l,t:.4,r:[3126488,8379632,0xffffff][Math.random()*3|0],g:-14,dr:.8})}e.alan(u.setY(u.y+.9),2.5,{h:10,it:17,yu:7,savur:1,tip:`su`,haric:a,g:1.3,dy:2.6})})}]]},{ad:`Girdap`,ac:`Yerde su girdabı açar, içine çeker`,cd:12,sure:.95,men:18,klip:W(`capa`,.95,[[.24,{...G(-30,10),k:[0,-.1,0],Rk:[-.4,.9,-.1,1],Lk:[.4,.9,.1,1]}],[.38,{...K(34),k:[0,-.3,.1],Rk:[-.2,-.6,.8,1],Lk:[.5,-.2,.6,.9],eR:[30,0,0],...q},`x`,2.8],[.7,{...K(30),k:[0,-.3,.1],Rk:[-.2,-.6,.8,1],Lk:[.5,-.2,.6,.9],eR:[30,0,0],...q}]]),olay:[[.38,(e,t,n)=>{let r=e.hp(7);t.taban(r,5,9430774,2066104,2.3,[.45,7,-1.6,0]),t.halka(r,5.4,...w3,.4),n.ses(`dalga`,r,.7),u3(e,r.clone().setY(r.y+.8),4.8,1.9,.16,{h:1.3,it:6.5,cek:1,ss:.36,tip:`su`,kisa:1,g:.4,don:0,dy:2.6},{fn(e,n){if(Math.random()<n*50*t.ek){let n=H(E0),r=H(1,4.6);t.toz.at(B(e.x+Math.cos(n)*r,e.y-.6,e.z+Math.sin(n)*r),B(-Math.sin(n)*6-Math.cos(n)*3,2.5,Math.cos(n)*6-Math.sin(n)*3),{tip:5,s:.16,t:.5,r:0xe8fcff,g:-8})}}}),n.sonra(1.95,()=>{t.sutun(r,1.8,7,...w3,.6),T3(t,r,26,9,.24),n.ses(`su`,r,1),e.alan(r.clone().setY(r.y+1.5),3.2,{h:7,it:4,yu:14,savur:1,merkez:1,tip:`su`,g:1.5,dy:5})})}]]},{ad:`Fıskiye`,ac:`Düşmanın altından su fışkırtır`,cd:9,sure:.95,men:18,klip:W(`capa`,.95,[[.2,{...K(20),k:[0,-.3,0],Rk:[-.5,-.7,.4,.9],Lk:[.5,-.7,.4,.9],...J}],[.34,{...K(-16,14),k:[0,.02,0],Rk:[-.3,.95,.3,1.02],Lk:[.3,.95,.3,1.02],...J},`x`,2.8],[.65,{...K(-14,12),k:[0,.02,0],Rk:[-.3,.95,.3,1.02],Lk:[.3,.95,.3,1.02],...J}]]),olay:[[.3,(e,t,n)=>{let r=e.hp(6),i=[r],a=e.ileri(B());for(let e of[1,2])i.push(r.clone().addScaledVector(a,e*3));i.forEach((i,a)=>n.sonra(a*.16,()=>{i.y=n.dunya.yer(i.x,i.z,r.y+3),t.taban(i,1.9,...w3,.3,[.5,4,3,0]),n.sonra(.14,()=>{t.sutun(i,1.25,8,...w3,.75,{f:6,h:20}),T3(t,i,16,7),t.halka(i,3,...w3),n.ses(`su`,i,.8),e.alan(i.clone().setY(i.y+1.6),2,{h:a?6:9,it:1,yu:15,savur:1,tip:`su`,g:1.2,dy:3.6})})}))}]]}],koz:{ad:`DERİN AKINTI`,ac:`Etrafında deniz kabarır`,renk:4182256,toz:5,klip:C3(`capa`,{},{})},son:{ad:`DEV DALGA`,ac:`Karaya koca bir dalga çıkar`,cd:1,sure:2.4,men:26,klip:W(`capa`,2.4,[[.35,{...K(24),k:[0,-.34,0],Rk:[-.6,-.7,.2,1],Lk:[.6,-.7,.2,1],...J}],[.8,{...K(-22,18),k:[0,.06,0],Rk:[-.4,1,.1,1.04],Lk:[.4,1,.1,1.04],...J},`s`,1.5],[1,{...K(24),k:[0,-.2,.16],Rk:[-.1,.2,1,1.04],Lk:[.2,.2,1,1.04],eR:[90,0,0],...q},`x`,3],[1.9,{...K(20),k:[0,-.2,.16],Rk:[-.1,.2,1,1.04],Lk:[.2,.2,1,1.04],eR:[90,0,0],...q}]]),gir(e){e.dmz=2.2},olay:[[.35,(e,t,n)=>{let r=e.p.clone();t.taban(r,6,...w3,1.6,[.5,6,1.4,0]),n.ses(`dalga`,r,.5)}],[.95,(e,t,n)=>{let r=e.yon,i=e.ileri(B()),a=e.p.clone().addScaledVector(i,-5),o=new Set;t.carp(.09),n.ses(`patla`,e.p,.7),n.ses(`dalga`,e.p,.6);let s=E3(),c=e6(),l=new Ss(s,c);l.frustumCulled=!1,l.rotation.y=r,n.sahne.add(l);let u=0;n.is(1.5,r=>{u+=r;let s=u*23,d=Math.min(1,u*3.4)*(u>1.15?Math.max(.01,1-(u-1.15)*2.8):1),f=B(a.x+i.x*s,0,a.z+i.z*s);f.y=b0(a.y,n.dunya.h(f.x,f.z),.8),l.position.copy(f),l.scale.set(9.5,8.5*d,6),c.uniforms.t.value=u,t.sars(.5,f);for(let e=0;e<Math.ceil(9*t.ek);e++){let n=H(-9,9),r=B(f.x+i.x*3+i.z*n,f.y+H(1),f.z+i.z*3-i.x*n);t.toz.at(r,B(i.x*20+H(-3,3),H(3,11),i.z*20+H(-3,3)),{tip:e%2?5:0,s:e%2?.3:.6,s2:e%2?.3:1.7,t:.6,r:[0xffffff,0xc8f8ff,8379632][e%3],g:-12,dr:.8})}for(let t of[-6,0,6])e.alan(B(f.x+i.z*t,f.y+2,f.z-i.x*t),4.4,{h:38,it:26,yu:12,savur:1,tip:`su`,g:2.3,don:.16,kir:1,haric:o,dy:6})},()=>{l.removeFromParent(),s.dispose(),c.dispose()})}]]}};var E3=()=>{let e=new yo,t=[],n=[],r=[];for(let e=0;e<=30;e++)for(let r=0;r<=14;r++){let i=e/30*2-1,a=r/14,o=Math.sin(a*1.9)*1.02,s=a<.55?-.9+a*1.1:-.295+(a-.55)*2.6-(a-.55)**2*.6;t.push(i,o*(1-Math.abs(i)**4*.55),s),n.push(e/30,a)}for(let e=0;e<30;e++)for(let t=0;t<14;t++){let n=e*15+t;r.push(n,n+1,n+14+1,n+1,n+14+2,n+14+1)}return e.setAttribute(`position`,new R(t,3)),e.setAttribute(`uv`,new R(n,2)),e.setIndex(r),e},e6=()=>new ef({side:2,uniforms:{t:{value:0}},vertexShader:`varying vec2 vU; uniform float t; void main(){ vU=uv; vec3 p=position; p.y*=1.+.09*sin(uv.x*22.+t*9.)+.05*sin(uv.x*51.-t*13.); p.z+=.06*sin(uv.x*17.+t*7.)*uv.y; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,fragmentShader:`varying vec2 vU; uniform float t; float hs(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); } float nz(vec2 p){ vec2 i=floor(p),f=p-i; f=f*f*(3.-2.*f); return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y); } void main(){ float n=nz(vec2(vU.x*22.,vU.y*7.-t*7.)),n2=nz(vec2(vU.x*60.,vU.y*3.-t*9.)); vec3 c=mix(vec3(.03,.28,.52),vec3(.08,.50,.72),smoothstep(.2,.24,vU.y+n*.2)); c=mix(c,vec3(.22,.72,.86),smoothstep(.5,.54,vU.y+n*.25)); c=mix(c,vec3(.6,.93,1.),step(.68,n)*.7); c=mix(c,vec3(1.),smoothstep(.8,.83,vU.y+n2*.22)); if(vU.y>.93&&n2<(vU.y-.93)*12.) discard; gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
}`}),t6=[0xffe9a0,15764e3];e3.hurda={isim:`Hurda`,unvan:`Hurdacı Mucit`,tz:`eldiven`,renk:t6,can:115,hiz:7.9,zor:`Kolay`,ses:1.38,tanit:`Yaylı eldiven, bomba, roketli çanta.`,yet:[{ad:`Yaylı Fırlat`,ac:`Eldiven yayla uzağa fırlar`,cd:6,sure:.95,men:15,klip:W(`eldiven`,.95,[[.26,{...G(-80,10),k:[0,-.2,-.12],Rk:[-.35,-.05,-.95,.7],Lk:[.05,.08,1,.95]}],[.34,{...G(66,12),k:[0,-.14,.18],Rk:[.02,.05,1,1.06],Lk:[.5,-.1,-.4,.6],...q},`x`,3],[.72,{...G(60,10),k:[0,-.14,.16],Rk:[.02,.05,1,1.04],Lk:[.5,-.1,-.4,.6],...q}]]),olay:[[.33,(e,t,n)=>{n.ses(`yay`,e.p,1),t.patlak(e.on(1.1,1.2),.9,...t6);let r=e.yon,i=new Set,a=0,o=e.hdf,s=e.ileri(B()),c=new Ss(n6(),new is({color:9082020}));c.frustumCulled=!1,n.sahne.add(c),e.esya=[{p:B(),q:c3(0,r,0),s:1.7},0];let l=B();n.is(.42,n=>{a+=n;let r=a<.13?a/.13:a<.2?1:Math.max(0,1-(a-.2)/.2),u=r*12.5,d=e.el(`elSag`);l.copy(d).addScaledVector(s,.5+u),o?.canli&&(l.y=b0(d.y,o.p.y+1.1,r)),e.esya&&(e.esya[0].p.copy(l).addScaledVector(s,-.12),e.esya[0].q.setFromRotationMatrix(new dr().makeBasis(B(s.z,0,-s.x),B(0,1,0),s))),c.position.copy(d),c.quaternion.setFromUnitVectors(B(0,0,1),B().subVectors(l,d).normalize()),c.scale.set(1,1,Math.max(.05,l.distanceTo(d))),a<.22&&e.alan(l,1.3,{h:12,it:19,yu:6.5,savur:1,tip:`demir`,g:1.7,don:.12,haric:i}).length&&(t.sars(.5,l),a<.13&&(a=.13)),a>.4&&(e.esya=0)},()=>{e.esya=0,c.removeFromParent(),c.geometry.dispose(),c.material.dispose()})}]],bit(e){e.esya=0}},{ad:`Çıngırak Bomba`,ac:`Üç bomba atar, seker ve patlar`,cd:9,sure:.95,men:17,klip:W(`eldiven`,.95,[[.18,{...G(50,-4),Lk:[.6,.6,-.6,.9],Rk:[-.3,-.2,.6,.6]}],[.28,{...G(-50,14),k:[0,-.1,.12],Lk:[-.1,.2,1,1.04],Rk:[-.5,-.2,-.2,.6],...q},`x`,2.8],[.4,{...G(50,-4),Lk:[.6,.6,-.6,.9]}],[.5,{...G(-50,14),k:[0,-.1,.12],Lk:[-.1,.2,1,1.04],...q},`x`,2.8],[.7,{...G(-40,14),k:[0,-.1,.1],Lk:[-.1,.1,1,1],...q}]]),olay:[.26,.48,.54].map((e,t)=>[e,(e,n,r)=>{let i=e.el(`elSol`),a=e.hp(8).clone().sub(i),o=a.y+.8;a.y=0;let s=V(a.length()+(t-1)*.5,1,17),c=.22+s*.034,l=s/c,u=(o+11*c*c)/c;a.normalize().applyAxisAngle(B(0,1,0),[0,.16,-.16][t]),r.ses(`sav`,i,1.3);let d=Math.hypot(l,u);l3(e,i,B(a.x*l,u,a.z*l),{v:d,g:22,nes:`bomba`,s:.85,t:.95+t*.06,sek:2,donme:[8,3,5],yk:.3,r:.6,fn:t=>{n.toz.at(t.g.position.clone().add(B(0,.45,0)),B(H(-1,1),2,H(-1,1)),{tip:6,s:.09,t:.3,r:0xffc24a});for(let i of r.dl)i!==e&&i.takim!==e.takim&&i.canli&&i.p.clone().setY(i.p.y+.9).distanceTo(t.g.position)<1.1&&(t.bitti||=(setTimeout(()=>0),r6(e,n,r,t.g.position.clone()),1))},bit:t=>r6(e,n,r,t)})}])},{ad:`Roketli Çanta`,ac:`Çantasını ateşleyip kafa atar gibi uçar`,cd:10,sure:1.15,men:18,kay:1,iz:`esyaSag`,klip:W(`eldiven`,1.15,[[.24,{...K(30),k:[0,-.34,-.06],Rk:[-.3,-.1,.8,.5],Lk:[.4,-.7,-.5,.8]}],[.36,{...K(58,-10),k:[0,-.1,0],Rk:[0,.3,1,1.05],Lk:[.6,-.3,-.8,1],fR:[-.1,.3,-.6],Ra:[60,0],fL:[.1,.34,-.7],La:[60,0]},`x`,2.4],[.86,{...K(60,-10),k:[0,-.1,0],Rk:[0,.3,1,1.05],Lk:[.6,-.3,-.8,1],fR:[-.1,.3,-.6],Ra:[60,0],fL:[.1,.34,-.7],La:[60,0]}],[.98,{...K(-10),k:[0,-.2,0],R:[-.7,.1,.4,.9],L:[.7,.1,.4,.9],...J}]]),olay:[[.08,e=>e.oy.ses(`fitil`,e.p,1)],[.32,(e,t,n)=>{n.ses(`roket`,e.p,1),t.toprak(e.p,14,.9,6),e.yv.h=new Set,e.hv=1}],[.88,(e,t)=>{e.yv.h=0,e.hv=0,e.hiz(4,3)}]],her(e,t,n,r){if(n<.32){t.toz.at(e.p.clone().setY(e.p.y+.8),B(H(-2,2),1,H(-2,2)),{tip:0,s:.2,s2:.6,t:.5,r:0xe0d6c8});return}if(!e.yv.h)return;let i=e.hdf;i?.canli&&!e.uzak&&e.p.distanceTo(i.p)>2?(e.yon+=C0(e.yon,Math.atan2(i.p.x-e.p.x,i.p.z-e.p.z))*(1-Math.exp(-7*r)),e.hy=e.yon,e.v.y=V((i.p.y-e.p.y)*4,-8,8)):e.v.y*=.9,e.hiz(25,e.v.y);let a=e.on(-.5,1);for(let n=0;n<3;n++)t.toz.at(a.clone(),e.ileri(B()).multiplyScalar(-H(6,13)).add(B(H(-1,1),H(-1,1),H(-1,1))),{tip:n<2?10:0,s:.34,s2:n?.8:.6,t:.4,r:[0xff8a2a,0xff5a1a,0xe8e0d4][n],dr:1});e.alan(e.on(.9,.9),1.4,{h:12,it:21,yu:8,savur:1,tip:`demir`,g:1.7,don:.11,kir:1,haric:e.yv.h}).length&&(t.sars(.7,e.p),t.patlak(e.on(1.2,1),2.4,...t6),e.oy.ses(`patla`,e.p,.6))}},{ad:`Mıknatıs`,ac:`Hurda ve düşmanları çeker, patlatır`,cd:12,sure:1.6,men:9,klip:W(`eldiven`,1.6,[[.24,{...K(-10),k:[0,-.06,0],Rk:[-.2,1,.2,1.05],Lk:[.5,.1,.5,.8],...J}],[1.1,{...K(-14,8),k:[0,-.02,0],Rk:[-.2,1,.2,1.05],Lk:[.6,.3,.4,.9],eRb:1.25,...J}],[1.24,{...K(40),k:[0,-.36,.1],Rk:[-.1,-.6,.85,1.02],Lk:[.6,.2,-.4,.8],eRb:1.4,...q},`x`,3],[1.45,{...K(36),k:[0,-.36,.1],Rk:[-.1,-.6,.85,1.02],Lk:[.6,.2,-.4,.8],eRb:1.1,...q}]]),olay:[[.22,(e,t,n)=>{n.ses(`miknatis`,e.p,1),e.yv.L=Array.from({length:14},(r,i)=>{let a=H(E0),o=H(6,11),s=B(e.p.x+Math.cos(a)*o,0,e.p.z+Math.sin(a)*o);return s.y=n.dunya.h(s.x,s.z),t.nesne(`hurda`,s,{s:H(.5,1),t:1.05,gir:.1,fn(t,n,r){let a=V(r/.85),o=e.el(`elSag`).add(B(Math.sin(i*2.4+r*5)*.7,.5+Math.cos(i*1.7+r*6)*.5,Math.cos(i*2.4+r*5)*.7));t.g.position.lerpVectors(s,o,a*a),t.g.position.y+=Math.sin(a*3.14)*2,t.g.rotation.x+=n*7,t.g.rotation.y+=n*5}})})}],[1.24,(e,t,n)=>{let r=e.on(1.3,0);t.patlak(r.clone().setY(r.y+1),4,...t6,.3,16),t.dalga(r,5.5,2,...t6),t.catlak(r,3.8,6),t.moloz(r,24,.4,9082020,11),t.kiv(r.clone().setY(r.y+1),24,0xffd36a,20),t.sars(1,r),n.ses(`patla`,r,.9),e.alan(r.setY(r.y+1),4.8,{h:13,it:17,yu:9,savur:1,merkez:1,tip:`demir`,g:1.8,don:.13,kir:1})}]],her(e,t,n){n>.25&&n<1.18&&e.oy.her(e,`mik`,.16)&&(e.alan(e.p.clone().setY(e.p.y+1),9,{h:.9,it:7.5,cek:1,ss:.36,tip:`demir`,kisa:1,g:.35,don:0,dy:4}),t.halka(e.p,9-n*4,0xbfe8ff,4886744,.3,.12))}}],koz:{ad:`TAM GAZ`,ac:`Bütün makineleri son hızda çalıştırır`,renk:0xffb02a,toz:1,klip:C3(`eldiven`,{},{eRb:1.3})},son:{ad:`HURDALIK YUMRUĞU`,ac:`Adanın hurdasından dev yumruk yapar`,cd:1,sure:2.7,men:24,klip:W(`eldiven`,2.7,[[.3,{...K(-14,10),k:[0,0,0],Rk:[-.3,1,.1,1.05],Lk:[.5,.7,.2,1],...J}],[1.1,{...G(-70,-8,6),k:[0,-.12,-.12],Rk:[-.6,.8,-.6,1.05],Lk:[.1,.3,.9,1],...J}],[1.3,{...G(66,18),k:[0,-.18,.22],Rk:[.05,.1,1,1.06],Lk:[.5,-.1,-.4,.7],...q},`x`,3],[2.2,{...G(60,16),k:[0,-.18,.2],Rk:[.05,.1,1,1.04],Lk:[.5,-.1,-.4,.7],...q}]]),gir(e){e.dmz=2.4},olay:[[.28,(e,t,n)=>{n.ses(`miknatis`,e.p,.7);let r=e.ileri(B()),i=e.yon,a=e.p.clone().addScaledVector(r,-2).add(B(0,5,0));for(let r=0;r<22;r++){let i=H(E0),o=H(7,15),s=B(e.p.x+Math.cos(i)*o,0,e.p.z+Math.sin(i)*o);s.y=n.dunya.h(s.x,s.z),n.sonra(r*.02,()=>t.nesne(`hurda`,s,{s:H(.8,1.7),t:.62,fn(e,t,n){let r=V(n/.6);e.g.position.lerpVectors(s,a,r*r),e.g.position.y+=Math.sin(r*3.14)*3,e.g.rotation.x+=t*9,e.g.rotation.z+=t*6}}))}let o=e.hp(11),s=new Set;e.yv.n=t.nesne(`yumruk`,a,{s:2.5,t:2,gir:.7,cik:.25,ry:i,fn(i,c,l){let u=l-.98;if(u<0){i.g.position.copy(a).addScaledVector(r,-Math.max(0,l-.55)*5).add(B(0,Math.sin(l*20)*.06,0));return}let d=o.clone().setY(o.y+1.8).sub(a),f=d.length()+6;d.normalize();let p=Math.min(1,u/.26);if(!i.vk||p<1){i.g.position.copy(a).addScaledVector(d,f*p-1),i.g.position.y=Math.max(i.g.position.y,n.dunya.h(i.g.position.x,i.g.position.z)+1.6);for(let e=0;e<4;e++)t.toz.at(i.g.position.clone().addScaledVector(d,-4).add(B(H(-1.5,1.5),H(-1.5,1.5),H(-1.5,1.5))),d.clone().multiplyScalar(-9),{tip:e%3<2?10:0,s:.8,s2:1.4,t:.5,r:[0xff8a2a,0xff5a1a,0xe8e0d4][e%3]});e.alan(i.g.position,4,{h:36,it:30,yu:12,savur:1,tip:`demir`,g:2.5,don:.2,kir:1,haric:s,dy:5})}if(p>=1&&!i.vk){i.vk=1;let r=i.g.position.clone();r.y=n.dunya.h(r.x,r.z),t.carp(.1),t.sars(1.9,r),t.patlak(r.clone().setY(r.y+2),8,...t6,.35,18),t.dalga(r,11,4,...t6,.7),t.catlak(r,8,8,0xffb02a),t.moloz(r,40,.7,9082020,15),t.toprak(r,26,1.5,12),n.ses(`patla`,r,1.2),e.alan(r.clone().setY(r.y+1.5),7.5,{h:24,it:22,yu:12,savur:1,merkez:1,tip:`demir`,g:2.2,don:.15,kir:1,haric:s,dy:5})}}})}],[1.24,e=>e.oy.ses(`roket`,e.p,.7)]]}};var n6=()=>{let e=[];for(let t=0;t<=80;t++){let n=t/80*E0*9;e.push(B(Math.cos(n)*.13,Math.sin(n)*.13,t/80))}return new yd(new xl(e),90,.022,4)},r6=(e,t,n,r)=>{t.patlak(r,3,...t6,.24,13),t.kure(r,2.6,...t6,.3),t.duman(r,10,.9,0xe8e0d4,5),t.kiv(r,12,0xffd36a,15),t.catlak(r,1.7,3),t.sars(.35,r),n.ses(`patla`,r,.6),e.alan(r,2.6,{h:6,it:8,yu:7,savur:1,merkez:1,tip:`demir`,g:1.2})},i6=[0xff6a4a,5909130],a6=(e,t,n=12,r=.7)=>e.sac(n,t,{tip:0,h:4,s:r*.4,s2:r*.95,t:.5,r:[1839664,3809114,1182750],dr:3,g:1.5}),o6=(e,t,n,r)=>e.oy.fx.nesne(`kukla`,t,{ry:n,iki:1,...r});e3.perde={isim:`Perde`,unvan:`Gölge Oynatıcı`,tz:`kukla`,renk:i6,can:105,hiz:8.1,zor:`Zor`,ses:.92,silah:[[[0,.1,0],[0,.6,0]],[[0,.1,0],[0,.6,0]]],tanit:`Kuklalarını salar, gölgeden çıkar.`,yet:[{ad:`Kukla Alayı`,ac:`Üç gölge kuklası düşmana koşar`,cd:8,sure:.95,men:20,klip:W(`kukla`,.95,[[.2,{...K(-12,8),Rk:[-.5,.95,-.1,1],Lk:[.5,.95,-.1,1],eR:[-50,0,0],eL:[-50,0,0]}],[.34,{...K(20),k:[0,-.08,.1],Rk:[-.3,.1,1,1.04],Lk:[.3,.1,1,1.04],eR:[40,0,0],eL:[40,0,0],...q},`x`,2.8],[.7,{...K(16),k:[0,-.08,.1],Rk:[-.4,.2,.9,1],Lk:[.4,.2,.9,1],...q}]]),olay:[[.3,(e,t,n)=>{n.ses(`golge`,e.p,1);let r=e.ileri(B()),i=e.hdf;for(let a=0;a<3;a++)n.sonra(a*.13,()=>{let o=(a-1)*1.5,s=e.on(.9,0).add(B(r.z*o,0,-r.x*o));s.y=n.dunya.yer(s.x,s.z,e.p.y+1),a6(t,s,6);let c=new Set,l=r.clone(),u=0;o6(e,s,e.yon,{s:1,t:1.1,gir:.12,cik:.1,fn(r,o){if(u+=o,r.bitti)return;i?.canli&&l.lerp(i.p.clone().sub(r.g.position).setY(0).normalize(),1-Math.exp(-6*o)).normalize();let s=r.g.position;s.addScaledVector(l,16*o),s.y=n.dunya.yer(s.x,s.z,s.y+1)+Math.abs(Math.sin(u*17))*.4,r.g.rotation.set(0,Math.atan2(l.x,l.z)+Math.PI/2,Math.sin(u*17)*.22),u>.05&&e.alan(s.clone().setY(s.y+1),1.05,{h:4.6,it:a===2?13:3,yu:a===2?7:1.5,savur:a===2,ss:.5,tip:`golge`,haric:c}).length&&(r.bitti=1,a6(t,s.clone().setY(s.y+1),10),t.sil(r))},son(e){e.bitti||a6(t,e.g.position.clone().setY(e.g.position.y+1),8)}})})}]]},{ad:`Gölge Eli`,ac:`Yerden dev bir el çıkar, tutup sıkar`,cd:11,sure:1.7,men:16,klip:W(`kukla`,1.7,[[.24,{...K(20),k:[0,-.2,0],Rk:[-.4,-.6,.7,.9],Lk:[.5,.2,.6,.8]}],[.36,{...K(-10,12),k:[0,0,0],Rk:[-.2,.85,.7,1],Lk:[.5,.3,.6,.8],eR:[-30,0,0]},`x`,2.6],[1.1,{...K(-12,12),k:[0,.02,0],Rk:[-.2,.95,.5,1],Lk:[.5,.3,.6,.8],eR:[-30,0,0]}],[1.24,{...K(30),k:[0,-.2,.1],Rk:[-.1,-.5,.9,1.03],Lk:[.5,-.1,.4,.8],eR:[40,0,0],...q},`x`,3]]),olay:[[.34,(e,t,n)=>{let r=e.hp(6);e.yv.p=r,t.taban(r,2.6,i6[1],1182750,1.4,[.4,5,1.2,0]),n.ses(`golge`,r,.7),e.yv.n=t.nesne(`el`,r.clone().setY(r.y-1),{s:1.35,t:1.02,gir:.16,cik:.15,ry:e.yon+Math.PI,fn(e,t,n){e.g.position.y=r.y+.5+V(n*7)*1+(n>.88?-(n-.88)*9:Math.sin(n*9)*.1),e.g.rotation.x=n>.86?-(n-.86)*7:0}});let i=e.alan(r.clone().setY(r.y+1),1.9,{h:4,it:0,ss:1.2,tip:`golge`,g:.8});i[0]&&(e.tuP=r,e.tuY=r.y+1.7,e.tut(i[0],`ip`,1))}],[1.24,(e,t,n)=>{let r=e.yv.p,i=e.tt;e.birak(),i&&e.tek(i,{h:11,it:3,yu:-24,savur:1,cak:1,tip:`golge`,g:1.7,don:.12,kir:1}),r&&(a6(t,r,20,1),t.catlak(r,3,5,0x9a4ae0),t.sars(.6,r),n.ses(`cak`,r,.8))}]],her(e,t,n){e.tt&&e.oy.her(e,`sik`,.18)&&e.alan(e.tt.p.clone().setY(e.tt.p.y+1),.8,{h:1.2,ss:.5,tip:`golge`,kisa:1,g:.4,don:0})}},{ad:`Perde Arkası`,ac:`Gölgeye karışıp düşmanın arkasından çıkar`,cd:8,sure:.85,men:20,kay:1,iz:`iki`,klip:W(`kukla`,.85,[[.14,{...K(24),k:[0,-.3,0],Rk:[.3,.3,.7,.5],Lk:[-.3,.3,.7,.5]}],[.34,{...G(-60,0,6),k:[0,-.06,-.04],Rk:[-.7,.7,-.3,1],Lk:[.5,.3,.5,.8],eR:[-40,0,0]}],[.42,{...G(56,14),k:[0,-.12,.16],Rk:[.2,-.1,1,1.04],Lk:[.6,.3,-.5,.9],eR:[40,0,0],...q},`x`,3],[.62,{...G(70,14),k:[0,-.12,.16],Rk:[.7,-.3,.6,1],Lk:[.6,.3,-.5,.9],eR:[40,0,0],...q}]]),gir(e){e.dmz=.45},olay:[[.12,(e,t,n)=>{a6(t,e.gogus(),16,.9),t.taban(e.p.clone(),1.6,i6[1],1182750,.5,[.4,4,2,0]),e.gorun(0),n.ses(`golge`,e.p,1.3)}],[.28,(e,t,n)=>{let r=e.hdf;if(r?.canli){let t=r.yon,i=B(r.p.x-Math.sin(t)*1.35,r.p.y,r.p.z-Math.cos(t)*1.35);i.y=n.dunya.yer(i.x,i.z,r.p.y+1.2),e.uzak||(e.p.copy(i),e.bak(r.p))}else if(!e.uzak){let t=e.on(7,0);t.y=n.dunya.yer(t.x,t.z,e.p.y+2),e.p.copy(t)}e.v.set(0,0,0),e.gorun(1),a6(t,e.gogus(),16,.9),t.taban(e.p.clone(),1.6,i6[1],1182750,.5,[.4,4,2,0])}],[.42,(e,t,n)=>{let r=e.on(1.2,1.1);t.kesik(r,e.yon,.5,2.3,...i6),t.kesik(r,e.yon,-.6,2.1,...i6),e.alan(r,2,{h:12,it:15,yu:6,savur:1,tip:`golge`,g:1.7,don:.13,kir:1}),n.ses(`kes`,r,.8)}]],bit(e){e.gorun(1)}},{ad:`İp Oyunu`,ac:`Düşmanı iplerle kaldırır, yere çakar`,cd:12,sure:1.75,men:15,klip:W(`kukla`,1.75,[[.22,{...K(16),Rk:[-.3,0,1,1.04],Lk:[.3,0,1,1.04],eR:[30,0,0],eL:[30,0,0],...q},`x`,2.4],[.6,{...K(-14,16),k:[0,.02,0],Rk:[-.3,.95,.4,1.04],Lk:[.3,.95,.4,1.04],...J}],[.85,{...K(-14,16),kr:[-8,0,10],k:[.06,0,0],Rk:[-.6,.8,.4,1],Lk:[.1,1,.4,1.04],...J}],[1.1,{...K(-14,16),kr:[-8,0,-10],k:[-.06,0,0],Rk:[-.1,1,.4,1.04],Lk:[.6,.8,.4,1],...J}],[1.28,{...K(38),k:[0,-.3,.1],Rk:[-.2,-.6,.8,1.04],Lk:[.2,-.6,.8,1.04],eR:[40,0,0],eL:[40,0,0],...q},`x`,3]]),olay:[[.2,(e,t,n)=>{n.ses(`ip`,e.p,1);let r=e.hp(6),i=e.alan(r.clone().setY(r.y+1),2.3,{h:3,it:0,ss:1.2,tip:`golge`,g:.7});i[0]&&(e.tuP=i[0].p.clone(),e.tuY=i[0].p.y,e.tut(i[0],`ip`,1.2));let a=i[0]||e.hdf;if(a)for(let t=0;t<4;t++)f3(e,()=>e.el(t%2?`elSag`:`elSol`),()=>(a.is?a.is.P[[7,10,13,16][t]]:a.p).clone(),1.06,t%2?0xff6a4a:0xd9b8ff,.016)}],[1.26,(e,t,n)=>{let r=e.tt;e.birak(),r&&e.tek(r,{h:14,it:2,yu:-30,savur:1,cak:1,tip:`golge`,g:1.8,don:.1,kir:1}),n.ses(`ip`,e.p,.6)}]],her(e,t,n,r){if(e.tt&&e.tuP){e.tuY+=r*(n<.7?7:0);let t=n*5;n>.7&&(e.tuP.x+=Math.sin(t)*r*5)}}}],koz:{ad:`SON PERDE`,ac:`Işıklar söner, gölgeler canlanır`,renk:0xb04ae0,toz:0,klip:C3(`kukla`,{},{})},son:{ad:`DEV GÖLGE`,ac:`Dev kukla iki eliyle meydanı ezer`,cd:1,sure:2.8,men:22,klip:W(`kukla`,2.8,[[.3,{...K(20),k:[0,-.14,0],Rk:[.3,.3,.8,.6],Lk:[-.3,.3,.8,.6]}],[.7,{...K(-16,16),k:[0,.04,0],Rk:[-.6,1,0,1.04],Lk:[.6,1,0,1.04],...J},`s`,1.4],[1.4,{...K(-20,18),k:[0,.06,0],Rk:[-.5,1,-.2,1.04],Lk:[.5,1,-.2,1.04],...J}],[1.58,{...K(40),k:[0,-.3,.1],Rk:[-.2,-.5,.85,1.04],Lk:[.2,-.5,.85,1.04],eR:[40,0,0],eL:[40,0,0],...J},`x`,3],[2.3,{...K(36),k:[0,-.3,.1],Rk:[-.2,-.5,.85,1.04],Lk:[.2,-.5,.85,1.04],eR:[40,0,0],eL:[40,0,0],...J}]]),gir(e){e.dmz=2.6},olay:[[.4,(e,t,n)=>{let r=e.hp(9),i=e.yon,a=e.ileri(B());e.yv.p=r,n.ses(`golge`,e.p,.5),t.taban(r,9,i6[1],1182750,2.1,[.5,4,.7,0]),a6(t,e.p,24,1.6),o6(e,e.p.clone().addScaledVector(a,-4.5),i,{s:7,t:1.9,gir:.4,cik:.3,fn(n,r,i){let a=i<1?0:V((i-1)/.18);n.g.position.y=e.p.y-1+Math.sin(i*5)*.15,n.g.rotation.x=-.12+a*.5,Math.random()<.5&&a6(t,n.g.position.clone().add(B(H(-3,3),H(2,9),H(-1,1))),1,1.4)}});for(let e of[-1,1])t.nesne(`el`,r.clone(),{s:4.2,t:1.9,gir:.4,cik:.3,ry:i+Math.PI,fn(t,n,o){let s=o<1?0:V((o-1)/.17);t.g.position.set(r.x+a.z*e*3.3,r.y+b0(15+Math.sin(o*6+e),1.4,s*s),r.z-a.x*e*3.3),t.g.rotation.set(b0(-.5,-1.45,s),i+Math.PI,e*.2)}})}],[1.58,(e,t,n)=>{let r=e.yv.p;t.carp(.1),t.sars(1.9,r),t.kure(r,9,...i6,.5),t.dalga(r,12,4,...i6,.7),t.catlak(r,9,9,0xb04ae0),a6(t,r,50,2.4),t.moloz(r,34,.7,t.zemRenk(r),14),t.isik(r,0xb04ae0,4,1),n.ses(`patla`,r,.9),e.alan(r.clone().setY(r.y+1),9.6,{h:38,it:16,yu:13,savur:1,merkez:1,tip:`golge`,g:2.4,don:.2,kir:1,dy:7})}]]}};var s6=[0xffeebc,0xd8a24a],c6=(e,t,n,r=5,i={})=>e.sac(n,t,{tip:8,h:r,s:.11,t:.9,r:[0xffeebc,0xe0b060,4186308],g:-6,dr:1.6,yu:2,...i});e3.zerre={isim:`Zerre`,unvan:`Kum Saati Bekçisi`,tz:`kum`,renk:s6,can:110,hiz:8.2,zor:`Zor`,ses:1,tanit:`Kumla vurur, düşmanı ağırlaştırır, geri sarar.`,yet:[{ad:`Kum Mızrağı`,ac:`Beş kum mızrağı fırlatır`,cd:6,sure:.95,men:22,klip:W(`kum`,.95,[[.2,{...K(-10,6),k:[0,0,0],Rk:[-.7,.7,.2,1],Lk:[.7,.7,.2,1]}],[.32,{...K(20),k:[0,-.14,.14],Rk:[-.1,.1,1,1.05],Lk:[.1,.1,1,1.05],Rw:[-70,0,0],Lw:[-70,0,0],...q},`x`,2.8],[.72,{...K(16),k:[0,-.14,.14],Rk:[-.1,.1,1,1.05],Lk:[.1,.1,1,1.05],Rw:[-70,0,0],Lw:[-70,0,0],...q}]]),olay:[[.08,(e,t,n)=>{n.ses(`kum`,e.p,1)}],[.3,(e,t,n)=>{let r=e.ileri(B());for(let i=0;i<5;i++)n.sonra(i*.075,()=>{let a=(i-2)*.7,o=e.on(.2,1.7+Math.cos(a)*.5).add(B(r.z*a,0,-r.x*a)),s=e.hdf?.canli?e.hdf.gogus():e.on(16,1);c6(t,o,4),n.ses(`sav`,o,1.4),l3(e,o,s.sub(o),{v:36,nes:`mizrak`,s:1.25,t:.7,r:.75,hdf:e.hdf,donus:5,vur:{h:3,it:i===4?12:2.5,yu:i===4?6:1,savur:i===4,ss:.42,tip:`kum`},fn:e=>t.toz.at(e.g.position.clone(),B(H(-1,1),H(-1,1),H(-1,1)),{tip:8,s:.12,t:.5,r:s6[0],g:-3}),bit:e=>{c6(t,e,7)}})})}]]},{ad:`Geri Akış`,ac:`3 saniye önceki yerine ve canına döner`,cd:15,sure:.75,men:4,bakma:1,kay:1,klip:W(`kum`,.75,[[.14,{...K(10),k:[0,-.1,0],Rk:[.2,.1,.8,.5],Lk:[-.2,.1,.8,.5]}],[.5,{...K(-10,6),t:[0,-720,0],k:[0,.06,0],R:[-1,.1,0,1],L:[1,.1,0,1]},`l`],[.75,{t:[0,-720,0]}]]),gir(e){e.dmz=.9},olay:[[.1,(e,t,n)=>{n.ses(`geri`,e.p,1);let r=e.gec_||[],i=r[0];e.yv.a=e.p.clone(),e.yv.e=i,e.yv.g=r.slice(),t.patlak(e.gogus(),2,s6[0],4186308,.3,12),c6(t,e.gogus(),24,7),e.alan(e.p.clone().setY(e.p.y+1),3,{h:6,it:13,yu:6,savur:1,merkez:1,tip:`kum`,g:1.2}),e.gorun(.4)}],[.52,(e,t,n)=>{let r=e.yv.e;e.gorun(1),r&&!e.uzak&&(e.can=Math.max(e.can,Math.min(r.c,e.can+e.tam*.35)),n.hasarYaz(e,0,2)),t.halka(e.p,3,s6[0],4186308),t.nesne(`saat`,e.p.clone().setY(e.p.y+.1),{s:.7,t:.25,gir:.1,cik:.25}),c6(t,e.gogus(),20,6),e.hv=0}]],her(e,t,n){let r=e.yv.g;if(n>.12&&n<.52&&r?.length){let i=(1-(n-.12)/.4)*(r.length-1),a=r[i|0],o=r[Math.min(r.length-1,(i|0)+1)],s=i%1;e.uzak||(e.p.set(b0(a.x,o.x,s),b0(a.y,o.y,s),b0(a.z,o.z,s)),e.v.set(0,0,0),e.hv=1),c6(t,e.gogus(),3,2)}},bit(e){e.gorun(1)}},{ad:`Ağır Zaman`,ac:`Kubbenin içindekiler yavaşlar`,cd:14,sure:.95,men:15,klip:W(`kum`,.95,[[.22,{...K(14),k:[0,-.2,0],Rk:[.2,.1,.8,.5],Lk:[-.2,.1,.8,.5]}],[.36,{...K(-8,6),k:[0,0,0],Rk:[-.9,.3,.4,1.02],Lk:[.9,.3,.4,1.02],Rw:[-60,0,0],Lw:[-60,0,0],...J},`x`,2.6],[.7,{...K(-8,6),k:[0,0,0],Rk:[-.9,.3,.4,1.02],Lk:[.9,.3,.4,1.02],Rw:[-60,0,0],Lw:[-60,0,0],...J}]]),olay:[[.34,(e,t,n)=>{let r=e.hp(5);n.ses(`geri`,r,.5),t.sek(`kubbe`,r,{s:6,t:3.6,r1:s6[1],r2:4186308,pr:[.8]}),t.taban(r,6,s6[0],s6[1],3.6,[.82,1,.25,0]),t.halka(r,7,...s6,.4),u3(e,r.clone().setY(r.y+1),5.8,3.5,.35,{h:.8,it:0,ss:.12,agir:.55,tip:`kum`,kisa:1,g:.3,don:0,dy:5},{fn(e,n){if(Math.random()<n*30*t.ek){let n=H(E0),r=Math.sqrt(Math.random())*5.6;t.toz.at(B(e.x+Math.cos(n)*r,e.y+H(-1,4),e.z+Math.sin(n)*r),B(0,-.4,0),{tip:8,s:.09,t:1.3,r:s6[0],g:0})}}})}]]},{ad:`Kum Saati`,ac:`Düşmanı saatin içine kapatır, saat kırılır`,cd:12,sure:1.7,men:15,klip:W(`kum`,1.7,[[.24,{...G(-30,4),k:[0,-.06,0],Rk:[-.6,.6,.5,.9],Lk:[.1,-.5,.9,.7]}],[.36,{...K(10),k:[0,-.1,.08],Rk:[0,.7,.9,1],Lk:[0,-.4,.95,.9],Rw:[60,0,0],Lw:[-60,0,0]},`x`,2.4],[1.2,{...K(8),k:[0,-.1,.08],Rk:[0,.6,.9,1],Lk:[0,-.3,.95,.9],Rw:[60,0,0],Lw:[-60,0,0]}],[1.32,{...K(16),k:[0,-.16,.1],Rk:[-.9,.1,.5,1.02],Lk:[.9,.1,.5,1.02],yR:1,yL:1,...q},`x`,3]]),olay:[[.34,(e,t,n)=>{let r=e.hp(6);e.yv.p=r,n.ses(`kum`,r,.8),t.nesne(`saat`,r.clone(),{s:1.05,t:.96,gir:.16,cik:.02,fn(e,t,n){n>.7&&(e.g.position.x=r.x+Math.sin(n*80)*.04),e.g.rotation.y+=t*.4}});let i=e.alan(r.clone().setY(r.y+1),1.8,{h:3,it:0,ss:1.2,tip:`kum`,g:.6});i[0]&&(e.tuP=r,e.tuY=r.y+.55,e.tut(i[0],`ip`,1.05))}],[1.3,(e,t,n)=>{let r=e.yv.p,i=e.tt;if(e.birak(),!r)return;let a=r.clone().setY(r.y+1.7);i&&e.tek(i,{h:11,it:12,yu:10,savur:1,tip:`kum`,g:1.7,don:.12,kir:1}),t.patlak(a,3,s6[0],4186308,.28,14),t.moloz(r,14,.28,0xc9963a,9),c6(t,a,40,11,{s:.16}),t.sars(.6,r),n.ses(`cam`,r,.7),e.alan(a,3,{h:5,it:11,yu:8,savur:1,merkez:1,tip:`kum`,haric:i?new Set([i]):void 0})}]],her(e,t,n){if(n>.4&&n<1.28&&e.yv.p){let n=e.yv.p;t.toz.at(B(n.x+H(-.1,.1),n.y+2.6,n.z+H(-.1,.1)),B(0,-4,0),{tip:8,s:.1,t:.5,r:s6[0],g:-6}),e.tt&&e.oy.her(e,`ks`,.2)&&e.alan(e.tt.p.clone().setY(e.tt.p.y+1),.8,{h:1.1,ss:.4,tip:`kum`,kisa:1,g:.35,don:0})}}}],koz:{ad:`SON KUM TANESİ`,ac:`Zaman ona ağır akar`,renk:4186308,toz:8,klip:C3(`kum`,{},{})},son:{ad:`ÇÖL SAATİ`,ac:`Meydanı çöle gömer, dev saat patlar`,cd:1,sure:2.9,men:22,klip:W(`kum`,2.9,[[.35,{...K(20),k:[0,-.3,0],Rk:[.2,0,.8,.5],Lk:[-.2,0,.8,.5]}],[.55,{...K(-18,16),k:[0,.06,0],R:[-.6,.95,.1,1.04],L:[.6,.95,.1,1.04],...J},`x`,2.4],[1.75,{...K(-18,16),k:[0,.06,0],R:[-.5,1,.1,1.04],L:[.5,1,.1,1.04],...J}],[1.92,{...K(26),k:[0,-.24,.1],Rk:[.05,.1,1,.8],Lk:[-.05,.1,1,.8],Rw:[-20,0,0],yR:1,yL:0,...q},`x`,3],[2.4,{...K(24),k:[0,-.24,.1],Rk:[.05,.1,1,.8],Lk:[-.05,.1,1,.8],yR:1,yL:0,...q}]]),gir(e){e.dmz=2.7},olay:[[.5,(e,t,n)=>{let r=e.hp(8);e.yv.p=r,n.ses(`kum`,r,.5),n.ses(`geri`,r,.4),t.taban(r,9,s6[0],s6[1],1.5,[.4,6,1.6,0]),t.sek(`kubbe`,r,{s:9,t:1.45,r1:s6[1],r2:4186308,pr:[2]}),t.nesne(`saat`,r.clone().setY(r.y+8),{s:2.6,t:1.4,gir:.4,fn(e,t,n){e.g.position.y=r.y+8+Math.sin(n*3)*.3,e.g.rotation.y+=t*(1+n*7)}}),u3(e,r.clone().setY(r.y+1),8.6,1.35,.22,{h:1.6,it:5,cek:1,ss:.5,agir:.4,tip:`kum`,kisa:1,g:.4,don:0,dy:6},{fn(e,n,r){for(let n=0;n<Math.ceil(5*t.ek);n++){let r=H(E0),i=H(2,9);t.toz.at(B(e.x+Math.cos(r)*i,e.y+H(-1,2),e.z+Math.sin(r)*i),B(-Math.sin(r)*9-Math.cos(r)*4,H(3,7),Math.cos(r)*9-Math.sin(r)*4),{tip:8,s:.14,t:.7,r:s6[n%2],g:2})}}})}],[1.92,(e,t,n)=>{let r=e.yv.p;t.carp(.12),t.sars(1.8,r),t.kure(r.clone().setY(r.y+4),11,s6[0],4186308,.55),t.dalga(r,13,4,...s6,.8),t.catlak(r,8,8,4186308),t.moloz(r.clone().setY(r.y+7),30,.5,0xc9963a,13),c6(t,r.clone().setY(r.y+4),90,17,{s:.24,t:1.4}),n.ses(`cam`,r,.5),n.ses(`patla`,r,1),e.alan(r.clone().setY(r.y+1.5),10,{h:31,it:18,yu:14,savur:1,merkez:1,tip:`kum`,g:2.4,don:.2,kir:1,dy:8})}]]}};var l6=[0xfff2b0,0x9a78ff],u6=(e,t,n=8,r=4)=>e.sac(n,t,{tip:2,h:r,s:.2,t:.7,r:[0xfff2b0,0xd8c0ff,0xffffff],dr:2,g:0});e3.sureyya={isim:`Süreyya`,unvan:`Yıldız Bağlayan`,tz:`asa`,renk:l6,can:100,hiz:8.2,zor:`Orta`,ses:1.32,silah:[[[0,.3,0],[0,1.1,0]]],erim:1.15,tanit:`Uzaktan yıldız atar, takımyıldız kurar.`,yet:[{ad:`Yıldız Serpintisi`,ac:`Hedefi kovalayan altı yıldız atar`,cd:7,sure:1,men:24,iz:`esyaSag`,klip:W(`asa`,1,[[.22,{...G(-60,-4,6),k:[0,-.04,0],Rk:[-.8,.8,-.2,1]}],[.36,{...G(50,8,-4),k:[0,-.06,.1],Rk:[.2,.3,1,1.04],eR:[50,0,0],Lk:[.7,.2,-.2,.9],...q},`x`,2.6],[.75,{...G(40,6),k:[0,-.06,.1],Rk:[.1,.3,1,1],eR:[50,0,0],Lk:[.7,.2,-.2,.9],...q}]]),olay:[[.34,(e,t,n)=>{n.ses(`yildiz`,e.p,1);for(let r=0;r<6;r++)n.sonra(r*.06,()=>{let n=e.is?e.is.nok(19,0,1,0):e.on(1,2),i=(r-2.5)*.5,a=e.ileri(B());u6(t,n,3),l3(e,n,B(a.x+a.z*i*.8,.8-Math.abs(i)*.3,a.z-a.x*i*.8),{v:19,nes:`yildiz`,s:.34,t:1.3,r:.8,hdf:e.hdf,donus:4.6,bak:9,vur:{h:2.7,it:r===5?11:2,yu:r===5?6:1,savur:r===5,ss:.42,tip:`yildiz`},fn:e=>t.toz.at(e.g.position.clone(),B(H(-.6,.6),H(-.6,.6),H(-.6,.6)),{tip:2,s:.16,t:.4,r:l6[r%2]}),bit:e=>u6(t,e,7)})})}]]},{ad:`Takımyıldız`,ac:`Yıldızlar iner, aralarındaki ışık yakar`,cd:12,sure:1.05,men:18,klip:W(`asa`,1.05,[[.24,{...K(-14,14),k:[0,.02,0],Rk:[-.2,1,.1,1.04],Lk:[.6,.5,.3,.9],...J}],[.38,{...K(24),k:[0,-.22,.1],Rk:[0,-.1,1,1.04],eR:[40,0,0],Lk:[.7,.2,-.2,.9],...q},`x`,2.8],[.8,{...K(20),k:[0,-.2,.1],Rk:[0,-.1,1,1.04],eR:[40,0,0],Lk:[.7,.2,-.2,.9],...q}]]),olay:[[.34,(e,t,n)=>{let r=e.hp(8),i=Array.from({length:6},(t,i)=>{let a=i*E0/6+e.yon,o=i%2?4.8:2.4,s=B(r.x+Math.sin(a)*o,0,r.z+Math.cos(a)*o);return s.y=n.dunya.yer(s.x,s.z,r.y+3)+1,s});t.taban(r,5.4,...l6,2.6,[.86,1,.3,0]),i.forEach((e,r)=>n.sonra(r*.06,()=>{t.nesne(`yildiz`,e.clone().setY(e.y+9),{s:.5,t:2.3-r*.06,cik:.15,bak:1.2,fn(i,a,o){i.g.position.y=e.y+9*Math.max(0,1-o*6),!i.k&&o>.17&&(i.k=1,u6(t,e,6),n.ses(`yildiz`,e,1+r*.1))}})})),n.sonra(.5,()=>{let a=[0,1,2,3,4,5,0];for(let t=0;t<6;t++){let n=i[a[t]],r=i[a[t+1]];f3(e,()=>n,()=>r,1.8,0xfff2b0,.035)}u3(e,r.clone().setY(r.y+1),4.6,1.75,.25,{h:1.7,it:1,ss:.4,agir:.3,tip:`yildiz`,kisa:1,g:.45,don:0,dy:3}),n.sonra(1.8,()=>{for(let e of i)t.patlak(e,1.4,...l6,.25,5);t.halka(r,6,...l6),n.ses(`yildiz`,r,.6),e.alan(r.clone().setY(r.y+1),4.8,{h:6,it:9,yu:11,savur:1,merkez:1,tip:`yildiz`,g:1.5,dy:4})})})}]]},{ad:`Kayan Yıldız`,ac:`Asasına binip göğe çıkar, yıldız gibi düşer`,cd:10,sure:1.45,men:20,kay:1,iz:`esyaSag`,klip:W(`asa`,1.45,[[.2,{...K(20),k:[0,-.34,0],Rk:[-.2,-.6,.7,.8],Lk:[.2,-.6,.7,.8]}],[.6,{...K(-16,10),k:[0,.1,0],Rk:[-.2,1,.1,1.04],Lk:[.2,1,0,1],...s3}],[.85,{...K(50,0),k:[0,.1,0],Rk:[0,.2,1,1.05],Lk:[.1,.2,1,1],eR:[90,0,0],fR:[-.1,.3,-.7],Ra:[60,0],fL:[.1,.4,-.6],La:[60,0]},`s`,2],[1.02,{...K(36),k:[0,-.4,.1],Rk:[0,-.4,.9,1],Lk:[.6,0,.3,.9],...q},`x`,3],[1.25,{...K(30),k:[0,-.36,.1],Rk:[0,-.4,.9,1],Lk:[.6,0,.3,.9],...q}]]),olay:[[.2,(e,t,n)=>{e.yv.b=e.p.clone(),e.yv.p=e.hp(9),e.hv=1,e.dmz=.8,u6(t,e.p,16,6),t.halka(e.p,3,...l6),n.ses(`zip`,e.p,1.3),t.taban(e.yv.p,2.8,...l6,.8,[.6,3,2,.4])}],[1,(e,t,n)=>{e.hv=0;let r=e.yv.p;r&&(t.patlak(r.clone().setY(r.y+1),5,...l6,.3,5),t.dalga(r,5,2,...l6),t.catlak(r,3.6,6,0xb890ff),u6(t,r,34,11),t.sars(.9,r),n.ses(`patla`,r,.8),n.ses(`yildiz`,r,.8),e.alan(r.clone().setY(r.y+1),3.9,{h:13,it:10,yu:11,savur:1,merkez:1,tip:`yildiz`,g:1.8,don:.13,kir:1}))}]],her(e,t,n){let r=e.yv.b,i=e.yv.p;if(!(!i||n>1)){if(n<.72){let t=(n-.2)/.52;e.p.set(r.x,r.y+10*(1-(1-t)**2),r.z)}else{let t=V((n-.72)/.28);e.p.set(b0(r.x,i.x,t),b0(r.y+10,i.y,t*t),b0(r.z,i.z,t))}e.v.set(0,0,0);for(let n=0;n<2;n++)t.toz.at(e.p.clone().add(B(H(-.4,.4),H(1),H(-.4,.4))),B(H(-1,1),H(-1,1),H(-1,1)),{tip:2,s:.3,t:.6,r:l6[n]})}}},{ad:`Kutup Işığı`,ac:`Asasından renkli bir ışın tutar`,cd:11,sure:1.7,men:24,klip:W(`asa`,1.7,[[.34,{...G(-40,-6,4),k:[0,-.1,-.08],Rk:[-.4,.1,-.2,.6],Lk:[-.1,.1,.8,.7],eR:[90,0,0]}],[.46,{...G(30,14),k:[0,-.16,.16],Rk:[0,.06,1,1.05],Lk:[.05,0,.95,.8],eR:[92,0,0],...q},`x`,2.8],[1.4,{...G(30,14),k:[0,-.16,.14],Rk:[0,.06,1,1.05],Lk:[.05,0,.95,.8],eR:[92,0,0],...q}]]),olay:[[.1,(e,t,n)=>{n.ses(`sarj`,e.p,1)}],[.44,(e,t,n)=>{n.ses(`isin`,e.p,1),e.yv.L=20,e.yv.e=[t.isin(e.on(1.6,1.25),c3(0,e.yon,0),.62,20,0xfff2b0,0x9a78ff,1.05),t.isin(e.on(1.6,1.25),c3(0,e.yon,0),1,20,8384728,5925616,1.05,1)]}]],her(e,t,n,r){if(n<.44){let n=e.is?e.is.nok(19,0,1,0):e.on(1,1.3);for(let e=0;e<2;e++){let r=H(E0),i=H(-1,1),a=B(Math.cos(r),i,Math.sin(r)).multiplyScalar(1.6);t.toz.at(n.clone().add(a),a.multiplyScalar(-3.4),{tip:2,s:.15,t:.28,r:l6[e],dr:.1})}return}if(n>1.42||!e.yv.e)return;let i=e.hdf;i?.canli&&!e.uzak&&(e.yon+=C0(e.yon,Math.atan2(i.p.x-e.p.x,i.p.z-e.p.z))*(1-Math.exp(-3.2*r)),e.hy=e.yon);let a=e.on(1.5,1.25),o=c3(i?.canli?V(-(i.p.y+1-a.y)/Math.max(3,i.p.distanceTo(e.p)),-.6,.6):0,e.yon,0);for(let t of e.yv.e)t.m.position.copy(a),t.m.quaternion.copy(o);if(t.sars(.14,e.p),e.oy.her(e,`isin`,.11)){let n=new Set,r=B(0,0,1).applyQuaternion(o);for(let t=1;t<e.yv.L;t+=1.7)e.alan(a.clone().addScaledVector(r,t),1.15,{h:1.9,it:4.5,yu:1,ss:.34,tip:`yildiz`,kisa:1,g:.5,don:.015,haric:n,dy:1.5});u6(t,a.clone().addScaledVector(r,H(2,18)),4,5)}}}],koz:{ad:`GECE TACI`,ac:`Başında yıldızlar döner`,renk:0xc9a0ff,toz:2,klip:C3(`asa`,{},{})},son:{ad:`SAMANYOLU`,ac:`Gökyüzü yıldız yağmuruna döner`,cd:1,sure:3,men:24,kay:1,klip:W(`asa`,3,[[.4,{...K(-18,18),k:[0,.06,0],Rk:[-.1,1,.05,1.05],Lk:[.6,.7,.2,1],...J}],[.7,{t:[0,360,0],...K(-16,16),k:[0,.1,0],Rk:[-.1,1,.05,1.05],Lk:[.7,.6,.2,1],...s3}],[2.2,{t:[0,720,0],...K(-16,16),k:[0,.1,0],Rk:[-.1,1,.05,1.05],Lk:[.7,.6,.2,1],...s3}],[2.36,{t:[0,720,0],...K(32),k:[0,-.1,.1],Rk:[0,-.2,1,1.05],eR:[50,0,0],Lk:[.6,.3,-.4,1],...s3},`x`,3],[3,{t:[0,720,0]}]]),gir(e){e.dmz=2.9},olay:[[.4,(e,t,n)=>{let r=e.hp(9);e.yv.p=r,e.hv=1,e.yv.b=e.p.y,t.taban(r,9.5,...l6,2.1,[.8,2,.6,.3]),n.ses(`yildiz`,r,.5);for(let i=0;i<26;i++)n.sonra(.2+i*.06,()=>{let a=i?Math.sqrt(Math.random())*8.5:0,o=H(E0),s=(i%4==0&&e.hdf?.canli?e.hdf.p:B(r.x+Math.cos(o)*a,r.y,r.z+Math.sin(o)*a)).clone();s.y=n.dunya.yer(s.x,s.z,r.y+4);let c=s.clone().add(B(-6,18,-5));l3(e,c,s.clone().sub(c),{v:46,nes:`yildiz`,s:.62,t:.8,bak:9,fn:e=>t.toz.at(e.g.position.clone(),B(0,0,0),{tip:2,s:.42,t:.4,r:l6[i%2]}),bit:r=>{t.patlak(r,2.2,...l6,.22,5),t.halka(r,2.2,...l6,.3),u6(t,r,6,7),t.sars(.2,r),n.ses(`yildiz`,r,H(.8,1.4)),e.alan(r.setY(r.y+.8),2.3,{h:2.1,it:2,yu:3,ss:.5,merkez:1,tip:`yildiz`,g:.8,don:.02})}})})}],[2.34,(e,t,n)=>{let r=e.yv.p;e.hv=0;let i=r.clone().add(B(-8,26,-7));t.nesne(`yildiz`,i,{s:3.6,t:.26,bak:9,fn(e,n,a){e.g.position.lerpVectors(i,r,V(a/.25));for(let n=0;n<3;n++)t.toz.at(e.g.position.clone(),B(H(-4,4),H(-4,4),H(-4,4)),{tip:2,s:.9,t:.5,r:l6[n%2]})},son(){t.carp(.1),t.sars(1.9,r),t.patlak(r.clone().setY(r.y+2),10,...l6,.4,5),t.kure(r,10,...l6,.5),t.dalga(r,13,4.5,...l6,.8),t.catlak(r,8.5,9,0xb890ff),u6(t,r,80,19),t.isik(r,0xc9a0ff,4,1),n.ses(`patla`,r,1.1),e.alan(r.clone().setY(r.y+1),10,{h:24,it:18,yu:14,savur:1,merkez:1,tip:`yildiz`,g:2.4,don:.2,kir:1,dy:7})}})}]],her(e,t,n){e.yv.p&&n<2.3&&!e.uzak&&(e.p.y=w0(e.p.y,e.yv.b+3.4,3,1/60),e.v.set(0,0,0))}}};var d6=[`bogac`,`poyraz`,`koz`,`ayaz`,`gumbur`,`mercan`,`hurda`,`perde`,`zerre`,`sureyya`],f6={koz:{ad:`ÖFKE`,renk:0xff5a3a,toz:0,klip:null},son:null};e3.haydut={...f6,isim:`Haydut`,tz:`yumruk`,renk:[0xffe0a0,8030794],can:46,hiz:5.6,ses:.9,silah:[[[0,.1,0],[0,.64,0]]],dus:1,yet:[{ad:`Sopa Salla`,cd:6,sure:1.15,men:5,iz:`esyaSag`,klip:W(`yumruk`,1.15,[[.42,{...G(-80,6),k:[0,-.16,-.08],Rk:[-.8,.7,-.6,1],Lk:[.4,.1,.7,.8],...q},`s`,.8],[.58,{...G(80,16),k:[0,-.2,.16],Rk:[.8,-.2,.7,1.04],Lk:[.6,.2,-.6,.9],eR:[40,0,0],...q},`x`,2.8]]),olay:[[.4,e=>e.hiz(7)],[.56,(e,t,n)=>{e.hiz(1);let r=e.on(1.1,1);n.ses(`sav`,r,.7),e.alan(r,2,{h:7,it:13,yu:6,savur:1,tip:`agir`,g:1.4})}]]}]},e3.korsan={...f6,isim:`Korsan`,tz:`yelpaze`,renk:[0xe8f4ff,4885192],can:54,hiz:6.6,ses:1.02,silah:[[[0,.1,0],[0,.58,0]],[[0,.1,0],[0,.58,0]]],dus:1,yet:[{ad:`Çapraz Kesik`,cd:7,sure:1.05,men:8,kay:1,iz:`iki`,klip:W(`yelpaze`,1.05,[[.34,{...K(16),k:[0,-.24,-.06],R:[-.9,.4,-.6,1],L:[.9,.4,-.6,1],...q},`s`,.9],[.5,{...K(24),k:[0,-.2,.16],Rk:[.7,-.2,.8,1],Lk:[-.7,-.2,.8,1],...q},`x`,3]]),olay:[[.34,(e,t,n)=>{e.hiz(17),n.ses(`atil`,e.p,1.1)}],[.5,(e,t,n)=>{e.hiz(2);let r=e.on(1.1,1);t.kesik(r,e.yon,.7,2.1,0xf4faff,4885192),t.kesik(r,e.yon,-.7,2.1,0xf4faff,4885192),n.ses(`kes`,r,1),e.alan(r,2,{h:8,it:12,yu:5,savur:1,tip:`kesik`,g:1.4})}]]}]},e3.kukla={...f6,isim:`Tahta Kukla`,tz:`tekme`,renk:[0xffe9b0,0xc4843a],can:34,hiz:5.4,ses:1.2,dus:1,tahta:1,yet:[{ad:`Fırıldak`,cd:7,sure:1.1,men:5,kay:1,iz:`ayakSag`,klip:W(`tekme`,1.1,[[.3,{...G(-60,6),k:[0,-.2,0]},`s`,.9],[.8,{t:[0,1080,0],kr:[0,0,20],b:[0,0,4],g:[0,0,4],h:[0,0,-18],k:[0,.02,0],R:[-1,.2,0,1],L:[1,.2,0,1],fR:[-.7,.9,.4],Ra:[10,0],fL:[.04,0,0]},`l`,2],[1.1,{t:[0,1080,0]}]]),olay:[],her(e,t,n){n>.3&&n<.8&&(e.hiz(6),e.oy.her(e,`fr`,.2)&&(e.oy.ses(`sav`,e.p,1.1),e.alan(e.p.clone().setY(e.p.y+1),1.9,{h:3,it:6,ss:.4,merkez:1,tip:`tekme`,kisa:1})))}}]},e3.bekci={...f6,isim:`Taş Bekçi`,tz:`pehlivan`,renk:[0xc8ffe8,4898976],can:170,hiz:4.4,ses:.55,dus:1,tas:1,olc:1.5,dev:26,yet:[{ad:`Yer Yumruğu`,cd:7,sure:1.7,men:9,klip:W(`pehlivan`,1.7,[[.7,{...K(-22,14),k:[0,.1,0],R:[-.35,1,-.2,1],L:[.35,1,-.2,1],...J},`s`,.7],[.86,{...K(48),k:[0,-.36,.14],Rk:[-.2,-.7,.8,1.02],Lk:[.2,-.7,.8,1.02],...J},`x`,3],[1.3,{...K(44),k:[0,-.36,.14],Rk:[-.2,-.7,.8,1.02],Lk:[.2,-.7,.8,1.02],...J}]]),olay:[[.05,(e,t)=>t.taban(e.on(2,0),4,8384720,2787956,.85,[.8,2,1,0])],[.86,(e,t,n)=>{let r=e.on(2,0);t.catlak(r,4.6,5,8384720),t.dalga(r,5.4,2.4,t.zemRenk(r),0x9a8a74),t.sars(1,r),t.toprak(r,18,1,8),t.moloz(r,10,.4,0x9a9184,8),n.ses(`cak`,r,.8),e.alan(r,4.3,{h:13,it:12,yu:10,savur:1,merkez:1,tip:`agir`,g:1.7,dy:2})}]]},{ad:`Kaya Fırlat`,cd:9,sure:1.6,men:20,klip:W(`pehlivan`,1.6,[[.4,{...K(44),k:[0,-.4,.1],Rk:[-.2,-.9,.5,1],Lk:[.2,-.9,.5,1],...J}],[.85,{...K(-20,14),k:[0,.04,-.05],R:[-.3,1,-.3,1],L:[.3,1,-.3,1],...J},`s`,.8],[1,{...K(34),k:[0,-.2,.2],Rk:[-.2,.1,1,1.04],Lk:[.2,.1,1,1.04],...q},`x`,3]]),olay:[[.4,(e,t,n)=>{t.toprak(e.on(1.2,0),10,.9,5),n.ses(`tas`,e.p,.7)}],[.98,(e,t,n)=>{let r=e.on(1.4,3),i=e.hp(9,.8).sub(r),a=Math.max(3,Math.hypot(i.x,i.z)),o=a/19,s=B(i.x/a,(i.y+11*o*o)/o/19,i.z/a);n.ses(`sav`,r,.5),l3(e,r,s,{v:19,g:22,nes:`kor`,s:2.2,t:3,r:1.5,yk:.6,donme:[6,2,3],ham:1,vur:{h:12,it:14,yu:7,savur:1,tip:`agir`,g:1.6},bit:r=>{t.moloz(r,14,.5,0x9a9184,9),t.toprak(r,12,.9,7),t.catlak(r,2.4,4),t.sars(.5,r),n.ses(`tas`,r,.8),e.alan(r,2.6,{h:7,it:8,yu:7,savur:1,merkez:1,tip:`agir`})}})}]]}]},Object.assign(C2,{bogac:{iris:[`#2c1408`,`#7a4218`,`#c98b4a`],kas:`#2a1a16`,kk:.0105,gw:.0225,gh:.0148,gy:.11,ay:.0355,by:.067},poyraz:{iris:[`#0f4a66`,`#2aa3b8`,`#b6f5ee`],kas:`#7f9db4`,kk:.0058},koz:{iris:[`#7a2208`,`#e06a14`,`#ffd36a`],kas:`#231a20`,kk:.0098,gw:.0228,gh:.0152,gy:.112,by:.068,ay:.043,ek(e){e.strokeStyle=`rgba(226,152,112,.95)`,e.lineWidth=.0036,e.beginPath(),e.moveTo(.03,.17),e.lineTo(.062,.068),e.stroke()}},ayaz:{iris:[`#2a4a8a`,`#5aa0e0`,`#d8f4ff`],kas:`#8a4526`,kk:.0058,gw:.028,gh:.0265,ek(e){e.fillStyle=`rgba(236,96,92,.34)`;for(let t of[-1,1])e.beginPath(),e.ellipse(t*.063,.066,.015,.008,0,0,7),e.fill()}},gumbur:{iris:[`#2a160c`,`#6d4020`,`#b98350`],kas:`#241a1c`,kk:.0125,gw:.0225,gh:.017,gy:.11,ay:.033,by:.07,ek(e){e.fillStyle=`rgba(214,92,70,.32)`;for(let t of[-1,1])e.beginPath(),e.ellipse(t*.07,.075,.018,.012,0,0,7),e.fill()}},mercan:{iris:[`#0d4a44`,`#1fa08a`,`#a8f2d8`],kas:`#b8402f`,kk:.0066,gw:.0268,gh:.0225,ek(e){e.fillStyle=`rgba(140,72,44,.55)`;for(let[t,n]of[[-.056,.073],[-.047,.08],[-.066,.08],[.056,.073],[.047,.08],[.066,.08]])e.beginPath(),e.arc(t,n,.0021,0,7),e.fill()}},hurda:{iris:[`#5a3a08`,`#d99a1a`,`#ffe79a`],kas:`#4a3022`,kk:.0078,gw:.0285,gh:.026,ek(e){e.fillStyle=`rgba(40,40,48,.42)`,e.beginPath(),e.ellipse(-.058,.066,.016,.007,.3,0,7),e.fill(),e.beginPath(),e.ellipse(.05,.042,.01,.005,-.4,0,7),e.fill(),e.fillStyle=`#f3efe2`,e.save(),e.translate(.004,.072),e.rotate(-.12),e.fillRect(-.018,-.0055,.036,.011),e.restore()}},perde:{iris:[`#5a1206`,`#e0481a`,`#ffc76a`],kas:`#15131c`,kk:.006,gw:.0262,gh:.0165,tekGoz:1,gy:.104},zerre:{iris:[`#0d5a52`,`#3fe0c4`,`#e0fff4`],kas:`#2a1c18`,kk:.0095,gw:.0255,gh:.0165,gy:.112,agizsiz:1},sureyya:{iris:[`#3a1f7a`,`#8a5ce0`,`#f0d8ff`],kas:`#5a3f96`,kk:.0055,gw:.0282,gh:.027,ek(e){e.strokeStyle=`rgba(237,194,90,.95)`,e.lineWidth=.0022;for(let t of[0,1,2]){let n=t*1.0472;e.beginPath(),e.moveTo(-.064+Math.cos(n)*.0078,.066+Math.sin(n)*.0078),e.lineTo(-.064-Math.cos(n)*.0078,.066-Math.sin(n)*.0078),e.stroke()}}},haydut:{iris:[`#2a1a10`,`#6a4a2a`,`#b0855a`],kas:`#241a18`,kk:.0115,gw:.023,gh:.0145,gy:.11,agizsiz:1},korsan:{iris:[`#10303a`,`#3a7a8a`,`#a8dce0`],kas:`#2a1d18`,kk:.01,gw:.0235,gh:.0155,gy:.11,ek(e){e.strokeStyle=`rgba(232,170,140,.95)`,e.lineWidth=.0036,e.beginPath(),e.moveTo(-.05,.16),e.lineTo(-.036,.062),e.stroke()}}});var p6=B(),m6=B(),h6=B(),g6=class{constructor(e,t={}){this.guc=t.guc??2,this.kok=t.kok||`./dov/`,this.t=0,this.dl=[],this.zl=[],this.sl=[],this.hs=new Map,this.bakis=0,this.ky=.22,this.km=6.6,this.kmH=6.6,this.ruzgar=B(2.5,0,1.5),this.ses=()=>{},this.hz=1,this.yav=0,this.sonDon=-9,this.hassas=1;let n=this.r=new y0({canvas:e,antialias:this.guc>0&&!t.sade,powerPreference:`high-performance`,preserveDrawingBuffer:!!t.test});n.info.autoReset=!0,this.po=t.test?1:this.guc>1?1.75:this.guc?1.3:1,n.setPixelRatio(Math.min(devicePixelRatio||1,this.po)),this.sahne=new Si,this.kam=new ap(64,1,.1,1500),this.dunya=new ry(this.sahne,{guc:this.guc}),this.fx=new my(this.sahne,this.dunya,this.guc),this.golge=new ov(this.guc>1?2048:1024,this.guc>1?32:24),this.golgeK=0,this.kh=B(0,11,0),this.ustluk(),t.test||(this.boyut(),addEventListener(`resize`,()=>this.boyut()))}boyut(e=innerWidth,t=innerHeight){this.r.setSize(e,t,!1),this.kam.aspect=e/t,this.dik=e<t,this.kam.updateProjectionMatrix(),this.U.or.value=e/t}ustluk(){let e=new ef({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:this.U={t:ev.zaman,c:{value:0},k:{value:0},ka:{value:0},or:{value:1.6},kr:{value:new L(1,1,1)}},vertexShader:`varying vec2 v; void main(){ v=position.xy; gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:`varying vec2 v; uniform float t,c,k,ka,or; uniform vec3 kr; float hs(float p){ return fract(sin(p*127.1)*43758.5); } void main(){ vec2 p=v*vec2(or,1.); float r=length(p)/length(vec2(or,1.)),a=atan(p.y,p.x)*28.; float s=floor(t*24.); float i=floor(a),f=fract(a)-.5; float n=hs(i+s*7.3),w=smoothstep(.42+.5*n,1.15,r)*.48; float L=step(abs(f),w)*step(.45,n)*c; vec4 o=vec4(kr,L*.85); float g=smoothstep(.55,1.05,r)*k; o=mix(o,vec4(.75,.06,.05,1.),g*(1.-o.a)); o.a=max(o.a,g*.8); o=mix(o,vec4(.02,.01,.05,1.),ka); gl_FragColor=o; }`}),t=this.ust=new Ss(new gd(2,2),e);t.frustumCulled=!1,t.renderOrder=999,t.visible=!1,this.sahne.add(t)}cizgi(e=.25,t=0xffffff){this.czT=e,this.czT0=e,this.U.kr.value.set(t)}kizar(e){this.kzT=Math.min(1,(this.kzT||0)+e)}sonra(e,t){this.zl.push({t:this.t+e,f:t})}is(e,t,n){this.sl.push({t:e,y:0,f:t,bit:n})}her(e,t,n){let r=e.id+t,i=this.hs.get(r)??-9;return this.t-i<n&&this.t>=i?!1:(this.hs.set(r,this.t),!0)}ekle(e,t,n){let r=new a3(this,e,t,n);return this.dl.push(r),r}cikar(e){e.sil(),this.dl=this.dl.filter(t=>t!==e),e===this.kilit&&(this.kilit=0);for(let t of this.dl)t.hdf===e&&(t.hdf=0),t.kilit===e&&(t.kilit=0),t.vh===e&&(t.vh=0)}bildir(){}vurGonder(){}hasarYaz(e,t,n,r){this.ui?.hasar(e,t,n,r)}yazi(e,t){this.ui?.yazi(e,t)}tut(e,t,n,r){t.uzak&&this.tutGonder?.(e,t,n,r),e.tutla(t,n,r)}yenildi(e,t){this.fx.sars(.7,e.p),(e===this.ben||t===this.ben)&&(this.yavas(.55,.28),this.cizgi(.4)),this.ui?.yenildi?.(e,t),this.olay?.yenildi(e,t)}yavas(e,t){this.yav=e,this.yavH=t}kozAni(e){this.ses(`kozac`,e.p,1);let t=this.ben?e.p.distanceTo(this.ben.p):0;e===this.ben&&(this.sin={d:e,t:0,s:1.02}),this.ui?.koz?.(e,t)}adim(e){let t=Math.min(e,.05);this.yav>0&&(this.yav-=t,t*=this.yavH),this.dt=t,this.t+=t,ev.zaman.value+=t;for(let e=this.zl.length-1;e>=0;e--)this.zl[e]&&this.zl[e].t<=this.t&&(0,this.zl.splice(e,1)[0].f)();for(let e=0;e<this.sl.length;e++){let n=this.sl[e],r=Math.min(t,n.t-n.y);n.y+=t,n.f(r,n.y),n.y>=n.t&&(n.son=1,n.bit?.())}this.sl=this.sl.filter(e=>!e.son),this.olay?.guncelle(t);for(let e of this.dl.slice())e.gitti||e.guncelle(t);this.itis(t),this.dunya.guncelle(t,this.ben?.p),this.kamera(e),this.fx.guncelle(t,this.kam),this.hs.size>400&&this.hs.clear();let n=this.U;this.czT>0&&(this.czT-=e),n.c.value=V((this.czT||0)/(this.czT0||1)),this.kzT=Math.max(0,(this.kzT||0)-e*1.7);let r=this.ben?this.ben.can/this.ben.tam:1;n.k.value=Math.max(this.kzT*.8,this.ben?.canli&&r<.25?.22+.1*Math.sin(this.t*6):0),n.ka.value=w0(n.ka.value,this.karart||0,9,e),this.ust.visible=n.c.value>0||n.k.value>.01||n.ka.value>.01}itis(e){let t=this.dl;for(let n=0;n<t.length;n++)for(let r=n+1;r<t.length;r++){let i=t[n],a=t[r];if(!i.canli||!a.canli||i.st===`tut`||a.st===`tut`||i.gizli||a.gizli||i.hv||a.hv)continue;let o=a.p.x-i.p.x,s=a.p.z-i.p.z,c=Math.hypot(o,s),l=.42*(i.olc+a.olc);if(c>=l||Math.abs(i.p.y-a.p.y)>1.5)continue;let u=(l-c)*.5*(1-Math.exp(-18*e))/(c||1),d=c?o*u:.01,f=s*u;i.uzak||(i.p.x-=d,i.p.z-=f),a.uzak||(a.p.x+=d,a.p.z+=f)}}don(e,t){this.bakis-=e,this.ky=V(this.ky+t,-.55,1.2),this.sonDon=this.t}kamera(e){let t=this.kam,n=this.ben;if(this.serbestK)this.serbestK(t,e);else if(n){let r=this.kilit;if(r&&(!r.canli||r.gitti||r.p.distanceTo(n.p)>30)&&(this.kilit=0,n.kilit=0),this.kilit){let t=Math.atan2(r.p.x-n.p.x,r.p.z-n.p.z);Math.hypot(r.p.x-n.p.x,r.p.z-n.p.z)>.9&&(this.bakis+=C0(this.bakis,t)*(1-Math.exp(-6.5*e))),this.ky=w0(this.ky,V(.2-(r.p.y-n.p.y)*.03,0,.5),3,e)}else if(this.dokun&&this.t-this.sonDon>1.1&&n.st===`serbest`&&Math.hypot(n.v.x,n.v.z)>3){let t=C0(this.bakis,Math.atan2(n.v.x,n.v.z));Math.abs(t)<2.5&&(this.bakis+=t*(1-Math.exp(-1.1*e)))}let i=n.p.y+1.62*n.olc,a=n.p.distanceTo(this.kh)>26;this.kh.x=a?n.p.x:w0(this.kh.x,n.p.x,17,e),this.kh.z=a?n.p.z:w0(this.kh.z,n.p.z,17,e),this.kh.y=a?i:w0(this.kh.y,i,n.yer?9:7,e);let o=n.st===`yetenek`&&n.yi===4,s=(this.kmH+(n.kozA?.6:0)+(this.dik?1.6:0))*(o?1.7:1);this.km=w0(this.km,s,o?4:5,e);let c=Math.cos(this.ky),l=p6.set(-Math.sin(this.bakis)*c,Math.sin(this.ky),-Math.cos(this.bakis)*c),u=m6.copy(this.kh);u.x-=Math.cos(this.bakis)*.55,u.z+=Math.sin(this.bakis)*.55;let d=Math.max(1.1,this.dunya.isin(u,l,this.km)-.25);this.kL=d<(this.kL??d)?d:w0(this.kL??d,d,5,e),t.position.copy(u).addScaledVector(l,this.kL);let f=this.dunya.h(t.position.x,t.position.z)+.3;t.position.y<f&&(t.position.y=f),t.position.y<.35&&(t.position.y=.35);let p=h6.copy(u);this.kilit&&p.lerp(p6.copy(r.p).setY(r.p.y+1.1),.3);let m=62+(n.st===`atil`?9:0)+(n.kozA?3:0)+(this.dik?8:0);if(this.sin){let n=this.sin;if(n.t+=e,n.t>=n.s||!n.d.canli)this.sin=0;else{let e=n.t/n.s,r=x0(0,.16,e)*(1-x0(.88,1,e)),i=n.d.yon+.55-e*.5,a=b0(2.7,2.05,e),o=n.d.p,s=B(o.x+Math.sin(i)*a,o.y+1.05+e*.25,o.z+Math.cos(i)*a),c=this.dunya.h(s.x,s.z)+.3;s.y<c&&(s.y=c),t.position.lerp(s,r),p.lerp(B(o.x,o.y+1.45,o.z),r),m=b0(m,50,r)}}t.fov=w0(t.fov,m,9,e);let h=this.fx.kam;t.lookAt(p),t.position.addScaledVector(p6.set(1,0,0).applyQuaternion(t.quaternion),h.x*.3).addScaledVector(p6.set(0,1,0).applyQuaternion(t.quaternion),h.y*.3),t.rotateZ(h.x*.018)}t.updateProjectionMatrix(),t.updateMatrixWorld()}ciz(){this.fx.toz.yukle();let e=this.ben?this.ben.p:this.kh,t=this.dunya.ar;t.ot_&&t.ot_.material.uniforms.oy.value.copy(e),(this.guc>0||(this.golgeK^=1))&&this.golge.ciz(this.r,this.sahne,this.ortaG||e),this.r.render(this.sahne,this.kam)}},_6=e=>document.querySelector(e),v6=B(),y6=(e,t={},...n)=>{let r=document.createElement(e);for(let e in t)e===`on`?r.onclick=t[e]:e===`html`?r.innerHTML=t[e]:e in r&&e!==`style`?r[e]=t[e]:r.setAttribute(e,t[e]);return r.append(...n),r},b6={ayar:`<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2.4"/><circle cx="8" cy="17" r="2.4"/>`,kapa:`<path d="M6 6l12 12M18 6L6 18"/>`,ev:`<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>`},x6=e=>`<svg viewBox="0 0 24 24" aria-hidden="true">${b6[e]}</svg>`,S6=e=>e.toLocaleLowerCase(`tr`).replace(/(^|\s)(\S)/g,(e,t,n)=>t+n.toLocaleUpperCase(`tr`)),C6=class{constructor(e){this.o=e,this.a=e.ayar,this.mob=e.mob,this.pl=new Map,this.hs=[],this.sz=[],this.n=0,this.kur()}get oy(){return this.o.oy}kur(){let e=this.e=_6(`#ekran`),t=this.o;document.body.classList.toggle(`mob`,this.mob),e.innerHTML=`<div id="dunya_"></div><div id="yad" class="ck" aria-hidden="true"></div>
<div id="sol"><button id="kisi" aria-label="Karakter değiştir"><i></i><span><b></b><small>Değiştir<kbd>C</kbd></small></span></button><div id="ust2"><div class="cubuk"><s></s><u></u></div><div class="cubuk"><u></u></div></div><div id="tur" role="group" aria-label="Oyun türü"><button data-t="tek">Tek kişi</button><button data-t="cok">Online</button></div></div>
<div id="gorev"><div id="gyaz" hidden><b></b><span></span></div><div id="pip"></div><div id="reis" hidden><b class="ck"></b><div class="cubuk"><s></s><u></u></div></div><div id="durum" role="status" hidden></div></div>
<div id="sag"><div><button class="ikon" id="bay" aria-label="Ayarlar" title="Ayarlar">${x6(`ayar`)}</button><button class="ikon" id="bev" aria-label="Siteye dön" title="Siteye dön">${x6(`ev`)}</button></div><ul id="liste" hidden></ul><div id="akis" style="display:grid"></div></div>
<div id="seri" class="ck" hidden><b></b><span class="ck">vuruş</span></div><div id="ilan" hidden><b class="ck"></b><span></span></div><div id="ipu" role="status" hidden></div>
<div id="yenik" hidden><b class="ck">Yenildin</b><span class="ck"></span></div>
<div id="alt"><div id="can"><div class="cubuk"><s></s><u></u><span></span></div></div><div id="yet"></div></div>
<div id="tel"><div id="cub"><i></i></div><button class="tb" id="tv">Vur</button><button class="tb" id="tz">Zıpla</button><button class="tb" id="ta">Atıl</button><button class="tb" id="tb">Blok</button><button class="tb" id="tk">Kilit</button><div id="ty"></div></div>`;let n=e=>`<button class="y" data-i="${e}"><em>${e+1}</em><span></span></button>`,r=e=>`<button class="y" id="${e}"><em>G</em><span><b>KOZ</b><br><small></small></span></button>`;_6(`#yet`).innerHTML=[0,1,2,3].map(n).join(``)+r(`kozd`),_6(`#ty`).innerHTML=[0,1,2,3].map(n).join(``)+r(`tkoz`),this.Y=[0,1,2,3].map(t=>[...e.querySelectorAll(`[data-i="${t}"]`)]),this.KZ=[_6(`#kozd`),_6(`#tkoz`)];for(let e of this.KZ)e.classList.add(`kz`);this.dw=_6(`#dunya_`),this.ok=y6(`div`,{className:`et`,id:`ok`,hidden:!0,html:`<svg viewBox="0 0 24 24"><path d="M12 2l9 18-9-5-9 5z"/></svg><b class="ck"></b>`}),this.dw.append(this.ok),_6(`#kisi`).onclick=()=>this.sec(1),_6(`#bay`).onclick=()=>this.ayarlar(1),_6(`#bev`).onclick=()=>t.cik();for(let n of e.querySelectorAll(`#tur button`))n.onclick=()=>{n.blur(),t.tur(n.dataset.t)};for(let e of this.Y)for(let n of e)this.bas(n,()=>t.yet(+n.dataset.i));for(let e of this.KZ)this.bas(e,()=>t.koz())}bas(e,t){e.addEventListener(`pointerdown`,e=>{e.preventDefault(),e.stopPropagation(),t()}),e.addEventListener(`keydown`,e=>e.preventDefault())}goster(){this.e.hidden=!1}kisi(e){let t=e3[e];_6(`#kisi i`).style.backgroundImage=`url(./kart/${e}.webp)`,_6(`#kisi b`).textContent=t.isim,this.Y.forEach((e,n)=>e.forEach(e=>(e.querySelector(`span`).textContent=t.yet[n].ad,e.title=t.yet[n].ac))),this.pn&&this.secCiz()}tur(e){for(let t of document.querySelectorAll(`#tur button`))t.setAttribute(`aria-pressed`,t.dataset.t===e);_6(`#gyaz`).hidden=e===`cok`,_6(`#pip`).replaceChildren(),_6(`#reis`).hidden=!0,_6(`#liste`).hidden=e!==`cok`,_6(`#akis`).replaceChildren(),_6(`#ilan`).hidden=!0,this.reis=0,this.durum(``),this.ok.hidden=!0}sec(e){if(!e)this.pn?.remove(),this.pn=0,document.body.classList.remove(`pan`),this.o.secKapa();else if(!(this.pn||this.ay)){this.pn=y6(`div`,{className:`pen`,id:`sec`,role:`dialog`,"aria-label":`Karakter seç`}),this.pn.innerHTML=`<div class="bas"><h2>Dövüşçünü seç</h2><button class="dg" id="sk">Dövüşe dön</button></div><div id="izg">${d6.map(e=>`<button data-k="${e}" aria-label="${e3[e].isim}"><img src="./kart/${e}.webp" alt="" draggable="false"><span>${e3[e].isim}</span></button>`).join(``)}</div><div id="tan"></div>`,this.e.append(this.pn),document.body.classList.add(`pan`);for(let e of this.pn.querySelectorAll(`[data-k]`))e.onclick=()=>this.o.sec(e.dataset.k);_6(`#sk`).onclick=()=>this.sec(0),this.o.secAc(),this.secCiz()}}secCiz(){let e=this.oy.ben.ad,t=e3[e];for(let t of this.pn.querySelectorAll(`[data-k]`))t.setAttribute(`aria-pressed`,t.dataset.k===e);_6(`#tan`).innerHTML=`<h3>${t.isim}</h3><p>${t.unvan}. ${t.tanit}</p><ul>${t.yet.map((e,t)=>`<li><b>${t+1}. ${e.ad}</b><span>${e.ac}</span></li>`).join(``)}<li><b>Koz: ${S6(t.koz.ad)}</b><span>${t.koz.ac||`Dönüş: daha hızlı, daha güçlü`}</span></li><li><b>Son koz: ${S6(t.son.ad)}</b><span>${t.son.ac||`Koz açıkken bir kez daha bas`}</span></li></ul>`}ayarlar(e){if(!e){this.ay?.remove(),this.ay=0,document.body.classList.remove(`pan`),this.o.ayarKapa();return}if(this.ay)return;this.pn&&this.sec(0);let t=this.a,n=this.ay=y6(`div`,{className:`pen`,id:`aya`,role:`dialog`,"aria-label":`Ayarlar`}),r=this.mob?[[`Sol taraf`,`Yürü`],[`Sağ tarafı sürükle`,`Etrafa bak`],[`Vur`,`Basılı tut: seri vuruş`],[`Zıpla`,`Havada bir daha zıpla`],[`Atıl`,`Kaçış, dayak yerken de çıkar`],[`Blok`,`Basılı tut`],[`Kilit`,`Rakibe kilitlen`],[`KOZ`,`Dolunca dönüş`]]:[[`WASD`,`Yürü`],[`Sol tık`,`Vur, basılı tut: seri`],[`1 2 3 4`,`Yetenekler`],[`G`,`Koz: dönüş, sonra büyük vuruş`],[`Q`,`Atıl, dayaktan çık`],[`F ya da sağ tık`,`Blok`],[`Boşluk`,`Zıpla, havada bir daha`],[`E ya da Tab`,`Rakibe kilitlen`],[`C`,`Karakter değiştir`],[`Tekerlek`,`Yakınlaş, uzaklaş`]];n.innerHTML=`<div class="bas"><h2>${this.o.durdu?.()?`Mola`:`Ayarlar`}</h2><button class="ikon" aria-label="Kapat" id="ak">${x6(`kapa`)}</button></div><label>Ses<input type="range" min="0" max="1" step=".05" data-a="ses"></label><label>Müzik<input type="range" min="0" max="1" step=".05" data-a="muzik"></label><label>Bakış hızı<input type="range" min=".3" max="2.5" step=".1" data-a="hassas"></label><div class="st"><span>Görüntü</span><div class="sg" data-s="kalite"><button data-v="">Otomatik</button><button data-v="0">Hafif</button><button data-v="1">Orta</button><button data-v="2">Yüksek</button></div></div><div class="st"><span>Parlamalar</span><div class="sg" data-s="sade"><button data-v="">Tam</button><button data-v="1">Az</button></div></div><div id="tus">${r.map(e=>`<div><b>${e[0]}</b><span>${e[1]}</span></div>`).join(``)}</div><div class="sira"><button class="dg n" id="ad_">Devam et</button><button class="dg k" id="am_">Meydana dön</button><button class="dg k" id="ab_">Görevleri baştan başlat</button></div>`,this.e.append(n),document.body.classList.add(`pan`);for(let e of n.querySelectorAll(`input`))e.value=t[e.dataset.a],e.oninput=()=>{t[e.dataset.a]=+e.value,this.o.ayarla(e.dataset.a)};for(let e of n.querySelectorAll(`.sg`)){let n=e.dataset.s,r=()=>{for(let r of e.children)r.setAttribute(`aria-pressed`,String(t[n]??``)===r.dataset.v)};r();for(let i of e.children)i.onclick=()=>{t[n]=i.dataset.v,r(),this.o.ayarla(n)}}_6(`#ak`).onclick=_6(`#ad_`).onclick=()=>this.ayarlar(0),_6(`#am_`).onclick=()=>{this.ayarlar(0),this.o.meydan()};let i=_6(`#ab_`);i.onclick=()=>{i.em?(this.ayarlar(0),this.o.bastan()):(i.em=1,i.textContent=`Emin misin? Bir daha bas`,setTimeout(()=>{i.em=0,i.isConnected&&(i.textContent=`Görevleri baştan başlat`)},3500))},this.o.ayarAc()}gorev(e,t,n,r){this.G=e,_6(`#gyaz`).hidden=!1,_6(`#gyaz b`).textContent=e.s,this.sayac(n,r),this.reis=0,_6(`#reis`).hidden=!0,_6(`#ilan`).hidden=!0,t!==0&&this.o.ses(`zil`)}sayac(e,t){let n=_6(`#pip`);t<2?n.replaceChildren():(n.children.length!==t&&n.replaceChildren(...Array.from({length:t},()=>y6(`i`))),[...n.children].forEach((n,r)=>n.classList.toggle(`a`,r<t-e)))}bitti(e,t){_6(`#reis`).hidden=!0,this.reis=0;let n=e+1===t;this.ilan(n?`Adanın şampiyonu sensin`:`Görev tamam`,n?`Rövanşlar başlıyor, istediğin kadar dövüş`:`Güçlendin: canın ve vuruşun arttı`,n?6:3.1)}ilan(e,t,n){let r=_6(`#ilan`);r.hidden=!1,r.classList.remove(`a`),r.offsetWidth,r.classList.add(`a`),r.children[0].textContent=e,r.children[1].textContent=t,clearTimeout(this.iz),this.iz=setTimeout(()=>r.hidden=!0,n*1e3)}konus(e,t){let n=y6(`div`,{className:`et`},y6(`div`,{className:`soz`,textContent:t}));this.dw.append(n),this.sz.push({e:n,d:e,t:4.2})}yenik(e,t){_6(`#yenik`).hidden=!e,document.body.classList.toggle(`olu`,!!e),e&&(_6(`#yenik span`).textContent=t&&t!==this.oy.ben?`${t.isim} seni yere serdi. Hemen dönüyorsun`:`Hemen dönüyorsun`,this.o.ses(`yenik`))}ipucu(e){let t=_6(`#ipu`);t.hidden=!e,e&&(t.textContent=e)}durum(e){let t=_6(`#durum`);t.hidden=!e,t.textContent=e||``}liste(e,t){_6(`#liste`).replaceChildren(...e.slice(0,8).map(e=>y6(`li`,{className:e.ben?`ben`:``},y6(`span`,{textContent:e.ad}),y6(`span`,{textContent:e.y}))),y6(`li`,{className:`not`,textContent:e.length>1?`${e.length} kişi, ${t} bot`:`Şimdilik tek sensin, ${t} bot var`}))}akis(e,t){let n=y6(`p`,{textContent:e,className:t?`on`:``}),r=_6(`#akis`);for(r.append(n);r.children.length>4;)r.firstChild.remove();setTimeout(()=>n.remove(),5200)}hasar(e,t,n,r){let i=this.oy.ben;if(t<.4||r!==i&&e!==i)return;if(r===i&&!n&&(this.sr=this.oy.t-(this.srT??-9)<1.7?this.sr+1:1,this.srT=this.oy.t,this.sr>1)){let e=_6(`#seri`);e.hidden=!1,e.firstChild.textContent=this.sr,e.classList.remove(`v`),e.offsetWidth,e.classList.add(`v`)}if(e===i)return;let a=this.hs.find(e=>e.t<=0);if(!a){if(this.hs.length>22)return;a={e:y6(`div`,{className:`et hs ck`},y6(`span`)),p:B(),t:0},this.dw.append(a.e),this.hs.push(a)}a.t=.75,a.p.set(e.p.x+(Math.random()-.5)*.9,e.p.y+1.7*e.olc+Math.random()*.4,e.p.z+(Math.random()-.5)*.9),a.e.hidden=!1,a.e.className=`et hs ck`+(n?` bl`:t>=9?` bu`:``),a.e.firstChild.textContent=n?`Blok`:Math.max(1,Math.round(t)),a.e.offsetWidth,a.e.classList.add(`a`)}yazi(e,t){e===this.oy.ben&&this.yaz(t,0)}yaz(e,t){let n=_6(`#yad`);n.textContent=e,n.className=`ck`+(t?` b`:``),n.offsetWidth,n.classList.add(`a`)}koz(e,t){e===this.oy.ben?this.yaz(e.k.koz.ad,1):t<30&&e.reis&&this.yaz(`${e.k.isim}: ${e.k.koz.ad}`,0)}yenildi(){}yer(e,t,n=0){v6.copy(e),v6.y+=n,v6.project(this.oy.kam);let r=v6.z<1&&Math.abs(v6.x)<1.15&&Math.abs(v6.y)<1.2;return t.g_!==r&&(t.g_=r,t.style.visibility=r?``:`hidden`),r&&(t.style.transform=`translate(${((v6.x*.5+.5)*this.W).toFixed(1)}px,${((.5-v6.y*.5)*this.H).toFixed(1)}px) translate(-50%,-100%)`),r}guncelle(e,t){let n=this.oy,r=n.ben;if(!r)return;this.W=innerWidth,this.H=innerHeight,this.n++;for(let t of this.hs)t.t>0&&(t.t-=e,t.t<=0?t.e.hidden=!0:this.yer(t.p,t.e));this.sz=this.sz.filter(t=>(t.t-=e,t.t<=0||t.d.gitti||!t.d.canli?(t.e.remove(),!1):(this.yer(t.d.p,t.e,2.45*t.d.olc),!0)));for(let e of n.dl){let t=this.pl.get(e),i=e.kisi||e.botM;if(!(e!==r&&e.canli&&e.hazir&&!e.gizli&&!e.reis&&e.p.distanceTo(r.p)<(i?34:e.can<e.tam||e===n.kilit?18:0))){t&&!t.hidden&&(t.hidden=!0);continue}t||(t=y6(`div`,{className:`et pl`},y6(`b`,{className:`ck`}),y6(`div`,{className:`cubuk`},y6(`s`),y6(`u`))),this.pl.set(e,t),this.dw.append(t)),t.hidden&&(t.hidden=!1),i&&t.ad_!==e.isim&&(t.children[0].textContent=t.ad_=e.isim);let a=V(e.can/e.tam);if(t.o_!==a){t.o_=a;for(let e of t.children[1].children)e.style.transform=`scaleX(${a})`}t.k_!==(e===n.kilit)&&t.classList.toggle(`kil`,t.k_=e===n.kilit),this.yer(e.p,t,2.12*e.olc)}if(this.n%30==0)for(let[e,t]of this.pl)e.gitti&&(t.remove(),this.pl.delete(e));if(!t)this.ok.hidden=!0;else{let e=t.d&&t.u<13;if(this.ok.hidden=!!e,!e){v6.copy(t.p),v6.y+=t.d?2.6*t.d.olc:2.4,v6.project(n.kam);let e=v6.x,r=v6.y,i=180,a=v6.z>1;if(a&&(e=-e,r=-r),a||Math.abs(e)>.86||Math.abs(r)>.72){let t=Math.max(Math.abs(e)/.86,Math.abs(r)/(r>0?.56:.5),a?.001:0)||1;e/=t,r/=t,i=Math.atan2(e*this.W,r*this.H)*57.3}this.ok.style.transform=`translate(${((e*.5+.5)*this.W).toFixed(1)}px,${((.5-r*.5)*this.H).toFixed(1)}px) translate(-50%,-50%)`,this.ok.firstChild.style.transform=`rotate(${i.toFixed(0)}deg)`;let o=Math.round(t.u)+` m`;this.om!==o&&(this.ok.lastChild.textContent=this.om=o)}}if(this.G&&this.n%10==0&&this.o.mod()===`tek`){let e=t&&t.u>14?`${this.G.y}, ${Math.round(t.u)} metre`:this.G.y;this.gs!==e&&(_6(`#gyaz span`).textContent=this.gs=e)}let i=this.o.mod()===`tek`?n.dl.find(e=>e.reis&&e.canli):0;if(i!==this.reis&&(this.reis=i,_6(`#reis`).hidden=!i,i&&(_6(`#reis b`).textContent=i.isim)),i)for(let e of _6(`#reis .cubuk`).children)e.style.transform=`scaleX(${V(i.can/i.tam)})`;let a=V(r.can/r.tam),o=this.mob?`#ust2 .cubuk`:`#can .cubuk`;if(this.co!==a){this.co=a;let e=_6(o);e.children[0].style.transform=e.children[1].style.transform=`scaleX(${a})`,this.mob||(e.children[2].textContent=`${Math.max(0,Math.ceil(r.can))} / ${Math.round(r.tam)}`)}let s=+!!this.mob;for(let e=0;e<4;e++){let t=this.Y[e][s],n=r.k.yet[e],i=r.cd[e],a=i>0?V(i/(n.cd*(r.kozA?.55:1))):0,o=a.toFixed(2);t.q_!==o&&(t.q_=o,t.style.setProperty(`--d`,o),t.classList.toggle(`bek`,a>0),a===0&&t.v_&&(t.classList.remove(`don`),t.offsetWidth,t.classList.add(`don`)),t.v_=a>0)}let c=this.KZ[s],l=r.koz/100,u=l.toFixed(2);c.z_!==u&&(c.z_=u,c.style.setProperty(`--k`,u),this.mob&&(_6(`#ust2 .cubuk:last-child u`).style.transform=`scaleX(${l})`));let d=r.kozA?r.sonK?0:2:+(l>=1);c.dl!==d&&(c.dl=d,c.classList.toggle(`dolu`,d>0),c.querySelector(`small`).textContent=d===2?r.k.son.ad:d===1?`hazır`:``,d===1&&this.o.ses(`hazir`)),this.srT!==void 0&&n.t-this.srT>1.7&&(_6(`#seri`).hidden=!0,this.srT=void 0)}},w6=e=>document.querySelector(e),T6=class{constructor(e){this.o=e,this.t=new Set,this.x=this.y=0,this.vur=this.blok=this.zip=0,this.ps={};let t=w6(`#sahne`);this.c=t,this.pc(t),this.tel(t)}get acik(){return!this.o.kapali()}yet(e){this.acik&&(this.y_=e,this.yT=.35)}koz(){this.acik&&(this.k_=1,this.kT=.35)}pc(e){addEventListener(`keydown`,e=>{if(e.ctrlKey||e.metaKey||e.altKey||e.target?.matches?.(`input`))return;let t=e.code;if(t===`Escape`)e.repeat||this.o.esc();else if([`Space`,`Tab`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`].includes(t)&&this.acik&&e.preventDefault(),!e.repeat){if(t===`KeyC`)return this.o.sec();this.acik&&(this.o.dokun(),this.t.add(t),t===`Space`?(this.z1=.16,this.zip=1):t===`KeyQ`||t===`ShiftLeft`?this.at=.2:/^Digit[1-4]$/.test(t)?this.yet(t[5]-1):t===`KeyG`?this.koz():(t===`KeyE`||t===`Tab`)&&this.o.kilit())}}),addEventListener(`keyup`,e=>{this.t.delete(e.code),e.code===`Space`&&(this.zip=0)}),addEventListener(`blur`,()=>this.birak()),e.addEventListener(`mousedown`,t=>{if(!this.o.mob&&(this.o.dokun(),this.acik)){if(document.pointerLockElement!==e&&!this.kilitYok){let t;try{t=e.requestPointerLock?.()}catch{}t?.catch?.(()=>this.kilitYok=1),e.requestPointerLock||(this.kilitYok=1),this.sr=1}else this.sr=1,t.button===0?this.vur=1:t.button===2?this.blok=1:t.button===1&&(t.preventDefault(),this.o.kilit())}}),addEventListener(`mouseup`,e=>{this.o.mob||(e.button===0&&(this.vur=0),e.button===2&&(this.blok=0),this.sr=0)}),addEventListener(`contextmenu`,e=>e.preventDefault()),addEventListener(`mousemove`,t=>{if(this.o.mob||!this.acik||document.pointerLockElement!==e&&!(this.kilitYok&&this.sr))return;let n=.0023*this.o.hassas();this.o.don(V(t.movementX,-160,160)*n,V(t.movementY,-160,160)*n*.8)}),addEventListener(`wheel`,e=>{this.acik&&this.o.yakin(Math.sign(e.deltaY))},{passive:!0}),document.addEventListener(`pointerlockchange`,()=>{document.pointerLockElement!==e&&(this.vur=this.blok=0,this.o.kilitGitti())})}tel(e){let t=w6(`#cub`),n=()=>{let e=innerWidth<innerHeight;t.style.left=(e?92:108)+`px`,t.style.top=innerHeight-(e?108:92)+`px`,t.classList.remove(`a`),t.firstChild.style.transform=``};n(),addEventListener(`resize`,()=>!this.jp&&n()),e.addEventListener(`pointerdown`,n=>{if(this.o.mob&&(this.o.dokun(),this.acik)){try{e.setPointerCapture(n.pointerId)}catch{}n.clientX<innerWidth*.42&&this.jp===void 0?(this.jp=n.pointerId,this.jx=V(n.clientX,70,innerWidth),this.jy=V(n.clientY,70,innerHeight-66),t.style.left=this.jx+`px`,t.style.top=this.jy+`px`,t.classList.add(`a`),this.jo(n,t)):this.bp===void 0&&(this.bp=n.pointerId,this.bx=n.clientX,this.by=n.clientY)}}),e.addEventListener(`pointermove`,e=>{if(e.pointerId===this.jp)this.jo(e,t);else if(e.pointerId===this.bp){let t=.0062*this.o.hassas();this.o.don((e.clientX-this.bx)*t,(e.clientY-this.by)*t*.7),this.bx=e.clientX,this.by=e.clientY}});let r=e=>{e.pointerId===this.jp&&(this.jp=void 0,this.x=this.y=0,n()),e.pointerId===this.bp&&(this.bp=void 0)};e.addEventListener(`pointerup`,r),e.addEventListener(`pointercancel`,r),e.addEventListener(`lostpointercapture`,r);let i=(e,t,n,r)=>{let i=w6(e),a,o,s;i.addEventListener(`pointerdown`,e=>{if(e.preventDefault(),this.o.dokun(),this.acik){a=e.pointerId,o=e.clientX,s=e.clientY;try{i.setPointerCapture(a)}catch{}i.classList.add(`a`),t()}}),i.addEventListener(`pointermove`,e=>{if(e.pointerId===a&&r){let t=.005*this.o.hassas();this.o.don((e.clientX-o)*t,(e.clientY-s)*t*.6),o=e.clientX,s=e.clientY}});let c=e=>{e.pointerId===a&&(a=void 0,i.classList.remove(`a`),n?.())};i.addEventListener(`pointerup`,c),i.addEventListener(`pointercancel`,c)};i(`#tv`,()=>{this.vur=1,this.v1=1},()=>this.vur=0,1),i(`#tz`,()=>{this.z1=.16,this.zip=1},()=>this.zip=0),i(`#ta`,()=>this.at=.2),i(`#tb`,()=>this.blok=1,()=>this.blok=0),i(`#tk`,()=>this.o.kilit())}jo(e,t){let n=e.clientX-this.jx,r=e.clientY-this.jy,i=Math.hypot(n,r);i>50&&(n*=50/i,r*=50/i),t.firstChild.style.transform=`translate(${n}px,${r}px)`;let a=i<9?0:.02;this.x=n*a,this.y=-r*a}birak(){this.t.clear(),this.vur=this.blok=this.zip=0,this.x=this.y=0}yaz(e,t,n){let r=e.gd,i=this.t,a=e=>+!!i.has(e),o=this.x,s=this.y;this.acik?(o+=a(`KeyD`)+a(`ArrowRight`)-a(`KeyA`)-a(`ArrowLeft`),s+=a(`KeyW`)+a(`ArrowUp`)-a(`KeyS`)-a(`ArrowDown`)):o=s=0;let c=Math.hypot(o,s);c>1&&(o/=c,s/=c);let l=Math.sin(t),u=Math.cos(t);r.mx=l*s-u*o,r.mz=u*s+l*o;let d=this.acik;r.blok=d&&(this.blok||a(`KeyF`))?1:0,r.zipla=d&&this.zip?1:0,r.vur=d&&(this.vur||this.v1)?1:0,this.v1=0;for(let[e,t]of[[`z1`,`zipla1`],[`at`,`atil`]])this[e]>0&&(this[e]=0,d&&(r[t]=1));this.yT>0?(this.yT-=n,r.yet=this.y_,(e.y||e.cd[this.y_]>0)&&(this.yT=0,r.yet=null)):r.yet=null,this.kT>0?(this.kT-=n,r.koz=1,(e.st===`kozac`||e.st===`yetenek`)&&(this.kT=0,r.koz=0)):r.koz=0}},E6=class{constructor(e){this.oy=e}hedef(e){let t=null,n=e.bot.gor??26;for(let r of this.oy.dl){if(r===e||!r.canli||r.takim===e.takim||r.gizli||!r.hazir)continue;let i=r.p.distanceTo(e.p)-(r===e.sonVur&&this.oy.t-e.sonVurT<5?6:0)+ +!!r.kozA;i<n&&(n=i,t=r)}return t}sira(e,t){let n=0;for(let r of this.oy.dl)r!==e&&r.bot&&r.bot.sal===t&&r.canli&&this.oy.t<(r.bot.salT||0)&&n++;return n<(e.bot.kac??2)}guncelle(e,t){let n=e.gd,r=e.bot,i=this.oy;if(n.mx=n.mz=0,n.blok=0,n.yuru=0,!e.canli||!e.hazir)return;let a=r.sev??.3;r.k=(r.k||0)-t,r.k<=0&&(r.k=.3,r.h=this.hedef(e));let o=r.h&&r.h.canli?r.h:r.h=null;if(e.hdf2=o,r.uyu&&!o||!o){this.don(e,t);return}let s=o.p.x-e.p.x,c=o.p.z-e.p.z,l=Math.hypot(s,c),u=Math.atan2(s,c),d=1.75*(e.k.erim||1)*e.olc;if(r.t=(r.t||0)-t,e.st===`vurus`){l<d+1.4&&e.stT>e.vk.v+.06&&!r.kn&&(r.kn=1,Math.random()<.55+a*.42&&(n.vur=1,e.vn===2&&Math.random()<a*.35&&(n.zipla=1)));return}if(r.kn=0,n.zipla=0,e.st===`hasar`||e.st===`savrul`){r.kcs||(r.kcs=1,Math.random()<(a-.35)*.32&&(n.mx=-Math.sin(u),n.mz=-Math.cos(u),n.atil=1));return}if(r.kcs=0,e.st!==`serbest`&&e.st!==`blok`)return;let f=(o.st===`vurus`||o.st===`yetenek`)&&l<4.6&&Math.abs(C0(o.yon,u+Math.PI))<.9;if(f&&!r.tk){r.tk=1;let e=Math.random();if(e<a*.62)r.blT=H(.35,.8);else if(e<a*.85){let e=u+(Math.random()<.5?1.5:-1.5);n.mx=Math.sin(e),n.mz=Math.cos(e),n.atil=1;return}}if(f||(r.tk=0),r.blT>0)r.blT-=t,n.blok=1,o.st!==`vurus`&&o.st!==`yetenek`&&(r.blT=0);else if(e.koz>=100&&!e.kozA&&e.k.koz.klip&&l<12&&Math.random()<t*1.4)n.koz=1;else if(e.kozA&&!e.sonK&&e.k.son&&e.kozS<13&&l<13&&Math.random()<t*(.5+a))n.koz=1;else{if(r.t<=0){r.t=H(.35,1.1)*(1.3-a*.7);let t=this.sira(e,o);if(r.mod=t?Math.random()<.2-a*.1?`don`:`yak`:`don`,t&&r.mod===`yak`&&(r.sal=o,r.salT=i.t+2.4),r.yn=Math.random()<.5?1:-1,t&&Math.random()<.25+a*.5){let t=e.k.yet.map((e,t)=>t).filter(t=>e.k.yet[t]&&e.cd[t]<=0&&l<Math.min(e.k.yet[t].men,14)*.8&&!(e.ad===`zerre`&&t===1&&e.can>e.tam*.5));if(t.length){n.yet=(e=>e[Math.floor(Math.random()*e.length)])(t),r.sal=o,r.salT=i.t+2;return}}l>8&&l<18&&Math.random()<a*.5&&(n.mx=Math.sin(u),n.mz=Math.cos(u),n.atil=1)}if(r.mod===`yak`)l<d+.5&&Math.abs(o.p.y-e.p.y)<1.8?(e.hy=u,o.st===`yerde`||o.dmz>.3?(this.yuru(e,u+2.6,t,.6),n.yuru=1):Math.random()<t*(5+a*16)&&(n.vur=1,r.sal=o,r.salT=i.t+1.6)):this.yuru(e,u,t,1);else{let i=4.6+e.id.length%3*.8+e.olc,a=V((l-i)*.5,-1,1);this.yuru(e,u+r.yn*(1.57-a*1.2),t,1),l<i+3&&(n.yuru=1),e.hy=u}o.p.y>e.p.y+2&&l<5&&e.yer&&Math.random()<t*1.6&&(n.zipla1=1)}}yuru(e,t,n,r){let i=e.bot,a=e.gd,o=this.oy.dunya;i.sap>0&&(i.sap-=n,t+=i.sy),a.mx=Math.sin(t)*r,a.mz=Math.cos(t)*r,i.tk2=Math.hypot(e.v.x,e.v.z)<1.2&&e.st===`serbest`?(i.tk2||0)+n:0,i.tk2>.28&&(i.tk2=0,e.yer&&(a.zipla1=1),i.sap=H(.5,1.1),i.sy=Math.random()<.5?1.1:-1.1),o.yer(e.p.x+a.mx*2.6,e.p.z+a.mz*2.6,e.p.y+1.5)<-.7&&e.p.y>-.6&&!i.yuz&&(a.mx*=-.4,a.mz*=-.4)}don(e,t){let n=e.bot,r=n.ev;if(!r){n.gez&&this.gez(e,t);return}let i=r.x-e.p.x,a=r.z-e.p.z,o=Math.hypot(i,a);o>3.5?(this.yuru(e,Math.atan2(i,a),t,1),e.gd.yuru=o<14):e.can<e.tam&&e.st===`serbest`&&(e.can=Math.min(e.tam,e.can+e.tam*.1*t))}gez(e,t){let n=e.bot;if(!n.n||Math.hypot(n.n.x-e.p.x,n.n.z-e.p.z)<3||(n.nt=(n.nt||0)-t)<0){let e=H(E0),t=H(4,22);n.n=B(Math.cos(e)*t,0,Math.sin(e)*t),n.nt=9}this.yuru(e,Math.atan2(n.n.x-e.p.x,n.n.z-e.p.z),t,1)}},eb=3,tb=192,nb=288,rb=class{constructor(e){let t=this.d=e,n=B();this.y=new Float32Array(36864),this.ac=new Uint8Array(36864);for(let e=0;e<tb;e++)for(let r=0;r<tb;r++){let i=e*eb-nb,a=r*eb-nb,o=r*tb+e,s=this.y[o]=t.h(i,a),c=s>-.6&&Math.hypot(i,a)<262&&Math.hypot(i-128,a+106)>17;if(c&&(t.ar.nor(i,a,n),n.y<.7&&(c=0)),c){let e=B(i,s,a),n=e.clone();t.it(n,.9,1.7),n.distanceTo(e)>.5&&(c=0)}this.ac[o]=c?c===.5?2:1:0}this.ke=new Uint8Array(147456);let r=[[1,0],[0,1],[1,1],[-1,1]];for(let e=0;e<191;e++)for(let t=1;t<191;t++){let n=e*tb+t;if(this.ac[n])for(let i=0;i<4;i++){let a=(e+r[i][1])*tb+t+r[i][0];this.ac[a]&&this.engel(t*eb-nb,e*eb-nb,(t+r[i][0])*eb-nb,(e+r[i][1])*eb-nb)&&(this.ke[n*4+i]=1)}}}engel(e,t,n,r){let i=Math.hypot(n-e,r-t),a=Math.max(2,Math.ceil(i/.9)),o=this.p_||=B(),s=this.n_||=B();for(let i=1;i<a;i++){let c=e+(n-e)*i/a,l=t+(r-t)*i/a,u=this.d.h(c,l);if(u<-.6||(this.d.ar.nor(c,l,s),s.y<.64)||(o.set(c,u,l),this.d.it(o,.45,1.7),Math.hypot(o.x-c,o.z-l)>.05))return!0}return!1}kapali(e,t){let n=t-e;return n===1?this.ke[e*4]:n===tb?this.ke[e*4+1]:n===193?this.ke[e*4+2]:n===191?this.ke[e*4+3]:this.kapali(t,e)}no(e,t){let n=Math.max(0,Math.min(191,Math.round((e+nb)/eb)));return Math.max(0,Math.min(191,Math.round((t+nb)/eb)))*tb+n}yakin(e,t,n){let r=e=>this.ac[e]&&!(n&&this.U[e]>1e8),i=this.no(e,t);if(r(i))return i;let a=i%tb,o=i/tb|0,s=Math.max(0,this.d.h(e,t));for(let n=1;n<12;n++){let i=-1,c=1e9;for(let l=-n;l<=n;l++)for(let u=-n;u<=n;u++){if(Math.max(Math.abs(l),Math.abs(u))!==n)continue;let d=a+l,f=o+u;if(d<0||f<0||d>=tb||f>=tb)continue;let p=f*tb+d;if(!r(p))continue;let m=Math.abs(this.y[p]-s)+Math.hypot(d*eb-nb-e,f*eb-nb-t)*.5;m<c&&(c=m,i=p)}if(i>=0)return i}return i}hedef(e,t){this.cik=-1;let n=this.U=new Float32Array(36864).fill(1e9),r=this.yakin(e,t);this.hk=r,n[r]=0;let i=[r],a=[];a[0]=i;for(let e=0;e<a.length&&e<6e3;e++){let t=a[e];if(t){for(let r=0;r<t.length;r++){let i=t[r];if(Math.round(n[i])!==e)continue;let o=i%tb,s=i/tb|0;for(let e=-1;e<2;e++)for(let t=-1;t<2;t++){if(!e&&!t)continue;let r=o+e,c=s+t;if(r<0||c<0||r>=tb||c>=tb)continue;let l=c*tb+r;if(!this.ac[l]||this.kapali(i,l))continue;let u=this.y[i]-this.y[l],d=Math.hypot(e,t)*eb;if(u/d>.62)continue;let f=n[i]+d+Math.max(0,u)*1.6+(this.ac[l]===2?9:0);f<n[l]-.01&&(n[l]=f,(a[Math.round(f)]||=[]).push(l))}}a[e]=null}}this.hx=e,this.hz=t}uzak(e,t){return this.U?this.U[this.yakin(e,t,1)]:0}duz(e,t,n,r){return!this.engel(e,t,n,r)}sonra(e){let t=e%tb,n=e/tb|0,r=e;for(let i=-1;i<2;i++)for(let a=-1;a<2;a++){let o=t+i,s=n+a;if(o<0||s<0||o>=tb||s>=tb)continue;let c=s*tb+o;this.U[c]<this.U[r]&&this.ac[c]&&(c===e||!this.kapali(e,c))&&(r=c)}return r}sonraki(e,t,n=6){if(!this.U)return null;let r=e=>B(e%tb*eb-nb,0,(e/tb|0)*eb-nb);if(this.cik>=0){let n=r(this.cik),i=Math.hypot(n.x-e,n.z-t);if(i<this.cb-.4&&(this.cb=i,this.cn=0),i>2&&i<60&&this.U[this.cik]<1e8&&++this.cn<200)return n;this.cn>=200&&(this.cy=500),this.cik=-1}let i=this.yakin(e,t,1);{let n=r(i);if(Math.hypot(n.x-e,n.z-t)>4){if(this.cy>0)return this.cy--,n;let a=i,o=-1;for(let n=0;n<12;n++){let n=r(a);this.duz(e,t,n.x,n.z)&&(o=a);let i=this.sonra(a);if(i===a)break;a=i}return this.cik=o>=0?o:i,this.cb=1e9,this.cn=0,r(this.cik)}}if(this.U[i]>1e8)return null;for(let r=0;r<n;r++){let n=this.sonra(i);if(n===i||r>0&&!this.duz(e,t,n%tb*eb-nb,(n/tb|0)*eb-nb))break;i=n}return this.U[i]<6?B(this.hx,0,this.hz):B(i%tb*eb-nb,0,(i/tb|0)*eb-nb)}},ib=[{y:`Meydan`,k:[0,9],s:`3 tahta kuklayı yen`,L:[[`kukla`,3,{sev:.05}]]},{y:`Meydan yolu`,k:[34,34],s:`3 haydutu yen`,L:[[`haydut`,3,{sev:.15}]]},{y:`Değirmen`,k:[82,96],s:`5 haydutu yen`,L:[[`haydut`,5,{sev:.2}]]},{y:`Değirmen`,k:[92,100],s:`Haydutbaşı Sülo’yu yen`,p:`Bu tepenin buğdayı da benim, yolu da!`,L:[[`haydut`,1,{isim:`Haydutbaşı Sülo`,olc:1.28,can:190,sev:.45,dev:14,reis:1,ton:0x9a3a2a}],[`haydut`,2,{sev:.2}]]},{y:`Liman`,k:[2,112],s:`4 korsanı yen`,L:[[`korsan`,4,{sev:.3}]]},{y:`Liman`,k:[4,120],s:`Mercan’ı yen`,p:`Limana izinsiz giren, dalgayı yer.`,L:[[`mercan`,1,{sev:.45,reis:1,can:170}]]},{y:`Harabe`,k:[44,-44],s:`4 kukla ve 2 haydutu yen`,L:[[`kukla`,4,{sev:.3}],[`haydut`,2,{sev:.3}]]},{y:`Harabe`,k:[46,-50],s:`Taş Bekçi’yi yen`,p:`Bin yıldır uyuyordum...`,L:[[`bekci`,1,{sev:.4,reis:1,can:260}]]},{y:`Orman`,k:[-96,-44],s:`6 haydutu yen`,L:[[`haydut`,6,{sev:.35}]]},{y:`Orman`,k:[-104,-48],s:`Hurda’yı yen`,p:`Yeni eldivenimi denemek için gönüllü geldi!`,L:[[`hurda`,1,{sev:.5,reis:1,can:185}]]},{y:`Göl`,k:[-84,20],s:`5 kuklayı yen`,L:[[`kukla`,5,{sev:.45,can:50}]]},{y:`Göl`,k:[-82,28],s:`Poyraz’ı yen`,p:`Rüzgâr kimseyi beklemez.`,L:[[`poyraz`,1,{sev:.55,reis:1,can:180}]]},{y:`Kumsal`,k:[-96,104],s:`5 korsanı yen`,L:[[`korsan`,5,{sev:.45}]]},{y:`Kumsal`,k:[-98,108],s:`Zerre’yi yen`,p:`Saatin doldu.`,L:[[`zerre`,1,{sev:.55,reis:1,can:190}]]},{y:`Peri Bacaları`,k:[122,24],s:`2 Taş Bekçi’yi yen`,L:[[`bekci`,2,{sev:.4,can:170}]]},{y:`Peri Bacaları`,k:[124,30],s:`Perde’yi yen`,p:`Işıklar sönsün, oyun başlasın.`,L:[[`perde`,1,{sev:.6,reis:1,can:195}]]},{y:`Liman`,k:[0,108],s:`Gümbür’ü yen`,p:`Davulu duyan kaçar, kaçmayan oynar!`,L:[[`gumbur`,1,{sev:.6,reis:1,can:220}]]},{y:`Dağ yolu`,k:[-36,-94],s:`4 haydut ve 3 korsanı yen`,L:[[`haydut`,4,{sev:.5}],[`korsan`,3,{sev:.5}]]},{y:`Zirve`,k:[-27,-148],s:`Ayaz’ı yen`,p:`Buraya kadar çıktın ha? Kaymaya hazır ol!`,L:[[`ayaz`,1,{sev:.68,reis:1,can:200}]]},{y:`Değirmen`,k:[84,98],s:`Süreyya’yı yen`,p:`Yıldızlar bu dövüşü çoktan yazdı.`,L:[[`sureyya`,1,{sev:.68,reis:1,can:195}]]},{y:`Yanardağ`,k:[92,-78],s:`3 Taş Bekçi’yi yen`,L:[[`bekci`,3,{sev:.5,can:170}]]},{y:`Yanardağ`,k:[94,-80],s:`Köz’ü yen`,p:`Demir tavında dövülür. Sen de öyle.`,L:[[`koz`,1,{sev:.72,reis:1,can:240}]]},{y:`Meydan`,k:[0,0],s:`Ada şampiyonu Boğaç’ı yen`,p:`Er meydanına hoş geldin!`,L:[[`bogac`,1,{sev:.82,reis:1,can:290,kozlu:1}]]}],ab=[`bogac`,`poyraz`,`koz`,`ayaz`,`gumbur`,`mercan`,`hurda`,`perde`,`zerre`,`sureyya`],ob=[[`Meydan`,0,6],[`Liman`,2,112],[`Harabe`,44,-46],[`Orman`,-98,-44],[`Göl`,-84,22],[`Kumsal`,-96,104],[`Peri Bacaları`,122,26],[`Değirmen`,84,98]],sb=e=>{let[t,n,r]=ob[(e*3+(e>>3))%ob.length],i=Math.min(.9,.5+e*.03);if(e%2==1){let a=ab[(e*7>>1)%10],o=180+e*12;return{y:t,k:[n,r],s:`${e3[a].isim} rövanş istiyor, yen`,L:[[a,1,{sev:i,reis:1,can:o,kozlu:e>4}]],sz:e}}let a=[[`haydut`,`haydut`],[`korsan`,`korsan`],[`kukla`,`kukla`],[`bekci`,`Taş Bekçi`]][(e>>1)%4],o=a[0]===`bekci`?Math.min(4,2+(e>>3)):Math.min(9,5+(e>>2));return{y:t,k:[n,r],s:`${o} ${a[1]} yen`,L:[[a[0],o,{sev:i,can:e3[a[0]].can*(1+e*.05)}]],sz:e}},cb=class{constructor(e,t){this.oy=e,this.ky=t,this.z=new E6(e),this.D=[],this.no=0,this.bek=1.2,this.ro=new rb(e.dunya)}get n(){return this.ky.g||0}get g(){return this.n<ib.length?ib[this.n]:sb(this.n-ib.length)}kuv(){return 1+Math.min(.45,this.n*.018)}basla(){this.temizle(),this.kur=0;let e=this.g;this.ro.hedef(e.k[0],e.k[1]),this.kalan=e.L.reduce((e,t)=>e+t[1],0),this.top=this.kalan,this.oy.ui?.gorev?.(e,this.n,this.kalan,this.top)}ok(e){let t=this.g;if(this.bek>0)return null;if(this.kur){let n=null,r=1e9;for(let t of this.D)if(t.canli&&!t.gitti){let i=t.p.distanceTo(e.p);i<r&&(r=i,n=t)}if(!n)return null;if(r<18&&Math.abs(n.p.y-e.p.y)<5||Math.hypot(e.p.x-t.k[0],e.p.z-t.k[1])<14)return{p:n.p,u:r,d:n}}let n=this.ro.sonraki(e.p.x,e.p.z,7)||B(t.k[0],0,t.k[1]);n.y=this.oy.dunya.yer(n.x,n.z,999);let r=B(t.k[0],0,t.k[1]);return r.y=this.oy.dunya.h(r.x,r.z),{p:n,son:r,u:Math.hypot(e.p.x-r.x,e.p.z-r.z)}}temizle(){for(let e of this.D)e.gitti||this.oy.cikar(e);this.D=[]}yerBul(e,t,n){let r=this.oy.dunya;for(let i=0;i<30;i++){let i=H(E0),a=n*Math.sqrt(H(.1,1)),o=e+Math.cos(i)*a,s=t+Math.sin(i)*a,c=r.h(o,s);if(c<.2||r.ar.nor(o,s,B()).y<.8)continue;let l=B(o,r.yer(o,s,c+2),s),u=l.clone();if(!(r.it(u,.7,1.7)||l.distanceTo(u)>.01||l.y>c+1.5))return l}let i=B(e,0,t);return i.y=r.h(e,t),i}dogur(){let e=this.g,t=this.oy;this.kur=1;let n=0,r=Math.max(.7,1-(this.ky.dus||0)*.1);for(let[i,a,o]of e.L)for(let s=0;s<a;s++){let s=this.yerBul(e.k[0],e.k[1],o.reis?2:4+a),c=`d`+ ++this.no,l=e3[i],u=t.ekle(c,i,{x:s.x,z:s.z,y:s.y,yon:t.ben?Math.atan2(t.ben.p.x-s.x,t.ben.p.z-s.z):0,takim:`dusman`,isim:o.isim,olc:o.olc||l.olc||1,can:Math.round((o.can||l.can)*r),guc:(l.dus?.62:.72)*r*(1+this.n*.006),bot:{sev:o.sev,ev:s.clone(),gor:34,uyu:1,kac:o.reis?1:2}});u.reis=o.reis,u.dev=o.dev||l.dev,u.gorv=1,o.ton&&(u.tonA=o.ton),o.kozlu&&(u.koz=60),u.dmz=1,this.D.push(u),n++}if(e.p){let n=this.D.find(e=>e.reis);t.ui?.konus?.(n,e.p)}t.ses(`zil`,t.ben?.p,1)}guncelle(e){let t=this.oy,n=t.ben,r=this.g;for(let n of t.dl)n.bot&&(this.ara?n.gd.mx=n.gd.mz=n.gd.blok=0:this.z.guncelle(n,e));if(!n)return;if(this.bek>0){this.bek-=e,this.bek<=0&&this.basla();return}let i=Math.hypot(n.p.x-r.k[0],n.p.z-r.k[1]);this.kur||i<30&&n.canli&&Math.abs(n.p.y-this.oy.dunya.h(r.k[0],r.k[1]))<9&&this.dogur(),this.uz=i;let a=t.dunya.h(r.k[0],r.k[1]);for(let i of this.D)if(i.canli&&!i.gitti&&i.st===`serbest`&&(i.kay_=(Math.hypot(i.p.x-r.k[0],i.p.z-r.k[1])>30||i.p.y<a-9)&&i.p.distanceTo(n.p)>9?(i.kay_||0)+e:0,i.kay_>1.6)){i.kay_=0,t.fx.duman(i.p.clone().setY(i.p.y+.8),12,.9,0xffffff,3);let e=this.yerBul(r.k[0],r.k[1],5);i.p.copy(e),i.v.set(0,0,0),t.fx.duman(e.clone().setY(e.y+.8),12,.9,0xffffff,3)}n.canli?(this.ol=0,t.t-(n.sonVurT||-9)>5&&t.t-(n.sonv||-9)>3&&n.can<n.tam&&(n.can=Math.min(n.tam,n.can+n.tam*.09*e))):(this.ol=(this.ol||0)+e,this.ol>3.2&&(this.ol=0,this.ky.dus=(this.ky.dus||0)+1,this.canlan()))}canlan(){let e=this.oy,t=this.g,n=H(E0),r=this.yerBul(t.k[0]+Math.cos(n)*19,t.k[1]+Math.sin(n)*19,4);for(let e of this.D)e.canli&&(e.can=Math.min(e.tam,e.can+e.tam*.35),e.kozA&&e.kozBit());e.ben.dogur(r.x,r.z,r.y),e.ben.bak(B(t.k[0],0,t.k[1])),e.bakis=e.ben.yon,e.karart=0,e.ui?.yenik?.(0)}yenildi(e,t){let n=this.oy;if(e===n.ben)n.karart=.55,n.ui?.yenik?.(1,t);else if(e.gorv){if(this.kalan--,n.ui?.sayac?.(this.kalan,this.top),this.ky.y=(this.ky.y||0)+1,n.sonra(2.4,()=>{e.gitti||(n.fx.duman(e.p.clone().setY(e.p.y+.5),14,.9,0xffffff,3),n.fx.sac(8,e.p,{tip:2,h:4,yu:3,s:.16,t:.7,r:[0xffe27a,0xffffff],g:0}),n.cikar(e))}),this.kalan<=0){let e=this.n;this.ky.g=e+1,this.ky.dus=0,this.ky.kaydet?.(),this.guclendir(),n.ses(`zafer`,n.ben.p,1),n.ui?.bitti?.(e,ib.length),this.bek=3.4,this.kur=1}else this.ky.kaydet?.()}}guclendir(){let e=this.oy.ben;if(!e)return;let t=this.kuv(),n=Math.round(e.k.can*t),r=e.can/e.tam;e.tam=n,e.can=Math.min(n,n*r+n*.3),e.guc=t}},lb=`koz-adasi-1`,ub=[`serbest`,`hasar`,`savrul`,`yerde`,`kalk`,`blok`,`olu`,`tut`,`vurus`,`yetenek`,`atil`,`kozac`],db=new Set([`vurus`,`yetenek`,`atil`,`kozac`]),fb=new Set([`yumruk`,`agir`,`tekme`,`tokat`,`kesik`,`demir`,`ates`,`buz`,`davul`,`su`,`kum`,`yildiz`,`golge`,`ruzgar`,`koz`]),pb=[`h`,`it`,`yu`,`ss`,`don`,`g`,`dondur`,`agir`,`fx`,`fz`],mb=[`savur`,`cak`,`kisa`,`kir`],hb=e=>Math.round(e*100)/100,gb=e=>Math.round(e*10)/10,_b=(e,t,n,r=0)=>Number.isFinite(e)?V(e,t,n):r,vb=class{constructor(e,t){this.oy=e,this.o=t,this.z=new E6(e),this.oda=null,this.K=new Map,this.B=new Map,this.q=[],this.t=0,this.y=0,this.olT=0,this.durum=`bagla`,this.kapali=0,this.baglan()}get sahip(){return!this.oda||!!this.oda.host}get ad(){return this.o.ad||`Oyuncu`}async baglan(){let e=window.KryzeOnline;if(!e)this.durum=`yok`,this.o.durum?.(`Online sistemi açılamadı. Şimdilik botlarla dövüşüyorsun.`);else for(let t=0;!this.kapali;t++)try{this.durum=`bagla`,this.o.durum?.(t?`Yeniden bağlanılıyor`:`Sunucuya bağlanılıyor`);let n=await e.Oda.gir(lb,12);if(this.kapali){n.leave();return}this.oda=n,this.durum=`acik`,this.o.durum?.(``),this.tanit(),n.onPeers(e=>this.kisiler(e.peers),()=>{this.oda=null,this.kapali||(this.kisiler([]),setTimeout(()=>this.baglan(),2500))}),n.onMsg((e,t)=>{try{this.mesaj(e,t)}catch(e){console.warn(`ag`,e.message)}});return}catch(e){this.durum=e.dolu?`dolu`:`yok`,this.o.durum?.(e.dolu?`Sunucu şu an dolu. Yer açılınca otomatik gireceksin.`:`Bağlantı kurulamadı, tekrar deneniyor. Bu arada botlarla dövüş.`),await new Promise(n=>setTimeout(n,e.dolu?6e3:Math.min(2e4,4e3+t*3e3)))}}tanit(){let e=this.oy.ben;this.oda&&e&&this.oda.presence({ad:this.ad,kr:e.ad,y:this.y})}kisiler(e){let t=new Set;for(let n of e){if(n.sameTab||!n.presence||typeof n.presence!=`object`)continue;let e=d6.includes(n.presence.kr)?n.presence.kr:`bogac`,r=window.KryzeOnline.temiz(n.presence.ad);t.add(n.id);let i=this.K.get(n.id);i?i.ad!==e&&i.kis(e,{can:e3[e].can}):(i=this.oy.ekle(n.id,e,{uzak:1,x:0,z:-20,isim:r,takim:n.id}),i.gizli=1,i.ilk=1,i.kisi=1,this.K.set(n.id,i),this.o.akis?.(`${r} geldi`)),i.isim=r,i.y_=_b(n.presence.y,0,9999)|0}for(let[e,n]of this.K)t.has(e)||(this.o.akis?.(`${n.isim} ayrıldı`),this.oy.cikar(n),this.K.delete(e));this.liste()}liste(){let e=this.oy.ben,t=[{ad:this.ad,y:this.y,ben:1,kr:e?.ad},...[...this.K.values()].map(e=>({ad:e.isim,y:e.y_,kr:e.ad}))].sort((e,t)=>t.y-e.y);this.o.liste?.(t,this.B.size)}botlar(){let e=Math.max(0,5-this.K.size);if(this.sahip){for(let e of this.B.values())e.uzak&&(e.uzak=!1,e.bot=this.botA(),e.ag=0,db.has(e.st)&&e.gec(`serbest`));for(;this.B.size>e;){let e=[...this.B.values()].pop();this.oy.cikar(e),this.B.delete(e.id)}if(this.B.size<e&&(this.bz=(this.bz||0)-.25)<=0){this.bz=1.2;let e=new Set([this.oy.ben?.ad,...[...this.B.values()].map(e=>e.ad)]),t=d6.filter(t=>!e.has(t)),n=t[Math.random()*t.length|0]||`koz`,r=this.yer(),i=1;for(;this.B.has(`b`+i);)i++;let a=this.botEkle(`b`+i,n,r,0);a.fx_=1,this.oy.fx.sutun(r.clone(),.8,7,0xfff2c0,e3[n].renk[0],.6),this.liste()}}else for(let e of this.B.values())!e.uzak&&!e.gitti&&(this.oy.cikar(e),this.B.delete(e.id))}botA(){return{sev:H(.3,.62),gor:24,gez:1,kac:2}}botEkle(e,t,n,r){let i=this.oy.ekle(e,t,{x:n.x,y:n.y,z:n.z,takim:e,isim:`${e3[t].isim} (bot)`,uzak:r,bot:r?0:this.botA(),guc:.72,can:Math.round(e3[t].can*.85)});return i.botM=1,this.B.set(e,i),i}yer(){let e=this.oy.dunya;for(let t=0;t<30;t++){let t=H(E0),n=H(7,21),r=Math.cos(t)*n,i=Math.sin(t)*n,a=B(r,e.h(r,i),i),o=a.clone();if(!e.it(o,.6,1.7)&&!this.oy.dl.some(e=>e.canli&&Math.hypot(e.p.x-r,e.p.z-i)<3))return a}return B(0,e.h(0,12),12)}bildir(e,t){this.oda&&!e.uzak&&this.q.push([e===this.oy.ben?``:e.id,`e`,...t])}vur(e,t,n,r){if(!this.oda||!e||e.uzak)return;let i={};for(let e of pb)n[e]&&(i[e]=hb(n[e]));for(let e of mb)n[e]&&(i[e]=1);n.tip&&(i.tip=n.tip),i.h=hb((n.h||0)*(e.guc||1)*(e.kozA?1.3:1)),this.q.push([e===this.oy.ben?``:e.id,`h`,t.id,i]),r||(e.koz=Math.min(100,e.koz+(e.kozA?0:i.h*1.05)))}tut(e,t,n,r){this.q.push([e===this.oy.ben?``:e.id,`t`,t.id,n,hb(r||1.5)])}paket(e){let t=e.v,n=e.p;return[e===this.oy.ben?``:e.id,hb(n.x),hb(n.y),hb(n.z),gb(t.x),gb(t.y),gb(t.z),hb(e.yon),gb(Math.max(0,e.can)),e.tam,Math.round(e.koz),+!!e.kozA|(e.yer?2:0)|(e.agr>0?4:0)|(e.dondu>0?8:0)|(e.gizli?16:0),Math.max(0,ub.indexOf(e.st)),e===this.oy.ben?0:d6.indexOf(e.ad)]}bul(e,t){return t===``?this.K.get(e):t===this.oda?.ben?this.oy.ben:this.K.get(t)||this.B.get(t)}mesaj(e,t){if(t&&typeof t==`object`){if(t.s&&Array.isArray(t.d))for(let n of t.d.slice(0,12))this.hal(e,n);else if(Array.isArray(t.q))for(let n of t.q.slice(0,40))Array.isArray(n)&&this.olay(e,n)}}hal(e,t){if(!Array.isArray(t)||t.length<14)return;let n;if(t[0]===``)n=this.K.get(e);else{if(this.sahip||!/^b\d$/.test(t[0]))return;n=this.B.get(t[0]);let e=d6[t[13]];if(!e)return;n&&!n.uzak&&(this.oy.cikar(n),this.B.delete(n.id),n=0),n&&n.ad!==e&&(this.oy.cikar(n),this.B.delete(n.id),n=0),n||(n=this.botEkle(t[0],e,B(_b(t[1],-270,270),_b(t[2],-5,200),_b(t[3],-270,270)),1),this.liste()),n.gt_=this.oy.t}if(!n)return;let[,r,i,a,o,s,c,l,u,d,f,p,m]=t,h=n.ag||(n.ag={});h.x=_b(r,-280,280),h.y=_b(i,-8,220),h.z=_b(a,-280,280),h.vx=_b(o,-60,60),h.vy=_b(s,-60,60),h.vz=_b(c,-60,60),h.yon=_b(l,-99,99),h.yer=!!(p&2),n.ilk&&(n.ilk=0,n.gizli=0,n.p.set(h.x,h.y,h.z),this.oy.fx.sutun(n.p.clone(),.8,7,0xfff2c0,n.k.renk[0],.6)),n.tam=_b(d,1,999,100),n.can=_b(u,0,n.tam,n.tam),n.koz=_b(f,0,100),p&4&&(n.agr=Math.max(n.agr||0,.2)),p&8&&(n.dondu=Math.max(n.dondu||0,.25)),n.kozA&&!(p&1)&&n.st!==`yetenek`&&n.kozS<15?n.kozBit():!n.kozA&&p&1&&n.st!==`kozac`&&(n.kozA=1,n.kozS=16);let g=ub[m]||`serbest`;n.st!==g&&(n.st===`tut`&&n.tutan&&g===`tut`||(n.st===`olu`&&g!==`olu`?(n.gec(`serbest`),n.kl=0,n.ucus=0,n.ifT=0,n.p.set(h.x,h.y,h.z),n.is?.cak(n.dur),this.oy.fx.sutun(n.p.clone(),.8,7,0xfff2c0,n.k.renk[0],.6)):g===`olu`?(n.birak(),n.y&&n.yetBit(),n.gec(`olu`),n.kl=0,n.ucus=1,n.ifade(`baygin`,99),n.kozA&&n.kozBit()):db.has(g)||db.has(n.st)&&g===`serbest`||n.st===`hasar`&&g===`serbest`&&n.stT<.3||(n.y&&n.yetBit(),n.gec(g),g!==`hasar`&&(n.kl=0),g===`savrul`&&(n.sd=Math.random()*9,n.zp=0,n.cakil=0))))}olay(e,t){let[n,r]=t,i=this.bul(e,n);if(!i||!i.uzak||n!==``&&this.sahip)return;if(r===`e`){let[,,n,r,a,o]=t;if(!i.canli)return;if(n===`v`){let e=_b(r,0,3)|0;i.yon=i.hy=_b(a,-99,99),i.vuruBasla(e,i.seri[e],1)}else n===`y`?(i.yon=i.hy=_b(a,-99,99),i.hdf=o&&this.bul(e,o)||0,o&&o===this.oda?.ben&&(i.hdf=this.oy.ben),i.yetenek(_b(r,0,4)|0,1)):n===`a`?i.atilBas(_b(r,-99,99)):n===`k`&&i.kozBas(1);return}if(r===`o`){let n=t[2]?this.bul(e,t[2])||(t[2]===this.oda?.ben?this.oy.ben:0):0;this.yendiYaz(i,n);return}let a=this.bul(e,t[2])||(t[2]===this.oda?.ben?this.oy.ben:0);if(a&&!a.uzak&&a.canli){if(r===`t`){if(a.dmz>0||a.kozA&&a.st===`kozac`||i.p.distanceTo(a.p)>26)return;i.tutla(a,[`bas`,`el`,`yakin`,`ip`].includes(t[3])?t[3]:`yakin`,_b(t[4],.1,4,1.5))}else if(r===`h`&&t[3]&&typeof t[3]==`object`){let e=t[3],n={};for(let t of pb)e[t]!==void 0&&(n[t]=_b(e[t],-40,45));for(let t of mb)e[t]&&(n[t]=1);n.tip=fb.has(e.tip)?e.tip:`yumruk`,n.h=_b(e.h,0,45),n.fx=_b(e.fx,-1,1),n.fz=_b(e.fz,-1,1);let r=i.guc,o=i.kozA;i.guc=1,i.kozA=0,a.al(i,n),i.guc=r,o&&a.canli!==void 0&&(i.kozA=o)}}}yendiYaz(e,t){this.o.akis?.(t&&t!==e?`${t===this.oy.ben?`Sen`:t.isim}, ${e===this.oy.ben?`seni`:e.isim+` dövüşçüsünü`} yendi`:`${e===this.oy.ben?`Sen`:e.isim} yere serildi`,t===this.oy.ben||e===this.oy.ben),t===this.oy.ben&&e!==t&&(this.y++,this.o.yendi?.(this.y),this.tanit(),this.liste(),e.uzak&&(this.oy.yavas(.55,.28),this.oy.cizgi(.4)))}yenildi(e,t){e.uzak||(this.oda&&this.q.push([e===this.oy.ben?``:e.id,`o`,t?t===this.oy.ben?this.oda.ben:t.id:``]),this.yendiYaz(e,t),e===this.oy.ben?(this.olT=3.4,this.oy.karart=.5,this.o.yenik?.(1,t)):this.oy.sonra(3,()=>{if(!e.gitti&&!e.canli&&!e.uzak){let t=this.yer();e.dogur(t.x,t.z,t.y)}}))}guncelle(e){let t=this.oy,n=t.ben;if((this.bt=(this.bt||0)-e)<=0){this.bt=.25,this.botlar();for(let e of this.B.values())e.uzak&&t.t-(e.gt_||t.t)>5&&(t.cikar(e),this.B.delete(e.id))}for(let t of this.B.values())!t.uzak&&!t.gitti&&this.z.guncelle(t,e);if(this.olT>0){if(this.olT-=e,this.olT<=0){let e=this.yer();n.dogur(e.x,e.z,e.y),n.bak(B(0,0,0)),t.bakis=n.yon,t.karart=0,this.o.yenik?.(0)}}else n?.canli&&t.t-(n.sonVurT||-9)>7&&t.t-(n.sonv||-9)>5&&n.can<n.tam&&(n.can=Math.min(n.tam,n.can+n.tam*.07*e));if(!this.oda)return;this.t+=e,this.qt=(this.qt||0)+e,this.q.length&&this.qt>.055&&(this.qt=0,this.oda.send({q:this.q.splice(0,40)}));let r=0;for(let e of this.K.values())e.p.distanceTo(n.p)<70&&(r=1);if(this.K.size&&this.t>(r?.1:.25)){this.t=0;let e=[this.paket(n)];if(this.sahip)for(let t of this.B.values())e.push(this.paket(t));this.oda.send({s:1,d:e})}}kapat(){this.kapali=1,this.oda?.leave(),this.oda=null;for(let e of[...this.K.values(),...this.B.values()])e.gitti||this.oy.cikar(e);this.K.clear(),this.B.clear()}},yb=32e3,bb=Math.PI*2,Y=(e,t=0,n=1)=>e<t?t:e>n?n:e,X=e=>new Float32Array(Math.ceil(e*yb)),xb=7,Sb=()=>{xb=Math.imul(xb^xb>>>15,739982445)+0x9e3779b9|0;let e=xb;return(((e=Math.imul(e^e>>>12,695872825))^e>>>15)>>>0)/4294967296},Cb=()=>Sb()*2-1,wb=(e,t,n)=>e<0?0:e<t?e/t:Math.exp(-(e-t)/n),Tb=(e,t)=>{let{t0:n=0,sn:r=9,f:i=440,f1:a=i,kay:o=.05,a:s=.002,d:c=.1,g:l=1,fm:u=0,fo:d=2,ti:f=0}=t,p=0,m=0,h=n*yb|0,g=Math.min(e.length,h+r*yb|0);for(let t=h;t<g;t++){let n=(t-h)/yb,r=a+(i-a)*Math.exp(-n/o);p+=r/yb*bb,m+=r*d/yb*bb;let g=p+u*Math.sin(m)*Math.exp(-n/c),_=Math.sin(g);f&&(_=Math.tanh(_*(1+f))),e[t]+=_*wb(n,s,c)*l}return e},Z=(e,t)=>{let{t0:n=0,sn:r=9,f:i=1e3,f1:a=i,kay:o=.1,q:s=1,a:c=.002,d:l=.1,g:u=1,tip:d=`b`,yol:f,zar:p}=t,m=0,h=0,g=Math.max(0,n*yb|0),_=Math.min(e.length,g+r*yb|0);for(let t=g;t<_;t++){let n=(t-g)/yb,r=f?f(n):a+(i-a)*Math.exp(-n/o);r=2*Math.sin(Math.PI*Math.min(.155,r/yb));let _=Cb()-m-h/s;h+=r*_,m+=r*h,e[t]+=(d===`b`?h:d===`l`?m:_)*(p?p(n):wb(n,c,l))*u}return e},Eb=(e,t)=>{let{t0:n=0,f:r=220,g:i=1,s:a=.996,par:o=.5,sn:s=1.6}=t,c=yb/r,l=Math.floor(c+.4),u=c+.5-l,d=(1-u)/(1+u),f=new Float32Array(l),p=0,m=0;for(let e=0;e<l;e++)p+=(Cb()-p)*o,f[e]=p,m+=p/l;for(let e=0;e<l;e++)f[e]-=m;let h=Math.max(1,Math.floor(l*.18));for(let e=l-1;e>=h;e--)f[e]-=f[e-h]*.8;let g=0,_=0,v=0,y=n*yb|0,b=Math.min(e.length,y+s*yb|0);for(let t=y;t<b;t++){let n=f[g],r=g+1<l?g+1:0,o=(n+f[r])*.5*a,s=d*o+_-d*v;_=o,v=s,f[g]=s,g=r;let c=(b-t)/(yb*.04);e[t]+=n*i*(c<1?c:1)}return e},Q=(e,t=.9,n=0)=>{let r=0;if(n)for(let t=0;t<e.length;t++)e[t]=Math.tanh(e[t]*n);for(let t of e)Math.abs(t)>r&&(r=Math.abs(t));let i=t/(r||1),a=Math.min(e.length,600);for(let t=0;t<e.length;t++)e[t]*=i;for(let t=0;t<a;t++)e[e.length-1-t]*=t/a;return e},e8=(e,t,n,r,i)=>{for(let a=0;a<t;a++)i(e,n+(r-n)*Sb()**1.3,a);return e},t8=(e,t,n,r,i,a=[1,2.76,5.4,8.9])=>(a.forEach((a,o)=>Tb(e,{t0:t,f:n*a,d:r/(1+o*.8),g:i/(1+o*1.2),a:.001,sn:r*5})),e),n8={vur:e=>Q(Tb(Z(Z(X(.26),{f:2600+e*500,f1:500,kay:.02,d:.022,g:.9,q:.9}),{f:420,d:.05,g:.9,q:1.4,tip:`l`}),{f:190+e*14,f1:62,kay:.03,d:.06,g:1}),.8,2.2),vuragir:e=>Q(Tb(Tb(Z(Z(X(.62),{f:3400,f1:300,kay:.035,d:.05,g:1,q:.8}),{f:260,d:.14,g:1.1,tip:`l`}),{f:150+e*10,f1:38,kay:.06,d:.17,g:1.5}),{f:420,f1:90,kay:.02,d:.04,g:.8}),.95,2.6),tekme:e=>Q(Tb(Z(Z(X(.3),{f:4200,f1:900,kay:.015,d:.018,g:1.2,q:.7}),{f:700,d:.05,g:.7,q:1.6}),{f:240+e*18,f1:70,kay:.025,d:.055,g:.9}),.8,2.2),sav:e=>Q(Z(X(.3),{q:2.2,g:1,yol:t=>500+1500*Math.sin(Math.min(1,t/.2)*Math.PI)+e*150,zar:e=>Math.sin(Y(e/.24)*Math.PI)**2}),.42),atil:e=>Q(Z(Z(X(.42),{q:1.6,yol:e=>2600*Math.exp(-e*6)+320,zar:e=>wb(e,.012,.1)}),{f:300,d:.12,g:.5,tip:`l`}),.5),zip:e=>Q(Z(Tb(X(.24),{f:240,f1:520,kay:.08,d:.05,g:.22}),{q:1.4,yol:e=>700+e*5200,zar:e=>wb(e,.008,.055),g:.7}),.36),adim:e=>Q(Z(Z(X(.12),{f:520+e*120,f1:180,kay:.02,d:.022,g:1,tip:`l`,q:1}),{f:2600,d:.01,g:.16,t0:.004}),.4),dus:e=>Q(Tb(Z(X(.5),{f:900,f1:160,kay:.05,d:.09,g:.9,tip:`l`}),{f:110,f1:44,kay:.05,d:.12,g:1.2}),.75,1.7),tut:e=>Q(Z(Z(X(.26),{f:1500,f1:600,kay:.04,d:.03,g:.8}),{t0:.05,f:900,d:.03,g:.6}),.55),agir:e=>Q(Tb(Z(X(.7),{q:1.2,yol:e=>260+1500*e,zar:e=>Y(e/.4)*Math.exp(-Math.max(0,e-.4)*9),g:.8}),{f:60,f1:95,kay:.3,d:.3,a:.15,g:.6}),.6),cak:e=>Q(e8(Tb(Tb(Z(Z(X(1.3),{f:3800,f1:200,kay:.06,d:.09,g:1.1,q:.8}),{f:210,d:.32,g:1.3,tip:`l`}),{f:120,f1:30,kay:.09,d:.34,g:1.9}),{f:330,f1:60,kay:.03,d:.06,g:.9}),9,.1,.7,(e,t)=>Z(e,{t0:t,f:900+Sb()*1800,d:.015,g:.22,q:3})),.98,2.4),tas:e=>Q(e8(Tb(Z(X(.8),{f:1400,f1:260,kay:.05,d:.09,g:1.1,q:1.1}),{f:150,f1:60,kay:.04,d:.08,g:.9}),12,.03,.5,(e,t)=>Z(e,{t0:t,f:700+Sb()*2400,d:.012,g:.45*Sb()+.1,q:4})),.8,1.8),tahta:e=>Q(e8(Tb(Tb(Z(X(.6),{f:2200,f1:500,kay:.03,d:.035,g:.9}),{f:420+e*60,f1:300,kay:.03,d:.05,g:.8,fm:1.4,fo:1.7}),{f:180,f1:120,d:.06,g:.7}),7,.04,.32,(e,t)=>Tb(e,{t0:t,f:500+Sb()*900,d:.018,g:.3,fm:1.6,fo:1.41})),.78,1.6),patla:e=>Q(Tb(Tb(Z(Z(X(1.5),{f:5200,f1:240,kay:.09,d:.13,g:1.2,q:.7}),{f:300,f1:90,kay:.3,d:.42,g:1.6,tip:`l`}),{f:130,f1:28,kay:.12,d:.4,g:1.9}),{f:700,f1:60,kay:.02,d:.04,g:.9}),1,2.6),ruzgar:e=>Q(Z(Z(X(.8),{q:2.4,yol:e=>600+900*Math.sin(Y(e/.6)*Math.PI)+160*Math.sin(e*37),zar:e=>Math.sin(Y(e/.76)*Math.PI)**1.3}),{q:7,g:.3,yol:e=>2100+700*Math.sin(e*9),zar:e=>Math.sin(Y(e/.7)*Math.PI)**2}),.6),hortum:e=>Q(Z(Z(X(2.2),{q:2,yol:e=>420+260*Math.sin(e*13)+200*e,zar:e=>Y(e/.3)*Y((2.15-e)/.8)}),{f:180,tip:`l`,g:.8,zar:e=>Y(e/.3)*Y((2.1-e)/.8)*(.7+.3*Math.sin(e*26))}),.72),kes:e=>Q(t8(Z(Z(X(.42),{q:1.2,yol:e=>5200*Math.exp(-e*7)+1500,zar:e=>wb(e,.004,.05),g:1.1}),{f:700,d:.03,g:.4}),.004,3100+e*260,.06,.13,[1,1.51,2.24]),.6),cekic:e=>Q(t8(Tb(Z(X(1.1),{f:3e3,f1:600,d:.02,g:.9}),{f:160,f1:70,kay:.03,d:.07,g:1.1}),0,610+e*30,.3,.55,[1,2.32,3.86,5.43]),.85,1.5),ates:e=>Q(e8(Z(Z(X(.9),{q:.9,yol:e=>420+1500*Math.exp(-e*4),zar:e=>wb(e,.03,.22),g:1}),{f:240,tip:`l`,d:.25,a:.02,g:.9}),16,.02,.7,(e,t)=>Z(e,{t0:t,f:2500+Sb()*2500,d:.004,g:.4,q:3})),.75,1.5),alev:e=>Q(e8(Z(Z(X(1.9),{q:.8,yol:e=>700+260*Math.sin(e*17),zar:e=>Y(e/.12)*Y((1.85-e)/.7)}),{f:190,tip:`l`,g:1,zar:e=>Y(e/.12)*Y((1.85-e)/.7)*(.7+.3*Math.sin(e*31))}),34,.05,1.6,(e,t)=>Z(e,{t0:t,f:2200+Sb()*3e3,d:.004,g:.35,q:3})),.72),buz:e=>Q(e8(Z(X(.8),{f:6500,f1:2500,kay:.05,d:.04,g:.6,tip:`h`}),13,0,.32,(e,t,n)=>t8(e,t,1900+Sb()*3600,.07+Sb()*.08,.34,[1,1.83,2.9])),.6),cam:e=>Q(e8(Z(X(.9),{f:5200,d:.03,g:1,q:.7}),22,0,.45,(e,t)=>t8(e,t,2600+Sb()*5e3,.05+Sb()*.07,.3,[1,1.47])),.66),davul:e=>Q(Tb(Tb(Z(X(.95),{f:900,f1:240,d:.03,g:.7,tip:`l`}),{f:128,f1:58,kay:.045,d:.26,g:1.8}),{f:250,f1:150,d:.06,g:.4}),.98,2),davulk:e=>Q(Tb(Z(X(.24),{f:3300,f1:1700,d:.022,g:1,q:1.1}),{f:380,f1:300,d:.035,g:.6}),.66,1.5),zincir:e=>Q(e8(X(.6),15,0,.42,(e,t)=>t8(e,t,1500+Sb()*2200,.03+Sb()*.03,.5,[1,1.62,2.71])),.5),dalga:e=>Q(Z(Z(X(1.9),{q:.7,yol:e=>380+1200*Math.sin(Y(e/1.5)*Math.PI),zar:e=>Y(e/.3)*Y((1.85-e)/1.1)}),{f:160,tip:`l`,g:1.1,zar:e=>Y(e/.2)*Y(1.7-e)}),.85,1.4),su:e=>Q(e8(Z(Z(X(.75),{f:1500,f1:700,d:.11,g:.9,q:.8}),{f:300,d:.1,g:.5,tip:`l`}),12,.04,.5,(e,t)=>Tb(e,{t0:t,f:500+Sb()*900,f1:1300+Sb()*900,kay:.05,d:.022,g:.22})),.6),yay:e=>Q(Tb(Tb(Z(X(.6),{f:1500,d:.02,g:.5}),{f:160,f1:420,kay:.09,d:.16,g:.8,fm:2.2,fo:2.5}),{t0:.03,f:320,f1:700,kay:.1,d:.1,g:.35,fm:3,fo:1.5}),.62),fitil:e=>Q(Z(X(1.2),{f:5200,tip:`h`,zar:e=>Y(e/.05)*Y((1.15-e)/.2)*(.6+.4*Sb()),g:1}),.22),roket:e=>Q(Z(Z(X(1.4),{q:.8,yol:e=>500+1100*Math.min(1,e*2),zar:e=>wb(e,.03,.5)}),{f:150,tip:`l`,g:1.3,zar:e=>wb(e,.03,.5)*(.75+.25*Math.sin(e*160))}),.8,1.7),miknatis:e=>{let t=X(1.1),n=0;for(let e=0;e<t.length;e++){let r=e/yb,i=82+60*r;n+=i/yb;let a=n%1;t[e]=(a*2-1)*.5*(.6+.4*Math.sin(r*46))*Y(r/.06)*Y((1.05-r)/.3)}let r=0;for(let e=0;e<t.length;e++)r+=(t[e]-r)*.16,t[e]=r;return Q(Tb(t,{f:300,f1:900,kay:.6,a:.1,d:.5,g:.16}),.5)},golge:e=>Q(Z(Tb(Tb(X(1),{f:95,f1:48,kay:.25,d:.3,a:.04,g:1,fm:1.4,fo:.5}),{f:142,f1:70,kay:.25,d:.28,a:.06,g:.5}),{q:1.8,yol:e=>1500*Math.exp(-e*4)+200,zar:e=>Y(e/.12)*Math.exp(-e*4),g:.8}),.75,1.5),ip:e=>{let t=X(.7);return[0,.05,.1].forEach((e,n)=>Eb(t,{t0:e,f:330*[1,1.335,1.78][n],g:.7,s:.985,par:.8,sn:.5})),Q(t,.45)},kum:e=>Q(e8(Z(X(.9),{q:1,yol:e=>3600-1800*e,zar:e=>Y(e/.05)*Math.exp(-e*4.2)*(.7+.3*Sb()),g:1}),30,0,.6,(e,t)=>Z(e,{t0:t,f:5e3+Sb()*3e3,d:.003,g:.4,q:2})),.5),geri:e=>{let t=t8(X(1.1),0,880,.3,.6,[1,1.5,2,3.01]);return t.reverse(),Z(t,{q:2,yol:e=>400+2400*e*e,zar:e=>Y(e/.9)**2*Y((1.08-e)/.08),g:.5}),Q(t,.55)},yildiz:e=>Q(t8(t8(t8(X(1),0,1318,.2,.7,[1,2,3.01,4.2]),.06,1760,.18,.55,[1,2,3.01]),.12,2349,.2,.5,[1,2.01]),.4),sarj:e=>{let t=X(1.2);for(let e of[1,1.5,2.01]){let n=0;for(let r=0;r<t.length;r++){let i=r/yb;n+=120*e*2**(i*1.7)/yb*bb,t[r]+=Math.sin(n+Math.sin(n*2)*.7)*.4*Y(i/.2)*Y((1.18-i)/.1)/e}}return Q(Z(t,{q:2,yol:e=>500+3e3*e,zar:e=>e*.6*Y((1.18-e)/.1)}),.55)},isin:e=>{let t=X(1.5),n=0;for(let e=0;e<t.length;e++){let r=e/yb;n+=(150+26*Math.sin(r*38))/yb*bb,t[e]=Math.tanh(2.2*Math.sin(n)+1.2*Math.sin(n*2.01)+.8*Math.sin(n*5.02))*Y(r/.02)*Y((1.45-r)/.5)}return Q(Z(Z(t,{f:2600,q:1,zar:e=>Y(e/.02)*Y((1.4-e)/.5),g:.9}),{f:160,tip:`l`,d:.4,g:1.2}),.72,1.3)},kozac:e=>{let t=X(1.25);for(let e of[1,1.498,2,2.997]){let n=0;for(let r=0;r<t.length;r++){let i=r/yb;n+=73.4*e*2**(i*1.05)/yb,t[r]+=(n%1*2-1)*.3*Y(i/.5)/e}}let n=0;for(let e=0;e<t.length;e++){let r=e/yb;n+=(t[e]-n)*(.04+.3*r),t[e]=n*Y((1.24-r)/.04)}return Z(t,{q:1.5,yol:e=>300+3600*e*e,zar:e=>Y(e/1.1)**2*Y((1.23-e)/.04),g:.8}),Q(t,.8,1.5)},koz:e=>{let t=n8.patla(0).slice(),n=new Float32Array(76800);n.set(t);for(let[e,t]of[146.8,220,293.7,370].entries()){let e=0,r=0,i=0;for(let a=0;a<n.length;a++){let o=a/yb;e+=t/yb,r+=t*1.006/yb;let s=e%1+r%1-1;i+=(s-i)*(.35*Math.exp(-o*1.6)+.03),n[a]+=i*.3*Y(o/.01)*Math.exp(-o*1.6)}}return Tb(n,{f:73.4,f1:73.4,d:.8,g:.7}),Q(n,1,1.5)},blok:e=>Q(t8(Tb(Z(X(.42),{f:2600,f1:1200,d:.016,g:.9}),{f:300,f1:170,d:.045,g:.8}),0,1500+e*120,.06,.22,[1,1.58,2.3]),.62,1.4),kir:e=>Q(e8(Tb(Z(X(1),{f:4200,f1:700,kay:.05,d:.06,g:1.1}),{f:260,f1:60,kay:.05,d:.12,g:1.1}),14,0,.4,(e,t)=>t8(e,t,1500+Sb()*3e3,.05,.3,[1,1.47,2.1])),.85,1.6),zil:e=>{let t=X(1.6);return[293.7,440,587.3].forEach((e,n)=>Eb(t,{t0:n*.09,f:e,g:.8,s:.997,par:.7,sn:1.3})),Tb(t,{f:110,f1:73,d:.3,g:.7}),Q(t,.6)},zafer:e=>{let t=X(2.6);for(let[e,n]of[[0,293.7],[.13,370],[.26,440],[.42,587.3],[.42,440],[.42,370],[.7,659.3],[.86,587.3],[.86,293.7],[.86,440]])Eb(t,{t0:e,f:n,g:.55,s:.9972,par:.7,sn:1.6}),Tb(t,{t0:e,f:n,a:.015,d:.28,g:.16,fm:.8,fo:1});return Tb(t,{t0:.42,f:128,f1:58,kay:.05,d:.25,g:.9}),Tb(t,{t0:.86,f:128,f1:58,kay:.05,d:.3,g:1}),Q(t,.75)},tik:e=>Q(Tb(Z(X(.09),{f:2600,d:.008,g:.5}),{f:620,f1:480,d:.016,g:.7}),.35),sec:e=>{let t=X(.6);return Eb(t,{f:587.3,g:.8,s:.99,par:.8,sn:.5}),Eb(t,{t0:.05,f:880,g:.7,s:.99,par:.8,sn:.5}),Q(t,.45)},hazir:e=>{let t=X(1.1);return[587.3,740,880,1174.7].forEach((e,n)=>{Eb(t,{t0:n*.055,f:e,g:.6,s:.994,par:.85,sn:.8}),Tb(t,{t0:n*.055,f:e,d:.12,g:.16})}),Q(t,.5)},yenik:e=>{let t=X(2);return[440,392,349.2,293.7].forEach((e,n)=>Eb(t,{t0:n*.2,f:e/2,g:.8,s:.9975,par:.5,sn:1.4})),Tb(t,{t0:.6,f:110,f1:55,d:.4,g:.8}),Q(t,.6)}},r8={vur:3,vuragir:2,tekme:3,sav:3,adim:3,tahta:2,kes:2,cekic:2,blok:2},i8={agir:`vuragir`,koz:`vuragir`,tekme:`tekme`,ates:`ates`,buz:`buz`,kesik:`kes`,su:`su`,davul:`davulk`,demir:`cekic`,kum:`kum`,yildiz:`yildiz`,golge:`golge`,ruzgar:`ruzgar`},a8=(e,t=0)=>(xb=1+t*977+e.length*131+e.charCodeAt(0)*17+e.charCodeAt(e.length-1),n8[e]?.(t));Object.keys(n8);var o8=e=>440*2**((e-69)/12),s8=60/132,c8=16,l8=s8*4*c8;async function u8(e,t=()=>new Promise(e=>setTimeout(e,0))){xb=e===`gezi`?51:99;let n=Math.round(l8*yb),r=yb*3,i=X(32.09090909090909),a=X(32.09090909090909),o=X(32.09090909090909),s=(e,t)=>(e*4+t)*s8,c=(e,t,n,r,i=.1)=>{for(let a of e)for(let e of[-.06,.05]){let s=o8(a+e),c=Sb(),l=0,u=0,d=t*yb|0,f=Math.min(o.length,d+(n+.5)*yb|0);for(let e=d;e<f;e++){let t=(e-d)/yb;(c+=s/yb)>1&&c--;let a=c*2-1;l+=(a-l)*i,u+=(l-u)*i,o[e]+=u*r*Y(t/.18)*Y((n+.5-t)/.5)}}},l=(e,t,n,r)=>{let i=0,a=0,s=t*yb|0,c=Math.min(o.length,s+(n+.14)*yb|0),l=o8(e);for(let e=s;e<c;e++){let t=(e-s)/yb,c=t>.22?Math.sin(t*33)*.006*Y((t-.22)*4):0,u=-.03*Math.exp(-t*26);i+=l*(1+c+u)/yb*bb,a+=(Cb()-a)*.3,o[e]+=(Math.sin(i)+.34*Math.sin(i*2)+.16*Math.sin(i*3)+a*.13)*r*Y(t/.05)*Y((n+.14-t)/.14)}},u=(e,t,n,r=1.1)=>{Eb(i,{t0:t,f:o8(e),g:n,s:.9962,par:.62,sn:r}),Eb(i,{t0:t+.004,f:o8(e)*1.0022,g:n*.7,s:.9962,par:.7,sn:r})},d=(e,t=1)=>{Tb(a,{t0:e,f:132,f1:56,kay:.045,d:.2,g:1.25*t,sn:.8}),Z(a,{t0:e,f:700,f1:200,d:.02,g:.5*t,tip:`l`,sn:.15})},f=(e,t=1)=>{Z(a,{t0:e,f:3200,f1:1700,d:.022,g:.55*t,q:1.2,sn:.2}),Tb(a,{t0:e,f:390,f1:310,d:.03,g:.28*t,sn:.2})},p=(e,t=1)=>Z(a,{t0:e,f:7500,tip:`h`,d:.018,g:.12*t,sn:.1}),m=(e,t,n,r)=>{let i=o8(e),a=0,s=0,c=t*yb|0,l=Math.min(o.length,c+n*yb|0);for(let e=c;e<l;e++){let t=(e-c)/yb;(a+=i/yb)>1&&a--,s+=(a*2-1-s)*(.05+.14*Math.exp(-t*14)),o[e]+=(s*1.1+Math.sin(a*bb)*.55)*r*Y(t/.006)*Y((n-t)/.03)}};if(e===`gezi`){let e=[[50,57,62,65],[53,60,65,69],[48,55,60,64],[55,59,62,67],[50,57,62,65],[46,53,58,62],[48,55,60,64],[45,52,57,62]];for(let n=0;n<c8;n++){let r=e[n>>1],i=[0,2,1,3,2,1,3,2];for(let e=0;e<8;e++)u(r[i[(e+n%2*3)%8]]+(e===7&&n%4==3?12:0),s(n,e*.5)+Cb()*.004,e%4==0?.4:.24,1.3);n%2==0&&(c(r.slice(1),s(n,0),s8*8,.1,.055),u(r[0]-12,s(n,0),.5,2.4)),n>=4&&(d(s(n,0),.42),f(s(n,1.5),.22),f(s(n,2),.16),d(s(n,2.5),.26),f(s(n,3),.28));for(let e=0;e<8;e++)p(s(n,e*.5),e%2?.5:.25);await t()}for(let[e,t,n,r]of[[4,0,69,1.5],[4,1.5,67,.5],[4,2,65,1],[4,3,67,1],[5,0,64,2.5],[5,3,62,.5],[5,3.5,64,.5],[6,0,67,1.5],[6,1.5,65,.5],[6,2,62,2],[7,0,59,1],[7,1,62,3],[8,0,74,1.5],[8,1.5,72,.5],[8,2,69,1],[8,3,72,1],[9,0,69,3],[10,0,70,1.5],[10,1.5,69,.5],[10,2,65,1],[10,3,67,1],[11,0,65,3],[12,0,67,1.5],[12,1.5,69,.5],[12,2,72,1],[12,3,67,1],[13,0,64,3],[14,0,65,1],[14,1,64,1],[14,2,62,2],[15,0,57,1],[15,1,61,1],[15,2,62,1.8]])l(n,s(e,t),r*s8,.11)}else{let e=[50,50,46,48,50,50,55,57,50,50,46,48,43,45,50,50],n=[62,63,66,67,69,70,72,74],r=[[0,4],[.5,4],[.75,3],[1,2],[1.5,1],[2,2],[2.5,1],[2.75,2],[3,1],[3.5,0]],i=[[0,0],[.25,0],[.5,2],[1,0],[1.25,0],[1.5,3],[2,0],[2.25,0],[2.5,4],[3,3],[3.25,2],[3.5,1],[3.75,2]],a=[[0,7],[.75,6],[1.5,5],[2,4],[2.75,5],[3.25,4],[3.5,3]],o=[[0,4],[.25,3],[.5,2],[.75,1],[1,2],[1.5,0],[2,4],[2.25,5],[2.5,4],[3,3],[3.25,2],[3.5,1],[3.75,0]],h=[i,r,i,o,i,r,a,o,a,r,a,o,i,i,r,o];for(let r=0;r<c8;r++){let i=e[r],a=r===7||r===15;if(d(s(r,0)),d(s(r,.75),.6),f(s(r,1),.95),d(s(r,1.5),.8),f(s(r,2),.5),d(s(r,2.5),.9),f(s(r,3),1),f(s(r,3.5),.45),r%2&&f(s(r,3.75),.5),a)for(let e=0;e<8;e++)f(s(r,2+e*.25),.4+e*.09),e%2&&d(s(r,2+e*.25),.7);for(let e=0;e<16;e++)p(s(r,e*.25),e%4==2?1.4:.55);for(let e=0;e<8;e++)m(i-12+(e===6?7:e===3?12:0),s(r,e*.5),s8*.42,.3);for(let[e,t]of h[r])u(n[t],s(r,e),.52,.7);if(r>=8)for(let[e,t]of h[r])u(n[t]+12,s(r,e),.2,.5);c([i+12,i+19,...r>=8?[i+24]:[]],s(r,0),s8*3.6,.1,.12),await t()}for(let[e,t,n,r]of[[8,0,74,2.5],[8,2.5,75,.5],[8,3,74,1],[9,0,72,1],[9,1,70,1],[9,2,69,2],[10,0,70,1.5],[10,1.5,72,.5],[10,2,74,2],[11,0,72,1.5],[11,1.5,70,.5],[11,2,67,2],[12,0,67,1],[12,1,69,1],[12,2,70,2],[13,0,69,1],[13,1,67,1],[13,2,64,2],[14,0,66,1],[14,1,69,1],[14,2,74,2],[15,0,74,1.8]])c([n],s(e,t),r*s8-.1,.24,.34),l(n,s(e,t),r*s8,.05)}let h=new Float32Array(n),g=new Float32Array(n),_=(e,t)=>t<0?e[(t+n)%n]:e[t];for(let e of[i,a,o])for(let t=0;t<r;t++)e[t]+=e[n+t]||0;await t();let v=Math.round(.231*yb),y=Math.round(.307*yb),b=Math.round(.011*yb),x=0;for(let e=0;e<n;e++){let n=i[e],r=_(i,e-b),s=_(i,e-v)+_(o,e-v),c=_(i,e-y)+_(o,e-y),l=a[e],u=o[e];h[e]=n*.8+r*.35+l+u+s*.16,g[e]=n*.35+r*.8+l+u+c*.16,e%2e5==0&&await t()}for(let e=0;e<n;e++)h[e]=Math.tanh(h[e]*.8),g[e]=Math.tanh(g[e]*.8),x=Math.max(x,Math.abs(h[e]),Math.abs(g[e]));for(let e=0;e<n;e++)h[e]/=x,g[e]/=x;return[h,g]}var d8=class{constructor(e,t){this.oy=e,this.a=t,this.h=new Map,this.son=new Map,this.say=0,this.kv=0}ac(){if(this.c){this.c.state===`suspended`&&this.c.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.c=new e({latencyHint:`interactive`}),n=t.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=5,n.attack.value=.003,n.release.value=.18,n.connect(t.destination),this.e=t.createGain(),this.e.connect(n),this.m=t.createGain(),this.m.connect(t.destination),this.duz();let r=[`vur`,`sav`,`adim`,`vuragir`,`atil`,`zip`,`dus`,`tekme`,`blok`,`cak`,`patla`,`kes`,`kozac`,`koz`,`tas`,`tahta`,`zafer`,`hazir`],i=0,a=()=>{i<r.length?(this.tampon(r[i++],0),setTimeout(a,30)):this.muzikKur()};setTimeout(a,60)}duz(){if(!this.c)return;let e=this.c.currentTime;this.e.gain.setTargetAtTime((this.a.ses??.8)*.9,e,.05),this.m.gain.setTargetAtTime((this.a.muzik??.5)*.42,e,.1)}tampon(e,t){let n=e+t,r=this.h.get(n);if(!r){let i=a8(e,t);if(!i)return null;(r=this.c.createBuffer(1,i.length,yb)).copyToChannel(i,0),this.h.set(n,r)}return r}async muzikKur(){if(this.mk||!(this.a.muzik??.5))return;this.mk=1;let e=this.c;for(let t of[`gezi`,`kavga`]){let[n,r]=await u8(t),i=e.createBuffer(2,n.length,yb);i.copyToChannel(n,0),i.copyToChannel(r,1),this[`b`+t]=i,t===`gezi`&&(this.gg=e.createGain(),this.gg.gain.value=0,this.gg.connect(this.m),this.gk=e.createGain(),this.gk.gain.value=0,this.gk.connect(this.m));let a=e.createBufferSource();a.buffer=i,a.loop=!0,a.connect(t===`gezi`?this.gg:this.gk);let o=t===`gezi`?this.t0=e.currentTime+.05:0;t===`gezi`?a.start(o):a.start(0,(e.currentTime-this.t0+l8*9)%l8),this[`s`+t]=a,this.hal(this.kv,1)}}hal(e,t){if(e===this.kv&&!t||(this.kv=e,!this.gg))return;let n=this.c.currentTime;this.gg.gain.setTargetAtTime(+!e,n,e?.35:1.2),this.gk?.gain.setTargetAtTime(+!!e,n,e?.25:1.6)}cal(e,t,n=1,r){let i=this.c;if(!i||i.state!==`running`||!(this.a.ses??.8))return;let a=1,o=1;if(e===`vur`){a=Y(.55+n*.3,.4,1.1),o=Y(1.12-n*.12,.7,1.15),i8[r]&&!n8[i8[r]]&&(r=0);let i=i8[r];n>1.15||i===`vuragir`?e=`vuragir`:i===`tekme`&&(e=`tekme`),i&&i!==`vuragir`&&i!==`tekme`&&this.bir(i,t,a*.6,1.1)}else e===`adim`||e===`su`?a=Y(n,.1,1.3)*(e===`adim`?.5:1):(o=Y(n,.4,1.8),e===`dus`&&(o=1,a=n));this.bir(e,t,a,o)}bir(e,t,n,r){let i=this.c,a=i.currentTime;if(a-(this.son.get(e)||0)<.034||this.say>30)return;let o=Math.random()*(r8[e]||1)|0,s=this.tampon(e,o);if(!s)return;let c=0,l=0,u=this.oy;if(t&&u?.kam){let e=u.kam.matrixWorld.elements,n=t.x-e[12],r=t.y-e[13],i=t.z-e[14];if((l=Math.hypot(n,r,i))>75)return;c=Y((n*e[0]+i*e[2])/Math.max(5,l)*.8,-.85,.85)}let d=n/(1+Math.max(0,l-6)*.075+(l>45?(l-45)*.1:0));if(d<.02)return;this.son.set(e,a);let f=i.createBufferSource();f.buffer=s,f.playbackRate.value=r*(.95+Math.random()*.1);let p=i.createGain();p.gain.value=d;let m=f;if(l>16){let e=i.createBiquadFilter();e.type=`lowpass`,e.frequency.value=Math.max(700,9e3-l*130),m.connect(e),m=e}if(i.createStereoPanner&&Math.abs(c)>.05){let e=i.createStereoPanner();e.pan.value=c,m.connect(e),m=e}m.connect(p),p.connect(this.e),this.say++,f.onended=()=>{this.say--,p.disconnect()},f.start()}},f8=window.KRYZE_C||{},p8=new URLSearchParams(location.search),m8=e=>document.querySelector(e),h8=`koz-adasi`,g8=f8.cihaz?f8.cihaz===`mobil`:matchMedia(`(pointer:coarse)`).matches,_8=Object.assign({kr:`bogac`,g:0,y:0,ses:.8,muzik:.5,hassas:1,kalite:``,sade:``,ip:0},(()=>{try{return JSON.parse(localStorage.getItem(h8))||{}}catch{return{}}})());d6.includes(_8.kr)||(_8.kr=`bogac`),(!Number.isFinite(_8.g)||_8.g<0)&&(_8.g=0);var v8=()=>{try{let{kaydet:e,...t}=_8;localStorage.setItem(h8,JSON.stringify(t))}catch{}};_8.kaydet=v8;var y8=p8.get(`guc`)??(_8.kalite===``?Math.min(f8.guc??1,g8?1:2):_8.kalite),$=new g6(m8(`#sahne`),{guc:+y8,test:p8.has(`test`)});p8.has(`test`)&&($.boyut(),addEventListener(`resize`,()=>$.boyut())),$.dokun=g8,$.fx.sade=!!_8.sade;var b8=f8.mod===`cok`||p8.get(`mod`)===`cok`?`cok`:`tek`,x8=null,S8=null,C8=0,w8=0,T8=new d8($,_8);$.ses=(e,t,n,r)=>T8.cal(e,t,n,r);var E8=e=>T8.cal(e,null,1),ex=new C6({oy:$,ayar:_8,mob:g8,mod:()=>b8,ses:E8,durdu:()=>C8,yet:e=>{T8.ac(),tx.yet(e)},koz:()=>tx.koz(),cik:()=>{S8?.kapat(),location.href=`/`},tur:e=>{T8.ac(),E8(`tik`),e!==b8&&dx(e)},sec:function(e){let t=$.ben;if(e===t.ad||!t.canli)return;let n=t.can/t.tam,r=t.cd.map(e=>Math.max(e,$.t-(t.sonVurT||-99)<8?4:0));t.kis(e),x8&&x8.guclendir(),t.can=Math.max(1,t.tam*n),t.cd=r,t.koz=Math.min(t.koz,60),_8.kr=e,v8(),ex.kisi(e),E8(`sec`),S8?.tanit(),S8?.liste(),$.fx.halka(t.p,3,t.k.renk[0],t.k.renk[1]),$.fx.sutun(t.p.clone(),.8,6,0xffffff,t.k.renk[0],.5)},secAc:()=>{E8(`tik`),ox(),$.ben.korun=1,cx(1)},secKapa:()=>{E8(`sec`),$.ben.korun=0,$.serbestK=null,cx(0),sx()},ayarAc:()=>{E8(`tik`),ox(),b8===`tek`&&(C8=1)},ayarKapa:()=>{C8=0,v8(),sx()},ayarla:e=>{(e===`ses`||e===`muzik`)&&(T8.duz(),e===`muzik`&&T8.muzikKur()),e===`sade`&&($.fx.sade=!!_8.sade),v8(),e===`kalite`&&(S8?.kapat(),location.reload())},meydan:()=>{let e=$.ben,t=B(0,$.dunya.h(0,-14),-14);if(!e.canli||e.st===`tut`)return;$.fx.duman(e.p.clone(),8,.8),e.can=Math.min(e.tam,e.can);let n=e.can;e.dogur(t.x,t.z,t.y),e.can=n,$.bakis=e.yon=e.hy=0,$.fx.sutun(t.clone(),.8,7,0xfff2c0,e.k.renk[0],.6),E8(`atil`)},bastan:()=>{_8.g=0,_8.dus=0,v8(),dx(`tek`)}});$.ui=ex;var tx=new T6({mob:g8,kapali:()=>!!(ex.pn||ex.ay||C8||!w8),hassas:()=>_8.hassas,dokun:()=>{T8.ac(),g8&&!nx&&document.fullscreenEnabled&&!p8.has(`test`)&&(nx=1,document.documentElement.requestFullscreen?.({navigationUI:`hide`}).then(()=>screen.orientation?.lock?.(`landscape`).catch(()=>{})).catch(()=>{}))},don:(e,t)=>{$.don(e,t),ax.bak=(ax.bak||0)+Math.abs(e)},yakin:e=>$.kmH=V($.kmH+e*.6,4,11),kilit:()=>lx(),sec:()=>{w8&&!C8&&(ex.pn?ex.sec(0):ex.sec(1))},esc:()=>{ex.pn?ex.sec(0):ex.ay?ex.ayarlar(0):w8&&!document.pointerLockElement&&performance.now()-rx>300&&ex.ayarlar(1)},kilitGitti:()=>{rx=performance.now(),w8&&!ex.pn&&!ex.ay&&!ix&&ex.ayarlar(1),ix=0}}),nx=0,rx=0,ix=0,ax={},ox=()=>{tx.birak(),document.pointerLockElement&&(ix=1,document.exitPointerLock())},sx=()=>{g8||tx.kilitYok||setTimeout(()=>{try{m8(`#sahne`).requestPointerLock?.()?.catch?.(()=>{})}catch{}},60)},cx=e=>{x8&&(x8.ara=e)},lx=()=>{let e=$.ben;if($.kilit){$.kilit=0,e.kilit=0;return}let t=e.hedefBul(26,2.4);t&&($.kilit=t,e.kilit=t,ax.kil=1,E8(`tik`))},ux=(e,t)=>{let n=$.ben,r=n.yon+.34,i=innerWidth>innerHeight,a=3.7*n.olc,o=n.p.x+Math.sin(r)*a,s=n.p.z+Math.cos(r)*a,c=Math.max(n.p.y+1.25,$.dunya.h(o,s)+.5);e.position.set(w0(e.position.x,o,7,t),w0(e.position.y,c,7,t),w0(e.position.z,s,7,t));let l=i?.95:0;e.lookAt(n.p.x-Math.cos(r)*l,n.p.y+(i?1.02:.35),n.p.z+Math.sin(r)*l),e.fov=w0(e.fov,46,7,t),$.kh.set(n.p.x,n.p.y+1.62,n.p.z)};function dx(e){b8=e,S8?.kapat(),S8=null,x8&&=(x8.temizle(),null);for(let e of $.dl.slice())e!==$.ben&&$.cikar(e);$.kilit=0,$.karart=0,$.ben.kilit=0,ex.yenik(0),ex.tur(e),ex.ipucu(``),$.bildir=()=>{},$.vurGonder=()=>{},$.tutGonder=null,fx(),px();try{let t=new URL(location.href);t.searchParams.has(`mod`)&&(t.searchParams.set(`mod`,e),history.replaceState(null,``,t))}catch{}}function fx(){let e=$.ben;e.dogur(0,-13,$.dunya.h(0,-13)+34),e.dmz=2.6,e.yer=!1,e.v.set(0,-4,0),e.yon=e.hy=0,$.bakis=0,$.ky=.3,$.kh.set(0,e.p.y+1.6,-13)}function px(){if(b8===`tek`)(x8=new cb($,_8)).guclendir(),$.ben.can=$.ben.tam,$.olay={guncelle:e=>x8.guncelle(e),yenildi:(e,t)=>x8.yenildi(e,t)};else{let e=$.ben;e.guc=1,e.tam=e.k.can,e.can=e.tam,S8=new vb($,{ad:(f8.ad||window.KryzeOnline?.hesapAdi?.()||p8.get(`ad`)||``).slice(0,16)||`Oyuncu`,durum:e=>ex.durum(e),liste:(e,t)=>ex.liste(e,t),akis:(e,t)=>ex.akis(e,t),yenik:(e,t)=>ex.yenik(e,t),yendi:()=>E8(`zil`)}),$.olay={guncelle:e=>S8.guncelle(e),yenildi:(e,t)=>S8.yenildi(e,t)},$.bildir=(e,t)=>S8.bildir(e,t),$.vurGonder=(e,t,n,r)=>S8.vur(e,t,n,r),$.tutGonder=(e,t,n,r)=>S8.tut(e,t,n,r),S8.liste(),window.ag=S8}}var mx=g8?[[`Solda parmağını kaydır, yürü`,()=>ax.yol>6],[`Vur düğmesini basılı tut`,()=>ex.sr>=3],[`Yetenek kartlarından birine bas`,()=>$.ben.y&&$.ben.yi<4],[`Atıl: tehlikeden sıyrıl`,()=>$.ben.st===`atil`],[`Vurdukça kozun dolar. Dolunca KOZ düğmesine bas`,()=>$.ben.kozA],[`Koz açıkken bir daha bas: büyük vuruş`,()=>$.ben.yi===4&&$.ben.y]]:[[`Başlamak için ekrana tıkla, WASD ile yürü`,()=>ax.yol>6],[`Sol tıkı basılı tut: seri vuruş`,()=>ex.sr>=3],[`1, 2, 3 ve 4 yeteneklerin`,()=>$.ben.y&&$.ben.yi<4],[`Q ile atıl, tehlikeden sıyrıl`,()=>$.ben.st===`atil`],[`Vurdukça kozun dolar. Dolunca G`,()=>$.ben.kozA],[`Koz açıkken bir daha G: büyük vuruş`,()=>$.ben.yi===4&&$.ben.y]],hx=0,gx=e=>{if(_8.ip>=mx.length)return;let t=$.ben;ax.yol=(ax.yol||0)+(t.yer?Math.hypot(t.v.x,t.v.z)*e:0);let[n,r]=mx[_8.ip];_8.ip===4&&t.koz<55&&!t.kozA?ex.ipucu(``):r()?(_8.ip++,v8(),hx=.9,ex.ipucu(``)):hx>0?hx-=e:ex.ipucu(n)},_x=16,vx=$.r.getPixelRatio(),yx=0,bx=e=>{if(_x+=(Math.min(e,80)-_x)*.03,(yx+=e)<2500||p8.has(`test`))return;yx=0;let t=Math.min(devicePixelRatio||1,$.po);if(_x>22&&vx>.6)vx=Math.max(.6,vx*.85);else if(_x<13.5&&vx<t)vx=Math.min(t,vx*1.08);else return;$.r.setPixelRatio(vx),$.boyut()},xx=0;function Sx(e){requestAnimationFrame(Sx);let t=e-xx;xx=e,t<=0||t>5e3||(Cx(Math.min(t/1e3,.1)),document.hidden||($.ciz(),bx(t)))}function Cx(e){let t=$.ben;if(C8)return;ex.pn&&($.serbestK=ux,ex.pn&&t.canli&&(t.hdf2=0)),tx.yaz(t,$.bakis,e),e>.034?($.adim(e/2),$.adim(e/2)):$.adim(e);let n=null;if(x8&&t.canli&&(n=x8.ok(t)),ex.guncelle(e,n),gx(e),(wx-=e)<=0){wx=.4;let e=0;for(let n of $.dl)n!==t&&n.canli&&!n.gizli&&n.p.distanceTo(t.p)<20&&(e=1);(e=e||$.t-(t.sonVurT??-9)<6?1:0)===Tx?Ex=0:(e||(Ex+=.4)>2.5)&&(Tx=e,Ex=0,T8.hal(Tx))}}var wx=0,Tx=0,Ex=0;(async()=>{let e=$.ben=$.ekle(`ben`,_8.kr,{x:0,z:-13,takim:`ben`});ex.kisi(_8.kr),ex.tur(b8);let t=performance.now();for(;!e.hazir;)await new Promise(e=>setTimeout(e,40)),performance.now()-t>12e3&&(m8(`#yukl`).textContent=`Bağlantı yavaş, dövüşçün hâlâ yolda`);fx(),$.ortaG=null,$.adim(1/60),$.ciz(),px(),w8=1,ex.goster(),m8(`#acilis`).classList.add(`git`),setTimeout(()=>m8(`#acilis`).remove(),700),xx=performance.now(),requestAnimationFrame(Sx),setTimeout(async()=>{for(let e of[`kukla`,`haydut`,...d6])await w2(e+(+y8>1?``:`_d`)).catch(()=>{}),await new Promise(e=>setTimeout(e,250))},2500)})(),addEventListener(`pagehide`,v8),document.addEventListener(`visibilitychange`,()=>{document.hidden?(tx.birak(),v8(),T8.c?.suspend(),b8===`tek`&&w8&&!ex.ay&&!ex.pn&&!p8.has(`test`)&&ex.ayarlar(1)):T8.c?.resume()}),p8.has(`test`)&&(Object.assign(window,{oy:$,ui:ex,gir:tx,K:_8,ses:T8,KISI:e3,GOREV:ib,adim:Cx,git:e=>{_8.g=e,dx(`tek`)}}),Object.defineProperty(window,"gorev",{get:()=>x8}));