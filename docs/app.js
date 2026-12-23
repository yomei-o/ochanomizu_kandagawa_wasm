(()=>{var cl=Object.defineProperty;var ul=(r,t,e)=>t in r?cl(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var De=(r,t,e)=>ul(r,typeof t!="symbol"?t+"":t,e);var Oo=1;var Bo=3,ai=0,ms=1,ye=2;var zo=1,wr=2;var ko=100;var Go=204,Vo=205;var er=0,nr=1,ir=2,Vi=3,sr=4,rr=5,or=6,ar=7,Ar=0,Ho=1,Wo=2;var Er=1,Rr=2,Cr=3,Pr=4,Ir=5,Lr=6,Dr=7,lr="attached",Xo="detached",Nr=300;var qo=302;var he=1e3,Hn=1001,cr=1002,ur=1003;var Cn=1006;var Yo=1008;var Zo=1009;var Ur=1015;var $o=1023;var Jo=1028;var Zn=2300,Hi=2301,Bi=2302,hr=2303,fr=2400,dr=2401,pr=2402;var Ko=0;var li="",Ct="srgb",mr="srgb-linear",gr="linear",zi="srgb";var ki=7680;var jo=519;var Qo=35044;var Wn=2e3,xr=2001;function hl(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function fl(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function _r(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}var oo={},Wi=null;function ta(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Bt(...r){r=ta(r);let t="THREE."+r.shift();if(Wi)Wi("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function Dt(...r){r=ta(r);let t="THREE."+r.shift();if(Wi)Wi("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function Gi(...r){let t=r.join(" ");t in oo||(oo[t]=!0,Bt(...r))}var dl={[er]:er,[ir]:or,[sr]:sr,[Vi]:rr,[nr]:nr,[or]:ir,[ar]:ar,[rr]:Vi},Ze=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Of=Math.PI/180,pl=180/Math.PI;function Pn(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(jt[r&255]+jt[r>>8&255]+jt[r>>16&255]+jt[r>>24&255]+"-"+jt[t&255]+jt[t>>8&255]+"-"+jt[t>>16&15|64]+jt[t>>24&255]+"-"+jt[e&63|128]+jt[e>>8&255]+"-"+jt[e>>16&255]+jt[e>>24&255]+jt[n&255]+jt[n>>8&255]+jt[n>>16&255]+jt[n>>24&255]).toLowerCase()}function ft(r,t,e){return Math.max(t,Math.min(e,r))}function ml(r,t){return(r%t+t)%t}function Ps(r,t,e){return(1-e)*r+e*t}function Fr(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gl(r,t){if(t.constructor===Float32Array)return r;let e=Fr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function xl(r,t){if(t.constructor===Float32Array)return r;let e=Fr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}var kr=class kr{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ft(this.x,t.x,e.x),this.y=ft(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ft(this.x,t,e),this.y=ft(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ft(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};kr.prototype.isVector2=!0;var $=kr,te=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],u=n[i+1],c=n[i+2],h=n[i+3],d=s[o+0],f=s[o+1],p=s[o+2],m=s[o+3];if(h!==m||l!==d||u!==f||c!==p){let x=l*d+u*f+c*p+h*m;x<0&&(d=-d,f=-f,p=-p,m=-m,x=-x);let _=1-a;if(x<.9995){let v=Math.acos(x),b=Math.sin(v);_=Math.sin(_*v)/b,a=Math.sin(a*v)/b,l=l*_+d*a,u=u*_+f*a,c=c*_+p*a,h=h*_+m*a}else{l=l*_+d*a,u=u*_+f*a,c=c*_+p*a,h=h*_+m*a;let v=1/Math.sqrt(l*l+u*u+c*c+h*h);l*=v,u*=v,c*=v,h*=v}}t[e]=l,t[e+1]=u,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],l=n[i+1],u=n[i+2],c=n[i+3],h=s[o],d=s[o+1],f=s[o+2],p=s[o+3];return t[e]=a*p+c*h+l*f-u*d,t[e+1]=l*p+c*d+u*h-a*f,t[e+2]=u*p+c*f+a*d-l*h,t[e+3]=c*p-a*h-l*d-u*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,u=a(n/2),c=a(i/2),h=a(s/2),d=l(n/2),f=l(i/2),p=l(s/2);switch(o){case"XYZ":this._x=d*c*h+u*f*p,this._y=u*f*h-d*c*p,this._z=u*c*p+d*f*h,this._w=u*c*h-d*f*p;break;case"YXZ":this._x=d*c*h+u*f*p,this._y=u*f*h-d*c*p,this._z=u*c*p-d*f*h,this._w=u*c*h+d*f*p;break;case"ZXY":this._x=d*c*h-u*f*p,this._y=u*f*h+d*c*p,this._z=u*c*p+d*f*h,this._w=u*c*h-d*f*p;break;case"ZYX":this._x=d*c*h-u*f*p,this._y=u*f*h+d*c*p,this._z=u*c*p-d*f*h,this._w=u*c*h+d*f*p;break;case"YZX":this._x=d*c*h+u*f*p,this._y=u*f*h+d*c*p,this._z=u*c*p-d*f*h,this._w=u*c*h-d*f*p;break;case"XZY":this._x=d*c*h-u*f*p,this._y=u*f*h-d*c*p,this._z=u*c*p+d*f*h,this._w=u*c*h+d*f*p;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],u=e[2],c=e[6],h=e[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-l)*f,this._y=(s-u)*f,this._z=(o-i)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(c-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+u)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(s-u)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+c)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-i)/f,this._x=(s+u)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ft(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,u=e._z,c=e._w;return this._x=n*c+o*a+i*u-s*l,this._y=i*c+o*l+s*a-n*u,this._z=s*c+o*u+n*l-i*a,this._w=o*c-n*a-i*l-s*u,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,s=-s,o=-o,a=-a);let l=1-e;if(a<.9995){let u=Math.acos(a),c=Math.sin(u);l=Math.sin(l*u)/c,e=Math.sin(e*u)/c,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Gr=class Gr{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ao.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ao.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,u=2*(o*i-a*n),c=2*(a*e-s*i),h=2*(s*n-o*e);return this.x=e+l*u+o*h-a*c,this.y=n+l*c+a*u-s*h,this.z=i+l*h+s*c-o*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ft(this.x,t.x,e.x),this.y=ft(this.y,t.y,e.y),this.z=ft(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ft(this.x,t,e),this.y=ft(this.y,t,e),this.z=ft(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Is.copy(this).projectOnVector(t),this.sub(Is)}reflect(t){return this.sub(Is.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ft(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Gr.prototype.isVector3=!0;var A=Gr,Is=new A,ao=new te,Vr=class Vr{constructor(t,e,n,i,s,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,u)}set(t,e,n,i,s,o,a,l,u){let c=this.elements;return c[0]=t,c[1]=i,c[2]=a,c[3]=e,c[4]=s,c[5]=l,c[6]=n,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],u=n[1],c=n[4],h=n[7],d=n[2],f=n[5],p=n[8],m=i[0],x=i[3],_=i[6],v=i[1],b=i[4],g=i[7],y=i[2],M=i[5],S=i[8];return s[0]=o*m+a*v+l*y,s[3]=o*x+a*b+l*M,s[6]=o*_+a*g+l*S,s[1]=u*m+c*v+h*y,s[4]=u*x+c*b+h*M,s[7]=u*_+c*g+h*S,s[2]=d*m+f*v+p*y,s[5]=d*x+f*b+p*M,s[8]=d*_+f*g+p*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],u=t[7],c=t[8];return e*o*c-e*a*u-n*s*c+n*a*l+i*s*u-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],u=t[7],c=t[8],h=c*o-a*u,d=a*l-c*s,f=u*s-o*l,p=e*h+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=h*m,t[1]=(i*u-c*n)*m,t[2]=(a*n-i*o)*m,t[3]=d*m,t[4]=(c*e-i*l)*m,t[5]=(i*s-a*e)*m,t[6]=f*m,t[7]=(n*l-u*e)*m,t[8]=(o*e-n*s)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let l=Math.cos(s),u=Math.sin(s);return this.set(n*l,n*u,-n*(l*o+u*a)+o+t,-i*u,i*l,-i*(-u*o+l*a)+a+e,0,0,1),this}scale(t,e){return Gi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ls.makeScale(t,e)),this}rotate(t){return Gi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ls.makeRotation(-t)),this}translate(t,e){return Gi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ls.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Vr.prototype.isMatrix3=!0;var rt=Vr,Ls=new rt,lo=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),co=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _l(){let r={enabled:!0,workingColorSpace:mr,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===zi&&(i.r=ze(i.r),i.g=ze(i.g),i.b=ze(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===zi&&(i.r=Tn(i.r),i.g=Tn(i.g),i.b=Tn(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===li?gr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[mr]:{primaries:t,whitePoint:n,transfer:gr,toXYZ:lo,fromXYZ:co,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:t,whitePoint:n,transfer:zi,toXYZ:lo,fromXYZ:co,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}}),r}var xe=_l();function ze(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Tn(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var fn,Xi=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{fn===void 0&&(fn=_r("canvas")),fn.width=t.width,fn.height=t.height;let i=fn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=fn}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=_r("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=ze(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ze(e[n]/255)*255):e[n]=ze(e[n]);return{data:e,width:t.width,height:t.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},yl=0,qi=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yl++}),this.uuid=Pn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Ds(i[o].image)):s.push(Ds(i[o]))}else s=Ds(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function Ds(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Xi.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Bt("Texture: Unable to serialize Texture."),{})}var vl=0,Ns=new A,Ce=class r extends Ze{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=Hn,i=Hn,s=Cn,o=Yo,a=$o,l=Zo,u=r.DEFAULT_ANISOTROPY,c=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vl++}),this.uuid=Pn(),this.name="",this.source=new qi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new $(0,0),this.repeat=new $(1,1),this.center=new $(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ns).x}get height(){return this.source.getSize(Ns).y}get depth(){return this.source.getSize(Ns).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Bt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Bt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nr)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case he:t.x=t.x-Math.floor(t.x);break;case Hn:t.x=t.x<0?0:1;break;case cr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case he:t.y=t.y-Math.floor(t.y);break;case Hn:t.y=t.y<0?0:1;break;case cr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ce.DEFAULT_IMAGE=null;Ce.DEFAULT_MAPPING=Nr;Ce.DEFAULT_ANISOTROPY=1;var Hr=class Hr{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,u=l[0],c=l[4],h=l[8],d=l[1],f=l[5],p=l[9],m=l[2],x=l[6],_=l[10];if(Math.abs(c-d)<.01&&Math.abs(h-m)<.01&&Math.abs(p-x)<.01){if(Math.abs(c+d)<.1&&Math.abs(h+m)<.1&&Math.abs(p+x)<.1&&Math.abs(u+f+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(u+1)/2,g=(f+1)/2,y=(_+1)/2,M=(c+d)/4,S=(h+m)/4,T=(p+x)/4;return b>g&&b>y?b<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(b),i=M/n,s=S/n):g>y?g<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(g),n=M/i,s=T/i):y<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(y),n=S/s,i=T/s),this.set(n,i,s,e),this}let v=Math.sqrt((x-p)*(x-p)+(h-m)*(h-m)+(d-c)*(d-c));return Math.abs(v)<.001&&(v=1),this.x=(x-p)/v,this.y=(h-m)/v,this.z=(d-c)/v,this.w=Math.acos((u+f+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ft(this.x,t.x,e.x),this.y=ft(this.y,t.y,e.y),this.z=ft(this.z,t.z,e.z),this.w=ft(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ft(this.x,t,e),this.y=ft(this.y,t,e),this.z=ft(this.z,t,e),this.w=ft(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Hr.prototype.isVector4=!0;var Ae=Hr;var ps=class ps{constructor(t,e,n,i,s,o,a,l,u,c,h,d,f,p,m,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,u,c,h,d,f,p,m,x)}set(t,e,n,i,s,o,a,l,u,c,h,d,f,p,m,x){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=i,_[1]=s,_[5]=o,_[9]=a,_[13]=l,_[2]=u,_[6]=c,_[10]=h,_[14]=d,_[3]=f,_[7]=p,_[11]=m,_[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ps().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/dn.setFromMatrixColumn(t,0).length(),s=1/dn.setFromMatrixColumn(t,1).length(),o=1/dn.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),u=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){let d=o*c,f=o*h,p=a*c,m=a*h;e[0]=l*c,e[4]=-l*h,e[8]=u,e[1]=f+p*u,e[5]=d-m*u,e[9]=-a*l,e[2]=m-d*u,e[6]=p+f*u,e[10]=o*l}else if(t.order==="YXZ"){let d=l*c,f=l*h,p=u*c,m=u*h;e[0]=d+m*a,e[4]=p*a-f,e[8]=o*u,e[1]=o*h,e[5]=o*c,e[9]=-a,e[2]=f*a-p,e[6]=m+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*c,f=l*h,p=u*c,m=u*h;e[0]=d-m*a,e[4]=-o*h,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*c,e[9]=m-d*a,e[2]=-o*u,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*c,f=o*h,p=a*c,m=a*h;e[0]=l*c,e[4]=p*u-f,e[8]=d*u+m,e[1]=l*h,e[5]=m*u+d,e[9]=f*u-p,e[2]=-u,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*u,p=a*l,m=a*u;e[0]=l*c,e[4]=m-d*h,e[8]=p*h+f,e[1]=h,e[5]=o*c,e[9]=-a*c,e[2]=-u*c,e[6]=f*h+p,e[10]=d-m*h}else if(t.order==="XZY"){let d=o*l,f=o*u,p=a*l,m=a*u;e[0]=l*c,e[4]=-h,e[8]=u*c,e[1]=d*h+m,e[5]=o*c,e[9]=f*h-p,e[2]=p*h-f,e[6]=a*c,e[10]=m*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bl,t,Ml)}lookAt(t,e,n){let i=this.elements;return ce.subVectors(t,e),ce.lengthSq()===0&&(ce.z=1),ce.normalize(),He.crossVectors(n,ce),He.lengthSq()===0&&(Math.abs(n.z)===1?ce.x+=1e-4:ce.z+=1e-4,ce.normalize(),He.crossVectors(n,ce)),He.normalize(),xi.crossVectors(ce,He),i[0]=He.x,i[4]=xi.x,i[8]=ce.x,i[1]=He.y,i[5]=xi.y,i[9]=ce.y,i[2]=He.z,i[6]=xi.z,i[10]=ce.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],u=n[12],c=n[1],h=n[5],d=n[9],f=n[13],p=n[2],m=n[6],x=n[10],_=n[14],v=n[3],b=n[7],g=n[11],y=n[15],M=i[0],S=i[4],T=i[8],E=i[12],R=i[1],C=i[5],I=i[9],F=i[13],N=i[2],k=i[6],w=i[10],L=i[14],O=i[3],j=i[7],st=i[11],lt=i[15];return s[0]=o*M+a*R+l*N+u*O,s[4]=o*S+a*C+l*k+u*j,s[8]=o*T+a*I+l*w+u*st,s[12]=o*E+a*F+l*L+u*lt,s[1]=c*M+h*R+d*N+f*O,s[5]=c*S+h*C+d*k+f*j,s[9]=c*T+h*I+d*w+f*st,s[13]=c*E+h*F+d*L+f*lt,s[2]=p*M+m*R+x*N+_*O,s[6]=p*S+m*C+x*k+_*j,s[10]=p*T+m*I+x*w+_*st,s[14]=p*E+m*F+x*L+_*lt,s[3]=v*M+b*R+g*N+y*O,s[7]=v*S+b*C+g*k+y*j,s[11]=v*T+b*I+g*w+y*st,s[15]=v*E+b*F+g*L+y*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],u=t[13],c=t[2],h=t[6],d=t[10],f=t[14],p=t[3],m=t[7],x=t[11],_=t[15],v=l*f-u*d,b=a*f-u*h,g=a*d-l*h,y=o*f-u*c,M=o*d-l*c,S=o*h-a*c;return e*(m*v-x*b+_*g)-n*(p*v-x*y+_*M)+i*(p*b-m*y+_*S)-s*(p*g-m*M+x*S)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],o=t[5],a=t[9],l=t[2],u=t[6],c=t[10];return e*(o*c-a*u)-n*(s*c-a*l)+i*(s*u-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],u=t[7],c=t[8],h=t[9],d=t[10],f=t[11],p=t[12],m=t[13],x=t[14],_=t[15],v=e*a-n*o,b=e*l-i*o,g=e*u-s*o,y=n*l-i*a,M=n*u-s*a,S=i*u-s*l,T=c*m-h*p,E=c*x-d*p,R=c*_-f*p,C=h*x-d*m,I=h*_-f*m,F=d*_-f*x,N=v*F-b*I+g*C+y*R-M*E+S*T;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/N;return t[0]=(a*F-l*I+u*C)*k,t[1]=(i*I-n*F-s*C)*k,t[2]=(m*S-x*M+_*y)*k,t[3]=(d*M-h*S-f*y)*k,t[4]=(l*R-o*F-u*E)*k,t[5]=(e*F-i*R+s*E)*k,t[6]=(x*g-p*S-_*b)*k,t[7]=(c*S-d*g+f*b)*k,t[8]=(o*I-a*R+u*T)*k,t[9]=(n*R-e*I-s*T)*k,t[10]=(p*M-m*g+_*v)*k,t[11]=(h*g-c*M-f*v)*k,t[12]=(a*E-o*C-l*T)*k,t[13]=(e*C-n*E+i*T)*k,t[14]=(m*b-p*y-x*v)*k,t[15]=(c*y-h*b+d*v)*k,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,u=s*o,c=s*a;return this.set(u*o+n,u*a-i*l,u*l+i*a,0,u*a+i*l,c*a+n,c*l-i*o,0,u*l-i*a,c*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,u=s+s,c=o+o,h=a+a,d=s*u,f=s*c,p=s*h,m=o*c,x=o*h,_=a*h,v=l*u,b=l*c,g=l*h,y=n.x,M=n.y,S=n.z;return i[0]=(1-(m+_))*y,i[1]=(f+g)*y,i[2]=(p-b)*y,i[3]=0,i[4]=(f-g)*M,i[5]=(1-(d+_))*M,i[6]=(x+v)*M,i[7]=0,i[8]=(p+b)*S,i[9]=(x-v)*S,i[10]=(1-(d+m))*S,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let o=dn.set(i[0],i[1],i[2]).length(),a=dn.set(i[4],i[5],i[6]).length(),l=dn.set(i[8],i[9],i[10]).length();s<0&&(o=-o),Se.copy(this);let u=1/o,c=1/a,h=1/l;return Se.elements[0]*=u,Se.elements[1]*=u,Se.elements[2]*=u,Se.elements[4]*=c,Se.elements[5]*=c,Se.elements[6]*=c,Se.elements[8]*=h,Se.elements[9]*=h,Se.elements[10]*=h,e.setFromRotationMatrix(Se),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,s,o,a=Wn,l=!1){let u=this.elements,c=2*s/(e-t),h=2*s/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i),p,m;if(l)p=s/(o-s),m=o*s/(o-s);else if(a===Wn)p=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===xr)p=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=h,u[9]=f,u[13]=0,u[2]=0,u[6]=0,u[10]=p,u[14]=m,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=Wn,l=!1){let u=this.elements,c=2/(e-t),h=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i),p,m;if(l)p=1/(o-s),m=o/(o-s);else if(a===Wn)p=-2/(o-s),m=-(o+s)/(o-s);else if(a===xr)p=-1/(o-s),m=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=h,u[9]=0,u[13]=f,u[2]=0,u[6]=0,u[10]=p,u[14]=m,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ps.prototype.isMatrix4=!0;var bt=ps,dn=new A,Se=new bt,bl=new A(0,0,0),Ml=new A(1,1,1),He=new A,xi=new A,ce=new A,uo=new bt,ho=new te,Ee=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],u=i[5],c=i[9],h=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(ft(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,f),this._y=0);break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return uo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(uo,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ho.setFromEuler(this),this.setFromQuaternion(ho,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ee.DEFAULT_ORDER="XYZ";var Yi=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Sl=0,fo=new A,pn=new te,Ne=new bt,_i=new A,Fn=new A,Tl=new A,wl=new te,po=new A(1,0,0),mo=new A(0,1,0),go=new A(0,0,1),xo={type:"added"},Al={type:"removed"},mn={type:"childadded",child:null},Us={type:"childremoved",child:null},ke=class r extends Ze{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sl++}),this.uuid=Pn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new A,e=new Ee,n=new te,i=new A(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new bt},normalMatrix:{value:new rt}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return pn.setFromAxisAngle(t,e),this.quaternion.multiply(pn),this}rotateOnWorldAxis(t,e){return pn.setFromAxisAngle(t,e),this.quaternion.premultiply(pn),this}rotateX(t){return this.rotateOnAxis(po,t)}rotateY(t){return this.rotateOnAxis(mo,t)}rotateZ(t){return this.rotateOnAxis(go,t)}translateOnAxis(t,e){return fo.copy(t).applyQuaternion(this.quaternion),this.position.add(fo.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(po,t)}translateY(t){return this.translateOnAxis(mo,t)}translateZ(t){return this.translateOnAxis(go,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ne.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?_i.copy(t):_i.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Fn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ne.lookAt(Fn,_i,this.up):Ne.lookAt(_i,Fn,this.up),this.quaternion.setFromRotationMatrix(Ne),i&&(Ne.extractRotation(i.matrixWorld),pn.setFromRotationMatrix(Ne),this.quaternion.premultiply(pn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Dt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xo),mn.child=t,this.dispatchEvent(mn),mn.child=null):Dt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Al),Us.child=t,this.dispatchEvent(Us),Us.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ne.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ne.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ne),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xo),mn.child=t,this.dispatchEvent(mn),mn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fn,t,Tl),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fn,wl,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){let h=l[u];s(t.shapes,h)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),u=o(t.textures),c=o(t.images),h=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),c.length>0&&(n.images=c),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let u in a){let c=a[u];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ke.DEFAULT_UP=new A(0,1,0);ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ut=class extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}};var ea={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},We={h:0,s:0,l:0},yi={h:0,s:0,l:0};function Fs(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var ot=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ct){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=xe.workingColorSpace){if(t=ml(t,1),e=ft(e,0,1),n=ft(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Fs(o,s,t+1/3),this.g=Fs(o,s,t),this.b=Fs(o,s,t-1/3)}return xe.colorSpaceToWorking(this,i),this}setStyle(t,e=Ct){function n(s){s!==void 0&&parseFloat(s)<1&&Bt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Bt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);Bt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ct){let n=ea[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Bt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ze(t.r),this.g=ze(t.g),this.b=ze(t.b),this}copyLinearToSRGB(t){return this.r=Tn(t.r),this.g=Tn(t.g),this.b=Tn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ct){return xe.workingToColorSpace(Qt.copy(this),t),Math.round(ft(Qt.r*255,0,255))*65536+Math.round(ft(Qt.g*255,0,255))*256+Math.round(ft(Qt.b*255,0,255))}getHexString(t=Ct){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(Qt.copy(this),e);let n=Qt.r,i=Qt.g,s=Qt.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,u,c=(a+o)/2;if(a===o)l=0,u=0;else{let h=o-a;switch(u=c<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-s)/h+(i<s?6:0);break;case i:l=(s-n)/h+2;break;case s:l=(n-i)/h+4;break}l/=6}return t.h=l,t.s=u,t.l=c,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(Qt.copy(this),e),t.r=Qt.r,t.g=Qt.g,t.b=Qt.b,t}getStyle(t=Ct){xe.workingToColorSpace(Qt.copy(this),t);let e=Qt.r,n=Qt.g,i=Qt.b;return t!==Ct?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(We),this.setHSL(We.h+t,We.s+e,We.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(We),t.getHSL(yi);let n=Ps(We.h,yi.h,e),i=Ps(We.s,yi.s,e),s=Ps(We.l,yi.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qt=new ot;ot.NAMES=ea;var Te=new A,Ue=new A,Os=new A,Fe=new A,gn=new A,xn=new A,_o=new A,Bs=new A,zs=new A,ks=new A,Gs=new Ae,Vs=new Ae,Hs=new Ae,Ye=class r{constructor(t=new A,e=new A,n=new A){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Te.subVectors(t,e),i.cross(Te);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Te.subVectors(i,e),Ue.subVectors(n,e),Os.subVectors(t,e);let o=Te.dot(Te),a=Te.dot(Ue),l=Te.dot(Os),u=Ue.dot(Ue),c=Ue.dot(Os),h=o*u-a*a;if(h===0)return s.set(0,0,0),null;let d=1/h,f=(u*l-a*c)*d,p=(o*c-a*l)*d;return s.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Fe)===null?!1:Fe.x>=0&&Fe.y>=0&&Fe.x+Fe.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,Fe)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Fe.x),l.addScaledVector(o,Fe.y),l.addScaledVector(a,Fe.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return Gs.setScalar(0),Vs.setScalar(0),Hs.setScalar(0),Gs.fromBufferAttribute(t,e),Vs.fromBufferAttribute(t,n),Hs.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Gs,s.x),o.addScaledVector(Vs,s.y),o.addScaledVector(Hs,s.z),o}static isFrontFacing(t,e,n,i){return Te.subVectors(n,e),Ue.subVectors(t,e),Te.cross(Ue).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Te.subVectors(this.c,this.b),Ue.subVectors(this.a,this.b),Te.cross(Ue).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;gn.subVectors(i,n),xn.subVectors(s,n),Bs.subVectors(t,n);let l=gn.dot(Bs),u=xn.dot(Bs);if(l<=0&&u<=0)return e.copy(n);zs.subVectors(t,i);let c=gn.dot(zs),h=xn.dot(zs);if(c>=0&&h<=c)return e.copy(i);let d=l*h-c*u;if(d<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),e.copy(n).addScaledVector(gn,o);ks.subVectors(t,s);let f=gn.dot(ks),p=xn.dot(ks);if(p>=0&&f<=p)return e.copy(s);let m=f*u-l*p;if(m<=0&&u>=0&&p<=0)return a=u/(u-p),e.copy(n).addScaledVector(xn,a);let x=c*p-f*h;if(x<=0&&h-c>=0&&f-p>=0)return _o.subVectors(s,i),a=(h-c)/(h-c+(f-p)),e.copy(i).addScaledVector(_o,a);let _=1/(x+m+d);return o=m*_,a=d*_,e.copy(n).addScaledVector(gn,o).addScaledVector(xn,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Re=class{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(we.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(we.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=we.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,we):we.fromBufferAttribute(s,o),we.applyMatrix4(t.matrixWorld),this.expandByPoint(we);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vi.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vi.copy(n.boundingBox)),vi.applyMatrix4(t.matrixWorld),this.union(vi)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,we),we.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(On),bi.subVectors(this.max,On),_n.subVectors(t.a,On),yn.subVectors(t.b,On),vn.subVectors(t.c,On),Xe.subVectors(yn,_n),qe.subVectors(vn,yn),nn.subVectors(_n,vn);let e=[0,-Xe.z,Xe.y,0,-qe.z,qe.y,0,-nn.z,nn.y,Xe.z,0,-Xe.x,qe.z,0,-qe.x,nn.z,0,-nn.x,-Xe.y,Xe.x,0,-qe.y,qe.x,0,-nn.y,nn.x,0];return!Ws(e,_n,yn,vn,bi)||(e=[1,0,0,0,1,0,0,0,1],!Ws(e,_n,yn,vn,bi))?!1:(Mi.crossVectors(Xe,qe),e=[Mi.x,Mi.y,Mi.z],Ws(e,_n,yn,vn,bi))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,we).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(we).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Oe[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Oe[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Oe[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Oe[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Oe[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Oe[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Oe[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Oe[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Oe),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Oe=[new A,new A,new A,new A,new A,new A,new A,new A],we=new A,vi=new Re,_n=new A,yn=new A,vn=new A,Xe=new A,qe=new A,nn=new A,On=new A,bi=new A,Mi=new A,sn=new A;function Ws(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){sn.fromArray(r,s);let a=i.x*Math.abs(sn.x)+i.y*Math.abs(sn.y)+i.z*Math.abs(sn.z),l=t.dot(sn),u=e.dot(sn),c=n.dot(sn);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}var Vt=new A,Si=new $,El=0,$t=class extends Ze{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:El++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Qo,this.updateRanges=[],this.gpuType=Ur,this.version=0,this._normalizationScale=t!==void 0?Fr(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Si.fromBufferAttribute(this,e),Si.applyMatrix3(t),this.setXY(e,Si.x,Si.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Vt.fromBufferAttribute(this,e),Vt.applyMatrix3(t),this.setXYZ(e,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Vt.fromBufferAttribute(this,e),Vt.applyMatrix4(t),this.setXYZ(e,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Vt.fromBufferAttribute(this,e),Vt.applyNormalMatrix(t),this.setXYZ(e,Vt.x,Vt.y,Vt.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Vt.fromBufferAttribute(this,e),Vt.transformDirection(t),this.setXYZ(e,Vt.x,Vt.y,Vt.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):gl(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):xl(t,this.array)}};var Zi=class extends $t{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var $i=class extends $t{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var tt=class extends $t{constructor(t,e,n){super(new Float32Array(t),e,n)}},Rl=new Re,Bn=new A,Xs=new A,Ge=class{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Rl.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Bn.subVectors(t,this.center);let e=Bn.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Bn,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xs.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Bn.copy(t.center).add(Xs)),this.expandByPoint(Bn.copy(t.center).sub(Xs))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Cl=0,ge=new bt,qs=new ke,bn=new A,ue=new Re,zn=new Re,Zt=new A,xt=class r extends Ze{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cl++}),this.uuid=Pn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hl(t)?$i:Zi)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new rt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ge.makeRotationFromQuaternion(t),this.applyMatrix4(ge),this}rotateX(t){return ge.makeRotationX(t),this.applyMatrix4(ge),this}rotateY(t){return ge.makeRotationY(t),this.applyMatrix4(ge),this}rotateZ(t){return ge.makeRotationZ(t),this.applyMatrix4(ge),this}translate(t,e,n){return ge.makeTranslation(t,e,n),this.applyMatrix4(ge),this}scale(t,e,n){return ge.makeScale(t,e,n),this.applyMatrix4(ge),this}lookAt(t){return qs.lookAt(t),qs.updateMatrix(),this.applyMatrix4(qs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bn).negate(),this.translate(bn.x,bn.y,bn.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new tt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Re);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];ue.setFromBufferAttribute(s),this.morphTargetsRelative?(Zt.addVectors(this.boundingBox.min,ue.min),this.boundingBox.expandByPoint(Zt),Zt.addVectors(this.boundingBox.max,ue.max),this.boundingBox.expandByPoint(Zt)):(this.boundingBox.expandByPoint(ue.min),this.boundingBox.expandByPoint(ue.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ge);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){let n=this.boundingSphere.center;if(ue.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];zn.setFromBufferAttribute(a),this.morphTargetsRelative?(Zt.addVectors(ue.min,zn.min),ue.expandByPoint(Zt),Zt.addVectors(ue.max,zn.max),ue.expandByPoint(Zt)):(ue.expandByPoint(zn.min),ue.expandByPoint(zn.max))}ue.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Zt.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Zt));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)Zt.fromBufferAttribute(a,u),l&&(bn.fromBufferAttribute(t,u),Zt.add(bn)),i=Math.max(i,n.distanceToSquared(Zt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new $t(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],u=new Uint8Array(n.count);for(let E=0;E<n.count;E++)a[E]=new A,l[E]=new A;let c=new A,h=new A,d=new A,f=new $,p=new $,m=new $,x=new A,_=new A;function v(E,R,C){u[E]=u[R]=u[C]=1,c.fromBufferAttribute(n,E),h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,C),f.fromBufferAttribute(s,E),p.fromBufferAttribute(s,R),m.fromBufferAttribute(s,C),h.sub(c),d.sub(c),p.sub(f),m.sub(f);let I=1/(p.x*m.y-m.x*p.y);isFinite(I)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(I),_.copy(d).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(I),a[E].add(x),a[R].add(x),a[C].add(x),l[E].add(_),l[R].add(_),l[C].add(_))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let E=0,R=b.length;E<R;++E){let C=b[E],I=C.start,F=C.count;for(let N=I,k=I+F;N<k;N+=3)v(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let g=new A,y=new A,M=new A,S=new A;function T(E){M.fromBufferAttribute(i,E),S.copy(M);let R=a[E];g.copy(R),g.sub(M.multiplyScalar(M.dot(R))).normalize(),y.crossVectors(S,R);let I=y.dot(l[E])<0?-1:1;o.setXYZW(E,g.x,g.y,g.z,I)}for(let E=0,R=n.count;E<R;++E)u[E]&&T(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new $t(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new A,s=new A,o=new A,a=new A,l=new A,u=new A,c=new A,h=new A;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),m=t.getX(d+1),x=t.getX(d+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,m),o.fromBufferAttribute(e,x),c.subVectors(o,s),h.subVectors(i,s),c.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,m),u.fromBufferAttribute(n,x),a.add(c),l.add(c),u.add(c),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(x,u.x,u.y,u.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),c.subVectors(o,s),h.subVectors(i,s),c.cross(h),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Zt.fromBufferAttribute(t,e),Zt.normalize(),t.setXYZ(e,Zt.x,Zt.y,Zt.z)}toNonIndexed(){function t(a,l){let u=a.array,c=a.itemSize,h=a.normalized,d=new u.constructor(l.length*c),f=0,p=0;for(let m=0,x=l.length;m<x;m++){a.isInterleavedBufferAttribute?f=l[m]*a.data.stride+a.offset:f=l[m]*c;for(let _=0;_<c;_++)d[p++]=u[f++]}return new $t(d,c,h)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],u=t(l,n);e.setAttribute(a,u)}let s=this.morphAttributes;for(let a in s){let l=[],u=s[a];for(let c=0,h=u.length;c<h;c++){let d=u[c],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let u=o[a];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(t[u]=l[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let u=n[l];t.data.attributes[l]=u.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],c=[];for(let h=0,d=u.length;h<d;h++){let f=u[h];c.push(f.toJSON(t.data))}c.length>0&&(i[l]=c,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let u in i){let c=i[u];this.setAttribute(u,c.clone(e))}let s=t.morphAttributes;for(let u in s){let c=[],h=s[u];for(let d=0,f=h.length;d<f;d++)c.push(h[d].clone(e));this.morphAttributes[u]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let u=0,c=o.length;u<c;u++){let h=o[u];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ys=new A,Pl=new A,Il=new rt,Ji=class{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Ys.subVectors(n,e).cross(Pl.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Ys),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Il.getNormalMatrix(t),i=this.coplanarPoint(Ys).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ll=0,$n=class extends Ze{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ll++}),this.uuid=Pn(),this.name="",this.type="Material",this.blending=zo,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Go,this.blendDst=Vo,this.blendEquation=ko,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=Vi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ki,this.stencilZFail=ki,this.stencilZPass=ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Bt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Bt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ot().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ji().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new $().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Be=new A,Zs=new A,Ti=new A,wi=new A,Jn=class{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Be)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Be.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Be.copy(this.origin).addScaledVector(this.direction,e),Be.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Zs.copy(t).add(e).multiplyScalar(.5),Ti.copy(e).sub(t).normalize(),wi.copy(this.origin).sub(Zs);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Ti),a=wi.dot(this.direction),l=-wi.dot(Ti),u=wi.lengthSq(),c=Math.abs(1-o*o),h,d,f,p;if(c>0)if(h=o*l-a,d=o*a-l,p=s*c,h>=0)if(d>=-p)if(d<=p){let m=1/c;h*=m,d*=m,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+u}else d=s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+u;else d=-s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+u;else d<=-p?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+u):d<=p?(h=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+u):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+u);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Zs).addScaledVector(Ti,d),f}intersectSphere(t,e){if(t.radius<0)return null;Be.subVectors(t.center,this.origin);let n=Be.dot(this.direction),i=Be.dot(Be)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l,u=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;return u>=0?(n=(t.min.x-d.x)*u,i=(t.max.x-d.x)*u):(n=(t.max.x-d.x)*u,i=(t.min.x-d.x)*u),c>=0?(s=(t.min.y-d.y)*c,o=(t.max.y-d.y)*c):(s=(t.max.y-d.y)*c,o=(t.min.y-d.y)*c),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Be)!==null}intersectTriangle(t,e,n,i,s){let o=this.origin,a=this.direction,l=a.x,u=a.y,c=a.z,h=t.x-o.x,d=t.y-o.y,f=t.z-o.z,p=e.x-o.x,m=e.y-o.y,x=e.z-o.z,_=n.x-o.x,v=n.y-o.y,b=n.z-o.z,g=Math.abs(l),y=Math.abs(u),M=Math.abs(c),S,T,E,R,C,I,F,N,k,w,L,O;if(g>=y&&g>=M?(E=l,I=h,k=p,O=_,l>=0?(S=u,T=c,R=d,C=f,F=m,N=x,w=v,L=b):(S=c,T=u,R=f,C=d,F=x,N=m,w=b,L=v)):y>=M?(E=u,I=d,k=m,O=v,u>=0?(S=c,T=l,R=f,C=h,F=x,N=p,w=b,L=_):(S=l,T=c,R=h,C=f,F=p,N=x,w=_,L=b)):(E=c,I=f,k=x,O=b,c>=0?(S=l,T=u,R=h,C=d,F=p,N=m,w=_,L=v):(S=u,T=l,R=d,C=h,F=m,N=p,w=v,L=_)),E===0)return null;let j=S/E,st=T/E,lt=1/E,Tt=R-j*I,q=C-st*I,Pt=F-j*k,ht=N-st*k,Wt=w-j*O,Le=L-st*O,Ft=Wt*ht-Le*Pt,At=Tt*Le-q*Wt,le=Pt*q-ht*Tt;if(i){if(Ft<0||At<0||le<0)return null}else if((Ft<0||At<0||le<0)&&(Ft>0||At>0||le>0))return null;let et=Ft+At+le;if(et===0)return null;let J=lt*(Ft*I+At*k+le*O);return(et>0?J<0:J>0)?null:this.at(J/et,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},an=class extends $n{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ee,this.combine=Ar,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},yo=new bt,rn=new Jn,Ai=new Ge,vo=new A,Ei=new A,Ri=new A,Ci=new A,$s=new A,Pi=new A,bo=new A,Ii=new A,pt=class extends ke{constructor(t=new xt,e=new an){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){Pi.set(0,0,0);for(let l=0,u=s.length;l<u;l++){let c=a[l],h=s[l];c!==0&&($s.fromBufferAttribute(h,t),o?Pi.addScaledVector($s,c):Pi.addScaledVector($s.sub(e),c))}e.add(Pi)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ai.copy(n.boundingSphere),Ai.applyMatrix4(s),rn.copy(t.ray).recast(t.near),!(Ai.containsPoint(rn.origin)===!1&&(rn.intersectSphere(Ai,vo)===null||rn.origin.distanceToSquared(vo)>(t.far-t.near)**2))&&(yo.copy(s).invert(),rn.copy(t.ray).applyMatrix4(yo),!(n.boundingBox!==null&&rn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,rn)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,m=d.length;p<m;p++){let x=d[p],_=o[x.materialIndex],v=Math.max(x.start,f.start),b=Math.min(a.count,Math.min(x.start+x.count,f.start+f.count));for(let g=v,y=b;g<y;g+=3){let M=a.getX(g),S=a.getX(g+1),T=a.getX(g+2);i=Li(this,_,t,n,u,c,h,M,S,T),i&&(i.faceIndex=Math.floor(g/3),i.face.materialIndex=x.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),m=Math.min(a.count,f.start+f.count);for(let x=p,_=m;x<_;x+=3){let v=a.getX(x),b=a.getX(x+1),g=a.getX(x+2);i=Li(this,o,t,n,u,c,h,v,b,g),i&&(i.faceIndex=Math.floor(x/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,m=d.length;p<m;p++){let x=d[p],_=o[x.materialIndex],v=Math.max(x.start,f.start),b=Math.min(l.count,Math.min(x.start+x.count,f.start+f.count));for(let g=v,y=b;g<y;g+=3){let M=g,S=g+1,T=g+2;i=Li(this,_,t,n,u,c,h,M,S,T),i&&(i.faceIndex=Math.floor(g/3),i.face.materialIndex=x.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),m=Math.min(l.count,f.start+f.count);for(let x=p,_=m;x<_;x+=3){let v=x,b=x+1,g=x+2;i=Li(this,o,t,n,u,c,h,v,b,g),i&&(i.faceIndex=Math.floor(x/3),e.push(i))}}}};function Dl(r,t,e,n,i,s,o,a){let l;if(t.side===ms?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===ai,a),l===null)return null;Ii.copy(a),Ii.applyMatrix4(r.matrixWorld);let u=e.ray.origin.distanceTo(Ii);return u<e.near||u>e.far?null:{distance:u,point:Ii.clone(),object:r}}function Li(r,t,e,n,i,s,o,a,l,u){r.getVertexPosition(a,Ei),r.getVertexPosition(l,Ri),r.getVertexPosition(u,Ci);let c=Dl(r,t,e,n,Ei,Ri,Ci,bo);if(c){let h=new A;Ye.getBarycoord(bo,Ei,Ri,Ci,h),i&&(c.uv=Ye.getInterpolatedAttribute(i,a,l,u,h,new $)),s&&(c.uv1=Ye.getInterpolatedAttribute(s,a,l,u,h,new $)),o&&(c.normal=Ye.getInterpolatedAttribute(o,a,l,u,h,new A),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let d={a,b:l,c:u,normal:new A,materialIndex:0};Ye.getNormal(Ei,Ri,Ci,d.normal),c.face=d,c.barycoord=h}return c}var kn=new Ae,Mo=new Ae,So=new Ae,Nl=new Ae,To=new bt,Di=new A,Js=new Ge,wo=new bt,Ks=new Jn,Kn=class extends pt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=lr,this.bindMatrix=new bt,this.bindMatrixInverse=new bt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Re),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Di),this.boundingBox.expandByPoint(Di)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ge),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Di),this.boundingSphere.expandByPoint(Di)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Js.copy(this.boundingSphere),Js.applyMatrix4(i),t.ray.intersectsSphere(Js)!==!1&&(wo.copy(i).invert(),Ks.copy(t.ray).applyMatrix4(wo),!(this.boundingBox!==null&&Ks.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Ks)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ae,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===lr?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Xo?this.bindMatrixInverse.copy(this.bindMatrix).invert():Bt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;Mo.fromBufferAttribute(i.attributes.skinIndex,t),So.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(kn.copy(e),e.set(0,0,0,0)):(kn.set(e.x,e.y,e.z,1),e.set(0,0,0)),kn.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let o=So.getComponent(s);if(o!==0){let a=Mo.getComponent(s);To.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Nl.copy(kn).applyMatrix4(To),o)}}return e.isVector4&&(e.w=kn.w),e.applyMatrix4(this.bindMatrixInverse)}};var Ki=class extends Ce{constructor(t=null,e=1,n=1,i,s,o,a,l,u=ur,c=ur,h,d){super(null,o,a,l,u,c,i,s,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wn=class extends $t{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Mn=new bt,Ao=new bt,Ni=[],Eo=new Re,Ul=new bt,Gn=new pt,Vn=new Ge,An=class extends pt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new wn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ul)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Re),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Mn),Eo.copy(t.boundingBox).applyMatrix4(Mn),this.boundingBox.union(Eo)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ge),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Mn),Vn.copy(t.boundingSphere).applyMatrix4(Mn),this.boundingSphere.union(Vn)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Gn.geometry=this.geometry,Gn.material=this.material,Gn.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vn.copy(this.boundingSphere),Vn.applyMatrix4(n),t.ray.intersectsSphere(Vn)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Mn),Ao.multiplyMatrices(n,Mn),Gn.matrixWorld=Ao,Gn.raycast(t,Ni);for(let o=0,a=Ni.length;o<a;o++){let l=Ni[o];l.instanceId=s,l.object=this,e.push(l)}Ni.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new wn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ki(new Float32Array(i*this.count),i,this.count,Jo,Ur));let s=this.morphTexture.source.data.data,o=0;for(let u=0;u<n.length;u++)o+=n[u];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;return s[l]=a,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}};var oe=class extends Ce{constructor(t,e,n,i,s,o,a,l,u){super(t,e,n,i,s,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ut=class r extends xt{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],u=[],c=[],h=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,s,0),p("z","y","x",1,-1,n,e,-t,o,s,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new tt(u,3)),this.setAttribute("normal",new tt(c,3)),this.setAttribute("uv",new tt(h,2));function p(m,x,_,v,b,g,y,M,S,T,E){let R=g/S,C=y/T,I=g/2,F=y/2,N=M/2,k=S+1,w=T+1,L=0,O=0,j=new A;for(let st=0;st<w;st++){let lt=st*C-F;for(let Tt=0;Tt<k;Tt++){let q=Tt*R-I;j[m]=q*v,j[x]=lt*b,j[_]=N,u.push(j.x,j.y,j.z),j[m]=0,j[x]=0,j[_]=M>0?1:-1,c.push(j.x,j.y,j.z),h.push(Tt/S),h.push(1-st/T),L+=1}}for(let st=0;st<T;st++)for(let lt=0;lt<S;lt++){let Tt=d+lt+k*st,q=d+lt+k*(st+1),Pt=d+(lt+1)+k*(st+1),ht=d+(lt+1)+k*st;l.push(Tt,q,ht),l.push(q,Pt,ht),O+=6}a.addGroup(f,O,E),f+=O,d+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ht=class r extends xt{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let u=this;i=Math.floor(i),s=Math.floor(s);let c=[],h=[],d=[],f=[],p=0,m=[],x=n/2,_=0;v(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(c),this.setAttribute("position",new tt(h,3)),this.setAttribute("normal",new tt(d,3)),this.setAttribute("uv",new tt(f,2));function v(){let g=new A,y=new A,M=0,S=(e-t)/n;for(let T=0;T<=s;T++){let E=[],R=T/s,C=R*(e-t)+t;for(let I=0;I<=i;I++){let F=I/i,N=F*l+a,k=Math.sin(N),w=Math.cos(N);y.x=C*k,y.y=-R*n+x,y.z=C*w,h.push(y.x,y.y,y.z),g.set(k,S,w).normalize(),d.push(g.x,g.y,g.z),f.push(F,1-R),E.push(p++)}m.push(E)}for(let T=0;T<i;T++)for(let E=0;E<s;E++){let R=m[E][T],C=m[E+1][T],I=m[E+1][T+1],F=m[E][T+1];(t>0||E!==0)&&(c.push(R,C,F),M+=3),(e>0||E!==s-1)&&(c.push(C,I,F),M+=3)}u.addGroup(_,M,0),_+=M}function b(g){let y=p,M=new $,S=new A,T=0,E=g===!0?t:e,R=g===!0?1:-1;for(let I=1;I<=i;I++)h.push(0,x*R,0),d.push(0,R,0),f.push(.5,.5),p++;let C=p;for(let I=0;I<=i;I++){let N=I/i*l+a,k=Math.cos(N),w=Math.sin(N);S.x=E*w,S.y=x*R,S.z=E*k,h.push(S.x,S.y,S.z),d.push(0,R,0),M.x=k*.5+.5,M.y=w*.5*R+.5,f.push(M.x,M.y),p++}for(let I=0;I<i;I++){let F=y+I,N=C+I;g===!0?c.push(N,N+1,F):c.push(N+1,N,F),T+=3}u.addGroup(_,T,g===!0?1:2),_+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var fe=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Bt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,o;e?o=e:o=t*n[s-1];let a=0,l=s-1,u;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),u=n[i]-o,u<0)a=i+1;else if(u>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);let c=n[i],d=n[i+1]-c,f=(o-c)/d;return(i+f)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new $:new A);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new A,i=[],s=[],o=[],a=new A,l=new bt;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new A)}s[0]=new A,o[0]=new A;let u=Number.MAX_VALUE,c=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);c<=u&&(u=c,n.set(1,0,0)),h<=u&&(u=h,n.set(0,1,0)),d<=u&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ft(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(i[f],s[f])}if(e===!0){let f=Math.acos(ft(s[0].dot(s[t]),-1,1));f/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},En=class extends fe{constructor(t=0,e=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new $){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=u-this.aY;l=d*c-f*h+this.aX,u=d*h+f*c+this.aY}return n.set(l,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ji=class extends En{constructor(t,e,n,i,s,o){super(t,e,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Or(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,u){i(o,a,u*(a-s),u*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,u,c,h){let d=(o-s)/u-(a-s)/(u+c)+(a-o)/c,f=(a-o)/c-(l-o)/(c+h)+(l-a)/h;d*=c,f*=c,i(o,a,d,f)},calc:function(s){let o=s*s,a=o*s;return r+t*s+e*o+n*a}}}var Ro=new A,Co=new A,js=new Or,Qs=new Or,tr=new Or,Qi=class extends fe{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new A){let n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let u,c;this.closed||a>0?u=i[(a-1)%s]:(Co.subVectors(i[0],i[1]).add(i[0]),u=Co);let h=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?c=i[(a+2)%s]:(Ro.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=Ro),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(u.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(c),f);m<1e-4&&(m=1),p<1e-4&&(p=m),x<1e-4&&(x=m),js.initNonuniformCatmullRom(u.x,h.x,d.x,c.x,p,m,x),Qs.initNonuniformCatmullRom(u.y,h.y,d.y,c.y,p,m,x),tr.initNonuniformCatmullRom(u.z,h.z,d.z,c.z,p,m,x)}else this.curveType==="catmullrom"&&(js.initCatmullRom(u.x,h.x,d.x,c.x,this.tension),Qs.initCatmullRom(u.y,h.y,d.y,c.y,this.tension),tr.initCatmullRom(u.z,h.z,d.z,c.z,this.tension));return n.set(js.calc(l),Qs.calc(l),tr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new A().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Po(r,t,e,n,i){let s=(n-t)*.5,o=(i-e)*.5,a=r*r,l=r*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*r+e}function Fl(r,t){let e=1-r;return e*e*t}function Ol(r,t){return 2*(1-r)*r*t}function Bl(r,t){return r*r*t}function qn(r,t,e,n){return Fl(r,t)+Ol(r,e)+Bl(r,n)}function zl(r,t){let e=1-r;return e*e*e*t}function kl(r,t){let e=1-r;return 3*e*e*r*t}function Gl(r,t){return 3*(1-r)*r*r*t}function Vl(r,t){return r*r*r*t}function Yn(r,t,e,n,i){return zl(r,t)+kl(r,e)+Gl(r,n)+Vl(r,i)}var jn=class extends fe{constructor(t=new $,e=new $,n=new $,i=new $){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new $){let n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Yn(t,i.x,s.x,o.x,a.x),Yn(t,i.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ts=class extends fe{constructor(t=new A,e=new A,n=new A,i=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new A){let n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Yn(t,i.x,s.x,o.x,a.x),Yn(t,i.y,s.y,o.y,a.y),Yn(t,i.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Qn=class extends fe{constructor(t=new $,e=new $){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new $){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new $){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},es=class extends fe{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ti=class extends fe{constructor(t=new $,e=new $,n=new $){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new $){let n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(qn(t,i.x,s.x,o.x),qn(t,i.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ns=class extends fe{constructor(t=new A,e=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new A){let n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(qn(t,i.x,s.x,o.x),qn(t,i.y,s.y,o.y),qn(t,i.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ei=class extends fe{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new $){let n=e,i=this.points,s=(i.length-1)*t,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],u=i[o],c=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(Po(a,l.x,u.x,c.x,h.x),Po(a,l.y,u.y,c.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new $().fromArray(i))}return this}},yr=Object.freeze({__proto__:null,ArcCurve:ji,CatmullRomCurve3:Qi,CubicBezierCurve:jn,CubicBezierCurve3:ts,EllipseCurve:En,LineCurve:Qn,LineCurve3:es,QuadraticBezierCurve:ti,QuadraticBezierCurve3:ns,SplineCurve:ei}),is=class extends fe{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yr[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let o=i[s]-n,a=this.curves[s],l=a.getLength(),u=l===0?0:1-o/l;return a.getPointAt(u,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let o=s[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let u=0;u<l.length;u++){let c=l[u];n&&n.equals(c)||(e.push(c),n=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new yr[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},ni=class extends is{constructor(t){super(),this.type="Path",this.currentPoint=new $,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Qn(this.currentPoint.clone(),new $(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new ti(this.currentPoint.clone(),new $(t,e),new $(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,o){let a=new jn(this.currentPoint.clone(),new $(t,e),new $(n,i),new $(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ei(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,s,o),this}absarc(t,e,n,i,s,o){return this.absellipse(t,e,n,n,i,s,o),this}ellipse(t,e,n,i,s,o,a,l){let u=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+u,e+c,n,i,s,o,a,l),this}absellipse(t,e,n,i,s,o,a,l){let u=new En(t,e,n,i,s,o,a,l);if(this.curves.length>0){let h=u.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(u);let c=u.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Pe=class extends ni{constructor(t){super(t),this.uuid=Pn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new ni().fromJSON(i))}return this}};function Hl(r,t,e=2){let n=t&&t.length,i=n?t[0]*e:r.length,s=na(r,0,i,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,u;if(n&&(s=Zl(r,t,s,e)),r.length>80*e){a=r[0],l=r[1];let c=a,h=l;for(let d=e;d<i;d+=e){let f=r[d],p=r[d+1];f<a&&(a=f),p<l&&(l=p),f>c&&(c=f),p>h&&(h=p)}u=Math.max(c-a,h-l),u=u!==0?32767/u:0}return ii(s,o,e,a,l,u,0),o}function na(r,t,e,n,i){let s;if(i===rc(r,t,e,n)>0)for(let o=t;o<e;o+=n)s=Io(o/n|0,r[o],r[o+1],s);else for(let o=e-n;o>=t;o-=n)s=Io(o/n|0,r[o],r[o+1],s);return s&&Rn(s,s.next)&&(ri(s),s=s.next),s}function ln(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(Rn(e,e.next)||Nt(e.prev,e,e.next)===0)){if(ri(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ii(r,t,e,n,i,s,o){if(!r)return;!o&&s&&Ql(r,n,i,s);let a=r;for(;r.prev!==r.next;){let l=r.prev,u=r.next;if(s?Xl(r,n,i,s):Wl(r)){t.push(l.i,r.i,u.i),ri(r),r=u.next,a=u.next;continue}if(r=u,r===a){o?o===1?(r=ql(ln(r),t),ii(r,t,e,n,i,s,2)):o===2&&Yl(r,t,e,n,i,s):ii(ln(r),t,e,n,i,s,1);break}}}function Wl(r){let t=r.prev,e=r,n=r.next;if(Nt(t,e,n)>=0)return!1;let i=t.x,s=e.x,o=n.x,a=t.y,l=e.y,u=n.y,c=Math.min(i,s,o),h=Math.min(a,l,u),d=Math.max(i,s,o),f=Math.max(a,l,u),p=n.next;for(;p!==t;){if(p.x>=c&&p.x<=d&&p.y>=h&&p.y<=f&&Xn(i,a,s,l,o,u,p.x,p.y)&&Nt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Xl(r,t,e,n){let i=r.prev,s=r,o=r.next;if(Nt(i,s,o)>=0)return!1;let a=i.x,l=s.x,u=o.x,c=i.y,h=s.y,d=o.y,f=Math.min(a,l,u),p=Math.min(c,h,d),m=Math.max(a,l,u),x=Math.max(c,h,d),_=vr(f,p,t,e,n),v=vr(m,x,t,e,n),b=r.prevZ,g=r.nextZ;for(;b&&b.z>=_&&g&&g.z<=v;){if(b.x>=f&&b.x<=m&&b.y>=p&&b.y<=x&&b!==i&&b!==o&&Xn(a,c,l,h,u,d,b.x,b.y)&&Nt(b.prev,b,b.next)>=0||(b=b.prevZ,g.x>=f&&g.x<=m&&g.y>=p&&g.y<=x&&g!==i&&g!==o&&Xn(a,c,l,h,u,d,g.x,g.y)&&Nt(g.prev,g,g.next)>=0))return!1;g=g.nextZ}for(;b&&b.z>=_;){if(b.x>=f&&b.x<=m&&b.y>=p&&b.y<=x&&b!==i&&b!==o&&Xn(a,c,l,h,u,d,b.x,b.y)&&Nt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;g&&g.z<=v;){if(g.x>=f&&g.x<=m&&g.y>=p&&g.y<=x&&g!==i&&g!==o&&Xn(a,c,l,h,u,d,g.x,g.y)&&Nt(g.prev,g,g.next)>=0)return!1;g=g.nextZ}return!0}function ql(r,t){let e=r;do{let n=e.prev,i=e.next.next;!Rn(n,i)&&sa(n,e,e.next,i)&&si(n,i)&&si(i,n)&&(t.push(n.i,e.i,i.i),ri(e),ri(e.next),e=r=i),e=e.next}while(e!==r);return ln(e)}function Yl(r,t,e,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&nc(o,a)){let l=ra(o,a);o=ln(o,o.next),l=ln(l,l.next),ii(o,t,e,n,i,s,0),ii(l,t,e,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function Zl(r,t,e,n){let i=[];for(let s=0,o=t.length;s<o;s++){let a=t[s]*n,l=s<o-1?t[s+1]*n:r.length,u=na(r,a,l,n,!1);u===u.next&&(u.steiner=!0),i.push(ec(u))}i.sort($l);for(let s=0;s<i.length;s++)e=Jl(i[s],e);return e}function $l(r,t){let e=r.x-t.x;if(e===0&&(e=r.y-t.y,e===0)){let n=(r.next.y-r.y)/(r.next.x-r.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Jl(r,t){let e=Kl(r,t);if(!e)return t;let n=ra(e,r);return ln(n,n.next),ln(e,e.next)}function Kl(r,t){let e=t,n=r.x,i=r.y,s=-1/0,o;if(Rn(r,e))return e;do{if(Rn(r,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let h=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>s&&(s=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,u=o.y,c=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&ia(i<u?n:s,i,l,u,i<u?s:n,i,e.x,e.y)){let h=Math.abs(i-e.y)/(n-e.x);si(e,r)&&(h<c||h===c&&(e.x>o.x||e.x===o.x&&jl(o,e)))&&(o=e,c=h)}e=e.next}while(e!==a);return o}function jl(r,t){return Nt(r.prev,r,t.prev)<0&&Nt(t.next,r,r.next)<0}function Ql(r,t,e,n){let i=r;do i.z===0&&(i.z=vr(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,tc(i)}function tc(r){let t,e=1;do{let n=r,i;r=null;let s=null;for(t=0;n;){t++;let o=n,a=0;for(let u=0;u<e&&(a++,o=o.nextZ,!!o);u++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=o}s.nextZ=null,e*=2}while(t>1);return r}function vr(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function ec(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function ia(r,t,e,n,i,s,o,a){return(i-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(i-o)*(n-a)}function Xn(r,t,e,n,i,s,o,a){return!(r===o&&t===a)&&ia(r,t,e,n,i,s,o,a)}function nc(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!ic(r,t)&&(si(r,t)&&si(t,r)&&sc(r,t)&&(Nt(r.prev,r,t.prev)||Nt(r,t.prev,t))||Rn(r,t)&&Nt(r.prev,r,r.next)>0&&Nt(t.prev,t,t.next)>0)}function Nt(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function Rn(r,t){return r.x===t.x&&r.y===t.y}function sa(r,t,e,n){let i=Fi(Nt(r,t,e)),s=Fi(Nt(r,t,n)),o=Fi(Nt(e,n,r)),a=Fi(Nt(e,n,t));return!!(i!==s&&o!==a||i===0&&Ui(r,e,t)||s===0&&Ui(r,n,t)||o===0&&Ui(e,r,n)||a===0&&Ui(e,t,n))}function Ui(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function Fi(r){return r>0?1:r<0?-1:0}function ic(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&sa(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function si(r,t){return Nt(r.prev,r,r.next)<0?Nt(r,t,r.next)>=0&&Nt(r,r.prev,t)>=0:Nt(r,t,r.prev)<0||Nt(r,r.next,t)<0}function sc(r,t){let e=r,n=!1,i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function ra(r,t){let e=br(r.i,r.x,r.y),n=br(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Io(r,t,e,n){let i=br(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ri(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function br(r,t,e){return{i:r,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function rc(r,t,e,n){let i=0;for(let s=t,o=e-n;s<e;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}var Mr=class{static triangulate(t,e,n=2){return Hl(t,e,n)}},on=class r{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];Lo(t),Do(n,t);let o=t.length;e.forEach(Lo);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Do(n,e[l]);let a=Mr.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Lo(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function Do(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}var Ve=class r extends xt{constructor(t=new Pe([new $(.5,.5),new $(-.5,.5),new $(-.5,-.5),new $(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let a=0,l=t.length;a<l;a++){let u=t[a];o(u)}this.setAttribute("position",new tt(i,3)),this.setAttribute("uv",new tt(s,2)),this.computeVertexNormals();function o(a){let l=[],u=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:oc,b,g=!1,y,M,S,T;if(_){b=_.getSpacedPoints(c),g=!0,d=!1;let P=_.isCatmullRomCurve3?_.closed:!1;y=_.computeFrenetFrames(c,P),M=new A,S=new A,T=new A}d||(x=0,f=0,p=0,m=0);let E=a.extractPoints(u),R=E.shape,C=E.holes;if(!on.isClockWise(R)){R=R.reverse();for(let P=0,D=C.length;P<D;P++){let U=C[P];on.isClockWise(U)&&(C[P]=U.reverse())}}function F(P){let U=10000000000000001e-36,B=P[0];for(let z=1;z<=P.length;z++){let H=z%P.length,G=P[H],W=G.x-B.x,X=G.y-B.y,nt=W*W+X*X,K=Math.max(Math.abs(G.x),Math.abs(G.y),Math.abs(B.x),Math.abs(B.y)),mt=U*K*K;if(nt<=mt){P.splice(H,1),z--;continue}B=G}}F(R),C.forEach(F);let N=C.length,k=R;for(let P=0;P<N;P++){let D=C[P];R=R.concat(D)}function w(P,D,U){return D||Dt("ExtrudeGeometry: vec does not exist"),P.clone().addScaledVector(D,U)}let L=R.length;function O(P,D,U){let B,z,H,G=P.x-D.x,W=P.y-D.y,X=U.x-P.x,nt=U.y-P.y,K=G*G+W*W,mt=G*nt-W*X;if(Math.abs(mt)>Number.EPSILON){let it=Math.sqrt(K),Lt=Math.sqrt(X*X+nt*nt),yt=D.x-W/it,Q=D.y+G/it,Yt=U.x-nt/Lt,Rt=U.y+X/Lt,vt=((Yt-yt)*nt-(Rt-Q)*X)/(G*nt-W*X);B=yt+G*vt-P.x,z=Q+W*vt-P.y;let Ot=B*B+z*z;if(Ot<=2)return new $(B,z);H=Math.sqrt(Ot/2)}else{let it=!1;G>Number.EPSILON?X>Number.EPSILON&&(it=!0):G<-Number.EPSILON?X<-Number.EPSILON&&(it=!0):Math.sign(W)===Math.sign(nt)&&(it=!0),it?(B=-W,z=G,H=Math.sqrt(K)):(B=G,z=W,H=Math.sqrt(K/2))}return new $(B/H,z/H)}let j=[];for(let P=0,D=k.length,U=D-1,B=P+1;P<D;P++,U++,B++)U===D&&(U=0),B===D&&(B=0),j[P]=O(k[P],k[U],k[B]);let st=[],lt,Tt=j.concat();for(let P=0,D=N;P<D;P++){let U=C[P];lt=[];for(let B=0,z=U.length,H=z-1,G=B+1;B<z;B++,H++,G++)H===z&&(H=0),G===z&&(G=0),lt[B]=O(U[B],U[H],U[G]);st.push(lt),Tt=Tt.concat(lt)}let q;if(x===0)q=on.triangulateShape(k,C);else{let P=[],D=[];for(let U=0;U<x;U++){let B=U/x,z=f*Math.cos(B*Math.PI/2),H=p*Math.sin(B*Math.PI/2)+m;for(let G=0,W=k.length;G<W;G++){let X=w(k[G],j[G],H);At(X.x,X.y,-z),B===0&&P.push(X)}for(let G=0,W=N;G<W;G++){let X=C[G];lt=st[G];let nt=[];for(let K=0,mt=X.length;K<mt;K++){let it=w(X[K],lt[K],H);At(it.x,it.y,-z),B===0&&nt.push(it)}B===0&&D.push(nt)}}q=on.triangulateShape(P,D)}let Pt=q.length,ht=p+m;for(let P=0;P<L;P++){let D=d?w(R[P],Tt[P],ht):R[P];g?(S.copy(y.normals[0]).multiplyScalar(D.x),M.copy(y.binormals[0]).multiplyScalar(D.y),T.copy(b[0]).add(S).add(M),At(T.x,T.y,T.z)):At(D.x,D.y,0)}for(let P=1;P<=c;P++)for(let D=0;D<L;D++){let U=d?w(R[D],Tt[D],ht):R[D];g?(S.copy(y.normals[P]).multiplyScalar(U.x),M.copy(y.binormals[P]).multiplyScalar(U.y),T.copy(b[P]).add(S).add(M),At(T.x,T.y,T.z)):At(U.x,U.y,h/c*P)}for(let P=x-1;P>=0;P--){let D=P/x,U=f*Math.cos(D*Math.PI/2),B=p*Math.sin(D*Math.PI/2)+m;for(let z=0,H=k.length;z<H;z++){let G=w(k[z],j[z],B);At(G.x,G.y,h+U)}for(let z=0,H=C.length;z<H;z++){let G=C[z];lt=st[z];for(let W=0,X=G.length;W<X;W++){let nt=w(G[W],lt[W],B);g?At(nt.x,nt.y+b[c-1].y,b[c-1].x+U):At(nt.x,nt.y,h+U)}}}Wt(),Le();function Wt(){let P=i.length/3;if(d){let D=0,U=L*D;for(let B=0;B<Pt;B++){let z=q[B];le(z[2]+U,z[1]+U,z[0]+U)}D=c+x*2,U=L*D;for(let B=0;B<Pt;B++){let z=q[B];le(z[0]+U,z[1]+U,z[2]+U)}}else{for(let D=0;D<Pt;D++){let U=q[D];le(U[2],U[1],U[0])}for(let D=0;D<Pt;D++){let U=q[D];le(U[0]+L*c,U[1]+L*c,U[2]+L*c)}}n.addGroup(P,i.length/3-P,0)}function Le(){let P=i.length/3,D=0;Ft(k,D),D+=k.length;for(let U=0,B=C.length;U<B;U++){let z=C[U];Ft(z,D),D+=z.length}n.addGroup(P,i.length/3-P,1)}function Ft(P,D){let U=P.length;for(;--U>=0;){let B=U,z=U-1;z<0&&(z=P.length-1);for(let H=0,G=c+x*2;H<G;H++){let W=L*H,X=L*(H+1),nt=D+B+W,K=D+z+W,mt=D+z+X,it=D+B+X;et(nt,K,mt,it)}}}function At(P,D,U){l.push(P),l.push(D),l.push(U)}function le(P,D,U){J(P),J(D),J(U);let B=i.length/3,z=v.generateTopUV(n,i,B-3,B-2,B-1);Y(z[0]),Y(z[1]),Y(z[2])}function et(P,D,U,B){J(P),J(D),J(B),J(D),J(U),J(B);let z=i.length/3,H=v.generateSideWallUV(n,i,z-6,z-3,z-2,z-1);Y(H[0]),Y(H[1]),Y(H[3]),Y(H[1]),Y(H[2]),Y(H[3])}function J(P){i.push(l[P*3+0]),i.push(l[P*3+1]),i.push(l[P*3+2])}function Y(P){s.push(P.x),s.push(P.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ac(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new yr[i.type]().fromJSON(i)),new r(n,t.options)}},oc={generateTopUV:function(r,t,e,n,i){let s=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],u=t[i*3],c=t[i*3+1];return[new $(s,o),new $(a,l),new $(u,c)]},generateSideWallUV:function(r,t,e,n,i,s){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],u=t[n*3],c=t[n*3+1],h=t[n*3+2],d=t[i*3],f=t[i*3+1],p=t[i*3+2],m=t[s*3],x=t[s*3+1],_=t[s*3+2];return Math.abs(a-c)<Math.abs(o-u)?[new $(o,1-l),new $(u,1-h),new $(d,1-p),new $(m,1-_)]:[new $(a,1-l),new $(c,1-h),new $(f,1-p),new $(x,1-_)]}};function ac(r,t,e){if(e.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var _e=class r extends xt{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),u=a+1,c=l+1,h=t/a,d=e/l,f=[],p=[],m=[],x=[];for(let _=0;_<c;_++){let v=_*d-o;for(let b=0;b<u;b++){let g=b*h-s;p.push(g,-v,0),m.push(0,0,1),x.push(b/a),x.push(1-_/l)}}for(let _=0;_<l;_++)for(let v=0;v<a;v++){let b=v+u*_,g=v+u*(_+1),y=v+1+u*(_+1),M=v+1+u*_;f.push(b,g,M),f.push(g,y,M)}this.setIndex(f),this.setAttribute("position",new tt(p,3)),this.setAttribute("normal",new tt(m,3)),this.setAttribute("uv",new tt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};function oa(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];if(No(i))i.isRenderTargetTexture?(Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(No(i[0])){let s=[];for(let o=0,a=i.length;o<a;o++)s[o]=i[o].clone();t[e][n]=s}else t[e][n]=i.slice();else t[e][n]=i}}return t}function ne(r){let t={};for(let e=0;e<r.length;e++){let n=oa(r[e]);for(let i in n)t[i]=n[i]}return t}function No(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}var Et=class extends $n{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ko,this.normalScale=new $(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ee,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Sn(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function Oi(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var $e=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ss=class extends $e{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fr,endingEnd:fr}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case dr:s=t,a=2*e-n;break;case pr:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case dr:o=t,l=2*n-e;break;case pr:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let u=(n-e)*.5,c=this.valueSize;this._weightPrev=u/(e-a),this._weightNext=u/(l-n),this._offsetPrev=s*c,this._offsetNext=o*c}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,u=l-a,c=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),m=p*p,x=m*p,_=-d*x+2*d*m-d*p,v=(1+d)*x+(-1.5-2*d)*m+(-.5+d)*p+1,b=(-1-f)*x+(1.5+f)*m+.5*p,g=f*x-f*m;for(let y=0;y!==a;++y)s[y]=_*o[c+y]+v*o[u+y]+b*o[l+y]+g*o[h+y];return s}},rs=class extends $e{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,u=l-a,c=(n-e)/(i-e),h=1-c;for(let d=0;d!==a;++d)s[d]=o[u+d]*h+o[l+d]*c;return s}},os=class extends $e{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},as=class extends $e{interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,u=l-a,c=this.inTangents,h=this.outTangents;if(!c||!h){let p=(n-e)/(i-e),m=1-p;for(let x=0;x!==a;++x)s[x]=o[u+x]*m+o[l+x]*p;return s}let d=a*2,f=t-1;for(let p=0;p!==a;++p){let m=o[u+p],x=o[l+p],_=f*d+p*2,v=h[_],b=h[_+1],g=t*d+p*2,y=c[g],M=c[g+1],S=cc(n,e,v,y,i);s[p]=aa(S,m,b,M,x)}return s}};function aa(r,t,e,n,i){let s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*n+r*r*r*i}function lc(r,t,e,n,i){let s=1-r;return 3*s*s*(e-t)+6*s*r*(n-e)+3*r*r*(i-n)}function cc(r,t,e,n,i){let s=(r-t)/(i-t);for(let o=0;o<8;o++){let a=aa(s,t,e,n,i)-r;if(Math.abs(a)<1e-10)break;let l=lc(s,t,e,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var de=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Sn(e,this.TimeBufferType),this.values=Sn(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Sn(t.times,Array),values:Sn(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Oi(t.settings)&&(n.settings={inTangents:Sn(t.settings.inTangents,Array),outTangents:Sn(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new os(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new rs(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ss(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new as(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Zn:e=this.InterpolantFactoryMethodDiscrete;break;case Hi:e=this.InterpolantFactoryMethodLinear;break;case Bi:e=this.InterpolantFactoryMethodSmooth;break;case hr:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Bt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zn;case this.InterpolantFactoryMethodLinear:return Hi;case this.InterpolantFactoryMethodSmooth:return Bi;case this.InterpolantFactoryMethodBezier:return hr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Oi(this.settings)&&(Uo(this.settings.inTangents,t),Uo(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Oi(this.settings)&&(Fo(this.settings.inTangents,t),Fo(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Dt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(Dt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Dt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Dt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&fl(i))for(let a=0,l=i.length;a!==l;++a){let u=i[a];if(isNaN(u)){Dt("KeyframeTrack: Value is not a valid number.",this,a,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Bi,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,u=t[a],c=t[a+1];if(u!==c&&(a!==1||u!==t[0]))if(i)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let p=0;p!==n;++p){let m=e[h+p];if(m!==e[d+p]||m!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[h+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,u=0;u!==n;++u)e[l+u]=e[a+u];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Oi(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Uo(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]+=t}function Fo(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]*=t}de.prototype.ValueTypeName="";de.prototype.TimeBufferType=Float32Array;de.prototype.ValueBufferType=Float32Array;de.prototype.DefaultInterpolation=Hi;var Je=class extends de{constructor(t,e,n){super(t,e,n)}};Je.prototype.ValueTypeName="bool";Je.prototype.ValueBufferType=Array;Je.prototype.DefaultInterpolation=Zn;Je.prototype.InterpolantFactoryMethodLinear=void 0;Je.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends de{constructor(t,e,n,i){super(t,e,n,i)}};ls.prototype.ValueTypeName="color";var cs=class extends de{constructor(t,e,n,i){super(t,e,n,i)}};cs.prototype.ValueTypeName="number";var us=class extends $e{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),u=t*a;for(let c=u+a;u!==c;u+=4)te.slerpFlat(s,0,o,u-a,o,u,l);return s}},oi=class extends de{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new us(this.times,this.values,this.getValueSize(),t)}};oi.prototype.ValueTypeName="quaternion";oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ke=class extends de{constructor(t,e,n){super(t,e,n)}};Ke.prototype.ValueTypeName="string";Ke.prototype.ValueBufferType=Array;Ke.prototype.DefaultInterpolation=Zn;Ke.prototype.InterpolantFactoryMethodLinear=void 0;Ke.prototype.InterpolantFactoryMethodSmooth=void 0;var hs=class extends de{constructor(t,e,n,i){super(t,e,n,i)}};hs.prototype.ValueTypeName="vector";var fs=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,l,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){a++,s===!1&&i.onStart!==void 0&&i.onStart(c,o,a),s=!0},this.itemEnd=function(c){o++,i.onProgress!==void 0&&i.onProgress(c,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,h){return u.push(c,h),this},this.removeHandler=function(c){let h=u.indexOf(c);return h!==-1&&u.splice(h,2),this},this.getHandler=function(c){for(let h=0,d=u.length;h<d;h+=2){let f=u[h],p=u[h+1];if(f.global&&(f.lastIndex=0),f.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},la=new fs,ds=class{constructor(t){this.manager=t!==void 0?t:la,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ds.DEFAULT_MATERIAL_NAME="__DEFAULT";var Br="\\[\\]\\.:\\/",uc=new RegExp("["+Br+"]","g"),zr="[^"+Br+"]",hc="[^"+Br.replace("\\.","")+"]",fc=/((?:WC+[\/:])*)/.source.replace("WC",zr),dc=/(WCOD+)?/.source.replace("WCOD",hc),pc=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zr),mc=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zr),gc=new RegExp("^"+fc+dc+pc+mc+"$"),xc=["material","materials","bones","map"],Sr=class{constructor(t,e,n){let i=n||It.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},It=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(uc,"")}static parseTrackName(t){let e=gc.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);xc.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===u){u=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){Dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let o=t[i];if(o===void 0){let u=e.nodeName;Dt("PropertyBinding: Trying to update property for track: "+u+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=Sr;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Bf=new Float32Array(1);var Wr=class Wr{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}};Wr.prototype.isMatrix2=!0;var Tr=Wr;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");var wc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ac=`#ifdef USE_ALPHAHASH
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
#endif`,Ec=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ic=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Lc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dc=`#ifdef USE_BATCHING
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
#endif`,Nc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Uc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Oc=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bc=`#ifdef USE_IRIDESCENCE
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
#endif`,zc=`#ifdef USE_BUMPMAP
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
#endif`,kc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Yc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Zc=`#define PI 3.141592653589793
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
} // validated`,$c=`vec3 transformedNormal = objectNormal;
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
#endif`,Jc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tu="gl_FragColor = linearToOutputTexel( gl_FragColor );",eu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nu=`#ifdef USE_ENVMAP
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
#endif`,iu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,su=`#ifdef USE_ENVMAP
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
#endif`,ru=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ou=`#ifdef USE_ENVMAP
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
#endif`,au=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,uu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hu=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,fu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,du=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mu=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,gu=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,xu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_u=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bu=`PhysicalMaterial material;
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
#endif`,Mu=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Su=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Tu=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,wu=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Au=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,Eu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ru=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Iu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Du=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Nu=`#if defined( USE_POINTS_UV )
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
#endif`,Uu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ou=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bu=`#if defined( USE_MORPHCOLORS )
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
#endif`,zu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ku=`#ifdef USE_MORPHTARGETS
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
#endif`,Gu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Yu=`#ifdef USE_NORMALMAP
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
#endif`,Zu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$u=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ju=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ku=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ju=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,th=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,eh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nh=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ih=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rh=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,oh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,ah=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lh=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ch=`float getShadowMask() {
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
}`,uh=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hh=`#ifdef USE_SKINNING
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
#endif`,fh=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dh=`#ifdef USE_SKINNING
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
#endif`,ph=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mh=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gh=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xh=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_h=`#ifdef USE_TRANSMISSION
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
#endif`,yh=`#ifdef USE_TRANSMISSION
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
#endif`,vh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sh=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Th=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wh=`uniform sampler2D t2D;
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
}`,Ah=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eh=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ch=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ph=`#include <common>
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
}`,Ih=`#if DEPTH_PACKING == 3200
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
}`,Lh=`#define DISTANCE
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
}`,Dh=`#define DISTANCE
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
}`,Nh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Uh=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fh=`uniform float scale;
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
}`,Oh=`uniform vec3 diffuse;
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
}`,Bh=`#include <common>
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
}`,zh=`uniform vec3 diffuse;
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
}`,kh=`#define LAMBERT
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
}`,Gh=`#define LAMBERT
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
}`,Vh=`#define MATCAP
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
}`,Hh=`#define MATCAP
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
}`,Wh=`#define NORMAL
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
}`,Xh=`#define NORMAL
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
}`,qh=`#define PHONG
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
}`,Yh=`#define PHONG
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
}`,Zh=`#define STANDARD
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
}`,$h=`#define STANDARD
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
}`,Jh=`#define TOON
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
}`,Kh=`#define TOON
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
}`,jh=`uniform float size;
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
}`,Qh=`uniform vec3 diffuse;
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
}`,tf=`#include <common>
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
}`,ef=`uniform vec3 color;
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
}`,nf=`uniform float rotation;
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
}`,sf=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:wc,alphahash_pars_fragment:Ac,alphamap_fragment:Ec,alphamap_pars_fragment:Rc,alphatest_fragment:Cc,alphatest_pars_fragment:Pc,aomap_fragment:Ic,aomap_pars_fragment:Lc,batching_pars_vertex:Dc,batching_vertex:Nc,begin_vertex:Uc,beginnormal_vertex:Fc,bsdfs:Oc,iridescence_fragment:Bc,bumpmap_pars_fragment:zc,clipping_planes_fragment:kc,clipping_planes_pars_fragment:Gc,clipping_planes_pars_vertex:Vc,clipping_planes_vertex:Hc,color_fragment:Wc,color_pars_fragment:Xc,color_pars_vertex:qc,color_vertex:Yc,common:Zc,defaultnormal_vertex:$c,displacementmap_pars_vertex:Jc,displacementmap_vertex:Kc,emissivemap_fragment:jc,emissivemap_pars_fragment:Qc,colorspace_fragment:tu,colorspace_pars_fragment:eu,envmap_fragment:nu,envmap_common_pars_fragment:iu,envmap_pars_fragment:su,envmap_pars_vertex:ru,envmap_physical_pars_fragment:gu,envmap_vertex:ou,fog_vertex:au,fog_pars_vertex:lu,fog_fragment:cu,fog_pars_fragment:uu,gradientmap_pars_fragment:hu,lightmap_pars_fragment:fu,lights_lambert_fragment:du,lights_lambert_pars_fragment:pu,lights_pars_begin:mu,lights_toon_fragment:xu,lights_toon_pars_fragment:_u,lights_phong_fragment:yu,lights_phong_pars_fragment:vu,lights_physical_fragment:bu,lights_physical_pars_fragment:Mu,lights_fragment_begin:Su,lights_fragment_maps:Tu,lights_fragment_end:wu,lightprobes_pars_fragment:Au,logdepthbuf_fragment:Eu,logdepthbuf_pars_fragment:Ru,logdepthbuf_pars_vertex:Cu,logdepthbuf_vertex:Pu,map_fragment:Iu,map_pars_fragment:Lu,map_particle_fragment:Du,map_particle_pars_fragment:Nu,metalnessmap_fragment:Uu,metalnessmap_pars_fragment:Fu,morphinstance_vertex:Ou,morphcolor_vertex:Bu,morphnormal_vertex:zu,morphtarget_pars_vertex:ku,morphtarget_vertex:Gu,normal_fragment_begin:Vu,normal_fragment_maps:Hu,normal_pars_fragment:Wu,normal_pars_vertex:Xu,normal_vertex:qu,normalmap_pars_fragment:Yu,clearcoat_normal_fragment_begin:Zu,clearcoat_normal_fragment_maps:$u,clearcoat_pars_fragment:Ju,iridescence_pars_fragment:Ku,opaque_fragment:ju,packing:Qu,premultiplied_alpha_fragment:th,project_vertex:eh,dithering_fragment:nh,dithering_pars_fragment:ih,roughnessmap_fragment:sh,roughnessmap_pars_fragment:rh,shadowmap_pars_fragment:oh,shadowmap_pars_vertex:ah,shadowmap_vertex:lh,shadowmask_pars_fragment:ch,skinbase_vertex:uh,skinning_pars_vertex:hh,skinning_vertex:fh,skinnormal_vertex:dh,specularmap_fragment:ph,specularmap_pars_fragment:mh,tonemapping_fragment:gh,tonemapping_pars_fragment:xh,transmission_fragment:_h,transmission_pars_fragment:yh,uv_pars_fragment:vh,uv_pars_vertex:bh,uv_vertex:Mh,worldpos_vertex:Sh,background_vert:Th,background_frag:wh,backgroundCube_vert:Ah,backgroundCube_frag:Eh,cube_vert:Rh,cube_frag:Ch,depth_vert:Ph,depth_frag:Ih,distance_vert:Lh,distance_frag:Dh,equirect_vert:Nh,equirect_frag:Uh,linedashed_vert:Fh,linedashed_frag:Oh,meshbasic_vert:Bh,meshbasic_frag:zh,meshlambert_vert:kh,meshlambert_frag:Gh,meshmatcap_vert:Vh,meshmatcap_frag:Hh,meshnormal_vert:Wh,meshnormal_frag:Xh,meshphong_vert:qh,meshphong_frag:Yh,meshphysical_vert:Zh,meshphysical_frag:$h,meshtoon_vert:Jh,meshtoon_frag:Kh,points_vert:jh,points_frag:Qh,shadow_vert:tf,shadow_frag:ef,sprite_vert:nf,sprite_frag:sf},Z={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new $(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new $(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},ca={basic:{uniforms:ne([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:ne([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new ot(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:ne([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:ne([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:ne([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new ot(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:ne([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:ne([Z.points,Z.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:ne([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:ne([Z.common,Z.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:ne([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:ne([Z.sprite,Z.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:ne([Z.common,Z.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:ne([Z.lights,Z.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};ca.physical={uniforms:ne([ca.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new $(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new $},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new $},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var rf=new rt;rf.set(-1,0,0,0,1,0,0,0,1);var mx={[Er]:"LINEAR_TONE_MAPPING",[Rr]:"REINHARD_TONE_MAPPING",[Cr]:"CINEON_TONE_MAPPING",[Pr]:"ACES_FILMIC_TONE_MAPPING",[Lr]:"AGX_TONE_MAPPING",[Dr]:"NEUTRAL_TONE_MAPPING",[Ir]:"CUSTOM_TONE_MAPPING"};var gx=new Float32Array(16),xx=new Float32Array(9),_x=new Float32Array(4);var yx={[Er]:"Linear",[Rr]:"Reinhard",[Cr]:"Cineon",[Pr]:"ACESFilmic",[Lr]:"AgX",[Dr]:"Neutral",[Ir]:"Custom"};var vx={[Oo]:"SHADOWMAP_TYPE_PCF",[Bo]:"SHADOWMAP_TYPE_VSM"};var bx={[qo]:"ENVMAP_MODE_REFRACTION"};var Mx={[Ar]:"ENVMAP_BLENDING_MULTIPLY",[Ho]:"ENVMAP_BLENDING_MIX",[Wo]:"ENVMAP_BLENDING_ADD"};var of=new rt;of.set(-1,0,0,0,1,0,0,0,1);var Sx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);function je(r,t=!1){let e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,l=new xt;l.morphTargetsRelative=a;let u=0;for(let c=0;c<r.length;++c){let h=r[c],d=0,f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(h.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==r[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,p,c),u+=p}}if(e){let c=0,h=[];for(let d=0;d<r.length;++d){let f=r[d].index;for(let p=0;p<f.count;++p)h.push(f.getX(p)+c);c+=r[d].attributes.position.count}l.setIndex(h)}for(let c in s){let h=ua(s[c]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,h)}for(let c in o){let h=o[c][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<h;++d){let f=[];for(let m=0;m<o[c].length;++m)f.push(o[c][m][d]);let p=ua(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(p)}}}return l}function ua(r){let t,e,n,i=-1,s=0;for(let u=0;u<r.length;++u){let c=r[u];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=c.gpuType),i!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*e}let o=new t(s),a=new $t(o,e,n),l=0;for(let u=0;u<r.length;++u){let c=r[u];if(c.isInterleavedBufferAttribute){let h=l/e;for(let d=0,f=c.count;d<f;d++)for(let p=0;p<e;p++){let m=c.getComponent(d,p);a.setComponent(d+h,p,m)}}else o.set(c.array,l);l+=c.count*e}return i!==void 0&&(a.gpuType=i),a}var af="summer";function xa(r){af=r}var Qe=new Map,lf=["asphalt_02","ballast","ballast_light","concrete_floor","concrete_floor_worn_001","concrete_moss","corrugated_iron","forest_floor","rusty_metal_04"],cf=["asphalt_02_nor","concrete_floor_nor","corrugated_iron_nor"];async function _a(r,t=!1){for(let e of lf)Qe.has(e)||Qe.set(e,await r(e));if(t)for(let e of cf)Qe.has(e)||Qe.set(e,await r(e))}function uf(r){let t=Qe.get(r);if(!t)throw Error("surface not loaded: "+r);return t}var ha=new Map;function Mt(r,t={}){let e=JSON.stringify([new ot(r).getHex(),t]),n=ha.get(e);return n||(n=new Et({color:r,roughness:t.rough??.8,metalness:t.metal??0,map:t.map?uf(t.map):null,side:t.side??ai}),t.map&&Qe.has(t.map+"_nor")&&(n.normalMap=Qe.get(t.map+"_nor")),t.emissive!==void 0&&(n.emissive=new ot(t.emissive),n.emissiveIntensity=t.glow??1),t.opacity!==void 0&&t.opacity<1&&(n.transparent=!0,n.opacity=t.opacity,n.depthWrite=!1),t.lamp&&(n.userData.lamp=!0),t.indoor&&(n.userData.indoor=!0),t.organic&&(n.userData.organic=!0),t.finish&&(n.userData.finish=t.finish),ha.set(e,n)),n}function ae(r,t,e,n={}){let i=document.createElement("canvas");i.width=r,i.height=t,e(i.getContext("2d"),r,t);let s=new oe(i);s.colorSpace=Ct,n.repeat&&(s.wrapS=s.wrapT=he);let o=new Et({map:s,roughness:n.rough??.7});return n.glow&&(o.emissive=new ot(16777215),o.emissiveMap=s,o.emissiveIntensity=n.glow),n.lamp&&(o.userData.lamp=!0),n.indoor&&(o.userData.indoor=!0),n.clean&&(o.userData.clean=!0),n.metal&&(o.metalness=n.metal),o}function ie(r,t,e,n){let i=kt(n.seed??97);for(let s=0;s<(n.stains??0)*18;s++){let o=i()*t,a=i()*e,l=6+i()*t*.18,u=4+i()*e*.12,c=r.createRadialGradient(o,a,0,o,a,Math.max(l,u)),h=.04+i()*.08;c.addColorStop(0,`rgba(40,34,28,${h})`),c.addColorStop(1,"rgba(40,34,28,0)"),r.fillStyle=c,r.beginPath(),r.ellipse(o,a,l,u,i()*3,0,7),r.fill()}for(let s=0;s<(n.streaks??0)*30;s++){let o=i()*t,a=e*(.2+i()*.8),l=1+i()*3,u=r.createLinearGradient(0,0,0,a);u.addColorStop(0,`rgba(30,28,24,${.1+i()*.14})`),u.addColorStop(1,"rgba(30,28,24,0)"),r.fillStyle=u,r.fillRect(o,0,l,a)}r.lineCap="round";for(let s=0;s<(n.cracks??0)*8;s++){let o=i()*t,a=i()*e,l=i()*6.28;r.strokeStyle=`rgba(25,22,20,${.25+i()*.25})`,r.lineWidth=.6+i()*.8,r.beginPath(),r.moveTo(o,a);for(let u=0;u<6+i()*14;u++)l+=(i()-.5)*1.2,o+=Math.cos(l)*(3+i()*6),a+=Math.sin(l)*(3+i()*6),r.lineTo(o,a);r.stroke()}for(let s=0;s<(n.gum??0)*60;s++){let o=i()*t,a=i()*e,l=1+i()*2.2;r.fillStyle=i()<.7?`rgba(40,38,36,${.35+i()*.3})`:`rgba(210,205,195,${.3+i()*.3})`,r.beginPath(),r.ellipse(o,a,l,l*(.7+i()*.3),i()*3,0,7),r.fill()}for(let s=0;s<(n.rust??0)*24;s++){let o=i()*t,a=i()*e,l=1+i()*4;if(r.fillStyle=`rgba(${120+i()*40|0},${60+i()*20|0},${30+i()*15|0},${.25+i()*.35})`,r.beginPath(),r.ellipse(o,a,l,l*.7,i()*3,0,7),r.fill(),i()<.5){let u=r.createLinearGradient(0,a,0,a+12+i()*30);u.addColorStop(0,"rgba(120,60,30,.25)"),u.addColorStop(1,"rgba(120,60,30,0)"),r.fillStyle=u,r.fillRect(o-1,a,2,40)}}if(n.moss){let s=r.createLinearGradient(0,e*.7,0,e);s.addColorStop(0,"rgba(60,80,40,0)"),s.addColorStop(1,`rgba(60,80,40,${.25*n.moss})`),r.fillStyle=s,r.fillRect(0,e*.7,t,e*.3);for(let o=0;o<40*n.moss;o++)r.fillStyle=`rgba(${50+i()*30|0},${80+i()*30|0},${35+i()*15|0},${.2+i()*.3})`,r.beginPath(),r.ellipse(i()*t,e*(.8+i()*.2),2+i()*6,1+i()*3,0,0,7),r.fill()}}function xs(r="#77736d"){return Xr("wa"+r,()=>ae(512,512,(t,e,n)=>{let i=Qe.get("asphalt_02")?.image;i?t.drawImage(i,0,0,e,n):(t.fillStyle="#555",t.fillRect(0,0,e,n)),t.globalCompositeOperation="multiply",t.fillStyle=r,t.fillRect(0,0,e,n),t.globalCompositeOperation="source-over";let s=kt(5);for(let o=0;o<5;o++)t.fillStyle=`rgba(${s()<.5?"25,25,25":"120,112,100"},${.07+s()*.08})`,t.fillRect(s()*e*.8,s()*n*.8,30+s()*140,20+s()*90);ie(t,e,n,{stains:1.6,cracks:2.2,gum:1,moss:.3,seed:31});for(let o=0;o<7;o++){let a=s()*e,l=s()*n,u=20+s()*60,c=t.createRadialGradient(a,l,0,a,l,u);c.addColorStop(0,`rgba(15,14,12,${.25+s()*.25})`),c.addColorStop(1,"rgba(15,14,12,0)"),t.fillStyle=c,t.fillRect(a-u,l-u,2*u,2*u)}{let o=t.createLinearGradient(e*.3,0,e*.7,0);o.addColorStop(0,"rgba(230,225,215,0)"),o.addColorStop(.5,"rgba(230,225,215,.12)"),o.addColorStop(1,"rgba(230,225,215,0)"),t.fillStyle=o,t.fillRect(0,0,e,n)}},{repeat:!0,rough:.85}),!0)}function ya(r="#6d7678"){return Xr("ps"+r,()=>ae(128,128,(t,e,n)=>{t.fillStyle=r,t.fillRect(0,0,e,n),va(t,e,n,600,.06,13),ie(t,e,n,{stains:.8,rust:1.4,streaks:.6,seed:17})},{repeat:!0,rough:.72,metal:.25}))}var fa=new Map;function Xr(r,t,e=!1){let n=fa.get(r);return n||(n=t(),e&&(n.userData.cleared=!0),fa.set(r,n)),n}function va(r,t,e,n,i,s){let o=kt(s);for(let a=0;a<n;a++)r.fillStyle=o()<.5?`rgba(0,0,0,${i*o()})`:`rgba(255,255,255,${i*o()})`,r.fillRect(o()*t,o()*e,1+o()*2,1+o()*2)}function ba(r,t=8,e={}){return Xr("sd"+r+t+e.roof,()=>ae(128,128,(n,i,s)=>{n.fillStyle=r,n.fillRect(0,0,i,s);let o=i/t;for(let l=0;l<i;l+=o){let u=e.roof?n.createLinearGradient(0,l,0,l+o):n.createLinearGradient(l,0,l+o,0);u.addColorStop(0,"rgba(255,255,255,.12)"),u.addColorStop(.5,"rgba(0,0,0,.14)"),u.addColorStop(1,"rgba(255,255,255,.12)"),n.fillStyle=u,e.roof?n.fillRect(0,l,i,o):n.fillRect(l,0,o,s)}let a=kt(r.length*7+t);for(let l=0;l<10;l++)n.fillStyle=`rgba(${e.roof?110:90},${e.roof?60:70},40,${.03+a()*.05})`,n.fillRect(a()*i,a()*s,2+a()*6,10+a()*40);va(n,i,s,600,.05,9),n.fillStyle=`rgba(255,250,240,${.05+a()*.05})`,n.fillRect(0,0,i,s);{let l=Math.floor(a()*4)*i/4;n.fillStyle=`rgba(${a()<.5?"40,30,25":"150,140,125"},${.12+a()*.1})`,n.fillRect(l,a()*s*.5,i/4,s*.5)}ie(n,i,s,{rust:1.2,streaks:.6,stains:.7,seed:r.length*5+t})},{repeat:!0,rough:.74,metal:.2}))}var da=new Map;function Jt(r="#bdbab3",t=!0){let e=r+t,n=da.get(e);if(!n){let i=kt(7);n=ae(256,256,(s,o,a)=>{s.fillStyle=r,s.fillRect(0,0,o,a);for(let l=0;l<5e3;l++){let u=i();s.fillStyle=u<.5?`rgba(0,0,0,${.03+i()*.05})`:`rgba(255,255,255,${.03+i()*.05})`,s.fillRect(i()*o,i()*a,1+i()*2,1+i()*2)}for(let l=0;l<8;l++)s.fillStyle=`rgba(80,70,60,${.03+i()*.04})`,s.beginPath(),s.ellipse(i()*o,i()*a,20+i()*50,10+i()*30,i()*3,0,7),s.fill();t&&(s.fillStyle="rgba(0,0,0,.18)",s.fillRect(0,0,o,2),s.fillRect(0,0,2,a)),ie(s,o,a,{stains:2,cracks:1.2,streaks:1.3,moss:1.2,seed:r.length*13+(t?1:0)});for(let l=0;l<60;l++)s.fillStyle=i()<.5?`rgba(225,220,210,${.25+i()*.3})`:`rgba(40,36,32,${.25+i()*.3})`,s.fillRect(i()*o,i()*a,1+i()*4,1+i()*3)},{repeat:!0,rough:.85}),da.set(e,n)}return n}function Ma(r,t){let e=r.attributes.position,n=r.attributes.normal,i=new Float32Array(e.count*2);for(let s=0;s<e.count;s++){let o=Math.abs(n.getX(s)),a=Math.abs(n.getY(s)),l=Math.abs(n.getZ(s)),u,c;a>=o&&a>=l?(u=e.getX(s),c=e.getZ(s)):o>=l?(u=e.getZ(s),c=e.getY(s)):(u=e.getX(s),c=e.getY(s)),i[s*2]=u/t,i[s*2+1]=c/t}return r.setAttribute("uv",new $t(i,2)),r}var Rx=new A(0,1,0);function kt(r){return()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296}var _s=[],qr=[],Sa=!0;function Yr(r){Sa=r}var gs=null;var pa=r=>gs?gs.ax-r:r,ma=r=>gs?gs.az-r:r;function ys(r,t,e,n,i){r=pa(r),e=pa(e),t=ma(t),n=ma(n),Sa&&_s.push({x0:Math.min(r,e),z0:Math.min(t,n),x1:Math.max(r,e),z1:Math.max(t,n),y0:i,y1:i,axis:-1})}function vs(r,t,e){if(!e.length)return;let n=je(e.map(i=>(i.userData.keepUV||(i.deleteAttribute("uv"),i.setAttribute("uv",new tt(new Float32Array(i.attributes.position.count*2),2))),i.index?i.toNonIndexed():i)),!1);n&&r.add(new pt(n,t))}var ci=(r,t,e,n,i=1,s=1,o=1,a=0,l=0,u=0)=>{let c=new bt().compose(new A(t,e,n),new te().setFromEuler(new Ee(u,a,l)),new A(i,s,o)),h=r.clone().applyMatrix4(c);return h.userData={...r.userData},h},ga=new Map;function Zr(r,t="leaf"){let e=r+t,n=ga.get(e);if(!n){let i=kt(t==="needle"?5:9);n=ae(128,128,(s,o,a)=>{s.clearRect(0,0,o,a);let l={r:(r>>16&255)/255,g:(r>>8&255)/255,b:(r&255)/255},u=c=>`rgb(${Math.min(255,l.r*255*c)|0},${Math.min(255,l.g*255*c)|0},${Math.min(255,l.b*255*c)|0})`;if(t==="needle")for(let c=0;c<9;c++){let h=16+i()*96,d=16+i()*96;for(let f=0;f<40;f++){let p=i()*6.283,m=8+i()*16;s.strokeStyle=u(.6+i()*.7),s.lineWidth=1.2+i()*.8,s.beginPath(),s.moveTo(h,d),s.lineTo(h+Math.cos(p)*m,d+Math.sin(p)*m),s.stroke()}}else for(let c=0;c<70;c++){let h=12+i()*104,d=12+i()*104,f=i()*6.283,p=5+i()*7;s.fillStyle=u(.55+i()*.8),s.beginPath(),s.ellipse(h,d,p,p*.5,f,0,7),s.fill()}},{rough:.9}),n.alphaTest=.5,n.side=ye,n.userData.organic=!0,n.map.generateMipmaps=!1,n.map.minFilter=Cn,ga.set(e,n)}return n}function Ta(r,t,e,n,i,s,o,a){let l=new _e(1,1);l.userData.keepUV=!0;let u=Math.round(8+s*a*o*7),c=n+o*.45;for(let h=0;h<u;h++){let d=t()*6.283,f=Math.acos(1-t()*1.6),p=.5+.5*Math.sqrt(t()),m=Math.sin(f)*Math.cos(d)*p,x=Math.cos(f)*p,_=Math.sin(f)*Math.sin(d)*p,v=(.35+t()*.35)*Math.min(s,a,1.6),b=x<.3?0:x<.7?1:2,g=e+m*s*.5,y=n+x*o,M=i+_*a*.5;for(let S of[0,1.5708]){let T=ci(l,g,y,M,v,v,v,t()*6.283+S,(t()-.5)*1.2,(t()-.5)*1.2),E=new A(g-e,(y-c)*1.5,M-i).normalize(),R=T.attributes.normal;for(let C=0;C<R.count;C++)R.setXYZ(C,E.x,E.y,E.z);r[Math.min(3,b+(t()<.25?1:0))].push(T)}}}function Jr(r){let t=new DataView(r),e=t.getUint32(4,!0),n=t.getFloat32(8,!0),i=t.getFloat32(12,!0);return{n:e,spacing:n,half:i,h:new Float32Array(r,16,e*e)}}function wa(r,t,e){let n=(t+r.half)/r.spacing,i=(e+r.half)/r.spacing;if(n<0||i<0||n>r.n-1.001||i>r.n-1.001)return NaN;let s=Math.floor(n),o=Math.floor(i),a=n-s,l=i-o,u=r.n,c=r.h[o*u+s],h=r.h[o*u+s+1],d=r.h[(o+1)*u+s],f=r.h[(o+1)*u+s+1];return(c*(1-a)+h*a)*(1-l)+(d*(1-a)+f*a)*l}var bs=class{constructor(t,e){this.near=t;this.far=e;De(this,"base",0);De(this,"override",null);De(this,"hole",null)}raw(t,e){let n=wa(this.near,t,e);return n!==n&&(n=wa(this.far,t,e)),n!==n&&(n=5),n}height(t,e){let n=this.raw(t,e);return this.override?this.override(t,e,n):n}};function Aa(r,t,e,n,i){let s=Math.round(2*t/e)+1,o=new Float32Array(s*s*3),a=new Float32Array(s*s*2);for(let c=0;c<s;c++)for(let h=0;h<s;h++){let d=-t+h*e,f=-t+c*e,p=c*s+h,m=r.height(d,f);n>0&&Math.abs(d)<n&&Math.abs(f)<n&&(m-=i),o[p*3]=d,o[p*3+1]=m,o[p*3+2]=f,a[p*2]=h/(s-1),a[p*2+1]=1-c/(s-1)}let l=[];for(let c=0;c<s-1;c++)for(let h=0;h<s-1;h++){let d=c*s+h,f=d+1,p=d+s,m=p+1;if(r.hole){let x=-t+(h+.5)*e,_=-t+(c+.5)*e,v=e*.5;if(r.hole(x-v,_-v)||r.hole(x+v,_-v)||r.hole(x-v,_+v)||r.hole(x+v,_+v)||r.hole(x,_))continue}l.push(d,p,f,f,p,m)}let u=new xt;return u.setAttribute("position",new $t(o,3)),u.setAttribute("uv",new $t(a,2)),u.setIndex(l),u.computeVertexNormals(),u}function ui(r,t){let e=Math.sin(r*127.1+t*311.7)*43758.5453;return e-Math.floor(e)}function hf(r,t){let e=Math.floor(r),n=Math.floor(t),i=r-e,s=t-n;i=i*i*(3-2*i),s=s*s*(3-2*s);let o=ui(e,n),a=ui(e+1,n),l=ui(e,n+1),u=ui(e+1,n+1);return o+(a-o)*i+(l-o)*s+(o-a-l+u)*i*s}var ff=r=>(r/=255,r<=.04045?r/12.92:Math.pow((r+.055)/1.055,2.4)),$r=r=>(r=Math.max(0,Math.min(1,r)),255*(r<=.0031308?r*12.92:1.055*Math.pow(r,1/2.4)-.055));function Kr(r,t,e){let n=r.width,i=r.height,s=document.createElement("canvas");s.width=n,s.height=i;let o=s.getContext("2d");o.drawImage(r,0,0);let a=o.getImageData(0,0,n,i),l=a.data,u=new Float32Array(256);for(let c=0;c<256;c++)u[c]=ff(c);for(let c=0;c<i;c++)for(let h=0;h<n;h++){let d=(c*n+h)*4,f=u[l[d]],p=u[l[d+1]],m=u[l[d+2]],x=.2126*f+.7152*p+.0722*m;f=(x+(f-x)*.8)*.9+.012,p=(x+(p-x)*.8)*.9+.013,m=(x+(m-x)*.8)*.9+.013;let _=.2126*f+.7152*p+.0722*m;if(_>.1){let v=(.1+(_-.1)*.35)/_;f*=v,p*=v,m*=v}l[d]=$r(f),l[d+1]=$r(p),l[d+2]=$r(m),l[d+3]=255}return o.putImageData(a,0,0),s}function Ea(r,t){let e=new oe(r);e.colorSpace=Ct,e.anisotropy=8,e.name=t;let n=new Et({map:e,roughness:.95,metalness:0});return n.userData.canopy=t==="photo_far",n.onBeforeCompile=i=>{i.uniforms.canSun={value:new $(-.709,.497)},i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vCanW;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vCanW=(modelMatrix*vec4(transformed,1.)).xyz;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vCanW;uniform vec2 canSun;
      float vhash(ivec2 p){
        uint h=uint(p.x)*1597334677u^uint(p.y)*3812015801u;
        h^=h>>16;h*=2246822519u;h^=h>>13;
        return float(h&65535u)/65535.;
      }
      float vnoise(vec2 x){
        vec2 i=floor(x),f=x-i;f=f*f*(3.-2.*f);ivec2 k=ivec2(i);
        float a=vhash(k),b=vhash(k+ivec2(1,0)),c=vhash(k+ivec2(0,1)),d=vhash(k+ivec2(1,1));
        return a+(b-a)*f.x+(c-a)*f.y+(a-b-c+d)*f.x*f.y;
      }`).replace("#include <map_fragment>",`#include <map_fragment>
      {
        vec3 c=diffuseColor.rgb;
        float wg=clamp((c.g-max(c.r,c.b))/(c.g+1e-4)*3.,0.,1.)*clamp((.25-dot(c,vec3(.2126,.7152,.0722)))/.1,0.,1.);
        float footM=length(vViewPosition)*.00055;   // ~ the start view (31 deg, 1000 px)
        float amp=wg*clamp(1.-(footM-1.2)/2.5,0.,1.);
        float g2=(1.-wg)*clamp(1.-(footM-.04)/.5,0.,1.);
        if(g2>0.){   // yards, lots, verges: patches and a fine grit (as render.cpp)
          vec2 p=vCanW.xz;
          float m=vnoise(p*.35+vec2(3,9))*.6+vnoise(p*1.1)*.4;
          float fine=vnoise(p*7.)*.55+vnoise(p*19.+vec2(5,0))*.45;
          float fa=clamp(1.-(footM-.02)/.12,0.,1.);
          diffuseColor.rgb*=1.+((m-.5)*.45+(fine-.5)*.55*fa)*g2;
        }
        if(amp>0.){
          vec2 p=vCanW.xz;
          float n0=vnoise(p*.22);
          float n=.65*n0+.35*vnoise(p*.09+vec2(17,5));
          float lit=vnoise((p+canSun*1.6)*.22)-n0;
          float t=smoothstep(.2,.8,n);
          diffuseColor.rgb*=1.+(max(.15,.4+1.2*t+lit*.9)-1.)*amp;
        }
      }`)},n.customProgramCacheKey=()=>"canopy",n}function Ra(r,t,e,n=1){let i=new Ut,s=new pt(Aa(r,5e3,25*n,630,4),Ea(e,"photo_far"));s.receiveShadow=!0,i.add(s);let o=new pt(Aa(r,640,2.5*n,0,0),Ea(t,"photo_near"));return o.receiveShadow=!0,i.add(o),i}var me=class r{constructor(t){De(this,"pts");De(this,"cum");De(this,"len");let e=[];for(let n of t)(!e.length||Math.hypot(n[0]-e[e.length-1][0],n[1]-e[e.length-1][1])>.05)&&e.push([n[0],n[1]]);this.pts=e,this.cum=[0];for(let n=1;n<e.length;n++)this.cum.push(this.cum[n-1]+Math.hypot(e[n][0]-e[n-1][0],e[n][1]-e[n-1][1]));this.len=this.cum[this.cum.length-1]}at(t){let e=this.cum,n=this.pts,i=1;if(t<=0)i=1;else if(t>=this.len)i=n.length-1;else{let h=1,d=e.length-1;for(;h<d;){let f=h+d>>1;e[f]<t?h=f+1:d=f}i=h}let s=n[i-1],o=n[i],a=e[i]-e[i-1]||1e-6,l=(t-e[i-1])/a,u=(o[0]-s[0])/a,c=(o[1]-s[1])/a;return{x:s[0]+(o[0]-s[0])*l,z:s[1]+(o[1]-s[1])*l,dx:u,dz:c}}dir(t,e=3){let n=this.at(t-e),i=this.at(t+e),s=Math.hypot(i.x-n.x,i.z-n.z)||1;return{dx:(i.x-n.x)/s,dz:(i.z-n.z)/s}}smooth(t=2,e=3){let n=[],i=Math.max(2,Math.ceil(this.len/t));for(let s=0;s<=i;s++){let o=this.at(this.len*s/i);n.push([o.x,o.z])}for(let s=0;s<e;s++){let o=[n[0]];for(let a=1;a<n.length-1;a++)o.push([(n[a-1][0]+2*n[a][0]+n[a+1][0])/4,(n[a-1][1]+2*n[a][1]+n[a+1][1])/4]);o.push(n[n.length-1]),n=o}return new r(n)}offset(t,e=1){let n=[],i=Math.max(2,Math.ceil(this.len/e));for(let s=0;s<=i;s++){let o=this.len*s/i,a=this.at(o),l=this.dir(o,Math.min(2,e*2)),u=typeof t=="number"?t:t(o);n.push([a.x+l.dz*u,a.z-l.dx*u])}return new r(n)}slice(t,e,n=1){let i=[],s=Math.max(1,Math.ceil(Math.abs(e-t)/n));for(let o=0;o<=s;o++){let a=this.at(t+(e-t)*o/s);i.push([a.x,a.z])}return new r(i)}reversed(){return new r([...this.pts].reverse())}project(t,e){let n=1e18,i=0,s=0;for(let o=1;o<this.pts.length;o++){let a=this.pts[o-1],l=this.pts[o],u=l[0]-a[0],c=l[1]-a[1],h=u*u+c*c||1e-9,d=((t-a[0])*u+(e-a[1])*c)/h;d=Math.max(0,Math.min(1,d));let f=a[0]+u*d,p=a[1]+c*d,m=(t-f)**2+(e-p)**2;if(m<n){n=m,i=this.cum[o-1]+Math.sqrt(h)*d;let x=Math.sqrt(h);s=((t-a[0])*c-(e-a[1])*u)/x*-1}}return{s:i,lat:-s,dist:Math.sqrt(n)}}};function wt(r,t,e,n={}){let i=n.step??2,s=n.tile??2,o=n.s0??0,a=n.s1??r.len,l=Math.max(1,Math.ceil((a-o)/i)),u=t.length,c=n.closed?[...t,t[0]]:t,h=c.length,d=[0];for(let _=1;_<h;_++)d.push(d[_-1]+Math.hypot(c[_][0]-c[_-1][0],c[_][1]-c[_-1][1]));let f=[],p=[],m=[];for(let _=0;_<=l;_++){let v=o+(a-o)*_/l,b=r.at(v),g=r.dir(v,Math.min(3,i)),y=e(v),M=n.lateral?n.lateral(v):0;for(let S=0;S<h;S++){let T=c[S][0]+M;f.push(b.x+g.dz*T,y+c[S][1],b.z-g.dx*T),p.push(v/s,d[S]/s)}}for(let _=0;_<l;_++)for(let v=0;v<h-1;v++){let b=_*h+v,g=b+1,y=b+h,M=y+1;m.push(b,g,y,g,M,y)}let x=new xt;return x.setAttribute("position",new tt(f,3)),x.setAttribute("uv",new tt(p,2)),x.setIndex(m),x.computeVertexNormals(),x}function ve(r,t,e=0,n=r.len,i){let s=[];for(let o=e;o<=n;o+=t){let a=o+(i?i():0),l=r.at(a),u=r.dir(a,1.5);s.push({s:a,x:l.x,z:l.z,dx:u.dx,dz:u.dz})}return s}function In(r,t){let e=[];for(let n of t){let i=n.startsWith("-"),s=r.rails.find(a=>a.id===Number(i?n.slice(1):n));if(!s)throw Error("no way "+n);let o=i?[...s.g].reverse():s.g;for(let a of o)(!e.length||Math.hypot(a[0]-e[e.length-1][0],a[1]-e[e.length-1][1])>.3)&&e.push(a)}return new me(e)}function Ca(r){let t=In(r,["1414342138","645982034","1565065314","638655475","638655473","137964516","171225090","143819527"]).smooth(2,4),e=In(r,["-211148725","-1565099677","-645982052","-638655476","-638655472","-28728110","-171225087","-171225089"]).smooth(2,4),n=In(r,["746751547","1433501319","249149387","496678289","137958727","1410539132","1410539131"]).smooth(2,4),i=In(r,["-171216007","-1433501320","-1565444286","-645982045","-496678290","-181579928","-1410539134","-1410539133"]).smooth(2,4),s=In(r,["-665043832","-495005748","-171491644","-495005745","171491638"]).smooth(2,4),o=In(r,["184693566","171491642","495005747","171491643","495005746","171491641"]).smooth(2,4),a=r.water.filter(_=>_.role==="outer"),l=_=>{let v=[];for(let b of a){let g=b.g.filter(y=>y[0]>-400&&y[0]<1200&&Math.abs(y[1])<600);g.length>v.length&&_(g)&&(v=g)}return v},u=a.map(_=>_.g.filter(v=>v[0]>-400&&v[0]<1e3&&Math.abs(v[1])<600)).filter(_=>_.length>10),c=_=>{let v=_[0];for(let b of _)Math.abs(b[0])<Math.abs(v[0])&&(v=b);return v[1]};u.sort((_,v)=>c(_)-c(v));let h=_=>_[0][0]<_[_.length-1][0]?_:[..._].reverse(),d=new me(h(u[0])).smooth(2,2),f=new me(h(u[u.length-1])).smooth(2,2),p=r.platforms.filter(_=>!_.tunnel&&(_.ref==="1;2"||_.ref==="3;4")).map(_=>_.g),m=r.roads.find(_=>_.id===254325088),x=new me(m?[...m.g].sort((_,v)=>_[0]-v[0]):[[-60,-50],[120,4]]).smooth(2,3);return{chuoN:t,chuoS:e,sobuA:n,sobuB:i,maruA:s,maruB:o,riverN:d,riverS:f,platforms:p,sotobori:x}}var Gt=1.2,jr=11.1,Kt=jr+1.1,zt=18.9,St={x0:-11.5,x1:10.6,z0:-46,z1:50},Pa={x:10.55,z:-8,y:zt+1.55,yaw:.49,pitch:-.13,fov:50};function Ms(r,t){let e=(Math.imul(r,1597334677)^Math.imul(t,3812015801))>>>0;return e^=e>>>16,e=Math.imul(e,2246822519)>>>0,e^=e>>>13,(e&65535)/65535}function hi(r,t){let e=Math.floor(r),n=Math.floor(t),i=r-e,s=t-n;i=i*i*(3-2*i),s=s*s*(3-2*s);let o=Ms(e,n),a=Ms(e+1,n),l=Ms(e,n+1),u=Ms(e+1,n+1);return o+(a-o)*i+(l-o)*s+(o-a-l+u)*i*s}var Ln=(r,t)=>hi(r,t)*.55+hi(r*2.1+7,t*2.1+3)*.3+hi(r*4.3+1,t*4.3+11)*.15,se=r=>jr-6e-4*Math.max(0,r-60),Dn=r=>{let t=se(Math.min(r,60));if(r<60)return t;if(r<190){let e=(r-60)/130;return t+4.4*e*e*(3-2*e)}return t+4.4+Math.min(3.5,(r-190)*.0075)},ct=6.3,Nn=28,qt=6.2,tn=86;function Na(r,t){let e=(s,o,a)=>{let l=Math.ceil(s.len/2)+1,u=new Float32Array(l);for(let h=0;h<l;h++){let d=h*2,f=s.at(d),p=s.dir(d),m=0;for(let x of[7,9,11])m+=t.raw(f.x+p.dz*x*o,f.z-p.dx*x*o);u[h]=a(f.x,Math.max(Gt+2.2,Math.min(16,m/3)),f.z)}let c=new Float32Array(l);for(let h=0;h<l;h++){let d=0,f=0;for(let p=-4;p<=4;p++){let m=h+p;m>=0&&m<l&&(d+=u[m],f++)}c[h]=d/f}return h=>{let d=Math.max(0,Math.min(l-1.001,h/2)),f=Math.floor(d);return c[f]+(c[f+1]-c[f])*(d-f)}},n=e(r.riverN,1,(s,o)=>s<74&&s>10?4.6:o),i=e(r.riverS,-1,(s,o)=>s<205?se(s)-.6:s<285?Math.max(o,9.6):o);return{north:n,south:i}}function Ua(r){return(t,e)=>{if(t<-120||t>700)return!1;let n=r.riverN.project(t,e),i=r.riverS.project(t,e);return n.lat<1.2&&i.lat>-1.2&&n.dist<120&&i.dist<120}}function Ia(r,t,e){return ae(512,512,(n,i,s)=>{let o=kt(t);n.fillStyle=r,n.fillRect(0,0,i,s);for(let a=0;a<9e3;a++){let l=o();n.fillStyle=l<.5?`rgba(0,0,0,${.04+o()*.06})`:`rgba(255,255,255,${.03+o()*.05})`,n.fillRect(o()*i,o()*s,1+o()*2.5,1+o()*2.5)}if(e){let a=s/8,l=i/5;for(let u=0;u<8;u++)for(let c=-1;c<6;c++){let h=u%2*l/2,d=o();n.fillStyle=`rgba(${d<.5?"30,28,25":"235,230,220"},${.05+o()*.08})`,n.fillRect(c*l+h+2,u*a+2,l-4,a-4),n.fillStyle="rgba(20,18,16,.45)",n.fillRect(c*l+h,u*a,l,2.5),n.fillRect(c*l+h,u*a,2.5,a)}}else{for(let a=0;a<s;a+=s/8)n.fillStyle="rgba(25,22,20,.25)",n.fillRect(0,a,i,2);for(let a=0;a<40;a++)n.fillStyle="rgba(30,28,26,.5)",n.beginPath(),n.arc(o()*i,Math.floor(o()*8)*s/8+s/16,2.5,0,7),n.fill()}ie(n,i,s,{stains:3,streaks:3.5,cracks:1.5,moss:1.5,rust:.6,seed:t+5});for(let a=0;a<70;a++){let l=o()*i,u=s*(.2+o()*.9),c=n.createLinearGradient(0,0,0,u);c.addColorStop(0,`rgba(18,18,16,${.18+o()*.25})`),c.addColorStop(1,"rgba(18,18,16,0)"),n.fillStyle=c,n.fillRect(l,0,2+o()*7,u)}},{repeat:!0,rough:.92})}var La=new Map;function df(r,t=3){let e=r+":"+t,n=La.get(e);if(n)return n;let i={r:(r>>16&255)/255,g:(r>>8&255)/255,b:(r&255)/255};return n=ae(256,256,(s,o,a)=>{let l=kt(t);s.clearRect(0,0,o,a);let u=(c,h=0)=>`rgb(${Math.min(255,i.r*255*c+h*10)|0},${Math.min(255,i.g*255*c+h*6)|0},${Math.min(255,i.b*255*c)|0})`;s.strokeStyle="rgba(70,60,40,.9)",s.lineWidth=1.4;for(let c=0;c<10;c++){s.beginPath();let h=l()*o,d=l()*a;s.moveTo(h,d);for(let f=0;f<5;f++)h+=(l()-.5)*60,d+=(l()-.5)*60,s.lineTo(h,d);s.stroke()}for(let c=0;c<46;c++){let h=22+l()*(o-44),d=22+l()*(a-44),f=10+l()*15,p=l()*6.283,m=.55+l()*.75,x=l()<.15?1:0;s.save(),s.translate(h,d),s.rotate(p),s.scale(1,.55+l()*.45),s.fillStyle=u(m,x),s.beginPath(),s.moveTo(0,f*.9),s.bezierCurveTo(-f*1.1,f*.3,-f*1,-f*.6,-f*.35,-f*.55),s.bezierCurveTo(-f*.2,-f*1.05,f*.2,-f*1.05,f*.35,-f*.55),s.bezierCurveTo(f*1,-f*.6,f*1.1,f*.3,0,f*.9),s.fill(),s.strokeStyle=`rgba(255,255,220,${.12+l()*.12})`,s.lineWidth=1,s.beginPath(),s.moveTo(0,f*.8),s.lineTo(0,-f*.6),s.stroke(),s.restore()}},{rough:.8}),n.alphaTest=.5,n.side=ye,n.userData.organic=!0,n.map.generateMipmaps=!1,n.map.minFilter=Cn,La.set(e,n),n}var Qr=new _e(1,1);function Ss(r,t,e,n,i){let s=kt(i.seed),o=i.density??2.6,a=i.scale??1,l=new bt,u=new te,c=new Ee,h=new A,d=new A;for(let f=e;f<n;f+=.45){let p=t(f,0),m=p.h,x=Math.max(1,Math.round(m*o/2.2));for(let _=0;_<x;_++){let v=Math.min(1.08,(_+s())/x*1.08),b=v*m,g=Ln(f*.07+i.seed,b*.12)*.75+Ln(f*.3,b*.3)*.25,y=i.cover-(v<.15?(.15-v)*2.5:0);if(g>y)continue;let M=.12+1*Math.pow(Math.max(0,(y-g)/Math.max(.05,y)),.7)*(.6+.8*Ln(f*.15+3,b*.2+9)),S=t(f+(s()-.5)*.4,v),T=M>.55?3:M>.3?2:1;for(let E=0;E<T;E++){let R=M*(E+.4+s()*.6)/T,C=(.55+s()*.65)*a*(E===T-1?1.15:.9);h.copy(S.p).addScaledVector(S.n,R),h.y+=(s()-.5)*.3;let I=Math.atan2(S.n.x,S.n.z)+(s()-.5)*1.4;c.set(-(.2+s()*.9),I,(s()-.5)*3,"YXZ"),u.setFromEuler(c),d.set(C,C,C),l.compose(h,u,d);let F=Qr.clone().applyMatrix4(l),N=new A().copy(S.n).multiplyScalar(.8).add(new A(s()-.5,.55+s()*.3,s()-.5).multiplyScalar(.6)).normalize(),k=F.attributes.normal;for(let L=0;L<k.count;L++)k.setXYZ(L,N.x,N.y,N.z);F.userData.keepUV=!0;let w=E<T-1?0:s()<.12?3:v>.6||s()<.45?2:1;r[w].push(F)}if(i.curtains&&_===x-1&&Ln(f*.045+i.seed*3,1.7)>1-i.curtains){let E=Math.min(m*.7,2.5+Ln(f*.13,4.1)*6);for(let R=0;R<E;R+=.32){let C=t(f+(s()-.5)*.8,1-R/m),I=.25+.75*Math.sin(Math.PI*Math.min(1,R/E))*(.6+.6*Ln(f*.3,R*.2));for(let F=0;F<3;F++){h.copy(C.p).addScaledVector(C.n,I*(.5+s()*.7)),h.y+=(s()-.5)*.25,c.set(-(.1+s()*.6),Math.atan2(C.n.x,C.n.z)+(s()-.5)*1.6,(s()-.5)*3,"YXZ"),u.setFromEuler(c),d.setScalar((.6+s()*.5)*a),l.compose(h,u,d);let N=Qr.clone().applyMatrix4(l);N.userData.keepUV=!0;let k=new A(C.n.x,.5+s()*.4,C.n.z).normalize(),w=N.attributes.normal;for(let L=0;L<w.count;L++)w.setXYZ(L,k.x,k.y,k.z);r[s()<.25?3:s()<.8?2:1].push(N)}}}if(i.drape&&v>.92&&s()<i.drape)for(let E=0;E<3;E++){let R=t(f+(s()-.5)*.6,1-E*.07-s()*.05);h.copy(R.p).addScaledVector(R.n,.25+s()*.2),c.set(-.1,Math.atan2(R.n.x,R.n.z)+(s()-.5),(s()-.5)*2,"YXZ"),u.setFromEuler(c),d.setScalar(.6+s()*.4),l.compose(h,u,d);let C=Qr.clone().applyMatrix4(l);C.userData.keepUV=!0;let I=C.attributes.normal;for(let F=0;F<I.count;F++)I.setXYZ(F,R.n.x,.3,R.n.z);r[1].push(C)}}}}function Ie(r,t,e,n=1500){for(let i=0;i<e.length;i+=n){let s=je(e.slice(i,i+n).map(o=>o.index?o.toNonIndexed():o),!1);if(s){let o=new pt(s,t);o.castShadow=!0,o.receiveShadow=!0,r.add(o)}}}function Da(r,t,e,n,i,s,o,a){let l=[],u=[],c=[],d=Math.ceil((i-n)/1.5);for(let g=0;g<=d;g++){let y=n+(i-n)*g/d,M=r.at(y),S=r.dir(y,2),T=S.dz*t,E=-S.dx*t,R=e(y);for(let C=0;C<=7;C++){let I=C/7,F=Gt-1.5+(R-(Gt-1.5))*I,N=s*Math.pow(I,1.3);l.push(M.x+T*N,F,M.z+E*N),u.push(y/4,F/4)}}let f=8;for(let g=0;g<d;g++)for(let y=0;y<7;y++){let M=g*f+y,S=M+1,T=M+f,E=T+1;t>0?c.push(M,T,S,S,T,E):c.push(M,S,T,S,E,T)}let p=new xt;p.setAttribute("position",new tt(l,3)),p.setAttribute("uv",new tt(u,2)),p.setIndex(c),p.computeVertexNormals();let m=new Ut;m.add(new pt(p,o));let x=[],_=[],v=[];for(let g=0;g<=d;g++){let y=n+(i-n)*g/d,M=r.at(y),S=r.dir(y,2),T=S.dz*t,E=-S.dx*t,R=e(y);for(let C of[s-.05,s+.45,s+3])x.push(M.x+T*C,R+(C<s+.4?.05:0),M.z+E*C),_.push(y/2,C/2)}for(let g=0;g<d;g++)for(let y=0;y<2;y++){let M=g*3+y,S=M+1,T=M+3,E=T+1;t>0?v.push(M,T,S,S,T,E):v.push(M,S,T,S,E,T)}let b=new xt;return b.setAttribute("position",new tt(x,3)),b.setAttribute("uv",new tt(_,2)),b.setIndex(v),b.computeVertexNormals(),m.add(new pt(b,a)),m}function to(r,t,e,n){return(i,s)=>{let o=r.at(i),a=r.dir(i,2),l=a.dz*t,u=-a.dx*t,c=e(i),h=Gt-.2,d=h+(c-h)*Math.min(1,s),f=n*Math.pow(Math.min(1,(d-(Gt-1.5))/(c-(Gt-1.5))),1.3);return{p:new A(o.x+l*f,d,o.z+u*f),n:new A(-l,0,-u),h:c-h}}}var pf=()=>{let r=new Et({color:2304539,roughness:.04,metalness:0});return r.userData.water=!0,r.name="water",r};function mf(r){let t=r.riverN,e=r.riverS,n=[],i=[],s=[],o=Math.ceil(t.len/2);for(let u=0;u<=o;u++){let c=t.at(t.len*u/o),h=e.project(c.x,c.z),d=e.at(h.s);for(let[f,p]of[[c,0],[d,1]]){let m=(c.x+d.x)/2,x=(c.z+d.z)/2,_=f.x-m,v=f.z-x,b=Math.hypot(_,v)||1;n.push(f.x+_/b*.6,Gt,f.z+v/b*.6),i.push(f.x/8,f.z/8)}}for(let u=0;u<o;u++){let c=u*2,h=c+1,d=c+2,f=c+3;s.push(c,h,d,h,f,d)}let a=new xt;return a.setAttribute("position",new tt(n,3)),a.setAttribute("uv",new tt(i,2)),a.setIndex(s),a.computeVertexNormals(),a.attributes.normal.getY(0)<0&&(a.setIndex(s.map((u,c)=>s[c-c%3+[0,2,1][c%3]])),a.computeVertexNormals()),a}function Fa(r,t){let e=new Ut;e.add(new pt(mf(r),pf()));let n=Ia("#8d8a82",11,!0),i=Ia("#7f7c75",23,!1),s=Jt("#8f8b83",!1),o=r.riverN.project(-110,-45).s,a=r.riverN.project(680,300).s,l=r.riverS.project(-110,-30).s,u=r.riverS.project(680,320).s;e.add(Da(r.riverN,1,t.north,o,a,.9,n,s)),e.add(Da(r.riverS,-1,t.south,l,u,1.6,i,s));{let p=to(r.riverS,-1,t.south,1.6),m=[];for(let x=r.riverS.project(-30,0).s;x<r.riverS.project(215,100).s;x+=5.5){let _=p(x,0),v=p(x,.86),b=_.p.clone().add(v.p).multiplyScalar(.5).addScaledVector(_.n,.12),g=_.p.distanceTo(v.p),y=new ut(1.1,g,.45),M=v.p.clone().sub(_.p).normalize(),S=new te().setFromRotationMatrix(new bt().makeBasis(new A().crossVectors(M,_.n).normalize(),M,_.n));y.applyQuaternion(S),y.translate(b.x,b.y,b.z);let T=y.attributes.position,E=y.attributes.uv;for(let R=0;R<T.count;R++)E.setXY(R,(T.getX(R)+T.getZ(R))/4,T.getY(R)/4);m.push(y.toNonIndexed())}Ie(e,i,m)}let c=[3823137,5601834,8825404,11580492],h=[[],[],[],[]],d=to(r.riverS,-1,t.south,1.6),f=to(r.riverN,1,t.north,.9);return Ss(h,d,r.riverS.project(-40,0).s,r.riverS.project(300,170).s,{cover:.76,seed:5,drape:.6,density:2.6,curtains:.45}),Ss(h,d,r.riverS.project(300,170).s,r.riverS.project(560,320).s,{cover:.42,seed:6,density:1.6}),Ss(h,f,r.riverN.project(-30,-25).s,r.riverN.project(80,15).s,{cover:.55,seed:7,drape:.3}),Ss(h,f,r.riverN.project(80,15).s,r.riverN.project(560,290).s,{cover:.38,seed:8,density:1.8}),console.log("ivy cards",h.map(p=>p.length).join(" ")),h.forEach((p,m)=>Ie(e,df(c[m],3+m),p)),e.traverse(p=>{p instanceof pt&&(p.receiveShadow=!0,p.castShadow=!0)}),e}var _t=(r,t)=>{let e=0,n=r.len;for(let i=0;i<40;i++){let s=(e+n)/2;r.at(s).x<t?e=s:n=s}return(e+n)/2},V=(r,t,e)=>{e.attributes.uv||e.setAttribute("uv",new tt(new Float32Array(e.attributes.position.count*2),2));let n=r.get(t);n||(n=[],r.set(t,n)),n.push(e)},gt=(r,t,e,n,i,s,o=0,a=0,l=0)=>{let u=new ut(r,t,e);return u.rotateZ(l),u.rotateX(a),u.rotateY(o),u.translate(n,i,s),u},re=(r,t,e,n=4)=>{let i=new A().subVectors(t,r),s=new Ht(e,e,i.length(),n,1,!0);return s.applyQuaternion(new te().setFromUnitVectors(new A(0,1,0),i.clone().normalize())),s.translate((r.x+t.x)/2,(r.y+t.y)/2,(r.z+t.z)/2),s},be=(r,t)=>Math.atan2(r,t),gf=()=>({ballast:Mt(7300184,{map:"ballast_light",rough:.95}),ballastDark:Mt(4866619,{map:"ballast",rough:.95}),sleeper:Jt("#6d6760",!1),rail:Mt(6109736,{rough:.8,metal:.3}),head:Mt(12105392,{rough:.25,metal:.9}),steel:ya("#7c8480"),galv:Mt(9344147,{rough:.5,metal:.6}),wire:Mt(2762274,{rough:.5,metal:.6}),copper:Mt(5982776,{rough:.45,metal:.7}),insul:Mt(7031354,{rough:.4}),fence:Mt(7106668,{rough:.6,metal:.4}),conc:Jt("#a19d95"),concDark:Jt("#7c7871",!1),girder:ae(256,256,(r,t,e)=>{r.fillStyle="#c9c8c0",r.fillRect(0,0,t,e),ie(r,t,e,{stains:1.5,streaks:2.2,rust:.6,seed:71});for(let n=0;n<e;n+=64)r.fillStyle="rgba(60,55,50,.18)",r.fillRect(0,n,t,2)},{repeat:!0,rough:.7}),green:ae(128,128,(r,t,e)=>{r.fillStyle="#3e7a55",r.fillRect(0,0,t,e),ie(r,t,e,{stains:1,rust:.8,streaks:.8,seed:13})},{repeat:!0,rough:.6,metal:.2}),blue:ae(128,128,(r,t,e)=>{r.fillStyle="#4f6b80",r.fillRect(0,0,t,e),ie(r,t,e,{stains:1,rust:1.2,streaks:1,seed:19})},{repeat:!0,rough:.65,metal:.2}),brick:ae(256,256,(r,t,e)=>{let n=kt(33);r.fillStyle="#5b3a2e",r.fillRect(0,0,t,e);for(let i=0;i<16;i++)for(let s=-1;s<9;s++){let o=n();r.fillStyle=`rgb(${120+o*50|0},${62+o*30|0},${48+o*20|0})`,r.fillRect(s*32+i%2*16+1,i*16+1,30,14)}ie(r,t,e,{stains:2.5,streaks:2,seed:35})},{repeat:!0,rough:.9}),asphalt:xs("#bcae98"),platSide:Jt("#8d8981"),white:Mt(13618371,{rough:.85}),yellow:Mt(13214268,{rough:.8}),canopyRoof:Mt(5198162,{rough:.6,metal:.3}),canopyUnder:Mt(14276300,{rough:.8}),column:Mt(14207370,{rough:.6,metal:.1}),lamp:(()=>{let r=Mt(16776175,{emissive:16774364,glow:1.6,rough:.5});return r.userData.clean=!0,r})(),red:Mt(10107692,{rough:.7}),dark:Mt(789774,{rough:.95})});function Ts(r,t,e,n,i,s,o={}){o.ballast!==!1&&V(r,t.ballast,wt(e,[[2.2,-.85],[1.45,-.33],[-1.45,-.33],[-2.2,-.85]],s,{s0:n,s1:i,step:3,tile:3}));let a=o.detail!==!1;if(o.sleepers!==!1&&a)for(let l of ve(e,.62,n+.3,i)){let u=gt(2,.16,.24,l.x,s(l.s)-.24,l.z,be(l.dx,l.dz)+Math.PI/2);V(r,t.sleeper,u)}for(let l of[.5335,-.5335])V(r,t.rail,wt(e,[[.07,-.17],[.07,-.15],[.012,-.13],[.012,-.04],[-.012,-.04],[-.012,-.13],[-.07,-.15],[-.07,-.17]].map(([u,c])=>[u+l,c]),s,{s0:n,s1:i,step:4,tile:4})),V(r,t.head,wt(e,[[.034,-.04],[.034,0],[-.034,0],[-.034,-.04]].map(([u,c])=>[u+l,c]),s,{s0:n,s1:i,step:4,tile:4,closed:!1}));o.third&&V(r,t.steel,wt(e,[[.05,-.02],[.05,.12],[-.05,.12],[-.05,-.02]].map(([l,u])=>[l+o.third,u]),s,{s0:n,s1:i,step:4}))}function eo(r,t,e,n,i,s,o,a,l){let u=kt(41),c=ve(a,o,n,i),h=[];for(let d of c){let f=d.dz,p=-d.dx,m=e.map(y=>{let M=y.project(d.x,d.z);return M.dist<12?(y.at(M.s).x-d.x)*f+(y.at(M.s).z-d.z)*p:NaN}).filter(y=>y===y);if(!m.length)continue;let x=Math.min(...m)-3.1,_=Math.max(...m)+3.1,v=s(d.x)-.4,b=7,g=(y,M)=>new A(d.x+f*y,v+M,d.z+p*y);for(let y of[x,_]){V(r,t.galv,gt(.32,b,.22,d.x+f*y,v+b/2,d.z+p*y,be(d.dx,d.dz))),V(r,t.concDark,gt(.7,.5,.7,d.x+f*y,v+.1,d.z+p*y,be(d.dx,d.dz)));for(let M=.6;M<b-.4;M+=.55)V(r,t.galv,re(g(y-.14,M),g(y+.14,M+.5),.018))}for(let y of[b-.15,b-.85])V(r,t.galv,re(g(x,y),g(_,y),.05,5));for(let y=x;y<_-.6;y+=.7)V(r,t.galv,re(g(y,b-.85),g(y+.7,b-.15),.02));h.push(m.map(y=>({x:d.x+f*y,z:d.z+p*y})));for(let y of m)V(r,t.galv,re(g(y+.2,b-.85),g(y+.2,5.95),.03)),V(r,t.insul,re(g(y+.2,6.2),g(y+.2,5.85),.05,6)),V(r,t.galv,re(g(y+.2,5.85),g(y,5.25),.022))}for(let d of e){let f=d.project(a.at(n).x,a.at(n).z).s,p=d.project(a.at(i).x,a.at(i).z).s,m=2.5,x=null,_=null;for(let v=f;v<=p;v+=m){let b=d.at(v),g=s(b.x),y=(v-f)%o/o,M=4*y*(1-y)*.55,S=Math.sin((v-f)/o*Math.PI)*.2,T=d.dir(v),E=T.dz,R=-T.dx,C=new A(b.x+E*S*.3,g+6.35-M,b.z+R*S*.3),I=new A(b.x+E*S,g+5.1,b.z+R*S);x&&(V(r,t.wire,re(x,C,.014,3)),V(r,t.copper,re(_,I,.012,3))),Math.round(v/m)%2===0&&V(r,t.wire,re(C,I,.005,3)),x=C,_=I}}}function xf(r,t,e,n){for(let i of e.platforms){let s=i.slice(0,-1),o=new Pe(s.map(w=>new $(w[0],-w[1]))),a=new Ve(o,{depth:Kt-(se(0)-1.2),bevelEnabled:!1});a.rotateX(-Math.PI/2),a.translate(0,se(0)-1.2,0);let l=a.attributes.position,u=a.attributes.uv,c=a.attributes.normal;for(let w=0;w<l.count;w++)Math.abs(c.getY(w))>.5?u.setXY(w,l.getX(w)/5,l.getZ(w)/5):u.setXY(w,(l.getX(w)+l.getZ(w))/3,l.getY(w)/3);let h=a.clone(),d=a.clone(),f=(w,L)=>{let O=w.toNonIndexed(),j=O.attributes.position,st=O.attributes.normal,lt=O.attributes.uv,Tt=[],q=[],Pt=[];for(let Wt=0;Wt<j.count;Wt+=3)if(st.getY(Wt)>.5===L)for(let Ft=0;Ft<3;Ft++)Tt.push(j.getX(Wt+Ft),j.getY(Wt+Ft),j.getZ(Wt+Ft)),q.push(st.getX(Wt+Ft),st.getY(Wt+Ft),st.getZ(Wt+Ft)),Pt.push(lt.getX(Wt+Ft),lt.getY(Wt+Ft));let ht=new xt;return ht.setAttribute("position",new tt(Tt,3)),ht.setAttribute("normal",new tt(q,3)),ht.setAttribute("uv",new tt(Pt,2)),ht};n.add(new pt(f(h,!0),t.asphalt)),n.add(new pt(f(d,!1),t.platSide));let p=0,m=1,x=0;for(let w=0;w<s.length;w++){let L=s[w],O=s[(w+1)%s.length],j=Math.hypot(O[0]-L[0],O[1]-L[1]);j>p&&(p=j,m=(O[0]-L[0])/j,x=(O[1]-L[1])/j)}let _=0,v=0;for(let w of s)_+=w[0],v+=w[1];_/=s.length,v/=s.length;let b=1e9,g=-1e9,y=1e9,M=-1e9;for(let w of s){let L=(w[0]-_)*m+(w[1]-v)*x,O=-(w[0]-_)*x+(w[1]-v)*m;b=Math.min(b,L),g=Math.max(g,L),y=Math.min(y,O),M=Math.max(M,O)}let S=be(m,x),T=(w,L)=>({x:_+m*w-x*L,z:v+x*w+m*L}),E=g-b,R=M-y;for(let w of[y,M]){let L=T((b+g)/2,w-Math.sign(w)*.15),O=T((b+g)/2,w-Math.sign(w)*.9);V(r,t.white,gt(.18,.02,E-1,L.x,Kt+.01,L.z,S)),V(r,t.yellow,gt(.3,.02,E-1,O.x,Kt+.012,O.z,S))}let C=b+3,I=g-3;for(let w=C;w<=I;w+=9){let L=T(w,(y+M)/2);if(V(r,t.column,gt(.3,3.4,.3,L.x,Kt+1.7,L.z,S)),V(r,t.red,gt(.34,.5,.34,L.x,Kt+.25,L.z,S)),V(r,t.steel,gt(R-.6,.25,.2,L.x,Kt+3.35,L.z,S)),Math.round(w/9)%3===0){let O=T(w+3,(y+M)/2);V(r,t.red,gt(.5,.45,1.8,O.x,Kt+.23,O.z,S))}}let F=T((C+I)/2,(y+M)/2),N=I-C+3,k=ba("#3e4142",10,{roof:!0});for(let w of[-1,1]){let L=(R-.1)/2,O=new ut(L,.1,N);O.translate(w*L/2,0,0),O.rotateZ(w*.07),O.translate(0,Kt+3.62,0),Ma(O,2),O.rotateY(S),O.translate(F.x,0,F.z),V(r,k,O);let j=T((C+I)/2,(y+M)/2+w*(R-.1)/2);V(r,t.steel,gt(.1,.38,N,j.x,Kt+3.7,j.z,S))}V(r,t.canopyUnder,gt(R-.4,.04,N-.2,F.x,Kt+3.46,F.z,S));for(let w=C;w<=I;w+=4.5)for(let L of[-R*.22,R*.22]){let O=T(w,(y+M)/2+L);V(r,t.lamp,gt(.12,.05,1.2,O.x,Kt+3.42,O.z,S))}for(let w=C+5;w<=I;w+=18){let L=T(w,(y+M)/2);V(r,t.white,gt(.08,.45,1.8,L.x,Kt+2.95,L.z,S)),V(r,t.dark,gt(.09,.1,1.8,L.x,Kt+3.1,L.z,S))}for(let w=C;w<=I;w+=27){let L=T(w,(y+M)/2);V(r,t.yellow,gt(.42,1.1,.06,L.x,Kt+1.9,L.z,S))}}}function _f(r,t,e,n){let i=e.maruA,s=e.maruB,o=_t(i,Nn)-12,a=_t(i,tn)+8,l=_t(s,Nn)-12,u=_t(s,tn+4)+8,c=new me(i.pts.map((m,x)=>{let _=s.at(s.project(m[0],m[1]).s);return[(m[0]+_.x)/2,(m[1]+_.z)/2]})).smooth(1.5,3),h=(m,x)=>{let _=e.riverN.project(m,x),v=e.riverS.project(m,x);return _.lat<.5&&v.lat>-.5},d=()=>ct;for(let[m,x,_]of[[i,o,a],[s,l,u]])Ts(r,t,m,x,_,d,{third:-1.25});let f=-1,p=-1;for(let m=0;m<c.len;m+=.5){let x=c.at(m);h(x.x,x.z)&&(f<0&&(f=m),p=m)}f-=2.5,p+=2.5,V(r,t.girder,wt(c,[[4.3,-.55],[4.3,-2.4],[3.4,-2.9],[-3.4,-2.9],[-4.3,-2.4],[-4.3,-.55],[4.3,-.55]].reverse(),()=>ct,{s0:f,s1:p,step:1.5,tile:3})),V(r,t.girder,wt(c,[[4.45,-.4],[4.45,-.6],[-4.45,-.6],[-4.45,-.4],[4.45,-.4]].reverse(),()=>ct,{s0:f,s1:p,step:2,tile:3}));for(let m of[f,p]){let x=c.at(m),_=c.dir(m);V(r,t.girder,gt(8.6,2.4,.3,x.x,ct-1.7,x.z,be(_.dx,_.dz)+Math.PI/2))}for(let m of[f+.8,p-.8]){let x=c.at(m),_=c.dir(m);V(r,t.concDark,gt(9.5,ct-2.9-Gt+1.5,2.2,x.x,(ct-2.9+Gt-1.5)/2,x.z,be(_.dx,_.dz)+Math.PI/2))}for(let m of[4.5,-4.5]){let x=c.offset(m,1),_=f-14,v=x.project(c.at(_).x,c.at(_).z).s,b=x.project(c.at(p).x,c.at(p).z).s;for(let g of[1.05,.55])V(r,t.fence,wt(x,[[.025,g-.025],[.025,g+.025],[-.025,g+.025],[-.025,g-.025]],d,{s0:v,s1:b,step:3,closed:!0}));for(let g of ve(x,2,v,b))V(r,t.fence,gt(.05,1.1,.05,g.x,ct+.55-.4,g.z));V(r,t.concDark,wt(x,[[.25,-.4],[.25,0],[-.25,0],[-.25,-.4]],()=>ct-.35,{s0:v,s1:b,step:3}))}{let m=c.at(_t(c,tn-1)),x=c.dir(_t(c,tn-1)),_=be(x.dx,x.dz),v=x.dz,b=-x.dx,g=Jt("#8a867e");for(let y of[4.9,-4.9])V(r,g,gt(1.2,5.4,3,m.x+v*y,ct-.8+2.7-1,m.z+b*y,_));V(r,g,gt(11,2.4,3,m.x,ct+4.2,m.z,_)),V(r,t.dark,gt(9.2,5.2,.2,m.x+x.dx*9,ct+1.4,m.z+x.dz*9,_)),V(r,t.dark,gt(.2,5.2,9,m.x+x.dx*4.5+v*4.5,ct+1.4,m.z+x.dz*4.5+b*4.5,_)),V(r,t.dark,gt(.2,5.2,9,m.x+x.dx*4.5-v*4.5,ct+1.4,m.z+x.dz*4.5-b*4.5,_)),V(r,t.dark,gt(9.2,.2,9,m.x+x.dx*4.5,ct+3.8,m.z+x.dz*4.5,_))}{let m=e.sotobori,x=m.offset(-qt,1),_=Jt("#a29d94"),v=ct+4.5,b=(F,N)=>{let k=i.project(F,N),w=s.project(F,N);return Math.min(Math.abs(k.lat),Math.abs(w.lat))>2.6||k.dist>30},g=x.project(-8,-40).s,y=x.project(76,22).s,M=-1,S=-1;for(let F=g;F<y;F+=1){let N=x.at(F),k=x.dir(F),w=be(k.dx,k.dz)+Math.PI/2;if(N.x<14)continue;let L=b(N.x,N.z);L||(M<0&&(M=F),S=F);let O=i.project(N.x,N.z),j=s.project(N.x,N.z);if(!(O.lat<12&&j.lat>-12&&O.dist<30))continue;let lt=L?ct-.6:ct+3.9;V(r,_,gt(1.05,v+.2-lt,.7,N.x,(v+.2+lt)/2,N.z,w))}if(M>=0){let F=m.project(x.at(M).x,x.at(M).z).s-3,N=m.project(x.at(S).x,x.at(S).z).s+3;for(let k of[[[-qt,ct+3.85],[qt,ct+3.85]],[[qt,ct+3.85],[-qt,ct+3.85]]])V(r,t.dark,wt(m,k,()=>0,{s0:F,s1:N,step:1}));for(let k of[[[qt,ct+4],[qt,ct-.7]],[[qt,ct-.7],[qt,ct+4]]])V(r,t.dark,wt(m,k,()=>0,{s0:F,s1:N,step:1}))}for(let[F,N]of[[i,-4.9],[s,4.9]]){let k=-1,w=-1;for(let L=0;L<F.len;L+=.5){let O=F.at(L);if(O.x<-20||O.x>70)continue;let j=m.project(O.x,O.z);j.lat>-qt&&j.lat<qt+.5&&j.dist<12&&(k<0&&(k=L),w=L)}if(k>=0){let L=[[[N,ct+4],[N,ct-.7]],[[N,ct-.7],[N,ct+4]]];N<0&&L.reverse(),V(r,t.dark,wt(F,L[0],()=>0,{s0:k,s1:w+1,step:1})),V(r,_,wt(F,L[1],()=>0,{s0:k,s1:w+1,step:1,tile:3}))}}let T=Mt(14869212,{rough:.5,metal:.3}),E=m.offset(-qt+.25,1),R=E.project(-8,-40).s,C=E.project(76,22).s,I=F=>{let N=E.at(F);return Math.max(n(N.x,N.z),N.x>0&&N.x<80?v:-99)};V(r,_,wt(E,[[.15,0],[.15,.45],[-.15,.45],[-.15,0],[.15,0]],I,{s0:R,s1:C,step:1.5,tile:3}));for(let F of[1.15,.8])V(r,T,wt(E,[[.035,F-.035],[.035,F+.035],[-.035,F+.035],[-.035,F-.035]],I,{s0:R,s1:C,step:1.5,closed:!0}));for(let F of ve(E,2,R,C))V(r,T,gt(.07,.75,.07,F.x,I(F.s)+.45+.37,F.z))}}function yf(r,t,e){let n=e.sobuA,i=e.sobuB,s=new me(n.pts.map(u=>{let c=i.at(i.project(u[0],u[1]).s);return[(u[0]+c.x)/2,(u[1]+c.z)/2]})).smooth(2,3),o=u=>Dn(s.at(u).x),a=_t(s,196),l=_t(s,640);V(r,t.blue,wt(s,[[4.4,-.6],[4.4,-2.6],[-4.4,-2.6],[-4.4,-.6],[4.4,-.6]].reverse(),o,{s0:a,s1:_t(s,262),step:2,tile:3})),V(r,t.concDark,wt(s,[[4.4,-.6],[4.4,-1.9],[-4.4,-1.9],[-4.4,-.6],[4.4,-.6]].reverse(),o,{s0:_t(s,262),s1:l,step:3,tile:3}));for(let u of[4.5,-4.5])V(r,t.concDark,wt(s.offset(u,2),[[.15,-.6],[.15,.9],[-.15,.9],[-.15,-.6],[.15,-.6]].reverse(),o,{s0:a,s1:l,step:3,tile:3}));for(let u of ve(s,16,_t(s,262),l)){if(Math.abs(u.x-326)<18)continue;let c=o(u.s)-2.6;V(r,t.concDark,gt(8,c-3,1.6,u.x,(c+3)/2,u.z,be(u.dx,u.dz)+Math.PI/2))}{let u=_t(s,327),c=21,h=o(u)-.6,d=8.2,f=u-c,p=u+c;for(let m of[4.8,-4.8]){let x=s.offset(m,1),_=x.project(s.at(f).x,s.at(f).z).s,v=x.project(s.at(p).x,s.at(p).z).s,b=g=>h+d*Math.sin(Math.PI*Math.max(0,Math.min(1,(g-_)/(v-_))));V(r,t.green,wt(x,[[.35,-.5],[.35,.5],[-.35,.5],[-.35,-.5]],b,{s0:_,s1:v,step:1.2,tile:2,closed:!0})),V(r,t.green,wt(x,[[.4,0],[.4,-1.6],[-.4,-1.6],[-.4,0]],()=>h+.2,{s0:_-1,s1:v+1,step:2,closed:!0}));for(let g=1;g<12;g++){let y=_+(v-_)*g/12,M=x.at(y);V(r,t.green,re(new A(M.x,h,M.z),new A(M.x,b(y)-.4,M.z),.06,4))}}for(let m=3;m<=9;m++){let x=m/12,_=(m+1)/12,v=(b,g)=>{let y=f+(p-f)*b,M=s.at(y),S=s.dir(y);return new A(M.x+S.dz*g,h+d*Math.sin(Math.PI*b)+.3,M.z-S.dx*g)};V(r,t.green,re(v(x,4.8),v(_,-4.8),.08,4)),V(r,t.green,re(v(x,-4.8),v(_,4.8),.08,4)),V(r,t.green,re(v(x,4.8),v(x,-4.8),.12,4))}for(let m of[f-1,p+1]){let x=s.at(m),_=s.dir(m);V(r,Jt("#8c867c",!1),gt(10.5,h-4,2.2,x.x,(h+4)/2-.6,x.z,be(_.dx,_.dz)+Math.PI/2))}}for(let u of[n,i])Ts(r,t,u,_t(u,60),_t(u,640),c=>Dn(u.at(c).x),{detail:!0});{let u=_t(s,70),c=_t(s,196);V(r,t.concDark,wt(s,[[4.4,-.6],[4.4,-1.7],[-4.4,-1.7],[-4.4,-.6],[4.4,-.6]].reverse(),o,{s0:u,s1:c,step:2,tile:3}));for(let h of[4.5,-4.5])V(r,t.concDark,wt(s.offset(h,2),[[.15,-.6],[.15,.9],[-.15,.9],[-.15,-.6],[.15,-.6]].reverse(),o,{s0:u,s1:c,step:3,tile:3}));for(let h of ve(s,14,u+10,c-4)){let d=o(h.s)-1.7,f=se(h.x)-1;d-f>.5&&V(r,t.concDark,gt(1.4,d-f,1.4,h.x,(d+f)/2,h.z))}}}function Oa(r,t,e,n,i,s,o=1.5){let a=e/2,l=(a*a+i*i)/(2*i),u=n+i-l,c=new Pe;c.moveTo(-r/2,0),c.lineTo(-e/2,0),c.lineTo(-e/2,n),c.absarc(0,u,l,Math.atan2(n-u,-a),Math.atan2(n-u,a),!0),c.lineTo(e/2,0),c.lineTo(r/2,0),c.lineTo(r/2,t),c.lineTo(-r/2,t),c.closePath();let h=new Ve(c,{depth:s,bevelEnabled:!1,curveSegments:12});h.translate(0,0,-s/2);let d=h.attributes.position,f=h.attributes.uv,p=h.attributes.normal;for(let m=0;m<d.count;m++){let x=Math.abs(p.getZ(m));f.setXY(m,(x>.5?d.getX(m):d.getX(m)+d.getZ(m))/o,d.getY(m)/o)}return h}var ee=(r,t,e,n,i)=>(r.rotateY(i),r.translate(t,e,n),r);function vf(r,t,e,n){let i=new me(e.chuoN.pts.map(h=>{let d=e.chuoS.at(e.chuoS.project(h[0],h[1]).s);return[(h[0]+d.x)/2,(h[1]+d.z)/2]})).smooth(2,3),s=h=>se(i.at(h).x),o=_t(i,300),a=_t(i,560),l=Jt("#9a9286",!1),u=Mt(2827810,{rough:.8});V(r,t.brick,wt(i,[[5.2,-.4],[5.2,-1.2],[-5.2,-1.2],[-5.2,-.4],[5.2,-.4]].reverse(),s,{s0:o,s1:a,step:3,tile:4}));let c=10.5;for(let h of ve(i,c,o+c/2,a-c/2)){let d=s(h.s)-1.2,f=Math.min(n(h.x,h.z),d-4)-.3,p=d-f,m=be(h.dx,h.dz)+Math.PI/2;for(let x of[5.3,-5.3]){let _=h.x+h.dz*x,v=h.z-h.dx*x;V(r,t.brick,ee(Oa(c,p,7.2,Math.min(p-1,5.4)-3.6,3.6,.9),_,f,v,m)),V(r,u,ee(new ut(7.2,Math.min(p-1,5.4),.2),_-h.dz*Math.sign(x)*.6,f+Math.min(p-1,5.4)/2,v+h.dx*Math.sign(x)*.6,m)),V(r,t.brick,ee(new ut(1.2,p,.5),_+h.dx*c/2+h.dz*Math.sign(x)*.35,f+p/2,v+h.dz*c/2-h.dx*Math.sign(x)*.35,m)),V(r,l,ee(new ut(c,.25,1.1),_,f+Math.min(p-1,5.4)-3.6,v,m)),V(r,l,ee(new ut(c,.4,1.3),_,d-.1,v,m))}}}function bf(r,t,e){let n=[[299,136],[289,158],[293,162],[301,168],[304,170],[314,147],[311,144],[303,139]],i=0,s=0;for(let y of n)i+=y[0],s+=y[1];i/=n.length,s/=n.length;let o=-10/26,a=24/26,l=a,u=-o,c=4.9,h=34,d=15,f=Math.atan2(o,a),p=Jt("#8a8172",!1),m=Jt("#a39b8e",!1),x=(y,M)=>({x:i+o*y+l*M,z:s+a*y+u*M}),_=x(0,0);V(r,p,ee(new ut(d,1.1,h),_.x,c-.6,_.z,f)),V(r,Mt(4539455,{map:"asphalt_02",rough:.9}),ee(new ut(d-5,.12,h),_.x,c,_.z,f));let v=24,b=2.6,g=Gt+.4;for(let y of[-1,1]){let M=y*(d/2-.3),S=x(0,M);V(r,p,ee(Oa(v+6,c-.1-(Gt-.5),v,g-(Gt-.5),b,.6,1.2),S.x,Gt-.5,S.z,f+Math.PI/2));for(let T=0;T<=14;T++){let E=T/14,R=-v/2+v*E,C=g+b*(1-Math.pow(2*E-1,2)),I=x(R,M+y*.05);V(r,m,ee(new ut(.65,.5,1.9),I.x,C+.25,I.z,f))}for(let T=-h/2+.6;T<=h/2-.6;T+=1.1){let E=x(T,M);V(r,m,ee(new ut(.3,.8,.3),E.x,c+.4,E.z,f))}{let T=x(0,M);V(r,m,ee(new ut(.4,.22,h),T.x,c+.9,T.z,f))}for(let T of[-h/2+1,h/2-1]){let E=x(T,M);V(r,m,ee(new ut(1,1.5,1),E.x,c+.75,E.z,f));let R=new Ht(.07,.1,3.4,8);R.translate(E.x,c+1.5+1.7,E.z),V(r,t.steel,R)}}{let y=[],M=[];for(let E=0;E<=16;E++){let R=E/16,C=-v/2+v*R,I=g+b*(1-Math.pow(2*R-1,2));for(let F of[-d/2+.3,d/2-.3]){let N=x(C,F);y.push(N.x,I,N.z)}}for(let E=0;E<16;E++){let R=E*2;M.push(R,R+2,R+1,R+1,R+2,R+3)}let T=new xt;T.setAttribute("position",new tt(y,3)),T.setIndex(M),T.computeVertexNormals(),T.attributes.normal.getY(0)>0&&(T.setIndex(M.map((E,R)=>M[R-R%3+[0,2,1][R%3]])),T.computeVertexNormals()),V(r,p,T.toNonIndexed())}for(let[y,M]of[[[290,131],[283,154]],[[318,149],[309,175]]]){let S=Math.hypot(M[0]-y[0],M[1]-y[1]),T=(y[0]+M[0])/2,E=(y[1]+M[1])/2,R=Math.atan2(M[0]-y[0],M[1]-y[1]);V(r,t.blue,ee(new ut(2.6,1.1,S+4),T,4.2,E,R));for(let C of[-1.2,1.2]){let I=new Ht(.35,.35,S+4,10);I.rotateX(Math.PI/2),V(r,t.galv,ee(I,T+Math.cos(R)*C,5.1,E-Math.sin(R)*C,R))}}}function Ba(r,t){let e=new Ut,n=new Map,i=gf(),s=o=>a=>se(o.at(a).x);for(let o of[r.chuoN,r.chuoS])Ts(n,i,o,_t(o,-140),_t(o,560),s(o),{detail:!0});for(let o of[r.sobuA,r.sobuB])Ts(n,i,o,_t(o,-140),_t(o,62),s(o));if(xf(n,i,r,e),r.platforms.find(a=>a.some(l=>l[1]<10))){let l=r.chuoN.at(_t(r.chuoN,34)),u=r.sobuA.at(_t(r.sobuA,34)),c=(l.z+u.z)/2,h=r.chuoN.dir(_t(r.chuoN,34)),d=be(h.dx,h.dz),f=ae(128,128,(_,v,b)=>{_.fillStyle="#e7e5de",_.fillRect(0,0,v,b);for(let g=0;g<b;g+=8)_.fillStyle="rgba(0,0,0,.18)",_.fillRect(0,g,v,1.5),_.fillStyle="rgba(255,255,255,.3)",_.fillRect(0,g+2,v,1);_.fillStyle="#4d5960",_.fillRect(20,30,30,34),_.fillRect(78,30,30,34),_.fillRect(20,90,30,28),ie(_,v,b,{streaks:1.2,stains:.8,seed:91})},{repeat:!0,rough:.85}),p=new ut(4.2,6.2,9),m=p.attributes.position,x=p.attributes.uv;for(let _=0;_<m.count;_++)x.setXY(_,(m.getX(_)+m.getZ(_))/4.2,m.getY(_)/3.1);V(n,f,ee(p,34,Kt+3.1,c,d));for(let _ of[-1,1]){let v=new ut(2.6,.1,9.6);v.rotateZ(_*.32),v.translate(_*1.2,0,0),V(n,i.canopyRoof,ee(v,34,Kt+6.6,c,d))}}eo(n,i,[r.chuoN,r.sobuA,r.sobuB,r.chuoS],_t(r.chuoN,-130),_t(r.chuoN,62),o=>se(o),48,r.chuoN,"beam"),eo(n,i,[r.chuoN,r.chuoS],_t(r.chuoN,100),_t(r.chuoN,520),o=>se(o),50,r.chuoN,"beam"),eo(n,i,[r.sobuA,r.sobuB],_t(r.sobuA,100),_t(r.sobuA,600),o=>Dn(o),50,r.sobuA,"beam"),_f(n,i,r,t),yf(n,i,r),vf(n,i,r,t),bf(n,i,r);{let o=r.riverS.offset(-1.9,1),a=o.project(-30,8).s,l=o.project(210,110).s,u=Mt(4016964,{rough:.6,metal:.35}),c=d=>se(o.at(d).x)-.55;V(n,i.concDark,wt(o,[[.2,0],[.2,.35],[-.2,.35],[-.2,0]],c,{s0:a,s1:l,step:3,tile:2}));for(let d of[1.15,.75])V(n,u,wt(o,[[.03,d-.03],[.03,d+.03],[-.03,d+.03],[-.03,d-.03]],c,{s0:a,s1:l,step:3}));for(let d of ve(o,1.8,a,l))V(n,u,gt(.05,1.15,.05,d.x,c(d.s)+.35+.4,d.z));let h=Mt(9212047,{rough:.45,metal:.55});for(let d of ve(o,44,a+10,l)){let f=c(d.s),p=new Ht(.16,.2,8.6,10);p.translate(d.x,f+4.3,d.z),V(n,h,p),V(n,i.concDark,gt(.9,.6,.9,d.x,f+.2,d.z));let m=r.chuoN.at(r.chuoN.project(d.x,d.z).s);V(n,h,re(new A(d.x,f+7.2,d.z),new A(m.x,f+7.2,m.z),.06,6)),V(n,h,re(new A(d.x,f+5.8,d.z),new A(m.x,f+7.1,m.z),.04,5)),V(n,i.galv,gt(.5,.5,.4,d.x,f+2.2,d.z))}}for(let[o,a]of n)Ie(e,o,a,800);return e.traverse(o=>{o instanceof pt&&(o.castShadow=!0,o.receiveShadow=!0)}),e}function za(r){let t=0;for(let e=0;e<r.length-1;e++)t+=r[e][0]*r[e+1][1]-r[e+1][0]*r[e][1];return t/2}var at=(r,t,e=0)=>Math.abs(Math.sin(r*12.9898+t*78.233+e*37.719)*43758.5453)%1;function Mf(){let r=document.createElement("canvas");r.width=512,r.height=256;let t=r.getContext("2d"),e=kt(77),n=["#f2f0ea","#b8312a","#1f4f8a","#e8c330","#2f6a3c","#eeeeee","#d8641f","#3a3a3a"];for(let o=0;o<8;o++){let a=o*64;t.fillStyle=n[o],t.fillRect(a+3,2,58,252),t.strokeStyle="rgba(0,0,0,.4)",t.lineWidth=3,t.strokeRect(a+4,3,56,250);let l=o===0||o===5||o===3?"#2a2a2a":"#f4f2ea";t.fillStyle=l;for(let u=18;u<236;u+=30){let c=3+Math.floor(e()*4);for(let h=0;h<c;h++)e()<.5?t.fillRect(a+14+e()*24,u+e()*18,14+e()*14,3):t.fillRect(a+16+e()*28,u+e()*6,3,10+e()*14)}}let i=new oe(r);i.colorSpace=Ct;let s=new Et({map:i,roughness:.6,side:ye});return s.userData.weather=.15,s}function Sf(){let r=document.createElement("canvas");r.width=256,r.height=128;let t=r.getContext("2d"),e=kt(303);t.fillStyle="#c4c8cc",t.fillRect(0,0,256,128);for(let s=0;s<4;s++){let o=s*64,a=t.createLinearGradient(0,10,0,120);a.addColorStop(0,"#5a5e60"),a.addColorStop(.5,"#8a8274"),a.addColorStop(1,"#4a4844"),t.fillStyle=a,t.fillRect(o+3,10,58,112),t.fillStyle="rgba(255,240,210,.55)",t.fillRect(o+3,10,58,6),e()<.6&&(t.fillStyle=`rgba(${180+e()*60|0},${170+e()*50|0},${150+e()*40|0},.5)`,t.fillRect(o+8+e()*20,70+e()*20,20+e()*20,30)),t.fillStyle="rgba(255,255,255,.12)",t.fillRect(o+3,10,58*.4,112)}t.fillStyle="#d0d4d8",t.fillRect(0,0,256,10);let n=new oe(r);n.colorSpace=Ct,n.wrapS=he,n.anisotropy=8;let i=new Et({map:n,roughness:.25,metalness:.1,emissive:new ot(.22,.19,.15),emissiveMap:n});return i.name="lobby",i.userData.weather=0,i}function Tf(r,t){let n=document.createElement("canvas");n.width=512,n.height=512;let i=n.getContext("2d"),s=kt(t),o=512,a=512,l=a/4,u=()=>{let h=s();return h<.2?`rgb(${160+s()*25|0},${166+s()*25|0},${172+s()*25|0})`:`rgb(${108+h*30|0},${116+h*30|0},${124+h*30|0})`};if(r==="glass"){i.fillStyle="#38434b",i.fillRect(0,0,o,a);for(let h=0;h<4;h++)for(let d=0;d<8;d++){let f=d*o/8,p=h*l,m=s();i.fillStyle=`rgb(${52+m*8|0},${63+m*8|0},${72+m*9|0})`,i.fillRect(f+2,p+3,o/8-4,l-6),s()<.015&&(i.fillStyle="rgba(120,124,120,.25)",i.fillRect(f+2,p+3,o/8-4,(l-6)*(.3+s()*.5)))}for(let h=0;h<4;h++)i.fillStyle="rgb(112,122,128)",i.fillRect(0,h*l+l-9,o,7);for(let h=0;h<=8;h++)i.fillStyle="rgba(150,158,164,.5)",i.fillRect(h*o/8-1,0,2,a)}else if(r==="wood"){let h=t%3===0;if(i.fillStyle="#ddd6c8",i.fillRect(0,0,o,a),h)for(let d=0;d<o;d+=6)i.fillStyle="rgba(0,0,0,.08)",i.fillRect(d,0,2,a),i.fillStyle="rgba(255,255,255,.08)",i.fillRect(d+3,0,1,a);else for(let d=0;d<2500;d++)i.fillStyle=`rgba(${s()<.5?"0,0,0":"255,255,255"},${s()*.06})`,i.fillRect(s()*o,s()*a,3,3);for(let d=0;d<4;d++){let f=d*l;for(let p=0;p<4;p++){let m=p*o/4,x=s();if(x<.35){let _=o/4*.6,v=m+(o/4-_)/2,b=f+l*.3,g=l*.35;i.fillStyle="#b4b6b4",i.fillRect(v-3,b-3,_+6,g+6),i.fillStyle=s()<.5?"#c8ccc8":"#8e969c",i.fillRect(v,b,_,g),i.fillStyle="#a2a4a2",i.fillRect(v+_/2-1.5,b,3,g);for(let M=v+6;M<v+_;M+=8)i.fillStyle="rgba(90,90,88,.5)",i.fillRect(M,b,1.5,g);let y=i.createLinearGradient(0,b+g,0,b+g+50);y.addColorStop(0,"rgba(60,56,50,.22)"),y.addColorStop(1,"rgba(60,56,50,0)"),i.fillStyle=y,i.fillRect(v+s()*_,b+g+4,3,50)}else if(x<.6){let _=o/4*.7,v=m+(o/4-_)/2,b=f+l*.12,g=l*.72;i.fillStyle="#a8aaa8",i.fillRect(v-3,b-3,_+6,g+6),i.fillStyle="#6e767c",i.fillRect(v,b,_,g),s()<.6&&(i.fillStyle="rgba(225,220,205,.85)",i.fillRect(v,b,_*.5,g)),i.fillStyle="#9a9c9a",i.fillRect(v+_/2-1.5,b,3,g)}else x<.7&&(i.fillStyle="#8a8c8a",i.fillRect(m+o/8-8,f+l*.3,16,16))}i.fillStyle="rgba(50,46,40,.18)",i.fillRect(0,f+l-4,o,4)}ie(i,o,a,{streaks:.35,stains:.22,cracks:h?0:.15,seed:t+3})}else{let h=r==="tile"?"#d8cfbe":r==="old"?"#d2ccbf":r==="flats"?"#e6e3dc":"#dcd9d2";if(i.fillStyle=h,i.fillRect(0,0,o,a),r==="tile"||r==="old")for(let d=0;d<a;d+=6)i.fillStyle="rgba(0,0,0,.05)",i.fillRect(0,d,o,1);for(let d=0;d<1500;d++)i.fillStyle=`rgba(${s()<.5?"0,0,0":"255,255,255"},${s()*.025})`,i.fillRect(s()*o,s()*a,2,2);for(let d=0;d<4;d++){let f=d*l;if(r==="flats"){i.fillStyle="#8c9196",i.fillRect(0,f+6,o,l-40);for(let p=0;p<4;p++){let m=p*o/4;i.fillStyle=u(),i.fillRect(m+14,f+12,o/4-28,l-56),i.fillStyle="rgba(230,230,225,.8)",i.fillRect(m+o/8-2,f+12,4,l-56),s()<.35&&(i.fillStyle="rgba(235,230,215,.85)",i.fillRect(m+14,f+12,(o/4-28)*.5,l-56)),i.fillStyle="#d9d6ce",i.fillRect(m,f+6,6,l-40)}if(t%2===0){i.fillStyle="rgba(176,192,204,.8)",i.fillRect(0,f+l-36,o,32);for(let p=0;p<8;p++)i.fillStyle="rgba(200,206,210,.9)",i.fillRect(p*o/8,f+l-36,2,32);i.fillStyle="#d4d8dc",i.fillRect(0,f+l-38,o,4)}else i.fillStyle="#f0eee8",i.fillRect(0,f+l-36,o,32);i.fillStyle="rgba(0,0,0,.18)",i.fillRect(0,f+l-36,o,3),i.fillStyle="rgba(0,0,0,.25)",i.fillRect(0,f+l-4,o,4);for(let p=0;p<4;p++)s()<.5&&(i.fillStyle="#cfcdc6",i.fillRect(p*o/4+o/4-46,f+l-58,34,22))}else if(r==="office"){let p=f+l*.28,m=l*.5;i.fillStyle="#b8bdc2",i.fillRect(0,p-3,o,m+6);for(let x=0;x<16;x++)i.fillStyle="rgba(0,0,0,.07)",i.fillRect(x*o/16,f,1.5,p-f-3),i.fillRect(x*o/16,p+m+3,1.5,f+l-p-m-3);i.fillStyle="rgba(0,0,0,.06)",i.fillRect(0,f+(p-f)*.5,o,1.5),i.fillStyle="rgba(20,22,24,.4)",i.fillRect(0,p-3,o,8);for(let x=0;x<8;x++)i.fillStyle=u(),i.fillRect(x*o/8+3,p+5,o/8-6,m-5),s()<.3&&(i.fillStyle="rgba(235,232,222,.75)",i.fillRect(x*o/8+3,p,o/8-6,m*(.15+s()*.5)));i.fillStyle="rgba(255,255,255,.12)",i.fillRect(0,p,o,4),i.fillStyle="rgba(60,55,50,.15)",i.fillRect(0,f+l-5,o,5)}else{for(let p=0;p<4;p++){if(r==="old"&&s()<.1)continue;let m=o/4*.58,x=p*o/4+(o/4-m)/2,_=f+l*.24,v=l*.48;if(i.fillStyle="#a9aca9",i.fillRect(x-4,_-4,m+8,v+8),i.fillStyle=u(),i.fillRect(x,_,m,v),i.fillStyle="#b9bcba",i.fillRect(x+m/2-2,_,4,v),i.fillStyle="rgba(20,22,24,.45)",i.fillRect(x,_,m,v*.16),i.fillRect(x,_,m*.06,v),i.fillStyle="rgba(255,255,255,.35)",i.fillRect(x-5,_+v+4,m+10,4),s()<.3&&(i.fillStyle="rgba(235,230,215,.8)",i.fillRect(x,_,m,v*(.2+s()*.5))),s()<.35)i.fillStyle="#c4c3bd",i.fillRect(x+m+8,_+v*.55,30,20),i.fillStyle="#8a8985",i.fillRect(x+m+10,_+v*.55+4,12,12);else if(s()<.25){i.fillStyle="#c9ccce",i.fillRect(x+m+8,_+v*.2,26,v*.7);for(let b=0;b<v*.7;b+=5)i.fillStyle="rgba(60,62,64,.35)",i.fillRect(x+m+8,_+v*.2+b,26,2)}if(r==="old"&&s()<.3){let b=i.createLinearGradient(0,_+v,0,_+v+40);b.addColorStop(0,"rgba(70,68,64,.12)"),b.addColorStop(1,"rgba(70,68,64,0)"),i.fillStyle=b,i.fillRect(x+s()*m,_+v+8,2,40)}}i.fillStyle="rgba(60,55,50,.12)",i.fillRect(0,f+l-5,o,5)}}ie(i,o,a,{streaks:r==="old"?.25:.08,stains:r==="old"?.15:.04,cracks:0,seed:t+3})}let c=new oe(n);return c.colorSpace=Ct,c.wrapS=c.wrapT=he,c.anisotropy=8,c}var wf={glass:[6259844,10269880,12635348,8033960,9085112,5207156,12109004,6851216],office:[15526628,14474456,13619924,14998992,12896460,15789800,13161180,14212318],flats:[15921386,15131352,14473422,15656148,13161698,14866120,13950436,15787734],old:[14735560,13682872,13157564,14998732,12368048,14208184,13160662,14469296,12897488],wood:[14735560,13682876,15525594,11839640,12893876,11048064,14471356,12365984],tile:[14866630,13943978,13420220,15525078,12104360,13151896,12492938,14733500]};function ka(r,t,e,n){let i={};for(let v of["glass","office","flats","old","tile","wood"])for(let b=0;b<3;b++)i[v+b]=[];let s=[],o=[],a=[],l=[],u=[],c=r.filter(v=>v.part),h=new Set,d=(v,b)=>{let g=!1;for(let y=0,M=b.length-1;y<b.length;M=y++){let S=b[y],T=b[M];S[1]>v[1]!=T[1]>v[1]&&v[0]<(T[0]-S[0])*(v[1]-S[1])/(T[1]-S[1])+S[0]&&(g=!g)}return g};for(let v of c){let b=0,g=0;for(let y of v.g)b+=y[0],g+=y[1];b/=v.g.length,g/=v.g.length;for(let y of r)!y.part&&Math.abs(y.g[0][0]-b)<300&&Math.abs(y.g[0][1]-g)<300&&d([b,g],y.g)&&h.add(y.id)}let f=new ot,p=0;for(let v of r){if(!v.part&&h.has(v.id))continue;let b=v.g;if(b.length<4)continue;let g=0,y=0;for(let et of b)g+=et[0],y+=et[1];g/=b.length,y/=b.length;let M=Math.hypot(g,y);if(M>n.radius||!n.keep(g,y)||e(g,y))continue;let S=Math.abs(za(b));if(S<8)continue;let T=b.map(et=>t.height(et[0],et[1])).sort((et,J)=>et-J),E=T[Math.floor(T.length/4)],R=v.key?(()=>{let et=7;for(let J=0;J<v.key.length;J++)et=et*31+v.key.charCodeAt(J)|0;return et})():0,C=v.key?R*.0137:g,I=v.key?R*.0071:y,F=at(C,I),N=v.h??(v.lv?v.lv*3.35+1.2:0);N||(N=(S<60?2+Math.floor(F*3):S<250?3+Math.floor(F*5):S<900?5+Math.floor(F*6):6+Math.floor(F*7))*3.3+1);let k=v.mh??(v.ml?v.ml*3.35:0);if(N-k<1)continue;let w=!!n.riverside?.(g,y)&&N<16&&S<140;w&&(N=Math.min(10,Math.max(6,N)));let L=w?"wood":N>55||N>35&&S>1500?"glass":N>24?F<.4?"office":F<.75?"flats":"tile":S<200?F<.5?"old":F<.75?"tile":"flats":F<.35?"office":F<.65?"tile":F<.85?"flats":"old",O=b.slice(0,-1);za(b)<0&&(O=[...O].reverse());let j=Math.floor(at(C,I,8)*3),st=(L==="glass"?3.9:L==="office"?3.8:3.1)*(L==="glass"?1:.95+.12*at(C,I,6)),lt=(L==="glass"?1.6:L==="office"?3.2:L==="flats"?3.4:2.6)*(L==="glass"?1:.85+.35*at(C,I,5)),Tt=wf[L],q=Tt[Math.floor(at(C,I,2)*Tt.length)];L==="glass"&&(Math.hypot(g-95,y-105)<45?q=2908760:g>150&&y>-60&&y<160&&N>70&&(q=12110040)),f.setHex(q).lerp(new ot(11052188),.1*at(C,I,3)),L==="wood"&&f.lerp(new ot(9078139),.12+.2*at(C,I,3));let Pt=new ot(L==="glass"?5593178:7828332).multiplyScalar(.8+.3*at(g,y,4)),ht=E+N,Wt=E+k-(k>0?0:.5),Le=(et,J,Y)=>{let P=new Pe;P.moveTo(et[0][0],-et[0][1]);for(let Q of et.slice(1))P.lineTo(Q[0],-Q[1]);let D=new Ve(P,{depth:Y-J,bevelEnabled:!1});D.rotateX(-Math.PI/2),D.translate(0,J,0);let U=D.attributes.position,B=D.attributes.normal,z=D.attributes.uv;for(let Q=0;Q<U.count;Q++){let Yt=B.getX(Q),Rt=B.getZ(Q);if(Math.abs(B.getY(Q))>.5){z.setXY(Q,0,0);continue}let vt=Math.abs(Yt)>Math.abs(Rt)?U.getZ(Q)*Math.sign(Yt):-U.getX(Q)*Math.sign(Rt);z.setXY(Q,vt/(lt*4),(U.getY(Q)-E-.8)/(st*4))}let H=D.index?D.toNonIndexed():D,G=H.attributes.position,W=H.attributes.normal,X=H.attributes.uv,nt=[],K=[],mt=[],it=[];for(let Q=0;Q<G.count;Q+=3){let Yt=W.getY(Q);if(Math.abs(Yt)>.5){if(Yt>0)for(let Rt=0;Rt<3;Rt++)it.push(G.getX(Q+Rt),G.getY(Q+Rt),G.getZ(Q+Rt));continue}for(let Rt=0;Rt<3;Rt++)nt.push(G.getX(Q+Rt),G.getY(Q+Rt),G.getZ(Q+Rt)),K.push(W.getX(Q+Rt),W.getY(Q+Rt),W.getZ(Q+Rt)),mt.push(X.getX(Q+Rt),X.getY(Q+Rt))}let Lt=new xt;Lt.setAttribute("position",new tt(nt,3)),Lt.setAttribute("normal",new tt(K,3)),Lt.setAttribute("uv",new tt(mt,2)),Lt.setAttribute("color",new tt(new Float32Array(nt.length).map((Q,Yt)=>[f.r,f.g,f.b][Yt%3]),3)),i[L+j].push(Lt);let yt=new xt;yt.setAttribute("position",new tt(it,3)),yt.computeVertexNormals(),yt.setAttribute("color",new tt(new Float32Array(it.length).map((Q,Yt)=>[Pt.r,Pt.g,Pt.b][Yt%3]),3)),yt.setAttribute("uv",new tt(new Float32Array(it.length/3*2),2)),l.push(yt)},Ft=L!=="glass"&&N>17&&S>150&&!v.part&&at(C,I,7)<.45;if(Ft){let et=st*(1+Math.floor(at(C,I,9)*2)),J=Math.sqrt(S/Math.PI),Y=Math.max(.55,1-1.8/J);Le(O,Wt,ht-et),Le(O.map(P=>[g+(P[0]-g)*Y,y+(P[1]-y)*Y]),ht-et,ht)}else Le(O,Wt,ht);if(L==="wood"){let et=0,J=0;for(let vt=0;vt<O.length;vt++){let Ot=O[vt],Xt=O[(vt+1)%O.length],hn=Math.hypot(Xt[0]-Ot[0],Xt[1]-Ot[1]);hn>J&&(J=hn,et=vt)}let Y=O[et],P=O[(et+1)%O.length],D=(P[0]-Y[0])/J,U=(P[1]-Y[1])/J,B=-U,z=D,H=1e9,G=-1e9,W=1e9,X=-1e9;for(let vt of O){let Ot=(vt[0]-g)*D+(vt[1]-y)*U,Xt=(vt[0]-g)*B+(vt[1]-y)*z;H=Math.min(H,Ot),G=Math.max(G,Ot),W=Math.min(W,Xt),X=Math.max(X,Xt)}let nt=.35;H-=nt,G+=nt,W-=nt,X+=nt;let K=(vt,Ot)=>[g+D*vt[0]+B*vt[1],Ot,y+U*vt[0]+z*vt[1]],mt=at(C,I,60)<.3,it=Math.min(2.2,(X-W)*(mt?.18:.3)),Lt=[],yt=(vt,Ot,Xt)=>{Lt.push(...vt,...Ot,...Xt,...vt,...Xt,...Ot)},Q=ht-.1;if(mt){let vt=K([H,W],Q),Ot=K([G,W],Q),Xt=K([G,X],Q+it),hn=K([H,X],Q+it);yt(vt,Ot,Xt),yt(vt,Xt,hn),yt(K([H,W],Q),K([H,X],Q),hn),yt(K([G,W],Q),Xt,K([G,X],Q)),yt(K([H,X],Q),K([G,X],Q),Xt),yt(K([H,X],Q),Xt,hn)}else{let vt=(W+X)/2,Ot=K([H,vt],Q+it),Xt=K([G,vt],Q+it);yt(K([H,W],Q),K([G,W],Q),Xt),yt(K([H,W],Q),Xt,Ot),yt(K([G,X],Q),K([H,X],Q),Ot),yt(K([G,X],Q),Ot,Xt),yt(K([H,W],Q),Ot,K([H,X],Q)),yt(K([G,W],Q),K([G,X],Q),Xt)}let Yt=new xt;Yt.setAttribute("position",new tt(Lt,3)),Yt.computeVertexNormals(),Yt.setAttribute("uv",new tt(new Float32Array(Lt.length/3*2),2));let Rt=new ot([9343636,8224900,10791082,6055536,4869200,7233106,10133148,8022622][Math.floor(at(C,I,61)*8)]).multiplyScalar(.85+.3*at(C,I,62));Yt.setAttribute("color",new tt(new Float32Array(Lt.length).map((vt,Ot)=>[Rt.r,Rt.g,Rt.b][Ot%3]),3)),a.push(Yt)}if(M<380&&L!=="glass"&&!v.part&&N<40&&S>40){let et=-1,J=0;for(let Y=0;Y<O.length;Y++){let P=O[Y],D=O[(Y+1)%O.length],U=D[0]-P[0],B=D[1]-P[1],z=Math.hypot(U,B);if(z<5)continue;let H=B/z,G=-U/z,W=10-P[0],X=-8-P[1],nt=(H*W+G*X)/Math.hypot(W,X);nt>et&&(et=nt,J=Y)}if(et>0){let Y=O[J],P=O[(J+1)%O.length],D=Math.hypot(P[0]-Y[0],P[1]-Y[1]),U=(P[0]-Y[0])/D,B=(P[1]-Y[1])/D,z=B,H=-U,G=(W,X,nt,K,mt,it,Lt)=>{let yt=new ut(W,X,nt);yt.rotateY(Math.atan2(U,B)-Math.PI/2),yt.translate(K,mt,it),yt.deleteAttribute("uv"),yt.setAttribute("uv",new tt(new Float32Array(yt.attributes.position.count*2),2));let Q=new ot(Lt);yt.setAttribute("color",new tt(new Float32Array(yt.attributes.position.count*3).map((Yt,Rt)=>[Q.r,Q.g,Q.b][Rt%3]),3)),u.push(yt)};for(let W of[.15+at(C,I,15)*.2,.6+at(C,I,16)*.3]){let X=Y[0]+U*D*W+z*.18,nt=Y[1]+B*D*W+H*.18;G(.12,N,.12,X,E+N/2,nt,at(C,I,17)<.5?9211014:7237740)}if(at(C,I,18)<.4&&N<26){let W=Y[0]+U*(D-1.3)+z*1,X=Y[1]+B*(D-1.3)+H*1,nt=at(C,I,19)<.5?7305844:9078912,K=Math.max(1,Math.floor(N/3.1));for(let mt=1;mt<=K;mt++){let it=E+mt*3.1;G(2.4,.12,1.6,W,it,X,nt),G(2.4,1,.06,W+z*.8,it+.55,X+H*.8,nt)}for(let[mt,it]of[[-1.15,-.75],[1.15,-.75],[-1.15,.75],[1.15,.75]])G(.1,N,.1,W+U*mt+z*it,E+N/2,X+B*mt+H*it,nt)}}}if(M<500&&!v.part&&k===0&&L!=="old"&&L!=="wood"&&S>80&&N>9)for(let et=0;et<O.length;et++){let J=O[et],Y=O[(et+1)%O.length],P=Math.hypot(Y[0]-J[0],Y[1]-J[1]);if(P<2.5)continue;let D=(Y[0]-J[0])/P,U=(Y[1]-J[1])/P,B=U,z=-D,H=L==="glass"?5.5:3.6,G=(J[0]+Y[0])/2+B*.08,W=(J[1]+Y[1])/2+z*.08,X=new _e(P,H+.6);X.rotateY(Math.atan2(B,z)),X.translate(G,E-.6+(H+.6)/2,W);let nt=X.attributes.uv;for(let K=0;K<nt.count;K++)nt.setXY(K,nt.getX(K)*P/(L==="glass"?12:9),nt.getY(K));o.push(X.toNonIndexed())}if(M<480&&N<45&&L!=="glass"&&!v.part&&at(C,I,12)<.38){let et=-1,J=0;for(let Y=0;Y<O.length;Y++){let P=O[Y],D=O[(Y+1)%O.length],U=D[0]-P[0],B=D[1]-P[1],z=Math.hypot(U,B);if(z<4)continue;let H=B/z,G=-U/z,W=10-P[0],X=-8-P[1],nt=(H*W+G*X)/Math.hypot(W,X);nt>et&&(et=nt,J=Y)}if(et>.2){let Y=O[J],P=O[(J+1)%O.length],D=Math.hypot(P[0]-Y[0],P[1]-Y[1]),U=(P[0]-Y[0])/D,B=(P[1]-Y[1])/D,z=B,H=-U,G=Math.min(N-5,3+at(C,I,13)*5),W=E+3.2+G/2,X=Y[0]+U*.7+z*.55,nt=Y[1]+B*.7+H*.55,K=new _e(.9,G);K.rotateY(Math.atan2(U,B)),K.translate(X,W,nt);let mt=Math.floor(at(C,I,14)*8),it=K.attributes.uv;for(let Lt=0;Lt<it.count;Lt++)it.setXY(Lt,(mt+it.getX(Lt))/8,it.getY(Lt));s.push(K.toNonIndexed())}}if(M<700&&S>40&&!v.part){let et=Math.min(6,1+Math.floor(S/150));for(let J=0;J<et;J++){let Y=O[Math.floor(at(g,y,10+J)*O.length)],P=.25+.5*at(g,y,20+J),D=g+(Y[0]-g)*P,U=y+(Y[1]-y)*P,B=J===0&&S>200,z=B?3+at(g,y,30)*4:.8+at(g,y,31+J)*1.2,H=B?2.4+at(g,y,32)*1.5:.7+at(g,y,33+J)*.6,G=new ut(z,H,B?z*.8:z*.6);G.rotateY(at(g,y,34)*3),G.translate(D,ht+H/2,U);let W=new ot(B?10525844:12763320).multiplyScalar(.85+.2*at(g,y,35+J));G.deleteAttribute("uv"),G.setAttribute("uv",new tt(new Float32Array(G.attributes.position.count*2),2)),G.setAttribute("color",new tt(new Float32Array(G.attributes.position.count*3).map((X,nt)=>[W.r,W.g,W.b][nt%3]),3)),u.push(G)}}let At=(et,J,Y,P,D,U,B,z)=>{let H=new ut(et,J,Y);H.rotateY(B),H.translate(P,D,U),H.deleteAttribute("uv"),H.setAttribute("uv",new tt(new Float32Array(H.attributes.position.count*2),2));let G=z instanceof ot?z:new ot(z);H.setAttribute("color",new tt(new Float32Array(H.attributes.position.count*3).map((W,X)=>[G.r,G.g,G.b][X%3]),3)),u.push(H)},le=(et,J,Y,P,D,U)=>{let B=new Ht(et,et,J,10);B.translate(Y,P,D),B.deleteAttribute("uv"),B.setAttribute("uv",new tt(new Float32Array(B.attributes.position.count*2),2));let z=new ot(U);B.setAttribute("color",new tt(new Float32Array(B.attributes.position.count*3).map((H,G)=>[z.r,z.g,z.b][G%3]),3)),u.push(B.toNonIndexed())};if(M<900&&!v.part){let et=Ft?O.map(P=>{let D=Math.sqrt(S/Math.PI),U=Math.max(.55,1-1.8/D);return[g+(P[0]-g)*U,y+(P[1]-y)*U]}):O,J=L==="glass"?new ot(6975604):f.clone().multiplyScalar(.9),Y=L==="glass"?2.2:.9+.4*at(C,I,40);for(let P=0;P<et.length;P++){let D=et[P],U=et[(P+1)%et.length],B=Math.hypot(U[0]-D[0],U[1]-D[1]);B<.5||At(B+.2,Y,.22,(D[0]+U[0])/2,ht+Y/2,(D[1]+U[1])/2,Math.atan2(U[0]-D[0],U[1]-D[1])+Math.PI/2,J)}if(L!=="glass"&&S>40&&S<500&&at(C,I,41)<.4){let P=g+(at(C,I,42)-.5)*2,D=y+(at(C,I,43)-.5)*2;le(.85,1.5,P,ht+1.2+.75,D,12105390);for(let[U,B]of[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]])At(.1,1.2,.1,P+U,ht+.6,D+B,0,7105640)}if(N>24&&at(C,I,44)<.35){let P=g+(at(C,I,45)-.5)*3,D=y+(at(C,I,46)-.5)*3,U=3+at(C,I,47)*6;le(.05,U,P,ht+U/2,D,9079430)}if(L!=="glass"&&M<600&&N<40&&at(C,I,48)<.12){let P=at(C,I,49)*3;At(5.5,2.4,.15,g,ht+2.6,y,P,[15263456,12073518,2775690][Math.floor(at(C,I,50)*3)]);for(let D of[-2.2,0,2.2])At(.12,1.4,.12,g+Math.cos(P)*D,ht+.7,y-Math.sin(P)*D,P,5921366)}}if((L==="flats"||L==="wood")&&M<360&&!v.part){let et=-1,J=0;for(let Y=0;Y<O.length;Y++){let P=O[Y],D=O[(Y+1)%O.length],U=D[0]-P[0],B=D[1]-P[1],z=Math.hypot(U,B);if(z<(L==="wood"?3:5))continue;let H=B/z,G=-U/z,W=10-P[0],X=-8-P[1],nt=(H*W+G*X)/Math.hypot(W,X);nt>et&&(et=nt,J=Y)}if(et>0){let Y=O[J],P=O[(J+1)%O.length],D=Math.hypot(P[0]-Y[0],P[1]-Y[1]),U=(P[0]-Y[0])/D,B=(P[1]-Y[1])/D,z=B,H=-U,G=Math.atan2(U,B)-Math.PI/2,W=(Y[0]+P[0])/2,X=(Y[1]+P[1])/2,nt=Math.floor((ht-E)/st);for(let K=1;K<nt;K++){let mt=E+.8+K*st;if(L==="wood"){if(at(C,I+K,52)<.3)continue;let it=Math.min(D-.6,3.6);At(it,.08,.8,W+z*.4,mt,X+H*.4,G,9079428),At(it,.05,.05,W+z*.8,mt+.95,X+H*.8,G,10132632);for(let Lt of[-it/2,0,it/2])At(.04,.95,.04,W+U*Lt+z*.8,mt+.48,X+B*Lt+H*.8,G,10132632);At(it*.9,.035,.035,W+z*.55,mt+1.75,X+H*.55,G,13158592),at(C,I+K,53)<.6&&At(.75,.55,.28,W+U*(it/2-.5)+z*.3,mt+.32,X+B*(it/2-.5)+H*.3,G,13947594);continue}At(D-.4,.16,1,W+z*.5,mt,X+H*.5,G,14210768),At(D-.4,1,.1,W+z*1,mt+.55,X+H*1,G,f.clone().lerp(new ot(15789800),.5));for(let it=-D/2+1;it<D/2-1;it+=lt)at(C+it,I+K,51)<.35&&At(.8,.55,.3,W+U*it+z*.35,mt+.36,X+B*it+H*.35,G,13684422)}}}p++}let m=new Ut,x=(v,b)=>{for(let g=0;g<v.length;g+=500){let y=je(v.slice(g,g+500),!1);if(!y)continue;let M=new pt(y,b);M.castShadow=!0,M.receiveShadow=!0,m.add(M)}};["glass","office","flats","old","tile","wood"].forEach((v,b)=>{for(let g=0;g<3;g++){let y=new Et({vertexColors:!0,map:Tf(v,11+b*7+g*101),roughness:v==="glass"?.06:.85,metalness:v==="glass"?.75:0});y.name="facade_"+v,y.userData.weather=v==="wood"?.45:v==="old"?.15:.06,x(i[v+g],y)}});{let v=new Et({vertexColors:!0,roughness:.75,metalness:.15,side:ye});v.userData.weather=.8,x(a,v)}x(s,Mf()),x(o,Sf());{let v=new Et({vertexColors:!0,roughness:.9});v.userData.weather=.3,x(l,v)}{let v=new Et({vertexColors:!0,roughness:.7,metalness:.1});v.userData.weather=.15,x(u,v)}return console.log("town:",p,"buildings"),m}function Ga(){let r=new Ut,t=Jt("#b3aea4"),e=Jt("#8f8a82",!1),n=Mt(4934215,{map:"asphalt_02",rough:.9}),i=Jt("#8a857c"),s=new Map,o=(c,h,d,f,p,m,x)=>{let _=new ut(Math.abs(p-h),Math.abs(m-d),Math.abs(x-f),Math.max(1,Math.ceil(Math.abs(p-h)/3)),1,Math.max(1,Math.ceil(Math.abs(x-f)/3)));_.translate((h+p)/2,(d+m)/2,(f+x)/2);let v=_.attributes.position,b=_.attributes.normal,g=_.attributes.uv;for(let M=0;M<v.count;M++){let S=Math.abs(b.getY(M)),T=Math.abs(b.getX(M));g.setXY(M,(S>.5?v.getX(M):T>.5?v.getZ(M):v.getX(M))/3,(S>.5?v.getZ(M):v.getY(M))/3)}let y=s.get(c);y||(y=[],s.set(c,y)),y.push(_.toNonIndexed())},a=St.z0-14,l=St.z1+4;o(e,St.x0,zt-1.6,a,St.x1,zt-.25,l),o(n,St.x0+3.6,zt-.3,a,St.x1-3.6,zt-.1,l);for(let[c,h]of[[St.x0,St.x0+3.6],[St.x1-3.6,St.x1]])o(i,c,zt-.3,a,h,zt,l);for(let c of[St.x0+.15,St.x1-.15]){o(t,c-.22,zt,a,c+.22,zt+.35,l),o(t,c-.25,zt+.95,a,c+.25,zt+1.18,l);for(let h=a+.6;h<l;h+=1.25)o(t,c-.16,zt+.35,h-.18,c+.16,zt+.95,h+.18);for(let h=a+4;h<l;h+=18)o(t,c-.4,zt,h-.45,c+.4,zt+1.5,h+.45)}let u=Mt(3092787,{rough:.5,metal:.5});for(let c=a+4;c<l;c+=36)for(let h of[St.x0+.15,St.x1-.15]){let d=new Ht(.09,.12,4.2,8);d.translate(h,zt+1.5+2.1,c);let f=s.get(u);f||(f=[],s.set(u,f)),f.push(d.toNonIndexed());let p=new ut(.5,.5,.5);p.translate(h,zt+5.9,c),f.push(p.toNonIndexed())}{let f=Gt+3.2,p=[],m=[],x=[],_=32;for(let g=0;g<=_;g++){let y=g/_,M=0-64/2+64*y,S=f+11*(1-Math.pow(2*y-1,2));for(let T of[St.x0+.6,St.x1-.6])p.push(T,S,M),x.push(T/3,M/3)}for(let g=0;g<_;g++){let y=g*2,M=y+1,S=y+2,T=y+3;m.push(y,S,M,M,S,T)}let v=new xt;v.setAttribute("position",new tt(p,3)),v.setAttribute("uv",new tt(x,2)),v.setIndex(m),v.computeVertexNormals();let b=t.clone();b.side=ye,r.add(new pt(v,b));for(let g of[St.x0+.6,St.x1-.6])for(let y=0;y<_;y++){let M=(y+.5)/_,S=0-64/2+64*M,T=f+11*(1-Math.pow(2*M-1,2));o(t,g-.5,T-1.2,S-64/_/2-.05,g+.5,T+.3,S+64/_/2+.05),y%3===1&&T<zt-3&&o(t,g-.45,T,S-.5,g+.45,zt-1.6,S+.5)}for(let g of[0-64/2,0+64/2])o(e,St.x0,Gt-1,g-3,St.x1,zt-1.6,g+3)}for(let[c,h]of s)Ie(r,c,h,400);return r.traverse(c=>{c instanceof pt&&(c.castShadow=!0,c.receiveShadow=!0)}),ys(-(St.z1+4),St.x0+.5,-(St.z0-14),St.x1+.1,zt),r}function Va(r,t){let e=kt(91),n=[],i=r.riverN.offset(19,2);for(let f=i.project(-60,-50).s;f<i.project(330,120).s;f+=13+e()*9){let p=i.at(f);n.push({x:p.x,z:p.z,h:6+e()*4,w:2.2+e()*1.6,tone:e()<.35?"autumn":"green"})}let s=r.maruB.offset(7,2);for(let f=s.project(40,-14).s;f<s.project(75,25).s;f+=9+e()*8){let p=s.at(f);n.push({x:p.x,z:p.z,h:1.2+e()*1.5,w:1.5+e()*1.5,tone:e()<.25?"autumn":"dark"})}for(let[f,p]of[[-30,62],[-18,66],[40,70],[70,78],[100,92]])n.push({x:f,z:p,h:7+e()*4,w:3+e()*2,tone:"green"});let o=[[],[],[],[]],a=[[],[],[],[]],l=[],u=new Ht(.09,.16,1,6);u.translate(0,.5,0);for(let f of n){let p=f.x>-12&&f.x<82&&f.h<7?ct-.4+Math.max(0,t.height(f.x,f.z)-ct)*.5:t.height(f.x,f.z);l.push(ci(u,f.x,p,f.z,1.6,f.h*.55,1.6));let m=f.tone==="autumn"?a:o,x=10+Math.floor(e()*7);for(let _=0;_<x;_++){let v=e()*6.283,b=.45+e()*.45,g=f.w*(.35+e()*.6),y=f.x+Math.cos(v)*g,M=f.z+Math.sin(v)*g,S=p+f.h*b,T=Math.hypot(g,f.h*b-f.h*.45),E=new Ht(.03,.07,T,5);E.translate(0,T/2,0),l.push(ci(E,f.x,p+f.h*.45,f.z,1,1,1,-v,-Math.atan2(g,f.h*b-f.h*.45)));let R=f.w*(.22+e()*.25),C=f.h*(.1+e()*.12),I=[[],[],[],[]];Ta(I,e,y,S-C*.3,M,R,C,R*(.7+e()*.5));let F=f.tone==="autumn"?.35:.75;I.forEach((N,k)=>{for(let w of N)e()<F&&m[k].push(w)});for(let N=0;N<4;N++){let k=new Ht(.012,.025,R*.6,4);k.translate(0,R*.3,0),l.push(ci(k,y,S-C*.2,M,1,1,1,e()*6.28,(e()-.5)*2.2))}}}let c=new Ut,h=[2372380,3821354,5203510,6781002],d=[4863526,7228464,9070136,8024134];return o.forEach((f,p)=>vs(c,Zr(h[p]),f)),a.forEach((f,p)=>vs(c,Zr(d[p]),f)),vs(c,new Et({color:3879208,roughness:.9}),l),c.traverse(f=>{f instanceof pt&&(f.castShadow=!0,f.receiveShadow=!0)}),c}var Af={trunk:15,primary:14,secondary:12,tertiary:9,unclassified:6,residential:5.5,living_street:4.5,service:3.5,pedestrian:5};function Ha(r,t,e,n){let i=new Ut,s=Mt(5986902,{map:"asphalt_02",rough:.92}),o=Mt(12434098,{rough:.8}),a=Mt(14211282,{rough:.5,metal:.3}),l=[],u=[],c=[];for(let h of r.roads){let d=Af[h.k];if(!d||h.bridge)continue;let f=(h.id===254325088?t.sotobori.pts:h.g).filter(b=>Math.hypot(b[0],b[1])<700);if(f.length<2)continue;let p=new me(f);if(p.len<4)continue;let m=h.id===254325088,x=b=>{let g=p.at(b),y=e.height(g.x,g.z);return(m&&g.x>0&&g.x<80?Math.max(y,10.8):y)+.06},_=-1,v=b=>{if(_>=0&&b-_>2&&(l.push(wt(p,[[d/2,0],[-d/2,0]],x,{s0:_,s1:b,step:3,tile:6})),d>=9))for(let g of[d/2-.4,-(d/2-.4)])u.push(wt(p,[[g+.08,.01],[g-.08,.01]],x,{s0:_,s1:b,step:3}));_=-1};for(let b=0;b<=p.len;b+=2){let g=p.at(b);n(g.x,g.z)?v(b):_<0&&(_=b)}v(p.len);for(let b=0;b<=p.len;b+=2){let g=p.at(b);if(Math.hypot(g.x,g.z)>300||n(g.x,g.z))continue;let y=Math.min(d,8)/2,M=h.id===254325088&&g.x>0&&g.x<80?Math.max(e.height(g.x,g.z),10.8):e.height(g.x,g.z);ys(-g.z-y,g.x-y,-g.z+y,g.x+y,M)}}{let h=t.riverN.offset(13.5,2),d=h.project(-60,-40).s,f=h.project(-8,-40).s,p=m=>{let x=h.at(m);return e.height(x.x,x.z)};for(let m of[.75,.4])c.push(wt(h,[[.04,m-.05],[.04,m+.05],[-.04,m+.05],[-.04,m-.05]],p,{s0:d,s1:f,step:2,closed:!0}));for(let m of ve(h,2,d,f)){let x=new ut(.08,.85,.08);x.translate(m.x,p(m.s)+.42,m.z),c.push(x.toNonIndexed())}}return Ie(i,s,l,300),Ie(i,o,u,300),Ie(i,a,c,300),i.traverse(h=>{h instanceof pt&&(h.receiveShadow=!0,h.castShadow=!1)}),i}function Ef(r,t){let e=document.createElement("canvas");e.width=1024,e.height=128;let n=e.getContext("2d"),i=1024,s=128,o=kt(r.length*7+(t?1:0)),a=m=>s*(1-(m-1.05)/2.55),l=r==="maru"?18:20,u=m=>(m/l+.5)*i;if(r==="maru"){n.fillStyle="#b8231d",n.fillRect(0,0,i,s);let m=n.createLinearGradient(0,0,0,s);m.addColorStop(0,"rgba(255,255,255,.08)"),m.addColorStop(.7,"rgba(0,0,0,0)"),m.addColorStop(1,"rgba(30,15,10,.35)"),n.fillStyle=m,n.fillRect(0,0,i,s)}else{n.fillStyle="#b9bcbb",n.fillRect(0,0,i,s);for(let m=0;m<500;m++)n.fillStyle=`rgba(${o()<.5?"255,255,255":"60,60,60"},${.04+o()*.05})`,n.fillRect(o()*i,o()*s,20+o()*120,1);for(let m=-l/2;m<l/2;m+=2.5)n.fillStyle="rgba(80,80,80,.15)",n.fillRect(u(m),0,1,s)}let c=r==="maru"?[-5.8,0,5.8]:[-6.9,-2.3,2.3,6.9],h=a(3.05),d=a(1.95),f=[-l/2+(t?2.4:.9),...c.flatMap(m=>[m-.75,m+.75]),l/2-(t?2.4:.9)];for(let m=0;m<f.length;m+=2){let x=f[m]+.25,_=f[m+1]-.25;if(_-x<.5)continue;n.fillStyle="#1c2428",n.fillRect(u(x),h,u(_)-u(x),d-h),n.fillStyle="rgba(210,220,215,.18)",n.fillRect(u(x),h,u(_)-u(x),(d-h)*.25);let v=Math.max(1,Math.round((_-x)/1.6));for(let b=1;b<v;b++)n.fillStyle=r==="maru"?"#8c1d18":"#9fa3a2",n.fillRect(u(x+(_-x)*b/v)-2,h,4,d-h)}for(let m of c){n.fillStyle=r==="maru"?"#a71f1a":"#aeb1b0",n.fillRect(u(m-.68),a(3.15),u(m+.68)-u(m-.68),a(1.05)-a(3.15)),n.fillStyle="rgba(30,30,30,.7)",n.fillRect(u(m),a(3.15),2,a(1.05)-a(3.15));for(let x of[-1,1])n.fillStyle="#1c2428",n.fillRect(u(m+x*.36)-14,a(2.95),28,a(1.9)-a(2.95));n.strokeStyle="rgba(20,20,20,.6)",n.lineWidth=2,n.strokeRect(u(m-.68),a(3.15),u(m+.68)-u(m-.68),a(1.05)-a(3.15))}if(r==="chuo"||r==="sobu"){let m=r==="chuo"?"#e8641c":"#f2c21a";n.fillStyle=m,n.fillRect(0,a(1.92),i,a(1.6)-a(1.92)),r==="chuo"&&(n.fillStyle=m,n.fillRect(0,a(3.42),i,a(3.3)-a(3.42)));for(let x of c)n.fillStyle=m,n.fillRect(u(x-.68),a(1.92),u(x+.68)-u(x-.68),a(1.6)-a(1.92))}else{n.strokeStyle="#f4f1ea",n.lineWidth=7,n.beginPath();for(let m=0;m<=i;m+=4){let x=a(1.82)+Math.sin(m/i*Math.PI*4)*6;m?n.lineTo(m,x):n.moveTo(m,x)}n.stroke(),n.fillStyle="#9a9c9c",n.fillRect(0,0,i,a(3.45))}for(let m=0;m<120;m++)n.fillStyle=`rgba(50,40,30,${.04+o()*.06})`,n.fillRect(o()*i,a(1.25)+o()*10,30+o()*80,6+o()*12);for(let m=0;m<60;m++){let x=o()*i,_=10+o()*40,v=n.createLinearGradient(0,0,0,_);v.addColorStop(0,"rgba(40,40,40,.18)"),v.addColorStop(1,"rgba(40,40,40,0)"),n.fillStyle=v,n.fillRect(x,0,2+o()*4,_)}let p=new oe(e);return p.colorSpace=Ct,p.anisotropy=8,p}function Rf(r){let t=document.createElement("canvas");t.width=256,t.height=256;let e=t.getContext("2d");if(r==="maru"){e.fillStyle="#b8231d",e.fillRect(0,0,256,256),e.fillStyle="#141618",e.beginPath(),e.roundRect(18,34,220,118,26),e.fill(),e.fillStyle="#2e3a40",e.fillRect(36,46,184,70),e.fillStyle="rgba(255,255,255,.18)",e.fillRect(36,46,184,18),e.fillStyle="#f4f1ea",e.fillRect(0,190,256,7);for(let i of[52,204])e.fillStyle="#fff6dd",e.beginPath(),e.arc(i,170,9,0,7),e.fill()}else{e.fillStyle="#1a1d1f",e.fillRect(0,0,256,256),e.fillStyle="#2c3a42",e.fillRect(24,30,208,92),e.fillStyle="rgba(255,255,255,.16)",e.fillRect(24,30,208,22),e.fillStyle="#14181a",e.fillRect(120,30,16,92),e.fillStyle=r==="chuo"?"#e8641c":"#f2c21a",e.fillRect(0,150,256,26),e.fillStyle="#b9bcbb",e.fillRect(0,176,256,80);for(let i of[48,208])e.fillStyle="#fff6dd",e.fillRect(i-14,186,28,12);e.fillStyle="#2a1810",e.fillRect(96,8,64,16)}let n=new oe(t);return n.colorSpace=Ct,n}var Wa=new Map;function Un(r,t){let e=Wa.get(r);return e||(e=t(),Wa.set(r,e)),e}function Xa(r,t){let e=r==="maru"?18:20,n=r==="maru"?2.78:2.95,i=new Ut,s=Un("side"+r+t,()=>{let p=new Et({map:Ef(r,t),roughness:r==="maru"?.35:.3,metalness:r==="maru"?.1:.6});return p.userData.clean=!0,p}),o=Un("front"+r,()=>{let p=new Et({map:Rf(r),roughness:.35,metalness:.2});return p.userData.clean=!0,p}),a=Un("roof"+r,()=>new Et({color:r==="maru"?5593178:6974829,roughness:.7,metalness:.3})),l=Un("under",()=>new Et({color:2500650,roughness:.8,metalness:.3})),u=Un("wheel",()=>new Et({color:3814448,roughness:.6,metalness:.6})),c=Un("pant",()=>new Et({color:4869455,roughness:.5,metalness:.6})),h=new Map,d=(p,m)=>{m.attributes.uv||m.setAttribute("uv",new tt(new Float32Array(m.attributes.position.count*2),2));let x=h.get(p);x||(x=[],h.set(p,x)),x.push(m.index?m.toNonIndexed():m)},f=p=>{let m=[],x=[];for(let b=0;b<12;b++){let g=-e/2+e*b/12,y=-e/2+e*(b+1)/12,M=(S,T,E,R)=>{let C=(S-1.05)/2.55,I=(T-1.05)/2.55,F=b/12,N=(b+1)/12,k=[[E*p,S,g,F,C],[E*p,S,y,N,C],[R*p,T,y,N,I],[R*p,T,g,F,I]],w=p>0?[0,2,1,0,3,2]:[0,1,2,0,2,3];for(let L of w)m.push(k[L][0],k[L][1],k[L][2]),x.push(p>0?k[L][3]:1-k[L][3],k[L][4])};M(1.05,1.9,n/2-.06,n/2),M(1.9,3.45,n/2,n/2-.1),M(3.45,3.6,n/2-.1,n/2-.25)}let v=new xt;return v.setAttribute("position",new tt(m,3)),v.setAttribute("uv",new tt(x,2)),v.computeVertexNormals(),v};d(s,f(1)),d(s,f(-1));{let p=[];for(let _=0;_<8;_++){let v=-1+2*_/8,b=-1+2*(_+1)/8,g=v*(n/2-.25),y=b*(n/2-.25),M=3.6+.22*(1-v*v),S=3.6+.22*(1-b*b);p.push(g,M,-e/2,y,S,e/2,y,S,-e/2,g,M,-e/2,g,M,e/2,y,S,e/2)}let x=new xt;x.setAttribute("position",new tt(p,3)),x.computeVertexNormals(),d(a,x)}for(let p of[-1,1]){let m=t&&p>0,x=new _e(n,2.75);if(x.translate(0,1.05+2.75/2,0),p<0&&x.rotateY(Math.PI),x.translate(0,0,p*e/2),m){let _=x.attributes.position;for(let v=0;v<_.count;v++)_.getY(v)>2.5&&_.setZ(v,_.getZ(v)-p*.35);x.computeVertexNormals(),d(o,x)}else d(a,x),d(l,new ut(1.1,2.1,.3).translate(0,2.1,p*(e/2+.12)))}if(d(a,new ut(1.8,.3,3.6).translate(0,3.9,r==="maru"?0:-4)),r!=="maru"&&d(a,new ut(1.8,.38,3.6).translate(0,3.95,4)),r!=="maru"&&!t){d(c,new ut(1.6,.08,.9).translate(0,4.05,-6.5));for(let p of[-1,1]){let m=new Ht(.03,.03,1.3,4);m.rotateX(.9*p),m.translate(0,4.5,-6.5+p*.35),d(c,m)}d(c,new ut(1.9,.05,.08).translate(0,4.95,-6.5))}d(l,new ut(n-.4,.55,e-6).translate(0,.72,0));for(let p of[-e/2+2.6,e/2-2.6]){d(l,new ut(2.2,.45,2.6).translate(0,.5,p));for(let m of[-1.05,1.05])for(let x of[-.75,.75]){let _=new Ht(.42,.42,.13,12);_.rotateZ(Math.PI/2),_.translate(x,.42,p+m),d(u,_)}}for(let[p,m]of h){let x=je(m,!1);x&&i.add(new pt(x,p))}return i.traverse(p=>{p instanceof pt&&(p.castShadow=!0,p.receiveShadow=!0)}),{name:r+(t?"_cab":""),kind:r,cab:t,len:e,group:i}}function ws(r,t,e,n,i,s,o){let a=n*n/(2*i),l=n/i;return u=>{let c=u-s;if(c<-l){let m=t-a+(c+l)*n;return m<r?null:m}if(c<0){let m=c+l;return t-a+n*m-.5*i*m*m}if(c<o)return t;let h=c-o,d=22,f=d/i,p=h<f?t+.5*i*h*h:t+.5*i*f*f+d*(h-f);return p>e?null:p}}function qa(r){let e=(g,y)=>{let M=0,S=g.len;for(let T=0;T<40;T++){let E=(M+S)/2;g.at(E).x<y?M=E:S=E}return(M+S)/2},n=(g,y)=>{let M=0,S=g.len;for(let T=0;T<40;T++){let E=(M+S)/2;g.at(E).x>y?M=E:S=E}return(M+S)/2},i=r.maruA.reversed(),s=r.maruB,o=n(i,Nn),a=n(i,tn),l=e(s,Nn),u=e(s,tn),c=e(s,51)+108+5*.5,h=g=>{let y=c+11*g;return y<l-30||y>u+150?null:y},d=g=>{let y=g-78,M=a-20+(y>0?8*y+.12*y*y:8*y);return M<a-150||M>o+150?null:M},f=r.chuoN,p=r.chuoS.reversed(),m=r.sobuA,x=r.sobuB.reversed(),_=g=>y=>se(g.at(y).x),v=g=>y=>Dn(g.at(y).x);return{runs:[{kind:"maru",path:i,y:()=>ct,cars:6,len:18,gap:.5,visible:g=>g>a-16&&g<o+16,head:d},{kind:"maru",path:s,y:()=>ct,cars:6,len:18,gap:.5,visible:g=>g>l-16&&g<u+16,head:h},{kind:"chuo",path:f,y:_(f),cars:10,len:20,gap:.5,head:ws(e(f,-420),e(f,64),e(f,1200),16,1,-70,50)},{kind:"chuo",path:p,y:_(p),cars:10,len:20,gap:.5,head:ws(n(p,900),n(p,-128),n(p,-700),16,1,55,35)},{kind:"sobu",path:m,y:v(m),cars:10,len:20,gap:.5,head:ws(e(m,-420),e(m,62),e(m,1500),16,.9,-52,25)},{kind:"sobu",path:x,y:v(x),cars:10,len:20,gap:.5,head:ws(n(x,1100),n(x,-128),n(x,-700),15,.9,100,30)}],period:150}}function Ya(r,t){let e=[];for(let n of r.runs){let i=(t%r.period+r.period)%r.period;for(let s of[i-r.period,i,i+r.period]){let o=n.head(s);if(o!==null)for(let a=0;a<n.cars;a++){let l=o-a*(n.len+n.gap)-1.6,u=l-n.len+3.2;if(u<-50||l>n.path.len+50||n.visible&&!n.visible((l+u)/2))continue;let c=n.path.at(l),h=n.path.at(u),d=n.y(l),f=n.y(u),p=new A((c.x+h.x)/2,(d+f)/2,(c.z+h.z)/2),m=new A(c.x-h.x,d-f,c.z-h.z).normalize(),x=new A().crossVectors(m,new A(0,1,0)).normalize(),_=new A().crossVectors(x,m),v=new bt().makeBasis(x.multiplyScalar(-1),_,m).setPosition(p),b=a===0||a===n.cars-1;a===n.cars-1&&v.multiply(new bt().makeRotationY(Math.PI)),e.push({kind:n.kind,cab:b,front:a===0,m:v})}}}return e}function Cf(r){return(t,e,n)=>{if(t>-160&&t<300){let i=r.riverS.project(t,e);if(i.lat<0&&i.dist<80){let s=r.chuoS.project(t,e);if(s.lat>-4&&s.dist<60)return se(t)-.6}}if(t>-20&&t<82){let i=r.sotobori.project(t,e),s=r.maruA.project(t,e),o=r.maruB.project(t,e),a=s.lat>-7.5&&o.lat<7.5&&s.dist<30;if(i.dist<10&&i.lat>=-qt-1&&i.lat<qt+.5&&a&&t>8)return Math.min(n,ct-.5);if(i.dist<10&&i.lat>=-qt+1.5&&i.lat<qt+1)return Math.max(n,ct+4.5);let l=r.riverN.project(t,e);if(t>8&&i.lat<-qt+1.5&&l.lat>0&&l.dist<40&&s.lat>-11&&o.lat<9&&s.dist<30)return Math.min(n,ct-.5)}return n}}async function Za(r,t=()=>{},e={}){xa("summer");let[n,i,s,o,a,l]=await Promise.all([r.bin("dem_near.bin"),r.bin("dem_far.bin"),r.json("osm.json"),r.json("plateau.json"),r.image("photo_near.jpg"),r.image("photo_far.jpg")]);await _a(r.texture,e.normals),_s.length=0,qr.length=0,Yr(!0),await t("data");let u=new bs(Jr(n),Jr(i)),c=Ca(s),h=Na(c,u);u.override=Cf(c);let d=Ua(c);u.hole=(g,y)=>d(g,y)||g>St.x0+.5&&g<St.x1-.5&&y>St.z0-12&&y<St.z1+2&&u.raw(g,y)<17;let f=new Ut;f.add(Ra(u,Kr(a,640,u),Kr(l,5e3,u),e.detail??1)),await t("ground"),f.add(Fa(c,h)),f.add(Ba(c,(g,y)=>u.height(g,y))),f.add(Ga()),await t("rail");let p=(g,y)=>Math.hypot(g,y)<450||g>0&&Math.abs(Math.atan2(y,g)-.35)<.75,m=(g,y)=>{if(d(g,y))return!0;if(g>-170&&g<300){let M=c.riverS.project(g,y),S=c.chuoS.project(g,y);if(M.lat<.5&&S.lat>-2.5&&S.dist<70)return!0}return!1},x=o.buildings.map((g,y)=>({id:-1-y,key:g.id,g:g.g,h:g.h,lv:null,mh:null,ml:null,part:!1,k:"yes"})),_=(g,y)=>{if(g<40||g>330)return!1;let M=c.riverN.project(g,y);return M.lat>0&&M.lat<22&&M.dist<40};f.add(ka(x,u,m,{radius:2600,keep:p,riverside:_})),f.add(Va(c,u)),f.add(Ha(s,c,u,(g,y)=>u.hole(g,y))),Yr(!1),await t("town");let v=qa(c),b=[];for(let g of["chuo","sobu","maru"])for(let y of[!1,!0])b.push(Xa(g,y));return{world:f,ground:u,lines:c,models:b,timetable:v,walkways:[..._s],obstacles:[...qr]}}function $a(){let r=Pa,t=Math.cos(r.yaw),e=Math.sin(r.yaw);return{spawn:[r.x,r.z,Math.atan2(-t,-e),r.pitch],view:[1,0,r.y,r.fov],region:[-130,-170,660,380,Gt]}}function Ja(r,t){let e=new Float32Array(t.length*13);return t.forEach((n,i)=>{let s=r.findIndex(a=>a.kind===n.kind&&a.cab===n.cab),o=n.m.elements;e[i*13]=s;for(let a=0;a<3;a++)for(let l=0;l<4;l++)e[i*13+1+a*4+l]=o[l*4+a]}),e}var Pf=Number(globalThis.process?.env?.MAX_TEX??2048);function Ka(r,t){let e=document.createElement("canvas");return e.width=r,e.height=t,e}function ja(r){let t=r.image;if(!t)return null;let e=t.width,n=t.height;if(!e||!n)return null;if(!t.getContext&&!t.data){let i=Ka(e,n);return i.getContext("2d").drawImage(t,0,0),ja(Object.assign(Object.create(r),{image:i}))}if(t.getContext){let i=1;for(;Math.max(e*i,n*i)>Pf;)i/=2;let s=Math.max(1,Math.round(e*i)),o=Math.max(1,Math.round(n*i)),a=t;if(i<1){a=Ka(s,o);let u=a.getContext("2d");u.imageSmoothingQuality="high",u.drawImage(t,0,0,s,o)}let l=a.getContext("2d").getImageData(0,0,s,o).data;return{w:s,h:o,data:new Uint8Array(l.buffer,l.byteOffset,l.byteLength)}}if(t.data){let i=t.data,s=e*n,o=i.length/s,a=new Uint8Array(s*4),l=i instanceof Uint8Array||i instanceof Uint8ClampedArray?1:255;for(let c=0;c<s;c++)for(let h=0;h<4;h++){let d=h<o?i[c*o+h]*l:h===3?255:o===1?i[c*o]*l:0;a[c*4+h]=Math.max(0,Math.min(255,Math.round(d)))}let u=new Uint8Array(s*4);for(let c=0;c<n;c++)u.set(a.subarray((n-1-c)*e*4,(n-c)*e*4),c*e*4);return{w:e,h:n,data:u}}return console.warn("unreadable texture",r.name),null}async function Qa(r,t,e,n){let i=new Map,s=new Map,o=[],a=Object.keys(r);e.begin(a);let l=0,u=0;function c(b){if(!b)return-1;if(i.has(b))return i.get(b);let g=ja(b);if(!g)return i.set(b,-1),-1;let y=b.image,M=(b.wrapS===he?1:0)|(b.wrapT===he?2:0)|(b.colorSpace===Ct?4:0)|(y.getContext?b.flipY?8:0:8);return e.texture(g.w,g.h,M,b.name||b.userData.surface||"",g.data),i.set(b,l),l++}function h(b){if(s.has(b))return s.get(b);let g=b,y=g.color??new ot(1,1,1),M=g.emissive?g.emissive.clone().multiplyScalar(g.emissiveIntensity??1):new ot(0,0,0),S=new Int32Array([c(g.map),c(g.emissiveMap),c(g.alphaMap)]),T=new Float32Array([y.r,y.g,y.b,M.r,M.g,M.b,g.roughness??1,g.metalness??0,g.opacity??1,g.alphaTest??0]),E=(g.transparent?1:0)|(g.side===ye?2:0)|(g.side===ms?4:0)|(g.vertexColors?8:0)|(b instanceof an?16:0)|(g.depthWrite===!1?32:0)|(g.blending===wr?64:0);return e.material(T,S,E,JSON.stringify({type:b.type,name:b.name,...b.userData})),s.set(b,u),u++}let d=new Set;a.forEach((b,g)=>{let y=r[b];y.updateMatrixWorld(!0),y.traverseVisible(M=>{if(!(M instanceof pt)||M instanceof Kn)return;if(Array.isArray(M.material)){d.add("multi-material "+M.name);return}!(M.material instanceof Et)&&!(M.material instanceof an)&&d.add(M.material.type+" "+(M.material.name||M.name));let S=M instanceof An?M.count:1;for(let T=0;T<S;T++)o.push({era:g,mesh:M,instance:M instanceof An?T:-1})})});for(let b of d)console.warn("material kept as plain colour:",b);let f=new bt,p=new bt,m=new rt,x=new A,_=new ot,v=0;for(let{era:b,mesh:g,instance:y}of o){let M=g.geometry,S=M.attributes.position;if(!S)continue;M.attributes.normal||M.computeVertexNormals();let T=M.attributes.normal,E=M.attributes.uv,R=M.attributes.color,C=M.attributes.emissiveGain;f.copy(g.matrixWorld);let I=null;if(y>=0){let q=g;q.getMatrixAt(y,p),f.multiply(p),q.instanceColor&&(q.getColorAt(y,_),I=_)}m.getNormalMatrix(f);let F=S.count,N=M.index,k=N?N.count:F,w=h(g.material),L=new Float32Array(F*3),O=new Float32Array(F*3);for(let q=0;q<F;q++)x.fromBufferAttribute(S,q).applyMatrix4(f).toArray(L,q*3),x.fromBufferAttribute(T,q).applyNormalMatrix(m).toArray(O,q*3);let j=null,st=null,lt=null;if(E){j=new Float32Array(F*2);for(let q=0;q<F;q++)j[q*2]=E.getX(q),j[q*2+1]=E.getY(q)}if(R||I){st=new Float32Array(F*3);for(let q=0;q<F;q++)st[q*3]=R?R.getX(q):1,st[q*3+1]=R?R.getY(q):1,st[q*3+2]=R?R.getZ(q):1,I&&(st[q*3]*=I.r,st[q*3+1]*=I.g,st[q*3+2]*=I.b)}if(C){lt=new Float32Array(F);for(let q=0;q<F;q++)lt[q]=C.getX(q)}let Tt=new Uint32Array(k);for(let q=0;q<k;q++)Tt[q]=N?N.getX(q):q;if(f.determinant()<0)for(let q=0;q<k;q+=3){let Pt=Tt[q+1];Tt[q+1]=Tt[q+2],Tt[q+2]=Pt}await e.mesh({era:b,material:w,pos:L,nrm:O,uv:j,col:st,gain:lt,idx:Tt}),n&&await n(++v,o.length)}for(let b of t.obstacles)e.obstacle(b);for(let b of t.walkways)e.walkway(b);e.layout(t.layout.spawn,t.layout.view,t.layout.region)}var fi={path:""};async function tl(r){let t=await fetch(fi.path+"textures/"+r+".jpg");if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC textures/"+r+".jpg");let e=await createImageBitmap(await t.blob()),n=document.createElement("canvas");n.width=e.width,n.height=e.height,n.getContext("2d",{willReadFrequently:!0}).drawImage(e,0,0);let i=new Ce(n);return i.name=r,i.colorSpace=r.endsWith("_nor")?li:Ct,i.anisotropy=8,i.wrapS=i.wrapT=he,i.needsUpdate=!0,i}var el={bin:async r=>{let t=await fetch(fi.path+"data/"+r);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+r);return t.arrayBuffer()},json:async r=>{let t=await fetch(fi.path+"data/"+r);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+r);return t.json()},image:async r=>{let t=await fetch(fi.path+"data/"+r);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+r);let e=await createImageBitmap(await t.blob()),n=document.createElement("canvas");return n.width=e.width,n.height=e.height,n.getContext("2d",{willReadFrequently:!0}).drawImage(e,0,0),n},texture:tl};var io=null;function ol(){return io.wasmMemory?.buffer??io.HEAPU8.buffer}var As=null,Es=null;function mi(){let r=ol();return(!As||As.buffer!==r)&&(As=new Uint8Array(r)),As}function nl(){let r=ol();return(!Es||Es.buffer!==r)&&(Es=new Float32Array(r)),Es}var Me=r=>document.getElementById(r),so=document.getElementById("stage");function il(){let r=document,t=so;r.fullscreenElement||r.webkitFullscreenElement?(r.exitFullscreen||r.webkitExitFullscreen).call(r):(t.requestFullscreen||t.webkitRequestFullscreen).call(t)}var en=new URLSearchParams(location.search),Rs=["overcast","clear"],un=Rs.includes(en.get("sky")??"")?en.get("sky"):"clear",gi=un==="clear"?"clear":"day",sl=[gi],If={day:"\u66C7\u308A\u306E\u5348\u5F8C",clear:"\u6674\u308C\u305F\u5348\u5F8C"},al={day:["data/sky_overcast.bin",.5],clear:["data/sky_clear.bin",.5]},Lf=gi,ll=Me("status"),Df=Me("bar");function cn(r,t){Df.style.width=Math.round(r)+"%",t&&(ll.textContent=t)}var di=()=>new Promise(r=>setTimeout(r,0));async function no(r){let t=await fetch(r);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+r);return new Uint8Array(await t.arrayBuffer())}var ro=class{constructor(t,e){this.M=t;this.skies=e}put(t){if(!t)return 0;let e=new Uint8Array(t.buffer,t.byteOffset,t.byteLength),n=this.M._malloc(Math.max(4,e.length));return mi().set(e,n),n}begin(t){this.M.ccall("tp_begin",null,["string"],[t.join(",")]),t.forEach((e,n)=>{let i=al[e];if(!i)return;let s=this.put(this.skies[e]);this.M._tp_sky(n,s,this.skies[e].length,i[1]),this.M._free(s)})}texture(t,e,n,i,s){let o=this.put(s);this.M.ccall("tp_texture","number",["number","number","number","string","number"],[t,e,n,i,o]),this.M._free(o)}material(t,e,n,i){let s=this.put(t),o=this.put(e);this.M.ccall("tp_material","number",["number","number","number","string"],[s,o,n,i]),this.M._free(s),this.M._free(o)}mesh(t){let e=[t.pos,t.nrm,t.uv,t.col,t.gain,t.idx].map(n=>this.put(n));this.M._tp_mesh(t.era,t.material,t.pos.length/3,t.idx.length,...e);for(let n of e)n&&this.M._free(n)}obstacle(t){this.M._tp_obstacle(t.x,t.z,t.w,t.d,t.y0,t.y1)}walkway(t){this.M._tp_walkway(t.x0,t.z0,t.x1,t.z1,t.y0,t.y1,t.axis)}layout(t,e,n){this.M._tp_layout(t[0],t[1],t[2],t[3],e[0],e[1],e[2],e[3]),this.M._tp_region(n[0],n[1],n[2],n[3],n[4])}};async function Nf(){cn(1,"WASM \u3092\u8AAD\u307F\u8FBC\u307F\u4E2D");let[r,...t]=await Promise.all([createKanda(),...sl.map(f=>no(al[f][0]))]);io=r,r._tp_threads(KANDA_THREADS),cn(5,"\u5730\u5F62\u3068\u753A\u3092\u7D44\u307F\u7ACB\u3066\u4E2D"),await di();let e=["data","ground","rail","town"],n={data:"\u30C7\u30FC\u30BF",ground:"\u5730\u5F62",rail:"\u795E\u7530\u5DDD\u3068\u7DDA\u8DEF",town:"\u753A\u3068\u6728"},{world:i,models:s,timetable:o,walkways:a,obstacles:l}=await Za(el,async f=>{let p=e.indexOf(f);cn(5+(p+1)*9,"\u7D44\u307F\u7ACB\u3066\u4E2D: "+(n[f]??f)),await di()}),u={[gi]:i};for(let f of s)u["car:"+f.name]=f.group;Cs={models:s,timetable:o},cn(42,"WASM \u306B\u6E21\u3057\u3066\u3044\u307E\u3059"),await di();let c={};sl.forEach((f,p)=>c[f]=t[p]);let h=new ro(r,c),d=performance.now();await Qa(u,{obstacles:l,walkways:a,layout:$a()},h,async(f,p)=>{performance.now()-d>60&&(cn(42+40*f/p),d=performance.now(),await di())});try{let[f,p,m]=await Promise.all([fetch(`data/clouds_${un}.json`).then(T=>T.json()),fetch(`data/clouds_${un}.webp`).then(T=>T.blob()).then(T=>createImageBitmap(T)),no(`data/clouds_${un}_clear.bin`)]),x=f.w,_=f.h,v=document.createElement("canvas");v.width=x,v.height=2*_;let b=v.getContext("2d",{willReadFrequently:!0});b.drawImage(p,0,0);let g=b.getImageData(0,0,x,2*_).data,y=new Uint8Array(x*_*4);for(let T=0;T<x*_;T++){let E=T*4;y[E]=g[E],y[E+1]=g[E+1],y[E+2]=g[E+2],y[E+3]=g[(x*_+T)*4]}let M=r._malloc(y.length),S=r._malloc(m.length);mi().set(y,M),mi().set(m,S),r.ccall("tp_clouds","number",["string","number","number","number","number","number","number","number","number"],[gi,M,x,_,f.e0,f.e1,f.scale,S,m.length]),r._free(M),r._free(S)}catch(f){console.warn("no clouds",f)}try{let f=await no(`data/gi_${un}.bin`),p=r._malloc(f.length);mi().set(f,p),r._tp_gi(p,f.length),r._free(p)}catch(f){console.warn("no gi.bin",f)}cn(85,"\u5149\u3068\u5F71\u3092\u8A08\u7B97\u4E2D\uFF08\u7A7A\u306E\u898B\u3048\u5177\u5408\u3068\u3001\u4E8B\u524D\u8A08\u7B97\u3057\u305F\u9593\u63A5\u5149\uFF09"),await di(),r.ccall("tp_finish",null,["string"],[Lf]),cn(100,""),Uf(r)}var Cs=null,pi={KeyW:0,KeyA:1,KeyS:2,KeyD:3,ShiftLeft:4,ShiftRight:4,KeyC:5,ArrowLeft:6,ArrowRight:7,ArrowUp:8,ArrowDown:9,KeyQ:10,KeyE:11};function rl(){let r=new URLSearchParams(location.search),t=Rs[(Rs.indexOf(un)+1)%Rs.length];t==="clear"?r.delete("sky"):r.set("sky",t),location.search=r.toString()}function Uf(r){let t=Me("view"),e=t.getContext("2d"),n=document.createElement("canvas"),i=!!(n.getContext("webgl2")||n.getContext("webgl")),s=!1;navigator.gpu?.requestAdapter().then(w=>{s=!!w},()=>{});let o=Me("engine"),a=0;document.body.classList.add("ready");let l=Me("info"),u=[.25,.33,.4,.5,.6,.75,1],c=Number(en.get("scale")??0)||.5,h=0,d=!en.get("scale"),f=(()=>{try{return localStorage.getItem("kanda_quality")}catch{return null}})(),p=en.has("quality")?en.get("quality")!=="0":f!=="0",m=()=>Math.min(2,window.devicePixelRatio||1),x=-1e9,_=.5,v=new Set;function b(w){p=w,c=w?m():_,h=performance.now();try{localStorage.setItem("kanda_quality",w?"1":"0")}catch{}Me("quality").textContent=w?"\u901F\u5EA6\u512A\u5148\u306B\u3059\u308B (G)":"\u753B\u8CEA\u512A\u5148\u306B\u3059\u308B (G)"}b(p),Me("quality").addEventListener("click",w=>{w.stopPropagation(),b(!p)}),Me("season").textContent=un==="overcast"?"\u6674\u308C\u306B\u3059\u308B (Y)":"\u66C7\u308A\u306B\u3059\u308B (Y)",Me("season").addEventListener("click",w=>{w.stopPropagation(),rl()});let g=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","KeyQ","KeyE"]);window.addEventListener("keydown",w=>{g.has(w.code)&&!w.metaKey&&!w.ctrlKey&&!w.altKey&&v.add(w.code)}),window.addEventListener("keyup",w=>v.delete(w.code)),window.addEventListener("blur",()=>v.clear()),window.addEventListener("mousemove",()=>{document.pointerLockElement===t&&(x=performance.now())}),window.addEventListener("pointermove",w=>{w.pointerType!=="mouse"&&(x=performance.now())});let y=en.get("perf")==="1";l.hidden=!y;let M=()=>{document.body.classList.remove("help"),t.requestPointerLock?.()};t.addEventListener("click",M),Me("help").addEventListener("click",M),window.addEventListener("mousemove",w=>{document.pointerLockElement===t&&r._tp_look(w.movementX,w.movementY)}),window.addEventListener("keydown",w=>{if(!(w.metaKey||w.ctrlKey||w.altKey)){if(w.code in pi){w.preventDefault(),r._tp_key(pi[w.code],1);return}w.repeat||(w.code==="KeyT"?C=0:w.code==="KeyR"?r._tp_restart():w.code==="KeyH"?document.body.classList.toggle("help"):w.code==="KeyF"?il():w.code==="KeyP"?(y=!y,l.hidden=!y):w.code==="KeyG"?b(!p):w.code==="KeyY"?rl():w.code==="Escape"&&document.body.classList.add("help"))}}),window.addEventListener("keyup",w=>{w.code in pi&&r._tp_key(pi[w.code],0)}),window.addEventListener("blur",()=>{for(let w of Object.values(pi))r._tp_key(w,0)}),Me("full").addEventListener("click",w=>{w.stopPropagation(),il()});let S=new Map;t.addEventListener("pointerdown",w=>{w.pointerType!=="mouse"&&(S.set(w.pointerId,{x:w.clientX,y:w.clientY}),document.body.classList.remove("help"),S.size>=2&&r._tp_key(0,1))}),t.addEventListener("pointermove",w=>{let L=S.get(w.pointerId);L&&(r._tp_look((w.clientX-L.x)*1.6,(w.clientY-L.y)*1.6),L.x=w.clientX,L.y=w.clientY)});let T=w=>{S.delete(w.pointerId),S.size<2&&r._tp_key(0,0)};t.addEventListener("pointerup",T),t.addEventListener("pointercancel",T);let E=performance.now(),R=40,C=Number(en.get("tt")??0),I=0,F=0,N=null;function k(w){let L=Math.min(.072,(w-E)/1e3);E=w,v.size&&(x=w),p&&(c=w-x<400?_:m());let O=Math.max(1,Math.round(so.clientWidth*c)),j=Math.max(1,Math.round(so.clientHeight*c));(t.width!==O||t.height!==j)&&(t.width=O,t.height=j);let st=performance.now();if(C+=L,Cs){let ht=Ja(Cs.models,Ya(Cs.timetable,C));ht.byteLength>F&&(I&&r._free(I),F=ht.byteLength+1024,I=r._malloc(F)),nl().set(ht,I>>2),r._tp_cars(I,ht.length/13)}let lt=r._tp_frame(L,O,j);(!N||N.width!==O||N.height!==j)&&(N=new ImageData(O,j)),N.data.set(mi().subarray(lt,lt+O*j*4)),e.putImageData(N,0,0);let Tt=performance.now()-st;if(R=R*.9+Tt*.1,d&&!p&&w-h>1500){let ht=u.indexOf(c);R>42&&ht>0?(c=u[ht-1],h=w):R<20&&ht<u.length-1&&(c=u[ht+1],h=w),_=c}let q=r._tp_info()>>2,Pt=nl();y&&(l.textContent=`${O}x${j}  ${R.toFixed(1)} ms  ${KANDA_THREADS} threads  ${Pt[q+1]} clusters  ${Pt[q+2]} tris  ${(Pt[q+3]/1e3).toFixed(0)}k px  x ${Pt[q+4].toFixed(2)} y ${Pt[q+10].toFixed(2)} z ${Pt[q+5].toFixed(2)}  scene ${Pt[q+9].toFixed(2)}M tris`),w-a>500&&(a=w,o.innerHTML=`\u63CF\u753B: <b>WebGL\u30FBWebGPU \u306A\u3057</b> \u2014 CPU\uFF08C++\u2192WASM, ${KANDA_THREADS} \u30B9\u30EC\u30C3\u30C9\uFF09\u3067\u63CF\u3044\u3066 Canvas 2D \u306B\u8EE2\u9001 \xB7 ${p?"\u753B\u8CEA\u512A\u5148":"\u901F\u5EA6\u512A\u5148"} ${O}\xD7${j} ${R.toFixed(0)} ms \xB7 \u3053\u306E\u30D6\u30E9\u30A6\u30B6\u306E WebGL ${i?"\u3042\u308A":"\u306A\u3057"} / WebGPU ${s?"\u3042\u308A":"\u306A\u3057"}\uFF08\u3069\u3061\u3089\u3082\u672A\u4F7F\u7528\uFF09`),Me("year").textContent=If[gi]??"",requestAnimationFrame(k)}requestAnimationFrame(k)}Nf().catch(r=>{console.error(r),ll.textContent="\u30A8\u30E9\u30FC: "+(r?.message??r),document.body.classList.add("failed")});})();
