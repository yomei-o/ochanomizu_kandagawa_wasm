(()=>{var cc=Object.defineProperty;var uc=(s,t,e)=>t in s?cc(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var Qe=(s,t,e)=>uc(s,typeof t!="symbol"?t+"":t,e);var Aa=1;var Ea=3,Pi=0,Gr=1,we=2;var Ra=1,io=2;var Ca=100;var Pa=204,Ia=205;var Ds=0,Ls=1,Us=2,pr=3,Fs=4,Os=5,Bs=6,zs=7,ro=0,Na=1,Da=2;var so=1,oo=2,ao=3,lo=4,co=5,uo=6,ho=7,ks="attached",La="detached",fo=300;var Ua=302;var be=1e3,fi=1001,Gs=1002,Vs=1003;var Kn=1006;var Fa=1008;var Oa=1009;var po=1015;var Ba=1023;var za=1028;var xi=2300,mr=2301,ur=2302,Hs=2303,Ws=2400,Xs=2401,qs=2402;var ka=0;var Ii="",Wt="srgb",Ys="srgb-linear",$s="linear",hr="srgb";var fr=7680;var Ga=519;var Va=35044;var di=2e3,Zs=2001;function hc(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function fc(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Js(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}var Jo={},gr=null;function Ha(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Qt(...s){s=Ha(s);let t="THREE."+s.shift();if(gr)gr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function $t(...s){s=Ha(s);let t="THREE."+s.shift();if(gr)gr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function dr(...s){let t=s.join(" ");t in Jo||(Jo[t]=!0,Qt(...s))}var dc={[Ds]:Ds,[Us]:Bs,[Fs]:Fs,[pr]:Os,[Ls]:Ls,[Bs]:Us,[zs]:zs,[Os]:pr},mn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Xd=Math.PI/180,pc=180/Math.PI;function jn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ge[s&255]+ge[s>>8&255]+ge[s>>16&255]+ge[s>>24&255]+"-"+ge[t&255]+ge[t>>8&255]+"-"+ge[t>>16&15|64]+ge[t>>24&255]+"-"+ge[e&63|128]+ge[e>>8&255]+"-"+ge[e>>16&255]+ge[e>>24&255]+ge[n&255]+ge[n>>8&255]+ge[n>>16&255]+ge[n>>24&255]).toLowerCase()}function It(s,t,e){return Math.max(t,Math.min(e,s))}function mc(s,t){return(s%t+t)%t}function ls(s,t,e){return(1-e)*s+e*t}function mo(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gc(s,t){if(t.constructor===Float32Array)return s;let e=mo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function xc(s,t){if(t.constructor===Float32Array)return s;let e=mo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var yo=class yo{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=It(this.x,t.x,e.x),this.y=It(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=It(this.x,t,e),this.y=It(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(It(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};yo.prototype.isVector2=!0;var pt=yo,ue=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],u=n[i+1],c=n[i+2],h=n[i+3],d=r[o+0],f=r[o+1],p=r[o+2],m=r[o+3];if(h!==m||l!==d||u!==f||c!==p){let g=l*d+u*f+c*p+h*m;g<0&&(d=-d,f=-f,p=-p,m=-m,g=-g);let M=1-a;if(g<.9995){let y=Math.acos(g),S=Math.sin(y);M=Math.sin(M*y)/S,a=Math.sin(a*y)/S,l=l*M+d*a,u=u*M+f*a,c=c*M+p*a,h=h*M+m*a}else{l=l*M+d*a,u=u*M+f*a,c=c*M+p*a,h=h*M+m*a;let y=1/Math.sqrt(l*l+u*u+c*c+h*h);l*=y,u*=y,c*=y,h*=y}}t[e]=l,t[e+1]=u,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],u=n[i+2],c=n[i+3],h=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+c*h+l*f-u*d,t[e+1]=l*p+c*d+u*h-a*f,t[e+2]=u*p+c*f+a*d-l*h,t[e+3]=c*p-a*h-l*d-u*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,u=a(n/2),c=a(i/2),h=a(r/2),d=l(n/2),f=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=d*c*h+u*f*p,this._y=u*f*h-d*c*p,this._z=u*c*p+d*f*h,this._w=u*c*h-d*f*p;break;case"YXZ":this._x=d*c*h+u*f*p,this._y=u*f*h-d*c*p,this._z=u*c*p-d*f*h,this._w=u*c*h+d*f*p;break;case"ZXY":this._x=d*c*h-u*f*p,this._y=u*f*h+d*c*p,this._z=u*c*p+d*f*h,this._w=u*c*h-d*f*p;break;case"ZYX":this._x=d*c*h-u*f*p,this._y=u*f*h+d*c*p,this._z=u*c*p-d*f*h,this._w=u*c*h+d*f*p;break;case"YZX":this._x=d*c*h+u*f*p,this._y=u*f*h+d*c*p,this._z=u*c*p-d*f*h,this._w=u*c*h-d*f*p;break;case"XZY":this._x=d*c*h-u*f*p,this._y=u*f*h-d*c*p,this._z=u*c*p+d*f*h,this._w=u*c*h+d*f*p;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],u=e[2],c=e[6],h=e[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-l)*f,this._y=(r-u)*f,this._z=(o-i)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(c-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+u)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-u)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+c)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-i)/f,this._x=(r+u)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(It(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,u=e._z,c=e._w;return this._x=n*c+o*a+i*u-r*l,this._y=i*c+o*l+r*a-n*u,this._z=r*c+o*u+n*l-i*a,this._w=o*c-n*a-i*l-r*u,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let u=Math.acos(a),c=Math.sin(u);l=Math.sin(l*u)/c,e=Math.sin(e*u)/c,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},bo=class bo{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ko.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ko.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,u=2*(o*i-a*n),c=2*(a*e-r*i),h=2*(r*n-o*e);return this.x=e+l*u+o*h-a*c,this.y=n+l*c+a*u-r*h,this.z=i+l*h+r*c-o*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=It(this.x,t.x,e.x),this.y=It(this.y,t.y,e.y),this.z=It(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=It(this.x,t,e),this.y=It(this.y,t,e),this.z=It(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return cs.copy(this).projectOnVector(t),this.sub(cs)}reflect(t){return this.sub(cs.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(It(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};bo.prototype.isVector3=!0;var L=bo,cs=new L,Ko=new ue,vo=class vo{constructor(t,e,n,i,r,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,u)}set(t,e,n,i,r,o,a,l,u){let c=this.elements;return c[0]=t,c[1]=i,c[2]=a,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],u=n[1],c=n[4],h=n[7],d=n[2],f=n[5],p=n[8],m=i[0],g=i[3],M=i[6],y=i[1],S=i[4],x=i[7],_=i[2],v=i[5],b=i[8];return r[0]=o*m+a*y+l*_,r[3]=o*g+a*S+l*v,r[6]=o*M+a*x+l*b,r[1]=u*m+c*y+h*_,r[4]=u*g+c*S+h*v,r[7]=u*M+c*x+h*b,r[2]=d*m+f*y+p*_,r[5]=d*g+f*S+p*v,r[8]=d*M+f*x+p*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],u=t[7],c=t[8];return e*o*c-e*a*u-n*r*c+n*a*l+i*r*u-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],u=t[7],c=t[8],h=c*o-a*u,d=a*l-c*r,f=u*r-o*l,p=e*h+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=h*m,t[1]=(i*u-c*n)*m,t[2]=(a*n-i*o)*m,t[3]=d*m,t[4]=(c*e-i*l)*m,t[5]=(i*r-a*e)*m,t[6]=f*m,t[7]=(n*l-u*e)*m,t[8]=(o*e-n*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),u=Math.sin(r);return this.set(n*l,n*u,-n*(l*o+u*a)+o+t,-i*u,i*l,-i*(-u*o+l*a)+a+e,0,0,1),this}scale(t,e){return dr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(us.makeScale(t,e)),this}rotate(t){return dr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(us.makeRotation(-t)),this}translate(t,e){return dr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(us.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};vo.prototype.isMatrix3=!0;var Et=vo,us=new Et,jo=new Et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qo=new Et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _c(){let s={enabled:!0,workingColorSpace:Ys,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===hr&&(i.r=on(i.r),i.g=on(i.g),i.b=on(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===hr&&(i.r=qn(i.r),i.g=qn(i.g),i.b=qn(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ii?$s:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ys]:{primaries:t,whitePoint:n,transfer:$s,toXYZ:jo,fromXYZ:Qo,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:t,whitePoint:n,transfer:hr,toXYZ:jo,fromXYZ:Qo,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}}),s}var ke=_c();function on(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function qn(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ln,xr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ln===void 0&&(Ln=Js("canvas")),Ln.width=t.width,Ln.height=t.height;let i=Ln.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ln}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Js("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=on(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(on(e[n]/255)*255):e[n]=on(e[n]);return{data:e,width:t.width,height:t.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},yc=0,_r=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yc++}),this.uuid=jn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(hs(i[o].image)):r.push(hs(i[o]))}else r=hs(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function hs(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?xr.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}var bc=0,fs=new L,je=class s extends mn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=fi,i=fi,r=Kn,o=Fa,a=Ba,l=Oa,u=s.DEFAULT_ANISOTROPY,c=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bc++}),this.uuid=jn(),this.name="",this.source=new _r(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fs).x}get height(){return this.source.getSize(fs).y}get depth(){return this.source.getSize(fs).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Qt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fo)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case be:t.x=t.x-Math.floor(t.x);break;case fi:t.x=t.x<0?0:1;break;case Gs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case be:t.y=t.y-Math.floor(t.y);break;case fi:t.y=t.y<0?0:1;break;case Gs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=fo;je.DEFAULT_ANISOTROPY=1;var Mo=class Mo{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,u=l[0],c=l[4],h=l[8],d=l[1],f=l[5],p=l[9],m=l[2],g=l[6],M=l[10];if(Math.abs(c-d)<.01&&Math.abs(h-m)<.01&&Math.abs(p-g)<.01){if(Math.abs(c+d)<.1&&Math.abs(h+m)<.1&&Math.abs(p+g)<.1&&Math.abs(u+f+M-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(u+1)/2,x=(f+1)/2,_=(M+1)/2,v=(c+d)/4,b=(h+m)/4,T=(p+g)/4;return S>x&&S>_?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=v/n,r=b/n):x>_?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=v/i,r=T/i):_<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(_),n=b/r,i=T/r),this.set(n,i,r,e),this}let y=Math.sqrt((g-p)*(g-p)+(h-m)*(h-m)+(d-c)*(d-c));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(h-m)/y,this.z=(d-c)/y,this.w=Math.acos((u+f+M-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=It(this.x,t.x,e.x),this.y=It(this.y,t.y,e.y),this.z=It(this.z,t.z,e.z),this.w=It(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=It(this.x,t,e),this.y=It(this.y,t,e),this.z=It(this.z,t,e),this.w=It(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Mo.prototype.isVector4=!0;var $e=Mo;var kr=class kr{constructor(t,e,n,i,r,o,a,l,u,c,h,d,f,p,m,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,u,c,h,d,f,p,m,g)}set(t,e,n,i,r,o,a,l,u,c,h,d,f,p,m,g){let M=this.elements;return M[0]=t,M[4]=e,M[8]=n,M[12]=i,M[1]=r,M[5]=o,M[9]=a,M[13]=l,M[2]=u,M[6]=c,M[10]=h,M[14]=d,M[3]=f,M[7]=p,M[11]=m,M[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new kr().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Un.setFromMatrixColumn(t,0).length(),r=1/Un.setFromMatrixColumn(t,1).length(),o=1/Un.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),u=Math.sin(i),c=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=o*c,f=o*h,p=a*c,m=a*h;e[0]=l*c,e[4]=-l*h,e[8]=u,e[1]=f+p*u,e[5]=d-m*u,e[9]=-a*l,e[2]=m-d*u,e[6]=p+f*u,e[10]=o*l}else if(t.order==="YXZ"){let d=l*c,f=l*h,p=u*c,m=u*h;e[0]=d+m*a,e[4]=p*a-f,e[8]=o*u,e[1]=o*h,e[5]=o*c,e[9]=-a,e[2]=f*a-p,e[6]=m+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*c,f=l*h,p=u*c,m=u*h;e[0]=d-m*a,e[4]=-o*h,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*c,e[9]=m-d*a,e[2]=-o*u,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*c,f=o*h,p=a*c,m=a*h;e[0]=l*c,e[4]=p*u-f,e[8]=d*u+m,e[1]=l*h,e[5]=m*u+d,e[9]=f*u-p,e[2]=-u,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*u,p=a*l,m=a*u;e[0]=l*c,e[4]=m-d*h,e[8]=p*h+f,e[1]=h,e[5]=o*c,e[9]=-a*c,e[2]=-u*c,e[6]=f*h+p,e[10]=d-m*h}else if(t.order==="XZY"){let d=o*l,f=o*u,p=a*l,m=a*u;e[0]=l*c,e[4]=-h,e[8]=u*c,e[1]=d*h+m,e[5]=o*c,e[9]=f*h-p,e[2]=p*h-f,e[6]=a*c,e[10]=m*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vc,t,Mc)}lookAt(t,e,n){let i=this.elements;return Ce.subVectors(t,e),Ce.lengthSq()===0&&(Ce.z=1),Ce.normalize(),un.crossVectors(n,Ce),un.lengthSq()===0&&(Math.abs(n.z)===1?Ce.x+=1e-4:Ce.z+=1e-4,Ce.normalize(),un.crossVectors(n,Ce)),un.normalize(),Hi.crossVectors(Ce,un),i[0]=un.x,i[4]=Hi.x,i[8]=Ce.x,i[1]=un.y,i[5]=Hi.y,i[9]=Ce.y,i[2]=un.z,i[6]=Hi.z,i[10]=Ce.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],u=n[12],c=n[1],h=n[5],d=n[9],f=n[13],p=n[2],m=n[6],g=n[10],M=n[14],y=n[3],S=n[7],x=n[11],_=n[15],v=i[0],b=i[4],T=i[8],A=i[12],w=i[1],E=i[5],R=i[9],P=i[13],C=i[2],N=i[6],I=i[10],D=i[14],U=i[3],k=i[7],X=i[11],j=i[15];return r[0]=o*v+a*w+l*C+u*U,r[4]=o*b+a*E+l*N+u*k,r[8]=o*T+a*R+l*I+u*X,r[12]=o*A+a*P+l*D+u*j,r[1]=c*v+h*w+d*C+f*U,r[5]=c*b+h*E+d*N+f*k,r[9]=c*T+h*R+d*I+f*X,r[13]=c*A+h*P+d*D+f*j,r[2]=p*v+m*w+g*C+M*U,r[6]=p*b+m*E+g*N+M*k,r[10]=p*T+m*R+g*I+M*X,r[14]=p*A+m*P+g*D+M*j,r[3]=y*v+S*w+x*C+_*U,r[7]=y*b+S*E+x*N+_*k,r[11]=y*T+S*R+x*I+_*X,r[15]=y*A+S*P+x*D+_*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],u=t[13],c=t[2],h=t[6],d=t[10],f=t[14],p=t[3],m=t[7],g=t[11],M=t[15],y=l*f-u*d,S=a*f-u*h,x=a*d-l*h,_=o*f-u*c,v=o*d-l*c,b=o*h-a*c;return e*(m*y-g*S+M*x)-n*(p*y-g*_+M*v)+i*(p*S-m*_+M*b)-r*(p*x-m*v+g*b)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],l=t[2],u=t[6],c=t[10];return e*(o*c-a*u)-n*(r*c-a*l)+i*(r*u-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],u=t[7],c=t[8],h=t[9],d=t[10],f=t[11],p=t[12],m=t[13],g=t[14],M=t[15],y=e*a-n*o,S=e*l-i*o,x=e*u-r*o,_=n*l-i*a,v=n*u-r*a,b=i*u-r*l,T=c*m-h*p,A=c*g-d*p,w=c*M-f*p,E=h*g-d*m,R=h*M-f*m,P=d*M-f*g,C=y*P-S*R+x*E+_*w-v*A+b*T;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/C;return t[0]=(a*P-l*R+u*E)*N,t[1]=(i*R-n*P-r*E)*N,t[2]=(m*b-g*v+M*_)*N,t[3]=(d*v-h*b-f*_)*N,t[4]=(l*w-o*P-u*A)*N,t[5]=(e*P-i*w+r*A)*N,t[6]=(g*x-p*b-M*S)*N,t[7]=(c*b-d*x+f*S)*N,t[8]=(o*R-a*w+u*T)*N,t[9]=(n*w-e*R-r*T)*N,t[10]=(p*v-m*x+M*y)*N,t[11]=(h*x-c*v-f*y)*N,t[12]=(a*A-o*E-l*T)*N,t[13]=(e*E-n*A+i*T)*N,t[14]=(m*S-p*_-g*y)*N,t[15]=(c*_-h*S+d*y)*N,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,u=r*o,c=r*a;return this.set(u*o+n,u*a-i*l,u*l+i*a,0,u*a+i*l,c*a+n,c*l-i*o,0,u*l-i*a,c*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,u=r+r,c=o+o,h=a+a,d=r*u,f=r*c,p=r*h,m=o*c,g=o*h,M=a*h,y=l*u,S=l*c,x=l*h,_=n.x,v=n.y,b=n.z;return i[0]=(1-(m+M))*_,i[1]=(f+x)*_,i[2]=(p-S)*_,i[3]=0,i[4]=(f-x)*v,i[5]=(1-(d+M))*v,i[6]=(g+y)*v,i[7]=0,i[8]=(p+S)*b,i[9]=(g-y)*b,i[10]=(1-(d+m))*b,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Un.set(i[0],i[1],i[2]).length(),a=Un.set(i[4],i[5],i[6]).length(),l=Un.set(i[8],i[9],i[10]).length();r<0&&(o=-o),Xe.copy(this);let u=1/o,c=1/a,h=1/l;return Xe.elements[0]*=u,Xe.elements[1]*=u,Xe.elements[2]*=u,Xe.elements[4]*=c,Xe.elements[5]*=c,Xe.elements[6]*=c,Xe.elements[8]*=h,Xe.elements[9]*=h,Xe.elements[10]*=h,e.setFromRotationMatrix(Xe),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,r,o,a=di,l=!1){let u=this.elements,c=2*r/(e-t),h=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i),p,m;if(l)p=r/(o-r),m=o*r/(o-r);else if(a===di)p=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Zs)p=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=h,u[9]=f,u[13]=0,u[2]=0,u[6]=0,u[10]=p,u[14]=m,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=di,l=!1){let u=this.elements,c=2/(e-t),h=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i),p,m;if(l)p=1/(o-r),m=o/(o-r);else if(a===di)p=-2/(o-r),m=-(o+r)/(o-r);else if(a===Zs)p=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=h,u[9]=0,u[13]=f,u[2]=0,u[6]=0,u[10]=p,u[14]=m,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};kr.prototype.isMatrix4=!0;var Ot=kr,Un=new L,Xe=new Ot,vc=new L(0,0,0),Mc=new L(1,1,1),un=new L,Hi=new L,Ce=new L,ta=new Ot,ea=new ue,Ze=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],u=i[5],c=i[9],h=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(It(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-It(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(It(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-It(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(It(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-It(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ta.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ta,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ea.setFromEuler(this),this.setFromQuaternion(ea,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ze.DEFAULT_ORDER="XYZ";var yr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Sc=0,na=new L,Fn=new ue,tn=new Ot,Wi=new L,si=new L,Tc=new L,wc=new ue,ia=new L(1,0,0),ra=new L(0,1,0),sa=new L(0,0,1),oa={type:"added"},Ac={type:"removed"},On={type:"childadded",child:null},ds={type:"childremoved",child:null},an=class s extends mn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sc++}),this.uuid=jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new L,e=new Ze,n=new ue,i=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ot},normalMatrix:{value:new Et}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fn.setFromAxisAngle(t,e),this.quaternion.multiply(Fn),this}rotateOnWorldAxis(t,e){return Fn.setFromAxisAngle(t,e),this.quaternion.premultiply(Fn),this}rotateX(t){return this.rotateOnAxis(ia,t)}rotateY(t){return this.rotateOnAxis(ra,t)}rotateZ(t){return this.rotateOnAxis(sa,t)}translateOnAxis(t,e){return na.copy(t).applyQuaternion(this.quaternion),this.position.add(na.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ia,t)}translateY(t){return this.translateOnAxis(ra,t)}translateZ(t){return this.translateOnAxis(sa,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(tn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Wi.copy(t):Wi.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),si.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?tn.lookAt(si,Wi,this.up):tn.lookAt(Wi,si,this.up),this.quaternion.setFromRotationMatrix(tn),i&&(tn.extractRotation(i.matrixWorld),Fn.setFromRotationMatrix(tn),this.quaternion.premultiply(Fn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(oa),On.child=t,this.dispatchEvent(On),On.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ac),ds.child=t,this.dispatchEvent(ds),ds.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),tn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),tn.multiply(t.parent.matrixWorld)),t.applyMatrix4(tn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(oa),On.child=t,this.dispatchEvent(On),On.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(si,t,Tc),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(si,wc,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){let h=l[u];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),u=o(t.textures),c=o(t.images),h=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),c.length>0&&(n.images=c),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let u in a){let c=a[u];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};an.DEFAULT_UP=new L(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jt=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Wa={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hn={h:0,s:0,l:0},Xi={h:0,s:0,l:0};function ps(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Mt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Wt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ke.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ke.workingColorSpace){return this.r=t,this.g=e,this.b=n,ke.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ke.workingColorSpace){if(t=mc(t,1),e=It(e,0,1),n=It(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ps(o,r,t+1/3),this.g=ps(o,r,t),this.b=ps(o,r,t-1/3)}return ke.colorSpaceToWorking(this,i),this}setStyle(t,e=Wt){function n(r){r!==void 0&&parseFloat(r)<1&&Qt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Qt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Wt){let n=Wa[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=on(t.r),this.g=on(t.g),this.b=on(t.b),this}copyLinearToSRGB(t){return this.r=qn(t.r),this.g=qn(t.g),this.b=qn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Wt){return ke.workingToColorSpace(xe.copy(this),t),Math.round(It(xe.r*255,0,255))*65536+Math.round(It(xe.g*255,0,255))*256+Math.round(It(xe.b*255,0,255))}getHexString(t=Wt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ke.workingColorSpace){ke.workingToColorSpace(xe.copy(this),e);let n=xe.r,i=xe.g,r=xe.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,u,c=(a+o)/2;if(a===o)l=0,u=0;else{let h=o-a;switch(u=c<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return t.h=l,t.s=u,t.l=c,t}getRGB(t,e=ke.workingColorSpace){return ke.workingToColorSpace(xe.copy(this),e),t.r=xe.r,t.g=xe.g,t.b=xe.b,t}getStyle(t=Wt){ke.workingToColorSpace(xe.copy(this),t);let e=xe.r,n=xe.g,i=xe.b;return t!==Wt?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(hn),this.setHSL(hn.h+t,hn.s+e,hn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(hn),t.getHSL(Xi);let n=ls(hn.h,Xi.h,e),i=ls(hn.s,Xi.s,e),r=ls(hn.l,Xi.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xe=new Mt;Mt.NAMES=Wa;var qe=new L,en=new L,ms=new L,nn=new L,Bn=new L,zn=new L,aa=new L,gs=new L,xs=new L,_s=new L,ys=new $e,bs=new $e,vs=new $e,pn=class s{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),qe.subVectors(t,e),i.cross(qe);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){qe.subVectors(i,e),en.subVectors(n,e),ms.subVectors(t,e);let o=qe.dot(qe),a=qe.dot(en),l=qe.dot(ms),u=en.dot(en),c=en.dot(ms),h=o*u-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(u*l-a*c)*d,p=(o*c-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,nn)===null?!1:nn.x>=0&&nn.y>=0&&nn.x+nn.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,nn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,nn.x),l.addScaledVector(o,nn.y),l.addScaledVector(a,nn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return ys.setScalar(0),bs.setScalar(0),vs.setScalar(0),ys.fromBufferAttribute(t,e),bs.fromBufferAttribute(t,n),vs.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(ys,r.x),o.addScaledVector(bs,r.y),o.addScaledVector(vs,r.z),o}static isFrontFacing(t,e,n,i){return qe.subVectors(n,e),en.subVectors(t,e),qe.cross(en).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qe.subVectors(this.c,this.b),en.subVectors(this.a,this.b),qe.cross(en).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Bn.subVectors(i,n),zn.subVectors(r,n),gs.subVectors(t,n);let l=Bn.dot(gs),u=zn.dot(gs);if(l<=0&&u<=0)return e.copy(n);xs.subVectors(t,i);let c=Bn.dot(xs),h=zn.dot(xs);if(c>=0&&h<=c)return e.copy(i);let d=l*h-c*u;if(d<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),e.copy(n).addScaledVector(Bn,o);_s.subVectors(t,r);let f=Bn.dot(_s),p=zn.dot(_s);if(p>=0&&f<=p)return e.copy(r);let m=f*u-l*p;if(m<=0&&u>=0&&p<=0)return a=u/(u-p),e.copy(n).addScaledVector(zn,a);let g=c*p-f*h;if(g<=0&&h-c>=0&&f-p>=0)return aa.subVectors(r,i),a=(h-c)/(h-c+(f-p)),e.copy(i).addScaledVector(aa,a);let M=1/(g+m+d);return o=m*M,a=d*M,e.copy(n).addScaledVector(Bn,o).addScaledVector(zn,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Je=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ye.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ye.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ye.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ye):Ye.fromBufferAttribute(r,o),Ye.applyMatrix4(t.matrixWorld),this.expandByPoint(Ye);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qi.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qi.copy(n.boundingBox)),qi.applyMatrix4(t.matrixWorld),this.union(qi)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ye),Ye.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(oi),Yi.subVectors(this.max,oi),kn.subVectors(t.a,oi),Gn.subVectors(t.b,oi),Vn.subVectors(t.c,oi),fn.subVectors(Gn,kn),dn.subVectors(Vn,Gn),Mn.subVectors(kn,Vn);let e=[0,-fn.z,fn.y,0,-dn.z,dn.y,0,-Mn.z,Mn.y,fn.z,0,-fn.x,dn.z,0,-dn.x,Mn.z,0,-Mn.x,-fn.y,fn.x,0,-dn.y,dn.x,0,-Mn.y,Mn.x,0];return!Ms(e,kn,Gn,Vn,Yi)||(e=[1,0,0,0,1,0,0,0,1],!Ms(e,kn,Gn,Vn,Yi))?!1:($i.crossVectors(fn,dn),e=[$i.x,$i.y,$i.z],Ms(e,kn,Gn,Vn,Yi))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ye).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ye).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(rn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},rn=[new L,new L,new L,new L,new L,new L,new L,new L],Ye=new L,qi=new Je,kn=new L,Gn=new L,Vn=new L,fn=new L,dn=new L,Mn=new L,oi=new L,Yi=new L,$i=new L,Sn=new L;function Ms(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Sn.fromArray(s,r);let a=i.x*Math.abs(Sn.x)+i.y*Math.abs(Sn.y)+i.z*Math.abs(Sn.z),l=t.dot(Sn),u=e.dot(Sn),c=n.dot(Sn);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}var re=new L,Zi=new pt,Ec=0,de=class extends mn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ec++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Va,this.updateRanges=[],this.gpuType=po,this.version=0,this._normalizationScale=t!==void 0?mo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Zi.fromBufferAttribute(this,e),Zi.applyMatrix3(t),this.setXY(e,Zi.x,Zi.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)re.fromBufferAttribute(this,e),re.applyMatrix3(t),this.setXYZ(e,re.x,re.y,re.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)re.fromBufferAttribute(this,e),re.applyMatrix4(t),this.setXYZ(e,re.x,re.y,re.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)re.fromBufferAttribute(this,e),re.applyNormalMatrix(t),this.setXYZ(e,re.x,re.y,re.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)re.fromBufferAttribute(this,e),re.transformDirection(t),this.setXYZ(e,re.x,re.y,re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):gc(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):xc(t,this.array)}};var br=class extends de{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var vr=class extends de{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var at=class extends de{constructor(t,e,n){super(new Float32Array(t),e,n)}},Rc=new Je,ai=new L,Ss=new L,ln=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Rc.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ai.subVectors(t,this.center);let e=ai.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ai,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ss.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ai.copy(t.center).add(Ss)),this.expandByPoint(ai.copy(t.center).sub(Ss))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Cc=0,ze=new Ot,Ts=new an,Hn=new L,Pe=new Je,li=new Je,ce=new L,Nt=class s extends mn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cc++}),this.uuid=jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hc(t)?vr:br)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Et().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ze.makeRotationFromQuaternion(t),this.applyMatrix4(ze),this}rotateX(t){return ze.makeRotationX(t),this.applyMatrix4(ze),this}rotateY(t){return ze.makeRotationY(t),this.applyMatrix4(ze),this}rotateZ(t){return ze.makeRotationZ(t),this.applyMatrix4(ze),this}translate(t,e,n){return ze.makeTranslation(t,e,n),this.applyMatrix4(ze),this}scale(t,e,n){return ze.makeScale(t,e,n),this.applyMatrix4(ze),this}lookAt(t){return Ts.lookAt(t),Ts.updateMatrix(),this.applyMatrix4(Ts.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hn).negate(),this.translate(Hn.x,Hn.y,Hn.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new at(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Je);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Pe.setFromBufferAttribute(r),this.morphTargetsRelative?(ce.addVectors(this.boundingBox.min,Pe.min),this.boundingBox.expandByPoint(ce),ce.addVectors(this.boundingBox.max,Pe.max),this.boundingBox.expandByPoint(ce)):(this.boundingBox.expandByPoint(Pe.min),this.boundingBox.expandByPoint(Pe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ln);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(Pe.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];li.setFromBufferAttribute(a),this.morphTargetsRelative?(ce.addVectors(Pe.min,li.min),Pe.expandByPoint(ce),ce.addVectors(Pe.max,li.max),Pe.expandByPoint(ce)):(Pe.expandByPoint(li.min),Pe.expandByPoint(li.max))}Pe.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)ce.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(ce));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)ce.fromBufferAttribute(a,u),l&&(Hn.fromBufferAttribute(t,u),ce.add(Hn)),i=Math.max(i,n.distanceToSquared(ce))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new de(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],u=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new L,l[A]=new L;let c=new L,h=new L,d=new L,f=new pt,p=new pt,m=new pt,g=new L,M=new L;function y(A,w,E){u[A]=u[w]=u[E]=1,c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,w),d.fromBufferAttribute(n,E),f.fromBufferAttribute(r,A),p.fromBufferAttribute(r,w),m.fromBufferAttribute(r,E),h.sub(c),d.sub(c),p.sub(f),m.sub(f);let R=1/(p.x*m.y-m.x*p.y);isFinite(R)&&(g.copy(h).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(R),M.copy(d).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(R),a[A].add(g),a[w].add(g),a[E].add(g),l[A].add(M),l[w].add(M),l[E].add(M))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let A=0,w=S.length;A<w;++A){let E=S[A],R=E.start,P=E.count;for(let C=R,N=R+P;C<N;C+=3)y(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let x=new L,_=new L,v=new L,b=new L;function T(A){v.fromBufferAttribute(i,A),b.copy(v);let w=a[A];x.copy(w),x.sub(v.multiplyScalar(v.dot(w))).normalize(),_.crossVectors(b,w);let R=_.dot(l[A])<0?-1:1;o.setXYZW(A,x.x,x.y,x.z,R)}for(let A=0,w=n.count;A<w;++A)u[A]&&T(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new de(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new L,r=new L,o=new L,a=new L,l=new L,u=new L,c=new L,h=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),m=t.getX(d+1),g=t.getX(d+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,g),c.subVectors(o,r),h.subVectors(i,r),c.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,m),u.fromBufferAttribute(n,g),a.add(c),l.add(c),u.add(c),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(g,u.x,u.y,u.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),c.subVectors(o,r),h.subVectors(i,r),c.cross(h),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ce.fromBufferAttribute(t,e),ce.normalize(),t.setXYZ(e,ce.x,ce.y,ce.z)}toNonIndexed(){function t(a,l){let u=a.array,c=a.itemSize,h=a.normalized,d=new u.constructor(l.length*c),f=0,p=0;for(let m=0,g=l.length;m<g;m++){a.isInterleavedBufferAttribute?f=l[m]*a.data.stride+a.offset:f=l[m]*c;for(let M=0;M<c;M++)d[p++]=u[f++]}return new de(d,c,h)}if(this.index===null)return Qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],u=t(l,n);e.setAttribute(a,u)}let r=this.morphAttributes;for(let a in r){let l=[],u=r[a];for(let c=0,h=u.length;c<h;c++){let d=u[c],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let u=o[a];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(t[u]=l[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let u=n[l];t.data.attributes[l]=u.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],c=[];for(let h=0,d=u.length;h<d;h++){let f=u[h];c.push(f.toJSON(t.data))}c.length>0&&(i[l]=c,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let u in i){let c=i[u];this.setAttribute(u,c.clone(e))}let r=t.morphAttributes;for(let u in r){let c=[],h=r[u];for(let d=0,f=h.length;d<f;d++)c.push(h[d].clone(e));this.morphAttributes[u]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let u=0,c=o.length;u<c;u++){let h=o[u];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ws=new L,Pc=new L,Ic=new Et,Mr=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=ws.subVectors(n,e).cross(Pc.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(ws),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ic.getNormalMatrix(t),i=this.coplanarPoint(ws).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Nc=0,_i=class extends mn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nc++}),this.uuid=jn(),this.name="",this.type="Material",this.blending=Ra,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pa,this.blendDst=Ia,this.blendEquation=Ca,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ga,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fr,this.stencilZFail=fr,this.stencilZPass=fr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Qt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Mt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Mr().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new pt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var sn=new L,As=new L,Ji=new L,Ki=new L,yi=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,sn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=sn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(sn.copy(this.origin).addScaledVector(this.direction,e),sn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){As.copy(t).add(e).multiplyScalar(.5),Ji.copy(e).sub(t).normalize(),Ki.copy(this.origin).sub(As);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ji),a=Ki.dot(this.direction),l=-Ki.dot(Ji),u=Ki.lengthSq(),c=Math.abs(1-o*o),h,d,f,p;if(c>0)if(h=o*l-a,d=o*a-l,p=r*c,h>=0)if(d>=-p)if(d<=p){let m=1/c;h*=m,d*=m,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+u}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+u;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+u;else d<=-p?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+u):d<=p?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+u):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+u);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(As).addScaledVector(Ji,d),f}intersectSphere(t,e){if(t.radius<0)return null;sn.subVectors(t.center,this.origin);let n=sn.dot(this.direction),i=sn.dot(sn)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,u=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;return u>=0?(n=(t.min.x-d.x)*u,i=(t.max.x-d.x)*u):(n=(t.max.x-d.x)*u,i=(t.min.x-d.x)*u),c>=0?(r=(t.min.y-d.y)*c,o=(t.max.y-d.y)*c):(r=(t.max.y-d.y)*c,o=(t.min.y-d.y)*c),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,sn)!==null}intersectTriangle(t,e,n,i,r){let o=this.origin,a=this.direction,l=a.x,u=a.y,c=a.z,h=t.x-o.x,d=t.y-o.y,f=t.z-o.z,p=e.x-o.x,m=e.y-o.y,g=e.z-o.z,M=n.x-o.x,y=n.y-o.y,S=n.z-o.z,x=Math.abs(l),_=Math.abs(u),v=Math.abs(c),b,T,A,w,E,R,P,C,N,I,D,U;if(x>=_&&x>=v?(A=l,R=h,N=p,U=M,l>=0?(b=u,T=c,w=d,E=f,P=m,C=g,I=y,D=S):(b=c,T=u,w=f,E=d,P=g,C=m,I=S,D=y)):_>=v?(A=u,R=d,N=m,U=y,u>=0?(b=c,T=l,w=f,E=h,P=g,C=p,I=S,D=M):(b=l,T=c,w=h,E=f,P=p,C=g,I=M,D=S)):(A=c,R=f,N=g,U=S,c>=0?(b=l,T=u,w=h,E=d,P=p,C=m,I=M,D=y):(b=u,T=l,w=d,E=h,P=m,C=p,I=y,D=M)),A===0)return null;let k=b/A,X=T/A,j=1/A,it=w-k*R,F=E-X*R,z=P-k*N,wt=C-X*N,Vt=I-k*U,qt=D-X*U,Ft=Vt*wt-qt*z,Jt=it*qt-F*Vt,se=z*F-wt*it;if(i){if(Ft<0||Jt<0||se<0)return null}else if((Ft<0||Jt<0||se<0)&&(Ft>0||Jt>0||se>0))return null;let me=Ft+Jt+se;if(me===0)return null;let Bt=j*(Ft*R+Jt*N+se*U);return(me>0?Bt<0:Bt>0)?null:this.at(Bt/me,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},An=class extends _i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.combine=ro,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},la=new Ot,Tn=new yi,ji=new ln,ca=new L,Qi=new L,tr=new L,er=new L,Es=new L,nr=new L,ua=new L,ir=new L,Dt=class extends an{constructor(t=new Nt,e=new An){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){nr.set(0,0,0);for(let l=0,u=r.length;l<u;l++){let c=a[l],h=r[l];c!==0&&(Es.fromBufferAttribute(h,t),o?nr.addScaledVector(Es,c):nr.addScaledVector(Es.sub(e),c))}e.add(nr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ji.copy(n.boundingSphere),ji.applyMatrix4(r),Tn.copy(t.ray).recast(t.near),!(ji.containsPoint(Tn.origin)===!1&&(Tn.intersectSphere(ji,ca)===null||Tn.origin.distanceToSquared(ca)>(t.far-t.near)**2))&&(la.copy(r).invert(),Tn.copy(t.ray).applyMatrix4(la),!(n.boundingBox!==null&&Tn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Tn)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,u=r.attributes.uv,c=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,m=d.length;p<m;p++){let g=d[p],M=o[g.materialIndex],y=Math.max(g.start,f.start),S=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let x=y,_=S;x<_;x+=3){let v=a.getX(x),b=a.getX(x+1),T=a.getX(x+2);i=rr(this,M,t,n,u,c,h,v,b,T),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),m=Math.min(a.count,f.start+f.count);for(let g=p,M=m;g<M;g+=3){let y=a.getX(g),S=a.getX(g+1),x=a.getX(g+2);i=rr(this,o,t,n,u,c,h,y,S,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,m=d.length;p<m;p++){let g=d[p],M=o[g.materialIndex],y=Math.max(g.start,f.start),S=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let x=y,_=S;x<_;x+=3){let v=x,b=x+1,T=x+2;i=rr(this,M,t,n,u,c,h,v,b,T),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),m=Math.min(l.count,f.start+f.count);for(let g=p,M=m;g<M;g+=3){let y=g,S=g+1,x=g+2;i=rr(this,o,t,n,u,c,h,y,S,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function Dc(s,t,e,n,i,r,o,a){let l;if(t.side===Gr?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===Pi,a),l===null)return null;ir.copy(a),ir.applyMatrix4(s.matrixWorld);let u=e.ray.origin.distanceTo(ir);return u<e.near||u>e.far?null:{distance:u,point:ir.clone(),object:s}}function rr(s,t,e,n,i,r,o,a,l,u){s.getVertexPosition(a,Qi),s.getVertexPosition(l,tr),s.getVertexPosition(u,er);let c=Dc(s,t,e,n,Qi,tr,er,ua);if(c){let h=new L;pn.getBarycoord(ua,Qi,tr,er,h),i&&(c.uv=pn.getInterpolatedAttribute(i,a,l,u,h,new pt)),r&&(c.uv1=pn.getInterpolatedAttribute(r,a,l,u,h,new pt)),o&&(c.normal=pn.getInterpolatedAttribute(o,a,l,u,h,new L),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let d={a,b:l,c:u,normal:new L,materialIndex:0};pn.getNormal(Qi,tr,er,d.normal),c.face=d,c.barycoord=h}return c}var ci=new $e,ha=new $e,fa=new $e,Lc=new $e,da=new Ot,sr=new L,Rs=new ln,pa=new Ot,Cs=new yi,bi=class extends Dt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ks,this.bindMatrix=new Ot,this.bindMatrixInverse=new Ot,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Je),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,sr),this.boundingBox.expandByPoint(sr)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ln),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,sr),this.boundingSphere.expandByPoint(sr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rs.copy(this.boundingSphere),Rs.applyMatrix4(i),t.ray.intersectsSphere(Rs)!==!1&&(pa.copy(i).invert(),Cs.copy(t.ray).applyMatrix4(pa),!(this.boundingBox!==null&&Cs.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Cs)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new $e,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===ks?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===La?this.bindMatrixInverse.copy(this.bindMatrix).invert():Qt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;ha.fromBufferAttribute(i.attributes.skinIndex,t),fa.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(ci.copy(e),e.set(0,0,0,0)):(ci.set(e.x,e.y,e.z,1),e.set(0,0,0)),ci.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=fa.getComponent(r);if(o!==0){let a=ha.getComponent(r);da.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Lc.copy(ci).applyMatrix4(da),o)}}return e.isVector4&&(e.w=ci.w),e.applyMatrix4(this.bindMatrixInverse)}};var Sr=class extends je{constructor(t=null,e=1,n=1,i,r,o,a,l,u=Vs,c=Vs,h,d){super(null,o,a,l,u,c,i,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yn=class extends de{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Wn=new Ot,ma=new Ot,or=[],ga=new Je,Uc=new Ot,ui=new Dt,hi=new ln,$n=class extends Dt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Yn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Uc)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Je),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wn),ga.copy(t.boundingBox).applyMatrix4(Wn),this.boundingBox.union(ga)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ln),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wn),hi.copy(t.boundingSphere).applyMatrix4(Wn),this.boundingSphere.union(hi)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(ui.geometry=this.geometry,ui.material=this.material,ui.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hi.copy(this.boundingSphere),hi.applyMatrix4(n),t.ray.intersectsSphere(hi)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Wn),ma.multiplyMatrices(n,Wn),ui.matrixWorld=ma,ui.raycast(t,or);for(let o=0,a=or.length;o<a;o++){let l=or[o];l.instanceId=r,l.object=this,e.push(l)}or.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Yn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Sr(new Float32Array(i*this.count),i,this.count,za,po));let r=this.morphTexture.source.data.data,o=0;for(let u=0;u<n.length;u++)o+=n[u];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}};var Ie=class extends je{constructor(t,e,n,i,r,o,a,l,u){super(t,e,n,i,r,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ut=class s extends Nt{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],u=[],c=[],h=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new at(u,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(h,2));function p(m,g,M,y,S,x,_,v,b,T,A){let w=x/b,E=_/T,R=x/2,P=_/2,C=v/2,N=b+1,I=T+1,D=0,U=0,k=new L;for(let X=0;X<I;X++){let j=X*E-P;for(let it=0;it<N;it++){let F=it*w-R;k[m]=F*y,k[g]=j*S,k[M]=C,u.push(k.x,k.y,k.z),k[m]=0,k[g]=0,k[M]=v>0?1:-1,c.push(k.x,k.y,k.z),h.push(it/b),h.push(1-X/T),D+=1}}for(let X=0;X<T;X++)for(let j=0;j<b;j++){let it=d+j+N*X,F=d+j+N*(X+1),z=d+(j+1)+N*(X+1),wt=d+(j+1)+N*X;l.push(it,F,wt),l.push(F,z,wt),U+=6}a.addGroup(f,U,A),f+=U,d+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ne=class s extends Nt{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let u=this;i=Math.floor(i),r=Math.floor(r);let c=[],h=[],d=[],f=[],p=0,m=[],g=n/2,M=0;y(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(c),this.setAttribute("position",new at(h,3)),this.setAttribute("normal",new at(d,3)),this.setAttribute("uv",new at(f,2));function y(){let x=new L,_=new L,v=0,b=(e-t)/n;for(let T=0;T<=r;T++){let A=[],w=T/r,E=w*(e-t)+t;for(let R=0;R<=i;R++){let P=R/i,C=P*l+a,N=Math.sin(C),I=Math.cos(C);_.x=E*N,_.y=-w*n+g,_.z=E*I,h.push(_.x,_.y,_.z),x.set(N,b,I).normalize(),d.push(x.x,x.y,x.z),f.push(P,1-w),A.push(p++)}m.push(A)}for(let T=0;T<i;T++)for(let A=0;A<r;A++){let w=m[A][T],E=m[A+1][T],R=m[A+1][T+1],P=m[A][T+1];(t>0||A!==0)&&(c.push(w,E,P),v+=3),(e>0||A!==r-1)&&(c.push(E,R,P),v+=3)}u.addGroup(M,v,0),M+=v}function S(x){let _=p,v=new pt,b=new L,T=0,A=x===!0?t:e,w=x===!0?1:-1;for(let R=1;R<=i;R++)h.push(0,g*w,0),d.push(0,w,0),f.push(.5,.5),p++;let E=p;for(let R=0;R<=i;R++){let C=R/i*l+a,N=Math.cos(C),I=Math.sin(C);b.x=A*I,b.y=g*w,b.z=A*N,h.push(b.x,b.y,b.z),d.push(0,w,0),v.x=N*.5+.5,v.y=I*.5*w+.5,f.push(v.x,v.y),p++}for(let R=0;R<i;R++){let P=_+R,C=E+R;x===!0?c.push(C,C+1,P):c.push(C+1,C,P),T+=3}u.addGroup(M,T,x===!0?1:2),M+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ne=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,u;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),u=n[i]-o,u<0)a=i+1;else if(u>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let c=n[i],d=n[i+1]-c,f=(o-c)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new pt:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,i=[],r=[],o=[],a=new L,l=new Ot;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new L)}r[0]=new L,o[0]=new L;let u=Number.MAX_VALUE,c=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);c<=u&&(u=c,n.set(1,0,0)),h<=u&&(u=h,n.set(0,1,0)),d<=u&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(It(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(It(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Zn=class extends Ne{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new pt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=u-this.aY;l=d*c-f*h+this.aX,u=d*h+f*c+this.aY}return n.set(l,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Tr=class extends Zn{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function go(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,u){i(o,a,u*(a-r),u*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,u,c,h){let d=(o-r)/u-(a-r)/(u+c)+(a-o)/c,f=(a-o)/c-(l-o)/(c+h)+(l-a)/h;d*=c,f*=c,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var xa=new L,_a=new L,Ps=new go,Is=new go,Ns=new go,wr=class extends Ne{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new L){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let u,c;this.closed||a>0?u=i[(a-1)%r]:(_a.subVectors(i[0],i[1]).add(i[0]),u=_a);let h=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?c=i[(a+2)%r]:(xa.subVectors(i[r-1],i[r-2]).add(i[r-1]),c=xa),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(u.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(c),f);m<1e-4&&(m=1),p<1e-4&&(p=m),g<1e-4&&(g=m),Ps.initNonuniformCatmullRom(u.x,h.x,d.x,c.x,p,m,g),Is.initNonuniformCatmullRom(u.y,h.y,d.y,c.y,p,m,g),Ns.initNonuniformCatmullRom(u.z,h.z,d.z,c.z,p,m,g)}else this.curveType==="catmullrom"&&(Ps.initCatmullRom(u.x,h.x,d.x,c.x,this.tension),Is.initCatmullRom(u.y,h.y,d.y,c.y,this.tension),Ns.initCatmullRom(u.z,h.z,d.z,c.z,this.tension));return n.set(Ps.calc(l),Is.calc(l),Ns.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new L().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ya(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function Fc(s,t){let e=1-s;return e*e*t}function Oc(s,t){return 2*(1-s)*s*t}function Bc(s,t){return s*s*t}function mi(s,t,e,n){return Fc(s,t)+Oc(s,e)+Bc(s,n)}function zc(s,t){let e=1-s;return e*e*e*t}function kc(s,t){let e=1-s;return 3*e*e*s*t}function Gc(s,t){return 3*(1-s)*s*s*t}function Vc(s,t){return s*s*s*t}function gi(s,t,e,n,i){return zc(s,t)+kc(s,e)+Gc(s,n)+Vc(s,i)}var vi=class extends Ne{constructor(t=new pt,e=new pt,n=new pt,i=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new pt){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(gi(t,i.x,r.x,o.x,a.x),gi(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ar=class extends Ne{constructor(t=new L,e=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new L){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(gi(t,i.x,r.x,o.x,a.x),gi(t,i.y,r.y,o.y,a.y),gi(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Mi=class extends Ne{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Er=class extends Ne{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Si=class extends Ne{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(mi(t,i.x,r.x,o.x),mi(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rr=class extends Ne{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(mi(t,i.x,r.x,o.x),mi(t,i.y,r.y,o.y),mi(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ti=class extends Ne{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],u=i[o],c=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(ya(a,l.x,u.x,c.x,h.x),ya(a,l.y,u.y,c.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new pt().fromArray(i))}return this}},Ks=Object.freeze({__proto__:null,ArcCurve:Tr,CatmullRomCurve3:wr,CubicBezierCurve:vi,CubicBezierCurve3:Ar,EllipseCurve:Zn,LineCurve:Mi,LineCurve3:Er,QuadraticBezierCurve:Si,QuadraticBezierCurve3:Rr,SplineCurve:Ti}),Cr=class extends Ne{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ks[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),u=l===0?0:1-o/l;return a.getPointAt(u,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let u=0;u<l.length;u++){let c=l[u];n&&n.equals(c)||(e.push(c),n=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Ks[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},wi=class extends Cr{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Mi(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Si(this.currentPoint.clone(),new pt(t,e),new pt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new vi(this.currentPoint.clone(),new pt(t,e),new pt(n,i),new pt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ti(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){let u=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+u,e+c,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){let u=new Zn(t,e,n,i,r,o,a,l);if(this.curves.length>0){let h=u.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(u);let c=u.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},De=class extends wi{constructor(t){super(t),this.uuid=jn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new wi().fromJSON(i))}return this}};function Hc(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Xa(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,u;if(n&&(r=$c(s,t,r,e)),s.length>80*e){a=s[0],l=s[1];let c=a,h=l;for(let d=e;d<i;d+=e){let f=s[d],p=s[d+1];f<a&&(a=f),p<l&&(l=p),f>c&&(c=f),p>h&&(h=p)}u=Math.max(c-a,h-l),u=u!==0?32767/u:0}return Ai(r,o,e,a,l,u,0),o}function Xa(s,t,e,n,i){let r;if(i===su(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=ba(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=ba(o/n|0,s[o],s[o+1],r);return r&&Jn(r,r.next)&&(Ri(r),r=r.next),r}function En(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Jn(e,e.next)||Kt(e.prev,e,e.next)===0)){if(Ri(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ai(s,t,e,n,i,r,o){if(!s)return;!o&&r&&Qc(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,u=s.next;if(r?Xc(s,n,i,r):Wc(s)){t.push(l.i,s.i,u.i),Ri(s),s=u.next,a=u.next;continue}if(s=u,s===a){o?o===1?(s=qc(En(s),t),Ai(s,t,e,n,i,r,2)):o===2&&Yc(s,t,e,n,i,r):Ai(En(s),t,e,n,i,r,1);break}}}function Wc(s){let t=s.prev,e=s,n=s.next;if(Kt(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,u=n.y,c=Math.min(i,r,o),h=Math.min(a,l,u),d=Math.max(i,r,o),f=Math.max(a,l,u),p=n.next;for(;p!==t;){if(p.x>=c&&p.x<=d&&p.y>=h&&p.y<=f&&pi(i,a,r,l,o,u,p.x,p.y)&&Kt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Xc(s,t,e,n){let i=s.prev,r=s,o=s.next;if(Kt(i,r,o)>=0)return!1;let a=i.x,l=r.x,u=o.x,c=i.y,h=r.y,d=o.y,f=Math.min(a,l,u),p=Math.min(c,h,d),m=Math.max(a,l,u),g=Math.max(c,h,d),M=js(f,p,t,e,n),y=js(m,g,t,e,n),S=s.prevZ,x=s.nextZ;for(;S&&S.z>=M&&x&&x.z<=y;){if(S.x>=f&&S.x<=m&&S.y>=p&&S.y<=g&&S!==i&&S!==o&&pi(a,c,l,h,u,d,S.x,S.y)&&Kt(S.prev,S,S.next)>=0||(S=S.prevZ,x.x>=f&&x.x<=m&&x.y>=p&&x.y<=g&&x!==i&&x!==o&&pi(a,c,l,h,u,d,x.x,x.y)&&Kt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;S&&S.z>=M;){if(S.x>=f&&S.x<=m&&S.y>=p&&S.y<=g&&S!==i&&S!==o&&pi(a,c,l,h,u,d,S.x,S.y)&&Kt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;x&&x.z<=y;){if(x.x>=f&&x.x<=m&&x.y>=p&&x.y<=g&&x!==i&&x!==o&&pi(a,c,l,h,u,d,x.x,x.y)&&Kt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function qc(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Jn(n,i)&&Ya(n,e,e.next,i)&&Ei(n,i)&&Ei(i,n)&&(t.push(n.i,e.i,i.i),Ri(e),Ri(e.next),e=s=i),e=e.next}while(e!==s);return En(e)}function Yc(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&nu(o,a)){let l=$a(o,a);o=En(o,o.next),l=En(l,l.next),Ai(o,t,e,n,i,r,0),Ai(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function $c(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,u=Xa(s,a,l,n,!1);u===u.next&&(u.steiner=!0),i.push(eu(u))}i.sort(Zc);for(let r=0;r<i.length;r++)e=Jc(i[r],e);return e}function Zc(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Jc(s,t){let e=Kc(s,t);if(!e)return t;let n=$a(e,s);return En(n,n.next),En(e,e.next)}function Kc(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(Jn(s,e))return e;do{if(Jn(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let h=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,u=o.y,c=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&qa(i<u?n:r,i,l,u,i<u?r:n,i,e.x,e.y)){let h=Math.abs(i-e.y)/(n-e.x);Ei(e,s)&&(h<c||h===c&&(e.x>o.x||e.x===o.x&&jc(o,e)))&&(o=e,c=h)}e=e.next}while(e!==a);return o}function jc(s,t){return Kt(s.prev,s,t.prev)<0&&Kt(t.next,s,s.next)<0}function Qc(s,t,e,n){let i=s;do i.z===0&&(i.z=js(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,tu(i)}function tu(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let u=0;u<e&&(a++,o=o.nextZ,!!o);u++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function js(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function eu(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function qa(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function pi(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&qa(s,t,e,n,i,r,o,a)}function nu(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!iu(s,t)&&(Ei(s,t)&&Ei(t,s)&&ru(s,t)&&(Kt(s.prev,s,t.prev)||Kt(s,t.prev,t))||Jn(s,t)&&Kt(s.prev,s,s.next)>0&&Kt(t.prev,t,t.next)>0)}function Kt(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Jn(s,t){return s.x===t.x&&s.y===t.y}function Ya(s,t,e,n){let i=lr(Kt(s,t,e)),r=lr(Kt(s,t,n)),o=lr(Kt(e,n,s)),a=lr(Kt(e,n,t));return!!(i!==r&&o!==a||i===0&&ar(s,e,t)||r===0&&ar(s,n,t)||o===0&&ar(e,s,n)||a===0&&ar(e,t,n))}function ar(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function lr(s){return s>0?1:s<0?-1:0}function iu(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Ya(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Ei(s,t){return Kt(s.prev,s,s.next)<0?Kt(s,t,s.next)>=0&&Kt(s,s.prev,t)>=0:Kt(s,t,s.prev)<0||Kt(s,s.next,t)<0}function ru(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function $a(s,t){let e=Qs(s.i,s.x,s.y),n=Qs(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ba(s,t,e,n){let i=Qs(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ri(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Qs(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function su(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var to=class{static triangulate(t,e,n=2){return Hc(t,e,n)}},wn=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];va(t),Ma(n,t);let o=t.length;e.forEach(va);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Ma(n,e[l]);let a=to.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function va(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Ma(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Ge=class s extends Nt{constructor(t=new De([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){let u=t[a];o(u)}this.setAttribute("position",new at(i,3)),this.setAttribute("uv",new at(r,2)),this.computeVertexNormals();function o(a){let l=[],u=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,M=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:ou,S,x=!1,_,v,b,T;if(M){S=M.getSpacedPoints(c),x=!0,d=!1;let $=M.isCatmullRomCurve3?M.closed:!1;_=M.computeFrenetFrames(c,$),v=new L,b=new L,T=new L}d||(g=0,f=0,p=0,m=0);let A=a.extractPoints(u),w=A.shape,E=A.holes;if(!wn.isClockWise(w)){w=w.reverse();for(let $=0,dt=E.length;$<dt;$++){let ft=E[$];wn.isClockWise(ft)&&(E[$]=ft.reverse())}}function P($){let ft=10000000000000001e-36,yt=$[0];for(let xt=1;xt<=$.length;xt++){let rt=xt%$.length,Rt=$[rt],V=Rt.x-yt.x,H=Rt.y-yt.y,B=V*V+H*H,O=Math.max(Math.abs(Rt.x),Math.abs(Rt.y),Math.abs(yt.x),Math.abs(yt.y)),W=ft*O*O;if(B<=W){$.splice(rt,1),xt--;continue}yt=Rt}}P(w),E.forEach(P);let C=E.length,N=w;for(let $=0;$<C;$++){let dt=E[$];w=w.concat(dt)}function I($,dt,ft){return dt||$t("ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(dt,ft)}let D=w.length;function U($,dt,ft){let yt,xt,rt,Rt=$.x-dt.x,V=$.y-dt.y,H=ft.x-$.x,B=ft.y-$.y,O=Rt*Rt+V*V,W=Rt*B-V*H;if(Math.abs(W)>Number.EPSILON){let G=Math.sqrt(O),Y=Math.sqrt(H*H+B*B),Z=dt.x-V/G,J=dt.y+Rt/G,K=ft.x-B/Y,tt=ft.y+H/Y,et=((K-Z)*B-(tt-J)*H)/(Rt*B-V*H);yt=Z+Rt*et-$.x,xt=J+V*et-$.y;let mt=yt*yt+xt*xt;if(mt<=2)return new pt(yt,xt);rt=Math.sqrt(mt/2)}else{let G=!1;Rt>Number.EPSILON?H>Number.EPSILON&&(G=!0):Rt<-Number.EPSILON?H<-Number.EPSILON&&(G=!0):Math.sign(V)===Math.sign(B)&&(G=!0),G?(yt=-V,xt=Rt,rt=Math.sqrt(O)):(yt=Rt,xt=V,rt=Math.sqrt(O/2))}return new pt(yt/rt,xt/rt)}let k=[];for(let $=0,dt=N.length,ft=dt-1,yt=$+1;$<dt;$++,ft++,yt++)ft===dt&&(ft=0),yt===dt&&(yt=0),k[$]=U(N[$],N[ft],N[yt]);let X=[],j,it=k.concat();for(let $=0,dt=C;$<dt;$++){let ft=E[$];j=[];for(let yt=0,xt=ft.length,rt=xt-1,Rt=yt+1;yt<xt;yt++,rt++,Rt++)rt===xt&&(rt=0),Rt===xt&&(Rt=0),j[yt]=U(ft[yt],ft[rt],ft[Rt]);X.push(j),it=it.concat(j)}let F;if(g===0)F=wn.triangulateShape(N,E);else{let $=[],dt=[];for(let ft=0;ft<g;ft++){let yt=ft/g,xt=f*Math.cos(yt*Math.PI/2),rt=p*Math.sin(yt*Math.PI/2)+m;for(let Rt=0,V=N.length;Rt<V;Rt++){let H=I(N[Rt],k[Rt],rt);Jt(H.x,H.y,-xt),yt===0&&$.push(H)}for(let Rt=0,V=C;Rt<V;Rt++){let H=E[Rt];j=X[Rt];let B=[];for(let O=0,W=H.length;O<W;O++){let G=I(H[O],j[O],rt);Jt(G.x,G.y,-xt),yt===0&&B.push(G)}yt===0&&dt.push(B)}}F=wn.triangulateShape($,dt)}let z=F.length,wt=p+m;for(let $=0;$<D;$++){let dt=d?I(w[$],it[$],wt):w[$];x?(b.copy(_.normals[0]).multiplyScalar(dt.x),v.copy(_.binormals[0]).multiplyScalar(dt.y),T.copy(S[0]).add(b).add(v),Jt(T.x,T.y,T.z)):Jt(dt.x,dt.y,0)}for(let $=1;$<=c;$++)for(let dt=0;dt<D;dt++){let ft=d?I(w[dt],it[dt],wt):w[dt];x?(b.copy(_.normals[$]).multiplyScalar(ft.x),v.copy(_.binormals[$]).multiplyScalar(ft.y),T.copy(S[$]).add(b).add(v),Jt(T.x,T.y,T.z)):Jt(ft.x,ft.y,h/c*$)}for(let $=g-1;$>=0;$--){let dt=$/g,ft=f*Math.cos(dt*Math.PI/2),yt=p*Math.sin(dt*Math.PI/2)+m;for(let xt=0,rt=N.length;xt<rt;xt++){let Rt=I(N[xt],k[xt],yt);Jt(Rt.x,Rt.y,h+ft)}for(let xt=0,rt=E.length;xt<rt;xt++){let Rt=E[xt];j=X[xt];for(let V=0,H=Rt.length;V<H;V++){let B=I(Rt[V],j[V],yt);x?Jt(B.x,B.y+S[c-1].y,S[c-1].x+ft):Jt(B.x,B.y,h+ft)}}}Vt(),qt();function Vt(){let $=i.length/3;if(d){let dt=0,ft=D*dt;for(let yt=0;yt<z;yt++){let xt=F[yt];se(xt[2]+ft,xt[1]+ft,xt[0]+ft)}dt=c+g*2,ft=D*dt;for(let yt=0;yt<z;yt++){let xt=F[yt];se(xt[0]+ft,xt[1]+ft,xt[2]+ft)}}else{for(let dt=0;dt<z;dt++){let ft=F[dt];se(ft[2],ft[1],ft[0])}for(let dt=0;dt<z;dt++){let ft=F[dt];se(ft[0]+D*c,ft[1]+D*c,ft[2]+D*c)}}n.addGroup($,i.length/3-$,0)}function qt(){let $=i.length/3,dt=0;Ft(N,dt),dt+=N.length;for(let ft=0,yt=E.length;ft<yt;ft++){let xt=E[ft];Ft(xt,dt),dt+=xt.length}n.addGroup($,i.length/3-$,1)}function Ft($,dt){let ft=$.length;for(;--ft>=0;){let yt=ft,xt=ft-1;xt<0&&(xt=$.length-1);for(let rt=0,Rt=c+g*2;rt<Rt;rt++){let V=D*rt,H=D*(rt+1),B=dt+yt+V,O=dt+xt+V,W=dt+xt+H,G=dt+yt+H;me(B,O,W,G)}}}function Jt($,dt,ft){l.push($),l.push(dt),l.push(ft)}function se($,dt,ft){Bt($),Bt(dt),Bt(ft);let yt=i.length/3,xt=y.generateTopUV(n,i,yt-3,yt-2,yt-1);Ee(xt[0]),Ee(xt[1]),Ee(xt[2])}function me($,dt,ft,yt){Bt($),Bt(dt),Bt(yt),Bt(dt),Bt(ft),Bt(yt);let xt=i.length/3,rt=y.generateSideWallUV(n,i,xt-6,xt-3,xt-2,xt-1);Ee(rt[0]),Ee(rt[1]),Ee(rt[3]),Ee(rt[1]),Ee(rt[2]),Ee(rt[3])}function Bt($){i.push(l[$*3+0]),i.push(l[$*3+1]),i.push(l[$*3+2])}function Ee($){r.push($.x),r.push($.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return au(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Ks[i.type]().fromJSON(i)),new s(n,t.options)}},ou={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],u=t[i*3],c=t[i*3+1];return[new pt(r,o),new pt(a,l),new pt(u,c)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],u=t[n*3],c=t[n*3+1],h=t[n*3+2],d=t[i*3],f=t[i*3+1],p=t[i*3+2],m=t[r*3],g=t[r*3+1],M=t[r*3+2];return Math.abs(a-c)<Math.abs(o-u)?[new pt(o,1-l),new pt(u,1-h),new pt(d,1-p),new pt(m,1-M)]:[new pt(a,1-l),new pt(c,1-h),new pt(f,1-p),new pt(g,1-M)]}};function au(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Te=class s extends Nt{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),u=a+1,c=l+1,h=t/a,d=e/l,f=[],p=[],m=[],g=[];for(let M=0;M<c;M++){let y=M*d-o;for(let S=0;S<u;S++){let x=S*h-r;p.push(x,-y,0),m.push(0,0,1),g.push(S/a),g.push(1-M/l)}}for(let M=0;M<l;M++)for(let y=0;y<a;y++){let S=y+u*M,x=y+u*(M+1),_=y+1+u*(M+1),v=y+1+u*M;f.push(S,x,v),f.push(x,_,v)}this.setIndex(f),this.setAttribute("position",new at(p,3)),this.setAttribute("normal",new at(m,3)),this.setAttribute("uv",new at(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};function Za(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Sa(i))i.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Sa(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function ve(s){let t={};for(let e=0;e<s.length;e++){let n=Za(s[e]);for(let i in n)t[i]=n[i]}return t}function Sa(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}var te=class extends _i{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ka,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Xn(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function cr(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var gn=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Pr=class extends gn{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ws,endingEnd:Ws}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xs:r=t,a=2*e-n;break;case qs:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Xs:o=t,l=2*n-e;break;case qs:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let u=(n-e)*.5,c=this.valueSize;this._weightPrev=u/(e-a),this._weightNext=u/(l-n),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,u=l-a,c=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),m=p*p,g=m*p,M=-d*g+2*d*m-d*p,y=(1+d)*g+(-1.5-2*d)*m+(-.5+d)*p+1,S=(-1-f)*g+(1.5+f)*m+.5*p,x=f*g-f*m;for(let _=0;_!==a;++_)r[_]=M*o[c+_]+y*o[u+_]+S*o[l+_]+x*o[h+_];return r}},Ir=class extends gn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,u=l-a,c=(n-e)/(i-e),h=1-c;for(let d=0;d!==a;++d)r[d]=o[u+d]*h+o[l+d]*c;return r}},Nr=class extends gn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Dr=class extends gn{interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,u=l-a,c=this.inTangents,h=this.outTangents;if(!c||!h){let p=(n-e)/(i-e),m=1-p;for(let g=0;g!==a;++g)r[g]=o[u+g]*m+o[l+g]*p;return r}let d=a*2,f=t-1;for(let p=0;p!==a;++p){let m=o[u+p],g=o[l+p],M=f*d+p*2,y=h[M],S=h[M+1],x=t*d+p*2,_=c[x],v=c[x+1],b=cu(n,e,y,_,i);r[p]=Ja(b,m,S,v,g)}return r}};function Ja(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function lu(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function cu(s,t,e,n,i){let r=(s-t)/(i-t);for(let o=0;o<8;o++){let a=Ja(r,t,e,n,i)-s;if(Math.abs(a)<1e-10)break;let l=lu(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Le=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xn(e,this.TimeBufferType),this.values=Xn(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Xn(t.times,Array),values:Xn(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),cr(t.settings)&&(n.settings={inTangents:Xn(t.settings.inTangents,Array),outTangents:Xn(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Nr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ir(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Pr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Dr(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case xi:e=this.InterpolantFactoryMethodDiscrete;break;case mr:e=this.InterpolantFactoryMethodLinear;break;case ur:e=this.InterpolantFactoryMethodSmooth;break;case Hs:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xi;case this.InterpolantFactoryMethodLinear:return mr;case this.InterpolantFactoryMethodSmooth:return ur;case this.InterpolantFactoryMethodBezier:return Hs}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;cr(this.settings)&&(Ta(this.settings.inTangents,t),Ta(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;cr(this.settings)&&(wa(this.settings.inTangents,t),wa(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){$t("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){$t("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&fc(i))for(let a=0,l=i.length;a!==l;++a){let u=i[a];if(isNaN(u)){$t("KeyframeTrack: Value is not a valid number.",this,a,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ur,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,u=t[a],c=t[a+1];if(u!==c&&(a!==1||u!==t[0]))if(i)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let p=0;p!==n;++p){let m=e[h+p];if(m!==e[d+p]||m!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[h+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,u=0;u!==n;++u)e[l+u]=e[a+u];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,cr(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Ta(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function wa(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Le.prototype.ValueTypeName="";Le.prototype.TimeBufferType=Float32Array;Le.prototype.ValueBufferType=Float32Array;Le.prototype.DefaultInterpolation=mr;var xn=class extends Le{constructor(t,e,n){super(t,e,n)}};xn.prototype.ValueTypeName="bool";xn.prototype.ValueBufferType=Array;xn.prototype.DefaultInterpolation=xi;xn.prototype.InterpolantFactoryMethodLinear=void 0;xn.prototype.InterpolantFactoryMethodSmooth=void 0;var Lr=class extends Le{constructor(t,e,n,i){super(t,e,n,i)}};Lr.prototype.ValueTypeName="color";var Ur=class extends Le{constructor(t,e,n,i){super(t,e,n,i)}};Ur.prototype.ValueTypeName="number";var Fr=class extends gn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),u=t*a;for(let c=u+a;u!==c;u+=4)ue.slerpFlat(r,0,o,u-a,o,u,l);return r}},Ci=class extends Le{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Fr(this.times,this.values,this.getValueSize(),t)}};Ci.prototype.ValueTypeName="quaternion";Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var _n=class extends Le{constructor(t,e,n){super(t,e,n)}};_n.prototype.ValueTypeName="string";_n.prototype.ValueBufferType=Array;_n.prototype.DefaultInterpolation=xi;_n.prototype.InterpolantFactoryMethodLinear=void 0;_n.prototype.InterpolantFactoryMethodSmooth=void 0;var Or=class extends Le{constructor(t,e,n,i){super(t,e,n,i)}};Or.prototype.ValueTypeName="vector";var Br=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){a++,r===!1&&i.onStart!==void 0&&i.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,i.onProgress!==void 0&&i.onProgress(c,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,h){return u.push(c,h),this},this.removeHandler=function(c){let h=u.indexOf(c);return h!==-1&&u.splice(h,2),this},this.getHandler=function(c){for(let h=0,d=u.length;h<d;h+=2){let f=u[h],p=u[h+1];if(f.global&&(f.lastIndex=0),f.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ka=new Br,zr=class{constructor(t){this.manager=t!==void 0?t:Ka,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};zr.DEFAULT_MATERIAL_NAME="__DEFAULT";var xo="\\[\\]\\.:\\/",uu=new RegExp("["+xo+"]","g"),_o="[^"+xo+"]",hu="[^"+xo.replace("\\.","")+"]",fu=/((?:WC+[\/:])*)/.source.replace("WC",_o),du=/(WCOD+)?/.source.replace("WCOD",hu),pu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_o),mu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_o),gu=new RegExp("^"+fu+du+pu+mu+"$"),xu=["material","materials","bones","map"],eo=class{constructor(t,e,n){let i=n||Yt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Yt=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(uu,"")}static parseTrackName(t){let e=gu.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);xu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===u){u=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let o=t[i];if(o===void 0){let u=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+u+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Yt.Composite=eo;Yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Yt.prototype.GetterByBindingType=[Yt.prototype._getValue_direct,Yt.prototype._getValue_array,Yt.prototype._getValue_arrayElement,Yt.prototype._getValue_toArray];Yt.prototype.SetterByBindingTypeAndVersioning=[[Yt.prototype._setValue_direct,Yt.prototype._setValue_direct_setNeedsUpdate,Yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_array,Yt.prototype._setValue_array_setNeedsUpdate,Yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_arrayElement,Yt.prototype._setValue_arrayElement_setNeedsUpdate,Yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_fromArray,Yt.prototype._setValue_fromArray_setNeedsUpdate,Yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qd=new Float32Array(1);var So=class So{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};So.prototype.isMatrix2=!0;var no=So;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");var wu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Au=`#ifdef USE_ALPHAHASH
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
#endif`,Eu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ru=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Iu=`#ifdef USE_AOMAP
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
#endif`,Nu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Du=`#ifdef USE_BATCHING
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
#endif`,Lu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Uu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ou=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bu=`#ifdef USE_IRIDESCENCE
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
#endif`,zu=`#ifdef USE_BUMPMAP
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
#endif`,ku=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Yu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$u=`#define PI 3.141592653589793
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
} // validated`,Zu=`vec3 transformedNormal = objectNormal;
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
#endif`,Ju=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ku=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ju=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,th="gl_FragColor = linearToOutputTexel( gl_FragColor );",eh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nh=`#ifdef USE_ENVMAP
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
#endif`,ih=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,rh=`#ifdef USE_ENVMAP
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
#endif`,sh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,oh=`#ifdef USE_ENVMAP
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
#endif`,ah=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ch=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,uh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hh=`#ifdef USE_GRADIENTMAP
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
}`,fh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ph=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mh=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,gh=`#ifdef USE_ENVMAP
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
#endif`,xh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_h=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vh=`PhysicalMaterial material;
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
#endif`,Mh=`uniform sampler2D dfgLUT;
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
}`,Sh=`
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
#endif`,Th=`#if defined( RE_IndirectDiffuse )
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
#endif`,wh=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ah=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Eh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ch=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ph=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ih=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lh=`#if defined( USE_POINTS_UV )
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
#endif`,Uh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Oh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bh=`#if defined( USE_MORPHCOLORS )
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
#endif`,zh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kh=`#ifdef USE_MORPHTARGETS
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
#endif`,Gh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hh=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Yh=`#ifdef USE_NORMALMAP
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
#endif`,$h=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qh=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ef=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,of=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,af=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,uf=`float getShadowMask() {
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
}`,hf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ff=`#ifdef USE_SKINNING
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
#endif`,df=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pf=`#ifdef USE_SKINNING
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
#endif`,mf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_f=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yf=`#ifdef USE_TRANSMISSION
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
#endif`,bf=`#ifdef USE_TRANSMISSION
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
#endif`,vf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Af=`uniform sampler2D t2D;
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
}`,Ef=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rf=`uniform float backgroundBlurriness;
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
}`,Cf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,If=`#include <common>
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
}`,Nf=`#if DEPTH_PACKING == 3200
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
}`,Df=`#define DISTANCE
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
}`,Lf=`#define DISTANCE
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
}`,Uf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ff=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Of=`uniform float scale;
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
}`,Bf=`uniform vec3 diffuse;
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
}`,zf=`#include <common>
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
}`,kf=`uniform vec3 diffuse;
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
}`,Gf=`#define LAMBERT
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
}`,Vf=`#define LAMBERT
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
}`,Hf=`#define MATCAP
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
}`,Wf=`#define MATCAP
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
}`,Xf=`#define NORMAL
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
}`,qf=`#define NORMAL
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
}`,Yf=`#define PHONG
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
}`,$f=`#define PHONG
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
}`,Zf=`#define STANDARD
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
}`,Jf=`#define STANDARD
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
}`,Kf=`#define TOON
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
}`,jf=`#define TOON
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
}`,Qf=`uniform float size;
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
}`,td=`uniform vec3 diffuse;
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
}`,ed=`#include <common>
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
}`,nd=`uniform vec3 color;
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
}`,id=`uniform float rotation;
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
}`,rd=`uniform vec3 diffuse;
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
}`,Lt={alphahash_fragment:wu,alphahash_pars_fragment:Au,alphamap_fragment:Eu,alphamap_pars_fragment:Ru,alphatest_fragment:Cu,alphatest_pars_fragment:Pu,aomap_fragment:Iu,aomap_pars_fragment:Nu,batching_pars_vertex:Du,batching_vertex:Lu,begin_vertex:Uu,beginnormal_vertex:Fu,bsdfs:Ou,iridescence_fragment:Bu,bumpmap_pars_fragment:zu,clipping_planes_fragment:ku,clipping_planes_pars_fragment:Gu,clipping_planes_pars_vertex:Vu,clipping_planes_vertex:Hu,color_fragment:Wu,color_pars_fragment:Xu,color_pars_vertex:qu,color_vertex:Yu,common:$u,defaultnormal_vertex:Zu,displacementmap_pars_vertex:Ju,displacementmap_vertex:Ku,emissivemap_fragment:ju,emissivemap_pars_fragment:Qu,colorspace_fragment:th,colorspace_pars_fragment:eh,envmap_fragment:nh,envmap_common_pars_fragment:ih,envmap_pars_fragment:rh,envmap_pars_vertex:sh,envmap_physical_pars_fragment:gh,envmap_vertex:oh,fog_vertex:ah,fog_pars_vertex:lh,fog_fragment:ch,fog_pars_fragment:uh,gradientmap_pars_fragment:hh,lightmap_pars_fragment:fh,lights_lambert_fragment:dh,lights_lambert_pars_fragment:ph,lights_pars_begin:mh,lights_toon_fragment:xh,lights_toon_pars_fragment:_h,lights_phong_fragment:yh,lights_phong_pars_fragment:bh,lights_physical_fragment:vh,lights_physical_pars_fragment:Mh,lights_fragment_begin:Sh,lights_fragment_maps:Th,lights_fragment_end:wh,lightprobes_pars_fragment:Ah,logdepthbuf_fragment:Eh,logdepthbuf_pars_fragment:Rh,logdepthbuf_pars_vertex:Ch,logdepthbuf_vertex:Ph,map_fragment:Ih,map_pars_fragment:Nh,map_particle_fragment:Dh,map_particle_pars_fragment:Lh,metalnessmap_fragment:Uh,metalnessmap_pars_fragment:Fh,morphinstance_vertex:Oh,morphcolor_vertex:Bh,morphnormal_vertex:zh,morphtarget_pars_vertex:kh,morphtarget_vertex:Gh,normal_fragment_begin:Vh,normal_fragment_maps:Hh,normal_pars_fragment:Wh,normal_pars_vertex:Xh,normal_vertex:qh,normalmap_pars_fragment:Yh,clearcoat_normal_fragment_begin:$h,clearcoat_normal_fragment_maps:Zh,clearcoat_pars_fragment:Jh,iridescence_pars_fragment:Kh,opaque_fragment:jh,packing:Qh,premultiplied_alpha_fragment:tf,project_vertex:ef,dithering_fragment:nf,dithering_pars_fragment:rf,roughnessmap_fragment:sf,roughnessmap_pars_fragment:of,shadowmap_pars_fragment:af,shadowmap_pars_vertex:lf,shadowmap_vertex:cf,shadowmask_pars_fragment:uf,skinbase_vertex:hf,skinning_pars_vertex:ff,skinning_vertex:df,skinnormal_vertex:pf,specularmap_fragment:mf,specularmap_pars_fragment:gf,tonemapping_fragment:xf,tonemapping_pars_fragment:_f,transmission_fragment:yf,transmission_pars_fragment:bf,uv_pars_fragment:vf,uv_pars_vertex:Mf,uv_vertex:Sf,worldpos_vertex:Tf,background_vert:wf,background_frag:Af,backgroundCube_vert:Ef,backgroundCube_frag:Rf,cube_vert:Cf,cube_frag:Pf,depth_vert:If,depth_frag:Nf,distance_vert:Df,distance_frag:Lf,equirect_vert:Uf,equirect_frag:Ff,linedashed_vert:Of,linedashed_frag:Bf,meshbasic_vert:zf,meshbasic_frag:kf,meshlambert_vert:Gf,meshlambert_frag:Vf,meshmatcap_vert:Hf,meshmatcap_frag:Wf,meshnormal_vert:Xf,meshnormal_frag:qf,meshphong_vert:Yf,meshphong_frag:$f,meshphysical_vert:Zf,meshphysical_frag:Jf,meshtoon_vert:Kf,meshtoon_frag:jf,points_vert:Qf,points_frag:td,shadow_vert:ed,shadow_frag:nd,sprite_vert:id,sprite_frag:rd},ht={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Et}},envmap:{envMap:{value:null},envMapRotation:{value:new Et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Et},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0},uvTransform:{value:new Et}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}}},ja={basic:{uniforms:ve([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Lt.meshbasic_vert,fragmentShader:Lt.meshbasic_frag},lambert:{uniforms:ve([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Mt(0)},envMapIntensity:{value:1}}]),vertexShader:Lt.meshlambert_vert,fragmentShader:Lt.meshlambert_frag},phong:{uniforms:ve([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphong_vert,fragmentShader:Lt.meshphong_frag},standard:{uniforms:ve([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag},toon:{uniforms:ve([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new Mt(0)}}]),vertexShader:Lt.meshtoon_vert,fragmentShader:Lt.meshtoon_frag},matcap:{uniforms:ve([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Lt.meshmatcap_vert,fragmentShader:Lt.meshmatcap_frag},points:{uniforms:ve([ht.points,ht.fog]),vertexShader:Lt.points_vert,fragmentShader:Lt.points_frag},dashed:{uniforms:ve([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Lt.linedashed_vert,fragmentShader:Lt.linedashed_frag},depth:{uniforms:ve([ht.common,ht.displacementmap]),vertexShader:Lt.depth_vert,fragmentShader:Lt.depth_frag},normal:{uniforms:ve([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Lt.meshnormal_vert,fragmentShader:Lt.meshnormal_frag},sprite:{uniforms:ve([ht.sprite,ht.fog]),vertexShader:Lt.sprite_vert,fragmentShader:Lt.sprite_frag},background:{uniforms:{uvTransform:{value:new Et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Lt.background_vert,fragmentShader:Lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Et}},vertexShader:Lt.backgroundCube_vert,fragmentShader:Lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Lt.cube_vert,fragmentShader:Lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Lt.equirect_vert,fragmentShader:Lt.equirect_frag},distance:{uniforms:ve([ht.common,ht.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Lt.distance_vert,fragmentShader:Lt.distance_frag},shadow:{uniforms:ve([ht.lights,ht.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:Lt.shadow_vert,fragmentShader:Lt.shadow_frag}};ja.physical={uniforms:ve([ja.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Et},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Et},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Et},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Et},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Et},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Et}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag};var sd=new Et;sd.set(-1,0,0,0,1,0,0,0,1);var S_={[so]:"LINEAR_TONE_MAPPING",[oo]:"REINHARD_TONE_MAPPING",[ao]:"CINEON_TONE_MAPPING",[lo]:"ACES_FILMIC_TONE_MAPPING",[uo]:"AGX_TONE_MAPPING",[ho]:"NEUTRAL_TONE_MAPPING",[co]:"CUSTOM_TONE_MAPPING"};var T_=new Float32Array(16),w_=new Float32Array(9),A_=new Float32Array(4);var E_={[so]:"Linear",[oo]:"Reinhard",[ao]:"Cineon",[lo]:"ACESFilmic",[uo]:"AgX",[ho]:"Neutral",[co]:"Custom"};var R_={[Aa]:"SHADOWMAP_TYPE_PCF",[Ea]:"SHADOWMAP_TYPE_VSM"};var C_={[Ua]:"ENVMAP_MODE_REFRACTION"};var P_={[ro]:"ENVMAP_BLENDING_MULTIPLY",[Na]:"ENVMAP_BLENDING_MIX",[Da]:"ENVMAP_BLENDING_ADD"};var od=new Et;od.set(-1,0,0,0,1,0,0,0,1);var I_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);function yn(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new Nt;l.morphTargetsRelative=a;let u=0;for(let c=0;c<s.length;++c){let h=s[c],d=0,f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,p,c),u+=p}}if(e){let c=0,h=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let p=0;p<f.count;++p)h.push(f.getX(p)+c);c+=s[d].attributes.position.count}l.setIndex(h)}for(let c in r){let h=Qa(r[c]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,h)}for(let c in o){let h=o[c][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<h;++d){let f=[];for(let m=0;m<o[c].length;++m)f.push(o[c][m][d]);let p=Qa(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(p)}}}return l}function Qa(s){let t,e,n,i=-1,r=0;for(let u=0;u<s.length;++u){let c=s[u];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=c.gpuType),i!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}let o=new t(r),a=new de(o,e,n),l=0;for(let u=0;u<s.length;++u){let c=s[u];if(c.isInterleavedBufferAttribute){let h=l/e;for(let d=0,f=c.count;d<f;d++)for(let p=0;p<e;p++){let m=c.getComponent(d,p);a.setComponent(d+h,p,m)}}else o.set(c.array,l);l+=c.count*e}return i!==void 0&&(a.gpuType=i),a}var ad="summer";function ol(s){ad=s}var bn=new Map,ld=["asphalt_02","ballast","ballast_light","concrete_floor","concrete_floor_worn_001","concrete_moss","corrugated_iron","forest_floor","rusty_metal_04"],cd=["asphalt_02_nor","concrete_floor_nor","corrugated_iron_nor"];async function al(s,t=!1){for(let e of ld)bn.has(e)||bn.set(e,await s(e));if(t)for(let e of cd)bn.has(e)||bn.set(e,await s(e))}function ud(s){let t=bn.get(s);if(!t)throw Error("surface not loaded: "+s);return t}var tl=new Map;function gt(s,t={}){let e=JSON.stringify([new Mt(s).getHex(),t]),n=tl.get(e);return n||(n=new te({color:s,roughness:t.rough??.8,metalness:t.metal??0,map:t.map?ud(t.map):null,side:t.side??Pi}),t.map&&bn.has(t.map+"_nor")&&(n.normalMap=bn.get(t.map+"_nor")),t.emissive!==void 0&&(n.emissive=new Mt(t.emissive),n.emissiveIntensity=t.glow??1),t.opacity!==void 0&&t.opacity<1&&(n.transparent=!0,n.opacity=t.opacity,n.depthWrite=!1),t.lamp&&(n.userData.lamp=!0),t.indoor&&(n.userData.indoor=!0),t.organic&&(n.userData.organic=!0),t.finish&&(n.userData.finish=t.finish),tl.set(e,n)),n}var Hr='"Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans CJK JP","Noto Sans JP","Yu Gothic",sans-serif';function oe(s,t,e,n={}){let i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d"),s,t);let r=new Ie(i);r.colorSpace=Wt,n.repeat&&(r.wrapS=r.wrapT=be);let o=new te({map:r,roughness:n.rough??.7});return n.glow&&(o.emissive=new Mt(16777215),o.emissiveMap=r,o.emissiveIntensity=n.glow),n.lamp&&(o.userData.lamp=!0),n.indoor&&(o.userData.indoor=!0),n.clean&&(o.userData.clean=!0),n.metal&&(o.metalness=n.metal),o}function ie(s,t,e,n){let i=Xt(n.seed??97);for(let r=0;r<(n.stains??0)*18;r++){let o=i()*t,a=i()*e,l=6+i()*t*.18,u=4+i()*e*.12,c=s.createRadialGradient(o,a,0,o,a,Math.max(l,u)),h=.04+i()*.08;c.addColorStop(0,`rgba(40,34,28,${h})`),c.addColorStop(1,"rgba(40,34,28,0)"),s.fillStyle=c,s.beginPath(),s.ellipse(o,a,l,u,i()*3,0,7),s.fill()}for(let r=0;r<(n.streaks??0)*30;r++){let o=i()*t,a=e*(.2+i()*.8),l=1+i()*3,u=s.createLinearGradient(0,0,0,a);u.addColorStop(0,`rgba(30,28,24,${.1+i()*.14})`),u.addColorStop(1,"rgba(30,28,24,0)"),s.fillStyle=u,s.fillRect(o,0,l,a)}s.lineCap="round";for(let r=0;r<(n.cracks??0)*8;r++){let o=i()*t,a=i()*e,l=i()*6.28;s.strokeStyle=`rgba(25,22,20,${.25+i()*.25})`,s.lineWidth=.6+i()*.8,s.beginPath(),s.moveTo(o,a);for(let u=0;u<6+i()*14;u++)l+=(i()-.5)*1.2,o+=Math.cos(l)*(3+i()*6),a+=Math.sin(l)*(3+i()*6),s.lineTo(o,a);s.stroke()}for(let r=0;r<(n.gum??0)*60;r++){let o=i()*t,a=i()*e,l=1+i()*2.2;s.fillStyle=i()<.7?`rgba(40,38,36,${.35+i()*.3})`:`rgba(210,205,195,${.3+i()*.3})`,s.beginPath(),s.ellipse(o,a,l,l*(.7+i()*.3),i()*3,0,7),s.fill()}for(let r=0;r<(n.rust??0)*24;r++){let o=i()*t,a=i()*e,l=1+i()*4;if(s.fillStyle=`rgba(${120+i()*40|0},${60+i()*20|0},${30+i()*15|0},${.25+i()*.35})`,s.beginPath(),s.ellipse(o,a,l,l*.7,i()*3,0,7),s.fill(),i()<.5){let u=s.createLinearGradient(0,a,0,a+12+i()*30);u.addColorStop(0,"rgba(120,60,30,.25)"),u.addColorStop(1,"rgba(120,60,30,0)"),s.fillStyle=u,s.fillRect(o-1,a,2,40)}}if(n.moss){let r=s.createLinearGradient(0,e*.7,0,e);r.addColorStop(0,"rgba(60,80,40,0)"),r.addColorStop(1,`rgba(60,80,40,${.25*n.moss})`),s.fillStyle=r,s.fillRect(0,e*.7,t,e*.3);for(let o=0;o<40*n.moss;o++)s.fillStyle=`rgba(${50+i()*30|0},${80+i()*30|0},${35+i()*15|0},${.2+i()*.3})`,s.beginPath(),s.ellipse(i()*t,e*(.8+i()*.2),2+i()*6,1+i()*3,0,0,7),s.fill()}}function Wr(s="#77736d"){return To("wa"+s,()=>oe(512,512,(t,e,n)=>{let i=bn.get("asphalt_02")?.image;i?t.drawImage(i,0,0,e,n):(t.fillStyle="#555",t.fillRect(0,0,e,n)),t.globalCompositeOperation="multiply",t.fillStyle=s,t.fillRect(0,0,e,n),t.globalCompositeOperation="source-over";let r=Xt(5);for(let o=0;o<5;o++)t.fillStyle=`rgba(${r()<.5?"25,25,25":"120,112,100"},${.07+r()*.08})`,t.fillRect(r()*e*.8,r()*n*.8,30+r()*140,20+r()*90);ie(t,e,n,{stains:1.6,cracks:2.2,gum:1,moss:.3,seed:31});for(let o=0;o<7;o++){let a=r()*e,l=r()*n,u=20+r()*60,c=t.createRadialGradient(a,l,0,a,l,u);c.addColorStop(0,`rgba(15,14,12,${.25+r()*.25})`),c.addColorStop(1,"rgba(15,14,12,0)"),t.fillStyle=c,t.fillRect(a-u,l-u,2*u,2*u)}{let o=t.createLinearGradient(e*.3,0,e*.7,0);o.addColorStop(0,"rgba(230,225,215,0)"),o.addColorStop(.5,"rgba(230,225,215,.12)"),o.addColorStop(1,"rgba(230,225,215,0)"),t.fillStyle=o,t.fillRect(0,0,e,n)}},{repeat:!0,rough:.85}),!0)}function ll(s="#6d7678"){return To("ps"+s,()=>oe(128,128,(t,e,n)=>{t.fillStyle=s,t.fillRect(0,0,e,n),cl(t,e,n,600,.06,13),ie(t,e,n,{stains:.8,rust:1.4,streaks:.6,seed:17})},{repeat:!0,rough:.72,metal:.25}))}var el=new Map;function To(s,t,e=!1){let n=el.get(s);return n||(n=t(),e&&(n.userData.cleared=!0),el.set(s,n)),n}function cl(s,t,e,n,i,r){let o=Xt(r);for(let a=0;a<n;a++)s.fillStyle=o()<.5?`rgba(0,0,0,${i*o()})`:`rgba(255,255,255,${i*o()})`,s.fillRect(o()*t,o()*e,1+o()*2,1+o()*2)}function ul(s,t=8,e={}){return To("sd"+s+t+e.roof,()=>oe(128,128,(n,i,r)=>{n.fillStyle=s,n.fillRect(0,0,i,r);let o=i/t;for(let l=0;l<i;l+=o){let u=e.roof?n.createLinearGradient(0,l,0,l+o):n.createLinearGradient(l,0,l+o,0);u.addColorStop(0,"rgba(255,255,255,.12)"),u.addColorStop(.5,"rgba(0,0,0,.14)"),u.addColorStop(1,"rgba(255,255,255,.12)"),n.fillStyle=u,e.roof?n.fillRect(0,l,i,o):n.fillRect(l,0,o,r)}let a=Xt(s.length*7+t);for(let l=0;l<10;l++)n.fillStyle=`rgba(${e.roof?110:90},${e.roof?60:70},40,${.03+a()*.05})`,n.fillRect(a()*i,a()*r,2+a()*6,10+a()*40);cl(n,i,r,600,.05,9),n.fillStyle=`rgba(255,250,240,${.05+a()*.05})`,n.fillRect(0,0,i,r);{let l=Math.floor(a()*4)*i/4;n.fillStyle=`rgba(${a()<.5?"40,30,25":"150,140,125"},${.12+a()*.1})`,n.fillRect(l,a()*r*.5,i/4,r*.5)}ie(n,i,r,{rust:1.2,streaks:.6,stains:.7,seed:s.length*5+t})},{repeat:!0,rough:.74,metal:.2}))}var nl=new Map;function ae(s="#bdbab3",t=!0){let e=s+t,n=nl.get(e);if(!n){let i=Xt(7);n=oe(256,256,(r,o,a)=>{r.fillStyle=s,r.fillRect(0,0,o,a);for(let l=0;l<5e3;l++){let u=i();r.fillStyle=u<.5?`rgba(0,0,0,${.03+i()*.05})`:`rgba(255,255,255,${.03+i()*.05})`,r.fillRect(i()*o,i()*a,1+i()*2,1+i()*2)}for(let l=0;l<8;l++)r.fillStyle=`rgba(80,70,60,${.03+i()*.04})`,r.beginPath(),r.ellipse(i()*o,i()*a,20+i()*50,10+i()*30,i()*3,0,7),r.fill();t&&(r.fillStyle="rgba(0,0,0,.18)",r.fillRect(0,0,o,2),r.fillRect(0,0,2,a)),ie(r,o,a,{stains:2,cracks:1.2,streaks:1.3,moss:1.2,seed:s.length*13+(t?1:0)});for(let l=0;l<60;l++)r.fillStyle=i()<.5?`rgba(225,220,210,${.25+i()*.3})`:`rgba(40,36,32,${.25+i()*.3})`,r.fillRect(i()*o,i()*a,1+i()*4,1+i()*3)},{repeat:!0,rough:.85}),nl.set(e,n)}return n}function hl(s,t){let e=s.attributes.position,n=s.attributes.normal,i=new Float32Array(e.count*2);for(let r=0;r<e.count;r++){let o=Math.abs(n.getX(r)),a=Math.abs(n.getY(r)),l=Math.abs(n.getZ(r)),u,c;a>=o&&a>=l?(u=e.getX(r),c=e.getZ(r)):o>=l?(u=e.getZ(r),c=e.getY(r)):(u=e.getX(r),c=e.getY(r)),i[r*2]=u/t,i[r*2+1]=c/t}return s.setAttribute("uv",new de(i,2)),s}var F_=new L(0,1,0);function Xt(s){return()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296}var Xr=[],wo=[],fl=!0;function Ao(s){fl=s}var Vr=null;var il=s=>Vr?Vr.ax-s:s,rl=s=>Vr?Vr.az-s:s;function qr(s,t,e,n,i){s=il(s),e=il(e),t=rl(t),n=rl(n),fl&&Xr.push({x0:Math.min(s,e),z0:Math.min(t,n),x1:Math.max(s,e),z1:Math.max(t,n),y0:i,y1:i,axis:-1})}function Yr(s,t,e){if(!e.length)return;let n=yn(e.map(i=>(i.userData.keepUV||(i.deleteAttribute("uv"),i.setAttribute("uv",new at(new Float32Array(i.attributes.position.count*2),2))),i.index?i.toNonIndexed():i)),!1);n&&s.add(new Dt(n,t))}var Ni=(s,t,e,n,i=1,r=1,o=1,a=0,l=0,u=0)=>{let c=new Ot().compose(new L(t,e,n),new ue().setFromEuler(new Ze(u,a,l)),new L(i,r,o)),h=s.clone().applyMatrix4(c);return h.userData={...s.userData},h},sl=new Map;function Eo(s,t="leaf"){let e=s+t,n=sl.get(e);if(!n){let i=Xt(t==="needle"?5:9);n=oe(128,128,(r,o,a)=>{r.clearRect(0,0,o,a);let l={r:(s>>16&255)/255,g:(s>>8&255)/255,b:(s&255)/255},u=c=>`rgb(${Math.min(255,l.r*255*c)|0},${Math.min(255,l.g*255*c)|0},${Math.min(255,l.b*255*c)|0})`;if(t==="needle")for(let c=0;c<9;c++){let h=16+i()*96,d=16+i()*96;for(let f=0;f<40;f++){let p=i()*6.283,m=8+i()*16;r.strokeStyle=u(.6+i()*.7),r.lineWidth=1.2+i()*.8,r.beginPath(),r.moveTo(h,d),r.lineTo(h+Math.cos(p)*m,d+Math.sin(p)*m),r.stroke()}}else for(let c=0;c<70;c++){let h=12+i()*104,d=12+i()*104,f=i()*6.283,p=5+i()*7;r.fillStyle=u(.55+i()*.8),r.beginPath(),r.ellipse(h,d,p,p*.5,f,0,7),r.fill()}},{rough:.9}),n.alphaTest=.5,n.side=we,n.userData.organic=!0,n.map.generateMipmaps=!1,n.map.minFilter=Kn,sl.set(e,n)}return n}function dl(s,t,e,n,i,r,o,a){let l=new Te(1,1);l.userData.keepUV=!0;let u=Math.round(8+r*a*o*7),c=n+o*.45;for(let h=0;h<u;h++){let d=t()*6.283,f=Math.acos(1-t()*1.6),p=.5+.5*Math.sqrt(t()),m=Math.sin(f)*Math.cos(d)*p,g=Math.cos(f)*p,M=Math.sin(f)*Math.sin(d)*p,y=(.35+t()*.35)*Math.min(r,a,1.6),S=g<.3?0:g<.7?1:2,x=e+m*r*.5,_=n+g*o,v=i+M*a*.5;for(let b of[0,1.5708]){let T=Ni(l,x,_,v,y,y,y,t()*6.283+b,(t()-.5)*1.2,(t()-.5)*1.2),A=new L(x-e,(_-c)*1.5,v-i).normalize(),w=T.attributes.normal;for(let E=0;E<w.count;E++)w.setXYZ(E,A.x,A.y,A.z);s[Math.min(3,S+(t()<.25?1:0))].push(T)}}}function Co(s){let t=new DataView(s),e=t.getUint32(4,!0),n=t.getFloat32(8,!0),i=t.getFloat32(12,!0);return{n:e,spacing:n,half:i,h:new Float32Array(s,16,e*e)}}function pl(s,t,e){let n=(t+s.half)/s.spacing,i=(e+s.half)/s.spacing;if(n<0||i<0||n>s.n-1.001||i>s.n-1.001)return NaN;let r=Math.floor(n),o=Math.floor(i),a=n-r,l=i-o,u=s.n,c=s.h[o*u+r],h=s.h[o*u+r+1],d=s.h[(o+1)*u+r],f=s.h[(o+1)*u+r+1];return(c*(1-a)+h*a)*(1-l)+(d*(1-a)+f*a)*l}var Zr=class{constructor(t,e){this.near=t;this.far=e;Qe(this,"base",0);Qe(this,"override",null);Qe(this,"hole",null)}raw(t,e){let n=pl(this.near,t,e);return n!==n&&(n=pl(this.far,t,e)),n!==n&&(n=5),n}flatten(t){let e=this.near,n=e.n,i=2,r=new Uint8Array(n*n);for(let o=0;o<n;o++)for(let a=0;a<n;a++)r[o*n+a]=t(-e.half+a*e.spacing,-e.half+o*e.spacing)?1:0;for(let o=0;o<2;o++){let a=e.h.slice();for(let l=i;l<n-i;l++)for(let u=i;u<n-i;u++){if(r[l*n+u])continue;let c=0,h=0;for(let d=-i;d<=i;d++)for(let f=-i;f<=i;f++){let p=(l+d)*n+u+f;if(r[p])continue;let m=3-Math.max(Math.abs(f),Math.abs(d));c+=a[p]*m,h+=m}h&&(e.h[l*n+u]=c/h)}}}height(t,e){let n=this.raw(t,e);return this.override?this.override(t,e,n):n}};function ml(s,t,e,n,i){let r=Math.round(2*t/e)+1,o=new Float32Array(r*r*3),a=new Float32Array(r*r*2);for(let c=0;c<r;c++)for(let h=0;h<r;h++){let d=-t+h*e,f=-t+c*e,p=c*r+h,m=s.height(d,f);n>0&&Math.abs(d)<n&&Math.abs(f)<n&&(m-=i),o[p*3]=d,o[p*3+1]=m,o[p*3+2]=f,a[p*2]=h/(r-1),a[p*2+1]=1-c/(r-1)}let l=[];for(let c=0;c<r-1;c++)for(let h=0;h<r-1;h++){let d=c*r+h,f=d+1,p=d+r,m=p+1;if(s.hole){let g=-t+(h+.5)*e,M=-t+(c+.5)*e,y=e*.5;if(s.hole(g-y,M-y)||s.hole(g+y,M-y)||s.hole(g-y,M+y)||s.hole(g+y,M+y)||s.hole(g,M))continue}l.push(d,p,f,f,p,m)}let u=new Nt;return u.setAttribute("position",new de(o,3)),u.setAttribute("uv",new de(a,2)),u.setIndex(l),u.computeVertexNormals(),u}function Ve(s,t){let e=Math.sin(s*127.1+t*311.7)*43758.5453;return e-Math.floor(e)}function $r(s,t){let e=Math.floor(s),n=Math.floor(t),i=s-e,r=t-n;i=i*i*(3-2*i),r=r*r*(3-2*r);let o=Ve(e,n),a=Ve(e+1,n),l=Ve(e,n+1),u=Ve(e+1,n+1);return o+(a-o)*i+(l-o)*r+(o-a-l+u)*i*r}var hd=s=>(s/=255,s<=.04045?s/12.92:Math.pow((s+.055)/1.055,2.4)),Ro=s=>(s=Math.max(0,Math.min(1,s)),255*(s<=.0031308?s*12.92:1.055*Math.pow(s,1/2.4)-.055));function Po(s,t,e){let n=s.width,i=s.height,r=document.createElement("canvas");r.width=n,r.height=i;let o=r.getContext("2d");o.drawImage(s,0,0);let a=o.getImageData(0,0,n,i),l=a.data,u=new Float32Array(256);for(let c=0;c<256;c++)u[c]=hd(c);for(let c=0;c<i;c++)for(let h=0;h<n;h++){let d=(c*n+h)*4,f=u[l[d]],p=u[l[d+1]],m=u[l[d+2]],g=.2126*f+.7152*p+.0722*m;f=(g+(f-g)*.8)*.9+.012,p=(g+(p-g)*.8)*.9+.013,m=(g+(m-g)*.8)*.9+.013;let M=.2126*f+.7152*p+.0722*m;if(M>.1){let y=(.1+(M-.1)*.35)/M;f*=y,p*=y,m*=y}if(t<1e3&&!(p>f*1.1&&p>m*1.06&&p>.02)){let y=-t+(h+.5)*2*t/n,S=-t+(c+.5)*2*t/i,x=Ve(Math.floor(y/3),Math.floor(S/3)),_=.95+.1*Ve(h,c),v=(.2+.035*x)*_;f=v*1.02*.8+f*.2,p=v*.8+p*.2,m=v*.94*.8+m*.2}else if(t<1e3&&(()=>{let y=-t+(h+.5)*2*t/n,S=-t+(c+.5)*2*t/i;if(y<-10||y>120||S<-50||S>35)return!1;let x=e.height(y,S);return x>4.5&&x<12})()){let y=-t+(h+.5)*2*t/n,S=-t+(c+.5)*2*t/i,x=.85+.3*Ve(h,c);if($r(y*.35,S*.35)>.5)f=.034*x,p=.058*x,m=.022*x;else{let v=Math.floor(e.height(y,S)*2.5)%2?1:.86;f=.13*v*x,p=.118*v*x,m=.098*v*x}}else if(t<1e3){let y=-t+(h+.5)*2*t/n,S=-t+(c+.5)*2*t/i,x=$r(y*.22+11,S*.22+5)*.7+$r(y*.6,S*.6)*.3,_=.8+.4*Ve(h,c);if(x>.6)f=(.045*.7+f*.3)*_,p=(.085*.7+p*.3)*_,m=(.03*.7+m*.3)*_;else if(x>.57){let v=.26*(.95+.1*Ve(h,c));f=v*1.01,p=v,m=v*.96}else{let v=Ve(Math.floor(y/3),Math.floor(S/3)),b=.95+.1*Ve(h,c),T=(.2+.035*v)*b;f=T*1.02*.85+f*.15,p=T*.85+p*.15,m=T*.94*.85+m*.15}}l[d]=Ro(f),l[d+1]=Ro(p),l[d+2]=Ro(m),l[d+3]=255}return o.putImageData(a,0,0),r}function gl(s,t){let e=new Ie(s);e.colorSpace=Wt,e.anisotropy=8,e.name=t;let n=new te({map:e,roughness:.95,metalness:0});return n.userData.canopy=t==="photo_far",n.onBeforeCompile=i=>{i.uniforms.canSun={value:new pt(-.709,.497)},i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
      }`)},n.customProgramCacheKey=()=>"canopy",n}function xl(s,t,e,n=1){let i=new jt,r=new Dt(ml(s,5e3,25*n,630,4),gl(e,"photo_far"));r.receiveShadow=!0,i.add(r);let o=new Dt(ml(s,640,2.5*n,0,0),gl(t,"photo_near"));return o.receiveShadow=!0,i.add(o),i}var Ue=class s{constructor(t){Qe(this,"pts");Qe(this,"cum");Qe(this,"len");let e=[];for(let n of t)(!e.length||Math.hypot(n[0]-e[e.length-1][0],n[1]-e[e.length-1][1])>.05)&&e.push([n[0],n[1]]);this.pts=e,this.cum=[0];for(let n=1;n<e.length;n++)this.cum.push(this.cum[n-1]+Math.hypot(e[n][0]-e[n-1][0],e[n][1]-e[n-1][1]));this.len=this.cum[this.cum.length-1]}at(t){let e=this.cum,n=this.pts,i=1;if(t<=0)i=1;else if(t>=this.len)i=n.length-1;else{let h=1,d=e.length-1;for(;h<d;){let f=h+d>>1;e[f]<t?h=f+1:d=f}i=h}let r=n[i-1],o=n[i],a=e[i]-e[i-1]||1e-6,l=(t-e[i-1])/a,u=(o[0]-r[0])/a,c=(o[1]-r[1])/a;return{x:r[0]+(o[0]-r[0])*l,z:r[1]+(o[1]-r[1])*l,dx:u,dz:c}}dir(t,e=3){let n=this.at(t-e),i=this.at(t+e),r=Math.hypot(i.x-n.x,i.z-n.z)||1;return{dx:(i.x-n.x)/r,dz:(i.z-n.z)/r}}smooth(t=2,e=3){let n=[],i=Math.max(2,Math.ceil(this.len/t));for(let r=0;r<=i;r++){let o=this.at(this.len*r/i);n.push([o.x,o.z])}for(let r=0;r<e;r++){let o=[n[0]];for(let a=1;a<n.length-1;a++)o.push([(n[a-1][0]+2*n[a][0]+n[a+1][0])/4,(n[a-1][1]+2*n[a][1]+n[a+1][1])/4]);o.push(n[n.length-1]),n=o}return new s(n)}offset(t,e=1){let n=[],i=Math.max(2,Math.ceil(this.len/e));for(let r=0;r<=i;r++){let o=this.len*r/i,a=this.at(o),l=this.dir(o,Math.min(2,e*2)),u=typeof t=="number"?t:t(o);n.push([a.x+l.dz*u,a.z-l.dx*u])}return new s(n)}slice(t,e,n=1){let i=[],r=Math.max(1,Math.ceil(Math.abs(e-t)/n));for(let o=0;o<=r;o++){let a=this.at(t+(e-t)*o/r);i.push([a.x,a.z])}return new s(i)}reversed(){return new s([...this.pts].reverse())}project(t,e){let n=1e18,i=0,r=0;for(let o=1;o<this.pts.length;o++){let a=this.pts[o-1],l=this.pts[o],u=l[0]-a[0],c=l[1]-a[1],h=u*u+c*c||1e-9,d=((t-a[0])*u+(e-a[1])*c)/h;d=Math.max(0,Math.min(1,d));let f=a[0]+u*d,p=a[1]+c*d,m=(t-f)**2+(e-p)**2;if(m<n){n=m,i=this.cum[o-1]+Math.sqrt(h)*d;let g=Math.sqrt(h);r=((t-a[0])*c-(e-a[1])*u)/g*-1}}return{s:i,lat:-r,dist:Math.sqrt(n)}}};function Pt(s,t,e,n={}){let i=n.step??2,r=n.tile??2,o=n.s0??0,a=n.s1??s.len,l=Math.max(1,Math.ceil((a-o)/i)),u=t.length,c=n.closed?[...t,t[0]]:t,h=c.length,d=[0];for(let M=1;M<h;M++)d.push(d[M-1]+Math.hypot(c[M][0]-c[M-1][0],c[M][1]-c[M-1][1]));let f=[],p=[],m=[];for(let M=0;M<=l;M++){let y=o+(a-o)*M/l,S=s.at(y),x=s.dir(y,Math.min(3,i)),_=e(y),v=n.lateral?n.lateral(y):0;for(let b=0;b<h;b++){let T=c[b][0]+v;f.push(S.x+x.dz*T,_+c[b][1],S.z-x.dx*T),p.push(y/r,d[b]/r)}}for(let M=0;M<l;M++)for(let y=0;y<h-1;y++){let S=M*h+y,x=S+1,_=S+h,v=_+1;m.push(S,x,_,x,v,_)}let g=new Nt;return g.setAttribute("position",new at(f,3)),g.setAttribute("uv",new at(p,2)),g.setIndex(m),g.computeVertexNormals(),g}function Fe(s,t,e=0,n=s.len,i){let r=[];for(let o=e;o<=n;o+=t){let a=o+(i?i():0),l=s.at(a),u=s.dir(a,1.5);r.push({s:a,x:l.x,z:l.z,dx:u.dx,dz:u.dz})}return r}function Qn(s,t){let e=[];for(let n of t){let i=n.startsWith("-"),r=s.rails.find(a=>a.id===Number(i?n.slice(1):n));if(!r)throw Error("no way "+n);let o=i?[...r.g].reverse():r.g;for(let a of o)(!e.length||Math.hypot(a[0]-e[e.length-1][0],a[1]-e[e.length-1][1])>.3)&&e.push(a)}return new Ue(e)}function _l(s){let t=Qn(s,["1414342138","645982034","1565065314","638655475","638655473","137964516","171225090","143819527"]).smooth(2,4),e=Qn(s,["-211148725","-1565099677","-645982052","-638655476","-638655472","-28728110","-171225087","-171225089"]).smooth(2,4),n=Qn(s,["746751547","1433501319","249149387","496678289","137958727","1410539132","1410539131"]).smooth(2,4),i=Qn(s,["-171216007","-1433501320","-1565444286","-645982045","-496678290","-181579928","-1410539134","-1410539133"]).smooth(2,4),r=Qn(s,["-665043832","-495005748","-171491644","-495005745","171491638"]).smooth(2,4),o=Qn(s,["184693566","171491642","495005747","171491643","495005746","171491641"]).smooth(2,4),a=s.water.filter(M=>M.role==="outer"),l=M=>{let y=[];for(let S of a){let x=S.g.filter(_=>_[0]>-400&&_[0]<1200&&Math.abs(_[1])<600);x.length>y.length&&M(x)&&(y=x)}return y},u=a.map(M=>M.g.filter(y=>y[0]>-400&&y[0]<1e3&&Math.abs(y[1])<600)).filter(M=>M.length>10),c=M=>{let y=M[0];for(let S of M)Math.abs(S[0])<Math.abs(y[0])&&(y=S);return y[1]};u.sort((M,y)=>c(M)-c(y));let h=M=>M[0][0]<M[M.length-1][0]?M:[...M].reverse(),d=new Ue(h(u[0])).smooth(2,2),f=new Ue(h(u[u.length-1])).smooth(2,2),p=s.platforms.filter(M=>!M.tunnel&&(M.ref==="1;2"||M.ref==="3;4")).map(M=>M.g),m=s.roads.find(M=>M.id===254325088),g=new Ue(m?[...m.g].sort((M,y)=>M[0]-y[0]):[[-60,-50],[120,4]]).smooth(2,3);return{chuoN:t,chuoS:e,sobuA:n,sobuB:i,maruA:r,maruB:o,riverN:d,riverS:f,platforms:p,sotobori:g}}var Zt=1.2,Io=11.1,he=Io+1.1,ee=18.9,Gt={x0:-11.5,x1:10.6,z0:-46,z1:50},yl={x:10.55,z:-8,y:ee+1.55,yaw:.53,pitch:-.065,fov:50};function Jr(s,t){let e=(Math.imul(s,1597334677)^Math.imul(t,3812015801))>>>0;return e^=e>>>16,e=Math.imul(e,2246822519)>>>0,e^=e>>>13,(e&65535)/65535}function ei(s,t){let e=Math.floor(s),n=Math.floor(t),i=s-e,r=t-n;i=i*i*(3-2*i),r=r*r*(3-2*r);let o=Jr(e,n),a=Jr(e+1,n),l=Jr(e,n+1),u=Jr(e+1,n+1);return o+(a-o)*i+(l-o)*r+(o-a-l+u)*i*r}var cn=(s,t)=>ei(s,t)*.55+ei(s*2.1+7,t*2.1+3)*.3+ei(s*4.3+1,t*4.3+11)*.15,_e=s=>Io-6e-4*Math.max(0,s-60),ni=s=>{let t=_e(Math.min(s,60));if(s<60)return t;if(s<190){let e=(s-60)/130;return t+4.4*e*e*(3-2*e)}return t+4.4+Math.min(3.5,(s-190)*.0075)},bt=6.3,ii=28,le=6.2,ri=86;var Be=4.1,Oe=2.1,Pn=-1.3,bl=new WeakMap;function jr(s){let t=bl.get(s);if(t)return t;let e=s.riverS,n=Math.ceil(e.len/2)+1,i=new Float32Array(n);for(let o=0;o<n;o++){let a=e.at(o*2),l=s.chuoN.project(a.x,a.z).dist,u=Math.min(5.5,Math.max(1.6,l-3.4)),c=a.x<62?Math.min(1,(62-a.x)/14):a.x>112?Math.min(1,(a.x-112)/14):0;i[o]=a.x<-60||a.x>210?1.6:1.6+(u-1.6)*c*c*(3-2*c)}let r=i.map((o,a)=>{let l=0,u=0;for(let c=-3;c<=3;c++){let h=a+c;h>=0&&h<n&&(l+=i[h],u++)}return l/u});return t=o=>{let a=Math.max(0,Math.min(n-1.001,o/2)),l=Math.floor(a);return r[l]+(r[l+1]-r[l])*(a-l)},bl.set(s,t),t}function Qr(s){let t=s.riverS,e=(o,a)=>{let l=p=>{let m=o.at(p);return t.project(m.x+m.dz*a,m.z-m.dx*a).lat-Pn},u=0,c=o.len;for(let p=0;p<50;p++){let m=(u+c)/2;o.at(m).x<70?u=m:c=m}let h=u;for(;h<o.len&&l(h)>0;)h+=.5;let d=h-.5,f=h;for(let p=0;p<30;p++){let m=(d+f)/2;l(m)>0?d=m:f=m}return(d+f)/2},n=(o,a)=>{let l=e(o,a),u=o.at(l);return t.project(u.x+u.dz*a,u.z-u.dx*a).s},i=[n(s.maruA,-Oe),n(s.maruB,Oe)],r=[n(s.maruA,Oe),n(s.maruB,-Oe)];return{h0:Math.min(...i),h1:Math.max(...i),p0:Math.min(...r),p1:Math.max(...r),cross:e}}function fd(s){let t=Qr(s),e=s.maruA,n=s.maruB,i=s.riverS;return r=>{if(r.x<-40||r.x>140)return!1;let o=r.y-bt,a=i.project(r.x,r.z);if(a.s>t.h0-2.8&&a.s<t.h1+2.8&&a.lat>-8&&a.lat<4&&o>-2&&o<Be+.85+1.6)return!0;if(o>-1&&o<3.7+.5+.6){for(let l of[e,n])if(l.project(r.x,r.z).dist<1.4+.3+.5)return!0}return!1}}function Ml(s,t){let e=(r,o,a)=>{let l=Math.ceil(r.len/2)+1,u=new Float32Array(l);for(let h=0;h<l;h++){let d=h*2,f=r.at(d),p=r.dir(d),m=0;for(let g of[7,9,11])m+=t.raw(f.x+p.dz*g*o,f.z-p.dx*g*o);u[h]=a(f.x,Math.max(Zt+2.2,Math.min(16,m/3)),f.z)}let c=new Float32Array(l);for(let h=0;h<l;h++){let d=0,f=0;for(let p=-4;p<=4;p++){let m=h+p;m>=0&&m<l&&(d+=u[m],f++)}c[h]=d/f}return h=>{let d=Math.max(0,Math.min(l-1.001,h/2)),f=Math.floor(d);return c[f]+(c[f+1]-c[f])*(d-f)}},n=e(s.riverN,1,(r,o)=>r<74&&r>10?4.6:o),i=e(s.riverS,-1,(r,o)=>r<205?_e(r)-.6:r<285?Math.max(o,9.6):o);return{north:n,south:i}}var Lo=90,Uo=300,No=1.3,Cn=1.75;function Sl(s){let t=jr(s);return(e,n)=>{if(e<-120||e>700)return!1;let i=s.riverN.project(e,n),r=s.riverS.project(e,n),o=e>Lo-2&&e<Uo+2?Cn+1.6:1.2;return i.lat<o&&i.dist<120&&r.dist<120?r.lat>-Math.max(1.2,t(r.s)-.2):!1}}function Fo(s,t,e){return oe(512,512,(n,i,r)=>{let o=Xt(t);n.fillStyle=s,n.fillRect(0,0,i,r);for(let a=0;a<9e3;a++){let l=o();n.fillStyle=l<.5?`rgba(0,0,0,${.04+o()*.06})`:`rgba(255,255,255,${.03+o()*.05})`,n.fillRect(o()*i,o()*r,1+o()*2.5,1+o()*2.5)}if(e){let a=r/8,l=i/5;for(let u=0;u<8;u++)for(let c=-1;c<6;c++){let h=u%2*l/2,d=o();n.fillStyle=`rgba(${d<.5?"30,28,25":"235,230,220"},${.05+o()*.08})`,n.fillRect(c*l+h+2,u*a+2,l-4,a-4),n.fillStyle="rgba(20,18,16,.45)",n.fillRect(c*l+h,u*a,l,2.5),n.fillRect(c*l+h,u*a,2.5,a)}}else{for(let a=0;a<r;a+=r/8)n.fillStyle="rgba(25,22,20,.25)",n.fillRect(0,a,i,2);for(let a=0;a<40;a++)n.fillStyle="rgba(30,28,26,.5)",n.beginPath(),n.arc(o()*i,Math.floor(o()*8)*r/8+r/16,2.5,0,7),n.fill()}ie(n,i,r,{stains:3,streaks:3.5,cracks:1.5,moss:1.5,rust:.6,seed:t+5});for(let a=0;a<70;a++){let l=o()*i,u=r*(.2+o()*.9),c=n.createLinearGradient(0,0,0,u);c.addColorStop(0,`rgba(18,18,16,${.18+o()*.25})`),c.addColorStop(1,"rgba(18,18,16,0)"),n.fillStyle=c,n.fillRect(l,0,2+o()*7,u)}},{repeat:!0,rough:.92})}var dd=null;function Tl(){return dd??(dd=Fo("#6c6a64",12,!0))}var vl=new Map;function pd(s,t=3){let e=s+":"+t,n=vl.get(e);if(n)return n;let i={r:(s>>16&255)/255,g:(s>>8&255)/255,b:(s&255)/255};return n=oe(256,256,(r,o,a)=>{let l=Xt(t);r.clearRect(0,0,o,a);let u=(c,h=0)=>`rgb(${Math.min(255,i.r*255*c+h*10)|0},${Math.min(255,i.g*255*c+h*6)|0},${Math.min(255,i.b*255*c)|0})`;r.strokeStyle="rgba(70,60,40,.9)",r.lineWidth=1.4;for(let c=0;c<10;c++){r.beginPath();let h=l()*o,d=l()*a;r.moveTo(h,d);for(let f=0;f<5;f++)h+=(l()-.5)*60,d+=(l()-.5)*60,r.lineTo(h,d);r.stroke()}for(let c=0;c<46;c++){let h=22+l()*(o-44),d=22+l()*(a-44),f=10+l()*15,p=l()*6.283,m=.55+l()*.75,g=l()<.15?1:0;r.save(),r.translate(h,d),r.rotate(p),r.scale(1,.55+l()*.45),r.fillStyle=u(m,g),r.beginPath(),r.moveTo(0,f*.9),r.bezierCurveTo(-f*1.1,f*.3,-f*1,-f*.6,-f*.35,-f*.55),r.bezierCurveTo(-f*.2,-f*1.05,f*.2,-f*1.05,f*.35,-f*.55),r.bezierCurveTo(f*1,-f*.6,f*1.1,f*.3,0,f*.9),r.fill(),r.strokeStyle=`rgba(255,255,220,${.12+l()*.12})`,r.lineWidth=1,r.beginPath(),r.moveTo(0,f*.8),r.lineTo(0,-f*.6),r.stroke(),r.restore()}},{rough:.8}),n.alphaTest=.5,n.side=we,n.userData.organic=!0,n.userData.gain=2.4,n.map.generateMipmaps=!1,n.map.minFilter=Kn,vl.set(e,n),n}var Do=new Te(1,1);function ti(s,t,e,n,i){let r=Xt(i.seed),o=i.avoid??(()=>!1),a=i.density??2.6,l=i.scale??1,u=new Ot,c=new ue,h=new Ze,d=new L,f=new L;for(let p=e;p<n;p+=.45){let m=t(p,0),g=m.h,M=Math.max(1,Math.round(g*a/2.2));for(let y=0;y<M;y++){let S=Math.min(1.08,(y+r())/M*1.08),x=S*g,_=cn(p*.07+i.seed,x*.12)*.75+cn(p*.3,x*.3)*.25,v=cn(p*.022+i.seed*1.3,x*.05+2),b=cn(p*.05+7+i.seed,x*.09+5),T=cn(p*.06+11,x*.11+i.seed),A=i.cover-(S<.15?(.15-S)*2.5:0)-(v>.55?(v-.55)*2.4:0);if(_>A)continue;let w=.12+1*Math.pow(Math.max(0,(A-_)/Math.max(.05,A)),.7)*(.6+.8*cn(p*.15+3,x*.2+9)),E=t(p+(r()-.5)*.4,S),R=w>.55?3:w>.3?2:1;for(let P=0;P<R;P++){let C=w*(P+.4+r()*.6)/R,N=(.55+r()*.65)*l*(P===R-1?1.15:.9);d.copy(E.p).addScaledVector(E.n,C),d.y+=(r()-.5)*.3;let I=Math.atan2(E.n.x,E.n.z)+(r()-.5)*1.4;h.set(-(.2+r()*.9),I,(r()-.5)*3,"YXZ"),c.setFromEuler(h),f.set(N,N,N),u.compose(d,c,f);let D=Do.clone().applyMatrix4(u),U=new L().copy(E.n).multiplyScalar(.8).add(new L(r()-.5,.55+r()*.3,r()-.5).multiplyScalar(.6)).normalize(),k=D.attributes.normal;for(let j=0;j<k.count;j++)k.setXYZ(j,U.x,U.y,U.z);D.userData.keepUV=!0;let X=P<R-1?0:r()<.12?3:S>.6||r()<.45?2:1;P===R-1&&(b<.36||S<.35&&r()<.6-S?X=r()<.6?4:0:T>.64&&r()<.55&&(X=5)),o(d)||s[X].push(D)}if(i.curtains&&y===M-1&&cn(p*.045+i.seed*3,1.7)>1-i.curtains){let P=Math.min(g*.7,2.5+cn(p*.13,4.1)*6);for(let C=0;C<P;C+=.32){let N=t(p+(r()-.5)*.8,1-C/g),I=.25+.75*Math.sin(Math.PI*Math.min(1,C/P))*(.6+.6*cn(p*.3,C*.2));for(let D=0;D<3;D++){d.copy(N.p).addScaledVector(N.n,I*(.5+r()*.7)),d.y+=(r()-.5)*.25,h.set(-(.1+r()*.6),Math.atan2(N.n.x,N.n.z)+(r()-.5)*1.6,(r()-.5)*3,"YXZ"),c.setFromEuler(h),f.setScalar((.6+r()*.5)*l),u.compose(d,c,f);let U=Do.clone().applyMatrix4(u);U.userData.keepUV=!0;let k=new L(N.n.x,.5+r()*.4,N.n.z).normalize(),X=U.attributes.normal;for(let j=0;j<X.count;j++)X.setXYZ(j,k.x,k.y,k.z);o(d)||s[r()<.25?3:r()<.8?2:1].push(U)}}}if(i.drape&&S>.92&&r()<i.drape)for(let P=0;P<3;P++){let C=t(p+(r()-.5)*.6,1-P*.07-r()*.05);d.copy(C.p).addScaledVector(C.n,.25+r()*.2),h.set(-.1,Math.atan2(C.n.x,C.n.z)+(r()-.5),(r()-.5)*2,"YXZ"),c.setFromEuler(h),f.setScalar(.6+r()*.4),u.compose(d,c,f);let N=Do.clone().applyMatrix4(u);N.userData.keepUV=!0;let I=N.attributes.normal;for(let D=0;D<I.count;D++)I.setXYZ(D,C.n.x,.3,C.n.z);o(d)||s[1].push(N)}}}}function He(s,t,e,n=1500){for(let i=0;i<e.length;i+=n){let r=yn(e.slice(i,i+n).map(o=>o.index?o.toNonIndexed():o),!1);if(r){let o=new Dt(r,t);o.castShadow=!0,o.receiveShadow=!0,s.add(o)}}}function Rn(s,t,e,n,i,r,o,a,l){let u=typeof r=="number"?()=>r:r,c=[],h=[],d=[],f=7,p=Math.ceil((i-n)/1.5);for(let v=0;v<=p;v++){let b=n+(i-n)*v/p,T=s.at(b),A=s.dir(b,2),w=A.dz*t,E=-A.dx*t,R=e(b),P=u(b);for(let C=0;C<=f;C++){let N=l?Math.max(Zt-1.5,l[0]):Zt-1.5,I=l?Math.min(R,l[1]):R,D=N+(I-N)*C/f,U=(D-(Zt-1.5))/(R-(Zt-1.5)),k=P*Math.pow(Math.max(0,U),1.3);c.push(T.x+w*k,D,T.z+E*k),h.push(b/4,D/4)}}let m=f+1;for(let v=0;v<p;v++)for(let b=0;b<f;b++){let T=v*m+b,A=T+1,w=T+m,E=w+1;t>0?d.push(T,w,A,A,w,E):d.push(T,A,w,A,E,w)}let g=new Nt;g.setAttribute("position",new at(c,3)),g.setAttribute("uv",new at(h,2)),g.setIndex(d),g.computeVertexNormals();let M=new jt;if(M.add(new Dt(g,o)),l&&l[1]<99)return M;let y=[],S=[],x=[];for(let v=0;v<=p;v++){let b=n+(i-n)*v/p,T=s.at(b),A=s.dir(b,2),w=A.dz*t,E=-A.dx*t,R=e(b),P=u(b);for(let C of[P-.05,P+.45,P+3])y.push(T.x+w*C,R+(C<P+.4?.05:0),T.z+E*C),S.push(b/2,C/2)}for(let v=0;v<p;v++)for(let b=0;b<2;b++){let T=v*3+b,A=T+1,w=T+3,E=w+1;t>0?x.push(T,w,A,A,w,E):x.push(T,A,w,A,E,w)}let _=new Nt;return _.setAttribute("position",new at(y,3)),_.setAttribute("uv",new at(S,2)),_.setIndex(x),_.computeVertexNormals(),M.add(new Dt(_,a)),M}function Kr(s,t,e,n){let i=typeof n=="number"?()=>n:n;return(r,o)=>{let a=i(r),l=s.at(r),u=s.dir(r,2),c=u.dz*t,h=-u.dx*t,d=e(r),f=Zt-.2,p=f+(d-f)*Math.min(1,o),m=a*Math.pow(Math.min(1,(p-(Zt-1.5))/(d-(Zt-1.5))),1.3);return{p:new L(l.x+c*m,p,l.z+h*m),n:new L(-c,0,-h),h:d-f}}}var md=()=>{let s=new te({color:2304539,roughness:.04,metalness:0});return s.userData.water=!0,s.name="water",s};function gd(s){let t=s.riverN,e=s.riverS,n=[],i=[],r=[],o=Math.ceil(t.len/2);for(let u=0;u<=o;u++){let c=t.at(t.len*u/o),h=e.project(c.x,c.z),d=e.at(h.s);for(let[f,p]of[[c,0],[d,1]]){let m=(c.x+d.x)/2,g=(c.z+d.z)/2,M=f.x-m,y=f.z-g,S=Math.hypot(M,y)||1;n.push(f.x+M/S*.6,Zt,f.z+y/S*.6),i.push(f.x/8,f.z/8)}}for(let u=0;u<o;u++){let c=u*2,h=c+1,d=c+2,f=c+3;r.push(c,h,d,h,f,d)}let a=new Nt;return a.setAttribute("position",new at(n,3)),a.setAttribute("uv",new at(i,2)),a.setIndex(r),a.computeVertexNormals(),a.attributes.normal.getY(0)<0&&(a.setIndex(r.map((u,c)=>r[c-c%3+[0,2,1][c%3]])),a.computeVertexNormals()),a}function wl(s,t){let e=new jt;e.add(new Dt(gd(s),md()));let n=Fo("#8d8a82",11,!0),i=Fo("#7f7c75",23,!1),r=ae("#8f8b83",!1),o=s.riverN.project(-110,-45).s,a=s.riverN.project(680,300).s,l=s.riverS.project(-110,-30).s,u=s.riverS.project(680,320).s,c=(S,x)=>{let _=0,v=S.len;for(let b=0;b<40;b++){let T=(_+v)/2;S.at(T).x<x?_=T:v=T}return _},h=c(s.riverN,Lo),d=c(s.riverN,Uo);e.add(Rn(s.riverN,1,t.north,o,h,.9,n,r)),e.add(Rn(s.riverN,1,t.north,d,a,.9,n,r));{let S=w=>t.north(w)-No;e.add(Rn(s.riverN,1,S,h,d,.25,n,ae("#6f6a60",!1)));let x=[[Cn,-No-.05],[Cn,.55],[Cn+.3,.55],[Cn+.3,0],[Cn+1.8,0]],_=Pt(s.riverN,x,w=>t.north(w),{s0:h,s1:d,step:1.5,tile:2});e.add(new Dt(_,r));let v=Xt(91),b=[12888168,11045458,14205064,9731662],T=[7109180,5793838],A=[[],[],[],[],[],[]];for(let w=h+1;w<d-1;w+=.45+v()*.9){if(ei(w*.08,3)<.25)continue;let E=s.riverN.at(w),R=s.riverN.dir(w,2),P=.55+v()*(Cn-.8),C=S(w)+.05,N=E.x+R.dz*P,I=E.z-R.dx*P,D=v()<.6,U=D?18+Math.floor(v()*14):7+Math.floor(v()*7),k=D?1.2+v()*.9:.3+v()*.4;for(let X=0;X<U;X++){let j=v()*6.283,it=(v()*.6+.1)*(D?1:.6),F=.03+v()*.03,z=k*(.6+v()*.5),wt=N+(v()-.5)*.3,Vt=I+(v()-.5)*.3,qt=wt+Math.cos(j)*z*it,Ft=Vt+Math.sin(j)*z*it,Jt=-Math.sin(j)*F,se=Math.cos(j)*F,me=A[v()<(D?.8:.4)?Math.floor(v()*4):4+Math.floor(v()*2)],Bt=[wt-Jt,C,Vt-se,wt+Jt,C,Vt+se,qt,C+z*(1-it*it*.5),Ft];me.push(...Bt,Bt[0],Bt[1],Bt[2],Bt[6],Bt[7],Bt[8],Bt[3],Bt[4],Bt[5])}}A.forEach((w,E)=>{if(!w.length)return;let R=new Nt;R.setAttribute("position",new at(w,3)),R.computeVertexNormals(),R.setAttribute("uv",new at(new Float32Array(w.length/3*2),2));let P=new te({color:E<4?b[E]:T[E-4],roughness:.9});P.userData.weather=0,e.add(new Dt(R,P))})}let f=jr(s);{let S=Qr(s);e.add(Rn(s.riverS,-1,t.south,l,S.h0,f,i,r)),e.add(Rn(s.riverS,-1,t.south,S.h1,u,f,i,r)),e.add(Rn(s.riverS,-1,t.south,S.h0,S.h1,1.6,i,r,[Zt-1.5,bt-.75])),e.add(Rn(s.riverS,-1,t.south,S.h0,S.h1,1.6,i,r,[bt+Be,999]))}{let S=Kr(s.riverS,-1,t.south,f),x=[];for(let _=s.riverS.project(-30,0).s;_<s.riverS.project(215,100).s;_+=5.5){let v=S(_,0),b=S(_,.86),T=v.p.clone().add(b.p).multiplyScalar(.5).addScaledVector(v.n,.12),A=v.p.distanceTo(b.p),w=new Ut(1.1,A,.45),E=b.p.clone().sub(v.p).normalize(),R=new ue().setFromRotationMatrix(new Ot().makeBasis(new L().crossVectors(E,v.n).normalize(),E,v.n));w.applyQuaternion(R),w.translate(T.x,T.y,T.z);let P=w.attributes.position,C=w.attributes.uv;for(let N=0;N<P.count;N++)C.setXY(N,(P.getX(N)+P.getZ(N))/4,P.getY(N)/4);x.push(w.toNonIndexed())}He(e,ae("#a29e95"),x)}let p=[6319142,8295474,11189316,13153362,4082722,11840632],m=[[],[],[],[],[],[]],g=Kr(s.riverS,-1,t.south,f),M=Kr(s.riverN,1,t.north,.9),y=fd(s);ti(m,g,s.riverS.project(-40,0).s,s.riverS.project(300,170).s,{cover:.76,seed:5,drape:.6,density:2.6,curtains:.45,avoid:y}),ti(m,g,s.riverS.project(300,170).s,s.riverS.project(560,320).s,{cover:.42,seed:6,density:1.6,avoid:y}),ti(m,M,s.riverN.project(-30,-25).s,s.riverN.project(80,15).s,{cover:.55,seed:7,drape:.3,avoid:y});{let S=(b,T)=>{let A=0,w=b.len;for(let E=0;E<40;E++){let R=(A+w)/2;b.at(R).x<T?A=R:w=R}return A},x=S(s.riverN,Lo),_=S(s.riverN,Uo),v=Kr(s.riverN,1,b=>t.north(b)-No,.25);ti(m,M,s.riverN.project(80,15).s,x,{cover:.38,seed:8,density:1.8,avoid:y}),ti(m,v,x,_,{cover:.3,seed:9,density:1.6,avoid:y}),ti(m,M,_,s.riverN.project(560,290).s,{cover:.38,seed:10,density:1.8,avoid:y})}return console.log("ivy cards",m.map(S=>S.length).join(" ")),m.forEach((S,x)=>He(e,pd(p[x],3+x),S)),e.traverse(S=>{S instanceof Dt&&(S.receiveShadow=!0,S.castShadow=!0)}),e}var zt=(s,t)=>{let e=0,n=s.len;for(let i=0;i<40;i++){let r=(e+n)/2;s.at(r).x<t?e=r:n=r}return(e+n)/2},q=(s,t,e)=>{e.attributes.uv||e.setAttribute("uv",new at(new Float32Array(e.attributes.position.count*2),2));let n=s.get(t);n||(n=[],s.set(t,n)),n.push(e)},kt=(s,t,e,n,i,r,o=0,a=0,l=0)=>{let u=new Ut(s,t,e);return u.rotateZ(l),u.rotateX(a),u.rotateY(o),u.translate(n,i,r),u},Ke=(s,t,e,n=4)=>{let i=new L().subVectors(t,s),r=new ne(e,e,i.length(),n,1,!0);return r.applyQuaternion(new ue().setFromUnitVectors(new L(0,1,0),i.clone().normalize())),r.translate((s.x+t.x)/2,(s.y+t.y)/2,(s.z+t.z)/2),r},Me=(s,t)=>Math.atan2(s,t);function ye(s,t,e,n,i){let r=new L().subVectors(t,s),o=r.length();r.divideScalar(o);let a=i.clone().addScaledVector(r,-i.dot(r));a.lengthSq()<1e-6&&a.set(0,1,0).addScaledVector(r,-r.y),a.normalize();let l=new L().crossVectors(r,a),u=new Ut(e,n,o);return u.applyMatrix4(new Ot().makeBasis(a,l,r).setPosition((s.x+t.x)/2,(s.y+t.y)/2,(s.z+t.z)/2)),u}var Di=312,Li=36,xd=()=>({ballast:gt(13811366,{map:"ballast_light",rough:.95}),ballastDark:gt(4866619,{map:"ballast",rough:.95}),sleeper:ae("#6d6760",!1),rail:gt(6109736,{rough:.8,metal:.3}),head:gt(12105392,{rough:.25,metal:.9}),steel:ll("#7c8480"),galv:gt(13948626,{rough:.45,metal:.25}),wire:gt(2762274,{rough:.5,metal:.6}),copper:gt(5982776,{rough:.45,metal:.7}),insul:gt(7031354,{rough:.4}),fence:gt(7106668,{rough:.6,metal:.4}),conc:ae("#a19d95"),concDark:ae("#7c7871",!1),girder:(()=>{let s=oe(256,256,(t,e,n)=>{t.fillStyle="#f3f2ee",t.fillRect(0,0,e,n);let i=t.createLinearGradient(0,0,0,n);i.addColorStop(0,"rgba(255,255,255,.05)"),i.addColorStop(1,"rgba(90,86,80,.06)"),t.fillStyle=i,t.fillRect(0,0,e,n),ie(t,e,n,{stains:.06,streaks:.08,rust:0,seed:71}),t.fillStyle="rgba(60,55,50,.16)",t.fillRect(0,0,1.5,n),t.fillStyle="rgba(255,255,255,.25)",t.fillRect(2,0,1,n)},{repeat:!0,rough:.3});return s.userData.weather=.08,s.userData.gain=1.7,s})(),archGreen:(()=>{let s=oe(128,128,(t,e,n)=>{t.fillStyle="#4f8c62",t.fillRect(0,0,e,n),ie(t,e,n,{stains:.4,rust:.15,streaks:.3,seed:13})},{repeat:!0,rough:.5,metal:.15});return s.userData.weather=.1,s})(),blue:oe(128,128,(s,t,e)=>{s.fillStyle="#4f6b80",s.fillRect(0,0,t,e),ie(s,t,e,{stains:1,rust:1.2,streaks:1,seed:19})},{repeat:!0,rough:.65,metal:.2}),brick:oe(256,256,(s,t,e)=>{let n=Xt(33);s.fillStyle="#5b3a2e",s.fillRect(0,0,t,e);for(let i=0;i<16;i++)for(let r=-1;r<9;r++){let o=n();s.fillStyle=`rgb(${120+o*50|0},${62+o*30|0},${48+o*20|0})`,s.fillRect(r*32+i%2*16+1,i*16+1,30,14)}ie(s,t,e,{stains:2.5,streaks:2,seed:35})},{repeat:!0,rough:.9}),asphalt:Wr("#bcae98"),paving:(()=>{let s=oe(512,512,(t,e,n)=>{let i=Xt(57);t.fillStyle="#c2c0ba",t.fillRect(0,0,e,n);for(let r=0;r<16;r++)for(let o=0;o<16;o++){let a=i();t.fillStyle=`rgba(${a<.5?"255,255,255":"70,66,60"},${.02+i()*.05})`,t.fillRect(r*32,o*32,32,32)}for(let r=0;r<4e3;r++)t.fillStyle=`rgba(${i()<.5?"255,255,255":"40,38,34"},${i()*.08})`,t.fillRect(i()*e,i()*n,1.5,1.5);ie(t,e,n,{stains:.5,gum:.35,seed:58});for(let r=0;r<=16;r++)t.fillStyle="rgba(70,68,64,.35)",t.fillRect(r*32-.75,0,1.5,n),t.fillRect(0,r*32-.75,e,1.5)},{repeat:!0,rough:.85});return s.userData.weather=.25,s})(),platSide:ae("#8d8981"),white:gt(15000284,{rough:.8}),yellow:gt(14463532,{rough:.75}),canopyRoof:gt(5198162,{rough:.6,metal:.3}),canopyUnder:gt(14276300,{rough:.8}),column:gt(14207370,{rough:.6,metal:.1}),lamp:(()=>{let s=gt(16776175,{emissive:16774364,glow:1.6,rough:.5});return s.userData.clean=!0,s})(),red:gt(10107692,{rough:.7}),dark:gt(789774,{rough:.95})});function ts(s,t,e,n,i,r,o={}){let a=(o.gauge??1.067)/2+0,l=o.gauge&&o.gauge>1.3?2.4:2;o.ballast!==!1&&q(s,t.ballast,Pt(e,[[2.2,-.85],[1.45,-.33],[-1.45,-.33],[-2.2,-.85]],r,{s0:n,s1:i,step:3,tile:3}));let u=o.detail!==!1;if(o.sleepers!==!1&&u)for(let c of Fe(e,.62,n+.3,i)){let h=kt(l,.16,.24,c.x,r(c.s)-.24,c.z,Me(c.dx,c.dz)+Math.PI/2);q(s,t.sleeper,h)}for(let c of[a,-a])q(s,t.rail,Pt(e,[[.07,-.17],[.07,-.15],[.012,-.13],[.012,-.04],[-.012,-.04],[-.012,-.13],[-.07,-.15],[-.07,-.17]].map(([h,d])=>[h+c,d]),r,{s0:n,s1:i,step:4,tile:4})),q(s,t.head,Pt(e,[[.034,-.04],[.034,0],[-.034,0],[-.034,-.04]].map(([h,d])=>[h+c,d]),r,{s0:n,s1:i,step:4,tile:4,closed:!1}));if(o.third&&(q(s,t.steel,Pt(e,[[.05,-.02],[.05,.12],[-.05,.12],[-.05,-.02]].map(([c,h])=>[c+o.third,h]),r,{s0:n,s1:i,step:4})),q(s,t.sleeper,Pt(e,[[.16,.2],[.16,.24],[-.14,.24],[-.14,.2]].map(([c,h])=>[c+o.third,h]),r,{s0:n,s1:i,step:4,closed:!0})),u))for(let c of Fe(e,5,n+1,i))q(s,t.steel,kt(.08,.4,.12,c.x+c.dz*o.third,r(c.s)+.02,c.z-c.dx*o.third,Me(c.dx,c.dz)))}var Al=s=>ni(s);function Oo(s,t,e,n,i,r,o,a,l){let u=Xt(41),c=Fe(a,o,n,i),h=[];for(let d of c){let f=d.dz,p=-d.dx,m=e.map(v=>{let b=v.project(d.x,d.z);return b.dist<12?(v.at(b.s).x-d.x)*f+(v.at(b.s).z-d.z)*p:NaN}).filter(v=>v===v);if(!m.length)continue;let g=Math.min(...m)-3.1,M=Math.max(...m)+3.1,y=r(d.x)-.4,S=7,x=(v,b)=>new L(d.x+f*v,y+b,d.z+p*v),_=Math.abs(d.x-Di)<Li-2&&a.project(d.x,d.z).dist<12&&r===Al;for(let v of _?[]:[g,M]){q(s,t.galv,kt(.32,S,.22,d.x+f*v,y+S/2,d.z+p*v,Me(d.dx,d.dz))),q(s,t.concDark,kt(.7,.5,.7,d.x+f*v,y+.1,d.z+p*v,Me(d.dx,d.dz)));for(let b=.6;b<S-.4;b+=.55)q(s,t.galv,Ke(x(v-.14,b),x(v+.14,b+.5),.018))}for(let v of[S-.15,S-.85])q(s,t.galv,Ke(x(g,v),x(M,v),.05,5));for(let v=g;v<M-.6;v+=.7)q(s,t.galv,Ke(x(v,S-.85),x(v+.7,S-.15),.02));h.push(m.map(v=>({x:d.x+f*v,z:d.z+p*v})));for(let v of m)q(s,t.galv,Ke(x(v+.2,S-.85),x(v+.2,5.95),.03)),q(s,t.insul,Ke(x(v+.2,6.2),x(v+.2,5.85),.05,6)),q(s,t.galv,Ke(x(v+.2,5.85),x(v,5.25),.022))}for(let d of e){let f=d.project(a.at(n).x,a.at(n).z).s,p=d.project(a.at(i).x,a.at(i).z).s,m=2.5,g=null,M=null;for(let y=f;y<=p;y+=m){let S=d.at(y),x=r(S.x),_=(y-f)%o/o,v=4*_*(1-_)*.55,b=Math.sin((y-f)/o*Math.PI)*.2,T=d.dir(y),A=T.dz,w=-T.dx,E=new L(S.x+A*b*.3,x+6.35-v,S.z+w*b*.3),R=new L(S.x+A*b,x+5.1,S.z+w*b);g&&(q(s,t.wire,Ke(g,E,.014,3)),q(s,t.copper,Ke(M,R,.012,3))),Math.round(y/m)%2===0&&q(s,t.wire,Ke(E,R,.005,3)),g=E,M=R}}}function _d(s,t,e,n){for(let i of e.platforms){let r=i.slice(0,-1),o=new De(r.map(I=>new pt(I[0],-I[1]))),a=new Ge(o,{depth:he-(_e(0)-1.2),bevelEnabled:!1});a.rotateX(-Math.PI/2),a.translate(0,_e(0)-1.2,0);let l=a.attributes.position,u=a.attributes.uv,c=a.attributes.normal;for(let I=0;I<l.count;I++)Math.abs(c.getY(I))>.5?u.setXY(I,l.getX(I)/5,l.getZ(I)/5):u.setXY(I,(l.getX(I)+l.getZ(I))/3,l.getY(I)/3);let h=a.clone(),d=a.clone(),f=(I,D)=>{let U=I.toNonIndexed(),k=U.attributes.position,X=U.attributes.normal,j=U.attributes.uv,it=[],F=[],z=[];for(let Vt=0;Vt<k.count;Vt+=3)if(X.getY(Vt)>.5===D)for(let Ft=0;Ft<3;Ft++)it.push(k.getX(Vt+Ft),k.getY(Vt+Ft),k.getZ(Vt+Ft)),F.push(X.getX(Vt+Ft),X.getY(Vt+Ft),X.getZ(Vt+Ft)),z.push(j.getX(Vt+Ft),j.getY(Vt+Ft));let wt=new Nt;return wt.setAttribute("position",new at(it,3)),wt.setAttribute("normal",new at(F,3)),wt.setAttribute("uv",new at(z,2)),wt};n.add(new Dt(f(h,!0),t.paving)),n.add(new Dt(f(d,!1),t.platSide));let p=0,m=1,g=0;for(let I=0;I<r.length;I++){let D=r[I],U=r[(I+1)%r.length],k=Math.hypot(U[0]-D[0],U[1]-D[1]);k>p&&(p=k,m=(U[0]-D[0])/k,g=(U[1]-D[1])/k)}let M=0,y=0;for(let I of r)M+=I[0],y+=I[1];M/=r.length,y/=r.length;let S=1e9,x=-1e9,_=1e9,v=-1e9;for(let I of r){let D=(I[0]-M)*m+(I[1]-y)*g,U=-(I[0]-M)*g+(I[1]-y)*m;S=Math.min(S,D),x=Math.max(x,D),_=Math.min(_,U),v=Math.max(v,U)}let b=Me(m,g),T=(I,D)=>({x:M+m*I-g*D,z:y+g*I+m*D}),A=x-S,w=v-_;for(let I of[_,v]){let D=T((S+x)/2,I-Math.sign(I)*.15),U=T((S+x)/2,I-Math.sign(I)*.9);q(s,t.white,kt(.18,.02,A-1,D.x,he+.01,D.z,b)),q(s,t.yellow,kt(.3,.02,A-1,U.x,he+.012,U.z,b))}let E=S+3,R=x-3;for(let I=E;I<=R;I+=9){let D=T(I,(_+v)/2);if(q(s,t.column,kt(.3,3.4,.3,D.x,he+1.7,D.z,b)),q(s,t.red,kt(.34,.5,.34,D.x,he+.25,D.z,b)),q(s,t.steel,kt(w-.6,.25,.2,D.x,he+3.35,D.z,b)),Math.round(I/9)%3===0){let U=T(I+3,(_+v)/2);q(s,t.red,kt(.5,.45,1.8,U.x,he+.23,U.z,b))}}let P=T((E+R)/2,(_+v)/2),C=R-E+3,N=ul("#8a725c",10,{roof:!0});for(let I of[-1,1]){let D=(w-.1)/2,U=new Ut(D,.1,C);U.translate(I*D/2,0,0),U.rotateZ(I*.07),U.translate(0,he+3.62,0),hl(U,2),U.rotateY(b),U.translate(P.x,0,P.z),q(s,N,U);let k=T((E+R)/2,(_+v)/2+I*(w-.1)/2);q(s,t.steel,kt(.1,.38,C,k.x,he+3.7,k.z,b))}q(s,t.canopyUnder,kt(w-.4,.04,C-.2,P.x,he+3.46,P.z,b));for(let I=E;I<=R;I+=4.5)for(let D of[-w*.22,w*.22]){let U=T(I,(_+v)/2+D);q(s,t.lamp,kt(.12,.05,1.2,U.x,he+3.42,U.z,b))}for(let I=E+5;I<=R;I+=18){let D=T(I,(_+v)/2);q(s,t.white,kt(.08,.45,1.8,D.x,he+2.95,D.z,b)),q(s,t.dark,kt(.09,.1,1.8,D.x,he+3.1,D.z,b))}for(let I=E;I<=R;I+=27){let D=T(I,(_+v)/2);q(s,t.yellow,kt(.42,1.1,.06,D.x,he+1.9,D.z,b))}}}function yd(s,t,e,n){let i=e.maruA,r=e.maruB,o=zt(i,ii)-12,a=zt(i,ri)+24,l=zt(r,ii)-12,u=zt(r,ri+4)+22,c=new Ue(i.pts.map((m,g)=>{let M=r.at(r.project(m[0],m[1]).s);return[(m[0]+M.x)/2,(m[1]+M.z)/2]})).smooth(1.5,3),h=(m,g)=>{let M=e.riverN.project(m,g),y=e.riverS.project(m,g);return M.lat<.5&&y.lat>-.5},d=()=>bt;for(let[m,g,M]of[[i,o,a],[r,l,u]])ts(s,t,m,g,M,d,{third:-1.45,gauge:1.435});{let m=c.project(i.at(o).x,i.at(o).z).s,g=c.project(i.at(a).x,i.at(a).z).s;q(s,t.ballast,Pt(c,[[3.2,-.44],[-3.2,-.44]],()=>bt,{s0:Math.min(m,g),s1:Math.max(m,g),step:2,tile:3}))}{let m=e.riverN,g=m.project(12,-30).s,M=m.project(76,0).s,y=Math.min(g,M),S=Math.max(g,M),x=[],_=[],v=[],b=D=>{let U=m.at(D),k=U.dz,X=-U.dx,j=Math.min(i.project(U.x,U.z).dist,r.project(U.x,U.z).dist),it=Math.max(1.2,Math.min(13,j-2.2));return[{x:U.x+k*(it+.8),z:U.z+X*(it+.8),y:bt-.42},{x:U.x+k*it,z:U.z+X*it,y:bt-.42},{x:U.x-k*.05,z:U.z-X*.05,y:4.64}]},T=b(y),A=y;v.push(T[1]);for(let D=y+1.5;D<=S+1e-6;D+=1.5){let U=b(D);for(let k=0;k<2;k++){let X=T[k],j=T[k+1],it=U[k],F=U[k+1],z=Math.hypot(j.x-X.x,j.y-X.y,j.z-X.z)/3,wt=k?.27:0;x.push(X.x,X.y,X.z,it.x,it.y,it.z,j.x,j.y,j.z,j.x,j.y,j.z,it.x,it.y,it.z,F.x,F.y,F.z),_.push(A/3,wt,D/3,wt,A/3,wt+z,A/3,wt+z,D/3,wt,D/3,wt+z)}v.push(U[1]),T=U,A=D}let w=new Nt;if(w.setAttribute("position",new at(x,3)),w.setAttribute("uv",new at(_,2)),w.computeVertexNormals(),w.attributes.normal.getY(0)<0){let D=w.attributes.position;for(let U=0;U<D.count;U+=3){for(let X of[0,1,2]){let j=D.getComponent(U+1,X);D.setComponent(U+1,X,D.getComponent(U+2,X)),D.setComponent(U+2,X,j)}let k=w.attributes.uv;for(let X of[0,1]){let j=k.getComponent(U+1,X);k.setComponent(U+1,X,k.getComponent(U+2,X)),k.setComponent(U+2,X,j)}}w.computeVertexNormals()}q(s,Tl(),w);let E=gt(13159110,{rough:.5,metal:.3}),R=oe(64,64,(D,U,k)=>{D.clearRect(0,0,U,k),D.strokeStyle="rgba(150,154,150,1)",D.lineWidth=2.2;for(let X=-U;X<U*2;X+=11)D.beginPath(),D.moveTo(X,0),D.lineTo(X+k,k),D.stroke(),D.beginPath(),D.moveTo(X,k),D.lineTo(X+k,0),D.stroke()},{repeat:!0});R.transparent=!0,R.alphaTest=.3,R.side=we;let P=[],C=[],N=0;for(let D=0;D+1<v.length;D++){let U=v[D],k=v[D+1],X=Math.hypot(k.x-U.x,k.z-U.z),j=Me(k.x-U.x,k.z-U.z);for(let wt of[1.6,.12])q(s,E,kt(.05,.05,X+.02,(U.x+k.x)/2,U.y+wt,(U.z+k.z)/2,j));q(s,E,kt(.07,1.62,.07,U.x,U.y+.81,U.z));let it=U.y+.15,F=U.y+1.58,z=N+X/.45;P.push(U.x,it,U.z,k.x,it,k.z,U.x,F,U.z,U.x,F,U.z,k.x,it,k.z,k.x,F,k.z),C.push(N,0,z,0,N,3.2,N,3.2,z,0,z,3.2),N=z}let I=new Nt;I.setAttribute("position",new at(P,3)),I.setAttribute("uv",new at(C,2)),I.computeVertexNormals(),q(s,R,I)}let f=-1,p=-1;for(let m=0;m<c.len;m+=.5){let g=c.at(m);h(g.x,g.z)&&(f<0&&(f=m),p=m)}f-=2.5,p+=2.5;{let S=[[4.4,.12]];for(let x=0;x<=5;x++){let _=x/5*Math.PI/2;S.push([4.4-.4+.4*Math.cos(_),-1.85+.4-.4*Math.sin(_)])}for(let x=0;x<=5;x++){let _=Math.PI/2+x/5*Math.PI/2;S.push([-(4.4-.4)+.4*Math.cos(_),-1.85+.4-.4*Math.sin(_)])}S.push([-4.4,.12]),q(s,t.girder,Pt(c,[...S].reverse(),()=>bt,{s0:f+.3,s1:p-.3,step:1,tile:3})),q(s,t.concDark,Pt(c,[[4.3,-.42],[4.3,-.6],[-4.3,-.6],[-4.3,-.42],[4.3,-.42]].reverse(),()=>bt,{s0:f-.9,s1:p+.9,step:2,tile:3}));for(let x of[f,p]){let _=c.at(x),v=c.dir(x),b=1,T=4.4,A=1,w=new De;w.moveTo(-T+b,-A),w.lineTo(T-b,-A),w.absarc(T-b,-A+b,b,-Math.PI/2,0,!1),w.lineTo(T,A-b),w.absarc(T-b,A-b,b,0,Math.PI/2,!1),w.lineTo(-T+b,A),w.absarc(-T+b,A-b,b,Math.PI/2,Math.PI,!1),w.lineTo(-T,-A+b),w.absarc(-T+b,-A+b,b,Math.PI,Math.PI*1.5,!1);let E=new Ge(w,{depth:-.5- -1.85,bevelEnabled:!0,bevelSize:.12,bevelThickness:.12,bevelSegments:3,curveSegments:10});E.rotateX(-Math.PI/2),E.translate(0,bt+-1.85,0),E.rotateY(Me(v.dx,v.dz)),E.translate(_.x,0,_.z);let R=E.attributes.uv;for(let P=0;P<R.count;P++)R.setXY(P,R.getX(P)/3,R.getY(P)/3);q(s,t.girder,E.toNonIndexed())}for(let x of[f+.4,p-.4]){let _=c.at(x),v=c.dir(x),b=bt+-1.85-.12;q(s,t.concDark,kt(9,b-Zt+1.5,1.8,_.x,(b+Zt-1.5)/2,_.z,Me(v.dx,v.dz)+Math.PI/2))}}for(let m of[4.5,-4.5]){let g=c.offset(m,1),M=f-14,y=g.project(c.at(M).x,c.at(M).z).s,S=g.project(c.at(p).x,c.at(p).z).s;for(let _ of[1.05,.55])q(s,t.fence,Pt(g,[[.025,_-.025],[.025,_+.025],[-.025,_+.025],[-.025,_-.025]],d,{s0:y,s1:S,step:3,closed:!0}));for(let _ of Fe(g,2,y,S))q(s,t.fence,kt(.05,1.1,.05,_.x,bt+.55-.4,_.z));let x=g.project(c.at(f+.3).x,c.at(f+.3).z).s;q(s,t.concDark,Pt(g,[[.25,-.4],[.25,0],[-.25,0],[-.25,-.4]],()=>bt-.35,{s0:y,s1:Math.min(S,x),step:3})),q(s,t.girder,Pt(g,[[.16,-.1],[.16,.05],[-.16,.05],[-.16,-.1]],()=>bt+.12,{s0:Math.min(S,x),s1:S,step:2}))}{let m=Qr(e),g=e.riverS,M=ae("#8a867e"),y=Be,S=(b,T)=>g.project(b,T).lat<Pn+.35,x=(b,T,A,w,E=Pn+.4,R=Pn-3)=>{let P=g.at((b+T)/2),C=g.dir((b+T)/2),N=C.dz,I=-C.dx,D=(E+R)/2;q(s,M,kt(Math.abs(E-R),w-A,T-b,P.x+N*D,(A+w)/2,P.z+I*D,Me(C.dx,C.dz)))},_=_e(g.at(m.h0).x)-.6;x(m.h0-1.2,m.h0,bt-.9,bt+y),x(m.h1,m.h1+1.2,bt-.9,bt+y),x(m.p0-.1,m.p1+.1,bt-.9,bt+y,Pn+.2,Pn-2.5),x(m.h0-1.2,m.h1+1.2,bt+y,Math.max(_,bt+y+.6)+.5);let v=26;for(let b of[i,r]){for(let E of[-Oe,Oe]){let R=m.cross(b,E)-.2;for(let P of[[[E,bt-.7],[E,bt+y]],[[E,bt+y],[E,bt-.7]]])q(s,t.dark,Pt(b,P,()=>0,{s0:R,s1:R+v,step:1}))}let T=m.cross(b,0);for(let[E,R]of[[bt+y,!1],[bt-.47,!0]]){let P=[],C=T-6;for(let I=C;I<T+v;I+=.5)for(let D=-Oe;D<Oe-.001;D+=Oe/6){let U=(it,F)=>{let z=b.at(it);return[z.x+z.dz*F,z.z-z.dx*F]},k=[U(I,D),U(I+.5,D),U(I+.5,D+Oe/6),U(I,D+Oe/6)];if(!k.every(([it,F])=>S(it,F)))continue;let X=k.map(([it,F])=>[it,E,F]),j=R?[0,3,2,0,2,1]:[0,1,2,0,2,3];for(let it of j)P.push(...X[it]);for(let it of[...j].reverse())P.push(...X[it])}let N=new Nt;N.setAttribute("position",new at(P,3)),N.computeVertexNormals(),q(s,t.dark,N)}let A=b.at(T+v),w=b.dir(T+v);q(s,t.dark,kt(2*Oe,y+1,.3,A.x,bt-.7+(y+1)/2,A.z,Me(w.dx,w.dz)))}}{let m=e.sotobori,g=m.offset(-le,1),M=ae("#a29d94"),y=(P,C)=>e.sbY(P,C),S=(P,C)=>{let N=i.project(P,C),I=r.project(P,C);return Math.min(Math.abs(N.lat),Math.abs(I.lat))>2.6||N.dist>30},x=g.project(-8,-40).s,_=g.project(76,22).s,v=-1,b=-1;for(let P=x;P<_;P+=1){let C=g.at(P),N=g.dir(P),I=Me(N.dx,N.dz)+Math.PI/2;if(C.x<14)continue;let D=S(C.x,C.z);D||(v<0&&(v=P),b=P);let U=i.project(C.x,C.z),k=r.project(C.x,C.z);if(!(U.lat<12&&k.lat>-12&&U.dist<30))continue;let j=D?bt-.6:bt+Be+.2,it=y(C.x,C.z);q(s,M,kt(1.05,it+.2-j,.7,C.x,(it+.2+j)/2,C.z,I))}if(v>=0){let P=m.project(g.at(v).x,g.at(v).z).s-3,C=m.project(g.at(b).x,g.at(b).z).s+3;for(let N of[[[-le,bt+Be+.2],[le,bt+Be+.2]],[[le,bt+Be+.2],[-le,bt+Be+.2]]])q(s,t.dark,Pt(m,N,()=>0,{s0:P,s1:C,step:1}));for(let N of[[[le,bt+Be+.3],[le,bt-.7]],[[le,bt-.7],[le,bt+Be+.3]]])q(s,t.dark,Pt(m,N,()=>0,{s0:P,s1:C,step:1}))}for(let[P,C]of[[i,-4.9],[r,4.9]]){let N=-1,I=-1;for(let D=0;D<P.len;D+=.5){let U=P.at(D),k={x:U.x+U.dz*C,z:U.z-U.dx*C};if(k.x<-20||k.x>70)continue;let X=m.project(k.x,k.z);X.lat>-le-.5&&X.lat<le+.5&&X.dist<12&&(N<0&&(N=D),I=D)}if(N>=0){let D=[[[C,bt+Be+.3],[C,bt-.7]],[[C,bt-.7],[C,bt+Be+.3]]];C<0&&D.reverse(),q(s,t.dark,Pt(P,D[0],()=>0,{s0:N,s1:I+1,step:1})),q(s,M,Pt(P,D[1],()=>0,{s0:N,s1:I+1,step:1,tile:3}))}}let T=gt(14869212,{rough:.5,metal:.3}),A=m.offset(-le+.25,1),w=A.project(-8,-40).s,E=A.project(76,22).s,R=P=>{let C=A.at(P);return C.x>-15&&C.x<85?y(C.x,C.z):n(C.x,C.z)};q(s,M,Pt(A,[[.15,0],[.15,.45],[-.15,.45],[-.15,0],[.15,0]],R,{s0:w,s1:E,step:1.5,tile:3}));for(let P of[1.15,.8])q(s,T,Pt(A,[[.035,P-.035],[.035,P+.035],[-.035,P+.035],[-.035,P-.035]],R,{s0:w,s1:E,step:1.5,closed:!0}));for(let P of Fe(A,2,w,E))q(s,T,kt(.07,.75,.07,P.x,R(P.s)+.45+.37,P.z))}}function bd(s,t,e){let n=e.sobuA,i=e.sobuB,r=new Ue(n.pts.map(h=>{let d=i.at(i.project(h[0],h[1]).s);return[(h[0]+d.x)/2,(h[1]+d.z)/2]})).smooth(2,3),o=h=>ni(r.at(h).x),a=zt(r,196),l=zt(r,640);q(s,t.blue,Pt(r,[[4.4,-.6],[4.4,-2.6],[-4.4,-2.6],[-4.4,-.6],[4.4,-.6]].reverse(),o,{s0:a,s1:zt(r,262),step:2,tile:3}));let u=zt(r,Di-Li),c=zt(r,Di+Li);q(s,t.concDark,Pt(r,[[4.4,-.6],[4.4,-1.9],[-4.4,-1.9],[-4.4,-.6],[4.4,-.6]].reverse(),o,{s0:zt(r,262),s1:u,step:3,tile:3})),q(s,t.concDark,Pt(r,[[4.4,-.6],[4.4,-1.9],[-4.4,-1.9],[-4.4,-.6],[4.4,-.6]].reverse(),o,{s0:c,s1:l,step:3,tile:3})),q(s,t.concDark,Pt(r,[[3.9,-.6],[3.9,-1.2],[-3.9,-1.2],[-3.9,-.6],[3.9,-.6]].reverse(),o,{s0:u,s1:c,step:3,tile:3}));for(let h of[4.5,-4.5])for(let[d,f]of[[a,u],[c,l]])q(s,t.concDark,Pt(r.offset(h,2),[[.15,-.6],[.15,.9],[-.15,.9],[-.15,-.6],[.15,-.6]].reverse(),o,{s0:d,s1:f,step:3,tile:3}));for(let h of Fe(r,16,zt(r,262),l)){if(Math.abs(h.x-Di)<Li+3)continue;let d=o(h.s)-2.6;q(s,t.concDark,kt(8,d-3,1.6,h.x,(d+3)/2,h.z,Me(h.dx,h.dz)+Math.PI/2))}{let h=zt(r,Di),d=Li,f=o(h),p=4.25,m=r.at(h-d),g=r.at(h+d),M=(g.x-m.x)/(2*d),y=(g.z-m.z)/(2*d),S=y,x=-M,_=(P,C,N)=>new L(m.x+M*2*d*P+S*C,f+N,m.z+y*2*d*P+x*C),v=new L(S,0,x),b=t.archGreen,T=P=>4*P*(1-P),A=P=>.4+6.3*T(P),w=P=>.4+1.5+7.6*T(P),E=16;for(let P of[p,-p]){q(s,b,ye(_(-.012,P,-.8),_(1.012,P,-.8),.6,2.4,v)),q(s,b,ye(_(-.012,P,.42),_(1.012,P,.42),.85,.1,v));for(let C=0;C<=E*2;C++){let N=C/(E*2);q(s,b,ye(_(N,P+Math.sign(P)*.33,-1.95),_(N,P+Math.sign(P)*.33,.35),.12,.08,v))}for(let C=0;C<E;C++){let N=C/E,I=(C+1)/E;q(s,b,ye(_(N,P,w(N)),_(I,P,w(I)),.62,.62,v)),q(s,b,ye(_(N,P,A(N)),_(I,P,A(I)),.58,.55,v));let[D,U]=C%2?[N,I]:[I,N];q(s,b,ye(_(D,P,w(D)-.2),_(U,P,A(U)+.2),.32,.22,v)),C>0&&q(s,b,ye(_(N,P,A(N)),_(N,P,w(N)),.36,.26,v)),C>0&&q(s,b,ye(_(N,P,.45),_(N,P,A(N)-.2),.22,.18,v))}for(let C of[0,1])q(s,b,ye(_(C,P,-.6),_(C,P,w(C)+.3),.8,.9,v))}for(let P=1;P<E;P++){let C=P/E,N=(P+1)/E;A(C)<5.6||(q(s,b,ye(_(C,p,w(C)),_(C,-p,w(C)),.4,.45,v.clone().set(M,0,y))),q(s,b,ye(_(C,p,A(C)),_(C,-p,A(C)),.3,.35,v.clone().set(M,0,y))),A(N)>=5.6&&(q(s,b,ye(_(C,p,w(C)),_(N,-p,w(N)),.2,.18,v.clone().set(M,0,y))),q(s,b,ye(_(C,-p,w(C)),_(N,p,w(N)),.2,.18,v.clone().set(M,0,y)))))}for(let P of[3/E,1-3/E]){let C=new L(M,0,y);q(s,b,ye(_(P,p,A(P)-.6),_(P,-p,A(P)-.6),.35,1.1,C));for(let N of[p,-p])q(s,b,ye(_(P,N,A(P)-2.2),_(P,N-Math.sign(N)*1.6,A(P)-.6),.25,.2,C))}for(let P=0;P<=E;P++){let C=P/E;q(s,b,ye(_(C,p,-1.4),_(C,-p,-1.4),.3,1,new L(M,0,y)))}let R=ae("#8f877b",!1);for(let[P,C]of[[0,-1],[1,1]]){let N=_(P,0,0),I=Me(M,y)+Math.PI/2,D=N.x+M*C*1.6,U=N.z+y*C*1.6;q(s,R,kt(11.2,f-2.6,4.4,D,(f-2.6)/2,U,I)),q(s,R,kt(11.8,.5,5,D,f-2.6+.1,U,I))}}for(let h of[n,i])ts(s,t,h,zt(h,60),zt(h,640),d=>ni(h.at(d).x),{detail:!0});{let h=zt(r,70),d=zt(r,196);q(s,t.concDark,Pt(r,[[4.4,-.6],[4.4,-1.7],[-4.4,-1.7],[-4.4,-.6],[4.4,-.6]].reverse(),o,{s0:h,s1:d,step:2,tile:3}));for(let f of[4.5,-4.5])q(s,t.concDark,Pt(r.offset(f,2),[[.15,-.6],[.15,.9],[-.15,.9],[-.15,-.6],[.15,-.6]].reverse(),o,{s0:h,s1:d,step:3,tile:3}));for(let f of Fe(r,14,h+10,d-4)){let p=o(f.s)-1.7,m=_e(f.x)-1;p-m>.5&&q(s,t.concDark,kt(1.4,p-m,1.4,f.x,(p+m)/2,f.z))}}}function El(s,t,e,n,i,r,o=1.5){let a=e/2,l=(a*a+i*i)/(2*i),u=n+i-l,c=new De;c.moveTo(-s/2,0),c.lineTo(-e/2,0),c.lineTo(-e/2,n),c.absarc(0,u,l,Math.atan2(n-u,-a),Math.atan2(n-u,a),!0),c.lineTo(e/2,0),c.lineTo(s/2,0),c.lineTo(s/2,t),c.lineTo(-s/2,t),c.closePath();let h=new Ge(c,{depth:r,bevelEnabled:!1,curveSegments:12});h.translate(0,0,-r/2);let d=h.attributes.position,f=h.attributes.uv,p=h.attributes.normal;for(let m=0;m<d.count;m++){let g=Math.abs(p.getZ(m));f.setXY(m,(g>.5?d.getX(m):d.getX(m)+d.getZ(m))/o,d.getY(m)/o)}return h}var pe=(s,t,e,n,i)=>(s.rotateY(i),s.translate(t,e,n),s);function vd(s,t,e,n){let i=new Ue(e.chuoN.pts.map(h=>{let d=e.chuoS.at(e.chuoS.project(h[0],h[1]).s);return[(h[0]+d.x)/2,(h[1]+d.z)/2]})).smooth(2,3),r=h=>_e(i.at(h).x),o=zt(i,300),a=zt(i,560),l=ae("#9a9286",!1),u=gt(2827810,{rough:.8});q(s,t.brick,Pt(i,[[5.2,-.4],[5.2,-1.2],[-5.2,-1.2],[-5.2,-.4],[5.2,-.4]].reverse(),r,{s0:o,s1:a,step:3,tile:4}));let c=10.5;for(let h of Fe(i,c,o+c/2,a-c/2)){let d=r(h.s)-1.2,f=Math.min(n(h.x,h.z),d-4)-.3,p=d-f,m=Me(h.dx,h.dz)+Math.PI/2;for(let g of[5.3,-5.3]){let M=h.x+h.dz*g,y=h.z-h.dx*g;q(s,t.brick,pe(El(c,p,7.2,Math.min(p-1,5.4)-3.6,3.6,.9),M,f,y,m)),q(s,u,pe(new Ut(7.2,Math.min(p-1,5.4),.2),M-h.dz*Math.sign(g)*.6,f+Math.min(p-1,5.4)/2,y+h.dx*Math.sign(g)*.6,m)),q(s,t.brick,pe(new Ut(1.2,p,.5),M+h.dx*c/2+h.dz*Math.sign(g)*.35,f+p/2,y+h.dz*c/2-h.dx*Math.sign(g)*.35,m)),q(s,l,pe(new Ut(c,.25,1.1),M,f+Math.min(p-1,5.4)-3.6,y,m)),q(s,l,pe(new Ut(c,.4,1.3),M,d-.1,y,m))}}}function Md(s,t,e){let n=[[299,136],[289,158],[293,162],[301,168],[304,170],[314,147],[311,144],[303,139]],i=0,r=0;for(let _ of n)i+=_[0],r+=_[1];i/=n.length,r/=n.length;let o=-10/26,a=24/26,l=a,u=-o,c=4.9,h=34,d=15,f=Math.atan2(o,a),p=ae("#8a8172",!1),m=ae("#a39b8e",!1),g=(_,v)=>({x:i+o*_+l*v,z:r+a*_+u*v}),M=g(0,0);q(s,p,pe(new Ut(d,1.1,h),M.x,c-.6,M.z,f)),q(s,gt(14473940,{map:"asphalt_02",rough:.9}),pe(new Ut(d-5,.12,h),M.x,c,M.z,f));let y=24,S=2.6,x=Zt+.4;for(let _ of[-1,1]){let v=_*(d/2-.3),b=g(0,v);q(s,p,pe(El(y+6,c-.1-(Zt-.5),y,x-(Zt-.5),S,.6,1.2),b.x,Zt-.5,b.z,f+Math.PI/2));for(let T=0;T<=14;T++){let A=T/14,w=-y/2+y*A,E=x+S*(1-Math.pow(2*A-1,2)),R=g(w,v+_*.05);q(s,m,pe(new Ut(.65,.5,1.9),R.x,E+.25,R.z,f))}for(let T=-h/2+.6;T<=h/2-.6;T+=1.1){let A=g(T,v);q(s,m,pe(new Ut(.3,.8,.3),A.x,c+.4,A.z,f))}{let T=g(0,v);q(s,m,pe(new Ut(.4,.22,h),T.x,c+.9,T.z,f))}for(let T of[-h/2+1,h/2-1]){let A=g(T,v);q(s,m,pe(new Ut(1,1.5,1),A.x,c+.75,A.z,f));let w=new ne(.07,.1,3.4,8);w.translate(A.x,c+1.5+1.7,A.z),q(s,t.steel,w)}}{let _=[],v=[];for(let A=0;A<=16;A++){let w=A/16,E=-y/2+y*w,R=x+S*(1-Math.pow(2*w-1,2));for(let P of[-d/2+.3,d/2-.3]){let C=g(E,P);_.push(C.x,R,C.z)}}for(let A=0;A<16;A++){let w=A*2;v.push(w,w+2,w+1,w+1,w+2,w+3)}let T=new Nt;T.setAttribute("position",new at(_,3)),T.setIndex(v),T.computeVertexNormals(),T.attributes.normal.getY(0)>0&&(T.setIndex(v.map((A,w)=>v[w-w%3+[0,2,1][w%3]])),T.computeVertexNormals()),q(s,p,T.toNonIndexed())}for(let[_,v]of[[[290,131],[283,154]],[[318,149],[309,175]]]){let b=Math.hypot(v[0]-_[0],v[1]-_[1]),T=(_[0]+v[0])/2,A=(_[1]+v[1])/2,w=Math.atan2(v[0]-_[0],v[1]-_[1]);q(s,t.blue,pe(new Ut(2.6,1.1,b+4),T,4.2,A,w));for(let E of[-1.2,1.2]){let R=new ne(.35,.35,b+4,10);R.rotateX(Math.PI/2),q(s,t.galv,pe(R,T+Math.cos(w)*E,5.1,A-Math.sin(w)*E,w))}}}function Rl(s,t){let e=new jt,n=new Map,i=xd(),r=o=>a=>_e(o.at(a).x);for(let o of[s.chuoN,s.chuoS])ts(n,i,o,zt(o,-140),zt(o,560),r(o),{detail:!0});for(let o of[s.sobuA,s.sobuB])ts(n,i,o,zt(o,-140),zt(o,62),r(o));if(_d(n,i,s,e),s.platforms.find(a=>a.some(l=>l[1]<10))){let l=s.sobuB.at(zt(s.sobuB,45)),u=s.chuoS.at(zt(s.chuoS,45)),c=(l.z+u.z)/2,h=s.chuoS.dir(zt(s.chuoS,45)),d=Me(h.dx,h.dz),f=oe(128,128,(_,v,b)=>{_.fillStyle="#e7e5de",_.fillRect(0,0,v,b);for(let T=0;T<b;T+=8)_.fillStyle="rgba(0,0,0,.18)",_.fillRect(0,T,v,1.5),_.fillStyle="rgba(255,255,255,.3)",_.fillRect(0,T+2,v,1);ie(_,v,b,{streaks:.6,stains:.4,seed:91})},{repeat:!0,rough:.85}),p=9.2,m=9,g=6,M=2.1,y=new Ut(g,p,m),S=y.attributes.position,x=y.attributes.uv;for(let _=0;_<S.count;_++)x.setXY(_,(S.getX(_)+S.getZ(_))/4.2,S.getY(_)/3.1);q(n,f,pe(y,45,he+p/2,c,d));for(let _ of[-g/2,g/2]){let v=_<0?[_,0,m/2,_,0,-m/2,_,M,0]:[_,0,-m/2,_,0,m/2,_,M,0],b=new Nt;b.setAttribute("position",new at(v,3)),b.computeVertexNormals(),b.setAttribute("uv",new at([0,0,m/4.2,0,m/8.4,M/3.1],2)),q(n,f,pe(b,45,he+p,c,d))}{let _=gt(10132632,{rough:.55,metal:.3}),v=Math.atan2(M,m/2),b=Math.hypot(M,m/2)+.35;for(let T of[-1,1]){let A=new Ut(g+.5,.08,b);A.translate(0,.06,T*b/2),A.rotateX(T*v),A.translate(0,M,0),q(n,_,pe(A,45,he+p,c,d))}}}Oo(n,i,[s.chuoN,s.sobuA,s.sobuB,s.chuoS],zt(s.chuoN,-130),zt(s.chuoN,62),o=>_e(o),48,s.chuoN,"beam"),Oo(n,i,[s.chuoN,s.chuoS],zt(s.chuoN,100),zt(s.chuoN,520),o=>_e(o),50,s.chuoN,"beam"),Oo(n,i,[s.sobuA,s.sobuB],zt(s.sobuA,100),zt(s.sobuA,600),Al,50,s.sobuA,"beam"),yd(n,i,s,t),bd(n,i,s),vd(n,i,s,t),Md(n,i,s);{let o=jr(s),a=s.riverS.offset(f=>-(o(f)+.3),1),l=a.project(-30,8).s,u=a.project(210,110).s,c=gt(4016964,{rough:.6,metal:.35}),h=f=>_e(a.at(f).x)-.55;q(n,i.concDark,Pt(a,[[.2,0],[.2,.35],[-.2,.35],[-.2,0]],h,{s0:l,s1:u,step:3,tile:2}));for(let f of[1.15,.75])q(n,c,Pt(a,[[.03,f-.03],[.03,f+.03],[-.03,f+.03],[-.03,f-.03]],h,{s0:l,s1:u,step:3}));for(let f of Fe(a,1.8,l,u))q(n,c,kt(.05,1.15,.05,f.x,h(f.s)+.35+.4,f.z));let d=gt(9212047,{rough:.45,metal:.55});for(let f of Fe(a,44,l+10,u)){let p=h(f.s),m=new ne(.16,.2,8.6,10);m.translate(f.x,p+4.3,f.z),q(n,d,m),q(n,i.concDark,kt(.9,.6,.9,f.x,p+.2,f.z));let g=s.chuoN.at(s.chuoN.project(f.x,f.z).s);q(n,d,Ke(new L(f.x,p+7.2,f.z),new L(g.x,p+7.2,g.z),.06,6)),q(n,d,Ke(new L(f.x,p+5.8,f.z),new L(g.x,p+7.1,g.z),.04,5)),q(n,i.galv,kt(.5,.5,.4,f.x,p+2.2,f.z))}}for(let[o,a]of n)He(e,o,a,800);return e.traverse(o=>{o instanceof Dt&&(o.castShadow=!0,o.receiveShadow=!0)}),e}var Bo=["flats","office","tile","panel","old","hotel","grid","band"],Cl={flats:[3.4,3],office:[3.2,3.9],tile:[2.7,3.3],panel:[3,3.1],old:[2.6,3.1],hotel:[2.9,3.05],grid:[3.2,3.8],band:[3.6,3.5]},Sd={flats:{lit:.06,blind:.55,depth:1.4},office:{lit:.3,blind:.35,depth:2},tile:{lit:.12,blind:.4,depth:1.3},panel:{lit:.1,blind:.5,depth:1.4},old:{lit:.12,blind:.45,depth:1.3},hotel:{lit:.14,blind:.7,depth:1.6},grid:{lit:.28,blind:.3,depth:2},band:{lit:.22,blind:.4,depth:1.8}},_t=512,lt=_t/4;function Pl(s,t){let e=document.createElement("canvas");e.width=e.height=_t;let n=document.createElement("canvas");n.width=n.height=_t;let i=e.getContext("2d"),r=n.getContext("2d"),o=Xt(t);r.fillStyle="#fff",r.fillRect(0,0,_t,_t);let a=(p,m,g,M)=>{let y=o(),S=i.createLinearGradient(0,m,0,m+M);S.addColorStop(0,`rgb(${120+y*30|0},${130+y*30|0},${140+y*28|0})`),S.addColorStop(1,`rgb(${92+y*26|0},${100+y*26|0},${108+y*24|0})`),i.fillStyle=S,i.fillRect(p,m,g,M),o()<.4&&(i.fillStyle=`rgba(232,228,216,${.5+o()*.3})`,i.fillRect(p,m,g,M*(.15+o()*.5))),r.fillStyle="#000",r.fillRect(p,m,g,M)},l=(p,m,g,M,y)=>{i.fillStyle=y,i.fillRect(p,m,g,M),r.fillStyle="#fff",r.fillRect(p,m,g,M)},u=(p,m)=>{for(let g=0;g<p;g++)i.fillStyle=`rgba(${o()<.5?"0,0,0":"255,255,255"},${o()*m})`,i.fillRect(o()*_t,o()*_t,2,2)},c=o()<.5?"#b4b8bb":"#8a8e90";if(s==="flats"){i.fillStyle="#ebe8e1",i.fillRect(0,0,_t,_t),u(1200,.03);let p=t%2===0;for(let m=0;m<4;m++){let g=m*lt;i.fillStyle="#7d8288",i.fillRect(0,g+8,_t,lt-44);for(let M=0;M<4;M++){let y=M*lt;a(y+12,g+14,lt-24,lt-62),l(y+lt/2-2,g+14,4,lt-62,c),l(y+12,g+12,lt-24,3,c),l(y,g+8,7,lt-40,"#d9d6ce")}if(p){i.fillStyle="rgba(168,184,196,.85)",i.fillRect(0,g+lt-38,_t,32);for(let M=0;M<8;M++)i.fillStyle="#c8ccd0",i.fillRect(M*lt/2,g+lt-38,2,32);i.fillStyle="#d4d8dc",i.fillRect(0,g+lt-40,_t,4)}else{i.fillStyle="#f2f0ea",i.fillRect(0,g+lt-38,_t,32),i.fillStyle="rgba(0,0,0,.06)";for(let M=0;M<4;M++)i.fillRect(M*lt,g+lt-38,1.5,32)}i.fillStyle="rgba(0,0,0,.2)",i.fillRect(0,g+lt-38,_t,3),i.fillStyle="rgba(0,0,0,.28)",i.fillRect(0,g+lt-5,_t,5);for(let M=0;M<4;M++)o()<.5&&(i.fillStyle="#d2d0c8",i.fillRect(M*lt+lt-48,g+lt-60,34,22),i.fillStyle="#9a9892",i.fillRect(M*lt+lt-44,g+lt-56,14,14))}}else if(s==="office"){i.fillStyle="#e2e0da",i.fillRect(0,0,_t,_t),u(1e3,.03);for(let p=0;p<4;p++){let m=p*lt,g=m+lt*.3,M=lt*.5;for(let y=0;y<16;y++)i.fillStyle="rgba(0,0,0,.07)",i.fillRect(y*lt/4,m,1.5,g-m-4),i.fillRect(y*lt/4,g+M+4,1.5,m+lt-g-M-4);l(0,g-4,_t,M+8,c);for(let y=0;y<8;y++)a(y*lt/2+3,g+2,lt/2-6,M-4);i.fillStyle="rgba(0,0,0,.25)",i.fillRect(0,g-4,_t,4),i.fillStyle="rgba(255,255,255,.3)",i.fillRect(0,g+M+4,_t,3)}}else if(s==="tile"){i.fillStyle="#d6ccba",i.fillRect(0,0,_t,_t);for(let p=0;p<_t;p+=4)i.fillStyle="rgba(0,0,0,.06)",i.fillRect(0,p,_t,1);for(let p=0;p<_t;p+=4)for(let m=p/4%2*5;m<_t;m+=10)i.fillStyle="rgba(0,0,0,.035)",i.fillRect(m,p,1,4);for(let p=0;p<3e3;p++){let m=o();i.fillStyle=`rgba(${m<.5?"90,70,50":"255,250,240"},${o()*.06})`,i.fillRect(o()*_t,(o()*_t/4|0)*4,9,3)}for(let p=0;p<4;p++){let m=p*lt,g=m+lt*.26,M=lt*.5;for(let y=0;y<4;y++){let S=lt*.7,x=y*lt+(lt-S)/2;l(x-4,g-4,S+8,M+8,c),a(x,g,S/2-2,M*.78),a(x+S/2+2,g,S/2-2,M*.78),a(x,g+M*.82,S,M*.18),i.fillStyle="rgba(20,22,24,.4)",i.fillRect(x,g,S,5),i.fillStyle="#c8bca6",i.fillRect(x-8,g+M+4,S+16,6)}}}else if(s==="panel"){i.fillStyle="#e4e2e6",i.fillRect(0,0,_t,_t),u(1500,.035);for(let p=0;p<_t;p+=lt/2)i.fillStyle="rgba(0,0,0,.09)",i.fillRect(p,0,1.5,_t);for(let p=0;p<_t;p+=lt/2)i.fillStyle="rgba(0,0,0,.08)",i.fillRect(0,p,_t,1.5);for(let p=0;p<4;p++){let m=p*lt;for(let g=0;g<4;g++){let M=1+(o()<.6?1:0);for(let y=0;y<M;y++){let S=lt*(.14+o()*.06),x=g*lt+lt*(M===1?.43:.18+y*.46)+(o()-.5)*6,_=m+lt*.16,v=lt*.68;l(x-3,_-3,S+6,v+6,c),a(x,_,S,v),i.fillStyle="rgba(20,22,24,.35)",i.fillRect(x,_,S,6)}}}}else if(s==="old"){i.fillStyle="#d8d2c6",i.fillRect(0,0,_t,_t),u(2500,.05);for(let p=0;p<4;p++){let m=p*lt;for(let g=0;g<4;g++){if(o()<.08)continue;let M=lt*(.5+o()*.15),y=g*lt+(lt-M)/2,S=m+lt*.24,x=lt*.48;if(l(y-4,S-4,M+8,x+8,c),a(y,S,M/2-1.5,x),a(y+M/2+1.5,S,M/2-1.5,x),i.fillStyle="rgba(20,22,24,.45)",i.fillRect(y,S,M,x*.14),i.fillStyle="rgba(255,255,255,.35)",i.fillRect(y-6,S+x+4,M+12,4),o()<.35&&(i.fillStyle="#c4c3bd",i.fillRect(y+M+8,S+x*.55,30,20),i.fillStyle="#8a8985",i.fillRect(y+M+10,S+x*.55+4,12,12)),o()<.35){let _=i.createLinearGradient(0,S+x,0,S+x+44);_.addColorStop(0,"rgba(70,66,60,.16)"),_.addColorStop(1,"rgba(70,66,60,0)"),i.fillStyle=_,i.fillRect(y+o()*M,S+x+8,2.5,44)}}i.fillStyle="rgba(60,55,50,.12)",i.fillRect(0,m+lt-5,_t,5)}}else if(s==="hotel"){i.fillStyle="#f0efea",i.fillRect(0,0,_t,_t),u(900,.025);for(let p=0;p<4;p++){let m=p*lt;for(let g=0;g<4;g++){let M=lt*.42,y=g*lt+(lt-M)/2,S=m+lt*.3,x=lt*.42;l(y-3,S-3,M+6,x+6,"#c0c2c4"),a(y,S,M,x),i.fillStyle="rgba(20,22,24,.35)",i.fillRect(y,S,M,5),i.fillRect(y,S,4,x)}}for(let p=0;p<=4;p+=2)i.fillStyle="rgba(0,0,0,.08)",i.fillRect(p*lt-3,0,6,_t)}else if(s==="grid"){i.fillStyle="#d4d6d8",i.fillRect(0,0,_t,_t),u(1200,.04);for(let p=0;p<4;p++)for(let m=0;m<4;m++){let g=m*lt,M=p*lt;a(g+16,M+14,lt-32,lt-40),l(g+lt/2-2,M+14,4,lt-40,"#6a6e72"),i.fillStyle="rgba(0,0,0,.4)",i.fillRect(g+16,M+14,lt-32,6),i.fillRect(g+16,M+14,5,lt-40),i.fillStyle="rgba(255,255,255,.15)",i.fillRect(g+12,M+lt-26,lt-24,4)}}else{i.fillStyle="#eeeeec",i.fillRect(0,0,_t,_t),u(800,.025);for(let p=0;p<4;p++){let m=p*lt,g=m+lt*.22,M=lt*.6;for(let y=0;y<12;y++)a(y*_t/12+2,g,_t/12-4,M);for(let y=0;y<=12;y++)l(y*_t/12-2,g,4,M,"#9ea4a8");i.fillStyle="rgba(0,0,0,.3)",i.fillRect(0,g,_t,8),i.fillStyle="#f6f6f4",i.fillRect(0,m+lt-14,_t,10),i.fillStyle="rgba(0,0,0,.25)",i.fillRect(0,m+lt-4,_t,4)}}ie(i,_t,_t,{streaks:s==="old"?.25:s==="tile"?.12:.05,stains:s==="old"?.15:.03,cracks:0,seed:t+3});let h=i.getImageData(0,0,_t,_t),d=r.getImageData(0,0,_t,_t).data;for(let p=0;p<_t*_t;p++)h.data[p*4+3]=128+(d[p*4]>>1);i.putImageData(h,0,0);let f=new Ie(e);return f.colorSpace=Wt,f.wrapS=f.wrapT=be,f.anisotropy=8,f.name="win:"+s+t,f.premultiplyAlpha=!1,f}function Il(s){let t=Sd[s];return{winBays:4,winStoreys:4,winLit:t.lit,winBlind:t.blind,winDepth:t.depth}}function Nl(s){let t=0;for(let e=0;e<s.length-1;e++)t+=s[e][0]*s[e+1][1]-s[e+1][0]*s[e][1];return t/2}var st=(s,t,e=0)=>Math.abs(Math.sin(s*12.9898+t*78.233+e*37.719)*43758.5453)%1;function zo(s,t,e,n,i){let r=s.slice(0,-1),o=[],a=l=>(l[0]-t)*n+(l[1]-e)*i;for(let l=0;l<r.length;l++){let u=r[l],c=r[(l+1)%r.length],h=a(u),d=a(c);if(h>=0&&o.push(u),h>=0!=d>=0){let f=h/(h-d);o.push([u[0]+(c[0]-u[0])*f,u[1]+(c[1]-u[1])*f])}}return o.length<3?null:(o.push(o[0]),o)}function Td(s,t){let e=s.g,n=1e9,i=-1e9;for(let c of e){let h=c[0]*t.tx+c[1]*t.tz;n=Math.min(n,h),i=Math.max(i,h)}if(i-n<8.5)return[s];let r=(()=>{let c=7,h=s.key??String(s.id);for(let d=0;d<h.length;d++)c=c*31+h.charCodeAt(d)|0;return c})(),o=[n],a=n,l=0;for(;;){let c=4.5+3*st(r*.013,l++,140);if(a+c>i-4)break;a+=c,o.push(a)}o.push(i);let u=[];for(let c=0;c<o.length-1;c++){let h=e;if(h=zo(h,t.tx*o[c],t.tz*o[c],t.tx,t.tz),!h||(h=zo(h,t.tx*o[c+1],t.tz*o[c+1],-t.tx,-t.tz),!h))continue;let d=st(r*.017,c,141),f=3.05,p=s.h??10,m=Math.max(6.6,Math.min(p+3.2,p+(d<.3?-f:d<.75?0:d<.92?f:-2*f)));u.push({...s,key:(s.key??"o"+s.id)+"#"+c,g:h,h:m})}return u}function wd(){let s=document.createElement("canvas");s.width=512,s.height=256;let t=s.getContext("2d"),e=Xt(77),n=["#f2f0ea","#b8312a","#1f4f8a","#e8c330","#2f6a3c","#eeeeee","#d8641f","#3a3a3a"];for(let o=0;o<8;o++){let a=o*64;t.fillStyle=n[o],t.fillRect(a+3,2,58,252),t.strokeStyle="rgba(0,0,0,.4)",t.lineWidth=3,t.strokeRect(a+4,3,56,250);let l=o===0||o===5||o===3?"#2a2a2a":"#f4f2ea";t.fillStyle=l;for(let u=18;u<236;u+=30){let c=3+Math.floor(e()*4);for(let h=0;h<c;h++)e()<.5?t.fillRect(a+14+e()*24,u+e()*18,14+e()*14,3):t.fillRect(a+16+e()*28,u+e()*6,3,10+e()*14)}}let i=new Ie(s);i.colorSpace=Wt;let r=new te({map:i,roughness:.6,side:we});return r.userData.weather=.15,r}function Ad(){let e=document.createElement("canvas");e.width=512,e.height=384;let n=e.getContext("2d"),i=Xt(303),r=["#b8312a","#1f4f8a","#2f6a3c","#e8c330","#3a3a3a","#d8641f","#f2f0ea","#6a3a6a"],o=u=>(2-u)*128;{let u=o(0);n.fillStyle="#c8c6c0",n.fillRect(0,u,512,128);for(let c=0;c<4;c++){let h=c*128,d=r[Math.floor(i()*r.length)];n.fillStyle=d,n.fillRect(h+2,u+2,124,22),n.fillStyle=d==="#f2f0ea"||d==="#e8c330"?"#2a2a2a":"#f4f2ea";for(let p=0;p<5+i()*4;p++)n.fillRect(h+10+p*12+i()*3,u+7,8,3),n.fillRect(h+12+p*12,u+9+i()*4,3,8);let f=n.createLinearGradient(0,u+30,0,u+128);f.addColorStop(0,"#8c867a"),f.addColorStop(1,"#5a564e"),n.fillStyle=f,n.fillRect(h+6,u+34,116,90);for(let p=0;p<14;p++)n.fillStyle=`hsl(${i()*360|0},${30+i()*40|0}%,${45+i()*30|0}%)`,n.fillRect(h+10+i()*100,u+60+i()*50,6+i()*10,8+i()*14);if(n.fillStyle="rgba(255,245,225,.5)",n.fillRect(h+6,u+34,116,5),i()<.5){n.fillStyle=d;for(let p=0;p<8;p++)n.fillStyle=p%2?d:"#f2f0ea",n.fillRect(h+6+p*14.5,u+24,14.5,10)}n.fillStyle="#b0b2b4",n.fillRect(h+62,u+34,3,90),n.fillStyle="rgba(255,255,255,.12)",n.fillRect(h+8,u+36,40,86)}}{let u=o(1);n.fillStyle="#c4c8cc",n.fillRect(0,u,512,128);for(let c=0;c<8;c++){let h=c*64,d=n.createLinearGradient(0,u+10,0,u+128);d.addColorStop(0,"#5a5e60"),d.addColorStop(.5,"#8a8274"),d.addColorStop(1,"#4a4844"),n.fillStyle=d,n.fillRect(h+3,u+10,58,116),n.fillStyle="rgba(255,240,210,.55)",n.fillRect(h+3,u+10,58,6),i()<.5&&(n.fillStyle=`rgba(${180+i()*60|0},${170+i()*50|0},${150+i()*40|0},.5)`,n.fillRect(h+8+i()*20,u+70+i()*20,20+i()*20,30)),n.fillStyle="rgba(255,255,255,.12)",n.fillRect(h+3,u+10,58*.4,116)}n.fillStyle="#d0d4d8",n.fillRect(0,u,512,10)}{let u=o(2);n.fillStyle="#b4b2ac",n.fillRect(0,u,512,128);for(let c=0;c<4;c++){let h=c*128,d=i();if(d<.5){n.fillStyle="#a8aaac",n.fillRect(h+6,u+20,116,108);for(let f=u+20;f<u+128;f+=4)n.fillStyle="rgba(0,0,0,.12)",n.fillRect(h+6,f,116,1.5)}else if(d<.8)n.fillStyle="#3a3c3e",n.fillRect(h+40,u+30,44,98),n.fillStyle="#8a8c8e",n.fillRect(h+44,u+34,36,90);else{n.fillStyle="#e8e8e4",n.fillRect(h+30,u+40,34,88),n.fillStyle="#3a6aa8",n.fillRect(h+33,u+44,28,40);for(let f=0;f<6;f++)n.fillStyle=`hsl(${i()*360|0},60%,55%)`,n.fillRect(h+35+f%3*8,u+48+Math.floor(f/3)*14,6,10)}n.fillStyle="rgba(0,0,0,.25)",n.fillRect(h,u+12,128,4)}}let a=new Ie(e);a.colorSpace=Wt,a.wrapS=be,a.anisotropy=8;let l=new te({map:a,roughness:.3,metalness:.05,emissive:new Mt(.2,.18,.15),emissiveMap:a});return l.name="lobby",l.userData.weather=0,l}function Ed(s,t){let n=document.createElement("canvas");n.width=512,n.height=512;let i=n.getContext("2d"),r=Xt(t),o=512,a=512,l=a/4,u=()=>{let h=r();return h<.2?`rgb(${160+r()*25|0},${166+r()*25|0},${172+r()*25|0})`:`rgb(${108+h*30|0},${116+h*30|0},${124+h*30|0})`};if(s==="glass"){i.fillStyle="#38434b",i.fillRect(0,0,o,a);for(let h=0;h<4;h++)for(let d=0;d<8;d++){let f=d*o/8,p=h*l,m=r();i.fillStyle=`rgb(${52+m*8|0},${63+m*8|0},${72+m*9|0})`,i.fillRect(f+2,p+3,o/8-4,l-6),r()<.015&&(i.fillStyle="rgba(120,124,120,.25)",i.fillRect(f+2,p+3,o/8-4,(l-6)*(.3+r()*.5)))}for(let h=0;h<4;h++)i.fillStyle="rgb(112,122,128)",i.fillRect(0,h*l+l-9,o,7);for(let h=0;h<=8;h++)i.fillStyle="rgba(150,158,164,.5)",i.fillRect(h*o/8-1,0,2,a)}else if(s==="wood"){let h=t%3===0;if(i.fillStyle="#ddd6c8",i.fillRect(0,0,o,a),h)for(let d=0;d<o;d+=6)i.fillStyle="rgba(0,0,0,.08)",i.fillRect(d,0,2,a),i.fillStyle="rgba(255,255,255,.08)",i.fillRect(d+3,0,1,a);else for(let d=0;d<2500;d++)i.fillStyle=`rgba(${r()<.5?"0,0,0":"255,255,255"},${r()*.06})`,i.fillRect(r()*o,r()*a,3,3);for(let d=0;d<4;d++){let f=d*l;for(let p=0;p<4;p++){let m=p*o/4,g=r();if(g<.35){let M=o/4*.6,y=m+(o/4-M)/2,S=f+l*.3,x=l*.35;i.fillStyle="#b4b6b4",i.fillRect(y-3,S-3,M+6,x+6),i.fillStyle=r()<.5?"#c8ccc8":"#8e969c",i.fillRect(y,S,M,x),i.fillStyle="#a2a4a2",i.fillRect(y+M/2-1.5,S,3,x);for(let v=y+6;v<y+M;v+=8)i.fillStyle="rgba(90,90,88,.5)",i.fillRect(v,S,1.5,x);let _=i.createLinearGradient(0,S+x,0,S+x+50);_.addColorStop(0,"rgba(60,56,50,.22)"),_.addColorStop(1,"rgba(60,56,50,0)"),i.fillStyle=_,i.fillRect(y+r()*M,S+x+4,3,50)}else if(g<.6){let M=o/4*.7,y=m+(o/4-M)/2,S=f+l*.12,x=l*.72;i.fillStyle="#a8aaa8",i.fillRect(y-3,S-3,M+6,x+6),i.fillStyle="#6e767c",i.fillRect(y,S,M,x),r()<.6&&(i.fillStyle="rgba(225,220,205,.85)",i.fillRect(y,S,M*.5,x)),i.fillStyle="#9a9c9a",i.fillRect(y+M/2-1.5,S,3,x)}else g<.7&&(i.fillStyle="#8a8c8a",i.fillRect(m+o/8-8,f+l*.3,16,16))}i.fillStyle="rgba(50,46,40,.18)",i.fillRect(0,f+l-4,o,4)}ie(i,o,a,{streaks:.35,stains:.22,cracks:h?0:.15,seed:t+3})}else{let h=s==="tile"?"#d8cfbe":s==="old"?"#d2ccbf":s==="flats"?"#e6e3dc":"#dcd9d2";if(i.fillStyle=h,i.fillRect(0,0,o,a),s==="tile"||s==="old")for(let d=0;d<a;d+=6)i.fillStyle="rgba(0,0,0,.05)",i.fillRect(0,d,o,1);for(let d=0;d<1500;d++)i.fillStyle=`rgba(${r()<.5?"0,0,0":"255,255,255"},${r()*.025})`,i.fillRect(r()*o,r()*a,2,2);for(let d=0;d<4;d++){let f=d*l;if(s==="flats"){i.fillStyle="#8c9196",i.fillRect(0,f+6,o,l-40);for(let p=0;p<4;p++){let m=p*o/4;i.fillStyle=u(),i.fillRect(m+14,f+12,o/4-28,l-56),i.fillStyle="rgba(230,230,225,.8)",i.fillRect(m+o/8-2,f+12,4,l-56),r()<.35&&(i.fillStyle="rgba(235,230,215,.85)",i.fillRect(m+14,f+12,(o/4-28)*.5,l-56)),i.fillStyle="#d9d6ce",i.fillRect(m,f+6,6,l-40)}if(t%2===0){i.fillStyle="rgba(176,192,204,.8)",i.fillRect(0,f+l-36,o,32);for(let p=0;p<8;p++)i.fillStyle="rgba(200,206,210,.9)",i.fillRect(p*o/8,f+l-36,2,32);i.fillStyle="#d4d8dc",i.fillRect(0,f+l-38,o,4)}else i.fillStyle="#f0eee8",i.fillRect(0,f+l-36,o,32);i.fillStyle="rgba(0,0,0,.18)",i.fillRect(0,f+l-36,o,3),i.fillStyle="rgba(0,0,0,.25)",i.fillRect(0,f+l-4,o,4);for(let p=0;p<4;p++)r()<.5&&(i.fillStyle="#cfcdc6",i.fillRect(p*o/4+o/4-46,f+l-58,34,22))}else if(s==="office"){let p=f+l*.28,m=l*.5;i.fillStyle="#b8bdc2",i.fillRect(0,p-3,o,m+6);for(let g=0;g<16;g++)i.fillStyle="rgba(0,0,0,.07)",i.fillRect(g*o/16,f,1.5,p-f-3),i.fillRect(g*o/16,p+m+3,1.5,f+l-p-m-3);i.fillStyle="rgba(0,0,0,.06)",i.fillRect(0,f+(p-f)*.5,o,1.5),i.fillStyle="rgba(20,22,24,.4)",i.fillRect(0,p-3,o,8);for(let g=0;g<8;g++)i.fillStyle=u(),i.fillRect(g*o/8+3,p+5,o/8-6,m-5),r()<.3&&(i.fillStyle="rgba(235,232,222,.75)",i.fillRect(g*o/8+3,p,o/8-6,m*(.15+r()*.5)));i.fillStyle="rgba(255,255,255,.12)",i.fillRect(0,p,o,4),i.fillStyle="rgba(60,55,50,.15)",i.fillRect(0,f+l-5,o,5)}else{for(let p=0;p<4;p++){if(s==="old"&&r()<.1)continue;let m=o/4*.58,g=p*o/4+(o/4-m)/2,M=f+l*.24,y=l*.48;if(i.fillStyle="#a9aca9",i.fillRect(g-4,M-4,m+8,y+8),i.fillStyle=u(),i.fillRect(g,M,m,y),i.fillStyle="#b9bcba",i.fillRect(g+m/2-2,M,4,y),i.fillStyle="rgba(20,22,24,.45)",i.fillRect(g,M,m,y*.16),i.fillRect(g,M,m*.06,y),i.fillStyle="rgba(255,255,255,.35)",i.fillRect(g-5,M+y+4,m+10,4),r()<.3&&(i.fillStyle="rgba(235,230,215,.8)",i.fillRect(g,M,m,y*(.2+r()*.5))),r()<.35)i.fillStyle="#c4c3bd",i.fillRect(g+m+8,M+y*.55,30,20),i.fillStyle="#8a8985",i.fillRect(g+m+10,M+y*.55+4,12,12);else if(r()<.25){i.fillStyle="#c9ccce",i.fillRect(g+m+8,M+y*.2,26,y*.7);for(let S=0;S<y*.7;S+=5)i.fillStyle="rgba(60,62,64,.35)",i.fillRect(g+m+8,M+y*.2+S,26,2)}if(s==="old"&&r()<.3){let S=i.createLinearGradient(0,M+y,0,M+y+40);S.addColorStop(0,"rgba(70,68,64,.12)"),S.addColorStop(1,"rgba(70,68,64,0)"),i.fillStyle=S,i.fillRect(g+r()*m,M+y+8,2,40)}}i.fillStyle="rgba(60,55,50,.12)",i.fillRect(0,f+l-5,o,5)}}ie(i,o,a,{streaks:s==="old"?.25:.08,stains:s==="old"?.15:.04,cracks:0,seed:t+3})}let c=new Ie(n);return c.colorSpace=Wt,c.wrapS=c.wrapT=be,c.anisotropy=8,c}var Rd={glass:[6259844,10269880,12635348,8033960,9085112,5207156,12109004,6851216],office:[14210768,12632771,11843770,13682874,10659498,13025460,12371148,9343636,10261126],flats:[14867661,13944494,12760220,14339768,11707020,9863274,13288118,12634320,9073764,12099724],old:[13944492,12629148,11840670,14208178,10655364,12496534,11975356,10128508,9341574],wood:[14735560,13682876,15525594,11839640,12893876,11048064,14471356,12365984],tile:[13417632,12232330,11179130,13943464,9864306,12759710,11707540,9204322,10783350],panel:[14210778,13289678,12500162,14473424,12106944,13618114,11052724],hotel:[15526630,14868698,14211804,15131352,13488079],grid:[9080466,7238262,10131604,6053988,11053736,8025192],band:[15790318,14869734,14080732,15394526]},Dl=[10257778,9073764,8022106,11049094,11839120,9342088,10657946,8157814,12629668,7234138,12104358,9732204],Cd={"13101-bldg-9607":{fins:4869716},"13101-bldg-9349":{kind:"panel",tone:4608620},"13101-bldg-8475":{kind:"grid",tone:6975090},"13101-bldg-8174":{kind:"grid",tone:5922402},"13101-bldg-9348":{kind:"grid",tone:7369848},"13101-bldg-8372":{kind:"hotel",tone:15921386},"13101-bldg-9230":{kind:"office",tone:13159116},"13101-bldg-9019":{kind:"office",tone:12370114},"13101-bldg-9315":{kind:"flats",tone:14997700},"13101-bldg-9265":{kind:"flats",tone:14471356},"13101-bldg-9016":{kind:"flats",tone:10124388},"13101-bldg-11664":{kind:"band",tone:15132386},"13101-bldg-11666":{kind:"office",tone:14079698},"13105-bldg-35587":{kind:"old",tone:10521208},"13105-bldg-42":{kind:"old",tone:14734524},"13105-bldg-66002":{kind:"tile",tone:14207148},"13101-bldg-9438":{kind:"old",tone:13945526},"13101-bldg-9380":{kind:"tile",tone:13417634}};function Ll(s,t,e,n){let i={};for(let y of["glass","wood",...Bo])for(let S=0;S<3;S++)i[y+S]=[];let r=[],o=[],a=[],l=[],u=[],c=s.filter(y=>y.part),h=new Set,d=(y,S)=>{let x=!1;for(let _=0,v=S.length-1;_<S.length;v=_++){let b=S[_],T=S[v];b[1]>y[1]!=T[1]>y[1]&&y[0]<(T[0]-b[0])*(y[1]-b[1])/(T[1]-b[1])+b[0]&&(x=!x)}return x};for(let y of c){let S=0,x=0;for(let _ of y.g)S+=_[0],x+=_[1];S/=y.g.length,x/=y.g.length;for(let _ of s)!_.part&&Math.abs(_.g[0][0]-S)<300&&Math.abs(_.g[0][1]-x)<300&&d([S,x],_.g)&&h.add(_.id)}if(n.riverside){let y=[];for(let S of s){if(S.part||S.key==="13105-bldg-35587"){y.push(S);continue}let x=0,_=0;for(let b of S.g)x+=b[0],_+=b[1];x/=S.g.length,_/=S.g.length;let v=n.riverside(x,_);v&&(S.h??0)<20?y.push(...Td(S,v)):y.push(S)}s=y}let f=new Mt,p=0;for(let y of s){if(!y.part&&h.has(y.id))continue;let S=y.g;if(S.length<4)continue;let x=0,_=0;for(let V of S)x+=V[0],_+=V[1];x/=S.length,_/=S.length;let v=Math.hypot(x,_);if(v>n.radius||!n.keep(x,_)||e(x,_))continue;let b=Math.abs(Nl(S));if(b<8)continue;let T=S.map(V=>t.height(V[0],V[1])).sort((V,H)=>V-H),A=T[Math.floor(T.length/4)],w=y.key?(()=>{let V=7;for(let H=0;H<y.key.length;H++)V=V*31+y.key.charCodeAt(H)|0;return V})():0,E=y.key?w*.0137:x,R=y.key?w*.0071:_,P=st(E,R),C=y.h??(y.lv?y.lv*3.35+1.2:0);C||(C=(b<60?2+Math.floor(P*3):b<250?3+Math.floor(P*5):b<900?5+Math.floor(P*6):6+Math.floor(P*7))*3.3+1);let N=y.mh??(y.ml?y.ml*3.35:0);if(C-N<1)continue;let I=C<20&&b<420?n.riverside?.(x,_)??null:null,D=!!I&&!y.key?.startsWith("13105-bldg-35587"),U=st(E,R,142)<.42?"old":st(E,R,143)<.4?"tile":st(E,R,144)<.6||C>10.5?"flats":"wood";D&&U==="wood"&&(C=Math.min(10,Math.max(6,C)));let X=y.key==="13101-bldg-7903",j=V=>{let H=0;for(let[B,O]of V)if(H+=O,P<H)return B;return V[V.length-1][0]},it=y.key?Cd[y.key]:void 0,F=it?.kind??(X?"office":D?U:C>55||C>35&&b>1500?"glass":C>24?j([["office",.28],["band",.18],["grid",.14],["flats",.24],["tile",.16]]):b<200?j([["old",.42],["tile",.25],["flats",.15],["hotel",.18]]):j([["office",.2],["tile",.2],["flats",.2],["old",.15],["panel",.1],["hotel",.1],["grid",.05]])),z=S.slice(0,-1);Nl(S)<0&&(z=[...z].reverse());let wt=Math.floor(st(E,R,8)*3),Vt=F==="glass"?[1.6,3.9]:F==="wood"?[2.6,3.1]:Cl[F],qt=Vt[1]*(F==="glass"?1:.96+.08*st(E,R,6)),Ft=Vt[0]*(F==="glass"?1:.92+.16*st(E,R,5)),Jt=Math.floor(st(E,R,4)*4)/4,se=Rd[F],me=se[Math.floor(st(E,R,2)*se.length)],Bt={"13101-bldg-8611":3167834,"13101-bldg-11322":8822972,"13101-bldg-9067":12374232,"13101-bldg-9607":3159096,"13101-bldg-9346":3422268};F==="glass"&&y.key&&Bt[y.key]!==void 0&&(me=Bt[y.key]),it?.tone!==void 0&&(me=it.tone),D&&(me=Dl[Math.floor(st(E,R,145)*Dl.length)]),X&&(me=15131870),f.setHex(me).lerp(new Mt(11052188),.1*st(E,R,3)),F!=="glass"&&!D&&it?.tone===void 0&&!X&&f.multiplyScalar(.86+.08*st(E,R,171)),F==="wood"&&f.lerp(new Mt(9078139),.12+.2*st(E,R,3));let Ee=new Mt(F==="glass"?5593178:7828332).multiplyScalar(.8+.3*st(x,_,4)),$=A+C,dt=A+N-(N>0?0:.5),ft=(V,H,B)=>{let O=.01+.03*(Math.abs(Math.sin(x*12.7+_*4.3)*9631.7)%1),W=1-O/(Math.sqrt(b)/2),G=V.map(nt=>[x+(nt[0]-x)*W,_+(nt[1]-_)*W]),Y=new De;Y.moveTo(G[0][0],-G[0][1]);for(let nt of G.slice(1))Y.lineTo(nt[0],-nt[1]);let Z=new Ge(Y,{depth:B-H,bevelEnabled:!1});Z.rotateX(-Math.PI/2),Z.translate(0,H,0);let J=Z.attributes.position,K=Z.attributes.normal,tt=Z.attributes.uv;for(let nt=0;nt<J.count;nt++){let Ct=K.getX(nt),St=K.getZ(nt);if(Math.abs(K.getY(nt))>.5){tt.setXY(nt,0,0);continue}let fe=Math.abs(Ct)>Math.abs(St)?J.getZ(nt)*Math.sign(Ct):-J.getX(nt)*Math.sign(St);tt.setXY(nt,fe/(Ft*4)+Jt,(J.getY(nt)-A-.8)/(qt*4))}let et=Z.index?Z.toNonIndexed():Z,mt=et.attributes.position,ot=et.attributes.normal,ct=et.attributes.uv,ut=[],At=[],vt=[],Q=[];for(let nt=0;nt<mt.count;nt+=3){let Ct=ot.getY(nt);if(Math.abs(Ct)>.5){if(Ct>0)for(let St=0;St<3;St++)Q.push(mt.getX(nt+St),mt.getY(nt+St),mt.getZ(nt+St));continue}for(let St=0;St<3;St++)ut.push(mt.getX(nt+St),mt.getY(nt+St),mt.getZ(nt+St)),At.push(ot.getX(nt+St),ot.getY(nt+St),ot.getZ(nt+St)),vt.push(ct.getX(nt+St),ct.getY(nt+St))}let Tt=new Nt;Tt.setAttribute("position",new at(ut,3)),Tt.setAttribute("normal",new at(At,3)),Tt.setAttribute("uv",new at(vt,2)),Tt.setAttribute("color",new at(new Float32Array(ut.length).map((nt,Ct)=>[f.r,f.g,f.b][Ct%3]),3)),i[F+wt].push(Tt);let Ht=new Nt;Ht.setAttribute("position",new at(Q,3)),Ht.computeVertexNormals(),Ht.setAttribute("color",new at(new Float32Array(Q.length).map((nt,Ct)=>[Ee.r,Ee.g,Ee.b][Ct%3]),3)),Ht.setAttribute("uv",new at(new Float32Array(Q.length/3*2),2)),l.push(Ht)},yt=D&&F!=="wood"&&C>9&&b>25&&st(E,R,146)<.5,xt=F!=="glass"&&!D&&C>17&&b>150&&!y.part&&st(E,R,7)<.45;if(xt){let V=qt*(1+Math.floor(st(E,R,9)*2)),H=Math.sqrt(b/Math.PI),B=Math.max(.55,1-1.8/H);ft(z,dt,$-V),ft(z.map(O=>[x+(O[0]-x)*B,_+(O[1]-_)*B]),$-V,$)}else if(yt){let V=1e9;for(let O of z)V=Math.min(V,(O[0]-x)*I.nx+(O[1]-_)*I.nz);let H=1.4+st(E,R,147)*1.4,B=zo([...z,z[0]],x+I.nx*(V+H),_+I.nz*(V+H),I.nx,I.nz);ft(z,dt,$-qt),B&&ft(B.slice(0,-1),$-qt,$)}else ft(z,dt,$);if(F==="wood"){let V=0,H=0;for(let nt=0;nt<z.length;nt++){let Ct=z[nt],St=z[(nt+1)%z.length],fe=Math.hypot(St[0]-Ct[0],St[1]-Ct[1]);fe>H&&(H=fe,V=nt)}let B=z[V],O=z[(V+1)%z.length],W=(O[0]-B[0])/H,G=(O[1]-B[1])/H,Y=-G,Z=W,J=1e9,K=-1e9,tt=1e9,et=-1e9;for(let nt of z){let Ct=(nt[0]-x)*W+(nt[1]-_)*G,St=(nt[0]-x)*Y+(nt[1]-_)*Z;J=Math.min(J,Ct),K=Math.max(K,Ct),tt=Math.min(tt,St),et=Math.max(et,St)}let mt=.35;J-=mt,K+=mt,tt-=mt,et+=mt;let ot=(nt,Ct)=>[x+W*nt[0]+Y*nt[1],Ct,_+G*nt[0]+Z*nt[1]],ct=st(E,R,60)<.3,ut=Math.min(2.2,(et-tt)*(ct?.18:.3)),At=[],vt=(nt,Ct,St)=>{At.push(...nt,...Ct,...St,...nt,...St,...Ct)},Q=$-.1;if(ct){let nt=ot([J,tt],Q),Ct=ot([K,tt],Q),St=ot([K,et],Q+ut),fe=ot([J,et],Q+ut);vt(nt,Ct,St),vt(nt,St,fe),vt(ot([J,tt],Q),ot([J,et],Q),fe),vt(ot([K,tt],Q),St,ot([K,et],Q)),vt(ot([J,et],Q),ot([K,et],Q),St),vt(ot([J,et],Q),St,fe)}else{let nt=(tt+et)/2,Ct=ot([J,nt],Q+ut),St=ot([K,nt],Q+ut);vt(ot([J,tt],Q),ot([K,tt],Q),St),vt(ot([J,tt],Q),St,Ct),vt(ot([K,et],Q),ot([J,et],Q),Ct),vt(ot([K,et],Q),Ct,St),vt(ot([J,tt],Q),Ct,ot([J,et],Q)),vt(ot([K,tt],Q),ot([K,et],Q),St)}let Tt=new Nt;Tt.setAttribute("position",new at(At,3)),Tt.computeVertexNormals(),Tt.setAttribute("uv",new at(new Float32Array(At.length/3*2),2));let Ht=new Mt([9343636,8224900,10791082,6055536,4869200,7233106,10133148,8022622][Math.floor(st(E,R,61)*8)]).multiplyScalar(.85+.3*st(E,R,62));Tt.setAttribute("color",new at(new Float32Array(At.length).map((nt,Ct)=>[Ht.r,Ht.g,Ht.b][Ct%3]),3)),a.push(Tt)}if(v<380&&F!=="glass"&&!y.part&&C<40&&b>40){let V=-1,H=0;for(let B=0;B<z.length;B++){let O=z[B],W=z[(B+1)%z.length],G=W[0]-O[0],Y=W[1]-O[1],Z=Math.hypot(G,Y);if(Z<5)continue;let J=Y/Z,K=-G/Z,tt=10-O[0],et=-8-O[1],mt=(J*tt+K*et)/Math.hypot(tt,et);mt>V&&(V=mt,H=B)}if(V>0){let B=z[H],O=z[(H+1)%z.length],W=Math.hypot(O[0]-B[0],O[1]-B[1]),G=(O[0]-B[0])/W,Y=(O[1]-B[1])/W,Z=Y,J=-G,K=(tt,et,mt,ot,ct,ut,At)=>{let vt=new Ut(tt,et,mt);vt.rotateY(Math.atan2(G,Y)-Math.PI/2),vt.translate(ot,ct,ut),vt.deleteAttribute("uv"),vt.setAttribute("uv",new at(new Float32Array(vt.attributes.position.count*2),2));let Q=new Mt(At);vt.setAttribute("color",new at(new Float32Array(vt.attributes.position.count*3).map((Tt,Ht)=>[Q.r,Q.g,Q.b][Ht%3]),3)),u.push(vt)};for(let tt of[.15+st(E,R,15)*.2,.6+st(E,R,16)*.3]){let et=B[0]+G*W*tt+Z*.18,mt=B[1]+Y*W*tt+J*.18;K(.12,C,.12,et,A+C/2,mt,st(E,R,17)<.5?9211014:7237740)}if(st(E,R,18)<.4&&C<26){let tt=B[0]+G*(W-1.3)+Z*1,et=B[1]+Y*(W-1.3)+J*1,mt=st(E,R,19)<.5?7305844:9078912,ot=Math.max(1,Math.floor(C/3.1));for(let ct=1;ct<=ot;ct++){let ut=A+ct*3.1;K(2.4,.12,1.6,tt,ut,et,mt),K(2.4,1,.06,tt+Z*.8,ut+.55,et+J*.8,mt)}for(let[ct,ut]of[[-1.15,-.75],[1.15,-.75],[-1.15,.75],[1.15,.75]])K(.1,C,.1,tt+G*ct+Z*ut,A+C/2,et+Y*ct+J*ut,mt)}}}if(v<500&&!y.part&&N===0&&F!=="wood"&&!D&&y.key!=="13105-bldg-35587"&&b>(F==="old"?40:80)&&C>6)for(let V=0;V<z.length;V++){let H=z[V],B=z[(V+1)%z.length],O=Math.hypot(B[0]-H[0],B[1]-H[1]);if(O<2.5)continue;let W=(B[0]-H[0])/O,G=(B[1]-H[1])/O,Y=G,Z=-W,J=F==="glass"?5.5:3.6,K=(H[0]+B[0])/2+Y*.08,tt=(H[1]+B[1])/2+Z*.08,et=new Te(O,J+.6);et.rotateY(Math.atan2(Y,Z)),et.translate(K,A-.6+(J+.6)/2,tt);let mt=F==="glass"||F==="office"||F==="band"||F==="grid"?st(E,R,80)<.75?1:0:st(E+V,R,81)<.7?0:st(E+V,R,82)<.5?2:1,ot=et.attributes.uv;for(let ct=0;ct<ot.count;ct++)ot.setXY(ct,ot.getX(ct)*O/12+st(E+V,R,83),(mt+ot.getY(ct))/3);o.push(et.toNonIndexed())}if(v<480&&C<45&&F!=="glass"&&!y.part&&st(E,R,12)<(F==="old"||F==="tile"?.7:.45)){let V=-1,H=0;for(let B=0;B<z.length;B++){let O=z[B],W=z[(B+1)%z.length],G=W[0]-O[0],Y=W[1]-O[1],Z=Math.hypot(G,Y);if(Z<4)continue;let J=Y/Z,K=-G/Z,tt=10-O[0],et=-8-O[1],mt=(J*tt+K*et)/Math.hypot(tt,et);mt>V&&(V=mt,H=B)}if(V>.2){let B=z[H],O=z[(H+1)%z.length],W=Math.hypot(O[0]-B[0],O[1]-B[1]),G=(O[0]-B[0])/W,Y=(O[1]-B[1])/W,Z=Y,J=-G,K=Math.min(C-5,3+st(E,R,13)*5),tt=A+3.2+K/2,et=B[0]+G*.7+Z*.55,mt=B[1]+Y*.7+J*.55,ot=new Te(.9,K);ot.rotateY(Math.atan2(G,Y)),ot.translate(et,tt,mt);let ct=Math.floor(st(E,R,14)*8),ut=ot.attributes.uv;for(let At=0;At<ut.count;At++)ut.setXY(At,(ct+ut.getX(At))/8,ut.getY(At));r.push(ot.toNonIndexed())}}if(v<420&&C>10&&C<50&&F!=="glass"&&F!=="wood"&&!y.part&&(st(E,R,90)<.35||y.key==="13105-bldg-35587")){let V=-1,H=0;for(let B=0;B<z.length;B++){let O=z[B],W=z[(B+1)%z.length],G=W[0]-O[0],Y=W[1]-O[1],Z=Math.hypot(G,Y);if(Z<6)continue;let J=Y/Z,K=-G/Z,tt=10-O[0],et=-8-O[1],mt=(J*tt+K*et)/Math.hypot(tt,et);mt>V&&(V=mt,H=B)}if(V>.3){let B=z[H],O=z[(H+1)%z.length],W=Math.hypot(O[0]-B[0],O[1]-B[1]),G=(O[0]-B[0])/W,Y=(O[1]-B[1])/W,Z=Y,J=-G,K=Math.min(W*.5,3+st(E,R,91)*4),tt=1.1,et=W*(.3+.4*st(E,R,92)),mt=new Te(tt,K);mt.rotateZ(Math.PI/2),mt.rotateY(Math.atan2(Z,J)),mt.translate(B[0]+G*et+Z*.12,$-1.6,B[1]+Y*et+J*.12);let ot=y.key==="13105-bldg-35587"?0:Math.floor(st(E,R,93)*8),ct=mt.attributes.uv;for(let ut=0;ut<ct.count;ut++)ct.setXY(ut,(ot+ct.getX(ut))/8,ct.getY(ut));r.push(mt.toNonIndexed())}}if(v<450&&b>40&&!y.part){let V=Math.min(10,2+Math.floor(b/90));for(let H=0;H<V;H++){let B=z[Math.floor(st(x,_,10+H)*z.length)],O=.25+.5*st(x,_,20+H),W=x+(B[0]-x)*O,G=_+(B[1]-_)*O,Y=H===0&&b>200,Z=Y?3+st(x,_,30)*4:.8+st(x,_,31+H)*1.2,J=Y?2.4+st(x,_,32)*1.5:.7+st(x,_,33+H)*.6,K=new Ut(Z,J,Y?Z*.8:Z*.6);K.rotateY(st(x,_,34)*3),K.translate(W,$+J/2,G);let tt=new Mt(Y?10525844:12763320).multiplyScalar(.85+.2*st(x,_,35+H));K.deleteAttribute("uv"),K.setAttribute("uv",new at(new Float32Array(K.attributes.position.count*2),2)),K.setAttribute("color",new at(new Float32Array(K.attributes.position.count*3).map((et,mt)=>[tt.r,tt.g,tt.b][mt%3]),3)),u.push(K)}}let rt=(V,H,B,O,W,G,Y,Z)=>{let J=new Ut(V,H,B);J.rotateY(Y),J.translate(O,W,G),J.deleteAttribute("uv"),J.setAttribute("uv",new at(new Float32Array(J.attributes.position.count*2),2));let K=Z instanceof Mt?Z:new Mt(Z);J.setAttribute("color",new at(new Float32Array(J.attributes.position.count*3).map((tt,et)=>[K.r,K.g,K.b][et%3]),3)),u.push(J)},Rt=(V,H,B,O,W,G)=>{let Y=new ne(V,V,H,10);Y.translate(B,O,W),Y.deleteAttribute("uv"),Y.setAttribute("uv",new at(new Float32Array(Y.attributes.position.count*2),2));let Z=new Mt(G);Y.setAttribute("color",new at(new Float32Array(Y.attributes.position.count*3).map((J,K)=>[Z.r,Z.g,Z.b][K%3]),3)),u.push(Y.toNonIndexed())};if((v<450||F==="glass"&&v<900)&&!y.part){let V=xt?z.map(O=>{let W=Math.sqrt(b/Math.PI),G=Math.max(.55,1-1.8/W);return[x+(O[0]-x)*G,_+(O[1]-_)*G]}):z,H=F==="glass"?new Mt(6975604):f.clone().multiplyScalar(.9),B=F==="glass"?2.2:.9+.4*st(E,R,40);for(let O=0;O<V.length;O++){let W=V[O],G=V[(O+1)%V.length],Y=Math.hypot(G[0]-W[0],G[1]-W[1]);Y<.5||rt(Y+.2,B,.22,(W[0]+G[0])/2,$+B/2,(W[1]+G[1])/2,Math.atan2(G[0]-W[0],G[1]-W[1])+Math.PI/2,H)}if(F!=="glass"&&b>40&&b<500&&st(E,R,41)<.4){let O=x+(st(E,R,42)-.5)*2,W=_+(st(E,R,43)-.5)*2;Rt(.85,1.5,O,$+1.2+.75,W,12105390);for(let[G,Y]of[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]])rt(.1,1.2,.1,O+G,$+.6,W+Y,0,7105640)}if(C>24&&st(E,R,44)<.35){let O=x+(st(E,R,45)-.5)*3,W=_+(st(E,R,46)-.5)*3,G=3+st(E,R,47)*6;Rt(.05,G,O,$+G/2,W,9079430)}if(F!=="glass"&&v<600&&C<40&&st(E,R,48)<.2){let O=st(E,R,49)*3;rt(5.5,2.4,.15,x,$+2.6,_,O,[15263456,12073518,2775690][Math.floor(st(E,R,50)*3)]);for(let W of[-2.2,0,2.2])rt(.12,1.4,.12,x+Math.cos(O)*W,$+.7,_-Math.sin(O)*W,O,5921366)}}if(it?.fins!==void 0)for(let V=0;V<z.length;V++){let H=z[V],B=z[(V+1)%z.length],O=Math.hypot(B[0]-H[0],B[1]-H[1]);if(O<3)continue;let W=(B[0]-H[0])/O,G=(B[1]-H[1])/O,Y=G,Z=-W,J=Math.atan2(W,G)-Math.PI/2;for(let K=.75;K<O-.3;K+=1.5)rt(.12,C,.55,H[0]+W*K+Y*.28,A+C/2,H[1]+G*K+Z*.28,J,it.fins)}if(y.key==="13101-bldg-9348"){let V=Math.min(9,Math.sqrt(b)*.5),H=9,B=5921886;for(let[O,W]of[[-1,-1],[1,-1],[-1,1],[1,1]])rt(.18,H,.18,x+O*V/2,$+H/2,_+W*V/2,0,B);for(let O=$+1.5;O<=$+H;O+=1.5){for(let G of[-1,1])rt(V,.1,.1,x,O,_+G*V/2,0,B),rt(.1,.1,V,x+G*V/2,O,_,0,B);let W=Math.hypot(V,1.5);for(let G of[-1,1]){let Y=new Ut(.07,W,.07);Y.rotateZ(Math.atan2(V,1.5)*(G>0?1:-1)),Y.translate(x,O-.75,_+G*V/2),Y.deleteAttribute("uv"),Y.setAttribute("uv",new at(new Float32Array(Y.attributes.position.count*2),2));let Z=new Mt(B);Y.setAttribute("color",new at(new Float32Array(Y.attributes.position.count*3).map((J,K)=>[Z.r,Z.g,Z.b][K%3]),3)),u.push(Y)}}}if(y.key==="13101-bldg-9349"){let V=[],H=[x,$+6.5,_];for(let Q=0;Q<z.length;Q++){let Tt=z[Q],Ht=z[(Q+1)%z.length];V.push(Tt[0],$,Tt[1],Ht[0],$,Ht[1],H[0],H[1],H[2])}let B=new Nt;B.setAttribute("position",new at(V,3)),B.computeVertexNormals(),B.setAttribute("uv",new at(new Float32Array(V.length/3*2),2));let O=new Mt(9212054);B.setAttribute("color",new at(new Float32Array(V.length).map((Q,Tt)=>[O.r,O.g,O.b][Tt%3]),3)),a.push(B);let W=0,G=1;for(let Q=0;Q<z.length;Q++){let Tt=z[Q],Ht=z[(Q+1)%z.length],nt=Math.hypot(Ht[0]-Tt[0],Ht[1]-Tt[1]);if(nt<3)continue;let Ct=(Ht[1]-Tt[1])/nt;Ct<G&&(G=Ct,W=Q)}let Y=z[W],Z=z[(W+1)%z.length],J=Math.hypot(Z[0]-Y[0],Z[1]-Y[1]),K=(Z[0]-Y[0])/J,tt=(Z[1]-Y[1])/J,et=tt,mt=-K,ot=Math.atan2(K,tt)-Math.PI/2,ct=7314636,ut=J*.22,At=Y[0]+K*ut+et*1.1,vt=Y[1]+tt*ut+mt*1.1;for(let Q=A+3;Q<$-.5;Q+=3)rt(3.2,.12,2,At,Q,vt,ot,8225416),rt(3.2,1.1,.05,At+et*1,Q+.6,vt+mt*1,ot,ct),rt(.05,1.1,2,At+K*1.6,Q+.6,vt+tt*1.6,ot,ct),rt(.05,1.1,2,At-K*1.6,Q+.6,vt-tt*1.6,ot,ct);for(let[Q,Tt]of[[-1.6,-1],[1.6,-1],[-1.6,1],[1.6,1]])rt(.12,$-A,.12,At+K*Q+et*Tt,A+($-A)/2,vt+tt*Q+mt*Tt,ot,ct)}if(v<320&&!y.part&&N===0&&C<70&&(F==="office"||F==="tile"||F==="old"||F==="flats"||F==="grid"||F==="hotel")||X){let V=f.clone().lerp(new Mt(15921386),.25),H=f.clone().multiplyScalar(.92);for(let B=0;B<z.length;B++){let O=z[B],W=z[(B+1)%z.length],G=Math.hypot(W[0]-O[0],W[1]-O[1]);if(G<4)continue;let Y=(W[0]-O[0])/G,Z=(W[1]-O[1])/G,J=Z,K=-Y,tt=Math.atan2(Y,Z)-Math.PI/2,et=10-O[0],mt=-8-O[1];if((J*et+K*mt)/Math.hypot(et,mt)<-.25)continue;let ot=(At,vt)=>Math.abs(J)>Math.abs(K)?vt*Math.sign(J):-At*Math.sign(K),ct=ot(O[0],O[1]),ut=ot(W[0],W[1]);if(F!=="flats"||st(E,R,70)<.5){let At=Math.min(ct,ut),vt=Math.max(ct,ut),Q=-Jt*4*Ft;for(let Tt=Math.ceil((At+.4-Q)/Ft);Tt*Ft+Q<vt-.4;Tt++){let Ht=(Tt*Ft+Q-ct)/(ut-ct)*G;Ht<.4||Ht>G-.4||rt(.32,C-.4,.2,O[0]+Y*Ht+J*.1,A+(C-.4)/2,O[1]+Z*Ht+K*.1,tt,V)}}if(!X)for(let At=A+.8+qt;At<$-1.5;At+=qt)rt(G,.22,.16,(O[0]+W[0])/2+J*.08,At-.11,(O[1]+W[1])/2+K*.08,tt,H);rt(G+.3,.45,.4,(O[0]+W[0])/2+J*.18,$-.25,(O[1]+W[1])/2+K*.18,tt,V)}}if(v<320&&!y.part&&!D&&(F==="old"||F==="tile"||F==="office"||F==="grid")&&C<45){let V=0;for(let H=0;H<z.length&&V<36;H++){let B=z[H],O=z[(H+1)%z.length],W=Math.hypot(O[0]-B[0],O[1]-B[1]);if(W<4)continue;let G=(O[0]-B[0])/W,Y=(O[1]-B[1])/W,Z=Y,J=-G,K=Math.atan2(G,Y)-Math.PI/2,tt=10-B[0],et=-8-B[1];if((Z*tt+J*et)/Math.hypot(tt,et)<-.1)continue;let mt=Math.floor((C-.8)/qt);for(let ot=1;ot<mt&&V<36;ot++)for(let ct=Ft*.5;ct<W-.6&&V<36;ct+=Ft){if(st(E+ct*1.3,R+ot*2.1+H,176)>.16)continue;let ut=B[0]+G*ct+Z*.22,At=B[1]+Y*ct+J*.22,vt=A+.8+ot*qt-qt*.08;rt(.78,.56,.3,ut,vt,At,K,13289664),rt(.7,.04,.45,ut+Z*.02,vt-.3,At+J*.02,K,5921366),V++}}}if((F==="flats"||F==="wood")&&v<360&&!y.part){let V=-1,H=0;for(let B=0;B<z.length;B++){let O=z[B],W=z[(B+1)%z.length],G=W[0]-O[0],Y=W[1]-O[1],Z=Math.hypot(G,Y);if(Z<(F==="wood"?3:5))continue;let J=Y/Z,K=-G/Z,tt=10-O[0],et=-8-O[1],mt=(J*tt+K*et)/Math.hypot(tt,et);mt>V&&(V=mt,H=B)}if(V>0){let B=z[H],O=z[(H+1)%z.length],W=Math.hypot(O[0]-B[0],O[1]-B[1]),G=(O[0]-B[0])/W,Y=(O[1]-B[1])/W,Z=Y,J=-G,K=Math.atan2(G,Y)-Math.PI/2,tt=(B[0]+O[0])/2,et=(B[1]+O[1])/2,mt=Math.floor(($-A)/qt);for(let ot=1;ot<mt;ot++){let ct=A+.8+ot*qt;if(F==="wood"){if(st(E,R+ot,52)<.3)continue;let ut=Math.min(W-.6,3.6);rt(ut,.08,.8,tt+Z*.4,ct,et+J*.4,K,9079428),rt(ut,.05,.05,tt+Z*.8,ct+.95,et+J*.8,K,10132632);for(let At of[-ut/2,0,ut/2])rt(.04,.95,.04,tt+G*At+Z*.8,ct+.48,et+Y*At+J*.8,K,10132632);rt(ut*.9,.035,.035,tt+Z*.55,ct+1.75,et+J*.55,K,13158592),st(E,R+ot,53)<.6&&rt(.75,.55,.28,tt+G*(ut/2-.5)+Z*.3,ct+.32,et+Y*(ut/2-.5)+J*.3,K,13947594);continue}rt(W-.4,.16,1,tt+Z*.5,ct,et+J*.5,K,14210768),rt(W-.4,1,.1,tt+Z*1,ct+.55,et+J*1,K,f.clone().lerp(new Mt(15789800),.5));for(let ut=-W/2+1;ut<W/2-1;ut+=Ft){st(E+ut,R+ot,51)<.45&&rt(.8,.55,.3,tt+G*ut+Z*.35,ct+.36,et+Y*ut+J*.35,K,13684422);let At=st(E+ut,R+ot,172);if(At<.3&&v<300){let vt=.5+At*1.2,Q=.4+st(E+ut,R+ot,173)*.5;rt(vt,Q,.04,tt+G*(ut+.6)+Z*.75,ct+1.6-Q/2,et+Y*(ut+.6)+J*.75,K,[15263456,11058384,14198952,9079952,3819104,14208176][Math.floor(st(E+ut,R+ot,174)*6)])}else At<.45&&rt(.6,.7,.5,tt+G*(ut-.5)+Z*.45,ct+.43,et+Y*(ut-.5)+J*.45,K,[6974576,9075298,4872810][Math.floor(st(E+ut,R+ot,175)*3)])}}}}if(D&&v<420&&F!=="wood"){let V=[15263456,11058384,14198952,9079952,3819104,14208176,15790314,6978138];for(let H=0;H<z.length;H++){let B=z[H],O=z[(H+1)%z.length],W=Math.hypot(O[0]-B[0],O[1]-B[1]);if(W<3)continue;let G=(O[0]-B[0])/W,Y=(O[1]-B[1])/W,Z=Y,J=-G,K=Math.atan2(G,Y)-Math.PI/2,tt=-(Z*I.nx+J*I.nz),et=10-B[0],mt=-8-B[1],ot=(Z*et+J*mt)/Math.hypot(et,mt);if(tt<.5&&ot<.4)continue;let ct=(B[0]+O[0])/2,ut=(B[1]+O[1])/2,At=Math.floor((C-.8)/qt),vt=(Q,Tt)=>st(E+H*3.1,R+Q*1.7,Tt);for(let Q=1;Q<=At-(yt&&tt>.5?1:0);Q++){let Tt=A+.8+Q*qt-qt+.05;if(Q===1)continue;let Ht=vt(Q,150);if(tt>.5&&Ht<.62){let nt=Math.min(W-.5,2.4+vt(Q,151)*3),Ct=(vt(Q,152)-.5)*(W-nt)*.8,St=ct+G*Ct,fe=ut+Y*Ct,Re=.75+vt(Q,153)*.35;rt(nt,.14,Re,St+Z*Re/2,Tt,fe+J*Re/2,K,10131086);let qo=vt(Q,154)<.45,Gi=qo?f.clone().lerp(new Mt(14210252),.4):new Mt(6185054);if(qo)rt(nt,1,.06,St+Z*Re,Tt+.55,fe+J*Re,K,Gi);else{rt(nt,.05,.06,St+Z*Re,Tt+1.05,fe+J*Re,K,Gi);for(let Se=-nt/2;Se<=nt/2+.01;Se+=.12)rt(.025,1,.025,St+G*Se+Z*Re,Tt+.55,fe+Y*Se+J*Re,K,Gi);for(let Se of[-1,1])rt(.05,1,Re,St+G*Se*nt/2+Z*Re/2,Tt+.55,fe+Y*Se*nt/2+J*Re/2,K,Gi)}if(vt(Q,155)<.75){let Se=nt/2-.5;rt(.78,.58,.3,St+G*Se+Z*.3,Tt+.36,fe+Y*Se+J*.3,K,13618372)}if(vt(Q,156)<.6){let Se=nt*.85,Vi=Re*.55;rt(Se,.035,.035,St+Z*Vi,Tt+1.85,fe+J*Vi,K,12105904);let Yo=2+Math.floor(vt(Q,157)*4);for(let Dn=0;Dn<Yo;Dn++){let $o=-Se/2+.3+(Se-.6)*(Dn+.5)/Yo,lc=.35+vt(Q+Dn,158)*.35,Zo=.45+vt(Q+Dn,159)*.5;rt(lc,Zo,.03,St+G*$o+Z*Vi,Tt+1.83-Zo/2,fe+Y*$o+J*Vi,K,V[Math.floor(vt(Q+Dn,160)*V.length)])}}}else if(Ht<.85){let nt=(vt(Q,161)-.5)*(W-1.2);rt(.78,.56,.3,ct+G*nt+Z*.2,Tt+.45,ut+Y*nt+J*.2,K,13289664),rt(.7,.04,.4,ct+G*nt+Z*.22,Tt+.15,ut+Y*nt+J*.22,K,6974054)}}if(tt>.5||ot>.6){let Q=(st(E+H,R,162)-.5)*(W-.6);if(rt(.1,C-.4,.1,ct+G*Q+Z*.1,A+(C-.4)/2,ut+Y*Q+J*.1,K,9079428),rt(.06,C*.6,.06,ct+G*(Q+.25)+Z*.08,A+C*.3,ut+Y*(Q+.25)+J*.08,K,10127978),st(E+H,R,163)<.35&&W>3.5){let Tt=new Te(.55,1.4+st(E+H,R,164)*1.2);Tt.rotateZ(Math.PI/2),Tt.rotateY(Math.atan2(Z,J)),Tt.translate(ct+G*(-Q*.5)+Z*.08,A+3.4+st(E+H,R,165)*1.5,ut+Y*(-Q*.5)+J*.08);let Ht=Math.floor(st(E+H,R,166)*8),nt=Tt.attributes.uv;for(let Ct=0;Ct<nt.count;Ct++)nt.setXY(Ct,(Ht+nt.getX(Ct))/8,nt.getY(Ct));r.push(Tt.toNonIndexed())}}}if(yt){let H=1e9,B=0;for(let ct=0;ct<z.length;ct++){let ut=z[ct],At=z[(ct+1)%z.length];if(Math.hypot(At[0]-ut[0],At[1]-ut[1])<2)continue;let Q=((ut[0]+At[0])/2-x)*I.nx+((ut[1]+At[1])/2-_)*I.nz;Q<H&&(H=Q,B=ct)}let O=z[B],W=z[(B+1)%z.length],G=Math.hypot(W[0]-O[0],W[1]-O[1]),Y=(W[0]-O[0])/G,Z=(W[1]-O[1])/G,J=Z,K=-Y,tt=Math.atan2(Y,Z)-Math.PI/2,et=(O[0]+W[0])/2,mt=(O[1]+W[1])/2,ot=$-qt;rt(G,.05,.05,et+J*.1,ot+1.1,mt+K*.1,tt,6974570);for(let ct=-G/2;ct<=G/2;ct+=1.2)rt(.04,1.1,.04,et+Y*ct+J*.1,ot+.55,mt+Z*ct+K*.1,tt,6974570);st(E,R,167)<.5&&rt(.9,.6,.35,et+Y*G*.25+J*.6,ot+.3,mt+Z*G*.25+K*.6,tt,13158078)}if(st(E,R,168)<.45&&b>30){let B=(st(E,R,169)-.5)*2,O=(st(E,R,170)-.5)*2;rt(2.2,2.5,2.2*1.2,x+B,$+1.25,_+O,Math.atan2(I.tx,I.tz),f.clone().multiplyScalar(.92))}}p++}let m=new jt,g=(y,S)=>{for(let x=0;x<y.length;x+=500){let _=yn(y.slice(x,x+500).map(b=>b.index?b.toNonIndexed():b),!1);if(!_)continue;let v=new Dt(_,S);v.castShadow=!0,v.receiveShadow=!0,m.add(v)}};["glass","wood",...Bo].forEach((y,S)=>{for(let x=0;x<3;x++){if(!i[y+x].length)continue;let _=y==="glass"||y==="wood"?Ed(y,11+S*7+x*101):Pl(y,11+S*7+x*101),v=new te({vertexColors:!0,map:_,roughness:y==="glass"?.06:.85,metalness:y==="glass"?.75:0});v.name="facade_"+y,v.userData.weather=y==="wood"?.45:y==="old"?.15:y==="tile"?.1:.06,y!=="glass"&&y!=="wood"&&Object.assign(v.userData,Il(y)),g(i[y+x],v)}});{let y=new te({vertexColors:!0,roughness:.75,metalness:.15,side:we});y.userData.weather=.8,g(a,y)}g(r,wd()),g(o,Ad());{let y=new te({vertexColors:!0,roughness:.9});y.userData.weather=.3,g(l,y)}{let y=new te({vertexColors:!0,roughness:.7,metalness:.1});y.userData.weather=.15,g(u,y)}return console.log("town:",p,"buildings"),m}function Ul(){let s=new jt,t=ae("#b3aea4"),e=ae("#8f8a82",!1),n=gt(14868698,{map:"asphalt_02",rough:.9}),i=ae("#8a857c"),r=new Map,o=(c,h,d,f,p,m,g)=>{let M=new Ut(Math.abs(p-h),Math.abs(m-d),Math.abs(g-f),Math.max(1,Math.ceil(Math.abs(p-h)/3)),1,Math.max(1,Math.ceil(Math.abs(g-f)/3)));M.translate((h+p)/2,(d+m)/2,(f+g)/2);let y=M.attributes.position,S=M.attributes.normal,x=M.attributes.uv;for(let v=0;v<y.count;v++){let b=Math.abs(S.getY(v)),T=Math.abs(S.getX(v));x.setXY(v,(b>.5?y.getX(v):T>.5?y.getZ(v):y.getX(v))/3,(b>.5?y.getZ(v):y.getY(v))/3)}let _=r.get(c);_||(_=[],r.set(c,_)),_.push(M.toNonIndexed())},a=Gt.z0-14,l=Gt.z1+4;o(e,Gt.x0,ee-1.6,a,Gt.x1,ee-.25,l),o(n,Gt.x0+3.6,ee-.3,a,Gt.x1-3.6,ee-.1,l);for(let[c,h]of[[Gt.x0,Gt.x0+3.6],[Gt.x1-3.6,Gt.x1]])o(i,c,ee-.3,a,h,ee,l);for(let c of[Gt.x0+.15,Gt.x1-.15]){o(t,c-.22,ee,a,c+.22,ee+.35,l),o(t,c-.25,ee+.95,a,c+.25,ee+1.18,l);for(let h=a+.6;h<l;h+=1.25)o(t,c-.16,ee+.35,h-.18,c+.16,ee+.95,h+.18);for(let h=a+4;h<l;h+=18)o(t,c-.4,ee,h-.45,c+.4,ee+1.5,h+.45)}let u=gt(3092787,{rough:.5,metal:.5});for(let c=a+4;c<l;c+=36)for(let h of[Gt.x0+.15,Gt.x1-.15]){let d=new ne(.09,.12,4.2,8);d.translate(h,ee+1.5+2.1,c);let f=r.get(u);f||(f=[],r.set(u,f)),f.push(d.toNonIndexed());let p=new Ut(.5,.5,.5);p.translate(h,ee+5.9,c),f.push(p.toNonIndexed())}{let f=Zt+3.2,p=[],m=[],g=[],M=32;for(let x=0;x<=M;x++){let _=x/M,v=0-64/2+64*_,b=f+11*(1-Math.pow(2*_-1,2));for(let T of[Gt.x0+.6,Gt.x1-.6])p.push(T,b,v),g.push(T/3,v/3)}for(let x=0;x<M;x++){let _=x*2,v=_+1,b=_+2,T=_+3;m.push(_,b,v,v,b,T)}let y=new Nt;y.setAttribute("position",new at(p,3)),y.setAttribute("uv",new at(g,2)),y.setIndex(m),y.computeVertexNormals();let S=t.clone();S.side=we,s.add(new Dt(y,S));for(let x of[Gt.x0+.6,Gt.x1-.6])for(let _=0;_<M;_++){let v=(_+.5)/M,b=0-64/2+64*v,T=f+11*(1-Math.pow(2*v-1,2));o(t,x-.5,T-1.2,b-64/M/2-.05,x+.5,T+.3,b+64/M/2+.05),_%3===1&&T<ee-3&&o(t,x-.45,T,b-.5,x+.45,ee-1.6,b+.5)}for(let x of[0-64/2,0+64/2])o(e,Gt.x0,Zt-1,x-3,Gt.x1,ee-1.6,x+3)}for(let[c,h]of r)He(s,c,h,400);return s.traverse(c=>{c instanceof Dt&&(c.castShadow=!0,c.receiveShadow=!0)}),qr(-(Gt.z1+4),Gt.x0+.5,-(Gt.z0-14),Gt.x1+.1,ee),s}var ko={kept:0,dropped:0,trees:[]};function Fl(s,t,e=()=>!0){let n=Xt(91),i=[],r=s.riverN.offset(19,2);for(let g=r.project(-60,-50).s;g<r.project(330,120).s;g+=13+n()*9){let M=r.at(g);i.push({x:M.x,z:M.z,h:7+n()*3,w:2.3+n()*1.1,tone:n()<.3?"autumn":"green"})}{let g=s.sotobori.offset(9.8,2);for(let M=g.project(-10,-40).s;M<g.len;M+=12+n()*6){let y=g.at(M);if(y.x>330)break;i.push({x:y.x,z:y.z,h:7+n()*3,w:2.3+n()*1.1,tone:n()<.3?"autumn":"green"})}}for(let g=-5;g<110;g+=3.2)for(let M=-45;M<30;M+=3.2){let y=g+(n()-.5)*2.4,S=M+(n()-.5)*2.4,x=s.maruB.project(y,S),_=s.maruA.project(y,S),v=s.sotobori.project(y,S);if(x.dist>40||v.dist>40)continue;let b=Math.min(Math.abs(_.lat),Math.abs(x.lat))>4.5&&x.lat>0==_.lat>0,T=s.riverN.project(y,S);if(!b||v.lat>-6.5||T.lat<1.5||t.height(y,S)<4.5)continue;let A=n()<.12;i.push({x:y,z:S,h:A?6+n()*4:1.4+n()*1.8,w:A?2.6+n()*1.5:1.4+n()*1.4,tone:n()<.2?"autumn":A?"green":"dark"})}let o=s.maruB.offset(7,2);for(let g=o.project(40,-14).s;g<o.project(75,25).s;g+=9+n()*8){let M=o.at(g);i.push({x:M.x,z:M.z,h:1.2+n()*1.5,w:1.5+n()*1.5,tone:n()<.25?"autumn":"dark"})}for(let[g,M]of[[-30,62],[-18,66],[40,70],[70,78],[100,92]])i.push({x:g,z:M,h:7+n()*4,w:3+n()*2,tone:"green"});for(let[g,M,y,S,x]of[[85,-6,10,3.6,"green"],[66,-12,8,3.6,"autumn"]]){let _=null,v=1e9;for(let b=-12;b<=12;b+=1.5)for(let T=-12;T<=12;T+=1.5){let A=Math.hypot(b,T);A<v&&e(g+b,M+T,1.5)&&(v=A,_=[g+b,M+T])}_&&i.push({x:_[0],z:_[1],h:y,w:S,tone:x})}let a=i.length;for(let g=i.length-1;g>=0;g--)e(i[g].x,i[g].z,1)||i.splice(g,1);ko.kept=i.length,ko.dropped=a-i.length,ko.trees=i.map(g=>[g.x,g.z]);let l=[[],[],[],[]],u=[[],[],[],[]],c=[],h=new ne(.09,.16,1,6);h.translate(0,.5,0);let d=new Te(1,1);d.userData.keepUV=!0;for(let g of i){let M=g.x>-12&&g.x<82&&g.h<7?bt-.4+Math.max(0,t.height(g.x,g.z)-bt)*.5:t.height(g.x,g.z);c.push(Ni(h,g.x,M,g.z,1.6,g.h*.55,1.6));let y=g.tone==="autumn"?u:l;if(g.h>=5){let x=g.w,_=g.h*.62,v=M+g.h-_*.55,b=g.x,T=g.z,A=g.tone==="autumn"?.6:1,w=Math.round(x*x*_*5.5*A),E=new L(.45,.75,.48).normalize();for(let R=0;R<w;R++){let P=n()*6.283,C=1-n()*1.75,N=Math.sqrt(Math.max(0,1-C*C)),I=.86+.14*Math.sin(P*3+g.x)*Math.cos(C*4+g.z),D=Math.pow(n(),.35),U=(.55+.45*D)*I,k=Math.cos(P)*N*U,X=C*U,j=Math.sin(P)*N*U,it=b+k*x,F=v+X*_*.55,z=T+j*x,wt=new L(k,X*1.3+.15,j).normalize(),Vt=wt.dot(E),qt=D<.55?0:Vt<-.1?1:Vt<.45?2:3,Ft=.55+n()*.45;for(let Jt of[0,1.5708]){let se=Ni(d,it,F,z,Ft,Ft,Ft,n()*6.283+Jt,(n()-.5)*1.4,(n()-.5)*1.4),me=se.attributes.normal;for(let Bt=0;Bt<me.count;Bt++)me.setXYZ(Bt,wt.x,wt.y,wt.z);y[qt].push(se)}}for(let R=0;R<6;R++){let P=n()*6.283,C=x*(.4+n()*.35),N=_*(.2+n()*.3),I=Math.hypot(C,N),D=new ne(.05,.11,I,5);D.translate(0,I/2,0),c.push(Ni(D,g.x,M+g.h*.42,g.z,1,1,1,-P,-Math.atan2(C,N)))}continue}let S=3+Math.floor(n()*3);for(let x=0;x<S;x++){let _=n()*6.283,v=g.w*(.2+n()*.4),b=g.x+Math.cos(_)*v,T=g.z+Math.sin(_)*v,A=M+g.h*(.3+n()*.4),w=g.w*(.4+n()*.3),E=g.h*(.4+n()*.3);dl(y,n,b,A-E*.3,T,w,E,w*(.7+n()*.5))}}let f=new jt,p=[2372380,3821354,5203510,6781002],m=[4863526,7228464,9070136,8024134];return l.forEach((g,M)=>Yr(f,Eo(p[M]),g)),u.forEach((g,M)=>Yr(f,Eo(m[M]),g)),Yr(f,new te({color:3879208,roughness:.9}),c),f.traverse(g=>{g instanceof Dt&&(g.castShadow=!0,g.receiveShadow=!0)}),f}var es={trunk:15,primary:14,secondary:12,tertiary:9,unclassified:6,residential:5.5,living_street:4.5,service:3.5,pedestrian:5};function Ol(s,t,e,n){let i=new jt,r=gt(15658214,{map:"asphalt_02",rough:.92}),o=gt(12434098,{rough:.8}),a=gt(14211282,{rough:.5,metal:.3}),l=[],u=[],c=[],h=[],d=[];for(let f of s.roads){let p=es[f.k];if(!p||f.bridge)continue;let m=(f.id===254325088?t.sotobori.pts:f.g).filter(_=>Math.hypot(_[0],_[1])<700);if(m.length<2)continue;let g=new Ue(m);if(g.len<4)continue;let M=f.id===254325088,y=_=>{let v=g.at(_),b=e.height(v.x,v.z);return(M&&v.x>-15&&v.x<85?t.sbY(v.x,v.z):b)+.06},S=-1,x=_=>{if(S>=0&&_-S>2){if(l.push(Pt(g,[[p/2,0],[-p/2,0]],y,{s0:S,s1:_,step:3,tile:6})),p>=9)for(let v of[p/2-.4,-(p/2-.4)])u.push(Pt(g,[[v+.08,.01],[v-.08,.01]],y,{s0:S,s1:_,step:3}));if(p>=8)for(let v=S+2;v+5<_;v+=10)u.push(Pt(g,[[.07,.012],[-.07,.012]],y,{s0:v,s1:v+5,step:2.5}));if(p>=6)for(let v of[1,-1]){let b=v*p/2,T=v>0?[[b+.22,-.05],[b+.22,.15],[b,.15],[b,-.05]]:[[b,-.05],[b,.15],[b-.22,.15],[b-.22,-.05]];h.push(Pt(g,T,y,{s0:S,s1:_,step:3}))}for(let v=S+7;v<_;v+=23+v*7.3%11){let b=g.at(v),T=(v*3.1%1-.5)*p*.5,A=new ne(.32,.32,.02,14);A.translate(b.x+b.dz*T,y(v)+.012,b.z-b.dx*T),d.push(A.toNonIndexed())}if(p>=6){for(let[v,b]of[[S,1],[_,-1]])if(!(_-S<30))for(let T=-p/2+.6;T<p/2-.5;T+=.9)u.push(Pt(g,[[T+.225,.013],[T-.225,.013]],y,{s0:v+b*3.5-1.5,s1:v+b*3.5+1.5,step:1.5}))}}S=-1};for(let _=0;_<=g.len;_+=2){let v=g.at(_);n(v.x,v.z)?x(_):S<0&&(S=_)}x(g.len);for(let _=0;_<=g.len;_+=2){let v=g.at(_);if(Math.hypot(v.x,v.z)>300||n(v.x,v.z))continue;let b=Math.min(p,8)/2,T=f.id===254325088&&v.x>-15&&v.x<85?t.sbY(v.x,v.z):e.height(v.x,v.z);qr(-v.z-b,v.x-b,-v.z+b,v.x+b,T)}}{let f=t.riverN.offset(13.5,2),p=f.project(-60,-40).s,m=f.project(-8,-40).s,g=M=>{let y=f.at(M);return e.height(y.x,y.z)};for(let M of[.75,.4])c.push(Pt(f,[[.04,M-.05],[.04,M+.05],[-.04,M+.05],[-.04,M-.05]],g,{s0:p,s1:m,step:2,closed:!0}));for(let M of Fe(f,2,p,m)){let y=new Ut(.08,.85,.08);y.translate(M.x,g(M.s)+.42,M.z),c.push(y.toNonIndexed())}}return He(i,r,l,300),He(i,o,u,300),He(i,a,c,300),He(i,gt(10262672,{rough:.8}),h,300),He(i,gt(3815734,{rough:.6,metal:.4}),d,300),i.traverse(f=>{f instanceof Dt&&(f.receiveShadow=!0,f.castShadow=!1)}),i}var Bl={jr:[[1.36,.98],[1.42,1.1],[1.468,1.45],[1.475,1.9],[1.466,2.5],[1.44,3],[1.39,3.22],[1.28,3.4],[1.08,3.53],[.7,3.62],[.3,3.66],[0,3.67]],maru:[[1.34,.98],[1.38,1.08],[1.395,1.5],[1.398,2.4],[1.385,2.95],[1.34,3.18],[1.22,3.34],[1,3.44],[.6,3.5],[.25,3.53],[0,3.535]]},zl={jr:3.22,maru:3.18},Go={jr:1.475,maru:1.398},kl=s=>s==="maru"?Bl.maru:Bl.jr,Ui=s=>s==="maru"?"maru":"jr";function Gl(s){let t=0;for(let e=1;e<s.length;e++)t+=Math.hypot(s[e][0]-s[e-1][0],s[e][1]-s[e-1][1]);return t}function Pd(s){let t=[s[0]];for(let e=1;e<s.length;e++){let[n,i]=s[e-1],[r,o]=s[e],a=Math.max(1,Math.ceil(Math.hypot(r-n,o-i)/.16));for(let l=1;l<=a;l++)t.push([n+(r-n)*l/a,i+(o-i)*l/a])}return t}var Vl={chuo:"#ec6a1c",sobu:"#f5c81a"},Hl=s=>s==="maru"?18:20,Id=(s,t)=>s==="maru"?t?[-5.9,-.3,4.95]:[-5.9,0,5.9]:[-7,-2.35,2.35,7];function Nd(s,t,e){let n=Math.min(1,Math.abs(t)/Go[Ui(s)]);if(s==="maru"){let a=.85*(1-Math.sqrt(Math.max(0,1-n*n))),l=Math.max(0,(e-2.9)/.64),u=.42*(1-Math.sqrt(Math.max(0,1-l*l)));return .62-a-u-Math.max(0,e-1.4)*.07-Math.max(0,1.15-e)*.35}let i=.3*(1-Math.sqrt(Math.max(0,1-Math.pow(n,6))))+.06*n*n,r=Math.max(0,(e-3.2)/.47),o=.28*(1-Math.sqrt(Math.max(0,1-r*r)));return .32-i-o-Math.max(0,e-2)*.12-Math.max(0,1.2-e)*.2}function ns(s,t,e,n,i,r,o,a,l="#0e1113"){n<t&&([t,n]=[n,t]),s.fillStyle=l,s.beginPath(),s.roundRect(t-4*o,e-4*o,n-t+8*o,i-e+8*o,r+3*o),s.fill(),s.save(),s.beginPath(),s.roundRect(t,e,n-t,i-e,r),s.clip();let u=s.createLinearGradient(0,e,0,i);u.addColorStop(0,"#3c464a"),u.addColorStop(.5,"#283034"),u.addColorStop(1,"#1a2124"),s.fillStyle=u,s.fillRect(t,e,n-t,i-e),s.fillStyle="rgba(150,170,175,.32)",s.fillRect(t,e+(i-e)*.2,n-t,(i-e)*.42),s.fillStyle="rgba(255,250,235,.6)",s.fillRect(t,e+2*o,n-t,3.5*o);for(let h=t+7*o;h<n-4*o;h+=13*o)s.fillStyle="rgba(20,22,24,.7)",s.fillRect(h,e+7*o,1.4*o,9*o),s.beginPath(),s.arc(h+.7*o,e+19*o,2.6*o,0,7),s.strokeStyle="rgba(30,30,30,.7)",s.lineWidth=1.1*o,s.stroke();s.fillStyle=a,s.fillRect(t,i-(i-e)*.2,n-t,(i-e)*.2);let c=s.createLinearGradient(t,e,n,i);c.addColorStop(0,"rgba(225,235,242,.34)"),c.addColorStop(.45,"rgba(225,235,242,.08)"),c.addColorStop(.6,"rgba(225,235,242,.16)"),c.addColorStop(1,"rgba(225,235,242,0)"),s.fillStyle=c,s.fillRect(t,e,n-t,i-e),s.restore()}function Dd(s,t){let e=kl(s),n=Gl(e),i=Hl(s),r=s==="maru",o=oe(4096,1024,(a,l,u)=>{let c=l/2048,h=Xt(s.length*13+(t?5:0)),d=b=>{let T=0;for(let A=1;A<e.length;A++){let[w,E]=e[A-1],[R,P]=e[A],C=Math.hypot(R-w,P-E);if(b<=P){T+=C*Math.max(0,Math.min(1,(b-E)/(P-E)));break}T+=C}return u-T/n*u},f=b=>(b/i+.5)*l,p=zl[Ui(s)],m=Id(s,t),g=r?.64:.67,M=r?"rgba(150,40,50,.8)":s==="chuo"?"rgba(170,60,40,.75)":"rgba(60,90,140,.75)";if(r){let b=a.createLinearGradient(0,d(3.15),0,d(1));b.addColorStop(0,"#d72d24"),b.addColorStop(.55,"#c9261e"),b.addColorStop(1,"#b0201a"),a.fillStyle=b,a.fillRect(0,0,l,u),a.fillStyle="#5a5754",a.fillRect(0,0,l,d(p));for(let T=0;T<300;T++)a.fillStyle=`rgba(60,60,58,${.03+h()*.05})`,a.fillRect(h()*l,h()*d(p),20+h()*200,2+h()*6)}else{let b=a.createLinearGradient(0,d(3.2),0,d(1));b.addColorStop(0,"#d9dcde"),b.addColorStop(.3,"#c6cacd"),b.addColorStop(.48,"#d6d9db"),b.addColorStop(.62,"#bfc3c6"),b.addColorStop(1,"#a9adb0"),a.fillStyle=b,a.fillRect(0,0,l,u);for(let T=0;T<5e3;T++)a.fillStyle=`rgba(${h()<.5?"255,255,255":"70,72,74"},${.025+h()*.045})`,a.fillRect(h()*l,h()*u,40+h()*300,c*.8);for(let T=-i/2+1.6;T<i/2;T+=2.4)a.fillStyle="rgba(60,62,64,.10)",a.fillRect(f(T),d(3.15),1.2*c,d(1.05)-d(3.15));a.fillStyle="#8e9295",a.fillRect(0,0,l,d(p));for(let T=0;T<300;T++)a.fillStyle=`rgba(50,50,48,${.03+h()*.05})`,a.fillRect(h()*l,h()*d(p),20+h()*200,2+h()*6)}a.fillStyle="rgba(30,30,30,.4)",a.fillRect(0,d(p),l,2.5*c);let y=r?2.88:2.86,S=r?1.96:1.92,x=[-i/2+(r?1.75:.7),i/2-(t?r?2.35:2.6:r?1.75:.7)],_=[x[0],...m.flatMap(b=>[b-g-.32,b+g+.32]),x[1]];for(let b=0;b<_.length;b+=2){let T=_[b]+.2,A=_[b+1]-.2;if(A-T<.45)continue;let w=Math.max(1,Math.round((A-T)/1.75));for(let E=0;E<w;E++){let R=T+(A-T)*E/w+(E?.07:0),P=T+(A-T)*(E+1)/w-(E<w-1?.07:0);ns(a,f(R),d(y),f(P),d(S),(r?9:5)*c,c,M)}}for(let b of m){let T=f(b-g),A=f(b+g),w=d(r?3:3.08),E=d(1);if(a.fillStyle=r?"#c4241d":"#bcc0c3",a.fillRect(T,w,A-T,E-w),!r){let R=a.createLinearGradient(T,0,A,0);R.addColorStop(0,"rgba(255,255,255,.08)"),R.addColorStop(.5,"rgba(0,0,0,.06)"),R.addColorStop(1,"rgba(255,255,255,.08)"),a.fillStyle=R,a.fillRect(T,w,A-T,E-w)}a.strokeStyle="rgba(20,20,20,.8)",a.lineWidth=2.4*c,a.strokeRect(T,w,A-T,E-w),a.lineWidth=2*c,a.beginPath(),a.moveTo((T+A)/2,w),a.lineTo((T+A)/2,E),a.stroke();for(let R of[-1,1])ns(a,f(b+R*g*.5-.15),d(r?2.92:2.88),f(b+R*g*.5+.15),d(r?1.6:1.7),5*c,c,M)}if(r){let b=d(3.115),T=d(3.025);a.fillStyle="#f4f2ec",a.fillRect(0,b,l,T-b),a.strokeStyle="#c9261e",a.lineWidth=1.5*c,a.beginPath();for(let A=0;A<=l;A+=2){let w=(b+T)/2+Math.sin(A/l*i/.5*Math.PI*2)*(T-b)*.26;A?a.lineTo(A,w):a.moveTo(A,w)}a.stroke();for(let A of[-i/2+.95,...t?[]:[i/2-.95]]){let w=f(A),E=d(2.42),R=(d(2.18)-d(2.66))/2;a.fillStyle="#e8e6e0",a.beginPath(),a.arc(w,E,R+7*c,0,7),a.fill(),a.fillStyle="#0f1214",a.beginPath(),a.arc(w,E,R+3*c,0,7),a.fill();let P=a.createLinearGradient(w-R,E-R,w+R,E+R);P.addColorStop(0,"#5c6a70"),P.addColorStop(.5,"#283236"),P.addColorStop(1,"#1a2023"),a.fillStyle=P,a.beginPath(),a.arc(w,E,R,0,7),a.fill()}if(t){let A=i/2-1.15;a.fillStyle="#0e1012",a.beginPath(),a.roundRect(f(A),d(3.28),l-f(A)+60*c,d(1.34)-d(3.28),[80*c,0,0,80*c]),a.fill();let w=a.createLinearGradient(0,d(3),0,d(2));w.addColorStop(0,"#55636b"),w.addColorStop(.5,"#232d33"),w.addColorStop(1,"#151b1f"),a.fillStyle=w,a.beginPath(),a.roundRect(f(A+.28),d(2.98),l-f(A+.28)+40*c,d(2.02)-d(2.98),[50*c,0,0,50*c]),a.fill();let E=i/2-1.5,R=f(E-.27),P=f(E+.27);a.strokeStyle="rgba(20,20,20,.8)",a.lineWidth=2.4*c,a.beginPath(),a.roundRect(R,d(3),P-R,d(1.05)-d(3),8*c),a.stroke(),ns(a,f(E-.19),d(2.88),f(E+.19),d(2.1),8*c,c,M),a.fillStyle="#cfd1d2",a.fillRect(P+6*c,d(2.2),4*c,d(1.4)-d(2.2)),a.fillStyle="#f4f2ec",a.beginPath(),a.moveTo(f(i/2-3.15),d(3.11)),a.lineTo(f(i/2-2.8),d(3.11)),a.bezierCurveTo(f(i/2-2.6),d(2.4),f(i/2-2.1),d(1.6),f(i/2-1.95),d(.98)),a.lineTo(f(i/2-2.75),d(.98)),a.bezierCurveTo(f(i/2-2.85),d(1.6),f(i/2-3.05),d(2.4),f(i/2-3.15),d(3.11)),a.fill(),a.strokeStyle="#f4f2ec",a.lineWidth=5*c,a.beginPath(),a.moveTo(f(i/2-3.4),d(3.07)),a.bezierCurveTo(f(i/2-3.32),d(2.4),f(i/2-3.1),d(1.6),f(i/2-3),d(.98)),a.stroke()}}else{let b=Vl[s];if(a.fillStyle=b,a.fillRect(0,d(1.86),l,d(1.64)-d(1.86)),a.fillStyle="rgba(255,255,255,.18)",a.fillRect(0,d(1.86),l,2*c),a.fillStyle=b,a.fillRect(0,d(3.08),l,d(2.99)-d(3.08)),a.fillStyle="#141617",a.fillRect(f(m[1]+1.2),d(3.04),70*c,d(2.9)-d(3.04)),a.fillStyle="rgba(255,170,60,.85)",a.fillRect(f(m[1]+1.2)+8*c,d(3),50*c,4*c),t){let T=i/2-.75;a.fillStyle="#0e1012",a.fillRect(f(T),d(3.12),l,d(1.95)-d(3.12));let A=i/2-1.6,w=f(A-.3),E=f(A+.3);a.strokeStyle="rgba(20,20,20,.75)",a.lineWidth=2.4*c,a.strokeRect(w,d(3.05),E-w,d(1.05)-d(3.05)),ns(a,f(A-.22),d(2.86),f(A+.22),d(2.1),5*c,c,M)}}a.fillStyle="rgba(25,25,25,.45)",a.fillRect(0,d(1.02),l,3*c);let v=a.createLinearGradient(0,d(1.45),0,d(.98));v.addColorStop(0,"rgba(70,58,48,0)"),v.addColorStop(1,"rgba(70,58,48,.32)"),a.fillStyle=v,a.fillRect(0,d(1.45),l,d(.98)-d(1.45)),ie(a,l,u,{streaks:.35,stains:.25,rust:.05,seed:71+s.length})},{rough:r?.3:.2,metal:r?.08:.5,clean:!0});return o.map.userData.maxTex=4096,o.map.anisotropy=8,o}function Ld(s){return oe(1024,1024,(t,e,n)=>{let i=e/512,r=Go[Ui(s)],o=l=>(l/(2*r)+.5)*e,a=l=>n-(l-.95)/2.75*n;if(s==="maru"){let l=t.createLinearGradient(0,a(3.5),0,a(1));l.addColorStop(0,"#d42c23"),l.addColorStop(1,"#b3211b"),t.fillStyle=l,t.fillRect(0,0,e,n),t.fillStyle="#5a5754",t.fillRect(0,0,e,a(3.5)),t.fillStyle="#0e1012",t.beginPath(),t.roundRect(o(-1.36),a(3.4),o(1.36)-o(-1.36),a(1.3)-a(3.4),[170*i,170*i,110*i,110*i]),t.fill();let u=t.createLinearGradient(0,a(3),0,a(2));u.addColorStop(0,"#62717a"),u.addColorStop(.35,"#2c3840"),u.addColorStop(1,"#141a1e"),t.fillStyle=u,t.beginPath(),t.roundRect(o(-1.14),a(3),o(1.14)-o(-1.14),a(2.02)-a(3),[110*i,110*i,40*i,40*i]),t.fill(),t.fillStyle="rgba(0,0,0,.6)",t.fillRect(o(-.42),a(3),5*i,a(2.02)-a(3)),t.fillStyle="rgba(230,238,245,.18)",t.beginPath(),t.ellipse(o(-.4),a(2.8),110*i,34*i,-.15,0,7),t.fill(),t.fillStyle="#050607",t.fillRect(o(-.75),a(3.24),o(.75)-o(-.75),a(3.05)-a(3.24)),t.fillStyle="#ffb43a",t.font=`700 ${20*i}px ${Hr}`,t.textAlign="center",t.fillText("\u6C60\u888B",o(.25),a(3.09)),t.fillStyle="#ff8a2a",t.font=`700 ${14*i}px ${Hr}`,t.fillText("A",o(-.55),a(3.09));for(let h of[-1,1]){t.fillStyle="#24272a",t.beginPath(),t.roundRect(o(h*.98)-34*i,a(1.58)-13*i,68*i,26*i,12*i),t.fill();for(let d of[-1,1])t.fillStyle="#fffbe8",t.beginPath(),t.arc(o(h*.98)+d*12*i,a(1.58),7.5*i,0,7),t.fill();t.fillStyle="#5a1210",t.beginPath(),t.arc(o(h*.72),a(1.58),6*i,0,7),t.fill()}t.fillStyle="#e9e7e2",t.fillRect(o(-.18),a(1.25),o(.18)-o(-.18),4*i);let c=t.createLinearGradient(0,a(1.3),0,a(.95));c.addColorStop(0,"rgba(60,45,35,0)"),c.addColorStop(1,"rgba(40,30,25,.45)"),t.fillStyle=c,t.fillRect(0,a(1.3),e,a(.95)-a(1.3))}else{t.fillStyle="#cfd2d4",t.fillRect(0,0,e,n),t.fillStyle="#8e9295",t.fillRect(0,0,e,a(3.5)),t.fillStyle="#101315",t.beginPath(),t.roundRect(o(-1.42),a(3.42),o(1.42)-o(-1.42),a(1.95)-a(3.42),30*i),t.fill();let l=t.createLinearGradient(0,a(3.2),0,a(2.1));l.addColorStop(0,"#5a6870"),l.addColorStop(.45,"#25303a"),l.addColorStop(1,"#141a1d"),t.fillStyle=l,t.fillRect(o(-1.3),a(3.12),o(1.3)-o(-1.3),a(2.05)-a(3.12)),t.fillStyle="#0a0b0c",t.fillRect(o(-.36),a(3.12),o(.36)-o(-.36),a(2.05)-a(3.12)),t.fillStyle="rgba(60,72,80,.8)",t.fillRect(o(-.3),a(3),o(.3)-o(-.3),a(2.3)-a(3)),t.fillStyle="#050607",t.fillRect(o(-.78),a(3.37),o(.78)-o(-.78),a(3.17)-a(3.37)),t.fillStyle=s==="chuo"?"#ff8a2a":"#ffd23a",t.font=`700 ${20*i}px ${Hr}`,t.textAlign="center",t.fillText(s==="chuo"?"\u5FEB\u901F":"\u5404\u99C5\u505C\u8ECA",o(0),a(3.21)),t.fillStyle=Vl[s],t.fillRect(0,a(1.95),e,a(1.62)-a(1.95));for(let c of[-1,1])t.fillStyle="#1d1f21",t.beginPath(),t.roundRect(o(c*1.02)-34*i,a(1.47)-13*i,68*i,26*i,6*i),t.fill(),t.fillStyle="#fff6dc",t.fillRect(o(c*1.02)-26*i,a(1.47)-7*i,28*i,14*i),t.fillStyle="#6a1512",t.fillRect(o(c*1.02)+8*i,a(1.47)-6*i,16*i,12*i);let u=t.createLinearGradient(0,a(1.4),0,a(.95));u.addColorStop(0,"rgba(60,50,40,0)"),u.addColorStop(1,"rgba(50,42,35,.4)"),t.fillStyle=u,t.fillRect(0,a(1.4),e,a(.95)-a(1.4))}ie(t,e,n,{streaks:.3,stains:.2,seed:81})},{rough:s==="maru"?.3:.32,metal:s==="maru"?.08:.3,clean:!0})}function Wl(s,t){let e=kl(s),n=Pd(e),i=Gl(e),r=Hl(s),o=r-.5,a=o/2,l=s==="maru",u=zl[Ui(s)],c=Go[Ui(s)],h=new jt,d=new Map,f=(b,T)=>{T.attributes.uv||T.setAttribute("uv",new at(new Float32Array(T.attributes.position.count*2),2));let A=d.get(b);A||(A=[],d.set(b,A)),A.push(T.index?T.toNonIndexed():T)},p=(b,T,A,w,E,R,P,C=0)=>{let N=new Ut(E,R,P);C&&N.rotateX(C),N.translate(T,A,w),f(b,N)},m=(b,T,A,w,E,R,P,C)=>{let N=new De,I=E/2-C,D=P/2-C;N.moveTo(-I,-P/2),N.lineTo(I,-P/2),N.absarc(I,-D,C,-Math.PI/2,0,!1),N.lineTo(E/2,D),N.absarc(I,D,C,0,Math.PI/2,!1),N.lineTo(-I,P/2),N.absarc(-I,D,C,Math.PI/2,Math.PI,!1),N.lineTo(-E/2,-D),N.absarc(-I,-D,C,Math.PI,Math.PI*1.5,!1);let U=new Ge(N,{depth:R,bevelEnabled:!0,bevelSize:Math.min(.04,R*.3),bevelThickness:Math.min(.04,R*.3),bevelSegments:2,curveSegments:4});U.rotateX(-Math.PI/2),U.translate(T,A-R/2,w),f(b,U)},g=(b,T,A,w,E,R,P,C=12)=>{let N=new ne(E,E,R,C);P==="x"?N.rotateZ(Math.PI/2):P==="z"&&N.rotateX(Math.PI/2),N.translate(T,A,w),f(b,N)},M=(b,T,A,w,E)=>{let R=[],P=[],C=[];for(let j=0;j<T;j++)for(let it=0;it<b;it++){let F=A(it,j);R.push(F[0],F[1],F[2]),P.push(F[3],F[4])}for(let j=0;j+1<T;j++)for(let it=0;it+1<b;it++){let F=j*b+it,z=F+1,wt=F+b,Vt=wt+1;C.push(F,z,Vt,F,Vt,wt)}let N=new Nt;N.setAttribute("position",new at(R,3)),N.setAttribute("uv",new at(P,2)),N.setIndex(C),N.computeVertexNormals();let I=0,D=N.attributes.normal,U=N.attributes.position,k=new L,X=new L;for(let j=0;j<D.count;j++)k.fromBufferAttribute(U,j),X.fromBufferAttribute(D,j),I+=Math.sign(E(k,X));if(I<0){for(let j=0;j<C.length;j+=3){let it=C[j+1];C[j+1]=C[j+2],C[j+2]=it}N.setIndex(C),N.computeVertexNormals()}f(w,N)},y=Dd(s,t),S=gt(l?5920596:9080465,{rough:.6,metal:l?.15:.35}),x=(b,T,A)=>A>0&&t?a+Nd(s,b,T):A*a;{let b=[0];for(let w=1;w<n.length;w++)b.push(b[w-1]+Math.hypot(n[w][0]-n[w-1][0],n[w][1]-n[w-1][1]));let T=n.findIndex(w=>w[1]>=u-.01),A=4;for(let w of[1,-1])for(let[E,R,P]of[[0,T,y],[T,n.length-1,S]])M(A+1,R-E+1,(C,N)=>{let I=n[E+N],D=C/A,U=D<=0?x(I[0],I[1],-1):D>=1?x(I[0],I[1],1):-a+o*D;return[w*I[0],I[1],U,U/r+.5,b[E+N]/i]},P,(C,N)=>N.x*C.x+N.y*(C.y-2))}let _=gt(l?12067613:11843771,{rough:.45,metal:l?.1:.5}),v=Ld(s);for(let b of[-1,1])if(t&&b>0){M(23,n.length,(E,R)=>{let[P,C]=n[R],N=P*(-1+2*E/22);return[N,C,x(N,C,1),N/(2*c)+.5,(C-.95)/2.75]},v,(E,R)=>R.z);let w=gt(2763822,{rough:.6,metal:.4});l?(M(23,2,(E,R)=>{let P=n[0][0]*.92*(-1+2*E/22);return[P,R?1:.42,x(P,1,1)-.06-(1-R)*.05,0,0]},w,(E,R)=>R.z),p(gt(3815478,{rough:.5,metal:.6}),0,.78,a+.55,.28,.2,.5)):(p(w,0,.6,a+.12,2.4,.5,.1,.3),p(gt(3815478,{rough:.5,metal:.6}),0,.82,a+.35,.3,.22,.55));for(let E of[-1,1])p(gt(1118481),E*.55,2.12,x(E*.55,2.12,1)+.02,.03,.5,.02)}else{let A=[...e.map(([N,I])=>[-N,I]),...[...e].reverse().map(([N,I])=>[N,I])];A.push(A[0]);let w=[],E=[],R=0,P=2.2;for(let N=0;N+1<A.length;N++){let I=A[N],D=A[N+1],U=[I,D,[R,P]],k=b>0?[0,1,2]:[0,2,1];for(let X of k){let j=U[X];w.push(j[0],j[1],b*a),E.push(0,0)}}for(let N=0;N<w.length;N+=9){let I=w[N+3]-w[N],D=w[N+4]-w[N+1],U=w[N+6]-w[N],k=w[N+7]-w[N+1];if((I*k-D*U)*b<0)for(let X=0;X<3;X++){let j=w[N+3+X];w[N+3+X]=w[N+6+X],w[N+6+X]=j}}let C=new Nt;C.setAttribute("position",new at(w,3)),C.setAttribute("uv",new at(E,2)),C.computeVertexNormals(),f(_,C),p(gt(1842462,{rough:.9}),0,2,b*(a+.12),1.05,2.05,.24);for(let N=0;N<4;N++)p(gt(2895150,{rough:.8}),0,2,b*(a+.03+N*.055),1.09,2.09,.015)}{let b=e[e.length-1][1];if(l){let T=gt(8224897,{rough:.6,metal:.2}),A=gt(6975089,{rough:.6,metal:.3});for(let w of[-4.4,4.4]){m(T,0,b+.08,w,1.9,.16,3.3,.35);for(let E=-5;E<=5;E++)p(A,0,b+.165,w+E*.26,1.4,.01,.07)}}else{let T=gt(12172736,{rough:.45,metal:.55}),A=gt(4869713,{rough:.6,metal:.4});for(let w of[-4.6,4.6]){m(T,0,b+.14,w,1.9,.28,2.6,.2);for(let E of[-1,1])g(A,E*.45,b+.29,w,.32,.03,"y",16)}}for(let T of[-1,1])p(gt(7238261,{rough:.5,metal:.6}),T*(e[5][0]-.02),u,0,.05,.05,o);if(!l&&!t){let T=gt(3948353,{rough:.5,metal:.6}),A=gt(14078664,{rough:.4}),w=1.2;for(let P of[-1,1])g(A,P*.5,b+.12,w,.08,.22,"y",8);p(T,0,b+.26,w,1.2,.06,.6);let E=(P,C,N,I,D,U,k)=>{let X=new L(P,C,N),j=new L(I,D,U),it=X.distanceTo(j),F=new ne(k,k,it,6);F.applyQuaternion(new ue().setFromUnitVectors(new L(0,1,0),j.clone().sub(X).normalize())),F.translate((P+I)/2,(C+D)/2,(N+U)/2),f(T,F)},R=4.95;E(0,b+.3,w-.3,0,b+.85,w+.9,.05),E(0,b+.85,w+.9,0,R-.05,w-.2,.035),p(T,0,R,w-.2,1.8,.05,.1),p(T,0,R-.06,w-.2,1.4,.04,.3)}}{let b=gt(1513498,{rough:.85}),T=gt(5001041,{rough:.6,metal:.4}),A=gt(2763564,{rough:.7,metal:.3});p(b,0,.94,0,2.5,.1,o-6.4);let w=Xt(s.length*3+(t?1:0));for(let E=-a+4.6;E<a-4.6;){let R=.8+w()*1.8,P=(w()<.5?-1:1)*(.55+w()*.35);p(w()<.5?T:A,P,.68,E+R/2,.7+w()*.4,.45+w()*.15,R),E+=R+.2+w()*.6}l&&p(gt(3948096,{rough:.6,metal:.3}),0,.9,0,e[0][0]*2-.04,.16,o-5.6)}{let b=gt(2960169,{rough:.6,metal:.5}),T=gt(3814448,{rough:.4,metal:.7}),A=gt(10131606,{rough:.25,metal:.9}),w=gt(4867908,{rough:.5,metal:.5}),E=l?.7175:.5335;for(let R of[-a+2.6,a-2.6]){for(let P of[-1,1]){p(b,P*(E+.3),.62,R,.14,.22,2.5);for(let C of[-1.05,1.05])p(b,P*(E+.3),.46,R+C,.2,.24,.36),g(w,P*(E+.3),.66,R+C,.09,.22,"y",8),g(T,P*(E+.02),.43,R+C,.43,.1,"x",18),g(A,P*E,.43,R+C,.43,.04,"x",18);l&&(p(b,P*1.25,.45,R,.5,.08,.35),p(gt(5920336,{rough:.5,metal:.6}),P*1.45,.22,R,.3,.05,.4))}for(let P of[-1.05,1.05])g(b,0,.43,R+P,.08,2*E,"x",8);p(b,0,.78,R,2,.16,.5)}}for(let[b,T]of d){let A=yn(T.map(w=>{let E=w.clone();for(let R of Object.keys(E.attributes))R!=="position"&&R!=="normal"&&R!=="uv"&&E.deleteAttribute(R);return E}),!1);A&&h.add(new Dt(A,b))}return h.traverse(b=>{b instanceof Dt&&(b.castShadow=!0,b.receiveShadow=!0)}),{name:s+(t?"_cab":""),kind:s,cab:t,len:r,group:h}}function is(s,t,e,n,i,r,o){let a=n*n/(2*i),l=n/i;return u=>{let c=u-r;if(c<-l){let m=t-a+(c+l)*n;return m<s?null:m}if(c<0){let m=c+l;return t-a+n*m-.5*i*m*m}if(c<o)return t;let h=c-o,d=22,f=d/i,p=h<f?t+.5*i*h*h:t+.5*i*f*f+d*(h-f);return p>e?null:p}}function Xl(s){let e=(_,v)=>{let b=0,T=_.len;for(let A=0;A<40;A++){let w=(b+T)/2;_.at(w).x<v?b=w:T=w}return(b+T)/2},n=(_,v)=>{let b=0,T=_.len;for(let A=0;A<40;A++){let w=(b+T)/2;_.at(w).x>v?b=w:T=w}return(b+T)/2},i=s.maruA.reversed(),r=s.maruB,o=n(i,ii),a=n(i,ri),l=e(r,ii),u=e(r,ri),c=e(r,51)+108+5*.5,h=_=>{let v=c+11*_;return v<l-30||v>u+150?null:v},d=_=>{let v=_-78,b=a-20+(v>0?8*v+.12*v*v:8*v);return b<a-150||b>o+150?null:b},f=s.chuoN,p=s.chuoS.reversed(),m=s.sobuA,g=s.sobuB.reversed(),M=_=>v=>_e(_.at(v).x),y=_=>v=>ni(_.at(v).x),S=[{kind:"maru",path:i,y:()=>bt,cars:6,len:18,gap:.5,visible:_=>_>a-16&&_<o+16,head:d},{kind:"maru",path:r,y:()=>bt,cars:6,len:18,gap:.5,visible:_=>_>l-16&&_<u+16,head:h},{kind:"chuo",path:f,y:M(f),cars:10,len:20,gap:.5,head:is(e(f,-420),e(f,64),e(f,1200),16,1,-55,35)},{kind:"chuo",path:p,y:M(p),cars:10,len:20,gap:.5,head:is(n(p,900),n(p,-128),n(p,-700),16,1,55,35)},{kind:"sobu",path:m,y:y(m),cars:10,len:20,gap:.5,head:is(e(m,-420),e(m,62),e(m,1500),16,.9,-62,35)},{kind:"sobu",path:g,y:y(g),cars:10,len:20,gap:.5,head:is(n(g,1100),n(g,-128),n(g,-700),15,.9,100,30)}],x=[...S];for(let _ of S)if(_.kind!=="maru"){let v=_.head;x.push({..._,head:b=>v(b-150/2)})}return{runs:x,period:150}}function ql(s,t){let e=[];for(let n of s.runs){let i=(t%s.period+s.period)%s.period;for(let r of[i-s.period,i,i+s.period]){let o=n.head(r);if(o!==null)for(let a=0;a<n.cars;a++){let l=o-a*(n.len+n.gap)-1.6,u=l-n.len+3.2;if(u<-50||l>n.path.len+50||n.visible&&!n.visible((l+u)/2))continue;let c=n.path.at(l),h=n.path.at(u),d=n.y(l),f=n.y(u),p=new L((c.x+h.x)/2,(d+f)/2,(c.z+h.z)/2),m=new L(c.x-h.x,d-f,c.z-h.z).normalize(),g=new L().crossVectors(m,new L(0,1,0)).normalize(),M=new L().crossVectors(g,m),y=new Ot().makeBasis(g.multiplyScalar(-1),M,m).setPosition(p),S=a===0||a===n.cars-1;a===n.cars-1&&y.multiply(new Ot().makeRotationY(Math.PI)),e.push({kind:n.kind,cab:S,front:a===0,m:y})}}}return e}function Ud(s){return(t,e,n)=>{if(t>-160&&t<300){let i=s.riverS.project(t,e);if(i.lat<0&&i.dist<80){let r=s.chuoS.project(t,e);if(r.lat>-4&&r.dist<60)return _e(t)-.6}}if(t>-20&&t<82){let i=s.sotobori.project(t,e),r=s.maruA.project(t,e),o=s.maruB.project(t,e),a=r.lat>-8.5&&o.lat<8.5&&r.dist<30;if(i.dist<10&&i.lat>=-le-1&&i.lat<le+2.5&&a&&t>8)return Math.min(n,bt-.5);if(i.dist<10&&i.lat>=-le+1.5&&i.lat<le+1)return s.sbY(t,e);let l=s.riverN.project(t,e);if(t>8&&i.lat<-le+1.5&&l.lat>0&&l.dist<40&&r.lat>-11&&o.lat<9&&r.dist<30)return Math.min(n,bt-.5,4.6+Math.max(0,l.lat-.8)*.6)}return n}}function Fd(s,t,e){let n=s.roads.filter(a=>es[a.k]&&!a.bridge).map(a=>({w:es[a.k],g:a.g})),i=(a,l,u)=>{let c=1e9;for(let h=1;h<u.length;h++){let d=u[h-1][0],f=u[h-1][1],p=u[h][0]-d,m=u[h][1]-f,g=p*p+m*m||1,M=Math.max(0,Math.min(1,((a-d)*p+(l-f)*m)/g));c=Math.min(c,Math.hypot(a-d-p*M,l-f-m*M))}return c},r=(a,l,u)=>{let c=!1;for(let h=0,d=u.length-1;h<u.length;d=h++){let[f,p]=u[h],[m,g]=u[d];p>l!=g>l&&a<(m-f)*(l-p)/(g-p)+f&&(c=!c)}return c},o=e.filter(a=>Math.hypot(a.g[0][0],a.g[0][1])<900);return(a,l,u)=>{for(let d of n)if(i(a,l,d.g)<d.w/2+u)return!1;for(let d of s.rails)if(i(a,l,d.g)<3+u)return!1;let c=t.riverN.project(a,l),h=t.riverS.project(a,l);if(c.dist<60&&h.dist<60&&c.lat<u&&h.lat>-u)return!1;for(let d of o)if(Math.abs(d.g[0][0]-a)<150&&Math.abs(d.g[0][1]-l)<150&&r(a,l,d.g))return!1;return!0}}function Od(s,t){let e=s.sotobori,n=2,i=Math.ceil(e.len/n)+1,r=[];for(let h=0;h<i;h++){let d=e.at(h*n);r.push(t.raw(d.x,d.z))}let o=12,a=r.map((h,d)=>{let f=0,p=0;for(let m=-o;m<=o;m++){let g=r[Math.min(i-1,Math.max(0,d+m))],M=1-Math.abs(m)/(o+1);f+=g*M,p+=M}return f/p}),l=bt+4.6,u=0;for(let h=0;h<i;h++){let d=e.at(h*n).x;d>14&&d<42&&(u=Math.max(u,l-a[h]))}let c=a.map((h,d)=>{let f=e.at(d*n).x,p=f<14?14-f:f>42?f-42:0,m=Math.max(0,1-p/30);return h+u*m*m*(3-2*m)});return(h,d)=>{let f=Math.max(0,Math.min(e.len,e.project(h,d).s))/n,p=Math.min(i-2,Math.floor(f)),m=f-p;return c[p]*(1-m)+c[p+1]*m}}async function Yl(s,t=()=>{},e={}){ol("summer");let[n,i,r,o,a,l]=await Promise.all([s.bin("dem_near.bin"),s.bin("dem_far.bin"),s.json("osm.json"),s.json("plateau.json"),s.image("photo_near.jpg"),s.image("photo_far.jpg")]);await al(s.texture,e.normals),Xr.length=0,wo.length=0,Ao(!0),await t("data");let u=new Zr(Co(n),Co(i)),c=_l(r);u.flatten((x,_)=>{if(x<-250||x>800)return!1;let v=c.riverN.project(x,_),b=c.riverS.project(x,_);return v.dist<28&&v.lat<26||b.dist<28&&b.lat>-26||v.lat<0&&b.lat>0&&v.dist<200});let h=Ml(c,u);c.sbY=Od(c,u),u.override=Ud(c);let d=Sl(c);u.hole=(x,_)=>d(x,_)||x>Gt.x0+.5&&x<Gt.x1-.5&&_>Gt.z0-12&&_<Gt.z1+2&&u.raw(x,_)<17;let f=new jt;f.add(xl(u,Po(a,640,u),Po(l,5e3,u),e.detail??1)),await t("ground"),f.add(wl(c,h)),f.add(Rl(c,(x,_)=>u.height(x,_))),f.add(Ul()),await t("rail");let p=(x,_)=>Math.hypot(x,_)<450||x>0&&Math.abs(Math.atan2(_,x)-.35)<.75,m=(x,_)=>{if(d(x,_))return!0;if(x>-170&&x<300){let v=c.riverS.project(x,_),b=c.chuoS.project(x,_);if(v.lat<.5&&b.lat>-2.5&&b.dist<70)return!0}return!1},g=o.buildings.map((x,_)=>({id:-1-_,key:x.id,g:x.g,h:x.h,lv:null,mh:null,ml:null,part:!1,k:"yes"})),M=(x,_)=>{if(x<40||x>330)return null;let v=c.riverN.project(x,_);if(!(v.lat>0&&v.lat<22&&v.dist<40))return null;let b=c.riverN.dir(v.s,4),T=c.riverN.at(v.s),A=b.dz,w=-b.dx;return(x-T.x)*A+(_-T.z)*w<0&&(A=-A,w=-w),{tx:b.dx,tz:b.dz,nx:A,nz:w}};f.add(Ll(g,u,m,{radius:2600,keep:p,riverside:M})),f.add(Fl(c,u,Fd(r,c,g))),f.add(Ol(r,c,u,(x,_)=>u.hole(x,_))),Ao(!1),await t("town");let y=Xl(c),S=[];for(let x of["chuo","sobu","maru"])for(let _ of[!1,!0])S.push(Wl(x,_));return{world:f,ground:u,lines:c,models:S,timetable:y,walkways:[...Xr],obstacles:[...wo]}}function $l(){let s=yl,t=Math.cos(s.yaw),e=Math.sin(s.yaw);return{spawn:[s.x,s.z,Math.atan2(-t,-e),s.pitch],view:[1,0,s.y,s.fov],region:[-130,-170,660,380,Zt]}}function Zl(s,t){let e=new Float32Array(t.length*13);return t.forEach((n,i)=>{let r=s.findIndex(a=>a.kind===n.kind&&a.cab===n.cab),o=n.m.elements;e[i*13]=r;for(let a=0;a<3;a++)for(let l=0;l<4;l++)e[i*13+1+a*4+l]=o[l*4+a]}),e}var Bd=Number(globalThis.process?.env?.MAX_TEX??2048);function Jl(s,t){let e=document.createElement("canvas");return e.width=s,e.height=t,e}function Kl(s){let t=s.image;if(!t)return null;let e=t.width,n=t.height;if(!e||!n)return null;if(!t.getContext&&!t.data){let i=Jl(e,n);return i.getContext("2d").drawImage(t,0,0),Kl(Object.assign(Object.create(s),{image:i}))}if(t.getContext){let i=1,r=Math.max(Bd,s.userData?.maxTex??0);for(;Math.max(e*i,n*i)>r;)i/=2;let o=Math.max(1,Math.round(e*i)),a=Math.max(1,Math.round(n*i)),l=t;if(i<1){l=Jl(o,a);let c=l.getContext("2d");c.imageSmoothingQuality="high",c.drawImage(t,0,0,o,a)}let u=l.getContext("2d").getImageData(0,0,o,a).data;return{w:o,h:a,data:new Uint8Array(u.buffer,u.byteOffset,u.byteLength)}}if(t.data){let i=t.data,r=e*n,o=i.length/r,a=new Uint8Array(r*4),l=i instanceof Uint8Array||i instanceof Uint8ClampedArray?1:255;for(let c=0;c<r;c++)for(let h=0;h<4;h++){let d=h<o?i[c*o+h]*l:h===3?255:o===1?i[c*o]*l:0;a[c*4+h]=Math.max(0,Math.min(255,Math.round(d)))}let u=new Uint8Array(r*4);for(let c=0;c<n;c++)u.set(a.subarray((n-1-c)*e*4,(n-c)*e*4),c*e*4);return{w:e,h:n,data:u}}return console.warn("unreadable texture",s.name),null}async function jl(s,t,e,n){let i=new Map,r=new Map,o=[],a=Object.keys(s);e.begin(a);let l=0,u=0;function c(S){if(!S)return-1;if(i.has(S))return i.get(S);let x=Kl(S);if(!x)return i.set(S,-1),-1;let _=S.image,v=(S.wrapS===be?1:0)|(S.wrapT===be?2:0)|(S.colorSpace===Wt?4:0)|(_.getContext?S.flipY?8:0:8);return e.texture(x.w,x.h,v,S.name||S.userData.surface||"",x.data),i.set(S,l),l++}function h(S){if(r.has(S))return r.get(S);let x=S,_=x.color??new Mt(1,1,1),v=x.emissive?x.emissive.clone().multiplyScalar(x.emissiveIntensity??1):new Mt(0,0,0),b=new Int32Array([c(x.map),c(x.emissiveMap),c(x.alphaMap)]),T=new Float32Array([_.r,_.g,_.b,v.r,v.g,v.b,x.roughness??1,x.metalness??0,x.opacity??1,x.alphaTest??0]),A=(x.transparent?1:0)|(x.side===we?2:0)|(x.side===Gr?4:0)|(x.vertexColors?8:0)|(S instanceof An?16:0)|(x.depthWrite===!1?32:0)|(x.blending===io?64:0);return e.material(T,b,A,JSON.stringify({type:S.type,name:S.name,...S.userData})),r.set(S,u),u++}let d=new Set;a.forEach((S,x)=>{let _=s[S];_.updateMatrixWorld(!0),_.traverseVisible(v=>{if(!(v instanceof Dt)||v instanceof bi)return;if(Array.isArray(v.material)){d.add("multi-material "+v.name);return}!(v.material instanceof te)&&!(v.material instanceof An)&&d.add(v.material.type+" "+(v.material.name||v.name));let b=v instanceof $n?v.count:1;for(let T=0;T<b;T++)o.push({era:x,mesh:v,instance:v instanceof $n?T:-1})})});for(let S of d)console.warn("material kept as plain colour:",S);let f=new Ot,p=new Ot,m=new Et,g=new L,M=new Mt,y=0;if(globalThis.process?.env?.GEOSTATS){let S=new Map;for(let{mesh:x}of o){let _=x.geometry,v=_.attributes.position;if(!v)continue;let b=x.material,T=b.name||(b.vertexColors?"vc ":"")+(b.map?.name||b.map?.image?.width||"")+" #"+(b.color?.getHexString?.()??"")+(b.userData?.organic?" org":"")+(b.alphaTest?" cut":"");_.computeBoundingSphere();let A=_.boundingSphere.center.clone().applyMatrix4(x.matrixWorld),w=Math.hypot(A.x-10,A.z+8),E=w<150?0:w<300?1:w<600?2:3,R=S.get(T);R||(R=[0,0,0,0],S.set(T,R)),R[E]+=v.count}for(let[x,_]of[...S].sort((v,b)=>b[1].reduce((T,A)=>T+A)-v[1].reduce((T,A)=>T+A)).slice(0,30))console.log("geo",x.padEnd(28),_.map(v=>(v/1e3).toFixed(0)+"k").join(" "))}for(let{era:S,mesh:x,instance:_}of o){let v=x.geometry,b=v.attributes.position;if(!b)continue;v.attributes.normal||v.computeVertexNormals();let T=v.attributes.normal,A=v.attributes.uv,w=v.attributes.color,E=v.attributes.emissiveGain;f.copy(x.matrixWorld);let R=null;if(_>=0){let F=x;F.getMatrixAt(_,p),f.multiply(p),F.instanceColor&&(F.getColorAt(_,M),R=M)}m.getNormalMatrix(f);let P=b.count,C=v.index,N=C?C.count:P,I=h(x.material),D=new Float32Array(P*3),U=new Float32Array(P*3);for(let F=0;F<P;F++)g.fromBufferAttribute(b,F).applyMatrix4(f).toArray(D,F*3),g.fromBufferAttribute(T,F).applyNormalMatrix(m).toArray(U,F*3);let k=null,X=null,j=null;if(A){k=new Float32Array(P*2);for(let F=0;F<P;F++)k[F*2]=A.getX(F),k[F*2+1]=A.getY(F)}if(w||R){X=new Float32Array(P*3);for(let F=0;F<P;F++)X[F*3]=w?w.getX(F):1,X[F*3+1]=w?w.getY(F):1,X[F*3+2]=w?w.getZ(F):1,R&&(X[F*3]*=R.r,X[F*3+1]*=R.g,X[F*3+2]*=R.b)}if(E){j=new Float32Array(P);for(let F=0;F<P;F++)j[F]=E.getX(F)}let it=new Uint32Array(N);for(let F=0;F<N;F++)it[F]=C?C.getX(F):F;if(f.determinant()<0)for(let F=0;F<N;F+=3){let z=it[F+1];it[F+1]=it[F+2],it[F+2]=z}await e.mesh({era:S,material:I,pos:D,nrm:U,uv:k,col:X,gain:j,idx:it}),n&&await n(++y,o.length)}for(let S of t.obstacles)e.obstacle(S);for(let S of t.walkways)e.walkway(S);e.layout(t.layout.spawn,t.layout.view,t.layout.region)}var Fi={path:""};async function Ql(s){let t=await fetch(Fi.path+"textures/"+s+".jpg");if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC textures/"+s+".jpg");let e=await createImageBitmap(await t.blob()),n=document.createElement("canvas");n.width=e.width,n.height=e.height,n.getContext("2d",{willReadFrequently:!0}).drawImage(e,0,0);let i=new je(n);return i.name=s,i.colorSpace=s.endsWith("_nor")?Ii:Wt,i.anisotropy=8,i.wrapS=i.wrapT=be,i.needsUpdate=!0,i}var tc={bin:async s=>{let t=await fetch(Fi.path+"data/"+s);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+s);return t.arrayBuffer()},json:async s=>{let t=await fetch(Fi.path+"data/"+s);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+s);return t.json()},image:async s=>{let t=await fetch(Fi.path+"data/"+s);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+s);let e=await createImageBitmap(await t.blob()),n=document.createElement("canvas");return n.width=e.width,n.height=e.height,n.getContext("2d",{willReadFrequently:!0}).drawImage(e,0,0),n},texture:Ql};var Ho=null;function sc(){return Ho.wasmMemory?.buffer??Ho.HEAPU8.buffer}var rs=null,ss=null;function zi(){let s=sc();return(!rs||rs.buffer!==s)&&(rs=new Uint8Array(s)),rs}function ec(){let s=sc();return(!ss||ss.buffer!==s)&&(ss=new Float32Array(s)),ss}var We=s=>document.getElementById(s),Wo=document.getElementById("stage");function nc(){let s=document,t=Wo;s.fullscreenElement||s.webkitFullscreenElement?(s.exitFullscreen||s.webkitExitFullscreen).call(s):(t.requestFullscreen||t.webkitRequestFullscreen).call(t)}var vn=new URLSearchParams(location.search),os=["overcast","clear"],Nn=os.includes(vn.get("sky")??"")?vn.get("sky"):"clear",ki=Nn==="clear"?"clear":"day",ic=[ki],zd={day:"\u66C7\u308A\u306E\u5348\u5F8C",clear:"\u6674\u308C\u305F\u5348\u5F8C"},oc={day:["data/sky_overcast.bin",.5],clear:["data/sky_clear.bin",.5]},kd=ki,ac=We("status"),Gd=We("bar");function In(s,t){Gd.style.width=Math.round(s)+"%",t&&(ac.textContent=t)}var Oi=()=>new Promise(s=>setTimeout(s,0));async function Vo(s){let t=await fetch(s);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+s);return new Uint8Array(await t.arrayBuffer())}var Xo=class{constructor(t,e){this.M=t;this.skies=e}put(t){if(!t)return 0;let e=new Uint8Array(t.buffer,t.byteOffset,t.byteLength),n=this.M._malloc(Math.max(4,e.length));return zi().set(e,n),n}begin(t){this.M.ccall("tp_begin",null,["string"],[t.join(",")]),t.forEach((e,n)=>{let i=oc[e];if(!i)return;let r=this.put(this.skies[e]);this.M._tp_sky(n,r,this.skies[e].length,i[1]),this.M._free(r)})}texture(t,e,n,i,r){let o=this.put(r);this.M.ccall("tp_texture","number",["number","number","number","string","number"],[t,e,n,i,o]),this.M._free(o)}material(t,e,n,i){let r=this.put(t),o=this.put(e);this.M.ccall("tp_material","number",["number","number","number","string"],[r,o,n,i]),this.M._free(r),this.M._free(o)}mesh(t){let e=[t.pos,t.nrm,t.uv,t.col,t.gain,t.idx].map(n=>this.put(n));this.M._tp_mesh(t.era,t.material,t.pos.length/3,t.idx.length,...e);for(let n of e)n&&this.M._free(n)}obstacle(t){this.M._tp_obstacle(t.x,t.z,t.w,t.d,t.y0,t.y1)}walkway(t){this.M._tp_walkway(t.x0,t.z0,t.x1,t.z1,t.y0,t.y1,t.axis)}layout(t,e,n){this.M._tp_layout(t[0],t[1],t[2],t[3],e[0],e[1],e[2],e[3]),this.M._tp_region(n[0],n[1],n[2],n[3],n[4])}};async function Vd(){In(1,"WASM \u3092\u8AAD\u307F\u8FBC\u307F\u4E2D");let[s,...t]=await Promise.all([createKanda(),...ic.map(f=>Vo(oc[f][0]))]);Ho=s,s._tp_threads(KANDA_THREADS),In(5,"\u5730\u5F62\u3068\u753A\u3092\u7D44\u307F\u7ACB\u3066\u4E2D"),await Oi();let e=["data","ground","rail","town"],n={data:"\u30C7\u30FC\u30BF",ground:"\u5730\u5F62",rail:"\u795E\u7530\u5DDD\u3068\u7DDA\u8DEF",town:"\u753A\u3068\u6728"},{world:i,models:r,timetable:o,walkways:a,obstacles:l}=await Yl(tc,async f=>{let p=e.indexOf(f);In(5+(p+1)*9,"\u7D44\u307F\u7ACB\u3066\u4E2D: "+(n[f]??f)),await Oi()}),u={[ki]:i};for(let f of r)u["car:"+f.name]=f.group;as={models:r,timetable:o},In(42,"WASM \u306B\u6E21\u3057\u3066\u3044\u307E\u3059"),await Oi();let c={};ic.forEach((f,p)=>c[f]=t[p]);let h=new Xo(s,c),d=performance.now();await jl(u,{obstacles:l,walkways:a,layout:$l()},h,async(f,p)=>{performance.now()-d>60&&(In(42+40*f/p),d=performance.now(),await Oi())});try{let[f,p,m]=await Promise.all([fetch(`data/clouds_${Nn}.json`).then(T=>T.json()),fetch(`data/clouds_${Nn}.webp`).then(T=>T.blob()).then(T=>createImageBitmap(T)),Vo(`data/clouds_${Nn}_clear.bin`)]),g=f.w,M=f.h,y=document.createElement("canvas");y.width=g,y.height=2*M;let S=y.getContext("2d",{willReadFrequently:!0});S.drawImage(p,0,0);let x=S.getImageData(0,0,g,2*M).data,_=new Uint8Array(g*M*4);for(let T=0;T<g*M;T++){let A=T*4;_[A]=x[A],_[A+1]=x[A+1],_[A+2]=x[A+2],_[A+3]=x[(g*M+T)*4]}let v=s._malloc(_.length),b=s._malloc(m.length);zi().set(_,v),zi().set(m,b),s.ccall("tp_clouds","number",["string","number","number","number","number","number","number","number","number"],[ki,v,g,M,f.e0,f.e1,f.scale,b,m.length]),s._free(v),s._free(b)}catch(f){console.warn("no clouds",f)}try{let f=await Vo(`data/gi_${Nn}.bin`),p=s._malloc(f.length);zi().set(f,p),s._tp_gi(p,f.length),s._free(p)}catch(f){console.warn("no gi.bin",f)}In(85,"\u5149\u3068\u5F71\u3092\u8A08\u7B97\u4E2D\uFF08\u7A7A\u306E\u898B\u3048\u5177\u5408\u3068\u3001\u4E8B\u524D\u8A08\u7B97\u3057\u305F\u9593\u63A5\u5149\uFF09"),await Oi(),s.ccall("tp_finish",null,["string"],[kd]),In(100,""),Hd(s)}var as=null,Bi={KeyW:0,KeyA:1,KeyS:2,KeyD:3,ShiftLeft:4,ShiftRight:4,KeyC:5,ArrowLeft:6,ArrowRight:7,ArrowUp:8,ArrowDown:9,KeyQ:10,KeyE:11};function rc(){let s=new URLSearchParams(location.search),t=os[(os.indexOf(Nn)+1)%os.length];t==="clear"?s.delete("sky"):s.set("sky",t),location.search=s.toString()}function Hd(s){let t=We("view"),e=t.getContext("2d"),n=document.createElement("canvas"),i=!!(n.getContext("webgl2")||n.getContext("webgl")),r=!1;navigator.gpu?.requestAdapter().then(I=>{r=!!I},()=>{});let o=We("engine"),a=0;document.body.classList.add("ready");let l=We("info"),u=[.25,.33,.4,.5,.6,.75,1],c=Number(vn.get("scale")??0)||.5,h=0,d=!vn.get("scale"),f=(()=>{try{return localStorage.getItem("kanda_quality")}catch{return null}})(),p=vn.has("quality")?vn.get("quality")!=="0":f!=="0",m=()=>Math.min(2,window.devicePixelRatio||1),g=-1e9,M=.5,y=new Set;function S(I){p=I,c=I?m():M,h=performance.now();try{localStorage.setItem("kanda_quality",I?"1":"0")}catch{}We("quality").textContent=I?"\u901F\u5EA6\u512A\u5148\u306B\u3059\u308B (G)":"\u753B\u8CEA\u512A\u5148\u306B\u3059\u308B (G)"}S(p),We("quality").addEventListener("click",I=>{I.stopPropagation(),S(!p)}),We("season").textContent=Nn==="overcast"?"\u6674\u308C\u306B\u3059\u308B (Y)":"\u66C7\u308A\u306B\u3059\u308B (Y)",We("season").addEventListener("click",I=>{I.stopPropagation(),rc()});let x=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","KeyQ","KeyE"]);window.addEventListener("keydown",I=>{x.has(I.code)&&!I.metaKey&&!I.ctrlKey&&!I.altKey&&y.add(I.code)}),window.addEventListener("keyup",I=>y.delete(I.code)),window.addEventListener("blur",()=>y.clear()),window.addEventListener("mousemove",()=>{document.pointerLockElement===t&&(g=performance.now())}),window.addEventListener("pointermove",I=>{I.pointerType!=="mouse"&&(g=performance.now())});let _=vn.get("perf")==="1";l.hidden=!_;let v=()=>{document.body.classList.remove("help"),t.requestPointerLock?.()};t.addEventListener("click",v),We("help").addEventListener("click",v),window.addEventListener("mousemove",I=>{document.pointerLockElement===t&&s._tp_look(I.movementX,I.movementY)}),window.addEventListener("keydown",I=>{if(!(I.metaKey||I.ctrlKey||I.altKey)){if(I.code in Bi){I.preventDefault(),s._tp_key(Bi[I.code],1);return}I.repeat||(I.code==="KeyT"?E=0:I.code==="KeyR"?s._tp_restart():I.code==="KeyH"?document.body.classList.toggle("help"):I.code==="KeyF"?nc():I.code==="KeyP"?(_=!_,l.hidden=!_):I.code==="KeyG"?S(!p):I.code==="KeyY"?rc():I.code==="Escape"&&document.body.classList.add("help"))}}),window.addEventListener("keyup",I=>{I.code in Bi&&s._tp_key(Bi[I.code],0)}),window.addEventListener("blur",()=>{for(let I of Object.values(Bi))s._tp_key(I,0)}),We("full").addEventListener("click",I=>{I.stopPropagation(),nc()});let b=new Map;t.addEventListener("pointerdown",I=>{I.pointerType!=="mouse"&&(b.set(I.pointerId,{x:I.clientX,y:I.clientY}),document.body.classList.remove("help"),b.size>=2&&s._tp_key(0,1))}),t.addEventListener("pointermove",I=>{let D=b.get(I.pointerId);D&&(s._tp_look((I.clientX-D.x)*1.6,(I.clientY-D.y)*1.6),D.x=I.clientX,D.y=I.clientY)});let T=I=>{b.delete(I.pointerId),b.size<2&&s._tp_key(0,0)};t.addEventListener("pointerup",T),t.addEventListener("pointercancel",T);let A=performance.now(),w=40,E=Number(vn.get("tt")??-30),R=0,P=0,C=null;function N(I){let D=Math.min(.072,(I-A)/1e3);A=I,y.size&&(g=I),p&&(c=I-g<400?M:m());let U=Math.max(1,Math.round(Wo.clientWidth*c)),k=Math.max(1,Math.round(Wo.clientHeight*c));(t.width!==U||t.height!==k)&&(t.width=U,t.height=k);let X=performance.now();if(E+=D,as){let wt=Zl(as.models,ql(as.timetable,E));wt.byteLength>P&&(R&&s._free(R),P=wt.byteLength+1024,R=s._malloc(P)),ec().set(wt,R>>2),s._tp_cars(R,wt.length/13)}let j=s._tp_frame(D,U,k);(!C||C.width!==U||C.height!==k)&&(C=new ImageData(U,k)),C.data.set(zi().subarray(j,j+U*k*4)),e.putImageData(C,0,0);let it=performance.now()-X;if(w=w*.9+it*.1,d&&!p&&I-h>1500){let wt=u.indexOf(c);w>42&&wt>0?(c=u[wt-1],h=I):w<20&&wt<u.length-1&&(c=u[wt+1],h=I),M=c}let F=s._tp_info()>>2,z=ec();_&&(l.textContent=`${U}x${k}  ${w.toFixed(1)} ms  ${KANDA_THREADS} threads  ${z[F+1]} clusters  ${z[F+2]} tris  ${(z[F+3]/1e3).toFixed(0)}k px  x ${z[F+4].toFixed(2)} y ${z[F+10].toFixed(2)} z ${z[F+5].toFixed(2)}  scene ${z[F+9].toFixed(2)}M tris`),I-a>500&&(a=I,o.innerHTML=`\u63CF\u753B: <b>WebGL\u30FBWebGPU \u306A\u3057</b> \u2014 CPU\uFF08C++\u2192WASM, ${KANDA_THREADS} \u30B9\u30EC\u30C3\u30C9\uFF09\u3067\u63CF\u3044\u3066 Canvas 2D \u306B\u8EE2\u9001 \xB7 ${p?"\u753B\u8CEA\u512A\u5148":"\u901F\u5EA6\u512A\u5148"} ${U}\xD7${k} ${w.toFixed(0)} ms \xB7 \u3053\u306E\u30D6\u30E9\u30A6\u30B6\u306E WebGL ${i?"\u3042\u308A":"\u306A\u3057"} / WebGPU ${r?"\u3042\u308A":"\u306A\u3057"}\uFF08\u3069\u3061\u3089\u3082\u672A\u4F7F\u7528\uFF09`),We("year").textContent=zd[ki]??"",requestAnimationFrame(N)}requestAnimationFrame(N)}Vd().catch(s=>{console.error(s),ac.textContent="\u30A8\u30E9\u30FC: "+(s?.message??s),document.body.classList.add("failed")});})();
