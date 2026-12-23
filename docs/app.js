(()=>{var Gl=Object.defineProperty;var Vl=(s,t,e)=>t in s?Gl(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var qe=(s,t,e)=>Vl(s,typeof t!="symbol"?t+"":t,e);var aa=1;var la=3,yi=0,Pr=1,xe=2;var ca=1,Xs=2;var ua=100;var ha=204,fa=205;var vs=0,Ms=1,Ss=2,ir=3,Ts=4,ws=5,As=6,Es=7,qs=0,da=1,pa=2;var Ys=1,$s=2,Zs=3,Js=4,Ks=5,js=6,Qs=7,Rs="attached",ma="detached",to=300;var ga=302;var pe=1e3,ei=1001,Cs=1002,Ps=1003;var Gn=1006;var xa=1008;var _a=1009;var eo=1015;var ya=1023;var ba=1028;var oi=2300,rr=2301,Qi=2302,Is=2303,Ls=2400,Ds=2401,Ns=2402;var va=0;var bi="",Bt="srgb",Us="srgb-linear",Fs="linear",tr="srgb";var er=7680;var Ma=519;var Sa=35044;var ni=2e3,Os=2001;function Hl(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Wl(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Bs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}var Io={},sr=null;function Ta(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Yt(...s){s=Ta(s);let t="THREE."+s.shift();if(sr)sr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Vt(...s){s=Ta(s);let t="THREE."+s.shift();if(sr)sr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function nr(...s){let t=s.join(" ");t in Io||(Io[t]=!0,Yt(...s))}var Xl={[vs]:vs,[Ss]:As,[Ts]:Ts,[ir]:ws,[Ms]:Ms,[As]:Ss,[Es]:Es,[ws]:ir},ln=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},ue=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Md=Math.PI/180,ql=180/Math.PI;function Vn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ue[s&255]+ue[s>>8&255]+ue[s>>16&255]+ue[s>>24&255]+"-"+ue[t&255]+ue[t>>8&255]+"-"+ue[t>>16&15|64]+ue[t>>24&255]+"-"+ue[e&63|128]+ue[e>>8&255]+"-"+ue[e>>16&255]+ue[e>>24&255]+ue[n&255]+ue[n>>8&255]+ue[n>>16&255]+ue[n>>24&255]).toLowerCase()}function Mt(s,t,e){return Math.max(t,Math.min(e,s))}function Yl(s,t){return(s%t+t)%t}function Jr(s,t,e){return(1-e)*s+e*t}function no(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $l(s,t){if(t.constructor===Float32Array)return s;let e=no(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Zl(s,t){if(t.constructor===Float32Array)return s;let e=no(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var oo=class oo{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Mt(this.x,t.x,e.x),this.y=Mt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Mt(this.x,t,e),this.y=Mt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Mt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};oo.prototype.isVector2=!0;var ot=oo,re=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],u=n[i+1],c=n[i+2],h=n[i+3],f=r[o+0],d=r[o+1],p=r[o+2],m=r[o+3];if(h!==m||l!==f||u!==d||c!==p){let g=l*f+u*d+c*p+h*m;g<0&&(f=-f,d=-d,p=-p,m=-m,g=-g);let _=1-a;if(g<.9995){let x=Math.acos(g),S=Math.sin(x);_=Math.sin(_*x)/S,a=Math.sin(a*x)/S,l=l*_+f*a,u=u*_+d*a,c=c*_+p*a,h=h*_+m*a}else{l=l*_+f*a,u=u*_+d*a,c=c*_+p*a,h=h*_+m*a;let x=1/Math.sqrt(l*l+u*u+c*c+h*h);l*=x,u*=x,c*=x,h*=x}}t[e]=l,t[e+1]=u,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],u=n[i+2],c=n[i+3],h=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+c*h+l*d-u*f,t[e+1]=l*p+c*f+u*h-a*d,t[e+2]=u*p+c*d+a*f-l*h,t[e+3]=c*p-a*h-l*f-u*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,u=a(n/2),c=a(i/2),h=a(r/2),f=l(n/2),d=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=f*c*h+u*d*p,this._y=u*d*h-f*c*p,this._z=u*c*p+f*d*h,this._w=u*c*h-f*d*p;break;case"YXZ":this._x=f*c*h+u*d*p,this._y=u*d*h-f*c*p,this._z=u*c*p-f*d*h,this._w=u*c*h+f*d*p;break;case"ZXY":this._x=f*c*h-u*d*p,this._y=u*d*h+f*c*p,this._z=u*c*p+f*d*h,this._w=u*c*h-f*d*p;break;case"ZYX":this._x=f*c*h-u*d*p,this._y=u*d*h+f*c*p,this._z=u*c*p-f*d*h,this._w=u*c*h+f*d*p;break;case"YZX":this._x=f*c*h+u*d*p,this._y=u*d*h+f*c*p,this._z=u*c*p-f*d*h,this._w=u*c*h-f*d*p;break;case"XZY":this._x=f*c*h-u*d*p,this._y=u*d*h-f*c*p,this._z=u*c*p+f*d*h,this._w=u*c*h+f*d*p;break;default:Yt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],u=e[2],c=e[6],h=e[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(c-l)*d,this._y=(r-u)*d,this._z=(o-i)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(c-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+u)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-u)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+c)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-i)/d,this._x=(r+u)/d,this._y=(l+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Mt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,u=e._z,c=e._w;return this._x=n*c+o*a+i*u-r*l,this._y=i*c+o*l+r*a-n*u,this._z=r*c+o*u+n*l-i*a,this._w=o*c-n*a-i*l-r*u,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let u=Math.acos(a),c=Math.sin(u);l=Math.sin(l*u)/c,e=Math.sin(e*u)/c,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ao=class ao{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Lo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Lo.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,u=2*(o*i-a*n),c=2*(a*e-r*i),h=2*(r*n-o*e);return this.x=e+l*u+o*h-a*c,this.y=n+l*c+a*u-r*h,this.z=i+l*h+r*c-o*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Mt(this.x,t.x,e.x),this.y=Mt(this.y,t.y,e.y),this.z=Mt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Mt(this.x,t,e),this.y=Mt(this.y,t,e),this.z=Mt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Kr.copy(this).projectOnVector(t),this.sub(Kr)}reflect(t){return this.sub(Kr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Mt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ao.prototype.isVector3=!0;var D=ao,Kr=new D,Lo=new re,lo=class lo{constructor(t,e,n,i,r,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,u)}set(t,e,n,i,r,o,a,l,u){let c=this.elements;return c[0]=t,c[1]=i,c[2]=a,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],u=n[1],c=n[4],h=n[7],f=n[2],d=n[5],p=n[8],m=i[0],g=i[3],_=i[6],x=i[1],S=i[4],y=i[7],b=i[2],M=i[5],v=i[8];return r[0]=o*m+a*x+l*b,r[3]=o*g+a*S+l*M,r[6]=o*_+a*y+l*v,r[1]=u*m+c*x+h*b,r[4]=u*g+c*S+h*M,r[7]=u*_+c*y+h*v,r[2]=f*m+d*x+p*b,r[5]=f*g+d*S+p*M,r[8]=f*_+d*y+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],u=t[7],c=t[8];return e*o*c-e*a*u-n*r*c+n*a*l+i*r*u-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],u=t[7],c=t[8],h=c*o-a*u,f=a*l-c*r,d=u*r-o*l,p=e*h+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=h*m,t[1]=(i*u-c*n)*m,t[2]=(a*n-i*o)*m,t[3]=f*m,t[4]=(c*e-i*l)*m,t[5]=(i*r-a*e)*m,t[6]=d*m,t[7]=(n*l-u*e)*m,t[8]=(o*e-n*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),u=Math.sin(r);return this.set(n*l,n*u,-n*(l*o+u*a)+o+t,-i*u,i*l,-i*(-u*o+l*a)+a+e,0,0,1),this}scale(t,e){return nr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jr.makeScale(t,e)),this}rotate(t){return nr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jr.makeRotation(-t)),this}translate(t,e){return nr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};lo.prototype.isMatrix3=!0;var bt=lo,jr=new bt,Do=new bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),No=new bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jl(){let s={enabled:!0,workingColorSpace:Us,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===tr&&(i.r=je(i.r),i.g=je(i.g),i.b=je(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===tr&&(i.r=Fn(i.r),i.g=Fn(i.g),i.b=Fn(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===bi?Fs:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Us]:{primaries:t,whitePoint:n,transfer:Fs,toXYZ:Do,fromXYZ:No,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Bt},outputColorSpaceConfig:{drawingBufferColorSpace:Bt}},[Bt]:{primaries:t,whitePoint:n,transfer:tr,toXYZ:Do,fromXYZ:No,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Bt}}}),s}var Le=Jl();function je(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Fn(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Tn,or=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Tn===void 0&&(Tn=Bs("canvas")),Tn.width=t.width,Tn.height=t.height;let i=Tn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Tn}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Bs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=je(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(je(e[n]/255)*255):e[n]=je(e[n]);return{data:e,width:t.width,height:t.height}}else return Yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Kl=0,ar=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Kl++}),this.uuid=Vn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Qr(i[o].image)):r.push(Qr(i[o]))}else r=Qr(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Qr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?or.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Yt("Texture: Unable to serialize Texture."),{})}var jl=0,ts=new D,Xe=class s extends ln{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=ei,i=ei,r=Gn,o=xa,a=ya,l=_a,u=s.DEFAULT_ANISOTROPY,c=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jl++}),this.uuid=Vn(),this.name="",this.source=new ar(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new bt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ts).x}get height(){return this.source.getSize(ts).y}get depth(){return this.source.getSize(ts).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Yt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Yt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==to)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case pe:t.x=t.x-Math.floor(t.x);break;case ei:t.x=t.x<0?0:1;break;case Cs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case pe:t.y=t.y-Math.floor(t.y);break;case ei:t.y=t.y<0?0:1;break;case Cs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Xe.DEFAULT_IMAGE=null;Xe.DEFAULT_MAPPING=to;Xe.DEFAULT_ANISOTROPY=1;var co=class co{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,u=l[0],c=l[4],h=l[8],f=l[1],d=l[5],p=l[9],m=l[2],g=l[6],_=l[10];if(Math.abs(c-f)<.01&&Math.abs(h-m)<.01&&Math.abs(p-g)<.01){if(Math.abs(c+f)<.1&&Math.abs(h+m)<.1&&Math.abs(p+g)<.1&&Math.abs(u+d+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(u+1)/2,y=(d+1)/2,b=(_+1)/2,M=(c+f)/4,v=(h+m)/4,T=(p+g)/4;return S>y&&S>b?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=M/n,r=v/n):y>b?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=M/i,r=T/i):b<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(b),n=v/r,i=T/r),this.set(n,i,r,e),this}let x=Math.sqrt((g-p)*(g-p)+(h-m)*(h-m)+(f-c)*(f-c));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(h-m)/x,this.z=(f-c)/x,this.w=Math.acos((u+d+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Mt(this.x,t.x,e.x),this.y=Mt(this.y,t.y,e.y),this.z=Mt(this.z,t.z,e.z),this.w=Mt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Mt(this.x,t,e),this.y=Mt(this.y,t,e),this.z=Mt(this.z,t,e),this.w=Mt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};co.prototype.isVector4=!0;var ke=co;var Cr=class Cr{constructor(t,e,n,i,r,o,a,l,u,c,h,f,d,p,m,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,u,c,h,f,d,p,m,g)}set(t,e,n,i,r,o,a,l,u,c,h,f,d,p,m,g){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=i,_[1]=r,_[5]=o,_[9]=a,_[13]=l,_[2]=u,_[6]=c,_[10]=h,_[14]=f,_[3]=d,_[7]=p,_[11]=m,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Cr().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/wn.setFromMatrixColumn(t,0).length(),r=1/wn.setFromMatrixColumn(t,1).length(),o=1/wn.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),u=Math.sin(i),c=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=o*c,d=o*h,p=a*c,m=a*h;e[0]=l*c,e[4]=-l*h,e[8]=u,e[1]=d+p*u,e[5]=f-m*u,e[9]=-a*l,e[2]=m-f*u,e[6]=p+d*u,e[10]=o*l}else if(t.order==="YXZ"){let f=l*c,d=l*h,p=u*c,m=u*h;e[0]=f+m*a,e[4]=p*a-d,e[8]=o*u,e[1]=o*h,e[5]=o*c,e[9]=-a,e[2]=d*a-p,e[6]=m+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*c,d=l*h,p=u*c,m=u*h;e[0]=f-m*a,e[4]=-o*h,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*c,e[9]=m-f*a,e[2]=-o*u,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*c,d=o*h,p=a*c,m=a*h;e[0]=l*c,e[4]=p*u-d,e[8]=f*u+m,e[1]=l*h,e[5]=m*u+f,e[9]=d*u-p,e[2]=-u,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*u,p=a*l,m=a*u;e[0]=l*c,e[4]=m-f*h,e[8]=p*h+d,e[1]=h,e[5]=o*c,e[9]=-a*c,e[2]=-u*c,e[6]=d*h+p,e[10]=f-m*h}else if(t.order==="XZY"){let f=o*l,d=o*u,p=a*l,m=a*u;e[0]=l*c,e[4]=-h,e[8]=u*c,e[1]=f*h+m,e[5]=o*c,e[9]=d*h-p,e[2]=p*h-d,e[6]=a*c,e[10]=m*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ql,t,tc)}lookAt(t,e,n){let i=this.elements;return be.subVectors(t,e),be.lengthSq()===0&&(be.z=1),be.normalize(),nn.crossVectors(n,be),nn.lengthSq()===0&&(Math.abs(n.z)===1?be.x+=1e-4:be.z+=1e-4,be.normalize(),nn.crossVectors(n,be)),nn.normalize(),Li.crossVectors(be,nn),i[0]=nn.x,i[4]=Li.x,i[8]=be.x,i[1]=nn.y,i[5]=Li.y,i[9]=be.y,i[2]=nn.z,i[6]=Li.z,i[10]=be.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],u=n[12],c=n[1],h=n[5],f=n[9],d=n[13],p=n[2],m=n[6],g=n[10],_=n[14],x=n[3],S=n[7],y=n[11],b=n[15],M=i[0],v=i[4],T=i[8],w=i[12],A=i[1],E=i[5],R=i[9],I=i[13],C=i[2],L=i[6],P=i[10],N=i[14],U=i[3],V=i[7],B=i[11],F=i[15];return r[0]=o*M+a*A+l*C+u*U,r[4]=o*v+a*E+l*L+u*V,r[8]=o*T+a*R+l*P+u*B,r[12]=o*w+a*I+l*N+u*F,r[1]=c*M+h*A+f*C+d*U,r[5]=c*v+h*E+f*L+d*V,r[9]=c*T+h*R+f*P+d*B,r[13]=c*w+h*I+f*N+d*F,r[2]=p*M+m*A+g*C+_*U,r[6]=p*v+m*E+g*L+_*V,r[10]=p*T+m*R+g*P+_*B,r[14]=p*w+m*I+g*N+_*F,r[3]=x*M+S*A+y*C+b*U,r[7]=x*v+S*E+y*L+b*V,r[11]=x*T+S*R+y*P+b*B,r[15]=x*w+S*I+y*N+b*F,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],u=t[13],c=t[2],h=t[6],f=t[10],d=t[14],p=t[3],m=t[7],g=t[11],_=t[15],x=l*d-u*f,S=a*d-u*h,y=a*f-l*h,b=o*d-u*c,M=o*f-l*c,v=o*h-a*c;return e*(m*x-g*S+_*y)-n*(p*x-g*b+_*M)+i*(p*S-m*b+_*v)-r*(p*y-m*M+g*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],l=t[2],u=t[6],c=t[10];return e*(o*c-a*u)-n*(r*c-a*l)+i*(r*u-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],u=t[7],c=t[8],h=t[9],f=t[10],d=t[11],p=t[12],m=t[13],g=t[14],_=t[15],x=e*a-n*o,S=e*l-i*o,y=e*u-r*o,b=n*l-i*a,M=n*u-r*a,v=i*u-r*l,T=c*m-h*p,w=c*g-f*p,A=c*_-d*p,E=h*g-f*m,R=h*_-d*m,I=f*_-d*g,C=x*I-S*R+y*E+b*A-M*w+v*T;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/C;return t[0]=(a*I-l*R+u*E)*L,t[1]=(i*R-n*I-r*E)*L,t[2]=(m*v-g*M+_*b)*L,t[3]=(f*M-h*v-d*b)*L,t[4]=(l*A-o*I-u*w)*L,t[5]=(e*I-i*A+r*w)*L,t[6]=(g*y-p*v-_*S)*L,t[7]=(c*v-f*y+d*S)*L,t[8]=(o*R-a*A+u*T)*L,t[9]=(n*A-e*R-r*T)*L,t[10]=(p*M-m*y+_*x)*L,t[11]=(h*y-c*M-d*x)*L,t[12]=(a*w-o*E-l*T)*L,t[13]=(e*E-n*w+i*T)*L,t[14]=(m*S-p*b-g*x)*L,t[15]=(c*b-h*S+f*x)*L,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,u=r*o,c=r*a;return this.set(u*o+n,u*a-i*l,u*l+i*a,0,u*a+i*l,c*a+n,c*l-i*o,0,u*l-i*a,c*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,u=r+r,c=o+o,h=a+a,f=r*u,d=r*c,p=r*h,m=o*c,g=o*h,_=a*h,x=l*u,S=l*c,y=l*h,b=n.x,M=n.y,v=n.z;return i[0]=(1-(m+_))*b,i[1]=(d+y)*b,i[2]=(p-S)*b,i[3]=0,i[4]=(d-y)*M,i[5]=(1-(f+_))*M,i[6]=(g+x)*M,i[7]=0,i[8]=(p+S)*v,i[9]=(g-x)*v,i[10]=(1-(f+m))*v,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=wn.set(i[0],i[1],i[2]).length(),a=wn.set(i[4],i[5],i[6]).length(),l=wn.set(i[8],i[9],i[10]).length();r<0&&(o=-o),Oe.copy(this);let u=1/o,c=1/a,h=1/l;return Oe.elements[0]*=u,Oe.elements[1]*=u,Oe.elements[2]*=u,Oe.elements[4]*=c,Oe.elements[5]*=c,Oe.elements[6]*=c,Oe.elements[8]*=h,Oe.elements[9]*=h,Oe.elements[10]*=h,e.setFromRotationMatrix(Oe),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,r,o,a=ni,l=!1){let u=this.elements,c=2*r/(e-t),h=2*r/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i),p,m;if(l)p=r/(o-r),m=o*r/(o-r);else if(a===ni)p=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Os)p=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=h,u[9]=d,u[13]=0,u[2]=0,u[6]=0,u[10]=p,u[14]=m,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=ni,l=!1){let u=this.elements,c=2/(e-t),h=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i),p,m;if(l)p=1/(o-r),m=o/(o-r);else if(a===ni)p=-2/(o-r),m=-(o+r)/(o-r);else if(a===Os)p=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=h,u[9]=0,u[13]=d,u[2]=0,u[6]=0,u[10]=p,u[14]=m,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Cr.prototype.isMatrix4=!0;var Lt=Cr,wn=new D,Oe=new Lt,Ql=new D(0,0,0),tc=new D(1,1,1),nn=new D,Li=new D,be=new D,Uo=new Lt,Fo=new re,Ge=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],u=i[5],c=i[9],h=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Mt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Mt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Mt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(Mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:Yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Uo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Uo,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Fo.setFromEuler(this),this.setFromQuaternion(Fo,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ge.DEFAULT_ORDER="XYZ";var lr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ec=0,Oo=new D,An=new re,Ye=new Lt,Di=new D,$n=new D,nc=new D,ic=new re,Bo=new D(1,0,0),zo=new D(0,1,0),ko=new D(0,0,1),Go={type:"added"},rc={type:"removed"},En={type:"childadded",child:null},es={type:"childremoved",child:null},Qe=class s extends ln{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ec++}),this.uuid=Vn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new D,e=new Ge,n=new re,i=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Lt},normalMatrix:{value:new bt}}),this.matrix=new Lt,this.matrixWorld=new Lt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return An.setFromAxisAngle(t,e),this.quaternion.multiply(An),this}rotateOnWorldAxis(t,e){return An.setFromAxisAngle(t,e),this.quaternion.premultiply(An),this}rotateX(t){return this.rotateOnAxis(Bo,t)}rotateY(t){return this.rotateOnAxis(zo,t)}rotateZ(t){return this.rotateOnAxis(ko,t)}translateOnAxis(t,e){return Oo.copy(t).applyQuaternion(this.quaternion),this.position.add(Oo.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bo,t)}translateY(t){return this.translateOnAxis(zo,t)}translateZ(t){return this.translateOnAxis(ko,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ye.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Di.copy(t):Di.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),$n.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ye.lookAt($n,Di,this.up):Ye.lookAt(Di,$n,this.up),this.quaternion.setFromRotationMatrix(Ye),i&&(Ye.extractRotation(i.matrixWorld),An.setFromRotationMatrix(Ye),this.quaternion.premultiply(An.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Vt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Go),En.child=t,this.dispatchEvent(En),En.child=null):Vt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rc),es.child=t,this.dispatchEvent(es),es.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ye.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ye.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ye),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Go),En.child=t,this.dispatchEvent(En),En.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($n,t,nc),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($n,ic,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){let h=l[u];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),u=o(t.textures),c=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),c.length>0&&(n.images=c),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let u in a){let c=a[u];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Qe.DEFAULT_UP=new D(0,1,0);Qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qt=class extends Qe{constructor(){super(),this.isGroup=!0,this.type="Group"}};var wa={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rn={h:0,s:0,l:0},Ni={h:0,s:0,l:0};function ns(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Bt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Le.workingColorSpace){return this.r=t,this.g=e,this.b=n,Le.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Le.workingColorSpace){if(t=Yl(t,1),e=Mt(e,0,1),n=Mt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ns(o,r,t+1/3),this.g=ns(o,r,t),this.b=ns(o,r,t-1/3)}return Le.colorSpaceToWorking(this,i),this}setStyle(t,e=Bt){function n(r){r!==void 0&&parseFloat(r)<1&&Yt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Yt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Yt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Bt){let n=wa[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Yt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=je(t.r),this.g=je(t.g),this.b=je(t.b),this}copyLinearToSRGB(t){return this.r=Fn(t.r),this.g=Fn(t.g),this.b=Fn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Bt){return Le.workingToColorSpace(he.copy(this),t),Math.round(Mt(he.r*255,0,255))*65536+Math.round(Mt(he.g*255,0,255))*256+Math.round(Mt(he.b*255,0,255))}getHexString(t=Bt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Le.workingColorSpace){Le.workingToColorSpace(he.copy(this),e);let n=he.r,i=he.g,r=he.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,u,c=(a+o)/2;if(a===o)l=0,u=0;else{let h=o-a;switch(u=c<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return t.h=l,t.s=u,t.l=c,t}getRGB(t,e=Le.workingColorSpace){return Le.workingToColorSpace(he.copy(this),e),t.r=he.r,t.g=he.g,t.b=he.b,t}getStyle(t=Bt){Le.workingToColorSpace(he.copy(this),t);let e=he.r,n=he.g,i=he.b;return t!==Bt?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(rn),this.setHSL(rn.h+t,rn.s+e,rn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(rn),t.getHSL(Ni);let n=Jr(rn.h,Ni.h,e),i=Jr(rn.s,Ni.s,e),r=Jr(rn.l,Ni.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},he=new xt;xt.NAMES=wa;var Be=new D,$e=new D,is=new D,Ze=new D,Rn=new D,Cn=new D,Vo=new D,rs=new D,ss=new D,os=new D,as=new ke,ls=new ke,cs=new ke,an=class s{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Be.subVectors(t,e),i.cross(Be);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Be.subVectors(i,e),$e.subVectors(n,e),is.subVectors(t,e);let o=Be.dot(Be),a=Be.dot($e),l=Be.dot(is),u=$e.dot($e),c=$e.dot(is),h=o*u-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(u*l-a*c)*f,p=(o*c-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ze)===null?!1:Ze.x>=0&&Ze.y>=0&&Ze.x+Ze.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,Ze)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ze.x),l.addScaledVector(o,Ze.y),l.addScaledVector(a,Ze.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return as.setScalar(0),ls.setScalar(0),cs.setScalar(0),as.fromBufferAttribute(t,e),ls.fromBufferAttribute(t,n),cs.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(as,r.x),o.addScaledVector(ls,r.y),o.addScaledVector(cs,r.z),o}static isFrontFacing(t,e,n,i){return Be.subVectors(n,e),$e.subVectors(t,e),Be.cross($e).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Be.subVectors(this.c,this.b),$e.subVectors(this.a,this.b),Be.cross($e).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Rn.subVectors(i,n),Cn.subVectors(r,n),rs.subVectors(t,n);let l=Rn.dot(rs),u=Cn.dot(rs);if(l<=0&&u<=0)return e.copy(n);ss.subVectors(t,i);let c=Rn.dot(ss),h=Cn.dot(ss);if(c>=0&&h<=c)return e.copy(i);let f=l*h-c*u;if(f<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),e.copy(n).addScaledVector(Rn,o);os.subVectors(t,r);let d=Rn.dot(os),p=Cn.dot(os);if(p>=0&&d<=p)return e.copy(r);let m=d*u-l*p;if(m<=0&&u>=0&&p<=0)return a=u/(u-p),e.copy(n).addScaledVector(Cn,a);let g=c*p-d*h;if(g<=0&&h-c>=0&&d-p>=0)return Vo.subVectors(r,i),a=(h-c)/(h-c+(d-p)),e.copy(i).addScaledVector(Vo,a);let _=1/(g+m+f);return o=m*_,a=f*_,e.copy(n).addScaledVector(Rn,o).addScaledVector(Cn,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ve=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ze.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ze.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ze.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ze):ze.fromBufferAttribute(r,o),ze.applyMatrix4(t.matrixWorld),this.expandByPoint(ze);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ui.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ui.copy(n.boundingBox)),Ui.applyMatrix4(t.matrixWorld),this.union(Ui)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ze),ze.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Zn),Fi.subVectors(this.max,Zn),Pn.subVectors(t.a,Zn),In.subVectors(t.b,Zn),Ln.subVectors(t.c,Zn),sn.subVectors(In,Pn),on.subVectors(Ln,In),mn.subVectors(Pn,Ln);let e=[0,-sn.z,sn.y,0,-on.z,on.y,0,-mn.z,mn.y,sn.z,0,-sn.x,on.z,0,-on.x,mn.z,0,-mn.x,-sn.y,sn.x,0,-on.y,on.x,0,-mn.y,mn.x,0];return!us(e,Pn,In,Ln,Fi)||(e=[1,0,0,0,1,0,0,0,1],!us(e,Pn,In,Ln,Fi))?!1:(Oi.crossVectors(sn,on),e=[Oi.x,Oi.y,Oi.z],us(e,Pn,In,Ln,Fi))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ze).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ze).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Je[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Je[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Je[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Je[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Je[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Je[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Je[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Je[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Je),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Je=[new D,new D,new D,new D,new D,new D,new D,new D],ze=new D,Ui=new Ve,Pn=new D,In=new D,Ln=new D,sn=new D,on=new D,mn=new D,Zn=new D,Fi=new D,Oi=new D,gn=new D;function us(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){gn.fromArray(s,r);let a=i.x*Math.abs(gn.x)+i.y*Math.abs(gn.y)+i.z*Math.abs(gn.z),l=t.dot(gn),u=e.dot(gn),c=n.dot(gn);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}var te=new D,Bi=new ot,sc=0,ae=class extends ln{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sc++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Sa,this.updateRanges=[],this.gpuType=eo,this.version=0,this._normalizationScale=t!==void 0?no(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Bi.fromBufferAttribute(this,e),Bi.applyMatrix3(t),this.setXY(e,Bi.x,Bi.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)te.fromBufferAttribute(this,e),te.applyMatrix3(t),this.setXYZ(e,te.x,te.y,te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)te.fromBufferAttribute(this,e),te.applyMatrix4(t),this.setXYZ(e,te.x,te.y,te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)te.fromBufferAttribute(this,e),te.applyNormalMatrix(t),this.setXYZ(e,te.x,te.y,te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)te.fromBufferAttribute(this,e),te.transformDirection(t),this.setXYZ(e,te.x,te.y,te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):$l(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Zl(t,this.array)}};var cr=class extends ae{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ur=class extends ae{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var tt=class extends ae{constructor(t,e,n){super(new Float32Array(t),e,n)}},oc=new Ve,Jn=new D,hs=new D,tn=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):oc.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Jn.subVectors(t,this.center);let e=Jn.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Jn,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(hs.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Jn.copy(t.center).add(hs)),this.expandByPoint(Jn.copy(t.center).sub(hs))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ac=0,Ie=new Lt,fs=new Qe,Dn=new D,ve=new Ve,Kn=new Ve,ie=new D,St=class s extends ln{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ac++}),this.uuid=Vn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hl(t)?ur:cr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new bt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ie.makeRotationFromQuaternion(t),this.applyMatrix4(Ie),this}rotateX(t){return Ie.makeRotationX(t),this.applyMatrix4(Ie),this}rotateY(t){return Ie.makeRotationY(t),this.applyMatrix4(Ie),this}rotateZ(t){return Ie.makeRotationZ(t),this.applyMatrix4(Ie),this}translate(t,e,n){return Ie.makeTranslation(t,e,n),this.applyMatrix4(Ie),this}scale(t,e,n){return Ie.makeScale(t,e,n),this.applyMatrix4(Ie),this}lookAt(t){return fs.lookAt(t),fs.updateMatrix(),this.applyMatrix4(fs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dn).negate(),this.translate(Dn.x,Dn.y,Dn.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new tt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ve);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];ve.setFromBufferAttribute(r),this.morphTargetsRelative?(ie.addVectors(this.boundingBox.min,ve.min),this.boundingBox.expandByPoint(ie),ie.addVectors(this.boundingBox.max,ve.max),this.boundingBox.expandByPoint(ie)):(this.boundingBox.expandByPoint(ve.min),this.boundingBox.expandByPoint(ve.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Vt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(ve.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Kn.setFromBufferAttribute(a),this.morphTargetsRelative?(ie.addVectors(ve.min,Kn.min),ve.expandByPoint(ie),ie.addVectors(ve.max,Kn.max),ve.expandByPoint(ie)):(ve.expandByPoint(Kn.min),ve.expandByPoint(Kn.max))}ve.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)ie.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(ie));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)ie.fromBufferAttribute(a,u),l&&(Dn.fromBufferAttribute(t,u),ie.add(Dn)),i=Math.max(i,n.distanceToSquared(ie))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Vt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Vt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ae(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],u=new Uint8Array(n.count);for(let w=0;w<n.count;w++)a[w]=new D,l[w]=new D;let c=new D,h=new D,f=new D,d=new ot,p=new ot,m=new ot,g=new D,_=new D;function x(w,A,E){u[w]=u[A]=u[E]=1,c.fromBufferAttribute(n,w),h.fromBufferAttribute(n,A),f.fromBufferAttribute(n,E),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,A),m.fromBufferAttribute(r,E),h.sub(c),f.sub(c),p.sub(d),m.sub(d);let R=1/(p.x*m.y-m.x*p.y);isFinite(R)&&(g.copy(h).multiplyScalar(m.y).addScaledVector(f,-p.y).multiplyScalar(R),_.copy(f).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(R),a[w].add(g),a[A].add(g),a[E].add(g),l[w].add(_),l[A].add(_),l[E].add(_))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let w=0,A=S.length;w<A;++w){let E=S[w],R=E.start,I=E.count;for(let C=R,L=R+I;C<L;C+=3)x(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let y=new D,b=new D,M=new D,v=new D;function T(w){M.fromBufferAttribute(i,w),v.copy(M);let A=a[w];y.copy(A),y.sub(M.multiplyScalar(M.dot(A))).normalize(),b.crossVectors(v,A);let R=b.dot(l[w])<0?-1:1;o.setXYZW(w,y.x,y.y,y.z,R)}for(let w=0,A=n.count;w<A;++w)u[w]&&T(w);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ae(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new D,r=new D,o=new D,a=new D,l=new D,u=new D,c=new D,h=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),m=t.getX(f+1),g=t.getX(f+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,g),c.subVectors(o,r),h.subVectors(i,r),c.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,m),u.fromBufferAttribute(n,g),a.add(c),l.add(c),u.add(c),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(g,u.x,u.y,u.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),c.subVectors(o,r),h.subVectors(i,r),c.cross(h),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ie.fromBufferAttribute(t,e),ie.normalize(),t.setXYZ(e,ie.x,ie.y,ie.z)}toNonIndexed(){function t(a,l){let u=a.array,c=a.itemSize,h=a.normalized,f=new u.constructor(l.length*c),d=0,p=0;for(let m=0,g=l.length;m<g;m++){a.isInterleavedBufferAttribute?d=l[m]*a.data.stride+a.offset:d=l[m]*c;for(let _=0;_<c;_++)f[p++]=u[d++]}return new ae(f,c,h)}if(this.index===null)return Yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],u=t(l,n);e.setAttribute(a,u)}let r=this.morphAttributes;for(let a in r){let l=[],u=r[a];for(let c=0,h=u.length;c<h;c++){let f=u[c],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let u=o[a];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(t[u]=l[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let u=n[l];t.data.attributes[l]=u.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],c=[];for(let h=0,f=u.length;h<f;h++){let d=u[h];c.push(d.toJSON(t.data))}c.length>0&&(i[l]=c,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let u in i){let c=i[u];this.setAttribute(u,c.clone(e))}let r=t.morphAttributes;for(let u in r){let c=[],h=r[u];for(let f=0,d=h.length;f<d;f++)c.push(h[f].clone(e));this.morphAttributes[u]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let u=0,c=o.length;u<c;u++){let h=o[u];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ds=new D,lc=new D,cc=new bt,hr=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=ds.subVectors(n,e).cross(lc.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(ds),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||cc.getNormalMatrix(t),i=this.coplanarPoint(ds).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},uc=0,ai=class extends ln{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:uc++}),this.uuid=Vn(),this.name="",this.type="Material",this.blending=ca,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ha,this.blendDst=fa,this.blendEquation=ua,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ma,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=er,this.stencilZFail=er,this.stencilZPass=er,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Yt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Yt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new hr().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ot().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ot().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ke=new D,ps=new D,zi=new D,ki=new D,li=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ke)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ke.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ke.copy(this.origin).addScaledVector(this.direction,e),Ke.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ps.copy(t).add(e).multiplyScalar(.5),zi.copy(e).sub(t).normalize(),ki.copy(this.origin).sub(ps);let r=t.distanceTo(e)*.5,o=-this.direction.dot(zi),a=ki.dot(this.direction),l=-ki.dot(zi),u=ki.lengthSq(),c=Math.abs(1-o*o),h,f,d,p;if(c>0)if(h=o*l-a,f=o*a-l,p=r*c,h>=0)if(f>=-p)if(f<=p){let m=1/c;h*=m,f*=m,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+u}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+u;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+u;else f<=-p?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+u):f<=p?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+u):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+u);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(ps).addScaledVector(zi,f),d}intersectSphere(t,e){if(t.radius<0)return null;Ke.subVectors(t.center,this.origin);let n=Ke.dot(this.direction),i=Ke.dot(Ke)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,u=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,f=this.origin;return u>=0?(n=(t.min.x-f.x)*u,i=(t.max.x-f.x)*u):(n=(t.max.x-f.x)*u,i=(t.min.x-f.x)*u),c>=0?(r=(t.min.y-f.y)*c,o=(t.max.y-f.y)*c):(r=(t.max.y-f.y)*c,o=(t.min.y-f.y)*c),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Ke)!==null}intersectTriangle(t,e,n,i,r){let o=this.origin,a=this.direction,l=a.x,u=a.y,c=a.z,h=t.x-o.x,f=t.y-o.y,d=t.z-o.z,p=e.x-o.x,m=e.y-o.y,g=e.z-o.z,_=n.x-o.x,x=n.y-o.y,S=n.z-o.z,y=Math.abs(l),b=Math.abs(u),M=Math.abs(c),v,T,w,A,E,R,I,C,L,P,N,U;if(y>=b&&y>=M?(w=l,R=h,L=p,U=_,l>=0?(v=u,T=c,A=f,E=d,I=m,C=g,P=x,N=S):(v=c,T=u,A=d,E=f,I=g,C=m,P=S,N=x)):b>=M?(w=u,R=f,L=m,U=x,u>=0?(v=c,T=l,A=d,E=h,I=g,C=p,P=S,N=_):(v=l,T=c,A=h,E=d,I=p,C=g,P=_,N=S)):(w=c,R=d,L=g,U=S,c>=0?(v=l,T=u,A=h,E=f,I=p,C=m,P=_,N=x):(v=u,T=l,A=f,E=h,I=m,C=p,P=x,N=_)),w===0)return null;let V=v/w,B=T/w,F=1/w,it=A-V*R,X=E-B*R,_t=I-V*L,yt=C-B*L,zt=P-V*U,We=N-B*U,Ft=zt*yt-We*_t,jt=it*We-X*zt,oe=_t*X-yt*it;if(i){if(Ft<0||jt<0||oe<0)return null}else if((Ft<0||jt<0||oe<0)&&(Ft>0||jt>0||oe>0))return null;let Ct=Ft+jt+oe;if(Ct===0)return null;let Qt=F*(Ft*R+jt*L+oe*U);return(Ct>0?Qt<0:Qt>0)?null:this.at(Qt/Ct,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yn=class extends ai{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ge,this.combine=qs,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ho=new Lt,xn=new li,Gi=new tn,Wo=new D,Vi=new D,Hi=new D,Wi=new D,ms=new D,Xi=new D,Xo=new D,qi=new D,Et=class extends Qe{constructor(t=new St,e=new yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){Xi.set(0,0,0);for(let l=0,u=r.length;l<u;l++){let c=a[l],h=r[l];c!==0&&(ms.fromBufferAttribute(h,t),o?Xi.addScaledVector(ms,c):Xi.addScaledVector(ms.sub(e),c))}e.add(Xi)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Gi.copy(n.boundingSphere),Gi.applyMatrix4(r),xn.copy(t.ray).recast(t.near),!(Gi.containsPoint(xn.origin)===!1&&(xn.intersectSphere(Gi,Wo)===null||xn.origin.distanceToSquared(Wo)>(t.far-t.near)**2))&&(Ho.copy(r).invert(),xn.copy(t.ray).applyMatrix4(Ho),!(n.boundingBox!==null&&xn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,xn)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,u=r.attributes.uv,c=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,m=f.length;p<m;p++){let g=f[p],_=o[g.materialIndex],x=Math.max(g.start,d.start),S=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=x,b=S;y<b;y+=3){let M=a.getX(y),v=a.getX(y+1),T=a.getX(y+2);i=Yi(this,_,t,n,u,c,h,M,v,T),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),m=Math.min(a.count,d.start+d.count);for(let g=p,_=m;g<_;g+=3){let x=a.getX(g),S=a.getX(g+1),y=a.getX(g+2);i=Yi(this,o,t,n,u,c,h,x,S,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,m=f.length;p<m;p++){let g=f[p],_=o[g.materialIndex],x=Math.max(g.start,d.start),S=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=x,b=S;y<b;y+=3){let M=y,v=y+1,T=y+2;i=Yi(this,_,t,n,u,c,h,M,v,T),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),m=Math.min(l.count,d.start+d.count);for(let g=p,_=m;g<_;g+=3){let x=g,S=g+1,y=g+2;i=Yi(this,o,t,n,u,c,h,x,S,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function hc(s,t,e,n,i,r,o,a){let l;if(t.side===Pr?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===yi,a),l===null)return null;qi.copy(a),qi.applyMatrix4(s.matrixWorld);let u=e.ray.origin.distanceTo(qi);return u<e.near||u>e.far?null:{distance:u,point:qi.clone(),object:s}}function Yi(s,t,e,n,i,r,o,a,l,u){s.getVertexPosition(a,Vi),s.getVertexPosition(l,Hi),s.getVertexPosition(u,Wi);let c=hc(s,t,e,n,Vi,Hi,Wi,Xo);if(c){let h=new D;an.getBarycoord(Xo,Vi,Hi,Wi,h),i&&(c.uv=an.getInterpolatedAttribute(i,a,l,u,h,new ot)),r&&(c.uv1=an.getInterpolatedAttribute(r,a,l,u,h,new ot)),o&&(c.normal=an.getInterpolatedAttribute(o,a,l,u,h,new D),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let f={a,b:l,c:u,normal:new D,materialIndex:0};an.getNormal(Vi,Hi,Wi,f.normal),c.face=f,c.barycoord=h}return c}var jn=new ke,qo=new ke,Yo=new ke,fc=new ke,$o=new Lt,$i=new D,gs=new tn,Zo=new Lt,xs=new li,ci=class extends Et{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Rs,this.bindMatrix=new Lt,this.bindMatrixInverse=new Lt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ve),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,$i),this.boundingBox.expandByPoint($i)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new tn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,$i),this.boundingSphere.expandByPoint($i)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gs.copy(this.boundingSphere),gs.applyMatrix4(i),t.ray.intersectsSphere(gs)!==!1&&(Zo.copy(i).invert(),xs.copy(t.ray).applyMatrix4(Zo),!(this.boundingBox!==null&&xs.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,xs)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ke,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Rs?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ma?this.bindMatrixInverse.copy(this.bindMatrix).invert():Yt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;qo.fromBufferAttribute(i.attributes.skinIndex,t),Yo.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(jn.copy(e),e.set(0,0,0,0)):(jn.set(e.x,e.y,e.z,1),e.set(0,0,0)),jn.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Yo.getComponent(r);if(o!==0){let a=qo.getComponent(r);$o.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(fc.copy(jn).applyMatrix4($o),o)}}return e.isVector4&&(e.w=jn.w),e.applyMatrix4(this.bindMatrixInverse)}};var fr=class extends Xe{constructor(t=null,e=1,n=1,i,r,o,a,l,u=Ps,c=Ps,h,f){super(null,o,a,l,u,c,i,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var On=class extends ae{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Nn=new Lt,Jo=new Lt,Zi=[],Ko=new Ve,dc=new Lt,Qn=new Et,ti=new tn,Bn=class extends Et{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new On(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,dc)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ve),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Nn),Ko.copy(t.boundingBox).applyMatrix4(Nn),this.boundingBox.union(Ko)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new tn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Nn),ti.copy(t.boundingSphere).applyMatrix4(Nn),this.boundingSphere.union(ti)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Qn.geometry=this.geometry,Qn.material=this.material,Qn.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ti.copy(this.boundingSphere),ti.applyMatrix4(n),t.ray.intersectsSphere(ti)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Nn),Jo.multiplyMatrices(n,Nn),Qn.matrixWorld=Jo,Qn.raycast(t,Zi);for(let o=0,a=Zi.length;o<a;o++){let l=Zi[o];l.instanceId=r,l.object=this,e.push(l)}Zi.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new On(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new fr(new Float32Array(i*this.count),i,this.count,ba,eo));let r=this.morphTexture.source.data.data,o=0;for(let u=0;u<n.length;u++)o+=n[u];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}};var Me=class extends Xe{constructor(t,e,n,i,r,o,a,l,u){super(t,e,n,i,r,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Rt=class s extends St{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],u=[],c=[],h=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new tt(u,3)),this.setAttribute("normal",new tt(c,3)),this.setAttribute("uv",new tt(h,2));function p(m,g,_,x,S,y,b,M,v,T,w){let A=y/v,E=b/T,R=y/2,I=b/2,C=M/2,L=v+1,P=T+1,N=0,U=0,V=new D;for(let B=0;B<P;B++){let F=B*E-I;for(let it=0;it<L;it++){let X=it*A-R;V[m]=X*x,V[g]=F*S,V[_]=C,u.push(V.x,V.y,V.z),V[m]=0,V[g]=0,V[_]=M>0?1:-1,c.push(V.x,V.y,V.z),h.push(it/v),h.push(1-B/T),N+=1}}for(let B=0;B<T;B++)for(let F=0;F<v;F++){let it=f+F+L*B,X=f+F+L*(B+1),_t=f+(F+1)+L*(B+1),yt=f+(F+1)+L*B;l.push(it,X,yt),l.push(X,_t,yt),U+=6}a.addGroup(d,U,w),d+=U,f+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Zt=class s extends St{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let u=this;i=Math.floor(i),r=Math.floor(r);let c=[],h=[],f=[],d=[],p=0,m=[],g=n/2,_=0;x(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(c),this.setAttribute("position",new tt(h,3)),this.setAttribute("normal",new tt(f,3)),this.setAttribute("uv",new tt(d,2));function x(){let y=new D,b=new D,M=0,v=(e-t)/n;for(let T=0;T<=r;T++){let w=[],A=T/r,E=A*(e-t)+t;for(let R=0;R<=i;R++){let I=R/i,C=I*l+a,L=Math.sin(C),P=Math.cos(C);b.x=E*L,b.y=-A*n+g,b.z=E*P,h.push(b.x,b.y,b.z),y.set(L,v,P).normalize(),f.push(y.x,y.y,y.z),d.push(I,1-A),w.push(p++)}m.push(w)}for(let T=0;T<i;T++)for(let w=0;w<r;w++){let A=m[w][T],E=m[w+1][T],R=m[w+1][T+1],I=m[w][T+1];(t>0||w!==0)&&(c.push(A,E,I),M+=3),(e>0||w!==r-1)&&(c.push(E,R,I),M+=3)}u.addGroup(_,M,0),_+=M}function S(y){let b=p,M=new ot,v=new D,T=0,w=y===!0?t:e,A=y===!0?1:-1;for(let R=1;R<=i;R++)h.push(0,g*A,0),f.push(0,A,0),d.push(.5,.5),p++;let E=p;for(let R=0;R<=i;R++){let C=R/i*l+a,L=Math.cos(C),P=Math.sin(C);v.x=w*P,v.y=g*A,v.z=w*L,h.push(v.x,v.y,v.z),f.push(0,A,0),M.x=L*.5+.5,M.y=P*.5*A+.5,d.push(M.x,M.y),p++}for(let R=0;R<i;R++){let I=b+R,C=E+R;y===!0?c.push(C,C+1,I):c.push(C+1,C,I),T+=3}u.addGroup(_,T,y===!0?1:2),_+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Se=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Yt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,u;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),u=n[i]-o,u<0)a=i+1;else if(u>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let c=n[i],f=n[i+1]-c,d=(o-c)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new ot:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,i=[],r=[],o=[],a=new D,l=new Lt;for(let d=0;d<=t;d++){let p=d/t;i[d]=this.getTangentAt(p,new D)}r[0]=new D,o[0]=new D;let u=Number.MAX_VALUE,c=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);c<=u&&(u=c,n.set(1,0,0)),h<=u&&(u=h,n.set(0,1,0)),f<=u&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Mt(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(Mt(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},zn=class extends Se{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ot){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=u-this.aY;l=f*c-d*h+this.aX,u=f*h+d*c+this.aY}return n.set(l,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},dr=class extends zn{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function io(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,u){i(o,a,u*(a-r),u*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,u,c,h){let f=(o-r)/u-(a-r)/(u+c)+(a-o)/c,d=(a-o)/c-(l-o)/(c+h)+(l-a)/h;f*=c,d*=c,i(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var jo=new D,Qo=new D,_s=new io,ys=new io,bs=new io,pr=class extends Se{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new D){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let u,c;this.closed||a>0?u=i[(a-1)%r]:(Qo.subVectors(i[0],i[1]).add(i[0]),u=Qo);let h=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?c=i[(a+2)%r]:(jo.subVectors(i[r-1],i[r-2]).add(i[r-1]),c=jo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(u.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(c),d);m<1e-4&&(m=1),p<1e-4&&(p=m),g<1e-4&&(g=m),_s.initNonuniformCatmullRom(u.x,h.x,f.x,c.x,p,m,g),ys.initNonuniformCatmullRom(u.y,h.y,f.y,c.y,p,m,g),bs.initNonuniformCatmullRom(u.z,h.z,f.z,c.z,p,m,g)}else this.curveType==="catmullrom"&&(_s.initCatmullRom(u.x,h.x,f.x,c.x,this.tension),ys.initCatmullRom(u.y,h.y,f.y,c.y,this.tension),bs.initCatmullRom(u.z,h.z,f.z,c.z,this.tension));return n.set(_s.calc(l),ys.calc(l),bs.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new D().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ta(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function pc(s,t){let e=1-s;return e*e*t}function mc(s,t){return 2*(1-s)*s*t}function gc(s,t){return s*s*t}function ri(s,t,e,n){return pc(s,t)+mc(s,e)+gc(s,n)}function xc(s,t){let e=1-s;return e*e*e*t}function _c(s,t){let e=1-s;return 3*e*e*s*t}function yc(s,t){return 3*(1-s)*s*s*t}function bc(s,t){return s*s*s*t}function si(s,t,e,n,i){return xc(s,t)+_c(s,e)+yc(s,n)+bc(s,i)}var ui=class extends Se{constructor(t=new ot,e=new ot,n=new ot,i=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ot){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(si(t,i.x,r.x,o.x,a.x),si(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},mr=class extends Se{constructor(t=new D,e=new D,n=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new D){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(si(t,i.x,r.x,o.x,a.x),si(t,i.y,r.y,o.y,a.y),si(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},hi=class extends Se{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gr=class extends Se{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fi=class extends Se{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(ri(t,i.x,r.x,o.x),ri(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xr=class extends Se{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(ri(t,i.x,r.x,o.x),ri(t,i.y,r.y,o.y),ri(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},di=class extends Se{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],u=i[o],c=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(ta(a,l.x,u.x,c.x,h.x),ta(a,l.y,u.y,c.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ot().fromArray(i))}return this}},zs=Object.freeze({__proto__:null,ArcCurve:dr,CatmullRomCurve3:pr,CubicBezierCurve:ui,CubicBezierCurve3:mr,EllipseCurve:zn,LineCurve:hi,LineCurve3:gr,QuadraticBezierCurve:fi,QuadraticBezierCurve3:xr,SplineCurve:di}),_r=class extends Se{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new zs[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),u=l===0?0:1-o/l;return a.getPointAt(u,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let u=0;u<l.length;u++){let c=l[u];n&&n.equals(c)||(e.push(c),n=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new zs[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},pi=class extends _r{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new hi(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new fi(this.currentPoint.clone(),new ot(t,e),new ot(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new ui(this.currentPoint.clone(),new ot(t,e),new ot(n,i),new ot(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new di(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){let u=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+u,e+c,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){let u=new zn(t,e,n,i,r,o,a,l);if(this.curves.length>0){let h=u.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(u);let c=u.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Te=class extends pi{constructor(t){super(t),this.uuid=Vn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new pi().fromJSON(i))}return this}};function vc(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Aa(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,u;if(n&&(r=Ac(s,t,r,e)),s.length>80*e){a=s[0],l=s[1];let c=a,h=l;for(let f=e;f<i;f+=e){let d=s[f],p=s[f+1];d<a&&(a=d),p<l&&(l=p),d>c&&(c=d),p>h&&(h=p)}u=Math.max(c-a,h-l),u=u!==0?32767/u:0}return mi(r,o,e,a,l,u,0),o}function Aa(s,t,e,n,i){let r;if(i===Oc(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=ea(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=ea(o/n|0,s[o],s[o+1],r);return r&&kn(r,r.next)&&(xi(r),r=r.next),r}function bn(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(kn(e,e.next)||Xt(e.prev,e,e.next)===0)){if(xi(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function mi(s,t,e,n,i,r,o){if(!s)return;!o&&r&&Ic(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,u=s.next;if(r?Sc(s,n,i,r):Mc(s)){t.push(l.i,s.i,u.i),xi(s),s=u.next,a=u.next;continue}if(s=u,s===a){o?o===1?(s=Tc(bn(s),t),mi(s,t,e,n,i,r,2)):o===2&&wc(s,t,e,n,i,r):mi(bn(s),t,e,n,i,r,1);break}}}function Mc(s){let t=s.prev,e=s,n=s.next;if(Xt(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,u=n.y,c=Math.min(i,r,o),h=Math.min(a,l,u),f=Math.max(i,r,o),d=Math.max(a,l,u),p=n.next;for(;p!==t;){if(p.x>=c&&p.x<=f&&p.y>=h&&p.y<=d&&ii(i,a,r,l,o,u,p.x,p.y)&&Xt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Sc(s,t,e,n){let i=s.prev,r=s,o=s.next;if(Xt(i,r,o)>=0)return!1;let a=i.x,l=r.x,u=o.x,c=i.y,h=r.y,f=o.y,d=Math.min(a,l,u),p=Math.min(c,h,f),m=Math.max(a,l,u),g=Math.max(c,h,f),_=ks(d,p,t,e,n),x=ks(m,g,t,e,n),S=s.prevZ,y=s.nextZ;for(;S&&S.z>=_&&y&&y.z<=x;){if(S.x>=d&&S.x<=m&&S.y>=p&&S.y<=g&&S!==i&&S!==o&&ii(a,c,l,h,u,f,S.x,S.y)&&Xt(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=d&&y.x<=m&&y.y>=p&&y.y<=g&&y!==i&&y!==o&&ii(a,c,l,h,u,f,y.x,y.y)&&Xt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=_;){if(S.x>=d&&S.x<=m&&S.y>=p&&S.y<=g&&S!==i&&S!==o&&ii(a,c,l,h,u,f,S.x,S.y)&&Xt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=x;){if(y.x>=d&&y.x<=m&&y.y>=p&&y.y<=g&&y!==i&&y!==o&&ii(a,c,l,h,u,f,y.x,y.y)&&Xt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Tc(s,t){let e=s;do{let n=e.prev,i=e.next.next;!kn(n,i)&&Ra(n,e,e.next,i)&&gi(n,i)&&gi(i,n)&&(t.push(n.i,e.i,i.i),xi(e),xi(e.next),e=s=i),e=e.next}while(e!==s);return bn(e)}function wc(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Nc(o,a)){let l=Ca(o,a);o=bn(o,o.next),l=bn(l,l.next),mi(o,t,e,n,i,r,0),mi(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Ac(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,u=Aa(s,a,l,n,!1);u===u.next&&(u.steiner=!0),i.push(Dc(u))}i.sort(Ec);for(let r=0;r<i.length;r++)e=Rc(i[r],e);return e}function Ec(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Rc(s,t){let e=Cc(s,t);if(!e)return t;let n=Ca(e,s);return bn(n,n.next),bn(e,e.next)}function Cc(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(kn(s,e))return e;do{if(kn(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let h=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,u=o.y,c=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Ea(i<u?n:r,i,l,u,i<u?r:n,i,e.x,e.y)){let h=Math.abs(i-e.y)/(n-e.x);gi(e,s)&&(h<c||h===c&&(e.x>o.x||e.x===o.x&&Pc(o,e)))&&(o=e,c=h)}e=e.next}while(e!==a);return o}function Pc(s,t){return Xt(s.prev,s,t.prev)<0&&Xt(t.next,s,s.next)<0}function Ic(s,t,e,n){let i=s;do i.z===0&&(i.z=ks(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Lc(i)}function Lc(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let u=0;u<e&&(a++,o=o.nextZ,!!o);u++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function ks(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Dc(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Ea(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function ii(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&Ea(s,t,e,n,i,r,o,a)}function Nc(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Uc(s,t)&&(gi(s,t)&&gi(t,s)&&Fc(s,t)&&(Xt(s.prev,s,t.prev)||Xt(s,t.prev,t))||kn(s,t)&&Xt(s.prev,s,s.next)>0&&Xt(t.prev,t,t.next)>0)}function Xt(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function kn(s,t){return s.x===t.x&&s.y===t.y}function Ra(s,t,e,n){let i=Ki(Xt(s,t,e)),r=Ki(Xt(s,t,n)),o=Ki(Xt(e,n,s)),a=Ki(Xt(e,n,t));return!!(i!==r&&o!==a||i===0&&Ji(s,e,t)||r===0&&Ji(s,n,t)||o===0&&Ji(e,s,n)||a===0&&Ji(e,t,n))}function Ji(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Ki(s){return s>0?1:s<0?-1:0}function Uc(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Ra(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function gi(s,t){return Xt(s.prev,s,s.next)<0?Xt(s,t,s.next)>=0&&Xt(s,s.prev,t)>=0:Xt(s,t,s.prev)<0||Xt(s,s.next,t)<0}function Fc(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Ca(s,t){let e=Gs(s.i,s.x,s.y),n=Gs(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ea(s,t,e,n){let i=Gs(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function xi(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Gs(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Oc(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Vs=class{static triangulate(t,e,n=2){return vc(t,e,n)}},_n=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];na(t),ia(n,t);let o=t.length;e.forEach(na);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,ia(n,e[l]);let a=Vs.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function na(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function ia(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var De=class s extends St{constructor(t=new Te([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){let u=t[a];o(u)}this.setAttribute("position",new tt(i,3)),this.setAttribute("uv",new tt(r,2)),this.computeVertexNormals();function o(a){let l=[],u=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:Bc,S,y=!1,b,M,v,T;if(_){S=_.getSpacedPoints(c),y=!0,f=!1;let j=_.isCatmullRomCurve3?_.closed:!1;b=_.computeFrenetFrames(c,j),M=new D,v=new D,T=new D}f||(g=0,d=0,p=0,m=0);let w=a.extractPoints(u),A=w.shape,E=w.holes;if(!_n.isClockWise(A)){A=A.reverse();for(let j=0,Z=E.length;j<Z;j++){let st=E[j];_n.isClockWise(st)&&(E[j]=st.reverse())}}function I(j){let st=10000000000000001e-36,z=j[0];for(let G=1;G<=j.length;G++){let k=G%j.length,O=j[k],H=O.x-z.x,q=O.y-z.y,Y=H*H+q*q,J=Math.max(Math.abs(O.x),Math.abs(O.y),Math.abs(z.x),Math.abs(z.y)),K=st*J*J;if(Y<=K){j.splice(k,1),G--;continue}z=O}}I(A),E.forEach(I);let C=E.length,L=A;for(let j=0;j<C;j++){let Z=E[j];A=A.concat(Z)}function P(j,Z,st){return Z||Vt("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(Z,st)}let N=A.length;function U(j,Z,st){let z,G,k,O=j.x-Z.x,H=j.y-Z.y,q=st.x-j.x,Y=st.y-j.y,J=O*O+H*H,K=O*Y-H*q;if(Math.abs(K)>Number.EPSILON){let $=Math.sqrt(J),nt=Math.sqrt(q*q+Y*Y),et=Z.x-H/$,ft=Z.y+O/$,at=st.x-Y/nt,gt=st.y+q/nt,mt=((at-et)*Y-(gt-ft)*q)/(O*Y-H*q);z=et+O*mt-j.x,G=ft+H*mt-j.y;let At=z*z+G*G;if(At<=2)return new ot(z,G);k=Math.sqrt(At/2)}else{let $=!1;O>Number.EPSILON?q>Number.EPSILON&&($=!0):O<-Number.EPSILON?q<-Number.EPSILON&&($=!0):Math.sign(H)===Math.sign(Y)&&($=!0),$?(z=-H,G=O,k=Math.sqrt(J)):(z=O,G=H,k=Math.sqrt(J/2))}return new ot(z/k,G/k)}let V=[];for(let j=0,Z=L.length,st=Z-1,z=j+1;j<Z;j++,st++,z++)st===Z&&(st=0),z===Z&&(z=0),V[j]=U(L[j],L[st],L[z]);let B=[],F,it=V.concat();for(let j=0,Z=C;j<Z;j++){let st=E[j];F=[];for(let z=0,G=st.length,k=G-1,O=z+1;z<G;z++,k++,O++)k===G&&(k=0),O===G&&(O=0),F[z]=U(st[z],st[k],st[O]);B.push(F),it=it.concat(F)}let X;if(g===0)X=_n.triangulateShape(L,E);else{let j=[],Z=[];for(let st=0;st<g;st++){let z=st/g,G=d*Math.cos(z*Math.PI/2),k=p*Math.sin(z*Math.PI/2)+m;for(let O=0,H=L.length;O<H;O++){let q=P(L[O],V[O],k);jt(q.x,q.y,-G),z===0&&j.push(q)}for(let O=0,H=C;O<H;O++){let q=E[O];F=B[O];let Y=[];for(let J=0,K=q.length;J<K;J++){let $=P(q[J],F[J],k);jt($.x,$.y,-G),z===0&&Y.push($)}z===0&&Z.push(Y)}}X=_n.triangulateShape(j,Z)}let _t=X.length,yt=p+m;for(let j=0;j<N;j++){let Z=f?P(A[j],it[j],yt):A[j];y?(v.copy(b.normals[0]).multiplyScalar(Z.x),M.copy(b.binormals[0]).multiplyScalar(Z.y),T.copy(S[0]).add(v).add(M),jt(T.x,T.y,T.z)):jt(Z.x,Z.y,0)}for(let j=1;j<=c;j++)for(let Z=0;Z<N;Z++){let st=f?P(A[Z],it[Z],yt):A[Z];y?(v.copy(b.normals[j]).multiplyScalar(st.x),M.copy(b.binormals[j]).multiplyScalar(st.y),T.copy(S[j]).add(v).add(M),jt(T.x,T.y,T.z)):jt(st.x,st.y,h/c*j)}for(let j=g-1;j>=0;j--){let Z=j/g,st=d*Math.cos(Z*Math.PI/2),z=p*Math.sin(Z*Math.PI/2)+m;for(let G=0,k=L.length;G<k;G++){let O=P(L[G],V[G],z);jt(O.x,O.y,h+st)}for(let G=0,k=E.length;G<k;G++){let O=E[G];F=B[G];for(let H=0,q=O.length;H<q;H++){let Y=P(O[H],F[H],z);y?jt(Y.x,Y.y+S[c-1].y,S[c-1].x+st):jt(Y.x,Y.y,h+st)}}}zt(),We();function zt(){let j=i.length/3;if(f){let Z=0,st=N*Z;for(let z=0;z<_t;z++){let G=X[z];oe(G[2]+st,G[1]+st,G[0]+st)}Z=c+g*2,st=N*Z;for(let z=0;z<_t;z++){let G=X[z];oe(G[0]+st,G[1]+st,G[2]+st)}}else{for(let Z=0;Z<_t;Z++){let st=X[Z];oe(st[2],st[1],st[0])}for(let Z=0;Z<_t;Z++){let st=X[Z];oe(st[0]+N*c,st[1]+N*c,st[2]+N*c)}}n.addGroup(j,i.length/3-j,0)}function We(){let j=i.length/3,Z=0;Ft(L,Z),Z+=L.length;for(let st=0,z=E.length;st<z;st++){let G=E[st];Ft(G,Z),Z+=G.length}n.addGroup(j,i.length/3-j,1)}function Ft(j,Z){let st=j.length;for(;--st>=0;){let z=st,G=st-1;G<0&&(G=j.length-1);for(let k=0,O=c+g*2;k<O;k++){let H=N*k,q=N*(k+1),Y=Z+z+H,J=Z+G+H,K=Z+G+q,$=Z+z+q;Ct(Y,J,K,$)}}}function jt(j,Z,st){l.push(j),l.push(Z),l.push(st)}function oe(j,Z,st){Qt(j),Qt(Z),Qt(st);let z=i.length/3,G=x.generateTopUV(n,i,z-3,z-2,z-1);ye(G[0]),ye(G[1]),ye(G[2])}function Ct(j,Z,st,z){Qt(j),Qt(Z),Qt(z),Qt(Z),Qt(st),Qt(z);let G=i.length/3,k=x.generateSideWallUV(n,i,G-6,G-3,G-2,G-1);ye(k[0]),ye(k[1]),ye(k[3]),ye(k[1]),ye(k[2]),ye(k[3])}function Qt(j){i.push(l[j*3+0]),i.push(l[j*3+1]),i.push(l[j*3+2])}function ye(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return zc(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new zs[i.type]().fromJSON(i)),new s(n,t.options)}},Bc={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],u=t[i*3],c=t[i*3+1];return[new ot(r,o),new ot(a,l),new ot(u,c)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],u=t[n*3],c=t[n*3+1],h=t[n*3+2],f=t[i*3],d=t[i*3+1],p=t[i*3+2],m=t[r*3],g=t[r*3+1],_=t[r*3+2];return Math.abs(a-c)<Math.abs(o-u)?[new ot(o,1-l),new ot(u,1-h),new ot(f,1-p),new ot(m,1-_)]:[new ot(a,1-l),new ot(c,1-h),new ot(d,1-p),new ot(g,1-_)]}};function zc(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var we=class s extends St{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),u=a+1,c=l+1,h=t/a,f=e/l,d=[],p=[],m=[],g=[];for(let _=0;_<c;_++){let x=_*f-o;for(let S=0;S<u;S++){let y=S*h-r;p.push(y,-x,0),m.push(0,0,1),g.push(S/a),g.push(1-_/l)}}for(let _=0;_<l;_++)for(let x=0;x<a;x++){let S=x+u*_,y=x+u*(_+1),b=x+1+u*(_+1),M=x+1+u*_;d.push(S,y,M),d.push(y,b,M)}this.setIndex(d),this.setAttribute("position",new tt(p,3)),this.setAttribute("normal",new tt(m,3)),this.setAttribute("uv",new tt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};function Pa(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(ra(i))i.isRenderTargetTexture?(Yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(ra(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function me(s){let t={};for(let e=0;e<s.length;e++){let n=Pa(s[e]);for(let i in n)t[i]=n[i]}return t}function ra(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}var Jt=class extends ai{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=va,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ge,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Un(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function ji(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var cn=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},yr=class extends cn{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ls,endingEnd:Ls}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ds:r=t,a=2*e-n;break;case Ns:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ds:o=t,l=2*n-e;break;case Ns:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let u=(n-e)*.5,c=this.valueSize;this._weightPrev=u/(e-a),this._weightNext=u/(l-n),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,u=l-a,c=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),m=p*p,g=m*p,_=-f*g+2*f*m-f*p,x=(1+f)*g+(-1.5-2*f)*m+(-.5+f)*p+1,S=(-1-d)*g+(1.5+d)*m+.5*p,y=d*g-d*m;for(let b=0;b!==a;++b)r[b]=_*o[c+b]+x*o[u+b]+S*o[l+b]+y*o[h+b];return r}},br=class extends cn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,u=l-a,c=(n-e)/(i-e),h=1-c;for(let f=0;f!==a;++f)r[f]=o[u+f]*h+o[l+f]*c;return r}},vr=class extends cn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Mr=class extends cn{interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,u=l-a,c=this.inTangents,h=this.outTangents;if(!c||!h){let p=(n-e)/(i-e),m=1-p;for(let g=0;g!==a;++g)r[g]=o[u+g]*m+o[l+g]*p;return r}let f=a*2,d=t-1;for(let p=0;p!==a;++p){let m=o[u+p],g=o[l+p],_=d*f+p*2,x=h[_],S=h[_+1],y=t*f+p*2,b=c[y],M=c[y+1],v=Gc(n,e,x,b,i);r[p]=Ia(v,m,S,M,g)}return r}};function Ia(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function kc(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function Gc(s,t,e,n,i){let r=(s-t)/(i-t);for(let o=0;o<8;o++){let a=Ia(r,t,e,n,i)-s;if(Math.abs(a)<1e-10)break;let l=kc(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Ae=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Un(e,this.TimeBufferType),this.values=Un(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Un(t.times,Array),values:Un(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),ji(t.settings)&&(n.settings={inTangents:Un(t.settings.inTangents,Array),outTangents:Un(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new vr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new br(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new yr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Mr(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case oi:e=this.InterpolantFactoryMethodDiscrete;break;case rr:e=this.InterpolantFactoryMethodLinear;break;case Qi:e=this.InterpolantFactoryMethodSmooth;break;case Is:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Yt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oi;case this.InterpolantFactoryMethodLinear:return rr;case this.InterpolantFactoryMethodSmooth:return Qi;case this.InterpolantFactoryMethodBezier:return Is}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;ji(this.settings)&&(sa(this.settings.inTangents,t),sa(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;ji(this.settings)&&(oa(this.settings.inTangents,t),oa(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Vt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Vt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Vt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Vt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&Wl(i))for(let a=0,l=i.length;a!==l;++a){let u=i[a];if(isNaN(u)){Vt("KeyframeTrack: Value is not a valid number.",this,a,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Qi,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,u=t[a],c=t[a+1];if(u!==c&&(a!==1||u!==t[0]))if(i)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let p=0;p!==n;++p){let m=e[h+p];if(m!==e[f+p]||m!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[h+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,u=0;u!==n;++u)e[l+u]=e[a+u];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,ji(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function sa(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function oa(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Ae.prototype.ValueTypeName="";Ae.prototype.TimeBufferType=Float32Array;Ae.prototype.ValueBufferType=Float32Array;Ae.prototype.DefaultInterpolation=rr;var un=class extends Ae{constructor(t,e,n){super(t,e,n)}};un.prototype.ValueTypeName="bool";un.prototype.ValueBufferType=Array;un.prototype.DefaultInterpolation=oi;un.prototype.InterpolantFactoryMethodLinear=void 0;un.prototype.InterpolantFactoryMethodSmooth=void 0;var Sr=class extends Ae{constructor(t,e,n,i){super(t,e,n,i)}};Sr.prototype.ValueTypeName="color";var Tr=class extends Ae{constructor(t,e,n,i){super(t,e,n,i)}};Tr.prototype.ValueTypeName="number";var wr=class extends cn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),u=t*a;for(let c=u+a;u!==c;u+=4)re.slerpFlat(r,0,o,u-a,o,u,l);return r}},_i=class extends Ae{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new wr(this.times,this.values,this.getValueSize(),t)}};_i.prototype.ValueTypeName="quaternion";_i.prototype.InterpolantFactoryMethodSmooth=void 0;var hn=class extends Ae{constructor(t,e,n){super(t,e,n)}};hn.prototype.ValueTypeName="string";hn.prototype.ValueBufferType=Array;hn.prototype.DefaultInterpolation=oi;hn.prototype.InterpolantFactoryMethodLinear=void 0;hn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ar=class extends Ae{constructor(t,e,n,i){super(t,e,n,i)}};Ar.prototype.ValueTypeName="vector";var Er=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){a++,r===!1&&i.onStart!==void 0&&i.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,i.onProgress!==void 0&&i.onProgress(c,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,h){return u.push(c,h),this},this.removeHandler=function(c){let h=u.indexOf(c);return h!==-1&&u.splice(h,2),this},this.getHandler=function(c){for(let h=0,f=u.length;h<f;h+=2){let d=u[h],p=u[h+1];if(d.global&&(d.lastIndex=0),d.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},La=new Er,Rr=class{constructor(t){this.manager=t!==void 0?t:La,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Rr.DEFAULT_MATERIAL_NAME="__DEFAULT";var ro="\\[\\]\\.:\\/",Vc=new RegExp("["+ro+"]","g"),so="[^"+ro+"]",Hc="[^"+ro.replace("\\.","")+"]",Wc=/((?:WC+[\/:])*)/.source.replace("WC",so),Xc=/(WCOD+)?/.source.replace("WCOD",Hc),qc=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",so),Yc=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",so),$c=new RegExp("^"+Wc+Xc+qc+Yc+"$"),Zc=["material","materials","bones","map"],Hs=class{constructor(t,e,n){let i=n||kt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},kt=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Vc,"")}static parseTrackName(t){let e=$c.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Zc.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Yt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Vt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Vt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===u){u=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Vt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Vt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){Vt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let o=t[i];if(o===void 0){let u=e.nodeName;Vt("PropertyBinding: Trying to update property for track: "+u+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};kt.Composite=Hs;kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kt.prototype.GetterByBindingType=[kt.prototype._getValue_direct,kt.prototype._getValue_array,kt.prototype._getValue_arrayElement,kt.prototype._getValue_toArray];kt.prototype.SetterByBindingTypeAndVersioning=[[kt.prototype._setValue_direct,kt.prototype._setValue_direct_setNeedsUpdate,kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_array,kt.prototype._setValue_array_setNeedsUpdate,kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_arrayElement,kt.prototype._setValue_arrayElement_setNeedsUpdate,kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_fromArray,kt.prototype._setValue_fromArray_setNeedsUpdate,kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Sd=new Float32Array(1);var uo=class uo{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};uo.prototype.isMatrix2=!0;var Ws=uo;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");var iu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ru=`#ifdef USE_ALPHAHASH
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
#endif`,su=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ou=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,au=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cu=`#ifdef USE_AOMAP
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
#endif`,uu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hu=`#ifdef USE_BATCHING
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
#endif`,fu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,du=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gu=`#ifdef USE_IRIDESCENCE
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
#endif`,xu=`#ifdef USE_BUMPMAP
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
#endif`,_u=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Su=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Tu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,wu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Au=`#define PI 3.141592653589793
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
} // validated`,Eu=`vec3 transformedNormal = objectNormal;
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
#endif`,Ru=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Iu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Du=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nu=`#ifdef USE_ENVMAP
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
#endif`,Uu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Fu=`#ifdef USE_ENVMAP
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
#endif`,Ou=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bu=`#ifdef USE_ENVMAP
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
#endif`,zu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ku=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hu=`#ifdef USE_GRADIENTMAP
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
}`,Wu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yu=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,$u=`#ifdef USE_ENVMAP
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
#endif`,Zu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ju=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ku=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ju=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qu=`PhysicalMaterial material;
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
#endif`,th=`uniform sampler2D dfgLUT;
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
}`,eh=`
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
#endif`,nh=`#if defined( RE_IndirectDiffuse )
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
#endif`,ih=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rh=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,sh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,oh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ah=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ch=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,uh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fh=`#if defined( USE_POINTS_UV )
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
#endif`,dh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ph=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gh=`#if defined( USE_MORPHCOLORS )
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
#endif`,xh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_h=`#ifdef USE_MORPHTARGETS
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
#endif`,yh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vh=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Th=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,wh=`#ifdef USE_NORMALMAP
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
#endif`,Ah=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Eh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ch=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ph=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ih=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nh=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Uh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Oh=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kh=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gh=`float getShadowMask() {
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
}`,Vh=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hh=`#ifdef USE_SKINNING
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
#endif`,Wh=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xh=`#ifdef USE_SKINNING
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
#endif`,qh=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yh=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$h=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zh=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jh=`#ifdef USE_TRANSMISSION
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
#endif`,Kh=`#ifdef USE_TRANSMISSION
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
#endif`,jh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ef=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,nf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rf=`uniform sampler2D t2D;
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
}`,sf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,of=`uniform float backgroundBlurriness;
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
}`,af=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cf=`#include <common>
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
}`,uf=`#if DEPTH_PACKING == 3200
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
}`,hf=`#define DISTANCE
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
}`,ff=`#define DISTANCE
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
}`,df=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mf=`uniform float scale;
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
}`,gf=`uniform vec3 diffuse;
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
}`,xf=`#include <common>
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
}`,_f=`uniform vec3 diffuse;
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
}`,yf=`#define LAMBERT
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
}`,bf=`#define LAMBERT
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
}`,vf=`#define MATCAP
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
}`,Mf=`#define MATCAP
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
}`,Sf=`#define NORMAL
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
}`,Tf=`#define NORMAL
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
}`,wf=`#define PHONG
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
}`,Af=`#define PHONG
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
}`,Ef=`#define STANDARD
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
}`,Rf=`#define STANDARD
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
}`,Cf=`#define TOON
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
}`,Pf=`#define TOON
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
}`,If=`uniform float size;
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
}`,Lf=`uniform vec3 diffuse;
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
}`,Df=`#include <common>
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
}`,Nf=`uniform vec3 color;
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
}`,Uf=`uniform float rotation;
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
}`,Ff=`uniform vec3 diffuse;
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
}`,Tt={alphahash_fragment:iu,alphahash_pars_fragment:ru,alphamap_fragment:su,alphamap_pars_fragment:ou,alphatest_fragment:au,alphatest_pars_fragment:lu,aomap_fragment:cu,aomap_pars_fragment:uu,batching_pars_vertex:hu,batching_vertex:fu,begin_vertex:du,beginnormal_vertex:pu,bsdfs:mu,iridescence_fragment:gu,bumpmap_pars_fragment:xu,clipping_planes_fragment:_u,clipping_planes_pars_fragment:yu,clipping_planes_pars_vertex:bu,clipping_planes_vertex:vu,color_fragment:Mu,color_pars_fragment:Su,color_pars_vertex:Tu,color_vertex:wu,common:Au,defaultnormal_vertex:Eu,displacementmap_pars_vertex:Ru,displacementmap_vertex:Cu,emissivemap_fragment:Pu,emissivemap_pars_fragment:Iu,colorspace_fragment:Lu,colorspace_pars_fragment:Du,envmap_fragment:Nu,envmap_common_pars_fragment:Uu,envmap_pars_fragment:Fu,envmap_pars_vertex:Ou,envmap_physical_pars_fragment:$u,envmap_vertex:Bu,fog_vertex:zu,fog_pars_vertex:ku,fog_fragment:Gu,fog_pars_fragment:Vu,gradientmap_pars_fragment:Hu,lightmap_pars_fragment:Wu,lights_lambert_fragment:Xu,lights_lambert_pars_fragment:qu,lights_pars_begin:Yu,lights_toon_fragment:Zu,lights_toon_pars_fragment:Ju,lights_phong_fragment:Ku,lights_phong_pars_fragment:ju,lights_physical_fragment:Qu,lights_physical_pars_fragment:th,lights_fragment_begin:eh,lights_fragment_maps:nh,lights_fragment_end:ih,lightprobes_pars_fragment:rh,logdepthbuf_fragment:sh,logdepthbuf_pars_fragment:oh,logdepthbuf_pars_vertex:ah,logdepthbuf_vertex:lh,map_fragment:ch,map_pars_fragment:uh,map_particle_fragment:hh,map_particle_pars_fragment:fh,metalnessmap_fragment:dh,metalnessmap_pars_fragment:ph,morphinstance_vertex:mh,morphcolor_vertex:gh,morphnormal_vertex:xh,morphtarget_pars_vertex:_h,morphtarget_vertex:yh,normal_fragment_begin:bh,normal_fragment_maps:vh,normal_pars_fragment:Mh,normal_pars_vertex:Sh,normal_vertex:Th,normalmap_pars_fragment:wh,clearcoat_normal_fragment_begin:Ah,clearcoat_normal_fragment_maps:Eh,clearcoat_pars_fragment:Rh,iridescence_pars_fragment:Ch,opaque_fragment:Ph,packing:Ih,premultiplied_alpha_fragment:Lh,project_vertex:Dh,dithering_fragment:Nh,dithering_pars_fragment:Uh,roughnessmap_fragment:Fh,roughnessmap_pars_fragment:Oh,shadowmap_pars_fragment:Bh,shadowmap_pars_vertex:zh,shadowmap_vertex:kh,shadowmask_pars_fragment:Gh,skinbase_vertex:Vh,skinning_pars_vertex:Hh,skinning_vertex:Wh,skinnormal_vertex:Xh,specularmap_fragment:qh,specularmap_pars_fragment:Yh,tonemapping_fragment:$h,tonemapping_pars_fragment:Zh,transmission_fragment:Jh,transmission_pars_fragment:Kh,uv_pars_fragment:jh,uv_pars_vertex:Qh,uv_vertex:tf,worldpos_vertex:ef,background_vert:nf,background_frag:rf,backgroundCube_vert:sf,backgroundCube_frag:of,cube_vert:af,cube_frag:lf,depth_vert:cf,depth_frag:uf,distance_vert:hf,distance_frag:ff,equirect_vert:df,equirect_frag:pf,linedashed_vert:mf,linedashed_frag:gf,meshbasic_vert:xf,meshbasic_frag:_f,meshlambert_vert:yf,meshlambert_frag:bf,meshmatcap_vert:vf,meshmatcap_frag:Mf,meshnormal_vert:Sf,meshnormal_frag:Tf,meshphong_vert:wf,meshphong_frag:Af,meshphysical_vert:Ef,meshphysical_frag:Rf,meshtoon_vert:Cf,meshtoon_frag:Pf,points_vert:If,points_frag:Lf,shadow_vert:Df,shadow_frag:Nf,sprite_vert:Uf,sprite_frag:Ff},rt={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new bt}},envmap:{envMap:{value:null},envMapRotation:{value:new bt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new bt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0},uvTransform:{value:new bt}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}}},Da={basic:{uniforms:me([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:me([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new xt(0)},envMapIntensity:{value:1}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:me([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:me([rt.common,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.roughnessmap,rt.metalnessmap,rt.fog,rt.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:me([rt.common,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.gradientmap,rt.fog,rt.lights,{emissive:{value:new xt(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:me([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:me([rt.points,rt.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:me([rt.common,rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:me([rt.common,rt.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:me([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:me([rt.sprite,rt.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new bt}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distance:{uniforms:me([rt.common,rt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distance_vert,fragmentShader:Tt.distance_frag},shadow:{uniforms:me([rt.lights,rt.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};Da.physical={uniforms:me([Da.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new bt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new bt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new bt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new bt},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new bt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new bt},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new bt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new bt}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};var Of=new bt;Of.set(-1,0,0,0,1,0,0,0,1);var t_={[Ys]:"LINEAR_TONE_MAPPING",[$s]:"REINHARD_TONE_MAPPING",[Zs]:"CINEON_TONE_MAPPING",[Js]:"ACES_FILMIC_TONE_MAPPING",[js]:"AGX_TONE_MAPPING",[Qs]:"NEUTRAL_TONE_MAPPING",[Ks]:"CUSTOM_TONE_MAPPING"};var e_=new Float32Array(16),n_=new Float32Array(9),i_=new Float32Array(4);var r_={[Ys]:"Linear",[$s]:"Reinhard",[Zs]:"Cineon",[Js]:"ACESFilmic",[js]:"AgX",[Qs]:"Neutral",[Ks]:"Custom"};var s_={[aa]:"SHADOWMAP_TYPE_PCF",[la]:"SHADOWMAP_TYPE_VSM"};var o_={[ga]:"ENVMAP_MODE_REFRACTION"};var a_={[qs]:"ENVMAP_BLENDING_MULTIPLY",[da]:"ENVMAP_BLENDING_MIX",[pa]:"ENVMAP_BLENDING_ADD"};var Bf=new bt;Bf.set(-1,0,0,0,1,0,0,0,1);var l_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);function fn(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new St;l.morphTargetsRelative=a;let u=0;for(let c=0;c<s.length;++c){let h=s[c],f=0,d=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,p,c),u+=p}}if(e){let c=0,h=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let p=0;p<d.count;++p)h.push(d.getX(p)+c);c+=s[f].attributes.position.count}l.setIndex(h)}for(let c in r){let h=Na(r[c]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,h)}for(let c in o){let h=o[c][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let f=0;f<h;++f){let d=[];for(let m=0;m<o[c].length;++m)d.push(o[c][m][f]);let p=Na(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(p)}}}return l}function Na(s){let t,e,n,i=-1,r=0;for(let u=0;u<s.length;++u){let c=s[u];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=c.gpuType),i!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}let o=new t(r),a=new ae(o,e,n),l=0;for(let u=0;u<s.length;++u){let c=s[u];if(c.isInterleavedBufferAttribute){let h=l/e;for(let f=0,d=c.count;f<d;f++)for(let p=0;p<e;p++){let m=c.getComponent(f,p);a.setComponent(f+h,p,m)}}else o.set(c.array,l);l+=c.count*e}return i!==void 0&&(a.gpuType=i),a}var zf="summer";function Ga(s){zf=s}var dn=new Map,kf=["asphalt_02","ballast","ballast_light","concrete_floor","concrete_floor_worn_001","concrete_moss","corrugated_iron","forest_floor","rusty_metal_04"],Gf=["asphalt_02_nor","concrete_floor_nor","corrugated_iron_nor"];async function Va(s,t=!1){for(let e of kf)dn.has(e)||dn.set(e,await s(e));if(t)for(let e of Gf)dn.has(e)||dn.set(e,await s(e))}function Vf(s){let t=dn.get(s);if(!t)throw Error("surface not loaded: "+s);return t}var Ua=new Map;function ut(s,t={}){let e=JSON.stringify([new xt(s).getHex(),t]),n=Ua.get(e);return n||(n=new Jt({color:s,roughness:t.rough??.8,metalness:t.metal??0,map:t.map?Vf(t.map):null,side:t.side??yi}),t.map&&dn.has(t.map+"_nor")&&(n.normalMap=dn.get(t.map+"_nor")),t.emissive!==void 0&&(n.emissive=new xt(t.emissive),n.emissiveIntensity=t.glow??1),t.opacity!==void 0&&t.opacity<1&&(n.transparent=!0,n.opacity=t.opacity,n.depthWrite=!1),t.lamp&&(n.userData.lamp=!0),t.indoor&&(n.userData.indoor=!0),t.organic&&(n.userData.organic=!0),t.finish&&(n.userData.finish=t.finish),Ua.set(e,n)),n}var Lr='"Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans CJK JP","Noto Sans JP","Yu Gothic",sans-serif';function ee(s,t,e,n={}){let i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d"),s,t);let r=new Me(i);r.colorSpace=Bt,n.repeat&&(r.wrapS=r.wrapT=pe);let o=new Jt({map:r,roughness:n.rough??.7});return n.glow&&(o.emissive=new xt(16777215),o.emissiveMap=r,o.emissiveIntensity=n.glow),n.lamp&&(o.userData.lamp=!0),n.indoor&&(o.userData.indoor=!0),n.clean&&(o.userData.clean=!0),n.metal&&(o.metalness=n.metal),o}function Kt(s,t,e,n){let i=Gt(n.seed??97);for(let r=0;r<(n.stains??0)*18;r++){let o=i()*t,a=i()*e,l=6+i()*t*.18,u=4+i()*e*.12,c=s.createRadialGradient(o,a,0,o,a,Math.max(l,u)),h=.04+i()*.08;c.addColorStop(0,`rgba(40,34,28,${h})`),c.addColorStop(1,"rgba(40,34,28,0)"),s.fillStyle=c,s.beginPath(),s.ellipse(o,a,l,u,i()*3,0,7),s.fill()}for(let r=0;r<(n.streaks??0)*30;r++){let o=i()*t,a=e*(.2+i()*.8),l=1+i()*3,u=s.createLinearGradient(0,0,0,a);u.addColorStop(0,`rgba(30,28,24,${.1+i()*.14})`),u.addColorStop(1,"rgba(30,28,24,0)"),s.fillStyle=u,s.fillRect(o,0,l,a)}s.lineCap="round";for(let r=0;r<(n.cracks??0)*8;r++){let o=i()*t,a=i()*e,l=i()*6.28;s.strokeStyle=`rgba(25,22,20,${.25+i()*.25})`,s.lineWidth=.6+i()*.8,s.beginPath(),s.moveTo(o,a);for(let u=0;u<6+i()*14;u++)l+=(i()-.5)*1.2,o+=Math.cos(l)*(3+i()*6),a+=Math.sin(l)*(3+i()*6),s.lineTo(o,a);s.stroke()}for(let r=0;r<(n.gum??0)*60;r++){let o=i()*t,a=i()*e,l=1+i()*2.2;s.fillStyle=i()<.7?`rgba(40,38,36,${.35+i()*.3})`:`rgba(210,205,195,${.3+i()*.3})`,s.beginPath(),s.ellipse(o,a,l,l*(.7+i()*.3),i()*3,0,7),s.fill()}for(let r=0;r<(n.rust??0)*24;r++){let o=i()*t,a=i()*e,l=1+i()*4;if(s.fillStyle=`rgba(${120+i()*40|0},${60+i()*20|0},${30+i()*15|0},${.25+i()*.35})`,s.beginPath(),s.ellipse(o,a,l,l*.7,i()*3,0,7),s.fill(),i()<.5){let u=s.createLinearGradient(0,a,0,a+12+i()*30);u.addColorStop(0,"rgba(120,60,30,.25)"),u.addColorStop(1,"rgba(120,60,30,0)"),s.fillStyle=u,s.fillRect(o-1,a,2,40)}}if(n.moss){let r=s.createLinearGradient(0,e*.7,0,e);r.addColorStop(0,"rgba(60,80,40,0)"),r.addColorStop(1,`rgba(60,80,40,${.25*n.moss})`),s.fillStyle=r,s.fillRect(0,e*.7,t,e*.3);for(let o=0;o<40*n.moss;o++)s.fillStyle=`rgba(${50+i()*30|0},${80+i()*30|0},${35+i()*15|0},${.2+i()*.3})`,s.beginPath(),s.ellipse(i()*t,e*(.8+i()*.2),2+i()*6,1+i()*3,0,0,7),s.fill()}}function Dr(s="#77736d"){return ho("wa"+s,()=>ee(512,512,(t,e,n)=>{let i=dn.get("asphalt_02")?.image;i?t.drawImage(i,0,0,e,n):(t.fillStyle="#555",t.fillRect(0,0,e,n)),t.globalCompositeOperation="multiply",t.fillStyle=s,t.fillRect(0,0,e,n),t.globalCompositeOperation="source-over";let r=Gt(5);for(let o=0;o<5;o++)t.fillStyle=`rgba(${r()<.5?"25,25,25":"120,112,100"},${.07+r()*.08})`,t.fillRect(r()*e*.8,r()*n*.8,30+r()*140,20+r()*90);Kt(t,e,n,{stains:1.6,cracks:2.2,gum:1,moss:.3,seed:31});for(let o=0;o<7;o++){let a=r()*e,l=r()*n,u=20+r()*60,c=t.createRadialGradient(a,l,0,a,l,u);c.addColorStop(0,`rgba(15,14,12,${.25+r()*.25})`),c.addColorStop(1,"rgba(15,14,12,0)"),t.fillStyle=c,t.fillRect(a-u,l-u,2*u,2*u)}{let o=t.createLinearGradient(e*.3,0,e*.7,0);o.addColorStop(0,"rgba(230,225,215,0)"),o.addColorStop(.5,"rgba(230,225,215,.12)"),o.addColorStop(1,"rgba(230,225,215,0)"),t.fillStyle=o,t.fillRect(0,0,e,n)}},{repeat:!0,rough:.85}),!0)}function Ha(s="#6d7678"){return ho("ps"+s,()=>ee(128,128,(t,e,n)=>{t.fillStyle=s,t.fillRect(0,0,e,n),Wa(t,e,n,600,.06,13),Kt(t,e,n,{stains:.8,rust:1.4,streaks:.6,seed:17})},{repeat:!0,rough:.72,metal:.25}))}var Fa=new Map;function ho(s,t,e=!1){let n=Fa.get(s);return n||(n=t(),e&&(n.userData.cleared=!0),Fa.set(s,n)),n}function Wa(s,t,e,n,i,r){let o=Gt(r);for(let a=0;a<n;a++)s.fillStyle=o()<.5?`rgba(0,0,0,${i*o()})`:`rgba(255,255,255,${i*o()})`,s.fillRect(o()*t,o()*e,1+o()*2,1+o()*2)}function Xa(s,t=8,e={}){return ho("sd"+s+t+e.roof,()=>ee(128,128,(n,i,r)=>{n.fillStyle=s,n.fillRect(0,0,i,r);let o=i/t;for(let l=0;l<i;l+=o){let u=e.roof?n.createLinearGradient(0,l,0,l+o):n.createLinearGradient(l,0,l+o,0);u.addColorStop(0,"rgba(255,255,255,.12)"),u.addColorStop(.5,"rgba(0,0,0,.14)"),u.addColorStop(1,"rgba(255,255,255,.12)"),n.fillStyle=u,e.roof?n.fillRect(0,l,i,o):n.fillRect(l,0,o,r)}let a=Gt(s.length*7+t);for(let l=0;l<10;l++)n.fillStyle=`rgba(${e.roof?110:90},${e.roof?60:70},40,${.03+a()*.05})`,n.fillRect(a()*i,a()*r,2+a()*6,10+a()*40);Wa(n,i,r,600,.05,9),n.fillStyle=`rgba(255,250,240,${.05+a()*.05})`,n.fillRect(0,0,i,r);{let l=Math.floor(a()*4)*i/4;n.fillStyle=`rgba(${a()<.5?"40,30,25":"150,140,125"},${.12+a()*.1})`,n.fillRect(l,a()*r*.5,i/4,r*.5)}Kt(n,i,r,{rust:1.2,streaks:.6,stains:.7,seed:s.length*5+t})},{repeat:!0,rough:.74,metal:.2}))}var Oa=new Map;function le(s="#bdbab3",t=!0){let e=s+t,n=Oa.get(e);if(!n){let i=Gt(7);n=ee(256,256,(r,o,a)=>{r.fillStyle=s,r.fillRect(0,0,o,a);for(let l=0;l<5e3;l++){let u=i();r.fillStyle=u<.5?`rgba(0,0,0,${.03+i()*.05})`:`rgba(255,255,255,${.03+i()*.05})`,r.fillRect(i()*o,i()*a,1+i()*2,1+i()*2)}for(let l=0;l<8;l++)r.fillStyle=`rgba(80,70,60,${.03+i()*.04})`,r.beginPath(),r.ellipse(i()*o,i()*a,20+i()*50,10+i()*30,i()*3,0,7),r.fill();t&&(r.fillStyle="rgba(0,0,0,.18)",r.fillRect(0,0,o,2),r.fillRect(0,0,2,a)),Kt(r,o,a,{stains:2,cracks:1.2,streaks:1.3,moss:1.2,seed:s.length*13+(t?1:0)});for(let l=0;l<60;l++)r.fillStyle=i()<.5?`rgba(225,220,210,${.25+i()*.3})`:`rgba(40,36,32,${.25+i()*.3})`,r.fillRect(i()*o,i()*a,1+i()*4,1+i()*3)},{repeat:!0,rough:.85}),Oa.set(e,n)}return n}function qa(s,t){let e=s.attributes.position,n=s.attributes.normal,i=new Float32Array(e.count*2);for(let r=0;r<e.count;r++){let o=Math.abs(n.getX(r)),a=Math.abs(n.getY(r)),l=Math.abs(n.getZ(r)),u,c;a>=o&&a>=l?(u=e.getX(r),c=e.getZ(r)):o>=l?(u=e.getZ(r),c=e.getY(r)):(u=e.getX(r),c=e.getY(r)),i[r*2]=u/t,i[r*2+1]=c/t}return s.setAttribute("uv",new ae(i,2)),s}var d_=new D(0,1,0);function Gt(s){return()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296}var Nr=[],fo=[],Ya=!0;function po(s){Ya=s}var Ir=null;var Ba=s=>Ir?Ir.ax-s:s,za=s=>Ir?Ir.az-s:s;function Ur(s,t,e,n,i){s=Ba(s),e=Ba(e),t=za(t),n=za(n),Ya&&Nr.push({x0:Math.min(s,e),z0:Math.min(t,n),x1:Math.max(s,e),z1:Math.max(t,n),y0:i,y1:i,axis:-1})}function Fr(s,t,e){if(!e.length)return;let n=fn(e.map(i=>(i.userData.keepUV||(i.deleteAttribute("uv"),i.setAttribute("uv",new tt(new Float32Array(i.attributes.position.count*2),2))),i.index?i.toNonIndexed():i)),!1);n&&s.add(new Et(n,t))}var vi=(s,t,e,n,i=1,r=1,o=1,a=0,l=0,u=0)=>{let c=new Lt().compose(new D(t,e,n),new re().setFromEuler(new Ge(u,a,l)),new D(i,r,o)),h=s.clone().applyMatrix4(c);return h.userData={...s.userData},h},ka=new Map;function mo(s,t="leaf"){let e=s+t,n=ka.get(e);if(!n){let i=Gt(t==="needle"?5:9);n=ee(128,128,(r,o,a)=>{r.clearRect(0,0,o,a);let l={r:(s>>16&255)/255,g:(s>>8&255)/255,b:(s&255)/255},u=c=>`rgb(${Math.min(255,l.r*255*c)|0},${Math.min(255,l.g*255*c)|0},${Math.min(255,l.b*255*c)|0})`;if(t==="needle")for(let c=0;c<9;c++){let h=16+i()*96,f=16+i()*96;for(let d=0;d<40;d++){let p=i()*6.283,m=8+i()*16;r.strokeStyle=u(.6+i()*.7),r.lineWidth=1.2+i()*.8,r.beginPath(),r.moveTo(h,f),r.lineTo(h+Math.cos(p)*m,f+Math.sin(p)*m),r.stroke()}}else for(let c=0;c<70;c++){let h=12+i()*104,f=12+i()*104,d=i()*6.283,p=5+i()*7;r.fillStyle=u(.55+i()*.8),r.beginPath(),r.ellipse(h,f,p,p*.5,d,0,7),r.fill()}},{rough:.9}),n.alphaTest=.5,n.side=xe,n.userData.organic=!0,n.map.generateMipmaps=!1,n.map.minFilter=Gn,ka.set(e,n)}return n}function $a(s,t,e,n,i,r,o,a){let l=new we(1,1);l.userData.keepUV=!0;let u=Math.round(8+r*a*o*7),c=n+o*.45;for(let h=0;h<u;h++){let f=t()*6.283,d=Math.acos(1-t()*1.6),p=.5+.5*Math.sqrt(t()),m=Math.sin(d)*Math.cos(f)*p,g=Math.cos(d)*p,_=Math.sin(d)*Math.sin(f)*p,x=(.35+t()*.35)*Math.min(r,a,1.6),S=g<.3?0:g<.7?1:2,y=e+m*r*.5,b=n+g*o,M=i+_*a*.5;for(let v of[0,1.5708]){let T=vi(l,y,b,M,x,x,x,t()*6.283+v,(t()-.5)*1.2,(t()-.5)*1.2),w=new D(y-e,(b-c)*1.5,M-i).normalize(),A=T.attributes.normal;for(let E=0;E<A.count;E++)A.setXYZ(E,w.x,w.y,w.z);s[Math.min(3,S+(t()<.25?1:0))].push(T)}}}function xo(s){let t=new DataView(s),e=t.getUint32(4,!0),n=t.getFloat32(8,!0),i=t.getFloat32(12,!0);return{n:e,spacing:n,half:i,h:new Float32Array(s,16,e*e)}}function Za(s,t,e){let n=(t+s.half)/s.spacing,i=(e+s.half)/s.spacing;if(n<0||i<0||n>s.n-1.001||i>s.n-1.001)return NaN;let r=Math.floor(n),o=Math.floor(i),a=n-r,l=i-o,u=s.n,c=s.h[o*u+r],h=s.h[o*u+r+1],f=s.h[(o+1)*u+r],d=s.h[(o+1)*u+r+1];return(c*(1-a)+h*a)*(1-l)+(f*(1-a)+d*a)*l}var Br=class{constructor(t,e){this.near=t;this.far=e;qe(this,"base",0);qe(this,"override",null);qe(this,"hole",null)}raw(t,e){let n=Za(this.near,t,e);return n!==n&&(n=Za(this.far,t,e)),n!==n&&(n=5),n}height(t,e){let n=this.raw(t,e);return this.override?this.override(t,e,n):n}};function Ja(s,t,e,n,i){let r=Math.round(2*t/e)+1,o=new Float32Array(r*r*3),a=new Float32Array(r*r*2);for(let c=0;c<r;c++)for(let h=0;h<r;h++){let f=-t+h*e,d=-t+c*e,p=c*r+h,m=s.height(f,d);n>0&&Math.abs(f)<n&&Math.abs(d)<n&&(m-=i),o[p*3]=f,o[p*3+1]=m,o[p*3+2]=d,a[p*2]=h/(r-1),a[p*2+1]=1-c/(r-1)}let l=[];for(let c=0;c<r-1;c++)for(let h=0;h<r-1;h++){let f=c*r+h,d=f+1,p=f+r,m=p+1;if(s.hole){let g=-t+(h+.5)*e,_=-t+(c+.5)*e,x=e*.5;if(s.hole(g-x,_-x)||s.hole(g+x,_-x)||s.hole(g-x,_+x)||s.hole(g+x,_+x)||s.hole(g,_))continue}l.push(f,p,d,d,p,m)}let u=new St;return u.setAttribute("position",new ae(o,3)),u.setAttribute("uv",new ae(a,2)),u.setIndex(l),u.computeVertexNormals(),u}function Ne(s,t){let e=Math.sin(s*127.1+t*311.7)*43758.5453;return e-Math.floor(e)}function Or(s,t){let e=Math.floor(s),n=Math.floor(t),i=s-e,r=t-n;i=i*i*(3-2*i),r=r*r*(3-2*r);let o=Ne(e,n),a=Ne(e+1,n),l=Ne(e,n+1),u=Ne(e+1,n+1);return o+(a-o)*i+(l-o)*r+(o-a-l+u)*i*r}var Hf=s=>(s/=255,s<=.04045?s/12.92:Math.pow((s+.055)/1.055,2.4)),go=s=>(s=Math.max(0,Math.min(1,s)),255*(s<=.0031308?s*12.92:1.055*Math.pow(s,1/2.4)-.055));function _o(s,t,e){let n=s.width,i=s.height,r=document.createElement("canvas");r.width=n,r.height=i;let o=r.getContext("2d");o.drawImage(s,0,0);let a=o.getImageData(0,0,n,i),l=a.data,u=new Float32Array(256);for(let c=0;c<256;c++)u[c]=Hf(c);for(let c=0;c<i;c++)for(let h=0;h<n;h++){let f=(c*n+h)*4,d=u[l[f]],p=u[l[f+1]],m=u[l[f+2]],g=.2126*d+.7152*p+.0722*m;d=(g+(d-g)*.8)*.9+.012,p=(g+(p-g)*.8)*.9+.013,m=(g+(m-g)*.8)*.9+.013;let _=.2126*d+.7152*p+.0722*m;if(_>.1){let x=(.1+(_-.1)*.35)/_;d*=x,p*=x,m*=x}if(t<1e3&&!(p>d*1.1&&p>m*1.06&&p>.02)){let x=-t+(h+.5)*2*t/n,S=-t+(c+.5)*2*t/i,y=Ne(Math.floor(x/3),Math.floor(S/3)),b=.95+.1*Ne(h,c),M=(.2+.035*y)*b;d=M*1.02*.8+d*.2,p=M*.8+p*.2,m=M*.94*.8+m*.2}else if(t<1e3&&(()=>{let x=-t+(h+.5)*2*t/n,S=-t+(c+.5)*2*t/i;if(x<-10||x>120||S<-50||S>35)return!1;let y=e.height(x,S);return y>4.5&&y<12})()){let x=-t+(h+.5)*2*t/n,S=-t+(c+.5)*2*t/i,y=.85+.3*Ne(h,c);if(Or(x*.35,S*.35)>.5)d=.034*y,p=.058*y,m=.022*y;else{let M=Math.floor(e.height(x,S)*2.5)%2?1:.86;d=.13*M*y,p=.118*M*y,m=.098*M*y}}else if(t<1e3){let x=-t+(h+.5)*2*t/n,S=-t+(c+.5)*2*t/i,y=Or(x*.22+11,S*.22+5)*.7+Or(x*.6,S*.6)*.3,b=.8+.4*Ne(h,c);if(y>.6)d=(.045*.7+d*.3)*b,p=(.085*.7+p*.3)*b,m=(.03*.7+m*.3)*b;else if(y>.57){let M=.26*(.95+.1*Ne(h,c));d=M*1.01,p=M,m=M*.96}else{let M=Ne(Math.floor(x/3),Math.floor(S/3)),v=.95+.1*Ne(h,c),T=(.2+.035*M)*v;d=T*1.02*.85+d*.15,p=T*.85+p*.15,m=T*.94*.85+m*.15}}l[f]=go(d),l[f+1]=go(p),l[f+2]=go(m),l[f+3]=255}return o.putImageData(a,0,0),r}function Ka(s,t){let e=new Me(s);e.colorSpace=Bt,e.anisotropy=8,e.name=t;let n=new Jt({map:e,roughness:.95,metalness:0});return n.userData.canopy=t==="photo_far",n.onBeforeCompile=i=>{i.uniforms.canSun={value:new ot(-.709,.497)},i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
      }`)},n.customProgramCacheKey=()=>"canopy",n}function ja(s,t,e,n=1){let i=new qt,r=new Et(Ja(s,5e3,25*n,630,4),Ka(e,"photo_far"));r.receiveShadow=!0,i.add(r);let o=new Et(Ja(s,640,2.5*n,0,0),Ka(t,"photo_near"));return o.receiveShadow=!0,i.add(o),i}var Ee=class s{constructor(t){qe(this,"pts");qe(this,"cum");qe(this,"len");let e=[];for(let n of t)(!e.length||Math.hypot(n[0]-e[e.length-1][0],n[1]-e[e.length-1][1])>.05)&&e.push([n[0],n[1]]);this.pts=e,this.cum=[0];for(let n=1;n<e.length;n++)this.cum.push(this.cum[n-1]+Math.hypot(e[n][0]-e[n-1][0],e[n][1]-e[n-1][1]));this.len=this.cum[this.cum.length-1]}at(t){let e=this.cum,n=this.pts,i=1;if(t<=0)i=1;else if(t>=this.len)i=n.length-1;else{let h=1,f=e.length-1;for(;h<f;){let d=h+f>>1;e[d]<t?h=d+1:f=d}i=h}let r=n[i-1],o=n[i],a=e[i]-e[i-1]||1e-6,l=(t-e[i-1])/a,u=(o[0]-r[0])/a,c=(o[1]-r[1])/a;return{x:r[0]+(o[0]-r[0])*l,z:r[1]+(o[1]-r[1])*l,dx:u,dz:c}}dir(t,e=3){let n=this.at(t-e),i=this.at(t+e),r=Math.hypot(i.x-n.x,i.z-n.z)||1;return{dx:(i.x-n.x)/r,dz:(i.z-n.z)/r}}smooth(t=2,e=3){let n=[],i=Math.max(2,Math.ceil(this.len/t));for(let r=0;r<=i;r++){let o=this.at(this.len*r/i);n.push([o.x,o.z])}for(let r=0;r<e;r++){let o=[n[0]];for(let a=1;a<n.length-1;a++)o.push([(n[a-1][0]+2*n[a][0]+n[a+1][0])/4,(n[a-1][1]+2*n[a][1]+n[a+1][1])/4]);o.push(n[n.length-1]),n=o}return new s(n)}offset(t,e=1){let n=[],i=Math.max(2,Math.ceil(this.len/e));for(let r=0;r<=i;r++){let o=this.len*r/i,a=this.at(o),l=this.dir(o,Math.min(2,e*2)),u=typeof t=="number"?t:t(o);n.push([a.x+l.dz*u,a.z-l.dx*u])}return new s(n)}slice(t,e,n=1){let i=[],r=Math.max(1,Math.ceil(Math.abs(e-t)/n));for(let o=0;o<=r;o++){let a=this.at(t+(e-t)*o/r);i.push([a.x,a.z])}return new s(i)}reversed(){return new s([...this.pts].reverse())}project(t,e){let n=1e18,i=0,r=0;for(let o=1;o<this.pts.length;o++){let a=this.pts[o-1],l=this.pts[o],u=l[0]-a[0],c=l[1]-a[1],h=u*u+c*c||1e-9,f=((t-a[0])*u+(e-a[1])*c)/h;f=Math.max(0,Math.min(1,f));let d=a[0]+u*f,p=a[1]+c*f,m=(t-d)**2+(e-p)**2;if(m<n){n=m,i=this.cum[o-1]+Math.sqrt(h)*f;let g=Math.sqrt(h);r=((t-a[0])*c-(e-a[1])*u)/g*-1}}return{s:i,lat:-r,dist:Math.sqrt(n)}}};function wt(s,t,e,n={}){let i=n.step??2,r=n.tile??2,o=n.s0??0,a=n.s1??s.len,l=Math.max(1,Math.ceil((a-o)/i)),u=t.length,c=n.closed?[...t,t[0]]:t,h=c.length,f=[0];for(let _=1;_<h;_++)f.push(f[_-1]+Math.hypot(c[_][0]-c[_-1][0],c[_][1]-c[_-1][1]));let d=[],p=[],m=[];for(let _=0;_<=l;_++){let x=o+(a-o)*_/l,S=s.at(x),y=s.dir(x,Math.min(3,i)),b=e(x),M=n.lateral?n.lateral(x):0;for(let v=0;v<h;v++){let T=c[v][0]+M;d.push(S.x+y.dz*T,b+c[v][1],S.z-y.dx*T),p.push(x/r,f[v]/r)}}for(let _=0;_<l;_++)for(let x=0;x<h-1;x++){let S=_*h+x,y=S+1,b=S+h,M=b+1;m.push(S,y,b,y,M,b)}let g=new St;return g.setAttribute("position",new tt(d,3)),g.setAttribute("uv",new tt(p,2)),g.setIndex(m),g.computeVertexNormals(),g}function Re(s,t,e=0,n=s.len,i){let r=[];for(let o=e;o<=n;o+=t){let a=o+(i?i():0),l=s.at(a),u=s.dir(a,1.5);r.push({s:a,x:l.x,z:l.z,dx:u.dx,dz:u.dz})}return r}function Hn(s,t){let e=[];for(let n of t){let i=n.startsWith("-"),r=s.rails.find(a=>a.id===Number(i?n.slice(1):n));if(!r)throw Error("no way "+n);let o=i?[...r.g].reverse():r.g;for(let a of o)(!e.length||Math.hypot(a[0]-e[e.length-1][0],a[1]-e[e.length-1][1])>.3)&&e.push(a)}return new Ee(e)}function Qa(s){let t=Hn(s,["1414342138","645982034","1565065314","638655475","638655473","137964516","171225090","143819527"]).smooth(2,4),e=Hn(s,["-211148725","-1565099677","-645982052","-638655476","-638655472","-28728110","-171225087","-171225089"]).smooth(2,4),n=Hn(s,["746751547","1433501319","249149387","496678289","137958727","1410539132","1410539131"]).smooth(2,4),i=Hn(s,["-171216007","-1433501320","-1565444286","-645982045","-496678290","-181579928","-1410539134","-1410539133"]).smooth(2,4),r=Hn(s,["-665043832","-495005748","-171491644","-495005745","171491638"]).smooth(2,4),o=Hn(s,["184693566","171491642","495005747","171491643","495005746","171491641"]).smooth(2,4),a=s.water.filter(_=>_.role==="outer"),l=_=>{let x=[];for(let S of a){let y=S.g.filter(b=>b[0]>-400&&b[0]<1200&&Math.abs(b[1])<600);y.length>x.length&&_(y)&&(x=y)}return x},u=a.map(_=>_.g.filter(x=>x[0]>-400&&x[0]<1e3&&Math.abs(x[1])<600)).filter(_=>_.length>10),c=_=>{let x=_[0];for(let S of _)Math.abs(S[0])<Math.abs(x[0])&&(x=S);return x[1]};u.sort((_,x)=>c(_)-c(x));let h=_=>_[0][0]<_[_.length-1][0]?_:[..._].reverse(),f=new Ee(h(u[0])).smooth(2,2),d=new Ee(h(u[u.length-1])).smooth(2,2),p=s.platforms.filter(_=>!_.tunnel&&(_.ref==="1;2"||_.ref==="3;4")).map(_=>_.g),m=s.roads.find(_=>_.id===254325088),g=new Ee(m?[...m.g].sort((_,x)=>_[0]-x[0]):[[-60,-50],[120,4]]).smooth(2,3);return{chuoN:t,chuoS:e,sobuA:n,sobuB:i,maruA:r,maruB:o,riverN:f,riverS:d,platforms:p,sotobori:g}}var Ht=1.2,yo=11.1,se=yo+1.1,$t=18.9,Ut={x0:-11.5,x1:10.6,z0:-46,z1:50},tl={x:10.55,z:-8,y:$t+1.55,yaw:.49,pitch:-.13,fov:50};function zr(s,t){let e=(Math.imul(s,1597334677)^Math.imul(t,3812015801))>>>0;return e^=e>>>16,e=Math.imul(e,2246822519)>>>0,e^=e>>>13,(e&65535)/65535}function Si(s,t){let e=Math.floor(s),n=Math.floor(t),i=s-e,r=t-n;i=i*i*(3-2*i),r=r*r*(3-2*r);let o=zr(e,n),a=zr(e+1,n),l=zr(e,n+1),u=zr(e+1,n+1);return o+(a-o)*i+(l-o)*r+(o-a-l+u)*i*r}var Wn=(s,t)=>Si(s,t)*.55+Si(s*2.1+7,t*2.1+3)*.3+Si(s*4.3+1,t*4.3+11)*.15,fe=s=>yo-6e-4*Math.max(0,s-60),Xn=s=>{let t=fe(Math.min(s,60));if(s<60)return t;if(s<190){let e=(s-60)/130;return t+4.4*e*e*(3-2*e)}return t+4.4+Math.min(3.5,(s-190)*.0075)},dt=6.3,qn=28,ne=6.2,Yn=86;var Pe=4.1,Ce=2.1,vn=-1.3;function Gr(s){let t=s.riverS,e=(o,a)=>{let l=p=>{let m=o.at(p);return t.project(m.x+m.dz*a,m.z-m.dx*a).lat-vn},u=0,c=o.len;for(let p=0;p<50;p++){let m=(u+c)/2;o.at(m).x<70?u=m:c=m}let h=u;for(;h<o.len&&l(h)>0;)h+=.5;let f=h-.5,d=h;for(let p=0;p<30;p++){let m=(f+d)/2;l(m)>0?f=m:d=m}return(f+d)/2},n=(o,a)=>{let l=e(o,a),u=o.at(l);return t.project(u.x+u.dz*a,u.z-u.dx*a).s},i=[n(s.maruA,-Ce),n(s.maruB,Ce)],r=[n(s.maruA,Ce),n(s.maruB,-Ce)];return{h0:Math.min(...i),h1:Math.max(...i),p0:Math.min(...r),p1:Math.max(...r),cross:e}}function Wf(s){let t=Gr(s),e=s.maruA,n=s.maruB,i=s.riverS;return r=>{if(r.x<-40||r.x>140)return!1;let o=r.y-dt,a=i.project(r.x,r.z);if(a.s>t.h0-2.8&&a.s<t.h1+2.8&&a.lat>-8&&a.lat<4&&o>-2&&o<Pe+.85+1.6)return!0;if(o>-1&&o<3.7+.5+.6){for(let l of[e,n])if(l.project(r.x,r.z).dist<1.4+.3+.5)return!0}return!1}}function nl(s,t){let e=(r,o,a)=>{let l=Math.ceil(r.len/2)+1,u=new Float32Array(l);for(let h=0;h<l;h++){let f=h*2,d=r.at(f),p=r.dir(f),m=0;for(let g of[7,9,11])m+=t.raw(d.x+p.dz*g*o,d.z-p.dx*g*o);u[h]=a(d.x,Math.max(Ht+2.2,Math.min(16,m/3)),d.z)}let c=new Float32Array(l);for(let h=0;h<l;h++){let f=0,d=0;for(let p=-4;p<=4;p++){let m=h+p;m>=0&&m<l&&(f+=u[m],d++)}c[h]=f/d}return h=>{let f=Math.max(0,Math.min(l-1.001,h/2)),d=Math.floor(f);return c[d]+(c[d+1]-c[d])*(f-d)}},n=e(s.riverN,1,(r,o)=>r<74&&r>10?4.6:o),i=e(s.riverS,-1,(r,o)=>r<205?fe(r)-.6:r<285?Math.max(o,9.6):o);return{north:n,south:i}}function il(s){return(t,e)=>{if(t<-120||t>700)return!1;let n=s.riverN.project(t,e),i=s.riverS.project(t,e);return n.lat<1.2&&i.lat>-1.2&&n.dist<120&&i.dist<120}}function Mo(s,t,e){return ee(512,512,(n,i,r)=>{let o=Gt(t);n.fillStyle=s,n.fillRect(0,0,i,r);for(let a=0;a<9e3;a++){let l=o();n.fillStyle=l<.5?`rgba(0,0,0,${.04+o()*.06})`:`rgba(255,255,255,${.03+o()*.05})`,n.fillRect(o()*i,o()*r,1+o()*2.5,1+o()*2.5)}if(e){let a=r/8,l=i/5;for(let u=0;u<8;u++)for(let c=-1;c<6;c++){let h=u%2*l/2,f=o();n.fillStyle=`rgba(${f<.5?"30,28,25":"235,230,220"},${.05+o()*.08})`,n.fillRect(c*l+h+2,u*a+2,l-4,a-4),n.fillStyle="rgba(20,18,16,.45)",n.fillRect(c*l+h,u*a,l,2.5),n.fillRect(c*l+h,u*a,2.5,a)}}else{for(let a=0;a<r;a+=r/8)n.fillStyle="rgba(25,22,20,.25)",n.fillRect(0,a,i,2);for(let a=0;a<40;a++)n.fillStyle="rgba(30,28,26,.5)",n.beginPath(),n.arc(o()*i,Math.floor(o()*8)*r/8+r/16,2.5,0,7),n.fill()}Kt(n,i,r,{stains:3,streaks:3.5,cracks:1.5,moss:1.5,rust:.6,seed:t+5});for(let a=0;a<70;a++){let l=o()*i,u=r*(.2+o()*.9),c=n.createLinearGradient(0,0,0,u);c.addColorStop(0,`rgba(18,18,16,${.18+o()*.25})`),c.addColorStop(1,"rgba(18,18,16,0)"),n.fillStyle=c,n.fillRect(l,0,2+o()*7,u)}},{repeat:!0,rough:.92})}var Xf=null;function rl(){return Xf??(Xf=Mo("#6c6a64",12,!0))}var el=new Map;function qf(s,t=3){let e=s+":"+t,n=el.get(e);if(n)return n;let i={r:(s>>16&255)/255,g:(s>>8&255)/255,b:(s&255)/255};return n=ee(256,256,(r,o,a)=>{let l=Gt(t);r.clearRect(0,0,o,a);let u=(c,h=0)=>`rgb(${Math.min(255,i.r*255*c+h*10)|0},${Math.min(255,i.g*255*c+h*6)|0},${Math.min(255,i.b*255*c)|0})`;r.strokeStyle="rgba(70,60,40,.9)",r.lineWidth=1.4;for(let c=0;c<10;c++){r.beginPath();let h=l()*o,f=l()*a;r.moveTo(h,f);for(let d=0;d<5;d++)h+=(l()-.5)*60,f+=(l()-.5)*60,r.lineTo(h,f);r.stroke()}for(let c=0;c<46;c++){let h=22+l()*(o-44),f=22+l()*(a-44),d=10+l()*15,p=l()*6.283,m=.55+l()*.75,g=l()<.15?1:0;r.save(),r.translate(h,f),r.rotate(p),r.scale(1,.55+l()*.45),r.fillStyle=u(m,g),r.beginPath(),r.moveTo(0,d*.9),r.bezierCurveTo(-d*1.1,d*.3,-d*1,-d*.6,-d*.35,-d*.55),r.bezierCurveTo(-d*.2,-d*1.05,d*.2,-d*1.05,d*.35,-d*.55),r.bezierCurveTo(d*1,-d*.6,d*1.1,d*.3,0,d*.9),r.fill(),r.strokeStyle=`rgba(255,255,220,${.12+l()*.12})`,r.lineWidth=1,r.beginPath(),r.moveTo(0,d*.8),r.lineTo(0,-d*.6),r.stroke(),r.restore()}},{rough:.8}),n.alphaTest=.5,n.side=xe,n.userData.organic=!0,n.userData.gain=2.4,n.map.generateMipmaps=!1,n.map.minFilter=Gn,el.set(e,n),n}var bo=new we(1,1);function kr(s,t,e,n,i){let r=Gt(i.seed),o=i.avoid??(()=>!1),a=i.density??2.6,l=i.scale??1,u=new Lt,c=new re,h=new Ge,f=new D,d=new D;for(let p=e;p<n;p+=.45){let m=t(p,0),g=m.h,_=Math.max(1,Math.round(g*a/2.2));for(let x=0;x<_;x++){let S=Math.min(1.08,(x+r())/_*1.08),y=S*g,b=Wn(p*.07+i.seed,y*.12)*.75+Wn(p*.3,y*.3)*.25,M=i.cover-(S<.15?(.15-S)*2.5:0);if(b>M)continue;let v=.12+1*Math.pow(Math.max(0,(M-b)/Math.max(.05,M)),.7)*(.6+.8*Wn(p*.15+3,y*.2+9)),T=t(p+(r()-.5)*.4,S),w=v>.55?3:v>.3?2:1;for(let A=0;A<w;A++){let E=v*(A+.4+r()*.6)/w,R=(.55+r()*.65)*l*(A===w-1?1.15:.9);f.copy(T.p).addScaledVector(T.n,E),f.y+=(r()-.5)*.3;let I=Math.atan2(T.n.x,T.n.z)+(r()-.5)*1.4;h.set(-(.2+r()*.9),I,(r()-.5)*3,"YXZ"),c.setFromEuler(h),d.set(R,R,R),u.compose(f,c,d);let C=bo.clone().applyMatrix4(u),L=new D().copy(T.n).multiplyScalar(.8).add(new D(r()-.5,.55+r()*.3,r()-.5).multiplyScalar(.6)).normalize(),P=C.attributes.normal;for(let U=0;U<P.count;U++)P.setXYZ(U,L.x,L.y,L.z);C.userData.keepUV=!0;let N=A<w-1?0:r()<.12?3:S>.6||r()<.45?2:1;o(f)||s[N].push(C)}if(i.curtains&&x===_-1&&Wn(p*.045+i.seed*3,1.7)>1-i.curtains){let A=Math.min(g*.7,2.5+Wn(p*.13,4.1)*6);for(let E=0;E<A;E+=.32){let R=t(p+(r()-.5)*.8,1-E/g),I=.25+.75*Math.sin(Math.PI*Math.min(1,E/A))*(.6+.6*Wn(p*.3,E*.2));for(let C=0;C<3;C++){f.copy(R.p).addScaledVector(R.n,I*(.5+r()*.7)),f.y+=(r()-.5)*.25,h.set(-(.1+r()*.6),Math.atan2(R.n.x,R.n.z)+(r()-.5)*1.6,(r()-.5)*3,"YXZ"),c.setFromEuler(h),d.setScalar((.6+r()*.5)*l),u.compose(f,c,d);let L=bo.clone().applyMatrix4(u);L.userData.keepUV=!0;let P=new D(R.n.x,.5+r()*.4,R.n.z).normalize(),N=L.attributes.normal;for(let U=0;U<N.count;U++)N.setXYZ(U,P.x,P.y,P.z);o(f)||s[r()<.25?3:r()<.8?2:1].push(L)}}}if(i.drape&&S>.92&&r()<i.drape)for(let A=0;A<3;A++){let E=t(p+(r()-.5)*.6,1-A*.07-r()*.05);f.copy(E.p).addScaledVector(E.n,.25+r()*.2),h.set(-.1,Math.atan2(E.n.x,E.n.z)+(r()-.5),(r()-.5)*2,"YXZ"),c.setFromEuler(h),d.setScalar(.6+r()*.4),u.compose(f,c,d);let R=bo.clone().applyMatrix4(u);R.userData.keepUV=!0;let I=R.attributes.normal;for(let C=0;C<I.count;C++)I.setXYZ(C,E.n.x,.3,E.n.z);o(f)||s[1].push(R)}}}}function Ue(s,t,e,n=1500){for(let i=0;i<e.length;i+=n){let r=fn(e.slice(i,i+n).map(o=>o.index?o.toNonIndexed():o),!1);if(r){let o=new Et(r,t);o.castShadow=!0,o.receiveShadow=!0,s.add(o)}}}function Mi(s,t,e,n,i,r,o,a,l){let u=[],c=[],h=[],d=Math.ceil((i-n)/1.5);for(let b=0;b<=d;b++){let M=n+(i-n)*b/d,v=s.at(M),T=s.dir(M,2),w=T.dz*t,A=-T.dx*t,E=e(M);for(let R=0;R<=7;R++){let I=l?Math.max(Ht-1.5,l[0]):Ht-1.5,C=l?Math.min(E,l[1]):E,L=I+(C-I)*R/7,P=(L-(Ht-1.5))/(E-(Ht-1.5)),N=r*Math.pow(Math.max(0,P),1.3);u.push(v.x+w*N,L,v.z+A*N),c.push(M/4,L/4)}}let p=8;for(let b=0;b<d;b++)for(let M=0;M<7;M++){let v=b*p+M,T=v+1,w=v+p,A=w+1;t>0?h.push(v,w,T,T,w,A):h.push(v,T,w,T,A,w)}let m=new St;m.setAttribute("position",new tt(u,3)),m.setAttribute("uv",new tt(c,2)),m.setIndex(h),m.computeVertexNormals();let g=new qt;if(g.add(new Et(m,o)),l&&l[1]<99)return g;let _=[],x=[],S=[];for(let b=0;b<=d;b++){let M=n+(i-n)*b/d,v=s.at(M),T=s.dir(M,2),w=T.dz*t,A=-T.dx*t,E=e(M);for(let R of[r-.05,r+.45,r+3])_.push(v.x+w*R,E+(R<r+.4?.05:0),v.z+A*R),x.push(M/2,R/2)}for(let b=0;b<d;b++)for(let M=0;M<2;M++){let v=b*3+M,T=v+1,w=v+3,A=w+1;t>0?S.push(v,w,T,T,w,A):S.push(v,T,w,T,A,w)}let y=new St;return y.setAttribute("position",new tt(_,3)),y.setAttribute("uv",new tt(x,2)),y.setIndex(S),y.computeVertexNormals(),g.add(new Et(y,a)),g}function vo(s,t,e,n){return(i,r)=>{let o=s.at(i),a=s.dir(i,2),l=a.dz*t,u=-a.dx*t,c=e(i),h=Ht-.2,f=h+(c-h)*Math.min(1,r),d=n*Math.pow(Math.min(1,(f-(Ht-1.5))/(c-(Ht-1.5))),1.3);return{p:new D(o.x+l*d,f,o.z+u*d),n:new D(-l,0,-u),h:c-h}}}var Yf=()=>{let s=new Jt({color:2304539,roughness:.04,metalness:0});return s.userData.water=!0,s.name="water",s};function $f(s){let t=s.riverN,e=s.riverS,n=[],i=[],r=[],o=Math.ceil(t.len/2);for(let u=0;u<=o;u++){let c=t.at(t.len*u/o),h=e.project(c.x,c.z),f=e.at(h.s);for(let[d,p]of[[c,0],[f,1]]){let m=(c.x+f.x)/2,g=(c.z+f.z)/2,_=d.x-m,x=d.z-g,S=Math.hypot(_,x)||1;n.push(d.x+_/S*.6,Ht,d.z+x/S*.6),i.push(d.x/8,d.z/8)}}for(let u=0;u<o;u++){let c=u*2,h=c+1,f=c+2,d=c+3;r.push(c,h,f,h,d,f)}let a=new St;return a.setAttribute("position",new tt(n,3)),a.setAttribute("uv",new tt(i,2)),a.setIndex(r),a.computeVertexNormals(),a.attributes.normal.getY(0)<0&&(a.setIndex(r.map((u,c)=>r[c-c%3+[0,2,1][c%3]])),a.computeVertexNormals()),a}function sl(s,t){let e=new qt;e.add(new Et($f(s),Yf()));let n=Mo("#8d8a82",11,!0),i=Mo("#7f7c75",23,!1),r=le("#8f8b83",!1),o=s.riverN.project(-110,-45).s,a=s.riverN.project(680,300).s,l=s.riverS.project(-110,-30).s,u=s.riverS.project(680,320).s;e.add(Mi(s.riverN,1,t.north,o,a,.9,n,r));{let m=Gr(s);e.add(Mi(s.riverS,-1,t.south,l,m.h0,1.6,i,r)),e.add(Mi(s.riverS,-1,t.south,m.h1,u,1.6,i,r)),e.add(Mi(s.riverS,-1,t.south,m.h0,m.h1,1.6,i,r,[Ht-1.5,dt-.75])),e.add(Mi(s.riverS,-1,t.south,m.h0,m.h1,1.6,i,r,[dt+Pe,999]))}{let m=vo(s.riverS,-1,t.south,1.6),g=[];for(let _=s.riverS.project(-30,0).s;_<s.riverS.project(215,100).s;_+=5.5){let x=m(_,0),S=m(_,.86),y=x.p.clone().add(S.p).multiplyScalar(.5).addScaledVector(x.n,.12),b=x.p.distanceTo(S.p),M=new Rt(1.1,b,.45),v=S.p.clone().sub(x.p).normalize(),T=new re().setFromRotationMatrix(new Lt().makeBasis(new D().crossVectors(v,x.n).normalize(),v,x.n));M.applyQuaternion(T),M.translate(y.x,y.y,y.z);let w=M.attributes.position,A=M.attributes.uv;for(let E=0;E<w.count;E++)A.setXY(E,(w.getX(E)+w.getZ(E))/4,w.getY(E)/4);g.push(M.toNonIndexed())}Ue(e,i,g)}let c=[6976552,9348150,12373064,13678674],h=[[],[],[],[]],f=vo(s.riverS,-1,t.south,1.6),d=vo(s.riverN,1,t.north,.9),p=Wf(s);return kr(h,f,s.riverS.project(-40,0).s,s.riverS.project(300,170).s,{cover:.76,seed:5,drape:.6,density:2.6,curtains:.45,avoid:p}),kr(h,f,s.riverS.project(300,170).s,s.riverS.project(560,320).s,{cover:.42,seed:6,density:1.6,avoid:p}),kr(h,d,s.riverN.project(-30,-25).s,s.riverN.project(80,15).s,{cover:.55,seed:7,drape:.3,avoid:p}),kr(h,d,s.riverN.project(80,15).s,s.riverN.project(560,290).s,{cover:.38,seed:8,density:1.8,avoid:p}),console.log("ivy cards",h.map(m=>m.length).join(" ")),h.forEach((m,g)=>Ue(e,qf(c[g],3+g),m)),e.traverse(m=>{m instanceof Et&&(m.receiveShadow=!0,m.castShadow=!0)}),e}var Dt=(s,t)=>{let e=0,n=s.len;for(let i=0;i<40;i++){let r=(e+n)/2;s.at(r).x<t?e=r:n=r}return(e+n)/2},W=(s,t,e)=>{e.attributes.uv||e.setAttribute("uv",new tt(new Float32Array(e.attributes.position.count*2),2));let n=s.get(t);n||(n=[],s.set(t,n)),n.push(e)},Nt=(s,t,e,n,i,r,o=0,a=0,l=0)=>{let u=new Rt(s,t,e);return u.rotateZ(l),u.rotateX(a),u.rotateY(o),u.translate(n,i,r),u},He=(s,t,e,n=4)=>{let i=new D().subVectors(t,s),r=new Zt(e,e,i.length(),n,1,!0);return r.applyQuaternion(new re().setFromUnitVectors(new D(0,1,0),i.clone().normalize())),r.translate((s.x+t.x)/2,(s.y+t.y)/2,(s.z+t.z)/2),r},ge=(s,t)=>Math.atan2(s,t);function de(s,t,e,n,i){let r=new D().subVectors(t,s),o=r.length();r.divideScalar(o);let a=i.clone().addScaledVector(r,-i.dot(r));a.lengthSq()<1e-6&&a.set(0,1,0).addScaledVector(r,-r.y),a.normalize();let l=new D().crossVectors(r,a),u=new Rt(e,n,o);return u.applyMatrix4(new Lt().makeBasis(a,l,r).setPosition((s.x+t.x)/2,(s.y+t.y)/2,(s.z+t.z)/2)),u}var Ti=312,wi=36,Zf=()=>({ballast:ut(13811366,{map:"ballast_light",rough:.95}),ballastDark:ut(4866619,{map:"ballast",rough:.95}),sleeper:le("#6d6760",!1),rail:ut(6109736,{rough:.8,metal:.3}),head:ut(12105392,{rough:.25,metal:.9}),steel:Ha("#7c8480"),galv:ut(13948626,{rough:.45,metal:.25}),wire:ut(2762274,{rough:.5,metal:.6}),copper:ut(5982776,{rough:.45,metal:.7}),insul:ut(7031354,{rough:.4}),fence:ut(7106668,{rough:.6,metal:.4}),conc:le("#a19d95"),concDark:le("#7c7871",!1),girder:(()=>{let s=ee(256,256,(t,e,n)=>{t.fillStyle="#f3f2ee",t.fillRect(0,0,e,n);let i=t.createLinearGradient(0,0,0,n);i.addColorStop(0,"rgba(255,255,255,.05)"),i.addColorStop(1,"rgba(90,86,80,.06)"),t.fillStyle=i,t.fillRect(0,0,e,n),Kt(t,e,n,{stains:.06,streaks:.08,rust:0,seed:71}),t.fillStyle="rgba(60,55,50,.16)",t.fillRect(0,0,1.5,n),t.fillStyle="rgba(255,255,255,.25)",t.fillRect(2,0,1,n)},{repeat:!0,rough:.3});return s.userData.weather=.08,s.userData.gain=1.7,s})(),archGreen:(()=>{let s=ee(128,128,(t,e,n)=>{t.fillStyle="#4f8c62",t.fillRect(0,0,e,n),Kt(t,e,n,{stains:.4,rust:.15,streaks:.3,seed:13})},{repeat:!0,rough:.5,metal:.15});return s.userData.weather=.1,s})(),blue:ee(128,128,(s,t,e)=>{s.fillStyle="#4f6b80",s.fillRect(0,0,t,e),Kt(s,t,e,{stains:1,rust:1.2,streaks:1,seed:19})},{repeat:!0,rough:.65,metal:.2}),brick:ee(256,256,(s,t,e)=>{let n=Gt(33);s.fillStyle="#5b3a2e",s.fillRect(0,0,t,e);for(let i=0;i<16;i++)for(let r=-1;r<9;r++){let o=n();s.fillStyle=`rgb(${120+o*50|0},${62+o*30|0},${48+o*20|0})`,s.fillRect(r*32+i%2*16+1,i*16+1,30,14)}Kt(s,t,e,{stains:2.5,streaks:2,seed:35})},{repeat:!0,rough:.9}),asphalt:Dr("#bcae98"),paving:(()=>{let s=ee(512,512,(t,e,n)=>{let i=Gt(57);t.fillStyle="#c2c0ba",t.fillRect(0,0,e,n);for(let r=0;r<16;r++)for(let o=0;o<16;o++){let a=i();t.fillStyle=`rgba(${a<.5?"255,255,255":"70,66,60"},${.02+i()*.05})`,t.fillRect(r*32,o*32,32,32)}for(let r=0;r<4e3;r++)t.fillStyle=`rgba(${i()<.5?"255,255,255":"40,38,34"},${i()*.08})`,t.fillRect(i()*e,i()*n,1.5,1.5);Kt(t,e,n,{stains:.5,gum:.35,seed:58});for(let r=0;r<=16;r++)t.fillStyle="rgba(70,68,64,.35)",t.fillRect(r*32-.75,0,1.5,n),t.fillRect(0,r*32-.75,e,1.5)},{repeat:!0,rough:.85});return s.userData.weather=.25,s})(),platSide:le("#8d8981"),white:ut(15000284,{rough:.8}),yellow:ut(14463532,{rough:.75}),canopyRoof:ut(5198162,{rough:.6,metal:.3}),canopyUnder:ut(14276300,{rough:.8}),column:ut(14207370,{rough:.6,metal:.1}),lamp:(()=>{let s=ut(16776175,{emissive:16774364,glow:1.6,rough:.5});return s.userData.clean=!0,s})(),red:ut(10107692,{rough:.7}),dark:ut(789774,{rough:.95})});function Vr(s,t,e,n,i,r,o={}){let a=(o.gauge??1.067)/2+0,l=o.gauge&&o.gauge>1.3?2.4:2;o.ballast!==!1&&W(s,t.ballast,wt(e,[[2.2,-.85],[1.45,-.33],[-1.45,-.33],[-2.2,-.85]],r,{s0:n,s1:i,step:3,tile:3}));let u=o.detail!==!1;if(o.sleepers!==!1&&u)for(let c of Re(e,.62,n+.3,i)){let h=Nt(l,.16,.24,c.x,r(c.s)-.24,c.z,ge(c.dx,c.dz)+Math.PI/2);W(s,t.sleeper,h)}for(let c of[a,-a])W(s,t.rail,wt(e,[[.07,-.17],[.07,-.15],[.012,-.13],[.012,-.04],[-.012,-.04],[-.012,-.13],[-.07,-.15],[-.07,-.17]].map(([h,f])=>[h+c,f]),r,{s0:n,s1:i,step:4,tile:4})),W(s,t.head,wt(e,[[.034,-.04],[.034,0],[-.034,0],[-.034,-.04]].map(([h,f])=>[h+c,f]),r,{s0:n,s1:i,step:4,tile:4,closed:!1}));if(o.third&&(W(s,t.steel,wt(e,[[.05,-.02],[.05,.12],[-.05,.12],[-.05,-.02]].map(([c,h])=>[c+o.third,h]),r,{s0:n,s1:i,step:4})),W(s,t.sleeper,wt(e,[[.16,.2],[.16,.24],[-.14,.24],[-.14,.2]].map(([c,h])=>[c+o.third,h]),r,{s0:n,s1:i,step:4,closed:!0})),u))for(let c of Re(e,5,n+1,i))W(s,t.steel,Nt(.08,.4,.12,c.x+c.dz*o.third,r(c.s)+.02,c.z-c.dx*o.third,ge(c.dx,c.dz)))}var ol=s=>Xn(s);function So(s,t,e,n,i,r,o,a,l){let u=Gt(41),c=Re(a,o,n,i),h=[];for(let f of c){let d=f.dz,p=-f.dx,m=e.map(M=>{let v=M.project(f.x,f.z);return v.dist<12?(M.at(v.s).x-f.x)*d+(M.at(v.s).z-f.z)*p:NaN}).filter(M=>M===M);if(!m.length)continue;let g=Math.min(...m)-3.1,_=Math.max(...m)+3.1,x=r(f.x)-.4,S=7,y=(M,v)=>new D(f.x+d*M,x+v,f.z+p*M),b=Math.abs(f.x-Ti)<wi-2&&a.project(f.x,f.z).dist<12&&r===ol;for(let M of b?[]:[g,_]){W(s,t.galv,Nt(.32,S,.22,f.x+d*M,x+S/2,f.z+p*M,ge(f.dx,f.dz))),W(s,t.concDark,Nt(.7,.5,.7,f.x+d*M,x+.1,f.z+p*M,ge(f.dx,f.dz)));for(let v=.6;v<S-.4;v+=.55)W(s,t.galv,He(y(M-.14,v),y(M+.14,v+.5),.018))}for(let M of[S-.15,S-.85])W(s,t.galv,He(y(g,M),y(_,M),.05,5));for(let M=g;M<_-.6;M+=.7)W(s,t.galv,He(y(M,S-.85),y(M+.7,S-.15),.02));h.push(m.map(M=>({x:f.x+d*M,z:f.z+p*M})));for(let M of m)W(s,t.galv,He(y(M+.2,S-.85),y(M+.2,5.95),.03)),W(s,t.insul,He(y(M+.2,6.2),y(M+.2,5.85),.05,6)),W(s,t.galv,He(y(M+.2,5.85),y(M,5.25),.022))}for(let f of e){let d=f.project(a.at(n).x,a.at(n).z).s,p=f.project(a.at(i).x,a.at(i).z).s,m=2.5,g=null,_=null;for(let x=d;x<=p;x+=m){let S=f.at(x),y=r(S.x),b=(x-d)%o/o,M=4*b*(1-b)*.55,v=Math.sin((x-d)/o*Math.PI)*.2,T=f.dir(x),w=T.dz,A=-T.dx,E=new D(S.x+w*v*.3,y+6.35-M,S.z+A*v*.3),R=new D(S.x+w*v,y+5.1,S.z+A*v);g&&(W(s,t.wire,He(g,E,.014,3)),W(s,t.copper,He(_,R,.012,3))),Math.round(x/m)%2===0&&W(s,t.wire,He(E,R,.005,3)),g=E,_=R}}}function Jf(s,t,e,n){for(let i of e.platforms){let r=i.slice(0,-1),o=new Te(r.map(P=>new ot(P[0],-P[1]))),a=new De(o,{depth:se-(fe(0)-1.2),bevelEnabled:!1});a.rotateX(-Math.PI/2),a.translate(0,fe(0)-1.2,0);let l=a.attributes.position,u=a.attributes.uv,c=a.attributes.normal;for(let P=0;P<l.count;P++)Math.abs(c.getY(P))>.5?u.setXY(P,l.getX(P)/5,l.getZ(P)/5):u.setXY(P,(l.getX(P)+l.getZ(P))/3,l.getY(P)/3);let h=a.clone(),f=a.clone(),d=(P,N)=>{let U=P.toNonIndexed(),V=U.attributes.position,B=U.attributes.normal,F=U.attributes.uv,it=[],X=[],_t=[];for(let zt=0;zt<V.count;zt+=3)if(B.getY(zt)>.5===N)for(let Ft=0;Ft<3;Ft++)it.push(V.getX(zt+Ft),V.getY(zt+Ft),V.getZ(zt+Ft)),X.push(B.getX(zt+Ft),B.getY(zt+Ft),B.getZ(zt+Ft)),_t.push(F.getX(zt+Ft),F.getY(zt+Ft));let yt=new St;return yt.setAttribute("position",new tt(it,3)),yt.setAttribute("normal",new tt(X,3)),yt.setAttribute("uv",new tt(_t,2)),yt};n.add(new Et(d(h,!0),t.paving)),n.add(new Et(d(f,!1),t.platSide));let p=0,m=1,g=0;for(let P=0;P<r.length;P++){let N=r[P],U=r[(P+1)%r.length],V=Math.hypot(U[0]-N[0],U[1]-N[1]);V>p&&(p=V,m=(U[0]-N[0])/V,g=(U[1]-N[1])/V)}let _=0,x=0;for(let P of r)_+=P[0],x+=P[1];_/=r.length,x/=r.length;let S=1e9,y=-1e9,b=1e9,M=-1e9;for(let P of r){let N=(P[0]-_)*m+(P[1]-x)*g,U=-(P[0]-_)*g+(P[1]-x)*m;S=Math.min(S,N),y=Math.max(y,N),b=Math.min(b,U),M=Math.max(M,U)}let v=ge(m,g),T=(P,N)=>({x:_+m*P-g*N,z:x+g*P+m*N}),w=y-S,A=M-b;for(let P of[b,M]){let N=T((S+y)/2,P-Math.sign(P)*.15),U=T((S+y)/2,P-Math.sign(P)*.9);W(s,t.white,Nt(.18,.02,w-1,N.x,se+.01,N.z,v)),W(s,t.yellow,Nt(.3,.02,w-1,U.x,se+.012,U.z,v))}let E=S+3,R=y-3;for(let P=E;P<=R;P+=9){let N=T(P,(b+M)/2);if(W(s,t.column,Nt(.3,3.4,.3,N.x,se+1.7,N.z,v)),W(s,t.red,Nt(.34,.5,.34,N.x,se+.25,N.z,v)),W(s,t.steel,Nt(A-.6,.25,.2,N.x,se+3.35,N.z,v)),Math.round(P/9)%3===0){let U=T(P+3,(b+M)/2);W(s,t.red,Nt(.5,.45,1.8,U.x,se+.23,U.z,v))}}let I=T((E+R)/2,(b+M)/2),C=R-E+3,L=Xa("#3e4142",10,{roof:!0});for(let P of[-1,1]){let N=(A-.1)/2,U=new Rt(N,.1,C);U.translate(P*N/2,0,0),U.rotateZ(P*.07),U.translate(0,se+3.62,0),qa(U,2),U.rotateY(v),U.translate(I.x,0,I.z),W(s,L,U);let V=T((E+R)/2,(b+M)/2+P*(A-.1)/2);W(s,t.steel,Nt(.1,.38,C,V.x,se+3.7,V.z,v))}W(s,t.canopyUnder,Nt(A-.4,.04,C-.2,I.x,se+3.46,I.z,v));for(let P=E;P<=R;P+=4.5)for(let N of[-A*.22,A*.22]){let U=T(P,(b+M)/2+N);W(s,t.lamp,Nt(.12,.05,1.2,U.x,se+3.42,U.z,v))}for(let P=E+5;P<=R;P+=18){let N=T(P,(b+M)/2);W(s,t.white,Nt(.08,.45,1.8,N.x,se+2.95,N.z,v)),W(s,t.dark,Nt(.09,.1,1.8,N.x,se+3.1,N.z,v))}for(let P=E;P<=R;P+=27){let N=T(P,(b+M)/2);W(s,t.yellow,Nt(.42,1.1,.06,N.x,se+1.9,N.z,v))}}}function Kf(s,t,e,n){let i=e.maruA,r=e.maruB,o=Dt(i,qn)-12,a=Dt(i,Yn)+24,l=Dt(r,qn)-12,u=Dt(r,Yn+4)+22,c=new Ee(i.pts.map((m,g)=>{let _=r.at(r.project(m[0],m[1]).s);return[(m[0]+_.x)/2,(m[1]+_.z)/2]})).smooth(1.5,3),h=(m,g)=>{let _=e.riverN.project(m,g),x=e.riverS.project(m,g);return _.lat<.5&&x.lat>-.5},f=()=>dt;for(let[m,g,_]of[[i,o,a],[r,l,u]])Vr(s,t,m,g,_,f,{third:-1.45,gauge:1.435});{let m=c.project(i.at(o).x,i.at(o).z).s,g=c.project(i.at(a).x,i.at(a).z).s;W(s,t.ballast,wt(c,[[3.2,-.44],[-3.2,-.44]],()=>dt,{s0:Math.min(m,g),s1:Math.max(m,g),step:2,tile:3}))}{let m=e.riverN,g=m.project(12,-30).s,_=m.project(76,0).s,x=Math.min(g,_),S=Math.max(g,_),y=[],b=[],M=[],v=N=>{let U=m.at(N),V=U.dz,B=-U.dx,F=Math.min(i.project(U.x,U.z).dist,r.project(U.x,U.z).dist),it=Math.max(1.2,Math.min(13,F-2.2));return[{x:U.x+V*(it+.8),z:U.z+B*(it+.8),y:dt-.42},{x:U.x+V*it,z:U.z+B*it,y:dt-.42},{x:U.x-V*.05,z:U.z-B*.05,y:4.64}]},T=v(x),w=x;M.push(T[1]);for(let N=x+1.5;N<=S+1e-6;N+=1.5){let U=v(N);for(let V=0;V<2;V++){let B=T[V],F=T[V+1],it=U[V],X=U[V+1],_t=Math.hypot(F.x-B.x,F.y-B.y,F.z-B.z)/3,yt=V?.27:0;y.push(B.x,B.y,B.z,it.x,it.y,it.z,F.x,F.y,F.z,F.x,F.y,F.z,it.x,it.y,it.z,X.x,X.y,X.z),b.push(w/3,yt,N/3,yt,w/3,yt+_t,w/3,yt+_t,N/3,yt,N/3,yt+_t)}M.push(U[1]),T=U,w=N}let A=new St;if(A.setAttribute("position",new tt(y,3)),A.setAttribute("uv",new tt(b,2)),A.computeVertexNormals(),A.attributes.normal.getY(0)<0){let N=A.attributes.position;for(let U=0;U<N.count;U+=3){for(let B of[0,1,2]){let F=N.getComponent(U+1,B);N.setComponent(U+1,B,N.getComponent(U+2,B)),N.setComponent(U+2,B,F)}let V=A.attributes.uv;for(let B of[0,1]){let F=V.getComponent(U+1,B);V.setComponent(U+1,B,V.getComponent(U+2,B)),V.setComponent(U+2,B,F)}}A.computeVertexNormals()}W(s,rl(),A);let E=ut(13159110,{rough:.5,metal:.3}),R=ee(64,64,(N,U,V)=>{N.clearRect(0,0,U,V),N.strokeStyle="rgba(150,154,150,1)",N.lineWidth=2.2;for(let B=-U;B<U*2;B+=11)N.beginPath(),N.moveTo(B,0),N.lineTo(B+V,V),N.stroke(),N.beginPath(),N.moveTo(B,V),N.lineTo(B+V,0),N.stroke()},{repeat:!0});R.transparent=!0,R.alphaTest=.3,R.side=xe;let I=[],C=[],L=0;for(let N=0;N+1<M.length;N++){let U=M[N],V=M[N+1],B=Math.hypot(V.x-U.x,V.z-U.z),F=ge(V.x-U.x,V.z-U.z);for(let yt of[1.6,.12])W(s,E,Nt(.05,.05,B+.02,(U.x+V.x)/2,U.y+yt,(U.z+V.z)/2,F));W(s,E,Nt(.07,1.62,.07,U.x,U.y+.81,U.z));let it=U.y+.15,X=U.y+1.58,_t=L+B/.45;I.push(U.x,it,U.z,V.x,it,V.z,U.x,X,U.z,U.x,X,U.z,V.x,it,V.z,V.x,X,V.z),C.push(L,0,_t,0,L,3.2,L,3.2,_t,0,_t,3.2),L=_t}let P=new St;P.setAttribute("position",new tt(I,3)),P.setAttribute("uv",new tt(C,2)),P.computeVertexNormals(),W(s,R,P)}let d=-1,p=-1;for(let m=0;m<c.len;m+=.5){let g=c.at(m);h(g.x,g.z)&&(d<0&&(d=m),p=m)}d-=2.5,p+=2.5;{let S=[[4.4,.12]];for(let y=0;y<=5;y++){let b=y/5*Math.PI/2;S.push([4.4-.4+.4*Math.cos(b),-1.85+.4-.4*Math.sin(b)])}for(let y=0;y<=5;y++){let b=Math.PI/2+y/5*Math.PI/2;S.push([-(4.4-.4)+.4*Math.cos(b),-1.85+.4-.4*Math.sin(b)])}S.push([-4.4,.12]),W(s,t.girder,wt(c,[...S].reverse(),()=>dt,{s0:d+.3,s1:p-.3,step:1,tile:3})),W(s,t.concDark,wt(c,[[4.3,-.42],[4.3,-.6],[-4.3,-.6],[-4.3,-.42],[4.3,-.42]].reverse(),()=>dt,{s0:d-.9,s1:p+.9,step:2,tile:3}));for(let y of[d,p]){let b=c.at(y),M=c.dir(y),v=1,T=4.4,w=1,A=new Te;A.moveTo(-T+v,-w),A.lineTo(T-v,-w),A.absarc(T-v,-w+v,v,-Math.PI/2,0,!1),A.lineTo(T,w-v),A.absarc(T-v,w-v,v,0,Math.PI/2,!1),A.lineTo(-T+v,w),A.absarc(-T+v,w-v,v,Math.PI/2,Math.PI,!1),A.lineTo(-T,-w+v),A.absarc(-T+v,-w+v,v,Math.PI,Math.PI*1.5,!1);let E=new De(A,{depth:-.5- -1.85,bevelEnabled:!0,bevelSize:.12,bevelThickness:.12,bevelSegments:3,curveSegments:10});E.rotateX(-Math.PI/2),E.translate(0,dt+-1.85,0),E.rotateY(ge(M.dx,M.dz)),E.translate(b.x,0,b.z);let R=E.attributes.uv;for(let I=0;I<R.count;I++)R.setXY(I,R.getX(I)/3,R.getY(I)/3);W(s,t.girder,E.toNonIndexed())}for(let y of[d+.4,p-.4]){let b=c.at(y),M=c.dir(y),v=dt+-1.85-.12;W(s,t.concDark,Nt(9,v-Ht+1.5,1.8,b.x,(v+Ht-1.5)/2,b.z,ge(M.dx,M.dz)+Math.PI/2))}}for(let m of[4.5,-4.5]){let g=c.offset(m,1),_=d-14,x=g.project(c.at(_).x,c.at(_).z).s,S=g.project(c.at(p).x,c.at(p).z).s;for(let b of[1.05,.55])W(s,t.fence,wt(g,[[.025,b-.025],[.025,b+.025],[-.025,b+.025],[-.025,b-.025]],f,{s0:x,s1:S,step:3,closed:!0}));for(let b of Re(g,2,x,S))W(s,t.fence,Nt(.05,1.1,.05,b.x,dt+.55-.4,b.z));let y=g.project(c.at(d+.3).x,c.at(d+.3).z).s;W(s,t.concDark,wt(g,[[.25,-.4],[.25,0],[-.25,0],[-.25,-.4]],()=>dt-.35,{s0:x,s1:Math.min(S,y),step:3})),W(s,t.girder,wt(g,[[.16,-.1],[.16,.05],[-.16,.05],[-.16,-.1]],()=>dt+.12,{s0:Math.min(S,y),s1:S,step:2}))}{let m=Gr(e),g=e.riverS,_=le("#8a867e"),x=Pe,S=(v,T)=>g.project(v,T).lat<vn+.35,y=(v,T,w,A,E=vn+.4,R=vn-3)=>{let I=g.at((v+T)/2),C=g.dir((v+T)/2),L=C.dz,P=-C.dx,N=(E+R)/2;W(s,_,Nt(Math.abs(E-R),A-w,T-v,I.x+L*N,(w+A)/2,I.z+P*N,ge(C.dx,C.dz)))},b=fe(g.at(m.h0).x)-.6;y(m.h0-1.2,m.h0,dt-.9,dt+x),y(m.h1,m.h1+1.2,dt-.9,dt+x),y(m.p0-.1,m.p1+.1,dt-.9,dt+x,vn+.2,vn-2.5),y(m.h0-1.2,m.h1+1.2,dt+x,Math.max(b,dt+x+.6)+.5);let M=26;for(let v of[i,r]){for(let E of[-Ce,Ce]){let R=m.cross(v,E)-.2;for(let I of[[[E,dt-.7],[E,dt+x]],[[E,dt+x],[E,dt-.7]]])W(s,t.dark,wt(v,I,()=>0,{s0:R,s1:R+M,step:1}))}let T=m.cross(v,0);for(let[E,R]of[[dt+x,!1],[dt-.47,!0]]){let I=[],C=T-6;for(let P=C;P<T+M;P+=.5)for(let N=-Ce;N<Ce-.001;N+=Ce/6){let U=(it,X)=>{let _t=v.at(it);return[_t.x+_t.dz*X,_t.z-_t.dx*X]},V=[U(P,N),U(P+.5,N),U(P+.5,N+Ce/6),U(P,N+Ce/6)];if(!V.every(([it,X])=>S(it,X)))continue;let B=V.map(([it,X])=>[it,E,X]),F=R?[0,3,2,0,2,1]:[0,1,2,0,2,3];for(let it of F)I.push(...B[it]);for(let it of[...F].reverse())I.push(...B[it])}let L=new St;L.setAttribute("position",new tt(I,3)),L.computeVertexNormals(),W(s,t.dark,L)}let w=v.at(T+M),A=v.dir(T+M);W(s,t.dark,Nt(2*Ce,x+1,.3,w.x,dt-.7+(x+1)/2,w.z,ge(A.dx,A.dz)))}}{let m=e.sotobori,g=m.offset(-ne,1),_=le("#a29d94"),x=(I,C)=>e.sbY(I,C),S=(I,C)=>{let L=i.project(I,C),P=r.project(I,C);return Math.min(Math.abs(L.lat),Math.abs(P.lat))>2.6||L.dist>30},y=g.project(-8,-40).s,b=g.project(76,22).s,M=-1,v=-1;for(let I=y;I<b;I+=1){let C=g.at(I),L=g.dir(I),P=ge(L.dx,L.dz)+Math.PI/2;if(C.x<14)continue;let N=S(C.x,C.z);N||(M<0&&(M=I),v=I);let U=i.project(C.x,C.z),V=r.project(C.x,C.z);if(!(U.lat<12&&V.lat>-12&&U.dist<30))continue;let F=N?dt-.6:dt+Pe+.2,it=x(C.x,C.z);W(s,_,Nt(1.05,it+.2-F,.7,C.x,(it+.2+F)/2,C.z,P))}if(M>=0){let I=m.project(g.at(M).x,g.at(M).z).s-3,C=m.project(g.at(v).x,g.at(v).z).s+3;for(let L of[[[-ne,dt+Pe+.2],[ne,dt+Pe+.2]],[[ne,dt+Pe+.2],[-ne,dt+Pe+.2]]])W(s,t.dark,wt(m,L,()=>0,{s0:I,s1:C,step:1}));for(let L of[[[ne,dt+Pe+.3],[ne,dt-.7]],[[ne,dt-.7],[ne,dt+Pe+.3]]])W(s,t.dark,wt(m,L,()=>0,{s0:I,s1:C,step:1}))}for(let[I,C]of[[i,-4.9],[r,4.9]]){let L=-1,P=-1;for(let N=0;N<I.len;N+=.5){let U=I.at(N),V={x:U.x+U.dz*C,z:U.z-U.dx*C};if(V.x<-20||V.x>70)continue;let B=m.project(V.x,V.z);B.lat>-ne-.5&&B.lat<ne+.5&&B.dist<12&&(L<0&&(L=N),P=N)}if(L>=0){let N=[[[C,dt+Pe+.3],[C,dt-.7]],[[C,dt-.7],[C,dt+Pe+.3]]];C<0&&N.reverse(),W(s,t.dark,wt(I,N[0],()=>0,{s0:L,s1:P+1,step:1})),W(s,_,wt(I,N[1],()=>0,{s0:L,s1:P+1,step:1,tile:3}))}}let T=ut(14869212,{rough:.5,metal:.3}),w=m.offset(-ne+.25,1),A=w.project(-8,-40).s,E=w.project(76,22).s,R=I=>{let C=w.at(I);return C.x>-15&&C.x<85?x(C.x,C.z):n(C.x,C.z)};W(s,_,wt(w,[[.15,0],[.15,.45],[-.15,.45],[-.15,0],[.15,0]],R,{s0:A,s1:E,step:1.5,tile:3}));for(let I of[1.15,.8])W(s,T,wt(w,[[.035,I-.035],[.035,I+.035],[-.035,I+.035],[-.035,I-.035]],R,{s0:A,s1:E,step:1.5,closed:!0}));for(let I of Re(w,2,A,E))W(s,T,Nt(.07,.75,.07,I.x,R(I.s)+.45+.37,I.z))}}function jf(s,t,e){let n=e.sobuA,i=e.sobuB,r=new Ee(n.pts.map(h=>{let f=i.at(i.project(h[0],h[1]).s);return[(h[0]+f.x)/2,(h[1]+f.z)/2]})).smooth(2,3),o=h=>Xn(r.at(h).x),a=Dt(r,196),l=Dt(r,640);W(s,t.blue,wt(r,[[4.4,-.6],[4.4,-2.6],[-4.4,-2.6],[-4.4,-.6],[4.4,-.6]].reverse(),o,{s0:a,s1:Dt(r,262),step:2,tile:3}));let u=Dt(r,Ti-wi),c=Dt(r,Ti+wi);W(s,t.concDark,wt(r,[[4.4,-.6],[4.4,-1.9],[-4.4,-1.9],[-4.4,-.6],[4.4,-.6]].reverse(),o,{s0:Dt(r,262),s1:u,step:3,tile:3})),W(s,t.concDark,wt(r,[[4.4,-.6],[4.4,-1.9],[-4.4,-1.9],[-4.4,-.6],[4.4,-.6]].reverse(),o,{s0:c,s1:l,step:3,tile:3})),W(s,t.concDark,wt(r,[[3.9,-.6],[3.9,-1.2],[-3.9,-1.2],[-3.9,-.6],[3.9,-.6]].reverse(),o,{s0:u,s1:c,step:3,tile:3}));for(let h of[4.5,-4.5])for(let[f,d]of[[a,u],[c,l]])W(s,t.concDark,wt(r.offset(h,2),[[.15,-.6],[.15,.9],[-.15,.9],[-.15,-.6],[.15,-.6]].reverse(),o,{s0:f,s1:d,step:3,tile:3}));for(let h of Re(r,16,Dt(r,262),l)){if(Math.abs(h.x-Ti)<wi+3)continue;let f=o(h.s)-2.6;W(s,t.concDark,Nt(8,f-3,1.6,h.x,(f+3)/2,h.z,ge(h.dx,h.dz)+Math.PI/2))}{let h=Dt(r,Ti),f=wi,d=o(h),p=4.25,m=r.at(h-f),g=r.at(h+f),_=(g.x-m.x)/(2*f),x=(g.z-m.z)/(2*f),S=x,y=-_,b=(I,C,L)=>new D(m.x+_*2*f*I+S*C,d+L,m.z+x*2*f*I+y*C),M=new D(S,0,y),v=t.archGreen,T=I=>4*I*(1-I),w=I=>.4+6.3*T(I),A=I=>.4+1.5+7.6*T(I),E=16;for(let I of[p,-p]){W(s,v,de(b(-.012,I,-.8),b(1.012,I,-.8),.6,2.4,M)),W(s,v,de(b(-.012,I,.42),b(1.012,I,.42),.85,.1,M));for(let C=0;C<=E*2;C++){let L=C/(E*2);W(s,v,de(b(L,I+Math.sign(I)*.33,-1.95),b(L,I+Math.sign(I)*.33,.35),.12,.08,M))}for(let C=0;C<E;C++){let L=C/E,P=(C+1)/E;W(s,v,de(b(L,I,A(L)),b(P,I,A(P)),.62,.62,M)),W(s,v,de(b(L,I,w(L)),b(P,I,w(P)),.58,.55,M));let[N,U]=C%2?[L,P]:[P,L];W(s,v,de(b(N,I,A(N)-.2),b(U,I,w(U)+.2),.32,.22,M)),C>0&&W(s,v,de(b(L,I,w(L)),b(L,I,A(L)),.36,.26,M)),C>0&&W(s,v,de(b(L,I,.45),b(L,I,w(L)-.2),.22,.18,M))}for(let C of[0,1])W(s,v,de(b(C,I,-.6),b(C,I,A(C)+.3),.8,.9,M))}for(let I=1;I<E;I++){let C=I/E,L=(I+1)/E;w(C)<5.6||(W(s,v,de(b(C,p,A(C)),b(C,-p,A(C)),.4,.45,M.clone().set(_,0,x))),W(s,v,de(b(C,p,w(C)),b(C,-p,w(C)),.3,.35,M.clone().set(_,0,x))),w(L)>=5.6&&(W(s,v,de(b(C,p,A(C)),b(L,-p,A(L)),.2,.18,M.clone().set(_,0,x))),W(s,v,de(b(C,-p,A(C)),b(L,p,A(L)),.2,.18,M.clone().set(_,0,x)))))}for(let I of[3/E,1-3/E]){let C=new D(_,0,x);W(s,v,de(b(I,p,w(I)-.6),b(I,-p,w(I)-.6),.35,1.1,C));for(let L of[p,-p])W(s,v,de(b(I,L,w(I)-2.2),b(I,L-Math.sign(L)*1.6,w(I)-.6),.25,.2,C))}for(let I=0;I<=E;I++){let C=I/E;W(s,v,de(b(C,p,-1.4),b(C,-p,-1.4),.3,1,new D(_,0,x)))}let R=le("#8f877b",!1);for(let[I,C]of[[0,-1],[1,1]]){let L=b(I,0,0),P=ge(_,x)+Math.PI/2,N=L.x+_*C*1.6,U=L.z+x*C*1.6;W(s,R,Nt(11.2,d-2.6,4.4,N,(d-2.6)/2,U,P)),W(s,R,Nt(11.8,.5,5,N,d-2.6+.1,U,P))}}for(let h of[n,i])Vr(s,t,h,Dt(h,60),Dt(h,640),f=>Xn(h.at(f).x),{detail:!0});{let h=Dt(r,70),f=Dt(r,196);W(s,t.concDark,wt(r,[[4.4,-.6],[4.4,-1.7],[-4.4,-1.7],[-4.4,-.6],[4.4,-.6]].reverse(),o,{s0:h,s1:f,step:2,tile:3}));for(let d of[4.5,-4.5])W(s,t.concDark,wt(r.offset(d,2),[[.15,-.6],[.15,.9],[-.15,.9],[-.15,-.6],[.15,-.6]].reverse(),o,{s0:h,s1:f,step:3,tile:3}));for(let d of Re(r,14,h+10,f-4)){let p=o(d.s)-1.7,m=fe(d.x)-1;p-m>.5&&W(s,t.concDark,Nt(1.4,p-m,1.4,d.x,(p+m)/2,d.z))}}}function al(s,t,e,n,i,r,o=1.5){let a=e/2,l=(a*a+i*i)/(2*i),u=n+i-l,c=new Te;c.moveTo(-s/2,0),c.lineTo(-e/2,0),c.lineTo(-e/2,n),c.absarc(0,u,l,Math.atan2(n-u,-a),Math.atan2(n-u,a),!0),c.lineTo(e/2,0),c.lineTo(s/2,0),c.lineTo(s/2,t),c.lineTo(-s/2,t),c.closePath();let h=new De(c,{depth:r,bevelEnabled:!1,curveSegments:12});h.translate(0,0,-r/2);let f=h.attributes.position,d=h.attributes.uv,p=h.attributes.normal;for(let m=0;m<f.count;m++){let g=Math.abs(p.getZ(m));d.setXY(m,(g>.5?f.getX(m):f.getX(m)+f.getZ(m))/o,f.getY(m)/o)}return h}var ce=(s,t,e,n,i)=>(s.rotateY(i),s.translate(t,e,n),s);function Qf(s,t,e,n){let i=new Ee(e.chuoN.pts.map(h=>{let f=e.chuoS.at(e.chuoS.project(h[0],h[1]).s);return[(h[0]+f.x)/2,(h[1]+f.z)/2]})).smooth(2,3),r=h=>fe(i.at(h).x),o=Dt(i,300),a=Dt(i,560),l=le("#9a9286",!1),u=ut(2827810,{rough:.8});W(s,t.brick,wt(i,[[5.2,-.4],[5.2,-1.2],[-5.2,-1.2],[-5.2,-.4],[5.2,-.4]].reverse(),r,{s0:o,s1:a,step:3,tile:4}));let c=10.5;for(let h of Re(i,c,o+c/2,a-c/2)){let f=r(h.s)-1.2,d=Math.min(n(h.x,h.z),f-4)-.3,p=f-d,m=ge(h.dx,h.dz)+Math.PI/2;for(let g of[5.3,-5.3]){let _=h.x+h.dz*g,x=h.z-h.dx*g;W(s,t.brick,ce(al(c,p,7.2,Math.min(p-1,5.4)-3.6,3.6,.9),_,d,x,m)),W(s,u,ce(new Rt(7.2,Math.min(p-1,5.4),.2),_-h.dz*Math.sign(g)*.6,d+Math.min(p-1,5.4)/2,x+h.dx*Math.sign(g)*.6,m)),W(s,t.brick,ce(new Rt(1.2,p,.5),_+h.dx*c/2+h.dz*Math.sign(g)*.35,d+p/2,x+h.dz*c/2-h.dx*Math.sign(g)*.35,m)),W(s,l,ce(new Rt(c,.25,1.1),_,d+Math.min(p-1,5.4)-3.6,x,m)),W(s,l,ce(new Rt(c,.4,1.3),_,f-.1,x,m))}}}function td(s,t,e){let n=[[299,136],[289,158],[293,162],[301,168],[304,170],[314,147],[311,144],[303,139]],i=0,r=0;for(let b of n)i+=b[0],r+=b[1];i/=n.length,r/=n.length;let o=-10/26,a=24/26,l=a,u=-o,c=4.9,h=34,f=15,d=Math.atan2(o,a),p=le("#8a8172",!1),m=le("#a39b8e",!1),g=(b,M)=>({x:i+o*b+l*M,z:r+a*b+u*M}),_=g(0,0);W(s,p,ce(new Rt(f,1.1,h),_.x,c-.6,_.z,d)),W(s,ut(14473940,{map:"asphalt_02",rough:.9}),ce(new Rt(f-5,.12,h),_.x,c,_.z,d));let x=24,S=2.6,y=Ht+.4;for(let b of[-1,1]){let M=b*(f/2-.3),v=g(0,M);W(s,p,ce(al(x+6,c-.1-(Ht-.5),x,y-(Ht-.5),S,.6,1.2),v.x,Ht-.5,v.z,d+Math.PI/2));for(let T=0;T<=14;T++){let w=T/14,A=-x/2+x*w,E=y+S*(1-Math.pow(2*w-1,2)),R=g(A,M+b*.05);W(s,m,ce(new Rt(.65,.5,1.9),R.x,E+.25,R.z,d))}for(let T=-h/2+.6;T<=h/2-.6;T+=1.1){let w=g(T,M);W(s,m,ce(new Rt(.3,.8,.3),w.x,c+.4,w.z,d))}{let T=g(0,M);W(s,m,ce(new Rt(.4,.22,h),T.x,c+.9,T.z,d))}for(let T of[-h/2+1,h/2-1]){let w=g(T,M);W(s,m,ce(new Rt(1,1.5,1),w.x,c+.75,w.z,d));let A=new Zt(.07,.1,3.4,8);A.translate(w.x,c+1.5+1.7,w.z),W(s,t.steel,A)}}{let b=[],M=[];for(let w=0;w<=16;w++){let A=w/16,E=-x/2+x*A,R=y+S*(1-Math.pow(2*A-1,2));for(let I of[-f/2+.3,f/2-.3]){let C=g(E,I);b.push(C.x,R,C.z)}}for(let w=0;w<16;w++){let A=w*2;M.push(A,A+2,A+1,A+1,A+2,A+3)}let T=new St;T.setAttribute("position",new tt(b,3)),T.setIndex(M),T.computeVertexNormals(),T.attributes.normal.getY(0)>0&&(T.setIndex(M.map((w,A)=>M[A-A%3+[0,2,1][A%3]])),T.computeVertexNormals()),W(s,p,T.toNonIndexed())}for(let[b,M]of[[[290,131],[283,154]],[[318,149],[309,175]]]){let v=Math.hypot(M[0]-b[0],M[1]-b[1]),T=(b[0]+M[0])/2,w=(b[1]+M[1])/2,A=Math.atan2(M[0]-b[0],M[1]-b[1]);W(s,t.blue,ce(new Rt(2.6,1.1,v+4),T,4.2,w,A));for(let E of[-1.2,1.2]){let R=new Zt(.35,.35,v+4,10);R.rotateX(Math.PI/2),W(s,t.galv,ce(R,T+Math.cos(A)*E,5.1,w-Math.sin(A)*E,A))}}}function ll(s,t){let e=new qt,n=new Map,i=Zf(),r=o=>a=>fe(o.at(a).x);for(let o of[s.chuoN,s.chuoS])Vr(n,i,o,Dt(o,-140),Dt(o,560),r(o),{detail:!0});for(let o of[s.sobuA,s.sobuB])Vr(n,i,o,Dt(o,-140),Dt(o,62),r(o));if(Jf(n,i,s,e),s.platforms.find(a=>a.some(l=>l[1]<10))){let l=s.chuoN.at(Dt(s.chuoN,34)),u=s.sobuA.at(Dt(s.sobuA,34)),c=(l.z+u.z)/2,h=s.chuoN.dir(Dt(s.chuoN,34)),f=ge(h.dx,h.dz),d=ee(128,128,(x,S,y)=>{x.fillStyle="#e7e5de",x.fillRect(0,0,S,y);for(let b=0;b<y;b+=8)x.fillStyle="rgba(0,0,0,.18)",x.fillRect(0,b,S,1.5),x.fillStyle="rgba(255,255,255,.3)",x.fillRect(0,b+2,S,1);Kt(x,S,y,{streaks:.6,stains:.4,seed:91})},{repeat:!0,rough:.85}),p=9.2,m=new Rt(4.6,p,9),g=m.attributes.position,_=m.attributes.uv;for(let x=0;x<g.count;x++)_.setXY(x,(g.getX(x)+g.getZ(x))/4.2,g.getY(x)/3.1);W(n,d,ce(m,34,se+p/2,c,f));{let x=[-2.3,0,0,2.3,0,0,0,1.5,0],S=new St;S.setAttribute("position",new tt(x,3)),S.computeVertexNormals(),S.setAttribute("uv",new tt(new Float32Array(6),2));for(let y of[-4.5,4.5]){let b=S.clone();b.translate(0,0,y),W(n,d,ce(b,34,se+p,c,f))}}for(let x of[-1,1]){let S=new Rt(2.85,.1,9.8);S.rotateZ(x*.58),S.translate(x*1.2,0,0),W(n,i.canopyRoof,ce(S,34,se+p+.8,c,f))}}So(n,i,[s.chuoN,s.sobuA,s.sobuB,s.chuoS],Dt(s.chuoN,-130),Dt(s.chuoN,62),o=>fe(o),48,s.chuoN,"beam"),So(n,i,[s.chuoN,s.chuoS],Dt(s.chuoN,100),Dt(s.chuoN,520),o=>fe(o),50,s.chuoN,"beam"),So(n,i,[s.sobuA,s.sobuB],Dt(s.sobuA,100),Dt(s.sobuA,600),ol,50,s.sobuA,"beam"),Kf(n,i,s,t),jf(n,i,s),Qf(n,i,s,t),td(n,i,s);{let o=s.riverS.offset(-1.9,1),a=o.project(-30,8).s,l=o.project(210,110).s,u=ut(4016964,{rough:.6,metal:.35}),c=f=>fe(o.at(f).x)-.55;W(n,i.concDark,wt(o,[[.2,0],[.2,.35],[-.2,.35],[-.2,0]],c,{s0:a,s1:l,step:3,tile:2}));for(let f of[1.15,.75])W(n,u,wt(o,[[.03,f-.03],[.03,f+.03],[-.03,f+.03],[-.03,f-.03]],c,{s0:a,s1:l,step:3}));for(let f of Re(o,1.8,a,l))W(n,u,Nt(.05,1.15,.05,f.x,c(f.s)+.35+.4,f.z));let h=ut(9212047,{rough:.45,metal:.55});for(let f of Re(o,44,a+10,l)){let d=c(f.s),p=new Zt(.16,.2,8.6,10);p.translate(f.x,d+4.3,f.z),W(n,h,p),W(n,i.concDark,Nt(.9,.6,.9,f.x,d+.2,f.z));let m=s.chuoN.at(s.chuoN.project(f.x,f.z).s);W(n,h,He(new D(f.x,d+7.2,f.z),new D(m.x,d+7.2,m.z),.06,6)),W(n,h,He(new D(f.x,d+5.8,f.z),new D(m.x,d+7.1,m.z),.04,5)),W(n,i.galv,Nt(.5,.5,.4,f.x,d+2.2,f.z))}}for(let[o,a]of n)Ue(e,o,a,800);return e.traverse(o=>{o instanceof Et&&(o.castShadow=!0,o.receiveShadow=!0)}),e}var To=["flats","office","tile","panel","old","hotel","grid","band"],cl={flats:[3.4,3],office:[3.2,3.9],tile:[2.7,3.3],panel:[3,3.1],old:[2.6,3.1],hotel:[2.9,3.05],grid:[3.2,3.8],band:[3.6,3.5]},ed={flats:{lit:.06,blind:.55,depth:1.4},office:{lit:.3,blind:.35,depth:2},tile:{lit:.12,blind:.4,depth:1.3},panel:{lit:.1,blind:.5,depth:1.4},old:{lit:.12,blind:.45,depth:1.3},hotel:{lit:.14,blind:.7,depth:1.6},grid:{lit:.28,blind:.3,depth:2},band:{lit:.22,blind:.4,depth:1.8}},ht=512,Q=ht/4;function ul(s,t){let e=document.createElement("canvas");e.width=e.height=ht;let n=document.createElement("canvas");n.width=n.height=ht;let i=e.getContext("2d"),r=n.getContext("2d"),o=Gt(t);r.fillStyle="#fff",r.fillRect(0,0,ht,ht);let a=(p,m,g,_)=>{let x=o(),S=i.createLinearGradient(0,m,0,m+_);S.addColorStop(0,`rgb(${120+x*30|0},${130+x*30|0},${140+x*28|0})`),S.addColorStop(1,`rgb(${92+x*26|0},${100+x*26|0},${108+x*24|0})`),i.fillStyle=S,i.fillRect(p,m,g,_),o()<.4&&(i.fillStyle=`rgba(232,228,216,${.5+o()*.3})`,i.fillRect(p,m,g,_*(.15+o()*.5))),r.fillStyle="#000",r.fillRect(p,m,g,_)},l=(p,m,g,_,x)=>{i.fillStyle=x,i.fillRect(p,m,g,_),r.fillStyle="#fff",r.fillRect(p,m,g,_)},u=(p,m)=>{for(let g=0;g<p;g++)i.fillStyle=`rgba(${o()<.5?"0,0,0":"255,255,255"},${o()*m})`,i.fillRect(o()*ht,o()*ht,2,2)},c=o()<.5?"#b4b8bb":"#8a8e90";if(s==="flats"){i.fillStyle="#ebe8e1",i.fillRect(0,0,ht,ht),u(1200,.03);let p=t%2===0;for(let m=0;m<4;m++){let g=m*Q;i.fillStyle="#7d8288",i.fillRect(0,g+8,ht,Q-44);for(let _=0;_<4;_++){let x=_*Q;a(x+12,g+14,Q-24,Q-62),l(x+Q/2-2,g+14,4,Q-62,c),l(x+12,g+12,Q-24,3,c),l(x,g+8,7,Q-40,"#d9d6ce")}if(p){i.fillStyle="rgba(168,184,196,.85)",i.fillRect(0,g+Q-38,ht,32);for(let _=0;_<8;_++)i.fillStyle="#c8ccd0",i.fillRect(_*Q/2,g+Q-38,2,32);i.fillStyle="#d4d8dc",i.fillRect(0,g+Q-40,ht,4)}else{i.fillStyle="#f2f0ea",i.fillRect(0,g+Q-38,ht,32),i.fillStyle="rgba(0,0,0,.06)";for(let _=0;_<4;_++)i.fillRect(_*Q,g+Q-38,1.5,32)}i.fillStyle="rgba(0,0,0,.2)",i.fillRect(0,g+Q-38,ht,3),i.fillStyle="rgba(0,0,0,.28)",i.fillRect(0,g+Q-5,ht,5);for(let _=0;_<4;_++)o()<.5&&(i.fillStyle="#d2d0c8",i.fillRect(_*Q+Q-48,g+Q-60,34,22),i.fillStyle="#9a9892",i.fillRect(_*Q+Q-44,g+Q-56,14,14))}}else if(s==="office"){i.fillStyle="#e2e0da",i.fillRect(0,0,ht,ht),u(1e3,.03);for(let p=0;p<4;p++){let m=p*Q,g=m+Q*.3,_=Q*.5;for(let x=0;x<16;x++)i.fillStyle="rgba(0,0,0,.07)",i.fillRect(x*Q/4,m,1.5,g-m-4),i.fillRect(x*Q/4,g+_+4,1.5,m+Q-g-_-4);l(0,g-4,ht,_+8,c);for(let x=0;x<8;x++)a(x*Q/2+3,g+2,Q/2-6,_-4);i.fillStyle="rgba(0,0,0,.25)",i.fillRect(0,g-4,ht,4),i.fillStyle="rgba(255,255,255,.3)",i.fillRect(0,g+_+4,ht,3)}}else if(s==="tile"){i.fillStyle="#d6ccba",i.fillRect(0,0,ht,ht);for(let p=0;p<ht;p+=4)i.fillStyle="rgba(0,0,0,.06)",i.fillRect(0,p,ht,1);for(let p=0;p<ht;p+=4)for(let m=p/4%2*5;m<ht;m+=10)i.fillStyle="rgba(0,0,0,.035)",i.fillRect(m,p,1,4);for(let p=0;p<3e3;p++){let m=o();i.fillStyle=`rgba(${m<.5?"90,70,50":"255,250,240"},${o()*.06})`,i.fillRect(o()*ht,(o()*ht/4|0)*4,9,3)}for(let p=0;p<4;p++){let m=p*Q,g=m+Q*.26,_=Q*.5;for(let x=0;x<4;x++){let S=Q*.7,y=x*Q+(Q-S)/2;l(y-4,g-4,S+8,_+8,c),a(y,g,S/2-2,_*.78),a(y+S/2+2,g,S/2-2,_*.78),a(y,g+_*.82,S,_*.18),i.fillStyle="rgba(20,22,24,.4)",i.fillRect(y,g,S,5),i.fillStyle="#c8bca6",i.fillRect(y-8,g+_+4,S+16,6)}}}else if(s==="panel"){i.fillStyle="#e4e2e6",i.fillRect(0,0,ht,ht),u(1500,.035);for(let p=0;p<ht;p+=Q/2)i.fillStyle="rgba(0,0,0,.09)",i.fillRect(p,0,1.5,ht);for(let p=0;p<ht;p+=Q/2)i.fillStyle="rgba(0,0,0,.08)",i.fillRect(0,p,ht,1.5);for(let p=0;p<4;p++){let m=p*Q;for(let g=0;g<4;g++){let _=1+(o()<.6?1:0);for(let x=0;x<_;x++){let S=Q*(.14+o()*.06),y=g*Q+Q*(_===1?.43:.18+x*.46)+(o()-.5)*6,b=m+Q*.16,M=Q*.68;l(y-3,b-3,S+6,M+6,c),a(y,b,S,M),i.fillStyle="rgba(20,22,24,.35)",i.fillRect(y,b,S,6)}}}}else if(s==="old"){i.fillStyle="#d8d2c6",i.fillRect(0,0,ht,ht),u(2500,.05);for(let p=0;p<4;p++){let m=p*Q;for(let g=0;g<4;g++){if(o()<.08)continue;let _=Q*(.5+o()*.15),x=g*Q+(Q-_)/2,S=m+Q*.24,y=Q*.48;if(l(x-4,S-4,_+8,y+8,c),a(x,S,_/2-1.5,y),a(x+_/2+1.5,S,_/2-1.5,y),i.fillStyle="rgba(20,22,24,.45)",i.fillRect(x,S,_,y*.14),i.fillStyle="rgba(255,255,255,.35)",i.fillRect(x-6,S+y+4,_+12,4),o()<.35&&(i.fillStyle="#c4c3bd",i.fillRect(x+_+8,S+y*.55,30,20),i.fillStyle="#8a8985",i.fillRect(x+_+10,S+y*.55+4,12,12)),o()<.35){let b=i.createLinearGradient(0,S+y,0,S+y+44);b.addColorStop(0,"rgba(70,66,60,.16)"),b.addColorStop(1,"rgba(70,66,60,0)"),i.fillStyle=b,i.fillRect(x+o()*_,S+y+8,2.5,44)}}i.fillStyle="rgba(60,55,50,.12)",i.fillRect(0,m+Q-5,ht,5)}}else if(s==="hotel"){i.fillStyle="#f0efea",i.fillRect(0,0,ht,ht),u(900,.025);for(let p=0;p<4;p++){let m=p*Q;for(let g=0;g<4;g++){let _=Q*.42,x=g*Q+(Q-_)/2,S=m+Q*.3,y=Q*.42;l(x-3,S-3,_+6,y+6,"#c0c2c4"),a(x,S,_,y),i.fillStyle="rgba(20,22,24,.35)",i.fillRect(x,S,_,5),i.fillRect(x,S,4,y)}}for(let p=0;p<=4;p+=2)i.fillStyle="rgba(0,0,0,.08)",i.fillRect(p*Q-3,0,6,ht)}else if(s==="grid"){i.fillStyle="#d4d6d8",i.fillRect(0,0,ht,ht),u(1200,.04);for(let p=0;p<4;p++)for(let m=0;m<4;m++){let g=m*Q,_=p*Q;a(g+16,_+14,Q-32,Q-40),l(g+Q/2-2,_+14,4,Q-40,"#6a6e72"),i.fillStyle="rgba(0,0,0,.4)",i.fillRect(g+16,_+14,Q-32,6),i.fillRect(g+16,_+14,5,Q-40),i.fillStyle="rgba(255,255,255,.15)",i.fillRect(g+12,_+Q-26,Q-24,4)}}else{i.fillStyle="#eeeeec",i.fillRect(0,0,ht,ht),u(800,.025);for(let p=0;p<4;p++){let m=p*Q,g=m+Q*.22,_=Q*.6;for(let x=0;x<12;x++)a(x*ht/12+2,g,ht/12-4,_);for(let x=0;x<=12;x++)l(x*ht/12-2,g,4,_,"#9ea4a8");i.fillStyle="rgba(0,0,0,.3)",i.fillRect(0,g,ht,8),i.fillStyle="#f6f6f4",i.fillRect(0,m+Q-14,ht,10),i.fillStyle="rgba(0,0,0,.25)",i.fillRect(0,m+Q-4,ht,4)}}Kt(i,ht,ht,{streaks:s==="old"?.25:s==="tile"?.12:.05,stains:s==="old"?.15:.03,cracks:0,seed:t+3});let h=i.getImageData(0,0,ht,ht),f=r.getImageData(0,0,ht,ht).data;for(let p=0;p<ht*ht;p++)h.data[p*4+3]=128+(f[p*4]>>1);i.putImageData(h,0,0);let d=new Me(e);return d.colorSpace=Bt,d.wrapS=d.wrapT=pe,d.anisotropy=8,d.name="win:"+s+t,d.premultiplyAlpha=!1,d}function hl(s){let t=ed[s];return{winBays:4,winStoreys:4,winLit:t.lit,winBlind:t.blind,winDepth:t.depth}}function fl(s){let t=0;for(let e=0;e<s.length-1;e++)t+=s[e][0]*s[e+1][1]-s[e+1][0]*s[e][1];return t/2}var pt=(s,t,e=0)=>Math.abs(Math.sin(s*12.9898+t*78.233+e*37.719)*43758.5453)%1;function nd(){let s=document.createElement("canvas");s.width=512,s.height=256;let t=s.getContext("2d"),e=Gt(77),n=["#f2f0ea","#b8312a","#1f4f8a","#e8c330","#2f6a3c","#eeeeee","#d8641f","#3a3a3a"];for(let o=0;o<8;o++){let a=o*64;t.fillStyle=n[o],t.fillRect(a+3,2,58,252),t.strokeStyle="rgba(0,0,0,.4)",t.lineWidth=3,t.strokeRect(a+4,3,56,250);let l=o===0||o===5||o===3?"#2a2a2a":"#f4f2ea";t.fillStyle=l;for(let u=18;u<236;u+=30){let c=3+Math.floor(e()*4);for(let h=0;h<c;h++)e()<.5?t.fillRect(a+14+e()*24,u+e()*18,14+e()*14,3):t.fillRect(a+16+e()*28,u+e()*6,3,10+e()*14)}}let i=new Me(s);i.colorSpace=Bt;let r=new Jt({map:i,roughness:.6,side:xe});return r.userData.weather=.15,r}function id(){let e=document.createElement("canvas");e.width=512,e.height=384;let n=e.getContext("2d"),i=Gt(303),r=["#b8312a","#1f4f8a","#2f6a3c","#e8c330","#3a3a3a","#d8641f","#f2f0ea","#6a3a6a"],o=u=>(2-u)*128;{let u=o(0);n.fillStyle="#c8c6c0",n.fillRect(0,u,512,128);for(let c=0;c<4;c++){let h=c*128,f=r[Math.floor(i()*r.length)];n.fillStyle=f,n.fillRect(h+2,u+2,124,22),n.fillStyle=f==="#f2f0ea"||f==="#e8c330"?"#2a2a2a":"#f4f2ea";for(let p=0;p<5+i()*4;p++)n.fillRect(h+10+p*12+i()*3,u+7,8,3),n.fillRect(h+12+p*12,u+9+i()*4,3,8);let d=n.createLinearGradient(0,u+30,0,u+128);d.addColorStop(0,"#8c867a"),d.addColorStop(1,"#5a564e"),n.fillStyle=d,n.fillRect(h+6,u+34,116,90);for(let p=0;p<14;p++)n.fillStyle=`hsl(${i()*360|0},${30+i()*40|0}%,${45+i()*30|0}%)`,n.fillRect(h+10+i()*100,u+60+i()*50,6+i()*10,8+i()*14);if(n.fillStyle="rgba(255,245,225,.5)",n.fillRect(h+6,u+34,116,5),i()<.5){n.fillStyle=f;for(let p=0;p<8;p++)n.fillStyle=p%2?f:"#f2f0ea",n.fillRect(h+6+p*14.5,u+24,14.5,10)}n.fillStyle="#b0b2b4",n.fillRect(h+62,u+34,3,90),n.fillStyle="rgba(255,255,255,.12)",n.fillRect(h+8,u+36,40,86)}}{let u=o(1);n.fillStyle="#c4c8cc",n.fillRect(0,u,512,128);for(let c=0;c<8;c++){let h=c*64,f=n.createLinearGradient(0,u+10,0,u+128);f.addColorStop(0,"#5a5e60"),f.addColorStop(.5,"#8a8274"),f.addColorStop(1,"#4a4844"),n.fillStyle=f,n.fillRect(h+3,u+10,58,116),n.fillStyle="rgba(255,240,210,.55)",n.fillRect(h+3,u+10,58,6),i()<.5&&(n.fillStyle=`rgba(${180+i()*60|0},${170+i()*50|0},${150+i()*40|0},.5)`,n.fillRect(h+8+i()*20,u+70+i()*20,20+i()*20,30)),n.fillStyle="rgba(255,255,255,.12)",n.fillRect(h+3,u+10,58*.4,116)}n.fillStyle="#d0d4d8",n.fillRect(0,u,512,10)}{let u=o(2);n.fillStyle="#b4b2ac",n.fillRect(0,u,512,128);for(let c=0;c<4;c++){let h=c*128,f=i();if(f<.5){n.fillStyle="#a8aaac",n.fillRect(h+6,u+20,116,108);for(let d=u+20;d<u+128;d+=4)n.fillStyle="rgba(0,0,0,.12)",n.fillRect(h+6,d,116,1.5)}else if(f<.8)n.fillStyle="#3a3c3e",n.fillRect(h+40,u+30,44,98),n.fillStyle="#8a8c8e",n.fillRect(h+44,u+34,36,90);else{n.fillStyle="#e8e8e4",n.fillRect(h+30,u+40,34,88),n.fillStyle="#3a6aa8",n.fillRect(h+33,u+44,28,40);for(let d=0;d<6;d++)n.fillStyle=`hsl(${i()*360|0},60%,55%)`,n.fillRect(h+35+d%3*8,u+48+Math.floor(d/3)*14,6,10)}n.fillStyle="rgba(0,0,0,.25)",n.fillRect(h,u+12,128,4)}}let a=new Me(e);a.colorSpace=Bt,a.wrapS=pe,a.anisotropy=8;let l=new Jt({map:a,roughness:.3,metalness:.05,emissive:new xt(.2,.18,.15),emissiveMap:a});return l.name="lobby",l.userData.weather=0,l}function rd(s,t){let n=document.createElement("canvas");n.width=512,n.height=512;let i=n.getContext("2d"),r=Gt(t),o=512,a=512,l=a/4,u=()=>{let h=r();return h<.2?`rgb(${160+r()*25|0},${166+r()*25|0},${172+r()*25|0})`:`rgb(${108+h*30|0},${116+h*30|0},${124+h*30|0})`};if(s==="glass"){i.fillStyle="#38434b",i.fillRect(0,0,o,a);for(let h=0;h<4;h++)for(let f=0;f<8;f++){let d=f*o/8,p=h*l,m=r();i.fillStyle=`rgb(${52+m*8|0},${63+m*8|0},${72+m*9|0})`,i.fillRect(d+2,p+3,o/8-4,l-6),r()<.015&&(i.fillStyle="rgba(120,124,120,.25)",i.fillRect(d+2,p+3,o/8-4,(l-6)*(.3+r()*.5)))}for(let h=0;h<4;h++)i.fillStyle="rgb(112,122,128)",i.fillRect(0,h*l+l-9,o,7);for(let h=0;h<=8;h++)i.fillStyle="rgba(150,158,164,.5)",i.fillRect(h*o/8-1,0,2,a)}else if(s==="wood"){let h=t%3===0;if(i.fillStyle="#ddd6c8",i.fillRect(0,0,o,a),h)for(let f=0;f<o;f+=6)i.fillStyle="rgba(0,0,0,.08)",i.fillRect(f,0,2,a),i.fillStyle="rgba(255,255,255,.08)",i.fillRect(f+3,0,1,a);else for(let f=0;f<2500;f++)i.fillStyle=`rgba(${r()<.5?"0,0,0":"255,255,255"},${r()*.06})`,i.fillRect(r()*o,r()*a,3,3);for(let f=0;f<4;f++){let d=f*l;for(let p=0;p<4;p++){let m=p*o/4,g=r();if(g<.35){let _=o/4*.6,x=m+(o/4-_)/2,S=d+l*.3,y=l*.35;i.fillStyle="#b4b6b4",i.fillRect(x-3,S-3,_+6,y+6),i.fillStyle=r()<.5?"#c8ccc8":"#8e969c",i.fillRect(x,S,_,y),i.fillStyle="#a2a4a2",i.fillRect(x+_/2-1.5,S,3,y);for(let M=x+6;M<x+_;M+=8)i.fillStyle="rgba(90,90,88,.5)",i.fillRect(M,S,1.5,y);let b=i.createLinearGradient(0,S+y,0,S+y+50);b.addColorStop(0,"rgba(60,56,50,.22)"),b.addColorStop(1,"rgba(60,56,50,0)"),i.fillStyle=b,i.fillRect(x+r()*_,S+y+4,3,50)}else if(g<.6){let _=o/4*.7,x=m+(o/4-_)/2,S=d+l*.12,y=l*.72;i.fillStyle="#a8aaa8",i.fillRect(x-3,S-3,_+6,y+6),i.fillStyle="#6e767c",i.fillRect(x,S,_,y),r()<.6&&(i.fillStyle="rgba(225,220,205,.85)",i.fillRect(x,S,_*.5,y)),i.fillStyle="#9a9c9a",i.fillRect(x+_/2-1.5,S,3,y)}else g<.7&&(i.fillStyle="#8a8c8a",i.fillRect(m+o/8-8,d+l*.3,16,16))}i.fillStyle="rgba(50,46,40,.18)",i.fillRect(0,d+l-4,o,4)}Kt(i,o,a,{streaks:.35,stains:.22,cracks:h?0:.15,seed:t+3})}else{let h=s==="tile"?"#d8cfbe":s==="old"?"#d2ccbf":s==="flats"?"#e6e3dc":"#dcd9d2";if(i.fillStyle=h,i.fillRect(0,0,o,a),s==="tile"||s==="old")for(let f=0;f<a;f+=6)i.fillStyle="rgba(0,0,0,.05)",i.fillRect(0,f,o,1);for(let f=0;f<1500;f++)i.fillStyle=`rgba(${r()<.5?"0,0,0":"255,255,255"},${r()*.025})`,i.fillRect(r()*o,r()*a,2,2);for(let f=0;f<4;f++){let d=f*l;if(s==="flats"){i.fillStyle="#8c9196",i.fillRect(0,d+6,o,l-40);for(let p=0;p<4;p++){let m=p*o/4;i.fillStyle=u(),i.fillRect(m+14,d+12,o/4-28,l-56),i.fillStyle="rgba(230,230,225,.8)",i.fillRect(m+o/8-2,d+12,4,l-56),r()<.35&&(i.fillStyle="rgba(235,230,215,.85)",i.fillRect(m+14,d+12,(o/4-28)*.5,l-56)),i.fillStyle="#d9d6ce",i.fillRect(m,d+6,6,l-40)}if(t%2===0){i.fillStyle="rgba(176,192,204,.8)",i.fillRect(0,d+l-36,o,32);for(let p=0;p<8;p++)i.fillStyle="rgba(200,206,210,.9)",i.fillRect(p*o/8,d+l-36,2,32);i.fillStyle="#d4d8dc",i.fillRect(0,d+l-38,o,4)}else i.fillStyle="#f0eee8",i.fillRect(0,d+l-36,o,32);i.fillStyle="rgba(0,0,0,.18)",i.fillRect(0,d+l-36,o,3),i.fillStyle="rgba(0,0,0,.25)",i.fillRect(0,d+l-4,o,4);for(let p=0;p<4;p++)r()<.5&&(i.fillStyle="#cfcdc6",i.fillRect(p*o/4+o/4-46,d+l-58,34,22))}else if(s==="office"){let p=d+l*.28,m=l*.5;i.fillStyle="#b8bdc2",i.fillRect(0,p-3,o,m+6);for(let g=0;g<16;g++)i.fillStyle="rgba(0,0,0,.07)",i.fillRect(g*o/16,d,1.5,p-d-3),i.fillRect(g*o/16,p+m+3,1.5,d+l-p-m-3);i.fillStyle="rgba(0,0,0,.06)",i.fillRect(0,d+(p-d)*.5,o,1.5),i.fillStyle="rgba(20,22,24,.4)",i.fillRect(0,p-3,o,8);for(let g=0;g<8;g++)i.fillStyle=u(),i.fillRect(g*o/8+3,p+5,o/8-6,m-5),r()<.3&&(i.fillStyle="rgba(235,232,222,.75)",i.fillRect(g*o/8+3,p,o/8-6,m*(.15+r()*.5)));i.fillStyle="rgba(255,255,255,.12)",i.fillRect(0,p,o,4),i.fillStyle="rgba(60,55,50,.15)",i.fillRect(0,d+l-5,o,5)}else{for(let p=0;p<4;p++){if(s==="old"&&r()<.1)continue;let m=o/4*.58,g=p*o/4+(o/4-m)/2,_=d+l*.24,x=l*.48;if(i.fillStyle="#a9aca9",i.fillRect(g-4,_-4,m+8,x+8),i.fillStyle=u(),i.fillRect(g,_,m,x),i.fillStyle="#b9bcba",i.fillRect(g+m/2-2,_,4,x),i.fillStyle="rgba(20,22,24,.45)",i.fillRect(g,_,m,x*.16),i.fillRect(g,_,m*.06,x),i.fillStyle="rgba(255,255,255,.35)",i.fillRect(g-5,_+x+4,m+10,4),r()<.3&&(i.fillStyle="rgba(235,230,215,.8)",i.fillRect(g,_,m,x*(.2+r()*.5))),r()<.35)i.fillStyle="#c4c3bd",i.fillRect(g+m+8,_+x*.55,30,20),i.fillStyle="#8a8985",i.fillRect(g+m+10,_+x*.55+4,12,12);else if(r()<.25){i.fillStyle="#c9ccce",i.fillRect(g+m+8,_+x*.2,26,x*.7);for(let S=0;S<x*.7;S+=5)i.fillStyle="rgba(60,62,64,.35)",i.fillRect(g+m+8,_+x*.2+S,26,2)}if(s==="old"&&r()<.3){let S=i.createLinearGradient(0,_+x,0,_+x+40);S.addColorStop(0,"rgba(70,68,64,.12)"),S.addColorStop(1,"rgba(70,68,64,0)"),i.fillStyle=S,i.fillRect(g+r()*m,_+x+8,2,40)}}i.fillStyle="rgba(60,55,50,.12)",i.fillRect(0,d+l-5,o,5)}}Kt(i,o,a,{streaks:s==="old"?.25:.08,stains:s==="old"?.15:.04,cracks:0,seed:t+3})}let c=new Me(n);return c.colorSpace=Bt,c.wrapS=c.wrapT=pe,c.anisotropy=8,c}var sd={glass:[6259844,10269880,12635348,8033960,9085112,5207156,12109004,6851216],office:[14210768,12632771,11843770,13682874,10659498,13025460,12371148,9343636,10261126],flats:[14867661,13944494,12760220,14339768,11707020,9863274,13288118,12634320,9073764,12099724],old:[13944492,12629148,11840670,14208178,10655364,12496534,11975356,10128508,9341574],wood:[14735560,13682876,15525594,11839640,12893876,11048064,14471356,12365984],tile:[13417632,12232330,11179130,13943464,9864306,12759710,11707540,9204322,10783350],panel:[14210778,13289678,12500162,14473424,12106944,13618114,11052724],hotel:[15526630,14868698,14211804,15131352,13488079],grid:[9080466,7238262,10131604,6053988,11053736,8025192],band:[15790318,14869734,14080732,15394526]},od={"13101-bldg-9607":{fins:4869716},"13101-bldg-9349":{kind:"panel",tone:8027284},"13101-bldg-8475":{kind:"grid",tone:6975090},"13101-bldg-8174":{kind:"grid",tone:5922402},"13101-bldg-9348":{kind:"grid",tone:7369848},"13101-bldg-8372":{kind:"hotel",tone:15921386},"13101-bldg-9230":{kind:"office",tone:13159116},"13101-bldg-9019":{kind:"office",tone:12370114},"13101-bldg-9315":{kind:"flats",tone:14997700},"13101-bldg-9265":{kind:"flats",tone:14471356},"13101-bldg-9016":{kind:"flats",tone:10124388},"13101-bldg-11664":{kind:"band",tone:15132386},"13101-bldg-11666":{kind:"office",tone:14079698},"13105-bldg-35587":{kind:"old",tone:14471092},"13105-bldg-42":{kind:"old",tone:14734524},"13105-bldg-66002":{kind:"tile",tone:14207148},"13101-bldg-9438":{kind:"old",tone:13945526},"13101-bldg-9380":{kind:"tile",tone:13417634}};function dl(s,t,e,n){let i={};for(let x of["glass","wood",...To])for(let S=0;S<3;S++)i[x+S]=[];let r=[],o=[],a=[],l=[],u=[],c=s.filter(x=>x.part),h=new Set,f=(x,S)=>{let y=!1;for(let b=0,M=S.length-1;b<S.length;M=b++){let v=S[b],T=S[M];v[1]>x[1]!=T[1]>x[1]&&x[0]<(T[0]-v[0])*(x[1]-v[1])/(T[1]-v[1])+v[0]&&(y=!y)}return y};for(let x of c){let S=0,y=0;for(let b of x.g)S+=b[0],y+=b[1];S/=x.g.length,y/=x.g.length;for(let b of s)!b.part&&Math.abs(b.g[0][0]-S)<300&&Math.abs(b.g[0][1]-y)<300&&f([S,y],b.g)&&h.add(b.id)}let d=new xt,p=0;for(let x of s){if(!x.part&&h.has(x.id))continue;let S=x.g;if(S.length<4)continue;let y=0,b=0;for(let z of S)y+=z[0],b+=z[1];y/=S.length,b/=S.length;let M=Math.hypot(y,b);if(M>n.radius||!n.keep(y,b)||e(y,b))continue;let v=Math.abs(fl(S));if(v<8)continue;let T=S.map(z=>t.height(z[0],z[1])).sort((z,G)=>z-G),w=T[Math.floor(T.length/4)],A=x.key?(()=>{let z=7;for(let G=0;G<x.key.length;G++)z=z*31+x.key.charCodeAt(G)|0;return z})():0,E=x.key?A*.0137:y,R=x.key?A*.0071:b,I=pt(E,R),C=x.h??(x.lv?x.lv*3.35+1.2:0);C||(C=(v<60?2+Math.floor(I*3):v<250?3+Math.floor(I*5):v<900?5+Math.floor(I*6):6+Math.floor(I*7))*3.3+1);let L=x.mh??(x.ml?x.ml*3.35:0);if(C-L<1)continue;let P=!!n.riverside?.(y,b)&&C<16&&v<260;P&&(C=Math.min(10,Math.max(6,C)));let N=x.key==="13101-bldg-7903",U=z=>{let G=0;for(let[k,O]of z)if(G+=O,I<G)return k;return z[z.length-1][0]},V=x.key?od[x.key]:void 0,B=V?.kind??(N?"office":P?"wood":C>55||C>35&&v>1500?"glass":C>24?U([["office",.28],["band",.18],["grid",.14],["flats",.24],["tile",.16]]):v<200?U([["old",.42],["tile",.25],["flats",.15],["hotel",.18]]):U([["office",.2],["tile",.2],["flats",.2],["old",.15],["panel",.1],["hotel",.1],["grid",.05]])),F=S.slice(0,-1);fl(S)<0&&(F=[...F].reverse());let it=Math.floor(pt(E,R,8)*3),X=B==="glass"?[1.6,3.9]:B==="wood"?[2.6,3.1]:cl[B],_t=X[1]*(B==="glass"?1:.96+.08*pt(E,R,6)),yt=X[0]*(B==="glass"?1:.92+.16*pt(E,R,5)),zt=Math.floor(pt(E,R,4)*4)/4,We=sd[B],Ft=We[Math.floor(pt(E,R,2)*We.length)],jt={"13101-bldg-8611":3167834,"13101-bldg-11322":8822972,"13101-bldg-9067":12374232,"13101-bldg-9607":3159096,"13101-bldg-9346":3422268};B==="glass"&&x.key&&jt[x.key]!==void 0&&(Ft=jt[x.key]),V?.tone!==void 0&&(Ft=V.tone),N&&(Ft=15131870),d.setHex(Ft).lerp(new xt(11052188),.1*pt(E,R,3)),B==="wood"&&d.lerp(new xt(9078139),.12+.2*pt(E,R,3));let oe=new xt(B==="glass"?5593178:7828332).multiplyScalar(.8+.3*pt(y,b,4)),Ct=w+C,Qt=w+L-(L>0?0:.5),ye=(z,G,k)=>{let O=.01+.03*(Math.abs(Math.sin(y*12.7+b*4.3)*9631.7)%1),H=1-O/(Math.sqrt(v)/2),q=z.map(lt=>[y+(lt[0]-y)*H,b+(lt[1]-b)*H]),Y=new Te;Y.moveTo(q[0][0],-q[0][1]);for(let lt of q.slice(1))Y.lineTo(lt[0],-lt[1]);let J=new De(Y,{depth:k-G,bevelEnabled:!1});J.rotateX(-Math.PI/2),J.translate(0,G,0);let K=J.attributes.position,$=J.attributes.normal,nt=J.attributes.uv;for(let lt=0;lt<K.count;lt++){let It=$.getX(lt),vt=$.getZ(lt);if(Math.abs($.getY(lt))>.5){nt.setXY(lt,0,0);continue}let en=Math.abs(It)>Math.abs(vt)?K.getZ(lt)*Math.sign(It):-K.getX(lt)*Math.sign(vt);nt.setXY(lt,en/(yt*4)+zt,(K.getY(lt)-w-.8)/(_t*4))}let et=J.index?J.toNonIndexed():J,ft=et.attributes.position,at=et.attributes.normal,gt=et.attributes.uv,mt=[],At=[],Pt=[],ct=[];for(let lt=0;lt<ft.count;lt+=3){let It=at.getY(lt);if(Math.abs(It)>.5){if(It>0)for(let vt=0;vt<3;vt++)ct.push(ft.getX(lt+vt),ft.getY(lt+vt),ft.getZ(lt+vt));continue}for(let vt=0;vt<3;vt++)mt.push(ft.getX(lt+vt),ft.getY(lt+vt),ft.getZ(lt+vt)),At.push(at.getX(lt+vt),at.getY(lt+vt),at.getZ(lt+vt)),Pt.push(gt.getX(lt+vt),gt.getY(lt+vt))}let Ot=new St;Ot.setAttribute("position",new tt(mt,3)),Ot.setAttribute("normal",new tt(At,3)),Ot.setAttribute("uv",new tt(Pt,2)),Ot.setAttribute("color",new tt(new Float32Array(mt.length).map((lt,It)=>[d.r,d.g,d.b][It%3]),3)),i[B+it].push(Ot);let Wt=new St;Wt.setAttribute("position",new tt(ct,3)),Wt.computeVertexNormals(),Wt.setAttribute("color",new tt(new Float32Array(ct.length).map((lt,It)=>[oe.r,oe.g,oe.b][It%3]),3)),Wt.setAttribute("uv",new tt(new Float32Array(ct.length/3*2),2)),l.push(Wt)},j=B!=="glass"&&C>17&&v>150&&!x.part&&pt(E,R,7)<.45;if(j){let z=_t*(1+Math.floor(pt(E,R,9)*2)),G=Math.sqrt(v/Math.PI),k=Math.max(.55,1-1.8/G);ye(F,Qt,Ct-z),ye(F.map(O=>[y+(O[0]-y)*k,b+(O[1]-b)*k]),Ct-z,Ct)}else ye(F,Qt,Ct);if(B==="wood"){let z=0,G=0;for(let lt=0;lt<F.length;lt++){let It=F[lt],vt=F[(lt+1)%F.length],en=Math.hypot(vt[0]-It[0],vt[1]-It[1]);en>G&&(G=en,z=lt)}let k=F[z],O=F[(z+1)%F.length],H=(O[0]-k[0])/G,q=(O[1]-k[1])/G,Y=-q,J=H,K=1e9,$=-1e9,nt=1e9,et=-1e9;for(let lt of F){let It=(lt[0]-y)*H+(lt[1]-b)*q,vt=(lt[0]-y)*Y+(lt[1]-b)*J;K=Math.min(K,It),$=Math.max($,It),nt=Math.min(nt,vt),et=Math.max(et,vt)}let ft=.35;K-=ft,$+=ft,nt-=ft,et+=ft;let at=(lt,It)=>[y+H*lt[0]+Y*lt[1],It,b+q*lt[0]+J*lt[1]],gt=pt(E,R,60)<.3,mt=Math.min(2.2,(et-nt)*(gt?.18:.3)),At=[],Pt=(lt,It,vt)=>{At.push(...lt,...It,...vt,...lt,...vt,...It)},ct=Ct-.1;if(gt){let lt=at([K,nt],ct),It=at([$,nt],ct),vt=at([$,et],ct+mt),en=at([K,et],ct+mt);Pt(lt,It,vt),Pt(lt,vt,en),Pt(at([K,nt],ct),at([K,et],ct),en),Pt(at([$,nt],ct),vt,at([$,et],ct)),Pt(at([K,et],ct),at([$,et],ct),vt),Pt(at([K,et],ct),vt,en)}else{let lt=(nt+et)/2,It=at([K,lt],ct+mt),vt=at([$,lt],ct+mt);Pt(at([K,nt],ct),at([$,nt],ct),vt),Pt(at([K,nt],ct),vt,It),Pt(at([$,et],ct),at([K,et],ct),It),Pt(at([$,et],ct),It,vt),Pt(at([K,nt],ct),It,at([K,et],ct)),Pt(at([$,nt],ct),at([$,et],ct),vt)}let Ot=new St;Ot.setAttribute("position",new tt(At,3)),Ot.computeVertexNormals(),Ot.setAttribute("uv",new tt(new Float32Array(At.length/3*2),2));let Wt=new xt([9343636,8224900,10791082,6055536,4869200,7233106,10133148,8022622][Math.floor(pt(E,R,61)*8)]).multiplyScalar(.85+.3*pt(E,R,62));Ot.setAttribute("color",new tt(new Float32Array(At.length).map((lt,It)=>[Wt.r,Wt.g,Wt.b][It%3]),3)),a.push(Ot)}if(M<380&&B!=="glass"&&!x.part&&C<40&&v>40){let z=-1,G=0;for(let k=0;k<F.length;k++){let O=F[k],H=F[(k+1)%F.length],q=H[0]-O[0],Y=H[1]-O[1],J=Math.hypot(q,Y);if(J<5)continue;let K=Y/J,$=-q/J,nt=10-O[0],et=-8-O[1],ft=(K*nt+$*et)/Math.hypot(nt,et);ft>z&&(z=ft,G=k)}if(z>0){let k=F[G],O=F[(G+1)%F.length],H=Math.hypot(O[0]-k[0],O[1]-k[1]),q=(O[0]-k[0])/H,Y=(O[1]-k[1])/H,J=Y,K=-q,$=(nt,et,ft,at,gt,mt,At)=>{let Pt=new Rt(nt,et,ft);Pt.rotateY(Math.atan2(q,Y)-Math.PI/2),Pt.translate(at,gt,mt),Pt.deleteAttribute("uv"),Pt.setAttribute("uv",new tt(new Float32Array(Pt.attributes.position.count*2),2));let ct=new xt(At);Pt.setAttribute("color",new tt(new Float32Array(Pt.attributes.position.count*3).map((Ot,Wt)=>[ct.r,ct.g,ct.b][Wt%3]),3)),u.push(Pt)};for(let nt of[.15+pt(E,R,15)*.2,.6+pt(E,R,16)*.3]){let et=k[0]+q*H*nt+J*.18,ft=k[1]+Y*H*nt+K*.18;$(.12,C,.12,et,w+C/2,ft,pt(E,R,17)<.5?9211014:7237740)}if(pt(E,R,18)<.4&&C<26){let nt=k[0]+q*(H-1.3)+J*1,et=k[1]+Y*(H-1.3)+K*1,ft=pt(E,R,19)<.5?7305844:9078912,at=Math.max(1,Math.floor(C/3.1));for(let gt=1;gt<=at;gt++){let mt=w+gt*3.1;$(2.4,.12,1.6,nt,mt,et,ft),$(2.4,1,.06,nt+J*.8,mt+.55,et+K*.8,ft)}for(let[gt,mt]of[[-1.15,-.75],[1.15,-.75],[-1.15,.75],[1.15,.75]])$(.1,C,.1,nt+q*gt+J*mt,w+C/2,et+Y*gt+K*mt,ft)}}}if(M<500&&!x.part&&L===0&&B!=="wood"&&v>(B==="old"?40:80)&&C>6)for(let z=0;z<F.length;z++){let G=F[z],k=F[(z+1)%F.length],O=Math.hypot(k[0]-G[0],k[1]-G[1]);if(O<2.5)continue;let H=(k[0]-G[0])/O,q=(k[1]-G[1])/O,Y=q,J=-H,K=B==="glass"?5.5:3.6,$=(G[0]+k[0])/2+Y*.08,nt=(G[1]+k[1])/2+J*.08,et=new we(O,K+.6);et.rotateY(Math.atan2(Y,J)),et.translate($,w-.6+(K+.6)/2,nt);let ft=B==="glass"||B==="office"||B==="band"||B==="grid"?pt(E,R,80)<.75?1:0:pt(E+z,R,81)<.7?0:pt(E+z,R,82)<.5?2:1,at=et.attributes.uv;for(let gt=0;gt<at.count;gt++)at.setXY(gt,at.getX(gt)*O/12+pt(E+z,R,83),(ft+at.getY(gt))/3);o.push(et.toNonIndexed())}if(M<480&&C<45&&B!=="glass"&&!x.part&&pt(E,R,12)<(B==="old"||B==="tile"?.7:.45)){let z=-1,G=0;for(let k=0;k<F.length;k++){let O=F[k],H=F[(k+1)%F.length],q=H[0]-O[0],Y=H[1]-O[1],J=Math.hypot(q,Y);if(J<4)continue;let K=Y/J,$=-q/J,nt=10-O[0],et=-8-O[1],ft=(K*nt+$*et)/Math.hypot(nt,et);ft>z&&(z=ft,G=k)}if(z>.2){let k=F[G],O=F[(G+1)%F.length],H=Math.hypot(O[0]-k[0],O[1]-k[1]),q=(O[0]-k[0])/H,Y=(O[1]-k[1])/H,J=Y,K=-q,$=Math.min(C-5,3+pt(E,R,13)*5),nt=w+3.2+$/2,et=k[0]+q*.7+J*.55,ft=k[1]+Y*.7+K*.55,at=new we(.9,$);at.rotateY(Math.atan2(q,Y)),at.translate(et,nt,ft);let gt=Math.floor(pt(E,R,14)*8),mt=at.attributes.uv;for(let At=0;At<mt.count;At++)mt.setXY(At,(gt+mt.getX(At))/8,mt.getY(At));r.push(at.toNonIndexed())}}if(M<420&&C>10&&C<50&&B!=="glass"&&B!=="wood"&&!x.part&&pt(E,R,90)<.35){let z=-1,G=0;for(let k=0;k<F.length;k++){let O=F[k],H=F[(k+1)%F.length],q=H[0]-O[0],Y=H[1]-O[1],J=Math.hypot(q,Y);if(J<6)continue;let K=Y/J,$=-q/J,nt=10-O[0],et=-8-O[1],ft=(K*nt+$*et)/Math.hypot(nt,et);ft>z&&(z=ft,G=k)}if(z>.3){let k=F[G],O=F[(G+1)%F.length],H=Math.hypot(O[0]-k[0],O[1]-k[1]),q=(O[0]-k[0])/H,Y=(O[1]-k[1])/H,J=Y,K=-q,$=Math.min(H*.5,3+pt(E,R,91)*4),nt=1.1,et=H*(.3+.4*pt(E,R,92)),ft=new we($,nt);ft.rotateZ(Math.PI/2),ft.rotateY(Math.atan2(J,K)),ft.translate(k[0]+q*et+J*.12,Ct-1.6,k[1]+Y*et+K*.12);let at=Math.floor(pt(E,R,93)*8),gt=ft.attributes.uv;for(let mt=0;mt<gt.count;mt++)gt.setXY(mt,(at+gt.getX(mt))/8,gt.getY(mt));r.push(ft.toNonIndexed())}}if(M<700&&v>40&&!x.part){let z=Math.min(10,2+Math.floor(v/90));for(let G=0;G<z;G++){let k=F[Math.floor(pt(y,b,10+G)*F.length)],O=.25+.5*pt(y,b,20+G),H=y+(k[0]-y)*O,q=b+(k[1]-b)*O,Y=G===0&&v>200,J=Y?3+pt(y,b,30)*4:.8+pt(y,b,31+G)*1.2,K=Y?2.4+pt(y,b,32)*1.5:.7+pt(y,b,33+G)*.6,$=new Rt(J,K,Y?J*.8:J*.6);$.rotateY(pt(y,b,34)*3),$.translate(H,Ct+K/2,q);let nt=new xt(Y?10525844:12763320).multiplyScalar(.85+.2*pt(y,b,35+G));$.deleteAttribute("uv"),$.setAttribute("uv",new tt(new Float32Array($.attributes.position.count*2),2)),$.setAttribute("color",new tt(new Float32Array($.attributes.position.count*3).map((et,ft)=>[nt.r,nt.g,nt.b][ft%3]),3)),u.push($)}}let Z=(z,G,k,O,H,q,Y,J)=>{let K=new Rt(z,G,k);K.rotateY(Y),K.translate(O,H,q),K.deleteAttribute("uv"),K.setAttribute("uv",new tt(new Float32Array(K.attributes.position.count*2),2));let $=J instanceof xt?J:new xt(J);K.setAttribute("color",new tt(new Float32Array(K.attributes.position.count*3).map((nt,et)=>[$.r,$.g,$.b][et%3]),3)),u.push(K)},st=(z,G,k,O,H,q)=>{let Y=new Zt(z,z,G,10);Y.translate(k,O,H),Y.deleteAttribute("uv"),Y.setAttribute("uv",new tt(new Float32Array(Y.attributes.position.count*2),2));let J=new xt(q);Y.setAttribute("color",new tt(new Float32Array(Y.attributes.position.count*3).map((K,$)=>[J.r,J.g,J.b][$%3]),3)),u.push(Y.toNonIndexed())};if(M<900&&!x.part){let z=j?F.map(O=>{let H=Math.sqrt(v/Math.PI),q=Math.max(.55,1-1.8/H);return[y+(O[0]-y)*q,b+(O[1]-b)*q]}):F,G=B==="glass"?new xt(6975604):d.clone().multiplyScalar(.9),k=B==="glass"?2.2:.9+.4*pt(E,R,40);for(let O=0;O<z.length;O++){let H=z[O],q=z[(O+1)%z.length],Y=Math.hypot(q[0]-H[0],q[1]-H[1]);Y<.5||Z(Y+.2,k,.22,(H[0]+q[0])/2,Ct+k/2,(H[1]+q[1])/2,Math.atan2(q[0]-H[0],q[1]-H[1])+Math.PI/2,G)}if(B!=="glass"&&v>40&&v<500&&pt(E,R,41)<.4){let O=y+(pt(E,R,42)-.5)*2,H=b+(pt(E,R,43)-.5)*2;st(.85,1.5,O,Ct+1.2+.75,H,12105390);for(let[q,Y]of[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]])Z(.1,1.2,.1,O+q,Ct+.6,H+Y,0,7105640)}if(C>24&&pt(E,R,44)<.35){let O=y+(pt(E,R,45)-.5)*3,H=b+(pt(E,R,46)-.5)*3,q=3+pt(E,R,47)*6;st(.05,q,O,Ct+q/2,H,9079430)}if(B!=="glass"&&M<600&&C<40&&pt(E,R,48)<.2){let O=pt(E,R,49)*3;Z(5.5,2.4,.15,y,Ct+2.6,b,O,[15263456,12073518,2775690][Math.floor(pt(E,R,50)*3)]);for(let H of[-2.2,0,2.2])Z(.12,1.4,.12,y+Math.cos(O)*H,Ct+.7,b-Math.sin(O)*H,O,5921366)}}if(V?.fins!==void 0)for(let z=0;z<F.length;z++){let G=F[z],k=F[(z+1)%F.length],O=Math.hypot(k[0]-G[0],k[1]-G[1]);if(O<3)continue;let H=(k[0]-G[0])/O,q=(k[1]-G[1])/O,Y=q,J=-H,K=Math.atan2(H,q)-Math.PI/2;for(let $=.75;$<O-.3;$+=1.5)Z(.12,C,.55,G[0]+H*$+Y*.28,w+C/2,G[1]+q*$+J*.28,K,V.fins)}if(x.key==="13101-bldg-9348"){let z=Math.min(9,Math.sqrt(v)*.5),G=9,k=5921886;for(let[O,H]of[[-1,-1],[1,-1],[-1,1],[1,1]])Z(.18,G,.18,y+O*z/2,Ct+G/2,b+H*z/2,0,k);for(let O=Ct+1.5;O<=Ct+G;O+=1.5){for(let q of[-1,1])Z(z,.1,.1,y,O,b+q*z/2,0,k),Z(.1,.1,z,y+q*z/2,O,b,0,k);let H=Math.hypot(z,1.5);for(let q of[-1,1]){let Y=new Rt(.07,H,.07);Y.rotateZ(Math.atan2(z,1.5)*(q>0?1:-1)),Y.translate(y,O-.75,b+q*z/2),Y.deleteAttribute("uv"),Y.setAttribute("uv",new tt(new Float32Array(Y.attributes.position.count*2),2));let J=new xt(k);Y.setAttribute("color",new tt(new Float32Array(Y.attributes.position.count*3).map((K,$)=>[J.r,J.g,J.b][$%3]),3)),u.push(Y)}}}if(x.key==="13101-bldg-9349"){let z=[],G=[y,Ct+6.5,b];for(let ct=0;ct<F.length;ct++){let Ot=F[ct],Wt=F[(ct+1)%F.length];z.push(Ot[0],Ct,Ot[1],Wt[0],Ct,Wt[1],G[0],G[1],G[2])}let k=new St;k.setAttribute("position",new tt(z,3)),k.computeVertexNormals(),k.setAttribute("uv",new tt(new Float32Array(z.length/3*2),2));let O=new xt(9212054);k.setAttribute("color",new tt(new Float32Array(z.length).map((ct,Ot)=>[O.r,O.g,O.b][Ot%3]),3)),a.push(k);let H=0,q=1;for(let ct=0;ct<F.length;ct++){let Ot=F[ct],Wt=F[(ct+1)%F.length],lt=Math.hypot(Wt[0]-Ot[0],Wt[1]-Ot[1]);if(lt<3)continue;let It=(Wt[1]-Ot[1])/lt;It<q&&(q=It,H=ct)}let Y=F[H],J=F[(H+1)%F.length],K=Math.hypot(J[0]-Y[0],J[1]-Y[1]),$=(J[0]-Y[0])/K,nt=(J[1]-Y[1])/K,et=nt,ft=-$,at=Math.atan2($,nt)-Math.PI/2,gt=7314636,mt=K*.22,At=Y[0]+$*mt+et*1.1,Pt=Y[1]+nt*mt+ft*1.1;for(let ct=w+3;ct<Ct-.5;ct+=3)Z(3.2,.12,2,At,ct,Pt,at,8225416),Z(3.2,1.1,.05,At+et*1,ct+.6,Pt+ft*1,at,gt),Z(.05,1.1,2,At+$*1.6,ct+.6,Pt+nt*1.6,at,gt),Z(.05,1.1,2,At-$*1.6,ct+.6,Pt-nt*1.6,at,gt);for(let[ct,Ot]of[[-1.6,-1],[1.6,-1],[-1.6,1],[1.6,1]])Z(.12,Ct-w,.12,At+$*ct+et*Ot,w+(Ct-w)/2,Pt+nt*ct+ft*Ot,at,gt)}if(M<320&&!x.part&&L===0&&C<70&&(B==="office"||B==="tile"||B==="old"||B==="flats"||B==="grid"||B==="hotel")||N){let z=d.clone().lerp(new xt(15921386),.25),G=d.clone().multiplyScalar(.92);for(let k=0;k<F.length;k++){let O=F[k],H=F[(k+1)%F.length],q=Math.hypot(H[0]-O[0],H[1]-O[1]);if(q<4)continue;let Y=(H[0]-O[0])/q,J=(H[1]-O[1])/q,K=J,$=-Y,nt=Math.atan2(Y,J)-Math.PI/2,et=10-O[0],ft=-8-O[1];if((K*et+$*ft)/Math.hypot(et,ft)<-.25)continue;let at=(At,Pt)=>Math.abs(K)>Math.abs($)?Pt*Math.sign(K):-At*Math.sign($),gt=at(O[0],O[1]),mt=at(H[0],H[1]);if(B!=="flats"||pt(E,R,70)<.5){let At=Math.min(gt,mt),Pt=Math.max(gt,mt),ct=-zt*4*yt;for(let Ot=Math.ceil((At+.4-ct)/yt);Ot*yt+ct<Pt-.4;Ot++){let Wt=(Ot*yt+ct-gt)/(mt-gt)*q;Wt<.4||Wt>q-.4||Z(.32,C-.4,.2,O[0]+Y*Wt+K*.1,w+(C-.4)/2,O[1]+J*Wt+$*.1,nt,z)}}if(!N)for(let At=w+.8+_t;At<Ct-1.5;At+=_t)Z(q,.22,.16,(O[0]+H[0])/2+K*.08,At-.11,(O[1]+H[1])/2+$*.08,nt,G);Z(q+.3,.45,.4,(O[0]+H[0])/2+K*.18,Ct-.25,(O[1]+H[1])/2+$*.18,nt,z)}}if((B==="flats"||B==="wood")&&M<360&&!x.part){let z=-1,G=0;for(let k=0;k<F.length;k++){let O=F[k],H=F[(k+1)%F.length],q=H[0]-O[0],Y=H[1]-O[1],J=Math.hypot(q,Y);if(J<(B==="wood"?3:5))continue;let K=Y/J,$=-q/J,nt=10-O[0],et=-8-O[1],ft=(K*nt+$*et)/Math.hypot(nt,et);ft>z&&(z=ft,G=k)}if(z>0){let k=F[G],O=F[(G+1)%F.length],H=Math.hypot(O[0]-k[0],O[1]-k[1]),q=(O[0]-k[0])/H,Y=(O[1]-k[1])/H,J=Y,K=-q,$=Math.atan2(q,Y)-Math.PI/2,nt=(k[0]+O[0])/2,et=(k[1]+O[1])/2,ft=Math.floor((Ct-w)/_t);for(let at=1;at<ft;at++){let gt=w+.8+at*_t;if(B==="wood"){if(pt(E,R+at,52)<.3)continue;let mt=Math.min(H-.6,3.6);Z(mt,.08,.8,nt+J*.4,gt,et+K*.4,$,9079428),Z(mt,.05,.05,nt+J*.8,gt+.95,et+K*.8,$,10132632);for(let At of[-mt/2,0,mt/2])Z(.04,.95,.04,nt+q*At+J*.8,gt+.48,et+Y*At+K*.8,$,10132632);Z(mt*.9,.035,.035,nt+J*.55,gt+1.75,et+K*.55,$,13158592),pt(E,R+at,53)<.6&&Z(.75,.55,.28,nt+q*(mt/2-.5)+J*.3,gt+.32,et+Y*(mt/2-.5)+K*.3,$,13947594);continue}Z(H-.4,.16,1,nt+J*.5,gt,et+K*.5,$,14210768),Z(H-.4,1,.1,nt+J*1,gt+.55,et+K*1,$,d.clone().lerp(new xt(15789800),.5));for(let mt=-H/2+1;mt<H/2-1;mt+=yt)pt(E+mt,R+at,51)<.35&&Z(.8,.55,.3,nt+q*mt+J*.35,gt+.36,et+Y*mt+K*.35,$,13684422)}}}p++}let m=new qt,g=(x,S)=>{for(let y=0;y<x.length;y+=500){let b=fn(x.slice(y,y+500).map(v=>v.index?v.toNonIndexed():v),!1);if(!b)continue;let M=new Et(b,S);M.castShadow=!0,M.receiveShadow=!0,m.add(M)}};["glass","wood",...To].forEach((x,S)=>{for(let y=0;y<3;y++){if(!i[x+y].length)continue;let b=x==="glass"||x==="wood"?rd(x,11+S*7+y*101):ul(x,11+S*7+y*101),M=new Jt({vertexColors:!0,map:b,roughness:x==="glass"?.06:.85,metalness:x==="glass"?.75:0});M.name="facade_"+x,M.userData.weather=x==="wood"?.45:x==="old"?.15:x==="tile"?.1:.06,x!=="glass"&&x!=="wood"&&Object.assign(M.userData,hl(x)),g(i[x+y],M)}});{let x=new Jt({vertexColors:!0,roughness:.75,metalness:.15,side:xe});x.userData.weather=.8,g(a,x)}g(r,nd()),g(o,id());{let x=new Jt({vertexColors:!0,roughness:.9});x.userData.weather=.3,g(l,x)}{let x=new Jt({vertexColors:!0,roughness:.7,metalness:.1});x.userData.weather=.15,g(u,x)}return console.log("town:",p,"buildings"),m}function pl(){let s=new qt,t=le("#b3aea4"),e=le("#8f8a82",!1),n=ut(14868698,{map:"asphalt_02",rough:.9}),i=le("#8a857c"),r=new Map,o=(c,h,f,d,p,m,g)=>{let _=new Rt(Math.abs(p-h),Math.abs(m-f),Math.abs(g-d),Math.max(1,Math.ceil(Math.abs(p-h)/3)),1,Math.max(1,Math.ceil(Math.abs(g-d)/3)));_.translate((h+p)/2,(f+m)/2,(d+g)/2);let x=_.attributes.position,S=_.attributes.normal,y=_.attributes.uv;for(let M=0;M<x.count;M++){let v=Math.abs(S.getY(M)),T=Math.abs(S.getX(M));y.setXY(M,(v>.5?x.getX(M):T>.5?x.getZ(M):x.getX(M))/3,(v>.5?x.getZ(M):x.getY(M))/3)}let b=r.get(c);b||(b=[],r.set(c,b)),b.push(_.toNonIndexed())},a=Ut.z0-14,l=Ut.z1+4;o(e,Ut.x0,$t-1.6,a,Ut.x1,$t-.25,l),o(n,Ut.x0+3.6,$t-.3,a,Ut.x1-3.6,$t-.1,l);for(let[c,h]of[[Ut.x0,Ut.x0+3.6],[Ut.x1-3.6,Ut.x1]])o(i,c,$t-.3,a,h,$t,l);for(let c of[Ut.x0+.15,Ut.x1-.15]){o(t,c-.22,$t,a,c+.22,$t+.35,l),o(t,c-.25,$t+.95,a,c+.25,$t+1.18,l);for(let h=a+.6;h<l;h+=1.25)o(t,c-.16,$t+.35,h-.18,c+.16,$t+.95,h+.18);for(let h=a+4;h<l;h+=18)o(t,c-.4,$t,h-.45,c+.4,$t+1.5,h+.45)}let u=ut(3092787,{rough:.5,metal:.5});for(let c=a+4;c<l;c+=36)for(let h of[Ut.x0+.15,Ut.x1-.15]){let f=new Zt(.09,.12,4.2,8);f.translate(h,$t+1.5+2.1,c);let d=r.get(u);d||(d=[],r.set(u,d)),d.push(f.toNonIndexed());let p=new Rt(.5,.5,.5);p.translate(h,$t+5.9,c),d.push(p.toNonIndexed())}{let d=Ht+3.2,p=[],m=[],g=[],_=32;for(let y=0;y<=_;y++){let b=y/_,M=0-64/2+64*b,v=d+11*(1-Math.pow(2*b-1,2));for(let T of[Ut.x0+.6,Ut.x1-.6])p.push(T,v,M),g.push(T/3,M/3)}for(let y=0;y<_;y++){let b=y*2,M=b+1,v=b+2,T=b+3;m.push(b,v,M,M,v,T)}let x=new St;x.setAttribute("position",new tt(p,3)),x.setAttribute("uv",new tt(g,2)),x.setIndex(m),x.computeVertexNormals();let S=t.clone();S.side=xe,s.add(new Et(x,S));for(let y of[Ut.x0+.6,Ut.x1-.6])for(let b=0;b<_;b++){let M=(b+.5)/_,v=0-64/2+64*M,T=d+11*(1-Math.pow(2*M-1,2));o(t,y-.5,T-1.2,v-64/_/2-.05,y+.5,T+.3,v+64/_/2+.05),b%3===1&&T<$t-3&&o(t,y-.45,T,v-.5,y+.45,$t-1.6,v+.5)}for(let y of[0-64/2,0+64/2])o(e,Ut.x0,Ht-1,y-3,Ut.x1,$t-1.6,y+3)}for(let[c,h]of r)Ue(s,c,h,400);return s.traverse(c=>{c instanceof Et&&(c.castShadow=!0,c.receiveShadow=!0)}),Ur(-(Ut.z1+4),Ut.x0+.5,-(Ut.z0-14),Ut.x1+.1,$t),s}var wo={kept:0,dropped:0,trees:[]};function ml(s,t,e=()=>!0){let n=Gt(91),i=[],r=s.riverN.offset(19,2);for(let g=r.project(-60,-50).s;g<r.project(330,120).s;g+=13+n()*9){let _=r.at(g);i.push({x:_.x,z:_.z,h:8+n()*4,w:3.2+n()*1.8,tone:n()<.3?"autumn":"green"})}{let g=s.sotobori.offset(9.8,2);for(let _=g.project(-10,-40).s;_<g.len;_+=12+n()*6){let x=g.at(_);if(x.x>330)break;i.push({x:x.x,z:x.z,h:8+n()*3.5,w:3+n()*1.6,tone:n()<.3?"autumn":"green"})}}for(let g=-5;g<110;g+=3.2)for(let _=-45;_<30;_+=3.2){let x=g+(n()-.5)*2.4,S=_+(n()-.5)*2.4,y=s.maruB.project(x,S),b=s.maruA.project(x,S),M=s.sotobori.project(x,S);if(y.dist>40||M.dist>40)continue;let v=Math.min(Math.abs(b.lat),Math.abs(y.lat))>4.5&&y.lat>0==b.lat>0,T=s.riverN.project(x,S);if(!v||M.lat>-6.5||T.lat<1.5||t.height(x,S)<4.5)continue;let w=n()<.12;i.push({x,z:S,h:w?6+n()*4:1.4+n()*1.8,w:w?2.6+n()*1.5:1.4+n()*1.4,tone:n()<.2?"autumn":w?"green":"dark"})}let o=s.maruB.offset(7,2);for(let g=o.project(40,-14).s;g<o.project(75,25).s;g+=9+n()*8){let _=o.at(g);i.push({x:_.x,z:_.z,h:1.2+n()*1.5,w:1.5+n()*1.5,tone:n()<.25?"autumn":"dark"})}for(let[g,_]of[[-30,62],[-18,66],[40,70],[70,78],[100,92]])i.push({x:g,z:_,h:7+n()*4,w:3+n()*2,tone:"green"});for(let[g,_,x,S,y]of[[85,-6,12,6,"green"],[66,-12,9,4.5,"autumn"]]){let b=null,M=1e9;for(let v=-12;v<=12;v+=1.5)for(let T=-12;T<=12;T+=1.5){let w=Math.hypot(v,T);w<M&&e(g+v,_+T,1.5)&&(M=w,b=[g+v,_+T])}b&&i.push({x:b[0],z:b[1],h:x,w:S,tone:y})}let a=i.length;for(let g=i.length-1;g>=0;g--)e(i[g].x,i[g].z,1)||i.splice(g,1);wo.kept=i.length,wo.dropped=a-i.length,wo.trees=i.map(g=>[g.x,g.z]);let l=[[],[],[],[]],u=[[],[],[],[]],c=[],h=new Zt(.09,.16,1,6);h.translate(0,.5,0);let f=new we(1,1);f.userData.keepUV=!0;for(let g of i){let _=g.x>-12&&g.x<82&&g.h<7?dt-.4+Math.max(0,t.height(g.x,g.z)-dt)*.5:t.height(g.x,g.z);c.push(vi(h,g.x,_,g.z,1.6,g.h*.55,1.6));let x=g.tone==="autumn"?u:l;if(g.h>=5){let y=g.w,b=g.h*.62,M=_+g.h-b*.55,v=g.x,T=g.z,w=g.tone==="autumn"?.6:1,A=Math.round(y*y*b*5.5*w),E=new D(.45,.75,.48).normalize();for(let R=0;R<A;R++){let I=n()*6.283,C=1-n()*1.75,L=Math.sqrt(Math.max(0,1-C*C)),P=.86+.14*Math.sin(I*3+g.x)*Math.cos(C*4+g.z),N=Math.pow(n(),.35),U=(.55+.45*N)*P,V=Math.cos(I)*L*U,B=C*U,F=Math.sin(I)*L*U,it=v+V*y,X=M+B*b*.55,_t=T+F*y,yt=new D(V,B*1.3+.15,F).normalize(),zt=yt.dot(E),We=N<.55?0:zt<-.1?1:zt<.45?2:3,Ft=.55+n()*.45;for(let jt of[0,1.5708]){let oe=vi(f,it,X,_t,Ft,Ft,Ft,n()*6.283+jt,(n()-.5)*1.4,(n()-.5)*1.4),Ct=oe.attributes.normal;for(let Qt=0;Qt<Ct.count;Qt++)Ct.setXYZ(Qt,yt.x,yt.y,yt.z);x[We].push(oe)}}for(let R=0;R<6;R++){let I=n()*6.283,C=y*(.4+n()*.35),L=b*(.2+n()*.3),P=Math.hypot(C,L),N=new Zt(.05,.11,P,5);N.translate(0,P/2,0),c.push(vi(N,g.x,_+g.h*.42,g.z,1,1,1,-I,-Math.atan2(C,L)))}continue}let S=3+Math.floor(n()*3);for(let y=0;y<S;y++){let b=n()*6.283,M=g.w*(.2+n()*.4),v=g.x+Math.cos(b)*M,T=g.z+Math.sin(b)*M,w=_+g.h*(.3+n()*.4),A=g.w*(.4+n()*.3),E=g.h*(.4+n()*.3);$a(x,n,v,w-E*.3,T,A,E,A*(.7+n()*.5))}}let d=new qt,p=[2372380,3821354,5203510,6781002],m=[4863526,7228464,9070136,8024134];return l.forEach((g,_)=>Fr(d,mo(p[_]),g)),u.forEach((g,_)=>Fr(d,mo(m[_]),g)),Fr(d,new Jt({color:3879208,roughness:.9}),c),d.traverse(g=>{g instanceof Et&&(g.castShadow=!0,g.receiveShadow=!0)}),d}var Hr={trunk:15,primary:14,secondary:12,tertiary:9,unclassified:6,residential:5.5,living_street:4.5,service:3.5,pedestrian:5};function gl(s,t,e,n){let i=new qt,r=ut(15658214,{map:"asphalt_02",rough:.92}),o=ut(12434098,{rough:.8}),a=ut(14211282,{rough:.5,metal:.3}),l=[],u=[],c=[],h=[],f=[];for(let d of s.roads){let p=Hr[d.k];if(!p||d.bridge)continue;let m=(d.id===254325088?t.sotobori.pts:d.g).filter(b=>Math.hypot(b[0],b[1])<700);if(m.length<2)continue;let g=new Ee(m);if(g.len<4)continue;let _=d.id===254325088,x=b=>{let M=g.at(b),v=e.height(M.x,M.z);return(_&&M.x>-15&&M.x<85?t.sbY(M.x,M.z):v)+.06},S=-1,y=b=>{if(S>=0&&b-S>2){if(l.push(wt(g,[[p/2,0],[-p/2,0]],x,{s0:S,s1:b,step:3,tile:6})),p>=9)for(let M of[p/2-.4,-(p/2-.4)])u.push(wt(g,[[M+.08,.01],[M-.08,.01]],x,{s0:S,s1:b,step:3}));if(p>=8)for(let M=S+2;M+5<b;M+=10)u.push(wt(g,[[.07,.012],[-.07,.012]],x,{s0:M,s1:M+5,step:2.5}));if(p>=6)for(let M of[1,-1]){let v=M*p/2,T=M>0?[[v+.22,-.05],[v+.22,.15],[v,.15],[v,-.05]]:[[v,-.05],[v,.15],[v-.22,.15],[v-.22,-.05]];h.push(wt(g,T,x,{s0:S,s1:b,step:3}))}for(let M=S+7;M<b;M+=23+M*7.3%11){let v=g.at(M),T=(M*3.1%1-.5)*p*.5,w=new Zt(.32,.32,.02,14);w.translate(v.x+v.dz*T,x(M)+.012,v.z-v.dx*T),f.push(w.toNonIndexed())}if(p>=6){for(let[M,v]of[[S,1],[b,-1]])if(!(b-S<30))for(let T=-p/2+.6;T<p/2-.5;T+=.9)u.push(wt(g,[[T+.225,.013],[T-.225,.013]],x,{s0:M+v*3.5-1.5,s1:M+v*3.5+1.5,step:1.5}))}}S=-1};for(let b=0;b<=g.len;b+=2){let M=g.at(b);n(M.x,M.z)?y(b):S<0&&(S=b)}y(g.len);for(let b=0;b<=g.len;b+=2){let M=g.at(b);if(Math.hypot(M.x,M.z)>300||n(M.x,M.z))continue;let v=Math.min(p,8)/2,T=d.id===254325088&&M.x>-15&&M.x<85?t.sbY(M.x,M.z):e.height(M.x,M.z);Ur(-M.z-v,M.x-v,-M.z+v,M.x+v,T)}}{let d=t.riverN.offset(13.5,2),p=d.project(-60,-40).s,m=d.project(-8,-40).s,g=_=>{let x=d.at(_);return e.height(x.x,x.z)};for(let _ of[.75,.4])c.push(wt(d,[[.04,_-.05],[.04,_+.05],[-.04,_+.05],[-.04,_-.05]],g,{s0:p,s1:m,step:2,closed:!0}));for(let _ of Re(d,2,p,m)){let x=new Rt(.08,.85,.08);x.translate(_.x,g(_.s)+.42,_.z),c.push(x.toNonIndexed())}}return Ue(i,r,l,300),Ue(i,o,u,300),Ue(i,a,c,300),Ue(i,ut(10262672,{rough:.8}),h,300),Ue(i,ut(3815734,{rough:.6,metal:.4}),f,300),i.traverse(d=>{d instanceof Et&&(d.receiveShadow=!0,d.castShadow=!1)}),i}var xl={jr:[[1.36,.98],[1.42,1.1],[1.468,1.45],[1.475,1.9],[1.466,2.5],[1.44,3],[1.39,3.22],[1.28,3.4],[1.08,3.53],[.7,3.62],[.3,3.66],[0,3.67]],maru:[[1.34,.98],[1.38,1.08],[1.395,1.5],[1.398,2.4],[1.385,2.95],[1.34,3.18],[1.22,3.34],[1,3.44],[.6,3.5],[.25,3.53],[0,3.535]]},_l={jr:3.22,maru:3.18},Ao={jr:1.475,maru:1.398},yl=s=>s==="maru"?xl.maru:xl.jr,Ai=s=>s==="maru"?"maru":"jr";function bl(s){let t=0;for(let e=1;e<s.length;e++)t+=Math.hypot(s[e][0]-s[e-1][0],s[e][1]-s[e-1][1]);return t}function ad(s){let t=[s[0]];for(let e=1;e<s.length;e++){let[n,i]=s[e-1],[r,o]=s[e],a=Math.max(1,Math.ceil(Math.hypot(r-n,o-i)/.16));for(let l=1;l<=a;l++)t.push([n+(r-n)*l/a,i+(o-i)*l/a])}return t}var vl={chuo:"#ec6a1c",sobu:"#f5c81a"},Ml=s=>s==="maru"?18:20,ld=(s,t)=>s==="maru"?t?[-5.9,-.3,4.95]:[-5.9,0,5.9]:[-7,-2.35,2.35,7];function cd(s,t,e){let n=Math.min(1,Math.abs(t)/Ao[Ai(s)]);if(s==="maru"){let a=.85*(1-Math.sqrt(Math.max(0,1-n*n))),l=Math.max(0,(e-2.9)/.64),u=.42*(1-Math.sqrt(Math.max(0,1-l*l)));return .62-a-u-Math.max(0,e-1.4)*.07-Math.max(0,1.15-e)*.35}let i=.3*(1-Math.sqrt(Math.max(0,1-Math.pow(n,6))))+.06*n*n,r=Math.max(0,(e-3.2)/.47),o=.28*(1-Math.sqrt(Math.max(0,1-r*r)));return .32-i-o-Math.max(0,e-2)*.12-Math.max(0,1.2-e)*.2}function Wr(s,t,e,n,i,r,o,a,l="#0e1113"){n<t&&([t,n]=[n,t]),s.fillStyle=l,s.beginPath(),s.roundRect(t-4*o,e-4*o,n-t+8*o,i-e+8*o,r+3*o),s.fill(),s.save(),s.beginPath(),s.roundRect(t,e,n-t,i-e,r),s.clip();let u=s.createLinearGradient(0,e,0,i);u.addColorStop(0,"#3c464a"),u.addColorStop(.5,"#283034"),u.addColorStop(1,"#1a2124"),s.fillStyle=u,s.fillRect(t,e,n-t,i-e),s.fillStyle="rgba(150,170,175,.32)",s.fillRect(t,e+(i-e)*.2,n-t,(i-e)*.42),s.fillStyle="rgba(255,250,235,.6)",s.fillRect(t,e+2*o,n-t,3.5*o);for(let h=t+7*o;h<n-4*o;h+=13*o)s.fillStyle="rgba(20,22,24,.7)",s.fillRect(h,e+7*o,1.4*o,9*o),s.beginPath(),s.arc(h+.7*o,e+19*o,2.6*o,0,7),s.strokeStyle="rgba(30,30,30,.7)",s.lineWidth=1.1*o,s.stroke();s.fillStyle=a,s.fillRect(t,i-(i-e)*.2,n-t,(i-e)*.2);let c=s.createLinearGradient(t,e,n,i);c.addColorStop(0,"rgba(225,235,242,.34)"),c.addColorStop(.45,"rgba(225,235,242,.08)"),c.addColorStop(.6,"rgba(225,235,242,.16)"),c.addColorStop(1,"rgba(225,235,242,0)"),s.fillStyle=c,s.fillRect(t,e,n-t,i-e),s.restore()}function ud(s,t){let e=yl(s),n=bl(e),i=Ml(s),r=s==="maru",o=ee(4096,1024,(a,l,u)=>{let c=l/2048,h=Gt(s.length*13+(t?5:0)),f=v=>{let T=0;for(let w=1;w<e.length;w++){let[A,E]=e[w-1],[R,I]=e[w],C=Math.hypot(R-A,I-E);if(v<=I){T+=C*Math.max(0,Math.min(1,(v-E)/(I-E)));break}T+=C}return u-T/n*u},d=v=>(v/i+.5)*l,p=_l[Ai(s)],m=ld(s,t),g=r?.64:.67,_=r?"rgba(150,40,50,.8)":s==="chuo"?"rgba(170,60,40,.75)":"rgba(60,90,140,.75)";if(r){let v=a.createLinearGradient(0,f(3.15),0,f(1));v.addColorStop(0,"#d72d24"),v.addColorStop(.55,"#c9261e"),v.addColorStop(1,"#b0201a"),a.fillStyle=v,a.fillRect(0,0,l,u),a.fillStyle="#5a5754",a.fillRect(0,0,l,f(p));for(let T=0;T<300;T++)a.fillStyle=`rgba(60,60,58,${.03+h()*.05})`,a.fillRect(h()*l,h()*f(p),20+h()*200,2+h()*6)}else{let v=a.createLinearGradient(0,f(3.2),0,f(1));v.addColorStop(0,"#d9dcde"),v.addColorStop(.3,"#c6cacd"),v.addColorStop(.48,"#d6d9db"),v.addColorStop(.62,"#bfc3c6"),v.addColorStop(1,"#a9adb0"),a.fillStyle=v,a.fillRect(0,0,l,u);for(let T=0;T<5e3;T++)a.fillStyle=`rgba(${h()<.5?"255,255,255":"70,72,74"},${.025+h()*.045})`,a.fillRect(h()*l,h()*u,40+h()*300,c*.8);for(let T=-i/2+1.6;T<i/2;T+=2.4)a.fillStyle="rgba(60,62,64,.10)",a.fillRect(d(T),f(3.15),1.2*c,f(1.05)-f(3.15));a.fillStyle="#8e9295",a.fillRect(0,0,l,f(p));for(let T=0;T<300;T++)a.fillStyle=`rgba(50,50,48,${.03+h()*.05})`,a.fillRect(h()*l,h()*f(p),20+h()*200,2+h()*6)}a.fillStyle="rgba(30,30,30,.4)",a.fillRect(0,f(p),l,2.5*c);let x=r?2.88:2.86,S=r?1.96:1.92,y=[-i/2+(r?1.75:.7),i/2-(t?r?2.35:2.6:r?1.75:.7)],b=[y[0],...m.flatMap(v=>[v-g-.32,v+g+.32]),y[1]];for(let v=0;v<b.length;v+=2){let T=b[v]+.2,w=b[v+1]-.2;if(w-T<.45)continue;let A=Math.max(1,Math.round((w-T)/1.75));for(let E=0;E<A;E++){let R=T+(w-T)*E/A+(E?.07:0),I=T+(w-T)*(E+1)/A-(E<A-1?.07:0);Wr(a,d(R),f(x),d(I),f(S),(r?9:5)*c,c,_)}}for(let v of m){let T=d(v-g),w=d(v+g),A=f(r?3:3.08),E=f(1);if(a.fillStyle=r?"#c4241d":"#bcc0c3",a.fillRect(T,A,w-T,E-A),!r){let R=a.createLinearGradient(T,0,w,0);R.addColorStop(0,"rgba(255,255,255,.08)"),R.addColorStop(.5,"rgba(0,0,0,.06)"),R.addColorStop(1,"rgba(255,255,255,.08)"),a.fillStyle=R,a.fillRect(T,A,w-T,E-A)}a.strokeStyle="rgba(20,20,20,.8)",a.lineWidth=2.4*c,a.strokeRect(T,A,w-T,E-A),a.lineWidth=2*c,a.beginPath(),a.moveTo((T+w)/2,A),a.lineTo((T+w)/2,E),a.stroke();for(let R of[-1,1])Wr(a,d(v+R*g*.5-.15),f(r?2.92:2.88),d(v+R*g*.5+.15),f(r?1.6:1.7),5*c,c,_)}if(r){let v=f(3.115),T=f(3.025);a.fillStyle="#f4f2ec",a.fillRect(0,v,l,T-v),a.strokeStyle="#c9261e",a.lineWidth=1.5*c,a.beginPath();for(let w=0;w<=l;w+=2){let A=(v+T)/2+Math.sin(w/l*i/.5*Math.PI*2)*(T-v)*.26;w?a.lineTo(w,A):a.moveTo(w,A)}a.stroke();for(let w of[-i/2+.95,...t?[]:[i/2-.95]]){let A=d(w),E=f(2.42),R=(f(2.18)-f(2.66))/2;a.fillStyle="#e8e6e0",a.beginPath(),a.arc(A,E,R+7*c,0,7),a.fill(),a.fillStyle="#0f1214",a.beginPath(),a.arc(A,E,R+3*c,0,7),a.fill();let I=a.createLinearGradient(A-R,E-R,A+R,E+R);I.addColorStop(0,"#5c6a70"),I.addColorStop(.5,"#283236"),I.addColorStop(1,"#1a2023"),a.fillStyle=I,a.beginPath(),a.arc(A,E,R,0,7),a.fill()}if(t){let w=i/2-1.15;a.fillStyle="#0e1012",a.beginPath(),a.roundRect(d(w),f(3.28),l-d(w)+60*c,f(1.34)-f(3.28),[80*c,0,0,80*c]),a.fill();let A=a.createLinearGradient(0,f(3),0,f(2));A.addColorStop(0,"#55636b"),A.addColorStop(.5,"#232d33"),A.addColorStop(1,"#151b1f"),a.fillStyle=A,a.beginPath(),a.roundRect(d(w+.28),f(2.98),l-d(w+.28)+40*c,f(2.02)-f(2.98),[50*c,0,0,50*c]),a.fill();let E=i/2-1.5,R=d(E-.27),I=d(E+.27);a.strokeStyle="rgba(20,20,20,.8)",a.lineWidth=2.4*c,a.beginPath(),a.roundRect(R,f(3),I-R,f(1.05)-f(3),8*c),a.stroke(),Wr(a,d(E-.19),f(2.88),d(E+.19),f(2.1),8*c,c,_),a.fillStyle="#cfd1d2",a.fillRect(I+6*c,f(2.2),4*c,f(1.4)-f(2.2)),a.fillStyle="#f4f2ec",a.beginPath(),a.moveTo(d(i/2-3.15),f(3.11)),a.lineTo(d(i/2-2.8),f(3.11)),a.bezierCurveTo(d(i/2-2.6),f(2.4),d(i/2-2.1),f(1.6),d(i/2-1.95),f(.98)),a.lineTo(d(i/2-2.75),f(.98)),a.bezierCurveTo(d(i/2-2.85),f(1.6),d(i/2-3.05),f(2.4),d(i/2-3.15),f(3.11)),a.fill(),a.strokeStyle="#f4f2ec",a.lineWidth=5*c,a.beginPath(),a.moveTo(d(i/2-3.4),f(3.07)),a.bezierCurveTo(d(i/2-3.32),f(2.4),d(i/2-3.1),f(1.6),d(i/2-3),f(.98)),a.stroke()}}else{let v=vl[s];if(a.fillStyle=v,a.fillRect(0,f(1.86),l,f(1.64)-f(1.86)),a.fillStyle="rgba(255,255,255,.18)",a.fillRect(0,f(1.86),l,2*c),a.fillStyle=v,a.fillRect(0,f(3.08),l,f(2.99)-f(3.08)),a.fillStyle="#141617",a.fillRect(d(m[1]+1.2),f(3.04),70*c,f(2.9)-f(3.04)),a.fillStyle="rgba(255,170,60,.85)",a.fillRect(d(m[1]+1.2)+8*c,f(3),50*c,4*c),t){let T=i/2-.75;a.fillStyle="#0e1012",a.fillRect(d(T),f(3.12),l,f(1.95)-f(3.12));let w=i/2-1.6,A=d(w-.3),E=d(w+.3);a.strokeStyle="rgba(20,20,20,.75)",a.lineWidth=2.4*c,a.strokeRect(A,f(3.05),E-A,f(1.05)-f(3.05)),Wr(a,d(w-.22),f(2.86),d(w+.22),f(2.1),5*c,c,_)}}a.fillStyle="rgba(25,25,25,.45)",a.fillRect(0,f(1.02),l,3*c);let M=a.createLinearGradient(0,f(1.45),0,f(.98));M.addColorStop(0,"rgba(70,58,48,0)"),M.addColorStop(1,"rgba(70,58,48,.32)"),a.fillStyle=M,a.fillRect(0,f(1.45),l,f(.98)-f(1.45)),Kt(a,l,u,{streaks:.35,stains:.25,rust:.05,seed:71+s.length})},{rough:r?.3:.2,metal:r?.08:.5,clean:!0});return o.map.userData.maxTex=4096,o.map.anisotropy=8,o}function hd(s){return ee(1024,1024,(t,e,n)=>{let i=e/512,r=Ao[Ai(s)],o=l=>(l/(2*r)+.5)*e,a=l=>n-(l-.95)/2.75*n;if(s==="maru"){let l=t.createLinearGradient(0,a(3.5),0,a(1));l.addColorStop(0,"#d42c23"),l.addColorStop(1,"#b3211b"),t.fillStyle=l,t.fillRect(0,0,e,n),t.fillStyle="#5a5754",t.fillRect(0,0,e,a(3.5)),t.fillStyle="#0e1012",t.beginPath(),t.roundRect(o(-1.36),a(3.4),o(1.36)-o(-1.36),a(1.3)-a(3.4),[170*i,170*i,110*i,110*i]),t.fill();let u=t.createLinearGradient(0,a(3),0,a(2));u.addColorStop(0,"#62717a"),u.addColorStop(.35,"#2c3840"),u.addColorStop(1,"#141a1e"),t.fillStyle=u,t.beginPath(),t.roundRect(o(-1.14),a(3),o(1.14)-o(-1.14),a(2.02)-a(3),[110*i,110*i,40*i,40*i]),t.fill(),t.fillStyle="rgba(0,0,0,.6)",t.fillRect(o(-.42),a(3),5*i,a(2.02)-a(3)),t.fillStyle="rgba(230,238,245,.18)",t.beginPath(),t.ellipse(o(-.4),a(2.8),110*i,34*i,-.15,0,7),t.fill(),t.fillStyle="#050607",t.fillRect(o(-.75),a(3.24),o(.75)-o(-.75),a(3.05)-a(3.24)),t.fillStyle="#ffb43a",t.font=`700 ${20*i}px ${Lr}`,t.textAlign="center",t.fillText("\u6C60\u888B",o(.25),a(3.09)),t.fillStyle="#ff8a2a",t.font=`700 ${14*i}px ${Lr}`,t.fillText("A",o(-.55),a(3.09));for(let h of[-1,1]){t.fillStyle="#24272a",t.beginPath(),t.roundRect(o(h*.98)-34*i,a(1.58)-13*i,68*i,26*i,12*i),t.fill();for(let f of[-1,1])t.fillStyle="#fffbe8",t.beginPath(),t.arc(o(h*.98)+f*12*i,a(1.58),7.5*i,0,7),t.fill();t.fillStyle="#5a1210",t.beginPath(),t.arc(o(h*.72),a(1.58),6*i,0,7),t.fill()}t.fillStyle="#e9e7e2",t.fillRect(o(-.18),a(1.25),o(.18)-o(-.18),4*i);let c=t.createLinearGradient(0,a(1.3),0,a(.95));c.addColorStop(0,"rgba(60,45,35,0)"),c.addColorStop(1,"rgba(40,30,25,.45)"),t.fillStyle=c,t.fillRect(0,a(1.3),e,a(.95)-a(1.3))}else{t.fillStyle="#cfd2d4",t.fillRect(0,0,e,n),t.fillStyle="#8e9295",t.fillRect(0,0,e,a(3.5)),t.fillStyle="#101315",t.beginPath(),t.roundRect(o(-1.42),a(3.42),o(1.42)-o(-1.42),a(1.95)-a(3.42),30*i),t.fill();let l=t.createLinearGradient(0,a(3.2),0,a(2.1));l.addColorStop(0,"#5a6870"),l.addColorStop(.45,"#25303a"),l.addColorStop(1,"#141a1d"),t.fillStyle=l,t.fillRect(o(-1.3),a(3.12),o(1.3)-o(-1.3),a(2.05)-a(3.12)),t.fillStyle="#0a0b0c",t.fillRect(o(-.36),a(3.12),o(.36)-o(-.36),a(2.05)-a(3.12)),t.fillStyle="rgba(60,72,80,.8)",t.fillRect(o(-.3),a(3),o(.3)-o(-.3),a(2.3)-a(3)),t.fillStyle="#050607",t.fillRect(o(-.78),a(3.37),o(.78)-o(-.78),a(3.17)-a(3.37)),t.fillStyle=s==="chuo"?"#ff8a2a":"#ffd23a",t.font=`700 ${20*i}px ${Lr}`,t.textAlign="center",t.fillText(s==="chuo"?"\u5FEB\u901F":"\u5404\u99C5\u505C\u8ECA",o(0),a(3.21)),t.fillStyle=vl[s],t.fillRect(0,a(1.95),e,a(1.62)-a(1.95));for(let c of[-1,1])t.fillStyle="#1d1f21",t.beginPath(),t.roundRect(o(c*1.02)-34*i,a(1.47)-13*i,68*i,26*i,6*i),t.fill(),t.fillStyle="#fff6dc",t.fillRect(o(c*1.02)-26*i,a(1.47)-7*i,28*i,14*i),t.fillStyle="#6a1512",t.fillRect(o(c*1.02)+8*i,a(1.47)-6*i,16*i,12*i);let u=t.createLinearGradient(0,a(1.4),0,a(.95));u.addColorStop(0,"rgba(60,50,40,0)"),u.addColorStop(1,"rgba(50,42,35,.4)"),t.fillStyle=u,t.fillRect(0,a(1.4),e,a(.95)-a(1.4))}Kt(t,e,n,{streaks:.3,stains:.2,seed:81})},{rough:s==="maru"?.3:.32,metal:s==="maru"?.08:.3,clean:!0})}function Sl(s,t){let e=yl(s),n=ad(e),i=bl(e),r=Ml(s),o=r-.5,a=o/2,l=s==="maru",u=_l[Ai(s)],c=Ao[Ai(s)],h=new qt,f=new Map,d=(v,T)=>{T.attributes.uv||T.setAttribute("uv",new tt(new Float32Array(T.attributes.position.count*2),2));let w=f.get(v);w||(w=[],f.set(v,w)),w.push(T.index?T.toNonIndexed():T)},p=(v,T,w,A,E,R,I,C=0)=>{let L=new Rt(E,R,I);C&&L.rotateX(C),L.translate(T,w,A),d(v,L)},m=(v,T,w,A,E,R,I,C)=>{let L=new Te,P=E/2-C,N=I/2-C;L.moveTo(-P,-I/2),L.lineTo(P,-I/2),L.absarc(P,-N,C,-Math.PI/2,0,!1),L.lineTo(E/2,N),L.absarc(P,N,C,0,Math.PI/2,!1),L.lineTo(-P,I/2),L.absarc(-P,N,C,Math.PI/2,Math.PI,!1),L.lineTo(-E/2,-N),L.absarc(-P,-N,C,Math.PI,Math.PI*1.5,!1);let U=new De(L,{depth:R,bevelEnabled:!0,bevelSize:Math.min(.04,R*.3),bevelThickness:Math.min(.04,R*.3),bevelSegments:2,curveSegments:4});U.rotateX(-Math.PI/2),U.translate(T,w-R/2,A),d(v,U)},g=(v,T,w,A,E,R,I,C=12)=>{let L=new Zt(E,E,R,C);I==="x"?L.rotateZ(Math.PI/2):I==="z"&&L.rotateX(Math.PI/2),L.translate(T,w,A),d(v,L)},_=(v,T,w,A,E)=>{let R=[],I=[],C=[];for(let F=0;F<T;F++)for(let it=0;it<v;it++){let X=w(it,F);R.push(X[0],X[1],X[2]),I.push(X[3],X[4])}for(let F=0;F+1<T;F++)for(let it=0;it+1<v;it++){let X=F*v+it,_t=X+1,yt=X+v,zt=yt+1;C.push(X,_t,zt,X,zt,yt)}let L=new St;L.setAttribute("position",new tt(R,3)),L.setAttribute("uv",new tt(I,2)),L.setIndex(C),L.computeVertexNormals();let P=0,N=L.attributes.normal,U=L.attributes.position,V=new D,B=new D;for(let F=0;F<N.count;F++)V.fromBufferAttribute(U,F),B.fromBufferAttribute(N,F),P+=Math.sign(E(V,B));if(P<0){for(let F=0;F<C.length;F+=3){let it=C[F+1];C[F+1]=C[F+2],C[F+2]=it}L.setIndex(C),L.computeVertexNormals()}d(A,L)},x=ud(s,t),S=ut(l?5920596:9080465,{rough:.6,metal:l?.15:.35}),y=(v,T,w)=>w>0&&t?a+cd(s,v,T):w*a;{let v=[0];for(let A=1;A<n.length;A++)v.push(v[A-1]+Math.hypot(n[A][0]-n[A-1][0],n[A][1]-n[A-1][1]));let T=n.findIndex(A=>A[1]>=u-.01),w=4;for(let A of[1,-1])for(let[E,R,I]of[[0,T,x],[T,n.length-1,S]])_(w+1,R-E+1,(C,L)=>{let P=n[E+L],N=C/w,U=N<=0?y(P[0],P[1],-1):N>=1?y(P[0],P[1],1):-a+o*N;return[A*P[0],P[1],U,U/r+.5,v[E+L]/i]},I,(C,L)=>L.x*C.x+L.y*(C.y-2))}let b=ut(l?12067613:11843771,{rough:.45,metal:l?.1:.5}),M=hd(s);for(let v of[-1,1])if(t&&v>0){_(23,n.length,(E,R)=>{let[I,C]=n[R],L=I*(-1+2*E/22);return[L,C,y(L,C,1),L/(2*c)+.5,(C-.95)/2.75]},M,(E,R)=>R.z);let A=ut(2763822,{rough:.6,metal:.4});l?(_(23,2,(E,R)=>{let I=n[0][0]*.92*(-1+2*E/22);return[I,R?1:.42,y(I,1,1)-.06-(1-R)*.05,0,0]},A,(E,R)=>R.z),p(ut(3815478,{rough:.5,metal:.6}),0,.78,a+.55,.28,.2,.5)):(p(A,0,.6,a+.12,2.4,.5,.1,.3),p(ut(3815478,{rough:.5,metal:.6}),0,.82,a+.35,.3,.22,.55));for(let E of[-1,1])p(ut(1118481),E*.55,2.12,y(E*.55,2.12,1)+.02,.03,.5,.02)}else{let w=[...e.map(([L,P])=>[-L,P]),...[...e].reverse().map(([L,P])=>[L,P])];w.push(w[0]);let A=[],E=[],R=0,I=2.2;for(let L=0;L+1<w.length;L++){let P=w[L],N=w[L+1],U=[P,N,[R,I]],V=v>0?[0,1,2]:[0,2,1];for(let B of V){let F=U[B];A.push(F[0],F[1],v*a),E.push(0,0)}}for(let L=0;L<A.length;L+=9){let P=A[L+3]-A[L],N=A[L+4]-A[L+1],U=A[L+6]-A[L],V=A[L+7]-A[L+1];if((P*V-N*U)*v<0)for(let B=0;B<3;B++){let F=A[L+3+B];A[L+3+B]=A[L+6+B],A[L+6+B]=F}}let C=new St;C.setAttribute("position",new tt(A,3)),C.setAttribute("uv",new tt(E,2)),C.computeVertexNormals(),d(b,C),p(ut(1842462,{rough:.9}),0,2,v*(a+.12),1.05,2.05,.24);for(let L=0;L<4;L++)p(ut(2895150,{rough:.8}),0,2,v*(a+.03+L*.055),1.09,2.09,.015)}{let v=e[e.length-1][1];if(l){let T=ut(8224897,{rough:.6,metal:.2}),w=ut(6975089,{rough:.6,metal:.3});for(let A of[-4.4,4.4]){m(T,0,v+.08,A,1.9,.16,3.3,.35);for(let E=-5;E<=5;E++)p(w,0,v+.165,A+E*.26,1.4,.01,.07)}}else{let T=ut(12172736,{rough:.45,metal:.55}),w=ut(4869713,{rough:.6,metal:.4});for(let A of[-4.6,4.6]){m(T,0,v+.14,A,1.9,.28,2.6,.2);for(let E of[-1,1])g(w,E*.45,v+.29,A,.32,.03,"y",16)}}for(let T of[-1,1])p(ut(7238261,{rough:.5,metal:.6}),T*(e[5][0]-.02),u,0,.05,.05,o);if(!l&&!t){let T=ut(3948353,{rough:.5,metal:.6}),w=ut(14078664,{rough:.4}),A=1.2;for(let I of[-1,1])g(w,I*.5,v+.12,A,.08,.22,"y",8);p(T,0,v+.26,A,1.2,.06,.6);let E=(I,C,L,P,N,U,V)=>{let B=new D(I,C,L),F=new D(P,N,U),it=B.distanceTo(F),X=new Zt(V,V,it,6);X.applyQuaternion(new re().setFromUnitVectors(new D(0,1,0),F.clone().sub(B).normalize())),X.translate((I+P)/2,(C+N)/2,(L+U)/2),d(T,X)},R=4.95;E(0,v+.3,A-.3,0,v+.85,A+.9,.05),E(0,v+.85,A+.9,0,R-.05,A-.2,.035),p(T,0,R,A-.2,1.8,.05,.1),p(T,0,R-.06,A-.2,1.4,.04,.3)}}{let v=ut(1513498,{rough:.85}),T=ut(5001041,{rough:.6,metal:.4}),w=ut(2763564,{rough:.7,metal:.3});p(v,0,.94,0,2.5,.1,o-6.4);let A=Gt(s.length*3+(t?1:0));for(let E=-a+4.6;E<a-4.6;){let R=.8+A()*1.8,I=(A()<.5?-1:1)*(.55+A()*.35);p(A()<.5?T:w,I,.68,E+R/2,.7+A()*.4,.45+A()*.15,R),E+=R+.2+A()*.6}l&&p(ut(3948096,{rough:.6,metal:.3}),0,.9,0,e[0][0]*2-.04,.16,o-5.6)}{let v=ut(2960169,{rough:.6,metal:.5}),T=ut(3814448,{rough:.4,metal:.7}),w=ut(10131606,{rough:.25,metal:.9}),A=ut(4867908,{rough:.5,metal:.5}),E=l?.7175:.5335;for(let R of[-a+2.6,a-2.6]){for(let I of[-1,1]){p(v,I*(E+.3),.62,R,.14,.22,2.5);for(let C of[-1.05,1.05])p(v,I*(E+.3),.46,R+C,.2,.24,.36),g(A,I*(E+.3),.66,R+C,.09,.22,"y",8),g(T,I*(E+.02),.43,R+C,.43,.1,"x",18),g(w,I*E,.43,R+C,.43,.04,"x",18);l&&(p(v,I*1.25,.45,R,.5,.08,.35),p(ut(5920336,{rough:.5,metal:.6}),I*1.45,.22,R,.3,.05,.4))}for(let I of[-1.05,1.05])g(v,0,.43,R+I,.08,2*E,"x",8);p(v,0,.78,R,2,.16,.5)}}for(let[v,T]of f){let w=fn(T.map(A=>{let E=A.clone();for(let R of Object.keys(E.attributes))R!=="position"&&R!=="normal"&&R!=="uv"&&E.deleteAttribute(R);return E}),!1);w&&h.add(new Et(w,v))}return h.traverse(v=>{v instanceof Et&&(v.castShadow=!0,v.receiveShadow=!0)}),{name:s+(t?"_cab":""),kind:s,cab:t,len:r,group:h}}function Xr(s,t,e,n,i,r,o){let a=n*n/(2*i),l=n/i;return u=>{let c=u-r;if(c<-l){let m=t-a+(c+l)*n;return m<s?null:m}if(c<0){let m=c+l;return t-a+n*m-.5*i*m*m}if(c<o)return t;let h=c-o,f=22,d=f/i,p=h<d?t+.5*i*h*h:t+.5*i*d*d+f*(h-d);return p>e?null:p}}function Tl(s){let e=(b,M)=>{let v=0,T=b.len;for(let w=0;w<40;w++){let A=(v+T)/2;b.at(A).x<M?v=A:T=A}return(v+T)/2},n=(b,M)=>{let v=0,T=b.len;for(let w=0;w<40;w++){let A=(v+T)/2;b.at(A).x>M?v=A:T=A}return(v+T)/2},i=s.maruA.reversed(),r=s.maruB,o=n(i,qn),a=n(i,Yn),l=e(r,qn),u=e(r,Yn),c=e(r,51)+108+5*.5,h=b=>{let M=c+11*b;return M<l-30||M>u+150?null:M},f=b=>{let M=b-78,v=a-20+(M>0?8*M+.12*M*M:8*M);return v<a-150||v>o+150?null:v},d=s.chuoN,p=s.chuoS.reversed(),m=s.sobuA,g=s.sobuB.reversed(),_=b=>M=>fe(b.at(M).x),x=b=>M=>Xn(b.at(M).x),S=[{kind:"maru",path:i,y:()=>dt,cars:6,len:18,gap:.5,visible:b=>b>a-16&&b<o+16,head:f},{kind:"maru",path:r,y:()=>dt,cars:6,len:18,gap:.5,visible:b=>b>l-16&&b<u+16,head:h},{kind:"chuo",path:d,y:_(d),cars:10,len:20,gap:.5,head:Xr(e(d,-420),e(d,64),e(d,1200),16,1,-55,35)},{kind:"chuo",path:p,y:_(p),cars:10,len:20,gap:.5,head:Xr(n(p,900),n(p,-128),n(p,-700),16,1,55,35)},{kind:"sobu",path:m,y:x(m),cars:10,len:20,gap:.5,head:Xr(e(m,-420),e(m,62),e(m,1500),16,.9,-62,35)},{kind:"sobu",path:g,y:x(g),cars:10,len:20,gap:.5,head:Xr(n(g,1100),n(g,-128),n(g,-700),15,.9,100,30)}],y=[...S];for(let b of S)if(b.kind!=="maru"){let M=b.head;y.push({...b,head:v=>M(v-150/2)})}return{runs:y,period:150}}function wl(s,t){let e=[];for(let n of s.runs){let i=(t%s.period+s.period)%s.period;for(let r of[i-s.period,i,i+s.period]){let o=n.head(r);if(o!==null)for(let a=0;a<n.cars;a++){let l=o-a*(n.len+n.gap)-1.6,u=l-n.len+3.2;if(u<-50||l>n.path.len+50||n.visible&&!n.visible((l+u)/2))continue;let c=n.path.at(l),h=n.path.at(u),f=n.y(l),d=n.y(u),p=new D((c.x+h.x)/2,(f+d)/2,(c.z+h.z)/2),m=new D(c.x-h.x,f-d,c.z-h.z).normalize(),g=new D().crossVectors(m,new D(0,1,0)).normalize(),_=new D().crossVectors(g,m),x=new Lt().makeBasis(g.multiplyScalar(-1),_,m).setPosition(p),S=a===0||a===n.cars-1;a===n.cars-1&&x.multiply(new Lt().makeRotationY(Math.PI)),e.push({kind:n.kind,cab:S,front:a===0,m:x})}}}return e}function fd(s){return(t,e,n)=>{if(t>-160&&t<300){let i=s.riverS.project(t,e);if(i.lat<0&&i.dist<80){let r=s.chuoS.project(t,e);if(r.lat>-4&&r.dist<60)return fe(t)-.6}}if(t>-20&&t<82){let i=s.sotobori.project(t,e),r=s.maruA.project(t,e),o=s.maruB.project(t,e),a=r.lat>-8.5&&o.lat<8.5&&r.dist<30;if(i.dist<10&&i.lat>=-ne-1&&i.lat<ne+2.5&&a&&t>8)return Math.min(n,dt-.5);if(i.dist<10&&i.lat>=-ne+1.5&&i.lat<ne+1)return s.sbY(t,e);let l=s.riverN.project(t,e);if(t>8&&i.lat<-ne+1.5&&l.lat>0&&l.dist<40&&r.lat>-11&&o.lat<9&&r.dist<30)return Math.min(n,dt-.5,4.6+Math.max(0,l.lat-.8)*.6)}return n}}function dd(s,t,e){let n=s.roads.filter(a=>Hr[a.k]&&!a.bridge).map(a=>({w:Hr[a.k],g:a.g})),i=(a,l,u)=>{let c=1e9;for(let h=1;h<u.length;h++){let f=u[h-1][0],d=u[h-1][1],p=u[h][0]-f,m=u[h][1]-d,g=p*p+m*m||1,_=Math.max(0,Math.min(1,((a-f)*p+(l-d)*m)/g));c=Math.min(c,Math.hypot(a-f-p*_,l-d-m*_))}return c},r=(a,l,u)=>{let c=!1;for(let h=0,f=u.length-1;h<u.length;f=h++){let[d,p]=u[h],[m,g]=u[f];p>l!=g>l&&a<(m-d)*(l-p)/(g-p)+d&&(c=!c)}return c},o=e.filter(a=>Math.hypot(a.g[0][0],a.g[0][1])<900);return(a,l,u)=>{for(let f of n)if(i(a,l,f.g)<f.w/2+u)return!1;for(let f of s.rails)if(i(a,l,f.g)<3+u)return!1;let c=t.riverN.project(a,l),h=t.riverS.project(a,l);if(c.dist<60&&h.dist<60&&c.lat<u&&h.lat>-u)return!1;for(let f of o)if(Math.abs(f.g[0][0]-a)<150&&Math.abs(f.g[0][1]-l)<150&&r(a,l,f.g))return!1;return!0}}function pd(s,t){let e=s.sotobori,n=2,i=Math.ceil(e.len/n)+1,r=[];for(let h=0;h<i;h++){let f=e.at(h*n);r.push(t.raw(f.x,f.z))}let o=12,a=r.map((h,f)=>{let d=0,p=0;for(let m=-o;m<=o;m++){let g=r[Math.min(i-1,Math.max(0,f+m))],_=1-Math.abs(m)/(o+1);d+=g*_,p+=_}return d/p}),l=dt+4.6,u=0;for(let h=0;h<i;h++){let f=e.at(h*n).x;f>14&&f<42&&(u=Math.max(u,l-a[h]))}let c=a.map((h,f)=>{let d=e.at(f*n).x,p=d<14?14-d:d>42?d-42:0,m=Math.max(0,1-p/30);return h+u*m*m*(3-2*m)});return(h,f)=>{let d=Math.max(0,Math.min(e.len,e.project(h,f).s))/n,p=Math.min(i-2,Math.floor(d)),m=d-p;return c[p]*(1-m)+c[p+1]*m}}async function Al(s,t=()=>{},e={}){Ga("summer");let[n,i,r,o,a,l]=await Promise.all([s.bin("dem_near.bin"),s.bin("dem_far.bin"),s.json("osm.json"),s.json("plateau.json"),s.image("photo_near.jpg"),s.image("photo_far.jpg")]);await Va(s.texture,e.normals),Nr.length=0,fo.length=0,po(!0),await t("data");let u=new Br(xo(n),xo(i)),c=Qa(r),h=nl(c,u);c.sbY=pd(c,u),u.override=fd(c);let f=il(c);u.hole=(y,b)=>f(y,b)||y>Ut.x0+.5&&y<Ut.x1-.5&&b>Ut.z0-12&&b<Ut.z1+2&&u.raw(y,b)<17;let d=new qt;d.add(ja(u,_o(a,640,u),_o(l,5e3,u),e.detail??1)),await t("ground"),d.add(sl(c,h)),d.add(ll(c,(y,b)=>u.height(y,b))),d.add(pl()),await t("rail");let p=(y,b)=>Math.hypot(y,b)<450||y>0&&Math.abs(Math.atan2(b,y)-.35)<.75,m=(y,b)=>{if(f(y,b))return!0;if(y>-170&&y<300){let M=c.riverS.project(y,b),v=c.chuoS.project(y,b);if(M.lat<.5&&v.lat>-2.5&&v.dist<70)return!0}return!1},g=o.buildings.map((y,b)=>({id:-1-b,key:y.id,g:y.g,h:y.h,lv:null,mh:null,ml:null,part:!1,k:"yes"})),_=(y,b)=>{if(y<40||y>330)return!1;let M=c.riverN.project(y,b);return M.lat>0&&M.lat<22&&M.dist<40};d.add(dl(g,u,m,{radius:2600,keep:p,riverside:_})),d.add(ml(c,u,dd(r,c,g))),d.add(gl(r,c,u,(y,b)=>u.hole(y,b))),po(!1),await t("town");let x=Tl(c),S=[];for(let y of["chuo","sobu","maru"])for(let b of[!1,!0])S.push(Sl(y,b));return{world:d,ground:u,lines:c,models:S,timetable:x,walkways:[...Nr],obstacles:[...fo]}}function El(){let s=tl,t=Math.cos(s.yaw),e=Math.sin(s.yaw);return{spawn:[s.x,s.z,Math.atan2(-t,-e),s.pitch],view:[1,0,s.y,s.fov],region:[-130,-170,660,380,Ht]}}function Rl(s,t){let e=new Float32Array(t.length*13);return t.forEach((n,i)=>{let r=s.findIndex(a=>a.kind===n.kind&&a.cab===n.cab),o=n.m.elements;e[i*13]=r;for(let a=0;a<3;a++)for(let l=0;l<4;l++)e[i*13+1+a*4+l]=o[l*4+a]}),e}var md=Number(globalThis.process?.env?.MAX_TEX??2048);function Cl(s,t){let e=document.createElement("canvas");return e.width=s,e.height=t,e}function Pl(s){let t=s.image;if(!t)return null;let e=t.width,n=t.height;if(!e||!n)return null;if(!t.getContext&&!t.data){let i=Cl(e,n);return i.getContext("2d").drawImage(t,0,0),Pl(Object.assign(Object.create(s),{image:i}))}if(t.getContext){let i=1,r=Math.max(md,s.userData?.maxTex??0);for(;Math.max(e*i,n*i)>r;)i/=2;let o=Math.max(1,Math.round(e*i)),a=Math.max(1,Math.round(n*i)),l=t;if(i<1){l=Cl(o,a);let c=l.getContext("2d");c.imageSmoothingQuality="high",c.drawImage(t,0,0,o,a)}let u=l.getContext("2d").getImageData(0,0,o,a).data;return{w:o,h:a,data:new Uint8Array(u.buffer,u.byteOffset,u.byteLength)}}if(t.data){let i=t.data,r=e*n,o=i.length/r,a=new Uint8Array(r*4),l=i instanceof Uint8Array||i instanceof Uint8ClampedArray?1:255;for(let c=0;c<r;c++)for(let h=0;h<4;h++){let f=h<o?i[c*o+h]*l:h===3?255:o===1?i[c*o]*l:0;a[c*4+h]=Math.max(0,Math.min(255,Math.round(f)))}let u=new Uint8Array(r*4);for(let c=0;c<n;c++)u.set(a.subarray((n-1-c)*e*4,(n-c)*e*4),c*e*4);return{w:e,h:n,data:u}}return console.warn("unreadable texture",s.name),null}async function Il(s,t,e,n){let i=new Map,r=new Map,o=[],a=Object.keys(s);e.begin(a);let l=0,u=0;function c(S){if(!S)return-1;if(i.has(S))return i.get(S);let y=Pl(S);if(!y)return i.set(S,-1),-1;let b=S.image,M=(S.wrapS===pe?1:0)|(S.wrapT===pe?2:0)|(S.colorSpace===Bt?4:0)|(b.getContext?S.flipY?8:0:8);return e.texture(y.w,y.h,M,S.name||S.userData.surface||"",y.data),i.set(S,l),l++}function h(S){if(r.has(S))return r.get(S);let y=S,b=y.color??new xt(1,1,1),M=y.emissive?y.emissive.clone().multiplyScalar(y.emissiveIntensity??1):new xt(0,0,0),v=new Int32Array([c(y.map),c(y.emissiveMap),c(y.alphaMap)]),T=new Float32Array([b.r,b.g,b.b,M.r,M.g,M.b,y.roughness??1,y.metalness??0,y.opacity??1,y.alphaTest??0]),w=(y.transparent?1:0)|(y.side===xe?2:0)|(y.side===Pr?4:0)|(y.vertexColors?8:0)|(S instanceof yn?16:0)|(y.depthWrite===!1?32:0)|(y.blending===Xs?64:0);return e.material(T,v,w,JSON.stringify({type:S.type,name:S.name,...S.userData})),r.set(S,u),u++}let f=new Set;a.forEach((S,y)=>{let b=s[S];b.updateMatrixWorld(!0),b.traverseVisible(M=>{if(!(M instanceof Et)||M instanceof ci)return;if(Array.isArray(M.material)){f.add("multi-material "+M.name);return}!(M.material instanceof Jt)&&!(M.material instanceof yn)&&f.add(M.material.type+" "+(M.material.name||M.name));let v=M instanceof Bn?M.count:1;for(let T=0;T<v;T++)o.push({era:y,mesh:M,instance:M instanceof Bn?T:-1})})});for(let S of f)console.warn("material kept as plain colour:",S);let d=new Lt,p=new Lt,m=new bt,g=new D,_=new xt,x=0;for(let{era:S,mesh:y,instance:b}of o){let M=y.geometry,v=M.attributes.position;if(!v)continue;M.attributes.normal||M.computeVertexNormals();let T=M.attributes.normal,w=M.attributes.uv,A=M.attributes.color,E=M.attributes.emissiveGain;d.copy(y.matrixWorld);let R=null;if(b>=0){let X=y;X.getMatrixAt(b,p),d.multiply(p),X.instanceColor&&(X.getColorAt(b,_),R=_)}m.getNormalMatrix(d);let I=v.count,C=M.index,L=C?C.count:I,P=h(y.material),N=new Float32Array(I*3),U=new Float32Array(I*3);for(let X=0;X<I;X++)g.fromBufferAttribute(v,X).applyMatrix4(d).toArray(N,X*3),g.fromBufferAttribute(T,X).applyNormalMatrix(m).toArray(U,X*3);let V=null,B=null,F=null;if(w){V=new Float32Array(I*2);for(let X=0;X<I;X++)V[X*2]=w.getX(X),V[X*2+1]=w.getY(X)}if(A||R){B=new Float32Array(I*3);for(let X=0;X<I;X++)B[X*3]=A?A.getX(X):1,B[X*3+1]=A?A.getY(X):1,B[X*3+2]=A?A.getZ(X):1,R&&(B[X*3]*=R.r,B[X*3+1]*=R.g,B[X*3+2]*=R.b)}if(E){F=new Float32Array(I);for(let X=0;X<I;X++)F[X]=E.getX(X)}let it=new Uint32Array(L);for(let X=0;X<L;X++)it[X]=C?C.getX(X):X;if(d.determinant()<0)for(let X=0;X<L;X+=3){let _t=it[X+1];it[X+1]=it[X+2],it[X+2]=_t}await e.mesh({era:S,material:P,pos:N,nrm:U,uv:V,col:B,gain:F,idx:it}),n&&await n(++x,o.length)}for(let S of t.obstacles)e.obstacle(S);for(let S of t.walkways)e.walkway(S);e.layout(t.layout.spawn,t.layout.view,t.layout.region)}var Ei={path:""};async function Ll(s){let t=await fetch(Ei.path+"textures/"+s+".jpg");if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC textures/"+s+".jpg");let e=await createImageBitmap(await t.blob()),n=document.createElement("canvas");n.width=e.width,n.height=e.height,n.getContext("2d",{willReadFrequently:!0}).drawImage(e,0,0);let i=new Xe(n);return i.name=s,i.colorSpace=s.endsWith("_nor")?bi:Bt,i.anisotropy=8,i.wrapS=i.wrapT=pe,i.needsUpdate=!0,i}var Dl={bin:async s=>{let t=await fetch(Ei.path+"data/"+s);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+s);return t.arrayBuffer()},json:async s=>{let t=await fetch(Ei.path+"data/"+s);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+s);return t.json()},image:async s=>{let t=await fetch(Ei.path+"data/"+s);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+s);let e=await createImageBitmap(await t.blob()),n=document.createElement("canvas");return n.width=e.width,n.height=e.height,n.getContext("2d",{willReadFrequently:!0}).drawImage(e,0,0),n},texture:Ll};var Ro=null;function Bl(){return Ro.wasmMemory?.buffer??Ro.HEAPU8.buffer}var qr=null,Yr=null;function Pi(){let s=Bl();return(!qr||qr.buffer!==s)&&(qr=new Uint8Array(s)),qr}function Nl(){let s=Bl();return(!Yr||Yr.buffer!==s)&&(Yr=new Float32Array(s)),Yr}var Fe=s=>document.getElementById(s),Co=document.getElementById("stage");function Ul(){let s=document,t=Co;s.fullscreenElement||s.webkitFullscreenElement?(s.exitFullscreen||s.webkitExitFullscreen).call(s):(t.requestFullscreen||t.webkitRequestFullscreen).call(t)}var pn=new URLSearchParams(location.search),$r=["overcast","clear"],Sn=$r.includes(pn.get("sky")??"")?pn.get("sky"):"clear",Ii=Sn==="clear"?"clear":"day",Fl=[Ii],gd={day:"\u66C7\u308A\u306E\u5348\u5F8C",clear:"\u6674\u308C\u305F\u5348\u5F8C"},zl={day:["data/sky_overcast.bin",.5],clear:["data/sky_clear.bin",.5]},xd=Ii,kl=Fe("status"),_d=Fe("bar");function Mn(s,t){_d.style.width=Math.round(s)+"%",t&&(kl.textContent=t)}var Ri=()=>new Promise(s=>setTimeout(s,0));async function Eo(s){let t=await fetch(s);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+s);return new Uint8Array(await t.arrayBuffer())}var Po=class{constructor(t,e){this.M=t;this.skies=e}put(t){if(!t)return 0;let e=new Uint8Array(t.buffer,t.byteOffset,t.byteLength),n=this.M._malloc(Math.max(4,e.length));return Pi().set(e,n),n}begin(t){this.M.ccall("tp_begin",null,["string"],[t.join(",")]),t.forEach((e,n)=>{let i=zl[e];if(!i)return;let r=this.put(this.skies[e]);this.M._tp_sky(n,r,this.skies[e].length,i[1]),this.M._free(r)})}texture(t,e,n,i,r){let o=this.put(r);this.M.ccall("tp_texture","number",["number","number","number","string","number"],[t,e,n,i,o]),this.M._free(o)}material(t,e,n,i){let r=this.put(t),o=this.put(e);this.M.ccall("tp_material","number",["number","number","number","string"],[r,o,n,i]),this.M._free(r),this.M._free(o)}mesh(t){let e=[t.pos,t.nrm,t.uv,t.col,t.gain,t.idx].map(n=>this.put(n));this.M._tp_mesh(t.era,t.material,t.pos.length/3,t.idx.length,...e);for(let n of e)n&&this.M._free(n)}obstacle(t){this.M._tp_obstacle(t.x,t.z,t.w,t.d,t.y0,t.y1)}walkway(t){this.M._tp_walkway(t.x0,t.z0,t.x1,t.z1,t.y0,t.y1,t.axis)}layout(t,e,n){this.M._tp_layout(t[0],t[1],t[2],t[3],e[0],e[1],e[2],e[3]),this.M._tp_region(n[0],n[1],n[2],n[3],n[4])}};async function yd(){Mn(1,"WASM \u3092\u8AAD\u307F\u8FBC\u307F\u4E2D");let[s,...t]=await Promise.all([createKanda(),...Fl.map(d=>Eo(zl[d][0]))]);Ro=s,s._tp_threads(KANDA_THREADS),Mn(5,"\u5730\u5F62\u3068\u753A\u3092\u7D44\u307F\u7ACB\u3066\u4E2D"),await Ri();let e=["data","ground","rail","town"],n={data:"\u30C7\u30FC\u30BF",ground:"\u5730\u5F62",rail:"\u795E\u7530\u5DDD\u3068\u7DDA\u8DEF",town:"\u753A\u3068\u6728"},{world:i,models:r,timetable:o,walkways:a,obstacles:l}=await Al(Dl,async d=>{let p=e.indexOf(d);Mn(5+(p+1)*9,"\u7D44\u307F\u7ACB\u3066\u4E2D: "+(n[d]??d)),await Ri()}),u={[Ii]:i};for(let d of r)u["car:"+d.name]=d.group;Zr={models:r,timetable:o},Mn(42,"WASM \u306B\u6E21\u3057\u3066\u3044\u307E\u3059"),await Ri();let c={};Fl.forEach((d,p)=>c[d]=t[p]);let h=new Po(s,c),f=performance.now();await Il(u,{obstacles:l,walkways:a,layout:El()},h,async(d,p)=>{performance.now()-f>60&&(Mn(42+40*d/p),f=performance.now(),await Ri())});try{let[d,p,m]=await Promise.all([fetch(`data/clouds_${Sn}.json`).then(T=>T.json()),fetch(`data/clouds_${Sn}.webp`).then(T=>T.blob()).then(T=>createImageBitmap(T)),Eo(`data/clouds_${Sn}_clear.bin`)]),g=d.w,_=d.h,x=document.createElement("canvas");x.width=g,x.height=2*_;let S=x.getContext("2d",{willReadFrequently:!0});S.drawImage(p,0,0);let y=S.getImageData(0,0,g,2*_).data,b=new Uint8Array(g*_*4);for(let T=0;T<g*_;T++){let w=T*4;b[w]=y[w],b[w+1]=y[w+1],b[w+2]=y[w+2],b[w+3]=y[(g*_+T)*4]}let M=s._malloc(b.length),v=s._malloc(m.length);Pi().set(b,M),Pi().set(m,v),s.ccall("tp_clouds","number",["string","number","number","number","number","number","number","number","number"],[Ii,M,g,_,d.e0,d.e1,d.scale,v,m.length]),s._free(M),s._free(v)}catch(d){console.warn("no clouds",d)}try{let d=await Eo(`data/gi_${Sn}.bin`),p=s._malloc(d.length);Pi().set(d,p),s._tp_gi(p,d.length),s._free(p)}catch(d){console.warn("no gi.bin",d)}Mn(85,"\u5149\u3068\u5F71\u3092\u8A08\u7B97\u4E2D\uFF08\u7A7A\u306E\u898B\u3048\u5177\u5408\u3068\u3001\u4E8B\u524D\u8A08\u7B97\u3057\u305F\u9593\u63A5\u5149\uFF09"),await Ri(),s.ccall("tp_finish",null,["string"],[xd]),Mn(100,""),bd(s)}var Zr=null,Ci={KeyW:0,KeyA:1,KeyS:2,KeyD:3,ShiftLeft:4,ShiftRight:4,KeyC:5,ArrowLeft:6,ArrowRight:7,ArrowUp:8,ArrowDown:9,KeyQ:10,KeyE:11};function Ol(){let s=new URLSearchParams(location.search),t=$r[($r.indexOf(Sn)+1)%$r.length];t==="clear"?s.delete("sky"):s.set("sky",t),location.search=s.toString()}function bd(s){let t=Fe("view"),e=t.getContext("2d"),n=document.createElement("canvas"),i=!!(n.getContext("webgl2")||n.getContext("webgl")),r=!1;navigator.gpu?.requestAdapter().then(P=>{r=!!P},()=>{});let o=Fe("engine"),a=0;document.body.classList.add("ready");let l=Fe("info"),u=[.25,.33,.4,.5,.6,.75,1],c=Number(pn.get("scale")??0)||.5,h=0,f=!pn.get("scale"),d=(()=>{try{return localStorage.getItem("kanda_quality")}catch{return null}})(),p=pn.has("quality")?pn.get("quality")!=="0":d!=="0",m=()=>Math.min(2,window.devicePixelRatio||1),g=-1e9,_=.5,x=new Set;function S(P){p=P,c=P?m():_,h=performance.now();try{localStorage.setItem("kanda_quality",P?"1":"0")}catch{}Fe("quality").textContent=P?"\u901F\u5EA6\u512A\u5148\u306B\u3059\u308B (G)":"\u753B\u8CEA\u512A\u5148\u306B\u3059\u308B (G)"}S(p),Fe("quality").addEventListener("click",P=>{P.stopPropagation(),S(!p)}),Fe("season").textContent=Sn==="overcast"?"\u6674\u308C\u306B\u3059\u308B (Y)":"\u66C7\u308A\u306B\u3059\u308B (Y)",Fe("season").addEventListener("click",P=>{P.stopPropagation(),Ol()});let y=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","KeyQ","KeyE"]);window.addEventListener("keydown",P=>{y.has(P.code)&&!P.metaKey&&!P.ctrlKey&&!P.altKey&&x.add(P.code)}),window.addEventListener("keyup",P=>x.delete(P.code)),window.addEventListener("blur",()=>x.clear()),window.addEventListener("mousemove",()=>{document.pointerLockElement===t&&(g=performance.now())}),window.addEventListener("pointermove",P=>{P.pointerType!=="mouse"&&(g=performance.now())});let b=pn.get("perf")==="1";l.hidden=!b;let M=()=>{document.body.classList.remove("help"),t.requestPointerLock?.()};t.addEventListener("click",M),Fe("help").addEventListener("click",M),window.addEventListener("mousemove",P=>{document.pointerLockElement===t&&s._tp_look(P.movementX,P.movementY)}),window.addEventListener("keydown",P=>{if(!(P.metaKey||P.ctrlKey||P.altKey)){if(P.code in Ci){P.preventDefault(),s._tp_key(Ci[P.code],1);return}P.repeat||(P.code==="KeyT"?E=0:P.code==="KeyR"?s._tp_restart():P.code==="KeyH"?document.body.classList.toggle("help"):P.code==="KeyF"?Ul():P.code==="KeyP"?(b=!b,l.hidden=!b):P.code==="KeyG"?S(!p):P.code==="KeyY"?Ol():P.code==="Escape"&&document.body.classList.add("help"))}}),window.addEventListener("keyup",P=>{P.code in Ci&&s._tp_key(Ci[P.code],0)}),window.addEventListener("blur",()=>{for(let P of Object.values(Ci))s._tp_key(P,0)}),Fe("full").addEventListener("click",P=>{P.stopPropagation(),Ul()});let v=new Map;t.addEventListener("pointerdown",P=>{P.pointerType!=="mouse"&&(v.set(P.pointerId,{x:P.clientX,y:P.clientY}),document.body.classList.remove("help"),v.size>=2&&s._tp_key(0,1))}),t.addEventListener("pointermove",P=>{let N=v.get(P.pointerId);N&&(s._tp_look((P.clientX-N.x)*1.6,(P.clientY-N.y)*1.6),N.x=P.clientX,N.y=P.clientY)});let T=P=>{v.delete(P.pointerId),v.size<2&&s._tp_key(0,0)};t.addEventListener("pointerup",T),t.addEventListener("pointercancel",T);let w=performance.now(),A=40,E=Number(pn.get("tt")??-30),R=0,I=0,C=null;function L(P){let N=Math.min(.072,(P-w)/1e3);w=P,x.size&&(g=P),p&&(c=P-g<400?_:m());let U=Math.max(1,Math.round(Co.clientWidth*c)),V=Math.max(1,Math.round(Co.clientHeight*c));(t.width!==U||t.height!==V)&&(t.width=U,t.height=V);let B=performance.now();if(E+=N,Zr){let yt=Rl(Zr.models,wl(Zr.timetable,E));yt.byteLength>I&&(R&&s._free(R),I=yt.byteLength+1024,R=s._malloc(I)),Nl().set(yt,R>>2),s._tp_cars(R,yt.length/13)}let F=s._tp_frame(N,U,V);(!C||C.width!==U||C.height!==V)&&(C=new ImageData(U,V)),C.data.set(Pi().subarray(F,F+U*V*4)),e.putImageData(C,0,0);let it=performance.now()-B;if(A=A*.9+it*.1,f&&!p&&P-h>1500){let yt=u.indexOf(c);A>42&&yt>0?(c=u[yt-1],h=P):A<20&&yt<u.length-1&&(c=u[yt+1],h=P),_=c}let X=s._tp_info()>>2,_t=Nl();b&&(l.textContent=`${U}x${V}  ${A.toFixed(1)} ms  ${KANDA_THREADS} threads  ${_t[X+1]} clusters  ${_t[X+2]} tris  ${(_t[X+3]/1e3).toFixed(0)}k px  x ${_t[X+4].toFixed(2)} y ${_t[X+10].toFixed(2)} z ${_t[X+5].toFixed(2)}  scene ${_t[X+9].toFixed(2)}M tris`),P-a>500&&(a=P,o.innerHTML=`\u63CF\u753B: <b>WebGL\u30FBWebGPU \u306A\u3057</b> \u2014 CPU\uFF08C++\u2192WASM, ${KANDA_THREADS} \u30B9\u30EC\u30C3\u30C9\uFF09\u3067\u63CF\u3044\u3066 Canvas 2D \u306B\u8EE2\u9001 \xB7 ${p?"\u753B\u8CEA\u512A\u5148":"\u901F\u5EA6\u512A\u5148"} ${U}\xD7${V} ${A.toFixed(0)} ms \xB7 \u3053\u306E\u30D6\u30E9\u30A6\u30B6\u306E WebGL ${i?"\u3042\u308A":"\u306A\u3057"} / WebGPU ${r?"\u3042\u308A":"\u306A\u3057"}\uFF08\u3069\u3061\u3089\u3082\u672A\u4F7F\u7528\uFF09`),Fe("year").textContent=gd[Ii]??"",requestAnimationFrame(L)}requestAnimationFrame(L)}yd().catch(s=>{console.error(s),kl.textContent="\u30A8\u30E9\u30FC: "+(s?.message??s),document.body.classList.add("failed")});})();
