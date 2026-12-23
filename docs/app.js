(()=>{var El=Object.defineProperty;var Rl=(s,t,e)=>t in s?El(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var Be=(s,t,e)=>Rl(s,typeof t!="symbol"?t+"":t,e);var Jo=1;var Ko=3,fi=0,vr=1,he=2;var jo=1,Us=2;var Qo=100;var ta=204,ea=205;var hs=0,fs=1,ds=2,$i=3,ps=4,ms=5,gs=6,xs=7,Fs=0,na=1,ia=2;var Os=1,Bs=2,zs=3,ks=4,Gs=5,Vs=6,Hs=7,_s="attached",ra="detached",Ws=300;var sa=302;var me=1e3,$n=1001,ys=1002,bs=1003;var Dn=1006;var oa=1008;var aa=1009;var Xs=1015;var la=1023;var ca=1028;var Qn=2300,Zi=2301,Wi=2302,vs=2303,Ms=2400,Ss=2401,Ts=2402;var ua=0;var di="",Ut="srgb",ws="srgb-linear",As="linear",Xi="srgb";var qi=7680;var ha=519;var fa=35044;var Zn=2e3,Es=2001;function Cl(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Pl(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Rs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}var bo={},Ji=null;function da(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Vt(...s){s=da(s);let t="THREE."+s.shift();if(Ji)Ji("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Dt(...s){s=da(s);let t="THREE."+s.shift();if(Ji)Ji("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Yi(...s){let t=s.join(" ");t in bo||(bo[t]=!0,Vt(...s))}var Il={[hs]:hs,[ds]:gs,[ps]:ps,[$i]:ms,[fs]:fs,[gs]:ds,[xs]:xs,[ms]:$i},tn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},se=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var od=Math.PI/180,Ll=180/Math.PI;function Un(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(se[s&255]+se[s>>8&255]+se[s>>16&255]+se[s>>24&255]+"-"+se[t&255]+se[t>>8&255]+"-"+se[t>>16&15|64]+se[t>>24&255]+"-"+se[e&63|128]+se[e>>8&255]+"-"+se[e>>16&255]+se[e>>24&255]+se[n&255]+se[n>>8&255]+se[n>>16&255]+se[n>>24&255]).toLowerCase()}function xt(s,t,e){return Math.max(t,Math.min(e,s))}function Nl(s,t){return(s%t+t)%t}function kr(s,t,e){return(1-e)*s+e*t}function qs(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Dl(s,t){if(t.constructor===Float32Array)return s;let e=qs(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Ul(s,t){if(t.constructor===Float32Array)return s;let e=qs(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Js=class Js{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=xt(this.x,t.x,e.x),this.y=xt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=xt(this.x,t,e),this.y=xt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Js.prototype.isVector2=!0;var it=Js,Qt=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],u=n[i+1],c=n[i+2],h=n[i+3],f=r[o+0],d=r[o+1],p=r[o+2],m=r[o+3];if(h!==m||l!==f||u!==d||c!==p){let g=l*f+u*d+c*p+h*m;g<0&&(f=-f,d=-d,p=-p,m=-m,g=-g);let v=1-a;if(g<.9995){let y=Math.acos(g),S=Math.sin(y);v=Math.sin(v*y)/S,a=Math.sin(a*y)/S,l=l*v+f*a,u=u*v+d*a,c=c*v+p*a,h=h*v+m*a}else{l=l*v+f*a,u=u*v+d*a,c=c*v+p*a,h=h*v+m*a;let y=1/Math.sqrt(l*l+u*u+c*c+h*h);l*=y,u*=y,c*=y,h*=y}}t[e]=l,t[e+1]=u,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],u=n[i+2],c=n[i+3],h=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+c*h+l*d-u*f,t[e+1]=l*p+c*f+u*h-a*d,t[e+2]=u*p+c*d+a*f-l*h,t[e+3]=c*p-a*h-l*f-u*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,u=a(n/2),c=a(i/2),h=a(r/2),f=l(n/2),d=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=f*c*h+u*d*p,this._y=u*d*h-f*c*p,this._z=u*c*p+f*d*h,this._w=u*c*h-f*d*p;break;case"YXZ":this._x=f*c*h+u*d*p,this._y=u*d*h-f*c*p,this._z=u*c*p-f*d*h,this._w=u*c*h+f*d*p;break;case"ZXY":this._x=f*c*h-u*d*p,this._y=u*d*h+f*c*p,this._z=u*c*p+f*d*h,this._w=u*c*h-f*d*p;break;case"ZYX":this._x=f*c*h-u*d*p,this._y=u*d*h+f*c*p,this._z=u*c*p-f*d*h,this._w=u*c*h+f*d*p;break;case"YZX":this._x=f*c*h+u*d*p,this._y=u*d*h+f*c*p,this._z=u*c*p-f*d*h,this._w=u*c*h-f*d*p;break;case"XZY":this._x=f*c*h-u*d*p,this._y=u*d*h-f*c*p,this._z=u*c*p+f*d*h,this._w=u*c*h+f*d*p;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],u=e[2],c=e[6],h=e[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(c-l)*d,this._y=(r-u)*d,this._z=(o-i)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(c-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+u)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-u)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+c)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-i)/d,this._x=(r+u)/d,this._y=(l+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,u=e._z,c=e._w;return this._x=n*c+o*a+i*u-r*l,this._y=i*c+o*l+r*a-n*u,this._z=r*c+o*u+n*l-i*a,this._w=o*c-n*a-i*l-r*u,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let u=Math.acos(a),c=Math.sin(u);l=Math.sin(l*u)/c,e=Math.sin(e*u)/c,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ks=class Ks{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vo.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,u=2*(o*i-a*n),c=2*(a*e-r*i),h=2*(r*n-o*e);return this.x=e+l*u+o*h-a*c,this.y=n+l*c+a*u-r*h,this.z=i+l*h+r*c-o*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=xt(this.x,t.x,e.x),this.y=xt(this.y,t.y,e.y),this.z=xt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=xt(this.x,t,e),this.y=xt(this.y,t,e),this.z=xt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Gr.copy(this).projectOnVector(t),this.sub(Gr)}reflect(t){return this.sub(Gr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ks.prototype.isVector3=!0;var D=Ks,Gr=new D,vo=new Qt,js=class js{constructor(t,e,n,i,r,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,u)}set(t,e,n,i,r,o,a,l,u){let c=this.elements;return c[0]=t,c[1]=i,c[2]=a,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],u=n[1],c=n[4],h=n[7],f=n[2],d=n[5],p=n[8],m=i[0],g=i[3],v=i[6],y=i[1],S=i[4],_=i[7],x=i[2],M=i[5],b=i[8];return r[0]=o*m+a*y+l*x,r[3]=o*g+a*S+l*M,r[6]=o*v+a*_+l*b,r[1]=u*m+c*y+h*x,r[4]=u*g+c*S+h*M,r[7]=u*v+c*_+h*b,r[2]=f*m+d*y+p*x,r[5]=f*g+d*S+p*M,r[8]=f*v+d*_+p*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],u=t[7],c=t[8];return e*o*c-e*a*u-n*r*c+n*a*l+i*r*u-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],u=t[7],c=t[8],h=c*o-a*u,f=a*l-c*r,d=u*r-o*l,p=e*h+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=h*m,t[1]=(i*u-c*n)*m,t[2]=(a*n-i*o)*m,t[3]=f*m,t[4]=(c*e-i*l)*m,t[5]=(i*r-a*e)*m,t[6]=d*m,t[7]=(n*l-u*e)*m,t[8]=(o*e-n*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),u=Math.sin(r);return this.set(n*l,n*u,-n*(l*o+u*a)+o+t,-i*u,i*l,-i*(-u*o+l*a)+a+e,0,0,1),this}scale(t,e){return Yi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vr.makeScale(t,e)),this}rotate(t){return Yi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vr.makeRotation(-t)),this}translate(t,e){return Yi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};js.prototype.isMatrix3=!0;var ht=js,Vr=new ht,Mo=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),So=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fl(){let s={enabled:!0,workingColorSpace:ws,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Xi&&(i.r=We(i.r),i.g=We(i.g),i.b=We(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Xi&&(i.r=Cn(i.r),i.g=Cn(i.g),i.b=Cn(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===di?As:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ws]:{primaries:t,whitePoint:n,transfer:As,toXYZ:Mo,fromXYZ:So,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:t,whitePoint:n,transfer:Xi,toXYZ:Mo,fromXYZ:So,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),s}var we=Fl();function We(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Cn(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var xn,Ki=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{xn===void 0&&(xn=Rs("canvas")),xn.width=t.width,xn.height=t.height;let i=xn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=xn}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Rs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=We(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(We(e[n]/255)*255):e[n]=We(e[n]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ol=0,ji=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ol++}),this.uuid=Un(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Hr(i[o].image)):r.push(Hr(i[o]))}else r=Hr(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Hr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ki.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}var Bl=0,Wr=new D,Fe=class s extends tn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=$n,i=$n,r=Dn,o=oa,a=la,l=aa,u=s.DEFAULT_ANISOTROPY,c=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bl++}),this.uuid=Un(),this.name="",this.source=new ji(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wr).x}get height(){return this.source.getSize(Wr).y}get depth(){return this.source.getSize(Wr).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ws)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case me:t.x=t.x-Math.floor(t.x);break;case $n:t.x=t.x<0?0:1;break;case ys:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case me:t.y=t.y-Math.floor(t.y);break;case $n:t.y=t.y<0?0:1;break;case ys:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Fe.DEFAULT_IMAGE=null;Fe.DEFAULT_MAPPING=Ws;Fe.DEFAULT_ANISOTROPY=1;var Qs=class Qs{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,u=l[0],c=l[4],h=l[8],f=l[1],d=l[5],p=l[9],m=l[2],g=l[6],v=l[10];if(Math.abs(c-f)<.01&&Math.abs(h-m)<.01&&Math.abs(p-g)<.01){if(Math.abs(c+f)<.1&&Math.abs(h+m)<.1&&Math.abs(p+g)<.1&&Math.abs(u+d+v-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(u+1)/2,_=(d+1)/2,x=(v+1)/2,M=(c+f)/4,b=(h+m)/4,T=(p+g)/4;return S>_&&S>x?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=M/n,r=b/n):_>x?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=M/i,r=T/i):x<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(x),n=b/r,i=T/r),this.set(n,i,r,e),this}let y=Math.sqrt((g-p)*(g-p)+(h-m)*(h-m)+(f-c)*(f-c));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(h-m)/y,this.z=(f-c)/y,this.w=Math.acos((u+d+v-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=xt(this.x,t.x,e.x),this.y=xt(this.y,t.y,e.y),this.z=xt(this.z,t.z,e.z),this.w=xt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=xt(this.x,t,e),this.y=xt(this.y,t,e),this.z=xt(this.z,t,e),this.w=xt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Qs.prototype.isVector4=!0;var Le=Qs;var br=class br{constructor(t,e,n,i,r,o,a,l,u,c,h,f,d,p,m,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,u,c,h,f,d,p,m,g)}set(t,e,n,i,r,o,a,l,u,c,h,f,d,p,m,g){let v=this.elements;return v[0]=t,v[4]=e,v[8]=n,v[12]=i,v[1]=r,v[5]=o,v[9]=a,v[13]=l,v[2]=u,v[6]=c,v[10]=h,v[14]=f,v[3]=d,v[7]=p,v[11]=m,v[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new br().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/_n.setFromMatrixColumn(t,0).length(),r=1/_n.setFromMatrixColumn(t,1).length(),o=1/_n.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),u=Math.sin(i),c=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=o*c,d=o*h,p=a*c,m=a*h;e[0]=l*c,e[4]=-l*h,e[8]=u,e[1]=d+p*u,e[5]=f-m*u,e[9]=-a*l,e[2]=m-f*u,e[6]=p+d*u,e[10]=o*l}else if(t.order==="YXZ"){let f=l*c,d=l*h,p=u*c,m=u*h;e[0]=f+m*a,e[4]=p*a-d,e[8]=o*u,e[1]=o*h,e[5]=o*c,e[9]=-a,e[2]=d*a-p,e[6]=m+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*c,d=l*h,p=u*c,m=u*h;e[0]=f-m*a,e[4]=-o*h,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*c,e[9]=m-f*a,e[2]=-o*u,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*c,d=o*h,p=a*c,m=a*h;e[0]=l*c,e[4]=p*u-d,e[8]=f*u+m,e[1]=l*h,e[5]=m*u+f,e[9]=d*u-p,e[2]=-u,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*u,p=a*l,m=a*u;e[0]=l*c,e[4]=m-f*h,e[8]=p*h+d,e[1]=h,e[5]=o*c,e[9]=-a*c,e[2]=-u*c,e[6]=d*h+p,e[10]=f-m*h}else if(t.order==="XZY"){let f=o*l,d=o*u,p=a*l,m=a*u;e[0]=l*c,e[4]=-h,e[8]=u*c,e[1]=f*h+m,e[5]=o*c,e[9]=d*h-p,e[2]=p*h-d,e[6]=a*c,e[10]=m*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zl,t,kl)}lookAt(t,e,n){let i=this.elements;return de.subVectors(t,e),de.lengthSq()===0&&(de.z=1),de.normalize(),Ze.crossVectors(n,de),Ze.lengthSq()===0&&(Math.abs(n.z)===1?de.x+=1e-4:de.z+=1e-4,de.normalize(),Ze.crossVectors(n,de)),Ze.normalize(),Si.crossVectors(de,Ze),i[0]=Ze.x,i[4]=Si.x,i[8]=de.x,i[1]=Ze.y,i[5]=Si.y,i[9]=de.y,i[2]=Ze.z,i[6]=Si.z,i[10]=de.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],u=n[12],c=n[1],h=n[5],f=n[9],d=n[13],p=n[2],m=n[6],g=n[10],v=n[14],y=n[3],S=n[7],_=n[11],x=n[15],M=i[0],b=i[4],T=i[8],A=i[12],w=i[1],E=i[5],R=i[9],I=i[13],P=i[2],N=i[6],C=i[10],U=i[14],L=i[3],F=i[7],q=i[11],Z=i[15];return r[0]=o*M+a*w+l*P+u*L,r[4]=o*b+a*E+l*N+u*F,r[8]=o*T+a*R+l*C+u*q,r[12]=o*A+a*I+l*U+u*Z,r[1]=c*M+h*w+f*P+d*L,r[5]=c*b+h*E+f*N+d*F,r[9]=c*T+h*R+f*C+d*q,r[13]=c*A+h*I+f*U+d*Z,r[2]=p*M+m*w+g*P+v*L,r[6]=p*b+m*E+g*N+v*F,r[10]=p*T+m*R+g*C+v*q,r[14]=p*A+m*I+g*U+v*Z,r[3]=y*M+S*w+_*P+x*L,r[7]=y*b+S*E+_*N+x*F,r[11]=y*T+S*R+_*C+x*q,r[15]=y*A+S*I+_*U+x*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],u=t[13],c=t[2],h=t[6],f=t[10],d=t[14],p=t[3],m=t[7],g=t[11],v=t[15],y=l*d-u*f,S=a*d-u*h,_=a*f-l*h,x=o*d-u*c,M=o*f-l*c,b=o*h-a*c;return e*(m*y-g*S+v*_)-n*(p*y-g*x+v*M)+i*(p*S-m*x+v*b)-r*(p*_-m*M+g*b)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],l=t[2],u=t[6],c=t[10];return e*(o*c-a*u)-n*(r*c-a*l)+i*(r*u-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],u=t[7],c=t[8],h=t[9],f=t[10],d=t[11],p=t[12],m=t[13],g=t[14],v=t[15],y=e*a-n*o,S=e*l-i*o,_=e*u-r*o,x=n*l-i*a,M=n*u-r*a,b=i*u-r*l,T=c*m-h*p,A=c*g-f*p,w=c*v-d*p,E=h*g-f*m,R=h*v-d*m,I=f*v-d*g,P=y*I-S*R+_*E+x*w-M*A+b*T;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/P;return t[0]=(a*I-l*R+u*E)*N,t[1]=(i*R-n*I-r*E)*N,t[2]=(m*b-g*M+v*x)*N,t[3]=(f*M-h*b-d*x)*N,t[4]=(l*w-o*I-u*A)*N,t[5]=(e*I-i*w+r*A)*N,t[6]=(g*_-p*b-v*S)*N,t[7]=(c*b-f*_+d*S)*N,t[8]=(o*R-a*w+u*T)*N,t[9]=(n*w-e*R-r*T)*N,t[10]=(p*M-m*_+v*y)*N,t[11]=(h*_-c*M-d*y)*N,t[12]=(a*A-o*E-l*T)*N,t[13]=(e*E-n*A+i*T)*N,t[14]=(m*S-p*x-g*y)*N,t[15]=(c*x-h*S+f*y)*N,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,u=r*o,c=r*a;return this.set(u*o+n,u*a-i*l,u*l+i*a,0,u*a+i*l,c*a+n,c*l-i*o,0,u*l-i*a,c*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,u=r+r,c=o+o,h=a+a,f=r*u,d=r*c,p=r*h,m=o*c,g=o*h,v=a*h,y=l*u,S=l*c,_=l*h,x=n.x,M=n.y,b=n.z;return i[0]=(1-(m+v))*x,i[1]=(d+_)*x,i[2]=(p-S)*x,i[3]=0,i[4]=(d-_)*M,i[5]=(1-(f+v))*M,i[6]=(g+y)*M,i[7]=0,i[8]=(p+S)*b,i[9]=(g-y)*b,i[10]=(1-(f+m))*b,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=_n.set(i[0],i[1],i[2]).length(),a=_n.set(i[4],i[5],i[6]).length(),l=_n.set(i[8],i[9],i[10]).length();r<0&&(o=-o),Ce.copy(this);let u=1/o,c=1/a,h=1/l;return Ce.elements[0]*=u,Ce.elements[1]*=u,Ce.elements[2]*=u,Ce.elements[4]*=c,Ce.elements[5]*=c,Ce.elements[6]*=c,Ce.elements[8]*=h,Ce.elements[9]*=h,Ce.elements[10]*=h,e.setFromRotationMatrix(Ce),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,r,o,a=Zn,l=!1){let u=this.elements,c=2*r/(e-t),h=2*r/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i),p,m;if(l)p=r/(o-r),m=o*r/(o-r);else if(a===Zn)p=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Es)p=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=h,u[9]=d,u[13]=0,u[2]=0,u[6]=0,u[10]=p,u[14]=m,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Zn,l=!1){let u=this.elements,c=2/(e-t),h=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i),p,m;if(l)p=1/(o-r),m=o/(o-r);else if(a===Zn)p=-2/(o-r),m=-(o+r)/(o-r);else if(a===Es)p=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=h,u[9]=0,u[13]=d,u[2]=0,u[6]=0,u[10]=p,u[14]=m,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};br.prototype.isMatrix4=!0;var Et=br,_n=new D,Ce=new Et,zl=new D(0,0,0),kl=new D(1,1,1),Ze=new D,Si=new D,de=new D,To=new Et,wo=new Qt,Ne=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],u=i[5],c=i[9],h=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-xt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(xt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return To.makeRotationFromQuaternion(t),this.setFromRotationMatrix(To,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wo.setFromEuler(this),this.setFromQuaternion(wo,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ne.DEFAULT_ORDER="XYZ";var Qi=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Gl=0,Ao=new D,yn=new Qt,ze=new Et,Ti=new D,Gn=new D,Vl=new D,Hl=new Qt,Eo=new D(1,0,0),Ro=new D(0,1,0),Co=new D(0,0,1),Po={type:"added"},Wl={type:"removed"},bn={type:"childadded",child:null},Xr={type:"childremoved",child:null},Xe=class s extends tn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gl++}),this.uuid=Un(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new D,e=new Ne,n=new Qt,i=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Et},normalMatrix:{value:new ht}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return yn.setFromAxisAngle(t,e),this.quaternion.multiply(yn),this}rotateOnWorldAxis(t,e){return yn.setFromAxisAngle(t,e),this.quaternion.premultiply(yn),this}rotateX(t){return this.rotateOnAxis(Eo,t)}rotateY(t){return this.rotateOnAxis(Ro,t)}rotateZ(t){return this.rotateOnAxis(Co,t)}translateOnAxis(t,e){return Ao.copy(t).applyQuaternion(this.quaternion),this.position.add(Ao.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Eo,t)}translateY(t){return this.translateOnAxis(Ro,t)}translateZ(t){return this.translateOnAxis(Co,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ze.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ti.copy(t):Ti.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Gn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ze.lookAt(Gn,Ti,this.up):ze.lookAt(Ti,Gn,this.up),this.quaternion.setFromRotationMatrix(ze),i&&(ze.extractRotation(i.matrixWorld),yn.setFromRotationMatrix(ze),this.quaternion.premultiply(yn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Dt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Po),bn.child=t,this.dispatchEvent(bn),bn.child=null):Dt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wl),Xr.child=t,this.dispatchEvent(Xr),Xr.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ze.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ze.multiply(t.parent.matrixWorld)),t.applyMatrix4(ze),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Po),bn.child=t,this.dispatchEvent(bn),bn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gn,t,Vl),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gn,Hl,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){let h=l[u];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),u=o(t.textures),c=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),c.length>0&&(n.images=c),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let u in a){let c=a[u];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Xe.DEFAULT_UP=new D(0,1,0);Xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zt=class extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}};var pa={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Je={h:0,s:0,l:0},wi={h:0,s:0,l:0};function qr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var ct=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ut){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=we.workingColorSpace){return this.r=t,this.g=e,this.b=n,we.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=we.workingColorSpace){if(t=Nl(t,1),e=xt(e,0,1),n=xt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=qr(o,r,t+1/3),this.g=qr(o,r,t),this.b=qr(o,r,t-1/3)}return we.colorSpaceToWorking(this,i),this}setStyle(t,e=Ut){function n(r){r!==void 0&&parseFloat(r)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ut){let n=pa[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=We(t.r),this.g=We(t.g),this.b=We(t.b),this}copyLinearToSRGB(t){return this.r=Cn(t.r),this.g=Cn(t.g),this.b=Cn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ut){return we.workingToColorSpace(oe.copy(this),t),Math.round(xt(oe.r*255,0,255))*65536+Math.round(xt(oe.g*255,0,255))*256+Math.round(xt(oe.b*255,0,255))}getHexString(t=Ut){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.workingToColorSpace(oe.copy(this),e);let n=oe.r,i=oe.g,r=oe.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,u,c=(a+o)/2;if(a===o)l=0,u=0;else{let h=o-a;switch(u=c<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return t.h=l,t.s=u,t.l=c,t}getRGB(t,e=we.workingColorSpace){return we.workingToColorSpace(oe.copy(this),e),t.r=oe.r,t.g=oe.g,t.b=oe.b,t}getStyle(t=Ut){we.workingToColorSpace(oe.copy(this),t);let e=oe.r,n=oe.g,i=oe.b;return t!==Ut?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Je),this.setHSL(Je.h+t,Je.s+e,Je.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Je),t.getHSL(wi);let n=kr(Je.h,wi.h,e),i=kr(Je.s,wi.s,e),r=kr(Je.l,wi.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},oe=new ct;ct.NAMES=pa;var Pe=new D,ke=new D,Yr=new D,Ge=new D,vn=new D,Mn=new D,Io=new D,$r=new D,Zr=new D,Jr=new D,Kr=new Le,jr=new Le,Qr=new Le,Qe=class s{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Pe.subVectors(t,e),i.cross(Pe);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Pe.subVectors(i,e),ke.subVectors(n,e),Yr.subVectors(t,e);let o=Pe.dot(Pe),a=Pe.dot(ke),l=Pe.dot(Yr),u=ke.dot(ke),c=ke.dot(Yr),h=o*u-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(u*l-a*c)*f,p=(o*c-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ge)===null?!1:Ge.x>=0&&Ge.y>=0&&Ge.x+Ge.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,Ge)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ge.x),l.addScaledVector(o,Ge.y),l.addScaledVector(a,Ge.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return Kr.setScalar(0),jr.setScalar(0),Qr.setScalar(0),Kr.fromBufferAttribute(t,e),jr.fromBufferAttribute(t,n),Qr.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Kr,r.x),o.addScaledVector(jr,r.y),o.addScaledVector(Qr,r.z),o}static isFrontFacing(t,e,n,i){return Pe.subVectors(n,e),ke.subVectors(t,e),Pe.cross(ke).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pe.subVectors(this.c,this.b),ke.subVectors(this.a,this.b),Pe.cross(ke).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;vn.subVectors(i,n),Mn.subVectors(r,n),$r.subVectors(t,n);let l=vn.dot($r),u=Mn.dot($r);if(l<=0&&u<=0)return e.copy(n);Zr.subVectors(t,i);let c=vn.dot(Zr),h=Mn.dot(Zr);if(c>=0&&h<=c)return e.copy(i);let f=l*h-c*u;if(f<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),e.copy(n).addScaledVector(vn,o);Jr.subVectors(t,r);let d=vn.dot(Jr),p=Mn.dot(Jr);if(p>=0&&d<=p)return e.copy(r);let m=d*u-l*p;if(m<=0&&u>=0&&p<=0)return a=u/(u-p),e.copy(n).addScaledVector(Mn,a);let g=c*p-d*h;if(g<=0&&h-c>=0&&d-p>=0)return Io.subVectors(r,i),a=(h-c)/(h-c+(d-p)),e.copy(i).addScaledVector(Io,a);let v=1/(g+m+f);return o=m*v,a=f*v,e.copy(n).addScaledVector(vn,o).addScaledVector(Mn,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},De=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ie.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ie.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ie.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ie):Ie.fromBufferAttribute(r,o),Ie.applyMatrix4(t.matrixWorld),this.expandByPoint(Ie);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ai.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ai.copy(n.boundingBox)),Ai.applyMatrix4(t.matrixWorld),this.union(Ai)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ie),Ie.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Vn),Ei.subVectors(this.max,Vn),Sn.subVectors(t.a,Vn),Tn.subVectors(t.b,Vn),wn.subVectors(t.c,Vn),Ke.subVectors(Tn,Sn),je.subVectors(wn,Tn),ln.subVectors(Sn,wn);let e=[0,-Ke.z,Ke.y,0,-je.z,je.y,0,-ln.z,ln.y,Ke.z,0,-Ke.x,je.z,0,-je.x,ln.z,0,-ln.x,-Ke.y,Ke.x,0,-je.y,je.x,0,-ln.y,ln.x,0];return!ts(e,Sn,Tn,wn,Ei)||(e=[1,0,0,0,1,0,0,0,1],!ts(e,Sn,Tn,wn,Ei))?!1:(Ri.crossVectors(Ke,je),e=[Ri.x,Ri.y,Ri.z],ts(e,Sn,Tn,wn,Ei))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ie).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ie).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ve[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ve[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ve[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ve[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ve[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ve[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ve[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ve[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ve),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ve=[new D,new D,new D,new D,new D,new D,new D,new D],Ie=new D,Ai=new De,Sn=new D,Tn=new D,wn=new D,Ke=new D,je=new D,ln=new D,Vn=new D,Ei=new D,Ri=new D,cn=new D;function ts(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){cn.fromArray(s,r);let a=i.x*Math.abs(cn.x)+i.y*Math.abs(cn.y)+i.z*Math.abs(cn.z),l=t.dot(cn),u=e.dot(cn),c=n.dot(cn);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}var Yt=new D,Ci=new it,Xl=0,ee=class extends tn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xl++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=fa,this.updateRanges=[],this.gpuType=Xs,this.version=0,this._normalizationScale=t!==void 0?qs(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ci.fromBufferAttribute(this,e),Ci.applyMatrix3(t),this.setXY(e,Ci.x,Ci.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Yt.fromBufferAttribute(this,e),Yt.applyMatrix3(t),this.setXYZ(e,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Yt.fromBufferAttribute(this,e),Yt.applyMatrix4(t),this.setXYZ(e,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Yt.fromBufferAttribute(this,e),Yt.applyNormalMatrix(t),this.setXYZ(e,Yt.x,Yt.y,Yt.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Yt.fromBufferAttribute(this,e),Yt.transformDirection(t),this.setXYZ(e,Yt.x,Yt.y,Yt.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Dl(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ul(t,this.array)}};var tr=class extends ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var er=class extends ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var tt=class extends ee{constructor(t,e,n){super(new Float32Array(t),e,n)}},ql=new De,Hn=new D,es=new D,qe=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ql.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hn.subVectors(t,this.center);let e=Hn.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Hn,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(es.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hn.copy(t.center).add(es)),this.expandByPoint(Hn.copy(t.center).sub(es))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Yl=0,Te=new Et,ns=new Xe,An=new D,pe=new De,Wn=new De,jt=new D,yt=class s extends tn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yl++}),this.uuid=Un(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Cl(t)?er:tr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ht().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Te.makeRotationFromQuaternion(t),this.applyMatrix4(Te),this}rotateX(t){return Te.makeRotationX(t),this.applyMatrix4(Te),this}rotateY(t){return Te.makeRotationY(t),this.applyMatrix4(Te),this}rotateZ(t){return Te.makeRotationZ(t),this.applyMatrix4(Te),this}translate(t,e,n){return Te.makeTranslation(t,e,n),this.applyMatrix4(Te),this}scale(t,e,n){return Te.makeScale(t,e,n),this.applyMatrix4(Te),this}lookAt(t){return ns.lookAt(t),ns.updateMatrix(),this.applyMatrix4(ns.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(An).negate(),this.translate(An.x,An.y,An.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new tt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new De);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];pe.setFromBufferAttribute(r),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,pe.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,pe.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(pe.min),this.boundingBox.expandByPoint(pe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qe);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(pe.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Wn.setFromBufferAttribute(a),this.morphTargetsRelative?(jt.addVectors(pe.min,Wn.min),pe.expandByPoint(jt),jt.addVectors(pe.max,Wn.max),pe.expandByPoint(jt)):(pe.expandByPoint(Wn.min),pe.expandByPoint(Wn.max))}pe.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)jt.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(jt));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)jt.fromBufferAttribute(a,u),l&&(An.fromBufferAttribute(t,u),jt.add(An)),i=Math.max(i,n.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ee(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],u=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new D,l[A]=new D;let c=new D,h=new D,f=new D,d=new it,p=new it,m=new it,g=new D,v=new D;function y(A,w,E){u[A]=u[w]=u[E]=1,c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,w),f.fromBufferAttribute(n,E),d.fromBufferAttribute(r,A),p.fromBufferAttribute(r,w),m.fromBufferAttribute(r,E),h.sub(c),f.sub(c),p.sub(d),m.sub(d);let R=1/(p.x*m.y-m.x*p.y);isFinite(R)&&(g.copy(h).multiplyScalar(m.y).addScaledVector(f,-p.y).multiplyScalar(R),v.copy(f).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(R),a[A].add(g),a[w].add(g),a[E].add(g),l[A].add(v),l[w].add(v),l[E].add(v))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let A=0,w=S.length;A<w;++A){let E=S[A],R=E.start,I=E.count;for(let P=R,N=R+I;P<N;P+=3)y(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let _=new D,x=new D,M=new D,b=new D;function T(A){M.fromBufferAttribute(i,A),b.copy(M);let w=a[A];_.copy(w),_.sub(M.multiplyScalar(M.dot(w))).normalize(),x.crossVectors(b,w);let R=x.dot(l[A])<0?-1:1;o.setXYZW(A,_.x,_.y,_.z,R)}for(let A=0,w=n.count;A<w;++A)u[A]&&T(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new D,r=new D,o=new D,a=new D,l=new D,u=new D,c=new D,h=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),m=t.getX(f+1),g=t.getX(f+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,g),c.subVectors(o,r),h.subVectors(i,r),c.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,m),u.fromBufferAttribute(n,g),a.add(c),l.add(c),u.add(c),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(g,u.x,u.y,u.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),c.subVectors(o,r),h.subVectors(i,r),c.cross(h),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)jt.fromBufferAttribute(t,e),jt.normalize(),t.setXYZ(e,jt.x,jt.y,jt.z)}toNonIndexed(){function t(a,l){let u=a.array,c=a.itemSize,h=a.normalized,f=new u.constructor(l.length*c),d=0,p=0;for(let m=0,g=l.length;m<g;m++){a.isInterleavedBufferAttribute?d=l[m]*a.data.stride+a.offset:d=l[m]*c;for(let v=0;v<c;v++)f[p++]=u[d++]}return new ee(f,c,h)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],u=t(l,n);e.setAttribute(a,u)}let r=this.morphAttributes;for(let a in r){let l=[],u=r[a];for(let c=0,h=u.length;c<h;c++){let f=u[c],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let u=o[a];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(t[u]=l[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let u=n[l];t.data.attributes[l]=u.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],c=[];for(let h=0,f=u.length;h<f;h++){let d=u[h];c.push(d.toJSON(t.data))}c.length>0&&(i[l]=c,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let u in i){let c=i[u];this.setAttribute(u,c.clone(e))}let r=t.morphAttributes;for(let u in r){let c=[],h=r[u];for(let f=0,d=h.length;f<d;f++)c.push(h[f].clone(e));this.morphAttributes[u]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let u=0,c=o.length;u<c;u++){let h=o[u];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var is=new D,$l=new D,Zl=new ht,nr=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=is.subVectors(n,e).cross($l.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(is),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Zl.getNormalMatrix(t),i=this.coplanarPoint(is).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Jl=0,ti=class extends tn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jl++}),this.uuid=Un(),this.name="",this.type="Material",this.blending=jo,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ta,this.blendDst=ea,this.blendEquation=Qo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=$i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ha,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qi,this.stencilZFail=qi,this.stencilZPass=qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ct().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new nr().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new it().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new it().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var He=new D,rs=new D,Pi=new D,Ii=new D,ei=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,He)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=He.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(He.copy(this.origin).addScaledVector(this.direction,e),He.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){rs.copy(t).add(e).multiplyScalar(.5),Pi.copy(e).sub(t).normalize(),Ii.copy(this.origin).sub(rs);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Pi),a=Ii.dot(this.direction),l=-Ii.dot(Pi),u=Ii.lengthSq(),c=Math.abs(1-o*o),h,f,d,p;if(c>0)if(h=o*l-a,f=o*a-l,p=r*c,h>=0)if(f>=-p)if(f<=p){let m=1/c;h*=m,f*=m,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+u}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+u;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+u;else f<=-p?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+u):f<=p?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+u):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+u);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(rs).addScaledVector(Pi,f),d}intersectSphere(t,e){if(t.radius<0)return null;He.subVectors(t.center,this.origin);let n=He.dot(this.direction),i=He.dot(He)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,u=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,f=this.origin;return u>=0?(n=(t.min.x-f.x)*u,i=(t.max.x-f.x)*u):(n=(t.max.x-f.x)*u,i=(t.min.x-f.x)*u),c>=0?(r=(t.min.y-f.y)*c,o=(t.max.y-f.y)*c):(r=(t.max.y-f.y)*c,o=(t.min.y-f.y)*c),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,He)!==null}intersectTriangle(t,e,n,i,r){let o=this.origin,a=this.direction,l=a.x,u=a.y,c=a.z,h=t.x-o.x,f=t.y-o.y,d=t.z-o.z,p=e.x-o.x,m=e.y-o.y,g=e.z-o.z,v=n.x-o.x,y=n.y-o.y,S=n.z-o.z,_=Math.abs(l),x=Math.abs(u),M=Math.abs(c),b,T,A,w,E,R,I,P,N,C,U,L;if(_>=x&&_>=M?(A=l,R=h,N=p,L=v,l>=0?(b=u,T=c,w=f,E=d,I=m,P=g,C=y,U=S):(b=c,T=u,w=d,E=f,I=g,P=m,C=S,U=y)):x>=M?(A=u,R=f,N=m,L=y,u>=0?(b=c,T=l,w=d,E=h,I=g,P=p,C=S,U=v):(b=l,T=c,w=h,E=d,I=p,P=g,C=v,U=S)):(A=c,R=d,N=g,L=S,c>=0?(b=l,T=u,w=h,E=f,I=p,P=m,C=v,U=y):(b=u,T=l,w=f,E=h,I=m,P=p,C=y,U=v)),A===0)return null;let F=b/A,q=T/A,Z=1/A,j=w-F*R,V=E-q*R,dt=I-F*N,mt=P-q*N,Ot=C-F*L,It=U-q*L,Gt=Ot*mt-It*dt,$t=j*It-V*Ot,fe=dt*V-mt*j;if(i){if(Gt<0||$t<0||fe<0)return null}else if((Gt<0||$t<0||fe<0)&&(Gt>0||$t>0||fe>0))return null;let Lt=Gt+$t+fe;if(Lt===0)return null;let re=Z*(Gt*R+$t*N+fe*L);return(Lt>0?re<0:re>0)?null:this.at(re/Lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fn=class extends ti{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ne,this.combine=Fs,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Lo=new Et,un=new ei,Li=new qe,No=new D,Ni=new D,Di=new D,Ui=new D,ss=new D,Fi=new D,Do=new D,Oi=new D,St=class extends Xe{constructor(t=new yt,e=new fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){Fi.set(0,0,0);for(let l=0,u=r.length;l<u;l++){let c=a[l],h=r[l];c!==0&&(ss.fromBufferAttribute(h,t),o?Fi.addScaledVector(ss,c):Fi.addScaledVector(ss.sub(e),c))}e.add(Fi)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Li.copy(n.boundingSphere),Li.applyMatrix4(r),un.copy(t.ray).recast(t.near),!(Li.containsPoint(un.origin)===!1&&(un.intersectSphere(Li,No)===null||un.origin.distanceToSquared(No)>(t.far-t.near)**2))&&(Lo.copy(r).invert(),un.copy(t.ray).applyMatrix4(Lo),!(n.boundingBox!==null&&un.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,un)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,u=r.attributes.uv,c=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,m=f.length;p<m;p++){let g=f[p],v=o[g.materialIndex],y=Math.max(g.start,d.start),S=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=y,x=S;_<x;_+=3){let M=a.getX(_),b=a.getX(_+1),T=a.getX(_+2);i=Bi(this,v,t,n,u,c,h,M,b,T),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),m=Math.min(a.count,d.start+d.count);for(let g=p,v=m;g<v;g+=3){let y=a.getX(g),S=a.getX(g+1),_=a.getX(g+2);i=Bi(this,o,t,n,u,c,h,y,S,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,m=f.length;p<m;p++){let g=f[p],v=o[g.materialIndex],y=Math.max(g.start,d.start),S=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let _=y,x=S;_<x;_+=3){let M=_,b=_+1,T=_+2;i=Bi(this,v,t,n,u,c,h,M,b,T),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),m=Math.min(l.count,d.start+d.count);for(let g=p,v=m;g<v;g+=3){let y=g,S=g+1,_=g+2;i=Bi(this,o,t,n,u,c,h,y,S,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function Kl(s,t,e,n,i,r,o,a){let l;if(t.side===vr?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===fi,a),l===null)return null;Oi.copy(a),Oi.applyMatrix4(s.matrixWorld);let u=e.ray.origin.distanceTo(Oi);return u<e.near||u>e.far?null:{distance:u,point:Oi.clone(),object:s}}function Bi(s,t,e,n,i,r,o,a,l,u){s.getVertexPosition(a,Ni),s.getVertexPosition(l,Di),s.getVertexPosition(u,Ui);let c=Kl(s,t,e,n,Ni,Di,Ui,Do);if(c){let h=new D;Qe.getBarycoord(Do,Ni,Di,Ui,h),i&&(c.uv=Qe.getInterpolatedAttribute(i,a,l,u,h,new it)),r&&(c.uv1=Qe.getInterpolatedAttribute(r,a,l,u,h,new it)),o&&(c.normal=Qe.getInterpolatedAttribute(o,a,l,u,h,new D),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let f={a,b:l,c:u,normal:new D,materialIndex:0};Qe.getNormal(Ni,Di,Ui,f.normal),c.face=f,c.barycoord=h}return c}var Xn=new Le,Uo=new Le,Fo=new Le,jl=new Le,Oo=new Et,zi=new D,os=new qe,Bo=new Et,as=new ei,ni=class extends St{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=_s,this.bindMatrix=new Et,this.bindMatrixInverse=new Et,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new De),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,zi),this.boundingBox.expandByPoint(zi)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new qe),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,zi),this.boundingSphere.expandByPoint(zi)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),os.copy(this.boundingSphere),os.applyMatrix4(i),t.ray.intersectsSphere(os)!==!1&&(Bo.copy(i).invert(),as.copy(t.ray).applyMatrix4(Bo),!(this.boundingBox!==null&&as.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,as)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Le,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===_s?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ra?this.bindMatrixInverse.copy(this.bindMatrix).invert():Vt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;Uo.fromBufferAttribute(i.attributes.skinIndex,t),Fo.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(Xn.copy(e),e.set(0,0,0,0)):(Xn.set(e.x,e.y,e.z,1),e.set(0,0,0)),Xn.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Fo.getComponent(r);if(o!==0){let a=Uo.getComponent(r);Oo.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(jl.copy(Xn).applyMatrix4(Oo),o)}}return e.isVector4&&(e.w=Xn.w),e.applyMatrix4(this.bindMatrixInverse)}};var ir=class extends Fe{constructor(t=null,e=1,n=1,i,r,o,a,l,u=bs,c=bs,h,f){super(null,o,a,l,u,c,i,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pn=class extends ee{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},En=new Et,zo=new Et,ki=[],ko=new De,Ql=new Et,qn=new St,Yn=new qe,In=class extends St{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Pn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ql)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new De),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,En),ko.copy(t.boundingBox).applyMatrix4(En),this.boundingBox.union(ko)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qe),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,En),Yn.copy(t.boundingSphere).applyMatrix4(En),this.boundingSphere.union(Yn)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(qn.geometry=this.geometry,qn.material=this.material,qn.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yn.copy(this.boundingSphere),Yn.applyMatrix4(n),t.ray.intersectsSphere(Yn)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,En),zo.multiplyMatrices(n,En),qn.matrixWorld=zo,qn.raycast(t,ki);for(let o=0,a=ki.length;o<a;o++){let l=ki[o];l.instanceId=r,l.object=this,e.push(l)}ki.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Pn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ir(new Float32Array(i*this.count),i,this.count,ca,Xs));let r=this.morphTexture.source.data.data,o=0;for(let u=0;u<n.length;u++)o+=n[u];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}};var Ue=class extends Fe{constructor(t,e,n,i,r,o,a,l,u){super(t,e,n,i,r,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Tt=class s extends yt{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],u=[],c=[],h=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new tt(u,3)),this.setAttribute("normal",new tt(c,3)),this.setAttribute("uv",new tt(h,2));function p(m,g,v,y,S,_,x,M,b,T,A){let w=_/b,E=x/T,R=_/2,I=x/2,P=M/2,N=b+1,C=T+1,U=0,L=0,F=new D;for(let q=0;q<C;q++){let Z=q*E-I;for(let j=0;j<N;j++){let V=j*w-R;F[m]=V*y,F[g]=Z*S,F[v]=P,u.push(F.x,F.y,F.z),F[m]=0,F[g]=0,F[v]=M>0?1:-1,c.push(F.x,F.y,F.z),h.push(j/b),h.push(1-q/T),U+=1}}for(let q=0;q<T;q++)for(let Z=0;Z<b;Z++){let j=f+Z+N*q,V=f+Z+N*(q+1),dt=f+(Z+1)+N*(q+1),mt=f+(Z+1)+N*q;l.push(j,V,mt),l.push(V,dt,mt),L+=6}a.addGroup(d,L,A),d+=L,f+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ht=class s extends yt{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let u=this;i=Math.floor(i),r=Math.floor(r);let c=[],h=[],f=[],d=[],p=0,m=[],g=n/2,v=0;y(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(c),this.setAttribute("position",new tt(h,3)),this.setAttribute("normal",new tt(f,3)),this.setAttribute("uv",new tt(d,2));function y(){let _=new D,x=new D,M=0,b=(e-t)/n;for(let T=0;T<=r;T++){let A=[],w=T/r,E=w*(e-t)+t;for(let R=0;R<=i;R++){let I=R/i,P=I*l+a,N=Math.sin(P),C=Math.cos(P);x.x=E*N,x.y=-w*n+g,x.z=E*C,h.push(x.x,x.y,x.z),_.set(N,b,C).normalize(),f.push(_.x,_.y,_.z),d.push(I,1-w),A.push(p++)}m.push(A)}for(let T=0;T<i;T++)for(let A=0;A<r;A++){let w=m[A][T],E=m[A+1][T],R=m[A+1][T+1],I=m[A][T+1];(t>0||A!==0)&&(c.push(w,E,I),M+=3),(e>0||A!==r-1)&&(c.push(E,R,I),M+=3)}u.addGroup(v,M,0),v+=M}function S(_){let x=p,M=new it,b=new D,T=0,A=_===!0?t:e,w=_===!0?1:-1;for(let R=1;R<=i;R++)h.push(0,g*w,0),f.push(0,w,0),d.push(.5,.5),p++;let E=p;for(let R=0;R<=i;R++){let P=R/i*l+a,N=Math.cos(P),C=Math.sin(P);b.x=A*C,b.y=g*w,b.z=A*N,h.push(b.x,b.y,b.z),f.push(0,w,0),M.x=N*.5+.5,M.y=C*.5*w+.5,d.push(M.x,M.y),p++}for(let R=0;R<i;R++){let I=x+R,P=E+R;_===!0?c.push(P,P+1,I):c.push(P+1,P,I),T+=3}u.addGroup(v,T,_===!0?1:2),v+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ge=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Vt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,u;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),u=n[i]-o,u<0)a=i+1;else if(u>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let c=n[i],f=n[i+1]-c,d=(o-c)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new it:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,i=[],r=[],o=[],a=new D,l=new Et;for(let d=0;d<=t;d++){let p=d/t;i[d]=this.getTangentAt(p,new D)}r[0]=new D,o[0]=new D;let u=Number.MAX_VALUE,c=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);c<=u&&(u=c,n.set(1,0,0)),h<=u&&(u=h,n.set(0,1,0)),f<=u&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(xt(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(xt(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ln=class extends ge{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new it){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=u-this.aY;l=f*c-d*h+this.aX,u=f*h+d*c+this.aY}return n.set(l,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},rr=class extends Ln{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ys(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,u){i(o,a,u*(a-r),u*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,u,c,h){let f=(o-r)/u-(a-r)/(u+c)+(a-o)/c,d=(a-o)/c-(l-o)/(c+h)+(l-a)/h;f*=c,d*=c,i(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var Go=new D,Vo=new D,ls=new Ys,cs=new Ys,us=new Ys,sr=class extends ge{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new D){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let u,c;this.closed||a>0?u=i[(a-1)%r]:(Vo.subVectors(i[0],i[1]).add(i[0]),u=Vo);let h=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?c=i[(a+2)%r]:(Go.subVectors(i[r-1],i[r-2]).add(i[r-1]),c=Go),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(u.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(c),d);m<1e-4&&(m=1),p<1e-4&&(p=m),g<1e-4&&(g=m),ls.initNonuniformCatmullRom(u.x,h.x,f.x,c.x,p,m,g),cs.initNonuniformCatmullRom(u.y,h.y,f.y,c.y,p,m,g),us.initNonuniformCatmullRom(u.z,h.z,f.z,c.z,p,m,g)}else this.curveType==="catmullrom"&&(ls.initCatmullRom(u.x,h.x,f.x,c.x,this.tension),cs.initCatmullRom(u.y,h.y,f.y,c.y,this.tension),us.initCatmullRom(u.z,h.z,f.z,c.z,this.tension));return n.set(ls.calc(l),cs.calc(l),us.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new D().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ho(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function tc(s,t){let e=1-s;return e*e*t}function ec(s,t){return 2*(1-s)*s*t}function nc(s,t){return s*s*t}function Kn(s,t,e,n){return tc(s,t)+ec(s,e)+nc(s,n)}function ic(s,t){let e=1-s;return e*e*e*t}function rc(s,t){let e=1-s;return 3*e*e*s*t}function sc(s,t){return 3*(1-s)*s*s*t}function oc(s,t){return s*s*s*t}function jn(s,t,e,n,i){return ic(s,t)+rc(s,e)+sc(s,n)+oc(s,i)}var ii=class extends ge{constructor(t=new it,e=new it,n=new it,i=new it){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new it){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(jn(t,i.x,r.x,o.x,a.x),jn(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},or=class extends ge{constructor(t=new D,e=new D,n=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new D){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(jn(t,i.x,r.x,o.x,a.x),jn(t,i.y,r.y,o.y,a.y),jn(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ri=class extends ge{constructor(t=new it,e=new it){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new it){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new it){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ar=class extends ge{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},si=class extends ge{constructor(t=new it,e=new it,n=new it){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new it){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Kn(t,i.x,r.x,o.x),Kn(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lr=class extends ge{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Kn(t,i.x,r.x,o.x),Kn(t,i.y,r.y,o.y),Kn(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oi=class extends ge{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new it){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],u=i[o],c=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(Ho(a,l.x,u.x,c.x,h.x),Ho(a,l.y,u.y,c.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new it().fromArray(i))}return this}},Cs=Object.freeze({__proto__:null,ArcCurve:rr,CatmullRomCurve3:sr,CubicBezierCurve:ii,CubicBezierCurve3:or,EllipseCurve:Ln,LineCurve:ri,LineCurve3:ar,QuadraticBezierCurve:si,QuadraticBezierCurve3:lr,SplineCurve:oi}),cr=class extends ge{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Cs[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),u=l===0?0:1-o/l;return a.getPointAt(u,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let u=0;u<l.length;u++){let c=l[u];n&&n.equals(c)||(e.push(c),n=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Cs[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},ai=class extends cr{constructor(t){super(),this.type="Path",this.currentPoint=new it,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ri(this.currentPoint.clone(),new it(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new si(this.currentPoint.clone(),new it(t,e),new it(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new ii(this.currentPoint.clone(),new it(t,e),new it(n,i),new it(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new oi(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){let u=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+u,e+c,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){let u=new Ln(t,e,n,i,r,o,a,l);if(this.curves.length>0){let h=u.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(u);let c=u.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},xe=class extends ai{constructor(t){super(t),this.uuid=Un(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new ai().fromJSON(i))}return this}};function ac(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=ma(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,u;if(n&&(r=fc(s,t,r,e)),s.length>80*e){a=s[0],l=s[1];let c=a,h=l;for(let f=e;f<i;f+=e){let d=s[f],p=s[f+1];d<a&&(a=d),p<l&&(l=p),d>c&&(c=d),p>h&&(h=p)}u=Math.max(c-a,h-l),u=u!==0?32767/u:0}return li(r,o,e,a,l,u,0),o}function ma(s,t,e,n,i){let r;if(i===Sc(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=Wo(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Wo(o/n|0,s[o],s[o+1],r);return r&&Nn(r,r.next)&&(ui(r),r=r.next),r}function dn(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Nn(e,e.next)||Bt(e.prev,e,e.next)===0)){if(ui(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function li(s,t,e,n,i,r,o){if(!s)return;!o&&r&&xc(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,u=s.next;if(r?cc(s,n,i,r):lc(s)){t.push(l.i,s.i,u.i),ui(s),s=u.next,a=u.next;continue}if(s=u,s===a){o?o===1?(s=uc(dn(s),t),li(s,t,e,n,i,r,2)):o===2&&hc(s,t,e,n,i,r):li(dn(s),t,e,n,i,r,1);break}}}function lc(s){let t=s.prev,e=s,n=s.next;if(Bt(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,u=n.y,c=Math.min(i,r,o),h=Math.min(a,l,u),f=Math.max(i,r,o),d=Math.max(a,l,u),p=n.next;for(;p!==t;){if(p.x>=c&&p.x<=f&&p.y>=h&&p.y<=d&&Jn(i,a,r,l,o,u,p.x,p.y)&&Bt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function cc(s,t,e,n){let i=s.prev,r=s,o=s.next;if(Bt(i,r,o)>=0)return!1;let a=i.x,l=r.x,u=o.x,c=i.y,h=r.y,f=o.y,d=Math.min(a,l,u),p=Math.min(c,h,f),m=Math.max(a,l,u),g=Math.max(c,h,f),v=Ps(d,p,t,e,n),y=Ps(m,g,t,e,n),S=s.prevZ,_=s.nextZ;for(;S&&S.z>=v&&_&&_.z<=y;){if(S.x>=d&&S.x<=m&&S.y>=p&&S.y<=g&&S!==i&&S!==o&&Jn(a,c,l,h,u,f,S.x,S.y)&&Bt(S.prev,S,S.next)>=0||(S=S.prevZ,_.x>=d&&_.x<=m&&_.y>=p&&_.y<=g&&_!==i&&_!==o&&Jn(a,c,l,h,u,f,_.x,_.y)&&Bt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;S&&S.z>=v;){if(S.x>=d&&S.x<=m&&S.y>=p&&S.y<=g&&S!==i&&S!==o&&Jn(a,c,l,h,u,f,S.x,S.y)&&Bt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;_&&_.z<=y;){if(_.x>=d&&_.x<=m&&_.y>=p&&_.y<=g&&_!==i&&_!==o&&Jn(a,c,l,h,u,f,_.x,_.y)&&Bt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function uc(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Nn(n,i)&&xa(n,e,e.next,i)&&ci(n,i)&&ci(i,n)&&(t.push(n.i,e.i,i.i),ui(e),ui(e.next),e=s=i),e=e.next}while(e!==s);return dn(e)}function hc(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&bc(o,a)){let l=_a(o,a);o=dn(o,o.next),l=dn(l,l.next),li(o,t,e,n,i,r,0),li(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function fc(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,u=ma(s,a,l,n,!1);u===u.next&&(u.steiner=!0),i.push(yc(u))}i.sort(dc);for(let r=0;r<i.length;r++)e=pc(i[r],e);return e}function dc(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function pc(s,t){let e=mc(s,t);if(!e)return t;let n=_a(e,s);return dn(n,n.next),dn(e,e.next)}function mc(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(Nn(s,e))return e;do{if(Nn(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let h=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,u=o.y,c=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&ga(i<u?n:r,i,l,u,i<u?r:n,i,e.x,e.y)){let h=Math.abs(i-e.y)/(n-e.x);ci(e,s)&&(h<c||h===c&&(e.x>o.x||e.x===o.x&&gc(o,e)))&&(o=e,c=h)}e=e.next}while(e!==a);return o}function gc(s,t){return Bt(s.prev,s,t.prev)<0&&Bt(t.next,s,s.next)<0}function xc(s,t,e,n){let i=s;do i.z===0&&(i.z=Ps(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,_c(i)}function _c(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let u=0;u<e&&(a++,o=o.nextZ,!!o);u++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function Ps(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function yc(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function ga(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Jn(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&ga(s,t,e,n,i,r,o,a)}function bc(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!vc(s,t)&&(ci(s,t)&&ci(t,s)&&Mc(s,t)&&(Bt(s.prev,s,t.prev)||Bt(s,t.prev,t))||Nn(s,t)&&Bt(s.prev,s,s.next)>0&&Bt(t.prev,t,t.next)>0)}function Bt(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Nn(s,t){return s.x===t.x&&s.y===t.y}function xa(s,t,e,n){let i=Vi(Bt(s,t,e)),r=Vi(Bt(s,t,n)),o=Vi(Bt(e,n,s)),a=Vi(Bt(e,n,t));return!!(i!==r&&o!==a||i===0&&Gi(s,e,t)||r===0&&Gi(s,n,t)||o===0&&Gi(e,s,n)||a===0&&Gi(e,t,n))}function Gi(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Vi(s){return s>0?1:s<0?-1:0}function vc(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&xa(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function ci(s,t){return Bt(s.prev,s,s.next)<0?Bt(s,t,s.next)>=0&&Bt(s,s.prev,t)>=0:Bt(s,t,s.prev)<0||Bt(s,s.next,t)<0}function Mc(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function _a(s,t){let e=Is(s.i,s.x,s.y),n=Is(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Wo(s,t,e,n){let i=Is(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ui(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Is(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Sc(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Ls=class{static triangulate(t,e,n=2){return ac(t,e,n)}},hn=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Xo(t),qo(n,t);let o=t.length;e.forEach(Xo);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,qo(n,e[l]);let a=Ls.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Xo(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function qo(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Ae=class s extends yt{constructor(t=new xe([new it(.5,.5),new it(-.5,.5),new it(-.5,-.5),new it(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){let u=t[a];o(u)}this.setAttribute("position",new tt(i,3)),this.setAttribute("uv",new tt(r,2)),this.computeVertexNormals();function o(a){let l=[],u=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,v=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Tc,S,_=!1,x,M,b,T;if(v){S=v.getSpacedPoints(c),_=!0,f=!1;let z=v.isCatmullRomCurve3?v.closed:!1;x=v.computeFrenetFrames(c,z),M=new D,b=new D,T=new D}f||(g=0,d=0,p=0,m=0);let A=a.extractPoints(u),w=A.shape,E=A.holes;if(!hn.isClockWise(w)){w=w.reverse();for(let z=0,B=E.length;z<B;z++){let O=E[z];hn.isClockWise(O)&&(E[z]=O.reverse())}}function I(z){let O=10000000000000001e-36,k=z[0];for(let G=1;G<=z.length;G++){let W=G%z.length,H=z[W],$=H.x-k.x,Y=H.y-k.y,J=$*$+Y*Y,K=Math.max(Math.abs(H.x),Math.abs(H.y),Math.abs(k.x),Math.abs(k.y)),at=O*K*K;if(J<=at){z.splice(W,1),G--;continue}k=H}}I(w),E.forEach(I);let P=E.length,N=w;for(let z=0;z<P;z++){let B=E[z];w=w.concat(B)}function C(z,B,O){return B||Dt("ExtrudeGeometry: vec does not exist"),z.clone().addScaledVector(B,O)}let U=w.length;function L(z,B,O){let k,G,W,H=z.x-B.x,$=z.y-B.y,Y=O.x-z.x,J=O.y-z.y,K=H*H+$*$,at=H*J-$*Y;if(Math.abs(at)>Number.EPSILON){let Q=Math.sqrt(K),gt=Math.sqrt(Y*Y+J*J),ut=B.x-$/Q,Mt=B.y+H/Q,_t=O.x-J/gt,st=O.y+Y/gt,wt=((_t-ut)*J-(st-Mt)*Y)/(H*J-$*Y);k=ut+H*wt-z.x,G=Mt+$*wt-z.y;let Xt=k*k+G*G;if(Xt<=2)return new it(k,G);W=Math.sqrt(Xt/2)}else{let Q=!1;H>Number.EPSILON?Y>Number.EPSILON&&(Q=!0):H<-Number.EPSILON?Y<-Number.EPSILON&&(Q=!0):Math.sign($)===Math.sign(J)&&(Q=!0),Q?(k=-$,G=H,W=Math.sqrt(K)):(k=H,G=$,W=Math.sqrt(K/2))}return new it(k/W,G/W)}let F=[];for(let z=0,B=N.length,O=B-1,k=z+1;z<B;z++,O++,k++)O===B&&(O=0),k===B&&(k=0),F[z]=L(N[z],N[O],N[k]);let q=[],Z,j=F.concat();for(let z=0,B=P;z<B;z++){let O=E[z];Z=[];for(let k=0,G=O.length,W=G-1,H=k+1;k<G;k++,W++,H++)W===G&&(W=0),H===G&&(H=0),Z[k]=L(O[k],O[W],O[H]);q.push(Z),j=j.concat(Z)}let V;if(g===0)V=hn.triangulateShape(N,E);else{let z=[],B=[];for(let O=0;O<g;O++){let k=O/g,G=d*Math.cos(k*Math.PI/2),W=p*Math.sin(k*Math.PI/2)+m;for(let H=0,$=N.length;H<$;H++){let Y=C(N[H],F[H],W);$t(Y.x,Y.y,-G),k===0&&z.push(Y)}for(let H=0,$=P;H<$;H++){let Y=E[H];Z=q[H];let J=[];for(let K=0,at=Y.length;K<at;K++){let Q=C(Y[K],Z[K],W);$t(Q.x,Q.y,-G),k===0&&J.push(Q)}k===0&&B.push(J)}}V=hn.triangulateShape(z,B)}let dt=V.length,mt=p+m;for(let z=0;z<U;z++){let B=f?C(w[z],j[z],mt):w[z];_?(b.copy(x.normals[0]).multiplyScalar(B.x),M.copy(x.binormals[0]).multiplyScalar(B.y),T.copy(S[0]).add(b).add(M),$t(T.x,T.y,T.z)):$t(B.x,B.y,0)}for(let z=1;z<=c;z++)for(let B=0;B<U;B++){let O=f?C(w[B],j[B],mt):w[B];_?(b.copy(x.normals[z]).multiplyScalar(O.x),M.copy(x.binormals[z]).multiplyScalar(O.y),T.copy(S[z]).add(b).add(M),$t(T.x,T.y,T.z)):$t(O.x,O.y,h/c*z)}for(let z=g-1;z>=0;z--){let B=z/g,O=d*Math.cos(B*Math.PI/2),k=p*Math.sin(B*Math.PI/2)+m;for(let G=0,W=N.length;G<W;G++){let H=C(N[G],F[G],k);$t(H.x,H.y,h+O)}for(let G=0,W=E.length;G<W;G++){let H=E[G];Z=q[G];for(let $=0,Y=H.length;$<Y;$++){let J=C(H[$],Z[$],k);_?$t(J.x,J.y+S[c-1].y,S[c-1].x+O):$t(J.x,J.y,h+O)}}}Ot(),It();function Ot(){let z=i.length/3;if(f){let B=0,O=U*B;for(let k=0;k<dt;k++){let G=V[k];fe(G[2]+O,G[1]+O,G[0]+O)}B=c+g*2,O=U*B;for(let k=0;k<dt;k++){let G=V[k];fe(G[0]+O,G[1]+O,G[2]+O)}}else{for(let B=0;B<dt;B++){let O=V[B];fe(O[2],O[1],O[0])}for(let B=0;B<dt;B++){let O=V[B];fe(O[0]+U*c,O[1]+U*c,O[2]+U*c)}}n.addGroup(z,i.length/3-z,0)}function It(){let z=i.length/3,B=0;Gt(N,B),B+=N.length;for(let O=0,k=E.length;O<k;O++){let G=E[O];Gt(G,B),B+=G.length}n.addGroup(z,i.length/3-z,1)}function Gt(z,B){let O=z.length;for(;--O>=0;){let k=O,G=O-1;G<0&&(G=z.length-1);for(let W=0,H=c+g*2;W<H;W++){let $=U*W,Y=U*(W+1),J=B+k+$,K=B+G+$,at=B+G+Y,Q=B+k+Y;Lt(J,K,at,Q)}}}function $t(z,B,O){l.push(z),l.push(B),l.push(O)}function fe(z,B,O){re(z),re(B),re(O);let k=i.length/3,G=y.generateTopUV(n,i,k-3,k-2,k-1);nt(G[0]),nt(G[1]),nt(G[2])}function Lt(z,B,O,k){re(z),re(B),re(k),re(B),re(O),re(k);let G=i.length/3,W=y.generateSideWallUV(n,i,G-6,G-3,G-2,G-1);nt(W[0]),nt(W[1]),nt(W[3]),nt(W[1]),nt(W[2]),nt(W[3])}function re(z){i.push(l[z*3+0]),i.push(l[z*3+1]),i.push(l[z*3+2])}function nt(z){r.push(z.x),r.push(z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return wc(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Cs[i.type]().fromJSON(i)),new s(n,t.options)}},Tc={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],u=t[i*3],c=t[i*3+1];return[new it(r,o),new it(a,l),new it(u,c)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],u=t[n*3],c=t[n*3+1],h=t[n*3+2],f=t[i*3],d=t[i*3+1],p=t[i*3+2],m=t[r*3],g=t[r*3+1],v=t[r*3+2];return Math.abs(a-c)<Math.abs(o-u)?[new it(o,1-l),new it(u,1-h),new it(f,1-p),new it(m,1-v)]:[new it(a,1-l),new it(c,1-h),new it(d,1-p),new it(g,1-v)]}};function wc(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Oe=class s extends yt{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),u=a+1,c=l+1,h=t/a,f=e/l,d=[],p=[],m=[],g=[];for(let v=0;v<c;v++){let y=v*f-o;for(let S=0;S<u;S++){let _=S*h-r;p.push(_,-y,0),m.push(0,0,1),g.push(S/a),g.push(1-v/l)}}for(let v=0;v<l;v++)for(let y=0;y<a;y++){let S=y+u*v,_=y+u*(v+1),x=y+1+u*(v+1),M=y+1+u*v;d.push(S,_,M),d.push(_,x,M)}this.setIndex(d),this.setAttribute("position",new tt(p,3)),this.setAttribute("normal",new tt(m,3)),this.setAttribute("uv",new tt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};function ya(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Yo(i))i.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Yo(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function le(s){let t={};for(let e=0;e<s.length;e++){let n=ya(s[e]);for(let i in n)t[i]=n[i]}return t}function Yo(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}var qt=class extends ti{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ua,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ne,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Rn(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Hi(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var en=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ur=class extends en{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ms,endingEnd:Ms}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ss:r=t,a=2*e-n;break;case Ts:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ss:o=t,l=2*n-e;break;case Ts:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let u=(n-e)*.5,c=this.valueSize;this._weightPrev=u/(e-a),this._weightNext=u/(l-n),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,u=l-a,c=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),m=p*p,g=m*p,v=-f*g+2*f*m-f*p,y=(1+f)*g+(-1.5-2*f)*m+(-.5+f)*p+1,S=(-1-d)*g+(1.5+d)*m+.5*p,_=d*g-d*m;for(let x=0;x!==a;++x)r[x]=v*o[c+x]+y*o[u+x]+S*o[l+x]+_*o[h+x];return r}},hr=class extends en{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,u=l-a,c=(n-e)/(i-e),h=1-c;for(let f=0;f!==a;++f)r[f]=o[u+f]*h+o[l+f]*c;return r}},fr=class extends en{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},dr=class extends en{interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,u=l-a,c=this.inTangents,h=this.outTangents;if(!c||!h){let p=(n-e)/(i-e),m=1-p;for(let g=0;g!==a;++g)r[g]=o[u+g]*m+o[l+g]*p;return r}let f=a*2,d=t-1;for(let p=0;p!==a;++p){let m=o[u+p],g=o[l+p],v=d*f+p*2,y=h[v],S=h[v+1],_=t*f+p*2,x=c[_],M=c[_+1],b=Ec(n,e,y,x,i);r[p]=ba(b,m,S,M,g)}return r}};function ba(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function Ac(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function Ec(s,t,e,n,i){let r=(s-t)/(i-t);for(let o=0;o<8;o++){let a=ba(r,t,e,n,i)-s;if(Math.abs(a)<1e-10)break;let l=Ac(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var _e=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Rn(e,this.TimeBufferType),this.values=Rn(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Rn(t.times,Array),values:Rn(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Hi(t.settings)&&(n.settings={inTangents:Rn(t.settings.inTangents,Array),outTangents:Rn(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new fr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new hr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ur(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new dr(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Qn:e=this.InterpolantFactoryMethodDiscrete;break;case Zi:e=this.InterpolantFactoryMethodLinear;break;case Wi:e=this.InterpolantFactoryMethodSmooth;break;case vs:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Vt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qn;case this.InterpolantFactoryMethodLinear:return Zi;case this.InterpolantFactoryMethodSmooth:return Wi;case this.InterpolantFactoryMethodBezier:return vs}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Hi(this.settings)&&($o(this.settings.inTangents,t),$o(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Hi(this.settings)&&(Zo(this.settings.inTangents,t),Zo(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Dt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Dt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Dt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Dt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&Pl(i))for(let a=0,l=i.length;a!==l;++a){let u=i[a];if(isNaN(u)){Dt("KeyframeTrack: Value is not a valid number.",this,a,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Wi,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,u=t[a],c=t[a+1];if(u!==c&&(a!==1||u!==t[0]))if(i)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let p=0;p!==n;++p){let m=e[h+p];if(m!==e[f+p]||m!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[h+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,u=0;u!==n;++u)e[l+u]=e[a+u];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Hi(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function $o(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Zo(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}_e.prototype.ValueTypeName="";_e.prototype.TimeBufferType=Float32Array;_e.prototype.ValueBufferType=Float32Array;_e.prototype.DefaultInterpolation=Zi;var nn=class extends _e{constructor(t,e,n){super(t,e,n)}};nn.prototype.ValueTypeName="bool";nn.prototype.ValueBufferType=Array;nn.prototype.DefaultInterpolation=Qn;nn.prototype.InterpolantFactoryMethodLinear=void 0;nn.prototype.InterpolantFactoryMethodSmooth=void 0;var pr=class extends _e{constructor(t,e,n,i){super(t,e,n,i)}};pr.prototype.ValueTypeName="color";var mr=class extends _e{constructor(t,e,n,i){super(t,e,n,i)}};mr.prototype.ValueTypeName="number";var gr=class extends en{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),u=t*a;for(let c=u+a;u!==c;u+=4)Qt.slerpFlat(r,0,o,u-a,o,u,l);return r}},hi=class extends _e{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new gr(this.times,this.values,this.getValueSize(),t)}};hi.prototype.ValueTypeName="quaternion";hi.prototype.InterpolantFactoryMethodSmooth=void 0;var rn=class extends _e{constructor(t,e,n){super(t,e,n)}};rn.prototype.ValueTypeName="string";rn.prototype.ValueBufferType=Array;rn.prototype.DefaultInterpolation=Qn;rn.prototype.InterpolantFactoryMethodLinear=void 0;rn.prototype.InterpolantFactoryMethodSmooth=void 0;var xr=class extends _e{constructor(t,e,n,i){super(t,e,n,i)}};xr.prototype.ValueTypeName="vector";var _r=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){a++,r===!1&&i.onStart!==void 0&&i.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,i.onProgress!==void 0&&i.onProgress(c,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,h){return u.push(c,h),this},this.removeHandler=function(c){let h=u.indexOf(c);return h!==-1&&u.splice(h,2),this},this.getHandler=function(c){for(let h=0,f=u.length;h<f;h+=2){let d=u[h],p=u[h+1];if(d.global&&(d.lastIndex=0),d.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},va=new _r,yr=class{constructor(t){this.manager=t!==void 0?t:va,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};yr.DEFAULT_MATERIAL_NAME="__DEFAULT";var $s="\\[\\]\\.:\\/",Rc=new RegExp("["+$s+"]","g"),Zs="[^"+$s+"]",Cc="[^"+$s.replace("\\.","")+"]",Pc=/((?:WC+[\/:])*)/.source.replace("WC",Zs),Ic=/(WCOD+)?/.source.replace("WCOD",Cc),Lc=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zs),Nc=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zs),Dc=new RegExp("^"+Pc+Ic+Lc+Nc+"$"),Uc=["material","materials","bones","map"],Ns=class{constructor(t,e,n){let i=n||Nt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Nt=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Rc,"")}static parseTrackName(t){let e=Dc.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Uc.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===u){u=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){Dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let o=t[i];if(o===void 0){let u=e.nodeName;Dt("PropertyBinding: Trying to update property for track: "+u+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=Ns;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ad=new Float32Array(1);var to=class to{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};to.prototype.isMatrix2=!0;var Ds=to;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");var Hc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wc=`#ifdef USE_ALPHAHASH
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
#endif`,Xc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$c=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zc=`#ifdef USE_AOMAP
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
#endif`,Jc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kc=`#ifdef USE_BATCHING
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
#endif`,jc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,eu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nu=`#ifdef USE_IRIDESCENCE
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
#endif`,iu=`#ifdef USE_BUMPMAP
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
#endif`,ru=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,su=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ou=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,au=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,uu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,fu=`#define PI 3.141592653589793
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
} // validated`,du=`vec3 transformedNormal = objectNormal;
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
#endif`,pu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_u="gl_FragColor = linearToOutputTexel( gl_FragColor );",yu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bu=`#ifdef USE_ENVMAP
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
#endif`,vu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Mu=`#ifdef USE_ENVMAP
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
#endif`,Su=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tu=`#ifdef USE_ENVMAP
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
#endif`,wu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Au=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Eu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ru=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cu=`#ifdef USE_GRADIENTMAP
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
}`,Pu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Iu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nu=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Du=`#ifdef USE_ENVMAP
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
#endif`,Uu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ou=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zu=`PhysicalMaterial material;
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
#endif`,ku=`uniform sampler2D dfgLUT;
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
}`,Gu=`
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
#endif`,Vu=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hu=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wu=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Xu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$u=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ju=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ku=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ju=`#if defined( USE_POINTS_UV )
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
#endif`,Qu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,th=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,eh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nh=`#if defined( USE_MORPHCOLORS )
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
#endif`,ih=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rh=`#ifdef USE_MORPHTARGETS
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
#endif`,sh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ah=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ch=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,hh=`#ifdef USE_NORMALMAP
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
#endif`,fh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ph=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xh=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_h=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bh=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sh=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Th=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ah=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Eh=`float getShadowMask() {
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
}`,Rh=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ch=`#ifdef USE_SKINNING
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
#endif`,Ph=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ih=`#ifdef USE_SKINNING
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
#endif`,Lh=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Nh=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dh=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Uh=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fh=`#ifdef USE_TRANSMISSION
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
#endif`,Oh=`#ifdef USE_TRANSMISSION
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
#endif`,Bh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gh=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vh=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hh=`uniform sampler2D t2D;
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
}`,Wh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xh=`uniform float backgroundBlurriness;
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
}`,qh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yh=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$h=`#include <common>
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
}`,Zh=`#if DEPTH_PACKING == 3200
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
}`,Jh=`#define DISTANCE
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
}`,Kh=`#define DISTANCE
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
}`,jh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qh=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tf=`uniform float scale;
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
}`,ef=`uniform vec3 diffuse;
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
}`,nf=`#include <common>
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
}`,rf=`uniform vec3 diffuse;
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
}`,sf=`#define LAMBERT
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
}`,of=`#define LAMBERT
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
}`,af=`#define MATCAP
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
}`,lf=`#define MATCAP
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
}`,cf=`#define NORMAL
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
}`,uf=`#define NORMAL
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
}`,hf=`#define PHONG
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
}`,ff=`#define PHONG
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
}`,df=`#define STANDARD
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
}`,pf=`#define STANDARD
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
}`,mf=`#define TOON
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
}`,gf=`#define TOON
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
}`,xf=`uniform float size;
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
}`,_f=`uniform vec3 diffuse;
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
}`,yf=`#include <common>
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
}`,bf=`uniform vec3 color;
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
}`,vf=`uniform float rotation;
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
}`,Mf=`uniform vec3 diffuse;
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
}`,bt={alphahash_fragment:Hc,alphahash_pars_fragment:Wc,alphamap_fragment:Xc,alphamap_pars_fragment:qc,alphatest_fragment:Yc,alphatest_pars_fragment:$c,aomap_fragment:Zc,aomap_pars_fragment:Jc,batching_pars_vertex:Kc,batching_vertex:jc,begin_vertex:Qc,beginnormal_vertex:tu,bsdfs:eu,iridescence_fragment:nu,bumpmap_pars_fragment:iu,clipping_planes_fragment:ru,clipping_planes_pars_fragment:su,clipping_planes_pars_vertex:ou,clipping_planes_vertex:au,color_fragment:lu,color_pars_fragment:cu,color_pars_vertex:uu,color_vertex:hu,common:fu,defaultnormal_vertex:du,displacementmap_pars_vertex:pu,displacementmap_vertex:mu,emissivemap_fragment:gu,emissivemap_pars_fragment:xu,colorspace_fragment:_u,colorspace_pars_fragment:yu,envmap_fragment:bu,envmap_common_pars_fragment:vu,envmap_pars_fragment:Mu,envmap_pars_vertex:Su,envmap_physical_pars_fragment:Du,envmap_vertex:Tu,fog_vertex:wu,fog_pars_vertex:Au,fog_fragment:Eu,fog_pars_fragment:Ru,gradientmap_pars_fragment:Cu,lightmap_pars_fragment:Pu,lights_lambert_fragment:Iu,lights_lambert_pars_fragment:Lu,lights_pars_begin:Nu,lights_toon_fragment:Uu,lights_toon_pars_fragment:Fu,lights_phong_fragment:Ou,lights_phong_pars_fragment:Bu,lights_physical_fragment:zu,lights_physical_pars_fragment:ku,lights_fragment_begin:Gu,lights_fragment_maps:Vu,lights_fragment_end:Hu,lightprobes_pars_fragment:Wu,logdepthbuf_fragment:Xu,logdepthbuf_pars_fragment:qu,logdepthbuf_pars_vertex:Yu,logdepthbuf_vertex:$u,map_fragment:Zu,map_pars_fragment:Ju,map_particle_fragment:Ku,map_particle_pars_fragment:ju,metalnessmap_fragment:Qu,metalnessmap_pars_fragment:th,morphinstance_vertex:eh,morphcolor_vertex:nh,morphnormal_vertex:ih,morphtarget_pars_vertex:rh,morphtarget_vertex:sh,normal_fragment_begin:oh,normal_fragment_maps:ah,normal_pars_fragment:lh,normal_pars_vertex:ch,normal_vertex:uh,normalmap_pars_fragment:hh,clearcoat_normal_fragment_begin:fh,clearcoat_normal_fragment_maps:dh,clearcoat_pars_fragment:ph,iridescence_pars_fragment:mh,opaque_fragment:gh,packing:xh,premultiplied_alpha_fragment:_h,project_vertex:yh,dithering_fragment:bh,dithering_pars_fragment:vh,roughnessmap_fragment:Mh,roughnessmap_pars_fragment:Sh,shadowmap_pars_fragment:Th,shadowmap_pars_vertex:wh,shadowmap_vertex:Ah,shadowmask_pars_fragment:Eh,skinbase_vertex:Rh,skinning_pars_vertex:Ch,skinning_vertex:Ph,skinnormal_vertex:Ih,specularmap_fragment:Lh,specularmap_pars_fragment:Nh,tonemapping_fragment:Dh,tonemapping_pars_fragment:Uh,transmission_fragment:Fh,transmission_pars_fragment:Oh,uv_pars_fragment:Bh,uv_pars_vertex:zh,uv_vertex:kh,worldpos_vertex:Gh,background_vert:Vh,background_frag:Hh,backgroundCube_vert:Wh,backgroundCube_frag:Xh,cube_vert:qh,cube_frag:Yh,depth_vert:$h,depth_frag:Zh,distance_vert:Jh,distance_frag:Kh,equirect_vert:jh,equirect_frag:Qh,linedashed_vert:tf,linedashed_frag:ef,meshbasic_vert:nf,meshbasic_frag:rf,meshlambert_vert:sf,meshlambert_frag:of,meshmatcap_vert:af,meshmatcap_frag:lf,meshnormal_vert:cf,meshnormal_frag:uf,meshphong_vert:hf,meshphong_frag:ff,meshphysical_vert:df,meshphysical_frag:pf,meshtoon_vert:mf,meshtoon_frag:gf,points_vert:xf,points_frag:_f,shadow_vert:yf,shadow_frag:bf,sprite_vert:vf,sprite_frag:Mf},et={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},Ma={basic:{uniforms:le([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.fog]),vertexShader:bt.meshbasic_vert,fragmentShader:bt.meshbasic_frag},lambert:{uniforms:le([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new ct(0)},envMapIntensity:{value:1}}]),vertexShader:bt.meshlambert_vert,fragmentShader:bt.meshlambert_frag},phong:{uniforms:le([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:bt.meshphong_vert,fragmentShader:bt.meshphong_frag},standard:{uniforms:le([et.common,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.roughnessmap,et.metalnessmap,et.fog,et.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag},toon:{uniforms:le([et.common,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.gradientmap,et.fog,et.lights,{emissive:{value:new ct(0)}}]),vertexShader:bt.meshtoon_vert,fragmentShader:bt.meshtoon_frag},matcap:{uniforms:le([et.common,et.bumpmap,et.normalmap,et.displacementmap,et.fog,{matcap:{value:null}}]),vertexShader:bt.meshmatcap_vert,fragmentShader:bt.meshmatcap_frag},points:{uniforms:le([et.points,et.fog]),vertexShader:bt.points_vert,fragmentShader:bt.points_frag},dashed:{uniforms:le([et.common,et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bt.linedashed_vert,fragmentShader:bt.linedashed_frag},depth:{uniforms:le([et.common,et.displacementmap]),vertexShader:bt.depth_vert,fragmentShader:bt.depth_frag},normal:{uniforms:le([et.common,et.bumpmap,et.normalmap,et.displacementmap,{opacity:{value:1}}]),vertexShader:bt.meshnormal_vert,fragmentShader:bt.meshnormal_frag},sprite:{uniforms:le([et.sprite,et.fog]),vertexShader:bt.sprite_vert,fragmentShader:bt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bt.background_vert,fragmentShader:bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:bt.backgroundCube_vert,fragmentShader:bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bt.cube_vert,fragmentShader:bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bt.equirect_vert,fragmentShader:bt.equirect_frag},distance:{uniforms:le([et.common,et.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bt.distance_vert,fragmentShader:bt.distance_frag},shadow:{uniforms:le([et.lights,et.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:bt.shadow_vert,fragmentShader:bt.shadow_frag}};Ma.physical={uniforms:le([Ma.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag};var Sf=new ht;Sf.set(-1,0,0,0,1,0,0,0,1);var Bx={[Os]:"LINEAR_TONE_MAPPING",[Bs]:"REINHARD_TONE_MAPPING",[zs]:"CINEON_TONE_MAPPING",[ks]:"ACES_FILMIC_TONE_MAPPING",[Vs]:"AGX_TONE_MAPPING",[Hs]:"NEUTRAL_TONE_MAPPING",[Gs]:"CUSTOM_TONE_MAPPING"};var zx=new Float32Array(16),kx=new Float32Array(9),Gx=new Float32Array(4);var Vx={[Os]:"Linear",[Bs]:"Reinhard",[zs]:"Cineon",[ks]:"ACESFilmic",[Vs]:"AgX",[Hs]:"Neutral",[Gs]:"Custom"};var Hx={[Jo]:"SHADOWMAP_TYPE_PCF",[Ko]:"SHADOWMAP_TYPE_VSM"};var Wx={[sa]:"ENVMAP_MODE_REFRACTION"};var Xx={[Fs]:"ENVMAP_BLENDING_MULTIPLY",[na]:"ENVMAP_BLENDING_MIX",[ia]:"ENVMAP_BLENDING_ADD"};var Tf=new ht;Tf.set(-1,0,0,0,1,0,0,0,1);var qx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);function sn(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new yt;l.morphTargetsRelative=a;let u=0;for(let c=0;c<s.length;++c){let h=s[c],f=0,d=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,p,c),u+=p}}if(e){let c=0,h=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let p=0;p<d.count;++p)h.push(d.getX(p)+c);c+=s[f].attributes.position.count}l.setIndex(h)}for(let c in r){let h=Sa(r[c]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,h)}for(let c in o){let h=o[c][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let f=0;f<h;++f){let d=[];for(let m=0;m<o[c].length;++m)d.push(o[c][m][f]);let p=Sa(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(p)}}}return l}function Sa(s){let t,e,n,i=-1,r=0;for(let u=0;u<s.length;++u){let c=s[u];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=c.gpuType),i!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}let o=new t(r),a=new ee(o,e,n),l=0;for(let u=0;u<s.length;++u){let c=s[u];if(c.isInterleavedBufferAttribute){let h=l/e;for(let f=0,d=c.count;f<d;f++)for(let p=0;p<e;p++){let m=c.getComponent(f,p);a.setComponent(f+h,p,m)}}else o.set(c.array,l);l+=c.count*e}return i!==void 0&&(a.gpuType=i),a}var wf="summer";function Pa(s){wf=s}var on=new Map,Af=["asphalt_02","ballast","ballast_light","concrete_floor","concrete_floor_worn_001","concrete_moss","corrugated_iron","forest_floor","rusty_metal_04"],Ef=["asphalt_02_nor","concrete_floor_nor","corrugated_iron_nor"];async function Ia(s,t=!1){for(let e of Af)on.has(e)||on.set(e,await s(e));if(t)for(let e of Ef)on.has(e)||on.set(e,await s(e))}function Rf(s){let t=on.get(s);if(!t)throw Error("surface not loaded: "+s);return t}var Ta=new Map;function ot(s,t={}){let e=JSON.stringify([new ct(s).getHex(),t]),n=Ta.get(e);return n||(n=new qt({color:s,roughness:t.rough??.8,metalness:t.metal??0,map:t.map?Rf(t.map):null,side:t.side??fi}),t.map&&on.has(t.map+"_nor")&&(n.normalMap=on.get(t.map+"_nor")),t.emissive!==void 0&&(n.emissive=new ct(t.emissive),n.emissiveIntensity=t.glow??1),t.opacity!==void 0&&t.opacity<1&&(n.transparent=!0,n.opacity=t.opacity,n.depthWrite=!1),t.lamp&&(n.userData.lamp=!0),t.indoor&&(n.userData.indoor=!0),t.organic&&(n.userData.organic=!0),t.finish&&(n.userData.finish=t.finish),Ta.set(e,n)),n}var Sr='"Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans CJK JP","Noto Sans JP","Yu Gothic",sans-serif';function Zt(s,t,e,n={}){let i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d"),s,t);let r=new Ue(i);r.colorSpace=Ut,n.repeat&&(r.wrapS=r.wrapT=me);let o=new qt({map:r,roughness:n.rough??.7});return n.glow&&(o.emissive=new ct(16777215),o.emissiveMap=r,o.emissiveIntensity=n.glow),n.lamp&&(o.userData.lamp=!0),n.indoor&&(o.userData.indoor=!0),n.clean&&(o.userData.clean=!0),n.metal&&(o.metalness=n.metal),o}function Jt(s,t,e,n){let i=kt(n.seed??97);for(let r=0;r<(n.stains??0)*18;r++){let o=i()*t,a=i()*e,l=6+i()*t*.18,u=4+i()*e*.12,c=s.createRadialGradient(o,a,0,o,a,Math.max(l,u)),h=.04+i()*.08;c.addColorStop(0,`rgba(40,34,28,${h})`),c.addColorStop(1,"rgba(40,34,28,0)"),s.fillStyle=c,s.beginPath(),s.ellipse(o,a,l,u,i()*3,0,7),s.fill()}for(let r=0;r<(n.streaks??0)*30;r++){let o=i()*t,a=e*(.2+i()*.8),l=1+i()*3,u=s.createLinearGradient(0,0,0,a);u.addColorStop(0,`rgba(30,28,24,${.1+i()*.14})`),u.addColorStop(1,"rgba(30,28,24,0)"),s.fillStyle=u,s.fillRect(o,0,l,a)}s.lineCap="round";for(let r=0;r<(n.cracks??0)*8;r++){let o=i()*t,a=i()*e,l=i()*6.28;s.strokeStyle=`rgba(25,22,20,${.25+i()*.25})`,s.lineWidth=.6+i()*.8,s.beginPath(),s.moveTo(o,a);for(let u=0;u<6+i()*14;u++)l+=(i()-.5)*1.2,o+=Math.cos(l)*(3+i()*6),a+=Math.sin(l)*(3+i()*6),s.lineTo(o,a);s.stroke()}for(let r=0;r<(n.gum??0)*60;r++){let o=i()*t,a=i()*e,l=1+i()*2.2;s.fillStyle=i()<.7?`rgba(40,38,36,${.35+i()*.3})`:`rgba(210,205,195,${.3+i()*.3})`,s.beginPath(),s.ellipse(o,a,l,l*(.7+i()*.3),i()*3,0,7),s.fill()}for(let r=0;r<(n.rust??0)*24;r++){let o=i()*t,a=i()*e,l=1+i()*4;if(s.fillStyle=`rgba(${120+i()*40|0},${60+i()*20|0},${30+i()*15|0},${.25+i()*.35})`,s.beginPath(),s.ellipse(o,a,l,l*.7,i()*3,0,7),s.fill(),i()<.5){let u=s.createLinearGradient(0,a,0,a+12+i()*30);u.addColorStop(0,"rgba(120,60,30,.25)"),u.addColorStop(1,"rgba(120,60,30,0)"),s.fillStyle=u,s.fillRect(o-1,a,2,40)}}if(n.moss){let r=s.createLinearGradient(0,e*.7,0,e);r.addColorStop(0,"rgba(60,80,40,0)"),r.addColorStop(1,`rgba(60,80,40,${.25*n.moss})`),s.fillStyle=r,s.fillRect(0,e*.7,t,e*.3);for(let o=0;o<40*n.moss;o++)s.fillStyle=`rgba(${50+i()*30|0},${80+i()*30|0},${35+i()*15|0},${.2+i()*.3})`,s.beginPath(),s.ellipse(i()*t,e*(.8+i()*.2),2+i()*6,1+i()*3,0,0,7),s.fill()}}function Tr(s="#77736d"){return eo("wa"+s,()=>Zt(512,512,(t,e,n)=>{let i=on.get("asphalt_02")?.image;i?t.drawImage(i,0,0,e,n):(t.fillStyle="#555",t.fillRect(0,0,e,n)),t.globalCompositeOperation="multiply",t.fillStyle=s,t.fillRect(0,0,e,n),t.globalCompositeOperation="source-over";let r=kt(5);for(let o=0;o<5;o++)t.fillStyle=`rgba(${r()<.5?"25,25,25":"120,112,100"},${.07+r()*.08})`,t.fillRect(r()*e*.8,r()*n*.8,30+r()*140,20+r()*90);Jt(t,e,n,{stains:1.6,cracks:2.2,gum:1,moss:.3,seed:31});for(let o=0;o<7;o++){let a=r()*e,l=r()*n,u=20+r()*60,c=t.createRadialGradient(a,l,0,a,l,u);c.addColorStop(0,`rgba(15,14,12,${.25+r()*.25})`),c.addColorStop(1,"rgba(15,14,12,0)"),t.fillStyle=c,t.fillRect(a-u,l-u,2*u,2*u)}{let o=t.createLinearGradient(e*.3,0,e*.7,0);o.addColorStop(0,"rgba(230,225,215,0)"),o.addColorStop(.5,"rgba(230,225,215,.12)"),o.addColorStop(1,"rgba(230,225,215,0)"),t.fillStyle=o,t.fillRect(0,0,e,n)}},{repeat:!0,rough:.85}),!0)}function La(s="#6d7678"){return eo("ps"+s,()=>Zt(128,128,(t,e,n)=>{t.fillStyle=s,t.fillRect(0,0,e,n),Na(t,e,n,600,.06,13),Jt(t,e,n,{stains:.8,rust:1.4,streaks:.6,seed:17})},{repeat:!0,rough:.72,metal:.25}))}var wa=new Map;function eo(s,t,e=!1){let n=wa.get(s);return n||(n=t(),e&&(n.userData.cleared=!0),wa.set(s,n)),n}function Na(s,t,e,n,i,r){let o=kt(r);for(let a=0;a<n;a++)s.fillStyle=o()<.5?`rgba(0,0,0,${i*o()})`:`rgba(255,255,255,${i*o()})`,s.fillRect(o()*t,o()*e,1+o()*2,1+o()*2)}function Da(s,t=8,e={}){return eo("sd"+s+t+e.roof,()=>Zt(128,128,(n,i,r)=>{n.fillStyle=s,n.fillRect(0,0,i,r);let o=i/t;for(let l=0;l<i;l+=o){let u=e.roof?n.createLinearGradient(0,l,0,l+o):n.createLinearGradient(l,0,l+o,0);u.addColorStop(0,"rgba(255,255,255,.12)"),u.addColorStop(.5,"rgba(0,0,0,.14)"),u.addColorStop(1,"rgba(255,255,255,.12)"),n.fillStyle=u,e.roof?n.fillRect(0,l,i,o):n.fillRect(l,0,o,r)}let a=kt(s.length*7+t);for(let l=0;l<10;l++)n.fillStyle=`rgba(${e.roof?110:90},${e.roof?60:70},40,${.03+a()*.05})`,n.fillRect(a()*i,a()*r,2+a()*6,10+a()*40);Na(n,i,r,600,.05,9),n.fillStyle=`rgba(255,250,240,${.05+a()*.05})`,n.fillRect(0,0,i,r);{let l=Math.floor(a()*4)*i/4;n.fillStyle=`rgba(${a()<.5?"40,30,25":"150,140,125"},${.12+a()*.1})`,n.fillRect(l,a()*r*.5,i/4,r*.5)}Jt(n,i,r,{rust:1.2,streaks:.6,stains:.7,seed:s.length*5+t})},{repeat:!0,rough:.74,metal:.2}))}var Aa=new Map;function ne(s="#bdbab3",t=!0){let e=s+t,n=Aa.get(e);if(!n){let i=kt(7);n=Zt(256,256,(r,o,a)=>{r.fillStyle=s,r.fillRect(0,0,o,a);for(let l=0;l<5e3;l++){let u=i();r.fillStyle=u<.5?`rgba(0,0,0,${.03+i()*.05})`:`rgba(255,255,255,${.03+i()*.05})`,r.fillRect(i()*o,i()*a,1+i()*2,1+i()*2)}for(let l=0;l<8;l++)r.fillStyle=`rgba(80,70,60,${.03+i()*.04})`,r.beginPath(),r.ellipse(i()*o,i()*a,20+i()*50,10+i()*30,i()*3,0,7),r.fill();t&&(r.fillStyle="rgba(0,0,0,.18)",r.fillRect(0,0,o,2),r.fillRect(0,0,2,a)),Jt(r,o,a,{stains:2,cracks:1.2,streaks:1.3,moss:1.2,seed:s.length*13+(t?1:0)});for(let l=0;l<60;l++)r.fillStyle=i()<.5?`rgba(225,220,210,${.25+i()*.3})`:`rgba(40,36,32,${.25+i()*.3})`,r.fillRect(i()*o,i()*a,1+i()*4,1+i()*3)},{repeat:!0,rough:.85}),Aa.set(e,n)}return n}function Ua(s,t){let e=s.attributes.position,n=s.attributes.normal,i=new Float32Array(e.count*2);for(let r=0;r<e.count;r++){let o=Math.abs(n.getX(r)),a=Math.abs(n.getY(r)),l=Math.abs(n.getZ(r)),u,c;a>=o&&a>=l?(u=e.getX(r),c=e.getZ(r)):o>=l?(u=e.getZ(r),c=e.getY(r)):(u=e.getX(r),c=e.getY(r)),i[r*2]=u/t,i[r*2+1]=c/t}return s.setAttribute("uv",new ee(i,2)),s}var Kx=new D(0,1,0);function kt(s){return()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296}var wr=[],no=[],Fa=!0;function io(s){Fa=s}var Mr=null;var Ea=s=>Mr?Mr.ax-s:s,Ra=s=>Mr?Mr.az-s:s;function Ar(s,t,e,n,i){s=Ea(s),e=Ea(e),t=Ra(t),n=Ra(n),Fa&&wr.push({x0:Math.min(s,e),z0:Math.min(t,n),x1:Math.max(s,e),z1:Math.max(t,n),y0:i,y1:i,axis:-1})}function Er(s,t,e){if(!e.length)return;let n=sn(e.map(i=>(i.userData.keepUV||(i.deleteAttribute("uv"),i.setAttribute("uv",new tt(new Float32Array(i.attributes.position.count*2),2))),i.index?i.toNonIndexed():i)),!1);n&&s.add(new St(n,t))}var pi=(s,t,e,n,i=1,r=1,o=1,a=0,l=0,u=0)=>{let c=new Et().compose(new D(t,e,n),new Qt().setFromEuler(new Ne(u,a,l)),new D(i,r,o)),h=s.clone().applyMatrix4(c);return h.userData={...s.userData},h},Ca=new Map;function ro(s,t="leaf"){let e=s+t,n=Ca.get(e);if(!n){let i=kt(t==="needle"?5:9);n=Zt(128,128,(r,o,a)=>{r.clearRect(0,0,o,a);let l={r:(s>>16&255)/255,g:(s>>8&255)/255,b:(s&255)/255},u=c=>`rgb(${Math.min(255,l.r*255*c)|0},${Math.min(255,l.g*255*c)|0},${Math.min(255,l.b*255*c)|0})`;if(t==="needle")for(let c=0;c<9;c++){let h=16+i()*96,f=16+i()*96;for(let d=0;d<40;d++){let p=i()*6.283,m=8+i()*16;r.strokeStyle=u(.6+i()*.7),r.lineWidth=1.2+i()*.8,r.beginPath(),r.moveTo(h,f),r.lineTo(h+Math.cos(p)*m,f+Math.sin(p)*m),r.stroke()}}else for(let c=0;c<70;c++){let h=12+i()*104,f=12+i()*104,d=i()*6.283,p=5+i()*7;r.fillStyle=u(.55+i()*.8),r.beginPath(),r.ellipse(h,f,p,p*.5,d,0,7),r.fill()}},{rough:.9}),n.alphaTest=.5,n.side=he,n.userData.organic=!0,n.map.generateMipmaps=!1,n.map.minFilter=Dn,Ca.set(e,n)}return n}function Oa(s,t,e,n,i,r,o,a){let l=new Oe(1,1);l.userData.keepUV=!0;let u=Math.round(8+r*a*o*7),c=n+o*.45;for(let h=0;h<u;h++){let f=t()*6.283,d=Math.acos(1-t()*1.6),p=.5+.5*Math.sqrt(t()),m=Math.sin(d)*Math.cos(f)*p,g=Math.cos(d)*p,v=Math.sin(d)*Math.sin(f)*p,y=(.35+t()*.35)*Math.min(r,a,1.6),S=g<.3?0:g<.7?1:2,_=e+m*r*.5,x=n+g*o,M=i+v*a*.5;for(let b of[0,1.5708]){let T=pi(l,_,x,M,y,y,y,t()*6.283+b,(t()-.5)*1.2,(t()-.5)*1.2),A=new D(_-e,(x-c)*1.5,M-i).normalize(),w=T.attributes.normal;for(let E=0;E<w.count;E++)w.setXYZ(E,A.x,A.y,A.z);s[Math.min(3,S+(t()<.25?1:0))].push(T)}}}function oo(s){let t=new DataView(s),e=t.getUint32(4,!0),n=t.getFloat32(8,!0),i=t.getFloat32(12,!0);return{n:e,spacing:n,half:i,h:new Float32Array(s,16,e*e)}}function Ba(s,t,e){let n=(t+s.half)/s.spacing,i=(e+s.half)/s.spacing;if(n<0||i<0||n>s.n-1.001||i>s.n-1.001)return NaN;let r=Math.floor(n),o=Math.floor(i),a=n-r,l=i-o,u=s.n,c=s.h[o*u+r],h=s.h[o*u+r+1],f=s.h[(o+1)*u+r],d=s.h[(o+1)*u+r+1];return(c*(1-a)+h*a)*(1-l)+(f*(1-a)+d*a)*l}var Rr=class{constructor(t,e){this.near=t;this.far=e;Be(this,"base",0);Be(this,"override",null);Be(this,"hole",null)}raw(t,e){let n=Ba(this.near,t,e);return n!==n&&(n=Ba(this.far,t,e)),n!==n&&(n=5),n}height(t,e){let n=this.raw(t,e);return this.override?this.override(t,e,n):n}};function za(s,t,e,n,i){let r=Math.round(2*t/e)+1,o=new Float32Array(r*r*3),a=new Float32Array(r*r*2);for(let c=0;c<r;c++)for(let h=0;h<r;h++){let f=-t+h*e,d=-t+c*e,p=c*r+h,m=s.height(f,d);n>0&&Math.abs(f)<n&&Math.abs(d)<n&&(m-=i),o[p*3]=f,o[p*3+1]=m,o[p*3+2]=d,a[p*2]=h/(r-1),a[p*2+1]=1-c/(r-1)}let l=[];for(let c=0;c<r-1;c++)for(let h=0;h<r-1;h++){let f=c*r+h,d=f+1,p=f+r,m=p+1;if(s.hole){let g=-t+(h+.5)*e,v=-t+(c+.5)*e,y=e*.5;if(s.hole(g-y,v-y)||s.hole(g+y,v-y)||s.hole(g-y,v+y)||s.hole(g+y,v+y)||s.hole(g,v))continue}l.push(f,p,d,d,p,m)}let u=new yt;return u.setAttribute("position",new ee(o,3)),u.setAttribute("uv",new ee(a,2)),u.setIndex(l),u.computeVertexNormals(),u}function Ye(s,t){let e=Math.sin(s*127.1+t*311.7)*43758.5453;return e-Math.floor(e)}function ka(s,t){let e=Math.floor(s),n=Math.floor(t),i=s-e,r=t-n;i=i*i*(3-2*i),r=r*r*(3-2*r);let o=Ye(e,n),a=Ye(e+1,n),l=Ye(e,n+1),u=Ye(e+1,n+1);return o+(a-o)*i+(l-o)*r+(o-a-l+u)*i*r}var Cf=s=>(s/=255,s<=.04045?s/12.92:Math.pow((s+.055)/1.055,2.4)),so=s=>(s=Math.max(0,Math.min(1,s)),255*(s<=.0031308?s*12.92:1.055*Math.pow(s,1/2.4)-.055));function ao(s,t,e){let n=s.width,i=s.height,r=document.createElement("canvas");r.width=n,r.height=i;let o=r.getContext("2d");o.drawImage(s,0,0);let a=o.getImageData(0,0,n,i),l=a.data,u=new Float32Array(256);for(let c=0;c<256;c++)u[c]=Cf(c);for(let c=0;c<i;c++)for(let h=0;h<n;h++){let f=(c*n+h)*4,d=u[l[f]],p=u[l[f+1]],m=u[l[f+2]],g=.2126*d+.7152*p+.0722*m;d=(g+(d-g)*.8)*.9+.012,p=(g+(p-g)*.8)*.9+.013,m=(g+(m-g)*.8)*.9+.013;let v=.2126*d+.7152*p+.0722*m;if(v>.1){let y=(.1+(v-.1)*.35)/v;d*=y,p*=y,m*=y}if(t<1e3&&!(p>d*1.1&&p>m*1.06&&p>.02)){let y=-t+(h+.5)*2*t/n,S=-t+(c+.5)*2*t/i,_=Ye(Math.floor(y/3),Math.floor(S/3)),x=.95+.1*Ye(h,c),M=(.2+.035*_)*x;d=M*1.02*.8+d*.2,p=M*.8+p*.2,m=M*.94*.8+m*.2}else if(t<1e3&&(()=>{let y=-t+(h+.5)*2*t/n,S=-t+(c+.5)*2*t/i;if(y<-10||y>120||S<-50||S>35)return!1;let _=e.height(y,S);return _>4.5&&_<12})()){let y=-t+(h+.5)*2*t/n,S=-t+(c+.5)*2*t/i,_=.85+.3*Ye(h,c);if(ka(y*.35,S*.35)>.5)d=.034*_,p=.058*_,m=.022*_;else{let M=Math.floor(e.height(y,S)*2.5)%2?1:.86;d=.13*M*_,p=.118*M*_,m=.098*M*_}}else if(t<1e3){let y=.8+.4*Ye(h,c);d=(.045*.7+d*.3)*y,p=(.085*.7+p*.3)*y,m=(.03*.7+m*.3)*y}l[f]=so(d),l[f+1]=so(p),l[f+2]=so(m),l[f+3]=255}return o.putImageData(a,0,0),r}function Ga(s,t){let e=new Ue(s);e.colorSpace=Ut,e.anisotropy=8,e.name=t;let n=new qt({map:e,roughness:.95,metalness:0});return n.userData.canopy=t==="photo_far",n.onBeforeCompile=i=>{i.uniforms.canSun={value:new it(-.709,.497)},i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
      }`)},n.customProgramCacheKey=()=>"canopy",n}function Va(s,t,e,n=1){let i=new zt,r=new St(za(s,5e3,25*n,630,4),Ga(e,"photo_far"));r.receiveShadow=!0,i.add(r);let o=new St(za(s,640,2.5*n,0,0),Ga(t,"photo_near"));return o.receiveShadow=!0,i.add(o),i}var be=class s{constructor(t){Be(this,"pts");Be(this,"cum");Be(this,"len");let e=[];for(let n of t)(!e.length||Math.hypot(n[0]-e[e.length-1][0],n[1]-e[e.length-1][1])>.05)&&e.push([n[0],n[1]]);this.pts=e,this.cum=[0];for(let n=1;n<e.length;n++)this.cum.push(this.cum[n-1]+Math.hypot(e[n][0]-e[n-1][0],e[n][1]-e[n-1][1]));this.len=this.cum[this.cum.length-1]}at(t){let e=this.cum,n=this.pts,i=1;if(t<=0)i=1;else if(t>=this.len)i=n.length-1;else{let h=1,f=e.length-1;for(;h<f;){let d=h+f>>1;e[d]<t?h=d+1:f=d}i=h}let r=n[i-1],o=n[i],a=e[i]-e[i-1]||1e-6,l=(t-e[i-1])/a,u=(o[0]-r[0])/a,c=(o[1]-r[1])/a;return{x:r[0]+(o[0]-r[0])*l,z:r[1]+(o[1]-r[1])*l,dx:u,dz:c}}dir(t,e=3){let n=this.at(t-e),i=this.at(t+e),r=Math.hypot(i.x-n.x,i.z-n.z)||1;return{dx:(i.x-n.x)/r,dz:(i.z-n.z)/r}}smooth(t=2,e=3){let n=[],i=Math.max(2,Math.ceil(this.len/t));for(let r=0;r<=i;r++){let o=this.at(this.len*r/i);n.push([o.x,o.z])}for(let r=0;r<e;r++){let o=[n[0]];for(let a=1;a<n.length-1;a++)o.push([(n[a-1][0]+2*n[a][0]+n[a+1][0])/4,(n[a-1][1]+2*n[a][1]+n[a+1][1])/4]);o.push(n[n.length-1]),n=o}return new s(n)}offset(t,e=1){let n=[],i=Math.max(2,Math.ceil(this.len/e));for(let r=0;r<=i;r++){let o=this.len*r/i,a=this.at(o),l=this.dir(o,Math.min(2,e*2)),u=typeof t=="number"?t:t(o);n.push([a.x+l.dz*u,a.z-l.dx*u])}return new s(n)}slice(t,e,n=1){let i=[],r=Math.max(1,Math.ceil(Math.abs(e-t)/n));for(let o=0;o<=r;o++){let a=this.at(t+(e-t)*o/r);i.push([a.x,a.z])}return new s(i)}reversed(){return new s([...this.pts].reverse())}project(t,e){let n=1e18,i=0,r=0;for(let o=1;o<this.pts.length;o++){let a=this.pts[o-1],l=this.pts[o],u=l[0]-a[0],c=l[1]-a[1],h=u*u+c*c||1e-9,f=((t-a[0])*u+(e-a[1])*c)/h;f=Math.max(0,Math.min(1,f));let d=a[0]+u*f,p=a[1]+c*f,m=(t-d)**2+(e-p)**2;if(m<n){n=m,i=this.cum[o-1]+Math.sqrt(h)*f;let g=Math.sqrt(h);r=((t-a[0])*c-(e-a[1])*u)/g*-1}}return{s:i,lat:-r,dist:Math.sqrt(n)}}};function vt(s,t,e,n={}){let i=n.step??2,r=n.tile??2,o=n.s0??0,a=n.s1??s.len,l=Math.max(1,Math.ceil((a-o)/i)),u=t.length,c=n.closed?[...t,t[0]]:t,h=c.length,f=[0];for(let v=1;v<h;v++)f.push(f[v-1]+Math.hypot(c[v][0]-c[v-1][0],c[v][1]-c[v-1][1]));let d=[],p=[],m=[];for(let v=0;v<=l;v++){let y=o+(a-o)*v/l,S=s.at(y),_=s.dir(y,Math.min(3,i)),x=e(y),M=n.lateral?n.lateral(y):0;for(let b=0;b<h;b++){let T=c[b][0]+M;d.push(S.x+_.dz*T,x+c[b][1],S.z-_.dx*T),p.push(y/r,f[b]/r)}}for(let v=0;v<l;v++)for(let y=0;y<h-1;y++){let S=v*h+y,_=S+1,x=S+h,M=x+1;m.push(S,_,x,_,M,x)}let g=new yt;return g.setAttribute("position",new tt(d,3)),g.setAttribute("uv",new tt(p,2)),g.setIndex(m),g.computeVertexNormals(),g}function ve(s,t,e=0,n=s.len,i){let r=[];for(let o=e;o<=n;o+=t){let a=o+(i?i():0),l=s.at(a),u=s.dir(a,1.5);r.push({s:a,x:l.x,z:l.z,dx:u.dx,dz:u.dz})}return r}function Fn(s,t){let e=[];for(let n of t){let i=n.startsWith("-"),r=s.rails.find(a=>a.id===Number(i?n.slice(1):n));if(!r)throw Error("no way "+n);let o=i?[...r.g].reverse():r.g;for(let a of o)(!e.length||Math.hypot(a[0]-e[e.length-1][0],a[1]-e[e.length-1][1])>.3)&&e.push(a)}return new be(e)}function Ha(s){let t=Fn(s,["1414342138","645982034","1565065314","638655475","638655473","137964516","171225090","143819527"]).smooth(2,4),e=Fn(s,["-211148725","-1565099677","-645982052","-638655476","-638655472","-28728110","-171225087","-171225089"]).smooth(2,4),n=Fn(s,["746751547","1433501319","249149387","496678289","137958727","1410539132","1410539131"]).smooth(2,4),i=Fn(s,["-171216007","-1433501320","-1565444286","-645982045","-496678290","-181579928","-1410539134","-1410539133"]).smooth(2,4),r=Fn(s,["-665043832","-495005748","-171491644","-495005745","171491638"]).smooth(2,4),o=Fn(s,["184693566","171491642","495005747","171491643","495005746","171491641"]).smooth(2,4),a=s.water.filter(v=>v.role==="outer"),l=v=>{let y=[];for(let S of a){let _=S.g.filter(x=>x[0]>-400&&x[0]<1200&&Math.abs(x[1])<600);_.length>y.length&&v(_)&&(y=_)}return y},u=a.map(v=>v.g.filter(y=>y[0]>-400&&y[0]<1e3&&Math.abs(y[1])<600)).filter(v=>v.length>10),c=v=>{let y=v[0];for(let S of v)Math.abs(S[0])<Math.abs(y[0])&&(y=S);return y[1]};u.sort((v,y)=>c(v)-c(y));let h=v=>v[0][0]<v[v.length-1][0]?v:[...v].reverse(),f=new be(h(u[0])).smooth(2,2),d=new be(h(u[u.length-1])).smooth(2,2),p=s.platforms.filter(v=>!v.tunnel&&(v.ref==="1;2"||v.ref==="3;4")).map(v=>v.g),m=s.roads.find(v=>v.id===254325088),g=new be(m?[...m.g].sort((v,y)=>v[0]-y[0]):[[-60,-50],[120,4]]).smooth(2,3);return{chuoN:t,chuoS:e,sobuA:n,sobuB:i,maruA:r,maruB:o,riverN:f,riverS:d,platforms:p,sotobori:g}}var Ft=1.2,lo=11.1,te=lo+1.1,Wt=18.9,Rt={x0:-11.5,x1:10.6,z0:-46,z1:50},Wa={x:10.55,z:-8,y:Wt+1.55,yaw:.49,pitch:-.13,fov:50};function Cr(s,t){let e=(Math.imul(s,1597334677)^Math.imul(t,3812015801))>>>0;return e^=e>>>16,e=Math.imul(e,2246822519)>>>0,e^=e>>>13,(e&65535)/65535}function gi(s,t){let e=Math.floor(s),n=Math.floor(t),i=s-e,r=t-n;i=i*i*(3-2*i),r=r*r*(3-2*r);let o=Cr(e,n),a=Cr(e+1,n),l=Cr(e,n+1),u=Cr(e+1,n+1);return o+(a-o)*i+(l-o)*r+(o-a-l+u)*i*r}var On=(s,t)=>gi(s,t)*.55+gi(s*2.1+7,t*2.1+3)*.3+gi(s*4.3+1,t*4.3+11)*.15,ae=s=>lo-6e-4*Math.max(0,s-60),Bn=s=>{let t=ae(Math.min(s,60));if(s<60)return t;if(s<190){let e=(s-60)/130;return t+4.4*e*e*(3-2*e)}return t+4.4+Math.min(3.5,(s-190)*.0075)},lt=6.3,zn=28,Kt=6.2,kn=86;var Se=4.1,Me=2.1,pn=-1.3;function Ir(s){let t=s.riverS,e=(o,a)=>{let l=p=>{let m=o.at(p);return t.project(m.x+m.dz*a,m.z-m.dx*a).lat-pn},u=0,c=o.len;for(let p=0;p<50;p++){let m=(u+c)/2;o.at(m).x<70?u=m:c=m}let h=u;for(;h<o.len&&l(h)>0;)h+=.5;let f=h-.5,d=h;for(let p=0;p<30;p++){let m=(f+d)/2;l(m)>0?f=m:d=m}return(f+d)/2},n=(o,a)=>{let l=e(o,a),u=o.at(l);return t.project(u.x+u.dz*a,u.z-u.dx*a).s},i=[n(s.maruA,-Me),n(s.maruB,Me)],r=[n(s.maruA,Me),n(s.maruB,-Me)];return{h0:Math.min(...i),h1:Math.max(...i),p0:Math.min(...r),p1:Math.max(...r),cross:e}}function Pf(s){let t=Ir(s),e=s.maruA,n=s.maruB,i=s.riverS;return r=>{if(r.x<-40||r.x>140)return!1;let o=r.y-lt,a=i.project(r.x,r.z);if(a.s>t.h0-2.8&&a.s<t.h1+2.8&&a.lat>-8&&a.lat<4&&o>-2&&o<Se+.85+1.6)return!0;if(o>-1&&o<3.7+.5+.6){for(let l of[e,n])if(l.project(r.x,r.z).dist<1.4+.3+.5)return!0}return!1}}function qa(s,t){let e=(r,o,a)=>{let l=Math.ceil(r.len/2)+1,u=new Float32Array(l);for(let h=0;h<l;h++){let f=h*2,d=r.at(f),p=r.dir(f),m=0;for(let g of[7,9,11])m+=t.raw(d.x+p.dz*g*o,d.z-p.dx*g*o);u[h]=a(d.x,Math.max(Ft+2.2,Math.min(16,m/3)),d.z)}let c=new Float32Array(l);for(let h=0;h<l;h++){let f=0,d=0;for(let p=-4;p<=4;p++){let m=h+p;m>=0&&m<l&&(f+=u[m],d++)}c[h]=f/d}return h=>{let f=Math.max(0,Math.min(l-1.001,h/2)),d=Math.floor(f);return c[d]+(c[d+1]-c[d])*(f-d)}},n=e(s.riverN,1,(r,o)=>r<74&&r>10?4.6:o),i=e(s.riverS,-1,(r,o)=>r<205?ae(r)-.6:r<285?Math.max(o,9.6):o);return{north:n,south:i}}function Ya(s){return(t,e)=>{if(t<-120||t>700)return!1;let n=s.riverN.project(t,e),i=s.riverS.project(t,e);return n.lat<1.2&&i.lat>-1.2&&n.dist<120&&i.dist<120}}function ho(s,t,e){return Zt(512,512,(n,i,r)=>{let o=kt(t);n.fillStyle=s,n.fillRect(0,0,i,r);for(let a=0;a<9e3;a++){let l=o();n.fillStyle=l<.5?`rgba(0,0,0,${.04+o()*.06})`:`rgba(255,255,255,${.03+o()*.05})`,n.fillRect(o()*i,o()*r,1+o()*2.5,1+o()*2.5)}if(e){let a=r/8,l=i/5;for(let u=0;u<8;u++)for(let c=-1;c<6;c++){let h=u%2*l/2,f=o();n.fillStyle=`rgba(${f<.5?"30,28,25":"235,230,220"},${.05+o()*.08})`,n.fillRect(c*l+h+2,u*a+2,l-4,a-4),n.fillStyle="rgba(20,18,16,.45)",n.fillRect(c*l+h,u*a,l,2.5),n.fillRect(c*l+h,u*a,2.5,a)}}else{for(let a=0;a<r;a+=r/8)n.fillStyle="rgba(25,22,20,.25)",n.fillRect(0,a,i,2);for(let a=0;a<40;a++)n.fillStyle="rgba(30,28,26,.5)",n.beginPath(),n.arc(o()*i,Math.floor(o()*8)*r/8+r/16,2.5,0,7),n.fill()}Jt(n,i,r,{stains:3,streaks:3.5,cracks:1.5,moss:1.5,rust:.6,seed:t+5});for(let a=0;a<70;a++){let l=o()*i,u=r*(.2+o()*.9),c=n.createLinearGradient(0,0,0,u);c.addColorStop(0,`rgba(18,18,16,${.18+o()*.25})`),c.addColorStop(1,"rgba(18,18,16,0)"),n.fillStyle=c,n.fillRect(l,0,2+o()*7,u)}},{repeat:!0,rough:.92})}var If=null;function $a(){return If??(If=ho("#6c6a64",12,!0))}var Xa=new Map;function Lf(s,t=3){let e=s+":"+t,n=Xa.get(e);if(n)return n;let i={r:(s>>16&255)/255,g:(s>>8&255)/255,b:(s&255)/255};return n=Zt(256,256,(r,o,a)=>{let l=kt(t);r.clearRect(0,0,o,a);let u=(c,h=0)=>`rgb(${Math.min(255,i.r*255*c+h*10)|0},${Math.min(255,i.g*255*c+h*6)|0},${Math.min(255,i.b*255*c)|0})`;r.strokeStyle="rgba(70,60,40,.9)",r.lineWidth=1.4;for(let c=0;c<10;c++){r.beginPath();let h=l()*o,f=l()*a;r.moveTo(h,f);for(let d=0;d<5;d++)h+=(l()-.5)*60,f+=(l()-.5)*60,r.lineTo(h,f);r.stroke()}for(let c=0;c<46;c++){let h=22+l()*(o-44),f=22+l()*(a-44),d=10+l()*15,p=l()*6.283,m=.55+l()*.75,g=l()<.15?1:0;r.save(),r.translate(h,f),r.rotate(p),r.scale(1,.55+l()*.45),r.fillStyle=u(m,g),r.beginPath(),r.moveTo(0,d*.9),r.bezierCurveTo(-d*1.1,d*.3,-d*1,-d*.6,-d*.35,-d*.55),r.bezierCurveTo(-d*.2,-d*1.05,d*.2,-d*1.05,d*.35,-d*.55),r.bezierCurveTo(d*1,-d*.6,d*1.1,d*.3,0,d*.9),r.fill(),r.strokeStyle=`rgba(255,255,220,${.12+l()*.12})`,r.lineWidth=1,r.beginPath(),r.moveTo(0,d*.8),r.lineTo(0,-d*.6),r.stroke(),r.restore()}},{rough:.8}),n.alphaTest=.5,n.side=he,n.userData.organic=!0,n.userData.gain=2.4,n.map.generateMipmaps=!1,n.map.minFilter=Dn,Xa.set(e,n),n}var co=new Oe(1,1);function Pr(s,t,e,n,i){let r=kt(i.seed),o=i.avoid??(()=>!1),a=i.density??2.6,l=i.scale??1,u=new Et,c=new Qt,h=new Ne,f=new D,d=new D;for(let p=e;p<n;p+=.45){let m=t(p,0),g=m.h,v=Math.max(1,Math.round(g*a/2.2));for(let y=0;y<v;y++){let S=Math.min(1.08,(y+r())/v*1.08),_=S*g,x=On(p*.07+i.seed,_*.12)*.75+On(p*.3,_*.3)*.25,M=i.cover-(S<.15?(.15-S)*2.5:0);if(x>M)continue;let b=.12+1*Math.pow(Math.max(0,(M-x)/Math.max(.05,M)),.7)*(.6+.8*On(p*.15+3,_*.2+9)),T=t(p+(r()-.5)*.4,S),A=b>.55?3:b>.3?2:1;for(let w=0;w<A;w++){let E=b*(w+.4+r()*.6)/A,R=(.55+r()*.65)*l*(w===A-1?1.15:.9);f.copy(T.p).addScaledVector(T.n,E),f.y+=(r()-.5)*.3;let I=Math.atan2(T.n.x,T.n.z)+(r()-.5)*1.4;h.set(-(.2+r()*.9),I,(r()-.5)*3,"YXZ"),c.setFromEuler(h),d.set(R,R,R),u.compose(f,c,d);let P=co.clone().applyMatrix4(u),N=new D().copy(T.n).multiplyScalar(.8).add(new D(r()-.5,.55+r()*.3,r()-.5).multiplyScalar(.6)).normalize(),C=P.attributes.normal;for(let L=0;L<C.count;L++)C.setXYZ(L,N.x,N.y,N.z);P.userData.keepUV=!0;let U=w<A-1?0:r()<.12?3:S>.6||r()<.45?2:1;o(f)||s[U].push(P)}if(i.curtains&&y===v-1&&On(p*.045+i.seed*3,1.7)>1-i.curtains){let w=Math.min(g*.7,2.5+On(p*.13,4.1)*6);for(let E=0;E<w;E+=.32){let R=t(p+(r()-.5)*.8,1-E/g),I=.25+.75*Math.sin(Math.PI*Math.min(1,E/w))*(.6+.6*On(p*.3,E*.2));for(let P=0;P<3;P++){f.copy(R.p).addScaledVector(R.n,I*(.5+r()*.7)),f.y+=(r()-.5)*.25,h.set(-(.1+r()*.6),Math.atan2(R.n.x,R.n.z)+(r()-.5)*1.6,(r()-.5)*3,"YXZ"),c.setFromEuler(h),d.setScalar((.6+r()*.5)*l),u.compose(f,c,d);let N=co.clone().applyMatrix4(u);N.userData.keepUV=!0;let C=new D(R.n.x,.5+r()*.4,R.n.z).normalize(),U=N.attributes.normal;for(let L=0;L<U.count;L++)U.setXYZ(L,C.x,C.y,C.z);o(f)||s[r()<.25?3:r()<.8?2:1].push(N)}}}if(i.drape&&S>.92&&r()<i.drape)for(let w=0;w<3;w++){let E=t(p+(r()-.5)*.6,1-w*.07-r()*.05);f.copy(E.p).addScaledVector(E.n,.25+r()*.2),h.set(-.1,Math.atan2(E.n.x,E.n.z)+(r()-.5),(r()-.5)*2,"YXZ"),c.setFromEuler(h),d.setScalar(.6+r()*.4),u.compose(f,c,d);let R=co.clone().applyMatrix4(u);R.userData.keepUV=!0;let I=R.attributes.normal;for(let P=0;P<I.count;P++)I.setXYZ(P,E.n.x,.3,E.n.z);o(f)||s[1].push(R)}}}}function Ee(s,t,e,n=1500){for(let i=0;i<e.length;i+=n){let r=sn(e.slice(i,i+n).map(o=>o.index?o.toNonIndexed():o),!1);if(r){let o=new St(r,t);o.castShadow=!0,o.receiveShadow=!0,s.add(o)}}}function mi(s,t,e,n,i,r,o,a,l){let u=[],c=[],h=[],d=Math.ceil((i-n)/1.5);for(let x=0;x<=d;x++){let M=n+(i-n)*x/d,b=s.at(M),T=s.dir(M,2),A=T.dz*t,w=-T.dx*t,E=e(M);for(let R=0;R<=7;R++){let I=l?Math.max(Ft-1.5,l[0]):Ft-1.5,P=l?Math.min(E,l[1]):E,N=I+(P-I)*R/7,C=(N-(Ft-1.5))/(E-(Ft-1.5)),U=r*Math.pow(Math.max(0,C),1.3);u.push(b.x+A*U,N,b.z+w*U),c.push(M/4,N/4)}}let p=8;for(let x=0;x<d;x++)for(let M=0;M<7;M++){let b=x*p+M,T=b+1,A=b+p,w=A+1;t>0?h.push(b,A,T,T,A,w):h.push(b,T,A,T,w,A)}let m=new yt;m.setAttribute("position",new tt(u,3)),m.setAttribute("uv",new tt(c,2)),m.setIndex(h),m.computeVertexNormals();let g=new zt;if(g.add(new St(m,o)),l&&l[1]<99)return g;let v=[],y=[],S=[];for(let x=0;x<=d;x++){let M=n+(i-n)*x/d,b=s.at(M),T=s.dir(M,2),A=T.dz*t,w=-T.dx*t,E=e(M);for(let R of[r-.05,r+.45,r+3])v.push(b.x+A*R,E+(R<r+.4?.05:0),b.z+w*R),y.push(M/2,R/2)}for(let x=0;x<d;x++)for(let M=0;M<2;M++){let b=x*3+M,T=b+1,A=b+3,w=A+1;t>0?S.push(b,A,T,T,A,w):S.push(b,T,A,T,w,A)}let _=new yt;return _.setAttribute("position",new tt(v,3)),_.setAttribute("uv",new tt(y,2)),_.setIndex(S),_.computeVertexNormals(),g.add(new St(_,a)),g}function uo(s,t,e,n){return(i,r)=>{let o=s.at(i),a=s.dir(i,2),l=a.dz*t,u=-a.dx*t,c=e(i),h=Ft-.2,f=h+(c-h)*Math.min(1,r),d=n*Math.pow(Math.min(1,(f-(Ft-1.5))/(c-(Ft-1.5))),1.3);return{p:new D(o.x+l*d,f,o.z+u*d),n:new D(-l,0,-u),h:c-h}}}var Nf=()=>{let s=new qt({color:2304539,roughness:.04,metalness:0});return s.userData.water=!0,s.name="water",s};function Df(s){let t=s.riverN,e=s.riverS,n=[],i=[],r=[],o=Math.ceil(t.len/2);for(let u=0;u<=o;u++){let c=t.at(t.len*u/o),h=e.project(c.x,c.z),f=e.at(h.s);for(let[d,p]of[[c,0],[f,1]]){let m=(c.x+f.x)/2,g=(c.z+f.z)/2,v=d.x-m,y=d.z-g,S=Math.hypot(v,y)||1;n.push(d.x+v/S*.6,Ft,d.z+y/S*.6),i.push(d.x/8,d.z/8)}}for(let u=0;u<o;u++){let c=u*2,h=c+1,f=c+2,d=c+3;r.push(c,h,f,h,d,f)}let a=new yt;return a.setAttribute("position",new tt(n,3)),a.setAttribute("uv",new tt(i,2)),a.setIndex(r),a.computeVertexNormals(),a.attributes.normal.getY(0)<0&&(a.setIndex(r.map((u,c)=>r[c-c%3+[0,2,1][c%3]])),a.computeVertexNormals()),a}function Za(s,t){let e=new zt;e.add(new St(Df(s),Nf()));let n=ho("#8d8a82",11,!0),i=ho("#7f7c75",23,!1),r=ne("#8f8b83",!1),o=s.riverN.project(-110,-45).s,a=s.riverN.project(680,300).s,l=s.riverS.project(-110,-30).s,u=s.riverS.project(680,320).s;e.add(mi(s.riverN,1,t.north,o,a,.9,n,r));{let m=Ir(s);e.add(mi(s.riverS,-1,t.south,l,m.h0,1.6,i,r)),e.add(mi(s.riverS,-1,t.south,m.h1,u,1.6,i,r)),e.add(mi(s.riverS,-1,t.south,m.h0,m.h1,1.6,i,r,[Ft-1.5,lt-.75])),e.add(mi(s.riverS,-1,t.south,m.h0,m.h1,1.6,i,r,[lt+Se,999]))}{let m=uo(s.riverS,-1,t.south,1.6),g=[];for(let v=s.riverS.project(-30,0).s;v<s.riverS.project(215,100).s;v+=5.5){let y=m(v,0),S=m(v,.86),_=y.p.clone().add(S.p).multiplyScalar(.5).addScaledVector(y.n,.12),x=y.p.distanceTo(S.p),M=new Tt(1.1,x,.45),b=S.p.clone().sub(y.p).normalize(),T=new Qt().setFromRotationMatrix(new Et().makeBasis(new D().crossVectors(b,y.n).normalize(),b,y.n));M.applyQuaternion(T),M.translate(_.x,_.y,_.z);let A=M.attributes.position,w=M.attributes.uv;for(let E=0;E<A.count;E++)w.setXY(E,(A.getX(E)+A.getZ(E))/4,A.getY(E)/4);g.push(M.toNonIndexed())}Ee(e,i,g)}let c=[6976552,9348150,12373064,13678674],h=[[],[],[],[]],f=uo(s.riverS,-1,t.south,1.6),d=uo(s.riverN,1,t.north,.9),p=Pf(s);return Pr(h,f,s.riverS.project(-40,0).s,s.riverS.project(300,170).s,{cover:.76,seed:5,drape:.6,density:2.6,curtains:.45,avoid:p}),Pr(h,f,s.riverS.project(300,170).s,s.riverS.project(560,320).s,{cover:.42,seed:6,density:1.6,avoid:p}),Pr(h,d,s.riverN.project(-30,-25).s,s.riverN.project(80,15).s,{cover:.55,seed:7,drape:.3,avoid:p}),Pr(h,d,s.riverN.project(80,15).s,s.riverN.project(560,290).s,{cover:.38,seed:8,density:1.8,avoid:p}),console.log("ivy cards",h.map(m=>m.length).join(" ")),h.forEach((m,g)=>Ee(e,Lf(c[g],3+g),m)),e.traverse(m=>{m instanceof St&&(m.receiveShadow=!0,m.castShadow=!0)}),e}var Pt=(s,t)=>{let e=0,n=s.len;for(let i=0;i<40;i++){let r=(e+n)/2;s.at(r).x<t?e=r:n=r}return(e+n)/2},X=(s,t,e)=>{e.attributes.uv||e.setAttribute("uv",new tt(new Float32Array(e.attributes.position.count*2),2));let n=s.get(t);n||(n=[],s.set(t,n)),n.push(e)},Ct=(s,t,e,n,i,r,o=0,a=0,l=0)=>{let u=new Tt(s,t,e);return u.rotateZ(l),u.rotateX(a),u.rotateY(o),u.translate(n,i,r),u},ce=(s,t,e,n=4)=>{let i=new D().subVectors(t,s),r=new Ht(e,e,i.length(),n,1,!0);return r.applyQuaternion(new Qt().setFromUnitVectors(new D(0,1,0),i.clone().normalize())),r.translate((s.x+t.x)/2,(s.y+t.y)/2,(s.z+t.z)/2),r},ue=(s,t)=>Math.atan2(s,t),Uf=()=>({ballast:ot(13811366,{map:"ballast_light",rough:.95}),ballastDark:ot(4866619,{map:"ballast",rough:.95}),sleeper:ne("#6d6760",!1),rail:ot(6109736,{rough:.8,metal:.3}),head:ot(12105392,{rough:.25,metal:.9}),steel:La("#7c8480"),galv:ot(13948626,{rough:.45,metal:.25}),wire:ot(2762274,{rough:.5,metal:.6}),copper:ot(5982776,{rough:.45,metal:.7}),insul:ot(7031354,{rough:.4}),fence:ot(7106668,{rough:.6,metal:.4}),conc:ne("#a19d95"),concDark:ne("#7c7871",!1),girder:(()=>{let s=Zt(256,256,(t,e,n)=>{t.fillStyle="#f3f2ee",t.fillRect(0,0,e,n);let i=t.createLinearGradient(0,0,0,n);i.addColorStop(0,"rgba(255,255,255,.05)"),i.addColorStop(1,"rgba(90,86,80,.06)"),t.fillStyle=i,t.fillRect(0,0,e,n),Jt(t,e,n,{stains:.06,streaks:.08,rust:0,seed:71}),t.fillStyle="rgba(60,55,50,.16)",t.fillRect(0,0,1.5,n),t.fillStyle="rgba(255,255,255,.25)",t.fillRect(2,0,1,n)},{repeat:!0,rough:.3});return s.userData.weather=.08,s.userData.gain=1.7,s})(),green:Zt(128,128,(s,t,e)=>{s.fillStyle="#3e7a55",s.fillRect(0,0,t,e),Jt(s,t,e,{stains:1,rust:.8,streaks:.8,seed:13})},{repeat:!0,rough:.6,metal:.2}),blue:Zt(128,128,(s,t,e)=>{s.fillStyle="#4f6b80",s.fillRect(0,0,t,e),Jt(s,t,e,{stains:1,rust:1.2,streaks:1,seed:19})},{repeat:!0,rough:.65,metal:.2}),brick:Zt(256,256,(s,t,e)=>{let n=kt(33);s.fillStyle="#5b3a2e",s.fillRect(0,0,t,e);for(let i=0;i<16;i++)for(let r=-1;r<9;r++){let o=n();s.fillStyle=`rgb(${120+o*50|0},${62+o*30|0},${48+o*20|0})`,s.fillRect(r*32+i%2*16+1,i*16+1,30,14)}Jt(s,t,e,{stains:2.5,streaks:2,seed:35})},{repeat:!0,rough:.9}),asphalt:Tr("#bcae98"),paving:(()=>{let s=Zt(512,512,(t,e,n)=>{let i=kt(57);t.fillStyle="#c2c0ba",t.fillRect(0,0,e,n);for(let r=0;r<16;r++)for(let o=0;o<16;o++){let a=i();t.fillStyle=`rgba(${a<.5?"255,255,255":"70,66,60"},${.02+i()*.05})`,t.fillRect(r*32,o*32,32,32)}for(let r=0;r<4e3;r++)t.fillStyle=`rgba(${i()<.5?"255,255,255":"40,38,34"},${i()*.08})`,t.fillRect(i()*e,i()*n,1.5,1.5);Jt(t,e,n,{stains:.5,gum:.35,seed:58});for(let r=0;r<=16;r++)t.fillStyle="rgba(70,68,64,.35)",t.fillRect(r*32-.75,0,1.5,n),t.fillRect(0,r*32-.75,e,1.5)},{repeat:!0,rough:.85});return s.userData.weather=.25,s})(),platSide:ne("#8d8981"),white:ot(15000284,{rough:.8}),yellow:ot(14463532,{rough:.75}),canopyRoof:ot(5198162,{rough:.6,metal:.3}),canopyUnder:ot(14276300,{rough:.8}),column:ot(14207370,{rough:.6,metal:.1}),lamp:(()=>{let s=ot(16776175,{emissive:16774364,glow:1.6,rough:.5});return s.userData.clean=!0,s})(),red:ot(10107692,{rough:.7}),dark:ot(789774,{rough:.95})});function Lr(s,t,e,n,i,r,o={}){let a=(o.gauge??1.067)/2+0,l=o.gauge&&o.gauge>1.3?2.4:2;o.ballast!==!1&&X(s,t.ballast,vt(e,[[2.2,-.85],[1.45,-.33],[-1.45,-.33],[-2.2,-.85]],r,{s0:n,s1:i,step:3,tile:3}));let u=o.detail!==!1;if(o.sleepers!==!1&&u)for(let c of ve(e,.62,n+.3,i)){let h=Ct(l,.16,.24,c.x,r(c.s)-.24,c.z,ue(c.dx,c.dz)+Math.PI/2);X(s,t.sleeper,h)}for(let c of[a,-a])X(s,t.rail,vt(e,[[.07,-.17],[.07,-.15],[.012,-.13],[.012,-.04],[-.012,-.04],[-.012,-.13],[-.07,-.15],[-.07,-.17]].map(([h,f])=>[h+c,f]),r,{s0:n,s1:i,step:4,tile:4})),X(s,t.head,vt(e,[[.034,-.04],[.034,0],[-.034,0],[-.034,-.04]].map(([h,f])=>[h+c,f]),r,{s0:n,s1:i,step:4,tile:4,closed:!1}));if(o.third&&(X(s,t.steel,vt(e,[[.05,-.02],[.05,.12],[-.05,.12],[-.05,-.02]].map(([c,h])=>[c+o.third,h]),r,{s0:n,s1:i,step:4})),X(s,t.sleeper,vt(e,[[.16,.2],[.16,.24],[-.14,.24],[-.14,.2]].map(([c,h])=>[c+o.third,h]),r,{s0:n,s1:i,step:4,closed:!0})),u))for(let c of ve(e,5,n+1,i))X(s,t.steel,Ct(.08,.4,.12,c.x+c.dz*o.third,r(c.s)+.02,c.z-c.dx*o.third,ue(c.dx,c.dz)))}function fo(s,t,e,n,i,r,o,a,l){let u=kt(41),c=ve(a,o,n,i),h=[];for(let f of c){let d=f.dz,p=-f.dx,m=e.map(x=>{let M=x.project(f.x,f.z);return M.dist<12?(x.at(M.s).x-f.x)*d+(x.at(M.s).z-f.z)*p:NaN}).filter(x=>x===x);if(!m.length)continue;let g=Math.min(...m)-3.1,v=Math.max(...m)+3.1,y=r(f.x)-.4,S=7,_=(x,M)=>new D(f.x+d*x,y+M,f.z+p*x);for(let x of[g,v]){X(s,t.galv,Ct(.32,S,.22,f.x+d*x,y+S/2,f.z+p*x,ue(f.dx,f.dz))),X(s,t.concDark,Ct(.7,.5,.7,f.x+d*x,y+.1,f.z+p*x,ue(f.dx,f.dz)));for(let M=.6;M<S-.4;M+=.55)X(s,t.galv,ce(_(x-.14,M),_(x+.14,M+.5),.018))}for(let x of[S-.15,S-.85])X(s,t.galv,ce(_(g,x),_(v,x),.05,5));for(let x=g;x<v-.6;x+=.7)X(s,t.galv,ce(_(x,S-.85),_(x+.7,S-.15),.02));h.push(m.map(x=>({x:f.x+d*x,z:f.z+p*x})));for(let x of m)X(s,t.galv,ce(_(x+.2,S-.85),_(x+.2,5.95),.03)),X(s,t.insul,ce(_(x+.2,6.2),_(x+.2,5.85),.05,6)),X(s,t.galv,ce(_(x+.2,5.85),_(x,5.25),.022))}for(let f of e){let d=f.project(a.at(n).x,a.at(n).z).s,p=f.project(a.at(i).x,a.at(i).z).s,m=2.5,g=null,v=null;for(let y=d;y<=p;y+=m){let S=f.at(y),_=r(S.x),x=(y-d)%o/o,M=4*x*(1-x)*.55,b=Math.sin((y-d)/o*Math.PI)*.2,T=f.dir(y),A=T.dz,w=-T.dx,E=new D(S.x+A*b*.3,_+6.35-M,S.z+w*b*.3),R=new D(S.x+A*b,_+5.1,S.z+w*b);g&&(X(s,t.wire,ce(g,E,.014,3)),X(s,t.copper,ce(v,R,.012,3))),Math.round(y/m)%2===0&&X(s,t.wire,ce(E,R,.005,3)),g=E,v=R}}}function Ff(s,t,e,n){for(let i of e.platforms){let r=i.slice(0,-1),o=new xe(r.map(C=>new it(C[0],-C[1]))),a=new Ae(o,{depth:te-(ae(0)-1.2),bevelEnabled:!1});a.rotateX(-Math.PI/2),a.translate(0,ae(0)-1.2,0);let l=a.attributes.position,u=a.attributes.uv,c=a.attributes.normal;for(let C=0;C<l.count;C++)Math.abs(c.getY(C))>.5?u.setXY(C,l.getX(C)/5,l.getZ(C)/5):u.setXY(C,(l.getX(C)+l.getZ(C))/3,l.getY(C)/3);let h=a.clone(),f=a.clone(),d=(C,U)=>{let L=C.toNonIndexed(),F=L.attributes.position,q=L.attributes.normal,Z=L.attributes.uv,j=[],V=[],dt=[];for(let Ot=0;Ot<F.count;Ot+=3)if(q.getY(Ot)>.5===U)for(let Gt=0;Gt<3;Gt++)j.push(F.getX(Ot+Gt),F.getY(Ot+Gt),F.getZ(Ot+Gt)),V.push(q.getX(Ot+Gt),q.getY(Ot+Gt),q.getZ(Ot+Gt)),dt.push(Z.getX(Ot+Gt),Z.getY(Ot+Gt));let mt=new yt;return mt.setAttribute("position",new tt(j,3)),mt.setAttribute("normal",new tt(V,3)),mt.setAttribute("uv",new tt(dt,2)),mt};n.add(new St(d(h,!0),t.paving)),n.add(new St(d(f,!1),t.platSide));let p=0,m=1,g=0;for(let C=0;C<r.length;C++){let U=r[C],L=r[(C+1)%r.length],F=Math.hypot(L[0]-U[0],L[1]-U[1]);F>p&&(p=F,m=(L[0]-U[0])/F,g=(L[1]-U[1])/F)}let v=0,y=0;for(let C of r)v+=C[0],y+=C[1];v/=r.length,y/=r.length;let S=1e9,_=-1e9,x=1e9,M=-1e9;for(let C of r){let U=(C[0]-v)*m+(C[1]-y)*g,L=-(C[0]-v)*g+(C[1]-y)*m;S=Math.min(S,U),_=Math.max(_,U),x=Math.min(x,L),M=Math.max(M,L)}let b=ue(m,g),T=(C,U)=>({x:v+m*C-g*U,z:y+g*C+m*U}),A=_-S,w=M-x;for(let C of[x,M]){let U=T((S+_)/2,C-Math.sign(C)*.15),L=T((S+_)/2,C-Math.sign(C)*.9);X(s,t.white,Ct(.18,.02,A-1,U.x,te+.01,U.z,b)),X(s,t.yellow,Ct(.3,.02,A-1,L.x,te+.012,L.z,b))}let E=S+3,R=_-3;for(let C=E;C<=R;C+=9){let U=T(C,(x+M)/2);if(X(s,t.column,Ct(.3,3.4,.3,U.x,te+1.7,U.z,b)),X(s,t.red,Ct(.34,.5,.34,U.x,te+.25,U.z,b)),X(s,t.steel,Ct(w-.6,.25,.2,U.x,te+3.35,U.z,b)),Math.round(C/9)%3===0){let L=T(C+3,(x+M)/2);X(s,t.red,Ct(.5,.45,1.8,L.x,te+.23,L.z,b))}}let I=T((E+R)/2,(x+M)/2),P=R-E+3,N=Da("#3e4142",10,{roof:!0});for(let C of[-1,1]){let U=(w-.1)/2,L=new Tt(U,.1,P);L.translate(C*U/2,0,0),L.rotateZ(C*.07),L.translate(0,te+3.62,0),Ua(L,2),L.rotateY(b),L.translate(I.x,0,I.z),X(s,N,L);let F=T((E+R)/2,(x+M)/2+C*(w-.1)/2);X(s,t.steel,Ct(.1,.38,P,F.x,te+3.7,F.z,b))}X(s,t.canopyUnder,Ct(w-.4,.04,P-.2,I.x,te+3.46,I.z,b));for(let C=E;C<=R;C+=4.5)for(let U of[-w*.22,w*.22]){let L=T(C,(x+M)/2+U);X(s,t.lamp,Ct(.12,.05,1.2,L.x,te+3.42,L.z,b))}for(let C=E+5;C<=R;C+=18){let U=T(C,(x+M)/2);X(s,t.white,Ct(.08,.45,1.8,U.x,te+2.95,U.z,b)),X(s,t.dark,Ct(.09,.1,1.8,U.x,te+3.1,U.z,b))}for(let C=E;C<=R;C+=27){let U=T(C,(x+M)/2);X(s,t.yellow,Ct(.42,1.1,.06,U.x,te+1.9,U.z,b))}}}function Of(s,t,e,n){let i=e.maruA,r=e.maruB,o=Pt(i,zn)-12,a=Pt(i,kn)+24,l=Pt(r,zn)-12,u=Pt(r,kn+4)+22,c=new be(i.pts.map((m,g)=>{let v=r.at(r.project(m[0],m[1]).s);return[(m[0]+v.x)/2,(m[1]+v.z)/2]})).smooth(1.5,3),h=(m,g)=>{let v=e.riverN.project(m,g),y=e.riverS.project(m,g);return v.lat<.5&&y.lat>-.5},f=()=>lt;for(let[m,g,v]of[[i,o,a],[r,l,u]])Lr(s,t,m,g,v,f,{third:-1.45,gauge:1.435});{let m=c.project(i.at(o).x,i.at(o).z).s,g=c.project(i.at(a).x,i.at(a).z).s;X(s,t.ballast,vt(c,[[3.2,-.44],[-3.2,-.44]],()=>lt,{s0:Math.min(m,g),s1:Math.max(m,g),step:2,tile:3}))}{let m=e.riverN,g=m.project(12,-30).s,v=m.project(76,0).s,y=Math.min(g,v),S=Math.max(g,v),_=[],x=[],M=[],b=U=>{let L=m.at(U),F=L.dz,q=-L.dx,Z=Math.min(i.project(L.x,L.z).dist,r.project(L.x,L.z).dist),j=Math.max(1.2,Math.min(13,Z-2.2));return[{x:L.x+F*(j+.8),z:L.z+q*(j+.8),y:lt-.42},{x:L.x+F*j,z:L.z+q*j,y:lt-.42},{x:L.x-F*.05,z:L.z-q*.05,y:4.64}]},T=b(y),A=y;M.push(T[1]);for(let U=y+1.5;U<=S+1e-6;U+=1.5){let L=b(U);for(let F=0;F<2;F++){let q=T[F],Z=T[F+1],j=L[F],V=L[F+1],dt=Math.hypot(Z.x-q.x,Z.y-q.y,Z.z-q.z)/3,mt=F?.27:0;_.push(q.x,q.y,q.z,j.x,j.y,j.z,Z.x,Z.y,Z.z,Z.x,Z.y,Z.z,j.x,j.y,j.z,V.x,V.y,V.z),x.push(A/3,mt,U/3,mt,A/3,mt+dt,A/3,mt+dt,U/3,mt,U/3,mt+dt)}M.push(L[1]),T=L,A=U}let w=new yt;if(w.setAttribute("position",new tt(_,3)),w.setAttribute("uv",new tt(x,2)),w.computeVertexNormals(),w.attributes.normal.getY(0)<0){let U=w.attributes.position;for(let L=0;L<U.count;L+=3){for(let q of[0,1,2]){let Z=U.getComponent(L+1,q);U.setComponent(L+1,q,U.getComponent(L+2,q)),U.setComponent(L+2,q,Z)}let F=w.attributes.uv;for(let q of[0,1]){let Z=F.getComponent(L+1,q);F.setComponent(L+1,q,F.getComponent(L+2,q)),F.setComponent(L+2,q,Z)}}w.computeVertexNormals()}X(s,$a(),w);let E=ot(13159110,{rough:.5,metal:.3}),R=Zt(64,64,(U,L,F)=>{U.clearRect(0,0,L,F),U.strokeStyle="rgba(150,154,150,1)",U.lineWidth=2.2;for(let q=-L;q<L*2;q+=11)U.beginPath(),U.moveTo(q,0),U.lineTo(q+F,F),U.stroke(),U.beginPath(),U.moveTo(q,F),U.lineTo(q+F,0),U.stroke()},{repeat:!0});R.transparent=!0,R.alphaTest=.3,R.side=he;let I=[],P=[],N=0;for(let U=0;U+1<M.length;U++){let L=M[U],F=M[U+1],q=Math.hypot(F.x-L.x,F.z-L.z),Z=ue(F.x-L.x,F.z-L.z);for(let mt of[1.6,.12])X(s,E,Ct(.05,.05,q+.02,(L.x+F.x)/2,L.y+mt,(L.z+F.z)/2,Z));X(s,E,Ct(.07,1.62,.07,L.x,L.y+.81,L.z));let j=L.y+.15,V=L.y+1.58,dt=N+q/.45;I.push(L.x,j,L.z,F.x,j,F.z,L.x,V,L.z,L.x,V,L.z,F.x,j,F.z,F.x,V,F.z),P.push(N,0,dt,0,N,3.2,N,3.2,dt,0,dt,3.2),N=dt}let C=new yt;C.setAttribute("position",new tt(I,3)),C.setAttribute("uv",new tt(P,2)),C.computeVertexNormals(),X(s,R,C)}let d=-1,p=-1;for(let m=0;m<c.len;m+=.5){let g=c.at(m);h(g.x,g.z)&&(d<0&&(d=m),p=m)}d-=2.5,p+=2.5;{let S=[[4.4,.12]];for(let _=0;_<=5;_++){let x=_/5*Math.PI/2;S.push([4.4-.4+.4*Math.cos(x),-1.85+.4-.4*Math.sin(x)])}for(let _=0;_<=5;_++){let x=Math.PI/2+_/5*Math.PI/2;S.push([-(4.4-.4)+.4*Math.cos(x),-1.85+.4-.4*Math.sin(x)])}S.push([-4.4,.12]),X(s,t.girder,vt(c,[...S].reverse(),()=>lt,{s0:d+.3,s1:p-.3,step:1,tile:3})),X(s,t.concDark,vt(c,[[4.3,-.42],[4.3,-.6],[-4.3,-.6],[-4.3,-.42],[4.3,-.42]].reverse(),()=>lt,{s0:d-.9,s1:p+.9,step:2,tile:3}));for(let _ of[d,p]){let x=c.at(_),M=c.dir(_),b=1,T=4.4,A=1,w=new xe;w.moveTo(-T+b,-A),w.lineTo(T-b,-A),w.absarc(T-b,-A+b,b,-Math.PI/2,0,!1),w.lineTo(T,A-b),w.absarc(T-b,A-b,b,0,Math.PI/2,!1),w.lineTo(-T+b,A),w.absarc(-T+b,A-b,b,Math.PI/2,Math.PI,!1),w.lineTo(-T,-A+b),w.absarc(-T+b,-A+b,b,Math.PI,Math.PI*1.5,!1);let E=new Ae(w,{depth:-.5- -1.85,bevelEnabled:!0,bevelSize:.12,bevelThickness:.12,bevelSegments:3,curveSegments:10});E.rotateX(-Math.PI/2),E.translate(0,lt+-1.85,0),E.rotateY(ue(M.dx,M.dz)),E.translate(x.x,0,x.z);let R=E.attributes.uv;for(let I=0;I<R.count;I++)R.setXY(I,R.getX(I)/3,R.getY(I)/3);X(s,t.girder,E.toNonIndexed())}for(let _ of[d+.4,p-.4]){let x=c.at(_),M=c.dir(_),b=lt+-1.85-.12;X(s,t.concDark,Ct(9,b-Ft+1.5,1.8,x.x,(b+Ft-1.5)/2,x.z,ue(M.dx,M.dz)+Math.PI/2))}}for(let m of[4.5,-4.5]){let g=c.offset(m,1),v=d-14,y=g.project(c.at(v).x,c.at(v).z).s,S=g.project(c.at(p).x,c.at(p).z).s;for(let x of[1.05,.55])X(s,t.fence,vt(g,[[.025,x-.025],[.025,x+.025],[-.025,x+.025],[-.025,x-.025]],f,{s0:y,s1:S,step:3,closed:!0}));for(let x of ve(g,2,y,S))X(s,t.fence,Ct(.05,1.1,.05,x.x,lt+.55-.4,x.z));let _=g.project(c.at(d+.3).x,c.at(d+.3).z).s;X(s,t.concDark,vt(g,[[.25,-.4],[.25,0],[-.25,0],[-.25,-.4]],()=>lt-.35,{s0:y,s1:Math.min(S,_),step:3})),X(s,t.girder,vt(g,[[.16,-.1],[.16,.05],[-.16,.05],[-.16,-.1]],()=>lt+.12,{s0:Math.min(S,_),s1:S,step:2}))}{let m=Ir(e),g=e.riverS,v=ne("#8a867e"),y=Se,S=(b,T)=>g.project(b,T).lat<pn+.35,_=(b,T,A,w,E=pn+.4,R=pn-3)=>{let I=g.at((b+T)/2),P=g.dir((b+T)/2),N=P.dz,C=-P.dx,U=(E+R)/2;X(s,v,Ct(Math.abs(E-R),w-A,T-b,I.x+N*U,(A+w)/2,I.z+C*U,ue(P.dx,P.dz)))},x=ae(g.at(m.h0).x)-.6;_(m.h0-1.2,m.h0,lt-.9,lt+y),_(m.h1,m.h1+1.2,lt-.9,lt+y),_(m.p0-.1,m.p1+.1,lt-.9,lt+y,pn+.2,pn-2.5),_(m.h0-1.2,m.h1+1.2,lt+y,Math.max(x,lt+y+.6)+.5);let M=26;for(let b of[i,r]){for(let E of[-Me,Me]){let R=m.cross(b,E)-.2;for(let I of[[[E,lt-.7],[E,lt+y]],[[E,lt+y],[E,lt-.7]]])X(s,t.dark,vt(b,I,()=>0,{s0:R,s1:R+M,step:1}))}let T=m.cross(b,0);for(let[E,R]of[[lt+y,!1],[lt-.47,!0]]){let I=[],P=T-6;for(let C=P;C<T+M;C+=.5)for(let U=-Me;U<Me-.001;U+=Me/6){let L=(j,V)=>{let dt=b.at(j);return[dt.x+dt.dz*V,dt.z-dt.dx*V]},F=[L(C,U),L(C+.5,U),L(C+.5,U+Me/6),L(C,U+Me/6)];if(!F.every(([j,V])=>S(j,V)))continue;let q=F.map(([j,V])=>[j,E,V]),Z=R?[0,3,2,0,2,1]:[0,1,2,0,2,3];for(let j of Z)I.push(...q[j]);for(let j of[...Z].reverse())I.push(...q[j])}let N=new yt;N.setAttribute("position",new tt(I,3)),N.computeVertexNormals(),X(s,t.dark,N)}let A=b.at(T+M),w=b.dir(T+M);X(s,t.dark,Ct(2*Me,y+1,.3,A.x,lt-.7+(y+1)/2,A.z,ue(w.dx,w.dz)))}}{let m=e.sotobori,g=m.offset(-Kt,1),v=ne("#a29d94"),y=(I,P)=>e.sbY(I,P),S=(I,P)=>{let N=i.project(I,P),C=r.project(I,P);return Math.min(Math.abs(N.lat),Math.abs(C.lat))>2.6||N.dist>30},_=g.project(-8,-40).s,x=g.project(76,22).s,M=-1,b=-1;for(let I=_;I<x;I+=1){let P=g.at(I),N=g.dir(I),C=ue(N.dx,N.dz)+Math.PI/2;if(P.x<14)continue;let U=S(P.x,P.z);U||(M<0&&(M=I),b=I);let L=i.project(P.x,P.z),F=r.project(P.x,P.z);if(!(L.lat<12&&F.lat>-12&&L.dist<30))continue;let Z=U?lt-.6:lt+Se+.2,j=y(P.x,P.z);X(s,v,Ct(1.05,j+.2-Z,.7,P.x,(j+.2+Z)/2,P.z,C))}if(M>=0){let I=m.project(g.at(M).x,g.at(M).z).s-3,P=m.project(g.at(b).x,g.at(b).z).s+3;for(let N of[[[-Kt,lt+Se+.2],[Kt,lt+Se+.2]],[[Kt,lt+Se+.2],[-Kt,lt+Se+.2]]])X(s,t.dark,vt(m,N,()=>0,{s0:I,s1:P,step:1}));for(let N of[[[Kt,lt+Se+.3],[Kt,lt-.7]],[[Kt,lt-.7],[Kt,lt+Se+.3]]])X(s,t.dark,vt(m,N,()=>0,{s0:I,s1:P,step:1}))}for(let[I,P]of[[i,-4.9],[r,4.9]]){let N=-1,C=-1;for(let U=0;U<I.len;U+=.5){let L=I.at(U),F={x:L.x+L.dz*P,z:L.z-L.dx*P};if(F.x<-20||F.x>70)continue;let q=m.project(F.x,F.z);q.lat>-Kt-.5&&q.lat<Kt+.5&&q.dist<12&&(N<0&&(N=U),C=U)}if(N>=0){let U=[[[P,lt+Se+.3],[P,lt-.7]],[[P,lt-.7],[P,lt+Se+.3]]];P<0&&U.reverse(),X(s,t.dark,vt(I,U[0],()=>0,{s0:N,s1:C+1,step:1})),X(s,v,vt(I,U[1],()=>0,{s0:N,s1:C+1,step:1,tile:3}))}}let T=ot(14869212,{rough:.5,metal:.3}),A=m.offset(-Kt+.25,1),w=A.project(-8,-40).s,E=A.project(76,22).s,R=I=>{let P=A.at(I);return P.x>-15&&P.x<85?y(P.x,P.z):n(P.x,P.z)};X(s,v,vt(A,[[.15,0],[.15,.45],[-.15,.45],[-.15,0],[.15,0]],R,{s0:w,s1:E,step:1.5,tile:3}));for(let I of[1.15,.8])X(s,T,vt(A,[[.035,I-.035],[.035,I+.035],[-.035,I+.035],[-.035,I-.035]],R,{s0:w,s1:E,step:1.5,closed:!0}));for(let I of ve(A,2,w,E))X(s,T,Ct(.07,.75,.07,I.x,R(I.s)+.45+.37,I.z))}}function Bf(s,t,e){let n=e.sobuA,i=e.sobuB,r=new be(n.pts.map(u=>{let c=i.at(i.project(u[0],u[1]).s);return[(u[0]+c.x)/2,(u[1]+c.z)/2]})).smooth(2,3),o=u=>Bn(r.at(u).x),a=Pt(r,196),l=Pt(r,640);X(s,t.blue,vt(r,[[4.4,-.6],[4.4,-2.6],[-4.4,-2.6],[-4.4,-.6],[4.4,-.6]].reverse(),o,{s0:a,s1:Pt(r,262),step:2,tile:3})),X(s,t.concDark,vt(r,[[4.4,-.6],[4.4,-1.9],[-4.4,-1.9],[-4.4,-.6],[4.4,-.6]].reverse(),o,{s0:Pt(r,262),s1:l,step:3,tile:3}));for(let u of[4.5,-4.5])X(s,t.concDark,vt(r.offset(u,2),[[.15,-.6],[.15,.9],[-.15,.9],[-.15,-.6],[.15,-.6]].reverse(),o,{s0:a,s1:l,step:3,tile:3}));for(let u of ve(r,16,Pt(r,262),l)){if(Math.abs(u.x-326)<18)continue;let c=o(u.s)-2.6;X(s,t.concDark,Ct(8,c-3,1.6,u.x,(c+3)/2,u.z,ue(u.dx,u.dz)+Math.PI/2))}{let u=Pt(r,327),c=21,h=o(u)-.6,f=8.2,d=u-c,p=u+c;for(let m of[4.8,-4.8]){let g=r.offset(m,1),v=g.project(r.at(d).x,r.at(d).z).s,y=g.project(r.at(p).x,r.at(p).z).s,S=_=>h+f*Math.sin(Math.PI*Math.max(0,Math.min(1,(_-v)/(y-v))));X(s,t.green,vt(g,[[.35,-.5],[.35,.5],[-.35,.5],[-.35,-.5]],S,{s0:v,s1:y,step:1.2,tile:2,closed:!0})),X(s,t.green,vt(g,[[.4,0],[.4,-1.6],[-.4,-1.6],[-.4,0]],()=>h+.2,{s0:v-1,s1:y+1,step:2,closed:!0}));for(let _=1;_<12;_++){let x=v+(y-v)*_/12,M=g.at(x);X(s,t.green,ce(new D(M.x,h,M.z),new D(M.x,S(x)-.4,M.z),.06,4))}}for(let m=3;m<=9;m++){let g=m/12,v=(m+1)/12,y=(S,_)=>{let x=d+(p-d)*S,M=r.at(x),b=r.dir(x);return new D(M.x+b.dz*_,h+f*Math.sin(Math.PI*S)+.3,M.z-b.dx*_)};X(s,t.green,ce(y(g,4.8),y(v,-4.8),.08,4)),X(s,t.green,ce(y(g,-4.8),y(v,4.8),.08,4)),X(s,t.green,ce(y(g,4.8),y(g,-4.8),.12,4))}for(let m of[d-1,p+1]){let g=r.at(m),v=r.dir(m);X(s,ne("#8c867c",!1),Ct(10.5,h-4,2.2,g.x,(h+4)/2-.6,g.z,ue(v.dx,v.dz)+Math.PI/2))}}for(let u of[n,i])Lr(s,t,u,Pt(u,60),Pt(u,640),c=>Bn(u.at(c).x),{detail:!0});{let u=Pt(r,70),c=Pt(r,196);X(s,t.concDark,vt(r,[[4.4,-.6],[4.4,-1.7],[-4.4,-1.7],[-4.4,-.6],[4.4,-.6]].reverse(),o,{s0:u,s1:c,step:2,tile:3}));for(let h of[4.5,-4.5])X(s,t.concDark,vt(r.offset(h,2),[[.15,-.6],[.15,.9],[-.15,.9],[-.15,-.6],[.15,-.6]].reverse(),o,{s0:u,s1:c,step:3,tile:3}));for(let h of ve(r,14,u+10,c-4)){let f=o(h.s)-1.7,d=ae(h.x)-1;f-d>.5&&X(s,t.concDark,Ct(1.4,f-d,1.4,h.x,(f+d)/2,h.z))}}}function Ja(s,t,e,n,i,r,o=1.5){let a=e/2,l=(a*a+i*i)/(2*i),u=n+i-l,c=new xe;c.moveTo(-s/2,0),c.lineTo(-e/2,0),c.lineTo(-e/2,n),c.absarc(0,u,l,Math.atan2(n-u,-a),Math.atan2(n-u,a),!0),c.lineTo(e/2,0),c.lineTo(s/2,0),c.lineTo(s/2,t),c.lineTo(-s/2,t),c.closePath();let h=new Ae(c,{depth:r,bevelEnabled:!1,curveSegments:12});h.translate(0,0,-r/2);let f=h.attributes.position,d=h.attributes.uv,p=h.attributes.normal;for(let m=0;m<f.count;m++){let g=Math.abs(p.getZ(m));d.setXY(m,(g>.5?f.getX(m):f.getX(m)+f.getZ(m))/o,f.getY(m)/o)}return h}var ie=(s,t,e,n,i)=>(s.rotateY(i),s.translate(t,e,n),s);function zf(s,t,e,n){let i=new be(e.chuoN.pts.map(h=>{let f=e.chuoS.at(e.chuoS.project(h[0],h[1]).s);return[(h[0]+f.x)/2,(h[1]+f.z)/2]})).smooth(2,3),r=h=>ae(i.at(h).x),o=Pt(i,300),a=Pt(i,560),l=ne("#9a9286",!1),u=ot(2827810,{rough:.8});X(s,t.brick,vt(i,[[5.2,-.4],[5.2,-1.2],[-5.2,-1.2],[-5.2,-.4],[5.2,-.4]].reverse(),r,{s0:o,s1:a,step:3,tile:4}));let c=10.5;for(let h of ve(i,c,o+c/2,a-c/2)){let f=r(h.s)-1.2,d=Math.min(n(h.x,h.z),f-4)-.3,p=f-d,m=ue(h.dx,h.dz)+Math.PI/2;for(let g of[5.3,-5.3]){let v=h.x+h.dz*g,y=h.z-h.dx*g;X(s,t.brick,ie(Ja(c,p,7.2,Math.min(p-1,5.4)-3.6,3.6,.9),v,d,y,m)),X(s,u,ie(new Tt(7.2,Math.min(p-1,5.4),.2),v-h.dz*Math.sign(g)*.6,d+Math.min(p-1,5.4)/2,y+h.dx*Math.sign(g)*.6,m)),X(s,t.brick,ie(new Tt(1.2,p,.5),v+h.dx*c/2+h.dz*Math.sign(g)*.35,d+p/2,y+h.dz*c/2-h.dx*Math.sign(g)*.35,m)),X(s,l,ie(new Tt(c,.25,1.1),v,d+Math.min(p-1,5.4)-3.6,y,m)),X(s,l,ie(new Tt(c,.4,1.3),v,f-.1,y,m))}}}function kf(s,t,e){let n=[[299,136],[289,158],[293,162],[301,168],[304,170],[314,147],[311,144],[303,139]],i=0,r=0;for(let x of n)i+=x[0],r+=x[1];i/=n.length,r/=n.length;let o=-10/26,a=24/26,l=a,u=-o,c=4.9,h=34,f=15,d=Math.atan2(o,a),p=ne("#8a8172",!1),m=ne("#a39b8e",!1),g=(x,M)=>({x:i+o*x+l*M,z:r+a*x+u*M}),v=g(0,0);X(s,p,ie(new Tt(f,1.1,h),v.x,c-.6,v.z,d)),X(s,ot(14473940,{map:"asphalt_02",rough:.9}),ie(new Tt(f-5,.12,h),v.x,c,v.z,d));let y=24,S=2.6,_=Ft+.4;for(let x of[-1,1]){let M=x*(f/2-.3),b=g(0,M);X(s,p,ie(Ja(y+6,c-.1-(Ft-.5),y,_-(Ft-.5),S,.6,1.2),b.x,Ft-.5,b.z,d+Math.PI/2));for(let T=0;T<=14;T++){let A=T/14,w=-y/2+y*A,E=_+S*(1-Math.pow(2*A-1,2)),R=g(w,M+x*.05);X(s,m,ie(new Tt(.65,.5,1.9),R.x,E+.25,R.z,d))}for(let T=-h/2+.6;T<=h/2-.6;T+=1.1){let A=g(T,M);X(s,m,ie(new Tt(.3,.8,.3),A.x,c+.4,A.z,d))}{let T=g(0,M);X(s,m,ie(new Tt(.4,.22,h),T.x,c+.9,T.z,d))}for(let T of[-h/2+1,h/2-1]){let A=g(T,M);X(s,m,ie(new Tt(1,1.5,1),A.x,c+.75,A.z,d));let w=new Ht(.07,.1,3.4,8);w.translate(A.x,c+1.5+1.7,A.z),X(s,t.steel,w)}}{let x=[],M=[];for(let A=0;A<=16;A++){let w=A/16,E=-y/2+y*w,R=_+S*(1-Math.pow(2*w-1,2));for(let I of[-f/2+.3,f/2-.3]){let P=g(E,I);x.push(P.x,R,P.z)}}for(let A=0;A<16;A++){let w=A*2;M.push(w,w+2,w+1,w+1,w+2,w+3)}let T=new yt;T.setAttribute("position",new tt(x,3)),T.setIndex(M),T.computeVertexNormals(),T.attributes.normal.getY(0)>0&&(T.setIndex(M.map((A,w)=>M[w-w%3+[0,2,1][w%3]])),T.computeVertexNormals()),X(s,p,T.toNonIndexed())}for(let[x,M]of[[[290,131],[283,154]],[[318,149],[309,175]]]){let b=Math.hypot(M[0]-x[0],M[1]-x[1]),T=(x[0]+M[0])/2,A=(x[1]+M[1])/2,w=Math.atan2(M[0]-x[0],M[1]-x[1]);X(s,t.blue,ie(new Tt(2.6,1.1,b+4),T,4.2,A,w));for(let E of[-1.2,1.2]){let R=new Ht(.35,.35,b+4,10);R.rotateX(Math.PI/2),X(s,t.galv,ie(R,T+Math.cos(w)*E,5.1,A-Math.sin(w)*E,w))}}}function Ka(s,t){let e=new zt,n=new Map,i=Uf(),r=o=>a=>ae(o.at(a).x);for(let o of[s.chuoN,s.chuoS])Lr(n,i,o,Pt(o,-140),Pt(o,560),r(o),{detail:!0});for(let o of[s.sobuA,s.sobuB])Lr(n,i,o,Pt(o,-140),Pt(o,62),r(o));if(Ff(n,i,s,e),s.platforms.find(a=>a.some(l=>l[1]<10))){let l=s.chuoN.at(Pt(s.chuoN,34)),u=s.sobuA.at(Pt(s.sobuA,34)),c=(l.z+u.z)/2,h=s.chuoN.dir(Pt(s.chuoN,34)),f=ue(h.dx,h.dz),d=Zt(128,128,(y,S,_)=>{y.fillStyle="#e7e5de",y.fillRect(0,0,S,_);for(let x=0;x<_;x+=8)y.fillStyle="rgba(0,0,0,.18)",y.fillRect(0,x,S,1.5),y.fillStyle="rgba(255,255,255,.3)",y.fillRect(0,x+2,S,1);Jt(y,S,_,{streaks:.6,stains:.4,seed:91})},{repeat:!0,rough:.85}),p=9.2,m=new Tt(4.6,p,9),g=m.attributes.position,v=m.attributes.uv;for(let y=0;y<g.count;y++)v.setXY(y,(g.getX(y)+g.getZ(y))/4.2,g.getY(y)/3.1);X(n,d,ie(m,34,te+p/2,c,f));{let y=[-2.3,0,0,2.3,0,0,0,1.5,0],S=new yt;S.setAttribute("position",new tt(y,3)),S.computeVertexNormals(),S.setAttribute("uv",new tt(new Float32Array(6),2));for(let _ of[-4.5,4.5]){let x=S.clone();x.translate(0,0,_),X(n,d,ie(x,34,te+p,c,f))}}for(let y of[-1,1]){let S=new Tt(2.85,.1,9.8);S.rotateZ(y*.58),S.translate(y*1.2,0,0),X(n,i.canopyRoof,ie(S,34,te+p+.8,c,f))}}fo(n,i,[s.chuoN,s.sobuA,s.sobuB,s.chuoS],Pt(s.chuoN,-130),Pt(s.chuoN,62),o=>ae(o),48,s.chuoN,"beam"),fo(n,i,[s.chuoN,s.chuoS],Pt(s.chuoN,100),Pt(s.chuoN,520),o=>ae(o),50,s.chuoN,"beam"),fo(n,i,[s.sobuA,s.sobuB],Pt(s.sobuA,100),Pt(s.sobuA,600),o=>Bn(o),50,s.sobuA,"beam"),Of(n,i,s,t),Bf(n,i,s),zf(n,i,s,t),kf(n,i,s);{let o=s.riverS.offset(-1.9,1),a=o.project(-30,8).s,l=o.project(210,110).s,u=ot(4016964,{rough:.6,metal:.35}),c=f=>ae(o.at(f).x)-.55;X(n,i.concDark,vt(o,[[.2,0],[.2,.35],[-.2,.35],[-.2,0]],c,{s0:a,s1:l,step:3,tile:2}));for(let f of[1.15,.75])X(n,u,vt(o,[[.03,f-.03],[.03,f+.03],[-.03,f+.03],[-.03,f-.03]],c,{s0:a,s1:l,step:3}));for(let f of ve(o,1.8,a,l))X(n,u,Ct(.05,1.15,.05,f.x,c(f.s)+.35+.4,f.z));let h=ot(9212047,{rough:.45,metal:.55});for(let f of ve(o,44,a+10,l)){let d=c(f.s),p=new Ht(.16,.2,8.6,10);p.translate(f.x,d+4.3,f.z),X(n,h,p),X(n,i.concDark,Ct(.9,.6,.9,f.x,d+.2,f.z));let m=s.chuoN.at(s.chuoN.project(f.x,f.z).s);X(n,h,ce(new D(f.x,d+7.2,f.z),new D(m.x,d+7.2,m.z),.06,6)),X(n,h,ce(new D(f.x,d+5.8,f.z),new D(m.x,d+7.1,m.z),.04,5)),X(n,i.galv,Ct(.5,.5,.4,f.x,d+2.2,f.z))}}for(let[o,a]of n)Ee(e,o,a,800);return e.traverse(o=>{o instanceof St&&(o.castShadow=!0,o.receiveShadow=!0)}),e}function ja(s){let t=0;for(let e=0;e<s.length-1;e++)t+=s[e][0]*s[e+1][1]-s[e+1][0]*s[e][1];return t/2}var ft=(s,t,e=0)=>Math.abs(Math.sin(s*12.9898+t*78.233+e*37.719)*43758.5453)%1;function Gf(){let s=document.createElement("canvas");s.width=512,s.height=256;let t=s.getContext("2d"),e=kt(77),n=["#f2f0ea","#b8312a","#1f4f8a","#e8c330","#2f6a3c","#eeeeee","#d8641f","#3a3a3a"];for(let o=0;o<8;o++){let a=o*64;t.fillStyle=n[o],t.fillRect(a+3,2,58,252),t.strokeStyle="rgba(0,0,0,.4)",t.lineWidth=3,t.strokeRect(a+4,3,56,250);let l=o===0||o===5||o===3?"#2a2a2a":"#f4f2ea";t.fillStyle=l;for(let u=18;u<236;u+=30){let c=3+Math.floor(e()*4);for(let h=0;h<c;h++)e()<.5?t.fillRect(a+14+e()*24,u+e()*18,14+e()*14,3):t.fillRect(a+16+e()*28,u+e()*6,3,10+e()*14)}}let i=new Ue(s);i.colorSpace=Ut;let r=new qt({map:i,roughness:.6,side:he});return r.userData.weather=.15,r}function Vf(){let s=document.createElement("canvas");s.width=256,s.height=128;let t=s.getContext("2d"),e=kt(303);t.fillStyle="#c4c8cc",t.fillRect(0,0,256,128);for(let r=0;r<4;r++){let o=r*64,a=t.createLinearGradient(0,10,0,120);a.addColorStop(0,"#5a5e60"),a.addColorStop(.5,"#8a8274"),a.addColorStop(1,"#4a4844"),t.fillStyle=a,t.fillRect(o+3,10,58,112),t.fillStyle="rgba(255,240,210,.55)",t.fillRect(o+3,10,58,6),e()<.6&&(t.fillStyle=`rgba(${180+e()*60|0},${170+e()*50|0},${150+e()*40|0},.5)`,t.fillRect(o+8+e()*20,70+e()*20,20+e()*20,30)),t.fillStyle="rgba(255,255,255,.12)",t.fillRect(o+3,10,58*.4,112)}t.fillStyle="#d0d4d8",t.fillRect(0,0,256,10);let n=new Ue(s);n.colorSpace=Ut,n.wrapS=me,n.anisotropy=8;let i=new qt({map:n,roughness:.25,metalness:.1,emissive:new ct(.22,.19,.15),emissiveMap:n});return i.name="lobby",i.userData.weather=0,i}function Hf(s,t){let n=document.createElement("canvas");n.width=512,n.height=512;let i=n.getContext("2d"),r=kt(t),o=512,a=512,l=a/4,u=()=>{let h=r();return h<.2?`rgb(${160+r()*25|0},${166+r()*25|0},${172+r()*25|0})`:`rgb(${108+h*30|0},${116+h*30|0},${124+h*30|0})`};if(s==="glass"){i.fillStyle="#38434b",i.fillRect(0,0,o,a);for(let h=0;h<4;h++)for(let f=0;f<8;f++){let d=f*o/8,p=h*l,m=r();i.fillStyle=`rgb(${52+m*8|0},${63+m*8|0},${72+m*9|0})`,i.fillRect(d+2,p+3,o/8-4,l-6),r()<.015&&(i.fillStyle="rgba(120,124,120,.25)",i.fillRect(d+2,p+3,o/8-4,(l-6)*(.3+r()*.5)))}for(let h=0;h<4;h++)i.fillStyle="rgb(112,122,128)",i.fillRect(0,h*l+l-9,o,7);for(let h=0;h<=8;h++)i.fillStyle="rgba(150,158,164,.5)",i.fillRect(h*o/8-1,0,2,a)}else if(s==="wood"){let h=t%3===0;if(i.fillStyle="#ddd6c8",i.fillRect(0,0,o,a),h)for(let f=0;f<o;f+=6)i.fillStyle="rgba(0,0,0,.08)",i.fillRect(f,0,2,a),i.fillStyle="rgba(255,255,255,.08)",i.fillRect(f+3,0,1,a);else for(let f=0;f<2500;f++)i.fillStyle=`rgba(${r()<.5?"0,0,0":"255,255,255"},${r()*.06})`,i.fillRect(r()*o,r()*a,3,3);for(let f=0;f<4;f++){let d=f*l;for(let p=0;p<4;p++){let m=p*o/4,g=r();if(g<.35){let v=o/4*.6,y=m+(o/4-v)/2,S=d+l*.3,_=l*.35;i.fillStyle="#b4b6b4",i.fillRect(y-3,S-3,v+6,_+6),i.fillStyle=r()<.5?"#c8ccc8":"#8e969c",i.fillRect(y,S,v,_),i.fillStyle="#a2a4a2",i.fillRect(y+v/2-1.5,S,3,_);for(let M=y+6;M<y+v;M+=8)i.fillStyle="rgba(90,90,88,.5)",i.fillRect(M,S,1.5,_);let x=i.createLinearGradient(0,S+_,0,S+_+50);x.addColorStop(0,"rgba(60,56,50,.22)"),x.addColorStop(1,"rgba(60,56,50,0)"),i.fillStyle=x,i.fillRect(y+r()*v,S+_+4,3,50)}else if(g<.6){let v=o/4*.7,y=m+(o/4-v)/2,S=d+l*.12,_=l*.72;i.fillStyle="#a8aaa8",i.fillRect(y-3,S-3,v+6,_+6),i.fillStyle="#6e767c",i.fillRect(y,S,v,_),r()<.6&&(i.fillStyle="rgba(225,220,205,.85)",i.fillRect(y,S,v*.5,_)),i.fillStyle="#9a9c9a",i.fillRect(y+v/2-1.5,S,3,_)}else g<.7&&(i.fillStyle="#8a8c8a",i.fillRect(m+o/8-8,d+l*.3,16,16))}i.fillStyle="rgba(50,46,40,.18)",i.fillRect(0,d+l-4,o,4)}Jt(i,o,a,{streaks:.35,stains:.22,cracks:h?0:.15,seed:t+3})}else{let h=s==="tile"?"#d8cfbe":s==="old"?"#d2ccbf":s==="flats"?"#e6e3dc":"#dcd9d2";if(i.fillStyle=h,i.fillRect(0,0,o,a),s==="tile"||s==="old")for(let f=0;f<a;f+=6)i.fillStyle="rgba(0,0,0,.05)",i.fillRect(0,f,o,1);for(let f=0;f<1500;f++)i.fillStyle=`rgba(${r()<.5?"0,0,0":"255,255,255"},${r()*.025})`,i.fillRect(r()*o,r()*a,2,2);for(let f=0;f<4;f++){let d=f*l;if(s==="flats"){i.fillStyle="#8c9196",i.fillRect(0,d+6,o,l-40);for(let p=0;p<4;p++){let m=p*o/4;i.fillStyle=u(),i.fillRect(m+14,d+12,o/4-28,l-56),i.fillStyle="rgba(230,230,225,.8)",i.fillRect(m+o/8-2,d+12,4,l-56),r()<.35&&(i.fillStyle="rgba(235,230,215,.85)",i.fillRect(m+14,d+12,(o/4-28)*.5,l-56)),i.fillStyle="#d9d6ce",i.fillRect(m,d+6,6,l-40)}if(t%2===0){i.fillStyle="rgba(176,192,204,.8)",i.fillRect(0,d+l-36,o,32);for(let p=0;p<8;p++)i.fillStyle="rgba(200,206,210,.9)",i.fillRect(p*o/8,d+l-36,2,32);i.fillStyle="#d4d8dc",i.fillRect(0,d+l-38,o,4)}else i.fillStyle="#f0eee8",i.fillRect(0,d+l-36,o,32);i.fillStyle="rgba(0,0,0,.18)",i.fillRect(0,d+l-36,o,3),i.fillStyle="rgba(0,0,0,.25)",i.fillRect(0,d+l-4,o,4);for(let p=0;p<4;p++)r()<.5&&(i.fillStyle="#cfcdc6",i.fillRect(p*o/4+o/4-46,d+l-58,34,22))}else if(s==="office"){let p=d+l*.28,m=l*.5;i.fillStyle="#b8bdc2",i.fillRect(0,p-3,o,m+6);for(let g=0;g<16;g++)i.fillStyle="rgba(0,0,0,.07)",i.fillRect(g*o/16,d,1.5,p-d-3),i.fillRect(g*o/16,p+m+3,1.5,d+l-p-m-3);i.fillStyle="rgba(0,0,0,.06)",i.fillRect(0,d+(p-d)*.5,o,1.5),i.fillStyle="rgba(20,22,24,.4)",i.fillRect(0,p-3,o,8);for(let g=0;g<8;g++)i.fillStyle=u(),i.fillRect(g*o/8+3,p+5,o/8-6,m-5),r()<.3&&(i.fillStyle="rgba(235,232,222,.75)",i.fillRect(g*o/8+3,p,o/8-6,m*(.15+r()*.5)));i.fillStyle="rgba(255,255,255,.12)",i.fillRect(0,p,o,4),i.fillStyle="rgba(60,55,50,.15)",i.fillRect(0,d+l-5,o,5)}else{for(let p=0;p<4;p++){if(s==="old"&&r()<.1)continue;let m=o/4*.58,g=p*o/4+(o/4-m)/2,v=d+l*.24,y=l*.48;if(i.fillStyle="#a9aca9",i.fillRect(g-4,v-4,m+8,y+8),i.fillStyle=u(),i.fillRect(g,v,m,y),i.fillStyle="#b9bcba",i.fillRect(g+m/2-2,v,4,y),i.fillStyle="rgba(20,22,24,.45)",i.fillRect(g,v,m,y*.16),i.fillRect(g,v,m*.06,y),i.fillStyle="rgba(255,255,255,.35)",i.fillRect(g-5,v+y+4,m+10,4),r()<.3&&(i.fillStyle="rgba(235,230,215,.8)",i.fillRect(g,v,m,y*(.2+r()*.5))),r()<.35)i.fillStyle="#c4c3bd",i.fillRect(g+m+8,v+y*.55,30,20),i.fillStyle="#8a8985",i.fillRect(g+m+10,v+y*.55+4,12,12);else if(r()<.25){i.fillStyle="#c9ccce",i.fillRect(g+m+8,v+y*.2,26,y*.7);for(let S=0;S<y*.7;S+=5)i.fillStyle="rgba(60,62,64,.35)",i.fillRect(g+m+8,v+y*.2+S,26,2)}if(s==="old"&&r()<.3){let S=i.createLinearGradient(0,v+y,0,v+y+40);S.addColorStop(0,"rgba(70,68,64,.12)"),S.addColorStop(1,"rgba(70,68,64,0)"),i.fillStyle=S,i.fillRect(g+r()*m,v+y+8,2,40)}}i.fillStyle="rgba(60,55,50,.12)",i.fillRect(0,d+l-5,o,5)}}Jt(i,o,a,{streaks:s==="old"?.25:.08,stains:s==="old"?.15:.04,cracks:0,seed:t+3})}let c=new Ue(n);return c.colorSpace=Ut,c.wrapS=c.wrapT=me,c.anisotropy=8,c}var Wf={glass:[6259844,10269880,12635348,8033960,9085112,5207156,12109004,6851216],office:[15526628,14474456,13619924,14998992,12896460,15789800,13161180,14212318],flats:[15921386,15131352,14473422,15656148,13161698,14866120,13950436,15787734],old:[14735560,13682872,13157564,14998732,12368048,14208184,13160662,14469296,12897488],wood:[14735560,13682876,15525594,11839640,12893876,11048064,14471356,12365984],tile:[14866630,13943978,13420220,15525078,12104360,13151896,12492938,14733500]};function Qa(s,t,e,n){let i={};for(let y of["glass","office","flats","old","tile","wood"])for(let S=0;S<3;S++)i[y+S]=[];let r=[],o=[],a=[],l=[],u=[],c=s.filter(y=>y.part),h=new Set,f=(y,S)=>{let _=!1;for(let x=0,M=S.length-1;x<S.length;M=x++){let b=S[x],T=S[M];b[1]>y[1]!=T[1]>y[1]&&y[0]<(T[0]-b[0])*(y[1]-b[1])/(T[1]-b[1])+b[0]&&(_=!_)}return _};for(let y of c){let S=0,_=0;for(let x of y.g)S+=x[0],_+=x[1];S/=y.g.length,_/=y.g.length;for(let x of s)!x.part&&Math.abs(x.g[0][0]-S)<300&&Math.abs(x.g[0][1]-_)<300&&f([S,_],x.g)&&h.add(x.id)}let d=new ct,p=0;for(let y of s){if(!y.part&&h.has(y.id))continue;let S=y.g;if(S.length<4)continue;let _=0,x=0;for(let nt of S)_+=nt[0],x+=nt[1];_/=S.length,x/=S.length;let M=Math.hypot(_,x);if(M>n.radius||!n.keep(_,x)||e(_,x))continue;let b=Math.abs(ja(S));if(b<8)continue;let T=S.map(nt=>t.height(nt[0],nt[1])).sort((nt,z)=>nt-z),A=T[Math.floor(T.length/4)],w=y.key?(()=>{let nt=7;for(let z=0;z<y.key.length;z++)nt=nt*31+y.key.charCodeAt(z)|0;return nt})():0,E=y.key?w*.0137:_,R=y.key?w*.0071:x,I=ft(E,R),P=y.h??(y.lv?y.lv*3.35+1.2:0);P||(P=(b<60?2+Math.floor(I*3):b<250?3+Math.floor(I*5):b<900?5+Math.floor(I*6):6+Math.floor(I*7))*3.3+1);let N=y.mh??(y.ml?y.ml*3.35:0);if(P-N<1)continue;let C=!!n.riverside?.(_,x)&&P<16&&b<260;C&&(P=Math.min(10,Math.max(6,P)));let U=y.key==="13101-bldg-7903",L=U?"office":C?"wood":P>55||P>35&&b>1500?"glass":P>24?I<.4?"office":I<.75?"flats":"tile":b<200?I<.5?"old":I<.75?"tile":"flats":I<.35?"office":I<.65?"tile":I<.85?"flats":"old",F=S.slice(0,-1);ja(S)<0&&(F=[...F].reverse());let q=Math.floor(ft(E,R,8)*3),Z=(L==="glass"?3.9:L==="office"?3.8:3.1)*(L==="glass"?1:.95+.12*ft(E,R,6)),j=(L==="glass"?1.6:L==="office"?3.2:L==="flats"?3.4:2.6)*(L==="glass"?1:.85+.35*ft(E,R,5)),V=Wf[L],dt=V[Math.floor(ft(E,R,2)*V.length)],mt={"13101-bldg-8611":3167834,"13101-bldg-11322":12899556,"13101-bldg-9067":12374232,"13101-bldg-9607":3159096,"13101-bldg-9346":3422268};L==="glass"&&y.key&&mt[y.key]!==void 0&&(dt=mt[y.key]),y.key==="13101-bldg-9349"&&(dt=11842754),U&&(dt=15131870),d.setHex(dt).lerp(new ct(11052188),.1*ft(E,R,3)),L==="wood"&&d.lerp(new ct(9078139),.12+.2*ft(E,R,3));let Ot=new ct(L==="glass"?5593178:7828332).multiplyScalar(.8+.3*ft(_,x,4)),It=A+P,Gt=A+N-(N>0?0:.5),$t=(nt,z,B)=>{let O=.01+.03*(Math.abs(Math.sin(_*12.7+x*4.3)*9631.7)%1),k=1-O/(Math.sqrt(b)/2),G=nt.map(rt=>[_+(rt[0]-_)*k,x+(rt[1]-x)*k]),W=new xe;W.moveTo(G[0][0],-G[0][1]);for(let rt of G.slice(1))W.lineTo(rt[0],-rt[1]);let H=new Ae(W,{depth:B-z,bevelEnabled:!1});H.rotateX(-Math.PI/2),H.translate(0,z,0);let $=H.attributes.position,Y=H.attributes.normal,J=H.attributes.uv;for(let rt=0;rt<$.count;rt++){let At=Y.getX(rt),pt=Y.getZ(rt);if(Math.abs(Y.getY(rt))>.5){J.setXY(rt,0,0);continue}let $e=Math.abs(At)>Math.abs(pt)?$.getZ(rt)*Math.sign(At):-$.getX(rt)*Math.sign(pt);J.setXY(rt,$e/(j*4),($.getY(rt)-A-.8)/(Z*4))}let K=H.index?H.toNonIndexed():H,at=K.attributes.position,Q=K.attributes.normal,gt=K.attributes.uv,ut=[],Mt=[],_t=[],st=[];for(let rt=0;rt<at.count;rt+=3){let At=Q.getY(rt);if(Math.abs(At)>.5){if(At>0)for(let pt=0;pt<3;pt++)st.push(at.getX(rt+pt),at.getY(rt+pt),at.getZ(rt+pt));continue}for(let pt=0;pt<3;pt++)ut.push(at.getX(rt+pt),at.getY(rt+pt),at.getZ(rt+pt)),Mt.push(Q.getX(rt+pt),Q.getY(rt+pt),Q.getZ(rt+pt)),_t.push(gt.getX(rt+pt),gt.getY(rt+pt))}let wt=new yt;wt.setAttribute("position",new tt(ut,3)),wt.setAttribute("normal",new tt(Mt,3)),wt.setAttribute("uv",new tt(_t,2)),wt.setAttribute("color",new tt(new Float32Array(ut.length).map((rt,At)=>[d.r,d.g,d.b][At%3]),3)),i[L+q].push(wt);let Xt=new yt;Xt.setAttribute("position",new tt(st,3)),Xt.computeVertexNormals(),Xt.setAttribute("color",new tt(new Float32Array(st.length).map((rt,At)=>[Ot.r,Ot.g,Ot.b][At%3]),3)),Xt.setAttribute("uv",new tt(new Float32Array(st.length/3*2),2)),l.push(Xt)},fe=L!=="glass"&&P>17&&b>150&&!y.part&&ft(E,R,7)<.45;if(fe){let nt=Z*(1+Math.floor(ft(E,R,9)*2)),z=Math.sqrt(b/Math.PI),B=Math.max(.55,1-1.8/z);$t(F,Gt,It-nt),$t(F.map(O=>[_+(O[0]-_)*B,x+(O[1]-x)*B]),It-nt,It)}else $t(F,Gt,It);if(L==="wood"){let nt=0,z=0;for(let rt=0;rt<F.length;rt++){let At=F[rt],pt=F[(rt+1)%F.length],$e=Math.hypot(pt[0]-At[0],pt[1]-At[1]);$e>z&&(z=$e,nt=rt)}let B=F[nt],O=F[(nt+1)%F.length],k=(O[0]-B[0])/z,G=(O[1]-B[1])/z,W=-G,H=k,$=1e9,Y=-1e9,J=1e9,K=-1e9;for(let rt of F){let At=(rt[0]-_)*k+(rt[1]-x)*G,pt=(rt[0]-_)*W+(rt[1]-x)*H;$=Math.min($,At),Y=Math.max(Y,At),J=Math.min(J,pt),K=Math.max(K,pt)}let at=.35;$-=at,Y+=at,J-=at,K+=at;let Q=(rt,At)=>[_+k*rt[0]+W*rt[1],At,x+G*rt[0]+H*rt[1]],gt=ft(E,R,60)<.3,ut=Math.min(2.2,(K-J)*(gt?.18:.3)),Mt=[],_t=(rt,At,pt)=>{Mt.push(...rt,...At,...pt,...rt,...pt,...At)},st=It-.1;if(gt){let rt=Q([$,J],st),At=Q([Y,J],st),pt=Q([Y,K],st+ut),$e=Q([$,K],st+ut);_t(rt,At,pt),_t(rt,pt,$e),_t(Q([$,J],st),Q([$,K],st),$e),_t(Q([Y,J],st),pt,Q([Y,K],st)),_t(Q([$,K],st),Q([Y,K],st),pt),_t(Q([$,K],st),pt,$e)}else{let rt=(J+K)/2,At=Q([$,rt],st+ut),pt=Q([Y,rt],st+ut);_t(Q([$,J],st),Q([Y,J],st),pt),_t(Q([$,J],st),pt,At),_t(Q([Y,K],st),Q([$,K],st),At),_t(Q([Y,K],st),At,pt),_t(Q([$,J],st),At,Q([$,K],st)),_t(Q([Y,J],st),Q([Y,K],st),pt)}let wt=new yt;wt.setAttribute("position",new tt(Mt,3)),wt.computeVertexNormals(),wt.setAttribute("uv",new tt(new Float32Array(Mt.length/3*2),2));let Xt=new ct([9343636,8224900,10791082,6055536,4869200,7233106,10133148,8022622][Math.floor(ft(E,R,61)*8)]).multiplyScalar(.85+.3*ft(E,R,62));wt.setAttribute("color",new tt(new Float32Array(Mt.length).map((rt,At)=>[Xt.r,Xt.g,Xt.b][At%3]),3)),a.push(wt)}if(M<380&&L!=="glass"&&!y.part&&P<40&&b>40){let nt=-1,z=0;for(let B=0;B<F.length;B++){let O=F[B],k=F[(B+1)%F.length],G=k[0]-O[0],W=k[1]-O[1],H=Math.hypot(G,W);if(H<5)continue;let $=W/H,Y=-G/H,J=10-O[0],K=-8-O[1],at=($*J+Y*K)/Math.hypot(J,K);at>nt&&(nt=at,z=B)}if(nt>0){let B=F[z],O=F[(z+1)%F.length],k=Math.hypot(O[0]-B[0],O[1]-B[1]),G=(O[0]-B[0])/k,W=(O[1]-B[1])/k,H=W,$=-G,Y=(J,K,at,Q,gt,ut,Mt)=>{let _t=new Tt(J,K,at);_t.rotateY(Math.atan2(G,W)-Math.PI/2),_t.translate(Q,gt,ut),_t.deleteAttribute("uv"),_t.setAttribute("uv",new tt(new Float32Array(_t.attributes.position.count*2),2));let st=new ct(Mt);_t.setAttribute("color",new tt(new Float32Array(_t.attributes.position.count*3).map((wt,Xt)=>[st.r,st.g,st.b][Xt%3]),3)),u.push(_t)};for(let J of[.15+ft(E,R,15)*.2,.6+ft(E,R,16)*.3]){let K=B[0]+G*k*J+H*.18,at=B[1]+W*k*J+$*.18;Y(.12,P,.12,K,A+P/2,at,ft(E,R,17)<.5?9211014:7237740)}if(ft(E,R,18)<.4&&P<26){let J=B[0]+G*(k-1.3)+H*1,K=B[1]+W*(k-1.3)+$*1,at=ft(E,R,19)<.5?7305844:9078912,Q=Math.max(1,Math.floor(P/3.1));for(let gt=1;gt<=Q;gt++){let ut=A+gt*3.1;Y(2.4,.12,1.6,J,ut,K,at),Y(2.4,1,.06,J+H*.8,ut+.55,K+$*.8,at)}for(let[gt,ut]of[[-1.15,-.75],[1.15,-.75],[-1.15,.75],[1.15,.75]])Y(.1,P,.1,J+G*gt+H*ut,A+P/2,K+W*gt+$*ut,at)}}}if(M<500&&!y.part&&N===0&&L!=="old"&&L!=="wood"&&b>80&&P>9)for(let nt=0;nt<F.length;nt++){let z=F[nt],B=F[(nt+1)%F.length],O=Math.hypot(B[0]-z[0],B[1]-z[1]);if(O<2.5)continue;let k=(B[0]-z[0])/O,G=(B[1]-z[1])/O,W=G,H=-k,$=L==="glass"?5.5:3.6,Y=(z[0]+B[0])/2+W*.08,J=(z[1]+B[1])/2+H*.08,K=new Oe(O,$+.6);K.rotateY(Math.atan2(W,H)),K.translate(Y,A-.6+($+.6)/2,J);let at=K.attributes.uv;for(let Q=0;Q<at.count;Q++)at.setXY(Q,at.getX(Q)*O/(L==="glass"?12:9),at.getY(Q));o.push(K.toNonIndexed())}if(M<480&&P<45&&L!=="glass"&&!y.part&&ft(E,R,12)<.38){let nt=-1,z=0;for(let B=0;B<F.length;B++){let O=F[B],k=F[(B+1)%F.length],G=k[0]-O[0],W=k[1]-O[1],H=Math.hypot(G,W);if(H<4)continue;let $=W/H,Y=-G/H,J=10-O[0],K=-8-O[1],at=($*J+Y*K)/Math.hypot(J,K);at>nt&&(nt=at,z=B)}if(nt>.2){let B=F[z],O=F[(z+1)%F.length],k=Math.hypot(O[0]-B[0],O[1]-B[1]),G=(O[0]-B[0])/k,W=(O[1]-B[1])/k,H=W,$=-G,Y=Math.min(P-5,3+ft(E,R,13)*5),J=A+3.2+Y/2,K=B[0]+G*.7+H*.55,at=B[1]+W*.7+$*.55,Q=new Oe(.9,Y);Q.rotateY(Math.atan2(G,W)),Q.translate(K,J,at);let gt=Math.floor(ft(E,R,14)*8),ut=Q.attributes.uv;for(let Mt=0;Mt<ut.count;Mt++)ut.setXY(Mt,(gt+ut.getX(Mt))/8,ut.getY(Mt));r.push(Q.toNonIndexed())}}if(M<700&&b>40&&!y.part){let nt=Math.min(6,1+Math.floor(b/150));for(let z=0;z<nt;z++){let B=F[Math.floor(ft(_,x,10+z)*F.length)],O=.25+.5*ft(_,x,20+z),k=_+(B[0]-_)*O,G=x+(B[1]-x)*O,W=z===0&&b>200,H=W?3+ft(_,x,30)*4:.8+ft(_,x,31+z)*1.2,$=W?2.4+ft(_,x,32)*1.5:.7+ft(_,x,33+z)*.6,Y=new Tt(H,$,W?H*.8:H*.6);Y.rotateY(ft(_,x,34)*3),Y.translate(k,It+$/2,G);let J=new ct(W?10525844:12763320).multiplyScalar(.85+.2*ft(_,x,35+z));Y.deleteAttribute("uv"),Y.setAttribute("uv",new tt(new Float32Array(Y.attributes.position.count*2),2)),Y.setAttribute("color",new tt(new Float32Array(Y.attributes.position.count*3).map((K,at)=>[J.r,J.g,J.b][at%3]),3)),u.push(Y)}}let Lt=(nt,z,B,O,k,G,W,H)=>{let $=new Tt(nt,z,B);$.rotateY(W),$.translate(O,k,G),$.deleteAttribute("uv"),$.setAttribute("uv",new tt(new Float32Array($.attributes.position.count*2),2));let Y=H instanceof ct?H:new ct(H);$.setAttribute("color",new tt(new Float32Array($.attributes.position.count*3).map((J,K)=>[Y.r,Y.g,Y.b][K%3]),3)),u.push($)},re=(nt,z,B,O,k,G)=>{let W=new Ht(nt,nt,z,10);W.translate(B,O,k),W.deleteAttribute("uv"),W.setAttribute("uv",new tt(new Float32Array(W.attributes.position.count*2),2));let H=new ct(G);W.setAttribute("color",new tt(new Float32Array(W.attributes.position.count*3).map(($,Y)=>[H.r,H.g,H.b][Y%3]),3)),u.push(W.toNonIndexed())};if(M<900&&!y.part){let nt=fe?F.map(O=>{let k=Math.sqrt(b/Math.PI),G=Math.max(.55,1-1.8/k);return[_+(O[0]-_)*G,x+(O[1]-x)*G]}):F,z=L==="glass"?new ct(6975604):d.clone().multiplyScalar(.9),B=L==="glass"?2.2:.9+.4*ft(E,R,40);for(let O=0;O<nt.length;O++){let k=nt[O],G=nt[(O+1)%nt.length],W=Math.hypot(G[0]-k[0],G[1]-k[1]);W<.5||Lt(W+.2,B,.22,(k[0]+G[0])/2,It+B/2,(k[1]+G[1])/2,Math.atan2(G[0]-k[0],G[1]-k[1])+Math.PI/2,z)}if(L!=="glass"&&b>40&&b<500&&ft(E,R,41)<.4){let O=_+(ft(E,R,42)-.5)*2,k=x+(ft(E,R,43)-.5)*2;re(.85,1.5,O,It+1.2+.75,k,12105390);for(let[G,W]of[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]])Lt(.1,1.2,.1,O+G,It+.6,k+W,0,7105640)}if(P>24&&ft(E,R,44)<.35){let O=_+(ft(E,R,45)-.5)*3,k=x+(ft(E,R,46)-.5)*3,G=3+ft(E,R,47)*6;re(.05,G,O,It+G/2,k,9079430)}if(L!=="glass"&&M<600&&P<40&&ft(E,R,48)<.12){let O=ft(E,R,49)*3;Lt(5.5,2.4,.15,_,It+2.6,x,O,[15263456,12073518,2775690][Math.floor(ft(E,R,50)*3)]);for(let k of[-2.2,0,2.2])Lt(.12,1.4,.12,_+Math.cos(O)*k,It+.7,x-Math.sin(O)*k,O,5921366)}}if(y.key==="13101-bldg-9349"){let nt=[],z=[_,It+6.5,x];for(let st=0;st<F.length;st++){let wt=F[st],Xt=F[(st+1)%F.length];nt.push(wt[0],It,wt[1],Xt[0],It,Xt[1],z[0],z[1],z[2])}let B=new yt;B.setAttribute("position",new tt(nt,3)),B.computeVertexNormals(),B.setAttribute("uv",new tt(new Float32Array(nt.length/3*2),2));let O=new ct(9212054);B.setAttribute("color",new tt(new Float32Array(nt.length).map((st,wt)=>[O.r,O.g,O.b][wt%3]),3)),a.push(B);let k=0,G=1;for(let st=0;st<F.length;st++){let wt=F[st],Xt=F[(st+1)%F.length],rt=Math.hypot(Xt[0]-wt[0],Xt[1]-wt[1]);if(rt<3)continue;let At=(Xt[1]-wt[1])/rt;At<G&&(G=At,k=st)}let W=F[k],H=F[(k+1)%F.length],$=Math.hypot(H[0]-W[0],H[1]-W[1]),Y=(H[0]-W[0])/$,J=(H[1]-W[1])/$,K=J,at=-Y,Q=Math.atan2(Y,J)-Math.PI/2,gt=7314636,ut=$*.22,Mt=W[0]+Y*ut+K*1.1,_t=W[1]+J*ut+at*1.1;for(let st=A+3;st<It-.5;st+=3)Lt(3.2,.12,2,Mt,st,_t,Q,8225416),Lt(3.2,1.1,.05,Mt+K*1,st+.6,_t+at*1,Q,gt),Lt(.05,1.1,2,Mt+Y*1.6,st+.6,_t+J*1.6,Q,gt),Lt(.05,1.1,2,Mt-Y*1.6,st+.6,_t-J*1.6,Q,gt);for(let[st,wt]of[[-1.6,-1],[1.6,-1],[-1.6,1],[1.6,1]])Lt(.12,It-A,.12,Mt+Y*st+K*wt,A+(It-A)/2,_t+J*st+at*wt,Q,gt)}if(M<320&&!y.part&&N===0&&P<70&&(L==="office"||L==="tile"||L==="old"||L==="flats")||U){let nt=d.clone().lerp(new ct(15921386),.25),z=d.clone().multiplyScalar(.92);for(let B=0;B<F.length;B++){let O=F[B],k=F[(B+1)%F.length],G=Math.hypot(k[0]-O[0],k[1]-O[1]);if(G<4)continue;let W=(k[0]-O[0])/G,H=(k[1]-O[1])/G,$=H,Y=-W,J=Math.atan2(W,H)-Math.PI/2,K=10-O[0],at=-8-O[1];if(($*K+Y*at)/Math.hypot(K,at)<-.25)continue;let Q=(Mt,_t)=>Math.abs($)>Math.abs(Y)?_t*Math.sign($):-Mt*Math.sign(Y),gt=Q(O[0],O[1]),ut=Q(k[0],k[1]);if(L!=="flats"||ft(E,R,70)<.5){let Mt=Math.min(gt,ut),_t=Math.max(gt,ut);for(let st=Math.ceil((Mt+.4)/j);st*j<_t-.4;st++){let wt=(st*j-gt)/(ut-gt)*G;wt<.4||wt>G-.4||Lt(.32,P-.4,.2,O[0]+W*wt+$*.1,A+(P-.4)/2,O[1]+H*wt+Y*.1,J,nt)}}if(!U)for(let Mt=A+.8+Z;Mt<It-1.5;Mt+=Z)Lt(G,.22,.16,(O[0]+k[0])/2+$*.08,Mt-.11,(O[1]+k[1])/2+Y*.08,J,z);Lt(G+.3,.45,.4,(O[0]+k[0])/2+$*.18,It-.25,(O[1]+k[1])/2+Y*.18,J,nt)}}if((L==="flats"||L==="wood")&&M<360&&!y.part){let nt=-1,z=0;for(let B=0;B<F.length;B++){let O=F[B],k=F[(B+1)%F.length],G=k[0]-O[0],W=k[1]-O[1],H=Math.hypot(G,W);if(H<(L==="wood"?3:5))continue;let $=W/H,Y=-G/H,J=10-O[0],K=-8-O[1],at=($*J+Y*K)/Math.hypot(J,K);at>nt&&(nt=at,z=B)}if(nt>0){let B=F[z],O=F[(z+1)%F.length],k=Math.hypot(O[0]-B[0],O[1]-B[1]),G=(O[0]-B[0])/k,W=(O[1]-B[1])/k,H=W,$=-G,Y=Math.atan2(G,W)-Math.PI/2,J=(B[0]+O[0])/2,K=(B[1]+O[1])/2,at=Math.floor((It-A)/Z);for(let Q=1;Q<at;Q++){let gt=A+.8+Q*Z;if(L==="wood"){if(ft(E,R+Q,52)<.3)continue;let ut=Math.min(k-.6,3.6);Lt(ut,.08,.8,J+H*.4,gt,K+$*.4,Y,9079428),Lt(ut,.05,.05,J+H*.8,gt+.95,K+$*.8,Y,10132632);for(let Mt of[-ut/2,0,ut/2])Lt(.04,.95,.04,J+G*Mt+H*.8,gt+.48,K+W*Mt+$*.8,Y,10132632);Lt(ut*.9,.035,.035,J+H*.55,gt+1.75,K+$*.55,Y,13158592),ft(E,R+Q,53)<.6&&Lt(.75,.55,.28,J+G*(ut/2-.5)+H*.3,gt+.32,K+W*(ut/2-.5)+$*.3,Y,13947594);continue}Lt(k-.4,.16,1,J+H*.5,gt,K+$*.5,Y,14210768),Lt(k-.4,1,.1,J+H*1,gt+.55,K+$*1,Y,d.clone().lerp(new ct(15789800),.5));for(let ut=-k/2+1;ut<k/2-1;ut+=j)ft(E+ut,R+Q,51)<.35&&Lt(.8,.55,.3,J+G*ut+H*.35,gt+.36,K+W*ut+$*.35,Y,13684422)}}}p++}let m=new zt,g=(y,S)=>{for(let _=0;_<y.length;_+=500){let x=sn(y.slice(_,_+500).map(b=>b.index?b.toNonIndexed():b),!1);if(!x)continue;let M=new St(x,S);M.castShadow=!0,M.receiveShadow=!0,m.add(M)}};["glass","office","flats","old","tile","wood"].forEach((y,S)=>{for(let _=0;_<3;_++){let x=new qt({vertexColors:!0,map:Hf(y,11+S*7+_*101),roughness:y==="glass"?.06:.85,metalness:y==="glass"?.75:0});x.name="facade_"+y,x.userData.weather=y==="wood"?.45:y==="old"?.15:.06,g(i[y+_],x)}});{let y=new qt({vertexColors:!0,roughness:.75,metalness:.15,side:he});y.userData.weather=.8,g(a,y)}g(r,Gf()),g(o,Vf());{let y=new qt({vertexColors:!0,roughness:.9});y.userData.weather=.3,g(l,y)}{let y=new qt({vertexColors:!0,roughness:.7,metalness:.1});y.userData.weather=.15,g(u,y)}return console.log("town:",p,"buildings"),m}function tl(){let s=new zt,t=ne("#b3aea4"),e=ne("#8f8a82",!1),n=ot(14868698,{map:"asphalt_02",rough:.9}),i=ne("#8a857c"),r=new Map,o=(c,h,f,d,p,m,g)=>{let v=new Tt(Math.abs(p-h),Math.abs(m-f),Math.abs(g-d),Math.max(1,Math.ceil(Math.abs(p-h)/3)),1,Math.max(1,Math.ceil(Math.abs(g-d)/3)));v.translate((h+p)/2,(f+m)/2,(d+g)/2);let y=v.attributes.position,S=v.attributes.normal,_=v.attributes.uv;for(let M=0;M<y.count;M++){let b=Math.abs(S.getY(M)),T=Math.abs(S.getX(M));_.setXY(M,(b>.5?y.getX(M):T>.5?y.getZ(M):y.getX(M))/3,(b>.5?y.getZ(M):y.getY(M))/3)}let x=r.get(c);x||(x=[],r.set(c,x)),x.push(v.toNonIndexed())},a=Rt.z0-14,l=Rt.z1+4;o(e,Rt.x0,Wt-1.6,a,Rt.x1,Wt-.25,l),o(n,Rt.x0+3.6,Wt-.3,a,Rt.x1-3.6,Wt-.1,l);for(let[c,h]of[[Rt.x0,Rt.x0+3.6],[Rt.x1-3.6,Rt.x1]])o(i,c,Wt-.3,a,h,Wt,l);for(let c of[Rt.x0+.15,Rt.x1-.15]){o(t,c-.22,Wt,a,c+.22,Wt+.35,l),o(t,c-.25,Wt+.95,a,c+.25,Wt+1.18,l);for(let h=a+.6;h<l;h+=1.25)o(t,c-.16,Wt+.35,h-.18,c+.16,Wt+.95,h+.18);for(let h=a+4;h<l;h+=18)o(t,c-.4,Wt,h-.45,c+.4,Wt+1.5,h+.45)}let u=ot(3092787,{rough:.5,metal:.5});for(let c=a+4;c<l;c+=36)for(let h of[Rt.x0+.15,Rt.x1-.15]){let f=new Ht(.09,.12,4.2,8);f.translate(h,Wt+1.5+2.1,c);let d=r.get(u);d||(d=[],r.set(u,d)),d.push(f.toNonIndexed());let p=new Tt(.5,.5,.5);p.translate(h,Wt+5.9,c),d.push(p.toNonIndexed())}{let d=Ft+3.2,p=[],m=[],g=[],v=32;for(let _=0;_<=v;_++){let x=_/v,M=0-64/2+64*x,b=d+11*(1-Math.pow(2*x-1,2));for(let T of[Rt.x0+.6,Rt.x1-.6])p.push(T,b,M),g.push(T/3,M/3)}for(let _=0;_<v;_++){let x=_*2,M=x+1,b=x+2,T=x+3;m.push(x,b,M,M,b,T)}let y=new yt;y.setAttribute("position",new tt(p,3)),y.setAttribute("uv",new tt(g,2)),y.setIndex(m),y.computeVertexNormals();let S=t.clone();S.side=he,s.add(new St(y,S));for(let _ of[Rt.x0+.6,Rt.x1-.6])for(let x=0;x<v;x++){let M=(x+.5)/v,b=0-64/2+64*M,T=d+11*(1-Math.pow(2*M-1,2));o(t,_-.5,T-1.2,b-64/v/2-.05,_+.5,T+.3,b+64/v/2+.05),x%3===1&&T<Wt-3&&o(t,_-.45,T,b-.5,_+.45,Wt-1.6,b+.5)}for(let _ of[0-64/2,0+64/2])o(e,Rt.x0,Ft-1,_-3,Rt.x1,Wt-1.6,_+3)}for(let[c,h]of r)Ee(s,c,h,400);return s.traverse(c=>{c instanceof St&&(c.castShadow=!0,c.receiveShadow=!0)}),Ar(-(Rt.z1+4),Rt.x0+.5,-(Rt.z0-14),Rt.x1+.1,Wt),s}var po={kept:0,dropped:0,trees:[]};function el(s,t,e=()=>!0){let n=kt(91),i=[],r=s.riverN.offset(19,2);for(let m=r.project(-60,-50).s;m<r.project(330,120).s;m+=13+n()*9){let g=r.at(m);i.push({x:g.x,z:g.z,h:6+n()*4,w:2.2+n()*1.6,tone:n()<.35?"autumn":"green"})}{let m=s.sotobori.offset(9.8,2);for(let g=m.project(-10,-40).s;g<m.len;g+=12+n()*6){let v=m.at(g);if(v.x>330)break;i.push({x:v.x,z:v.z,h:6+n()*3,w:2+n()*1.4,tone:n()<.3?"autumn":"green"})}}for(let m=-5;m<110;m+=3.2)for(let g=-45;g<30;g+=3.2){let v=m+(n()-.5)*2.4,y=g+(n()-.5)*2.4,S=s.maruB.project(v,y),_=s.maruA.project(v,y),x=s.sotobori.project(v,y);if(S.dist>40||x.dist>40)continue;let M=Math.min(Math.abs(_.lat),Math.abs(S.lat))>4.5&&S.lat>0==_.lat>0,b=s.riverN.project(v,y);if(!M||x.lat>-6.5||b.lat<1.5||t.height(v,y)<4.5)continue;let T=n()<.12;i.push({x:v,z:y,h:T?6+n()*4:1.4+n()*1.8,w:T?2.6+n()*1.5:1.4+n()*1.4,tone:n()<.2?"autumn":T?"green":"dark"})}let o=s.maruB.offset(7,2);for(let m=o.project(40,-14).s;m<o.project(75,25).s;m+=9+n()*8){let g=o.at(m);i.push({x:g.x,z:g.z,h:1.2+n()*1.5,w:1.5+n()*1.5,tone:n()<.25?"autumn":"dark"})}for(let[m,g]of[[-30,62],[-18,66],[40,70],[70,78],[100,92]])i.push({x:m,z:g,h:7+n()*4,w:3+n()*2,tone:"green"});for(let[m,g,v,y,S]of[[85,-6,11,5,"green"],[66,-12,8,3.5,"autumn"]]){let _=null,x=1e9;for(let M=-12;M<=12;M+=1.5)for(let b=-12;b<=12;b+=1.5){let T=Math.hypot(M,b);T<x&&e(m+M,g+b,1.5)&&(x=T,_=[m+M,g+b])}_&&i.push({x:_[0],z:_[1],h:v,w:y,tone:S})}let a=i.length;for(let m=i.length-1;m>=0;m--)e(i[m].x,i[m].z,1)||i.splice(m,1);po.kept=i.length,po.dropped=a-i.length,po.trees=i.map(m=>[m.x,m.z]);let l=[[],[],[],[]],u=[[],[],[],[]],c=[],h=new Ht(.09,.16,1,6);h.translate(0,.5,0);for(let m of i){let g=m.x>-12&&m.x<82&&m.h<7?lt-.4+Math.max(0,t.height(m.x,m.z)-lt)*.5:t.height(m.x,m.z);c.push(pi(h,m.x,g,m.z,1.6,m.h*.55,1.6));let v=m.tone==="autumn"?u:l,y=10+Math.floor(n()*7);for(let S=0;S<y;S++){let _=n()*6.283,x=.45+n()*.45,M=m.w*(.35+n()*.6),b=m.x+Math.cos(_)*M,T=m.z+Math.sin(_)*M,A=g+m.h*x,w=Math.hypot(M,m.h*x-m.h*.45),E=new Ht(.03,.07,w,5);E.translate(0,w/2,0),c.push(pi(E,m.x,g+m.h*.45,m.z,1,1,1,-_,-Math.atan2(M,m.h*x-m.h*.45)));let R=m.w*(.22+n()*.25),I=m.h*(.1+n()*.12),P=[[],[],[],[]];Oa(P,n,b,A-I*.3,T,R,I,R*(.7+n()*.5));let N=m.tone==="autumn"?.35:.75;P.forEach((C,U)=>{for(let L of C)n()<N&&v[U].push(L)});for(let C=0;C<4;C++){let U=new Ht(.012,.025,R*.6,4);U.translate(0,R*.3,0),c.push(pi(U,b,A-I*.2,T,1,1,1,n()*6.28,(n()-.5)*2.2))}}}let f=new zt,d=[2372380,3821354,5203510,6781002],p=[4863526,7228464,9070136,8024134];return l.forEach((m,g)=>Er(f,ro(d[g]),m)),u.forEach((m,g)=>Er(f,ro(p[g]),m)),Er(f,new qt({color:3879208,roughness:.9}),c),f.traverse(m=>{m instanceof St&&(m.castShadow=!0,m.receiveShadow=!0)}),f}var Nr={trunk:15,primary:14,secondary:12,tertiary:9,unclassified:6,residential:5.5,living_street:4.5,service:3.5,pedestrian:5};function nl(s,t,e,n){let i=new zt,r=ot(15658214,{map:"asphalt_02",rough:.92}),o=ot(12434098,{rough:.8}),a=ot(14211282,{rough:.5,metal:.3}),l=[],u=[],c=[],h=[],f=[];for(let d of s.roads){let p=Nr[d.k];if(!p||d.bridge)continue;let m=(d.id===254325088?t.sotobori.pts:d.g).filter(x=>Math.hypot(x[0],x[1])<700);if(m.length<2)continue;let g=new be(m);if(g.len<4)continue;let v=d.id===254325088,y=x=>{let M=g.at(x),b=e.height(M.x,M.z);return(v&&M.x>-15&&M.x<85?t.sbY(M.x,M.z):b)+.06},S=-1,_=x=>{if(S>=0&&x-S>2){if(l.push(vt(g,[[p/2,0],[-p/2,0]],y,{s0:S,s1:x,step:3,tile:6})),p>=9)for(let M of[p/2-.4,-(p/2-.4)])u.push(vt(g,[[M+.08,.01],[M-.08,.01]],y,{s0:S,s1:x,step:3}));if(p>=8)for(let M=S+2;M+5<x;M+=10)u.push(vt(g,[[.07,.012],[-.07,.012]],y,{s0:M,s1:M+5,step:2.5}));if(p>=6)for(let M of[1,-1]){let b=M*p/2,T=M>0?[[b+.22,-.05],[b+.22,.15],[b,.15],[b,-.05]]:[[b,-.05],[b,.15],[b-.22,.15],[b-.22,-.05]];h.push(vt(g,T,y,{s0:S,s1:x,step:3}))}for(let M=S+7;M<x;M+=23+M*7.3%11){let b=g.at(M),T=(M*3.1%1-.5)*p*.5,A=new Ht(.32,.32,.02,14);A.translate(b.x+b.dz*T,y(M)+.012,b.z-b.dx*T),f.push(A.toNonIndexed())}if(p>=6){for(let[M,b]of[[S,1],[x,-1]])if(!(x-S<30))for(let T=-p/2+.6;T<p/2-.5;T+=.9)u.push(vt(g,[[T+.225,.013],[T-.225,.013]],y,{s0:M+b*3.5-1.5,s1:M+b*3.5+1.5,step:1.5}))}}S=-1};for(let x=0;x<=g.len;x+=2){let M=g.at(x);n(M.x,M.z)?_(x):S<0&&(S=x)}_(g.len);for(let x=0;x<=g.len;x+=2){let M=g.at(x);if(Math.hypot(M.x,M.z)>300||n(M.x,M.z))continue;let b=Math.min(p,8)/2,T=d.id===254325088&&M.x>-15&&M.x<85?t.sbY(M.x,M.z):e.height(M.x,M.z);Ar(-M.z-b,M.x-b,-M.z+b,M.x+b,T)}}{let d=t.riverN.offset(13.5,2),p=d.project(-60,-40).s,m=d.project(-8,-40).s,g=v=>{let y=d.at(v);return e.height(y.x,y.z)};for(let v of[.75,.4])c.push(vt(d,[[.04,v-.05],[.04,v+.05],[-.04,v+.05],[-.04,v-.05]],g,{s0:p,s1:m,step:2,closed:!0}));for(let v of ve(d,2,p,m)){let y=new Tt(.08,.85,.08);y.translate(v.x,g(v.s)+.42,v.z),c.push(y.toNonIndexed())}}return Ee(i,r,l,300),Ee(i,o,u,300),Ee(i,a,c,300),Ee(i,ot(10262672,{rough:.8}),h,300),Ee(i,ot(3815734,{rough:.6,metal:.4}),f,300),i.traverse(d=>{d instanceof St&&(d.receiveShadow=!0,d.castShadow=!1)}),i}var il={jr:[[1.36,.98],[1.42,1.1],[1.468,1.45],[1.475,1.9],[1.466,2.5],[1.44,3],[1.39,3.22],[1.28,3.4],[1.08,3.53],[.7,3.62],[.3,3.66],[0,3.67]],maru:[[1.34,.98],[1.38,1.08],[1.395,1.5],[1.398,2.4],[1.385,2.95],[1.34,3.18],[1.22,3.34],[1,3.44],[.6,3.5],[.25,3.53],[0,3.535]]},rl={jr:3.22,maru:3.18},mo={jr:1.475,maru:1.398},sl=s=>s==="maru"?il.maru:il.jr,xi=s=>s==="maru"?"maru":"jr";function ol(s){let t=0;for(let e=1;e<s.length;e++)t+=Math.hypot(s[e][0]-s[e-1][0],s[e][1]-s[e-1][1]);return t}function Xf(s){let t=[s[0]];for(let e=1;e<s.length;e++){let[n,i]=s[e-1],[r,o]=s[e],a=Math.max(1,Math.ceil(Math.hypot(r-n,o-i)/.16));for(let l=1;l<=a;l++)t.push([n+(r-n)*l/a,i+(o-i)*l/a])}return t}var al={chuo:"#ec6a1c",sobu:"#f5c81a"},ll=s=>s==="maru"?18:20,qf=(s,t)=>s==="maru"?t?[-5.9,-.3,4.95]:[-5.9,0,5.9]:[-7,-2.35,2.35,7];function Yf(s,t,e){let n=Math.min(1,Math.abs(t)/mo[xi(s)]);if(s==="maru"){let a=.85*(1-Math.sqrt(Math.max(0,1-n*n))),l=Math.max(0,(e-2.9)/.64),u=.42*(1-Math.sqrt(Math.max(0,1-l*l)));return .62-a-u-Math.max(0,e-1.4)*.07-Math.max(0,1.15-e)*.35}let i=.3*(1-Math.sqrt(Math.max(0,1-Math.pow(n,6))))+.06*n*n,r=Math.max(0,(e-3.2)/.47),o=.28*(1-Math.sqrt(Math.max(0,1-r*r)));return .32-i-o-Math.max(0,e-2)*.12-Math.max(0,1.2-e)*.2}function Dr(s,t,e,n,i,r,o,a,l="#0e1113"){n<t&&([t,n]=[n,t]),s.fillStyle=l,s.beginPath(),s.roundRect(t-4*o,e-4*o,n-t+8*o,i-e+8*o,r+3*o),s.fill(),s.save(),s.beginPath(),s.roundRect(t,e,n-t,i-e,r),s.clip();let u=s.createLinearGradient(0,e,0,i);u.addColorStop(0,"#3c464a"),u.addColorStop(.5,"#283034"),u.addColorStop(1,"#1a2124"),s.fillStyle=u,s.fillRect(t,e,n-t,i-e),s.fillStyle="rgba(150,170,175,.32)",s.fillRect(t,e+(i-e)*.2,n-t,(i-e)*.42),s.fillStyle="rgba(255,250,235,.6)",s.fillRect(t,e+2*o,n-t,3.5*o);for(let h=t+7*o;h<n-4*o;h+=13*o)s.fillStyle="rgba(20,22,24,.7)",s.fillRect(h,e+7*o,1.4*o,9*o),s.beginPath(),s.arc(h+.7*o,e+19*o,2.6*o,0,7),s.strokeStyle="rgba(30,30,30,.7)",s.lineWidth=1.1*o,s.stroke();s.fillStyle=a,s.fillRect(t,i-(i-e)*.2,n-t,(i-e)*.2);let c=s.createLinearGradient(t,e,n,i);c.addColorStop(0,"rgba(225,235,242,.34)"),c.addColorStop(.45,"rgba(225,235,242,.08)"),c.addColorStop(.6,"rgba(225,235,242,.16)"),c.addColorStop(1,"rgba(225,235,242,0)"),s.fillStyle=c,s.fillRect(t,e,n-t,i-e),s.restore()}function $f(s,t){let e=sl(s),n=ol(e),i=ll(s),r=s==="maru",o=Zt(4096,1024,(a,l,u)=>{let c=l/2048,h=kt(s.length*13+(t?5:0)),f=b=>{let T=0;for(let A=1;A<e.length;A++){let[w,E]=e[A-1],[R,I]=e[A],P=Math.hypot(R-w,I-E);if(b<=I){T+=P*Math.max(0,Math.min(1,(b-E)/(I-E)));break}T+=P}return u-T/n*u},d=b=>(b/i+.5)*l,p=rl[xi(s)],m=qf(s,t),g=r?.64:.67,v=r?"rgba(150,40,50,.8)":s==="chuo"?"rgba(170,60,40,.75)":"rgba(60,90,140,.75)";if(r){let b=a.createLinearGradient(0,f(3.15),0,f(1));b.addColorStop(0,"#d72d24"),b.addColorStop(.55,"#c9261e"),b.addColorStop(1,"#b0201a"),a.fillStyle=b,a.fillRect(0,0,l,u),a.fillStyle="#5a5754",a.fillRect(0,0,l,f(p));for(let T=0;T<300;T++)a.fillStyle=`rgba(60,60,58,${.03+h()*.05})`,a.fillRect(h()*l,h()*f(p),20+h()*200,2+h()*6)}else{let b=a.createLinearGradient(0,f(3.2),0,f(1));b.addColorStop(0,"#d9dcde"),b.addColorStop(.3,"#c6cacd"),b.addColorStop(.48,"#d6d9db"),b.addColorStop(.62,"#bfc3c6"),b.addColorStop(1,"#a9adb0"),a.fillStyle=b,a.fillRect(0,0,l,u);for(let T=0;T<5e3;T++)a.fillStyle=`rgba(${h()<.5?"255,255,255":"70,72,74"},${.025+h()*.045})`,a.fillRect(h()*l,h()*u,40+h()*300,c*.8);for(let T=-i/2+1.6;T<i/2;T+=2.4)a.fillStyle="rgba(60,62,64,.10)",a.fillRect(d(T),f(3.15),1.2*c,f(1.05)-f(3.15));a.fillStyle="#8e9295",a.fillRect(0,0,l,f(p));for(let T=0;T<300;T++)a.fillStyle=`rgba(50,50,48,${.03+h()*.05})`,a.fillRect(h()*l,h()*f(p),20+h()*200,2+h()*6)}a.fillStyle="rgba(30,30,30,.4)",a.fillRect(0,f(p),l,2.5*c);let y=r?2.88:2.86,S=r?1.96:1.92,_=[-i/2+(r?1.75:.7),i/2-(t?r?2.35:2.6:r?1.75:.7)],x=[_[0],...m.flatMap(b=>[b-g-.32,b+g+.32]),_[1]];for(let b=0;b<x.length;b+=2){let T=x[b]+.2,A=x[b+1]-.2;if(A-T<.45)continue;let w=Math.max(1,Math.round((A-T)/1.75));for(let E=0;E<w;E++){let R=T+(A-T)*E/w+(E?.07:0),I=T+(A-T)*(E+1)/w-(E<w-1?.07:0);Dr(a,d(R),f(y),d(I),f(S),(r?9:5)*c,c,v)}}for(let b of m){let T=d(b-g),A=d(b+g),w=f(r?3:3.08),E=f(1);if(a.fillStyle=r?"#c4241d":"#bcc0c3",a.fillRect(T,w,A-T,E-w),!r){let R=a.createLinearGradient(T,0,A,0);R.addColorStop(0,"rgba(255,255,255,.08)"),R.addColorStop(.5,"rgba(0,0,0,.06)"),R.addColorStop(1,"rgba(255,255,255,.08)"),a.fillStyle=R,a.fillRect(T,w,A-T,E-w)}a.strokeStyle="rgba(20,20,20,.8)",a.lineWidth=2.4*c,a.strokeRect(T,w,A-T,E-w),a.lineWidth=2*c,a.beginPath(),a.moveTo((T+A)/2,w),a.lineTo((T+A)/2,E),a.stroke();for(let R of[-1,1])Dr(a,d(b+R*g*.5-.15),f(r?2.92:2.88),d(b+R*g*.5+.15),f(r?1.6:1.7),5*c,c,v)}if(r){let b=f(3.115),T=f(3.025);a.fillStyle="#f4f2ec",a.fillRect(0,b,l,T-b),a.strokeStyle="#c9261e",a.lineWidth=1.5*c,a.beginPath();for(let A=0;A<=l;A+=2){let w=(b+T)/2+Math.sin(A/l*i/.5*Math.PI*2)*(T-b)*.26;A?a.lineTo(A,w):a.moveTo(A,w)}a.stroke();for(let A of[-i/2+.95,...t?[]:[i/2-.95]]){let w=d(A),E=f(2.42),R=(f(2.18)-f(2.66))/2;a.fillStyle="#e8e6e0",a.beginPath(),a.arc(w,E,R+7*c,0,7),a.fill(),a.fillStyle="#0f1214",a.beginPath(),a.arc(w,E,R+3*c,0,7),a.fill();let I=a.createLinearGradient(w-R,E-R,w+R,E+R);I.addColorStop(0,"#5c6a70"),I.addColorStop(.5,"#283236"),I.addColorStop(1,"#1a2023"),a.fillStyle=I,a.beginPath(),a.arc(w,E,R,0,7),a.fill()}if(t){let A=i/2-1.15;a.fillStyle="#0e1012",a.beginPath(),a.roundRect(d(A),f(3.28),l-d(A)+60*c,f(1.34)-f(3.28),[80*c,0,0,80*c]),a.fill();let w=a.createLinearGradient(0,f(3),0,f(2));w.addColorStop(0,"#55636b"),w.addColorStop(.5,"#232d33"),w.addColorStop(1,"#151b1f"),a.fillStyle=w,a.beginPath(),a.roundRect(d(A+.28),f(2.98),l-d(A+.28)+40*c,f(2.02)-f(2.98),[50*c,0,0,50*c]),a.fill();let E=i/2-1.5,R=d(E-.27),I=d(E+.27);a.strokeStyle="rgba(20,20,20,.8)",a.lineWidth=2.4*c,a.beginPath(),a.roundRect(R,f(3),I-R,f(1.05)-f(3),8*c),a.stroke(),Dr(a,d(E-.19),f(2.88),d(E+.19),f(2.1),8*c,c,v),a.fillStyle="#cfd1d2",a.fillRect(I+6*c,f(2.2),4*c,f(1.4)-f(2.2)),a.fillStyle="#f4f2ec",a.beginPath(),a.moveTo(d(i/2-3.15),f(3.11)),a.lineTo(d(i/2-2.8),f(3.11)),a.bezierCurveTo(d(i/2-2.6),f(2.4),d(i/2-2.1),f(1.6),d(i/2-1.95),f(.98)),a.lineTo(d(i/2-2.75),f(.98)),a.bezierCurveTo(d(i/2-2.85),f(1.6),d(i/2-3.05),f(2.4),d(i/2-3.15),f(3.11)),a.fill(),a.strokeStyle="#f4f2ec",a.lineWidth=5*c,a.beginPath(),a.moveTo(d(i/2-3.4),f(3.07)),a.bezierCurveTo(d(i/2-3.32),f(2.4),d(i/2-3.1),f(1.6),d(i/2-3),f(.98)),a.stroke()}}else{let b=al[s];if(a.fillStyle=b,a.fillRect(0,f(1.86),l,f(1.64)-f(1.86)),a.fillStyle="rgba(255,255,255,.18)",a.fillRect(0,f(1.86),l,2*c),a.fillStyle=b,a.fillRect(0,f(3.08),l,f(2.99)-f(3.08)),a.fillStyle="#141617",a.fillRect(d(m[1]+1.2),f(3.04),70*c,f(2.9)-f(3.04)),a.fillStyle="rgba(255,170,60,.85)",a.fillRect(d(m[1]+1.2)+8*c,f(3),50*c,4*c),t){let T=i/2-.75;a.fillStyle="#0e1012",a.fillRect(d(T),f(3.12),l,f(1.95)-f(3.12));let A=i/2-1.6,w=d(A-.3),E=d(A+.3);a.strokeStyle="rgba(20,20,20,.75)",a.lineWidth=2.4*c,a.strokeRect(w,f(3.05),E-w,f(1.05)-f(3.05)),Dr(a,d(A-.22),f(2.86),d(A+.22),f(2.1),5*c,c,v)}}a.fillStyle="rgba(25,25,25,.45)",a.fillRect(0,f(1.02),l,3*c);let M=a.createLinearGradient(0,f(1.45),0,f(.98));M.addColorStop(0,"rgba(70,58,48,0)"),M.addColorStop(1,"rgba(70,58,48,.32)"),a.fillStyle=M,a.fillRect(0,f(1.45),l,f(.98)-f(1.45)),Jt(a,l,u,{streaks:.35,stains:.25,rust:.05,seed:71+s.length})},{rough:r?.3:.2,metal:r?.08:.5,clean:!0});return o.map.userData.maxTex=4096,o.map.anisotropy=8,o}function Zf(s){return Zt(1024,1024,(t,e,n)=>{let i=e/512,r=mo[xi(s)],o=l=>(l/(2*r)+.5)*e,a=l=>n-(l-.95)/2.75*n;if(s==="maru"){let l=t.createLinearGradient(0,a(3.5),0,a(1));l.addColorStop(0,"#d42c23"),l.addColorStop(1,"#b3211b"),t.fillStyle=l,t.fillRect(0,0,e,n),t.fillStyle="#5a5754",t.fillRect(0,0,e,a(3.5)),t.fillStyle="#0e1012",t.beginPath(),t.roundRect(o(-1.36),a(3.4),o(1.36)-o(-1.36),a(1.3)-a(3.4),[170*i,170*i,110*i,110*i]),t.fill();let u=t.createLinearGradient(0,a(3),0,a(2));u.addColorStop(0,"#62717a"),u.addColorStop(.35,"#2c3840"),u.addColorStop(1,"#141a1e"),t.fillStyle=u,t.beginPath(),t.roundRect(o(-1.14),a(3),o(1.14)-o(-1.14),a(2.02)-a(3),[110*i,110*i,40*i,40*i]),t.fill(),t.fillStyle="rgba(0,0,0,.6)",t.fillRect(o(-.42),a(3),5*i,a(2.02)-a(3)),t.fillStyle="rgba(230,238,245,.18)",t.beginPath(),t.ellipse(o(-.4),a(2.8),110*i,34*i,-.15,0,7),t.fill(),t.fillStyle="#050607",t.fillRect(o(-.75),a(3.24),o(.75)-o(-.75),a(3.05)-a(3.24)),t.fillStyle="#ffb43a",t.font=`700 ${20*i}px ${Sr}`,t.textAlign="center",t.fillText("\u6C60\u888B",o(.25),a(3.09)),t.fillStyle="#ff8a2a",t.font=`700 ${14*i}px ${Sr}`,t.fillText("A",o(-.55),a(3.09));for(let h of[-1,1]){t.fillStyle="#24272a",t.beginPath(),t.roundRect(o(h*.98)-34*i,a(1.58)-13*i,68*i,26*i,12*i),t.fill();for(let f of[-1,1])t.fillStyle="#fffbe8",t.beginPath(),t.arc(o(h*.98)+f*12*i,a(1.58),7.5*i,0,7),t.fill();t.fillStyle="#5a1210",t.beginPath(),t.arc(o(h*.72),a(1.58),6*i,0,7),t.fill()}t.fillStyle="#e9e7e2",t.fillRect(o(-.18),a(1.25),o(.18)-o(-.18),4*i);let c=t.createLinearGradient(0,a(1.3),0,a(.95));c.addColorStop(0,"rgba(60,45,35,0)"),c.addColorStop(1,"rgba(40,30,25,.45)"),t.fillStyle=c,t.fillRect(0,a(1.3),e,a(.95)-a(1.3))}else{t.fillStyle="#cfd2d4",t.fillRect(0,0,e,n),t.fillStyle="#8e9295",t.fillRect(0,0,e,a(3.5)),t.fillStyle="#101315",t.beginPath(),t.roundRect(o(-1.42),a(3.42),o(1.42)-o(-1.42),a(1.95)-a(3.42),30*i),t.fill();let l=t.createLinearGradient(0,a(3.2),0,a(2.1));l.addColorStop(0,"#5a6870"),l.addColorStop(.45,"#25303a"),l.addColorStop(1,"#141a1d"),t.fillStyle=l,t.fillRect(o(-1.3),a(3.12),o(1.3)-o(-1.3),a(2.05)-a(3.12)),t.fillStyle="#0a0b0c",t.fillRect(o(-.36),a(3.12),o(.36)-o(-.36),a(2.05)-a(3.12)),t.fillStyle="rgba(60,72,80,.8)",t.fillRect(o(-.3),a(3),o(.3)-o(-.3),a(2.3)-a(3)),t.fillStyle="#050607",t.fillRect(o(-.78),a(3.37),o(.78)-o(-.78),a(3.17)-a(3.37)),t.fillStyle=s==="chuo"?"#ff8a2a":"#ffd23a",t.font=`700 ${20*i}px ${Sr}`,t.textAlign="center",t.fillText(s==="chuo"?"\u5FEB\u901F":"\u5404\u99C5\u505C\u8ECA",o(0),a(3.21)),t.fillStyle=al[s],t.fillRect(0,a(1.95),e,a(1.62)-a(1.95));for(let c of[-1,1])t.fillStyle="#1d1f21",t.beginPath(),t.roundRect(o(c*1.02)-34*i,a(1.47)-13*i,68*i,26*i,6*i),t.fill(),t.fillStyle="#fff6dc",t.fillRect(o(c*1.02)-26*i,a(1.47)-7*i,28*i,14*i),t.fillStyle="#6a1512",t.fillRect(o(c*1.02)+8*i,a(1.47)-6*i,16*i,12*i);let u=t.createLinearGradient(0,a(1.4),0,a(.95));u.addColorStop(0,"rgba(60,50,40,0)"),u.addColorStop(1,"rgba(50,42,35,.4)"),t.fillStyle=u,t.fillRect(0,a(1.4),e,a(.95)-a(1.4))}Jt(t,e,n,{streaks:.3,stains:.2,seed:81})},{rough:s==="maru"?.3:.32,metal:s==="maru"?.08:.3,clean:!0})}function cl(s,t){let e=sl(s),n=Xf(e),i=ol(e),r=ll(s),o=r-.5,a=o/2,l=s==="maru",u=rl[xi(s)],c=mo[xi(s)],h=new zt,f=new Map,d=(b,T)=>{T.attributes.uv||T.setAttribute("uv",new tt(new Float32Array(T.attributes.position.count*2),2));let A=f.get(b);A||(A=[],f.set(b,A)),A.push(T.index?T.toNonIndexed():T)},p=(b,T,A,w,E,R,I,P=0)=>{let N=new Tt(E,R,I);P&&N.rotateX(P),N.translate(T,A,w),d(b,N)},m=(b,T,A,w,E,R,I,P)=>{let N=new xe,C=E/2-P,U=I/2-P;N.moveTo(-C,-I/2),N.lineTo(C,-I/2),N.absarc(C,-U,P,-Math.PI/2,0,!1),N.lineTo(E/2,U),N.absarc(C,U,P,0,Math.PI/2,!1),N.lineTo(-C,I/2),N.absarc(-C,U,P,Math.PI/2,Math.PI,!1),N.lineTo(-E/2,-U),N.absarc(-C,-U,P,Math.PI,Math.PI*1.5,!1);let L=new Ae(N,{depth:R,bevelEnabled:!0,bevelSize:Math.min(.04,R*.3),bevelThickness:Math.min(.04,R*.3),bevelSegments:2,curveSegments:4});L.rotateX(-Math.PI/2),L.translate(T,A-R/2,w),d(b,L)},g=(b,T,A,w,E,R,I,P=12)=>{let N=new Ht(E,E,R,P);I==="x"?N.rotateZ(Math.PI/2):I==="z"&&N.rotateX(Math.PI/2),N.translate(T,A,w),d(b,N)},v=(b,T,A,w,E)=>{let R=[],I=[],P=[];for(let Z=0;Z<T;Z++)for(let j=0;j<b;j++){let V=A(j,Z);R.push(V[0],V[1],V[2]),I.push(V[3],V[4])}for(let Z=0;Z+1<T;Z++)for(let j=0;j+1<b;j++){let V=Z*b+j,dt=V+1,mt=V+b,Ot=mt+1;P.push(V,dt,Ot,V,Ot,mt)}let N=new yt;N.setAttribute("position",new tt(R,3)),N.setAttribute("uv",new tt(I,2)),N.setIndex(P),N.computeVertexNormals();let C=0,U=N.attributes.normal,L=N.attributes.position,F=new D,q=new D;for(let Z=0;Z<U.count;Z++)F.fromBufferAttribute(L,Z),q.fromBufferAttribute(U,Z),C+=Math.sign(E(F,q));if(C<0){for(let Z=0;Z<P.length;Z+=3){let j=P[Z+1];P[Z+1]=P[Z+2],P[Z+2]=j}N.setIndex(P),N.computeVertexNormals()}d(w,N)},y=$f(s,t),S=ot(l?5920596:9080465,{rough:.6,metal:l?.15:.35}),_=(b,T,A)=>A>0&&t?a+Yf(s,b,T):A*a;{let b=[0];for(let w=1;w<n.length;w++)b.push(b[w-1]+Math.hypot(n[w][0]-n[w-1][0],n[w][1]-n[w-1][1]));let T=n.findIndex(w=>w[1]>=u-.01),A=4;for(let w of[1,-1])for(let[E,R,I]of[[0,T,y],[T,n.length-1,S]])v(A+1,R-E+1,(P,N)=>{let C=n[E+N],U=P/A,L=U<=0?_(C[0],C[1],-1):U>=1?_(C[0],C[1],1):-a+o*U;return[w*C[0],C[1],L,L/r+.5,b[E+N]/i]},I,(P,N)=>N.x*P.x+N.y*(P.y-2))}let x=ot(l?12067613:11843771,{rough:.45,metal:l?.1:.5}),M=Zf(s);for(let b of[-1,1])if(t&&b>0){v(23,n.length,(E,R)=>{let[I,P]=n[R],N=I*(-1+2*E/22);return[N,P,_(N,P,1),N/(2*c)+.5,(P-.95)/2.75]},M,(E,R)=>R.z);let w=ot(2763822,{rough:.6,metal:.4});l?(v(23,2,(E,R)=>{let I=n[0][0]*.92*(-1+2*E/22);return[I,R?1:.42,_(I,1,1)-.06-(1-R)*.05,0,0]},w,(E,R)=>R.z),p(ot(3815478,{rough:.5,metal:.6}),0,.78,a+.55,.28,.2,.5)):(p(w,0,.6,a+.12,2.4,.5,.1,.3),p(ot(3815478,{rough:.5,metal:.6}),0,.82,a+.35,.3,.22,.55));for(let E of[-1,1])p(ot(1118481),E*.55,2.12,_(E*.55,2.12,1)+.02,.03,.5,.02)}else{let A=[...e.map(([N,C])=>[-N,C]),...[...e].reverse().map(([N,C])=>[N,C])];A.push(A[0]);let w=[],E=[],R=0,I=2.2;for(let N=0;N+1<A.length;N++){let C=A[N],U=A[N+1],L=[C,U,[R,I]],F=b>0?[0,1,2]:[0,2,1];for(let q of F){let Z=L[q];w.push(Z[0],Z[1],b*a),E.push(0,0)}}for(let N=0;N<w.length;N+=9){let C=w[N+3]-w[N],U=w[N+4]-w[N+1],L=w[N+6]-w[N],F=w[N+7]-w[N+1];if((C*F-U*L)*b<0)for(let q=0;q<3;q++){let Z=w[N+3+q];w[N+3+q]=w[N+6+q],w[N+6+q]=Z}}let P=new yt;P.setAttribute("position",new tt(w,3)),P.setAttribute("uv",new tt(E,2)),P.computeVertexNormals(),d(x,P),p(ot(1842462,{rough:.9}),0,2,b*(a+.12),1.05,2.05,.24);for(let N=0;N<4;N++)p(ot(2895150,{rough:.8}),0,2,b*(a+.03+N*.055),1.09,2.09,.015)}{let b=e[e.length-1][1];if(l){let T=ot(8224897,{rough:.6,metal:.2}),A=ot(6975089,{rough:.6,metal:.3});for(let w of[-4.4,4.4]){m(T,0,b+.08,w,1.9,.16,3.3,.35);for(let E=-5;E<=5;E++)p(A,0,b+.165,w+E*.26,1.4,.01,.07)}}else{let T=ot(12172736,{rough:.45,metal:.55}),A=ot(4869713,{rough:.6,metal:.4});for(let w of[-4.6,4.6]){m(T,0,b+.14,w,1.9,.28,2.6,.2);for(let E of[-1,1])g(A,E*.45,b+.29,w,.32,.03,"y",16)}}for(let T of[-1,1])p(ot(7238261,{rough:.5,metal:.6}),T*(e[5][0]-.02),u,0,.05,.05,o);if(!l&&!t){let T=ot(3948353,{rough:.5,metal:.6}),A=ot(14078664,{rough:.4}),w=1.2;for(let I of[-1,1])g(A,I*.5,b+.12,w,.08,.22,"y",8);p(T,0,b+.26,w,1.2,.06,.6);let E=(I,P,N,C,U,L,F)=>{let q=new D(I,P,N),Z=new D(C,U,L),j=q.distanceTo(Z),V=new Ht(F,F,j,6);V.applyQuaternion(new Qt().setFromUnitVectors(new D(0,1,0),Z.clone().sub(q).normalize())),V.translate((I+C)/2,(P+U)/2,(N+L)/2),d(T,V)},R=4.95;E(0,b+.3,w-.3,0,b+.85,w+.9,.05),E(0,b+.85,w+.9,0,R-.05,w-.2,.035),p(T,0,R,w-.2,1.8,.05,.1),p(T,0,R-.06,w-.2,1.4,.04,.3)}}{let b=ot(1513498,{rough:.85}),T=ot(5001041,{rough:.6,metal:.4}),A=ot(2763564,{rough:.7,metal:.3});p(b,0,.94,0,2.5,.1,o-6.4);let w=kt(s.length*3+(t?1:0));for(let E=-a+4.6;E<a-4.6;){let R=.8+w()*1.8,I=(w()<.5?-1:1)*(.55+w()*.35);p(w()<.5?T:A,I,.68,E+R/2,.7+w()*.4,.45+w()*.15,R),E+=R+.2+w()*.6}l&&p(ot(3948096,{rough:.6,metal:.3}),0,.9,0,e[0][0]*2-.04,.16,o-5.6)}{let b=ot(2960169,{rough:.6,metal:.5}),T=ot(3814448,{rough:.4,metal:.7}),A=ot(10131606,{rough:.25,metal:.9}),w=ot(4867908,{rough:.5,metal:.5}),E=l?.7175:.5335;for(let R of[-a+2.6,a-2.6]){for(let I of[-1,1]){p(b,I*(E+.3),.62,R,.14,.22,2.5);for(let P of[-1.05,1.05])p(b,I*(E+.3),.46,R+P,.2,.24,.36),g(w,I*(E+.3),.66,R+P,.09,.22,"y",8),g(T,I*(E+.02),.43,R+P,.43,.1,"x",18),g(A,I*E,.43,R+P,.43,.04,"x",18);l&&(p(b,I*1.25,.45,R,.5,.08,.35),p(ot(5920336,{rough:.5,metal:.6}),I*1.45,.22,R,.3,.05,.4))}for(let I of[-1.05,1.05])g(b,0,.43,R+I,.08,2*E,"x",8);p(b,0,.78,R,2,.16,.5)}}for(let[b,T]of f){let A=sn(T.map(w=>{let E=w.clone();for(let R of Object.keys(E.attributes))R!=="position"&&R!=="normal"&&R!=="uv"&&E.deleteAttribute(R);return E}),!1);A&&h.add(new St(A,b))}return h.traverse(b=>{b instanceof St&&(b.castShadow=!0,b.receiveShadow=!0)}),{name:s+(t?"_cab":""),kind:s,cab:t,len:r,group:h}}function Ur(s,t,e,n,i,r,o){let a=n*n/(2*i),l=n/i;return u=>{let c=u-r;if(c<-l){let m=t-a+(c+l)*n;return m<s?null:m}if(c<0){let m=c+l;return t-a+n*m-.5*i*m*m}if(c<o)return t;let h=c-o,f=22,d=f/i,p=h<d?t+.5*i*h*h:t+.5*i*d*d+f*(h-d);return p>e?null:p}}function ul(s){let e=(x,M)=>{let b=0,T=x.len;for(let A=0;A<40;A++){let w=(b+T)/2;x.at(w).x<M?b=w:T=w}return(b+T)/2},n=(x,M)=>{let b=0,T=x.len;for(let A=0;A<40;A++){let w=(b+T)/2;x.at(w).x>M?b=w:T=w}return(b+T)/2},i=s.maruA.reversed(),r=s.maruB,o=n(i,zn),a=n(i,kn),l=e(r,zn),u=e(r,kn),c=e(r,51)+108+5*.5,h=x=>{let M=c+11*x;return M<l-30||M>u+150?null:M},f=x=>{let M=x-78,b=a-20+(M>0?8*M+.12*M*M:8*M);return b<a-150||b>o+150?null:b},d=s.chuoN,p=s.chuoS.reversed(),m=s.sobuA,g=s.sobuB.reversed(),v=x=>M=>ae(x.at(M).x),y=x=>M=>Bn(x.at(M).x),S=[{kind:"maru",path:i,y:()=>lt,cars:6,len:18,gap:.5,visible:x=>x>a-16&&x<o+16,head:f},{kind:"maru",path:r,y:()=>lt,cars:6,len:18,gap:.5,visible:x=>x>l-16&&x<u+16,head:h},{kind:"chuo",path:d,y:v(d),cars:10,len:20,gap:.5,head:Ur(e(d,-420),e(d,64),e(d,1200),16,1,-55,35)},{kind:"chuo",path:p,y:v(p),cars:10,len:20,gap:.5,head:Ur(n(p,900),n(p,-128),n(p,-700),16,1,55,35)},{kind:"sobu",path:m,y:y(m),cars:10,len:20,gap:.5,head:Ur(e(m,-420),e(m,62),e(m,1500),16,.9,-62,35)},{kind:"sobu",path:g,y:y(g),cars:10,len:20,gap:.5,head:Ur(n(g,1100),n(g,-128),n(g,-700),15,.9,100,30)}],_=[...S];for(let x of S)if(x.kind!=="maru"){let M=x.head;_.push({...x,head:b=>M(b-150/2)})}return{runs:_,period:150}}function hl(s,t){let e=[];for(let n of s.runs){let i=(t%s.period+s.period)%s.period;for(let r of[i-s.period,i,i+s.period]){let o=n.head(r);if(o!==null)for(let a=0;a<n.cars;a++){let l=o-a*(n.len+n.gap)-1.6,u=l-n.len+3.2;if(u<-50||l>n.path.len+50||n.visible&&!n.visible((l+u)/2))continue;let c=n.path.at(l),h=n.path.at(u),f=n.y(l),d=n.y(u),p=new D((c.x+h.x)/2,(f+d)/2,(c.z+h.z)/2),m=new D(c.x-h.x,f-d,c.z-h.z).normalize(),g=new D().crossVectors(m,new D(0,1,0)).normalize(),v=new D().crossVectors(g,m),y=new Et().makeBasis(g.multiplyScalar(-1),v,m).setPosition(p),S=a===0||a===n.cars-1;a===n.cars-1&&y.multiply(new Et().makeRotationY(Math.PI)),e.push({kind:n.kind,cab:S,front:a===0,m:y})}}}return e}function Jf(s){return(t,e,n)=>{if(t>-160&&t<300){let i=s.riverS.project(t,e);if(i.lat<0&&i.dist<80){let r=s.chuoS.project(t,e);if(r.lat>-4&&r.dist<60)return ae(t)-.6}}if(t>-20&&t<82){let i=s.sotobori.project(t,e),r=s.maruA.project(t,e),o=s.maruB.project(t,e),a=r.lat>-8.5&&o.lat<8.5&&r.dist<30;if(i.dist<10&&i.lat>=-Kt-1&&i.lat<Kt+2.5&&a&&t>8)return Math.min(n,lt-.5);if(i.dist<10&&i.lat>=-Kt+1.5&&i.lat<Kt+1)return s.sbY(t,e);let l=s.riverN.project(t,e);if(t>8&&i.lat<-Kt+1.5&&l.lat>0&&l.dist<40&&r.lat>-11&&o.lat<9&&r.dist<30)return Math.min(n,lt-.5,4.6+Math.max(0,l.lat-.8)*.6)}return n}}function Kf(s,t,e){let n=s.roads.filter(a=>Nr[a.k]&&!a.bridge).map(a=>({w:Nr[a.k],g:a.g})),i=(a,l,u)=>{let c=1e9;for(let h=1;h<u.length;h++){let f=u[h-1][0],d=u[h-1][1],p=u[h][0]-f,m=u[h][1]-d,g=p*p+m*m||1,v=Math.max(0,Math.min(1,((a-f)*p+(l-d)*m)/g));c=Math.min(c,Math.hypot(a-f-p*v,l-d-m*v))}return c},r=(a,l,u)=>{let c=!1;for(let h=0,f=u.length-1;h<u.length;f=h++){let[d,p]=u[h],[m,g]=u[f];p>l!=g>l&&a<(m-d)*(l-p)/(g-p)+d&&(c=!c)}return c},o=e.filter(a=>Math.hypot(a.g[0][0],a.g[0][1])<900);return(a,l,u)=>{for(let f of n)if(i(a,l,f.g)<f.w/2+u)return!1;for(let f of s.rails)if(i(a,l,f.g)<3+u)return!1;let c=t.riverN.project(a,l),h=t.riverS.project(a,l);if(c.dist<60&&h.dist<60&&c.lat<u&&h.lat>-u)return!1;for(let f of o)if(Math.abs(f.g[0][0]-a)<150&&Math.abs(f.g[0][1]-l)<150&&r(a,l,f.g))return!1;return!0}}function jf(s,t){let e=s.sotobori,n=2,i=Math.ceil(e.len/n)+1,r=[];for(let h=0;h<i;h++){let f=e.at(h*n);r.push(t.raw(f.x,f.z))}let o=12,a=r.map((h,f)=>{let d=0,p=0;for(let m=-o;m<=o;m++){let g=r[Math.min(i-1,Math.max(0,f+m))],v=1-Math.abs(m)/(o+1);d+=g*v,p+=v}return d/p}),l=lt+4.6,u=0;for(let h=0;h<i;h++){let f=e.at(h*n).x;f>14&&f<42&&(u=Math.max(u,l-a[h]))}let c=a.map((h,f)=>{let d=e.at(f*n).x,p=d<14?14-d:d>42?d-42:0,m=Math.max(0,1-p/30);return h+u*m*m*(3-2*m)});return(h,f)=>{let d=Math.max(0,Math.min(e.len,e.project(h,f).s))/n,p=Math.min(i-2,Math.floor(d)),m=d-p;return c[p]*(1-m)+c[p+1]*m}}async function fl(s,t=()=>{},e={}){Pa("summer");let[n,i,r,o,a,l]=await Promise.all([s.bin("dem_near.bin"),s.bin("dem_far.bin"),s.json("osm.json"),s.json("plateau.json"),s.image("photo_near.jpg"),s.image("photo_far.jpg")]);await Ia(s.texture,e.normals),wr.length=0,no.length=0,io(!0),await t("data");let u=new Rr(oo(n),oo(i)),c=Ha(r),h=qa(c,u);c.sbY=jf(c,u),u.override=Jf(c);let f=Ya(c);u.hole=(_,x)=>f(_,x)||_>Rt.x0+.5&&_<Rt.x1-.5&&x>Rt.z0-12&&x<Rt.z1+2&&u.raw(_,x)<17;let d=new zt;d.add(Va(u,ao(a,640,u),ao(l,5e3,u),e.detail??1)),await t("ground"),d.add(Za(c,h)),d.add(Ka(c,(_,x)=>u.height(_,x))),d.add(tl()),await t("rail");let p=(_,x)=>Math.hypot(_,x)<450||_>0&&Math.abs(Math.atan2(x,_)-.35)<.75,m=(_,x)=>{if(f(_,x))return!0;if(_>-170&&_<300){let M=c.riverS.project(_,x),b=c.chuoS.project(_,x);if(M.lat<.5&&b.lat>-2.5&&b.dist<70)return!0}return!1},g=o.buildings.map((_,x)=>({id:-1-x,key:_.id,g:_.g,h:_.h,lv:null,mh:null,ml:null,part:!1,k:"yes"})),v=(_,x)=>{if(_<40||_>330)return!1;let M=c.riverN.project(_,x);return M.lat>0&&M.lat<22&&M.dist<40};d.add(Qa(g,u,m,{radius:2600,keep:p,riverside:v})),d.add(el(c,u,Kf(r,c,g))),d.add(nl(r,c,u,(_,x)=>u.hole(_,x))),io(!1),await t("town");let y=ul(c),S=[];for(let _ of["chuo","sobu","maru"])for(let x of[!1,!0])S.push(cl(_,x));return{world:d,ground:u,lines:c,models:S,timetable:y,walkways:[...wr],obstacles:[...no]}}function dl(){let s=Wa,t=Math.cos(s.yaw),e=Math.sin(s.yaw);return{spawn:[s.x,s.z,Math.atan2(-t,-e),s.pitch],view:[1,0,s.y,s.fov],region:[-130,-170,660,380,Ft]}}function pl(s,t){let e=new Float32Array(t.length*13);return t.forEach((n,i)=>{let r=s.findIndex(a=>a.kind===n.kind&&a.cab===n.cab),o=n.m.elements;e[i*13]=r;for(let a=0;a<3;a++)for(let l=0;l<4;l++)e[i*13+1+a*4+l]=o[l*4+a]}),e}var Qf=Number(globalThis.process?.env?.MAX_TEX??2048);function ml(s,t){let e=document.createElement("canvas");return e.width=s,e.height=t,e}function gl(s){let t=s.image;if(!t)return null;let e=t.width,n=t.height;if(!e||!n)return null;if(!t.getContext&&!t.data){let i=ml(e,n);return i.getContext("2d").drawImage(t,0,0),gl(Object.assign(Object.create(s),{image:i}))}if(t.getContext){let i=1,r=Math.max(Qf,s.userData?.maxTex??0);for(;Math.max(e*i,n*i)>r;)i/=2;let o=Math.max(1,Math.round(e*i)),a=Math.max(1,Math.round(n*i)),l=t;if(i<1){l=ml(o,a);let c=l.getContext("2d");c.imageSmoothingQuality="high",c.drawImage(t,0,0,o,a)}let u=l.getContext("2d").getImageData(0,0,o,a).data;return{w:o,h:a,data:new Uint8Array(u.buffer,u.byteOffset,u.byteLength)}}if(t.data){let i=t.data,r=e*n,o=i.length/r,a=new Uint8Array(r*4),l=i instanceof Uint8Array||i instanceof Uint8ClampedArray?1:255;for(let c=0;c<r;c++)for(let h=0;h<4;h++){let f=h<o?i[c*o+h]*l:h===3?255:o===1?i[c*o]*l:0;a[c*4+h]=Math.max(0,Math.min(255,Math.round(f)))}let u=new Uint8Array(r*4);for(let c=0;c<n;c++)u.set(a.subarray((n-1-c)*e*4,(n-c)*e*4),c*e*4);return{w:e,h:n,data:u}}return console.warn("unreadable texture",s.name),null}async function xl(s,t,e,n){let i=new Map,r=new Map,o=[],a=Object.keys(s);e.begin(a);let l=0,u=0;function c(S){if(!S)return-1;if(i.has(S))return i.get(S);let _=gl(S);if(!_)return i.set(S,-1),-1;let x=S.image,M=(S.wrapS===me?1:0)|(S.wrapT===me?2:0)|(S.colorSpace===Ut?4:0)|(x.getContext?S.flipY?8:0:8);return e.texture(_.w,_.h,M,S.name||S.userData.surface||"",_.data),i.set(S,l),l++}function h(S){if(r.has(S))return r.get(S);let _=S,x=_.color??new ct(1,1,1),M=_.emissive?_.emissive.clone().multiplyScalar(_.emissiveIntensity??1):new ct(0,0,0),b=new Int32Array([c(_.map),c(_.emissiveMap),c(_.alphaMap)]),T=new Float32Array([x.r,x.g,x.b,M.r,M.g,M.b,_.roughness??1,_.metalness??0,_.opacity??1,_.alphaTest??0]),A=(_.transparent?1:0)|(_.side===he?2:0)|(_.side===vr?4:0)|(_.vertexColors?8:0)|(S instanceof fn?16:0)|(_.depthWrite===!1?32:0)|(_.blending===Us?64:0);return e.material(T,b,A,JSON.stringify({type:S.type,name:S.name,...S.userData})),r.set(S,u),u++}let f=new Set;a.forEach((S,_)=>{let x=s[S];x.updateMatrixWorld(!0),x.traverseVisible(M=>{if(!(M instanceof St)||M instanceof ni)return;if(Array.isArray(M.material)){f.add("multi-material "+M.name);return}!(M.material instanceof qt)&&!(M.material instanceof fn)&&f.add(M.material.type+" "+(M.material.name||M.name));let b=M instanceof In?M.count:1;for(let T=0;T<b;T++)o.push({era:_,mesh:M,instance:M instanceof In?T:-1})})});for(let S of f)console.warn("material kept as plain colour:",S);let d=new Et,p=new Et,m=new ht,g=new D,v=new ct,y=0;for(let{era:S,mesh:_,instance:x}of o){let M=_.geometry,b=M.attributes.position;if(!b)continue;M.attributes.normal||M.computeVertexNormals();let T=M.attributes.normal,A=M.attributes.uv,w=M.attributes.color,E=M.attributes.emissiveGain;d.copy(_.matrixWorld);let R=null;if(x>=0){let V=_;V.getMatrixAt(x,p),d.multiply(p),V.instanceColor&&(V.getColorAt(x,v),R=v)}m.getNormalMatrix(d);let I=b.count,P=M.index,N=P?P.count:I,C=h(_.material),U=new Float32Array(I*3),L=new Float32Array(I*3);for(let V=0;V<I;V++)g.fromBufferAttribute(b,V).applyMatrix4(d).toArray(U,V*3),g.fromBufferAttribute(T,V).applyNormalMatrix(m).toArray(L,V*3);let F=null,q=null,Z=null;if(A){F=new Float32Array(I*2);for(let V=0;V<I;V++)F[V*2]=A.getX(V),F[V*2+1]=A.getY(V)}if(w||R){q=new Float32Array(I*3);for(let V=0;V<I;V++)q[V*3]=w?w.getX(V):1,q[V*3+1]=w?w.getY(V):1,q[V*3+2]=w?w.getZ(V):1,R&&(q[V*3]*=R.r,q[V*3+1]*=R.g,q[V*3+2]*=R.b)}if(E){Z=new Float32Array(I);for(let V=0;V<I;V++)Z[V]=E.getX(V)}let j=new Uint32Array(N);for(let V=0;V<N;V++)j[V]=P?P.getX(V):V;if(d.determinant()<0)for(let V=0;V<N;V+=3){let dt=j[V+1];j[V+1]=j[V+2],j[V+2]=dt}await e.mesh({era:S,material:C,pos:U,nrm:L,uv:F,col:q,gain:Z,idx:j}),n&&await n(++y,o.length)}for(let S of t.obstacles)e.obstacle(S);for(let S of t.walkways)e.walkway(S);e.layout(t.layout.spawn,t.layout.view,t.layout.region)}var _i={path:""};async function _l(s){let t=await fetch(_i.path+"textures/"+s+".jpg");if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC textures/"+s+".jpg");let e=await createImageBitmap(await t.blob()),n=document.createElement("canvas");n.width=e.width,n.height=e.height,n.getContext("2d",{willReadFrequently:!0}).drawImage(e,0,0);let i=new Fe(n);return i.name=s,i.colorSpace=s.endsWith("_nor")?di:Ut,i.anisotropy=8,i.wrapS=i.wrapT=me,i.needsUpdate=!0,i}var yl={bin:async s=>{let t=await fetch(_i.path+"data/"+s);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+s);return t.arrayBuffer()},json:async s=>{let t=await fetch(_i.path+"data/"+s);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+s);return t.json()},image:async s=>{let t=await fetch(_i.path+"data/"+s);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+s);let e=await createImageBitmap(await t.blob()),n=document.createElement("canvas");return n.width=e.width,n.height=e.height,n.getContext("2d",{willReadFrequently:!0}).drawImage(e,0,0),n},texture:_l};var xo=null;function Tl(){return xo.wasmMemory?.buffer??xo.HEAPU8.buffer}var Fr=null,Or=null;function vi(){let s=Tl();return(!Fr||Fr.buffer!==s)&&(Fr=new Uint8Array(s)),Fr}function bl(){let s=Tl();return(!Or||Or.buffer!==s)&&(Or=new Float32Array(s)),Or}var Re=s=>document.getElementById(s),_o=document.getElementById("stage");function vl(){let s=document,t=_o;s.fullscreenElement||s.webkitFullscreenElement?(s.exitFullscreen||s.webkitExitFullscreen).call(s):(t.requestFullscreen||t.webkitRequestFullscreen).call(t)}var an=new URLSearchParams(location.search),Br=["overcast","clear"],gn=Br.includes(an.get("sky")??"")?an.get("sky"):"clear",Mi=gn==="clear"?"clear":"day",Ml=[Mi],td={day:"\u66C7\u308A\u306E\u5348\u5F8C",clear:"\u6674\u308C\u305F\u5348\u5F8C"},wl={day:["data/sky_overcast.bin",.5],clear:["data/sky_clear.bin",.5]},ed=Mi,Al=Re("status"),nd=Re("bar");function mn(s,t){nd.style.width=Math.round(s)+"%",t&&(Al.textContent=t)}var yi=()=>new Promise(s=>setTimeout(s,0));async function go(s){let t=await fetch(s);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+s);return new Uint8Array(await t.arrayBuffer())}var yo=class{constructor(t,e){this.M=t;this.skies=e}put(t){if(!t)return 0;let e=new Uint8Array(t.buffer,t.byteOffset,t.byteLength),n=this.M._malloc(Math.max(4,e.length));return vi().set(e,n),n}begin(t){this.M.ccall("tp_begin",null,["string"],[t.join(",")]),t.forEach((e,n)=>{let i=wl[e];if(!i)return;let r=this.put(this.skies[e]);this.M._tp_sky(n,r,this.skies[e].length,i[1]),this.M._free(r)})}texture(t,e,n,i,r){let o=this.put(r);this.M.ccall("tp_texture","number",["number","number","number","string","number"],[t,e,n,i,o]),this.M._free(o)}material(t,e,n,i){let r=this.put(t),o=this.put(e);this.M.ccall("tp_material","number",["number","number","number","string"],[r,o,n,i]),this.M._free(r),this.M._free(o)}mesh(t){let e=[t.pos,t.nrm,t.uv,t.col,t.gain,t.idx].map(n=>this.put(n));this.M._tp_mesh(t.era,t.material,t.pos.length/3,t.idx.length,...e);for(let n of e)n&&this.M._free(n)}obstacle(t){this.M._tp_obstacle(t.x,t.z,t.w,t.d,t.y0,t.y1)}walkway(t){this.M._tp_walkway(t.x0,t.z0,t.x1,t.z1,t.y0,t.y1,t.axis)}layout(t,e,n){this.M._tp_layout(t[0],t[1],t[2],t[3],e[0],e[1],e[2],e[3]),this.M._tp_region(n[0],n[1],n[2],n[3],n[4])}};async function id(){mn(1,"WASM \u3092\u8AAD\u307F\u8FBC\u307F\u4E2D");let[s,...t]=await Promise.all([createKanda(),...Ml.map(d=>go(wl[d][0]))]);xo=s,s._tp_threads(KANDA_THREADS),mn(5,"\u5730\u5F62\u3068\u753A\u3092\u7D44\u307F\u7ACB\u3066\u4E2D"),await yi();let e=["data","ground","rail","town"],n={data:"\u30C7\u30FC\u30BF",ground:"\u5730\u5F62",rail:"\u795E\u7530\u5DDD\u3068\u7DDA\u8DEF",town:"\u753A\u3068\u6728"},{world:i,models:r,timetable:o,walkways:a,obstacles:l}=await fl(yl,async d=>{let p=e.indexOf(d);mn(5+(p+1)*9,"\u7D44\u307F\u7ACB\u3066\u4E2D: "+(n[d]??d)),await yi()}),u={[Mi]:i};for(let d of r)u["car:"+d.name]=d.group;zr={models:r,timetable:o},mn(42,"WASM \u306B\u6E21\u3057\u3066\u3044\u307E\u3059"),await yi();let c={};Ml.forEach((d,p)=>c[d]=t[p]);let h=new yo(s,c),f=performance.now();await xl(u,{obstacles:l,walkways:a,layout:dl()},h,async(d,p)=>{performance.now()-f>60&&(mn(42+40*d/p),f=performance.now(),await yi())});try{let[d,p,m]=await Promise.all([fetch(`data/clouds_${gn}.json`).then(T=>T.json()),fetch(`data/clouds_${gn}.webp`).then(T=>T.blob()).then(T=>createImageBitmap(T)),go(`data/clouds_${gn}_clear.bin`)]),g=d.w,v=d.h,y=document.createElement("canvas");y.width=g,y.height=2*v;let S=y.getContext("2d",{willReadFrequently:!0});S.drawImage(p,0,0);let _=S.getImageData(0,0,g,2*v).data,x=new Uint8Array(g*v*4);for(let T=0;T<g*v;T++){let A=T*4;x[A]=_[A],x[A+1]=_[A+1],x[A+2]=_[A+2],x[A+3]=_[(g*v+T)*4]}let M=s._malloc(x.length),b=s._malloc(m.length);vi().set(x,M),vi().set(m,b),s.ccall("tp_clouds","number",["string","number","number","number","number","number","number","number","number"],[Mi,M,g,v,d.e0,d.e1,d.scale,b,m.length]),s._free(M),s._free(b)}catch(d){console.warn("no clouds",d)}try{let d=await go(`data/gi_${gn}.bin`),p=s._malloc(d.length);vi().set(d,p),s._tp_gi(p,d.length),s._free(p)}catch(d){console.warn("no gi.bin",d)}mn(85,"\u5149\u3068\u5F71\u3092\u8A08\u7B97\u4E2D\uFF08\u7A7A\u306E\u898B\u3048\u5177\u5408\u3068\u3001\u4E8B\u524D\u8A08\u7B97\u3057\u305F\u9593\u63A5\u5149\uFF09"),await yi(),s.ccall("tp_finish",null,["string"],[ed]),mn(100,""),rd(s)}var zr=null,bi={KeyW:0,KeyA:1,KeyS:2,KeyD:3,ShiftLeft:4,ShiftRight:4,KeyC:5,ArrowLeft:6,ArrowRight:7,ArrowUp:8,ArrowDown:9,KeyQ:10,KeyE:11};function Sl(){let s=new URLSearchParams(location.search),t=Br[(Br.indexOf(gn)+1)%Br.length];t==="clear"?s.delete("sky"):s.set("sky",t),location.search=s.toString()}function rd(s){let t=Re("view"),e=t.getContext("2d"),n=document.createElement("canvas"),i=!!(n.getContext("webgl2")||n.getContext("webgl")),r=!1;navigator.gpu?.requestAdapter().then(C=>{r=!!C},()=>{});let o=Re("engine"),a=0;document.body.classList.add("ready");let l=Re("info"),u=[.25,.33,.4,.5,.6,.75,1],c=Number(an.get("scale")??0)||.5,h=0,f=!an.get("scale"),d=(()=>{try{return localStorage.getItem("kanda_quality")}catch{return null}})(),p=an.has("quality")?an.get("quality")!=="0":d!=="0",m=()=>Math.min(2,window.devicePixelRatio||1),g=-1e9,v=.5,y=new Set;function S(C){p=C,c=C?m():v,h=performance.now();try{localStorage.setItem("kanda_quality",C?"1":"0")}catch{}Re("quality").textContent=C?"\u901F\u5EA6\u512A\u5148\u306B\u3059\u308B (G)":"\u753B\u8CEA\u512A\u5148\u306B\u3059\u308B (G)"}S(p),Re("quality").addEventListener("click",C=>{C.stopPropagation(),S(!p)}),Re("season").textContent=gn==="overcast"?"\u6674\u308C\u306B\u3059\u308B (Y)":"\u66C7\u308A\u306B\u3059\u308B (Y)",Re("season").addEventListener("click",C=>{C.stopPropagation(),Sl()});let _=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","KeyQ","KeyE"]);window.addEventListener("keydown",C=>{_.has(C.code)&&!C.metaKey&&!C.ctrlKey&&!C.altKey&&y.add(C.code)}),window.addEventListener("keyup",C=>y.delete(C.code)),window.addEventListener("blur",()=>y.clear()),window.addEventListener("mousemove",()=>{document.pointerLockElement===t&&(g=performance.now())}),window.addEventListener("pointermove",C=>{C.pointerType!=="mouse"&&(g=performance.now())});let x=an.get("perf")==="1";l.hidden=!x;let M=()=>{document.body.classList.remove("help"),t.requestPointerLock?.()};t.addEventListener("click",M),Re("help").addEventListener("click",M),window.addEventListener("mousemove",C=>{document.pointerLockElement===t&&s._tp_look(C.movementX,C.movementY)}),window.addEventListener("keydown",C=>{if(!(C.metaKey||C.ctrlKey||C.altKey)){if(C.code in bi){C.preventDefault(),s._tp_key(bi[C.code],1);return}C.repeat||(C.code==="KeyT"?E=0:C.code==="KeyR"?s._tp_restart():C.code==="KeyH"?document.body.classList.toggle("help"):C.code==="KeyF"?vl():C.code==="KeyP"?(x=!x,l.hidden=!x):C.code==="KeyG"?S(!p):C.code==="KeyY"?Sl():C.code==="Escape"&&document.body.classList.add("help"))}}),window.addEventListener("keyup",C=>{C.code in bi&&s._tp_key(bi[C.code],0)}),window.addEventListener("blur",()=>{for(let C of Object.values(bi))s._tp_key(C,0)}),Re("full").addEventListener("click",C=>{C.stopPropagation(),vl()});let b=new Map;t.addEventListener("pointerdown",C=>{C.pointerType!=="mouse"&&(b.set(C.pointerId,{x:C.clientX,y:C.clientY}),document.body.classList.remove("help"),b.size>=2&&s._tp_key(0,1))}),t.addEventListener("pointermove",C=>{let U=b.get(C.pointerId);U&&(s._tp_look((C.clientX-U.x)*1.6,(C.clientY-U.y)*1.6),U.x=C.clientX,U.y=C.clientY)});let T=C=>{b.delete(C.pointerId),b.size<2&&s._tp_key(0,0)};t.addEventListener("pointerup",T),t.addEventListener("pointercancel",T);let A=performance.now(),w=40,E=Number(an.get("tt")??-30),R=0,I=0,P=null;function N(C){let U=Math.min(.072,(C-A)/1e3);A=C,y.size&&(g=C),p&&(c=C-g<400?v:m());let L=Math.max(1,Math.round(_o.clientWidth*c)),F=Math.max(1,Math.round(_o.clientHeight*c));(t.width!==L||t.height!==F)&&(t.width=L,t.height=F);let q=performance.now();if(E+=U,zr){let mt=pl(zr.models,hl(zr.timetable,E));mt.byteLength>I&&(R&&s._free(R),I=mt.byteLength+1024,R=s._malloc(I)),bl().set(mt,R>>2),s._tp_cars(R,mt.length/13)}let Z=s._tp_frame(U,L,F);(!P||P.width!==L||P.height!==F)&&(P=new ImageData(L,F)),P.data.set(vi().subarray(Z,Z+L*F*4)),e.putImageData(P,0,0);let j=performance.now()-q;if(w=w*.9+j*.1,f&&!p&&C-h>1500){let mt=u.indexOf(c);w>42&&mt>0?(c=u[mt-1],h=C):w<20&&mt<u.length-1&&(c=u[mt+1],h=C),v=c}let V=s._tp_info()>>2,dt=bl();x&&(l.textContent=`${L}x${F}  ${w.toFixed(1)} ms  ${KANDA_THREADS} threads  ${dt[V+1]} clusters  ${dt[V+2]} tris  ${(dt[V+3]/1e3).toFixed(0)}k px  x ${dt[V+4].toFixed(2)} y ${dt[V+10].toFixed(2)} z ${dt[V+5].toFixed(2)}  scene ${dt[V+9].toFixed(2)}M tris`),C-a>500&&(a=C,o.innerHTML=`\u63CF\u753B: <b>WebGL\u30FBWebGPU \u306A\u3057</b> \u2014 CPU\uFF08C++\u2192WASM, ${KANDA_THREADS} \u30B9\u30EC\u30C3\u30C9\uFF09\u3067\u63CF\u3044\u3066 Canvas 2D \u306B\u8EE2\u9001 \xB7 ${p?"\u753B\u8CEA\u512A\u5148":"\u901F\u5EA6\u512A\u5148"} ${L}\xD7${F} ${w.toFixed(0)} ms \xB7 \u3053\u306E\u30D6\u30E9\u30A6\u30B6\u306E WebGL ${i?"\u3042\u308A":"\u306A\u3057"} / WebGPU ${r?"\u3042\u308A":"\u306A\u3057"}\uFF08\u3069\u3061\u3089\u3082\u672A\u4F7F\u7528\uFF09`),Re("year").textContent=td[Mi]??"",requestAnimationFrame(N)}requestAnimationFrame(N)}id().catch(s=>{console.error(s),Al.textContent="\u30A8\u30E9\u30FC: "+(s?.message??s),document.body.classList.add("failed")});})();
