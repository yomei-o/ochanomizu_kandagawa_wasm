(()=>{var uc=Object.defineProperty;var hc=(s,t,e)=>t in s?uc(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var Qe=(s,t,e)=>hc(s,typeof t!="symbol"?t+"":t,e);var Ra=1;var Ca=3,Di=0,Hr=1,Ee=2;var Pa=1,so=2;var Ia=100;var Na=204,Da=205;var Us=0,Fs=1,Bs=2,gr=3,Os=4,zs=5,ks=6,Gs=7,oo=0,La=1,Ua=2;var ao=1,lo=2,co=3,uo=4,ho=5,fo=6,po=7,Vs="attached",Fa="detached",mo=300;var Ba=302;var Te=1e3,mi=1001,Hs=1002,Ws=1003;var jn=1006;var Oa=1008;var za=1009;var go=1015;var ka=1023;var Ga=1028;var bi=2300,xr=2301,fr=2302,Xs=2303,qs=2400,Ys=2401,$s=2402;var Va=0;var Li="",Jt="srgb",Zs="srgb-linear",Ks="linear",dr="srgb";var pr=7680;var Ha=519;var Wa=35044;var gi=2e3,Js=2001;function fc(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function dc(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function js(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}var jo={},_r=null;function Xa(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ie(...s){s=Xa(s);let t="THREE."+s.shift();if(_r)_r("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Qt(...s){s=Xa(s);let t="THREE."+s.shift();if(_r)_r("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function mr(...s){let t=s.join(" ");t in jo||(jo[t]=!0,ie(...s))}var pc={[Us]:Us,[Bs]:ks,[Os]:Os,[gr]:zs,[Fs]:Fs,[ks]:Bs,[Gs]:Gs,[zs]:gr},gn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var qd=Math.PI/180,mc=180/Math.PI;function Qn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ye[s&255]+ye[s>>8&255]+ye[s>>16&255]+ye[s>>24&255]+"-"+ye[t&255]+ye[t>>8&255]+"-"+ye[t>>16&15|64]+ye[t>>24&255]+"-"+ye[e&63|128]+ye[e>>8&255]+"-"+ye[e>>16&255]+ye[e>>24&255]+ye[n&255]+ye[n>>8&255]+ye[n>>16&255]+ye[n>>24&255]).toLowerCase()}function Bt(s,t,e){return Math.max(t,Math.min(e,s))}function gc(s,t){return(s%t+t)%t}function us(s,t,e){return(1-e)*s+e*t}function xo(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xc(s,t){if(t.constructor===Float32Array)return s;let e=xo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function _c(s,t){if(t.constructor===Float32Array)return s;let e=xo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var vo=class vo{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Bt(this.x,t.x,e.x),this.y=Bt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Bt(this.x,t,e),this.y=Bt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Bt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Bt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};vo.prototype.isVector2=!0;var xt=vo,me=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],u=n[i+1],c=n[i+2],h=n[i+3],d=r[o+0],f=r[o+1],p=r[o+2],g=r[o+3];if(h!==g||l!==d||u!==f||c!==p){let m=l*d+u*f+c*p+h*g;m<0&&(d=-d,f=-f,p=-p,g=-g,m=-m);let b=1-a;if(m<.9995){let _=Math.acos(m),S=Math.sin(_);b=Math.sin(b*_)/S,a=Math.sin(a*_)/S,l=l*b+d*a,u=u*b+f*a,c=c*b+p*a,h=h*b+g*a}else{l=l*b+d*a,u=u*b+f*a,c=c*b+p*a,h=h*b+g*a;let _=1/Math.sqrt(l*l+u*u+c*c+h*h);l*=_,u*=_,c*=_,h*=_}}t[e]=l,t[e+1]=u,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],u=n[i+2],c=n[i+3],h=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+c*h+l*f-u*d,t[e+1]=l*p+c*d+u*h-a*f,t[e+2]=u*p+c*f+a*d-l*h,t[e+3]=c*p-a*h-l*d-u*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,u=a(n/2),c=a(i/2),h=a(r/2),d=l(n/2),f=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=d*c*h+u*f*p,this._y=u*f*h-d*c*p,this._z=u*c*p+d*f*h,this._w=u*c*h-d*f*p;break;case"YXZ":this._x=d*c*h+u*f*p,this._y=u*f*h-d*c*p,this._z=u*c*p-d*f*h,this._w=u*c*h+d*f*p;break;case"ZXY":this._x=d*c*h-u*f*p,this._y=u*f*h+d*c*p,this._z=u*c*p+d*f*h,this._w=u*c*h-d*f*p;break;case"ZYX":this._x=d*c*h-u*f*p,this._y=u*f*h+d*c*p,this._z=u*c*p-d*f*h,this._w=u*c*h+d*f*p;break;case"YZX":this._x=d*c*h+u*f*p,this._y=u*f*h+d*c*p,this._z=u*c*p-d*f*h,this._w=u*c*h-d*f*p;break;case"XZY":this._x=d*c*h-u*f*p,this._y=u*f*h-d*c*p,this._z=u*c*p+d*f*h,this._w=u*c*h+d*f*p;break;default:ie("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],u=e[2],c=e[6],h=e[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-l)*f,this._y=(r-u)*f,this._z=(o-i)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(c-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+u)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-u)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+c)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-i)/f,this._x=(r+u)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Bt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,u=e._z,c=e._w;return this._x=n*c+o*a+i*u-r*l,this._y=i*c+o*l+r*a-n*u,this._z=r*c+o*u+n*l-i*a,this._w=o*c-n*a-i*l-r*u,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let u=Math.acos(a),c=Math.sin(u);l=Math.sin(l*u)/c,e=Math.sin(e*u)/c,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Mo=class Mo{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Qo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Qo.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,u=2*(o*i-a*n),c=2*(a*e-r*i),h=2*(r*n-o*e);return this.x=e+l*u+o*h-a*c,this.y=n+l*c+a*u-r*h,this.z=i+l*h+r*c-o*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Bt(this.x,t.x,e.x),this.y=Bt(this.y,t.y,e.y),this.z=Bt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Bt(this.x,t,e),this.y=Bt(this.y,t,e),this.z=Bt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Bt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return hs.copy(this).projectOnVector(t),this.sub(hs)}reflect(t){return this.sub(hs.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Bt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Mo.prototype.isVector3=!0;var L=Mo,hs=new L,Qo=new me,So=class So{constructor(t,e,n,i,r,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,u)}set(t,e,n,i,r,o,a,l,u){let c=this.elements;return c[0]=t,c[1]=i,c[2]=a,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],u=n[1],c=n[4],h=n[7],d=n[2],f=n[5],p=n[8],g=i[0],m=i[3],b=i[6],_=i[1],S=i[4],x=i[7],y=i[2],v=i[5],M=i[8];return r[0]=o*g+a*_+l*y,r[3]=o*m+a*S+l*v,r[6]=o*b+a*x+l*M,r[1]=u*g+c*_+h*y,r[4]=u*m+c*S+h*v,r[7]=u*b+c*x+h*M,r[2]=d*g+f*_+p*y,r[5]=d*m+f*S+p*v,r[8]=d*b+f*x+p*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],u=t[7],c=t[8];return e*o*c-e*a*u-n*r*c+n*a*l+i*r*u-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],u=t[7],c=t[8],h=c*o-a*u,d=a*l-c*r,f=u*r-o*l,p=e*h+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return t[0]=h*g,t[1]=(i*u-c*n)*g,t[2]=(a*n-i*o)*g,t[3]=d*g,t[4]=(c*e-i*l)*g,t[5]=(i*r-a*e)*g,t[6]=f*g,t[7]=(n*l-u*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),u=Math.sin(r);return this.set(n*l,n*u,-n*(l*o+u*a)+o+t,-i*u,i*l,-i*(-u*o+l*a)+a+e,0,0,1),this}scale(t,e){return mr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fs.makeScale(t,e)),this}rotate(t){return mr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fs.makeRotation(-t)),this}translate(t,e){return mr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fs.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};So.prototype.isMatrix3=!0;var Rt=So,fs=new Rt,ta=new Rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ea=new Rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yc(){let s={enabled:!0,workingColorSpace:Zs,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===dr&&(i.r=on(i.r),i.g=on(i.g),i.b=on(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===dr&&(i.r=Yn(i.r),i.g=Yn(i.g),i.b=Yn(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Li?Ks:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Zs]:{primaries:t,whitePoint:n,transfer:Ks,toXYZ:ta,fromXYZ:ea,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Jt},outputColorSpaceConfig:{drawingBufferColorSpace:Jt}},[Jt]:{primaries:t,whitePoint:n,transfer:dr,toXYZ:ta,fromXYZ:ea,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Jt}}}),s}var ke=yc();function on(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Yn(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Un,yr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Un===void 0&&(Un=js("canvas")),Un.width=t.width,Un.height=t.height;let i=Un.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Un}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=js("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=on(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(on(e[n]/255)*255):e[n]=on(e[n]);return{data:e,width:t.width,height:t.height}}else return ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},bc=0,br=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bc++}),this.uuid=Qn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(ds(i[o].image)):r.push(ds(i[o]))}else r=ds(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function ds(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?yr.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ie("Texture: Unable to serialize Texture."),{})}var vc=0,ps=new L,je=class s extends gn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=mi,i=mi,r=jn,o=Oa,a=ka,l=za,u=s.DEFAULT_ANISOTROPY,c=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vc++}),this.uuid=Qn(),this.name="",this.source=new br(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ps).x}get height(){return this.source.getSize(ps).y}get depth(){return this.source.getSize(ps).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ie(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ie(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mo)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Te:t.x=t.x-Math.floor(t.x);break;case mi:t.x=t.x<0?0:1;break;case Hs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Te:t.y=t.y-Math.floor(t.y);break;case mi:t.y=t.y<0?0:1;break;case Hs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=mo;je.DEFAULT_ANISOTROPY=1;var To=class To{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,u=l[0],c=l[4],h=l[8],d=l[1],f=l[5],p=l[9],g=l[2],m=l[6],b=l[10];if(Math.abs(c-d)<.01&&Math.abs(h-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(c+d)<.1&&Math.abs(h+g)<.1&&Math.abs(p+m)<.1&&Math.abs(u+f+b-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(u+1)/2,x=(f+1)/2,y=(b+1)/2,v=(c+d)/4,M=(h+g)/4,T=(p+m)/4;return S>x&&S>y?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=v/n,r=M/n):x>y?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=v/i,r=T/i):y<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(y),n=M/r,i=T/r),this.set(n,i,r,e),this}let _=Math.sqrt((m-p)*(m-p)+(h-g)*(h-g)+(d-c)*(d-c));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(h-g)/_,this.z=(d-c)/_,this.w=Math.acos((u+f+b-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Bt(this.x,t.x,e.x),this.y=Bt(this.y,t.y,e.y),this.z=Bt(this.z,t.z,e.z),this.w=Bt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Bt(this.x,t,e),this.y=Bt(this.y,t,e),this.z=Bt(this.z,t,e),this.w=Bt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Bt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};To.prototype.isVector4=!0;var $e=To;var Vr=class Vr{constructor(t,e,n,i,r,o,a,l,u,c,h,d,f,p,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,u,c,h,d,f,p,g,m)}set(t,e,n,i,r,o,a,l,u,c,h,d,f,p,g,m){let b=this.elements;return b[0]=t,b[4]=e,b[8]=n,b[12]=i,b[1]=r,b[5]=o,b[9]=a,b[13]=l,b[2]=u,b[6]=c,b[10]=h,b[14]=d,b[3]=f,b[7]=p,b[11]=g,b[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Vr().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Fn.setFromMatrixColumn(t,0).length(),r=1/Fn.setFromMatrixColumn(t,1).length(),o=1/Fn.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),u=Math.sin(i),c=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=o*c,f=o*h,p=a*c,g=a*h;e[0]=l*c,e[4]=-l*h,e[8]=u,e[1]=f+p*u,e[5]=d-g*u,e[9]=-a*l,e[2]=g-d*u,e[6]=p+f*u,e[10]=o*l}else if(t.order==="YXZ"){let d=l*c,f=l*h,p=u*c,g=u*h;e[0]=d+g*a,e[4]=p*a-f,e[8]=o*u,e[1]=o*h,e[5]=o*c,e[9]=-a,e[2]=f*a-p,e[6]=g+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*c,f=l*h,p=u*c,g=u*h;e[0]=d-g*a,e[4]=-o*h,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*c,e[9]=g-d*a,e[2]=-o*u,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*c,f=o*h,p=a*c,g=a*h;e[0]=l*c,e[4]=p*u-f,e[8]=d*u+g,e[1]=l*h,e[5]=g*u+d,e[9]=f*u-p,e[2]=-u,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*u,p=a*l,g=a*u;e[0]=l*c,e[4]=g-d*h,e[8]=p*h+f,e[1]=h,e[5]=o*c,e[9]=-a*c,e[2]=-u*c,e[6]=f*h+p,e[10]=d-g*h}else if(t.order==="XZY"){let d=o*l,f=o*u,p=a*l,g=a*u;e[0]=l*c,e[4]=-h,e[8]=u*c,e[1]=d*h+g,e[5]=o*c,e[9]=f*h-p,e[2]=p*h-f,e[6]=a*c,e[10]=g*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mc,t,Sc)}lookAt(t,e,n){let i=this.elements;return Ce.subVectors(t,e),Ce.lengthSq()===0&&(Ce.z=1),Ce.normalize(),hn.crossVectors(n,Ce),hn.lengthSq()===0&&(Math.abs(n.z)===1?Ce.x+=1e-4:Ce.z+=1e-4,Ce.normalize(),hn.crossVectors(n,Ce)),hn.normalize(),Xi.crossVectors(Ce,hn),i[0]=hn.x,i[4]=Xi.x,i[8]=Ce.x,i[1]=hn.y,i[5]=Xi.y,i[9]=Ce.y,i[2]=hn.z,i[6]=Xi.z,i[10]=Ce.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],u=n[12],c=n[1],h=n[5],d=n[9],f=n[13],p=n[2],g=n[6],m=n[10],b=n[14],_=n[3],S=n[7],x=n[11],y=n[15],v=i[0],M=i[4],T=i[8],w=i[12],A=i[1],E=i[5],R=i[9],P=i[13],C=i[2],N=i[6],I=i[10],D=i[14],F=i[3],G=i[7],Y=i[11],$=i[15];return r[0]=o*v+a*A+l*C+u*F,r[4]=o*M+a*E+l*N+u*G,r[8]=o*T+a*R+l*I+u*Y,r[12]=o*w+a*P+l*D+u*$,r[1]=c*v+h*A+d*C+f*F,r[5]=c*M+h*E+d*N+f*G,r[9]=c*T+h*R+d*I+f*Y,r[13]=c*w+h*P+d*D+f*$,r[2]=p*v+g*A+m*C+b*F,r[6]=p*M+g*E+m*N+b*G,r[10]=p*T+g*R+m*I+b*Y,r[14]=p*w+g*P+m*D+b*$,r[3]=_*v+S*A+x*C+y*F,r[7]=_*M+S*E+x*N+y*G,r[11]=_*T+S*R+x*I+y*Y,r[15]=_*w+S*P+x*D+y*$,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],u=t[13],c=t[2],h=t[6],d=t[10],f=t[14],p=t[3],g=t[7],m=t[11],b=t[15],_=l*f-u*d,S=a*f-u*h,x=a*d-l*h,y=o*f-u*c,v=o*d-l*c,M=o*h-a*c;return e*(g*_-m*S+b*x)-n*(p*_-m*y+b*v)+i*(p*S-g*y+b*M)-r*(p*x-g*v+m*M)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],l=t[2],u=t[6],c=t[10];return e*(o*c-a*u)-n*(r*c-a*l)+i*(r*u-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],u=t[7],c=t[8],h=t[9],d=t[10],f=t[11],p=t[12],g=t[13],m=t[14],b=t[15],_=e*a-n*o,S=e*l-i*o,x=e*u-r*o,y=n*l-i*a,v=n*u-r*a,M=i*u-r*l,T=c*g-h*p,w=c*m-d*p,A=c*b-f*p,E=h*m-d*g,R=h*b-f*g,P=d*b-f*m,C=_*P-S*R+x*E+y*A-v*w+M*T;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/C;return t[0]=(a*P-l*R+u*E)*N,t[1]=(i*R-n*P-r*E)*N,t[2]=(g*M-m*v+b*y)*N,t[3]=(d*v-h*M-f*y)*N,t[4]=(l*A-o*P-u*w)*N,t[5]=(e*P-i*A+r*w)*N,t[6]=(m*x-p*M-b*S)*N,t[7]=(c*M-d*x+f*S)*N,t[8]=(o*R-a*A+u*T)*N,t[9]=(n*A-e*R-r*T)*N,t[10]=(p*v-g*x+b*_)*N,t[11]=(h*x-c*v-f*_)*N,t[12]=(a*w-o*E-l*T)*N,t[13]=(e*E-n*w+i*T)*N,t[14]=(g*S-p*y-m*_)*N,t[15]=(c*y-h*S+d*_)*N,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,u=r*o,c=r*a;return this.set(u*o+n,u*a-i*l,u*l+i*a,0,u*a+i*l,c*a+n,c*l-i*o,0,u*l-i*a,c*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,u=r+r,c=o+o,h=a+a,d=r*u,f=r*c,p=r*h,g=o*c,m=o*h,b=a*h,_=l*u,S=l*c,x=l*h,y=n.x,v=n.y,M=n.z;return i[0]=(1-(g+b))*y,i[1]=(f+x)*y,i[2]=(p-S)*y,i[3]=0,i[4]=(f-x)*v,i[5]=(1-(d+b))*v,i[6]=(m+_)*v,i[7]=0,i[8]=(p+S)*M,i[9]=(m-_)*M,i[10]=(1-(d+g))*M,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Fn.set(i[0],i[1],i[2]).length(),a=Fn.set(i[4],i[5],i[6]).length(),l=Fn.set(i[8],i[9],i[10]).length();r<0&&(o=-o),Xe.copy(this);let u=1/o,c=1/a,h=1/l;return Xe.elements[0]*=u,Xe.elements[1]*=u,Xe.elements[2]*=u,Xe.elements[4]*=c,Xe.elements[5]*=c,Xe.elements[6]*=c,Xe.elements[8]*=h,Xe.elements[9]*=h,Xe.elements[10]*=h,e.setFromRotationMatrix(Xe),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,r,o,a=gi,l=!1){let u=this.elements,c=2*r/(e-t),h=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i),p,g;if(l)p=r/(o-r),g=o*r/(o-r);else if(a===gi)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Js)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=h,u[9]=f,u[13]=0,u[2]=0,u[6]=0,u[10]=p,u[14]=g,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=gi,l=!1){let u=this.elements,c=2/(e-t),h=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i),p,g;if(l)p=1/(o-r),g=o/(o-r);else if(a===gi)p=-2/(o-r),g=-(o+r)/(o-r);else if(a===Js)p=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=h,u[9]=0,u[13]=f,u[2]=0,u[6]=0,u[10]=p,u[14]=g,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Vr.prototype.isMatrix4=!0;var Xt=Vr,Fn=new L,Xe=new Xt,Mc=new L(0,0,0),Sc=new L(1,1,1),hn=new L,Xi=new L,Ce=new L,na=new Xt,ia=new me,Ze=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],u=i[5],c=i[9],h=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Bt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Bt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Bt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(Bt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Bt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return na.makeRotationFromQuaternion(t),this.setFromRotationMatrix(na,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ia.setFromEuler(this),this.setFromQuaternion(ia,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ze.DEFAULT_ORDER="XYZ";var vr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Tc=0,ra=new L,Bn=new me,tn=new Xt,qi=new L,li=new L,wc=new L,Ac=new me,sa=new L(1,0,0),oa=new L(0,1,0),aa=new L(0,0,1),la={type:"added"},Ec={type:"removed"},On={type:"childadded",child:null},ms={type:"childremoved",child:null},an=class s extends gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tc++}),this.uuid=Qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new L,e=new Ze,n=new me,i=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Xt},normalMatrix:{value:new Rt}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bn.setFromAxisAngle(t,e),this.quaternion.multiply(Bn),this}rotateOnWorldAxis(t,e){return Bn.setFromAxisAngle(t,e),this.quaternion.premultiply(Bn),this}rotateX(t){return this.rotateOnAxis(sa,t)}rotateY(t){return this.rotateOnAxis(oa,t)}rotateZ(t){return this.rotateOnAxis(aa,t)}translateOnAxis(t,e){return ra.copy(t).applyQuaternion(this.quaternion),this.position.add(ra.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(sa,t)}translateY(t){return this.translateOnAxis(oa,t)}translateZ(t){return this.translateOnAxis(aa,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(tn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?qi.copy(t):qi.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),li.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?tn.lookAt(li,qi,this.up):tn.lookAt(qi,li,this.up),this.quaternion.setFromRotationMatrix(tn),i&&(tn.extractRotation(i.matrixWorld),Bn.setFromRotationMatrix(tn),this.quaternion.premultiply(Bn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(la),On.child=t,this.dispatchEvent(On),On.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ec),ms.child=t,this.dispatchEvent(ms),ms.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),tn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),tn.multiply(t.parent.matrixWorld)),t.applyMatrix4(tn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(la),On.child=t,this.dispatchEvent(On),On.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(li,t,wc),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(li,Ac,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){let h=l[u];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),u=o(t.textures),c=o(t.images),h=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),c.length>0&&(n.images=c),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let u in a){let c=a[u];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};an.DEFAULT_UP=new L(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ne=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}};var qa={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fn={h:0,s:0,l:0},Yi={h:0,s:0,l:0};function gs(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var At=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Jt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ke.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ke.workingColorSpace){return this.r=t,this.g=e,this.b=n,ke.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ke.workingColorSpace){if(t=gc(t,1),e=Bt(e,0,1),n=Bt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=gs(o,r,t+1/3),this.g=gs(o,r,t),this.b=gs(o,r,t-1/3)}return ke.colorSpaceToWorking(this,i),this}setStyle(t,e=Jt){function n(r){r!==void 0&&parseFloat(r)<1&&ie("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ie("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ie("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Jt){let n=qa[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ie("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=on(t.r),this.g=on(t.g),this.b=on(t.b),this}copyLinearToSRGB(t){return this.r=Yn(t.r),this.g=Yn(t.g),this.b=Yn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Jt){return ke.workingToColorSpace(be.copy(this),t),Math.round(Bt(be.r*255,0,255))*65536+Math.round(Bt(be.g*255,0,255))*256+Math.round(Bt(be.b*255,0,255))}getHexString(t=Jt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ke.workingColorSpace){ke.workingToColorSpace(be.copy(this),e);let n=be.r,i=be.g,r=be.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,u,c=(a+o)/2;if(a===o)l=0,u=0;else{let h=o-a;switch(u=c<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return t.h=l,t.s=u,t.l=c,t}getRGB(t,e=ke.workingColorSpace){return ke.workingToColorSpace(be.copy(this),e),t.r=be.r,t.g=be.g,t.b=be.b,t}getStyle(t=Jt){ke.workingToColorSpace(be.copy(this),t);let e=be.r,n=be.g,i=be.b;return t!==Jt?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(fn),this.setHSL(fn.h+t,fn.s+e,fn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(fn),t.getHSL(Yi);let n=us(fn.h,Yi.h,e),i=us(fn.s,Yi.s,e),r=us(fn.l,Yi.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},be=new At;At.NAMES=qa;var qe=new L,en=new L,xs=new L,nn=new L,zn=new L,kn=new L,ca=new L,_s=new L,ys=new L,bs=new L,vs=new $e,Ms=new $e,Ss=new $e,mn=class s{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),qe.subVectors(t,e),i.cross(qe);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){qe.subVectors(i,e),en.subVectors(n,e),xs.subVectors(t,e);let o=qe.dot(qe),a=qe.dot(en),l=qe.dot(xs),u=en.dot(en),c=en.dot(xs),h=o*u-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(u*l-a*c)*d,p=(o*c-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,nn)===null?!1:nn.x>=0&&nn.y>=0&&nn.x+nn.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,nn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,nn.x),l.addScaledVector(o,nn.y),l.addScaledVector(a,nn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return vs.setScalar(0),Ms.setScalar(0),Ss.setScalar(0),vs.fromBufferAttribute(t,e),Ms.fromBufferAttribute(t,n),Ss.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(vs,r.x),o.addScaledVector(Ms,r.y),o.addScaledVector(Ss,r.z),o}static isFrontFacing(t,e,n,i){return qe.subVectors(n,e),en.subVectors(t,e),qe.cross(en).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qe.subVectors(this.c,this.b),en.subVectors(this.a,this.b),qe.cross(en).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;zn.subVectors(i,n),kn.subVectors(r,n),_s.subVectors(t,n);let l=zn.dot(_s),u=kn.dot(_s);if(l<=0&&u<=0)return e.copy(n);ys.subVectors(t,i);let c=zn.dot(ys),h=kn.dot(ys);if(c>=0&&h<=c)return e.copy(i);let d=l*h-c*u;if(d<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),e.copy(n).addScaledVector(zn,o);bs.subVectors(t,r);let f=zn.dot(bs),p=kn.dot(bs);if(p>=0&&f<=p)return e.copy(r);let g=f*u-l*p;if(g<=0&&u>=0&&p<=0)return a=u/(u-p),e.copy(n).addScaledVector(kn,a);let m=c*p-f*h;if(m<=0&&h-c>=0&&f-p>=0)return ca.subVectors(r,i),a=(h-c)/(h-c+(f-p)),e.copy(i).addScaledVector(ca,a);let b=1/(m+g+d);return o=g*b,a=d*b,e.copy(n).addScaledVector(zn,o).addScaledVector(kn,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ke=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ye.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ye.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ye.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ye):Ye.fromBufferAttribute(r,o),Ye.applyMatrix4(t.matrixWorld),this.expandByPoint(Ye);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$i.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$i.copy(n.boundingBox)),$i.applyMatrix4(t.matrixWorld),this.union($i)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ye),Ye.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ci),Zi.subVectors(this.max,ci),Gn.subVectors(t.a,ci),Vn.subVectors(t.b,ci),Hn.subVectors(t.c,ci),dn.subVectors(Vn,Gn),pn.subVectors(Hn,Vn),Sn.subVectors(Gn,Hn);let e=[0,-dn.z,dn.y,0,-pn.z,pn.y,0,-Sn.z,Sn.y,dn.z,0,-dn.x,pn.z,0,-pn.x,Sn.z,0,-Sn.x,-dn.y,dn.x,0,-pn.y,pn.x,0,-Sn.y,Sn.x,0];return!Ts(e,Gn,Vn,Hn,Zi)||(e=[1,0,0,0,1,0,0,0,1],!Ts(e,Gn,Vn,Hn,Zi))?!1:(Ki.crossVectors(dn,pn),e=[Ki.x,Ki.y,Ki.z],Ts(e,Gn,Vn,Hn,Zi))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ye).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ye).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(rn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},rn=[new L,new L,new L,new L,new L,new L,new L,new L],Ye=new L,$i=new Ke,Gn=new L,Vn=new L,Hn=new L,dn=new L,pn=new L,Sn=new L,ci=new L,Zi=new L,Ki=new L,Tn=new L;function Ts(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Tn.fromArray(s,r);let a=i.x*Math.abs(Tn.x)+i.y*Math.abs(Tn.y)+i.z*Math.abs(Tn.z),l=t.dot(Tn),u=e.dot(Tn),c=n.dot(Tn);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}var ue=new L,Ji=new xt,Rc=0,ge=class extends gn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rc++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Wa,this.updateRanges=[],this.gpuType=go,this.version=0,this._normalizationScale=t!==void 0?xo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ji.fromBufferAttribute(this,e),Ji.applyMatrix3(t),this.setXY(e,Ji.x,Ji.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyMatrix3(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyMatrix4(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyNormalMatrix(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.transformDirection(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):xc(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):_c(t,this.array)}};var Mr=class extends ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Sr=class extends ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var at=class extends ge{constructor(t,e,n){super(new Float32Array(t),e,n)}},Cc=new Ke,ui=new L,ws=new L,ln=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Cc.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ui.subVectors(t,this.center);let e=ui.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ui,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ws.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ui.copy(t.center).add(ws)),this.expandByPoint(ui.copy(t.center).sub(ws))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Pc=0,ze=new Xt,As=new an,Wn=new L,Pe=new Ke,hi=new Ke,pe=new L,Ut=class s extends gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pc++}),this.uuid=Qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(fc(t)?Sr:Mr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Rt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ze.makeRotationFromQuaternion(t),this.applyMatrix4(ze),this}rotateX(t){return ze.makeRotationX(t),this.applyMatrix4(ze),this}rotateY(t){return ze.makeRotationY(t),this.applyMatrix4(ze),this}rotateZ(t){return ze.makeRotationZ(t),this.applyMatrix4(ze),this}translate(t,e,n){return ze.makeTranslation(t,e,n),this.applyMatrix4(ze),this}scale(t,e,n){return ze.makeScale(t,e,n),this.applyMatrix4(ze),this}lookAt(t){return As.lookAt(t),As.updateMatrix(),this.applyMatrix4(As.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wn).negate(),this.translate(Wn.x,Wn.y,Wn.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new at(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ke);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Pe.setFromBufferAttribute(r),this.morphTargetsRelative?(pe.addVectors(this.boundingBox.min,Pe.min),this.boundingBox.expandByPoint(pe),pe.addVectors(this.boundingBox.max,Pe.max),this.boundingBox.expandByPoint(pe)):(this.boundingBox.expandByPoint(Pe.min),this.boundingBox.expandByPoint(Pe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ln);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(Pe.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];hi.setFromBufferAttribute(a),this.morphTargetsRelative?(pe.addVectors(Pe.min,hi.min),Pe.expandByPoint(pe),pe.addVectors(Pe.max,hi.max),Pe.expandByPoint(pe)):(Pe.expandByPoint(hi.min),Pe.expandByPoint(hi.max))}Pe.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)pe.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(pe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)pe.fromBufferAttribute(a,u),l&&(Wn.fromBufferAttribute(t,u),pe.add(Wn)),i=Math.max(i,n.distanceToSquared(pe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ge(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],u=new Uint8Array(n.count);for(let w=0;w<n.count;w++)a[w]=new L,l[w]=new L;let c=new L,h=new L,d=new L,f=new xt,p=new xt,g=new xt,m=new L,b=new L;function _(w,A,E){u[w]=u[A]=u[E]=1,c.fromBufferAttribute(n,w),h.fromBufferAttribute(n,A),d.fromBufferAttribute(n,E),f.fromBufferAttribute(r,w),p.fromBufferAttribute(r,A),g.fromBufferAttribute(r,E),h.sub(c),d.sub(c),p.sub(f),g.sub(f);let R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(m.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(R),b.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(R),a[w].add(m),a[A].add(m),a[E].add(m),l[w].add(b),l[A].add(b),l[E].add(b))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let w=0,A=S.length;w<A;++w){let E=S[w],R=E.start,P=E.count;for(let C=R,N=R+P;C<N;C+=3)_(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let x=new L,y=new L,v=new L,M=new L;function T(w){v.fromBufferAttribute(i,w),M.copy(v);let A=a[w];x.copy(A),x.sub(v.multiplyScalar(v.dot(A))).normalize(),y.crossVectors(M,A);let R=y.dot(l[w])<0?-1:1;o.setXYZW(w,x.x,x.y,x.z,R)}for(let w=0,A=n.count;w<A;++w)u[w]&&T(w);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new L,r=new L,o=new L,a=new L,l=new L,u=new L,c=new L,h=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),c.subVectors(o,r),h.subVectors(i,r),c.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,g),u.fromBufferAttribute(n,m),a.add(c),l.add(c),u.add(c),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,u.x,u.y,u.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),c.subVectors(o,r),h.subVectors(i,r),c.cross(h),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)pe.fromBufferAttribute(t,e),pe.normalize(),t.setXYZ(e,pe.x,pe.y,pe.z)}toNonIndexed(){function t(a,l){let u=a.array,c=a.itemSize,h=a.normalized,d=new u.constructor(l.length*c),f=0,p=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?f=l[g]*a.data.stride+a.offset:f=l[g]*c;for(let b=0;b<c;b++)d[p++]=u[f++]}return new ge(d,c,h)}if(this.index===null)return ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],u=t(l,n);e.setAttribute(a,u)}let r=this.morphAttributes;for(let a in r){let l=[],u=r[a];for(let c=0,h=u.length;c<h;c++){let d=u[c],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let u=o[a];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(t[u]=l[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let u=n[l];t.data.attributes[l]=u.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],c=[];for(let h=0,d=u.length;h<d;h++){let f=u[h];c.push(f.toJSON(t.data))}c.length>0&&(i[l]=c,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let u in i){let c=i[u];this.setAttribute(u,c.clone(e))}let r=t.morphAttributes;for(let u in r){let c=[],h=r[u];for(let d=0,f=h.length;d<f;d++)c.push(h[d].clone(e));this.morphAttributes[u]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let u=0,c=o.length;u<c;u++){let h=o[u];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Es=new L,Ic=new L,Nc=new Rt,Tr=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Es.subVectors(n,e).cross(Ic.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Es),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Nc.getNormalMatrix(t),i=this.coplanarPoint(Es).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Dc=0,vi=class extends gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dc++}),this.uuid=Qn(),this.name="",this.type="Material",this.blending=Pa,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Na,this.blendDst=Da,this.blendEquation=Ia,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new At(0,0,0),this.blendAlpha=0,this.depthFunc=gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ha,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pr,this.stencilZFail=pr,this.stencilZPass=pr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ie(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ie(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new At().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Tr().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new xt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var sn=new L,Rs=new L,ji=new L,Qi=new L,Mi=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,sn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=sn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(sn.copy(this.origin).addScaledVector(this.direction,e),sn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Rs.copy(t).add(e).multiplyScalar(.5),ji.copy(e).sub(t).normalize(),Qi.copy(this.origin).sub(Rs);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ji),a=Qi.dot(this.direction),l=-Qi.dot(ji),u=Qi.lengthSq(),c=Math.abs(1-o*o),h,d,f,p;if(c>0)if(h=o*l-a,d=o*a-l,p=r*c,h>=0)if(d>=-p)if(d<=p){let g=1/c;h*=g,d*=g,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+u}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+u;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+u;else d<=-p?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+u):d<=p?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+u):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+u);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Rs).addScaledVector(ji,d),f}intersectSphere(t,e){if(t.radius<0)return null;sn.subVectors(t.center,this.origin);let n=sn.dot(this.direction),i=sn.dot(sn)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,u=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;return u>=0?(n=(t.min.x-d.x)*u,i=(t.max.x-d.x)*u):(n=(t.max.x-d.x)*u,i=(t.min.x-d.x)*u),c>=0?(r=(t.min.y-d.y)*c,o=(t.max.y-d.y)*c):(r=(t.max.y-d.y)*c,o=(t.min.y-d.y)*c),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,sn)!==null}intersectTriangle(t,e,n,i,r){let o=this.origin,a=this.direction,l=a.x,u=a.y,c=a.z,h=t.x-o.x,d=t.y-o.y,f=t.z-o.z,p=e.x-o.x,g=e.y-o.y,m=e.z-o.z,b=n.x-o.x,_=n.y-o.y,S=n.z-o.z,x=Math.abs(l),y=Math.abs(u),v=Math.abs(c),M,T,w,A,E,R,P,C,N,I,D,F;if(x>=y&&x>=v?(w=l,R=h,N=p,F=b,l>=0?(M=u,T=c,A=d,E=f,P=g,C=m,I=_,D=S):(M=c,T=u,A=f,E=d,P=m,C=g,I=S,D=_)):y>=v?(w=u,R=d,N=g,F=_,u>=0?(M=c,T=l,A=f,E=h,P=m,C=p,I=S,D=b):(M=l,T=c,A=h,E=f,P=p,C=m,I=b,D=S)):(w=c,R=f,N=m,F=S,c>=0?(M=l,T=u,A=h,E=d,P=p,C=g,I=b,D=_):(M=u,T=l,A=d,E=h,P=g,C=p,I=_,D=b)),w===0)return null;let G=M/w,Y=T/w,$=1/w,tt=A-G*R,U=E-Y*R,z=P-G*N,gt=C-Y*N,Et=I-G*F,Pt=D-Y*F,Ct=Et*gt-Pt*z,zt=tt*Pt-U*Et,Dt=z*U-gt*tt;if(i){if(Ct<0||zt<0||Dt<0)return null}else if((Ct<0||zt<0||Dt<0)&&(Ct>0||zt>0||Dt>0))return null;let $t=Ct+zt+Dt;if($t===0)return null;let Lt=$*(Ct*R+zt*N+Dt*F);return($t>0?Lt<0:Lt>0)?null:this.at(Lt/$t,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},En=class extends vi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.combine=oo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ua=new Xt,wn=new Mi,tr=new ln,ha=new L,er=new L,nr=new L,ir=new L,Cs=new L,rr=new L,fa=new L,sr=new L,Ot=class extends an{constructor(t=new Ut,e=new En){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){rr.set(0,0,0);for(let l=0,u=r.length;l<u;l++){let c=a[l],h=r[l];c!==0&&(Cs.fromBufferAttribute(h,t),o?rr.addScaledVector(Cs,c):rr.addScaledVector(Cs.sub(e),c))}e.add(rr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),tr.copy(n.boundingSphere),tr.applyMatrix4(r),wn.copy(t.ray).recast(t.near),!(tr.containsPoint(wn.origin)===!1&&(wn.intersectSphere(tr,ha)===null||wn.origin.distanceToSquared(ha)>(t.far-t.near)**2))&&(ua.copy(r).invert(),wn.copy(t.ray).applyMatrix4(ua),!(n.boundingBox!==null&&wn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,wn)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,u=r.attributes.uv,c=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,g=d.length;p<g;p++){let m=d[p],b=o[m.materialIndex],_=Math.max(m.start,f.start),S=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=_,y=S;x<y;x+=3){let v=a.getX(x),M=a.getX(x+1),T=a.getX(x+2);i=or(this,b,t,n,u,c,h,v,M,T),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let m=p,b=g;m<b;m+=3){let _=a.getX(m),S=a.getX(m+1),x=a.getX(m+2);i=or(this,o,t,n,u,c,h,_,S,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,g=d.length;p<g;p++){let m=d[p],b=o[m.materialIndex],_=Math.max(m.start,f.start),S=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=_,y=S;x<y;x+=3){let v=x,M=x+1,T=x+2;i=or(this,b,t,n,u,c,h,v,M,T),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=p,b=g;m<b;m+=3){let _=m,S=m+1,x=m+2;i=or(this,o,t,n,u,c,h,_,S,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function Lc(s,t,e,n,i,r,o,a){let l;if(t.side===Hr?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===Di,a),l===null)return null;sr.copy(a),sr.applyMatrix4(s.matrixWorld);let u=e.ray.origin.distanceTo(sr);return u<e.near||u>e.far?null:{distance:u,point:sr.clone(),object:s}}function or(s,t,e,n,i,r,o,a,l,u){s.getVertexPosition(a,er),s.getVertexPosition(l,nr),s.getVertexPosition(u,ir);let c=Lc(s,t,e,n,er,nr,ir,fa);if(c){let h=new L;mn.getBarycoord(fa,er,nr,ir,h),i&&(c.uv=mn.getInterpolatedAttribute(i,a,l,u,h,new xt)),r&&(c.uv1=mn.getInterpolatedAttribute(r,a,l,u,h,new xt)),o&&(c.normal=mn.getInterpolatedAttribute(o,a,l,u,h,new L),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let d={a,b:l,c:u,normal:new L,materialIndex:0};mn.getNormal(er,nr,ir,d.normal),c.face=d,c.barycoord=h}return c}var fi=new $e,da=new $e,pa=new $e,Uc=new $e,ma=new Xt,ar=new L,Ps=new ln,ga=new Xt,Is=new Mi,Si=class extends Ot{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Vs,this.bindMatrix=new Xt,this.bindMatrixInverse=new Xt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ke),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ar),this.boundingBox.expandByPoint(ar)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ln),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ar),this.boundingSphere.expandByPoint(ar)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ps.copy(this.boundingSphere),Ps.applyMatrix4(i),t.ray.intersectsSphere(Ps)!==!1&&(ga.copy(i).invert(),Is.copy(t.ray).applyMatrix4(ga),!(this.boundingBox!==null&&Is.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Is)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new $e,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Vs?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Fa?this.bindMatrixInverse.copy(this.bindMatrix).invert():ie("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;da.fromBufferAttribute(i.attributes.skinIndex,t),pa.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(fi.copy(e),e.set(0,0,0,0)):(fi.set(e.x,e.y,e.z,1),e.set(0,0,0)),fi.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=pa.getComponent(r);if(o!==0){let a=da.getComponent(r);ma.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Uc.copy(fi).applyMatrix4(ma),o)}}return e.isVector4&&(e.w=fi.w),e.applyMatrix4(this.bindMatrixInverse)}};var wr=class extends je{constructor(t=null,e=1,n=1,i,r,o,a,l,u=Ws,c=Ws,h,d){super(null,o,a,l,u,c,i,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $n=class extends ge{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Xn=new Xt,xa=new Xt,lr=[],_a=new Ke,Fc=new Xt,di=new Ot,pi=new ln,Zn=class extends Ot{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $n(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Fc)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ke),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xn),_a.copy(t.boundingBox).applyMatrix4(Xn),this.boundingBox.union(_a)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ln),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xn),pi.copy(t.boundingSphere).applyMatrix4(Xn),this.boundingSphere.union(pi)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(di.geometry=this.geometry,di.material=this.material,di.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pi.copy(this.boundingSphere),pi.applyMatrix4(n),t.ray.intersectsSphere(pi)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Xn),xa.multiplyMatrices(n,Xn),di.matrixWorld=xa,di.raycast(t,lr);for(let o=0,a=lr.length;o<a;o++){let l=lr[o];l.instanceId=r,l.object=this,e.push(l)}lr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new $n(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new wr(new Float32Array(i*this.count),i,this.count,Ga,go));let r=this.morphTexture.source.data.data,o=0;for(let u=0;u<n.length;u++)o+=n[u];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}};var Ie=class extends je{constructor(t,e,n,i,r,o,a,l,u){super(t,e,n,i,r,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var kt=class s extends Ut{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],u=[],c=[],h=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new at(u,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(h,2));function p(g,m,b,_,S,x,y,v,M,T,w){let A=x/M,E=y/T,R=x/2,P=y/2,C=v/2,N=M+1,I=T+1,D=0,F=0,G=new L;for(let Y=0;Y<I;Y++){let $=Y*E-P;for(let tt=0;tt<N;tt++){let U=tt*A-R;G[g]=U*_,G[m]=$*S,G[b]=C,u.push(G.x,G.y,G.z),G[g]=0,G[m]=0,G[b]=v>0?1:-1,c.push(G.x,G.y,G.z),h.push(tt/M),h.push(1-Y/T),D+=1}}for(let Y=0;Y<T;Y++)for(let $=0;$<M;$++){let tt=d+$+N*Y,U=d+$+N*(Y+1),z=d+($+1)+N*(Y+1),gt=d+($+1)+N*Y;l.push(tt,U,gt),l.push(U,z,gt),F+=6}a.addGroup(f,F,w),f+=F,d+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var oe=class s extends Ut{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let u=this;i=Math.floor(i),r=Math.floor(r);let c=[],h=[],d=[],f=[],p=0,g=[],m=n/2,b=0;_(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(c),this.setAttribute("position",new at(h,3)),this.setAttribute("normal",new at(d,3)),this.setAttribute("uv",new at(f,2));function _(){let x=new L,y=new L,v=0,M=(e-t)/n;for(let T=0;T<=r;T++){let w=[],A=T/r,E=A*(e-t)+t;for(let R=0;R<=i;R++){let P=R/i,C=P*l+a,N=Math.sin(C),I=Math.cos(C);y.x=E*N,y.y=-A*n+m,y.z=E*I,h.push(y.x,y.y,y.z),x.set(N,M,I).normalize(),d.push(x.x,x.y,x.z),f.push(P,1-A),w.push(p++)}g.push(w)}for(let T=0;T<i;T++)for(let w=0;w<r;w++){let A=g[w][T],E=g[w+1][T],R=g[w+1][T+1],P=g[w][T+1];(t>0||w!==0)&&(c.push(A,E,P),v+=3),(e>0||w!==r-1)&&(c.push(E,R,P),v+=3)}u.addGroup(b,v,0),b+=v}function S(x){let y=p,v=new xt,M=new L,T=0,w=x===!0?t:e,A=x===!0?1:-1;for(let R=1;R<=i;R++)h.push(0,m*A,0),d.push(0,A,0),f.push(.5,.5),p++;let E=p;for(let R=0;R<=i;R++){let C=R/i*l+a,N=Math.cos(C),I=Math.sin(C);M.x=w*I,M.y=m*A,M.z=w*N,h.push(M.x,M.y,M.z),d.push(0,A,0),v.x=N*.5+.5,v.y=I*.5*A+.5,f.push(v.x,v.y),p++}for(let R=0;R<i;R++){let P=y+R,C=E+R;x===!0?c.push(C,C+1,P):c.push(C+1,C,P),T+=3}u.addGroup(b,T,x===!0?1:2),b+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ne=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ie("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,u;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),u=n[i]-o,u<0)a=i+1;else if(u>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let c=n[i],d=n[i+1]-c,f=(o-c)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new xt:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,i=[],r=[],o=[],a=new L,l=new Xt;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new L)}r[0]=new L,o[0]=new L;let u=Number.MAX_VALUE,c=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);c<=u&&(u=c,n.set(1,0,0)),h<=u&&(u=h,n.set(0,1,0)),d<=u&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Bt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(Bt(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Kn=class extends Ne{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new xt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=u-this.aY;l=d*c-f*h+this.aX,u=d*h+f*c+this.aY}return n.set(l,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ar=class extends Kn{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function _o(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,u){i(o,a,u*(a-r),u*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,u,c,h){let d=(o-r)/u-(a-r)/(u+c)+(a-o)/c,f=(a-o)/c-(l-o)/(c+h)+(l-a)/h;d*=c,f*=c,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var ya=new L,ba=new L,Ns=new _o,Ds=new _o,Ls=new _o,Er=class extends Ne{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new L){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let u,c;this.closed||a>0?u=i[(a-1)%r]:(ba.subVectors(i[0],i[1]).add(i[0]),u=ba);let h=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?c=i[(a+2)%r]:(ya.subVectors(i[r-1],i[r-2]).add(i[r-1]),c=ya),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(u.distanceToSquared(h),f),g=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(c),f);g<1e-4&&(g=1),p<1e-4&&(p=g),m<1e-4&&(m=g),Ns.initNonuniformCatmullRom(u.x,h.x,d.x,c.x,p,g,m),Ds.initNonuniformCatmullRom(u.y,h.y,d.y,c.y,p,g,m),Ls.initNonuniformCatmullRom(u.z,h.z,d.z,c.z,p,g,m)}else this.curveType==="catmullrom"&&(Ns.initCatmullRom(u.x,h.x,d.x,c.x,this.tension),Ds.initCatmullRom(u.y,h.y,d.y,c.y,this.tension),Ls.initCatmullRom(u.z,h.z,d.z,c.z,this.tension));return n.set(Ns.calc(l),Ds.calc(l),Ls.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new L().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function va(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function Bc(s,t){let e=1-s;return e*e*t}function Oc(s,t){return 2*(1-s)*s*t}function zc(s,t){return s*s*t}function _i(s,t,e,n){return Bc(s,t)+Oc(s,e)+zc(s,n)}function kc(s,t){let e=1-s;return e*e*e*t}function Gc(s,t){let e=1-s;return 3*e*e*s*t}function Vc(s,t){return 3*(1-s)*s*s*t}function Hc(s,t){return s*s*s*t}function yi(s,t,e,n,i){return kc(s,t)+Gc(s,e)+Vc(s,n)+Hc(s,i)}var Ti=class extends Ne{constructor(t=new xt,e=new xt,n=new xt,i=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new xt){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(yi(t,i.x,r.x,o.x,a.x),yi(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Rr=class extends Ne{constructor(t=new L,e=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new L){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(yi(t,i.x,r.x,o.x,a.x),yi(t,i.y,r.y,o.y,a.y),yi(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wi=class extends Ne{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Cr=class extends Ne{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ai=class extends Ne{constructor(t=new xt,e=new xt,n=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new xt){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(_i(t,i.x,r.x,o.x),_i(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pr=class extends Ne{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(_i(t,i.x,r.x,o.x),_i(t,i.y,r.y,o.y),_i(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ei=class extends Ne{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],u=i[o],c=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(va(a,l.x,u.x,c.x,h.x),va(a,l.y,u.y,c.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new xt().fromArray(i))}return this}},Qs=Object.freeze({__proto__:null,ArcCurve:Ar,CatmullRomCurve3:Er,CubicBezierCurve:Ti,CubicBezierCurve3:Rr,EllipseCurve:Kn,LineCurve:wi,LineCurve3:Cr,QuadraticBezierCurve:Ai,QuadraticBezierCurve3:Pr,SplineCurve:Ei}),Ir=class extends Ne{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qs[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),u=l===0?0:1-o/l;return a.getPointAt(u,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let u=0;u<l.length;u++){let c=l[u];n&&n.equals(c)||(e.push(c),n=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Qs[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Ri=class extends Ir{constructor(t){super(),this.type="Path",this.currentPoint=new xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new wi(this.currentPoint.clone(),new xt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Ai(this.currentPoint.clone(),new xt(t,e),new xt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new Ti(this.currentPoint.clone(),new xt(t,e),new xt(n,i),new xt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ei(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){let u=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+u,e+c,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){let u=new Kn(t,e,n,i,r,o,a,l);if(this.curves.length>0){let h=u.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(u);let c=u.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},De=class extends Ri{constructor(t){super(t),this.uuid=Qn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Ri().fromJSON(i))}return this}};function Wc(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Ya(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,u;if(n&&(r=Zc(s,t,r,e)),s.length>80*e){a=s[0],l=s[1];let c=a,h=l;for(let d=e;d<i;d+=e){let f=s[d],p=s[d+1];f<a&&(a=f),p<l&&(l=p),f>c&&(c=f),p>h&&(h=p)}u=Math.max(c-a,h-l),u=u!==0?32767/u:0}return Ci(r,o,e,a,l,u,0),o}function Ya(s,t,e,n,i){let r;if(i===ou(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=Ma(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Ma(o/n|0,s[o],s[o+1],r);return r&&Jn(r,r.next)&&(Ii(r),r=r.next),r}function Rn(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Jn(e,e.next)||ee(e.prev,e,e.next)===0)){if(Ii(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ci(s,t,e,n,i,r,o){if(!s)return;!o&&r&&tu(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,u=s.next;if(r?qc(s,n,i,r):Xc(s)){t.push(l.i,s.i,u.i),Ii(s),s=u.next,a=u.next;continue}if(s=u,s===a){o?o===1?(s=Yc(Rn(s),t),Ci(s,t,e,n,i,r,2)):o===2&&$c(s,t,e,n,i,r):Ci(Rn(s),t,e,n,i,r,1);break}}}function Xc(s){let t=s.prev,e=s,n=s.next;if(ee(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,u=n.y,c=Math.min(i,r,o),h=Math.min(a,l,u),d=Math.max(i,r,o),f=Math.max(a,l,u),p=n.next;for(;p!==t;){if(p.x>=c&&p.x<=d&&p.y>=h&&p.y<=f&&xi(i,a,r,l,o,u,p.x,p.y)&&ee(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function qc(s,t,e,n){let i=s.prev,r=s,o=s.next;if(ee(i,r,o)>=0)return!1;let a=i.x,l=r.x,u=o.x,c=i.y,h=r.y,d=o.y,f=Math.min(a,l,u),p=Math.min(c,h,d),g=Math.max(a,l,u),m=Math.max(c,h,d),b=to(f,p,t,e,n),_=to(g,m,t,e,n),S=s.prevZ,x=s.nextZ;for(;S&&S.z>=b&&x&&x.z<=_;){if(S.x>=f&&S.x<=g&&S.y>=p&&S.y<=m&&S!==i&&S!==o&&xi(a,c,l,h,u,d,S.x,S.y)&&ee(S.prev,S,S.next)>=0||(S=S.prevZ,x.x>=f&&x.x<=g&&x.y>=p&&x.y<=m&&x!==i&&x!==o&&xi(a,c,l,h,u,d,x.x,x.y)&&ee(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;S&&S.z>=b;){if(S.x>=f&&S.x<=g&&S.y>=p&&S.y<=m&&S!==i&&S!==o&&xi(a,c,l,h,u,d,S.x,S.y)&&ee(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;x&&x.z<=_;){if(x.x>=f&&x.x<=g&&x.y>=p&&x.y<=m&&x!==i&&x!==o&&xi(a,c,l,h,u,d,x.x,x.y)&&ee(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Yc(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Jn(n,i)&&Za(n,e,e.next,i)&&Pi(n,i)&&Pi(i,n)&&(t.push(n.i,e.i,i.i),Ii(e),Ii(e.next),e=s=i),e=e.next}while(e!==s);return Rn(e)}function $c(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&iu(o,a)){let l=Ka(o,a);o=Rn(o,o.next),l=Rn(l,l.next),Ci(o,t,e,n,i,r,0),Ci(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Zc(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,u=Ya(s,a,l,n,!1);u===u.next&&(u.steiner=!0),i.push(nu(u))}i.sort(Kc);for(let r=0;r<i.length;r++)e=Jc(i[r],e);return e}function Kc(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Jc(s,t){let e=jc(s,t);if(!e)return t;let n=Ka(e,s);return Rn(n,n.next),Rn(e,e.next)}function jc(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(Jn(s,e))return e;do{if(Jn(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let h=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,u=o.y,c=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&$a(i<u?n:r,i,l,u,i<u?r:n,i,e.x,e.y)){let h=Math.abs(i-e.y)/(n-e.x);Pi(e,s)&&(h<c||h===c&&(e.x>o.x||e.x===o.x&&Qc(o,e)))&&(o=e,c=h)}e=e.next}while(e!==a);return o}function Qc(s,t){return ee(s.prev,s,t.prev)<0&&ee(t.next,s,s.next)<0}function tu(s,t,e,n){let i=s;do i.z===0&&(i.z=to(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,eu(i)}function eu(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let u=0;u<e&&(a++,o=o.nextZ,!!o);u++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function to(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function nu(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function $a(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function xi(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&$a(s,t,e,n,i,r,o,a)}function iu(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!ru(s,t)&&(Pi(s,t)&&Pi(t,s)&&su(s,t)&&(ee(s.prev,s,t.prev)||ee(s,t.prev,t))||Jn(s,t)&&ee(s.prev,s,s.next)>0&&ee(t.prev,t,t.next)>0)}function ee(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Jn(s,t){return s.x===t.x&&s.y===t.y}function Za(s,t,e,n){let i=ur(ee(s,t,e)),r=ur(ee(s,t,n)),o=ur(ee(e,n,s)),a=ur(ee(e,n,t));return!!(i!==r&&o!==a||i===0&&cr(s,e,t)||r===0&&cr(s,n,t)||o===0&&cr(e,s,n)||a===0&&cr(e,t,n))}function cr(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function ur(s){return s>0?1:s<0?-1:0}function ru(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Za(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Pi(s,t){return ee(s.prev,s,s.next)<0?ee(s,t,s.next)>=0&&ee(s,s.prev,t)>=0:ee(s,t,s.prev)<0||ee(s,s.next,t)<0}function su(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Ka(s,t){let e=eo(s.i,s.x,s.y),n=eo(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ma(s,t,e,n){let i=eo(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ii(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function eo(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ou(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var no=class{static triangulate(t,e,n=2){return Wc(t,e,n)}},An=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Sa(t),Ta(n,t);let o=t.length;e.forEach(Sa);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Ta(n,e[l]);let a=no.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Sa(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Ta(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Ge=class s extends Ut{constructor(t=new De([new xt(.5,.5),new xt(-.5,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){let u=t[a];o(u)}this.setAttribute("position",new at(i,3)),this.setAttribute("uv",new at(r,2)),this.computeVertexNormals();function o(a){let l=[],u=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,b=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:au,S,x=!1,y,v,M,T;if(b){S=b.getSpacedPoints(c),x=!0,d=!1;let V=b.isCatmullRomCurve3?b.closed:!1;y=b.computeFrenetFrames(c,V),v=new L,M=new L,T=new L}d||(m=0,f=0,p=0,g=0);let w=a.extractPoints(u),A=w.shape,E=w.holes;if(!An.isClockWise(A)){A=A.reverse();for(let V=0,it=E.length;V<it;V++){let st=E[V];An.isClockWise(st)&&(E[V]=st.reverse())}}function P(V){let st=10000000000000001e-36,_t=V[0];for(let vt=1;vt<=V.length;vt++){let lt=vt%V.length,It=V[lt],W=It.x-_t.x,q=It.y-_t.y,O=W*W+q*q,B=Math.max(Math.abs(It.x),Math.abs(It.y),Math.abs(_t.x),Math.abs(_t.y)),k=st*B*B;if(O<=k){V.splice(lt,1),vt--;continue}_t=It}}P(A),E.forEach(P);let C=E.length,N=A;for(let V=0;V<C;V++){let it=E[V];A=A.concat(it)}function I(V,it,st){return it||Qt("ExtrudeGeometry: vec does not exist"),V.clone().addScaledVector(it,st)}let D=A.length;function F(V,it,st){let _t,vt,lt,It=V.x-it.x,W=V.y-it.y,q=st.x-V.x,O=st.y-V.y,B=It*It+W*W,k=It*O-W*q;if(Math.abs(k)>Number.EPSILON){let X=Math.sqrt(B),K=Math.sqrt(q*q+O*O),j=it.x-W/X,J=it.y+It/X,H=st.x-O/K,rt=st.y+q/K,nt=((H-j)*O-(rt-J)*q)/(It*O-W*q);_t=j+It*nt-V.x,vt=J+W*nt-V.y;let yt=_t*_t+vt*vt;if(yt<=2)return new xt(_t,vt);lt=Math.sqrt(yt/2)}else{let X=!1;It>Number.EPSILON?q>Number.EPSILON&&(X=!0):It<-Number.EPSILON?q<-Number.EPSILON&&(X=!0):Math.sign(W)===Math.sign(O)&&(X=!0),X?(_t=-W,vt=It,lt=Math.sqrt(B)):(_t=It,vt=W,lt=Math.sqrt(B/2))}return new xt(_t/lt,vt/lt)}let G=[];for(let V=0,it=N.length,st=it-1,_t=V+1;V<it;V++,st++,_t++)st===it&&(st=0),_t===it&&(_t=0),G[V]=F(N[V],N[st],N[_t]);let Y=[],$,tt=G.concat();for(let V=0,it=C;V<it;V++){let st=E[V];$=[];for(let _t=0,vt=st.length,lt=vt-1,It=_t+1;_t<vt;_t++,lt++,It++)lt===vt&&(lt=0),It===vt&&(It=0),$[_t]=F(st[_t],st[lt],st[It]);Y.push($),tt=tt.concat($)}let U;if(m===0)U=An.triangulateShape(N,E);else{let V=[],it=[];for(let st=0;st<m;st++){let _t=st/m,vt=f*Math.cos(_t*Math.PI/2),lt=p*Math.sin(_t*Math.PI/2)+g;for(let It=0,W=N.length;It<W;It++){let q=I(N[It],G[It],lt);zt(q.x,q.y,-vt),_t===0&&V.push(q)}for(let It=0,W=C;It<W;It++){let q=E[It];$=Y[It];let O=[];for(let B=0,k=q.length;B<k;B++){let X=I(q[B],$[B],lt);zt(X.x,X.y,-vt),_t===0&&O.push(X)}_t===0&&it.push(O)}}U=An.triangulateShape(V,it)}let z=U.length,gt=p+g;for(let V=0;V<D;V++){let it=d?I(A[V],tt[V],gt):A[V];x?(M.copy(y.normals[0]).multiplyScalar(it.x),v.copy(y.binormals[0]).multiplyScalar(it.y),T.copy(S[0]).add(M).add(v),zt(T.x,T.y,T.z)):zt(it.x,it.y,0)}for(let V=1;V<=c;V++)for(let it=0;it<D;it++){let st=d?I(A[it],tt[it],gt):A[it];x?(M.copy(y.normals[V]).multiplyScalar(st.x),v.copy(y.binormals[V]).multiplyScalar(st.y),T.copy(S[V]).add(M).add(v),zt(T.x,T.y,T.z)):zt(st.x,st.y,h/c*V)}for(let V=m-1;V>=0;V--){let it=V/m,st=f*Math.cos(it*Math.PI/2),_t=p*Math.sin(it*Math.PI/2)+g;for(let vt=0,lt=N.length;vt<lt;vt++){let It=I(N[vt],G[vt],_t);zt(It.x,It.y,h+st)}for(let vt=0,lt=E.length;vt<lt;vt++){let It=E[vt];$=Y[vt];for(let W=0,q=It.length;W<q;W++){let O=I(It[W],$[W],_t);x?zt(O.x,O.y+S[c-1].y,S[c-1].x+st):zt(O.x,O.y,h+st)}}}Et(),Pt();function Et(){let V=i.length/3;if(d){let it=0,st=D*it;for(let _t=0;_t<z;_t++){let vt=U[_t];Dt(vt[2]+st,vt[1]+st,vt[0]+st)}it=c+m*2,st=D*it;for(let _t=0;_t<z;_t++){let vt=U[_t];Dt(vt[0]+st,vt[1]+st,vt[2]+st)}}else{for(let it=0;it<z;it++){let st=U[it];Dt(st[2],st[1],st[0])}for(let it=0;it<z;it++){let st=U[it];Dt(st[0]+D*c,st[1]+D*c,st[2]+D*c)}}n.addGroup(V,i.length/3-V,0)}function Pt(){let V=i.length/3,it=0;Ct(N,it),it+=N.length;for(let st=0,_t=E.length;st<_t;st++){let vt=E[st];Ct(vt,it),it+=vt.length}n.addGroup(V,i.length/3-V,1)}function Ct(V,it){let st=V.length;for(;--st>=0;){let _t=st,vt=st-1;vt<0&&(vt=V.length-1);for(let lt=0,It=c+m*2;lt<It;lt++){let W=D*lt,q=D*(lt+1),O=it+_t+W,B=it+vt+W,k=it+vt+q,X=it+_t+q;$t(O,B,k,X)}}}function zt(V,it,st){l.push(V),l.push(it),l.push(st)}function Dt(V,it,st){Lt(V),Lt(it),Lt(st);let _t=i.length/3,vt=_.generateTopUV(n,i,_t-3,_t-2,_t-1);ce(vt[0]),ce(vt[1]),ce(vt[2])}function $t(V,it,st,_t){Lt(V),Lt(it),Lt(_t),Lt(it),Lt(st),Lt(_t);let vt=i.length/3,lt=_.generateSideWallUV(n,i,vt-6,vt-3,vt-2,vt-1);ce(lt[0]),ce(lt[1]),ce(lt[3]),ce(lt[1]),ce(lt[2]),ce(lt[3])}function Lt(V){i.push(l[V*3+0]),i.push(l[V*3+1]),i.push(l[V*3+2])}function ce(V){r.push(V.x),r.push(V.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return lu(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Qs[i.type]().fromJSON(i)),new s(n,t.options)}},au={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],u=t[i*3],c=t[i*3+1];return[new xt(r,o),new xt(a,l),new xt(u,c)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],u=t[n*3],c=t[n*3+1],h=t[n*3+2],d=t[i*3],f=t[i*3+1],p=t[i*3+2],g=t[r*3],m=t[r*3+1],b=t[r*3+2];return Math.abs(a-c)<Math.abs(o-u)?[new xt(o,1-l),new xt(u,1-h),new xt(d,1-p),new xt(g,1-b)]:[new xt(a,1-l),new xt(c,1-h),new xt(f,1-p),new xt(m,1-b)]}};function lu(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ae=class s extends Ut{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),u=a+1,c=l+1,h=t/a,d=e/l,f=[],p=[],g=[],m=[];for(let b=0;b<c;b++){let _=b*d-o;for(let S=0;S<u;S++){let x=S*h-r;p.push(x,-_,0),g.push(0,0,1),m.push(S/a),m.push(1-b/l)}}for(let b=0;b<l;b++)for(let _=0;_<a;_++){let S=_+u*b,x=_+u*(b+1),y=_+1+u*(b+1),v=_+1+u*b;f.push(S,x,v),f.push(x,y,v)}this.setIndex(f),this.setAttribute("position",new at(p,3)),this.setAttribute("normal",new at(g,3)),this.setAttribute("uv",new at(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};function Ja(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(wa(i))i.isRenderTargetTexture?(ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(wa(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function we(s){let t={};for(let e=0;e<s.length;e++){let n=Ja(s[e]);for(let i in n)t[i]=n[i]}return t}function wa(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}var re=class extends vi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new At(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Va,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function qn(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function hr(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var xn=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Nr=class extends xn{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qs,endingEnd:qs}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ys:r=t,a=2*e-n;break;case $s:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ys:o=t,l=2*n-e;break;case $s:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let u=(n-e)*.5,c=this.valueSize;this._weightPrev=u/(e-a),this._weightNext=u/(l-n),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,u=l-a,c=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),g=p*p,m=g*p,b=-d*m+2*d*g-d*p,_=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*p+1,S=(-1-f)*m+(1.5+f)*g+.5*p,x=f*m-f*g;for(let y=0;y!==a;++y)r[y]=b*o[c+y]+_*o[u+y]+S*o[l+y]+x*o[h+y];return r}},Dr=class extends xn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,u=l-a,c=(n-e)/(i-e),h=1-c;for(let d=0;d!==a;++d)r[d]=o[u+d]*h+o[l+d]*c;return r}},Lr=class extends xn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Ur=class extends xn{interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,u=l-a,c=this.inTangents,h=this.outTangents;if(!c||!h){let p=(n-e)/(i-e),g=1-p;for(let m=0;m!==a;++m)r[m]=o[u+m]*g+o[l+m]*p;return r}let d=a*2,f=t-1;for(let p=0;p!==a;++p){let g=o[u+p],m=o[l+p],b=f*d+p*2,_=h[b],S=h[b+1],x=t*d+p*2,y=c[x],v=c[x+1],M=uu(n,e,_,y,i);r[p]=ja(M,g,S,v,m)}return r}};function ja(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function cu(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function uu(s,t,e,n,i){let r=(s-t)/(i-t);for(let o=0;o<8;o++){let a=ja(r,t,e,n,i)-s;if(Math.abs(a)<1e-10)break;let l=cu(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Le=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qn(e,this.TimeBufferType),this.values=qn(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:qn(t.times,Array),values:qn(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),hr(t.settings)&&(n.settings={inTangents:qn(t.settings.inTangents,Array),outTangents:qn(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Lr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Dr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Nr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ur(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case bi:e=this.InterpolantFactoryMethodDiscrete;break;case xr:e=this.InterpolantFactoryMethodLinear;break;case fr:e=this.InterpolantFactoryMethodSmooth;break;case Xs:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ie("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return bi;case this.InterpolantFactoryMethodLinear:return xr;case this.InterpolantFactoryMethodSmooth:return fr;case this.InterpolantFactoryMethodBezier:return Xs}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;hr(this.settings)&&(Aa(this.settings.inTangents,t),Aa(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;hr(this.settings)&&(Ea(this.settings.inTangents,t),Ea(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Qt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Qt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Qt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&dc(i))for(let a=0,l=i.length;a!==l;++a){let u=i[a];if(isNaN(u)){Qt("KeyframeTrack: Value is not a valid number.",this,a,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===fr,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,u=t[a],c=t[a+1];if(u!==c&&(a!==1||u!==t[0]))if(i)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let p=0;p!==n;++p){let g=e[h+p];if(g!==e[d+p]||g!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[h+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,u=0;u!==n;++u)e[l+u]=e[a+u];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,hr(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Aa(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Ea(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Le.prototype.ValueTypeName="";Le.prototype.TimeBufferType=Float32Array;Le.prototype.ValueBufferType=Float32Array;Le.prototype.DefaultInterpolation=xr;var _n=class extends Le{constructor(t,e,n){super(t,e,n)}};_n.prototype.ValueTypeName="bool";_n.prototype.ValueBufferType=Array;_n.prototype.DefaultInterpolation=bi;_n.prototype.InterpolantFactoryMethodLinear=void 0;_n.prototype.InterpolantFactoryMethodSmooth=void 0;var Fr=class extends Le{constructor(t,e,n,i){super(t,e,n,i)}};Fr.prototype.ValueTypeName="color";var Br=class extends Le{constructor(t,e,n,i){super(t,e,n,i)}};Br.prototype.ValueTypeName="number";var Or=class extends xn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),u=t*a;for(let c=u+a;u!==c;u+=4)me.slerpFlat(r,0,o,u-a,o,u,l);return r}},Ni=class extends Le{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Or(this.times,this.values,this.getValueSize(),t)}};Ni.prototype.ValueTypeName="quaternion";Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var yn=class extends Le{constructor(t,e,n){super(t,e,n)}};yn.prototype.ValueTypeName="string";yn.prototype.ValueBufferType=Array;yn.prototype.DefaultInterpolation=bi;yn.prototype.InterpolantFactoryMethodLinear=void 0;yn.prototype.InterpolantFactoryMethodSmooth=void 0;var zr=class extends Le{constructor(t,e,n,i){super(t,e,n,i)}};zr.prototype.ValueTypeName="vector";var kr=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){a++,r===!1&&i.onStart!==void 0&&i.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,i.onProgress!==void 0&&i.onProgress(c,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,h){return u.push(c,h),this},this.removeHandler=function(c){let h=u.indexOf(c);return h!==-1&&u.splice(h,2),this},this.getHandler=function(c){for(let h=0,d=u.length;h<d;h+=2){let f=u[h],p=u[h+1];if(f.global&&(f.lastIndex=0),f.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Qa=new kr,Gr=class{constructor(t){this.manager=t!==void 0?t:Qa,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Gr.DEFAULT_MATERIAL_NAME="__DEFAULT";var yo="\\[\\]\\.:\\/",hu=new RegExp("["+yo+"]","g"),bo="[^"+yo+"]",fu="[^"+yo.replace("\\.","")+"]",du=/((?:WC+[\/:])*)/.source.replace("WC",bo),pu=/(WCOD+)?/.source.replace("WCOD",fu),mu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bo),gu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bo),xu=new RegExp("^"+du+pu+mu+gu+"$"),_u=["material","materials","bones","map"],io=class{constructor(t,e,n){let i=n||jt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},jt=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(hu,"")}static parseTrackName(t){let e=xu.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);_u.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===u){u=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let o=t[i];if(o===void 0){let u=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+u+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};jt.Composite=io;jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};jt.prototype.GetterByBindingType=[jt.prototype._getValue_direct,jt.prototype._getValue_array,jt.prototype._getValue_arrayElement,jt.prototype._getValue_toArray];jt.prototype.SetterByBindingTypeAndVersioning=[[jt.prototype._setValue_direct,jt.prototype._setValue_direct_setNeedsUpdate,jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_array,jt.prototype._setValue_array_setNeedsUpdate,jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_arrayElement,jt.prototype._setValue_arrayElement_setNeedsUpdate,jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_fromArray,jt.prototype._setValue_fromArray_setNeedsUpdate,jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yd=new Float32Array(1);var wo=class wo{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};wo.prototype.isMatrix2=!0;var ro=wo;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");var Au=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Eu=`#ifdef USE_ALPHAHASH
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
#endif`,Ru=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Iu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nu=`#ifdef USE_AOMAP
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
#endif`,Du=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lu=`#ifdef USE_BATCHING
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
#endif`,Uu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bu=`vec3 objectNormal = vec3( normal );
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
} // validated`,zu=`#ifdef USE_IRIDESCENCE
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
#endif`,ku=`#ifdef USE_BUMPMAP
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
#endif`,Gu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Yu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$u=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Zu=`#define PI 3.141592653589793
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
} // validated`,Ku=`vec3 transformedNormal = objectNormal;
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
#endif`,ju=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,th=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,eh="gl_FragColor = linearToOutputTexel( gl_FragColor );",nh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ih=`#ifdef USE_ENVMAP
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
#endif`,rh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,sh=`#ifdef USE_ENVMAP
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
#endif`,oh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ah=`#ifdef USE_ENVMAP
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
#endif`,lh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ch=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,uh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fh=`#ifdef USE_GRADIENTMAP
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
}`,dh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ph=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gh=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,xh=`#ifdef USE_ENVMAP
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
#endif`,_h=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mh=`PhysicalMaterial material;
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
#endif`,Sh=`uniform sampler2D dfgLUT;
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
}`,Th=`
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
#endif`,wh=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ah=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Eh=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Rh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ch=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ph=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ih=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Nh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Uh=`#if defined( USE_POINTS_UV )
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
#endif`,Fh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Oh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zh=`#if defined( USE_MORPHCOLORS )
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
#endif`,kh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gh=`#ifdef USE_MORPHTARGETS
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
#endif`,Vh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wh=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$h=`#ifdef USE_NORMALMAP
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
#endif`,Zh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kh=`#ifdef USE_CLEARCOAT_NORMALMAP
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
#endif`,jh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ef=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,of=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,af=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hf=`float getShadowMask() {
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
}`,ff=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,df=`#ifdef USE_SKINNING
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
#endif`,pf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mf=`#ifdef USE_SKINNING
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
#endif`,gf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_f=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bf=`#ifdef USE_TRANSMISSION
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
#endif`,vf=`#ifdef USE_TRANSMISSION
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
#endif`,Mf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Af=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ef=`uniform sampler2D t2D;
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
}`,Rf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cf=`uniform float backgroundBlurriness;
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
}`,Pf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,If=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nf=`#include <common>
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
}`,Df=`#if DEPTH_PACKING == 3200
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
}`,Lf=`#define DISTANCE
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
}`,Uf=`#define DISTANCE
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
}`,Ff=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bf=`uniform sampler2D tEquirect;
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
}`,zf=`uniform vec3 diffuse;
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
}`,kf=`#include <common>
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
}`,Gf=`uniform vec3 diffuse;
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
}`,Vf=`#define LAMBERT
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
}`,Hf=`#define LAMBERT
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
}`,Wf=`#define MATCAP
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
}`,Xf=`#define MATCAP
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
}`,qf=`#define NORMAL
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
}`,Yf=`#define NORMAL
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
}`,$f=`#define PHONG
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
}`,Zf=`#define PHONG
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
}`,Kf=`#define STANDARD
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
}`,jf=`#define TOON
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
}`,Qf=`#define TOON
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
}`,td=`uniform float size;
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
}`,ed=`uniform vec3 diffuse;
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
}`,nd=`#include <common>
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
}`,id=`uniform vec3 color;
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
}`,rd=`uniform float rotation;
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
}`,sd=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:Au,alphahash_pars_fragment:Eu,alphamap_fragment:Ru,alphamap_pars_fragment:Cu,alphatest_fragment:Pu,alphatest_pars_fragment:Iu,aomap_fragment:Nu,aomap_pars_fragment:Du,batching_pars_vertex:Lu,batching_vertex:Uu,begin_vertex:Fu,beginnormal_vertex:Bu,bsdfs:Ou,iridescence_fragment:zu,bumpmap_pars_fragment:ku,clipping_planes_fragment:Gu,clipping_planes_pars_fragment:Vu,clipping_planes_pars_vertex:Hu,clipping_planes_vertex:Wu,color_fragment:Xu,color_pars_fragment:qu,color_pars_vertex:Yu,color_vertex:$u,common:Zu,defaultnormal_vertex:Ku,displacementmap_pars_vertex:Ju,displacementmap_vertex:ju,emissivemap_fragment:Qu,emissivemap_pars_fragment:th,colorspace_fragment:eh,colorspace_pars_fragment:nh,envmap_fragment:ih,envmap_common_pars_fragment:rh,envmap_pars_fragment:sh,envmap_pars_vertex:oh,envmap_physical_pars_fragment:xh,envmap_vertex:ah,fog_vertex:lh,fog_pars_vertex:ch,fog_fragment:uh,fog_pars_fragment:hh,gradientmap_pars_fragment:fh,lightmap_pars_fragment:dh,lights_lambert_fragment:ph,lights_lambert_pars_fragment:mh,lights_pars_begin:gh,lights_toon_fragment:_h,lights_toon_pars_fragment:yh,lights_phong_fragment:bh,lights_phong_pars_fragment:vh,lights_physical_fragment:Mh,lights_physical_pars_fragment:Sh,lights_fragment_begin:Th,lights_fragment_maps:wh,lights_fragment_end:Ah,lightprobes_pars_fragment:Eh,logdepthbuf_fragment:Rh,logdepthbuf_pars_fragment:Ch,logdepthbuf_pars_vertex:Ph,logdepthbuf_vertex:Ih,map_fragment:Nh,map_pars_fragment:Dh,map_particle_fragment:Lh,map_particle_pars_fragment:Uh,metalnessmap_fragment:Fh,metalnessmap_pars_fragment:Bh,morphinstance_vertex:Oh,morphcolor_vertex:zh,morphnormal_vertex:kh,morphtarget_pars_vertex:Gh,morphtarget_vertex:Vh,normal_fragment_begin:Hh,normal_fragment_maps:Wh,normal_pars_fragment:Xh,normal_pars_vertex:qh,normal_vertex:Yh,normalmap_pars_fragment:$h,clearcoat_normal_fragment_begin:Zh,clearcoat_normal_fragment_maps:Kh,clearcoat_pars_fragment:Jh,iridescence_pars_fragment:jh,opaque_fragment:Qh,packing:tf,premultiplied_alpha_fragment:ef,project_vertex:nf,dithering_fragment:rf,dithering_pars_fragment:sf,roughnessmap_fragment:of,roughnessmap_pars_fragment:af,shadowmap_pars_fragment:lf,shadowmap_pars_vertex:cf,shadowmap_vertex:uf,shadowmask_pars_fragment:hf,skinbase_vertex:ff,skinning_pars_vertex:df,skinning_vertex:pf,skinnormal_vertex:mf,specularmap_fragment:gf,specularmap_pars_fragment:xf,tonemapping_fragment:_f,tonemapping_pars_fragment:yf,transmission_fragment:bf,transmission_pars_fragment:vf,uv_pars_fragment:Mf,uv_pars_vertex:Sf,uv_vertex:Tf,worldpos_vertex:wf,background_vert:Af,background_frag:Ef,backgroundCube_vert:Rf,backgroundCube_frag:Cf,cube_vert:Pf,cube_frag:If,depth_vert:Nf,depth_frag:Df,distance_vert:Lf,distance_frag:Uf,equirect_vert:Ff,equirect_frag:Bf,linedashed_vert:Of,linedashed_frag:zf,meshbasic_vert:kf,meshbasic_frag:Gf,meshlambert_vert:Vf,meshlambert_frag:Hf,meshmatcap_vert:Wf,meshmatcap_frag:Xf,meshnormal_vert:qf,meshnormal_frag:Yf,meshphong_vert:$f,meshphong_frag:Zf,meshphysical_vert:Kf,meshphysical_frag:Jf,meshtoon_vert:jf,meshtoon_frag:Qf,points_vert:td,points_frag:ed,shadow_vert:nd,shadow_frag:id,sprite_vert:rd,sprite_frag:sd},dt={common:{diffuse:{value:new At(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Rt}},envmap:{envMap:{value:null},envMapRotation:{value:new Rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Rt},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new At(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new At(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0},uvTransform:{value:new Rt}},sprite:{diffuse:{value:new At(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}}},tl={basic:{uniforms:we([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:we([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new At(0)},envMapIntensity:{value:1}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:we([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new At(0)},specular:{value:new At(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:we([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new At(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:we([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new At(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:we([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:we([dt.points,dt.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:we([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:we([dt.common,dt.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:we([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:we([dt.sprite,dt.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Rt}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distance:{uniforms:we([dt.common,dt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distance_vert,fragmentShader:Gt.distance_frag},shadow:{uniforms:we([dt.lights,dt.fog,{color:{value:new At(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};tl.physical={uniforms:we([tl.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Rt},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Rt},sheen:{value:0},sheenColor:{value:new At(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Rt},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Rt},attenuationDistance:{value:0},attenuationColor:{value:new At(0)},specularColor:{value:new At(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Rt},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Rt}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};var od=new Rt;od.set(-1,0,0,0,1,0,0,0,1);var T_={[ao]:"LINEAR_TONE_MAPPING",[lo]:"REINHARD_TONE_MAPPING",[co]:"CINEON_TONE_MAPPING",[uo]:"ACES_FILMIC_TONE_MAPPING",[fo]:"AGX_TONE_MAPPING",[po]:"NEUTRAL_TONE_MAPPING",[ho]:"CUSTOM_TONE_MAPPING"};var w_=new Float32Array(16),A_=new Float32Array(9),E_=new Float32Array(4);var R_={[ao]:"Linear",[lo]:"Reinhard",[co]:"Cineon",[uo]:"ACESFilmic",[fo]:"AgX",[po]:"Neutral",[ho]:"Custom"};var C_={[Ra]:"SHADOWMAP_TYPE_PCF",[Ca]:"SHADOWMAP_TYPE_VSM"};var P_={[Ba]:"ENVMAP_MODE_REFRACTION"};var I_={[oo]:"ENVMAP_BLENDING_MULTIPLY",[La]:"ENVMAP_BLENDING_MIX",[Ua]:"ENVMAP_BLENDING_ADD"};var ad=new Rt;ad.set(-1,0,0,0,1,0,0,0,1);var N_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);function bn(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new Ut;l.morphTargetsRelative=a;let u=0;for(let c=0;c<s.length;++c){let h=s[c],d=0,f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,p,c),u+=p}}if(e){let c=0,h=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let p=0;p<f.count;++p)h.push(f.getX(p)+c);c+=s[d].attributes.position.count}l.setIndex(h)}for(let c in r){let h=el(r[c]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,h)}for(let c in o){let h=o[c][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<h;++d){let f=[];for(let g=0;g<o[c].length;++g)f.push(o[c][g][d]);let p=el(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(p)}}}return l}function el(s){let t,e,n,i=-1,r=0;for(let u=0;u<s.length;++u){let c=s[u];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=c.gpuType),i!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}let o=new t(r),a=new ge(o,e,n),l=0;for(let u=0;u<s.length;++u){let c=s[u];if(c.isInterleavedBufferAttribute){let h=l/e;for(let d=0,f=c.count;d<f;d++)for(let p=0;p<e;p++){let g=c.getComponent(d,p);a.setComponent(d+h,p,g)}}else o.set(c.array,l);l+=c.count*e}return i!==void 0&&(a.gpuType=i),a}var ld="summer";function ll(s){ld=s}var vn=new Map,cd=["asphalt_02","ballast","ballast_light","concrete_floor","concrete_floor_worn_001","concrete_moss","corrugated_iron","forest_floor","rusty_metal_04"],ud=["asphalt_02_nor","concrete_floor_nor","corrugated_iron_nor"];async function cl(s,t=!1){for(let e of cd)vn.has(e)||vn.set(e,await s(e));if(t)for(let e of ud)vn.has(e)||vn.set(e,await s(e))}function hd(s){let t=vn.get(s);if(!t)throw Error("surface not loaded: "+s);return t}var nl=new Map;function Mt(s,t={}){let e=JSON.stringify([new At(s).getHex(),t]),n=nl.get(e);return n||(n=new re({color:s,roughness:t.rough??.8,metalness:t.metal??0,map:t.map?hd(t.map):null,side:t.side??Di}),t.map&&vn.has(t.map+"_nor")&&(n.normalMap=vn.get(t.map+"_nor")),t.emissive!==void 0&&(n.emissive=new At(t.emissive),n.emissiveIntensity=t.glow??1),t.opacity!==void 0&&t.opacity<1&&(n.transparent=!0,n.opacity=t.opacity,n.depthWrite=!1),t.lamp&&(n.userData.lamp=!0),t.indoor&&(n.userData.indoor=!0),t.organic&&(n.userData.organic=!0),t.finish&&(n.userData.finish=t.finish),nl.set(e,n)),n}var Xr='"Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans CJK JP","Noto Sans JP","Yu Gothic",sans-serif';function he(s,t,e,n={}){let i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d"),s,t);let r=new Ie(i);r.colorSpace=Jt,n.repeat&&(r.wrapS=r.wrapT=Te);let o=new re({map:r,roughness:n.rough??.7});return n.glow&&(o.emissive=new At(16777215),o.emissiveMap=r,o.emissiveIntensity=n.glow),n.lamp&&(o.userData.lamp=!0),n.indoor&&(o.userData.indoor=!0),n.clean&&(o.userData.clean=!0),n.metal&&(o.metalness=n.metal),o}function ae(s,t,e,n){let i=Kt(n.seed??97);for(let r=0;r<(n.stains??0)*18;r++){let o=i()*t,a=i()*e,l=6+i()*t*.18,u=4+i()*e*.12,c=s.createRadialGradient(o,a,0,o,a,Math.max(l,u)),h=.04+i()*.08;c.addColorStop(0,`rgba(40,34,28,${h})`),c.addColorStop(1,"rgba(40,34,28,0)"),s.fillStyle=c,s.beginPath(),s.ellipse(o,a,l,u,i()*3,0,7),s.fill()}for(let r=0;r<(n.streaks??0)*30;r++){let o=i()*t,a=e*(.2+i()*.8),l=1+i()*3,u=s.createLinearGradient(0,0,0,a);u.addColorStop(0,`rgba(30,28,24,${.1+i()*.14})`),u.addColorStop(1,"rgba(30,28,24,0)"),s.fillStyle=u,s.fillRect(o,0,l,a)}s.lineCap="round";for(let r=0;r<(n.cracks??0)*8;r++){let o=i()*t,a=i()*e,l=i()*6.28;s.strokeStyle=`rgba(25,22,20,${.25+i()*.25})`,s.lineWidth=.6+i()*.8,s.beginPath(),s.moveTo(o,a);for(let u=0;u<6+i()*14;u++)l+=(i()-.5)*1.2,o+=Math.cos(l)*(3+i()*6),a+=Math.sin(l)*(3+i()*6),s.lineTo(o,a);s.stroke()}for(let r=0;r<(n.gum??0)*60;r++){let o=i()*t,a=i()*e,l=1+i()*2.2;s.fillStyle=i()<.7?`rgba(40,38,36,${.35+i()*.3})`:`rgba(210,205,195,${.3+i()*.3})`,s.beginPath(),s.ellipse(o,a,l,l*(.7+i()*.3),i()*3,0,7),s.fill()}for(let r=0;r<(n.rust??0)*24;r++){let o=i()*t,a=i()*e,l=1+i()*4;if(s.fillStyle=`rgba(${120+i()*40|0},${60+i()*20|0},${30+i()*15|0},${.25+i()*.35})`,s.beginPath(),s.ellipse(o,a,l,l*.7,i()*3,0,7),s.fill(),i()<.5){let u=s.createLinearGradient(0,a,0,a+12+i()*30);u.addColorStop(0,"rgba(120,60,30,.25)"),u.addColorStop(1,"rgba(120,60,30,0)"),s.fillStyle=u,s.fillRect(o-1,a,2,40)}}if(n.moss){let r=s.createLinearGradient(0,e*.7,0,e);r.addColorStop(0,"rgba(60,80,40,0)"),r.addColorStop(1,`rgba(60,80,40,${.25*n.moss})`),s.fillStyle=r,s.fillRect(0,e*.7,t,e*.3);for(let o=0;o<40*n.moss;o++)s.fillStyle=`rgba(${50+i()*30|0},${80+i()*30|0},${35+i()*15|0},${.2+i()*.3})`,s.beginPath(),s.ellipse(i()*t,e*(.8+i()*.2),2+i()*6,1+i()*3,0,0,7),s.fill()}}function qr(s="#77736d"){return Ao("wa"+s,()=>he(512,512,(t,e,n)=>{let i=vn.get("asphalt_02")?.image;i?t.drawImage(i,0,0,e,n):(t.fillStyle="#555",t.fillRect(0,0,e,n)),t.globalCompositeOperation="multiply",t.fillStyle=s,t.fillRect(0,0,e,n),t.globalCompositeOperation="source-over";let r=Kt(5);for(let o=0;o<5;o++)t.fillStyle=`rgba(${r()<.5?"25,25,25":"120,112,100"},${.07+r()*.08})`,t.fillRect(r()*e*.8,r()*n*.8,30+r()*140,20+r()*90);ae(t,e,n,{stains:1.6,cracks:2.2,gum:1,moss:.3,seed:31});for(let o=0;o<7;o++){let a=r()*e,l=r()*n,u=20+r()*60,c=t.createRadialGradient(a,l,0,a,l,u);c.addColorStop(0,`rgba(15,14,12,${.25+r()*.25})`),c.addColorStop(1,"rgba(15,14,12,0)"),t.fillStyle=c,t.fillRect(a-u,l-u,2*u,2*u)}{let o=t.createLinearGradient(e*.3,0,e*.7,0);o.addColorStop(0,"rgba(230,225,215,0)"),o.addColorStop(.5,"rgba(230,225,215,.12)"),o.addColorStop(1,"rgba(230,225,215,0)"),t.fillStyle=o,t.fillRect(0,0,e,n)}},{repeat:!0,rough:.85}),!0)}function ul(s="#6d7678"){return Ao("ps"+s,()=>he(128,128,(t,e,n)=>{t.fillStyle=s,t.fillRect(0,0,e,n),hl(t,e,n,600,.06,13),ae(t,e,n,{stains:.8,rust:1.4,streaks:.6,seed:17})},{repeat:!0,rough:.72,metal:.25}))}var il=new Map;function Ao(s,t,e=!1){let n=il.get(s);return n||(n=t(),e&&(n.userData.cleared=!0),il.set(s,n)),n}function hl(s,t,e,n,i,r){let o=Kt(r);for(let a=0;a<n;a++)s.fillStyle=o()<.5?`rgba(0,0,0,${i*o()})`:`rgba(255,255,255,${i*o()})`,s.fillRect(o()*t,o()*e,1+o()*2,1+o()*2)}function fl(s,t=8,e={}){return Ao("sd"+s+t+e.roof,()=>he(128,128,(n,i,r)=>{n.fillStyle=s,n.fillRect(0,0,i,r);let o=i/t;for(let l=0;l<i;l+=o){let u=e.roof?n.createLinearGradient(0,l,0,l+o):n.createLinearGradient(l,0,l+o,0);u.addColorStop(0,"rgba(255,255,255,.12)"),u.addColorStop(.5,"rgba(0,0,0,.14)"),u.addColorStop(1,"rgba(255,255,255,.12)"),n.fillStyle=u,e.roof?n.fillRect(0,l,i,o):n.fillRect(l,0,o,r)}let a=Kt(s.length*7+t);for(let l=0;l<10;l++)n.fillStyle=`rgba(${e.roof?110:90},${e.roof?60:70},40,${.03+a()*.05})`,n.fillRect(a()*i,a()*r,2+a()*6,10+a()*40);hl(n,i,r,600,.05,9),n.fillStyle=`rgba(255,250,240,${.05+a()*.05})`,n.fillRect(0,0,i,r);{let l=Math.floor(a()*4)*i/4;n.fillStyle=`rgba(${a()<.5?"40,30,25":"150,140,125"},${.12+a()*.1})`,n.fillRect(l,a()*r*.5,i/4,r*.5)}ae(n,i,r,{rust:1.2,streaks:.6,stains:.7,seed:s.length*5+t})},{repeat:!0,rough:.74,metal:.2}))}var rl=new Map;function fe(s="#bdbab3",t=!0){let e=s+t,n=rl.get(e);if(!n){let i=Kt(7);n=he(256,256,(r,o,a)=>{r.fillStyle=s,r.fillRect(0,0,o,a);for(let l=0;l<5e3;l++){let u=i();r.fillStyle=u<.5?`rgba(0,0,0,${.03+i()*.05})`:`rgba(255,255,255,${.03+i()*.05})`,r.fillRect(i()*o,i()*a,1+i()*2,1+i()*2)}for(let l=0;l<8;l++)r.fillStyle=`rgba(80,70,60,${.03+i()*.04})`,r.beginPath(),r.ellipse(i()*o,i()*a,20+i()*50,10+i()*30,i()*3,0,7),r.fill();t&&(r.fillStyle="rgba(0,0,0,.18)",r.fillRect(0,0,o,2),r.fillRect(0,0,2,a)),ae(r,o,a,{stains:2,cracks:1.2,streaks:1.3,moss:1.2,seed:s.length*13+(t?1:0)});for(let l=0;l<60;l++)r.fillStyle=i()<.5?`rgba(225,220,210,${.25+i()*.3})`:`rgba(40,36,32,${.25+i()*.3})`,r.fillRect(i()*o,i()*a,1+i()*4,1+i()*3)},{repeat:!0,rough:.85}),rl.set(e,n)}return n}function dl(s,t){let e=s.attributes.position,n=s.attributes.normal,i=new Float32Array(e.count*2);for(let r=0;r<e.count;r++){let o=Math.abs(n.getX(r)),a=Math.abs(n.getY(r)),l=Math.abs(n.getZ(r)),u,c;a>=o&&a>=l?(u=e.getX(r),c=e.getZ(r)):o>=l?(u=e.getZ(r),c=e.getY(r)):(u=e.getX(r),c=e.getY(r)),i[r*2]=u/t,i[r*2+1]=c/t}return s.setAttribute("uv",new ge(i,2)),s}var B_=new L(0,1,0);function Kt(s){return()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296}var Yr=[],Eo=[],pl=!0;function Ro(s){pl=s}var Wr=null;var sl=s=>Wr?Wr.ax-s:s,ol=s=>Wr?Wr.az-s:s;function $r(s,t,e,n,i){s=sl(s),e=sl(e),t=ol(t),n=ol(n),pl&&Yr.push({x0:Math.min(s,e),z0:Math.min(t,n),x1:Math.max(s,e),z1:Math.max(t,n),y0:i,y1:i,axis:-1})}function Zr(s,t,e){if(!e.length)return;let n=bn(e.map(i=>(i.userData.keepUV||(i.deleteAttribute("uv"),i.setAttribute("uv",new at(new Float32Array(i.attributes.position.count*2),2))),i.index?i.toNonIndexed():i)),!1);n&&s.add(new Ot(n,t))}var Ui=(s,t,e,n,i=1,r=1,o=1,a=0,l=0,u=0)=>{let c=new Xt().compose(new L(t,e,n),new me().setFromEuler(new Ze(u,a,l)),new L(i,r,o)),h=s.clone().applyMatrix4(c);return h.userData={...s.userData},h},al=new Map;function Co(s,t="leaf"){let e=s+t,n=al.get(e);if(!n){let i=Kt(t==="needle"?5:9);n=he(128,128,(r,o,a)=>{r.clearRect(0,0,o,a);let l={r:(s>>16&255)/255,g:(s>>8&255)/255,b:(s&255)/255},u=c=>`rgb(${Math.min(255,l.r*255*c)|0},${Math.min(255,l.g*255*c)|0},${Math.min(255,l.b*255*c)|0})`;if(t==="needle")for(let c=0;c<9;c++){let h=16+i()*96,d=16+i()*96;for(let f=0;f<40;f++){let p=i()*6.283,g=8+i()*16;r.strokeStyle=u(.6+i()*.7),r.lineWidth=1.2+i()*.8,r.beginPath(),r.moveTo(h,d),r.lineTo(h+Math.cos(p)*g,d+Math.sin(p)*g),r.stroke()}}else for(let c=0;c<70;c++){let h=12+i()*104,d=12+i()*104,f=i()*6.283,p=5+i()*7;r.fillStyle=u(.55+i()*.8),r.beginPath(),r.ellipse(h,d,p,p*.5,f,0,7),r.fill()}},{rough:.9}),n.alphaTest=.5,n.side=Ee,n.userData.organic=!0,n.map.generateMipmaps=!1,n.map.minFilter=jn,al.set(e,n)}return n}function ml(s,t,e,n,i,r,o,a){let l=new Ae(1,1);l.userData.keepUV=!0;let u=Math.round(8+r*a*o*7),c=n+o*.45;for(let h=0;h<u;h++){let d=t()*6.283,f=Math.acos(1-t()*1.6),p=.5+.5*Math.sqrt(t()),g=Math.sin(f)*Math.cos(d)*p,m=Math.cos(f)*p,b=Math.sin(f)*Math.sin(d)*p,_=(.35+t()*.35)*Math.min(r,a,1.6),S=m<.3?0:m<.7?1:2,x=e+g*r*.5,y=n+m*o,v=i+b*a*.5;for(let M of[0,1.5708]){let T=Ui(l,x,y,v,_,_,_,t()*6.283+M,(t()-.5)*1.2,(t()-.5)*1.2),w=new L(x-e,(y-c)*1.5,v-i).normalize(),A=T.attributes.normal;for(let E=0;E<A.count;E++)A.setXYZ(E,w.x,w.y,w.z);s[Math.min(3,S+(t()<.25?1:0))].push(T)}}}function Io(s){let t=new DataView(s),e=t.getUint32(4,!0),n=t.getFloat32(8,!0),i=t.getFloat32(12,!0);return{n:e,spacing:n,half:i,h:new Float32Array(s,16,e*e)}}function gl(s,t,e){let n=(t+s.half)/s.spacing,i=(e+s.half)/s.spacing;if(n<0||i<0||n>s.n-1.001||i>s.n-1.001)return NaN;let r=Math.floor(n),o=Math.floor(i),a=n-r,l=i-o,u=s.n,c=s.h[o*u+r],h=s.h[o*u+r+1],d=s.h[(o+1)*u+r],f=s.h[(o+1)*u+r+1];return(c*(1-a)+h*a)*(1-l)+(d*(1-a)+f*a)*l}var Jr=class{constructor(t,e){this.near=t;this.far=e;Qe(this,"base",0);Qe(this,"override",null);Qe(this,"hole",null)}raw(t,e){let n=gl(this.near,t,e);return n!==n&&(n=gl(this.far,t,e)),n!==n&&(n=5),n}flatten(t){let e=this.near,n=e.n,i=2,r=new Uint8Array(n*n);for(let o=0;o<n;o++)for(let a=0;a<n;a++)r[o*n+a]=t(-e.half+a*e.spacing,-e.half+o*e.spacing)?1:0;for(let o=0;o<2;o++){let a=e.h.slice();for(let l=i;l<n-i;l++)for(let u=i;u<n-i;u++){if(r[l*n+u])continue;let c=0,h=0;for(let d=-i;d<=i;d++)for(let f=-i;f<=i;f++){let p=(l+d)*n+u+f;if(r[p])continue;let g=3-Math.max(Math.abs(f),Math.abs(d));c+=a[p]*g,h+=g}h&&(e.h[l*n+u]=c/h)}}}height(t,e){let n=this.raw(t,e);return this.override?this.override(t,e,n):n}};function xl(s,t,e,n,i){let r=Math.round(2*t/e)+1,o=new Float32Array(r*r*3),a=new Float32Array(r*r*2);for(let c=0;c<r;c++)for(let h=0;h<r;h++){let d=-t+h*e,f=-t+c*e,p=c*r+h,g=s.height(d,f);n>0&&Math.abs(d)<n&&Math.abs(f)<n&&(g-=i),o[p*3]=d,o[p*3+1]=g,o[p*3+2]=f,a[p*2]=h/(r-1),a[p*2+1]=1-c/(r-1)}let l=[];for(let c=0;c<r-1;c++)for(let h=0;h<r-1;h++){let d=c*r+h,f=d+1,p=d+r,g=p+1;if(s.hole){let m=-t+(h+.5)*e,b=-t+(c+.5)*e,_=e*.5;if(s.hole(m-_,b-_)||s.hole(m+_,b-_)||s.hole(m-_,b+_)||s.hole(m+_,b+_)||s.hole(m,b))continue}l.push(d,p,f,f,p,g)}let u=new Ut;return u.setAttribute("position",new ge(o,3)),u.setAttribute("uv",new ge(a,2)),u.setIndex(l),u.computeVertexNormals(),u}function Ve(s,t){let e=Math.sin(s*127.1+t*311.7)*43758.5453;return e-Math.floor(e)}function Kr(s,t){let e=Math.floor(s),n=Math.floor(t),i=s-e,r=t-n;i=i*i*(3-2*i),r=r*r*(3-2*r);let o=Ve(e,n),a=Ve(e+1,n),l=Ve(e,n+1),u=Ve(e+1,n+1);return o+(a-o)*i+(l-o)*r+(o-a-l+u)*i*r}var fd=s=>(s/=255,s<=.04045?s/12.92:Math.pow((s+.055)/1.055,2.4)),Po=s=>(s=Math.max(0,Math.min(1,s)),255*(s<=.0031308?s*12.92:1.055*Math.pow(s,1/2.4)-.055));function No(s,t,e){let n=s.width,i=s.height,r=document.createElement("canvas");r.width=n,r.height=i;let o=r.getContext("2d");o.drawImage(s,0,0);let a=o.getImageData(0,0,n,i),l=a.data,u=new Float32Array(256);for(let c=0;c<256;c++)u[c]=fd(c);for(let c=0;c<i;c++)for(let h=0;h<n;h++){let d=(c*n+h)*4,f=u[l[d]],p=u[l[d+1]],g=u[l[d+2]],m=.2126*f+.7152*p+.0722*g;f=(m+(f-m)*.8)*.9+.012,p=(m+(p-m)*.8)*.9+.013,g=(m+(g-m)*.8)*.9+.013;let b=.2126*f+.7152*p+.0722*g;if(b>.1){let _=(.1+(b-.1)*.35)/b;f*=_,p*=_,g*=_}if(t<1e3&&!(p>f*1.1&&p>g*1.06&&p>.02)){let _=-t+(h+.5)*2*t/n,S=-t+(c+.5)*2*t/i,x=Ve(Math.floor(_/3),Math.floor(S/3)),y=.95+.1*Ve(h,c),v=(.2+.035*x)*y;f=v*1.02*.8+f*.2,p=v*.8+p*.2,g=v*.94*.8+g*.2}else if(t<1e3&&(()=>{let _=-t+(h+.5)*2*t/n,S=-t+(c+.5)*2*t/i;if(_<-10||_>120||S<-50||S>35)return!1;let x=e.height(_,S);return x>4.5&&x<12})()){let _=-t+(h+.5)*2*t/n,S=-t+(c+.5)*2*t/i,x=.85+.3*Ve(h,c);if(Kr(_*.35,S*.35)>.5)f=.034*x,p=.058*x,g=.022*x;else{let v=Math.floor(e.height(_,S)*2.5)%2?1:.86;f=.13*v*x,p=.118*v*x,g=.098*v*x}}else if(t<1e3){let _=-t+(h+.5)*2*t/n,S=-t+(c+.5)*2*t/i,x=Kr(_*.22+11,S*.22+5)*.7+Kr(_*.6,S*.6)*.3,y=.8+.4*Ve(h,c);if(x>.6)f=(.045*.7+f*.3)*y,p=(.085*.7+p*.3)*y,g=(.03*.7+g*.3)*y;else if(x>.57){let v=.26*(.95+.1*Ve(h,c));f=v*1.01,p=v,g=v*.96}else{let v=Ve(Math.floor(_/3),Math.floor(S/3)),M=.95+.1*Ve(h,c),T=(.2+.035*v)*M;f=T*1.02*.85+f*.15,p=T*.85+p*.15,g=T*.94*.85+g*.15}}l[d]=Po(f),l[d+1]=Po(p),l[d+2]=Po(g),l[d+3]=255}return o.putImageData(a,0,0),r}function _l(s,t){let e=new Ie(s);e.colorSpace=Jt,e.anisotropy=8,e.name=t;let n=new re({map:e,roughness:.95,metalness:0});return n.userData.canopy=t==="photo_far",n.onBeforeCompile=i=>{i.uniforms.canSun={value:new xt(-.709,.497)},i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
      }`)},n.customProgramCacheKey=()=>"canopy",n}function yl(s,t,e,n=1){let i=new ne,r=new Ot(xl(s,5e3,25*n,630,4),_l(e,"photo_far"));r.receiveShadow=!0,i.add(r);let o=new Ot(xl(s,640,2.5*n,0,0),_l(t,"photo_near"));return o.receiveShadow=!0,i.add(o),i}var Ue=class s{constructor(t){Qe(this,"pts");Qe(this,"cum");Qe(this,"len");let e=[];for(let n of t)(!e.length||Math.hypot(n[0]-e[e.length-1][0],n[1]-e[e.length-1][1])>.05)&&e.push([n[0],n[1]]);this.pts=e,this.cum=[0];for(let n=1;n<e.length;n++)this.cum.push(this.cum[n-1]+Math.hypot(e[n][0]-e[n-1][0],e[n][1]-e[n-1][1]));this.len=this.cum[this.cum.length-1]}at(t){let e=this.cum,n=this.pts,i=1;if(t<=0)i=1;else if(t>=this.len)i=n.length-1;else{let h=1,d=e.length-1;for(;h<d;){let f=h+d>>1;e[f]<t?h=f+1:d=f}i=h}let r=n[i-1],o=n[i],a=e[i]-e[i-1]||1e-6,l=(t-e[i-1])/a,u=(o[0]-r[0])/a,c=(o[1]-r[1])/a;return{x:r[0]+(o[0]-r[0])*l,z:r[1]+(o[1]-r[1])*l,dx:u,dz:c}}dir(t,e=3){let n=this.at(t-e),i=this.at(t+e),r=Math.hypot(i.x-n.x,i.z-n.z)||1;return{dx:(i.x-n.x)/r,dz:(i.z-n.z)/r}}smooth(t=2,e=3){let n=[],i=Math.max(2,Math.ceil(this.len/t));for(let r=0;r<=i;r++){let o=this.at(this.len*r/i);n.push([o.x,o.z])}for(let r=0;r<e;r++){let o=[n[0]];for(let a=1;a<n.length-1;a++)o.push([(n[a-1][0]+2*n[a][0]+n[a+1][0])/4,(n[a-1][1]+2*n[a][1]+n[a+1][1])/4]);o.push(n[n.length-1]),n=o}return new s(n)}offset(t,e=1){let n=[],i=Math.max(2,Math.ceil(this.len/e));for(let r=0;r<=i;r++){let o=this.len*r/i,a=this.at(o),l=this.dir(o,Math.min(2,e*2)),u=typeof t=="number"?t:t(o);n.push([a.x+l.dz*u,a.z-l.dx*u])}return new s(n)}slice(t,e,n=1){let i=[],r=Math.max(1,Math.ceil(Math.abs(e-t)/n));for(let o=0;o<=r;o++){let a=this.at(t+(e-t)*o/r);i.push([a.x,a.z])}return new s(i)}reversed(){return new s([...this.pts].reverse())}project(t,e){let n=1e18,i=0,r=0;for(let o=1;o<this.pts.length;o++){let a=this.pts[o-1],l=this.pts[o],u=l[0]-a[0],c=l[1]-a[1],h=u*u+c*c||1e-9,d=((t-a[0])*u+(e-a[1])*c)/h;d=Math.max(0,Math.min(1,d));let f=a[0]+u*d,p=a[1]+c*d,g=(t-f)**2+(e-p)**2;if(g<n){n=g,i=this.cum[o-1]+Math.sqrt(h)*d;let m=Math.sqrt(h);r=((t-a[0])*c-(e-a[1])*u)/m*-1}}return{s:i,lat:-r,dist:Math.sqrt(n)}}};function Ft(s,t,e,n={}){let i=n.step??2,r=n.tile??2,o=n.s0??0,a=n.s1??s.len,l=Math.max(1,Math.ceil((a-o)/i)),u=t.length,c=n.closed?[...t,t[0]]:t,h=c.length,d=[0];for(let b=1;b<h;b++)d.push(d[b-1]+Math.hypot(c[b][0]-c[b-1][0],c[b][1]-c[b-1][1]));let f=[],p=[],g=[];for(let b=0;b<=l;b++){let _=o+(a-o)*b/l,S=s.at(_),x=s.dir(_,Math.min(3,i)),y=e(_),v=n.lateral?n.lateral(_):0;for(let M=0;M<h;M++){let T=c[M][0]+v;f.push(S.x+x.dz*T,y+c[M][1],S.z-x.dx*T),p.push(_/r,d[M]/r)}}for(let b=0;b<l;b++)for(let _=0;_<h-1;_++){let S=b*h+_,x=S+1,y=S+h,v=y+1;g.push(S,x,y,x,v,y)}let m=new Ut;return m.setAttribute("position",new at(f,3)),m.setAttribute("uv",new at(p,2)),m.setIndex(g),m.computeVertexNormals(),m}function Fe(s,t,e=0,n=s.len,i){let r=[];for(let o=e;o<=n;o+=t){let a=o+(i?i():0),l=s.at(a),u=s.dir(a,1.5);r.push({s:a,x:l.x,z:l.z,dx:u.dx,dz:u.dz})}return r}function ti(s,t){let e=[];for(let n of t){let i=n.startsWith("-"),r=s.rails.find(a=>a.id===Number(i?n.slice(1):n));if(!r)throw Error("no way "+n);let o=i?[...r.g].reverse():r.g;for(let a of o)(!e.length||Math.hypot(a[0]-e[e.length-1][0],a[1]-e[e.length-1][1])>.3)&&e.push(a)}return new Ue(e)}function bl(s){let t=ti(s,["1414342138","645982034","1565065314","638655475","638655473","137964516","171225090","143819527"]).smooth(2,4),e=ti(s,["-211148725","-1565099677","-645982052","-638655476","-638655472","-28728110","-171225087","-171225089"]).smooth(2,4),n=ti(s,["746751547","1433501319","249149387","496678289","137958727","1410539132","1410539131"]).smooth(2,4),i=ti(s,["-171216007","-1433501320","-1565444286","-645982045","-496678290","-181579928","-1410539134","-1410539133"]).smooth(2,4),r=ti(s,["-665043832","-495005748","-171491644","-495005745","171491638"]).smooth(2,4),o=ti(s,["184693566","171491642","495005747","171491643","495005746","171491641"]).smooth(2,4),a=s.water.filter(b=>b.role==="outer"),l=b=>{let _=[];for(let S of a){let x=S.g.filter(y=>y[0]>-400&&y[0]<1200&&Math.abs(y[1])<600);x.length>_.length&&b(x)&&(_=x)}return _},u=a.map(b=>b.g.filter(_=>_[0]>-400&&_[0]<1e3&&Math.abs(_[1])<600)).filter(b=>b.length>10),c=b=>{let _=b[0];for(let S of b)Math.abs(S[0])<Math.abs(_[0])&&(_=S);return _[1]};u.sort((b,_)=>c(b)-c(_));let h=b=>b[0][0]<b[b.length-1][0]?b:[...b].reverse(),d=new Ue(h(u[0])).smooth(2,2),f=new Ue(h(u[u.length-1])).smooth(2,2),p=s.platforms.filter(b=>!b.tunnel&&(b.ref==="1;2"||b.ref==="3;4")).map(b=>b.g),g=s.roads.find(b=>b.id===254325088),m=new Ue(g?[...g.g].sort((b,_)=>b[0]-_[0]):[[-60,-50],[120,4]]).smooth(2,3);return{chuoN:t,chuoS:e,sobuA:n,sobuB:i,maruA:r,maruB:o,riverN:d,riverS:f,platforms:p,sotobori:m}}var te=1.2,Do=11.1,le=Do+1.1,se=18.9,Yt={x0:-11.5,x1:10.6,z0:-46,z1:50},vl={x:10.55,z:-8,y:se+1.55,yaw:.53,pitch:-.065,fov:50};function jr(s,t){let e=(Math.imul(s,1597334677)^Math.imul(t,3812015801))>>>0;return e^=e>>>16,e=Math.imul(e,2246822519)>>>0,e^=e>>>13,(e&65535)/65535}function ni(s,t){let e=Math.floor(s),n=Math.floor(t),i=s-e,r=t-n;i=i*i*(3-2*i),r=r*r*(3-2*r);let o=jr(e,n),a=jr(e+1,n),l=jr(e,n+1),u=jr(e+1,n+1);return o+(a-o)*i+(l-o)*r+(o-a-l+u)*i*r}var cn=(s,t)=>ni(s,t)*.55+ni(s*2.1+7,t*2.1+3)*.3+ni(s*4.3+1,t*4.3+11)*.15,ve=s=>Do-6e-4*Math.max(0,s-60),ii=s=>{let t=ve(Math.min(s,60));if(s<60)return t;if(s<190){let e=(s-60)/130;return t+4.4*e*e*(3-2*e)}return t+4.4+Math.min(3.5,(s-190)*.0075)},Tt=6.3,ri=28,de=6.2,si=86;var Oe=4.1,Be=2.1,In=-1.3,Ml=new WeakMap;function ts(s){let t=Ml.get(s);if(t)return t;let e=s.riverS,n=Math.ceil(e.len/2)+1,i=new Float32Array(n);for(let o=0;o<n;o++){let a=e.at(o*2),l=s.chuoN.project(a.x,a.z).dist,u=Math.min(5.5,Math.max(1.6,l-3.4)),c=a.x<62?Math.min(1,(62-a.x)/14):a.x>112?Math.min(1,(a.x-112)/14):0;i[o]=a.x<-60||a.x>210?1.6:1.6+(u-1.6)*c*c*(3-2*c)}let r=i.map((o,a)=>{let l=0,u=0;for(let c=-3;c<=3;c++){let h=a+c;h>=0&&h<n&&(l+=i[h],u++)}return l/u});return t=o=>{let a=Math.max(0,Math.min(n-1.001,o/2)),l=Math.floor(a);return r[l]+(r[l+1]-r[l])*(a-l)},Ml.set(s,t),t}function es(s){let t=s.riverS,e=(o,a)=>{let l=p=>{let g=o.at(p);return t.project(g.x+g.dz*a,g.z-g.dx*a).lat-In},u=0,c=o.len;for(let p=0;p<50;p++){let g=(u+c)/2;o.at(g).x<70?u=g:c=g}let h=u;for(;h<o.len&&l(h)>0;)h+=.5;let d=h-.5,f=h;for(let p=0;p<30;p++){let g=(d+f)/2;l(g)>0?d=g:f=g}return(d+f)/2},n=(o,a)=>{let l=e(o,a),u=o.at(l);return t.project(u.x+u.dz*a,u.z-u.dx*a).s},i=[n(s.maruA,-Be),n(s.maruB,Be)],r=[n(s.maruA,Be),n(s.maruB,-Be)];return{h0:Math.min(...i),h1:Math.max(...i),p0:Math.min(...r),p1:Math.max(...r),cross:e}}function dd(s){let t=es(s),e=s.maruA,n=s.maruB,i=s.riverS;return r=>{if(r.x<-40||r.x>140)return!1;let o=r.y-Tt,a=i.project(r.x,r.z);if(a.s>t.h0-2.8&&a.s<t.h1+2.8&&a.lat>-8&&a.lat<4&&o>-2&&o<Oe+.85+1.6)return!0;if(o>-1&&o<3.7+.5+.6){for(let l of[e,n])if(l.project(r.x,r.z).dist<1.4+.3+.5)return!0}return!1}}function Tl(s,t){let e=(r,o,a)=>{let l=Math.ceil(r.len/2)+1,u=new Float32Array(l);for(let h=0;h<l;h++){let d=h*2,f=r.at(d),p=r.dir(d),g=0;for(let m of[7,9,11])g+=t.raw(f.x+p.dz*m*o,f.z-p.dx*m*o);u[h]=a(f.x,Math.max(te+2.2,Math.min(16,g/3)),f.z)}let c=new Float32Array(l);for(let h=0;h<l;h++){let d=0,f=0;for(let p=-4;p<=4;p++){let g=h+p;g>=0&&g<l&&(d+=u[g],f++)}c[h]=d/f}return h=>{let d=Math.max(0,Math.min(l-1.001,h/2)),f=Math.floor(d);return c[f]+(c[f+1]-c[f])*(d-f)}},n=e(s.riverN,1,(r,o)=>r<74&&r>10?4.6:o),i=e(s.riverS,-1,(r,o)=>r<205?ve(r)-.6:r<285?Math.max(o,9.6):o);return{north:n,south:i}}var Fo=90,Bo=300,Lo=1.3,Pn=1.75;function wl(s){let t=ts(s);return(e,n)=>{if(e<-120||e>700)return!1;let i=s.riverN.project(e,n),r=s.riverS.project(e,n),o=e>Fo-2&&e<Bo+2?Pn+1.6:1.2;return i.lat<o&&i.dist<120&&r.dist<120?r.lat>-Math.max(1.2,t(r.s)-.2):!1}}function Oo(s,t,e){return he(512,512,(n,i,r)=>{let o=Kt(t);n.fillStyle=s,n.fillRect(0,0,i,r);for(let a=0;a<9e3;a++){let l=o();n.fillStyle=l<.5?`rgba(0,0,0,${.04+o()*.06})`:`rgba(255,255,255,${.03+o()*.05})`,n.fillRect(o()*i,o()*r,1+o()*2.5,1+o()*2.5)}if(e){let a=r/8,l=i/5;for(let u=0;u<8;u++)for(let c=-1;c<6;c++){let h=u%2*l/2,d=o();n.fillStyle=`rgba(${d<.5?"30,28,25":"235,230,220"},${.05+o()*.08})`,n.fillRect(c*l+h+2,u*a+2,l-4,a-4),n.fillStyle="rgba(20,18,16,.45)",n.fillRect(c*l+h,u*a,l,2.5),n.fillRect(c*l+h,u*a,2.5,a)}}else{for(let a=0;a<r;a+=r/8)n.fillStyle="rgba(25,22,20,.25)",n.fillRect(0,a,i,2);for(let a=0;a<40;a++)n.fillStyle="rgba(30,28,26,.5)",n.beginPath(),n.arc(o()*i,Math.floor(o()*8)*r/8+r/16,2.5,0,7),n.fill()}ae(n,i,r,{stains:3,streaks:3.5,cracks:1.5,moss:1.5,rust:.6,seed:t+5});for(let a=0;a<70;a++){let l=o()*i,u=r*(.2+o()*.9),c=n.createLinearGradient(0,0,0,u);c.addColorStop(0,`rgba(18,18,16,${.18+o()*.25})`),c.addColorStop(1,"rgba(18,18,16,0)"),n.fillStyle=c,n.fillRect(l,0,2+o()*7,u)}},{repeat:!0,rough:.92})}var pd=null;function Al(){return pd??(pd=Oo("#57544e",12,!0))}var Sl=new Map;function md(s,t=3){let e=s+":"+t,n=Sl.get(e);if(n)return n;let i={r:(s>>16&255)/255,g:(s>>8&255)/255,b:(s&255)/255};return n=he(256,256,(r,o,a)=>{let l=Kt(t);r.clearRect(0,0,o,a);let u=(c,h=0)=>`rgb(${Math.min(255,i.r*255*c+h*10)|0},${Math.min(255,i.g*255*c+h*6)|0},${Math.min(255,i.b*255*c)|0})`;r.strokeStyle="rgba(70,60,40,.9)",r.lineWidth=1.4;for(let c=0;c<10;c++){r.beginPath();let h=l()*o,d=l()*a;r.moveTo(h,d);for(let f=0;f<5;f++)h+=(l()-.5)*60,d+=(l()-.5)*60,r.lineTo(h,d);r.stroke()}for(let c=0;c<46;c++){let h=22+l()*(o-44),d=22+l()*(a-44),f=10+l()*15,p=l()*6.283,g=.55+l()*.75,m=l()<.15?1:0;r.save(),r.translate(h,d),r.rotate(p),r.scale(1,.55+l()*.45),r.fillStyle=u(g,m),r.beginPath(),r.moveTo(0,f*.9),r.bezierCurveTo(-f*1.1,f*.3,-f*1,-f*.6,-f*.35,-f*.55),r.bezierCurveTo(-f*.2,-f*1.05,f*.2,-f*1.05,f*.35,-f*.55),r.bezierCurveTo(f*1,-f*.6,f*1.1,f*.3,0,f*.9),r.fill(),r.strokeStyle=`rgba(255,255,220,${.12+l()*.12})`,r.lineWidth=1,r.beginPath(),r.moveTo(0,f*.8),r.lineTo(0,-f*.6),r.stroke(),r.restore()}},{rough:.8}),n.alphaTest=.5,n.side=Ee,n.userData.organic=!0,n.userData.gain=2.4,n.map.generateMipmaps=!1,n.map.minFilter=jn,Sl.set(e,n),n}var Uo=new Ae(1,1);function ei(s,t,e,n,i){let r=Kt(i.seed),o=i.avoid??(()=>!1),a=i.density??2.6,l=i.scale??1,u=new Xt,c=new me,h=new Ze,d=new L,f=new L;for(let p=e;p<n;p+=.45){let g=t(p,0),m=g.h,b=Math.max(1,Math.round(m*a/2.2));for(let _=0;_<b;_++){let S=Math.min(1.08,(_+r())/b*1.08),x=S*m,y=cn(p*.07+i.seed,x*.12)*.75+cn(p*.3,x*.3)*.25,v=cn(p*.022+i.seed*1.3,x*.05+2),M=cn(p*.05+7+i.seed,x*.09+5),T=cn(p*.06+11,x*.11+i.seed),w=i.cover-(S<.15?(.15-S)*2.5:0)-(v>.55?(v-.55)*2.4:0);if(y>w)continue;let A=.12+1*Math.pow(Math.max(0,(w-y)/Math.max(.05,w)),.7)*(.6+.8*cn(p*.15+3,x*.2+9)),E=t(p+(r()-.5)*.4,S),R=A>.55?3:A>.3?2:1;for(let P=0;P<R;P++){let C=A*(P+.4+r()*.6)/R,N=(.55+r()*.65)*l*(P===R-1?1.15:.9);d.copy(E.p).addScaledVector(E.n,C),d.y+=(r()-.5)*.3;let I=Math.atan2(E.n.x,E.n.z)+(r()-.5)*1.4;h.set(-(.2+r()*.9),I,(r()-.5)*3,"YXZ"),c.setFromEuler(h),f.set(N,N,N),u.compose(d,c,f);let D=Uo.clone().applyMatrix4(u),F=new L().copy(E.n).multiplyScalar(.8).add(new L(r()-.5,.55+r()*.3,r()-.5).multiplyScalar(.6)).normalize(),G=D.attributes.normal;for(let $=0;$<G.count;$++)G.setXYZ($,F.x,F.y,F.z);D.userData.keepUV=!0;let Y=P<R-1?0:r()<.12?3:S>.6||r()<.45?2:1;P===R-1&&(M<.36||S<.35&&r()<.6-S?Y=r()<.6?4:0:T>.64&&r()<.55&&(Y=5)),o(d)||s[Y].push(D)}if(i.curtains&&_===b-1&&cn(p*.045+i.seed*3,1.7)>1-i.curtains){let P=Math.min(m*.7,2.5+cn(p*.13,4.1)*6);for(let C=0;C<P;C+=.32){let N=t(p+(r()-.5)*.8,1-C/m),I=.25+.75*Math.sin(Math.PI*Math.min(1,C/P))*(.6+.6*cn(p*.3,C*.2));for(let D=0;D<3;D++){d.copy(N.p).addScaledVector(N.n,I*(.5+r()*.7)),d.y+=(r()-.5)*.25,h.set(-(.1+r()*.6),Math.atan2(N.n.x,N.n.z)+(r()-.5)*1.6,(r()-.5)*3,"YXZ"),c.setFromEuler(h),f.setScalar((.6+r()*.5)*l),u.compose(d,c,f);let F=Uo.clone().applyMatrix4(u);F.userData.keepUV=!0;let G=new L(N.n.x,.5+r()*.4,N.n.z).normalize(),Y=F.attributes.normal;for(let $=0;$<Y.count;$++)Y.setXYZ($,G.x,G.y,G.z);o(d)||s[r()<.25?3:r()<.8?2:1].push(F)}}}if(i.drape&&S>.92&&r()<i.drape)for(let P=0;P<3;P++){let C=t(p+(r()-.5)*.6,1-P*.07-r()*.05);d.copy(C.p).addScaledVector(C.n,.25+r()*.2),h.set(-.1,Math.atan2(C.n.x,C.n.z)+(r()-.5),(r()-.5)*2,"YXZ"),c.setFromEuler(h),f.setScalar(.6+r()*.4),u.compose(d,c,f);let N=Uo.clone().applyMatrix4(u);N.userData.keepUV=!0;let I=N.attributes.normal;for(let D=0;D<I.count;D++)I.setXYZ(D,C.n.x,.3,C.n.z);o(d)||s[1].push(N)}}}}function He(s,t,e,n=1500){for(let i=0;i<e.length;i+=n){let r=bn(e.slice(i,i+n).map(o=>o.index?o.toNonIndexed():o),!1);if(r){let o=new Ot(r,t);o.castShadow=!0,o.receiveShadow=!0,s.add(o)}}}function Cn(s,t,e,n,i,r,o,a,l){let u=typeof r=="number"?()=>r:r,c=[],h=[],d=[],f=7,p=Math.ceil((i-n)/1.5);for(let v=0;v<=p;v++){let M=n+(i-n)*v/p,T=s.at(M),w=s.dir(M,2),A=w.dz*t,E=-w.dx*t,R=e(M),P=u(M);for(let C=0;C<=f;C++){let N=l?Math.max(te-1.5,l[0]):te-1.5,I=l?Math.min(R,l[1]):R,D=N+(I-N)*C/f,F=(D-(te-1.5))/(R-(te-1.5)),G=P*Math.pow(Math.max(0,F),1.3);c.push(T.x+A*G,D,T.z+E*G),h.push(M/4,D/4)}}let g=f+1;for(let v=0;v<p;v++)for(let M=0;M<f;M++){let T=v*g+M,w=T+1,A=T+g,E=A+1;t>0?d.push(T,A,w,w,A,E):d.push(T,w,A,w,E,A)}let m=new Ut;m.setAttribute("position",new at(c,3)),m.setAttribute("uv",new at(h,2)),m.setIndex(d),m.computeVertexNormals();let b=new ne;if(b.add(new Ot(m,o)),l&&l[1]<99)return b;let _=[],S=[],x=[];for(let v=0;v<=p;v++){let M=n+(i-n)*v/p,T=s.at(M),w=s.dir(M,2),A=w.dz*t,E=-w.dx*t,R=e(M),P=u(M);for(let C of[P-.05,P+.45,P+3])_.push(T.x+A*C,R+(C<P+.4?.05:0),T.z+E*C),S.push(M/2,C/2)}for(let v=0;v<p;v++)for(let M=0;M<2;M++){let T=v*3+M,w=T+1,A=T+3,E=A+1;t>0?x.push(T,A,w,w,A,E):x.push(T,w,A,w,E,A)}let y=new Ut;return y.setAttribute("position",new at(_,3)),y.setAttribute("uv",new at(S,2)),y.setIndex(x),y.computeVertexNormals(),b.add(new Ot(y,a)),b}function Qr(s,t,e,n){let i=typeof n=="number"?()=>n:n;return(r,o)=>{let a=i(r),l=s.at(r),u=s.dir(r,2),c=u.dz*t,h=-u.dx*t,d=e(r),f=te-.2,p=f+(d-f)*Math.min(1,o),g=a*Math.pow(Math.min(1,(p-(te-1.5))/(d-(te-1.5))),1.3);return{p:new L(l.x+c*g,p,l.z+h*g),n:new L(-c,0,-h),h:d-f}}}var gd=()=>{let s=new re({color:2304539,roughness:.04,metalness:0});return s.userData.water=!0,s.name="water",s};function xd(s){let t=s.riverN,e=s.riverS,n=[],i=[],r=[],o=Math.ceil(t.len/2);for(let u=0;u<=o;u++){let c=t.at(t.len*u/o),h=e.project(c.x,c.z),d=e.at(h.s);for(let[f,p]of[[c,0],[d,1]]){let g=(c.x+d.x)/2,m=(c.z+d.z)/2,b=f.x-g,_=f.z-m,S=Math.hypot(b,_)||1;n.push(f.x+b/S*.6,te,f.z+_/S*.6),i.push(f.x/8,f.z/8)}}for(let u=0;u<o;u++){let c=u*2,h=c+1,d=c+2,f=c+3;r.push(c,h,d,h,f,d)}let a=new Ut;return a.setAttribute("position",new at(n,3)),a.setAttribute("uv",new at(i,2)),a.setIndex(r),a.computeVertexNormals(),a.attributes.normal.getY(0)<0&&(a.setIndex(r.map((u,c)=>r[c-c%3+[0,2,1][c%3]])),a.computeVertexNormals()),a}function El(s,t){let e=new ne;e.add(new Ot(xd(s),gd()));let n=Oo("#8d8a82",11,!0),i=Oo("#7f7c75",23,!1),r=fe("#8f8b83",!1),o=s.riverN.project(-110,-45).s,a=s.riverN.project(680,300).s,l=s.riverS.project(-110,-30).s,u=s.riverS.project(680,320).s,c=(S,x)=>{let y=0,v=S.len;for(let M=0;M<40;M++){let T=(y+v)/2;S.at(T).x<x?y=T:v=T}return y},h=c(s.riverN,Fo),d=c(s.riverN,Bo);e.add(Cn(s.riverN,1,t.north,o,h,.9,n,r)),e.add(Cn(s.riverN,1,t.north,d,a,.9,n,r));{let S=A=>t.north(A)-Lo;e.add(Cn(s.riverN,1,S,h,d,.25,n,fe("#6f6a60",!1)));let x=[[Pn,-Lo-.05],[Pn,.55],[Pn+.3,.55],[Pn+.3,0],[Pn+1.8,0]],y=Ft(s.riverN,x,A=>t.north(A),{s0:h,s1:d,step:1.5,tile:2});e.add(new Ot(y,r));let v=Kt(91),M=[12888168,11045458,14205064,9731662],T=[7109180,5793838],w=[[],[],[],[],[],[]];for(let A=h+1;A<d-1;A+=.45+v()*.9){if(ni(A*.08,3)<.25)continue;let E=s.riverN.at(A),R=s.riverN.dir(A,2),P=.55+v()*(Pn-.8),C=S(A)+.05,N=E.x+R.dz*P,I=E.z-R.dx*P,D=v()<.6,F=D?18+Math.floor(v()*14):7+Math.floor(v()*7),G=D?1.2+v()*.9:.3+v()*.4;for(let Y=0;Y<F;Y++){let $=v()*6.283,tt=(v()*.6+.1)*(D?1:.6),U=.03+v()*.03,z=G*(.6+v()*.5),gt=N+(v()-.5)*.3,Et=I+(v()-.5)*.3,Pt=gt+Math.cos($)*z*tt,Ct=Et+Math.sin($)*z*tt,zt=-Math.sin($)*U,Dt=Math.cos($)*U,$t=w[v()<(D?.8:.4)?Math.floor(v()*4):4+Math.floor(v()*2)],Lt=[gt-zt,C,Et-Dt,gt+zt,C,Et+Dt,Pt,C+z*(1-tt*tt*.5),Ct];$t.push(...Lt,Lt[0],Lt[1],Lt[2],Lt[6],Lt[7],Lt[8],Lt[3],Lt[4],Lt[5])}}w.forEach((A,E)=>{if(!A.length)return;let R=new Ut;R.setAttribute("position",new at(A,3)),R.computeVertexNormals(),R.setAttribute("uv",new at(new Float32Array(A.length/3*2),2));let P=new re({color:E<4?M[E]:T[E-4],roughness:.9});P.userData.weather=0,e.add(new Ot(R,P))})}let f=ts(s);{let S=es(s);e.add(Cn(s.riverS,-1,t.south,l,S.h0,f,i,r)),e.add(Cn(s.riverS,-1,t.south,S.h1,u,f,i,r)),e.add(Cn(s.riverS,-1,t.south,S.h0,S.h1,1.6,i,r,[te-1.5,Tt-.75])),e.add(Cn(s.riverS,-1,t.south,S.h0,S.h1,1.6,i,r,[Tt+Oe,999]))}{let S=Qr(s.riverS,-1,t.south,f),x=[];for(let y=s.riverS.project(-30,0).s;y<s.riverS.project(215,100).s;y+=5.5){let v=S(y,0),M=S(y,.86),T=v.p.clone().add(M.p).multiplyScalar(.5).addScaledVector(v.n,.12),w=v.p.distanceTo(M.p),A=new kt(1.1,w,.45),E=M.p.clone().sub(v.p).normalize(),R=new me().setFromRotationMatrix(new Xt().makeBasis(new L().crossVectors(E,v.n).normalize(),E,v.n));A.applyQuaternion(R),A.translate(T.x,T.y,T.z);let P=A.attributes.position,C=A.attributes.uv;for(let N=0;N<P.count;N++)C.setXY(N,(P.getX(N)+P.getZ(N))/4,P.getY(N)/4);x.push(A.toNonIndexed())}He(e,fe("#a29e95"),x)}let p=[6319142,8295474,11189316,13153362,4082722,11840632],g=[[],[],[],[],[],[]],m=Qr(s.riverS,-1,t.south,f),b=Qr(s.riverN,1,t.north,.9),_=dd(s);ei(g,m,s.riverS.project(-40,0).s,s.riverS.project(300,170).s,{cover:.76,seed:5,drape:.6,density:2.6,curtains:.45,avoid:_}),ei(g,m,s.riverS.project(300,170).s,s.riverS.project(560,320).s,{cover:.42,seed:6,density:1.6,avoid:_}),ei(g,b,s.riverN.project(-30,-25).s,s.riverN.project(80,15).s,{cover:.55,seed:7,drape:.3,avoid:_});{let S=(M,T)=>{let w=0,A=M.len;for(let E=0;E<40;E++){let R=(w+A)/2;M.at(R).x<T?w=R:A=R}return w},x=S(s.riverN,Fo),y=S(s.riverN,Bo),v=Qr(s.riverN,1,M=>t.north(M)-Lo,.25);ei(g,b,s.riverN.project(80,15).s,x,{cover:.38,seed:8,density:1.8,avoid:_}),ei(g,v,x,y,{cover:.3,seed:9,density:1.6,avoid:_}),ei(g,b,y,s.riverN.project(560,290).s,{cover:.38,seed:10,density:1.8,avoid:_})}return console.log("ivy cards",g.map(S=>S.length).join(" ")),g.forEach((S,x)=>He(e,md(p[x],3+x),S)),e.traverse(S=>{S instanceof Ot&&(S.receiveShadow=!0,S.castShadow=!0)}),e}var qt=(s,t)=>{let e=0,n=s.len;for(let i=0;i<40;i++){let r=(e+n)/2;s.at(r).x<t?e=r:n=r}return(e+n)/2},Z=(s,t,e)=>{e.attributes.uv||e.setAttribute("uv",new at(new Float32Array(e.attributes.position.count*2),2));let n=s.get(t);n||(n=[],s.set(t,n)),n.push(e)},Wt=(s,t,e,n,i,r,o=0,a=0,l=0)=>{let u=new kt(s,t,e);return u.rotateZ(l),u.rotateX(a),u.rotateY(o),u.translate(n,i,r),u},Je=(s,t,e,n=4)=>{let i=new L().subVectors(t,s),r=new oe(e,e,i.length(),n,1,!0);return r.applyQuaternion(new me().setFromUnitVectors(new L(0,1,0),i.clone().normalize())),r.translate((s.x+t.x)/2,(s.y+t.y)/2,(s.z+t.z)/2),r},Se=(s,t)=>Math.atan2(s,t);function Me(s,t,e,n,i){let r=new L().subVectors(t,s),o=r.length();r.divideScalar(o);let a=i.clone().addScaledVector(r,-i.dot(r));a.lengthSq()<1e-6&&a.set(0,1,0).addScaledVector(r,-r.y),a.normalize();let l=new L().crossVectors(r,a),u=new kt(e,n,o);return u.applyMatrix4(new Xt().makeBasis(a,l,r).setPosition((s.x+t.x)/2,(s.y+t.y)/2,(s.z+t.z)/2)),u}var Fi=312,Bi=36,_d=()=>({ballast:Mt(11046522,{map:"ballast_light",rough:.95}),ballastDark:Mt(4866619,{map:"ballast",rough:.95}),sleeper:fe("#7a756e",!1),rail:Mt(6109736,{rough:.8,metal:.3}),head:Mt(12105392,{rough:.25,metal:.9}),steel:ul("#7c8480"),galv:Mt(13948626,{rough:.45,metal:.25}),wire:Mt(2762274,{rough:.5,metal:.6}),copper:Mt(5982776,{rough:.45,metal:.7}),insul:Mt(7031354,{rough:.4}),fence:Mt(7106668,{rough:.6,metal:.4}),conc:fe("#a19d95"),concDark:fe("#7c7871",!1),girder:(()=>{let s=he(256,256,(t,e,n)=>{t.fillStyle="#f3f2ee",t.fillRect(0,0,e,n);let i=t.createLinearGradient(0,0,0,n);i.addColorStop(0,"rgba(255,255,255,.05)"),i.addColorStop(1,"rgba(90,86,80,.06)"),t.fillStyle=i,t.fillRect(0,0,e,n),ae(t,e,n,{stains:.06,streaks:.08,rust:0,seed:71}),t.fillStyle="rgba(60,55,50,.16)",t.fillRect(0,0,1.5,n),t.fillStyle="rgba(255,255,255,.25)",t.fillRect(2,0,1,n)},{repeat:!0,rough:.3});return s.userData.weather=.08,s.userData.gain=1.7,s})(),archGreen:(()=>{let s=he(128,128,(t,e,n)=>{t.fillStyle="#4f8c62",t.fillRect(0,0,e,n),ae(t,e,n,{stains:.4,rust:.15,streaks:.3,seed:13})},{repeat:!0,rough:.5,metal:.15});return s.userData.weather=.1,s})(),blue:he(128,128,(s,t,e)=>{s.fillStyle="#4f6b80",s.fillRect(0,0,t,e),ae(s,t,e,{stains:1,rust:1.2,streaks:1,seed:19})},{repeat:!0,rough:.65,metal:.2}),brick:he(256,256,(s,t,e)=>{let n=Kt(33);s.fillStyle="#5b3a2e",s.fillRect(0,0,t,e);for(let i=0;i<16;i++)for(let r=-1;r<9;r++){let o=n();s.fillStyle=`rgb(${120+o*50|0},${62+o*30|0},${48+o*20|0})`,s.fillRect(r*32+i%2*16+1,i*16+1,30,14)}ae(s,t,e,{stains:2.5,streaks:2,seed:35})},{repeat:!0,rough:.9}),asphalt:qr("#bcae98"),paving:(()=>{let s=he(512,512,(t,e,n)=>{let i=Kt(57);t.fillStyle="#ab9686",t.fillRect(0,0,e,n);for(let r=0;r<16;r++)for(let o=0;o<16;o++){let a=i();t.fillStyle=`rgba(${a<.5?"255,255,255":"70,66,60"},${.02+i()*.05})`,t.fillRect(r*32,o*32,32,32)}for(let r=0;r<4e3;r++)t.fillStyle=`rgba(${i()<.5?"255,255,255":"40,38,34"},${i()*.08})`,t.fillRect(i()*e,i()*n,1.5,1.5);ae(t,e,n,{stains:.5,gum:.35,seed:58});for(let r=0;r<=16;r++)t.fillStyle="rgba(70,68,64,.35)",t.fillRect(r*32-.75,0,1.5,n),t.fillRect(0,r*32-.75,e,1.5)},{repeat:!0,rough:.85});return s.userData.weather=.25,s})(),platSide:fe("#8d8981"),white:Mt(15000284,{rough:.8}),yellow:Mt(14463532,{rough:.75}),canopyRoof:Mt(5198162,{rough:.6,metal:.3}),canopyUnder:Mt(14276300,{rough:.8}),column:Mt(14207370,{rough:.6,metal:.1}),lamp:(()=>{let s=Mt(16776175,{emissive:16774364,glow:1.6,rough:.5});return s.userData.clean=!0,s})(),red:Mt(10107692,{rough:.7}),dark:Mt(789774,{rough:.95})});function ns(s,t,e,n,i,r,o={}){let a=(o.gauge??1.067)/2+0,l=o.gauge&&o.gauge>1.3?2.4:2;o.ballast!==!1&&Z(s,t.ballast,Ft(e,[[2.2,-.85],[1.45,-.33],[-1.45,-.33],[-2.2,-.85]],r,{s0:n,s1:i,step:3,tile:3}));let u=o.detail!==!1;if(o.sleepers!==!1&&u)for(let c of Fe(e,.62,Math.min(n,i)+.3,Math.max(n,i))){let h=Wt(l,.16,.24,c.x,r(c.s)-.24,c.z,Se(c.dx,c.dz));Z(s,t.sleeper,h)}for(let c of[a,-a])Z(s,t.rail,Ft(e,[[.07,-.17],[.07,-.15],[.012,-.13],[.012,-.04],[-.012,-.04],[-.012,-.13],[-.07,-.15],[-.07,-.17]].map(([h,d])=>[h+c,d]),r,{s0:n,s1:i,step:4,tile:4})),Z(s,t.head,Ft(e,[[.034,-.04],[.034,0],[-.034,0],[-.034,-.04]].map(([h,d])=>[h+c,d]),r,{s0:n,s1:i,step:4,tile:4,closed:!1}));if(o.third&&(Z(s,t.steel,Ft(e,[[.05,-.02],[.05,.12],[-.05,.12],[-.05,-.02]].map(([c,h])=>[c+o.third,h]),r,{s0:n,s1:i,step:4})),Z(s,t.sleeper,Ft(e,[[.16,.2],[.16,.24],[-.14,.24],[-.14,.2]].map(([c,h])=>[c+o.third,h]),r,{s0:n,s1:i,step:4,closed:!0})),u))for(let c of Fe(e,5,n+1,i))Z(s,t.steel,Wt(.08,.4,.12,c.x+c.dz*o.third,r(c.s)+.02,c.z-c.dx*o.third,Se(c.dx,c.dz)))}var Rl=s=>ii(s);function zo(s,t,e,n,i,r,o,a,l){let u=Kt(41),c=Fe(a,o,n,i),h=[];for(let d of c){let f=d.dz,p=-d.dx,g=e.map(v=>{let M=v.project(d.x,d.z);return M.dist<12?(v.at(M.s).x-d.x)*f+(v.at(M.s).z-d.z)*p:NaN}).filter(v=>v===v);if(!g.length)continue;let m=Math.min(...g)-3.1,b=Math.max(...g)+3.1,_=r(d.x)-.4,S=7,x=(v,M)=>new L(d.x+f*v,_+M,d.z+p*v),y=Math.abs(d.x-Fi)<Bi-2&&a.project(d.x,d.z).dist<12&&r===Rl;for(let v of y?[]:[m,b]){Z(s,t.galv,Wt(.32,S,.22,d.x+f*v,_+S/2,d.z+p*v,Se(d.dx,d.dz))),Z(s,t.concDark,Wt(.7,.5,.7,d.x+f*v,_+.1,d.z+p*v,Se(d.dx,d.dz)));for(let M=.6;M<S-.4;M+=.55)Z(s,t.galv,Je(x(v-.14,M),x(v+.14,M+.5),.018))}for(let v of[S-.15,S-.85])Z(s,t.galv,Je(x(m,v),x(b,v),.05,5));for(let v=m;v<b-.6;v+=.7)Z(s,t.galv,Je(x(v,S-.85),x(v+.7,S-.15),.02));h.push(g.map(v=>({x:d.x+f*v,z:d.z+p*v})));for(let v of g)Z(s,t.galv,Je(x(v+.2,S-.85),x(v+.2,5.95),.03)),Z(s,t.insul,Je(x(v+.2,6.2),x(v+.2,5.85),.05,6)),Z(s,t.galv,Je(x(v+.2,5.85),x(v,5.25),.022))}for(let d of e){let f=d.project(a.at(n).x,a.at(n).z).s,p=d.project(a.at(i).x,a.at(i).z).s,g=2.5,m=null,b=null;for(let _=f;_<=p;_+=g){let S=d.at(_),x=r(S.x),y=(_-f)%o/o,v=4*y*(1-y)*.55,M=Math.sin((_-f)/o*Math.PI)*.2,T=d.dir(_),w=T.dz,A=-T.dx,E=new L(S.x+w*M*.3,x+6.35-v,S.z+A*M*.3),R=new L(S.x+w*M,x+5.1,S.z+A*M);m&&(Z(s,t.wire,Je(m,E,.014,3)),Z(s,t.copper,Je(b,R,.012,3))),Math.round(_/g)%2===0&&Z(s,t.wire,Je(E,R,.005,3)),m=E,b=R}}}function yd(s,t,e,n){for(let i of e.platforms){let r=i.slice(0,-1),o=new De(r.map(I=>new xt(I[0],-I[1]))),a=new Ge(o,{depth:le-(ve(0)-1.2),bevelEnabled:!1});a.rotateX(-Math.PI/2),a.translate(0,ve(0)-1.2,0);let l=a.attributes.position,u=a.attributes.uv,c=a.attributes.normal;for(let I=0;I<l.count;I++)Math.abs(c.getY(I))>.5?u.setXY(I,l.getX(I)/5,l.getZ(I)/5):u.setXY(I,(l.getX(I)+l.getZ(I))/3,l.getY(I)/3);let h=a.clone(),d=a.clone(),f=(I,D)=>{let F=I.toNonIndexed(),G=F.attributes.position,Y=F.attributes.normal,$=F.attributes.uv,tt=[],U=[],z=[];for(let Et=0;Et<G.count;Et+=3)if(Y.getY(Et)>.5===D)for(let Ct=0;Ct<3;Ct++)tt.push(G.getX(Et+Ct),G.getY(Et+Ct),G.getZ(Et+Ct)),U.push(Y.getX(Et+Ct),Y.getY(Et+Ct),Y.getZ(Et+Ct)),z.push($.getX(Et+Ct),$.getY(Et+Ct));let gt=new Ut;return gt.setAttribute("position",new at(tt,3)),gt.setAttribute("normal",new at(U,3)),gt.setAttribute("uv",new at(z,2)),gt};n.add(new Ot(f(d,!1),t.platSide));let p=0,g=1,m=0;for(let I=0;I<r.length;I++){let D=r[I],F=r[(I+1)%r.length],G=Math.hypot(F[0]-D[0],F[1]-D[1]);G>p&&(p=G,g=(F[0]-D[0])/G,m=(F[1]-D[1])/G)}let b=0,_=0;for(let I of r)b+=I[0],_+=I[1];b/=r.length,_/=r.length;let S=1e9,x=-1e9,y=1e9,v=-1e9;for(let I of r){let D=(I[0]-b)*g+(I[1]-_)*m,F=-(I[0]-b)*m+(I[1]-_)*g;S=Math.min(S,D),x=Math.max(x,D),y=Math.min(y,F),v=Math.max(v,F)}let M=Se(g,m),T=(I,D)=>({x:b+g*I-m*D,z:_+m*I+g*D}),w=x-S,A=v-y;for(let I of[y,v]){let D=T((S+x)/2,I-Math.sign(I)*.15),F=T((S+x)/2,I-Math.sign(I)*.9);Z(s,t.white,Wt(.18,.02,w-1,D.x,le+.01,D.z,M)),Z(s,t.yellow,Wt(.3,.02,w-1,F.x,le+.012,F.z,M))}let E=I=>{let D=1e9,F=-1e9;for(let G=0;G<r.length;G++){let Y=r[G],$=r[(G+1)%r.length],tt=(Y[0]-b)*g+(Y[1]-_)*m,U=($[0]-b)*g+($[1]-_)*m;if((tt-I)*(U-I)>0||tt===U)continue;let z=(I-tt)/(U-tt),gt=-(Y[0]-b)*m+(Y[1]-_)*g,Et=-($[0]-b)*m+($[1]-_)*g,Pt=gt+(Et-gt)*z;D=Math.min(D,Pt),F=Math.max(F,Pt)}return D<F?[(D+F)/2,F-D]:[(y+v)/2,A]};{let I=[],D=[],F=[],$=(U,z)=>{let gt=T(U,z);return[gt.x,le,gt.z]};for(let U=S;U<x-.001;U+=1.5){let z=Math.min(x,U+1.5),[gt,Et]=E(U+.01),[Pt,Ct]=E(z-.01);for(let zt=0;zt<6;zt++){let Dt=gt-Et/2+Et*zt/6,$t=gt-Et/2+Et*(zt+1)/6,Lt=Pt-Ct/2+Ct*zt/6,ce=Pt-Ct/2+Ct*(zt+1)/6,V=[$(U,Dt),$(z,Lt),$(z,ce),$(U,$t)];for(let it of[0,2,3,0,1,2])I.push(...V[it]),D.push(0,1,0),F.push(V[it][0]/5,V[it][2]/5)}}let tt=new Ut;tt.setAttribute("position",new at(I,3)),tt.setAttribute("normal",new at(D,3)),tt.setAttribute("uv",new at(F,2));{let U=tt.attributes.position,z=new L,gt=new L,Et=new L;for(let Pt=0;Pt<U.count;Pt+=3)z.fromBufferAttribute(U,Pt),gt.fromBufferAttribute(U,Pt+1),Et.fromBufferAttribute(U,Pt+2),(gt.z-z.z)*(Et.x-z.x)-(gt.x-z.x)*(Et.z-z.z)<0&&(U.setXYZ(Pt+1,Et.x,Et.y,Et.z),U.setXYZ(Pt+2,gt.x,gt.y,gt.z))}n.add(new Ot(tt,t.paving))}let R=S+3,P=x-3,C=fl("#8a725c",10,{roof:!0}),N=4.5;for(let I=R;I<P-.1;I+=N){let D=Math.min(P,I+N),F=(I+D)/2,[G,Y]=E(I),[$,tt]=E(D),[U,z]=E(F),gt=T(I,G),Et=T(D,$),Pt=Et.x-gt.x,Ct=Et.z-gt.z,zt=Math.hypot(Pt,Ct),Dt=Se(Pt/zt,Ct/zt),$t={x:(gt.x+Et.x)/2,z:(gt.z+Et.z)/2},Lt=Math.max(2.5,Math.min(Y,tt,z));for(let V of[-1,1]){let it=(Lt-.1)/2,st=new kt(it,.1,zt+.05);st.translate(V*it/2,0,0),st.rotateZ(V*.07),st.translate(0,le+3.62,0),dl(st,2),st.rotateY(Dt),st.translate($t.x,0,$t.z),Z(s,C,st);let _t=Math.cos(Dt)*V*it,vt=-Math.sin(Dt)*V*it;Z(s,t.steel,Wt(.1,.38,zt+.05,$t.x+_t,le+3.7,$t.z+vt,Dt))}Z(s,t.canopyUnder,Wt(Lt-.4,.04,zt+.05,$t.x,le+3.46,$t.z,Dt));for(let V of[-Lt*.22,Lt*.22]){let it=Math.cos(Dt)*V,st=-Math.sin(Dt)*V;Z(s,t.lamp,Wt(.12,.05,1.2,$t.x+it,le+3.42,$t.z+st,Dt))}let ce=Math.round((I-R)/N);if(ce%2===0){let V=T(I,G);if(Z(s,t.column,Wt(.3,3.4,.3,V.x,le+1.7,V.z,Dt)),Z(s,t.red,Wt(.34,.5,.34,V.x,le+.25,V.z,Dt)),Z(s,t.steel,Wt(Y-.6,.25,.2,V.x,le+3.35,V.z,Dt)),ce%8!==6)for(let it of[-1,1]){let st=E(I+3.2)[0]+it*.45,_t=T(I+3.2,st),vt=Math.cos(Dt)*it*.2,lt=-Math.sin(Dt)*it*.2;Z(s,t.red,Wt(.42,.08,2.2,_t.x,le+.42,_t.z,Dt)),Z(s,t.red,Wt(.06,.4,2.2,_t.x-vt,le+.66,_t.z-lt,Dt)),Z(s,t.steel,Wt(.3,.38,.06,_t.x,le+.19,_t.z,Dt))}if(ce%4===2){let it=T(I+2,E(I+2)[0]);Z(s,t.white,Wt(.08,.45,1.8,it.x,le+2.95,it.z,Dt)),Z(s,t.dark,Wt(.09,.1,1.8,it.x,le+3.1,it.z,Dt))}ce%8===4&&Z(s,t.yellow,Wt(.42,1.1,.06,V.x,le+1.9,V.z,Dt))}}}}function bd(s,t,e,n){let i=e.maruA,r=e.maruB,o=qt(i,ri)-12,a=qt(i,si)+24,l=qt(r,ri)-12,u=qt(r,si+4)+22,c=new Ue(i.pts.map((g,m)=>{let b=r.at(r.project(g[0],g[1]).s);return[(g[0]+b.x)/2,(g[1]+b.z)/2]})).smooth(1.5,3),h=(g,m)=>{let b=e.riverN.project(g,m),_=e.riverS.project(g,m);return b.lat<.5&&_.lat>-.5},d=()=>Tt;for(let[g,m,b]of[[i,o,a],[r,l,u]])ns(s,t,g,m,b,d,{third:-1.45,gauge:1.435});{let g=c.project(i.at(o).x,i.at(o).z).s,m=c.project(i.at(a).x,i.at(a).z).s;Z(s,t.ballast,Ft(c,[[3.2,-.44],[-3.2,-.44]],()=>Tt,{s0:Math.min(g,m),s1:Math.max(g,m),step:2,tile:3}))}{let g=e.riverN,m=g.project(12,-30).s,b=g.project(76,0).s,_=Math.min(m,b),S=Math.max(m,b),x=[],y=[],v=[],M=D=>{let F=g.at(D),G=F.dz,Y=-F.dx,$=Math.min(i.project(F.x,F.z).dist,r.project(F.x,F.z).dist),tt=Math.max(1.2,Math.min(13,$-2.2));return[{x:F.x+G*(tt+.8),z:F.z+Y*(tt+.8),y:Tt-.42},{x:F.x+G*tt,z:F.z+Y*tt,y:Tt-.42},{x:F.x-G*.05,z:F.z-Y*.05,y:4.64}]},T=M(_),w=_;v.push(T[1]);for(let D=_+1.5;D<=S+1e-6;D+=1.5){let F=M(D);for(let G=0;G<2;G++){let Y=T[G],$=T[G+1],tt=F[G],U=F[G+1],z=Math.hypot($.x-Y.x,$.y-Y.y,$.z-Y.z)/3,gt=G?.27:0;x.push(Y.x,Y.y,Y.z,tt.x,tt.y,tt.z,$.x,$.y,$.z,$.x,$.y,$.z,tt.x,tt.y,tt.z,U.x,U.y,U.z),y.push(w/3,gt,D/3,gt,w/3,gt+z,w/3,gt+z,D/3,gt,D/3,gt+z)}v.push(F[1]),T=F,w=D}let A=new Ut;if(A.setAttribute("position",new at(x,3)),A.setAttribute("uv",new at(y,2)),A.computeVertexNormals(),A.attributes.normal.getY(0)<0){let D=A.attributes.position;for(let F=0;F<D.count;F+=3){for(let Y of[0,1,2]){let $=D.getComponent(F+1,Y);D.setComponent(F+1,Y,D.getComponent(F+2,Y)),D.setComponent(F+2,Y,$)}let G=A.attributes.uv;for(let Y of[0,1]){let $=G.getComponent(F+1,Y);G.setComponent(F+1,Y,G.getComponent(F+2,Y)),G.setComponent(F+2,Y,$)}}A.computeVertexNormals()}Z(s,Al(),A);let E=Mt(13159110,{rough:.5,metal:.3}),R=he(64,64,(D,F,G)=>{D.clearRect(0,0,F,G),D.strokeStyle="rgba(150,154,150,1)",D.lineWidth=2.2;for(let Y=-F;Y<F*2;Y+=11)D.beginPath(),D.moveTo(Y,0),D.lineTo(Y+G,G),D.stroke(),D.beginPath(),D.moveTo(Y,G),D.lineTo(Y+G,0),D.stroke()},{repeat:!0});R.transparent=!0,R.alphaTest=.3,R.side=Ee;let P=[],C=[],N=0;for(let D=0;D+1<v.length;D++){let F=v[D],G=v[D+1],Y=Math.hypot(G.x-F.x,G.z-F.z),$=Se(G.x-F.x,G.z-F.z);for(let gt of[1.6,.12])Z(s,E,Wt(.05,.05,Y+.02,(F.x+G.x)/2,F.y+gt,(F.z+G.z)/2,$));Z(s,E,Wt(.07,1.62,.07,F.x,F.y+.81,F.z));let tt=F.y+.15,U=F.y+1.58,z=N+Y/.45;P.push(F.x,tt,F.z,G.x,tt,G.z,F.x,U,F.z,F.x,U,F.z,G.x,tt,G.z,G.x,U,G.z),C.push(N,0,z,0,N,3.2,N,3.2,z,0,z,3.2),N=z}let I=new Ut;I.setAttribute("position",new at(P,3)),I.setAttribute("uv",new at(C,2)),I.computeVertexNormals(),Z(s,R,I)}let f=-1,p=-1;for(let g=0;g<c.len;g+=.5){let m=c.at(g);h(m.x,m.z)&&(f<0&&(f=g),p=g)}f-=2.5,p+=2.5;{let S=[[4.4,.12]];for(let x=0;x<=5;x++){let y=x/5*Math.PI/2;S.push([4.4-.4+.4*Math.cos(y),-1.85+.4-.4*Math.sin(y)])}for(let x=0;x<=5;x++){let y=Math.PI/2+x/5*Math.PI/2;S.push([-(4.4-.4)+.4*Math.cos(y),-1.85+.4-.4*Math.sin(y)])}S.push([-4.4,.12]),Z(s,t.girder,Ft(c,[...S].reverse(),()=>Tt,{s0:f+.3,s1:p-.3,step:1,tile:3})),Z(s,t.concDark,Ft(c,[[4.3,-.42],[4.3,-.6],[-4.3,-.6],[-4.3,-.42],[4.3,-.42]].reverse(),()=>Tt,{s0:f-.9,s1:p+.9,step:2,tile:3}));for(let x of[f,p]){let y=c.at(x),v=c.dir(x),M=1,T=4.4,w=1,A=new De;A.moveTo(-T+M,-w),A.lineTo(T-M,-w),A.absarc(T-M,-w+M,M,-Math.PI/2,0,!1),A.lineTo(T,w-M),A.absarc(T-M,w-M,M,0,Math.PI/2,!1),A.lineTo(-T+M,w),A.absarc(-T+M,w-M,M,Math.PI/2,Math.PI,!1),A.lineTo(-T,-w+M),A.absarc(-T+M,-w+M,M,Math.PI,Math.PI*1.5,!1);let E=new Ge(A,{depth:-.5- -1.85,bevelEnabled:!0,bevelSize:.12,bevelThickness:.12,bevelSegments:3,curveSegments:10});E.rotateX(-Math.PI/2),E.translate(0,Tt+-1.85,0),E.rotateY(Se(v.dx,v.dz)),E.translate(y.x,0,y.z);let R=E.attributes.uv;for(let P=0;P<R.count;P++)R.setXY(P,R.getX(P)/3,R.getY(P)/3);Z(s,t.girder,E.toNonIndexed())}for(let x of[f+.4,p-.4]){let y=c.at(x),v=c.dir(x),M=Tt+-1.85-.12;Z(s,t.concDark,Wt(9,M-te+1.5,1.8,y.x,(M+te-1.5)/2,y.z,Se(v.dx,v.dz)+Math.PI/2))}}for(let g of[4.5,-4.5]){let m=c.offset(g,1),b=f-14,_=m.project(c.at(b).x,c.at(b).z).s,S=m.project(c.at(p).x,c.at(p).z).s;for(let y of[1.05,.55])Z(s,t.fence,Ft(m,[[.025,y-.025],[.025,y+.025],[-.025,y+.025],[-.025,y-.025]],d,{s0:_,s1:S,step:3,closed:!0}));for(let y of Fe(m,2,_,S))Z(s,t.fence,Wt(.05,1.1,.05,y.x,Tt+.55-.4,y.z));let x=m.project(c.at(f+.3).x,c.at(f+.3).z).s;Z(s,t.concDark,Ft(m,[[.25,-.4],[.25,0],[-.25,0],[-.25,-.4]],()=>Tt-.35,{s0:_,s1:Math.min(S,x),step:3})),Z(s,t.girder,Ft(m,[[.16,-.1],[.16,.05],[-.16,.05],[-.16,-.1]],()=>Tt+.12,{s0:Math.min(S,x),s1:S,step:2}))}{let g=es(e),m=e.riverS,b=fe("#8a867e"),_=Oe,S=(M,T)=>m.project(M,T).lat<In+.35,x=(M,T,w,A,E=In+.4,R=In-3)=>{let P=m.at((M+T)/2),C=m.dir((M+T)/2),N=C.dz,I=-C.dx,D=(E+R)/2;Z(s,b,Wt(Math.abs(E-R),A-w,T-M,P.x+N*D,(w+A)/2,P.z+I*D,Se(C.dx,C.dz)))},y=ve(m.at(g.h0).x)-.6;x(g.h0-1.2,g.h0,Tt-.9,Tt+_),x(g.h1,g.h1+1.2,Tt-.9,Tt+_),x(g.p0-.1,g.p1+.1,Tt-.9,Tt+_,In+.2,In-2.5),x(g.h0-1.2,g.h1+1.2,Tt+_,Math.max(y,Tt+_+.6)+.5);let v=26;for(let M of[i,r]){for(let E of[-Be,Be]){let R=g.cross(M,E)-.2;for(let P of[[[E,Tt-.7],[E,Tt+_]],[[E,Tt+_],[E,Tt-.7]]])Z(s,t.dark,Ft(M,P,()=>0,{s0:R,s1:R+v,step:1}))}let T=g.cross(M,0);for(let[E,R]of[[Tt+_,!1],[Tt-.47,!0]]){let P=[],C=T-6;for(let I=C;I<T+v;I+=.5)for(let D=-Be;D<Be-.001;D+=Be/6){let F=(tt,U)=>{let z=M.at(tt);return[z.x+z.dz*U,z.z-z.dx*U]},G=[F(I,D),F(I+.5,D),F(I+.5,D+Be/6),F(I,D+Be/6)];if(!G.every(([tt,U])=>S(tt,U)))continue;let Y=G.map(([tt,U])=>[tt,E,U]),$=R?[0,3,2,0,2,1]:[0,1,2,0,2,3];for(let tt of $)P.push(...Y[tt]);for(let tt of[...$].reverse())P.push(...Y[tt])}let N=new Ut;N.setAttribute("position",new at(P,3)),N.computeVertexNormals(),Z(s,t.dark,N)}let w=M.at(T+v),A=M.dir(T+v);Z(s,t.dark,Wt(2*Be,_+1,.3,w.x,Tt-.7+(_+1)/2,w.z,Se(A.dx,A.dz)))}}{let g=e.sotobori,m=g.offset(-de,1),b=fe("#a29d94"),_=(P,C)=>e.sbY(P,C),S=(P,C)=>{let N=i.project(P,C),I=r.project(P,C);return Math.min(Math.abs(N.lat),Math.abs(I.lat))>2.6||N.dist>30},x=m.project(-8,-40).s,y=m.project(76,22).s,v=-1,M=-1;for(let P=x;P<y;P+=1){let C=m.at(P),N=m.dir(P),I=Se(N.dx,N.dz)+Math.PI/2;if(C.x<14)continue;let D=S(C.x,C.z);D||(v<0&&(v=P),M=P);let F=i.project(C.x,C.z),G=r.project(C.x,C.z);if(!(F.lat<12&&G.lat>-12&&F.dist<30))continue;let $=D?Tt-.6:Tt+Oe+.2,tt=_(C.x,C.z);Z(s,b,Wt(1.05,tt+.2-$,.7,C.x,(tt+.2+$)/2,C.z,I))}if(v>=0){let P=g.project(m.at(v).x,m.at(v).z).s-3,C=g.project(m.at(M).x,m.at(M).z).s+3;for(let N of[[[-de,Tt+Oe+.2],[de,Tt+Oe+.2]],[[de,Tt+Oe+.2],[-de,Tt+Oe+.2]]])Z(s,t.dark,Ft(g,N,()=>0,{s0:P,s1:C,step:1}));for(let N of[[[de,Tt+Oe+.3],[de,Tt-.7]],[[de,Tt-.7],[de,Tt+Oe+.3]]])Z(s,t.dark,Ft(g,N,()=>0,{s0:P,s1:C,step:1}))}for(let[P,C]of[[i,-4.9],[r,4.9]]){let N=-1,I=-1;for(let D=0;D<P.len;D+=.5){let F=P.at(D),G={x:F.x+F.dz*C,z:F.z-F.dx*C};if(G.x<-20||G.x>70)continue;let Y=g.project(G.x,G.z);Y.lat>-de-.5&&Y.lat<de+.5&&Y.dist<12&&(N<0&&(N=D),I=D)}if(N>=0){let D=[[[C,Tt+Oe+.3],[C,Tt-.7]],[[C,Tt-.7],[C,Tt+Oe+.3]]];C<0&&D.reverse(),Z(s,t.dark,Ft(P,D[0],()=>0,{s0:N,s1:I+1,step:1})),Z(s,b,Ft(P,D[1],()=>0,{s0:N,s1:I+1,step:1,tile:3}))}}let T=Mt(14869212,{rough:.5,metal:.3}),w=g.offset(-de+.25,1),A=w.project(-8,-40).s,E=w.project(76,22).s,R=P=>{let C=w.at(P);return C.x>-15&&C.x<85?_(C.x,C.z):n(C.x,C.z)};Z(s,b,Ft(w,[[.15,0],[.15,.45],[-.15,.45],[-.15,0],[.15,0]],R,{s0:A,s1:E,step:1.5,tile:3}));for(let P of[1.15,.8])Z(s,T,Ft(w,[[.035,P-.035],[.035,P+.035],[-.035,P+.035],[-.035,P-.035]],R,{s0:A,s1:E,step:1.5,closed:!0}));for(let P of Fe(w,2,A,E))Z(s,T,Wt(.07,.75,.07,P.x,R(P.s)+.45+.37,P.z))}}function vd(s,t,e){let n=e.sobuA,i=e.sobuB,r=new Ue(n.pts.map(h=>{let d=i.at(i.project(h[0],h[1]).s);return[(h[0]+d.x)/2,(h[1]+d.z)/2]})).smooth(2,3),o=h=>ii(r.at(h).x),a=qt(r,196),l=qt(r,640);Z(s,t.blue,Ft(r,[[4.4,-.6],[4.4,-2.6],[-4.4,-2.6],[-4.4,-.6],[4.4,-.6]].reverse(),o,{s0:a,s1:qt(r,262),step:2,tile:3}));let u=qt(r,Fi-Bi),c=qt(r,Fi+Bi);Z(s,t.concDark,Ft(r,[[4.4,-.6],[4.4,-1.9],[-4.4,-1.9],[-4.4,-.6],[4.4,-.6]].reverse(),o,{s0:qt(r,262),s1:u,step:3,tile:3})),Z(s,t.concDark,Ft(r,[[4.4,-.6],[4.4,-1.9],[-4.4,-1.9],[-4.4,-.6],[4.4,-.6]].reverse(),o,{s0:c,s1:l,step:3,tile:3})),Z(s,t.concDark,Ft(r,[[3.9,-.6],[3.9,-1.2],[-3.9,-1.2],[-3.9,-.6],[3.9,-.6]].reverse(),o,{s0:u,s1:c,step:3,tile:3}));for(let h of[4.5,-4.5])for(let[d,f]of[[a,u],[c,l]])Z(s,t.concDark,Ft(r.offset(h,2),[[.15,-.6],[.15,.9],[-.15,.9],[-.15,-.6],[.15,-.6]].reverse(),o,{s0:d,s1:f,step:3,tile:3}));for(let h of Fe(r,16,qt(r,262),l)){if(Math.abs(h.x-Fi)<Bi+3)continue;let d=o(h.s)-2.6;Z(s,t.concDark,Wt(8,d-3,1.6,h.x,(d+3)/2,h.z,Se(h.dx,h.dz)+Math.PI/2))}{let h=qt(r,Fi),d=Bi,f=o(h),p=4.25,g=r.at(h-d),m=r.at(h+d),b=(m.x-g.x)/(2*d),_=(m.z-g.z)/(2*d),S=_,x=-b,y=(P,C,N)=>new L(g.x+b*2*d*P+S*C,f+N,g.z+_*2*d*P+x*C),v=new L(S,0,x),M=t.archGreen,T=P=>4*P*(1-P),w=P=>.4+6.3*T(P),A=P=>.4+1.5+7.6*T(P),E=16;for(let P of[p,-p]){Z(s,M,Me(y(-.012,P,-.8),y(1.012,P,-.8),.6,2.4,v)),Z(s,M,Me(y(-.012,P,.42),y(1.012,P,.42),.85,.1,v));for(let C=0;C<=E*2;C++){let N=C/(E*2);Z(s,M,Me(y(N,P+Math.sign(P)*.33,-1.95),y(N,P+Math.sign(P)*.33,.35),.12,.08,v))}for(let C=0;C<E;C++){let N=C/E,I=(C+1)/E;Z(s,M,Me(y(N,P,A(N)),y(I,P,A(I)),.62,.62,v)),Z(s,M,Me(y(N,P,w(N)),y(I,P,w(I)),.58,.55,v));let[D,F]=C%2?[N,I]:[I,N];Z(s,M,Me(y(D,P,A(D)-.2),y(F,P,w(F)+.2),.32,.22,v)),C>0&&Z(s,M,Me(y(N,P,w(N)),y(N,P,A(N)),.36,.26,v)),C>0&&Z(s,M,Me(y(N,P,.45),y(N,P,w(N)-.2),.22,.18,v))}for(let C of[0,1])Z(s,M,Me(y(C,P,-.6),y(C,P,A(C)+.3),.8,.9,v))}for(let P=1;P<E;P++){let C=P/E,N=(P+1)/E;w(C)<5.6||(Z(s,M,Me(y(C,p,A(C)),y(C,-p,A(C)),.4,.45,v.clone().set(b,0,_))),Z(s,M,Me(y(C,p,w(C)),y(C,-p,w(C)),.3,.35,v.clone().set(b,0,_))),w(N)>=5.6&&(Z(s,M,Me(y(C,p,A(C)),y(N,-p,A(N)),.2,.18,v.clone().set(b,0,_))),Z(s,M,Me(y(C,-p,A(C)),y(N,p,A(N)),.2,.18,v.clone().set(b,0,_)))))}for(let P of[3/E,1-3/E]){let C=new L(b,0,_);Z(s,M,Me(y(P,p,w(P)-.6),y(P,-p,w(P)-.6),.35,1.1,C));for(let N of[p,-p])Z(s,M,Me(y(P,N,w(P)-2.2),y(P,N-Math.sign(N)*1.6,w(P)-.6),.25,.2,C))}for(let P=0;P<=E;P++){let C=P/E;Z(s,M,Me(y(C,p,-1.4),y(C,-p,-1.4),.3,1,new L(b,0,_)))}let R=fe("#8f877b",!1);for(let[P,C]of[[0,-1],[1,1]]){let N=y(P,0,0),I=Se(b,_)+Math.PI/2,D=N.x+b*C*1.6,F=N.z+_*C*1.6;Z(s,R,Wt(11.2,f-2.6,4.4,D,(f-2.6)/2,F,I)),Z(s,R,Wt(11.8,.5,5,D,f-2.6+.1,F,I))}}for(let h of[n,i])ns(s,t,h,qt(h,60),qt(h,640),d=>ii(h.at(d).x),{detail:!0});{let h=qt(r,70),d=qt(r,196);Z(s,t.concDark,Ft(r,[[4.4,-.6],[4.4,-1.7],[-4.4,-1.7],[-4.4,-.6],[4.4,-.6]].reverse(),o,{s0:h,s1:d,step:2,tile:3}));for(let f of[4.5,-4.5])Z(s,t.concDark,Ft(r.offset(f,2),[[.15,-.6],[.15,.9],[-.15,.9],[-.15,-.6],[.15,-.6]].reverse(),o,{s0:h,s1:d,step:3,tile:3}));for(let f of Fe(r,14,h+10,d-4)){let p=o(f.s)-1.7,g=ve(f.x)-1;p-g>.5&&Z(s,t.concDark,Wt(1.4,p-g,1.4,f.x,(p+g)/2,f.z))}}}function Cl(s,t,e,n,i,r,o=1.5){let a=e/2,l=(a*a+i*i)/(2*i),u=n+i-l,c=new De;c.moveTo(-s/2,0),c.lineTo(-e/2,0),c.lineTo(-e/2,n),c.absarc(0,u,l,Math.atan2(n-u,-a),Math.atan2(n-u,a),!0),c.lineTo(e/2,0),c.lineTo(s/2,0),c.lineTo(s/2,t),c.lineTo(-s/2,t),c.closePath();let h=new Ge(c,{depth:r,bevelEnabled:!1,curveSegments:12});h.translate(0,0,-r/2);let d=h.attributes.position,f=h.attributes.uv,p=h.attributes.normal;for(let g=0;g<d.count;g++){let m=Math.abs(p.getZ(g));f.setXY(g,(m>.5?d.getX(g):d.getX(g)+d.getZ(g))/o,d.getY(g)/o)}return h}var xe=(s,t,e,n,i)=>(s.rotateY(i),s.translate(t,e,n),s);function Md(s,t,e,n){let i=new Ue(e.chuoN.pts.map(h=>{let d=e.chuoS.at(e.chuoS.project(h[0],h[1]).s);return[(h[0]+d.x)/2,(h[1]+d.z)/2]})).smooth(2,3),r=h=>ve(i.at(h).x),o=qt(i,300),a=qt(i,560),l=fe("#9a9286",!1),u=Mt(2827810,{rough:.8});Z(s,t.brick,Ft(i,[[5.2,-.4],[5.2,-1.2],[-5.2,-1.2],[-5.2,-.4],[5.2,-.4]].reverse(),r,{s0:o,s1:a,step:3,tile:4}));let c=10.5;for(let h of Fe(i,c,o+c/2,a-c/2)){let d=r(h.s)-1.2,f=Math.min(n(h.x,h.z),d-4)-.3,p=d-f,g=Se(h.dx,h.dz)+Math.PI/2;for(let m of[5.3,-5.3]){let b=h.x+h.dz*m,_=h.z-h.dx*m;Z(s,t.brick,xe(Cl(c,p,7.2,Math.min(p-1,5.4)-3.6,3.6,.9),b,f,_,g)),Z(s,u,xe(new kt(7.2,Math.min(p-1,5.4),.2),b-h.dz*Math.sign(m)*.6,f+Math.min(p-1,5.4)/2,_+h.dx*Math.sign(m)*.6,g)),Z(s,t.brick,xe(new kt(1.2,p,.5),b+h.dx*c/2+h.dz*Math.sign(m)*.35,f+p/2,_+h.dz*c/2-h.dx*Math.sign(m)*.35,g)),Z(s,l,xe(new kt(c,.25,1.1),b,f+Math.min(p-1,5.4)-3.6,_,g)),Z(s,l,xe(new kt(c,.4,1.3),b,d-.1,_,g))}}}function Sd(s,t,e){let n=[[299,136],[289,158],[293,162],[301,168],[304,170],[314,147],[311,144],[303,139]],i=0,r=0;for(let y of n)i+=y[0],r+=y[1];i/=n.length,r/=n.length;let o=-10/26,a=24/26,l=a,u=-o,c=4.9,h=34,d=15,f=Math.atan2(o,a),p=fe("#8a8172",!1),g=fe("#a39b8e",!1),m=(y,v)=>({x:i+o*y+l*v,z:r+a*y+u*v}),b=m(0,0);Z(s,p,xe(new kt(d,1.1,h),b.x,c-.6,b.z,f)),Z(s,Mt(14473940,{map:"asphalt_02",rough:.9}),xe(new kt(d-5,.12,h),b.x,c,b.z,f));let _=24,S=2.6,x=te+.4;for(let y of[-1,1]){let v=y*(d/2-.3),M=m(0,v);Z(s,p,xe(Cl(_+6,c-.1-(te-.5),_,x-(te-.5),S,.6,1.2),M.x,te-.5,M.z,f+Math.PI/2));for(let T=0;T<=14;T++){let w=T/14,A=-_/2+_*w,E=x+S*(1-Math.pow(2*w-1,2)),R=m(A,v+y*.05);Z(s,g,xe(new kt(.65,.5,1.9),R.x,E+.25,R.z,f))}for(let T=-h/2+.6;T<=h/2-.6;T+=1.1){let w=m(T,v);Z(s,g,xe(new kt(.3,.8,.3),w.x,c+.4,w.z,f))}{let T=m(0,v);Z(s,g,xe(new kt(.4,.22,h),T.x,c+.9,T.z,f))}for(let T of[-h/2+1,h/2-1]){let w=m(T,v);Z(s,g,xe(new kt(1,1.5,1),w.x,c+.75,w.z,f));let A=new oe(.07,.1,3.4,8);A.translate(w.x,c+1.5+1.7,w.z),Z(s,t.steel,A)}}{let y=[],v=[];for(let w=0;w<=16;w++){let A=w/16,E=-_/2+_*A,R=x+S*(1-Math.pow(2*A-1,2));for(let P of[-d/2+.3,d/2-.3]){let C=m(E,P);y.push(C.x,R,C.z)}}for(let w=0;w<16;w++){let A=w*2;v.push(A,A+2,A+1,A+1,A+2,A+3)}let T=new Ut;T.setAttribute("position",new at(y,3)),T.setIndex(v),T.computeVertexNormals(),T.attributes.normal.getY(0)>0&&(T.setIndex(v.map((w,A)=>v[A-A%3+[0,2,1][A%3]])),T.computeVertexNormals()),Z(s,p,T.toNonIndexed())}for(let[y,v]of[[[290,131],[283,154]],[[318,149],[309,175]]]){let M=Math.hypot(v[0]-y[0],v[1]-y[1]),T=(y[0]+v[0])/2,w=(y[1]+v[1])/2,A=Math.atan2(v[0]-y[0],v[1]-y[1]);Z(s,t.blue,xe(new kt(2.6,1.1,M+4),T,4.2,w,A));for(let E of[-1.2,1.2]){let R=new oe(.35,.35,M+4,10);R.rotateX(Math.PI/2),Z(s,t.galv,xe(R,T+Math.cos(A)*E,5.1,w-Math.sin(A)*E,A))}}}function Pl(s,t){let e=new ne,n=new Map,i=_d(),r=o=>a=>ve(o.at(a).x);for(let o of[s.chuoN,s.chuoS])ns(n,i,o,qt(o,-140),qt(o,560),r(o),{detail:!0});for(let o of[s.sobuA,s.sobuB])ns(n,i,o,qt(o,-140),qt(o,62),r(o));if(yd(n,i,s,e),s.platforms.find(a=>a.some(l=>l[1]<10))){let l=s.sobuB.at(qt(s.sobuB,45)),u=s.chuoS.at(qt(s.chuoS,45)),c=(l.z+u.z)/2,h=s.chuoS.dir(qt(s.chuoS,45)),d=Se(h.dx,h.dz),f=he(128,128,(y,v,M)=>{y.fillStyle="#e7e5de",y.fillRect(0,0,v,M);for(let T=0;T<M;T+=8)y.fillStyle="rgba(0,0,0,.18)",y.fillRect(0,T,v,1.5),y.fillStyle="rgba(255,255,255,.3)",y.fillRect(0,T+2,v,1);ae(y,v,M,{streaks:.6,stains:.4,seed:91})},{repeat:!0,rough:.85}),p=9.2,g=9,m=6,b=2.1,_=new kt(m,p,g),S=_.attributes.position,x=_.attributes.uv;for(let y=0;y<S.count;y++)x.setXY(y,(S.getX(y)+S.getZ(y))/4.2,S.getY(y)/3.1);Z(n,f,xe(_,45,le+p/2,c,d));for(let y of[-m/2,m/2]){let v=y<0?[y,0,g/2,y,0,-g/2,y,b,0]:[y,0,-g/2,y,0,g/2,y,b,0],M=new Ut;M.setAttribute("position",new at(v,3)),M.computeVertexNormals(),M.setAttribute("uv",new at([0,0,g/4.2,0,g/8.4,b/3.1],2)),Z(n,f,xe(M,45,le+p,c,d))}{let y=Mt(10132632,{rough:.55,metal:.3}),v=Math.atan2(b,g/2),M=Math.hypot(b,g/2)+.35;for(let T of[-1,1]){let w=new kt(m+.5,.08,M);w.translate(0,.06,T*M/2),w.rotateX(T*v),w.translate(0,b,0),Z(n,y,xe(w,45,le+p,c,d))}}}zo(n,i,[s.chuoN,s.sobuA,s.sobuB,s.chuoS],qt(s.chuoN,-130),qt(s.chuoN,62),o=>ve(o),48,s.chuoN,"beam"),zo(n,i,[s.chuoN,s.chuoS],qt(s.chuoN,100),qt(s.chuoN,520),o=>ve(o),50,s.chuoN,"beam"),zo(n,i,[s.sobuA,s.sobuB],qt(s.sobuA,100),qt(s.sobuA,600),Rl,50,s.sobuA,"beam"),bd(n,i,s,t),vd(n,i,s),Md(n,i,s,t),Sd(n,i,s);{let o=ts(s),a=s.riverS.offset(f=>-(o(f)+.3),1),l=a.project(-30,8).s,u=a.project(210,110).s,c=Mt(4016964,{rough:.6,metal:.35}),h=f=>ve(a.at(f).x)-.55;Z(n,i.concDark,Ft(a,[[.2,0],[.2,.35],[-.2,.35],[-.2,0]],h,{s0:l,s1:u,step:3,tile:2}));for(let f of[1.15,.75])Z(n,c,Ft(a,[[.03,f-.03],[.03,f+.03],[-.03,f+.03],[-.03,f-.03]],h,{s0:l,s1:u,step:3}));for(let f of Fe(a,1.8,l,u))Z(n,c,Wt(.05,1.15,.05,f.x,h(f.s)+.35+.4,f.z));let d=Mt(9212047,{rough:.45,metal:.55});for(let f of Fe(a,44,l+10,u)){let p=h(f.s),g=new oe(.16,.2,8.6,10);g.translate(f.x,p+4.3,f.z),Z(n,d,g),Z(n,i.concDark,Wt(.9,.6,.9,f.x,p+.2,f.z));let m=s.chuoN.at(s.chuoN.project(f.x,f.z).s);Z(n,d,Je(new L(f.x,p+7.2,f.z),new L(m.x,p+7.2,m.z),.06,6)),Z(n,d,Je(new L(f.x,p+5.8,f.z),new L(m.x,p+7.1,m.z),.04,5)),Z(n,i.galv,Wt(.5,.5,.4,f.x,p+2.2,f.z))}}for(let[o,a]of n)He(e,o,a,800);return e.traverse(o=>{o instanceof Ot&&(o.castShadow=!0,o.receiveShadow=!0)}),e}var ko=["flats","office","tile","panel","old","hotel","grid","band"],Il={flats:[3.4,3],office:[3.2,3.9],tile:[2.7,3.3],panel:[3,3.1],old:[2.6,3.1],hotel:[2.9,3.05],grid:[3.2,3.8],band:[3.6,3.5]},Td={flats:{lit:.06,blind:.55,depth:1.4},office:{lit:.3,blind:.35,depth:2},tile:{lit:.12,blind:.4,depth:1.3},panel:{lit:.1,blind:.5,depth:1.4},old:{lit:.12,blind:.45,depth:1.3},hotel:{lit:.14,blind:.7,depth:1.6},grid:{lit:.28,blind:.3,depth:2},band:{lit:.22,blind:.4,depth:1.8}},St=512,ht=St/4;function Nl(s,t){let e=document.createElement("canvas");e.width=e.height=St;let n=document.createElement("canvas");n.width=n.height=St;let i=e.getContext("2d"),r=n.getContext("2d"),o=Kt(t);r.fillStyle="#fff",r.fillRect(0,0,St,St);let a=(p,g,m,b)=>{let _=o(),S=i.createLinearGradient(0,g,0,g+b);S.addColorStop(0,`rgb(${120+_*30|0},${130+_*30|0},${140+_*28|0})`),S.addColorStop(1,`rgb(${92+_*26|0},${100+_*26|0},${108+_*24|0})`),i.fillStyle=S,i.fillRect(p,g,m,b),o()<.4&&(i.fillStyle=`rgba(232,228,216,${.5+o()*.3})`,i.fillRect(p,g,m,b*(.15+o()*.5))),r.fillStyle="#000",r.fillRect(p,g,m,b)},l=(p,g,m,b,_)=>{i.fillStyle=_,i.fillRect(p,g,m,b),r.fillStyle="#fff",r.fillRect(p,g,m,b)},u=(p,g)=>{for(let m=0;m<p;m++)i.fillStyle=`rgba(${o()<.5?"0,0,0":"255,255,255"},${o()*g})`,i.fillRect(o()*St,o()*St,2,2)},c=o()<.5?"#b4b8bb":"#8a8e90";if(s==="flats"){i.fillStyle="#ebe8e1",i.fillRect(0,0,St,St),u(1200,.03);let p=t%2===0;for(let g=0;g<4;g++){let m=g*ht;i.fillStyle="#7d8288",i.fillRect(0,m+8,St,ht-44);for(let b=0;b<4;b++){let _=b*ht;a(_+12,m+14,ht-24,ht-62),l(_+ht/2-2,m+14,4,ht-62,c),l(_+12,m+12,ht-24,3,c),l(_,m+8,7,ht-40,"#d9d6ce")}if(p){i.fillStyle="rgba(168,184,196,.85)",i.fillRect(0,m+ht-38,St,32);for(let b=0;b<8;b++)i.fillStyle="#c8ccd0",i.fillRect(b*ht/2,m+ht-38,2,32);i.fillStyle="#d4d8dc",i.fillRect(0,m+ht-40,St,4)}else{i.fillStyle="#f2f0ea",i.fillRect(0,m+ht-38,St,32),i.fillStyle="rgba(0,0,0,.06)";for(let b=0;b<4;b++)i.fillRect(b*ht,m+ht-38,1.5,32)}i.fillStyle="rgba(0,0,0,.2)",i.fillRect(0,m+ht-38,St,3),i.fillStyle="rgba(0,0,0,.28)",i.fillRect(0,m+ht-5,St,5);for(let b=0;b<4;b++)o()<.5&&(i.fillStyle="#d2d0c8",i.fillRect(b*ht+ht-48,m+ht-60,34,22),i.fillStyle="#9a9892",i.fillRect(b*ht+ht-44,m+ht-56,14,14))}}else if(s==="office"){i.fillStyle="#e2e0da",i.fillRect(0,0,St,St),u(1e3,.03);for(let p=0;p<4;p++){let g=p*ht,m=g+ht*.3,b=ht*.5;for(let _=0;_<16;_++)i.fillStyle="rgba(0,0,0,.07)",i.fillRect(_*ht/4,g,1.5,m-g-4),i.fillRect(_*ht/4,m+b+4,1.5,g+ht-m-b-4);l(0,m-4,St,b+8,c);for(let _=0;_<8;_++)a(_*ht/2+3,m+2,ht/2-6,b-4);i.fillStyle="rgba(0,0,0,.25)",i.fillRect(0,m-4,St,4),i.fillStyle="rgba(255,255,255,.3)",i.fillRect(0,m+b+4,St,3)}}else if(s==="tile"){i.fillStyle="#d6ccba",i.fillRect(0,0,St,St);for(let p=0;p<St;p+=4)i.fillStyle="rgba(0,0,0,.06)",i.fillRect(0,p,St,1);for(let p=0;p<St;p+=4)for(let g=p/4%2*5;g<St;g+=10)i.fillStyle="rgba(0,0,0,.035)",i.fillRect(g,p,1,4);for(let p=0;p<3e3;p++){let g=o();i.fillStyle=`rgba(${g<.5?"90,70,50":"255,250,240"},${o()*.06})`,i.fillRect(o()*St,(o()*St/4|0)*4,9,3)}for(let p=0;p<4;p++){let g=p*ht,m=g+ht*.26,b=ht*.5;for(let _=0;_<4;_++){let S=ht*.7,x=_*ht+(ht-S)/2;l(x-4,m-4,S+8,b+8,c),a(x,m,S/2-2,b*.78),a(x+S/2+2,m,S/2-2,b*.78),a(x,m+b*.82,S,b*.18),i.fillStyle="rgba(20,22,24,.4)",i.fillRect(x,m,S,5),i.fillStyle="#c8bca6",i.fillRect(x-8,m+b+4,S+16,6)}}}else if(s==="panel"){i.fillStyle="#e4e2e6",i.fillRect(0,0,St,St),u(1500,.035);for(let p=0;p<St;p+=ht/2)i.fillStyle="rgba(0,0,0,.09)",i.fillRect(p,0,1.5,St);for(let p=0;p<St;p+=ht/2)i.fillStyle="rgba(0,0,0,.08)",i.fillRect(0,p,St,1.5);for(let p=0;p<4;p++){let g=p*ht;for(let m=0;m<4;m++){let b=1+(o()<.6?1:0);for(let _=0;_<b;_++){let S=ht*(.14+o()*.06),x=m*ht+ht*(b===1?.43:.18+_*.46)+(o()-.5)*6,y=g+ht*.16,v=ht*.68;l(x-3,y-3,S+6,v+6,c),a(x,y,S,v),i.fillStyle="rgba(20,22,24,.35)",i.fillRect(x,y,S,6)}}}}else if(s==="old"){i.fillStyle="#d8d2c6",i.fillRect(0,0,St,St),u(2500,.05);for(let p=0;p<4;p++){let g=p*ht;for(let m=0;m<4;m++){if(o()<.08)continue;let b=ht*(.5+o()*.15),_=m*ht+(ht-b)/2,S=g+ht*.24,x=ht*.48;if(l(_-4,S-4,b+8,x+8,c),a(_,S,b/2-1.5,x),a(_+b/2+1.5,S,b/2-1.5,x),i.fillStyle="rgba(20,22,24,.45)",i.fillRect(_,S,b,x*.14),i.fillStyle="rgba(255,255,255,.35)",i.fillRect(_-6,S+x+4,b+12,4),o()<.35&&(i.fillStyle="#c4c3bd",i.fillRect(_+b+8,S+x*.55,30,20),i.fillStyle="#8a8985",i.fillRect(_+b+10,S+x*.55+4,12,12)),o()<.35){let y=i.createLinearGradient(0,S+x,0,S+x+44);y.addColorStop(0,"rgba(70,66,60,.16)"),y.addColorStop(1,"rgba(70,66,60,0)"),i.fillStyle=y,i.fillRect(_+o()*b,S+x+8,2.5,44)}}i.fillStyle="rgba(60,55,50,.12)",i.fillRect(0,g+ht-5,St,5)}}else if(s==="hotel"){i.fillStyle="#f0efea",i.fillRect(0,0,St,St),u(900,.025);for(let p=0;p<4;p++){let g=p*ht;for(let m=0;m<4;m++){let b=ht*.42,_=m*ht+(ht-b)/2,S=g+ht*.3,x=ht*.42;l(_-3,S-3,b+6,x+6,"#c0c2c4"),a(_,S,b,x),i.fillStyle="rgba(20,22,24,.35)",i.fillRect(_,S,b,5),i.fillRect(_,S,4,x)}}for(let p=0;p<=4;p+=2)i.fillStyle="rgba(0,0,0,.08)",i.fillRect(p*ht-3,0,6,St)}else if(s==="grid"){i.fillStyle="#d4d6d8",i.fillRect(0,0,St,St),u(1200,.04);for(let p=0;p<4;p++)for(let g=0;g<4;g++){let m=g*ht,b=p*ht;a(m+16,b+14,ht-32,ht-40),l(m+ht/2-2,b+14,4,ht-40,"#6a6e72"),i.fillStyle="rgba(0,0,0,.4)",i.fillRect(m+16,b+14,ht-32,6),i.fillRect(m+16,b+14,5,ht-40),i.fillStyle="rgba(255,255,255,.15)",i.fillRect(m+12,b+ht-26,ht-24,4)}}else{i.fillStyle="#eeeeec",i.fillRect(0,0,St,St),u(800,.025);for(let p=0;p<4;p++){let g=p*ht,m=g+ht*.22,b=ht*.6;for(let _=0;_<12;_++)a(_*St/12+2,m,St/12-4,b);for(let _=0;_<=12;_++)l(_*St/12-2,m,4,b,"#9ea4a8");i.fillStyle="rgba(0,0,0,.3)",i.fillRect(0,m,St,8),i.fillStyle="#f6f6f4",i.fillRect(0,g+ht-14,St,10),i.fillStyle="rgba(0,0,0,.25)",i.fillRect(0,g+ht-4,St,4)}}ae(i,St,St,{streaks:s==="old"?.25:s==="tile"?.12:.05,stains:s==="old"?.15:.03,cracks:0,seed:t+3});let h=i.getImageData(0,0,St,St),d=r.getImageData(0,0,St,St).data;for(let p=0;p<St*St;p++)h.data[p*4+3]=128+(d[p*4]>>1);i.putImageData(h,0,0);let f=new Ie(e);return f.colorSpace=Jt,f.wrapS=f.wrapT=Te,f.anisotropy=8,f.name="win:"+s+t,f.premultiplyAlpha=!1,f}function Dl(s){let t=Td[s];return{winBays:4,winStoreys:4,winLit:t.lit,winBlind:t.blind,winDepth:t.depth}}function Go(s){let t=0;for(let e=0;e<s.length-1;e++)t+=s[e][0]*s[e+1][1]-s[e+1][0]*s[e][1];return t/2}var ut=(s,t,e=0)=>Math.abs(Math.sin(s*12.9898+t*78.233+e*37.719)*43758.5453)%1;function Vo(s,t,e,n,i){let r=s.slice(0,-1),o=[],a=l=>(l[0]-t)*n+(l[1]-e)*i;for(let l=0;l<r.length;l++){let u=r[l],c=r[(l+1)%r.length],h=a(u),d=a(c);if(h>=0&&o.push(u),h>=0!=d>=0){let f=h/(h-d);o.push([u[0]+(c[0]-u[0])*f,u[1]+(c[1]-u[1])*f])}}return o.length<3?null:(o.push(o[0]),o)}var oi=[];function wd(s,t){let e=s.g,n=1e9,i=-1e9;for(let c of e){let h=c[0]*t.tx+c[1]*t.tz;n=Math.min(n,h),i=Math.max(i,h)}if(i-n<8.5)return[s];let r=(()=>{let c=7,h=s.key??String(s.id);for(let d=0;d<h.length;d++)c=c*31+h.charCodeAt(d)|0;return c})(),o=[n],a=n,l=0;for(;;){let c=4.5+3*ut(r*.013,l++,140);if(a+c>i-4)break;a+=c,o.push(a)}o.push(i);let u=[];for(let c=0;c<o.length-1;c++){let h=e;if(h=Vo(h,t.tx*o[c],t.tz*o[c],t.tx,t.tz),!h||(h=Vo(h,t.tx*o[c+1],t.tz*o[c+1],-t.tx,-t.tz),!h))continue;let d=ut(r*.017,c,141),f=3.05,p=s.h??10,g=Math.max(6.6,Math.min(p+3.2,p+(d<.3?-f:d<.75?0:d<.92?f:-2*f)));u.push({...s,key:(s.key??"o"+s.id)+"#"+c,g:h,h:g})}return u}function Ad(){let s=document.createElement("canvas");s.width=512,s.height=256;let t=s.getContext("2d"),e=Kt(77),n=["#f2f0ea","#b8312a","#1f4f8a","#e8c330","#2f6a3c","#eeeeee","#d8641f","#3a3a3a"];for(let o=0;o<8;o++){let a=o*64;t.fillStyle=n[o],t.fillRect(a+3,2,58,252),t.strokeStyle="rgba(0,0,0,.4)",t.lineWidth=3,t.strokeRect(a+4,3,56,250);let l=o===0||o===5||o===3?"#2a2a2a":"#f4f2ea";t.fillStyle=l;for(let u=18;u<236;u+=30){let c=3+Math.floor(e()*4);for(let h=0;h<c;h++)e()<.5?t.fillRect(a+14+e()*24,u+e()*18,14+e()*14,3):t.fillRect(a+16+e()*28,u+e()*6,3,10+e()*14)}}let i=new Ie(s);i.colorSpace=Jt;let r=new re({map:i,roughness:.6,side:Ee});return r.userData.weather=.15,r}function Ed(){let e=document.createElement("canvas");e.width=512,e.height=384;let n=e.getContext("2d"),i=Kt(303),r=["#b8312a","#1f4f8a","#2f6a3c","#e8c330","#3a3a3a","#d8641f","#f2f0ea","#6a3a6a"],o=u=>(2-u)*128;{let u=o(0);n.fillStyle="#c8c6c0",n.fillRect(0,u,512,128);for(let c=0;c<4;c++){let h=c*128,d=r[Math.floor(i()*r.length)];n.fillStyle=d,n.fillRect(h+2,u+2,124,22),n.fillStyle=d==="#f2f0ea"||d==="#e8c330"?"#2a2a2a":"#f4f2ea";for(let p=0;p<5+i()*4;p++)n.fillRect(h+10+p*12+i()*3,u+7,8,3),n.fillRect(h+12+p*12,u+9+i()*4,3,8);let f=n.createLinearGradient(0,u+30,0,u+128);f.addColorStop(0,"#8c867a"),f.addColorStop(1,"#5a564e"),n.fillStyle=f,n.fillRect(h+6,u+34,116,90);for(let p=0;p<14;p++)n.fillStyle=`hsl(${i()*360|0},${30+i()*40|0}%,${45+i()*30|0}%)`,n.fillRect(h+10+i()*100,u+60+i()*50,6+i()*10,8+i()*14);if(n.fillStyle="rgba(255,245,225,.5)",n.fillRect(h+6,u+34,116,5),i()<.5){n.fillStyle=d;for(let p=0;p<8;p++)n.fillStyle=p%2?d:"#f2f0ea",n.fillRect(h+6+p*14.5,u+24,14.5,10)}n.fillStyle="#b0b2b4",n.fillRect(h+62,u+34,3,90),n.fillStyle="rgba(255,255,255,.12)",n.fillRect(h+8,u+36,40,86)}}{let u=o(1);n.fillStyle="#c4c8cc",n.fillRect(0,u,512,128);for(let c=0;c<8;c++){let h=c*64,d=n.createLinearGradient(0,u+10,0,u+128);d.addColorStop(0,"#5a5e60"),d.addColorStop(.5,"#8a8274"),d.addColorStop(1,"#4a4844"),n.fillStyle=d,n.fillRect(h+3,u+10,58,116),n.fillStyle="rgba(255,240,210,.55)",n.fillRect(h+3,u+10,58,6),i()<.5&&(n.fillStyle=`rgba(${180+i()*60|0},${170+i()*50|0},${150+i()*40|0},.5)`,n.fillRect(h+8+i()*20,u+70+i()*20,20+i()*20,30)),n.fillStyle="rgba(255,255,255,.12)",n.fillRect(h+3,u+10,58*.4,116)}n.fillStyle="#d0d4d8",n.fillRect(0,u,512,10)}{let u=o(2);n.fillStyle="#b4b2ac",n.fillRect(0,u,512,128);for(let c=0;c<4;c++){let h=c*128,d=i();if(d<.5){n.fillStyle="#a8aaac",n.fillRect(h+6,u+20,116,108);for(let f=u+20;f<u+128;f+=4)n.fillStyle="rgba(0,0,0,.12)",n.fillRect(h+6,f,116,1.5)}else if(d<.8)n.fillStyle="#3a3c3e",n.fillRect(h+40,u+30,44,98),n.fillStyle="#8a8c8e",n.fillRect(h+44,u+34,36,90);else{n.fillStyle="#e8e8e4",n.fillRect(h+30,u+40,34,88),n.fillStyle="#3a6aa8",n.fillRect(h+33,u+44,28,40);for(let f=0;f<6;f++)n.fillStyle=`hsl(${i()*360|0},60%,55%)`,n.fillRect(h+35+f%3*8,u+48+Math.floor(f/3)*14,6,10)}n.fillStyle="rgba(0,0,0,.25)",n.fillRect(h,u+12,128,4)}}let a=new Ie(e);a.colorSpace=Jt,a.wrapS=Te,a.anisotropy=8;let l=new re({map:a,roughness:.3,metalness:.05,emissive:new At(.2,.18,.15),emissiveMap:a});return l.name="lobby",l.userData.weather=0,l}function Rd(s,t){let n=document.createElement("canvas");n.width=512,n.height=512;let i=n.getContext("2d"),r=Kt(t),o=512,a=512,l=a/4,u=()=>{let h=r();return h<.2?`rgb(${160+r()*25|0},${166+r()*25|0},${172+r()*25|0})`:`rgb(${108+h*30|0},${116+h*30|0},${124+h*30|0})`};if(s==="glass"){i.fillStyle="#38434b",i.fillRect(0,0,o,a);for(let h=0;h<4;h++)for(let d=0;d<8;d++){let f=d*o/8,p=h*l,g=r();i.fillStyle=`rgb(${52+g*8|0},${63+g*8|0},${72+g*9|0})`,i.fillRect(f+2,p+3,o/8-4,l-6),r()<.015&&(i.fillStyle="rgba(120,124,120,.25)",i.fillRect(f+2,p+3,o/8-4,(l-6)*(.3+r()*.5)))}for(let h=0;h<4;h++)i.fillStyle="rgb(112,122,128)",i.fillRect(0,h*l+l-9,o,7);for(let h=0;h<=8;h++)i.fillStyle="rgba(150,158,164,.5)",i.fillRect(h*o/8-1,0,2,a)}else if(s==="wood"){let h=t%3===0;if(i.fillStyle="#ddd6c8",i.fillRect(0,0,o,a),h)for(let d=0;d<o;d+=6)i.fillStyle="rgba(0,0,0,.08)",i.fillRect(d,0,2,a),i.fillStyle="rgba(255,255,255,.08)",i.fillRect(d+3,0,1,a);else for(let d=0;d<2500;d++)i.fillStyle=`rgba(${r()<.5?"0,0,0":"255,255,255"},${r()*.06})`,i.fillRect(r()*o,r()*a,3,3);for(let d=0;d<4;d++){let f=d*l;for(let p=0;p<4;p++){let g=p*o/4,m=r();if(m<.35){let b=o/4*.6,_=g+(o/4-b)/2,S=f+l*.3,x=l*.35;i.fillStyle="#b4b6b4",i.fillRect(_-3,S-3,b+6,x+6),i.fillStyle=r()<.5?"#c8ccc8":"#8e969c",i.fillRect(_,S,b,x),i.fillStyle="#a2a4a2",i.fillRect(_+b/2-1.5,S,3,x);for(let v=_+6;v<_+b;v+=8)i.fillStyle="rgba(90,90,88,.5)",i.fillRect(v,S,1.5,x);let y=i.createLinearGradient(0,S+x,0,S+x+50);y.addColorStop(0,"rgba(60,56,50,.22)"),y.addColorStop(1,"rgba(60,56,50,0)"),i.fillStyle=y,i.fillRect(_+r()*b,S+x+4,3,50)}else if(m<.6){let b=o/4*.7,_=g+(o/4-b)/2,S=f+l*.12,x=l*.72;i.fillStyle="#a8aaa8",i.fillRect(_-3,S-3,b+6,x+6),i.fillStyle="#6e767c",i.fillRect(_,S,b,x),r()<.6&&(i.fillStyle="rgba(225,220,205,.85)",i.fillRect(_,S,b*.5,x)),i.fillStyle="#9a9c9a",i.fillRect(_+b/2-1.5,S,3,x)}else m<.7&&(i.fillStyle="#8a8c8a",i.fillRect(g+o/8-8,f+l*.3,16,16))}i.fillStyle="rgba(50,46,40,.18)",i.fillRect(0,f+l-4,o,4)}ae(i,o,a,{streaks:.35,stains:.22,cracks:h?0:.15,seed:t+3})}else{let h=s==="tile"?"#d8cfbe":s==="old"?"#d2ccbf":s==="flats"?"#e6e3dc":"#dcd9d2";if(i.fillStyle=h,i.fillRect(0,0,o,a),s==="tile"||s==="old")for(let d=0;d<a;d+=6)i.fillStyle="rgba(0,0,0,.05)",i.fillRect(0,d,o,1);for(let d=0;d<1500;d++)i.fillStyle=`rgba(${r()<.5?"0,0,0":"255,255,255"},${r()*.025})`,i.fillRect(r()*o,r()*a,2,2);for(let d=0;d<4;d++){let f=d*l;if(s==="flats"){i.fillStyle="#8c9196",i.fillRect(0,f+6,o,l-40);for(let p=0;p<4;p++){let g=p*o/4;i.fillStyle=u(),i.fillRect(g+14,f+12,o/4-28,l-56),i.fillStyle="rgba(230,230,225,.8)",i.fillRect(g+o/8-2,f+12,4,l-56),r()<.35&&(i.fillStyle="rgba(235,230,215,.85)",i.fillRect(g+14,f+12,(o/4-28)*.5,l-56)),i.fillStyle="#d9d6ce",i.fillRect(g,f+6,6,l-40)}if(t%2===0){i.fillStyle="rgba(176,192,204,.8)",i.fillRect(0,f+l-36,o,32);for(let p=0;p<8;p++)i.fillStyle="rgba(200,206,210,.9)",i.fillRect(p*o/8,f+l-36,2,32);i.fillStyle="#d4d8dc",i.fillRect(0,f+l-38,o,4)}else i.fillStyle="#f0eee8",i.fillRect(0,f+l-36,o,32);i.fillStyle="rgba(0,0,0,.18)",i.fillRect(0,f+l-36,o,3),i.fillStyle="rgba(0,0,0,.25)",i.fillRect(0,f+l-4,o,4);for(let p=0;p<4;p++)r()<.5&&(i.fillStyle="#cfcdc6",i.fillRect(p*o/4+o/4-46,f+l-58,34,22))}else if(s==="office"){let p=f+l*.28,g=l*.5;i.fillStyle="#b8bdc2",i.fillRect(0,p-3,o,g+6);for(let m=0;m<16;m++)i.fillStyle="rgba(0,0,0,.07)",i.fillRect(m*o/16,f,1.5,p-f-3),i.fillRect(m*o/16,p+g+3,1.5,f+l-p-g-3);i.fillStyle="rgba(0,0,0,.06)",i.fillRect(0,f+(p-f)*.5,o,1.5),i.fillStyle="rgba(20,22,24,.4)",i.fillRect(0,p-3,o,8);for(let m=0;m<8;m++)i.fillStyle=u(),i.fillRect(m*o/8+3,p+5,o/8-6,g-5),r()<.3&&(i.fillStyle="rgba(235,232,222,.75)",i.fillRect(m*o/8+3,p,o/8-6,g*(.15+r()*.5)));i.fillStyle="rgba(255,255,255,.12)",i.fillRect(0,p,o,4),i.fillStyle="rgba(60,55,50,.15)",i.fillRect(0,f+l-5,o,5)}else{for(let p=0;p<4;p++){if(s==="old"&&r()<.1)continue;let g=o/4*.58,m=p*o/4+(o/4-g)/2,b=f+l*.24,_=l*.48;if(i.fillStyle="#a9aca9",i.fillRect(m-4,b-4,g+8,_+8),i.fillStyle=u(),i.fillRect(m,b,g,_),i.fillStyle="#b9bcba",i.fillRect(m+g/2-2,b,4,_),i.fillStyle="rgba(20,22,24,.45)",i.fillRect(m,b,g,_*.16),i.fillRect(m,b,g*.06,_),i.fillStyle="rgba(255,255,255,.35)",i.fillRect(m-5,b+_+4,g+10,4),r()<.3&&(i.fillStyle="rgba(235,230,215,.8)",i.fillRect(m,b,g,_*(.2+r()*.5))),r()<.35)i.fillStyle="#c4c3bd",i.fillRect(m+g+8,b+_*.55,30,20),i.fillStyle="#8a8985",i.fillRect(m+g+10,b+_*.55+4,12,12);else if(r()<.25){i.fillStyle="#c9ccce",i.fillRect(m+g+8,b+_*.2,26,_*.7);for(let S=0;S<_*.7;S+=5)i.fillStyle="rgba(60,62,64,.35)",i.fillRect(m+g+8,b+_*.2+S,26,2)}if(s==="old"&&r()<.3){let S=i.createLinearGradient(0,b+_,0,b+_+40);S.addColorStop(0,"rgba(70,68,64,.12)"),S.addColorStop(1,"rgba(70,68,64,0)"),i.fillStyle=S,i.fillRect(m+r()*g,b+_+8,2,40)}}i.fillStyle="rgba(60,55,50,.12)",i.fillRect(0,f+l-5,o,5)}}ae(i,o,a,{streaks:s==="old"?.25:.08,stains:s==="old"?.15:.04,cracks:0,seed:t+3})}let c=new Ie(n);return c.colorSpace=Jt,c.wrapS=c.wrapT=Te,c.anisotropy=8,c}var Cd={glass:[6259844,10269880,12635348,8033960,9085112,5207156,12109004,6851216],office:[14210768,12632771,11843770,13682874,10659498,13025460,12371148,9343636,10261126],flats:[14867661,13944494,12760220,14339768,11707020,9863274,13288118,12634320,9073764,12099724],old:[13944492,12629148,11840670,14208178,10655364,12496534,11975356,10128508,9341574],wood:[14735560,13682876,15525594,11839640,12893876,11048064,14471356,12365984],tile:[13417632,12232330,11179130,13943464,9864306,12759710,11707540,9204322,10783350],panel:[14210778,13289678,12500162,14473424,12106944,13618114,11052724],hotel:[15526630,14868698,14211804,15131352,13488079],grid:[9080466,7238262,10131604,6053988,11053736,8025192],band:[15790318,14869734,14080732,15394526]},Ll=[10257778,9073764,8022106,11049094,11839120,9342088,10657946,8157814,12629668,7234138,12104358,9732204],Pd={"13101-bldg-9607":{fins:4869716},"13101-bldg-9349":{kind:"panel",tone:4608620},"13101-bldg-8475":{kind:"grid",tone:6975090},"13101-bldg-8174":{kind:"grid",tone:5922402},"13101-bldg-9348":{kind:"grid",tone:7369848},"13101-bldg-8372":{kind:"hotel",tone:15921386},"13101-bldg-9230":{kind:"office",tone:13159116},"13101-bldg-9019":{kind:"office",tone:12370114},"13101-bldg-9315":{kind:"flats",tone:14997700},"13101-bldg-9265":{kind:"flats",tone:14471356},"13101-bldg-9016":{kind:"flats",tone:10124388},"13101-bldg-11664":{kind:"band",tone:15132386},"13101-bldg-11666":{kind:"office",tone:14079698},"13105-bldg-35587":{kind:"old",tone:10521208},"13105-bldg-42":{kind:"old",tone:14734524},"13105-bldg-66002":{kind:"tile",tone:14207148},"13101-bldg-9438":{kind:"old",tone:13945526},"13101-bldg-9380":{kind:"tile",tone:13417634}};function Ul(s,t,e,n){let i={};for(let _ of["glass","wood",...ko])for(let S=0;S<3;S++)i[_+S]=[];let r=[],o=[],a=[];oi.length=0;let l=[],u=[],c=s.filter(_=>_.part),h=new Set,d=(_,S)=>{let x=!1;for(let y=0,v=S.length-1;y<S.length;v=y++){let M=S[y],T=S[v];M[1]>_[1]!=T[1]>_[1]&&_[0]<(T[0]-M[0])*(_[1]-M[1])/(T[1]-M[1])+M[0]&&(x=!x)}return x};for(let _ of c){let S=0,x=0;for(let y of _.g)S+=y[0],x+=y[1];S/=_.g.length,x/=_.g.length;for(let y of s)!y.part&&Math.abs(y.g[0][0]-S)<300&&Math.abs(y.g[0][1]-x)<300&&d([S,x],y.g)&&h.add(y.id)}if(n.riverside){let _=[];for(let S of s){if(S.part||S.key==="13105-bldg-35587"){_.push(S);continue}let x=0,y=0;for(let M of S.g)x+=M[0],y+=M[1];x/=S.g.length,y/=S.g.length;let v=n.riverside(x,y);v&&(S.h??0)<20?_.push(...wd(S,v)):_.push(S)}s=_}let f=new At,p=0;for(let _ of s){if(!_.part&&h.has(_.id))continue;let S=_.g;if(S.length<4)continue;let x=0,y=0;for(let W of S)x+=W[0],y+=W[1];x/=S.length,y/=S.length;let v=Math.hypot(x,y);if(v>n.radius||!n.keep(x,y)||e(x,y))continue;let M=Math.abs(Go(S));if(M<8)continue;let T=S.map(W=>t.height(W[0],W[1])).sort((W,q)=>W-q),w=T[Math.floor(T.length/4)],A=_.key?(()=>{let W=7;for(let q=0;q<_.key.length;q++)W=W*31+_.key.charCodeAt(q)|0;return W})():0,E=_.key?A*.0137:x,R=_.key?A*.0071:y,P=ut(E,R),C=_.h??(_.lv?_.lv*3.35+1.2:0);C||(C=(M<60?2+Math.floor(P*3):M<250?3+Math.floor(P*5):M<900?5+Math.floor(P*6):6+Math.floor(P*7))*3.3+1);let N=_.mh??(_.ml?_.ml*3.35:0);if(C-N<1)continue;let I=C<20&&M<420?n.riverside?.(x,y)??null:null,D=!!I&&!_.key?.startsWith("13105-bldg-35587"),F=ut(E,R,142)<.42?"old":ut(E,R,143)<.4?"tile":ut(E,R,144)<.6||C>10.5?"flats":"wood";D&&F==="wood"&&(C=Math.min(10,Math.max(6,C)));let Y=_.key==="13101-bldg-7903",$=W=>{let q=0;for(let[O,B]of W)if(q+=B,P<q)return O;return W[W.length-1][0]},tt=_.key?Pd[_.key]:void 0,U=tt?.kind??(Y?"office":D?F:C>55||C>35&&M>1500?"glass":C>24?$([["office",.28],["band",.18],["grid",.14],["flats",.24],["tile",.16]]):M<200?$([["old",.42],["tile",.25],["flats",.15],["hotel",.18]]):$([["office",.2],["tile",.2],["flats",.2],["old",.15],["panel",.1],["hotel",.1],["grid",.05]])),z=S.slice(0,-1);Go(S)<0&&(z=[...z].reverse());let gt=Math.floor(ut(E,R,8)*3),Et=U==="glass"?[1.6,3.9]:U==="wood"?[2.6,3.1]:Il[U],Pt=Et[1]*(U==="glass"?1:.96+.08*ut(E,R,6)),Ct=Et[0]*(U==="glass"?1:.92+.16*ut(E,R,5)),zt=Math.floor(ut(E,R,4)*4)/4,Dt=Cd[U],$t=Dt[Math.floor(ut(E,R,2)*Dt.length)],Lt={"13101-bldg-8611":3167834,"13101-bldg-11322":8822972,"13101-bldg-9067":12374232,"13101-bldg-9607":3159096,"13101-bldg-9346":3422268};U==="glass"&&_.key&&Lt[_.key]!==void 0&&($t=Lt[_.key]),tt?.tone!==void 0&&($t=tt.tone),D&&($t=Ll[Math.floor(ut(E,R,145)*Ll.length)]),Y&&($t=15131870),f.setHex($t).lerp(new At(11052188),.1*ut(E,R,3)),U!=="glass"&&!D&&tt?.tone===void 0&&!Y&&f.multiplyScalar(.86+.08*ut(E,R,171)),U==="wood"&&f.lerp(new At(9078139),.12+.2*ut(E,R,3));let ce=new At(U==="glass"?5593178:7828332).multiplyScalar(.8+.3*ut(x,y,4)),V=w+C,it=w+N-(N>0?0:.5),st=(W,q,O,B=U,k=f)=>{let X=.01+.03*(Math.abs(Math.sin(x*12.7+y*4.3)*9631.7)%1),K=1-X/(Math.sqrt(M)/2),j=W.map(ft=>[x+(ft[0]-x)*K,y+(ft[1]-y)*K]),J=new De;J.moveTo(j[0][0],-j[0][1]);for(let ft of j.slice(1))J.lineTo(ft[0],-ft[1]);let H=new Ge(J,{depth:O-q,bevelEnabled:!1});H.rotateX(-Math.PI/2),H.translate(0,q,0);let rt=H.attributes.position,nt=H.attributes.normal,yt=H.attributes.uv;for(let ft=0;ft<rt.count;ft++){let Zt=nt.getX(ft),Vt=nt.getZ(ft);if(Math.abs(nt.getY(ft))>.5){yt.setXY(ft,0,0);continue}let un=Math.abs(Zt)>Math.abs(Vt)?rt.getZ(ft)*Math.sign(Zt):-rt.getX(ft)*Math.sign(Vt);yt.setXY(ft,un/(Ct*4)+zt,(rt.getY(ft)-w-.8)/(Pt*4))}let ct=H.index?H.toNonIndexed():H,ot=ct.attributes.position,et=ct.attributes.normal,pt=ct.attributes.uv,mt=[],Q=[],wt=[],Ht=[];for(let ft=0;ft<ot.count;ft+=3){let Zt=et.getY(ft);if(Math.abs(Zt)>.5){if(Zt>0)for(let Vt=0;Vt<3;Vt++)Ht.push(ot.getX(ft+Vt),ot.getY(ft+Vt),ot.getZ(ft+Vt));continue}for(let Vt=0;Vt<3;Vt++)mt.push(ot.getX(ft+Vt),ot.getY(ft+Vt),ot.getZ(ft+Vt)),Q.push(et.getX(ft+Vt),et.getY(ft+Vt),et.getZ(ft+Vt)),wt.push(pt.getX(ft+Vt),pt.getY(ft+Vt))}let bt=new Ut;bt.setAttribute("position",new at(mt,3)),bt.setAttribute("normal",new at(Q,3)),bt.setAttribute("uv",new at(wt,2)),bt.setAttribute("color",new at(new Float32Array(mt.length).map((ft,Zt)=>[k.r,k.g,k.b][Zt%3]),3)),i[B+gt].push(bt);let Nt=new Ut;Nt.setAttribute("position",new at(Ht,3)),Nt.computeVertexNormals(),Nt.setAttribute("color",new at(new Float32Array(Ht.length).map((ft,Zt)=>[ce.r,ce.g,ce.b][Zt%3]),3)),Nt.setAttribute("uv",new at(new Float32Array(Ht.length/3*2),2)),l.push(Nt)},_t=D&&U!=="wood"&&C>9&&M>25&&ut(E,R,146)<.5,vt=U!=="glass"&&!D&&C>17&&M>150&&!_.part&&ut(E,R,7)<.45;if(vt){let W=Pt*(1+Math.floor(ut(E,R,9)*2)),q=Math.sqrt(M/Math.PI),O=Math.max(.55,1-1.8/q);st(z,it,V-W),st(z.map(B=>[x+(B[0]-x)*O,y+(B[1]-y)*O]),V-W,V)}else if(_t){let W=1e9;for(let B of z)W=Math.min(W,(B[0]-x)*I.nx+(B[1]-y)*I.nz);let q=1.4+ut(E,R,147)*1.4,O=Vo([...z,z[0]],x+I.nx*(W+q),y+I.nz*(W+q),I.nx,I.nz);st(z,it,V-Pt),O&&st(O.slice(0,-1),V-Pt,V)}else st(z,it,V);if(_.key==="13101-bldg-8611"&&!_.part){let W=[74.4,93.6],q=[154.3,121.1],O=q[0]-W[0],B=q[1]-W[1],k=Math.hypot(O,B),X=O/k,K=B/k,j=K,J=-X,H=(pt,mt)=>[W[0]+X*pt+j*mt,W[1]+K*pt+J*mt],rt=pt=>Go([...pt,pt[0]])<0?[...pt].reverse():pt,nt=20.4,yt=16.9,ct=new At(7236712);st(rt([H(1,-.5),H(k-1,-.5),H(k-2.5,9),H(2.5,9)]),it,nt,"band",ct),st(rt([H(4,9),H(k-4,9),H(k-5,15.5),H(5.5,15.5)]),it,yt,"band",ct.clone().multiplyScalar(.9));let ot=(pt,mt,Q,wt,Ht,bt,Nt)=>{let ft=new kt(pt,mt,Q);ft.rotateY(Math.atan2(X,K)-Math.PI/2);let[Zt,Vt]=H(wt,Ht);ft.translate(Zt,bt,Vt),ft.deleteAttribute("uv"),ft.setAttribute("uv",new at(new Float32Array(ft.attributes.position.count*2),2));let un=new At(Nt);ft.setAttribute("color",new at(new Float32Array(ft.attributes.position.count*3).map((ai,_e)=>[un.r,un.g,un.b][_e%3]),3)),u.push(ft.toNonIndexed())};ot(k-5,.9,.35,k/2,8.8,nt+.45,10131600),ot(k-10,.9,.35,k/2,15.3,yt+.45,10131600),ot(k-6,.5,7.5,k/2,4.6,nt+.25,4866098),ot(k-11,.5,5.5,k/2,12.2,yt+.25,4866098),st(rt([H(2,0),H(k-2,0),H(k-2,.35),H(2,.35)]),nt,nt+9.5,"glass",new At(9069632));let et=Kt(8611);for(let pt of[0,1])for(let mt=4+pt*1.7;mt<k-4;mt+=3+et()*2.2){let Q=pt?6+et()*2:1.5+et()*2.5,[wt,Ht]=H(mt,Q),bt=et();oi.push({x:wt,z:Ht,y:nt+.4,h:4.5+et()*4,w:1.9+et()*1.4,tone:bt<.45?"autumn":bt<.85?"green":"dark"})}for(let pt=3.5;pt<k-3.5;pt+=1.8+et()*1.4){let[mt,Q]=H(pt,7.8+et()*.8),wt=et();oi.push({x:mt,z:Q,y:nt+.3,h:1.3+et()*1.2,w:1.4+et()*1.1,tone:wt<.35?"autumn":wt<.75?"green":"dark"})}for(let pt of[0,1,2])for(let mt=6+pt*.9;mt<k-5;mt+=(pt===1?3.5:1.7)+et()*1.3){let Q=pt===0?10.3+et():pt===1?12+et()*1.5:14.4+et()*.8,[wt,Ht]=H(mt,Q),bt=et(),Nt=pt===1&&et()<.5;oi.push({x:wt,z:Ht,y:yt+.3,h:Nt?4+et()*2.5:1.1+et()*1.4,w:Nt?1.6+et():1.3+et()*1.2,tone:bt<.4?"autumn":bt<.8?"green":"dark"})}}if(U==="wood"){let W=0,q=0;for(let bt=0;bt<z.length;bt++){let Nt=z[bt],ft=z[(bt+1)%z.length],Zt=Math.hypot(ft[0]-Nt[0],ft[1]-Nt[1]);Zt>q&&(q=Zt,W=bt)}let O=z[W],B=z[(W+1)%z.length],k=(B[0]-O[0])/q,X=(B[1]-O[1])/q,K=-X,j=k,J=1e9,H=-1e9,rt=1e9,nt=-1e9;for(let bt of z){let Nt=(bt[0]-x)*k+(bt[1]-y)*X,ft=(bt[0]-x)*K+(bt[1]-y)*j;J=Math.min(J,Nt),H=Math.max(H,Nt),rt=Math.min(rt,ft),nt=Math.max(nt,ft)}let yt=.35;J-=yt,H+=yt,rt-=yt,nt+=yt;let ct=(bt,Nt)=>[x+k*bt[0]+K*bt[1],Nt,y+X*bt[0]+j*bt[1]],ot=ut(E,R,60)<.3,et=Math.min(2.2,(nt-rt)*(ot?.18:.3)),pt=[],mt=(bt,Nt,ft)=>{pt.push(...bt,...Nt,...ft,...bt,...ft,...Nt)},Q=V-.1;if(ot){let bt=ct([J,rt],Q),Nt=ct([H,rt],Q),ft=ct([H,nt],Q+et),Zt=ct([J,nt],Q+et);mt(bt,Nt,ft),mt(bt,ft,Zt),mt(ct([J,rt],Q),ct([J,nt],Q),Zt),mt(ct([H,rt],Q),ft,ct([H,nt],Q)),mt(ct([J,nt],Q),ct([H,nt],Q),ft),mt(ct([J,nt],Q),ft,Zt)}else{let bt=(rt+nt)/2,Nt=ct([J,bt],Q+et),ft=ct([H,bt],Q+et);mt(ct([J,rt],Q),ct([H,rt],Q),ft),mt(ct([J,rt],Q),ft,Nt),mt(ct([H,nt],Q),ct([J,nt],Q),Nt),mt(ct([H,nt],Q),Nt,ft),mt(ct([J,rt],Q),Nt,ct([J,nt],Q)),mt(ct([H,rt],Q),ct([H,nt],Q),ft)}let wt=new Ut;wt.setAttribute("position",new at(pt,3)),wt.computeVertexNormals(),wt.setAttribute("uv",new at(new Float32Array(pt.length/3*2),2));let Ht=new At([9343636,8224900,10791082,6055536,4869200,7233106,10133148,8022622][Math.floor(ut(E,R,61)*8)]).multiplyScalar(.85+.3*ut(E,R,62));wt.setAttribute("color",new at(new Float32Array(pt.length).map((bt,Nt)=>[Ht.r,Ht.g,Ht.b][Nt%3]),3)),a.push(wt)}if(v<380&&U!=="glass"&&!_.part&&C<40&&M>40){let W=-1,q=0;for(let O=0;O<z.length;O++){let B=z[O],k=z[(O+1)%z.length],X=k[0]-B[0],K=k[1]-B[1],j=Math.hypot(X,K);if(j<5)continue;let J=K/j,H=-X/j,rt=10-B[0],nt=-8-B[1],yt=(J*rt+H*nt)/Math.hypot(rt,nt);yt>W&&(W=yt,q=O)}if(W>0){let O=z[q],B=z[(q+1)%z.length],k=Math.hypot(B[0]-O[0],B[1]-O[1]),X=(B[0]-O[0])/k,K=(B[1]-O[1])/k,j=K,J=-X,H=(rt,nt,yt,ct,ot,et,pt)=>{let mt=new kt(rt,nt,yt);mt.rotateY(Math.atan2(X,K)-Math.PI/2),mt.translate(ct,ot,et),mt.deleteAttribute("uv"),mt.setAttribute("uv",new at(new Float32Array(mt.attributes.position.count*2),2));let Q=new At(pt);mt.setAttribute("color",new at(new Float32Array(mt.attributes.position.count*3).map((wt,Ht)=>[Q.r,Q.g,Q.b][Ht%3]),3)),u.push(mt)};for(let rt of[.15+ut(E,R,15)*.2,.6+ut(E,R,16)*.3]){let nt=O[0]+X*k*rt+j*.18,yt=O[1]+K*k*rt+J*.18;H(.12,C,.12,nt,w+C/2,yt,ut(E,R,17)<.5?9211014:7237740)}if(ut(E,R,18)<.4&&C<26){let rt=O[0]+X*(k-1.3)+j*1,nt=O[1]+K*(k-1.3)+J*1,yt=ut(E,R,19)<.5?7305844:9078912,ct=Math.max(1,Math.floor(C/3.1));for(let ot=1;ot<=ct;ot++){let et=w+ot*3.1;H(2.4,.12,1.6,rt,et,nt,yt),H(2.4,1,.06,rt+j*.8,et+.55,nt+J*.8,yt)}for(let[ot,et]of[[-1.15,-.75],[1.15,-.75],[-1.15,.75],[1.15,.75]])H(.1,C,.1,rt+X*ot+j*et,w+C/2,nt+K*ot+J*et,yt)}}}if(v<500&&!_.part&&N===0&&U!=="wood"&&!D&&_.key!=="13105-bldg-35587"&&M>(U==="old"?40:80)&&C>6)for(let W=0;W<z.length;W++){let q=z[W],O=z[(W+1)%z.length],B=Math.hypot(O[0]-q[0],O[1]-q[1]);if(B<2.5)continue;let k=(O[0]-q[0])/B,X=(O[1]-q[1])/B,K=X,j=-k,J=U==="glass"?5.5:3.6,H=(q[0]+O[0])/2+K*.08,rt=(q[1]+O[1])/2+j*.08,nt=new Ae(B,J+.6);nt.rotateY(Math.atan2(K,j)),nt.translate(H,w-.6+(J+.6)/2,rt);let yt=U==="glass"||U==="office"||U==="band"||U==="grid"?ut(E,R,80)<.75?1:0:ut(E+W,R,81)<.7?0:ut(E+W,R,82)<.5?2:1,ct=nt.attributes.uv;for(let ot=0;ot<ct.count;ot++)ct.setXY(ot,ct.getX(ot)*B/12+ut(E+W,R,83),(yt+ct.getY(ot))/3);o.push(nt.toNonIndexed())}if(v<480&&C<45&&U!=="glass"&&!_.part&&ut(E,R,12)<(U==="old"||U==="tile"?.7:.45)){let W=-1,q=0;for(let O=0;O<z.length;O++){let B=z[O],k=z[(O+1)%z.length],X=k[0]-B[0],K=k[1]-B[1],j=Math.hypot(X,K);if(j<4)continue;let J=K/j,H=-X/j,rt=10-B[0],nt=-8-B[1],yt=(J*rt+H*nt)/Math.hypot(rt,nt);yt>W&&(W=yt,q=O)}if(W>.2){let O=z[q],B=z[(q+1)%z.length],k=Math.hypot(B[0]-O[0],B[1]-O[1]),X=(B[0]-O[0])/k,K=(B[1]-O[1])/k,j=K,J=-X,H=Math.min(C-5,3+ut(E,R,13)*5),rt=w+3.2+H/2,nt=O[0]+X*.7+j*.55,yt=O[1]+K*.7+J*.55,ct=new Ae(.9,H);ct.rotateY(Math.atan2(X,K)),ct.translate(nt,rt,yt);let ot=Math.floor(ut(E,R,14)*8),et=ct.attributes.uv;for(let pt=0;pt<et.count;pt++)et.setXY(pt,(ot+et.getX(pt))/8,et.getY(pt));r.push(ct.toNonIndexed())}}if(v<420&&C>10&&C<50&&U!=="glass"&&U!=="wood"&&!_.part&&(ut(E,R,90)<.35||_.key==="13105-bldg-35587")){let W=-1,q=0;for(let O=0;O<z.length;O++){let B=z[O],k=z[(O+1)%z.length],X=k[0]-B[0],K=k[1]-B[1],j=Math.hypot(X,K);if(j<6)continue;let J=K/j,H=-X/j,rt=10-B[0],nt=-8-B[1],yt=(J*rt+H*nt)/Math.hypot(rt,nt);yt>W&&(W=yt,q=O)}if(W>.3){let O=z[q],B=z[(q+1)%z.length],k=Math.hypot(B[0]-O[0],B[1]-O[1]),X=(B[0]-O[0])/k,K=(B[1]-O[1])/k,j=K,J=-X,H=Math.min(k*.5,3+ut(E,R,91)*4),rt=1.1,nt=k*(.3+.4*ut(E,R,92)),yt=new Ae(rt,H);yt.rotateZ(Math.PI/2),yt.rotateY(Math.atan2(j,J)),yt.translate(O[0]+X*nt+j*.12,V-1.6,O[1]+K*nt+J*.12);let ct=_.key==="13105-bldg-35587"?0:Math.floor(ut(E,R,93)*8),ot=yt.attributes.uv;for(let et=0;et<ot.count;et++)ot.setXY(et,(ct+ot.getX(et))/8,ot.getY(et));r.push(yt.toNonIndexed())}}if(v<450&&M>40&&!_.part){let W=Math.min(10,2+Math.floor(M/90));for(let q=0;q<W;q++){let O=z[Math.floor(ut(x,y,10+q)*z.length)],B=.25+.5*ut(x,y,20+q),k=x+(O[0]-x)*B,X=y+(O[1]-y)*B,K=q===0&&M>200,j=K?3+ut(x,y,30)*4:.8+ut(x,y,31+q)*1.2,J=K?2.4+ut(x,y,32)*1.5:.7+ut(x,y,33+q)*.6,H=new kt(j,J,K?j*.8:j*.6);H.rotateY(ut(x,y,34)*3),H.translate(k,V+J/2,X);let rt=new At(K?10525844:12763320).multiplyScalar(.85+.2*ut(x,y,35+q));H.deleteAttribute("uv"),H.setAttribute("uv",new at(new Float32Array(H.attributes.position.count*2),2)),H.setAttribute("color",new at(new Float32Array(H.attributes.position.count*3).map((nt,yt)=>[rt.r,rt.g,rt.b][yt%3]),3)),u.push(H)}}let lt=(W,q,O,B,k,X,K,j)=>{let J=new kt(W,q,O);J.rotateY(K),J.translate(B,k,X),J.deleteAttribute("uv"),J.setAttribute("uv",new at(new Float32Array(J.attributes.position.count*2),2));let H=j instanceof At?j:new At(j);J.setAttribute("color",new at(new Float32Array(J.attributes.position.count*3).map((rt,nt)=>[H.r,H.g,H.b][nt%3]),3)),u.push(J)},It=(W,q,O,B,k,X)=>{let K=new oe(W,W,q,10);K.translate(O,B,k),K.deleteAttribute("uv"),K.setAttribute("uv",new at(new Float32Array(K.attributes.position.count*2),2));let j=new At(X);K.setAttribute("color",new at(new Float32Array(K.attributes.position.count*3).map((J,H)=>[j.r,j.g,j.b][H%3]),3)),u.push(K.toNonIndexed())};if((v<450||U==="glass"&&v<900)&&!_.part){let W=vt?z.map(B=>{let k=Math.sqrt(M/Math.PI),X=Math.max(.55,1-1.8/k);return[x+(B[0]-x)*X,y+(B[1]-y)*X]}):z,q=U==="glass"?new At(6975604):f.clone().multiplyScalar(.9),O=U==="glass"?2.2:.9+.4*ut(E,R,40);for(let B=0;B<W.length;B++){let k=W[B],X=W[(B+1)%W.length],K=Math.hypot(X[0]-k[0],X[1]-k[1]);K<.5||lt(K+.2,O,.22,(k[0]+X[0])/2,V+O/2,(k[1]+X[1])/2,Math.atan2(X[0]-k[0],X[1]-k[1])+Math.PI/2,q)}if(U!=="glass"&&M>40&&M<500&&ut(E,R,41)<.4){let B=x+(ut(E,R,42)-.5)*2,k=y+(ut(E,R,43)-.5)*2;It(.85,1.5,B,V+1.2+.75,k,12105390);for(let[X,K]of[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]])lt(.1,1.2,.1,B+X,V+.6,k+K,0,7105640)}if(C>24&&ut(E,R,44)<.35){let B=x+(ut(E,R,45)-.5)*3,k=y+(ut(E,R,46)-.5)*3,X=3+ut(E,R,47)*6;It(.05,X,B,V+X/2,k,9079430)}if(U!=="glass"&&v<600&&C<40&&ut(E,R,48)<.2){let B=ut(E,R,49)*3;lt(5.5,2.4,.15,x,V+2.6,y,B,[15263456,12073518,2775690][Math.floor(ut(E,R,50)*3)]);for(let k of[-2.2,0,2.2])lt(.12,1.4,.12,x+Math.cos(B)*k,V+.7,y-Math.sin(B)*k,B,5921366)}}if(tt?.fins!==void 0)for(let W=0;W<z.length;W++){let q=z[W],O=z[(W+1)%z.length],B=Math.hypot(O[0]-q[0],O[1]-q[1]);if(B<3)continue;let k=(O[0]-q[0])/B,X=(O[1]-q[1])/B,K=X,j=-k,J=Math.atan2(k,X)-Math.PI/2;for(let H=.75;H<B-.3;H+=1.5)lt(.12,C,.55,q[0]+k*H+K*.28,w+C/2,q[1]+X*H+j*.28,J,tt.fins)}if(_.key==="13101-bldg-9348"){let W=Math.min(9,Math.sqrt(M)*.5),q=9,O=5921886;for(let[B,k]of[[-1,-1],[1,-1],[-1,1],[1,1]])lt(.18,q,.18,x+B*W/2,V+q/2,y+k*W/2,0,O);for(let B=V+1.5;B<=V+q;B+=1.5){for(let X of[-1,1])lt(W,.1,.1,x,B,y+X*W/2,0,O),lt(.1,.1,W,x+X*W/2,B,y,0,O);let k=Math.hypot(W,1.5);for(let X of[-1,1]){let K=new kt(.07,k,.07);K.rotateZ(Math.atan2(W,1.5)*(X>0?1:-1)),K.translate(x,B-.75,y+X*W/2),K.deleteAttribute("uv"),K.setAttribute("uv",new at(new Float32Array(K.attributes.position.count*2),2));let j=new At(O);K.setAttribute("color",new at(new Float32Array(K.attributes.position.count*3).map((J,H)=>[j.r,j.g,j.b][H%3]),3)),u.push(K)}}}if(_.key==="13101-bldg-9349"){let W=[],q=[x,V+6.5,y];for(let Q=0;Q<z.length;Q++){let wt=z[Q],Ht=z[(Q+1)%z.length];W.push(wt[0],V,wt[1],Ht[0],V,Ht[1],q[0],q[1],q[2])}let O=new Ut;O.setAttribute("position",new at(W,3)),O.computeVertexNormals(),O.setAttribute("uv",new at(new Float32Array(W.length/3*2),2));let B=new At(9212054);O.setAttribute("color",new at(new Float32Array(W.length).map((Q,wt)=>[B.r,B.g,B.b][wt%3]),3)),a.push(O);let k=0,X=1;for(let Q=0;Q<z.length;Q++){let wt=z[Q],Ht=z[(Q+1)%z.length],bt=Math.hypot(Ht[0]-wt[0],Ht[1]-wt[1]);if(bt<3)continue;let Nt=(Ht[1]-wt[1])/bt;Nt<X&&(X=Nt,k=Q)}let K=z[k],j=z[(k+1)%z.length],J=Math.hypot(j[0]-K[0],j[1]-K[1]),H=(j[0]-K[0])/J,rt=(j[1]-K[1])/J,nt=rt,yt=-H,ct=Math.atan2(H,rt)-Math.PI/2,ot=7314636,et=J*.22,pt=K[0]+H*et+nt*1.1,mt=K[1]+rt*et+yt*1.1;for(let Q=w+3;Q<V-.5;Q+=3)lt(3.2,.12,2,pt,Q,mt,ct,8225416),lt(3.2,1.1,.05,pt+nt*1,Q+.6,mt+yt*1,ct,ot),lt(.05,1.1,2,pt+H*1.6,Q+.6,mt+rt*1.6,ct,ot),lt(.05,1.1,2,pt-H*1.6,Q+.6,mt-rt*1.6,ct,ot);for(let[Q,wt]of[[-1.6,-1],[1.6,-1],[-1.6,1],[1.6,1]])lt(.12,V-w,.12,pt+H*Q+nt*wt,w+(V-w)/2,mt+rt*Q+yt*wt,ct,ot)}if(v<320&&!_.part&&N===0&&C<70&&(U==="office"||U==="tile"||U==="old"||U==="flats"||U==="grid"||U==="hotel")||Y){let W=f.clone().lerp(new At(15921386),.25),q=f.clone().multiplyScalar(.92);for(let O=0;O<z.length;O++){let B=z[O],k=z[(O+1)%z.length],X=Math.hypot(k[0]-B[0],k[1]-B[1]);if(X<4)continue;let K=(k[0]-B[0])/X,j=(k[1]-B[1])/X,J=j,H=-K,rt=Math.atan2(K,j)-Math.PI/2,nt=10-B[0],yt=-8-B[1];if((J*nt+H*yt)/Math.hypot(nt,yt)<-.25)continue;let ct=(pt,mt)=>Math.abs(J)>Math.abs(H)?mt*Math.sign(J):-pt*Math.sign(H),ot=ct(B[0],B[1]),et=ct(k[0],k[1]);if(U!=="flats"||ut(E,R,70)<.5){let pt=Math.min(ot,et),mt=Math.max(ot,et),Q=-zt*4*Ct;for(let wt=Math.ceil((pt+.4-Q)/Ct);wt*Ct+Q<mt-.4;wt++){let Ht=(wt*Ct+Q-ot)/(et-ot)*X;Ht<.4||Ht>X-.4||lt(.32,C-.4,.2,B[0]+K*Ht+J*.1,w+(C-.4)/2,B[1]+j*Ht+H*.1,rt,W)}}if(!Y)for(let pt=w+.8+Pt;pt<V-1.5;pt+=Pt)lt(X,.22,.16,(B[0]+k[0])/2+J*.08,pt-.11,(B[1]+k[1])/2+H*.08,rt,q);lt(X+.3,.45,.4,(B[0]+k[0])/2+J*.18,V-.25,(B[1]+k[1])/2+H*.18,rt,W)}}if(v<320&&!_.part&&!D&&(U==="old"||U==="tile"||U==="office"||U==="grid")&&C<45){let W=0;for(let q=0;q<z.length&&W<36;q++){let O=z[q],B=z[(q+1)%z.length],k=Math.hypot(B[0]-O[0],B[1]-O[1]);if(k<4)continue;let X=(B[0]-O[0])/k,K=(B[1]-O[1])/k,j=K,J=-X,H=Math.atan2(X,K)-Math.PI/2,rt=10-O[0],nt=-8-O[1];if((j*rt+J*nt)/Math.hypot(rt,nt)<-.1)continue;let yt=Math.floor((C-.8)/Pt);for(let ct=1;ct<yt&&W<36;ct++)for(let ot=Ct*.5;ot<k-.6&&W<36;ot+=Ct){if(ut(E+ot*1.3,R+ct*2.1+q,176)>.16)continue;let et=O[0]+X*ot+j*.22,pt=O[1]+K*ot+J*.22,mt=w+.8+ct*Pt-Pt*.08;lt(.78,.56,.3,et,mt,pt,H,13289664),lt(.7,.04,.45,et+j*.02,mt-.3,pt+J*.02,H,5921366),W++}}}if((U==="flats"||U==="wood")&&v<360&&!_.part){let W=-1,q=0;for(let O=0;O<z.length;O++){let B=z[O],k=z[(O+1)%z.length],X=k[0]-B[0],K=k[1]-B[1],j=Math.hypot(X,K);if(j<(U==="wood"?3:5))continue;let J=K/j,H=-X/j,rt=10-B[0],nt=-8-B[1],yt=(J*rt+H*nt)/Math.hypot(rt,nt);yt>W&&(W=yt,q=O)}if(W>0){let O=z[q],B=z[(q+1)%z.length],k=Math.hypot(B[0]-O[0],B[1]-O[1]),X=(B[0]-O[0])/k,K=(B[1]-O[1])/k,j=K,J=-X,H=Math.atan2(X,K)-Math.PI/2,rt=(O[0]+B[0])/2,nt=(O[1]+B[1])/2,yt=Math.floor((V-w)/Pt);for(let ct=1;ct<yt;ct++){let ot=w+.8+ct*Pt;if(U==="wood"){if(ut(E,R+ct,52)<.3)continue;let et=Math.min(k-.6,3.6);lt(et,.08,.8,rt+j*.4,ot,nt+J*.4,H,9079428),lt(et,.05,.05,rt+j*.8,ot+.95,nt+J*.8,H,10132632);for(let pt of[-et/2,0,et/2])lt(.04,.95,.04,rt+X*pt+j*.8,ot+.48,nt+K*pt+J*.8,H,10132632);lt(et*.9,.035,.035,rt+j*.55,ot+1.75,nt+J*.55,H,13158592),ut(E,R+ct,53)<.6&&lt(.75,.55,.28,rt+X*(et/2-.5)+j*.3,ot+.32,nt+K*(et/2-.5)+J*.3,H,13947594);continue}lt(k-.4,.16,1,rt+j*.5,ot,nt+J*.5,H,14210768),lt(k-.4,1,.1,rt+j*1,ot+.55,nt+J*1,H,f.clone().lerp(new At(15789800),.5));for(let et=-k/2+1;et<k/2-1;et+=Ct){ut(E+et,R+ct,51)<.45&&lt(.8,.55,.3,rt+X*et+j*.35,ot+.36,nt+K*et+J*.35,H,13684422);let pt=ut(E+et,R+ct,172);if(pt<.3&&v<300){let mt=.5+pt*1.2,Q=.4+ut(E+et,R+ct,173)*.5;lt(mt,Q,.04,rt+X*(et+.6)+j*.75,ot+1.6-Q/2,nt+K*(et+.6)+J*.75,H,[15263456,11058384,14198952,9079952,3819104,14208176][Math.floor(ut(E+et,R+ct,174)*6)])}else pt<.45&&lt(.6,.7,.5,rt+X*(et-.5)+j*.45,ot+.43,nt+K*(et-.5)+J*.45,H,[6974576,9075298,4872810][Math.floor(ut(E+et,R+ct,175)*3)])}}}}if(D&&v<420&&U!=="wood"){let W=[15263456,11058384,14198952,9079952,3819104,14208176,15790314,6978138];for(let q=0;q<z.length;q++){let O=z[q],B=z[(q+1)%z.length],k=Math.hypot(B[0]-O[0],B[1]-O[1]);if(k<3)continue;let X=(B[0]-O[0])/k,K=(B[1]-O[1])/k,j=K,J=-X,H=Math.atan2(X,K)-Math.PI/2,rt=-(j*I.nx+J*I.nz),nt=10-O[0],yt=-8-O[1],ct=(j*nt+J*yt)/Math.hypot(nt,yt);if(rt<.5&&ct<.4)continue;let ot=(O[0]+B[0])/2,et=(O[1]+B[1])/2,pt=Math.floor((C-.8)/Pt),mt=(Q,wt)=>ut(E+q*3.1,R+Q*1.7,wt);for(let Q=1;Q<=pt-(_t&&rt>.5?1:0);Q++){let wt=w+.8+Q*Pt-Pt+.05;if(Q===1)continue;let Ht=mt(Q,150);if(rt>.5&&Ht<.62){let bt=Math.min(k-.5,2.4+mt(Q,151)*3),Nt=(mt(Q,152)-.5)*(k-bt)*.8,ft=ot+X*Nt,Zt=et+K*Nt,Vt=.75+mt(Q,153)*.35;lt(bt,.14,Vt,ft+j*Vt/2,wt,Zt+J*Vt/2,H,10131086);let un=mt(Q,154)<.45,ai=un?f.clone().lerp(new At(14210252),.4):new At(6185054);if(un)lt(bt,1,.06,ft+j*Vt,wt+.55,Zt+J*Vt,H,ai);else{lt(bt,.05,.06,ft+j*Vt,wt+1.05,Zt+J*Vt,H,ai);for(let _e=-bt/2;_e<=bt/2+.01;_e+=.12)lt(.025,1,.025,ft+X*_e+j*Vt,wt+.55,Zt+K*_e+J*Vt,H,ai);for(let _e of[-1,1])lt(.05,1,Vt,ft+X*_e*bt/2+j*Vt/2,wt+.55,Zt+K*_e*bt/2+J*Vt/2,H,ai)}if(mt(Q,155)<.75){let _e=bt/2-.5;lt(.78,.58,.3,ft+X*_e+j*.3,wt+.36,Zt+K*_e+J*.3,H,13618372)}if(mt(Q,156)<.6){let _e=bt*.85,Wi=Vt*.55;lt(_e,.035,.035,ft+j*Wi,wt+1.85,Zt+J*Wi,H,12105904);let Zo=2+Math.floor(mt(Q,157)*4);for(let Ln=0;Ln<Zo;Ln++){let Ko=-_e/2+.3+(_e-.6)*(Ln+.5)/Zo,cc=.35+mt(Q+Ln,158)*.35,Jo=.45+mt(Q+Ln,159)*.5;lt(cc,Jo,.03,ft+X*Ko+j*Wi,wt+1.83-Jo/2,Zt+K*Ko+J*Wi,H,W[Math.floor(mt(Q+Ln,160)*W.length)])}}}else if(Ht<.85){let bt=(mt(Q,161)-.5)*(k-1.2);lt(.78,.56,.3,ot+X*bt+j*.2,wt+.45,et+K*bt+J*.2,H,13289664),lt(.7,.04,.4,ot+X*bt+j*.22,wt+.15,et+K*bt+J*.22,H,6974054)}}if(rt>.5||ct>.6){let Q=(ut(E+q,R,162)-.5)*(k-.6);if(lt(.1,C-.4,.1,ot+X*Q+j*.1,w+(C-.4)/2,et+K*Q+J*.1,H,9079428),lt(.06,C*.6,.06,ot+X*(Q+.25)+j*.08,w+C*.3,et+K*(Q+.25)+J*.08,H,10127978),ut(E+q,R,163)<.35&&k>3.5){let wt=new Ae(.55,1.4+ut(E+q,R,164)*1.2);wt.rotateZ(Math.PI/2),wt.rotateY(Math.atan2(j,J)),wt.translate(ot+X*(-Q*.5)+j*.08,w+3.4+ut(E+q,R,165)*1.5,et+K*(-Q*.5)+J*.08);let Ht=Math.floor(ut(E+q,R,166)*8),bt=wt.attributes.uv;for(let Nt=0;Nt<bt.count;Nt++)bt.setXY(Nt,(Ht+bt.getX(Nt))/8,bt.getY(Nt));r.push(wt.toNonIndexed())}}}if(_t){let q=1e9,O=0;for(let ot=0;ot<z.length;ot++){let et=z[ot],pt=z[(ot+1)%z.length];if(Math.hypot(pt[0]-et[0],pt[1]-et[1])<2)continue;let Q=((et[0]+pt[0])/2-x)*I.nx+((et[1]+pt[1])/2-y)*I.nz;Q<q&&(q=Q,O=ot)}let B=z[O],k=z[(O+1)%z.length],X=Math.hypot(k[0]-B[0],k[1]-B[1]),K=(k[0]-B[0])/X,j=(k[1]-B[1])/X,J=j,H=-K,rt=Math.atan2(K,j)-Math.PI/2,nt=(B[0]+k[0])/2,yt=(B[1]+k[1])/2,ct=V-Pt;lt(X,.05,.05,nt+J*.1,ct+1.1,yt+H*.1,rt,6974570);for(let ot=-X/2;ot<=X/2;ot+=1.2)lt(.04,1.1,.04,nt+K*ot+J*.1,ct+.55,yt+j*ot+H*.1,rt,6974570);ut(E,R,167)<.5&&lt(.9,.6,.35,nt+K*X*.25+J*.6,ct+.3,yt+j*X*.25+H*.6,rt,13158078)}if(ut(E,R,168)<.45&&M>30){let O=(ut(E,R,169)-.5)*2,B=(ut(E,R,170)-.5)*2;lt(2.2,2.5,2.2*1.2,x+O,V+1.25,y+B,Math.atan2(I.tx,I.tz),f.clone().multiplyScalar(.92))}}p++}let g=new ne,m=(_,S)=>{for(let x=0;x<_.length;x+=500){let y=bn(_.slice(x,x+500).map(M=>M.index?M.toNonIndexed():M),!1);if(!y)continue;let v=new Ot(y,S);v.castShadow=!0,v.receiveShadow=!0,g.add(v)}};["glass","wood",...ko].forEach((_,S)=>{for(let x=0;x<3;x++){if(!i[_+x].length)continue;let y=_==="glass"||_==="wood"?Rd(_,11+S*7+x*101):Nl(_,11+S*7+x*101),v=new re({vertexColors:!0,map:y,roughness:_==="glass"?.06:.85,metalness:_==="glass"?.75:0});v.name="facade_"+_,v.userData.weather=_==="wood"?.45:_==="old"?.15:_==="tile"?.1:.06,_!=="glass"&&_!=="wood"&&Object.assign(v.userData,Dl(_)),m(i[_+x],v)}});{let _=new re({vertexColors:!0,roughness:.75,metalness:.15,side:Ee});_.userData.weather=.8,m(a,_)}m(r,Ad()),m(o,Ed());{let _=new re({vertexColors:!0,roughness:.9});_.userData.weather=.3,m(l,_)}{let _=new re({vertexColors:!0,roughness:.7,metalness:.1});_.userData.weather=.15,m(u,_)}return console.log("town:",p,"buildings"),g}function Fl(){let s=new ne,t=fe("#b3aea4"),e=fe("#8f8a82",!1),n=Mt(14868698,{map:"asphalt_02",rough:.9}),i=fe("#8a857c"),r=new Map,o=(c,h,d,f,p,g,m)=>{let b=new kt(Math.abs(p-h),Math.abs(g-d),Math.abs(m-f),Math.max(1,Math.ceil(Math.abs(p-h)/3)),1,Math.max(1,Math.ceil(Math.abs(m-f)/3)));b.translate((h+p)/2,(d+g)/2,(f+m)/2);let _=b.attributes.position,S=b.attributes.normal,x=b.attributes.uv;for(let v=0;v<_.count;v++){let M=Math.abs(S.getY(v)),T=Math.abs(S.getX(v));x.setXY(v,(M>.5?_.getX(v):T>.5?_.getZ(v):_.getX(v))/3,(M>.5?_.getZ(v):_.getY(v))/3)}let y=r.get(c);y||(y=[],r.set(c,y)),y.push(b.toNonIndexed())},a=Yt.z0-14,l=Yt.z1+4;o(e,Yt.x0,se-1.6,a,Yt.x1,se-.25,l),o(n,Yt.x0+3.6,se-.3,a,Yt.x1-3.6,se-.1,l);for(let[c,h]of[[Yt.x0,Yt.x0+3.6],[Yt.x1-3.6,Yt.x1]])o(i,c,se-.3,a,h,se,l);for(let c of[Yt.x0+.15,Yt.x1-.15]){o(t,c-.22,se,a,c+.22,se+.35,l),o(t,c-.25,se+.95,a,c+.25,se+1.18,l);for(let h=a+.6;h<l;h+=1.25)o(t,c-.16,se+.35,h-.18,c+.16,se+.95,h+.18);for(let h=a+4;h<l;h+=18)o(t,c-.4,se,h-.45,c+.4,se+1.5,h+.45)}let u=Mt(3092787,{rough:.5,metal:.5});for(let c=a+4;c<l;c+=36)for(let h of[Yt.x0+.15,Yt.x1-.15]){let d=new oe(.09,.12,4.2,8);d.translate(h,se+1.5+2.1,c);let f=r.get(u);f||(f=[],r.set(u,f)),f.push(d.toNonIndexed());let p=new kt(.5,.5,.5);p.translate(h,se+5.9,c),f.push(p.toNonIndexed())}{let f=te+3.2,p=[],g=[],m=[],b=32;for(let x=0;x<=b;x++){let y=x/b,v=0-64/2+64*y,M=f+11*(1-Math.pow(2*y-1,2));for(let T of[Yt.x0+.6,Yt.x1-.6])p.push(T,M,v),m.push(T/3,v/3)}for(let x=0;x<b;x++){let y=x*2,v=y+1,M=y+2,T=y+3;g.push(y,M,v,v,M,T)}let _=new Ut;_.setAttribute("position",new at(p,3)),_.setAttribute("uv",new at(m,2)),_.setIndex(g),_.computeVertexNormals();let S=t.clone();S.side=Ee,s.add(new Ot(_,S));for(let x of[Yt.x0+.6,Yt.x1-.6])for(let y=0;y<b;y++){let v=(y+.5)/b,M=0-64/2+64*v,T=f+11*(1-Math.pow(2*v-1,2));o(t,x-.5,T-1.2,M-64/b/2-.05,x+.5,T+.3,M+64/b/2+.05),y%3===1&&T<se-3&&o(t,x-.45,T,M-.5,x+.45,se-1.6,M+.5)}for(let x of[0-64/2,0+64/2])o(e,Yt.x0,te-1,x-3,Yt.x1,se-1.6,x+3)}for(let[c,h]of r)He(s,c,h,400);return s.traverse(c=>{c instanceof Ot&&(c.castShadow=!0,c.receiveShadow=!0)}),$r(-(Yt.z1+4),Yt.x0+.5,-(Yt.z0-14),Yt.x1+.1,se),s}var Ho={kept:0,dropped:0,trees:[]};function Bl(s,t,e=()=>!0){let n=Kt(91),i=[],r=s.riverN.offset(19,2);for(let m=r.project(-60,-50).s;m<r.project(330,120).s;m+=13+n()*9){let b=r.at(m);i.push({x:b.x,z:b.z,h:7+n()*3,w:2.3+n()*1.1,tone:n()<.3?"autumn":"green"})}{let m=s.sotobori.offset(9.8,2);for(let b=m.project(-10,-40).s;b<m.len;b+=12+n()*6){let _=m.at(b);if(_.x>330)break;i.push({x:_.x,z:_.z,h:7+n()*3,w:2.3+n()*1.1,tone:n()<.3?"autumn":"green"})}}for(let m=-5;m<110;m+=3.2)for(let b=-45;b<30;b+=3.2){let _=m+(n()-.5)*2.4,S=b+(n()-.5)*2.4,x=s.maruB.project(_,S),y=s.maruA.project(_,S),v=s.sotobori.project(_,S);if(x.dist>40||v.dist>40)continue;let M=Math.min(Math.abs(y.lat),Math.abs(x.lat))>4.5&&x.lat>0==y.lat>0,T=s.riverN.project(_,S);if(!M||v.lat>-6.5||T.lat<1.5||t.height(_,S)<4.5)continue;let w=n()<.12;i.push({x:_,z:S,h:w?6+n()*4:1.4+n()*1.8,w:w?2.6+n()*1.5:1.4+n()*1.4,tone:n()<.2?"autumn":w?"green":"dark"})}let o=s.maruB.offset(7,2);for(let m=o.project(40,-14).s;m<o.project(75,25).s;m+=9+n()*8){let b=o.at(m);i.push({x:b.x,z:b.z,h:1.2+n()*1.5,w:1.5+n()*1.5,tone:n()<.25?"autumn":"dark"})}for(let[m,b]of[[-30,62],[-18,66],[40,70],[70,78],[100,92]])i.push({x:m,z:b,h:7+n()*4,w:3+n()*2,tone:"green"});for(let[m,b,_,S,x]of[[85,-6,10,3.6,"green"],[66,-12,8,3.6,"autumn"]]){let y=null,v=1e9;for(let M=-12;M<=12;M+=1.5)for(let T=-12;T<=12;T+=1.5){let w=Math.hypot(M,T);w<v&&e(m+M,b+T,1.5)&&(v=w,y=[m+M,b+T])}y&&i.push({x:y[0],z:y[1],h:_,w:S,tone:x})}let a=i.length;for(let m=i.length-1;m>=0;m--)e(i[m].x,i[m].z,1)||i.splice(m,1);i.push(...oi);{let m=s.riverN,b=m.project(14,-28).s,_=m.project(72,0).s;for(let S=Math.min(b,_);S<Math.max(b,_);S+=2.5+n()*4){let x=m.at(S),y=x.dz,v=-x.dx,M=Math.min(s.maruA.project(x.x,x.z).dist,s.maruB.project(x.x,x.z).dist),T=Math.max(1.2,Math.min(13,M-2.2)),w=.15+n()*.7,A=n()<.25;i.push({x:x.x+y*T*w,z:x.z+v*T*w,y:4.64+(Tt-.42-4.64)*w,h:A?1.6+n()*1.2:.6+n()*.7,w:A?1.6+n()*1.2:.8+n()*.8,tone:n()<.15?"autumn":n()<.6?"dark":"green"})}}Ho.kept=i.length,Ho.dropped=a-i.length,Ho.trees=i.map(m=>[m.x,m.z]);let l=[[],[],[],[]],u=[[],[],[],[]],c=[],h=new oe(.09,.16,1,6);h.translate(0,.5,0);let d=new Ae(1,1);d.userData.keepUV=!0;for(let m of i){let b=m.y!==void 0?m.y:m.x>-12&&m.x<82&&m.h<7?Tt-.4+Math.max(0,t.height(m.x,m.z)-Tt)*.5:t.height(m.x,m.z);c.push(Ui(h,m.x,b,m.z,1.6,m.h*.55,1.6));let _=m.tone==="autumn"?u:l;if(m.h>=5){let x=m.w,y=m.h*.62,v=b+m.h-y*.55,M=m.x,T=m.z,w=m.tone==="autumn"?.6:1,A=Math.round(x*x*y*5.5*w),E=new L(.45,.75,.48).normalize();for(let R=0;R<A;R++){let P=n()*6.283,C=1-n()*1.75,N=Math.sqrt(Math.max(0,1-C*C)),I=.86+.14*Math.sin(P*3+m.x)*Math.cos(C*4+m.z),D=Math.pow(n(),.35),F=(.55+.45*D)*I,G=Math.cos(P)*N*F,Y=C*F,$=Math.sin(P)*N*F,tt=M+G*x,U=v+Y*y*.55,z=T+$*x,gt=new L(G,Y*1.3+.15,$).normalize(),Et=gt.dot(E),Pt=D<.55?0:Et<-.1?1:Et<.45?2:3,Ct=.55+n()*.45;for(let zt of[0,1.5708]){let Dt=Ui(d,tt,U,z,Ct,Ct,Ct,n()*6.283+zt,(n()-.5)*1.4,(n()-.5)*1.4),$t=Dt.attributes.normal;for(let Lt=0;Lt<$t.count;Lt++)$t.setXYZ(Lt,gt.x,gt.y,gt.z);_[Pt].push(Dt)}}for(let R=0;R<6;R++){let P=n()*6.283,C=x*(.4+n()*.35),N=y*(.2+n()*.3),I=Math.hypot(C,N),D=new oe(.05,.11,I,5);D.translate(0,I/2,0),c.push(Ui(D,m.x,b+m.h*.42,m.z,1,1,1,-P,-Math.atan2(C,N)))}continue}let S=3+Math.floor(n()*3);for(let x=0;x<S;x++){let y=n()*6.283,v=m.w*(.2+n()*.4),M=m.x+Math.cos(y)*v,T=m.z+Math.sin(y)*v,w=b+m.h*(.3+n()*.4),A=m.w*(.4+n()*.3),E=m.h*(.4+n()*.3);ml(_,n,M,w-E*.3,T,A,E,A*(.7+n()*.5))}}let f=new ne,p=[2372380,3821354,5203510,6781002],g=[4863526,7228464,9070136,8024134];return l.forEach((m,b)=>Zr(f,Co(p[b]),m)),u.forEach((m,b)=>Zr(f,Co(g[b]),m)),Zr(f,new re({color:3879208,roughness:.9}),c),f.traverse(m=>{m instanceof Ot&&(m.castShadow=!0,m.receiveShadow=!0)}),f}var is={trunk:15,primary:14,secondary:12,tertiary:9,unclassified:6,residential:5.5,living_street:4.5,service:3.5,pedestrian:5};function Ol(s,t,e,n){let i=new ne,r=Mt(15658214,{map:"asphalt_02",rough:.92}),o=Mt(12434098,{rough:.8}),a=Mt(14211282,{rough:.5,metal:.3}),l=[],u=[],c=[],h=[],d=[];for(let f of s.roads){let p=is[f.k];if(!p||f.bridge)continue;let g=(f.id===254325088?t.sotobori.pts:f.g).filter(y=>Math.hypot(y[0],y[1])<700);if(g.length<2)continue;let m=new Ue(g);if(m.len<4)continue;let b=f.id===254325088,_=y=>{let v=m.at(y),M=e.height(v.x,v.z);return(b&&v.x>-15&&v.x<85?t.sbY(v.x,v.z):M)+.06},S=-1,x=y=>{if(S>=0&&y-S>2){if(l.push(Ft(m,[[p/2,0],[-p/2,0]],_,{s0:S,s1:y,step:3,tile:6})),p>=9)for(let v of[p/2-.4,-(p/2-.4)])u.push(Ft(m,[[v+.08,.01],[v-.08,.01]],_,{s0:S,s1:y,step:3}));if(p>=8)for(let v=S+2;v+5<y;v+=10)u.push(Ft(m,[[.07,.012],[-.07,.012]],_,{s0:v,s1:v+5,step:2.5}));if(p>=6)for(let v of[1,-1]){let M=v*p/2,T=v>0?[[M+.22,-.05],[M+.22,.15],[M,.15],[M,-.05]]:[[M,-.05],[M,.15],[M-.22,.15],[M-.22,-.05]];h.push(Ft(m,T,_,{s0:S,s1:y,step:3}))}for(let v=S+7;v<y;v+=23+v*7.3%11){let M=m.at(v),T=(v*3.1%1-.5)*p*.5,w=new oe(.32,.32,.02,14);w.translate(M.x+M.dz*T,_(v)+.012,M.z-M.dx*T),d.push(w.toNonIndexed())}if(p>=6){for(let[v,M]of[[S,1],[y,-1]])if(!(y-S<30))for(let T=-p/2+.6;T<p/2-.5;T+=.9)u.push(Ft(m,[[T+.225,.013],[T-.225,.013]],_,{s0:v+M*3.5-1.5,s1:v+M*3.5+1.5,step:1.5}))}}S=-1};for(let y=0;y<=m.len;y+=2){let v=m.at(y);n(v.x,v.z)?x(y):S<0&&(S=y)}x(m.len);for(let y=0;y<=m.len;y+=2){let v=m.at(y);if(Math.hypot(v.x,v.z)>300||n(v.x,v.z))continue;let M=Math.min(p,8)/2,T=f.id===254325088&&v.x>-15&&v.x<85?t.sbY(v.x,v.z):e.height(v.x,v.z);$r(-v.z-M,v.x-M,-v.z+M,v.x+M,T)}}{let f=t.riverN.offset(13.5,2),p=f.project(-60,-40).s,g=f.project(-8,-40).s,m=b=>{let _=f.at(b);return e.height(_.x,_.z)};for(let b of[.75,.4])c.push(Ft(f,[[.04,b-.05],[.04,b+.05],[-.04,b+.05],[-.04,b-.05]],m,{s0:p,s1:g,step:2,closed:!0}));for(let b of Fe(f,2,p,g)){let _=new kt(.08,.85,.08);_.translate(b.x,m(b.s)+.42,b.z),c.push(_.toNonIndexed())}}return He(i,r,l,300),He(i,o,u,300),He(i,a,c,300),He(i,Mt(10262672,{rough:.8}),h,300),He(i,Mt(3815734,{rough:.6,metal:.4}),d,300),i.traverse(f=>{f instanceof Ot&&(f.receiveShadow=!0,f.castShadow=!1)}),i}var zl={jr:[[1.36,.98],[1.42,1.1],[1.468,1.45],[1.475,1.9],[1.466,2.5],[1.44,3],[1.39,3.22],[1.28,3.4],[1.08,3.53],[.7,3.62],[.3,3.66],[0,3.67]],maru:[[1.34,.98],[1.38,1.08],[1.395,1.5],[1.398,2.4],[1.385,2.95],[1.34,3.18],[1.22,3.34],[1,3.44],[.6,3.5],[.25,3.53],[0,3.535]]},kl={jr:3.22,maru:3.18},Wo={jr:1.475,maru:1.398},Gl=s=>s==="maru"?zl.maru:zl.jr,Oi=s=>s==="maru"?"maru":"jr";function Vl(s){let t=0;for(let e=1;e<s.length;e++)t+=Math.hypot(s[e][0]-s[e-1][0],s[e][1]-s[e-1][1]);return t}function Id(s){let t=[s[0]];for(let e=1;e<s.length;e++){let[n,i]=s[e-1],[r,o]=s[e],a=Math.max(1,Math.ceil(Math.hypot(r-n,o-i)/.16));for(let l=1;l<=a;l++)t.push([n+(r-n)*l/a,i+(o-i)*l/a])}return t}var Hl={chuo:"#ec6a1c",sobu:"#f5c81a"},Wl=s=>s==="maru"?18:20,Nd=(s,t)=>s==="maru"?t?[-5.9,-.3,4.95]:[-5.9,0,5.9]:[-7,-2.35,2.35,7];function Dd(s,t,e){let n=Math.min(1,Math.abs(t)/Wo[Oi(s)]);if(s==="maru"){let a=.85*(1-Math.sqrt(Math.max(0,1-n*n))),l=Math.max(0,(e-2.9)/.64),u=.42*(1-Math.sqrt(Math.max(0,1-l*l)));return .62-a-u-Math.max(0,e-1.4)*.07-Math.max(0,1.15-e)*.35}let i=.3*(1-Math.sqrt(Math.max(0,1-Math.pow(n,6))))+.06*n*n,r=Math.max(0,(e-3.2)/.47),o=.28*(1-Math.sqrt(Math.max(0,1-r*r)));return .32-i-o-Math.max(0,e-2)*.12-Math.max(0,1.2-e)*.2}function rs(s,t,e,n,i,r,o,a,l="#0e1113"){n<t&&([t,n]=[n,t]),s.fillStyle=l,s.beginPath(),s.roundRect(t-4*o,e-4*o,n-t+8*o,i-e+8*o,r+3*o),s.fill(),s.save(),s.beginPath(),s.roundRect(t,e,n-t,i-e,r),s.clip();let u=s.createLinearGradient(0,e,0,i);u.addColorStop(0,"#3c464a"),u.addColorStop(.5,"#283034"),u.addColorStop(1,"#1a2124"),s.fillStyle=u,s.fillRect(t,e,n-t,i-e),s.fillStyle="rgba(150,170,175,.32)",s.fillRect(t,e+(i-e)*.2,n-t,(i-e)*.42),s.fillStyle="rgba(255,250,235,.6)",s.fillRect(t,e+2*o,n-t,3.5*o);for(let h=t+7*o;h<n-4*o;h+=13*o)s.fillStyle="rgba(20,22,24,.7)",s.fillRect(h,e+7*o,1.4*o,9*o),s.beginPath(),s.arc(h+.7*o,e+19*o,2.6*o,0,7),s.strokeStyle="rgba(30,30,30,.7)",s.lineWidth=1.1*o,s.stroke();s.fillStyle=a,s.fillRect(t,i-(i-e)*.2,n-t,(i-e)*.2);let c=s.createLinearGradient(t,e,n,i);c.addColorStop(0,"rgba(225,235,242,.34)"),c.addColorStop(.45,"rgba(225,235,242,.08)"),c.addColorStop(.6,"rgba(225,235,242,.16)"),c.addColorStop(1,"rgba(225,235,242,0)"),s.fillStyle=c,s.fillRect(t,e,n-t,i-e),s.restore()}function Ld(s,t){let e=Gl(s),n=Vl(e),i=Wl(s),r=s==="maru",o=he(4096,1024,(a,l,u)=>{let c=l/2048,h=Kt(s.length*13+(t?5:0)),d=M=>{let T=0;for(let w=1;w<e.length;w++){let[A,E]=e[w-1],[R,P]=e[w],C=Math.hypot(R-A,P-E);if(M<=P){T+=C*Math.max(0,Math.min(1,(M-E)/(P-E)));break}T+=C}return u-T/n*u},f=M=>(M/i+.5)*l,p=kl[Oi(s)],g=Nd(s,t),m=r?.64:.67,b=r?"rgba(150,40,50,.8)":s==="chuo"?"rgba(170,60,40,.75)":"rgba(60,90,140,.75)";if(r){let M=a.createLinearGradient(0,d(3.15),0,d(1));M.addColorStop(0,"#d72d24"),M.addColorStop(.55,"#c9261e"),M.addColorStop(1,"#b0201a"),a.fillStyle=M,a.fillRect(0,0,l,u),a.fillStyle="#5a5754",a.fillRect(0,0,l,d(p));for(let T=0;T<300;T++)a.fillStyle=`rgba(60,60,58,${.03+h()*.05})`,a.fillRect(h()*l,h()*d(p),20+h()*200,2+h()*6)}else{let M=a.createLinearGradient(0,d(3.2),0,d(1));M.addColorStop(0,"#d9dcde"),M.addColorStop(.3,"#c6cacd"),M.addColorStop(.48,"#d6d9db"),M.addColorStop(.62,"#bfc3c6"),M.addColorStop(1,"#a9adb0"),a.fillStyle=M,a.fillRect(0,0,l,u);for(let T=0;T<5e3;T++)a.fillStyle=`rgba(${h()<.5?"255,255,255":"70,72,74"},${.025+h()*.045})`,a.fillRect(h()*l,h()*u,40+h()*300,c*.8);for(let T=-i/2+1.6;T<i/2;T+=2.4)a.fillStyle="rgba(60,62,64,.10)",a.fillRect(f(T),d(3.15),1.2*c,d(1.05)-d(3.15));a.fillStyle="#8e9295",a.fillRect(0,0,l,d(p));for(let T=0;T<300;T++)a.fillStyle=`rgba(50,50,48,${.03+h()*.05})`,a.fillRect(h()*l,h()*d(p),20+h()*200,2+h()*6)}a.fillStyle="rgba(30,30,30,.4)",a.fillRect(0,d(p),l,2.5*c);let _=r?2.88:2.86,S=r?1.96:1.92,x=[-i/2+(r?1.75:.7),i/2-(t?r?2.35:2.6:r?1.75:.7)],y=[x[0],...g.flatMap(M=>[M-m-.32,M+m+.32]),x[1]];for(let M=0;M<y.length;M+=2){let T=y[M]+.2,w=y[M+1]-.2;if(w-T<.45)continue;let A=Math.max(1,Math.round((w-T)/1.75));for(let E=0;E<A;E++){let R=T+(w-T)*E/A+(E?.07:0),P=T+(w-T)*(E+1)/A-(E<A-1?.07:0);rs(a,f(R),d(_),f(P),d(S),(r?9:5)*c,c,b)}}for(let M of g){let T=f(M-m),w=f(M+m),A=d(r?3:3.08),E=d(1);if(a.fillStyle=r?"#c4241d":"#bcc0c3",a.fillRect(T,A,w-T,E-A),!r){let R=a.createLinearGradient(T,0,w,0);R.addColorStop(0,"rgba(255,255,255,.08)"),R.addColorStop(.5,"rgba(0,0,0,.06)"),R.addColorStop(1,"rgba(255,255,255,.08)"),a.fillStyle=R,a.fillRect(T,A,w-T,E-A)}a.strokeStyle="rgba(20,20,20,.8)",a.lineWidth=2.4*c,a.strokeRect(T,A,w-T,E-A),a.lineWidth=2*c,a.beginPath(),a.moveTo((T+w)/2,A),a.lineTo((T+w)/2,E),a.stroke();for(let R of[-1,1])rs(a,f(M+R*m*.5-.15),d(r?2.92:2.88),f(M+R*m*.5+.15),d(r?1.6:1.7),5*c,c,b)}if(r){let M=d(3.115),T=d(3.025);a.fillStyle="#f4f2ec",a.fillRect(0,M,l,T-M),a.strokeStyle="#c9261e",a.lineWidth=1.5*c,a.beginPath();for(let w=0;w<=l;w+=2){let A=(M+T)/2+Math.sin(w/l*i/.5*Math.PI*2)*(T-M)*.26;w?a.lineTo(w,A):a.moveTo(w,A)}a.stroke();for(let w of[-i/2+.95,...t?[]:[i/2-.95]]){let A=f(w),E=d(2.42),R=(d(2.18)-d(2.66))/2;a.fillStyle="#e8e6e0",a.beginPath(),a.arc(A,E,R+7*c,0,7),a.fill(),a.fillStyle="#0f1214",a.beginPath(),a.arc(A,E,R+3*c,0,7),a.fill();let P=a.createLinearGradient(A-R,E-R,A+R,E+R);P.addColorStop(0,"#5c6a70"),P.addColorStop(.5,"#283236"),P.addColorStop(1,"#1a2023"),a.fillStyle=P,a.beginPath(),a.arc(A,E,R,0,7),a.fill()}if(t){let w=i/2-1.15;a.fillStyle="#0e1012",a.beginPath(),a.roundRect(f(w),d(3.28),l-f(w)+60*c,d(1.34)-d(3.28),[80*c,0,0,80*c]),a.fill();let A=a.createLinearGradient(0,d(3),0,d(2));A.addColorStop(0,"#55636b"),A.addColorStop(.5,"#232d33"),A.addColorStop(1,"#151b1f"),a.fillStyle=A,a.beginPath(),a.roundRect(f(w+.28),d(2.98),l-f(w+.28)+40*c,d(2.02)-d(2.98),[50*c,0,0,50*c]),a.fill();let E=i/2-1.5,R=f(E-.27),P=f(E+.27);a.strokeStyle="rgba(20,20,20,.8)",a.lineWidth=2.4*c,a.beginPath(),a.roundRect(R,d(3),P-R,d(1.05)-d(3),8*c),a.stroke(),rs(a,f(E-.19),d(2.88),f(E+.19),d(2.1),8*c,c,b),a.fillStyle="#cfd1d2",a.fillRect(P+6*c,d(2.2),4*c,d(1.4)-d(2.2)),a.fillStyle="#f4f2ec",a.beginPath(),a.moveTo(f(i/2-3.15),d(3.11)),a.lineTo(f(i/2-2.8),d(3.11)),a.bezierCurveTo(f(i/2-2.6),d(2.4),f(i/2-2.1),d(1.6),f(i/2-1.95),d(.98)),a.lineTo(f(i/2-2.75),d(.98)),a.bezierCurveTo(f(i/2-2.85),d(1.6),f(i/2-3.05),d(2.4),f(i/2-3.15),d(3.11)),a.fill(),a.strokeStyle="#f4f2ec",a.lineWidth=5*c,a.beginPath(),a.moveTo(f(i/2-3.4),d(3.07)),a.bezierCurveTo(f(i/2-3.32),d(2.4),f(i/2-3.1),d(1.6),f(i/2-3),d(.98)),a.stroke()}}else{let M=Hl[s];if(a.fillStyle=M,a.fillRect(0,d(1.86),l,d(1.64)-d(1.86)),a.fillStyle="rgba(255,255,255,.18)",a.fillRect(0,d(1.86),l,2*c),a.fillStyle=M,a.fillRect(0,d(3.08),l,d(2.99)-d(3.08)),a.fillStyle="#141617",a.fillRect(f(g[1]+1.2),d(3.04),70*c,d(2.9)-d(3.04)),a.fillStyle="rgba(255,170,60,.85)",a.fillRect(f(g[1]+1.2)+8*c,d(3),50*c,4*c),t){let T=i/2-.75;a.fillStyle="#0e1012",a.fillRect(f(T),d(3.12),l,d(1.95)-d(3.12));let w=i/2-1.6,A=f(w-.3),E=f(w+.3);a.strokeStyle="rgba(20,20,20,.75)",a.lineWidth=2.4*c,a.strokeRect(A,d(3.05),E-A,d(1.05)-d(3.05)),rs(a,f(w-.22),d(2.86),f(w+.22),d(2.1),5*c,c,b)}}a.fillStyle="rgba(25,25,25,.45)",a.fillRect(0,d(1.02),l,3*c);let v=a.createLinearGradient(0,d(1.45),0,d(.98));v.addColorStop(0,"rgba(70,58,48,0)"),v.addColorStop(1,"rgba(70,58,48,.32)"),a.fillStyle=v,a.fillRect(0,d(1.45),l,d(.98)-d(1.45)),ae(a,l,u,{streaks:.35,stains:.25,rust:.05,seed:71+s.length})},{rough:r?.3:.2,metal:r?.08:.5,clean:!0});return o.map.userData.maxTex=4096,o.map.anisotropy=8,o}function Ud(s){return he(1024,1024,(t,e,n)=>{let i=e/512,r=Wo[Oi(s)],o=l=>(l/(2*r)+.5)*e,a=l=>n-(l-.95)/2.75*n;if(s==="maru"){let l=t.createLinearGradient(0,a(3.5),0,a(1));l.addColorStop(0,"#d42c23"),l.addColorStop(1,"#b3211b"),t.fillStyle=l,t.fillRect(0,0,e,n),t.fillStyle="#5a5754",t.fillRect(0,0,e,a(3.5)),t.fillStyle="#0e1012",t.beginPath(),t.roundRect(o(-1.36),a(3.4),o(1.36)-o(-1.36),a(1.3)-a(3.4),[170*i,170*i,110*i,110*i]),t.fill();let u=t.createLinearGradient(0,a(3),0,a(2));u.addColorStop(0,"#62717a"),u.addColorStop(.35,"#2c3840"),u.addColorStop(1,"#141a1e"),t.fillStyle=u,t.beginPath(),t.roundRect(o(-1.14),a(3),o(1.14)-o(-1.14),a(2.02)-a(3),[110*i,110*i,40*i,40*i]),t.fill(),t.fillStyle="rgba(0,0,0,.6)",t.fillRect(o(-.42),a(3),5*i,a(2.02)-a(3)),t.fillStyle="rgba(230,238,245,.18)",t.beginPath(),t.ellipse(o(-.4),a(2.8),110*i,34*i,-.15,0,7),t.fill(),t.fillStyle="#050607",t.fillRect(o(-.75),a(3.24),o(.75)-o(-.75),a(3.05)-a(3.24)),t.fillStyle="#ffb43a",t.font=`700 ${20*i}px ${Xr}`,t.textAlign="center",t.fillText("\u6C60\u888B",o(.25),a(3.09)),t.fillStyle="#ff8a2a",t.font=`700 ${14*i}px ${Xr}`,t.fillText("A",o(-.55),a(3.09));for(let h of[-1,1]){t.fillStyle="#24272a",t.beginPath(),t.roundRect(o(h*.98)-34*i,a(1.58)-13*i,68*i,26*i,12*i),t.fill();for(let d of[-1,1])t.fillStyle="#fffbe8",t.beginPath(),t.arc(o(h*.98)+d*12*i,a(1.58),7.5*i,0,7),t.fill();t.fillStyle="#5a1210",t.beginPath(),t.arc(o(h*.72),a(1.58),6*i,0,7),t.fill()}t.fillStyle="#e9e7e2",t.fillRect(o(-.18),a(1.25),o(.18)-o(-.18),4*i);let c=t.createLinearGradient(0,a(1.3),0,a(.95));c.addColorStop(0,"rgba(60,45,35,0)"),c.addColorStop(1,"rgba(40,30,25,.45)"),t.fillStyle=c,t.fillRect(0,a(1.3),e,a(.95)-a(1.3))}else{t.fillStyle="#cfd2d4",t.fillRect(0,0,e,n),t.fillStyle="#8e9295",t.fillRect(0,0,e,a(3.5)),t.fillStyle="#101315",t.beginPath(),t.roundRect(o(-1.42),a(3.42),o(1.42)-o(-1.42),a(1.95)-a(3.42),30*i),t.fill();let l=t.createLinearGradient(0,a(3.2),0,a(2.1));l.addColorStop(0,"#5a6870"),l.addColorStop(.45,"#25303a"),l.addColorStop(1,"#141a1d"),t.fillStyle=l,t.fillRect(o(-1.3),a(3.12),o(1.3)-o(-1.3),a(2.05)-a(3.12)),t.fillStyle="#0a0b0c",t.fillRect(o(-.36),a(3.12),o(.36)-o(-.36),a(2.05)-a(3.12)),t.fillStyle="rgba(60,72,80,.8)",t.fillRect(o(-.3),a(3),o(.3)-o(-.3),a(2.3)-a(3)),t.fillStyle="#050607",t.fillRect(o(-.78),a(3.37),o(.78)-o(-.78),a(3.17)-a(3.37)),t.fillStyle=s==="chuo"?"#ff8a2a":"#ffd23a",t.font=`700 ${20*i}px ${Xr}`,t.textAlign="center",t.fillText(s==="chuo"?"\u5FEB\u901F":"\u5404\u99C5\u505C\u8ECA",o(0),a(3.21)),t.fillStyle=Hl[s],t.fillRect(0,a(1.95),e,a(1.62)-a(1.95));for(let c of[-1,1])t.fillStyle="#1d1f21",t.beginPath(),t.roundRect(o(c*1.02)-34*i,a(1.47)-13*i,68*i,26*i,6*i),t.fill(),t.fillStyle="#fff6dc",t.fillRect(o(c*1.02)-26*i,a(1.47)-7*i,28*i,14*i),t.fillStyle="#6a1512",t.fillRect(o(c*1.02)+8*i,a(1.47)-6*i,16*i,12*i);let u=t.createLinearGradient(0,a(1.4),0,a(.95));u.addColorStop(0,"rgba(60,50,40,0)"),u.addColorStop(1,"rgba(50,42,35,.4)"),t.fillStyle=u,t.fillRect(0,a(1.4),e,a(.95)-a(1.4))}ae(t,e,n,{streaks:.3,stains:.2,seed:81})},{rough:s==="maru"?.3:.32,metal:s==="maru"?.08:.3,clean:!0})}function Xl(s,t){let e=Gl(s),n=Id(e),i=Vl(e),r=Wl(s),o=r-.5,a=o/2,l=s==="maru",u=kl[Oi(s)],c=Wo[Oi(s)],h=new ne,d=new Map,f=(M,T)=>{T.attributes.uv||T.setAttribute("uv",new at(new Float32Array(T.attributes.position.count*2),2));let w=d.get(M);w||(w=[],d.set(M,w)),w.push(T.index?T.toNonIndexed():T)},p=(M,T,w,A,E,R,P,C=0)=>{let N=new kt(E,R,P);C&&N.rotateX(C),N.translate(T,w,A),f(M,N)},g=(M,T,w,A,E,R,P,C)=>{let N=new De,I=E/2-C,D=P/2-C;N.moveTo(-I,-P/2),N.lineTo(I,-P/2),N.absarc(I,-D,C,-Math.PI/2,0,!1),N.lineTo(E/2,D),N.absarc(I,D,C,0,Math.PI/2,!1),N.lineTo(-I,P/2),N.absarc(-I,D,C,Math.PI/2,Math.PI,!1),N.lineTo(-E/2,-D),N.absarc(-I,-D,C,Math.PI,Math.PI*1.5,!1);let F=new Ge(N,{depth:R,bevelEnabled:!0,bevelSize:Math.min(.04,R*.3),bevelThickness:Math.min(.04,R*.3),bevelSegments:2,curveSegments:4});F.rotateX(-Math.PI/2),F.translate(T,w-R/2,A),f(M,F)},m=(M,T,w,A,E,R,P,C=12)=>{let N=new oe(E,E,R,C);P==="x"?N.rotateZ(Math.PI/2):P==="z"&&N.rotateX(Math.PI/2),N.translate(T,w,A),f(M,N)},b=(M,T,w,A,E)=>{let R=[],P=[],C=[];for(let $=0;$<T;$++)for(let tt=0;tt<M;tt++){let U=w(tt,$);R.push(U[0],U[1],U[2]),P.push(U[3],U[4])}for(let $=0;$+1<T;$++)for(let tt=0;tt+1<M;tt++){let U=$*M+tt,z=U+1,gt=U+M,Et=gt+1;C.push(U,z,Et,U,Et,gt)}let N=new Ut;N.setAttribute("position",new at(R,3)),N.setAttribute("uv",new at(P,2)),N.setIndex(C),N.computeVertexNormals();let I=0,D=N.attributes.normal,F=N.attributes.position,G=new L,Y=new L;for(let $=0;$<D.count;$++)G.fromBufferAttribute(F,$),Y.fromBufferAttribute(D,$),I+=Math.sign(E(G,Y));if(I<0){for(let $=0;$<C.length;$+=3){let tt=C[$+1];C[$+1]=C[$+2],C[$+2]=tt}N.setIndex(C),N.computeVertexNormals()}f(A,N)},_=Ld(s,t),S=Mt(l?5920596:9080465,{rough:.6,metal:l?.15:.35}),x=(M,T,w)=>w>0&&t?a+Dd(s,M,T):w*a;{let M=[0];for(let A=1;A<n.length;A++)M.push(M[A-1]+Math.hypot(n[A][0]-n[A-1][0],n[A][1]-n[A-1][1]));let T=n.findIndex(A=>A[1]>=u-.01),w=4;for(let A of[1,-1])for(let[E,R,P]of[[0,T,_],[T,n.length-1,S]])b(w+1,R-E+1,(C,N)=>{let I=n[E+N],D=C/w,F=D<=0?x(I[0],I[1],-1):D>=1?x(I[0],I[1],1):-a+o*D;return[A*I[0],I[1],F,F/r+.5,M[E+N]/i]},P,(C,N)=>N.x*C.x+N.y*(C.y-2))}let y=Mt(l?12067613:11843771,{rough:.45,metal:l?.1:.5}),v=Ud(s);for(let M of[-1,1])if(t&&M>0){b(23,n.length,(E,R)=>{let[P,C]=n[R],N=P*(-1+2*E/22);return[N,C,x(N,C,1),N/(2*c)+.5,(C-.95)/2.75]},v,(E,R)=>R.z);let A=Mt(2763822,{rough:.6,metal:.4});l?(b(23,2,(E,R)=>{let P=n[0][0]*.92*(-1+2*E/22);return[P,R?1:.42,x(P,1,1)-.06-(1-R)*.05,0,0]},A,(E,R)=>R.z),p(Mt(3815478,{rough:.5,metal:.6}),0,.78,a+.55,.28,.2,.5)):(p(A,0,.6,a+.12,2.4,.5,.1,.3),p(Mt(3815478,{rough:.5,metal:.6}),0,.82,a+.35,.3,.22,.55));for(let E of[-1,1])p(Mt(1118481),E*.55,2.12,x(E*.55,2.12,1)+.02,.03,.5,.02)}else{let w=[...e.map(([N,I])=>[-N,I]),...[...e].reverse().map(([N,I])=>[N,I])];w.push(w[0]);let A=[],E=[],R=0,P=2.2;for(let N=0;N+1<w.length;N++){let I=w[N],D=w[N+1],F=[I,D,[R,P]],G=M>0?[0,1,2]:[0,2,1];for(let Y of G){let $=F[Y];A.push($[0],$[1],M*a),E.push(0,0)}}for(let N=0;N<A.length;N+=9){let I=A[N+3]-A[N],D=A[N+4]-A[N+1],F=A[N+6]-A[N],G=A[N+7]-A[N+1];if((I*G-D*F)*M<0)for(let Y=0;Y<3;Y++){let $=A[N+3+Y];A[N+3+Y]=A[N+6+Y],A[N+6+Y]=$}}let C=new Ut;C.setAttribute("position",new at(A,3)),C.setAttribute("uv",new at(E,2)),C.computeVertexNormals(),f(y,C),p(Mt(1842462,{rough:.9}),0,2,M*(a+.12),1.05,2.05,.24);for(let N=0;N<4;N++)p(Mt(2895150,{rough:.8}),0,2,M*(a+.03+N*.055),1.09,2.09,.015)}{let M=e[e.length-1][1];if(l){let T=Mt(8224897,{rough:.6,metal:.2}),w=Mt(6975089,{rough:.6,metal:.3});for(let A of[-4.4,4.4]){g(T,0,M+.08,A,1.9,.16,3.3,.35);for(let E=-5;E<=5;E++)p(w,0,M+.165,A+E*.26,1.4,.01,.07)}}else{let T=Mt(12172736,{rough:.45,metal:.55}),w=Mt(4869713,{rough:.6,metal:.4});for(let A of[-4.6,4.6]){g(T,0,M+.14,A,1.9,.28,2.6,.2);for(let E of[-1,1])m(w,E*.45,M+.29,A,.32,.03,"y",16)}}for(let T of[-1,1])p(Mt(7238261,{rough:.5,metal:.6}),T*(e[5][0]-.02),u,0,.05,.05,o);if(!l&&!t){let T=Mt(3948353,{rough:.5,metal:.6}),w=Mt(14078664,{rough:.4}),A=1.2;for(let P of[-1,1])m(w,P*.5,M+.12,A,.08,.22,"y",8);p(T,0,M+.26,A,1.2,.06,.6);let E=(P,C,N,I,D,F,G)=>{let Y=new L(P,C,N),$=new L(I,D,F),tt=Y.distanceTo($),U=new oe(G,G,tt,6);U.applyQuaternion(new me().setFromUnitVectors(new L(0,1,0),$.clone().sub(Y).normalize())),U.translate((P+I)/2,(C+D)/2,(N+F)/2),f(T,U)},R=4.95;E(0,M+.3,A-.3,0,M+.85,A+.9,.05),E(0,M+.85,A+.9,0,R-.05,A-.2,.035),p(T,0,R,A-.2,1.8,.05,.1),p(T,0,R-.06,A-.2,1.4,.04,.3)}}{let M=Mt(1513498,{rough:.85}),T=Mt(5001041,{rough:.6,metal:.4}),w=Mt(2763564,{rough:.7,metal:.3});p(M,0,.94,0,2.5,.1,o-6.4);let A=Kt(s.length*3+(t?1:0));for(let E=-a+4.6;E<a-4.6;){let R=.8+A()*1.8,P=(A()<.5?-1:1)*(.55+A()*.35);p(A()<.5?T:w,P,.68,E+R/2,.7+A()*.4,.45+A()*.15,R),E+=R+.2+A()*.6}l&&p(Mt(3948096,{rough:.6,metal:.3}),0,.9,0,e[0][0]*2-.04,.16,o-5.6)}{let M=Mt(2960169,{rough:.6,metal:.5}),T=Mt(3814448,{rough:.4,metal:.7}),w=Mt(10131606,{rough:.25,metal:.9}),A=Mt(4867908,{rough:.5,metal:.5}),E=l?.7175:.5335;for(let R of[-a+2.6,a-2.6]){for(let P of[-1,1]){p(M,P*(E+.3),.62,R,.14,.22,2.5);for(let C of[-1.05,1.05])p(M,P*(E+.3),.46,R+C,.2,.24,.36),m(A,P*(E+.3),.66,R+C,.09,.22,"y",8),m(T,P*(E+.02),.43,R+C,.43,.1,"x",18),m(w,P*E,.43,R+C,.43,.04,"x",18);l&&(p(M,P*1.25,.45,R,.5,.08,.35),p(Mt(5920336,{rough:.5,metal:.6}),P*1.45,.22,R,.3,.05,.4))}for(let P of[-1.05,1.05])m(M,0,.43,R+P,.08,2*E,"x",8);p(M,0,.78,R,2,.16,.5)}}for(let[M,T]of d){let w=bn(T.map(A=>{let E=A.clone();for(let R of Object.keys(E.attributes))R!=="position"&&R!=="normal"&&R!=="uv"&&E.deleteAttribute(R);return E}),!1);w&&h.add(new Ot(w,M))}return h.traverse(M=>{M instanceof Ot&&(M.castShadow=!0,M.receiveShadow=!0)}),{name:s+(t?"_cab":""),kind:s,cab:t,len:r,group:h}}function ss(s,t,e,n,i,r,o){let a=n*n/(2*i),l=n/i;return u=>{let c=u-r;if(c<-l){let g=t-a+(c+l)*n;return g<s?null:g}if(c<0){let g=c+l;return t-a+n*g-.5*i*g*g}if(c<o)return t;let h=c-o,d=22,f=d/i,p=h<f?t+.5*i*h*h:t+.5*i*f*f+d*(h-f);return p>e?null:p}}function ql(s){let e=(y,v)=>{let M=0,T=y.len;for(let w=0;w<40;w++){let A=(M+T)/2;y.at(A).x<v?M=A:T=A}return(M+T)/2},n=(y,v)=>{let M=0,T=y.len;for(let w=0;w<40;w++){let A=(M+T)/2;y.at(A).x>v?M=A:T=A}return(M+T)/2},i=s.maruA.reversed(),r=s.maruB,o=n(i,ri),a=n(i,si),l=e(r,ri),u=e(r,si),c=e(r,51)+108+5*.5,h=y=>{let v=c+11*y;return v<l-30||v>u+150?null:v},d=y=>{let v=y-78,M=a-20+(v>0?8*v+.12*v*v:8*v);return M<a-150||M>o+150?null:M},f=s.chuoN,p=s.chuoS.reversed(),g=s.sobuA,m=s.sobuB.reversed(),b=y=>v=>ve(y.at(v).x),_=y=>v=>ii(y.at(v).x),S=[{kind:"maru",path:i,y:()=>Tt,cars:6,len:18,gap:.5,visible:y=>y>a-16&&y<o+16,head:d},{kind:"maru",path:r,y:()=>Tt,cars:6,len:18,gap:.5,visible:y=>y>l-16&&y<u+16,head:h},{kind:"chuo",path:f,y:b(f),cars:10,len:20,gap:.5,head:ss(e(f,-420),e(f,64),e(f,1200),16,1,-55,35)},{kind:"chuo",path:p,y:b(p),cars:10,len:20,gap:.5,head:ss(n(p,900),n(p,-128),n(p,-700),16,1,55,35)},{kind:"sobu",path:g,y:_(g),cars:10,len:20,gap:.5,head:ss(e(g,-420),e(g,62),e(g,1500),16,.9,-62,35)},{kind:"sobu",path:m,y:_(m),cars:10,len:20,gap:.5,head:ss(n(m,1100),n(m,-128),n(m,-700),15,.9,100,30)}],x=[...S];for(let y of S)if(y.kind!=="maru"){let v=y.head;x.push({...y,head:M=>v(M-150/2)})}return{runs:x,period:150}}function Yl(s,t){let e=[];for(let n of s.runs){let i=(t%s.period+s.period)%s.period;for(let r of[i-s.period,i,i+s.period]){let o=n.head(r);if(o!==null)for(let a=0;a<n.cars;a++){let l=o-a*(n.len+n.gap)-1.6,u=l-n.len+3.2;if(u<-50||l>n.path.len+50||n.visible&&!n.visible((l+u)/2))continue;let c=n.path.at(l),h=n.path.at(u),d=n.y(l),f=n.y(u),p=new L((c.x+h.x)/2,(d+f)/2,(c.z+h.z)/2),g=new L(c.x-h.x,d-f,c.z-h.z).normalize(),m=new L().crossVectors(g,new L(0,1,0)).normalize(),b=new L().crossVectors(m,g),_=new Xt().makeBasis(m.multiplyScalar(-1),b,g).setPosition(p),S=a===0||a===n.cars-1;a===n.cars-1&&_.multiply(new Xt().makeRotationY(Math.PI)),e.push({kind:n.kind,cab:S,front:a===0,m:_})}}}return e}function Fd(s){return(t,e,n)=>{if(t>-160&&t<300){let i=s.riverS.project(t,e);if(i.lat<0&&i.dist<80){let r=s.chuoS.project(t,e);if(r.lat>-4&&r.dist<60)return ve(t)-.6}}if(t>-20&&t<82){let i=s.sotobori.project(t,e),r=s.maruA.project(t,e),o=s.maruB.project(t,e),a=r.lat>-8.5&&o.lat<8.5&&r.dist<30;if(i.dist<10&&i.lat>=-de-1&&i.lat<de+2.5&&a&&t>8)return Math.min(n,Tt-.5);if(i.dist<10&&i.lat>=-de+1.5&&i.lat<de+1)return s.sbY(t,e);let l=s.riverN.project(t,e);if(t>8&&i.lat<-de+1.5&&l.lat>0&&l.dist<40&&r.lat>-11&&o.lat<9&&r.dist<30)return Math.min(n,Tt-.5,4.6+Math.max(0,l.lat-.8)*.6)}return n}}function Bd(s,t,e){let n=s.roads.filter(a=>is[a.k]&&!a.bridge).map(a=>({w:is[a.k],g:a.g})),i=(a,l,u)=>{let c=1e9;for(let h=1;h<u.length;h++){let d=u[h-1][0],f=u[h-1][1],p=u[h][0]-d,g=u[h][1]-f,m=p*p+g*g||1,b=Math.max(0,Math.min(1,((a-d)*p+(l-f)*g)/m));c=Math.min(c,Math.hypot(a-d-p*b,l-f-g*b))}return c},r=(a,l,u)=>{let c=!1;for(let h=0,d=u.length-1;h<u.length;d=h++){let[f,p]=u[h],[g,m]=u[d];p>l!=m>l&&a<(g-f)*(l-p)/(m-p)+f&&(c=!c)}return c},o=e.filter(a=>Math.hypot(a.g[0][0],a.g[0][1])<900);return(a,l,u)=>{for(let d of n)if(i(a,l,d.g)<d.w/2+u)return!1;for(let d of s.rails)if(i(a,l,d.g)<3+u)return!1;let c=t.riverN.project(a,l),h=t.riverS.project(a,l);if(c.dist<60&&h.dist<60&&c.lat<u&&h.lat>-u)return!1;for(let d of o)if(Math.abs(d.g[0][0]-a)<150&&Math.abs(d.g[0][1]-l)<150&&r(a,l,d.g))return!1;return!0}}function Od(s,t){let e=s.sotobori,n=2,i=Math.ceil(e.len/n)+1,r=[];for(let h=0;h<i;h++){let d=e.at(h*n);r.push(t.raw(d.x,d.z))}let o=12,a=r.map((h,d)=>{let f=0,p=0;for(let g=-o;g<=o;g++){let m=r[Math.min(i-1,Math.max(0,d+g))],b=1-Math.abs(g)/(o+1);f+=m*b,p+=b}return f/p}),l=Tt+4.6,u=0;for(let h=0;h<i;h++){let d=e.at(h*n).x;d>14&&d<42&&(u=Math.max(u,l-a[h]))}let c=a.map((h,d)=>{let f=e.at(d*n).x,p=f<14?14-f:f>42?f-42:0,g=Math.max(0,1-p/30);return h+u*g*g*(3-2*g)});return(h,d)=>{let f=Math.max(0,Math.min(e.len,e.project(h,d).s))/n,p=Math.min(i-2,Math.floor(f)),g=f-p;return c[p]*(1-g)+c[p+1]*g}}async function $l(s,t=()=>{},e={}){ll("summer");let[n,i,r,o,a,l]=await Promise.all([s.bin("dem_near.bin"),s.bin("dem_far.bin"),s.json("osm.json"),s.json("plateau.json"),s.image("photo_near.jpg"),s.image("photo_far.jpg")]);await cl(s.texture,e.normals),Yr.length=0,Eo.length=0,Ro(!0),await t("data");let u=new Jr(Io(n),Io(i)),c=bl(r);u.flatten((x,y)=>{if(x<-250||x>800)return!1;let v=c.riverN.project(x,y),M=c.riverS.project(x,y);return v.dist<28&&v.lat<26||M.dist<28&&M.lat>-26||v.lat<0&&M.lat>0&&v.dist<200});let h=Tl(c,u);c.sbY=Od(c,u),u.override=Fd(c);let d=wl(c);u.hole=(x,y)=>d(x,y)||x>Yt.x0+.5&&x<Yt.x1-.5&&y>Yt.z0-12&&y<Yt.z1+2&&u.raw(x,y)<17;let f=new ne;f.add(yl(u,No(a,640,u),No(l,5e3,u),e.detail??1)),await t("ground"),f.add(El(c,h)),f.add(Pl(c,(x,y)=>u.height(x,y))),f.add(Fl()),await t("rail");let p=(x,y)=>Math.hypot(x,y)<450||x>0&&Math.abs(Math.atan2(y,x)-.35)<.75,g=(x,y)=>{if(d(x,y))return!0;if(x>-170&&x<300){let v=c.riverS.project(x,y),M=c.chuoS.project(x,y);if(v.lat<.5&&M.lat>-2.5&&M.dist<70)return!0}return!1},m=o.buildings.map((x,y)=>({id:-1-y,key:x.id,g:x.g,h:x.h,lv:null,mh:null,ml:null,part:!1,k:"yes"})),b=(x,y)=>{if(x<40||x>330)return null;let v=c.riverN.project(x,y);if(!(v.lat>0&&v.lat<22&&v.dist<40))return null;let M=c.riverN.dir(v.s,4),T=c.riverN.at(v.s),w=M.dz,A=-M.dx;return(x-T.x)*w+(y-T.z)*A<0&&(w=-w,A=-A),{tx:M.dx,tz:M.dz,nx:w,nz:A}};f.add(Ul(m,u,g,{radius:2600,keep:p,riverside:b})),f.add(Bl(c,u,Bd(r,c,m))),f.add(Ol(r,c,u,(x,y)=>u.hole(x,y))),Ro(!1),await t("town");let _=ql(c),S=[];for(let x of["chuo","sobu","maru"])for(let y of[!1,!0])S.push(Xl(x,y));return{world:f,ground:u,lines:c,models:S,timetable:_,walkways:[...Yr],obstacles:[...Eo]}}function Zl(){let s=vl,t=Math.cos(s.yaw),e=Math.sin(s.yaw);return{spawn:[s.x,s.z,Math.atan2(-t,-e),s.pitch],view:[1,0,s.y,s.fov],region:[-130,-170,660,380,te]}}function Kl(s,t){let e=new Float32Array(t.length*13);return t.forEach((n,i)=>{let r=s.findIndex(a=>a.kind===n.kind&&a.cab===n.cab),o=n.m.elements;e[i*13]=r;for(let a=0;a<3;a++)for(let l=0;l<4;l++)e[i*13+1+a*4+l]=o[l*4+a]}),e}var zd=Number(globalThis.process?.env?.MAX_TEX??2048);function Jl(s,t){let e=document.createElement("canvas");return e.width=s,e.height=t,e}function jl(s){let t=s.image;if(!t)return null;let e=t.width,n=t.height;if(!e||!n)return null;if(!t.getContext&&!t.data){let i=Jl(e,n);return i.getContext("2d").drawImage(t,0,0),jl(Object.assign(Object.create(s),{image:i}))}if(t.getContext){let i=1,r=Math.max(zd,s.userData?.maxTex??0);for(;Math.max(e*i,n*i)>r;)i/=2;let o=Math.max(1,Math.round(e*i)),a=Math.max(1,Math.round(n*i)),l=t;if(i<1){l=Jl(o,a);let c=l.getContext("2d");c.imageSmoothingQuality="high",c.drawImage(t,0,0,o,a)}let u=l.getContext("2d").getImageData(0,0,o,a).data;return{w:o,h:a,data:new Uint8Array(u.buffer,u.byteOffset,u.byteLength)}}if(t.data){let i=t.data,r=e*n,o=i.length/r,a=new Uint8Array(r*4),l=i instanceof Uint8Array||i instanceof Uint8ClampedArray?1:255;for(let c=0;c<r;c++)for(let h=0;h<4;h++){let d=h<o?i[c*o+h]*l:h===3?255:o===1?i[c*o]*l:0;a[c*4+h]=Math.max(0,Math.min(255,Math.round(d)))}let u=new Uint8Array(r*4);for(let c=0;c<n;c++)u.set(a.subarray((n-1-c)*e*4,(n-c)*e*4),c*e*4);return{w:e,h:n,data:u}}return console.warn("unreadable texture",s.name),null}async function Ql(s,t,e,n){let i=new Map,r=new Map,o=[],a=Object.keys(s);e.begin(a);let l=0,u=0;function c(S){if(!S)return-1;if(i.has(S))return i.get(S);let x=jl(S);if(!x)return i.set(S,-1),-1;let y=S.image,v=(S.wrapS===Te?1:0)|(S.wrapT===Te?2:0)|(S.colorSpace===Jt?4:0)|(y.getContext?S.flipY?8:0:8);return e.texture(x.w,x.h,v,S.name||S.userData.surface||"",x.data),i.set(S,l),l++}function h(S){if(r.has(S))return r.get(S);let x=S,y=x.color??new At(1,1,1),v=x.emissive?x.emissive.clone().multiplyScalar(x.emissiveIntensity??1):new At(0,0,0),M=new Int32Array([c(x.map),c(x.emissiveMap),c(x.alphaMap)]),T=new Float32Array([y.r,y.g,y.b,v.r,v.g,v.b,x.roughness??1,x.metalness??0,x.opacity??1,x.alphaTest??0]),w=(x.transparent?1:0)|(x.side===Ee?2:0)|(x.side===Hr?4:0)|(x.vertexColors?8:0)|(S instanceof En?16:0)|(x.depthWrite===!1?32:0)|(x.blending===so?64:0);return e.material(T,M,w,JSON.stringify({type:S.type,name:S.name,...S.userData})),r.set(S,u),u++}let d=new Set;a.forEach((S,x)=>{let y=s[S];y.updateMatrixWorld(!0),y.traverseVisible(v=>{if(!(v instanceof Ot)||v instanceof Si)return;if(Array.isArray(v.material)){d.add("multi-material "+v.name);return}!(v.material instanceof re)&&!(v.material instanceof En)&&d.add(v.material.type+" "+(v.material.name||v.name));let M=v instanceof Zn?v.count:1;for(let T=0;T<M;T++)o.push({era:x,mesh:v,instance:v instanceof Zn?T:-1})})});for(let S of d)console.warn("material kept as plain colour:",S);let f=new Xt,p=new Xt,g=new Rt,m=new L,b=new At,_=0;if(globalThis.process?.env?.GEOSTATS){let S=new Map;for(let{mesh:x}of o){let y=x.geometry,v=y.attributes.position;if(!v)continue;let M=x.material,T=M.name||(M.vertexColors?"vc ":"")+(M.map?.name||M.map?.image?.width||"")+" #"+(M.color?.getHexString?.()??"")+(M.userData?.organic?" org":"")+(M.alphaTest?" cut":"");y.computeBoundingSphere();let w=y.boundingSphere.center.clone().applyMatrix4(x.matrixWorld),A=Math.hypot(w.x-10,w.z+8),E=A<150?0:A<300?1:A<600?2:3,R=S.get(T);R||(R=[0,0,0,0],S.set(T,R)),R[E]+=v.count}for(let[x,y]of[...S].sort((v,M)=>M[1].reduce((T,w)=>T+w)-v[1].reduce((T,w)=>T+w)).slice(0,30))console.log("geo",x.padEnd(28),y.map(v=>(v/1e3).toFixed(0)+"k").join(" "))}for(let{era:S,mesh:x,instance:y}of o){let v=x.geometry,M=v.attributes.position;if(!M)continue;v.attributes.normal||v.computeVertexNormals();let T=v.attributes.normal,w=v.attributes.uv,A=v.attributes.color,E=v.attributes.emissiveGain;f.copy(x.matrixWorld);let R=null;if(y>=0){let U=x;U.getMatrixAt(y,p),f.multiply(p),U.instanceColor&&(U.getColorAt(y,b),R=b)}g.getNormalMatrix(f);let P=M.count,C=v.index,N=C?C.count:P,I=h(x.material),D=new Float32Array(P*3),F=new Float32Array(P*3);for(let U=0;U<P;U++)m.fromBufferAttribute(M,U).applyMatrix4(f).toArray(D,U*3),m.fromBufferAttribute(T,U).applyNormalMatrix(g).toArray(F,U*3);let G=null,Y=null,$=null;if(w){G=new Float32Array(P*2);for(let U=0;U<P;U++)G[U*2]=w.getX(U),G[U*2+1]=w.getY(U)}if(A||R){Y=new Float32Array(P*3);for(let U=0;U<P;U++)Y[U*3]=A?A.getX(U):1,Y[U*3+1]=A?A.getY(U):1,Y[U*3+2]=A?A.getZ(U):1,R&&(Y[U*3]*=R.r,Y[U*3+1]*=R.g,Y[U*3+2]*=R.b)}if(E){$=new Float32Array(P);for(let U=0;U<P;U++)$[U]=E.getX(U)}let tt=new Uint32Array(N);for(let U=0;U<N;U++)tt[U]=C?C.getX(U):U;if(f.determinant()<0)for(let U=0;U<N;U+=3){let z=tt[U+1];tt[U+1]=tt[U+2],tt[U+2]=z}await e.mesh({era:S,material:I,pos:D,nrm:F,uv:G,col:Y,gain:$,idx:tt}),n&&await n(++_,o.length)}for(let S of t.obstacles)e.obstacle(S);for(let S of t.walkways)e.walkway(S);e.layout(t.layout.spawn,t.layout.view,t.layout.region)}var zi={path:""};async function tc(s){let t=await fetch(zi.path+"textures/"+s+".jpg");if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC textures/"+s+".jpg");let e=await createImageBitmap(await t.blob()),n=document.createElement("canvas");n.width=e.width,n.height=e.height,n.getContext("2d",{willReadFrequently:!0}).drawImage(e,0,0);let i=new je(n);return i.name=s,i.colorSpace=s.endsWith("_nor")?Li:Jt,i.anisotropy=8,i.wrapS=i.wrapT=Te,i.needsUpdate=!0,i}var ec={bin:async s=>{let t=await fetch(zi.path+"data/"+s);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+s);return t.arrayBuffer()},json:async s=>{let t=await fetch(zi.path+"data/"+s);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+s);return t.json()},image:async s=>{let t=await fetch(zi.path+"data/"+s);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+s);let e=await createImageBitmap(await t.blob()),n=document.createElement("canvas");return n.width=e.width,n.height=e.height,n.getContext("2d",{willReadFrequently:!0}).drawImage(e,0,0),n},texture:tc};var qo=null;function oc(){return qo.wasmMemory?.buffer??qo.HEAPU8.buffer}var os=null,as=null;function Vi(){let s=oc();return(!os||os.buffer!==s)&&(os=new Uint8Array(s)),os}function nc(){let s=oc();return(!as||as.buffer!==s)&&(as=new Float32Array(s)),as}var We=s=>document.getElementById(s),Yo=document.getElementById("stage");function ic(){let s=document,t=Yo;s.fullscreenElement||s.webkitFullscreenElement?(s.exitFullscreen||s.webkitExitFullscreen).call(s):(t.requestFullscreen||t.webkitRequestFullscreen).call(t)}var Mn=new URLSearchParams(location.search),ls=["overcast","clear"],Dn=ls.includes(Mn.get("sky")??"")?Mn.get("sky"):"clear",Hi=Dn==="clear"?"clear":"day",rc=[Hi],kd={day:"\u66C7\u308A\u306E\u5348\u5F8C",clear:"\u6674\u308C\u305F\u5348\u5F8C"},ac={day:["data/sky_overcast.bin",.5],clear:["data/sky_clear.bin",.5]},Gd=Hi,lc=We("status"),Vd=We("bar");function Nn(s,t){Vd.style.width=Math.round(s)+"%",t&&(lc.textContent=t)}var ki=()=>new Promise(s=>setTimeout(s,0));async function Xo(s){let t=await fetch(s);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+s);return new Uint8Array(await t.arrayBuffer())}var $o=class{constructor(t,e){this.M=t;this.skies=e}put(t){if(!t)return 0;let e=new Uint8Array(t.buffer,t.byteOffset,t.byteLength),n=this.M._malloc(Math.max(4,e.length));return Vi().set(e,n),n}begin(t){this.M.ccall("tp_begin",null,["string"],[t.join(",")]),t.forEach((e,n)=>{let i=ac[e];if(!i)return;let r=this.put(this.skies[e]);this.M._tp_sky(n,r,this.skies[e].length,i[1]),this.M._free(r)})}texture(t,e,n,i,r){let o=this.put(r);this.M.ccall("tp_texture","number",["number","number","number","string","number"],[t,e,n,i,o]),this.M._free(o)}material(t,e,n,i){let r=this.put(t),o=this.put(e);this.M.ccall("tp_material","number",["number","number","number","string"],[r,o,n,i]),this.M._free(r),this.M._free(o)}mesh(t){let e=[t.pos,t.nrm,t.uv,t.col,t.gain,t.idx].map(n=>this.put(n));this.M._tp_mesh(t.era,t.material,t.pos.length/3,t.idx.length,...e);for(let n of e)n&&this.M._free(n)}obstacle(t){this.M._tp_obstacle(t.x,t.z,t.w,t.d,t.y0,t.y1)}walkway(t){this.M._tp_walkway(t.x0,t.z0,t.x1,t.z1,t.y0,t.y1,t.axis)}layout(t,e,n){this.M._tp_layout(t[0],t[1],t[2],t[3],e[0],e[1],e[2],e[3]),this.M._tp_region(n[0],n[1],n[2],n[3],n[4])}};async function Hd(){Nn(1,"WASM \u3092\u8AAD\u307F\u8FBC\u307F\u4E2D");let[s,...t]=await Promise.all([createKanda(),...rc.map(f=>Xo(ac[f][0]))]);qo=s,s._tp_threads(KANDA_THREADS),Nn(5,"\u5730\u5F62\u3068\u753A\u3092\u7D44\u307F\u7ACB\u3066\u4E2D"),await ki();let e=["data","ground","rail","town"],n={data:"\u30C7\u30FC\u30BF",ground:"\u5730\u5F62",rail:"\u795E\u7530\u5DDD\u3068\u7DDA\u8DEF",town:"\u753A\u3068\u6728"},{world:i,models:r,timetable:o,walkways:a,obstacles:l}=await $l(ec,async f=>{let p=e.indexOf(f);Nn(5+(p+1)*9,"\u7D44\u307F\u7ACB\u3066\u4E2D: "+(n[f]??f)),await ki()}),u={[Hi]:i};for(let f of r)u["car:"+f.name]=f.group;cs={models:r,timetable:o},Nn(42,"WASM \u306B\u6E21\u3057\u3066\u3044\u307E\u3059"),await ki();let c={};rc.forEach((f,p)=>c[f]=t[p]);let h=new $o(s,c),d=performance.now();await Ql(u,{obstacles:l,walkways:a,layout:Zl()},h,async(f,p)=>{performance.now()-d>60&&(Nn(42+40*f/p),d=performance.now(),await ki())});try{let[f,p,g]=await Promise.all([fetch(`data/clouds_${Dn}.json`).then(T=>T.json()),fetch(`data/clouds_${Dn}.webp`).then(T=>T.blob()).then(T=>createImageBitmap(T)),Xo(`data/clouds_${Dn}_clear.bin`)]),m=f.w,b=f.h,_=document.createElement("canvas");_.width=m,_.height=2*b;let S=_.getContext("2d",{willReadFrequently:!0});S.drawImage(p,0,0);let x=S.getImageData(0,0,m,2*b).data,y=new Uint8Array(m*b*4);for(let T=0;T<m*b;T++){let w=T*4;y[w]=x[w],y[w+1]=x[w+1],y[w+2]=x[w+2],y[w+3]=x[(m*b+T)*4]}let v=s._malloc(y.length),M=s._malloc(g.length);Vi().set(y,v),Vi().set(g,M),s.ccall("tp_clouds","number",["string","number","number","number","number","number","number","number","number"],[Hi,v,m,b,f.e0,f.e1,f.scale,M,g.length]),s._free(v),s._free(M)}catch(f){console.warn("no clouds",f)}try{let f=await Xo(`data/gi_${Dn}.bin`),p=s._malloc(f.length);Vi().set(f,p),s._tp_gi(p,f.length),s._free(p)}catch(f){console.warn("no gi.bin",f)}Nn(85,"\u5149\u3068\u5F71\u3092\u8A08\u7B97\u4E2D\uFF08\u7A7A\u306E\u898B\u3048\u5177\u5408\u3068\u3001\u4E8B\u524D\u8A08\u7B97\u3057\u305F\u9593\u63A5\u5149\uFF09"),await ki(),s.ccall("tp_finish",null,["string"],[Gd]),Nn(100,""),Wd(s)}var cs=null,Gi={KeyW:0,KeyA:1,KeyS:2,KeyD:3,ShiftLeft:4,ShiftRight:4,KeyC:5,ArrowLeft:6,ArrowRight:7,ArrowUp:8,ArrowDown:9,KeyQ:10,KeyE:11};function sc(){let s=new URLSearchParams(location.search),t=ls[(ls.indexOf(Dn)+1)%ls.length];t==="clear"?s.delete("sky"):s.set("sky",t),location.search=s.toString()}function Wd(s){let t=We("view"),e=t.getContext("2d"),n=document.createElement("canvas"),i=!!(n.getContext("webgl2")||n.getContext("webgl")),r=!1;navigator.gpu?.requestAdapter().then(I=>{r=!!I},()=>{});let o=We("engine"),a=0;document.body.classList.add("ready");let l=We("info"),u=[.25,.33,.4,.5,.6,.75,1],c=Number(Mn.get("scale")??0)||.5,h=0,d=!Mn.get("scale"),f=(()=>{try{return localStorage.getItem("kanda_quality")}catch{return null}})(),p=Mn.has("quality")?Mn.get("quality")!=="0":f!=="0",g=()=>Math.min(2,window.devicePixelRatio||1),m=-1e9,b=.5,_=new Set;function S(I){p=I,c=I?g():b,h=performance.now();try{localStorage.setItem("kanda_quality",I?"1":"0")}catch{}We("quality").textContent=I?"\u901F\u5EA6\u512A\u5148\u306B\u3059\u308B (G)":"\u753B\u8CEA\u512A\u5148\u306B\u3059\u308B (G)"}S(p),We("quality").addEventListener("click",I=>{I.stopPropagation(),S(!p)}),We("season").textContent=Dn==="overcast"?"\u6674\u308C\u306B\u3059\u308B (Y)":"\u66C7\u308A\u306B\u3059\u308B (Y)",We("season").addEventListener("click",I=>{I.stopPropagation(),sc()});let x=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","KeyQ","KeyE"]);window.addEventListener("keydown",I=>{x.has(I.code)&&!I.metaKey&&!I.ctrlKey&&!I.altKey&&_.add(I.code)}),window.addEventListener("keyup",I=>_.delete(I.code)),window.addEventListener("blur",()=>_.clear()),window.addEventListener("mousemove",()=>{document.pointerLockElement===t&&(m=performance.now())}),window.addEventListener("pointermove",I=>{I.pointerType!=="mouse"&&(m=performance.now())});let y=Mn.get("perf")==="1";l.hidden=!y;let v=()=>{document.body.classList.remove("help"),t.requestPointerLock?.()};t.addEventListener("click",v),We("help").addEventListener("click",v),window.addEventListener("mousemove",I=>{document.pointerLockElement===t&&s._tp_look(I.movementX,I.movementY)}),window.addEventListener("keydown",I=>{if(!(I.metaKey||I.ctrlKey||I.altKey)){if(I.code in Gi){I.preventDefault(),s._tp_key(Gi[I.code],1);return}I.repeat||(I.code==="KeyT"?E=0:I.code==="KeyR"?s._tp_restart():I.code==="KeyH"?document.body.classList.toggle("help"):I.code==="KeyF"?ic():I.code==="KeyP"?(y=!y,l.hidden=!y):I.code==="KeyG"?S(!p):I.code==="KeyY"?sc():I.code==="Escape"&&document.body.classList.add("help"))}}),window.addEventListener("keyup",I=>{I.code in Gi&&s._tp_key(Gi[I.code],0)}),window.addEventListener("blur",()=>{for(let I of Object.values(Gi))s._tp_key(I,0)}),We("full").addEventListener("click",I=>{I.stopPropagation(),ic()});let M=new Map;t.addEventListener("pointerdown",I=>{I.pointerType!=="mouse"&&(M.set(I.pointerId,{x:I.clientX,y:I.clientY}),document.body.classList.remove("help"),M.size>=2&&s._tp_key(0,1))}),t.addEventListener("pointermove",I=>{let D=M.get(I.pointerId);D&&(s._tp_look((I.clientX-D.x)*1.6,(I.clientY-D.y)*1.6),D.x=I.clientX,D.y=I.clientY)});let T=I=>{M.delete(I.pointerId),M.size<2&&s._tp_key(0,0)};t.addEventListener("pointerup",T),t.addEventListener("pointercancel",T);let w=performance.now(),A=40,E=Number(Mn.get("tt")??-30),R=0,P=0,C=null;function N(I){let D=Math.min(.072,(I-w)/1e3);w=I,_.size&&(m=I),p&&(c=I-m<400?b:g());let F=Math.max(1,Math.round(Yo.clientWidth*c)),G=Math.max(1,Math.round(Yo.clientHeight*c));(t.width!==F||t.height!==G)&&(t.width=F,t.height=G);let Y=performance.now();if(E+=D,cs){let gt=Kl(cs.models,Yl(cs.timetable,E));gt.byteLength>P&&(R&&s._free(R),P=gt.byteLength+1024,R=s._malloc(P)),nc().set(gt,R>>2),s._tp_cars(R,gt.length/13)}let $=s._tp_frame(D,F,G);(!C||C.width!==F||C.height!==G)&&(C=new ImageData(F,G)),C.data.set(Vi().subarray($,$+F*G*4)),e.putImageData(C,0,0);let tt=performance.now()-Y;if(A=A*.9+tt*.1,d&&!p&&I-h>1500){let gt=u.indexOf(c);A>42&&gt>0?(c=u[gt-1],h=I):A<20&&gt<u.length-1&&(c=u[gt+1],h=I),b=c}let U=s._tp_info()>>2,z=nc();y&&(l.textContent=`${F}x${G}  ${A.toFixed(1)} ms  ${KANDA_THREADS} threads  ${z[U+1]} clusters  ${z[U+2]} tris  ${(z[U+3]/1e3).toFixed(0)}k px  x ${z[U+4].toFixed(2)} y ${z[U+10].toFixed(2)} z ${z[U+5].toFixed(2)}  scene ${z[U+9].toFixed(2)}M tris`),I-a>500&&(a=I,o.innerHTML=`\u63CF\u753B: <b>WebGL\u30FBWebGPU \u306A\u3057</b> \u2014 CPU\uFF08C++\u2192WASM, ${KANDA_THREADS} \u30B9\u30EC\u30C3\u30C9\uFF09\u3067\u63CF\u3044\u3066 Canvas 2D \u306B\u8EE2\u9001 \xB7 ${p?"\u753B\u8CEA\u512A\u5148":"\u901F\u5EA6\u512A\u5148"} ${F}\xD7${G} ${A.toFixed(0)} ms \xB7 \u3053\u306E\u30D6\u30E9\u30A6\u30B6\u306E WebGL ${i?"\u3042\u308A":"\u306A\u3057"} / WebGPU ${r?"\u3042\u308A":"\u306A\u3057"}\uFF08\u3069\u3061\u3089\u3082\u672A\u4F7F\u7528\uFF09`),We("year").textContent=kd[Hi]??"",requestAnimationFrame(N)}requestAnimationFrame(N)}Hd().catch(s=>{console.error(s),lc.textContent="\u30A8\u30E9\u30FC: "+(s?.message??s),document.body.classList.add("failed")});})();
