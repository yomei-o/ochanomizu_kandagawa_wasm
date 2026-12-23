(()=>{var gc=Object.defineProperty;var xc=(s,t,e)=>t in s?gc(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var tn=(s,t,e)=>xc(s,typeof t!="symbol"?t+"":t,e);var Da=1;var La=3,Ui=0,qr=1,xe=2;var Ua=1,lo=2;var Fa=100;var Ba=204,Oa=205;var Os=0,zs=1,ks=2,yr=3,Gs=4,Vs=5,Hs=6,Ws=7,co=0,za=1,ka=2;var uo=1,ho=2,fo=3,po=4,mo=5,go=6,xo=7,Xs="attached",Ga="detached",_o=300;var Va=302;var Te=1e3,xi=1001,qs=1002,Ys=1003;var un=1006;var Ha=1008;var Wa=1009;var yo=1015;var Xa=1023;var qa=1028;var Mi=2300,br=2301,mr=2302,$s=2303,Zs=2400,Ks=2401,Js=2402;var Ya=0;var Fi="",jt="srgb",js="srgb-linear",Qs="linear",gr="srgb";var xr=7680;var $a=519;var Za=35044;var _i=2e3,to=2001;function _c(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function yc(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function eo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}var ia={},vr=null;function Ka(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function se(...s){s=Ka(s);let t="THREE."+s.shift();if(vr)vr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function ee(...s){s=Ka(s);let t="THREE."+s.shift();if(vr)vr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function _r(...s){let t=s.join(" ");t in ia||(ia[t]=!0,se(...s))}var bc={[Os]:Os,[ks]:Hs,[Gs]:Gs,[yr]:Vs,[zs]:zs,[Hs]:ks,[Ws]:Ws,[Vs]:yr},_n=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ip=Math.PI/180,vc=180/Math.PI;function ei(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(be[s&255]+be[s>>8&255]+be[s>>16&255]+be[s>>24&255]+"-"+be[t&255]+be[t>>8&255]+"-"+be[t>>16&15|64]+be[t>>24&255]+"-"+be[e&63|128]+be[e>>8&255]+"-"+be[e>>16&255]+be[e>>24&255]+be[n&255]+be[n>>8&255]+be[n>>16&255]+be[n>>24&255]).toLowerCase()}function Bt(s,t,e){return Math.max(t,Math.min(e,s))}function Mc(s,t){return(s%t+t)%t}function ds(s,t,e){return(1-e)*s+e*t}function bo(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Sc(s,t){if(t.constructor===Float32Array)return s;let e=bo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Tc(s,t){if(t.constructor===Float32Array)return s;let e=bo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var To=class To{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Bt(this.x,t.x,e.x),this.y=Bt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Bt(this.x,t,e),this.y=Bt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Bt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Bt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};To.prototype.isVector2=!0;var gt=To,me=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],u=n[i+1],l=n[i+2],h=n[i+3],d=r[o+0],f=r[o+1],p=r[o+2],g=r[o+3];if(h!==g||c!==d||u!==f||l!==p){let x=c*d+u*f+l*p+h*g;x<0&&(d=-d,f=-f,p=-p,g=-g,x=-x);let b=1-a;if(x<.9995){let m=Math.acos(x),S=Math.sin(m);b=Math.sin(b*m)/S,a=Math.sin(a*m)/S,c=c*b+d*a,u=u*b+f*a,l=l*b+p*a,h=h*b+g*a}else{c=c*b+d*a,u=u*b+f*a,l=l*b+p*a,h=h*b+g*a;let m=1/Math.sqrt(c*c+u*u+l*l+h*h);c*=m,u*=m,l*=m,h*=m}}t[e]=c,t[e+1]=u,t[e+2]=l,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],c=n[i+1],u=n[i+2],l=n[i+3],h=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+l*h+c*f-u*d,t[e+1]=c*p+l*d+u*h-a*f,t[e+2]=u*p+l*f+a*d-c*h,t[e+3]=l*p-a*h-c*d-u*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,u=a(n/2),l=a(i/2),h=a(r/2),d=c(n/2),f=c(i/2),p=c(r/2);switch(o){case"XYZ":this._x=d*l*h+u*f*p,this._y=u*f*h-d*l*p,this._z=u*l*p+d*f*h,this._w=u*l*h-d*f*p;break;case"YXZ":this._x=d*l*h+u*f*p,this._y=u*f*h-d*l*p,this._z=u*l*p-d*f*h,this._w=u*l*h+d*f*p;break;case"ZXY":this._x=d*l*h-u*f*p,this._y=u*f*h+d*l*p,this._z=u*l*p+d*f*h,this._w=u*l*h-d*f*p;break;case"ZYX":this._x=d*l*h-u*f*p,this._y=u*f*h+d*l*p,this._z=u*l*p-d*f*h,this._w=u*l*h+d*f*p;break;case"YZX":this._x=d*l*h+u*f*p,this._y=u*f*h+d*l*p,this._z=u*l*p-d*f*h,this._w=u*l*h-d*f*p;break;case"XZY":this._x=d*l*h-u*f*p,this._y=u*f*h-d*l*p,this._z=u*l*p+d*f*h,this._w=u*l*h+d*f*p;break;default:se("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],u=e[2],l=e[6],h=e[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(l-c)*f,this._y=(r-u)*f,this._z=(o-i)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(l-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+u)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-u)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+l)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-i)/f,this._x=(r+u)/f,this._y=(c+l)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Bt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,u=e._z,l=e._w;return this._x=n*l+o*a+i*u-r*c,this._y=i*l+o*c+r*a-n*u,this._z=r*l+o*u+n*c-i*a,this._w=o*l-n*a-i*c-r*u,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let u=Math.acos(a),l=Math.sin(u);c=Math.sin(c*u)/l,e=Math.sin(e*u)/l,this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},wo=class wo{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ra.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ra.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,u=2*(o*i-a*n),l=2*(a*e-r*i),h=2*(r*n-o*e);return this.x=e+c*u+o*h-a*l,this.y=n+c*l+a*u-r*h,this.z=i+c*h+r*l-o*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Bt(this.x,t.x,e.x),this.y=Bt(this.y,t.y,e.y),this.z=Bt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Bt(this.x,t,e),this.y=Bt(this.y,t,e),this.z=Bt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Bt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ps.copy(this).projectOnVector(t),this.sub(ps)}reflect(t){return this.sub(ps.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Bt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};wo.prototype.isVector3=!0;var L=wo,ps=new L,ra=new me,Ao=class Ao{constructor(t,e,n,i,r,o,a,c,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,u)}set(t,e,n,i,r,o,a,c,u){let l=this.elements;return l[0]=t,l[1]=i,l[2]=a,l[3]=e,l[4]=r,l[5]=c,l[6]=n,l[7]=o,l[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],u=n[1],l=n[4],h=n[7],d=n[2],f=n[5],p=n[8],g=i[0],x=i[3],b=i[6],m=i[1],S=i[4],_=i[7],y=i[2],M=i[5],v=i[8];return r[0]=o*g+a*m+c*y,r[3]=o*x+a*S+c*M,r[6]=o*b+a*_+c*v,r[1]=u*g+l*m+h*y,r[4]=u*x+l*S+h*M,r[7]=u*b+l*_+h*v,r[2]=d*g+f*m+p*y,r[5]=d*x+f*S+p*M,r[8]=d*b+f*_+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],u=t[7],l=t[8];return e*o*l-e*a*u-n*r*l+n*a*c+i*r*u-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],u=t[7],l=t[8],h=l*o-a*u,d=a*c-l*r,f=u*r-o*c,p=e*h+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return t[0]=h*g,t[1]=(i*u-l*n)*g,t[2]=(a*n-i*o)*g,t[3]=d*g,t[4]=(l*e-i*c)*g,t[5]=(i*r-a*e)*g,t[6]=f*g,t[7]=(n*c-u*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let c=Math.cos(r),u=Math.sin(r);return this.set(n*c,n*u,-n*(c*o+u*a)+o+t,-i*u,i*c,-i*(-u*o+c*a)+a+e,0,0,1),this}scale(t,e){return _r("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ms.makeScale(t,e)),this}rotate(t){return _r("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ms.makeRotation(-t)),this}translate(t,e){return _r("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ms.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ao.prototype.isMatrix3=!0;var Pt=Ao,ms=new Pt,sa=new Pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),oa=new Pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wc(){let s={enabled:!0,workingColorSpace:js,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===gr&&(i.r=an(i.r),i.g=an(i.g),i.b=an(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===gr&&(i.r=Kn(i.r),i.g=Kn(i.g),i.b=Kn(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Fi?Qs:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[js]:{primaries:t,whitePoint:n,transfer:Qs,toXYZ:sa,fromXYZ:oa,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:jt},outputColorSpaceConfig:{drawingBufferColorSpace:jt}},[jt]:{primaries:t,whitePoint:n,transfer:gr,toXYZ:sa,fromXYZ:oa,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:jt}}}),s}var Ge=wc();function an(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Kn(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var On,Mr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{On===void 0&&(On=eo("canvas")),On.width=t.width,On.height=t.height;let i=On.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=On}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=eo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=an(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(an(e[n]/255)*255):e[n]=an(e[n]);return{data:e,width:t.width,height:t.height}}else return se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ac=0,Sr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ac++}),this.uuid=ei(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(gs(i[o].image)):r.push(gs(i[o]))}else r=gs(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function gs(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Mr.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(se("Texture: Unable to serialize Texture."),{})}var Ec=0,xs=new L,je=class s extends _n{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=xi,i=xi,r=un,o=Ha,a=Xa,c=Wa,u=s.DEFAULT_ANISOTROPY,l=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ec++}),this.uuid=ei(),this.name="",this.source=new Sr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=c,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xs).x}get height(){return this.source.getSize(xs).y}get depth(){return this.source.getSize(xs).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){se(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){se(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_o)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Te:t.x=t.x-Math.floor(t.x);break;case xi:t.x=t.x<0?0:1;break;case qs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Te:t.y=t.y-Math.floor(t.y);break;case xi:t.y=t.y<0?0:1;break;case qs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=_o;je.DEFAULT_ANISOTROPY=1;var Eo=class Eo{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,u=c[0],l=c[4],h=c[8],d=c[1],f=c[5],p=c[9],g=c[2],x=c[6],b=c[10];if(Math.abs(l-d)<.01&&Math.abs(h-g)<.01&&Math.abs(p-x)<.01){if(Math.abs(l+d)<.1&&Math.abs(h+g)<.1&&Math.abs(p+x)<.1&&Math.abs(u+f+b-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(u+1)/2,_=(f+1)/2,y=(b+1)/2,M=(l+d)/4,v=(h+g)/4,T=(p+x)/4;return S>_&&S>y?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=M/n,r=v/n):_>y?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=M/i,r=T/i):y<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(y),n=v/r,i=T/r),this.set(n,i,r,e),this}let m=Math.sqrt((x-p)*(x-p)+(h-g)*(h-g)+(d-l)*(d-l));return Math.abs(m)<.001&&(m=1),this.x=(x-p)/m,this.y=(h-g)/m,this.z=(d-l)/m,this.w=Math.acos((u+f+b-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Bt(this.x,t.x,e.x),this.y=Bt(this.y,t.y,e.y),this.z=Bt(this.z,t.z,e.z),this.w=Bt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Bt(this.x,t,e),this.y=Bt(this.y,t,e),this.z=Bt(this.z,t,e),this.w=Bt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Bt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Eo.prototype.isVector4=!0;var $e=Eo;var Xr=class Xr{constructor(t,e,n,i,r,o,a,c,u,l,h,d,f,p,g,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,u,l,h,d,f,p,g,x)}set(t,e,n,i,r,o,a,c,u,l,h,d,f,p,g,x){let b=this.elements;return b[0]=t,b[4]=e,b[8]=n,b[12]=i,b[1]=r,b[5]=o,b[9]=a,b[13]=c,b[2]=u,b[6]=l,b[10]=h,b[14]=d,b[3]=f,b[7]=p,b[11]=g,b[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xr().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/zn.setFromMatrixColumn(t,0).length(),r=1/zn.setFromMatrixColumn(t,1).length(),o=1/zn.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),u=Math.sin(i),l=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=o*l,f=o*h,p=a*l,g=a*h;e[0]=c*l,e[4]=-c*h,e[8]=u,e[1]=f+p*u,e[5]=d-g*u,e[9]=-a*c,e[2]=g-d*u,e[6]=p+f*u,e[10]=o*c}else if(t.order==="YXZ"){let d=c*l,f=c*h,p=u*l,g=u*h;e[0]=d+g*a,e[4]=p*a-f,e[8]=o*u,e[1]=o*h,e[5]=o*l,e[9]=-a,e[2]=f*a-p,e[6]=g+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*l,f=c*h,p=u*l,g=u*h;e[0]=d-g*a,e[4]=-o*h,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*l,e[9]=g-d*a,e[2]=-o*u,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*l,f=o*h,p=a*l,g=a*h;e[0]=c*l,e[4]=p*u-f,e[8]=d*u+g,e[1]=c*h,e[5]=g*u+d,e[9]=f*u-p,e[2]=-u,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*u,p=a*c,g=a*u;e[0]=c*l,e[4]=g-d*h,e[8]=p*h+f,e[1]=h,e[5]=o*l,e[9]=-a*l,e[2]=-u*l,e[6]=f*h+p,e[10]=d-g*h}else if(t.order==="XZY"){let d=o*c,f=o*u,p=a*c,g=a*u;e[0]=c*l,e[4]=-h,e[8]=u*l,e[1]=d*h+g,e[5]=o*l,e[9]=f*h-p,e[2]=p*h-f,e[6]=a*l,e[10]=g*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rc,t,Cc)}lookAt(t,e,n){let i=this.elements;return Pe.subVectors(t,e),Pe.lengthSq()===0&&(Pe.z=1),Pe.normalize(),dn.crossVectors(n,Pe),dn.lengthSq()===0&&(Math.abs(n.z)===1?Pe.x+=1e-4:Pe.z+=1e-4,Pe.normalize(),dn.crossVectors(n,Pe)),dn.normalize(),$i.crossVectors(Pe,dn),i[0]=dn.x,i[4]=$i.x,i[8]=Pe.x,i[1]=dn.y,i[5]=$i.y,i[9]=Pe.y,i[2]=dn.z,i[6]=$i.z,i[10]=Pe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],u=n[12],l=n[1],h=n[5],d=n[9],f=n[13],p=n[2],g=n[6],x=n[10],b=n[14],m=n[3],S=n[7],_=n[11],y=n[15],M=i[0],v=i[4],T=i[8],w=i[12],A=i[1],E=i[5],R=i[9],P=i[13],C=i[2],N=i[6],I=i[10],D=i[14],F=i[3],V=i[7],q=i[11],$=i[15];return r[0]=o*M+a*A+c*C+u*F,r[4]=o*v+a*E+c*N+u*V,r[8]=o*T+a*R+c*I+u*q,r[12]=o*w+a*P+c*D+u*$,r[1]=l*M+h*A+d*C+f*F,r[5]=l*v+h*E+d*N+f*V,r[9]=l*T+h*R+d*I+f*q,r[13]=l*w+h*P+d*D+f*$,r[2]=p*M+g*A+x*C+b*F,r[6]=p*v+g*E+x*N+b*V,r[10]=p*T+g*R+x*I+b*q,r[14]=p*w+g*P+x*D+b*$,r[3]=m*M+S*A+_*C+y*F,r[7]=m*v+S*E+_*N+y*V,r[11]=m*T+S*R+_*I+y*q,r[15]=m*w+S*P+_*D+y*$,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],u=t[13],l=t[2],h=t[6],d=t[10],f=t[14],p=t[3],g=t[7],x=t[11],b=t[15],m=c*f-u*d,S=a*f-u*h,_=a*d-c*h,y=o*f-u*l,M=o*d-c*l,v=o*h-a*l;return e*(g*m-x*S+b*_)-n*(p*m-x*y+b*M)+i*(p*S-g*y+b*v)-r*(p*_-g*M+x*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],c=t[2],u=t[6],l=t[10];return e*(o*l-a*u)-n*(r*l-a*c)+i*(r*u-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],u=t[7],l=t[8],h=t[9],d=t[10],f=t[11],p=t[12],g=t[13],x=t[14],b=t[15],m=e*a-n*o,S=e*c-i*o,_=e*u-r*o,y=n*c-i*a,M=n*u-r*a,v=i*u-r*c,T=l*g-h*p,w=l*x-d*p,A=l*b-f*p,E=h*x-d*g,R=h*b-f*g,P=d*b-f*x,C=m*P-S*R+_*E+y*A-M*w+v*T;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/C;return t[0]=(a*P-c*R+u*E)*N,t[1]=(i*R-n*P-r*E)*N,t[2]=(g*v-x*M+b*y)*N,t[3]=(d*M-h*v-f*y)*N,t[4]=(c*A-o*P-u*w)*N,t[5]=(e*P-i*A+r*w)*N,t[6]=(x*_-p*v-b*S)*N,t[7]=(l*v-d*_+f*S)*N,t[8]=(o*R-a*A+u*T)*N,t[9]=(n*A-e*R-r*T)*N,t[10]=(p*M-g*_+b*m)*N,t[11]=(h*_-l*M-f*m)*N,t[12]=(a*w-o*E-c*T)*N,t[13]=(e*E-n*w+i*T)*N,t[14]=(g*S-p*y-x*m)*N,t[15]=(l*y-h*S+d*m)*N,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,u=r*o,l=r*a;return this.set(u*o+n,u*a-i*c,u*c+i*a,0,u*a+i*c,l*a+n,l*c-i*o,0,u*c-i*a,l*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,u=r+r,l=o+o,h=a+a,d=r*u,f=r*l,p=r*h,g=o*l,x=o*h,b=a*h,m=c*u,S=c*l,_=c*h,y=n.x,M=n.y,v=n.z;return i[0]=(1-(g+b))*y,i[1]=(f+_)*y,i[2]=(p-S)*y,i[3]=0,i[4]=(f-_)*M,i[5]=(1-(d+b))*M,i[6]=(x+m)*M,i[7]=0,i[8]=(p+S)*v,i[9]=(x-m)*v,i[10]=(1-(d+g))*v,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=zn.set(i[0],i[1],i[2]).length(),a=zn.set(i[4],i[5],i[6]).length(),c=zn.set(i[8],i[9],i[10]).length();r<0&&(o=-o),Xe.copy(this);let u=1/o,l=1/a,h=1/c;return Xe.elements[0]*=u,Xe.elements[1]*=u,Xe.elements[2]*=u,Xe.elements[4]*=l,Xe.elements[5]*=l,Xe.elements[6]*=l,Xe.elements[8]*=h,Xe.elements[9]*=h,Xe.elements[10]*=h,e.setFromRotationMatrix(Xe),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,i,r,o,a=_i,c=!1){let u=this.elements,l=2*r/(e-t),h=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i),p,g;if(c)p=r/(o-r),g=o*r/(o-r);else if(a===_i)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===to)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=l,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=h,u[9]=f,u[13]=0,u[2]=0,u[6]=0,u[10]=p,u[14]=g,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=_i,c=!1){let u=this.elements,l=2/(e-t),h=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i),p,g;if(c)p=1/(o-r),g=o/(o-r);else if(a===_i)p=-2/(o-r),g=-(o+r)/(o-r);else if(a===to)p=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=l,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=h,u[9]=0,u[13]=f,u[2]=0,u[6]=0,u[10]=p,u[14]=g,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Xr.prototype.isMatrix4=!0;var Wt=Xr,zn=new L,Xe=new Wt,Rc=new L(0,0,0),Cc=new L(1,1,1),dn=new L,$i=new L,Pe=new L,aa=new Wt,la=new me,Ze=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],u=i[5],l=i[9],h=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Bt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Bt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Bt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(Bt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,u),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Bt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,f),this._y=0);break;default:se("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return aa.makeRotationFromQuaternion(t),this.setFromRotationMatrix(aa,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return la.setFromEuler(this),this.setFromQuaternion(la,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ze.DEFAULT_ORDER="XYZ";var Tr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Pc=0,ca=new L,kn=new me,en=new Wt,Zi=new L,ui=new L,Ic=new L,Nc=new me,ua=new L(1,0,0),ha=new L(0,1,0),fa=new L(0,0,1),da={type:"added"},Dc={type:"removed"},Gn={type:"childadded",child:null},_s={type:"childremoved",child:null},ln=class s extends _n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pc++}),this.uuid=ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new L,e=new Ze,n=new me,i=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Wt},normalMatrix:{value:new Pt}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return kn.setFromAxisAngle(t,e),this.quaternion.multiply(kn),this}rotateOnWorldAxis(t,e){return kn.setFromAxisAngle(t,e),this.quaternion.premultiply(kn),this}rotateX(t){return this.rotateOnAxis(ua,t)}rotateY(t){return this.rotateOnAxis(ha,t)}rotateZ(t){return this.rotateOnAxis(fa,t)}translateOnAxis(t,e){return ca.copy(t).applyQuaternion(this.quaternion),this.position.add(ca.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ua,t)}translateY(t){return this.translateOnAxis(ha,t)}translateZ(t){return this.translateOnAxis(fa,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(en.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Zi.copy(t):Zi.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ui.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?en.lookAt(ui,Zi,this.up):en.lookAt(Zi,ui,this.up),this.quaternion.setFromRotationMatrix(en),i&&(en.extractRotation(i.matrixWorld),kn.setFromRotationMatrix(en),this.quaternion.premultiply(kn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(da),Gn.child=t,this.dispatchEvent(Gn),Gn.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Dc),_s.child=t,this.dispatchEvent(_s),_s.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),en.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),en.multiply(t.parent.matrixWorld)),t.applyMatrix4(en),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(da),Gn.child=t,this.dispatchEvent(Gn),Gn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ui,t,Ic),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ui,Nc,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let u=0,l=c.length;u<l;u++){let h=c[u];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,u=this.material.length;c<u;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),u=o(t.textures),l=o(t.images),h=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),u.length>0&&(n.textures=u),l.length>0&&(n.images=l),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let c=[];for(let u in a){let l=a[u];delete l.metadata,c.push(l)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ln.DEFAULT_UP=new L(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ie=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Ja={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pn={h:0,s:0,l:0},Ki={h:0,s:0,l:0};function ys(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Et=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=jt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ge.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Ge.workingColorSpace){if(t=Mc(t,1),e=Bt(e,0,1),n=Bt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ys(o,r,t+1/3),this.g=ys(o,r,t),this.b=ys(o,r,t-1/3)}return Ge.colorSpaceToWorking(this,i),this}setStyle(t,e=jt){function n(r){r!==void 0&&parseFloat(r)<1&&se("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:se("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);se("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=jt){let n=Ja[t.toLowerCase()];return n!==void 0?this.setHex(n,e):se("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=an(t.r),this.g=an(t.g),this.b=an(t.b),this}copyLinearToSRGB(t){return this.r=Kn(t.r),this.g=Kn(t.g),this.b=Kn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=jt){return Ge.workingToColorSpace(ve.copy(this),t),Math.round(Bt(ve.r*255,0,255))*65536+Math.round(Bt(ve.g*255,0,255))*256+Math.round(Bt(ve.b*255,0,255))}getHexString(t=jt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ge.workingColorSpace){Ge.workingToColorSpace(ve.copy(this),e);let n=ve.r,i=ve.g,r=ve.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,u,l=(a+o)/2;if(a===o)c=0,u=0;else{let h=o-a;switch(u=l<=.5?h/(o+a):h/(2-o-a),o){case n:c=(i-r)/h+(i<r?6:0);break;case i:c=(r-n)/h+2;break;case r:c=(n-i)/h+4;break}c/=6}return t.h=c,t.s=u,t.l=l,t}getRGB(t,e=Ge.workingColorSpace){return Ge.workingToColorSpace(ve.copy(this),e),t.r=ve.r,t.g=ve.g,t.b=ve.b,t}getStyle(t=jt){Ge.workingToColorSpace(ve.copy(this),t);let e=ve.r,n=ve.g,i=ve.b;return t!==jt?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(pn),this.setHSL(pn.h+t,pn.s+e,pn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(pn),t.getHSL(Ki);let n=ds(pn.h,Ki.h,e),i=ds(pn.s,Ki.s,e),r=ds(pn.l,Ki.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ve=new Et;Et.NAMES=Ja;var qe=new L,nn=new L,bs=new L,rn=new L,Vn=new L,Hn=new L,pa=new L,vs=new L,Ms=new L,Ss=new L,Ts=new $e,ws=new $e,As=new $e,xn=class s{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),qe.subVectors(t,e),i.cross(qe);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){qe.subVectors(i,e),nn.subVectors(n,e),bs.subVectors(t,e);let o=qe.dot(qe),a=qe.dot(nn),c=qe.dot(bs),u=nn.dot(nn),l=nn.dot(bs),h=o*u-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(u*c-a*l)*d,p=(o*l-a*c)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,rn)===null?!1:rn.x>=0&&rn.y>=0&&rn.x+rn.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,rn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,rn.x),c.addScaledVector(o,rn.y),c.addScaledVector(a,rn.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return Ts.setScalar(0),ws.setScalar(0),As.setScalar(0),Ts.fromBufferAttribute(t,e),ws.fromBufferAttribute(t,n),As.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Ts,r.x),o.addScaledVector(ws,r.y),o.addScaledVector(As,r.z),o}static isFrontFacing(t,e,n,i){return qe.subVectors(n,e),nn.subVectors(t,e),qe.cross(nn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qe.subVectors(this.c,this.b),nn.subVectors(this.a,this.b),qe.cross(nn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Vn.subVectors(i,n),Hn.subVectors(r,n),vs.subVectors(t,n);let c=Vn.dot(vs),u=Hn.dot(vs);if(c<=0&&u<=0)return e.copy(n);Ms.subVectors(t,i);let l=Vn.dot(Ms),h=Hn.dot(Ms);if(l>=0&&h<=l)return e.copy(i);let d=c*h-l*u;if(d<=0&&c>=0&&l<=0&&c-l>0)return o=c/(c-l),e.copy(n).addScaledVector(Vn,o);Ss.subVectors(t,r);let f=Vn.dot(Ss),p=Hn.dot(Ss);if(p>=0&&f<=p)return e.copy(r);let g=f*u-c*p;if(g<=0&&u>=0&&p<=0)return a=u/(u-p),e.copy(n).addScaledVector(Hn,a);let x=l*p-f*h;if(x<=0&&h-l>=0&&f-p>=0)return pa.subVectors(r,i),a=(h-l)/(h-l+(f-p)),e.copy(i).addScaledVector(pa,a);let b=1/(x+g+d);return o=g*b,a=d*b,e.copy(n).addScaledVector(Vn,o).addScaledVector(Hn,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ke=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ye.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ye.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ye.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ye):Ye.fromBufferAttribute(r,o),Ye.applyMatrix4(t.matrixWorld),this.expandByPoint(Ye);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ji.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ji.copy(n.boundingBox)),Ji.applyMatrix4(t.matrixWorld),this.union(Ji)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ye),Ye.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(hi),ji.subVectors(this.max,hi),Wn.subVectors(t.a,hi),Xn.subVectors(t.b,hi),qn.subVectors(t.c,hi),mn.subVectors(Xn,Wn),gn.subVectors(qn,Xn),Tn.subVectors(Wn,qn);let e=[0,-mn.z,mn.y,0,-gn.z,gn.y,0,-Tn.z,Tn.y,mn.z,0,-mn.x,gn.z,0,-gn.x,Tn.z,0,-Tn.x,-mn.y,mn.x,0,-gn.y,gn.x,0,-Tn.y,Tn.x,0];return!Es(e,Wn,Xn,qn,ji)||(e=[1,0,0,0,1,0,0,0,1],!Es(e,Wn,Xn,qn,ji))?!1:(Qi.crossVectors(mn,gn),e=[Qi.x,Qi.y,Qi.z],Es(e,Wn,Xn,qn,ji))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ye).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ye).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(sn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),sn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),sn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),sn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),sn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),sn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),sn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),sn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(sn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},sn=[new L,new L,new L,new L,new L,new L,new L,new L],Ye=new L,Ji=new Ke,Wn=new L,Xn=new L,qn=new L,mn=new L,gn=new L,Tn=new L,hi=new L,ji=new L,Qi=new L,wn=new L;function Es(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){wn.fromArray(s,r);let a=i.x*Math.abs(wn.x)+i.y*Math.abs(wn.y)+i.z*Math.abs(wn.z),c=t.dot(wn),u=e.dot(wn),l=n.dot(wn);if(Math.max(-Math.max(c,u,l),Math.min(c,u,l))>a)return!1}return!0}var ue=new L,tr=new gt,Lc=0,ge=class extends _n{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lc++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Za,this.updateRanges=[],this.gpuType=yo,this.version=0,this._normalizationScale=t!==void 0?bo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)tr.fromBufferAttribute(this,e),tr.applyMatrix3(t),this.setXY(e,tr.x,tr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyMatrix3(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyMatrix4(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyNormalMatrix(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.transformDirection(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Sc(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Tc(t,this.array)}};var wr=class extends ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ar=class extends ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var at=class extends ge{constructor(t,e,n){super(new Float32Array(t),e,n)}},Uc=new Ke,fi=new L,Rs=new L,cn=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Uc.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fi.subVectors(t,this.center);let e=fi.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(fi,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Rs.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fi.copy(t.center).add(Rs)),this.expandByPoint(fi.copy(t.center).sub(Rs))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Fc=0,ke=new Wt,Cs=new ln,Yn=new L,Ie=new Ke,di=new Ke,pe=new L,Ut=class s extends _n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fc++}),this.uuid=ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_c(t)?Ar:wr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Pt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ke.makeRotationFromQuaternion(t),this.applyMatrix4(ke),this}rotateX(t){return ke.makeRotationX(t),this.applyMatrix4(ke),this}rotateY(t){return ke.makeRotationY(t),this.applyMatrix4(ke),this}rotateZ(t){return ke.makeRotationZ(t),this.applyMatrix4(ke),this}translate(t,e,n){return ke.makeTranslation(t,e,n),this.applyMatrix4(ke),this}scale(t,e,n){return ke.makeScale(t,e,n),this.applyMatrix4(ke),this}lookAt(t){return Cs.lookAt(t),Cs.updateMatrix(),this.applyMatrix4(Cs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yn).negate(),this.translate(Yn.x,Yn.y,Yn.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new at(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ke);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Ie.setFromBufferAttribute(r),this.morphTargetsRelative?(pe.addVectors(this.boundingBox.min,Ie.min),this.boundingBox.expandByPoint(pe),pe.addVectors(this.boundingBox.max,Ie.max),this.boundingBox.expandByPoint(pe)):(this.boundingBox.expandByPoint(Ie.min),this.boundingBox.expandByPoint(Ie.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(Ie.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];di.setFromBufferAttribute(a),this.morphTargetsRelative?(pe.addVectors(Ie.min,di.min),Ie.expandByPoint(pe),pe.addVectors(Ie.max,di.max),Ie.expandByPoint(pe)):(Ie.expandByPoint(di.min),Ie.expandByPoint(di.max))}Ie.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)pe.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(pe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let u=0,l=a.count;u<l;u++)pe.fromBufferAttribute(a,u),c&&(Yn.fromBufferAttribute(t,u),pe.add(Yn)),i=Math.max(i,n.distanceToSquared(pe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ge(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],u=new Uint8Array(n.count);for(let w=0;w<n.count;w++)a[w]=new L,c[w]=new L;let l=new L,h=new L,d=new L,f=new gt,p=new gt,g=new gt,x=new L,b=new L;function m(w,A,E){u[w]=u[A]=u[E]=1,l.fromBufferAttribute(n,w),h.fromBufferAttribute(n,A),d.fromBufferAttribute(n,E),f.fromBufferAttribute(r,w),p.fromBufferAttribute(r,A),g.fromBufferAttribute(r,E),h.sub(l),d.sub(l),p.sub(f),g.sub(f);let R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(R),b.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(R),a[w].add(x),a[A].add(x),a[E].add(x),c[w].add(b),c[A].add(b),c[E].add(b))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let w=0,A=S.length;w<A;++w){let E=S[w],R=E.start,P=E.count;for(let C=R,N=R+P;C<N;C+=3)m(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let _=new L,y=new L,M=new L,v=new L;function T(w){M.fromBufferAttribute(i,w),v.copy(M);let A=a[w];_.copy(A),_.sub(M.multiplyScalar(M.dot(A))).normalize(),y.crossVectors(v,A);let R=y.dot(c[w])<0?-1:1;o.setXYZW(w,_.x,_.y,_.z,R)}for(let w=0,A=n.count;w<A;++w)u[w]&&T(w);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new L,r=new L,o=new L,a=new L,c=new L,u=new L,l=new L,h=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),g=t.getX(d+1),x=t.getX(d+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,x),l.subVectors(o,r),h.subVectors(i,r),l.cross(h),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,g),u.fromBufferAttribute(n,x),a.add(l),c.add(l),u.add(l),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(x,u.x,u.y,u.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),l.subVectors(o,r),h.subVectors(i,r),l.cross(h),n.setXYZ(d+0,l.x,l.y,l.z),n.setXYZ(d+1,l.x,l.y,l.z),n.setXYZ(d+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)pe.fromBufferAttribute(t,e),pe.normalize(),t.setXYZ(e,pe.x,pe.y,pe.z)}toNonIndexed(){function t(a,c){let u=a.array,l=a.itemSize,h=a.normalized,d=new u.constructor(c.length*l),f=0,p=0;for(let g=0,x=c.length;g<x;g++){a.isInterleavedBufferAttribute?f=c[g]*a.data.stride+a.offset:f=c[g]*l;for(let b=0;b<l;b++)d[p++]=u[f++]}return new ge(d,l,h)}if(this.index===null)return se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],u=t(c,n);e.setAttribute(a,u)}let r=this.morphAttributes;for(let a in r){let c=[],u=r[a];for(let l=0,h=u.length;l<h;l++){let d=u[l],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let u=o[a];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let u in c)c[u]!==void 0&&(t[u]=c[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let u=n[c];t.data.attributes[c]=u.toJSON(t.data)}let i={},r=!1;for(let c in this.morphAttributes){let u=this.morphAttributes[c],l=[];for(let h=0,d=u.length;h<d;h++){let f=u[h];l.push(f.toJSON(t.data))}l.length>0&&(i[c]=l,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let u in i){let l=i[u];this.setAttribute(u,l.clone(e))}let r=t.morphAttributes;for(let u in r){let l=[],h=r[u];for(let d=0,f=h.length;d<f;d++)l.push(h[d].clone(e));this.morphAttributes[u]=l}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let u=0,l=o.length;u<l;u++){let h=o[u];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ps=new L,Bc=new L,Oc=new Pt,Er=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Ps.subVectors(n,e).cross(Bc.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Ps),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Oc.getNormalMatrix(t),i=this.coplanarPoint(Ps).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},zc=0,Si=class extends _n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zc++}),this.uuid=ei(),this.name="",this.type="Material",this.blending=Ua,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ba,this.blendDst=Oa,this.blendEquation=Fa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$a,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xr,this.stencilZFail=xr,this.stencilZPass=xr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){se(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){se(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Et().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Er().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new gt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var on=new L,Is=new L,er=new L,nr=new L,Ti=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,on)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=on.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(on.copy(this.origin).addScaledVector(this.direction,e),on.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Is.copy(t).add(e).multiplyScalar(.5),er.copy(e).sub(t).normalize(),nr.copy(this.origin).sub(Is);let r=t.distanceTo(e)*.5,o=-this.direction.dot(er),a=nr.dot(this.direction),c=-nr.dot(er),u=nr.lengthSq(),l=Math.abs(1-o*o),h,d,f,p;if(l>0)if(h=o*c-a,d=o*a-c,p=r*l,h>=0)if(d>=-p)if(d<=p){let g=1/l;h*=g,d*=g,f=h*(h+o*d+2*a)+d*(o*h+d+2*c)+u}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+u;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+u;else d<=-p?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+u):d<=p?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+u):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+u);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Is).addScaledVector(er,d),f}intersectSphere(t,e){if(t.radius<0)return null;on.subVectors(t.center,this.origin);let n=on.dot(this.direction),i=on.dot(on)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c,u=1/this.direction.x,l=1/this.direction.y,h=1/this.direction.z,d=this.origin;return u>=0?(n=(t.min.x-d.x)*u,i=(t.max.x-d.x)*u):(n=(t.max.x-d.x)*u,i=(t.min.x-d.x)*u),l>=0?(r=(t.min.y-d.y)*l,o=(t.max.y-d.y)*l):(r=(t.max.y-d.y)*l,o=(t.min.y-d.y)*l),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(t.min.z-d.z)*h,c=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,c=(t.min.z-d.z)*h),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,on)!==null}intersectTriangle(t,e,n,i,r){let o=this.origin,a=this.direction,c=a.x,u=a.y,l=a.z,h=t.x-o.x,d=t.y-o.y,f=t.z-o.z,p=e.x-o.x,g=e.y-o.y,x=e.z-o.z,b=n.x-o.x,m=n.y-o.y,S=n.z-o.z,_=Math.abs(c),y=Math.abs(u),M=Math.abs(l),v,T,w,A,E,R,P,C,N,I,D,F;if(_>=y&&_>=M?(w=c,R=h,N=p,F=b,c>=0?(v=u,T=l,A=d,E=f,P=g,C=x,I=m,D=S):(v=l,T=u,A=f,E=d,P=x,C=g,I=S,D=m)):y>=M?(w=u,R=d,N=g,F=m,u>=0?(v=l,T=c,A=f,E=h,P=x,C=p,I=S,D=b):(v=c,T=l,A=h,E=f,P=p,C=x,I=b,D=S)):(w=l,R=f,N=x,F=S,l>=0?(v=c,T=u,A=h,E=d,P=p,C=g,I=b,D=m):(v=u,T=c,A=d,E=h,P=g,C=p,I=m,D=b)),w===0)return null;let V=v/w,q=T/w,$=1/w,nt=A-V*R,U=E-q*R,z=P-V*N,bt=C-q*N,Rt=I-V*F,It=D-q*F,Ct=Rt*bt-It*z,zt=nt*It-U*Rt,Lt=z*U-bt*nt;if(i){if(Ct<0||zt<0||Lt<0)return null}else if((Ct<0||zt<0||Lt<0)&&(Ct>0||zt>0||Lt>0))return null;let $t=Ct+zt+Lt;if($t===0)return null;let Zt=$*(Ct*R+zt*N+Lt*F);return($t>0?Zt<0:Zt>0)?null:this.at(Zt/$t,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Rn=class extends Si{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.combine=co,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ma=new Wt,An=new Ti,ir=new cn,ga=new L,rr=new L,sr=new L,or=new L,Ns=new L,ar=new L,xa=new L,lr=new L,Ot=class extends ln{constructor(t=new Ut,e=new Rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){ar.set(0,0,0);for(let c=0,u=r.length;c<u;c++){let l=a[c],h=r[c];l!==0&&(Ns.fromBufferAttribute(h,t),o?ar.addScaledVector(Ns,l):ar.addScaledVector(Ns.sub(e),l))}e.add(ar)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ir.copy(n.boundingSphere),ir.applyMatrix4(r),An.copy(t.ray).recast(t.near),!(ir.containsPoint(An.origin)===!1&&(An.intersectSphere(ir,ga)===null||An.origin.distanceToSquared(ga)>(t.far-t.near)**2))&&(ma.copy(r).invert(),An.copy(t.ray).applyMatrix4(ma),!(n.boundingBox!==null&&An.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,An)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,u=r.attributes.uv,l=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,g=d.length;p<g;p++){let x=d[p],b=o[x.materialIndex],m=Math.max(x.start,f.start),S=Math.min(a.count,Math.min(x.start+x.count,f.start+f.count));for(let _=m,y=S;_<y;_+=3){let M=a.getX(_),v=a.getX(_+1),T=a.getX(_+2);i=cr(this,b,t,n,u,l,h,M,v,T),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=x.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let x=p,b=g;x<b;x+=3){let m=a.getX(x),S=a.getX(x+1),_=a.getX(x+2);i=cr(this,o,t,n,u,l,h,m,S,_),i&&(i.faceIndex=Math.floor(x/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,g=d.length;p<g;p++){let x=d[p],b=o[x.materialIndex],m=Math.max(x.start,f.start),S=Math.min(c.count,Math.min(x.start+x.count,f.start+f.count));for(let _=m,y=S;_<y;_+=3){let M=_,v=_+1,T=_+2;i=cr(this,b,t,n,u,l,h,M,v,T),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=x.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),g=Math.min(c.count,f.start+f.count);for(let x=p,b=g;x<b;x+=3){let m=x,S=x+1,_=x+2;i=cr(this,o,t,n,u,l,h,m,S,_),i&&(i.faceIndex=Math.floor(x/3),e.push(i))}}}};function kc(s,t,e,n,i,r,o,a){let c;if(t.side===qr?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===Ui,a),c===null)return null;lr.copy(a),lr.applyMatrix4(s.matrixWorld);let u=e.ray.origin.distanceTo(lr);return u<e.near||u>e.far?null:{distance:u,point:lr.clone(),object:s}}function cr(s,t,e,n,i,r,o,a,c,u){s.getVertexPosition(a,rr),s.getVertexPosition(c,sr),s.getVertexPosition(u,or);let l=kc(s,t,e,n,rr,sr,or,xa);if(l){let h=new L;xn.getBarycoord(xa,rr,sr,or,h),i&&(l.uv=xn.getInterpolatedAttribute(i,a,c,u,h,new gt)),r&&(l.uv1=xn.getInterpolatedAttribute(r,a,c,u,h,new gt)),o&&(l.normal=xn.getInterpolatedAttribute(o,a,c,u,h,new L),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let d={a,b:c,c:u,normal:new L,materialIndex:0};xn.getNormal(rr,sr,or,d.normal),l.face=d,l.barycoord=h}return l}var pi=new $e,_a=new $e,ya=new $e,Gc=new $e,ba=new Wt,ur=new L,Ds=new cn,va=new Wt,Ls=new Ti,wi=class extends Ot{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Xs,this.bindMatrix=new Wt,this.bindMatrixInverse=new Wt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ke),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ur),this.boundingBox.expandByPoint(ur)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new cn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ur),this.boundingSphere.expandByPoint(ur)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ds.copy(this.boundingSphere),Ds.applyMatrix4(i),t.ray.intersectsSphere(Ds)!==!1&&(va.copy(i).invert(),Ls.copy(t.ray).applyMatrix4(va),!(this.boundingBox!==null&&Ls.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Ls)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new $e,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Xs?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ga?this.bindMatrixInverse.copy(this.bindMatrix).invert():se("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;_a.fromBufferAttribute(i.attributes.skinIndex,t),ya.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(pi.copy(e),e.set(0,0,0,0)):(pi.set(e.x,e.y,e.z,1),e.set(0,0,0)),pi.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=ya.getComponent(r);if(o!==0){let a=_a.getComponent(r);ba.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Gc.copy(pi).applyMatrix4(ba),o)}}return e.isVector4&&(e.w=pi.w),e.applyMatrix4(this.bindMatrixInverse)}};var Rr=class extends je{constructor(t=null,e=1,n=1,i,r,o,a,c,u=Ys,l=Ys,h,d){super(null,o,a,c,u,l,i,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Jn=class extends ge{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},$n=new Wt,Ma=new Wt,hr=[],Sa=new Ke,Vc=new Wt,mi=new Ot,gi=new cn,jn=class extends Ot{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Jn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Vc)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ke),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$n),Sa.copy(t.boundingBox).applyMatrix4($n),this.boundingBox.union(Sa)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new cn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$n),gi.copy(t.boundingSphere).applyMatrix4($n),this.boundingSphere.union(gi)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(mi.geometry=this.geometry,mi.material=this.material,mi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gi.copy(this.boundingSphere),gi.applyMatrix4(n),t.ray.intersectsSphere(gi)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,$n),Ma.multiplyMatrices(n,$n),mi.matrixWorld=Ma,mi.raycast(t,hr);for(let o=0,a=hr.length;o<a;o++){let c=hr[o];c.instanceId=r,c.object=this,e.push(c)}hr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Jn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Rr(new Float32Array(i*this.count),i,this.count,qa,yo));let r=this.morphTexture.source.data.data,o=0;for(let u=0;u<n.length;u++)o+=n[u];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}};var Ne=class extends je{constructor(t,e,n,i,r,o,a,c,u){super(t,e,n,i,r,o,a,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var _t=class s extends Ut{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],u=[],l=[],h=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new at(u,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(h,2));function p(g,x,b,m,S,_,y,M,v,T,w){let A=_/v,E=y/T,R=_/2,P=y/2,C=M/2,N=v+1,I=T+1,D=0,F=0,V=new L;for(let q=0;q<I;q++){let $=q*E-P;for(let nt=0;nt<N;nt++){let U=nt*A-R;V[g]=U*m,V[x]=$*S,V[b]=C,u.push(V.x,V.y,V.z),V[g]=0,V[x]=0,V[b]=M>0?1:-1,l.push(V.x,V.y,V.z),h.push(nt/v),h.push(1-q/T),D+=1}}for(let q=0;q<T;q++)for(let $=0;$<v;$++){let nt=d+$+N*q,U=d+$+N*(q+1),z=d+($+1)+N*(q+1),bt=d+($+1)+N*q;c.push(nt,U,bt),c.push(U,z,bt),F+=6}a.addGroup(f,F,w),f+=F,d+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ce=class s extends Ut{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let u=this;i=Math.floor(i),r=Math.floor(r);let l=[],h=[],d=[],f=[],p=0,g=[],x=n/2,b=0;m(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(l),this.setAttribute("position",new at(h,3)),this.setAttribute("normal",new at(d,3)),this.setAttribute("uv",new at(f,2));function m(){let _=new L,y=new L,M=0,v=(e-t)/n;for(let T=0;T<=r;T++){let w=[],A=T/r,E=A*(e-t)+t;for(let R=0;R<=i;R++){let P=R/i,C=P*c+a,N=Math.sin(C),I=Math.cos(C);y.x=E*N,y.y=-A*n+x,y.z=E*I,h.push(y.x,y.y,y.z),_.set(N,v,I).normalize(),d.push(_.x,_.y,_.z),f.push(P,1-A),w.push(p++)}g.push(w)}for(let T=0;T<i;T++)for(let w=0;w<r;w++){let A=g[w][T],E=g[w+1][T],R=g[w+1][T+1],P=g[w][T+1];(t>0||w!==0)&&(l.push(A,E,P),M+=3),(e>0||w!==r-1)&&(l.push(E,R,P),M+=3)}u.addGroup(b,M,0),b+=M}function S(_){let y=p,M=new gt,v=new L,T=0,w=_===!0?t:e,A=_===!0?1:-1;for(let R=1;R<=i;R++)h.push(0,x*A,0),d.push(0,A,0),f.push(.5,.5),p++;let E=p;for(let R=0;R<=i;R++){let C=R/i*c+a,N=Math.cos(C),I=Math.sin(C);v.x=w*I,v.y=x*A,v.z=w*N,h.push(v.x,v.y,v.z),d.push(0,A,0),M.x=N*.5+.5,M.y=I*.5*A+.5,f.push(M.x,M.y),p++}for(let R=0;R<i;R++){let P=y+R,C=E+R;_===!0?l.push(C,C+1,P):l.push(C+1,C,P),T+=3}u.addGroup(b,T,_===!0?1:2),b+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var De=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){se("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,u;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),u=n[i]-o,u<0)a=i+1;else if(u>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let l=n[i],d=n[i+1]-l,f=(o-l)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new gt:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,i=[],r=[],o=[],a=new L,c=new Wt;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new L)}r[0]=new L,o[0]=new L;let u=Number.MAX_VALUE,l=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);l<=u&&(u=l,n.set(1,0,0)),h<=u&&(u=h,n.set(0,1,0)),d<=u&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Bt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,p))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(Bt(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Qn=class extends De{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new gt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let l=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,f=u-this.aY;c=d*l-f*h+this.aX,u=d*h+f*l+this.aY}return n.set(c,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Cr=class extends Qn{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function vo(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,u){i(o,a,u*(a-r),u*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,u,l,h){let d=(o-r)/u-(a-r)/(u+l)+(a-o)/l,f=(a-o)/l-(c-o)/(l+h)+(c-a)/h;d*=l,f*=l,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var Ta=new L,wa=new L,Us=new vo,Fs=new vo,Bs=new vo,Pr=class extends De{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new L){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let u,l;this.closed||a>0?u=i[(a-1)%r]:(wa.subVectors(i[0],i[1]).add(i[0]),u=wa);let h=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?l=i[(a+2)%r]:(Ta.subVectors(i[r-1],i[r-2]).add(i[r-1]),l=Ta),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(u.distanceToSquared(h),f),g=Math.pow(h.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(l),f);g<1e-4&&(g=1),p<1e-4&&(p=g),x<1e-4&&(x=g),Us.initNonuniformCatmullRom(u.x,h.x,d.x,l.x,p,g,x),Fs.initNonuniformCatmullRom(u.y,h.y,d.y,l.y,p,g,x),Bs.initNonuniformCatmullRom(u.z,h.z,d.z,l.z,p,g,x)}else this.curveType==="catmullrom"&&(Us.initCatmullRom(u.x,h.x,d.x,l.x,this.tension),Fs.initCatmullRom(u.y,h.y,d.y,l.y,this.tension),Bs.initCatmullRom(u.z,h.z,d.z,l.z,this.tension));return n.set(Us.calc(c),Fs.calc(c),Bs.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new L().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Aa(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*s+e}function Hc(s,t){let e=1-s;return e*e*t}function Wc(s,t){return 2*(1-s)*s*t}function Xc(s,t){return s*s*t}function bi(s,t,e,n){return Hc(s,t)+Wc(s,e)+Xc(s,n)}function qc(s,t){let e=1-s;return e*e*e*t}function Yc(s,t){let e=1-s;return 3*e*e*s*t}function $c(s,t){return 3*(1-s)*s*s*t}function Zc(s,t){return s*s*s*t}function vi(s,t,e,n,i){return qc(s,t)+Yc(s,e)+$c(s,n)+Zc(s,i)}var Ai=class extends De{constructor(t=new gt,e=new gt,n=new gt,i=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new gt){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(vi(t,i.x,r.x,o.x,a.x),vi(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ir=class extends De{constructor(t=new L,e=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new L){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(vi(t,i.x,r.x,o.x,a.x),vi(t,i.y,r.y,o.y,a.y),vi(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ei=class extends De{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nr=class extends De{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ri=class extends De{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(bi(t,i.x,r.x,o.x),bi(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dr=class extends De{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(bi(t,i.x,r.x,o.x),bi(t,i.y,r.y,o.y),bi(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ci=class extends De{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],u=i[o],l=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(Aa(a,c.x,u.x,l.x,h.x),Aa(a,c.y,u.y,l.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new gt().fromArray(i))}return this}},no=Object.freeze({__proto__:null,ArcCurve:Cr,CatmullRomCurve3:Pr,CubicBezierCurve:Ai,CubicBezierCurve3:Ir,EllipseCurve:Qn,LineCurve:Ei,LineCurve3:Nr,QuadraticBezierCurve:Ri,QuadraticBezierCurve3:Dr,SplineCurve:Ci}),Lr=class extends De{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new no[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),u=c===0?0:1-o/c;return a.getPointAt(u,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let u=0;u<c.length;u++){let l=c[u];n&&n.equals(l)||(e.push(l),n=l)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new no[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Pi=class extends Lr{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ei(this.currentPoint.clone(),new gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Ri(this.currentPoint.clone(),new gt(t,e),new gt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new Ai(this.currentPoint.clone(),new gt(t,e),new gt(n,i),new gt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ci(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,c){let u=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(t+u,e+l,n,i,r,o,a,c),this}absellipse(t,e,n,i,r,o,a,c){let u=new Qn(t,e,n,i,r,o,a,c);if(this.curves.length>0){let h=u.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(u);let l=u.getPoint(1);return this.currentPoint.copy(l),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Le=class extends Pi{constructor(t){super(t),this.uuid=ei(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Pi().fromJSON(i))}return this}};function Kc(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=ja(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,u;if(n&&(r=eu(s,t,r,e)),s.length>80*e){a=s[0],c=s[1];let l=a,h=c;for(let d=e;d<i;d+=e){let f=s[d],p=s[d+1];f<a&&(a=f),p<c&&(c=p),f>l&&(l=f),p>h&&(h=p)}u=Math.max(l-a,h-c),u=u!==0?32767/u:0}return Ii(r,o,e,a,c,u,0),o}function ja(s,t,e,n,i){let r;if(i===fu(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=Ea(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Ea(o/n|0,s[o],s[o+1],r);return r&&ti(r,r.next)&&(Di(r),r=r.next),r}function Cn(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(ti(e,e.next)||ne(e.prev,e,e.next)===0)){if(Di(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ii(s,t,e,n,i,r,o){if(!s)return;!o&&r&&ou(s,n,i,r);let a=s;for(;s.prev!==s.next;){let c=s.prev,u=s.next;if(r?jc(s,n,i,r):Jc(s)){t.push(c.i,s.i,u.i),Di(s),s=u.next,a=u.next;continue}if(s=u,s===a){o?o===1?(s=Qc(Cn(s),t),Ii(s,t,e,n,i,r,2)):o===2&&tu(s,t,e,n,i,r):Ii(Cn(s),t,e,n,i,r,1);break}}}function Jc(s){let t=s.prev,e=s,n=s.next;if(ne(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,c=e.y,u=n.y,l=Math.min(i,r,o),h=Math.min(a,c,u),d=Math.max(i,r,o),f=Math.max(a,c,u),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=h&&p.y<=f&&yi(i,a,r,c,o,u,p.x,p.y)&&ne(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function jc(s,t,e,n){let i=s.prev,r=s,o=s.next;if(ne(i,r,o)>=0)return!1;let a=i.x,c=r.x,u=o.x,l=i.y,h=r.y,d=o.y,f=Math.min(a,c,u),p=Math.min(l,h,d),g=Math.max(a,c,u),x=Math.max(l,h,d),b=io(f,p,t,e,n),m=io(g,x,t,e,n),S=s.prevZ,_=s.nextZ;for(;S&&S.z>=b&&_&&_.z<=m;){if(S.x>=f&&S.x<=g&&S.y>=p&&S.y<=x&&S!==i&&S!==o&&yi(a,l,c,h,u,d,S.x,S.y)&&ne(S.prev,S,S.next)>=0||(S=S.prevZ,_.x>=f&&_.x<=g&&_.y>=p&&_.y<=x&&_!==i&&_!==o&&yi(a,l,c,h,u,d,_.x,_.y)&&ne(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;S&&S.z>=b;){if(S.x>=f&&S.x<=g&&S.y>=p&&S.y<=x&&S!==i&&S!==o&&yi(a,l,c,h,u,d,S.x,S.y)&&ne(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;_&&_.z<=m;){if(_.x>=f&&_.x<=g&&_.y>=p&&_.y<=x&&_!==i&&_!==o&&yi(a,l,c,h,u,d,_.x,_.y)&&ne(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Qc(s,t){let e=s;do{let n=e.prev,i=e.next.next;!ti(n,i)&&tl(n,e,e.next,i)&&Ni(n,i)&&Ni(i,n)&&(t.push(n.i,e.i,i.i),Di(e),Di(e.next),e=s=i),e=e.next}while(e!==s);return Cn(e)}function tu(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&cu(o,a)){let c=el(o,a);o=Cn(o,o.next),c=Cn(c,c.next),Ii(o,t,e,n,i,r,0),Ii(c,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function eu(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:s.length,u=ja(s,a,c,n,!1);u===u.next&&(u.steiner=!0),i.push(lu(u))}i.sort(nu);for(let r=0;r<i.length;r++)e=iu(i[r],e);return e}function nu(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function iu(s,t){let e=ru(s,t);if(!e)return t;let n=el(e,s);return Cn(n,n.next),Cn(e,e.next)}function ru(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(ti(s,e))return e;do{if(ti(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let h=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,u=o.y,l=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Qa(i<u?n:r,i,c,u,i<u?r:n,i,e.x,e.y)){let h=Math.abs(i-e.y)/(n-e.x);Ni(e,s)&&(h<l||h===l&&(e.x>o.x||e.x===o.x&&su(o,e)))&&(o=e,l=h)}e=e.next}while(e!==a);return o}function su(s,t){return ne(s.prev,s,t.prev)<0&&ne(t.next,s,s.next)<0}function ou(s,t,e,n){let i=s;do i.z===0&&(i.z=io(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,au(i)}function au(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let u=0;u<e&&(a++,o=o.nextZ,!!o);u++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function io(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function lu(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Qa(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function yi(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&Qa(s,t,e,n,i,r,o,a)}function cu(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!uu(s,t)&&(Ni(s,t)&&Ni(t,s)&&hu(s,t)&&(ne(s.prev,s,t.prev)||ne(s,t.prev,t))||ti(s,t)&&ne(s.prev,s,s.next)>0&&ne(t.prev,t,t.next)>0)}function ne(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function ti(s,t){return s.x===t.x&&s.y===t.y}function tl(s,t,e,n){let i=dr(ne(s,t,e)),r=dr(ne(s,t,n)),o=dr(ne(e,n,s)),a=dr(ne(e,n,t));return!!(i!==r&&o!==a||i===0&&fr(s,e,t)||r===0&&fr(s,n,t)||o===0&&fr(e,s,n)||a===0&&fr(e,t,n))}function fr(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function dr(s){return s>0?1:s<0?-1:0}function uu(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&tl(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Ni(s,t){return ne(s.prev,s,s.next)<0?ne(s,t,s.next)>=0&&ne(s,s.prev,t)>=0:ne(s,t,s.prev)<0||ne(s,s.next,t)<0}function hu(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function el(s,t){let e=ro(s.i,s.x,s.y),n=ro(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ea(s,t,e,n){let i=ro(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Di(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function ro(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function fu(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var so=class{static triangulate(t,e,n=2){return Kc(t,e,n)}},En=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Ra(t),Ca(n,t);let o=t.length;e.forEach(Ra);for(let c=0;c<e.length;c++)i.push(o),o+=e[c].length,Ca(n,e[c]);let a=so.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Ra(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Ca(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Ve=class s extends Ut{constructor(t=new Le([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,c=t.length;a<c;a++){let u=t[a];o(u)}this.setAttribute("position",new at(i,3)),this.setAttribute("uv",new at(r,2)),this.computeVertexNormals();function o(a){let c=[],u=e.curveSegments!==void 0?e.curveSegments:12,l=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,b=e.extrudePath,m=e.UVGenerator!==void 0?e.UVGenerator:du,S,_=!1,y,M,v,T;if(b){S=b.getSpacedPoints(l),_=!0,d=!1;let k=b.isCatmullRomCurve3?b.closed:!1;y=b.computeFrenetFrames(l,k),M=new L,v=new L,T=new L}d||(x=0,f=0,p=0,g=0);let w=a.extractPoints(u),A=w.shape,E=w.holes;if(!En.isClockWise(A)){A=A.reverse();for(let k=0,tt=E.length;k<tt;k++){let st=E[k];En.isClockWise(st)&&(E[k]=st.reverse())}}function P(k){let st=10000000000000001e-36,xt=k[0];for(let Mt=1;Mt<=k.length;Mt++){let lt=Mt%k.length,Nt=k[lt],W=Nt.x-xt.x,Y=Nt.y-xt.y,O=W*W+Y*Y,B=Math.max(Math.abs(Nt.x),Math.abs(Nt.y),Math.abs(xt.x),Math.abs(xt.y)),G=st*B*B;if(O<=G){k.splice(lt,1),Mt--;continue}xt=Nt}}P(A),E.forEach(P);let C=E.length,N=A;for(let k=0;k<C;k++){let tt=E[k];A=A.concat(tt)}function I(k,tt,st){return tt||ee("ExtrudeGeometry: vec does not exist"),k.clone().addScaledVector(tt,st)}let D=A.length;function F(k,tt,st){let xt,Mt,lt,Nt=k.x-tt.x,W=k.y-tt.y,Y=st.x-k.x,O=st.y-k.y,B=Nt*Nt+W*W,G=Nt*O-W*Y;if(Math.abs(G)>Number.EPSILON){let X=Math.sqrt(B),Z=Math.sqrt(Y*Y+O*O),j=tt.x-W/X,J=tt.y+Nt/X,H=st.x-O/Z,rt=st.y+Y/Z,it=((H-j)*O-(rt-J)*Y)/(Nt*O-W*Y);xt=j+Nt*it-k.x,Mt=J+W*it-k.y;let yt=xt*xt+Mt*Mt;if(yt<=2)return new gt(xt,Mt);lt=Math.sqrt(yt/2)}else{let X=!1;Nt>Number.EPSILON?Y>Number.EPSILON&&(X=!0):Nt<-Number.EPSILON?Y<-Number.EPSILON&&(X=!0):Math.sign(W)===Math.sign(O)&&(X=!0),X?(xt=-W,Mt=Nt,lt=Math.sqrt(B)):(xt=Nt,Mt=W,lt=Math.sqrt(B/2))}return new gt(xt/lt,Mt/lt)}let V=[];for(let k=0,tt=N.length,st=tt-1,xt=k+1;k<tt;k++,st++,xt++)st===tt&&(st=0),xt===tt&&(xt=0),V[k]=F(N[k],N[st],N[xt]);let q=[],$,nt=V.concat();for(let k=0,tt=C;k<tt;k++){let st=E[k];$=[];for(let xt=0,Mt=st.length,lt=Mt-1,Nt=xt+1;xt<Mt;xt++,lt++,Nt++)lt===Mt&&(lt=0),Nt===Mt&&(Nt=0),$[xt]=F(st[xt],st[lt],st[Nt]);q.push($),nt=nt.concat($)}let U;if(x===0)U=En.triangulateShape(N,E);else{let k=[],tt=[];for(let st=0;st<x;st++){let xt=st/x,Mt=f*Math.cos(xt*Math.PI/2),lt=p*Math.sin(xt*Math.PI/2)+g;for(let Nt=0,W=N.length;Nt<W;Nt++){let Y=I(N[Nt],V[Nt],lt);zt(Y.x,Y.y,-Mt),xt===0&&k.push(Y)}for(let Nt=0,W=C;Nt<W;Nt++){let Y=E[Nt];$=q[Nt];let O=[];for(let B=0,G=Y.length;B<G;B++){let X=I(Y[B],$[B],lt);zt(X.x,X.y,-Mt),xt===0&&O.push(X)}xt===0&&tt.push(O)}}U=En.triangulateShape(k,tt)}let z=U.length,bt=p+g;for(let k=0;k<D;k++){let tt=d?I(A[k],nt[k],bt):A[k];_?(v.copy(y.normals[0]).multiplyScalar(tt.x),M.copy(y.binormals[0]).multiplyScalar(tt.y),T.copy(S[0]).add(v).add(M),zt(T.x,T.y,T.z)):zt(tt.x,tt.y,0)}for(let k=1;k<=l;k++)for(let tt=0;tt<D;tt++){let st=d?I(A[tt],nt[tt],bt):A[tt];_?(v.copy(y.normals[k]).multiplyScalar(st.x),M.copy(y.binormals[k]).multiplyScalar(st.y),T.copy(S[k]).add(v).add(M),zt(T.x,T.y,T.z)):zt(st.x,st.y,h/l*k)}for(let k=x-1;k>=0;k--){let tt=k/x,st=f*Math.cos(tt*Math.PI/2),xt=p*Math.sin(tt*Math.PI/2)+g;for(let Mt=0,lt=N.length;Mt<lt;Mt++){let Nt=I(N[Mt],V[Mt],xt);zt(Nt.x,Nt.y,h+st)}for(let Mt=0,lt=E.length;Mt<lt;Mt++){let Nt=E[Mt];$=q[Mt];for(let W=0,Y=Nt.length;W<Y;W++){let O=I(Nt[W],$[W],xt);_?zt(O.x,O.y+S[l-1].y,S[l-1].x+st):zt(O.x,O.y,h+st)}}}Rt(),It();function Rt(){let k=i.length/3;if(d){let tt=0,st=D*tt;for(let xt=0;xt<z;xt++){let Mt=U[xt];Lt(Mt[2]+st,Mt[1]+st,Mt[0]+st)}tt=l+x*2,st=D*tt;for(let xt=0;xt<z;xt++){let Mt=U[xt];Lt(Mt[0]+st,Mt[1]+st,Mt[2]+st)}}else{for(let tt=0;tt<z;tt++){let st=U[tt];Lt(st[2],st[1],st[0])}for(let tt=0;tt<z;tt++){let st=U[tt];Lt(st[0]+D*l,st[1]+D*l,st[2]+D*l)}}n.addGroup(k,i.length/3-k,0)}function It(){let k=i.length/3,tt=0;Ct(N,tt),tt+=N.length;for(let st=0,xt=E.length;st<xt;st++){let Mt=E[st];Ct(Mt,tt),tt+=Mt.length}n.addGroup(k,i.length/3-k,1)}function Ct(k,tt){let st=k.length;for(;--st>=0;){let xt=st,Mt=st-1;Mt<0&&(Mt=k.length-1);for(let lt=0,Nt=l+x*2;lt<Nt;lt++){let W=D*lt,Y=D*(lt+1),O=tt+xt+W,B=tt+Mt+W,G=tt+Mt+Y,X=tt+xt+Y;$t(O,B,G,X)}}}function zt(k,tt,st){c.push(k),c.push(tt),c.push(st)}function Lt(k,tt,st){Zt(k),Zt(tt),Zt(st);let xt=i.length/3,Mt=m.generateTopUV(n,i,xt-3,xt-2,xt-1);Qt(Mt[0]),Qt(Mt[1]),Qt(Mt[2])}function $t(k,tt,st,xt){Zt(k),Zt(tt),Zt(xt),Zt(tt),Zt(st),Zt(xt);let Mt=i.length/3,lt=m.generateSideWallUV(n,i,Mt-6,Mt-3,Mt-2,Mt-1);Qt(lt[0]),Qt(lt[1]),Qt(lt[3]),Qt(lt[1]),Qt(lt[2]),Qt(lt[3])}function Zt(k){i.push(c[k*3+0]),i.push(c[k*3+1]),i.push(c[k*3+2])}function Qt(k){r.push(k.x),r.push(k.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return pu(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new no[i.type]().fromJSON(i)),new s(n,t.options)}},du={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],u=t[i*3],l=t[i*3+1];return[new gt(r,o),new gt(a,c),new gt(u,l)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],u=t[n*3],l=t[n*3+1],h=t[n*3+2],d=t[i*3],f=t[i*3+1],p=t[i*3+2],g=t[r*3],x=t[r*3+1],b=t[r*3+2];return Math.abs(a-l)<Math.abs(o-u)?[new gt(o,1-c),new gt(u,1-h),new gt(d,1-p),new gt(g,1-b)]:[new gt(a,1-c),new gt(l,1-h),new gt(f,1-p),new gt(x,1-b)]}};function pu(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var we=class s extends Ut{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),u=a+1,l=c+1,h=t/a,d=e/c,f=[],p=[],g=[],x=[];for(let b=0;b<l;b++){let m=b*d-o;for(let S=0;S<u;S++){let _=S*h-r;p.push(_,-m,0),g.push(0,0,1),x.push(S/a),x.push(1-b/c)}}for(let b=0;b<c;b++)for(let m=0;m<a;m++){let S=m+u*b,_=m+u*(b+1),y=m+1+u*(b+1),M=m+1+u*b;f.push(S,_,M),f.push(_,y,M)}this.setIndex(f),this.setAttribute("position",new at(p,3)),this.setAttribute("normal",new at(g,3)),this.setAttribute("uv",new at(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};function nl(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Pa(i))i.isRenderTargetTexture?(se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Pa(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Ae(s){let t={};for(let e=0;e<s.length;e++){let n=nl(s[e]);for(let i in n)t[i]=n[i]}return t}function Pa(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}var oe=class extends Si{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ya,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Zn(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function pr(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var yn=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ur=class extends yn{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zs,endingEnd:Zs}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ks:r=t,a=2*e-n;break;case Js:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ks:o=t,c=2*n-e;break;case Js:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let u=(n-e)*.5,l=this.valueSize;this._weightPrev=u/(e-a),this._weightNext=u/(c-n),this._offsetPrev=r*l,this._offsetNext=o*l}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,u=c-a,l=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),g=p*p,x=g*p,b=-d*x+2*d*g-d*p,m=(1+d)*x+(-1.5-2*d)*g+(-.5+d)*p+1,S=(-1-f)*x+(1.5+f)*g+.5*p,_=f*x-f*g;for(let y=0;y!==a;++y)r[y]=b*o[l+y]+m*o[u+y]+S*o[c+y]+_*o[h+y];return r}},Fr=class extends yn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,u=c-a,l=(n-e)/(i-e),h=1-l;for(let d=0;d!==a;++d)r[d]=o[u+d]*h+o[c+d]*l;return r}},Br=class extends yn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Or=class extends yn{interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,u=c-a,l=this.inTangents,h=this.outTangents;if(!l||!h){let p=(n-e)/(i-e),g=1-p;for(let x=0;x!==a;++x)r[x]=o[u+x]*g+o[c+x]*p;return r}let d=a*2,f=t-1;for(let p=0;p!==a;++p){let g=o[u+p],x=o[c+p],b=f*d+p*2,m=h[b],S=h[b+1],_=t*d+p*2,y=l[_],M=l[_+1],v=gu(n,e,m,y,i);r[p]=il(v,g,S,M,x)}return r}};function il(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function mu(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function gu(s,t,e,n,i){let r=(s-t)/(i-t);for(let o=0;o<8;o++){let a=il(r,t,e,n,i)-s;if(Math.abs(a)<1e-10)break;let c=mu(r,t,e,n,i);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Ue=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Zn(e,this.TimeBufferType),this.values=Zn(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Zn(t.times,Array),values:Zn(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),pr(t.settings)&&(n.settings={inTangents:Zn(t.settings.inTangents,Array),outTangents:Zn(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Br(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ur(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Or(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Mi:e=this.InterpolantFactoryMethodDiscrete;break;case br:e=this.InterpolantFactoryMethodLinear;break;case mr:e=this.InterpolantFactoryMethodSmooth;break;case $s:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return se("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mi;case this.InterpolantFactoryMethodLinear:return br;case this.InterpolantFactoryMethodSmooth:return mr;case this.InterpolantFactoryMethodBezier:return $s}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;pr(this.settings)&&(Ia(this.settings.inTangents,t),Ia(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;pr(this.settings)&&(Na(this.settings.inTangents,t),Na(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(ee("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){ee("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){ee("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&yc(i))for(let a=0,c=i.length;a!==c;++a){let u=i[a];if(isNaN(u)){ee("KeyframeTrack: Value is not a valid number.",this,a,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===mr,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,u=t[a],l=t[a+1];if(u!==l&&(a!==1||u!==t[0]))if(i)c=!0;else{let h=a*n,d=h-n,f=h+n;for(let p=0;p!==n;++p){let g=e[h+p];if(g!==e[d+p]||g!==e[f+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[h+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,u=0;u!==n;++u)e[c+u]=e[a+u];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,pr(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Ia(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Na(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Ue.prototype.ValueTypeName="";Ue.prototype.TimeBufferType=Float32Array;Ue.prototype.ValueBufferType=Float32Array;Ue.prototype.DefaultInterpolation=br;var bn=class extends Ue{constructor(t,e,n){super(t,e,n)}};bn.prototype.ValueTypeName="bool";bn.prototype.ValueBufferType=Array;bn.prototype.DefaultInterpolation=Mi;bn.prototype.InterpolantFactoryMethodLinear=void 0;bn.prototype.InterpolantFactoryMethodSmooth=void 0;var zr=class extends Ue{constructor(t,e,n,i){super(t,e,n,i)}};zr.prototype.ValueTypeName="color";var kr=class extends Ue{constructor(t,e,n,i){super(t,e,n,i)}};kr.prototype.ValueTypeName="number";var Gr=class extends yn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),u=t*a;for(let l=u+a;u!==l;u+=4)me.slerpFlat(r,0,o,u-a,o,u,c);return r}},Li=class extends Ue{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Gr(this.times,this.values,this.getValueSize(),t)}};Li.prototype.ValueTypeName="quaternion";Li.prototype.InterpolantFactoryMethodSmooth=void 0;var vn=class extends Ue{constructor(t,e,n){super(t,e,n)}};vn.prototype.ValueTypeName="string";vn.prototype.ValueBufferType=Array;vn.prototype.DefaultInterpolation=Mi;vn.prototype.InterpolantFactoryMethodLinear=void 0;vn.prototype.InterpolantFactoryMethodSmooth=void 0;var Vr=class extends Ue{constructor(t,e,n,i){super(t,e,n,i)}};Vr.prototype.ValueTypeName="vector";var Hr=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,c,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(l){a++,r===!1&&i.onStart!==void 0&&i.onStart(l,o,a),r=!0},this.itemEnd=function(l){o++,i.onProgress!==void 0&&i.onProgress(l,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(l){i.onError!==void 0&&i.onError(l)},this.resolveURL=function(l){return l=l.normalize("NFC"),c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,h){return u.push(l,h),this},this.removeHandler=function(l){let h=u.indexOf(l);return h!==-1&&u.splice(h,2),this},this.getHandler=function(l){for(let h=0,d=u.length;h<d;h+=2){let f=u[h],p=u[h+1];if(f.global&&(f.lastIndex=0),f.test(l))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},rl=new Hr,Wr=class{constructor(t){this.manager=t!==void 0?t:rl,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Wr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mo="\\[\\]\\.:\\/",xu=new RegExp("["+Mo+"]","g"),So="[^"+Mo+"]",_u="[^"+Mo.replace("\\.","")+"]",yu=/((?:WC+[\/:])*)/.source.replace("WC",So),bu=/(WCOD+)?/.source.replace("WCOD",_u),vu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",So),Mu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",So),Su=new RegExp("^"+yu+bu+vu+Mu+"$"),Tu=["material","materials","bones","map"],oo=class{constructor(t,e,n){let i=n||te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},te=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(xu,"")}static parseTrackName(t){let e=Su.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Tu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){se("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let l=0;l<t.length;l++)if(t[l].name===u){u=l;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let o=t[i];if(o===void 0){let u=e.nodeName;ee("PropertyBinding: Trying to update property for track: "+u+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};te.Composite=oo;te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};te.prototype.GetterByBindingType=[te.prototype._getValue_direct,te.prototype._getValue_array,te.prototype._getValue_arrayElement,te.prototype._getValue_toArray];te.prototype.SetterByBindingTypeAndVersioning=[[te.prototype._setValue_direct,te.prototype._setValue_direct_setNeedsUpdate,te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[te.prototype._setValue_array,te.prototype._setValue_array_setNeedsUpdate,te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[te.prototype._setValue_arrayElement,te.prototype._setValue_arrayElement_setNeedsUpdate,te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[te.prototype._setValue_fromArray,te.prototype._setValue_fromArray_setNeedsUpdate,te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rp=new Float32Array(1);var Ro=class Ro{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};Ro.prototype.isMatrix2=!0;var ao=Ro;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");var Nu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Du=`#ifdef USE_ALPHAHASH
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
#endif`,Lu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Uu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ou=`#ifdef USE_AOMAP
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
#endif`,zu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ku=`#ifdef USE_BATCHING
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
#endif`,Gu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xu=`#ifdef USE_IRIDESCENCE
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
#endif`,qu=`#ifdef USE_BUMPMAP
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
#endif`,Yu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$u=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ku=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ju=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ju=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Qu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,th=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,eh=`#define PI 3.141592653589793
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
} // validated`,nh=`vec3 transformedNormal = objectNormal;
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
#endif`,ih=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,oh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ah="gl_FragColor = linearToOutputTexel( gl_FragColor );",lh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ch=`#ifdef USE_ENVMAP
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
#endif`,uh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,hh=`#ifdef USE_ENVMAP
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
#endif`,fh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dh=`#ifdef USE_ENVMAP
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
#endif`,ph=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_h=`#ifdef USE_GRADIENTMAP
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
}`,yh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mh=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Sh=`#ifdef USE_ENVMAP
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
#endif`,Th=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ah=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Eh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rh=`PhysicalMaterial material;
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
#endif`,Ch=`uniform sampler2D dfgLUT;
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
}`,Ph=`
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
#endif`,Ih=`#if defined( RE_IndirectDiffuse )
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
#endif`,Nh=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dh=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Lh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Uh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Oh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gh=`#if defined( USE_POINTS_UV )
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
#endif`,Vh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xh=`#if defined( USE_MORPHCOLORS )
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
#endif`,qh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yh=`#ifdef USE_MORPHTARGETS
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
#endif`,$h=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kh=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,tf=`#ifdef USE_NORMALMAP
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
#endif`,ef=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,of=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,af=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,uf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ff=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,df=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xf=`float getShadowMask() {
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
}`,_f=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yf=`#ifdef USE_SKINNING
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
#endif`,bf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vf=`#ifdef USE_SKINNING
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
#endif`,Mf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Af=`#ifdef USE_TRANSMISSION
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
#endif`,Ef=`#ifdef USE_TRANSMISSION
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
#endif`,Rf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,If=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Nf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Df=`uniform sampler2D t2D;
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
}`,Lf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Uf=`uniform float backgroundBlurriness;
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
}`,Ff=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Of=`#include <common>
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
}`,zf=`#if DEPTH_PACKING == 3200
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
}`,kf=`#define DISTANCE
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
}`,Gf=`#define DISTANCE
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
}`,Vf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wf=`uniform float scale;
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
}`,Xf=`uniform vec3 diffuse;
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
}`,qf=`#include <common>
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
}`,Yf=`uniform vec3 diffuse;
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
}`,$f=`#define LAMBERT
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
}`,Zf=`#define LAMBERT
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
}`,Kf=`#define MATCAP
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
}`,Jf=`#define MATCAP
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
}`,jf=`#define NORMAL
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
}`,Qf=`#define NORMAL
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
}`,td=`#define PHONG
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
}`,ed=`#define PHONG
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
}`,nd=`#define STANDARD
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
}`,id=`#define STANDARD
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
}`,rd=`#define TOON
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
}`,sd=`#define TOON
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
}`,od=`uniform float size;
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
}`,ad=`uniform vec3 diffuse;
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
}`,ld=`#include <common>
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
}`,cd=`uniform vec3 color;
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
}`,ud=`uniform float rotation;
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
}`,hd=`uniform vec3 diffuse;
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
}`,kt={alphahash_fragment:Nu,alphahash_pars_fragment:Du,alphamap_fragment:Lu,alphamap_pars_fragment:Uu,alphatest_fragment:Fu,alphatest_pars_fragment:Bu,aomap_fragment:Ou,aomap_pars_fragment:zu,batching_pars_vertex:ku,batching_vertex:Gu,begin_vertex:Vu,beginnormal_vertex:Hu,bsdfs:Wu,iridescence_fragment:Xu,bumpmap_pars_fragment:qu,clipping_planes_fragment:Yu,clipping_planes_pars_fragment:$u,clipping_planes_pars_vertex:Zu,clipping_planes_vertex:Ku,color_fragment:Ju,color_pars_fragment:ju,color_pars_vertex:Qu,color_vertex:th,common:eh,defaultnormal_vertex:nh,displacementmap_pars_vertex:ih,displacementmap_vertex:rh,emissivemap_fragment:sh,emissivemap_pars_fragment:oh,colorspace_fragment:ah,colorspace_pars_fragment:lh,envmap_fragment:ch,envmap_common_pars_fragment:uh,envmap_pars_fragment:hh,envmap_pars_vertex:fh,envmap_physical_pars_fragment:Sh,envmap_vertex:dh,fog_vertex:ph,fog_pars_vertex:mh,fog_fragment:gh,fog_pars_fragment:xh,gradientmap_pars_fragment:_h,lightmap_pars_fragment:yh,lights_lambert_fragment:bh,lights_lambert_pars_fragment:vh,lights_pars_begin:Mh,lights_toon_fragment:Th,lights_toon_pars_fragment:wh,lights_phong_fragment:Ah,lights_phong_pars_fragment:Eh,lights_physical_fragment:Rh,lights_physical_pars_fragment:Ch,lights_fragment_begin:Ph,lights_fragment_maps:Ih,lights_fragment_end:Nh,lightprobes_pars_fragment:Dh,logdepthbuf_fragment:Lh,logdepthbuf_pars_fragment:Uh,logdepthbuf_pars_vertex:Fh,logdepthbuf_vertex:Bh,map_fragment:Oh,map_pars_fragment:zh,map_particle_fragment:kh,map_particle_pars_fragment:Gh,metalnessmap_fragment:Vh,metalnessmap_pars_fragment:Hh,morphinstance_vertex:Wh,morphcolor_vertex:Xh,morphnormal_vertex:qh,morphtarget_pars_vertex:Yh,morphtarget_vertex:$h,normal_fragment_begin:Zh,normal_fragment_maps:Kh,normal_pars_fragment:Jh,normal_pars_vertex:jh,normal_vertex:Qh,normalmap_pars_fragment:tf,clearcoat_normal_fragment_begin:ef,clearcoat_normal_fragment_maps:nf,clearcoat_pars_fragment:rf,iridescence_pars_fragment:sf,opaque_fragment:of,packing:af,premultiplied_alpha_fragment:lf,project_vertex:cf,dithering_fragment:uf,dithering_pars_fragment:hf,roughnessmap_fragment:ff,roughnessmap_pars_fragment:df,shadowmap_pars_fragment:pf,shadowmap_pars_vertex:mf,shadowmap_vertex:gf,shadowmask_pars_fragment:xf,skinbase_vertex:_f,skinning_pars_vertex:yf,skinning_vertex:bf,skinnormal_vertex:vf,specularmap_fragment:Mf,specularmap_pars_fragment:Sf,tonemapping_fragment:Tf,tonemapping_pars_fragment:wf,transmission_fragment:Af,transmission_pars_fragment:Ef,uv_pars_fragment:Rf,uv_pars_vertex:Cf,uv_vertex:Pf,worldpos_vertex:If,background_vert:Nf,background_frag:Df,backgroundCube_vert:Lf,backgroundCube_frag:Uf,cube_vert:Ff,cube_frag:Bf,depth_vert:Of,depth_frag:zf,distance_vert:kf,distance_frag:Gf,equirect_vert:Vf,equirect_frag:Hf,linedashed_vert:Wf,linedashed_frag:Xf,meshbasic_vert:qf,meshbasic_frag:Yf,meshlambert_vert:$f,meshlambert_frag:Zf,meshmatcap_vert:Kf,meshmatcap_frag:Jf,meshnormal_vert:jf,meshnormal_frag:Qf,meshphong_vert:td,meshphong_frag:ed,meshphysical_vert:nd,meshphysical_frag:id,meshtoon_vert:rd,meshtoon_frag:sd,points_vert:od,points_frag:ad,shadow_vert:ld,shadow_frag:cd,sprite_vert:ud,sprite_frag:hd},dt={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pt}},envmap:{envMap:{value:null},envMapRotation:{value:new Pt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pt},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0},uvTransform:{value:new Pt}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}}},sl={basic:{uniforms:Ae([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:Ae([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Et(0)},envMapIntensity:{value:1}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:Ae([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:Ae([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:Ae([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new Et(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:Ae([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:Ae([dt.points,dt.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:Ae([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:Ae([dt.common,dt.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:Ae([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:Ae([dt.sprite,dt.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pt}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distance:{uniforms:Ae([dt.common,dt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distance_vert,fragmentShader:kt.distance_frag},shadow:{uniforms:Ae([dt.lights,dt.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};sl.physical={uniforms:Ae([sl.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pt},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Pt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pt},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pt},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pt},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pt},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pt}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};var fd=new Pt;fd.set(-1,0,0,0,1,0,0,0,1);var U_={[uo]:"LINEAR_TONE_MAPPING",[ho]:"REINHARD_TONE_MAPPING",[fo]:"CINEON_TONE_MAPPING",[po]:"ACES_FILMIC_TONE_MAPPING",[go]:"AGX_TONE_MAPPING",[xo]:"NEUTRAL_TONE_MAPPING",[mo]:"CUSTOM_TONE_MAPPING"};var F_=new Float32Array(16),B_=new Float32Array(9),O_=new Float32Array(4);var z_={[uo]:"Linear",[ho]:"Reinhard",[fo]:"Cineon",[po]:"ACESFilmic",[go]:"AgX",[xo]:"Neutral",[mo]:"Custom"};var k_={[Da]:"SHADOWMAP_TYPE_PCF",[La]:"SHADOWMAP_TYPE_VSM"};var G_={[Va]:"ENVMAP_MODE_REFRACTION"};var V_={[co]:"ENVMAP_BLENDING_MULTIPLY",[za]:"ENVMAP_BLENDING_MIX",[ka]:"ENVMAP_BLENDING_ADD"};var dd=new Pt;dd.set(-1,0,0,0,1,0,0,0,1);var H_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);function Mn(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new Ut;c.morphTargetsRelative=a;let u=0;for(let l=0;l<s.length;++l){let h=s[l],d=0,f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;c.addGroup(u,p,l),u+=p}}if(e){let l=0,h=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let p=0;p<f.count;++p)h.push(f.getX(p)+l);l+=s[d].attributes.position.count}c.setIndex(h)}for(let l in r){let h=ol(r[l]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;c.setAttribute(l,h)}for(let l in o){let h=o[l][0].length;if(h!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[l]=[];for(let d=0;d<h;++d){let f=[];for(let g=0;g<o[l].length;++g)f.push(o[l][g][d]);let p=ol(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;c.morphAttributes[l].push(p)}}}return c}function ol(s){let t,e,n,i=-1,r=0;for(let u=0;u<s.length;++u){let l=s[u];if(t===void 0&&(t=l.array.constructor),t!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=l.itemSize),e!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=l.normalized),n!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=l.gpuType),i!==l.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=l.count*e}let o=new t(r),a=new ge(o,e,n),c=0;for(let u=0;u<s.length;++u){let l=s[u];if(l.isInterleavedBufferAttribute){let h=c/e;for(let d=0,f=l.count;d<f;d++)for(let p=0;p<e;p++){let g=l.getComponent(d,p);a.setComponent(d+h,p,g)}}else o.set(l.array,c);c+=l.count*e}return i!==void 0&&(a.gpuType=i),a}var pd="summer";function dl(s){pd=s}var Sn=new Map,md=["asphalt_02","ballast","ballast_light","concrete_floor","concrete_floor_worn_001","concrete_moss","corrugated_iron","forest_floor","rusty_metal_04"],gd=["asphalt_02_nor","concrete_floor_nor","corrugated_iron_nor"];async function pl(s,t=!1){for(let e of md)Sn.has(e)||Sn.set(e,await s(e));if(t)for(let e of gd)Sn.has(e)||Sn.set(e,await s(e))}function xd(s){let t=Sn.get(s);if(!t)throw Error("surface not loaded: "+s);return t}var al=new Map;function St(s,t={}){let e=JSON.stringify([new Et(s).getHex(),t]),n=al.get(e);return n||(n=new oe({color:s,roughness:t.rough??.8,metalness:t.metal??0,map:t.map?xd(t.map):null,side:t.side??Ui}),t.map&&Sn.has(t.map+"_nor")&&(n.normalMap=Sn.get(t.map+"_nor")),t.emissive!==void 0&&(n.emissive=new Et(t.emissive),n.emissiveIntensity=t.glow??1),t.opacity!==void 0&&t.opacity<1&&(n.transparent=!0,n.opacity=t.opacity,n.depthWrite=!1),t.lamp&&(n.userData.lamp=!0),t.indoor&&(n.userData.indoor=!0),t.organic&&(n.userData.organic=!0),t.finish&&(n.userData.finish=t.finish),al.set(e,n)),n}var $r='"Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans CJK JP","Noto Sans JP","Yu Gothic",sans-serif';function re(s,t,e,n={}){let i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d"),s,t);let r=new Ne(i);r.colorSpace=jt,n.repeat&&(r.wrapS=r.wrapT=Te);let o=new oe({map:r,roughness:n.rough??.7});return n.glow&&(o.emissive=new Et(16777215),o.emissiveMap=r,o.emissiveIntensity=n.glow),n.lamp&&(o.userData.lamp=!0),n.indoor&&(o.userData.indoor=!0),n.clean&&(o.userData.clean=!0),n.metal&&(o.metalness=n.metal),o}function ae(s,t,e,n){let i=qt(n.seed??97);for(let r=0;r<(n.stains??0)*18;r++){let o=i()*t,a=i()*e,c=6+i()*t*.18,u=4+i()*e*.12,l=s.createRadialGradient(o,a,0,o,a,Math.max(c,u)),h=.04+i()*.08;l.addColorStop(0,`rgba(40,34,28,${h})`),l.addColorStop(1,"rgba(40,34,28,0)"),s.fillStyle=l,s.beginPath(),s.ellipse(o,a,c,u,i()*3,0,7),s.fill()}for(let r=0;r<(n.streaks??0)*30;r++){let o=i()*t,a=e*(.2+i()*.8),c=1+i()*3,u=s.createLinearGradient(0,0,0,a);u.addColorStop(0,`rgba(30,28,24,${.1+i()*.14})`),u.addColorStop(1,"rgba(30,28,24,0)"),s.fillStyle=u,s.fillRect(o,0,c,a)}s.lineCap="round";for(let r=0;r<(n.cracks??0)*8;r++){let o=i()*t,a=i()*e,c=i()*6.28;s.strokeStyle=`rgba(25,22,20,${.25+i()*.25})`,s.lineWidth=.6+i()*.8,s.beginPath(),s.moveTo(o,a);for(let u=0;u<6+i()*14;u++)c+=(i()-.5)*1.2,o+=Math.cos(c)*(3+i()*6),a+=Math.sin(c)*(3+i()*6),s.lineTo(o,a);s.stroke()}for(let r=0;r<(n.gum??0)*60;r++){let o=i()*t,a=i()*e,c=1+i()*2.2;s.fillStyle=i()<.7?`rgba(40,38,36,${.35+i()*.3})`:`rgba(210,205,195,${.3+i()*.3})`,s.beginPath(),s.ellipse(o,a,c,c*(.7+i()*.3),i()*3,0,7),s.fill()}for(let r=0;r<(n.rust??0)*24;r++){let o=i()*t,a=i()*e,c=1+i()*4;if(s.fillStyle=`rgba(${120+i()*40|0},${60+i()*20|0},${30+i()*15|0},${.25+i()*.35})`,s.beginPath(),s.ellipse(o,a,c,c*.7,i()*3,0,7),s.fill(),i()<.5){let u=s.createLinearGradient(0,a,0,a+12+i()*30);u.addColorStop(0,"rgba(120,60,30,.25)"),u.addColorStop(1,"rgba(120,60,30,0)"),s.fillStyle=u,s.fillRect(o-1,a,2,40)}}if(n.moss){let r=s.createLinearGradient(0,e*.7,0,e);r.addColorStop(0,"rgba(60,80,40,0)"),r.addColorStop(1,`rgba(60,80,40,${.25*n.moss})`),s.fillStyle=r,s.fillRect(0,e*.7,t,e*.3);for(let o=0;o<40*n.moss;o++)s.fillStyle=`rgba(${50+i()*30|0},${80+i()*30|0},${35+i()*15|0},${.2+i()*.3})`,s.beginPath(),s.ellipse(i()*t,e*(.8+i()*.2),2+i()*6,1+i()*3,0,0,7),s.fill()}}function Zr(s="#77736d"){return Co("wa"+s,()=>re(512,512,(t,e,n)=>{let i=Sn.get("asphalt_02")?.image;i?t.drawImage(i,0,0,e,n):(t.fillStyle="#555",t.fillRect(0,0,e,n)),t.globalCompositeOperation="multiply",t.fillStyle=s,t.fillRect(0,0,e,n),t.globalCompositeOperation="source-over";let r=qt(5);for(let o=0;o<5;o++)t.fillStyle=`rgba(${r()<.5?"25,25,25":"120,112,100"},${.07+r()*.08})`,t.fillRect(r()*e*.8,r()*n*.8,30+r()*140,20+r()*90);ae(t,e,n,{stains:1.6,cracks:2.2,gum:1,moss:.3,seed:31});for(let o=0;o<7;o++){let a=r()*e,c=r()*n,u=20+r()*60,l=t.createRadialGradient(a,c,0,a,c,u);l.addColorStop(0,`rgba(15,14,12,${.25+r()*.25})`),l.addColorStop(1,"rgba(15,14,12,0)"),t.fillStyle=l,t.fillRect(a-u,c-u,2*u,2*u)}{let o=t.createLinearGradient(e*.3,0,e*.7,0);o.addColorStop(0,"rgba(230,225,215,0)"),o.addColorStop(.5,"rgba(230,225,215,.12)"),o.addColorStop(1,"rgba(230,225,215,0)"),t.fillStyle=o,t.fillRect(0,0,e,n)}},{repeat:!0,rough:.85}),!0)}function ml(s="#6d7678"){return Co("ps"+s,()=>re(128,128,(t,e,n)=>{t.fillStyle=s,t.fillRect(0,0,e,n),gl(t,e,n,600,.06,13),ae(t,e,n,{stains:.8,rust:1.4,streaks:.6,seed:17})},{repeat:!0,rough:.72,metal:.25}))}var ll=new Map;function Co(s,t,e=!1){let n=ll.get(s);return n||(n=t(),e&&(n.userData.cleared=!0),ll.set(s,n)),n}function gl(s,t,e,n,i,r){let o=qt(r);for(let a=0;a<n;a++)s.fillStyle=o()<.5?`rgba(0,0,0,${i*o()})`:`rgba(255,255,255,${i*o()})`,s.fillRect(o()*t,o()*e,1+o()*2,1+o()*2)}function Po(s,t=8,e={}){return Co("sd"+s+t+e.roof,()=>re(128,128,(n,i,r)=>{n.fillStyle=s,n.fillRect(0,0,i,r);let o=i/t;for(let c=0;c<i;c+=o){let u=e.roof?n.createLinearGradient(0,c,0,c+o):n.createLinearGradient(c,0,c+o,0);u.addColorStop(0,"rgba(255,255,255,.12)"),u.addColorStop(.5,"rgba(0,0,0,.14)"),u.addColorStop(1,"rgba(255,255,255,.12)"),n.fillStyle=u,e.roof?n.fillRect(0,c,i,o):n.fillRect(c,0,o,r)}let a=qt(s.length*7+t);for(let c=0;c<10;c++)n.fillStyle=`rgba(${e.roof?110:90},${e.roof?60:70},40,${.03+a()*.05})`,n.fillRect(a()*i,a()*r,2+a()*6,10+a()*40);gl(n,i,r,600,.05,9),n.fillStyle=`rgba(255,250,240,${.05+a()*.05})`,n.fillRect(0,0,i,r);{let c=Math.floor(a()*4)*i/4;n.fillStyle=`rgba(${a()<.5?"40,30,25":"150,140,125"},${.12+a()*.1})`,n.fillRect(c,a()*r*.5,i/4,r*.5)}ae(n,i,r,{rust:1.2,streaks:.6,stains:.7,seed:s.length*5+t})},{repeat:!0,rough:.74,metal:.2}))}var cl=new Map;function fe(s="#bdbab3",t=!0){let e=s+t,n=cl.get(e);if(!n){let i=qt(7);n=re(256,256,(r,o,a)=>{r.fillStyle=s,r.fillRect(0,0,o,a);for(let c=0;c<5e3;c++){let u=i();r.fillStyle=u<.5?`rgba(0,0,0,${.03+i()*.05})`:`rgba(255,255,255,${.03+i()*.05})`,r.fillRect(i()*o,i()*a,1+i()*2,1+i()*2)}for(let c=0;c<8;c++)r.fillStyle=`rgba(80,70,60,${.03+i()*.04})`,r.beginPath(),r.ellipse(i()*o,i()*a,20+i()*50,10+i()*30,i()*3,0,7),r.fill();t&&(r.fillStyle="rgba(0,0,0,.18)",r.fillRect(0,0,o,2),r.fillRect(0,0,2,a)),ae(r,o,a,{stains:2,cracks:1.2,streaks:1.3,moss:1.2,seed:s.length*13+(t?1:0)});for(let c=0;c<60;c++)r.fillStyle=i()<.5?`rgba(225,220,210,${.25+i()*.3})`:`rgba(40,36,32,${.25+i()*.3})`,r.fillRect(i()*o,i()*a,1+i()*4,1+i()*3)},{repeat:!0,rough:.85}),cl.set(e,n)}return n}function Kr(s,t){let e=s.attributes.position,n=s.attributes.normal,i=new Float32Array(e.count*2);for(let r=0;r<e.count;r++){let o=Math.abs(n.getX(r)),a=Math.abs(n.getY(r)),c=Math.abs(n.getZ(r)),u,l;a>=o&&a>=c?(u=e.getX(r),l=e.getZ(r)):o>=c?(u=e.getZ(r),l=e.getY(r)):(u=e.getX(r),l=e.getY(r)),i[r*2]=u/t,i[r*2+1]=l/t}return s.setAttribute("uv",new ge(i,2)),s}var $_=new L(0,1,0);function qt(s){return()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296}var Jr=[],Io=[],xl=!0;function No(s){xl=s}var Yr=null;var ul=s=>Yr?Yr.ax-s:s,hl=s=>Yr?Yr.az-s:s;function jr(s,t,e,n,i){s=ul(s),e=ul(e),t=hl(t),n=hl(n),xl&&Jr.push({x0:Math.min(s,e),z0:Math.min(t,n),x1:Math.max(s,e),z1:Math.max(t,n),y0:i,y1:i,axis:-1})}function Bi(s,t,e){if(!e.length)return;let n=Mn(e.map(i=>(i.userData.keepUV||(i.deleteAttribute("uv"),i.setAttribute("uv",new at(new Float32Array(i.attributes.position.count*2),2))),i.index?i.toNonIndexed():i)),!1);n&&s.add(new Ot(n,t))}var Oi=(s,t,e,n,i=1,r=1,o=1,a=0,c=0,u=0)=>{let l=new Wt().compose(new L(t,e,n),new me().setFromEuler(new Ze(u,a,c)),new L(i,r,o)),h=s.clone().applyMatrix4(l);return h.userData={...s.userData},h},fl=new Map;function Do(s,t="leaf"){let e=s+t,n=fl.get(e);if(!n){let i=qt(t==="needle"?5:9);n=re(128,128,(r,o,a)=>{r.clearRect(0,0,o,a);let c={r:(s>>16&255)/255,g:(s>>8&255)/255,b:(s&255)/255},u=l=>`rgb(${Math.min(255,c.r*255*l)|0},${Math.min(255,c.g*255*l)|0},${Math.min(255,c.b*255*l)|0})`;if(t==="needle")for(let l=0;l<9;l++){let h=16+i()*96,d=16+i()*96;for(let f=0;f<40;f++){let p=i()*6.283,g=8+i()*16;r.strokeStyle=u(.6+i()*.7),r.lineWidth=1.2+i()*.8,r.beginPath(),r.moveTo(h,d),r.lineTo(h+Math.cos(p)*g,d+Math.sin(p)*g),r.stroke()}}else for(let l=0;l<70;l++){let h=12+i()*104,d=12+i()*104,f=i()*6.283,p=5+i()*7;r.fillStyle=u(.55+i()*.8),r.beginPath(),r.ellipse(h,d,p,p*.5,f,0,7),r.fill()}},{rough:.9}),n.alphaTest=.5,n.side=xe,n.userData.organic=!0,n.map.generateMipmaps=!1,n.map.minFilter=un,fl.set(e,n)}return n}function _l(s,t,e,n,i,r,o,a){let c=new we(1,1);c.userData.keepUV=!0;let u=Math.round(8+r*a*o*7),l=n+o*.45;for(let h=0;h<u;h++){let d=t()*6.283,f=Math.acos(1-t()*1.6),p=.5+.5*Math.sqrt(t()),g=Math.sin(f)*Math.cos(d)*p,x=Math.cos(f)*p,b=Math.sin(f)*Math.sin(d)*p,m=(.35+t()*.35)*Math.min(r,a,1.6),S=x<.3?0:x<.7?1:2,_=e+g*r*.5,y=n+x*o,M=i+b*a*.5;for(let v of[0,1.5708]){let T=Oi(c,_,y,M,m,m,m,t()*6.283+v,(t()-.5)*1.2,(t()-.5)*1.2),w=new L(_-e,(y-l)*1.5,M-i).normalize(),A=T.attributes.normal;for(let E=0;E<A.count;E++)A.setXYZ(E,w.x,w.y,w.z);s[Math.min(3,S+(t()<.25?1:0))].push(T)}}}function Uo(s){let t=new DataView(s),e=t.getUint32(4,!0),n=t.getFloat32(8,!0),i=t.getFloat32(12,!0);return{n:e,spacing:n,half:i,h:new Float32Array(s,16,e*e)}}function yl(s,t,e){let n=(t+s.half)/s.spacing,i=(e+s.half)/s.spacing;if(n<0||i<0||n>s.n-1.001||i>s.n-1.001)return NaN;let r=Math.floor(n),o=Math.floor(i),a=n-r,c=i-o,u=s.n,l=s.h[o*u+r],h=s.h[o*u+r+1],d=s.h[(o+1)*u+r],f=s.h[(o+1)*u+r+1];return(l*(1-a)+h*a)*(1-c)+(d*(1-a)+f*a)*c}var ts=class{constructor(t,e){this.near=t;this.far=e;tn(this,"base",0);tn(this,"override",null);tn(this,"hole",null)}raw(t,e){let n=yl(this.near,t,e);return n!==n&&(n=yl(this.far,t,e)),n!==n&&(n=5),n}flatten(t){let e=this.near,n=e.n,i=2,r=new Uint8Array(n*n);for(let o=0;o<n;o++)for(let a=0;a<n;a++)r[o*n+a]=t(-e.half+a*e.spacing,-e.half+o*e.spacing)?1:0;for(let o=0;o<2;o++){let a=e.h.slice();for(let c=i;c<n-i;c++)for(let u=i;u<n-i;u++){if(r[c*n+u])continue;let l=0,h=0;for(let d=-i;d<=i;d++)for(let f=-i;f<=i;f++){let p=(c+d)*n+u+f;if(r[p])continue;let g=3-Math.max(Math.abs(f),Math.abs(d));l+=a[p]*g,h+=g}h&&(e.h[c*n+u]=l/h)}}}height(t,e){let n=this.raw(t,e);return this.override?this.override(t,e,n):n}};function bl(s,t,e,n,i){let r=Math.round(2*t/e)+1,o=new Float32Array(r*r*3),a=new Float32Array(r*r*2);for(let l=0;l<r;l++)for(let h=0;h<r;h++){let d=-t+h*e,f=-t+l*e,p=l*r+h,g=s.height(d,f);n>0&&Math.abs(d)<n&&Math.abs(f)<n&&(g-=i),o[p*3]=d,o[p*3+1]=g,o[p*3+2]=f,a[p*2]=h/(r-1),a[p*2+1]=1-l/(r-1)}let c=[];for(let l=0;l<r-1;l++)for(let h=0;h<r-1;h++){let d=l*r+h,f=d+1,p=d+r,g=p+1;if(s.hole){let x=-t+(h+.5)*e,b=-t+(l+.5)*e,m=e*.5;if(s.hole(x-m,b-m)||s.hole(x+m,b-m)||s.hole(x-m,b+m)||s.hole(x+m,b+m)||s.hole(x,b))continue}c.push(d,p,f,f,p,g)}let u=new Ut;return u.setAttribute("position",new ge(o,3)),u.setAttribute("uv",new ge(a,2)),u.setIndex(c),u.computeVertexNormals(),u}function He(s,t){let e=Math.sin(s*127.1+t*311.7)*43758.5453;return e-Math.floor(e)}function Qr(s,t){let e=Math.floor(s),n=Math.floor(t),i=s-e,r=t-n;i=i*i*(3-2*i),r=r*r*(3-2*r);let o=He(e,n),a=He(e+1,n),c=He(e,n+1),u=He(e+1,n+1);return o+(a-o)*i+(c-o)*r+(o-a-c+u)*i*r}var _d=s=>(s/=255,s<=.04045?s/12.92:Math.pow((s+.055)/1.055,2.4)),Lo=s=>(s=Math.max(0,Math.min(1,s)),255*(s<=.0031308?s*12.92:1.055*Math.pow(s,1/2.4)-.055));function Fo(s,t,e){let n=s.width,i=s.height,r=document.createElement("canvas");r.width=n,r.height=i;let o=r.getContext("2d");o.drawImage(s,0,0);let a=o.getImageData(0,0,n,i),c=a.data,u=new Float32Array(256);for(let l=0;l<256;l++)u[l]=_d(l);for(let l=0;l<i;l++)for(let h=0;h<n;h++){let d=(l*n+h)*4,f=u[c[d]],p=u[c[d+1]],g=u[c[d+2]],x=.2126*f+.7152*p+.0722*g;f=(x+(f-x)*.8)*.9+.012,p=(x+(p-x)*.8)*.9+.013,g=(x+(g-x)*.8)*.9+.013;let b=.2126*f+.7152*p+.0722*g;if(b>.1){let m=(.1+(b-.1)*.35)/b;f*=m,p*=m,g*=m}if(t<1e3&&!(p>f*1.1&&p>g*1.06&&p>.02)){let m=-t+(h+.5)*2*t/n,S=-t+(l+.5)*2*t/i,_=He(Math.floor(m/3),Math.floor(S/3)),y=.95+.1*He(h,l),M=(.2+.035*_)*y;f=M*1.02*.8+f*.2,p=M*.8+p*.2,g=M*.94*.8+g*.2}else if(t<1e3&&(()=>{let m=-t+(h+.5)*2*t/n,S=-t+(l+.5)*2*t/i;if(m<-10||m>120||S<-50||S>35)return!1;let _=e.height(m,S);return _>4.5&&_<12})()){let m=-t+(h+.5)*2*t/n,S=-t+(l+.5)*2*t/i,_=.85+.3*He(h,l);if(Qr(m*.35,S*.35)>.5)f=.034*_,p=.058*_,g=.022*_;else{let M=Math.floor(e.height(m,S)*2.5)%2?1:.86;f=.13*M*_,p=.118*M*_,g=.098*M*_}}else if(t<1e3){let m=-t+(h+.5)*2*t/n,S=-t+(l+.5)*2*t/i,_=Qr(m*.22+11,S*.22+5)*.7+Qr(m*.6,S*.6)*.3,y=.8+.4*He(h,l);if(_>.6)f=(.045*.7+f*.3)*y,p=(.085*.7+p*.3)*y,g=(.03*.7+g*.3)*y;else if(_>.57){let M=.26*(.95+.1*He(h,l));f=M*1.01,p=M,g=M*.96}else{let M=He(Math.floor(m/3),Math.floor(S/3)),v=.95+.1*He(h,l),T=(.2+.035*M)*v;f=T*1.02*.85+f*.15,p=T*.85+p*.15,g=T*.94*.85+g*.15}}c[d]=Lo(f),c[d+1]=Lo(p),c[d+2]=Lo(g),c[d+3]=255}return o.putImageData(a,0,0),r}function vl(s,t){let e=new Ne(s);e.colorSpace=jt,e.anisotropy=8,e.name=t;let n=new oe({map:e,roughness:.95,metalness:0});return n.userData.canopy=t==="photo_far",n.onBeforeCompile=i=>{i.uniforms.canSun={value:new gt(-.709,.497)},i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
      }`)},n.customProgramCacheKey=()=>"canopy",n}function Ml(s,t,e,n=1){let i=new ie,r=new Ot(bl(s,5e3,25*n,630,4),vl(e,"photo_far"));r.receiveShadow=!0,i.add(r);let o=new Ot(bl(s,640,2.5*n,0,0),vl(t,"photo_near"));return o.receiveShadow=!0,i.add(o),i}var Fe=class s{constructor(t){tn(this,"pts");tn(this,"cum");tn(this,"len");let e=[];for(let n of t)(!e.length||Math.hypot(n[0]-e[e.length-1][0],n[1]-e[e.length-1][1])>.05)&&e.push([n[0],n[1]]);this.pts=e,this.cum=[0];for(let n=1;n<e.length;n++)this.cum.push(this.cum[n-1]+Math.hypot(e[n][0]-e[n-1][0],e[n][1]-e[n-1][1]));this.len=this.cum[this.cum.length-1]}at(t){let e=this.cum,n=this.pts,i=1;if(t<=0)i=1;else if(t>=this.len)i=n.length-1;else{let h=1,d=e.length-1;for(;h<d;){let f=h+d>>1;e[f]<t?h=f+1:d=f}i=h}let r=n[i-1],o=n[i],a=e[i]-e[i-1]||1e-6,c=(t-e[i-1])/a,u=(o[0]-r[0])/a,l=(o[1]-r[1])/a;return{x:r[0]+(o[0]-r[0])*c,z:r[1]+(o[1]-r[1])*c,dx:u,dz:l}}dir(t,e=3){let n=this.at(t-e),i=this.at(t+e),r=Math.hypot(i.x-n.x,i.z-n.z)||1;return{dx:(i.x-n.x)/r,dz:(i.z-n.z)/r}}smooth(t=2,e=3){let n=[],i=Math.max(2,Math.ceil(this.len/t));for(let r=0;r<=i;r++){let o=this.at(this.len*r/i);n.push([o.x,o.z])}for(let r=0;r<e;r++){let o=[n[0]];for(let a=1;a<n.length-1;a++)o.push([(n[a-1][0]+2*n[a][0]+n[a+1][0])/4,(n[a-1][1]+2*n[a][1]+n[a+1][1])/4]);o.push(n[n.length-1]),n=o}return new s(n)}offset(t,e=1){let n=[],i=Math.max(2,Math.ceil(this.len/e));for(let r=0;r<=i;r++){let o=this.len*r/i,a=this.at(o),c=this.dir(o,Math.min(2,e*2)),u=typeof t=="number"?t:t(o);n.push([a.x+c.dz*u,a.z-c.dx*u])}return new s(n)}slice(t,e,n=1){let i=[],r=Math.max(1,Math.ceil(Math.abs(e-t)/n));for(let o=0;o<=r;o++){let a=this.at(t+(e-t)*o/r);i.push([a.x,a.z])}return new s(i)}reversed(){return new s([...this.pts].reverse())}project(t,e){let n=1e18,i=0,r=0;for(let o=1;o<this.pts.length;o++){let a=this.pts[o-1],c=this.pts[o],u=c[0]-a[0],l=c[1]-a[1],h=u*u+l*l||1e-9,d=((t-a[0])*u+(e-a[1])*l)/h;d=Math.max(0,Math.min(1,d));let f=a[0]+u*d,p=a[1]+l*d,g=(t-f)**2+(e-p)**2;if(g<n){n=g,i=this.cum[o-1]+Math.sqrt(h)*d;let x=Math.sqrt(h);r=((t-a[0])*l-(e-a[1])*u)/x*-1}}return{s:i,lat:-r,dist:Math.sqrt(n)}}};function Ft(s,t,e,n={}){let i=n.step??2,r=n.tile??2,o=n.s0??0,a=n.s1??s.len,c=Math.max(1,Math.ceil((a-o)/i)),u=t.length,l=n.closed?[...t,t[0]]:t,h=l.length,d=[0];for(let b=1;b<h;b++)d.push(d[b-1]+Math.hypot(l[b][0]-l[b-1][0],l[b][1]-l[b-1][1]));let f=[],p=[],g=[];for(let b=0;b<=c;b++){let m=o+(a-o)*b/c,S=s.at(m),_=s.dir(m,Math.min(3,i)),y=e(m),M=n.lateral?n.lateral(m):0;for(let v=0;v<h;v++){let T=l[v][0]+M;f.push(S.x+_.dz*T,y+l[v][1],S.z-_.dx*T),p.push(m/r,d[v]/r)}}for(let b=0;b<c;b++)for(let m=0;m<h-1;m++){let S=b*h+m,_=S+1,y=S+h,M=y+1;g.push(S,_,y,_,M,y)}let x=new Ut;return x.setAttribute("position",new at(f,3)),x.setAttribute("uv",new at(p,2)),x.setIndex(g),x.computeVertexNormals(),x}function Be(s,t,e=0,n=s.len,i){let r=[];for(let o=e;o<=n;o+=t){let a=o+(i?i():0),c=s.at(a),u=s.dir(a,1.5);r.push({s:a,x:c.x,z:c.z,dx:u.dx,dz:u.dz})}return r}function ni(s,t){let e=[];for(let n of t){let i=n.startsWith("-"),r=s.rails.find(a=>a.id===Number(i?n.slice(1):n));if(!r)throw Error("no way "+n);let o=i?[...r.g].reverse():r.g;for(let a of o)(!e.length||Math.hypot(a[0]-e[e.length-1][0],a[1]-e[e.length-1][1])>.3)&&e.push(a)}return new Fe(e)}function Sl(s){let t=ni(s,["1414342138","645982034","1565065314","638655475","638655473","137964516","171225090","143819527"]).smooth(2,4),e=ni(s,["-211148725","-1565099677","-645982052","-638655476","-638655472","-28728110","-171225087","-171225089"]).smooth(2,4),n=ni(s,["746751547","1433501319","249149387","496678289","137958727","1410539132","1410539131"]).smooth(2,4),i=ni(s,["-171216007","-1433501320","-1565444286","-645982045","-496678290","-181579928","-1410539134","-1410539133"]).smooth(2,4),r=ni(s,["-665043832","-495005748","-171491644","-495005745","171491638"]).smooth(2,4),o=ni(s,["184693566","171491642","495005747","171491643","495005746","171491641"]).smooth(2,4),a=s.water.filter(b=>b.role==="outer"),c=b=>{let m=[];for(let S of a){let _=S.g.filter(y=>y[0]>-400&&y[0]<1200&&Math.abs(y[1])<600);_.length>m.length&&b(_)&&(m=_)}return m},u=a.map(b=>b.g.filter(m=>m[0]>-400&&m[0]<1e3&&Math.abs(m[1])<600)).filter(b=>b.length>10),l=b=>{let m=b[0];for(let S of b)Math.abs(S[0])<Math.abs(m[0])&&(m=S);return m[1]};u.sort((b,m)=>l(b)-l(m));let h=b=>b[0][0]<b[b.length-1][0]?b:[...b].reverse(),d=new Fe(h(u[0])).smooth(2,2),f=new Fe(h(u[u.length-1])).smooth(2,2),p=s.platforms.filter(b=>!b.tunnel&&(b.ref==="1;2"||b.ref==="3;4")).map(b=>b.g),g=s.roads.find(b=>b.id===254325088),x=new Fe(g?[...g.g].sort((b,m)=>b[0]-m[0]):[[-60,-50],[120,4]]).smooth(2,3);return{chuoN:t,chuoS:e,sobuA:n,sobuB:i,maruA:r,maruB:o,riverN:d,riverS:f,platforms:p,sotobori:x}}var Pn="spring";function Tl(s){Pn=s}var Jt=1.2,Bo=11.1,he=Bo+1.1,le=18.9,Yt={x0:-11.5,x1:10.6,z0:-46,z1:50},wl={x:10.55,z:-8,y:le+1.55,yaw:.53,pitch:-.065,fov:50};function es(s,t){let e=(Math.imul(s,1597334677)^Math.imul(t,3812015801))>>>0;return e^=e>>>16,e=Math.imul(e,2246822519)>>>0,e^=e>>>13,(e&65535)/65535}function ri(s,t){let e=Math.floor(s),n=Math.floor(t),i=s-e,r=t-n;i=i*i*(3-2*i),r=r*r*(3-2*r);let o=es(e,n),a=es(e+1,n),c=es(e,n+1),u=es(e+1,n+1);return o+(a-o)*i+(c-o)*r+(o-a-c+u)*i*r}var hn=(s,t)=>ri(s,t)*.55+ri(s*2.1+7,t*2.1+3)*.3+ri(s*4.3+1,t*4.3+11)*.15,_e=s=>Bo-6e-4*Math.max(0,s-60),si=s=>{let t=_e(Math.min(s,60));if(s<60)return t;if(s<190){let e=(s-60)/130;return t+4.4*e*e*(3-2*e)}return t+4.4+Math.min(3.5,(s-190)*.0075)},wt=6.3,oi=28,de=6.2,ai=86;var ze=4.1,Oe=2.1,Dn=-1.3,Al=new WeakMap;function is(s){let t=Al.get(s);if(t)return t;let e=s.riverS,n=Math.ceil(e.len/2)+1,i=new Float32Array(n);for(let o=0;o<n;o++){let a=e.at(o*2),c=s.chuoN.project(a.x,a.z).dist,u=Math.min(5.5,Math.max(1.6,c-3.4)),l=a.x<62?Math.min(1,(62-a.x)/14):a.x>112?Math.min(1,(a.x-112)/14):0;i[o]=a.x<-60||a.x>210?1.6:1.6+(u-1.6)*l*l*(3-2*l)}let r=i.map((o,a)=>{let c=0,u=0;for(let l=-3;l<=3;l++){let h=a+l;h>=0&&h<n&&(c+=i[h],u++)}return c/u});return t=o=>{let a=Math.max(0,Math.min(n-1.001,o/2)),c=Math.floor(a);return r[c]+(r[c+1]-r[c])*(a-c)},Al.set(s,t),t}function rs(s){let t=s.riverS,e=(o,a)=>{let c=p=>{let g=o.at(p);return t.project(g.x+g.dz*a,g.z-g.dx*a).lat-Dn},u=0,l=o.len;for(let p=0;p<50;p++){let g=(u+l)/2;o.at(g).x<70?u=g:l=g}let h=u;for(;h<o.len&&c(h)>0;)h+=.5;let d=h-.5,f=h;for(let p=0;p<30;p++){let g=(d+f)/2;c(g)>0?d=g:f=g}return(d+f)/2},n=(o,a)=>{let c=e(o,a),u=o.at(c);return t.project(u.x+u.dz*a,u.z-u.dx*a).s},i=[n(s.maruA,-Oe),n(s.maruB,Oe)],r=[n(s.maruA,Oe),n(s.maruB,-Oe)];return{h0:Math.min(...i),h1:Math.max(...i),p0:Math.min(...r),p1:Math.max(...r),cross:e}}function yd(s){let t=rs(s),e=s.maruA,n=s.maruB,i=s.riverS;return r=>{if(r.x<-40||r.x>140)return!1;let o=r.y-wt,a=i.project(r.x,r.z);if(a.s>t.h0-2.8&&a.s<t.h1+2.8&&a.lat>-8&&a.lat<4&&o>-2&&o<ze+.85+1.6)return!0;if(o>-1&&o<3.7+.5+.6){for(let c of[e,n])if(c.project(r.x,r.z).dist<1.4+.3+.5)return!0}return!1}}function Rl(s,t){let e=(r,o,a)=>{let c=Math.ceil(r.len/2)+1,u=new Float32Array(c);for(let h=0;h<c;h++){let d=h*2,f=r.at(d),p=r.dir(d),g=0;for(let x of[7,9,11])g+=t.raw(f.x+p.dz*x*o,f.z-p.dx*x*o);u[h]=a(f.x,Math.max(Jt+2.2,Math.min(16,g/3)),f.z)}let l=new Float32Array(c);for(let h=0;h<c;h++){let d=0,f=0;for(let p=-4;p<=4;p++){let g=h+p;g>=0&&g<c&&(d+=u[g],f++)}l[h]=d/f}return h=>{let d=Math.max(0,Math.min(c-1.001,h/2)),f=Math.floor(d);return l[f]+(l[f+1]-l[f])*(d-f)}},n=e(s.riverN,1,(r,o)=>r<74&&r>10?4.6:o),i=e(s.riverS,-1,(r,o)=>r<205?_e(r)-.6:r<285?Math.max(o,9.6):o);return{north:n,south:i}}var ko=90,Go=300,Oo=1.3,Nn=1.75;function Cl(s){let t=is(s);return(e,n)=>{if(e<-120||e>700)return!1;let i=s.riverN.project(e,n),r=s.riverS.project(e,n),o=e>ko-2&&e<Go+2?Nn+1.6:1.2;return i.lat<o&&i.dist<120&&r.dist<120?r.lat>-Math.max(1.2,t(r.s)-.2):!1}}function Vo(s,t,e){return re(512,512,(n,i,r)=>{let o=qt(t);n.fillStyle=s,n.fillRect(0,0,i,r);for(let a=0;a<9e3;a++){let c=o();n.fillStyle=c<.5?`rgba(0,0,0,${.04+o()*.06})`:`rgba(255,255,255,${.03+o()*.05})`,n.fillRect(o()*i,o()*r,1+o()*2.5,1+o()*2.5)}if(e){let a=r/8,c=i/5;for(let u=0;u<8;u++)for(let l=-1;l<6;l++){let h=u%2*c/2,d=o();n.fillStyle=`rgba(${d<.5?"30,28,25":"235,230,220"},${.05+o()*.08})`,n.fillRect(l*c+h+2,u*a+2,c-4,a-4),n.fillStyle="rgba(20,18,16,.45)",n.fillRect(l*c+h,u*a,c,2.5),n.fillRect(l*c+h,u*a,2.5,a)}}else{for(let a=0;a<r;a+=r/8)n.fillStyle="rgba(25,22,20,.25)",n.fillRect(0,a,i,2);for(let a=0;a<40;a++)n.fillStyle="rgba(30,28,26,.5)",n.beginPath(),n.arc(o()*i,Math.floor(o()*8)*r/8+r/16,2.5,0,7),n.fill()}ae(n,i,r,{stains:3,streaks:3.5,cracks:1.5,moss:1.5,rust:.6,seed:t+5});for(let a=0;a<70;a++){let c=o()*i,u=r*(.2+o()*.9),l=n.createLinearGradient(0,0,0,u);l.addColorStop(0,`rgba(18,18,16,${.18+o()*.25})`),l.addColorStop(1,"rgba(18,18,16,0)"),n.fillStyle=l,n.fillRect(c,0,2+o()*7,u)}},{repeat:!0,rough:.92})}var bd=null;function Pl(){return bd??(bd=Vo("#57544e",12,!0))}var El=new Map;function vd(s,t=3){let e=s+":"+t,n=El.get(e);if(n)return n;let i={r:(s>>16&255)/255,g:(s>>8&255)/255,b:(s&255)/255};return n=re(256,256,(r,o,a)=>{let c=qt(t);r.clearRect(0,0,o,a);let u=(l,h=0)=>`rgb(${Math.min(255,i.r*255*l+h*10)|0},${Math.min(255,i.g*255*l+h*6)|0},${Math.min(255,i.b*255*l)|0})`;r.strokeStyle="rgba(70,60,40,.9)",r.lineWidth=1.4;for(let l=0;l<10;l++){r.beginPath();let h=c()*o,d=c()*a;r.moveTo(h,d);for(let f=0;f<5;f++)h+=(c()-.5)*60,d+=(c()-.5)*60,r.lineTo(h,d);r.stroke()}for(let l=0;l<46;l++){let h=22+c()*(o-44),d=22+c()*(a-44),f=10+c()*15,p=c()*6.283,g=.55+c()*.75,x=c()<.15?1:0;r.save(),r.translate(h,d),r.rotate(p),r.scale(1,.55+c()*.45),r.fillStyle=u(g,x),r.beginPath(),r.moveTo(0,f*.9),r.bezierCurveTo(-f*1.1,f*.3,-f*1,-f*.6,-f*.35,-f*.55),r.bezierCurveTo(-f*.2,-f*1.05,f*.2,-f*1.05,f*.35,-f*.55),r.bezierCurveTo(f*1,-f*.6,f*1.1,f*.3,0,f*.9),r.fill(),r.strokeStyle=`rgba(255,255,220,${.12+c()*.12})`,r.lineWidth=1,r.beginPath(),r.moveTo(0,f*.8),r.lineTo(0,-f*.6),r.stroke(),r.restore()}},{rough:.8}),n.alphaTest=.5,n.side=xe,n.userData.organic=!0,n.userData.gain=2.4,n.map.generateMipmaps=!1,n.map.minFilter=un,El.set(e,n),n}var zo=new we(1,1);function ii(s,t,e,n,i){let r=qt(i.seed),o=i.avoid??(()=>!1),a=i.density??2.6,c=i.scale??1,u=new Wt,l=new me,h=new Ze,d=new L,f=new L;for(let p=e;p<n;p+=.45){let g=t(p,0),x=g.h,b=Math.max(1,Math.round(x*a/2.2));for(let m=0;m<b;m++){let S=Math.min(1.08,(m+r())/b*1.08),_=S*x,y=hn(p*.07+i.seed,_*.12)*.75+hn(p*.3,_*.3)*.25,M=hn(p*.022+i.seed*1.3,_*.05+2),v=hn(p*.05+7+i.seed,_*.09+5),T=hn(p*.06+11,_*.11+i.seed),w=i.cover-(S<.15?(.15-S)*2.5:0)-(M>.55?(M-.55)*2.4:0);if(y>w)continue;let A=.12+1*Math.pow(Math.max(0,(w-y)/Math.max(.05,w)),.7)*(.6+.8*hn(p*.15+3,_*.2+9)),E=t(p+(r()-.5)*.4,S),R=A>.55?3:A>.3?2:1;for(let P=0;P<R;P++){let C=A*(P+.4+r()*.6)/R,N=(.55+r()*.65)*c*(P===R-1?1.15:.9);d.copy(E.p).addScaledVector(E.n,C),d.y+=(r()-.5)*.3;let I=Math.atan2(E.n.x,E.n.z)+(r()-.5)*1.4;h.set(-(.2+r()*.9),I,(r()-.5)*3,"YXZ"),l.setFromEuler(h),f.set(N,N,N),u.compose(d,l,f);let D=zo.clone().applyMatrix4(u),F=new L().copy(E.n).multiplyScalar(.8).add(new L(r()-.5,.55+r()*.3,r()-.5).multiplyScalar(.6)).normalize(),V=D.attributes.normal;for(let $=0;$<V.count;$++)V.setXYZ($,F.x,F.y,F.z);D.userData.keepUV=!0;let q=P<R-1?0:r()<.12?3:S>.6||r()<.45?2:1;P===R-1&&(v<.36||S<.35&&r()<.6-S?q=r()<.6?4:0:T>.64&&r()<.55&&(q=5)),o(d)||s[q].push(D)}if(i.curtains&&m===b-1&&hn(p*.045+i.seed*3,1.7)>1-i.curtains){let P=Math.min(x*.7,2.5+hn(p*.13,4.1)*6);for(let C=0;C<P;C+=.32){let N=t(p+(r()-.5)*.8,1-C/x),I=.25+.75*Math.sin(Math.PI*Math.min(1,C/P))*(.6+.6*hn(p*.3,C*.2));for(let D=0;D<3;D++){d.copy(N.p).addScaledVector(N.n,I*(.5+r()*.7)),d.y+=(r()-.5)*.25,h.set(-(.1+r()*.6),Math.atan2(N.n.x,N.n.z)+(r()-.5)*1.6,(r()-.5)*3,"YXZ"),l.setFromEuler(h),f.setScalar((.6+r()*.5)*c),u.compose(d,l,f);let F=zo.clone().applyMatrix4(u);F.userData.keepUV=!0;let V=new L(N.n.x,.5+r()*.4,N.n.z).normalize(),q=F.attributes.normal;for(let $=0;$<q.count;$++)q.setXYZ($,V.x,V.y,V.z);o(d)||s[r()<.25?3:r()<.8?2:1].push(F)}}}if(i.drape&&S>.92&&r()<i.drape)for(let P=0;P<3;P++){let C=t(p+(r()-.5)*.6,1-P*.07-r()*.05);d.copy(C.p).addScaledVector(C.n,.25+r()*.2),h.set(-.1,Math.atan2(C.n.x,C.n.z)+(r()-.5),(r()-.5)*2,"YXZ"),l.setFromEuler(h),f.setScalar(.6+r()*.4),u.compose(d,l,f);let N=zo.clone().applyMatrix4(u);N.userData.keepUV=!0;let I=N.attributes.normal;for(let D=0;D<I.count;D++)I.setXYZ(D,C.n.x,.3,C.n.z);o(d)||s[1].push(N)}}}}function We(s,t,e,n=1500){for(let i=0;i<e.length;i+=n){let r=Mn(e.slice(i,i+n).map(o=>o.index?o.toNonIndexed():o),!1);if(r){let o=new Ot(r,t);o.castShadow=!0,o.receiveShadow=!0,s.add(o)}}}function In(s,t,e,n,i,r,o,a,c){let u=typeof r=="number"?()=>r:r,l=[],h=[],d=[],f=7,p=Math.ceil((i-n)/1.5);for(let M=0;M<=p;M++){let v=n+(i-n)*M/p,T=s.at(v),w=s.dir(v,2),A=w.dz*t,E=-w.dx*t,R=e(v),P=u(v);for(let C=0;C<=f;C++){let N=c?Math.max(Jt-1.5,c[0]):Jt-1.5,I=c?Math.min(R,c[1]):R,D=N+(I-N)*C/f,F=(D-(Jt-1.5))/(R-(Jt-1.5)),V=P*Math.pow(Math.max(0,F),1.3);l.push(T.x+A*V,D,T.z+E*V),h.push(v/4,D/4)}}let g=f+1;for(let M=0;M<p;M++)for(let v=0;v<f;v++){let T=M*g+v,w=T+1,A=T+g,E=A+1;t>0?d.push(T,A,w,w,A,E):d.push(T,w,A,w,E,A)}let x=new Ut;x.setAttribute("position",new at(l,3)),x.setAttribute("uv",new at(h,2)),x.setIndex(d),x.computeVertexNormals();let b=new ie;if(b.add(new Ot(x,o)),c&&c[1]<99)return b;let m=[],S=[],_=[];for(let M=0;M<=p;M++){let v=n+(i-n)*M/p,T=s.at(v),w=s.dir(v,2),A=w.dz*t,E=-w.dx*t,R=e(v),P=u(v);for(let C of[P-.05,P+.45,P+3])m.push(T.x+A*C,R+(C<P+.4?.05:0),T.z+E*C),S.push(v/2,C/2)}for(let M=0;M<p;M++)for(let v=0;v<2;v++){let T=M*3+v,w=T+1,A=T+3,E=A+1;t>0?_.push(T,A,w,w,A,E):_.push(T,w,A,w,E,A)}let y=new Ut;return y.setAttribute("position",new at(m,3)),y.setAttribute("uv",new at(S,2)),y.setIndex(_),y.computeVertexNormals(),b.add(new Ot(y,a)),b}function ns(s,t,e,n){let i=typeof n=="number"?()=>n:n;return(r,o)=>{let a=i(r),c=s.at(r),u=s.dir(r,2),l=u.dz*t,h=-u.dx*t,d=e(r),f=Jt-.2,p=f+(d-f)*Math.min(1,o),g=a*Math.pow(Math.min(1,(p-(Jt-1.5))/(d-(Jt-1.5))),1.3);return{p:new L(c.x+l*g,p,c.z+h*g),n:new L(-l,0,-h),h:d-f}}}var Md=()=>{let s=new oe({color:2304539,roughness:.04,metalness:0});return s.userData.water=!0,s.name="water",s};function Sd(s){let t=s.riverN,e=s.riverS,n=[],i=[],r=[],o=Math.ceil(t.len/2);for(let u=0;u<=o;u++){let l=t.at(t.len*u/o),h=e.project(l.x,l.z),d=e.at(h.s);for(let[f,p]of[[l,0],[d,1]]){let g=(l.x+d.x)/2,x=(l.z+d.z)/2,b=f.x-g,m=f.z-x,S=Math.hypot(b,m)||1;n.push(f.x+b/S*.6,Jt,f.z+m/S*.6),i.push(f.x/8,f.z/8)}}for(let u=0;u<o;u++){let l=u*2,h=l+1,d=l+2,f=l+3;r.push(l,h,d,h,f,d)}let a=new Ut;return a.setAttribute("position",new at(n,3)),a.setAttribute("uv",new at(i,2)),a.setIndex(r),a.computeVertexNormals(),a.attributes.normal.getY(0)<0&&(a.setIndex(r.map((u,l)=>r[l-l%3+[0,2,1][l%3]])),a.computeVertexNormals()),a}function Il(s,t){let e=new ie;e.add(new Ot(Sd(s),Md()));let n=Vo("#8d8a82",11,!0),i=Vo("#7f7c75",23,!1),r=fe("#8f8b83",!1),o=s.riverN.project(-110,-45).s,a=s.riverN.project(680,300).s,c=s.riverS.project(-110,-30).s,u=s.riverS.project(680,320).s,l=(y,M)=>{let v=0,T=y.len;for(let w=0;w<40;w++){let A=(v+T)/2;y.at(A).x<M?v=A:T=A}return v},h=l(s.riverN,ko),d=l(s.riverN,Go);e.add(In(s.riverN,1,t.north,o,h,.9,n,r)),e.add(In(s.riverN,1,t.north,d,a,.9,n,r));{let y=R=>t.north(R)-Oo;e.add(In(s.riverN,1,y,h,d,.25,n,fe("#6f6a60",!1)));let M=[[Nn,-Oo-.05],[Nn,.55],[Nn+.3,.55],[Nn+.3,0],[Nn+1.8,0]],v=Ft(s.riverN,M,R=>t.north(R),{s0:h,s1:d,step:1.5,tile:2});e.add(new Ot(v,r));let T=qt(91),w=[12888168,11045458,14205064,9731662],A=[7109180,5793838],E=[[],[],[],[],[],[]];for(let R=h+1;R<d-1;R+=.45+T()*.9){if(ri(R*.08,3)<.25)continue;let P=s.riverN.at(R),C=s.riverN.dir(R,2),N=.55+T()*(Nn-.8),I=y(R)+.05,D=P.x+C.dz*N,F=P.z-C.dx*N,V=T()<.6,q=V?18+Math.floor(T()*14):7+Math.floor(T()*7),$=V?1.2+T()*.9:.3+T()*.4;for(let nt=0;nt<q;nt++){let U=T()*6.283,z=(T()*.6+.1)*(V?1:.6),bt=.03+T()*.03,Rt=$*(.6+T()*.5),It=D+(T()-.5)*.3,Ct=F+(T()-.5)*.3,zt=It+Math.cos(U)*Rt*z,Lt=Ct+Math.sin(U)*Rt*z,$t=-Math.sin(U)*bt,Zt=Math.cos(U)*bt,Qt=E[T()<(V?.8:.4)?Math.floor(T()*4):4+Math.floor(T()*2)],k=[It-$t,I,Ct-Zt,It+$t,I,Ct+Zt,zt,I+Rt*(1-z*z*.5),Lt];Qt.push(...k,k[0],k[1],k[2],k[6],k[7],k[8],k[3],k[4],k[5])}}E.forEach((R,P)=>{if(!R.length)return;let C=new Ut;C.setAttribute("position",new at(R,3)),C.computeVertexNormals(),C.setAttribute("uv",new at(new Float32Array(R.length/3*2),2));let N=new oe({color:P<4?w[P]:A[P-4],roughness:.9});N.userData.weather=0,e.add(new Ot(C,N))})}let f=is(s);{let y=rs(s);e.add(In(s.riverS,-1,t.south,c,y.h0,f,i,r)),e.add(In(s.riverS,-1,t.south,y.h1,u,f,i,r)),e.add(In(s.riverS,-1,t.south,y.h0,y.h1,1.6,i,r,[Jt-1.5,wt-.75])),e.add(In(s.riverS,-1,t.south,y.h0,y.h1,1.6,i,r,[wt+ze,999]))}{let y=ns(s.riverS,-1,t.south,f),M=[];for(let v=s.riverS.project(-30,0).s;v<s.riverS.project(215,100).s;v+=5.5){let T=y(v,0),w=y(v,.86),A=T.p.clone().add(w.p).multiplyScalar(.5).addScaledVector(T.n,.12),E=T.p.distanceTo(w.p),R=new _t(1.1,E,.45),P=w.p.clone().sub(T.p).normalize(),C=new me().setFromRotationMatrix(new Wt().makeBasis(new L().crossVectors(P,T.n).normalize(),P,T.n));R.applyQuaternion(C),R.translate(A.x,A.y,A.z);let N=R.attributes.position,I=R.attributes.uv;for(let D=0;D<N.count;D++)I.setXY(D,(N.getX(D)+N.getZ(D))/4,N.getY(D)/4);M.push(R.toNonIndexed())}We(e,fe("#a29e95"),M)}let p=Pn==="spring",g=p?[4609322,5926964,7505982,8820812,3687970,7503446]:[6319142,8295474,11189316,13153362,4082722,11840632],x=y=>p?y-.12:y,b=[[],[],[],[],[],[]],m=ns(s.riverS,-1,t.south,f),S=ns(s.riverN,1,t.north,.9),_=yd(s);ii(b,m,s.riverS.project(-40,0).s,s.riverS.project(300,170).s,{cover:x(.76),seed:5,drape:.6,density:2.6,curtains:.45,avoid:_}),ii(b,m,s.riverS.project(300,170).s,s.riverS.project(560,320).s,{cover:x(.42),seed:6,density:1.6,avoid:_}),ii(b,S,s.riverN.project(-30,-25).s,s.riverN.project(80,15).s,{cover:x(.55),seed:7,drape:.3,avoid:_});{let y=(w,A)=>{let E=0,R=w.len;for(let P=0;P<40;P++){let C=(E+R)/2;w.at(C).x<A?E=C:R=C}return E},M=y(s.riverN,ko),v=y(s.riverN,Go),T=ns(s.riverN,1,w=>t.north(w)-Oo,.25);ii(b,S,s.riverN.project(80,15).s,M,{cover:x(.38),seed:8,density:1.8,avoid:_}),ii(b,T,M,v,{cover:x(.3),seed:9,density:1.6,avoid:_}),ii(b,S,v,s.riverN.project(560,290).s,{cover:x(.38),seed:10,density:1.8,avoid:_})}return console.log("ivy cards",b.map(y=>y.length).join(" ")),b.forEach((y,M)=>We(e,vd(g[M],3+M),y)),e.traverse(y=>{y instanceof Ot&&(y.receiveShadow=!0,y.castShadow=!0)}),e}var Xt=(s,t)=>{let e=0,n=s.len;for(let i=0;i<40;i++){let r=(e+n)/2;s.at(r).x<t?e=r:n=r}return(e+n)/2},K=(s,t,e)=>{e.attributes.uv||e.setAttribute("uv",new at(new Float32Array(e.attributes.position.count*2),2));let n=s.get(t);n||(n=[],s.set(t,n)),n.push(e)},Ht=(s,t,e,n,i,r,o=0,a=0,c=0)=>{let u=new _t(s,t,e);return u.rotateZ(c),u.rotateX(a),u.rotateY(o),u.translate(n,i,r),u},Je=(s,t,e,n=4)=>{let i=new L().subVectors(t,s),r=new ce(e,e,i.length(),n,1,!0);return r.applyQuaternion(new me().setFromUnitVectors(new L(0,1,0),i.clone().normalize())),r.translate((s.x+t.x)/2,(s.y+t.y)/2,(s.z+t.z)/2),r},Se=(s,t)=>Math.atan2(s,t);function Me(s,t,e,n,i){let r=new L().subVectors(t,s),o=r.length();r.divideScalar(o);let a=i.clone().addScaledVector(r,-i.dot(r));a.lengthSq()<1e-6&&a.set(0,1,0).addScaledVector(r,-r.y),a.normalize();let c=new L().crossVectors(r,a),u=new _t(e,n,o);return u.applyMatrix4(new Wt().makeBasis(a,c,r).setPosition((s.x+t.x)/2,(s.y+t.y)/2,(s.z+t.z)/2)),u}var zi=312,ki=36,Td=()=>({ballast:St(11046522,{map:"ballast_light",rough:.95}),ballastDark:St(4866619,{map:"ballast",rough:.95}),sleeper:fe("#7a756e",!1),rail:St(6109736,{rough:.8,metal:.3}),head:St(12105392,{rough:.25,metal:.9}),steel:ml("#7c8480"),galv:St(13948626,{rough:.45,metal:.25}),wire:St(2762274,{rough:.5,metal:.6}),copper:St(5982776,{rough:.45,metal:.7}),insul:St(7031354,{rough:.4}),fence:St(7106668,{rough:.6,metal:.4}),conc:fe("#a19d95"),concDark:fe("#7c7871",!1),girder:(()=>{let s=re(256,256,(t,e,n)=>{t.fillStyle="#f3f2ee",t.fillRect(0,0,e,n);let i=t.createLinearGradient(0,0,0,n);i.addColorStop(0,"rgba(255,255,255,.05)"),i.addColorStop(1,"rgba(90,86,80,.06)"),t.fillStyle=i,t.fillRect(0,0,e,n),ae(t,e,n,{stains:.06,streaks:.08,rust:0,seed:71}),t.fillStyle="rgba(60,55,50,.16)",t.fillRect(0,0,1.5,n),t.fillStyle="rgba(255,255,255,.25)",t.fillRect(2,0,1,n)},{repeat:!0,rough:.3});return s.userData.weather=.08,s.userData.gain=1.7,s})(),archGreen:(()=>{let s=re(128,128,(t,e,n)=>{t.fillStyle="#4f8c62",t.fillRect(0,0,e,n),ae(t,e,n,{stains:.4,rust:.15,streaks:.3,seed:13})},{repeat:!0,rough:.5,metal:.15});return s.userData.weather=.1,s})(),blue:re(128,128,(s,t,e)=>{s.fillStyle="#4f6b80",s.fillRect(0,0,t,e),ae(s,t,e,{stains:1,rust:1.2,streaks:1,seed:19})},{repeat:!0,rough:.65,metal:.2}),brick:re(256,256,(s,t,e)=>{let n=qt(33);s.fillStyle="#5b3a2e",s.fillRect(0,0,t,e);for(let i=0;i<16;i++)for(let r=-1;r<9;r++){let o=n();s.fillStyle=`rgb(${120+o*50|0},${62+o*30|0},${48+o*20|0})`,s.fillRect(r*32+i%2*16+1,i*16+1,30,14)}ae(s,t,e,{stains:2.5,streaks:2,seed:35})},{repeat:!0,rough:.9}),asphalt:Zr("#bcae98"),paving:(()=>{let s=re(512,512,(t,e,n)=>{let i=qt(57);t.fillStyle="#ab9686",t.fillRect(0,0,e,n);for(let r=0;r<16;r++)for(let o=0;o<16;o++){let a=i();t.fillStyle=`rgba(${a<.5?"255,255,255":"70,66,60"},${.02+i()*.05})`,t.fillRect(r*32,o*32,32,32)}for(let r=0;r<4e3;r++)t.fillStyle=`rgba(${i()<.5?"255,255,255":"40,38,34"},${i()*.08})`,t.fillRect(i()*e,i()*n,1.5,1.5);ae(t,e,n,{stains:.5,gum:.35,seed:58});for(let r=0;r<=16;r++)t.fillStyle="rgba(70,68,64,.35)",t.fillRect(r*32-.75,0,1.5,n),t.fillRect(0,r*32-.75,e,1.5)},{repeat:!0,rough:.85});return s.userData.weather=.25,s})(),platSide:fe("#8d8981"),white:St(15000284,{rough:.8}),yellow:St(14463532,{rough:.75}),canopyRoof:St(5198162,{rough:.6,metal:.3}),canopyUnder:St(14276300,{rough:.8}),column:St(14207370,{rough:.6,metal:.1}),lamp:(()=>{let s=St(16776175,{emissive:16774364,glow:1.6,rough:.5});return s.userData.clean=!0,s})(),red:St(10107692,{rough:.7}),dark:St(789774,{rough:.95})});function ss(s,t,e,n,i,r,o={}){let a=(o.gauge??1.067)/2+0,c=o.gauge&&o.gauge>1.3?2.4:2;o.ballast!==!1&&K(s,t.ballast,Ft(e,[[2.2,-.85],[1.45,-.33],[-1.45,-.33],[-2.2,-.85]],r,{s0:n,s1:i,step:3,tile:3}));let u=o.detail!==!1;if(o.sleepers!==!1&&u)for(let l of Be(e,.62,Math.min(n,i)+.3,Math.max(n,i))){let h=Ht(c,.16,.24,l.x,r(l.s)-.24,l.z,Se(l.dx,l.dz));K(s,t.sleeper,h)}for(let l of[a,-a])K(s,t.rail,Ft(e,[[.07,-.17],[.07,-.15],[.012,-.13],[.012,-.04],[-.012,-.04],[-.012,-.13],[-.07,-.15],[-.07,-.17]].map(([h,d])=>[h+l,d]),r,{s0:n,s1:i,step:4,tile:4})),K(s,t.head,Ft(e,[[.034,-.04],[.034,0],[-.034,0],[-.034,-.04]].map(([h,d])=>[h+l,d]),r,{s0:n,s1:i,step:4,tile:4,closed:!1}));if(o.third&&(K(s,t.steel,Ft(e,[[.05,-.02],[.05,.12],[-.05,.12],[-.05,-.02]].map(([l,h])=>[l+o.third,h]),r,{s0:n,s1:i,step:4})),K(s,t.sleeper,Ft(e,[[.16,.2],[.16,.24],[-.14,.24],[-.14,.2]].map(([l,h])=>[l+o.third,h]),r,{s0:n,s1:i,step:4,closed:!0})),u))for(let l of Be(e,5,n+1,i))K(s,t.steel,Ht(.08,.4,.12,l.x+l.dz*o.third,r(l.s)+.02,l.z-l.dx*o.third,Se(l.dx,l.dz)))}var Nl=s=>si(s);function Ho(s,t,e,n,i,r,o,a,c){let u=qt(41),l=Be(a,o,n,i),h=[];for(let d of l){let f=d.dz,p=-d.dx,g=e.map(M=>{let v=M.project(d.x,d.z);return v.dist<12?(M.at(v.s).x-d.x)*f+(M.at(v.s).z-d.z)*p:NaN}).filter(M=>M===M);if(!g.length)continue;let x=Math.min(...g)-3.1,b=Math.max(...g)+3.1,m=r(d.x)-.4,S=7,_=(M,v)=>new L(d.x+f*M,m+v,d.z+p*M),y=Math.abs(d.x-zi)<ki-2&&a.project(d.x,d.z).dist<12&&r===Nl;for(let M of y?[]:[x,b]){K(s,t.galv,Ht(.32,S,.22,d.x+f*M,m+S/2,d.z+p*M,Se(d.dx,d.dz))),K(s,t.concDark,Ht(.7,.5,.7,d.x+f*M,m+.1,d.z+p*M,Se(d.dx,d.dz)));for(let v=.6;v<S-.4;v+=.55)K(s,t.galv,Je(_(M-.14,v),_(M+.14,v+.5),.018))}for(let M of[S-.15,S-.85])K(s,t.galv,Je(_(x,M),_(b,M),.05,5));for(let M=x;M<b-.6;M+=.7)K(s,t.galv,Je(_(M,S-.85),_(M+.7,S-.15),.02));h.push(g.map(M=>({x:d.x+f*M,z:d.z+p*M})));for(let M of g)K(s,t.galv,Je(_(M+.2,S-.85),_(M+.2,5.95),.03)),K(s,t.insul,Je(_(M+.2,6.2),_(M+.2,5.85),.05,6)),K(s,t.galv,Je(_(M+.2,5.85),_(M,5.25),.022))}for(let d of e){let f=d.project(a.at(n).x,a.at(n).z).s,p=d.project(a.at(i).x,a.at(i).z).s,g=2.5,x=null,b=null;for(let m=f;m<=p;m+=g){let S=d.at(m),_=r(S.x),y=(m-f)%o/o,M=4*y*(1-y)*.55,v=Math.sin((m-f)/o*Math.PI)*.2,T=d.dir(m),w=T.dz,A=-T.dx,E=new L(S.x+w*v*.3,_+6.35-M,S.z+A*v*.3),R=new L(S.x+w*v,_+5.1,S.z+A*v);x&&(K(s,t.wire,Je(x,E,.014,3)),K(s,t.copper,Je(b,R,.012,3))),Math.round(m/g)%2===0&&K(s,t.wire,Je(E,R,.005,3)),x=E,b=R}}}function wd(s,t,e,n){for(let i of e.platforms){let r=i.slice(0,-1),o=new Le(r.map(I=>new gt(I[0],-I[1]))),a=new Ve(o,{depth:he-(_e(0)-1.2),bevelEnabled:!1});a.rotateX(-Math.PI/2),a.translate(0,_e(0)-1.2,0);let c=a.attributes.position,u=a.attributes.uv,l=a.attributes.normal;for(let I=0;I<c.count;I++)Math.abs(l.getY(I))>.5?u.setXY(I,c.getX(I)/5,c.getZ(I)/5):u.setXY(I,(c.getX(I)+c.getZ(I))/3,c.getY(I)/3);let h=a.clone(),d=a.clone(),f=(I,D)=>{let F=I.toNonIndexed(),V=F.attributes.position,q=F.attributes.normal,$=F.attributes.uv,nt=[],U=[],z=[];for(let Rt=0;Rt<V.count;Rt+=3)if(q.getY(Rt)>.5===D)for(let Ct=0;Ct<3;Ct++)nt.push(V.getX(Rt+Ct),V.getY(Rt+Ct),V.getZ(Rt+Ct)),U.push(q.getX(Rt+Ct),q.getY(Rt+Ct),q.getZ(Rt+Ct)),z.push($.getX(Rt+Ct),$.getY(Rt+Ct));let bt=new Ut;return bt.setAttribute("position",new at(nt,3)),bt.setAttribute("normal",new at(U,3)),bt.setAttribute("uv",new at(z,2)),bt};n.add(new Ot(f(d,!1),t.platSide));let p=0,g=1,x=0;for(let I=0;I<r.length;I++){let D=r[I],F=r[(I+1)%r.length],V=Math.hypot(F[0]-D[0],F[1]-D[1]);V>p&&(p=V,g=(F[0]-D[0])/V,x=(F[1]-D[1])/V)}let b=0,m=0;for(let I of r)b+=I[0],m+=I[1];b/=r.length,m/=r.length;let S=1e9,_=-1e9,y=1e9,M=-1e9;for(let I of r){let D=(I[0]-b)*g+(I[1]-m)*x,F=-(I[0]-b)*x+(I[1]-m)*g;S=Math.min(S,D),_=Math.max(_,D),y=Math.min(y,F),M=Math.max(M,F)}let v=Se(g,x),T=(I,D)=>({x:b+g*I-x*D,z:m+x*I+g*D}),w=_-S,A=M-y;for(let I of[y,M]){let D=T((S+_)/2,I-Math.sign(I)*.15),F=T((S+_)/2,I-Math.sign(I)*.9);K(s,t.white,Ht(.18,.02,w-1,D.x,he+.01,D.z,v)),K(s,t.yellow,Ht(.3,.02,w-1,F.x,he+.012,F.z,v))}let E=I=>{let D=1e9,F=-1e9;for(let V=0;V<r.length;V++){let q=r[V],$=r[(V+1)%r.length],nt=(q[0]-b)*g+(q[1]-m)*x,U=($[0]-b)*g+($[1]-m)*x;if((nt-I)*(U-I)>0||nt===U)continue;let z=(I-nt)/(U-nt),bt=-(q[0]-b)*x+(q[1]-m)*g,Rt=-($[0]-b)*x+($[1]-m)*g,It=bt+(Rt-bt)*z;D=Math.min(D,It),F=Math.max(F,It)}return D<F?[(D+F)/2,F-D]:[(y+M)/2,A]};{let I=[],D=[],F=[],$=(U,z)=>{let bt=T(U,z);return[bt.x,he,bt.z]};for(let U=S;U<_-.001;U+=1.5){let z=Math.min(_,U+1.5),[bt,Rt]=E(U+.01),[It,Ct]=E(z-.01);for(let zt=0;zt<6;zt++){let Lt=bt-Rt/2+Rt*zt/6,$t=bt-Rt/2+Rt*(zt+1)/6,Zt=It-Ct/2+Ct*zt/6,Qt=It-Ct/2+Ct*(zt+1)/6,k=[$(U,Lt),$(z,Zt),$(z,Qt),$(U,$t)];for(let tt of[0,2,3,0,1,2])I.push(...k[tt]),D.push(0,1,0),F.push(k[tt][0]/5,k[tt][2]/5)}}let nt=new Ut;nt.setAttribute("position",new at(I,3)),nt.setAttribute("normal",new at(D,3)),nt.setAttribute("uv",new at(F,2));{let U=nt.attributes.position,z=new L,bt=new L,Rt=new L;for(let It=0;It<U.count;It+=3)z.fromBufferAttribute(U,It),bt.fromBufferAttribute(U,It+1),Rt.fromBufferAttribute(U,It+2),(bt.z-z.z)*(Rt.x-z.x)-(bt.x-z.x)*(Rt.z-z.z)<0&&(U.setXYZ(It+1,Rt.x,Rt.y,Rt.z),U.setXYZ(It+2,bt.x,bt.y,bt.z))}n.add(new Ot(nt,t.paving))}let R=S+3,P=_-3,C=Po("#8a725c",10,{roof:!0}),N=4.5;for(let I=R;I<P-.1;I+=N){let D=Math.min(P,I+N),F=(I+D)/2,[V,q]=E(I),[$,nt]=E(D),[U,z]=E(F),bt=T(I,V),Rt=T(D,$),It=Rt.x-bt.x,Ct=Rt.z-bt.z,zt=Math.hypot(It,Ct),Lt=Se(It/zt,Ct/zt),$t={x:(bt.x+Rt.x)/2,z:(bt.z+Rt.z)/2},Zt=Math.max(2.5,Math.min(q,nt,z));for(let k of[-1,1]){let tt=(Zt-.1)/2,st=new _t(tt,.1,zt+.05);st.translate(k*tt/2,0,0),st.rotateZ(k*.07),st.translate(0,he+3.62,0),Kr(st,2),st.rotateY(Lt),st.translate($t.x,0,$t.z),K(s,C,st);let xt=Math.cos(Lt)*k*tt,Mt=-Math.sin(Lt)*k*tt;K(s,t.steel,Ht(.1,.38,zt+.05,$t.x+xt,he+3.7,$t.z+Mt,Lt))}K(s,t.canopyUnder,Ht(Zt-.4,.04,zt+.05,$t.x,he+3.46,$t.z,Lt));for(let k of[-Zt*.22,Zt*.22]){let tt=Math.cos(Lt)*k,st=-Math.sin(Lt)*k;K(s,t.lamp,Ht(.12,.05,1.2,$t.x+tt,he+3.42,$t.z+st,Lt))}let Qt=Math.round((I-R)/N);if(Qt%2===0){let k=T(I,V);if(K(s,t.column,Ht(.3,3.4,.3,k.x,he+1.7,k.z,Lt)),K(s,t.red,Ht(.34,.5,.34,k.x,he+.25,k.z,Lt)),K(s,t.steel,Ht(q-.6,.25,.2,k.x,he+3.35,k.z,Lt)),Qt%8!==6)for(let tt of[-1,1]){let st=E(I+3.2)[0]+tt*.45,xt=T(I+3.2,st),Mt=Math.cos(Lt)*tt*.2,lt=-Math.sin(Lt)*tt*.2;K(s,t.red,Ht(.42,.08,2.2,xt.x,he+.42,xt.z,Lt)),K(s,t.red,Ht(.06,.4,2.2,xt.x-Mt,he+.66,xt.z-lt,Lt)),K(s,t.steel,Ht(.3,.38,.06,xt.x,he+.19,xt.z,Lt))}if(Qt%4===2){let tt=T(I+2,E(I+2)[0]);K(s,t.white,Ht(.08,.45,1.8,tt.x,he+2.95,tt.z,Lt)),K(s,t.dark,Ht(.09,.1,1.8,tt.x,he+3.1,tt.z,Lt))}Qt%8===4&&K(s,t.yellow,Ht(.42,1.1,.06,k.x,he+1.9,k.z,Lt))}}}}function Ad(s,t,e,n){let i=e.maruA,r=e.maruB,o=Xt(i,oi)-12,a=Xt(i,ai)+24,c=Xt(r,oi)-12,u=Xt(r,ai+4)+22,l=new Fe(i.pts.map((g,x)=>{let b=r.at(r.project(g[0],g[1]).s);return[(g[0]+b.x)/2,(g[1]+b.z)/2]})).smooth(1.5,3),h=(g,x)=>{let b=e.riverN.project(g,x),m=e.riverS.project(g,x);return b.lat<.5&&m.lat>-.5},d=()=>wt;for(let[g,x,b]of[[i,o,a],[r,c,u]])ss(s,t,g,x,b,d,{third:-1.45,gauge:1.435});{let g=l.project(i.at(o).x,i.at(o).z).s,x=l.project(i.at(a).x,i.at(a).z).s;K(s,t.ballast,Ft(l,[[3.2,-.44],[-3.2,-.44]],()=>wt,{s0:Math.min(g,x),s1:Math.max(g,x),step:2,tile:3}))}{let g=e.riverN,x=g.project(12,-30).s,b=g.project(76,0).s,m=Math.min(x,b),S=Math.max(x,b),_=[],y=[],M=[],v=D=>{let F=g.at(D),V=F.dz,q=-F.dx,$=Math.min(i.project(F.x,F.z).dist,r.project(F.x,F.z).dist),nt=Math.max(1.2,Math.min(13,$-2.2));return[{x:F.x+V*(nt+.8),z:F.z+q*(nt+.8),y:wt-.42},{x:F.x+V*nt,z:F.z+q*nt,y:wt-.42},{x:F.x-V*.05,z:F.z-q*.05,y:4.64}]},T=v(m),w=m;M.push(T[1]);for(let D=m+1.5;D<=S+1e-6;D+=1.5){let F=v(D);for(let V=0;V<2;V++){let q=T[V],$=T[V+1],nt=F[V],U=F[V+1],z=Math.hypot($.x-q.x,$.y-q.y,$.z-q.z)/3,bt=V?.27:0;_.push(q.x,q.y,q.z,nt.x,nt.y,nt.z,$.x,$.y,$.z,$.x,$.y,$.z,nt.x,nt.y,nt.z,U.x,U.y,U.z),y.push(w/3,bt,D/3,bt,w/3,bt+z,w/3,bt+z,D/3,bt,D/3,bt+z)}M.push(F[1]),T=F,w=D}let A=new Ut;if(A.setAttribute("position",new at(_,3)),A.setAttribute("uv",new at(y,2)),A.computeVertexNormals(),A.attributes.normal.getY(0)<0){let D=A.attributes.position;for(let F=0;F<D.count;F+=3){for(let q of[0,1,2]){let $=D.getComponent(F+1,q);D.setComponent(F+1,q,D.getComponent(F+2,q)),D.setComponent(F+2,q,$)}let V=A.attributes.uv;for(let q of[0,1]){let $=V.getComponent(F+1,q);V.setComponent(F+1,q,V.getComponent(F+2,q)),V.setComponent(F+2,q,$)}}A.computeVertexNormals()}K(s,Pl(),A);let E=St(10132889,{rough:.55,metal:.3}),R=re(64,64,(D,F,V)=>{D.clearRect(0,0,F,V),D.strokeStyle="rgba(104,108,106,1)",D.lineWidth=1.3;for(let q=-F;q<F*2;q+=11)D.beginPath(),D.moveTo(q,0),D.lineTo(q+V,V),D.stroke(),D.beginPath(),D.moveTo(q,V),D.lineTo(q+V,0),D.stroke()},{repeat:!0});R.transparent=!0,R.alphaTest=.3,R.side=xe;let P=[],C=[],N=0;for(let D=0;D+1<M.length;D++){let F=M[D],V=M[D+1],q=Math.hypot(V.x-F.x,V.z-F.z),$=Se(V.x-F.x,V.z-F.z);for(let bt of[1.6,.12])K(s,E,Ht(.05,.05,q+.02,(F.x+V.x)/2,F.y+bt,(F.z+V.z)/2,$));K(s,E,Ht(.07,1.62,.07,F.x,F.y+.81,F.z));let nt=F.y+.15,U=F.y+1.58,z=N+q/.45;P.push(F.x,nt,F.z,V.x,nt,V.z,F.x,U,F.z,F.x,U,F.z,V.x,nt,V.z,V.x,U,V.z),C.push(N,0,z,0,N,3.2,N,3.2,z,0,z,3.2),N=z}let I=new Ut;I.setAttribute("position",new at(P,3)),I.setAttribute("uv",new at(C,2)),I.computeVertexNormals(),K(s,R,I)}let f=-1,p=-1;for(let g=0;g<l.len;g+=.5){let x=l.at(g);h(x.x,x.z)&&(f<0&&(f=g),p=g)}f-=2.5,p+=2.5;{let S=[[4.4,.12]];for(let _=0;_<=5;_++){let y=_/5*Math.PI/2;S.push([4.4-.4+.4*Math.cos(y),-1.85+.4-.4*Math.sin(y)])}for(let _=0;_<=5;_++){let y=Math.PI/2+_/5*Math.PI/2;S.push([-(4.4-.4)+.4*Math.cos(y),-1.85+.4-.4*Math.sin(y)])}S.push([-4.4,.12]),K(s,t.girder,Ft(l,[...S].reverse(),()=>wt,{s0:f+.3,s1:p-.3,step:1,tile:3})),K(s,t.concDark,Ft(l,[[4.3,-.42],[4.3,-.6],[-4.3,-.6],[-4.3,-.42],[4.3,-.42]].reverse(),()=>wt,{s0:f-.9,s1:p+.9,step:2,tile:3}));for(let _ of[f,p]){let y=l.at(_),M=l.dir(_),v=1,T=4.4,w=1,A=new Le;A.moveTo(-T+v,-w),A.lineTo(T-v,-w),A.absarc(T-v,-w+v,v,-Math.PI/2,0,!1),A.lineTo(T,w-v),A.absarc(T-v,w-v,v,0,Math.PI/2,!1),A.lineTo(-T+v,w),A.absarc(-T+v,w-v,v,Math.PI/2,Math.PI,!1),A.lineTo(-T,-w+v),A.absarc(-T+v,-w+v,v,Math.PI,Math.PI*1.5,!1);let E=new Ve(A,{depth:-.5- -1.85,bevelEnabled:!0,bevelSize:.12,bevelThickness:.12,bevelSegments:3,curveSegments:10});E.rotateX(-Math.PI/2),E.translate(0,wt+-1.85,0),E.rotateY(Se(M.dx,M.dz)),E.translate(y.x,0,y.z);let R=E.attributes.uv;for(let P=0;P<R.count;P++)R.setXY(P,R.getX(P)/3,R.getY(P)/3);K(s,t.girder,E.toNonIndexed())}for(let _ of[f+.4,p-.4]){let y=l.at(_),M=l.dir(_),v=wt+-1.85-.12;K(s,t.concDark,Ht(9,v-Jt+1.5,1.8,y.x,(v+Jt-1.5)/2,y.z,Se(M.dx,M.dz)+Math.PI/2))}}for(let g of[4.5,-4.5]){let x=l.offset(g,1),b=f-14,m=x.project(l.at(b).x,l.at(b).z).s,S=x.project(l.at(p).x,l.at(p).z).s;for(let y of[1.05,.55])K(s,t.fence,Ft(x,[[.025,y-.025],[.025,y+.025],[-.025,y+.025],[-.025,y-.025]],d,{s0:m,s1:S,step:3,closed:!0}));for(let y of Be(x,2,m,S))K(s,t.fence,Ht(.05,1.1,.05,y.x,wt+.55-.4,y.z));let _=x.project(l.at(f+.3).x,l.at(f+.3).z).s;K(s,t.concDark,Ft(x,[[.25,-.4],[.25,0],[-.25,0],[-.25,-.4]],()=>wt-.35,{s0:m,s1:Math.min(S,_),step:3})),K(s,t.girder,Ft(x,[[.16,-.1],[.16,.05],[-.16,.05],[-.16,-.1]],()=>wt+.12,{s0:Math.min(S,_),s1:S,step:2}))}{let g=rs(e),x=e.riverS,b=fe("#8a867e"),m=ze,S=(v,T)=>x.project(v,T).lat<Dn+.35,_=(v,T,w,A,E=Dn+.4,R=Dn-3)=>{let P=x.at((v+T)/2),C=x.dir((v+T)/2),N=C.dz,I=-C.dx,D=(E+R)/2;K(s,b,Ht(Math.abs(E-R),A-w,T-v,P.x+N*D,(w+A)/2,P.z+I*D,Se(C.dx,C.dz)))},y=_e(x.at(g.h0).x)-.6;_(g.h0-1.2,g.h0,wt-.9,wt+m),_(g.h1,g.h1+1.2,wt-.9,wt+m),_(g.p0-.1,g.p1+.1,wt-.9,wt+m,Dn+.2,Dn-2.5),_(g.h0-1.2,g.h1+1.2,wt+m,Math.max(y,wt+m+.6)+.5);let M=26;for(let v of[i,r]){for(let E of[-Oe,Oe]){let R=g.cross(v,E)-.2;for(let P of[[[E,wt-.7],[E,wt+m]],[[E,wt+m],[E,wt-.7]]])K(s,t.dark,Ft(v,P,()=>0,{s0:R,s1:R+M,step:1}))}let T=g.cross(v,0);for(let[E,R]of[[wt+m,!1],[wt-.47,!0]]){let P=[],C=T-6;for(let I=C;I<T+M;I+=.5)for(let D=-Oe;D<Oe-.001;D+=Oe/6){let F=(nt,U)=>{let z=v.at(nt);return[z.x+z.dz*U,z.z-z.dx*U]},V=[F(I,D),F(I+.5,D),F(I+.5,D+Oe/6),F(I,D+Oe/6)];if(!V.every(([nt,U])=>S(nt,U)))continue;let q=V.map(([nt,U])=>[nt,E,U]),$=R?[0,3,2,0,2,1]:[0,1,2,0,2,3];for(let nt of $)P.push(...q[nt]);for(let nt of[...$].reverse())P.push(...q[nt])}let N=new Ut;N.setAttribute("position",new at(P,3)),N.computeVertexNormals(),K(s,t.dark,N)}let w=v.at(T+M),A=v.dir(T+M);K(s,t.dark,Ht(2*Oe,m+1,.3,w.x,wt-.7+(m+1)/2,w.z,Se(A.dx,A.dz)))}}{let g=e.sotobori,x=g.offset(-de,1),b=fe("#a29d94"),m=(P,C)=>e.sbY(P,C),S=(P,C)=>{let N=i.project(P,C),I=r.project(P,C);return Math.min(Math.abs(N.lat),Math.abs(I.lat))>2.6||N.dist>30},_=x.project(-8,-40).s,y=x.project(76,22).s,M=-1,v=-1;for(let P=_;P<y;P+=1){let C=x.at(P),N=x.dir(P),I=Se(N.dx,N.dz)+Math.PI/2;if(C.x<14)continue;let D=S(C.x,C.z);D||(M<0&&(M=P),v=P);let F=i.project(C.x,C.z),V=r.project(C.x,C.z);if(!(F.lat<12&&V.lat>-12&&F.dist<30))continue;let $=D?wt-.6:wt+ze+.2,nt=m(C.x,C.z);K(s,b,Ht(1.05,nt+.2-$,.7,C.x,(nt+.2+$)/2,C.z,I))}if(M>=0){let P=g.project(x.at(M).x,x.at(M).z).s-3,C=g.project(x.at(v).x,x.at(v).z).s+3;for(let N of[[[-de,wt+ze+.2],[de,wt+ze+.2]],[[de,wt+ze+.2],[-de,wt+ze+.2]]])K(s,t.dark,Ft(g,N,()=>0,{s0:P,s1:C,step:1}));for(let N of[[[de,wt+ze+.3],[de,wt-.7]],[[de,wt-.7],[de,wt+ze+.3]]])K(s,t.dark,Ft(g,N,()=>0,{s0:P,s1:C,step:1}))}for(let[P,C]of[[i,-4.9],[r,4.9]]){let N=-1,I=-1;for(let D=0;D<P.len;D+=.5){let F=P.at(D),V={x:F.x+F.dz*C,z:F.z-F.dx*C};if(V.x<-20||V.x>70)continue;let q=g.project(V.x,V.z);q.lat>-de-.5&&q.lat<de+.5&&q.dist<12&&(N<0&&(N=D),I=D)}if(N>=0){let D=[[[C,wt+ze+.3],[C,wt-.7]],[[C,wt-.7],[C,wt+ze+.3]]];C<0&&D.reverse(),K(s,t.dark,Ft(P,D[0],()=>0,{s0:N,s1:I+1,step:1})),K(s,b,Ft(P,D[1],()=>0,{s0:N,s1:I+1,step:1,tile:3}))}}let T=St(14869212,{rough:.5,metal:.3}),w=g.offset(-de+.25,1),A=w.project(-8,-40).s,E=w.project(76,22).s,R=P=>{let C=w.at(P);return C.x>-15&&C.x<85?m(C.x,C.z):n(C.x,C.z)};K(s,b,Ft(w,[[.15,0],[.15,.45],[-.15,.45],[-.15,0],[.15,0]],R,{s0:A,s1:E,step:1.5,tile:3}));for(let P of[1.15,.8])K(s,T,Ft(w,[[.035,P-.035],[.035,P+.035],[-.035,P+.035],[-.035,P-.035]],R,{s0:A,s1:E,step:1.5,closed:!0}));for(let P of Be(w,2,A,E))K(s,T,Ht(.07,.75,.07,P.x,R(P.s)+.45+.37,P.z))}}function Ed(s,t,e){let n=e.sobuA,i=e.sobuB,r=new Fe(n.pts.map(h=>{let d=i.at(i.project(h[0],h[1]).s);return[(h[0]+d.x)/2,(h[1]+d.z)/2]})).smooth(2,3),o=h=>si(r.at(h).x),a=Xt(r,196),c=Xt(r,640);K(s,t.blue,Ft(r,[[4.4,-.6],[4.4,-2.6],[-4.4,-2.6],[-4.4,-.6],[4.4,-.6]].reverse(),o,{s0:a,s1:Xt(r,262),step:2,tile:3}));let u=Xt(r,zi-ki),l=Xt(r,zi+ki);K(s,t.concDark,Ft(r,[[4.4,-.6],[4.4,-1.9],[-4.4,-1.9],[-4.4,-.6],[4.4,-.6]].reverse(),o,{s0:Xt(r,262),s1:u,step:3,tile:3})),K(s,t.concDark,Ft(r,[[4.4,-.6],[4.4,-1.9],[-4.4,-1.9],[-4.4,-.6],[4.4,-.6]].reverse(),o,{s0:l,s1:c,step:3,tile:3})),K(s,t.concDark,Ft(r,[[3.9,-.6],[3.9,-1.2],[-3.9,-1.2],[-3.9,-.6],[3.9,-.6]].reverse(),o,{s0:u,s1:l,step:3,tile:3}));for(let h of[4.5,-4.5])for(let[d,f]of[[a,u],[l,c]])K(s,t.concDark,Ft(r.offset(h,2),[[.15,-.6],[.15,.9],[-.15,.9],[-.15,-.6],[.15,-.6]].reverse(),o,{s0:d,s1:f,step:3,tile:3}));for(let h of Be(r,16,Xt(r,262),c)){if(Math.abs(h.x-zi)<ki+3)continue;let d=o(h.s)-2.6;K(s,t.concDark,Ht(8,d-3,1.6,h.x,(d+3)/2,h.z,Se(h.dx,h.dz)+Math.PI/2))}{let h=Xt(r,zi),d=ki,f=o(h),p=4.25,g=r.at(h-d),x=r.at(h+d),b=(x.x-g.x)/(2*d),m=(x.z-g.z)/(2*d),S=m,_=-b,y=(P,C,N)=>new L(g.x+b*2*d*P+S*C,f+N,g.z+m*2*d*P+_*C),M=new L(S,0,_),v=t.archGreen,T=P=>4*P*(1-P),w=P=>.4+6.3*T(P),A=P=>.4+1.5+7.6*T(P),E=16;for(let P of[p,-p]){K(s,v,Me(y(-.012,P,-.8),y(1.012,P,-.8),.6,2.4,M)),K(s,v,Me(y(-.012,P,.42),y(1.012,P,.42),.85,.1,M));for(let C=0;C<=E*2;C++){let N=C/(E*2);K(s,v,Me(y(N,P+Math.sign(P)*.33,-1.95),y(N,P+Math.sign(P)*.33,.35),.12,.08,M))}for(let C=0;C<E;C++){let N=C/E,I=(C+1)/E;K(s,v,Me(y(N,P,A(N)),y(I,P,A(I)),.62,.62,M)),K(s,v,Me(y(N,P,w(N)),y(I,P,w(I)),.58,.55,M));let[D,F]=C%2?[N,I]:[I,N];K(s,v,Me(y(D,P,A(D)-.2),y(F,P,w(F)+.2),.32,.22,M)),C>0&&K(s,v,Me(y(N,P,w(N)),y(N,P,A(N)),.36,.26,M)),C>0&&K(s,v,Me(y(N,P,.45),y(N,P,w(N)-.2),.22,.18,M))}for(let C of[0,1])K(s,v,Me(y(C,P,-.6),y(C,P,A(C)+.3),.8,.9,M))}for(let P=1;P<E;P++){let C=P/E,N=(P+1)/E;w(C)<5.6||(K(s,v,Me(y(C,p,A(C)),y(C,-p,A(C)),.4,.45,M.clone().set(b,0,m))),K(s,v,Me(y(C,p,w(C)),y(C,-p,w(C)),.3,.35,M.clone().set(b,0,m))),w(N)>=5.6&&(K(s,v,Me(y(C,p,A(C)),y(N,-p,A(N)),.2,.18,M.clone().set(b,0,m))),K(s,v,Me(y(C,-p,A(C)),y(N,p,A(N)),.2,.18,M.clone().set(b,0,m)))))}for(let P of[3/E,1-3/E]){let C=new L(b,0,m);K(s,v,Me(y(P,p,w(P)-.6),y(P,-p,w(P)-.6),.35,1.1,C));for(let N of[p,-p])K(s,v,Me(y(P,N,w(P)-2.2),y(P,N-Math.sign(N)*1.6,w(P)-.6),.25,.2,C))}for(let P=0;P<=E;P++){let C=P/E;K(s,v,Me(y(C,p,-1.4),y(C,-p,-1.4),.3,1,new L(b,0,m)))}let R=fe("#8f877b",!1);for(let[P,C]of[[0,-1],[1,1]]){let N=y(P,0,0),I=Se(b,m)+Math.PI/2,D=N.x+b*C*1.6,F=N.z+m*C*1.6;K(s,R,Ht(11.2,f-2.6,4.4,D,(f-2.6)/2,F,I)),K(s,R,Ht(11.8,.5,5,D,f-2.6+.1,F,I))}}for(let h of[n,i])ss(s,t,h,Xt(h,60),Xt(h,640),d=>si(h.at(d).x),{detail:!0});{let h=Xt(r,70),d=Xt(r,196);K(s,t.concDark,Ft(r,[[4.4,-.6],[4.4,-1.7],[-4.4,-1.7],[-4.4,-.6],[4.4,-.6]].reverse(),o,{s0:h,s1:d,step:2,tile:3}));for(let f of[4.5,-4.5])K(s,t.concDark,Ft(r.offset(f,2),[[.15,-.6],[.15,.9],[-.15,.9],[-.15,-.6],[.15,-.6]].reverse(),o,{s0:h,s1:d,step:3,tile:3}));for(let f of Be(r,14,h+10,d-4)){let p=o(f.s)-1.7,g=_e(f.x)-1;p-g>.5&&K(s,t.concDark,Ht(1.4,p-g,1.4,f.x,(p+g)/2,f.z))}}}function Dl(s,t,e,n,i,r,o=1.5){let a=e/2,c=(a*a+i*i)/(2*i),u=n+i-c,l=new Le;l.moveTo(-s/2,0),l.lineTo(-e/2,0),l.lineTo(-e/2,n),l.absarc(0,u,c,Math.atan2(n-u,-a),Math.atan2(n-u,a),!0),l.lineTo(e/2,0),l.lineTo(s/2,0),l.lineTo(s/2,t),l.lineTo(-s/2,t),l.closePath();let h=new Ve(l,{depth:r,bevelEnabled:!1,curveSegments:12});h.translate(0,0,-r/2);let d=h.attributes.position,f=h.attributes.uv,p=h.attributes.normal;for(let g=0;g<d.count;g++){let x=Math.abs(p.getZ(g));f.setXY(g,(x>.5?d.getX(g):d.getX(g)+d.getZ(g))/o,d.getY(g)/o)}return h}var Ee=(s,t,e,n,i)=>(s.rotateY(i),s.translate(t,e,n),s);function Rd(s,t,e,n){let i=new Fe(e.chuoN.pts.map(h=>{let d=e.chuoS.at(e.chuoS.project(h[0],h[1]).s);return[(h[0]+d.x)/2,(h[1]+d.z)/2]})).smooth(2,3),r=h=>_e(i.at(h).x),o=Xt(i,300),a=Xt(i,560),c=fe("#9a9286",!1),u=St(2827810,{rough:.8});K(s,t.brick,Ft(i,[[5.2,-.4],[5.2,-1.2],[-5.2,-1.2],[-5.2,-.4],[5.2,-.4]].reverse(),r,{s0:o,s1:a,step:3,tile:4}));let l=10.5;for(let h of Be(i,l,o+l/2,a-l/2)){let d=r(h.s)-1.2,f=Math.min(n(h.x,h.z),d-4)-.3,p=d-f,g=Se(h.dx,h.dz)+Math.PI/2;for(let x of[5.3,-5.3]){let b=h.x+h.dz*x,m=h.z-h.dx*x;K(s,t.brick,Ee(Dl(l,p,7.2,Math.min(p-1,5.4)-3.6,3.6,.9),b,f,m,g)),K(s,u,Ee(new _t(7.2,Math.min(p-1,5.4),.2),b-h.dz*Math.sign(x)*.6,f+Math.min(p-1,5.4)/2,m+h.dx*Math.sign(x)*.6,g)),K(s,t.brick,Ee(new _t(1.2,p,.5),b+h.dx*l/2+h.dz*Math.sign(x)*.35,f+p/2,m+h.dz*l/2-h.dx*Math.sign(x)*.35,g)),K(s,c,Ee(new _t(l,.25,1.1),b,f+Math.min(p-1,5.4)-3.6,m,g)),K(s,c,Ee(new _t(l,.4,1.3),b,d-.1,m,g))}}}function Cd(s,t,e){let n=[[299,136],[289,158],[293,162],[301,168],[304,170],[314,147],[311,144],[303,139]],i=0,r=0;for(let y of n)i+=y[0],r+=y[1];i/=n.length,r/=n.length;let o=-10/26,a=24/26,c=a,u=-o,l=4.9,h=34,d=15,f=Math.atan2(o,a),p=fe("#8a8172",!1),g=fe("#a39b8e",!1),x=(y,M)=>({x:i+o*y+c*M,z:r+a*y+u*M}),b=x(0,0);K(s,p,Ee(new _t(d,1.1,h),b.x,l-.6,b.z,f)),K(s,St(14473940,{map:"asphalt_02",rough:.9}),Ee(new _t(d-5,.12,h),b.x,l,b.z,f));let m=24,S=2.6,_=Jt+.4;for(let y of[-1,1]){let M=y*(d/2-.3),v=x(0,M);K(s,p,Ee(Dl(m+6,l-.1-(Jt-.5),m,_-(Jt-.5),S,.6,1.2),v.x,Jt-.5,v.z,f+Math.PI/2));for(let T=0;T<=14;T++){let w=T/14,A=-m/2+m*w,E=_+S*(1-Math.pow(2*w-1,2)),R=x(A,M+y*.05);K(s,g,Ee(new _t(.65,.5,1.9),R.x,E+.25,R.z,f))}for(let T=-h/2+.6;T<=h/2-.6;T+=1.1){let w=x(T,M);K(s,g,Ee(new _t(.3,.8,.3),w.x,l+.4,w.z,f))}{let T=x(0,M);K(s,g,Ee(new _t(.4,.22,h),T.x,l+.9,T.z,f))}for(let T of[-h/2+1,h/2-1]){let w=x(T,M);K(s,g,Ee(new _t(1,1.5,1),w.x,l+.75,w.z,f));let A=new ce(.07,.1,3.4,8);A.translate(w.x,l+1.5+1.7,w.z),K(s,t.steel,A)}}{let y=[],M=[];for(let w=0;w<=16;w++){let A=w/16,E=-m/2+m*A,R=_+S*(1-Math.pow(2*A-1,2));for(let P of[-d/2+.3,d/2-.3]){let C=x(E,P);y.push(C.x,R,C.z)}}for(let w=0;w<16;w++){let A=w*2;M.push(A,A+2,A+1,A+1,A+2,A+3)}let T=new Ut;T.setAttribute("position",new at(y,3)),T.setIndex(M),T.computeVertexNormals(),T.attributes.normal.getY(0)>0&&(T.setIndex(M.map((w,A)=>M[A-A%3+[0,2,1][A%3]])),T.computeVertexNormals()),K(s,p,T.toNonIndexed())}for(let[y,M]of[[[290,131],[283,154]],[[318,149],[309,175]]]){let v=Math.hypot(M[0]-y[0],M[1]-y[1]),T=(y[0]+M[0])/2,w=(y[1]+M[1])/2,A=Math.atan2(M[0]-y[0],M[1]-y[1]);K(s,t.blue,Ee(new _t(2.6,1.1,v+4),T,4.2,w,A));for(let E of[-1.2,1.2]){let R=new ce(.35,.35,v+4,10);R.rotateX(Math.PI/2),K(s,t.galv,Ee(R,T+Math.cos(A)*E,5.1,w-Math.sin(A)*E,A))}}}function Pd(s,t,e){let n=(u,l,h)=>(d,f,p,g,x,b=0)=>{f.translate(p,g,x),Ee(f,u,0,l,h),b&&Kr(f,b),K(s,d,f)},i=(u,l)=>{let h=u.dir(Xt(u,l));return Se(h.dx,h.dz)},r=(u,l,h)=>{let d=u.at(Xt(u,h)),f=l.at(Xt(l,h));return{x:(d.x+f.x)/2,z:(d.z+f.z)/2,gap:Math.hypot(f.x-d.x,f.z-d.z)}},o=St(15658213,{rough:.7}),a=(u,l)=>re(128,128,(h,d,f)=>{h.fillStyle=u,h.fillRect(0,0,d,f),ae(h,d,f,{streaks:1.1,stains:.7,rust:.35,seed:l})},{repeat:!0,rough:.85}),c=St(1843750,{rough:.15,metal:.4});{let u=r(e.sobuB,e.chuoS,45),l=i(e.chuoS,45)+Math.PI/2,h=n(u.x,u.z,l),d=re(128,128,(w,A,E)=>{w.fillStyle="#e9e7e0",w.fillRect(0,0,A,E);for(let R=0;R<E;R+=16)w.fillStyle="rgba(0,0,0,.22)",w.fillRect(0,R,A,1.6),w.fillStyle="rgba(0,0,0,.06)",w.fillRect(0,R+1.6,A,3),w.fillStyle="rgba(255,255,255,.3)",w.fillRect(0,R+5,A,1);ae(w,A,E,{streaks:.5,stains:.3,seed:91})},{repeat:!0,rough:.85}),f=a("#c9c7c0",92),p=St(13350536,{rough:.8}),g=Po("#7d7f7c",10,{roof:!0}),x=8,b=5.6,m=9.2,S=5.8,_=1.8,y=he,M=new _t(x,m-S,b);{let w=M.attributes.position,A=M.attributes.uv;for(let E=0;E<w.count;E++)A.setXY(E,(w.getX(E)+w.getZ(E))/4.2,(w.getY(E)+m-S)/3.1*1.6)}h(d,M,0,y+(m+S)/2,0),h(f,new _t(x-.1,S,b-.1),0,y+S/2,0,3),h(o,new _t(x+.3,.32,b+.3),0,y+S,0),h(o,new _t(x+.24,.22,b+.24),0,y+m-.05,0);for(let w of[-1,1])for(let A of[-1,1])h(o,new _t(.32,m-S,.32),w*(x/2-.1),y+(m+S)/2,A*(b/2-.1));for(let w of[-1,1])h(o,new _t(.26,m-S,.1),0,y+(m+S)/2,w*(b/2+.04));let v=Math.atan2(_,x/2),T=Math.hypot(_,x/2);for(let w of[-1,1]){let A=w*b/2,E=x/2,R=w>0?[-E,0,A,E,0,A,0,_,A]:[E,0,A,-E,0,A,0,_,A],P=new Ut;P.setAttribute("position",new at(R,3)),P.computeVertexNormals(),P.setAttribute("uv",new at([0,0,x/4.2,0,x/8.4,_/3.1*1.6],2)),h(d,P,0,y+m,0);for(let C of[-1,1]){let N=new _t(T+.35,.3,.16);N.rotateZ(-C*v),h(o,N,C*x/4,y+m+_/2+.12,A+w*.1)}h(o,new _t(.24,_-.3,.06),0,y+m+(_-.3)/2,A+w*.03)}for(let w of[-1,1]){let A=new _t(T+.45,.09,b+.9);A.translate(w*(T+.45)/2,0,0),A.rotateZ(-w*v),Kr(A,2),h(g,A,0,y+m+_+.2,0)}h(o,new _t(.18,.16,b+.95),0,y+m+_+.25,0),h(p,new _t(1.1,1.7,.05),-x/2+1.5,y+S-1.5,b/2+.03),h(c,new _t(1,2.1,.05),x/2-1.6,y+1.05,b/2+.03);for(let w of[-1,1])h(c,new _t(.05,.5,.9),w*(x/2+.03),y+S-1.2,0)}{let l=r(e.chuoN,e.sobuA,70),h=i(e.chuoN,70),d=n(l.x,l.z,h),f=_e(70)-.25,p=Math.max(3.2,Math.min(5.2,l.gap-3.6)),g=8,x=2.9,b=2.8,m=a("#dbd8cf",93),S=a("#8f8d88",94);d(m,new _t(p,x+b,g),0,f+(x+b)/2,0,2.5),d(m,new _t(p+.9,.28,g+.9),0,f+x+b+.14,0,2.5),d(S,new _t(p+.94,.1,g+.94),0,f+x+b+.02,0,2.5);let _=f+x+1.55;d(c,new _t(.06,1.3,g-1),p/2+.02,_,0);for(let y of[-1,1])d(c,new _t(p-.8,1.3,.06),0,_,y*(g/2+.02));for(let y=-g/2+.5;y<=g/2-.5+1e-6;y+=1.1)d(o,new _t(.1,1.32,.1),p/2+.04,_,y);for(let y of[-1,1])for(let M=-p/2+.4;M<=p/2-.4+1e-6;M+=1.1)d(o,new _t(.1,1.32,.1),M,_,y*(g/2+.04));d(m,new _t(p+1.2,.14,g+1.2),0,f+x,0,2.5),d(c,new _t(.06,1.1,1.8),p/2+.02,f+1.7,-1.6),d(c,new _t(.06,1.1,1.2),p/2+.02,f+1.7,1.4),d(S,new _t(.9,2.05,.06),-p/2+1.1,f+1.03,-g/2-.03),d(c,new _t(1.2,.9,.06),p/2-1.1,f+1.8,-g/2-.03);for(let y of[-3.2,.1])d(t.galv,new _t(.32,.6,.85),p/2+.2,f+.5+(y>0?x+.2:0),y,1);for(let y of[-2,1.5])d(t.galv,new _t(.8,.65,1),-p/4,f+x+b+.6,y,1)}{let l=r(e.sobuB,e.chuoS,58),h=i(e.chuoS,58),d=n(l.x,l.z,h),f=he,p=Math.max(2.6,Math.min(4,l.gap-4.4)),g=7,x=3.4,b=a("#d8d5cc",95);d(b,new _t(p,x,g),0,f+x/2,0,2.5),d(b,new _t(p+1.4,.3,g+1.6),0,f+x+.15,0,2.5),d(c,new _t(.06,1.2,g-1.4),p/2+.02,f+1.9,0);for(let m=-g/2+.7;m<=g/2-.7+1e-6;m+=1.4)d(o,new _t(.1,1.22,.1),p/2+.04,f+1.9,m);d(c,new _t(p-.8,1.2,.06),0,f+1.9,-g/2-.02)}}function Ll(s,t){let e=new ie,n=new Map,i=Td(),r=o=>a=>_e(o.at(a).x);for(let o of[s.chuoN,s.chuoS])ss(n,i,o,Xt(o,-140),Xt(o,560),r(o),{detail:!0});for(let o of[s.sobuA,s.sobuB])ss(n,i,o,Xt(o,-140),Xt(o,62),r(o));wd(n,i,s,e),Pd(n,i,s),Ho(n,i,[s.chuoN,s.sobuA,s.sobuB,s.chuoS],Xt(s.chuoN,-130),Xt(s.chuoN,62),o=>_e(o),48,s.chuoN,"beam"),Ho(n,i,[s.chuoN,s.chuoS],Xt(s.chuoN,100),Xt(s.chuoN,520),o=>_e(o),50,s.chuoN,"beam"),Ho(n,i,[s.sobuA,s.sobuB],Xt(s.sobuA,100),Xt(s.sobuA,600),Nl,50,s.sobuA,"beam"),Ad(n,i,s,t),Ed(n,i,s),Rd(n,i,s,t),Cd(n,i,s);{let o=is(s),a=s.riverS.offset(f=>-(o(f)+.3),1),c=a.project(-30,8).s,u=a.project(210,110).s,l=St(4016964,{rough:.6,metal:.35}),h=f=>_e(a.at(f).x)-.55;K(n,i.concDark,Ft(a,[[.2,0],[.2,.35],[-.2,.35],[-.2,0]],h,{s0:c,s1:u,step:3,tile:2}));for(let f of[1.15,.75])K(n,l,Ft(a,[[.03,f-.03],[.03,f+.03],[-.03,f+.03],[-.03,f-.03]],h,{s0:c,s1:u,step:3}));for(let f of Be(a,1.8,c,u))K(n,l,Ht(.05,1.15,.05,f.x,h(f.s)+.35+.4,f.z));let d=St(9212047,{rough:.45,metal:.55});for(let f of Be(a,44,c+10,u)){let p=h(f.s),g=new ce(.16,.2,8.6,10);g.translate(f.x,p+4.3,f.z),K(n,d,g),K(n,i.concDark,Ht(.9,.6,.9,f.x,p+.2,f.z));let x=s.chuoN.at(s.chuoN.project(f.x,f.z).s);K(n,d,Je(new L(f.x,p+7.2,f.z),new L(x.x,p+7.2,x.z),.06,6)),K(n,d,Je(new L(f.x,p+5.8,f.z),new L(x.x,p+7.1,x.z),.04,5)),K(n,i.galv,Ht(.5,.5,.4,f.x,p+2.2,f.z))}}for(let[o,a]of n)We(e,o,a,800);return e.traverse(o=>{o instanceof Ot&&(o.castShadow=!0,o.receiveShadow=!0)}),e}var Wo=["flats","office","tile","panel","old","hotel","grid","band"],Ul={flats:[3.4,3],office:[3.2,3.9],tile:[2.7,3.3],panel:[3,3.1],old:[2.6,3.1],hotel:[2.9,3.05],grid:[3.2,3.8],band:[3.6,3.5]},Id={flats:{lit:.06,blind:.55,depth:1.4},office:{lit:.3,blind:.35,depth:2},tile:{lit:.12,blind:.4,depth:1.3},panel:{lit:.1,blind:.5,depth:1.4},old:{lit:.12,blind:.45,depth:1.3},hotel:{lit:.14,blind:.7,depth:1.6},grid:{lit:.28,blind:.3,depth:2},band:{lit:.22,blind:.4,depth:1.8}},Tt=512,ht=Tt/4;function Fl(s,t){let e=document.createElement("canvas");e.width=e.height=Tt;let n=document.createElement("canvas");n.width=n.height=Tt;let i=e.getContext("2d"),r=n.getContext("2d"),o=qt(t);r.fillStyle="#fff",r.fillRect(0,0,Tt,Tt);let a=(p,g,x,b)=>{let m=o(),S=i.createLinearGradient(0,g,0,g+b);S.addColorStop(0,`rgb(${120+m*30|0},${130+m*30|0},${140+m*28|0})`),S.addColorStop(1,`rgb(${92+m*26|0},${100+m*26|0},${108+m*24|0})`),i.fillStyle=S,i.fillRect(p,g,x,b),o()<.4&&(i.fillStyle=`rgba(232,228,216,${.5+o()*.3})`,i.fillRect(p,g,x,b*(.15+o()*.5))),r.fillStyle="#000",r.fillRect(p,g,x,b)},c=(p,g,x,b,m)=>{i.fillStyle=m,i.fillRect(p,g,x,b),r.fillStyle="#fff",r.fillRect(p,g,x,b)},u=(p,g)=>{for(let x=0;x<p;x++)i.fillStyle=`rgba(${o()<.5?"0,0,0":"255,255,255"},${o()*g})`,i.fillRect(o()*Tt,o()*Tt,2,2)},l=o()<.5?"#b4b8bb":"#8a8e90";if(s==="flats"){i.fillStyle="#ebe8e1",i.fillRect(0,0,Tt,Tt),u(1200,.03);let p=t%2===0;for(let g=0;g<4;g++){let x=g*ht;i.fillStyle="#7d8288",i.fillRect(0,x+8,Tt,ht-44);for(let b=0;b<4;b++){let m=b*ht;a(m+12,x+14,ht-24,ht-62),c(m+ht/2-2,x+14,4,ht-62,l),c(m+12,x+12,ht-24,3,l),c(m,x+8,7,ht-40,"#d9d6ce")}if(p){i.fillStyle="rgba(168,184,196,.85)",i.fillRect(0,x+ht-38,Tt,32);for(let b=0;b<8;b++)i.fillStyle="#c8ccd0",i.fillRect(b*ht/2,x+ht-38,2,32);i.fillStyle="#d4d8dc",i.fillRect(0,x+ht-40,Tt,4)}else{i.fillStyle="#f2f0ea",i.fillRect(0,x+ht-38,Tt,32),i.fillStyle="rgba(0,0,0,.06)";for(let b=0;b<4;b++)i.fillRect(b*ht,x+ht-38,1.5,32)}i.fillStyle="rgba(0,0,0,.2)",i.fillRect(0,x+ht-38,Tt,3),i.fillStyle="rgba(0,0,0,.28)",i.fillRect(0,x+ht-5,Tt,5);for(let b=0;b<4;b++)o()<.5&&(i.fillStyle="#d2d0c8",i.fillRect(b*ht+ht-48,x+ht-60,34,22),i.fillStyle="#9a9892",i.fillRect(b*ht+ht-44,x+ht-56,14,14))}}else if(s==="office"){i.fillStyle="#e2e0da",i.fillRect(0,0,Tt,Tt),u(1e3,.03);for(let p=0;p<4;p++){let g=p*ht,x=g+ht*.3,b=ht*.5;for(let m=0;m<16;m++)i.fillStyle="rgba(0,0,0,.07)",i.fillRect(m*ht/4,g,1.5,x-g-4),i.fillRect(m*ht/4,x+b+4,1.5,g+ht-x-b-4);c(0,x-4,Tt,b+8,l);for(let m=0;m<8;m++)a(m*ht/2+3,x+2,ht/2-6,b-4);i.fillStyle="rgba(0,0,0,.25)",i.fillRect(0,x-4,Tt,4),i.fillStyle="rgba(255,255,255,.3)",i.fillRect(0,x+b+4,Tt,3)}}else if(s==="tile"){i.fillStyle="#d6ccba",i.fillRect(0,0,Tt,Tt);for(let p=0;p<Tt;p+=4)i.fillStyle="rgba(0,0,0,.06)",i.fillRect(0,p,Tt,1);for(let p=0;p<Tt;p+=4)for(let g=p/4%2*5;g<Tt;g+=10)i.fillStyle="rgba(0,0,0,.035)",i.fillRect(g,p,1,4);for(let p=0;p<3e3;p++){let g=o();i.fillStyle=`rgba(${g<.5?"90,70,50":"255,250,240"},${o()*.06})`,i.fillRect(o()*Tt,(o()*Tt/4|0)*4,9,3)}for(let p=0;p<4;p++){let g=p*ht,x=g+ht*.26,b=ht*.5;for(let m=0;m<4;m++){let S=ht*.7,_=m*ht+(ht-S)/2;c(_-4,x-4,S+8,b+8,l),a(_,x,S/2-2,b*.78),a(_+S/2+2,x,S/2-2,b*.78),a(_,x+b*.82,S,b*.18),i.fillStyle="rgba(20,22,24,.4)",i.fillRect(_,x,S,5),i.fillStyle="#c8bca6",i.fillRect(_-8,x+b+4,S+16,6)}}}else if(s==="panel"){i.fillStyle="#e4e2e6",i.fillRect(0,0,Tt,Tt),u(1500,.035);for(let p=0;p<Tt;p+=ht/2)i.fillStyle="rgba(0,0,0,.09)",i.fillRect(p,0,1.5,Tt);for(let p=0;p<Tt;p+=ht/2)i.fillStyle="rgba(0,0,0,.08)",i.fillRect(0,p,Tt,1.5);for(let p=0;p<4;p++){let g=p*ht;for(let x=0;x<4;x++){let b=1+(o()<.6?1:0);for(let m=0;m<b;m++){let S=ht*(.14+o()*.06),_=x*ht+ht*(b===1?.43:.18+m*.46)+(o()-.5)*6,y=g+ht*.16,M=ht*.68;c(_-3,y-3,S+6,M+6,l),a(_,y,S,M),i.fillStyle="rgba(20,22,24,.35)",i.fillRect(_,y,S,6)}}}}else if(s==="old"){i.fillStyle="#d8d2c6",i.fillRect(0,0,Tt,Tt),u(2500,.05);for(let p=0;p<4;p++){let g=p*ht;for(let x=0;x<4;x++){if(o()<.08)continue;let b=ht*(.5+o()*.15),m=x*ht+(ht-b)/2,S=g+ht*.24,_=ht*.48;if(c(m-4,S-4,b+8,_+8,l),a(m,S,b/2-1.5,_),a(m+b/2+1.5,S,b/2-1.5,_),i.fillStyle="rgba(20,22,24,.45)",i.fillRect(m,S,b,_*.14),i.fillStyle="rgba(255,255,255,.35)",i.fillRect(m-6,S+_+4,b+12,4),o()<.35&&(i.fillStyle="#c4c3bd",i.fillRect(m+b+8,S+_*.55,30,20),i.fillStyle="#8a8985",i.fillRect(m+b+10,S+_*.55+4,12,12)),o()<.35){let y=i.createLinearGradient(0,S+_,0,S+_+44);y.addColorStop(0,"rgba(70,66,60,.16)"),y.addColorStop(1,"rgba(70,66,60,0)"),i.fillStyle=y,i.fillRect(m+o()*b,S+_+8,2.5,44)}}i.fillStyle="rgba(60,55,50,.12)",i.fillRect(0,g+ht-5,Tt,5)}}else if(s==="hotel"){i.fillStyle="#f0efea",i.fillRect(0,0,Tt,Tt),u(900,.025);for(let p=0;p<4;p++){let g=p*ht;for(let x=0;x<4;x++){let b=ht*.42,m=x*ht+(ht-b)/2,S=g+ht*.3,_=ht*.42;c(m-3,S-3,b+6,_+6,"#c0c2c4"),a(m,S,b,_),i.fillStyle="rgba(20,22,24,.35)",i.fillRect(m,S,b,5),i.fillRect(m,S,4,_)}}for(let p=0;p<=4;p+=2)i.fillStyle="rgba(0,0,0,.08)",i.fillRect(p*ht-3,0,6,Tt)}else if(s==="grid"){i.fillStyle="#d4d6d8",i.fillRect(0,0,Tt,Tt),u(1200,.04);for(let p=0;p<4;p++)for(let g=0;g<4;g++){let x=g*ht,b=p*ht;a(x+16,b+14,ht-32,ht-40),c(x+ht/2-2,b+14,4,ht-40,"#6a6e72"),i.fillStyle="rgba(0,0,0,.4)",i.fillRect(x+16,b+14,ht-32,6),i.fillRect(x+16,b+14,5,ht-40),i.fillStyle="rgba(255,255,255,.15)",i.fillRect(x+12,b+ht-26,ht-24,4)}}else{i.fillStyle="#eeeeec",i.fillRect(0,0,Tt,Tt),u(800,.025);for(let p=0;p<4;p++){let g=p*ht,x=g+ht*.22,b=ht*.6;for(let m=0;m<12;m++)a(m*Tt/12+2,x,Tt/12-4,b);for(let m=0;m<=12;m++)c(m*Tt/12-2,x,4,b,"#9ea4a8");i.fillStyle="rgba(0,0,0,.3)",i.fillRect(0,x,Tt,8),i.fillStyle="#f6f6f4",i.fillRect(0,g+ht-14,Tt,10),i.fillStyle="rgba(0,0,0,.25)",i.fillRect(0,g+ht-4,Tt,4)}}ae(i,Tt,Tt,{streaks:s==="old"?.25:s==="tile"?.12:.05,stains:s==="old"?.15:.03,cracks:0,seed:t+3});let h=i.getImageData(0,0,Tt,Tt),d=r.getImageData(0,0,Tt,Tt).data;for(let p=0;p<Tt*Tt;p++)h.data[p*4+3]=128+(d[p*4]>>1);i.putImageData(h,0,0);let f=new Ne(e);return f.colorSpace=jt,f.wrapS=f.wrapT=Te,f.anisotropy=8,f.name="win:"+s+t,f.premultiplyAlpha=!1,f}function Bl(s){let t=Id[s];return{winBays:4,winStoreys:4,winLit:t.lit,winBlind:t.blind,winDepth:t.depth}}function Xo(s){let t=0;for(let e=0;e<s.length-1;e++)t+=s[e][0]*s[e+1][1]-s[e+1][0]*s[e][1];return t/2}var ut=(s,t,e=0)=>Math.abs(Math.sin(s*12.9898+t*78.233+e*37.719)*43758.5453)%1;function qo(s,t,e,n,i){let r=s.slice(0,-1),o=[],a=c=>(c[0]-t)*n+(c[1]-e)*i;for(let c=0;c<r.length;c++){let u=r[c],l=r[(c+1)%r.length],h=a(u),d=a(l);if(h>=0&&o.push(u),h>=0!=d>=0){let f=h/(h-d);o.push([u[0]+(l[0]-u[0])*f,u[1]+(l[1]-u[1])*f])}}return o.length<3?null:(o.push(o[0]),o)}var li=[];function Nd(s,t){let e=s.g,n=1e9,i=-1e9;for(let l of e){let h=l[0]*t.tx+l[1]*t.tz;n=Math.min(n,h),i=Math.max(i,h)}if(i-n<8.5)return[s];let r=(()=>{let l=7,h=s.key??String(s.id);for(let d=0;d<h.length;d++)l=l*31+h.charCodeAt(d)|0;return l})(),o=[n],a=n,c=0;for(;;){let l=4.5+3*ut(r*.013,c++,140);if(a+l>i-4)break;a+=l,o.push(a)}o.push(i);let u=[];for(let l=0;l<o.length-1;l++){let h=e;if(h=qo(h,t.tx*o[l],t.tz*o[l],t.tx,t.tz),!h||(h=qo(h,t.tx*o[l+1],t.tz*o[l+1],-t.tx,-t.tz),!h))continue;let d=ut(r*.017,l,141),f=3.05,p=s.h??10,g=Math.max(6.6,Math.min(p+3.2,p+(d<.3?-f:d<.75?0:d<.92?f:-2*f)));u.push({...s,key:(s.key??"o"+s.id)+"#"+l,g:h,h:g})}return u}function Dd(){let s=document.createElement("canvas");s.width=512,s.height=256;let t=s.getContext("2d"),e=qt(77),n=["#f2f0ea","#b8312a","#1f4f8a","#e8c330","#2f6a3c","#eeeeee","#d8641f","#3a3a3a"];for(let o=0;o<8;o++){let a=o*64;t.fillStyle=n[o],t.fillRect(a+3,2,58,252),t.strokeStyle="rgba(0,0,0,.4)",t.lineWidth=3,t.strokeRect(a+4,3,56,250);let c=o===0||o===5||o===3?"#2a2a2a":"#f4f2ea";t.fillStyle=c;for(let u=18;u<236;u+=30){let l=3+Math.floor(e()*4);for(let h=0;h<l;h++)e()<.5?t.fillRect(a+14+e()*24,u+e()*18,14+e()*14,3):t.fillRect(a+16+e()*28,u+e()*6,3,10+e()*14)}}let i=new Ne(s);i.colorSpace=jt;let r=new oe({map:i,roughness:.6,side:xe});return r.userData.weather=.15,r}function Ld(){let e=document.createElement("canvas");e.width=512,e.height=384;let n=e.getContext("2d"),i=qt(303),r=["#b8312a","#1f4f8a","#2f6a3c","#e8c330","#3a3a3a","#d8641f","#f2f0ea","#6a3a6a"],o=u=>(2-u)*128;{let u=o(0);n.fillStyle="#c8c6c0",n.fillRect(0,u,512,128);for(let l=0;l<4;l++){let h=l*128,d=r[Math.floor(i()*r.length)];n.fillStyle=d,n.fillRect(h+2,u+2,124,22),n.fillStyle=d==="#f2f0ea"||d==="#e8c330"?"#2a2a2a":"#f4f2ea";for(let p=0;p<5+i()*4;p++)n.fillRect(h+10+p*12+i()*3,u+7,8,3),n.fillRect(h+12+p*12,u+9+i()*4,3,8);let f=n.createLinearGradient(0,u+30,0,u+128);f.addColorStop(0,"#8c867a"),f.addColorStop(1,"#5a564e"),n.fillStyle=f,n.fillRect(h+6,u+34,116,90);for(let p=0;p<14;p++)n.fillStyle=`hsl(${i()*360|0},${30+i()*40|0}%,${45+i()*30|0}%)`,n.fillRect(h+10+i()*100,u+60+i()*50,6+i()*10,8+i()*14);if(n.fillStyle="rgba(255,245,225,.5)",n.fillRect(h+6,u+34,116,5),i()<.5){n.fillStyle=d;for(let p=0;p<8;p++)n.fillStyle=p%2?d:"#f2f0ea",n.fillRect(h+6+p*14.5,u+24,14.5,10)}n.fillStyle="#b0b2b4",n.fillRect(h+62,u+34,3,90),n.fillStyle="rgba(255,255,255,.12)",n.fillRect(h+8,u+36,40,86)}}{let u=o(1);n.fillStyle="#c4c8cc",n.fillRect(0,u,512,128);for(let l=0;l<8;l++){let h=l*64,d=n.createLinearGradient(0,u+10,0,u+128);d.addColorStop(0,"#5a5e60"),d.addColorStop(.5,"#8a8274"),d.addColorStop(1,"#4a4844"),n.fillStyle=d,n.fillRect(h+3,u+10,58,116),n.fillStyle="rgba(255,240,210,.55)",n.fillRect(h+3,u+10,58,6),i()<.5&&(n.fillStyle=`rgba(${180+i()*60|0},${170+i()*50|0},${150+i()*40|0},.5)`,n.fillRect(h+8+i()*20,u+70+i()*20,20+i()*20,30)),n.fillStyle="rgba(255,255,255,.12)",n.fillRect(h+3,u+10,58*.4,116)}n.fillStyle="#d0d4d8",n.fillRect(0,u,512,10)}{let u=o(2);n.fillStyle="#b4b2ac",n.fillRect(0,u,512,128);for(let l=0;l<4;l++){let h=l*128,d=i();if(d<.5){n.fillStyle="#a8aaac",n.fillRect(h+6,u+20,116,108);for(let f=u+20;f<u+128;f+=4)n.fillStyle="rgba(0,0,0,.12)",n.fillRect(h+6,f,116,1.5)}else if(d<.8)n.fillStyle="#3a3c3e",n.fillRect(h+40,u+30,44,98),n.fillStyle="#8a8c8e",n.fillRect(h+44,u+34,36,90);else{n.fillStyle="#e8e8e4",n.fillRect(h+30,u+40,34,88),n.fillStyle="#3a6aa8",n.fillRect(h+33,u+44,28,40);for(let f=0;f<6;f++)n.fillStyle=`hsl(${i()*360|0},60%,55%)`,n.fillRect(h+35+f%3*8,u+48+Math.floor(f/3)*14,6,10)}n.fillStyle="rgba(0,0,0,.25)",n.fillRect(h,u+12,128,4)}}let a=new Ne(e);a.colorSpace=jt,a.wrapS=Te,a.anisotropy=8;let c=new oe({map:a,roughness:.3,metalness:.05,emissive:new Et(.2,.18,.15),emissiveMap:a});return c.name="lobby",c.userData.weather=0,c}function Ud(s,t){let n=document.createElement("canvas");n.width=512,n.height=512;let i=n.getContext("2d"),r=qt(t),o=512,a=512,c=a/4,u=()=>{let h=r();return h<.2?`rgb(${160+r()*25|0},${166+r()*25|0},${172+r()*25|0})`:`rgb(${108+h*30|0},${116+h*30|0},${124+h*30|0})`};if(s==="glass"){i.fillStyle="#38434b",i.fillRect(0,0,o,a);for(let h=0;h<4;h++)for(let d=0;d<8;d++){let f=d*o/8,p=h*c,g=r();i.fillStyle=`rgb(${52+g*8|0},${63+g*8|0},${72+g*9|0})`,i.fillRect(f+2,p+3,o/8-4,c-6),r()<.015&&(i.fillStyle="rgba(120,124,120,.25)",i.fillRect(f+2,p+3,o/8-4,(c-6)*(.3+r()*.5)))}for(let h=0;h<4;h++)i.fillStyle="rgb(112,122,128)",i.fillRect(0,h*c+c-9,o,7);for(let h=0;h<=8;h++)i.fillStyle="rgba(150,158,164,.5)",i.fillRect(h*o/8-1,0,2,a)}else if(s==="wood"){let h=t%3===0;if(i.fillStyle="#ddd6c8",i.fillRect(0,0,o,a),h)for(let d=0;d<o;d+=6)i.fillStyle="rgba(0,0,0,.08)",i.fillRect(d,0,2,a),i.fillStyle="rgba(255,255,255,.08)",i.fillRect(d+3,0,1,a);else for(let d=0;d<2500;d++)i.fillStyle=`rgba(${r()<.5?"0,0,0":"255,255,255"},${r()*.06})`,i.fillRect(r()*o,r()*a,3,3);for(let d=0;d<4;d++){let f=d*c;for(let p=0;p<4;p++){let g=p*o/4,x=r();if(x<.35){let b=o/4*.6,m=g+(o/4-b)/2,S=f+c*.3,_=c*.35;i.fillStyle="#b4b6b4",i.fillRect(m-3,S-3,b+6,_+6),i.fillStyle=r()<.5?"#c8ccc8":"#8e969c",i.fillRect(m,S,b,_),i.fillStyle="#a2a4a2",i.fillRect(m+b/2-1.5,S,3,_);for(let M=m+6;M<m+b;M+=8)i.fillStyle="rgba(90,90,88,.5)",i.fillRect(M,S,1.5,_);let y=i.createLinearGradient(0,S+_,0,S+_+50);y.addColorStop(0,"rgba(60,56,50,.22)"),y.addColorStop(1,"rgba(60,56,50,0)"),i.fillStyle=y,i.fillRect(m+r()*b,S+_+4,3,50)}else if(x<.6){let b=o/4*.7,m=g+(o/4-b)/2,S=f+c*.12,_=c*.72;i.fillStyle="#a8aaa8",i.fillRect(m-3,S-3,b+6,_+6),i.fillStyle="#6e767c",i.fillRect(m,S,b,_),r()<.6&&(i.fillStyle="rgba(225,220,205,.85)",i.fillRect(m,S,b*.5,_)),i.fillStyle="#9a9c9a",i.fillRect(m+b/2-1.5,S,3,_)}else x<.7&&(i.fillStyle="#8a8c8a",i.fillRect(g+o/8-8,f+c*.3,16,16))}i.fillStyle="rgba(50,46,40,.18)",i.fillRect(0,f+c-4,o,4)}ae(i,o,a,{streaks:.35,stains:.22,cracks:h?0:.15,seed:t+3})}else{let h=s==="tile"?"#d8cfbe":s==="old"?"#d2ccbf":s==="flats"?"#e6e3dc":"#dcd9d2";if(i.fillStyle=h,i.fillRect(0,0,o,a),s==="tile"||s==="old")for(let d=0;d<a;d+=6)i.fillStyle="rgba(0,0,0,.05)",i.fillRect(0,d,o,1);for(let d=0;d<1500;d++)i.fillStyle=`rgba(${r()<.5?"0,0,0":"255,255,255"},${r()*.025})`,i.fillRect(r()*o,r()*a,2,2);for(let d=0;d<4;d++){let f=d*c;if(s==="flats"){i.fillStyle="#8c9196",i.fillRect(0,f+6,o,c-40);for(let p=0;p<4;p++){let g=p*o/4;i.fillStyle=u(),i.fillRect(g+14,f+12,o/4-28,c-56),i.fillStyle="rgba(230,230,225,.8)",i.fillRect(g+o/8-2,f+12,4,c-56),r()<.35&&(i.fillStyle="rgba(235,230,215,.85)",i.fillRect(g+14,f+12,(o/4-28)*.5,c-56)),i.fillStyle="#d9d6ce",i.fillRect(g,f+6,6,c-40)}if(t%2===0){i.fillStyle="rgba(176,192,204,.8)",i.fillRect(0,f+c-36,o,32);for(let p=0;p<8;p++)i.fillStyle="rgba(200,206,210,.9)",i.fillRect(p*o/8,f+c-36,2,32);i.fillStyle="#d4d8dc",i.fillRect(0,f+c-38,o,4)}else i.fillStyle="#f0eee8",i.fillRect(0,f+c-36,o,32);i.fillStyle="rgba(0,0,0,.18)",i.fillRect(0,f+c-36,o,3),i.fillStyle="rgba(0,0,0,.25)",i.fillRect(0,f+c-4,o,4);for(let p=0;p<4;p++)r()<.5&&(i.fillStyle="#cfcdc6",i.fillRect(p*o/4+o/4-46,f+c-58,34,22))}else if(s==="office"){let p=f+c*.28,g=c*.5;i.fillStyle="#b8bdc2",i.fillRect(0,p-3,o,g+6);for(let x=0;x<16;x++)i.fillStyle="rgba(0,0,0,.07)",i.fillRect(x*o/16,f,1.5,p-f-3),i.fillRect(x*o/16,p+g+3,1.5,f+c-p-g-3);i.fillStyle="rgba(0,0,0,.06)",i.fillRect(0,f+(p-f)*.5,o,1.5),i.fillStyle="rgba(20,22,24,.4)",i.fillRect(0,p-3,o,8);for(let x=0;x<8;x++)i.fillStyle=u(),i.fillRect(x*o/8+3,p+5,o/8-6,g-5),r()<.3&&(i.fillStyle="rgba(235,232,222,.75)",i.fillRect(x*o/8+3,p,o/8-6,g*(.15+r()*.5)));i.fillStyle="rgba(255,255,255,.12)",i.fillRect(0,p,o,4),i.fillStyle="rgba(60,55,50,.15)",i.fillRect(0,f+c-5,o,5)}else{for(let p=0;p<4;p++){if(s==="old"&&r()<.1)continue;let g=o/4*.58,x=p*o/4+(o/4-g)/2,b=f+c*.24,m=c*.48;if(i.fillStyle="#a9aca9",i.fillRect(x-4,b-4,g+8,m+8),i.fillStyle=u(),i.fillRect(x,b,g,m),i.fillStyle="#b9bcba",i.fillRect(x+g/2-2,b,4,m),i.fillStyle="rgba(20,22,24,.45)",i.fillRect(x,b,g,m*.16),i.fillRect(x,b,g*.06,m),i.fillStyle="rgba(255,255,255,.35)",i.fillRect(x-5,b+m+4,g+10,4),r()<.3&&(i.fillStyle="rgba(235,230,215,.8)",i.fillRect(x,b,g,m*(.2+r()*.5))),r()<.35)i.fillStyle="#c4c3bd",i.fillRect(x+g+8,b+m*.55,30,20),i.fillStyle="#8a8985",i.fillRect(x+g+10,b+m*.55+4,12,12);else if(r()<.25){i.fillStyle="#c9ccce",i.fillRect(x+g+8,b+m*.2,26,m*.7);for(let S=0;S<m*.7;S+=5)i.fillStyle="rgba(60,62,64,.35)",i.fillRect(x+g+8,b+m*.2+S,26,2)}if(s==="old"&&r()<.3){let S=i.createLinearGradient(0,b+m,0,b+m+40);S.addColorStop(0,"rgba(70,68,64,.12)"),S.addColorStop(1,"rgba(70,68,64,0)"),i.fillStyle=S,i.fillRect(x+r()*g,b+m+8,2,40)}}i.fillStyle="rgba(60,55,50,.12)",i.fillRect(0,f+c-5,o,5)}}ae(i,o,a,{streaks:s==="old"?.25:.08,stains:s==="old"?.15:.04,cracks:0,seed:t+3})}let l=new Ne(n);return l.colorSpace=jt,l.wrapS=l.wrapT=Te,l.anisotropy=8,l}var Fd={glass:[6259844,10269880,12635348,8033960,9085112,5207156,12109004,6851216],office:[14210768,12632771,11843770,13682874,10659498,13025460,12371148,9343636,10261126],flats:[14867661,13944494,12760220,14339768,11707020,9863274,13288118,12634320,9073764,12099724],old:[13944492,12629148,11840670,14208178,10655364,12496534,11975356,10128508,9341574],wood:[14735560,13682876,15525594,11839640,12893876,11048064,14471356,12365984],tile:[13417632,12232330,11179130,13943464,9864306,12759710,11707540,9204322,10783350],panel:[14210778,13289678,12500162,14473424,12106944,13618114,11052724],hotel:[15526630,14868698,14211804,15131352,13488079],grid:[9080466,7238262,10131604,6053988,11053736,8025192],band:[15790318,14869734,14080732,15394526]},Ol=[10257778,9073764,8022106,11049094,11839120,9342088,10657946,8157814,12629668,7234138,12104358,9732204],Bd={"13101-bldg-9607":{fins:4869716},"13101-bldg-9349":{kind:"panel",tone:4608620},"13101-bldg-8475":{kind:"grid",tone:6975090},"13101-bldg-8174":{kind:"grid",tone:5922402},"13101-bldg-9348":{kind:"grid",tone:7369848},"13101-bldg-8372":{kind:"hotel",tone:15921386},"13101-bldg-9230":{kind:"office",tone:13159116},"13101-bldg-9019":{kind:"office",tone:12370114},"13101-bldg-9315":{kind:"flats",tone:14997700},"13101-bldg-9265":{kind:"flats",tone:14471356},"13101-bldg-9016":{kind:"flats",tone:10124388},"13101-bldg-11664":{kind:"band",tone:15132386},"13101-bldg-11666":{kind:"office",tone:14079698},"13105-bldg-35587":{kind:"old",tone:10521208},"13105-bldg-42":{kind:"old",tone:14734524},"13105-bldg-66002":{kind:"tile",tone:14207148},"13101-bldg-9438":{kind:"old",tone:13945526},"13101-bldg-9380":{kind:"tile",tone:13417634}};function zl(s,t,e,n){let i={};for(let m of["glass","wood",...Wo])for(let S=0;S<3;S++)i[m+S]=[];let r=[],o=[],a=[];li.length=0;let c=[],u=[],l=s.filter(m=>m.part),h=new Set,d=(m,S)=>{let _=!1;for(let y=0,M=S.length-1;y<S.length;M=y++){let v=S[y],T=S[M];v[1]>m[1]!=T[1]>m[1]&&m[0]<(T[0]-v[0])*(m[1]-v[1])/(T[1]-v[1])+v[0]&&(_=!_)}return _};for(let m of l){let S=0,_=0;for(let y of m.g)S+=y[0],_+=y[1];S/=m.g.length,_/=m.g.length;for(let y of s)!y.part&&Math.abs(y.g[0][0]-S)<300&&Math.abs(y.g[0][1]-_)<300&&d([S,_],y.g)&&h.add(y.id)}if(n.riverside){let m=[];for(let S of s){if(S.part||S.key==="13105-bldg-35587"){m.push(S);continue}let _=0,y=0;for(let v of S.g)_+=v[0],y+=v[1];_/=S.g.length,y/=S.g.length;let M=n.riverside(_,y);M&&(S.h??0)<20?m.push(...Nd(S,M)):m.push(S)}s=m}let f=new Et,p=0;for(let m of s){if(!m.part&&h.has(m.id))continue;let S=m.g;if(S.length<4)continue;let _=0,y=0;for(let W of S)_+=W[0],y+=W[1];_/=S.length,y/=S.length;let M=Math.hypot(_,y);if(M>n.radius||!n.keep(_,y)||e(_,y))continue;let v=Math.abs(Xo(S));if(v<8)continue;let T=S.map(W=>t.height(W[0],W[1])).sort((W,Y)=>W-Y),w=T[Math.floor(T.length/4)],A=m.key?(()=>{let W=7;for(let Y=0;Y<m.key.length;Y++)W=W*31+m.key.charCodeAt(Y)|0;return W})():0,E=m.key?A*.0137:_,R=m.key?A*.0071:y,P=ut(E,R),C=m.h??(m.lv?m.lv*3.35+1.2:0);C||(C=(v<60?2+Math.floor(P*3):v<250?3+Math.floor(P*5):v<900?5+Math.floor(P*6):6+Math.floor(P*7))*3.3+1);let N=m.mh??(m.ml?m.ml*3.35:0);if(C-N<1)continue;let I=C<20&&v<420?n.riverside?.(_,y)??null:null,D=!!I&&!m.key?.startsWith("13105-bldg-35587"),F=ut(E,R,142)<.42?"old":ut(E,R,143)<.4?"tile":ut(E,R,144)<.6||C>10.5?"flats":"wood";D&&F==="wood"&&(C=Math.min(10,Math.max(6,C)));let q=m.key==="13101-bldg-7903",$=W=>{let Y=0;for(let[O,B]of W)if(Y+=B,P<Y)return O;return W[W.length-1][0]},nt=m.key?Bd[m.key]:void 0,U=nt?.kind??(q?"office":D?F:C>55||C>35&&v>1500?"glass":C>24?$([["office",.28],["band",.18],["grid",.14],["flats",.24],["tile",.16]]):v<200?$([["old",.42],["tile",.25],["flats",.15],["hotel",.18]]):$([["office",.2],["tile",.2],["flats",.2],["old",.15],["panel",.1],["hotel",.1],["grid",.05]])),z=S.slice(0,-1);Xo(S)<0&&(z=[...z].reverse());let bt=Math.floor(ut(E,R,8)*3),Rt=U==="glass"?[1.6,3.9]:U==="wood"?[2.6,3.1]:Ul[U],It=Rt[1]*(U==="glass"?1:.96+.08*ut(E,R,6)),Ct=Rt[0]*(U==="glass"?1:.92+.16*ut(E,R,5)),zt=Math.floor(ut(E,R,4)*4)/4,Lt=Fd[U],$t=Lt[Math.floor(ut(E,R,2)*Lt.length)],Zt={"13101-bldg-8611":5603466,"13101-bldg-11322":6069432,"13101-bldg-9067":12374232,"13101-bldg-9607":3159096,"13101-bldg-9346":3422268};U==="glass"&&m.key&&Zt[m.key]!==void 0&&($t=Zt[m.key]),nt?.tone!==void 0&&($t=nt.tone),D&&($t=Ol[Math.floor(ut(E,R,145)*Ol.length)]),q&&($t=15131870),f.setHex($t).lerp(new Et(11052188),.1*ut(E,R,3)),U!=="glass"&&!D&&nt?.tone===void 0&&!q&&f.multiplyScalar(.86+.08*ut(E,R,171)),U==="wood"&&f.lerp(new Et(9078139),.12+.2*ut(E,R,3));let Qt=new Et(U==="glass"?5593178:7828332).multiplyScalar(.8+.3*ut(_,y,4)),k=w+C,tt=w+N-(N>0?0:.5),st=(W,Y,O,B=U,G=f)=>{let X=.01+.03*(Math.abs(Math.sin(_*12.7+y*4.3)*9631.7)%1),Z=1-X/(Math.sqrt(v)/2),j=W.map(ft=>[_+(ft[0]-_)*Z,y+(ft[1]-y)*Z]),J=new Le;J.moveTo(j[0][0],-j[0][1]);for(let ft of j.slice(1))J.lineTo(ft[0],-ft[1]);let H=new Ve(J,{depth:O-Y,bevelEnabled:!1});H.rotateX(-Math.PI/2),H.translate(0,Y,0);let rt=H.attributes.position,it=H.attributes.normal,yt=H.attributes.uv;for(let ft=0;ft<rt.count;ft++){let Kt=it.getX(ft),Gt=it.getZ(ft);if(Math.abs(it.getY(ft))>.5){yt.setXY(ft,0,0);continue}let fn=Math.abs(Kt)>Math.abs(Gt)?rt.getZ(ft)*Math.sign(Kt):-rt.getX(ft)*Math.sign(Gt);yt.setXY(ft,fn/(Ct*4)+zt,(rt.getY(ft)-w-.8)/(It*4))}let ct=H.index?H.toNonIndexed():H,ot=ct.attributes.position,et=ct.attributes.normal,pt=ct.attributes.uv,mt=[],Q=[],At=[],Vt=[];for(let ft=0;ft<ot.count;ft+=3){let Kt=et.getY(ft);if(Math.abs(Kt)>.5){if(Kt>0)for(let Gt=0;Gt<3;Gt++)Vt.push(ot.getX(ft+Gt),ot.getY(ft+Gt),ot.getZ(ft+Gt));continue}for(let Gt=0;Gt<3;Gt++)mt.push(ot.getX(ft+Gt),ot.getY(ft+Gt),ot.getZ(ft+Gt)),Q.push(et.getX(ft+Gt),et.getY(ft+Gt),et.getZ(ft+Gt)),At.push(pt.getX(ft+Gt),pt.getY(ft+Gt))}let vt=new Ut;vt.setAttribute("position",new at(mt,3)),vt.setAttribute("normal",new at(Q,3)),vt.setAttribute("uv",new at(At,2)),vt.setAttribute("color",new at(new Float32Array(mt.length).map((ft,Kt)=>[G.r,G.g,G.b][Kt%3]),3)),i[B+bt].push(vt);let Dt=new Ut;Dt.setAttribute("position",new at(Vt,3)),Dt.computeVertexNormals(),Dt.setAttribute("color",new at(new Float32Array(Vt.length).map((ft,Kt)=>[Qt.r,Qt.g,Qt.b][Kt%3]),3)),Dt.setAttribute("uv",new at(new Float32Array(Vt.length/3*2),2)),c.push(Dt)},xt=D&&U!=="wood"&&C>9&&v>25&&ut(E,R,146)<.5,Mt=U!=="glass"&&!D&&C>17&&v>150&&!m.part&&ut(E,R,7)<.45;if(Mt){let W=It*(1+Math.floor(ut(E,R,9)*2)),Y=Math.sqrt(v/Math.PI),O=Math.max(.55,1-1.8/Y);st(z,tt,k-W),st(z.map(B=>[_+(B[0]-_)*O,y+(B[1]-y)*O]),k-W,k)}else if(xt){let W=1e9;for(let B of z)W=Math.min(W,(B[0]-_)*I.nx+(B[1]-y)*I.nz);let Y=1.4+ut(E,R,147)*1.4,O=qo([...z,z[0]],_+I.nx*(W+Y),y+I.nz*(W+Y),I.nx,I.nz);st(z,tt,k-It),O&&st(O.slice(0,-1),k-It,k)}else st(z,tt,k);if(m.key==="13101-bldg-8611"&&!m.part){let W=[74.4,93.6],Y=[154.3,121.1],O=Y[0]-W[0],B=Y[1]-W[1],G=Math.hypot(O,B),X=O/G,Z=B/G,j=Z,J=-X,H=(pt,mt)=>[W[0]+X*pt+j*mt,W[1]+Z*pt+J*mt],rt=pt=>Xo([...pt,pt[0]])<0?[...pt].reverse():pt,it=20.4,yt=16.9,ct=new Et(7236712);st(rt([H(1,-.5),H(G-1,-.5),H(G-2.5,9),H(2.5,9)]),tt,it,"band",ct),st(rt([H(4,9),H(G-4,9),H(G-5,15.5),H(5.5,15.5)]),tt,yt,"band",ct.clone().multiplyScalar(.9));let ot=(pt,mt,Q,At,Vt,vt,Dt)=>{let ft=new _t(pt,mt,Q);ft.rotateY(Math.atan2(X,Z)-Math.PI/2);let[Kt,Gt]=H(At,Vt);ft.translate(Kt,vt,Gt),ft.deleteAttribute("uv"),ft.setAttribute("uv",new at(new Float32Array(ft.attributes.position.count*2),2));let fn=new Et(Dt);ft.setAttribute("color",new at(new Float32Array(ft.attributes.position.count*3).map((ci,ye)=>[fn.r,fn.g,fn.b][ye%3]),3)),u.push(ft.toNonIndexed())};ot(G-5,.9,.35,G/2,8.8,it+.45,10131600),ot(G-10,.9,.35,G/2,15.3,yt+.45,10131600),ot(G-6,.5,7.5,G/2,4.6,it+.25,4866098),ot(G-11,.5,5.5,G/2,12.2,yt+.25,4866098),st(rt([H(2,0),H(G-2,0),H(G-2,.35),H(2,.35)]),it,it+9.5,"glass",new Et(9069632));let et=qt(8611);for(let pt of[0,1])for(let mt=4+pt*1.7;mt<G-4;mt+=3+et()*2.2){let Q=pt?6+et()*2:1.5+et()*2.5,[At,Vt]=H(mt,Q),vt=et();li.push({x:At,z:Vt,y:it+.4,h:4.5+et()*4,w:1.9+et()*1.4,tone:vt<.45?"autumn":vt<.85?"green":"dark"})}for(let pt=3.5;pt<G-3.5;pt+=1.8+et()*1.4){let[mt,Q]=H(pt,7.8+et()*.8),At=et();li.push({x:mt,z:Q,y:it+.3,h:1.3+et()*1.2,w:1.4+et()*1.1,tone:At<.35?"autumn":At<.75?"green":"dark"})}for(let pt of[0,1,2])for(let mt=6+pt*.9;mt<G-5;mt+=(pt===1?3.5:1.7)+et()*1.3){let Q=pt===0?10.3+et():pt===1?12+et()*1.5:14.4+et()*.8,[At,Vt]=H(mt,Q),vt=et(),Dt=pt===1&&et()<.5;li.push({x:At,z:Vt,y:yt+.3,h:Dt?4+et()*2.5:1.1+et()*1.4,w:Dt?1.6+et():1.3+et()*1.2,tone:vt<.4?"autumn":vt<.8?"green":"dark"})}}if(U==="wood"){let W=0,Y=0;for(let vt=0;vt<z.length;vt++){let Dt=z[vt],ft=z[(vt+1)%z.length],Kt=Math.hypot(ft[0]-Dt[0],ft[1]-Dt[1]);Kt>Y&&(Y=Kt,W=vt)}let O=z[W],B=z[(W+1)%z.length],G=(B[0]-O[0])/Y,X=(B[1]-O[1])/Y,Z=-X,j=G,J=1e9,H=-1e9,rt=1e9,it=-1e9;for(let vt of z){let Dt=(vt[0]-_)*G+(vt[1]-y)*X,ft=(vt[0]-_)*Z+(vt[1]-y)*j;J=Math.min(J,Dt),H=Math.max(H,Dt),rt=Math.min(rt,ft),it=Math.max(it,ft)}let yt=.35;J-=yt,H+=yt,rt-=yt,it+=yt;let ct=(vt,Dt)=>[_+G*vt[0]+Z*vt[1],Dt,y+X*vt[0]+j*vt[1]],ot=ut(E,R,60)<.3,et=Math.min(2.2,(it-rt)*(ot?.18:.3)),pt=[],mt=(vt,Dt,ft)=>{pt.push(...vt,...Dt,...ft,...vt,...ft,...Dt)},Q=k-.1;if(ot){let vt=ct([J,rt],Q),Dt=ct([H,rt],Q),ft=ct([H,it],Q+et),Kt=ct([J,it],Q+et);mt(vt,Dt,ft),mt(vt,ft,Kt),mt(ct([J,rt],Q),ct([J,it],Q),Kt),mt(ct([H,rt],Q),ft,ct([H,it],Q)),mt(ct([J,it],Q),ct([H,it],Q),ft),mt(ct([J,it],Q),ft,Kt)}else{let vt=(rt+it)/2,Dt=ct([J,vt],Q+et),ft=ct([H,vt],Q+et);mt(ct([J,rt],Q),ct([H,rt],Q),ft),mt(ct([J,rt],Q),ft,Dt),mt(ct([H,it],Q),ct([J,it],Q),Dt),mt(ct([H,it],Q),Dt,ft),mt(ct([J,rt],Q),Dt,ct([J,it],Q)),mt(ct([H,rt],Q),ct([H,it],Q),ft)}let At=new Ut;At.setAttribute("position",new at(pt,3)),At.computeVertexNormals(),At.setAttribute("uv",new at(new Float32Array(pt.length/3*2),2));let Vt=new Et([9343636,8224900,10791082,6055536,4869200,7233106,10133148,8022622][Math.floor(ut(E,R,61)*8)]).multiplyScalar(.85+.3*ut(E,R,62));At.setAttribute("color",new at(new Float32Array(pt.length).map((vt,Dt)=>[Vt.r,Vt.g,Vt.b][Dt%3]),3)),a.push(At)}if(M<380&&U!=="glass"&&!m.part&&C<40&&v>40){let W=-1,Y=0;for(let O=0;O<z.length;O++){let B=z[O],G=z[(O+1)%z.length],X=G[0]-B[0],Z=G[1]-B[1],j=Math.hypot(X,Z);if(j<5)continue;let J=Z/j,H=-X/j,rt=10-B[0],it=-8-B[1],yt=(J*rt+H*it)/Math.hypot(rt,it);yt>W&&(W=yt,Y=O)}if(W>0){let O=z[Y],B=z[(Y+1)%z.length],G=Math.hypot(B[0]-O[0],B[1]-O[1]),X=(B[0]-O[0])/G,Z=(B[1]-O[1])/G,j=Z,J=-X,H=(rt,it,yt,ct,ot,et,pt)=>{let mt=new _t(rt,it,yt);mt.rotateY(Math.atan2(X,Z)-Math.PI/2),mt.translate(ct,ot,et),mt.deleteAttribute("uv"),mt.setAttribute("uv",new at(new Float32Array(mt.attributes.position.count*2),2));let Q=new Et(pt);mt.setAttribute("color",new at(new Float32Array(mt.attributes.position.count*3).map((At,Vt)=>[Q.r,Q.g,Q.b][Vt%3]),3)),u.push(mt)};for(let rt of[.15+ut(E,R,15)*.2,.6+ut(E,R,16)*.3]){let it=O[0]+X*G*rt+j*.18,yt=O[1]+Z*G*rt+J*.18;H(.12,C,.12,it,w+C/2,yt,ut(E,R,17)<.5?9211014:7237740)}if(ut(E,R,18)<.4&&C<26){let rt=O[0]+X*(G-1.3)+j*1,it=O[1]+Z*(G-1.3)+J*1,yt=ut(E,R,19)<.5?7305844:9078912,ct=Math.max(1,Math.floor(C/3.1));for(let ot=1;ot<=ct;ot++){let et=w+ot*3.1;H(2.4,.12,1.6,rt,et,it,yt),H(2.4,1,.06,rt+j*.8,et+.55,it+J*.8,yt)}for(let[ot,et]of[[-1.15,-.75],[1.15,-.75],[-1.15,.75],[1.15,.75]])H(.1,C,.1,rt+X*ot+j*et,w+C/2,it+Z*ot+J*et,yt)}}}if(M<500&&!m.part&&N===0&&U!=="wood"&&!D&&m.key!=="13105-bldg-35587"&&v>(U==="old"?40:80)&&C>6)for(let W=0;W<z.length;W++){let Y=z[W],O=z[(W+1)%z.length],B=Math.hypot(O[0]-Y[0],O[1]-Y[1]);if(B<2.5)continue;let G=(O[0]-Y[0])/B,X=(O[1]-Y[1])/B,Z=X,j=-G,J=U==="glass"?5.5:3.6,H=(Y[0]+O[0])/2+Z*.08,rt=(Y[1]+O[1])/2+j*.08,it=new we(B,J+.6);it.rotateY(Math.atan2(Z,j)),it.translate(H,w-.6+(J+.6)/2,rt);let yt=U==="glass"||U==="office"||U==="band"||U==="grid"?ut(E,R,80)<.75?1:0:ut(E+W,R,81)<.7?0:ut(E+W,R,82)<.5?2:1,ct=it.attributes.uv;for(let ot=0;ot<ct.count;ot++)ct.setXY(ot,ct.getX(ot)*B/12+ut(E+W,R,83),(yt+ct.getY(ot))/3);o.push(it.toNonIndexed())}if(M<480&&C<45&&U!=="glass"&&!m.part&&ut(E,R,12)<(U==="old"||U==="tile"?.7:.45)){let W=-1,Y=0;for(let O=0;O<z.length;O++){let B=z[O],G=z[(O+1)%z.length],X=G[0]-B[0],Z=G[1]-B[1],j=Math.hypot(X,Z);if(j<4)continue;let J=Z/j,H=-X/j,rt=10-B[0],it=-8-B[1],yt=(J*rt+H*it)/Math.hypot(rt,it);yt>W&&(W=yt,Y=O)}if(W>.2){let O=z[Y],B=z[(Y+1)%z.length],G=Math.hypot(B[0]-O[0],B[1]-O[1]),X=(B[0]-O[0])/G,Z=(B[1]-O[1])/G,j=Z,J=-X,H=Math.min(C-5,3+ut(E,R,13)*5),rt=w+3.2+H/2,it=O[0]+X*.7+j*.55,yt=O[1]+Z*.7+J*.55,ct=new we(.9,H);ct.rotateY(Math.atan2(X,Z)),ct.translate(it,rt,yt);let ot=Math.floor(ut(E,R,14)*8),et=ct.attributes.uv;for(let pt=0;pt<et.count;pt++)et.setXY(pt,(ot+et.getX(pt))/8,et.getY(pt));r.push(ct.toNonIndexed())}}if(M<420&&C>10&&C<50&&U!=="glass"&&U!=="wood"&&!m.part&&(ut(E,R,90)<.35||m.key==="13105-bldg-35587")){let W=-1,Y=0;for(let O=0;O<z.length;O++){let B=z[O],G=z[(O+1)%z.length],X=G[0]-B[0],Z=G[1]-B[1],j=Math.hypot(X,Z);if(j<6)continue;let J=Z/j,H=-X/j,rt=10-B[0],it=-8-B[1],yt=(J*rt+H*it)/Math.hypot(rt,it);yt>W&&(W=yt,Y=O)}if(W>.3){let O=z[Y],B=z[(Y+1)%z.length],G=Math.hypot(B[0]-O[0],B[1]-O[1]),X=(B[0]-O[0])/G,Z=(B[1]-O[1])/G,j=Z,J=-X,H=Math.min(G*.5,3+ut(E,R,91)*4),rt=1.1,it=G*(.3+.4*ut(E,R,92)),yt=new we(rt,H);yt.rotateZ(Math.PI/2),yt.rotateY(Math.atan2(j,J)),yt.translate(O[0]+X*it+j*.12,k-1.6,O[1]+Z*it+J*.12);let ct=m.key==="13105-bldg-35587"?0:Math.floor(ut(E,R,93)*8),ot=yt.attributes.uv;for(let et=0;et<ot.count;et++)ot.setXY(et,(ct+ot.getX(et))/8,ot.getY(et));r.push(yt.toNonIndexed())}}if(M<450&&v>40&&!m.part){let W=Math.min(10,2+Math.floor(v/90));for(let Y=0;Y<W;Y++){let O=z[Math.floor(ut(_,y,10+Y)*z.length)],B=.25+.5*ut(_,y,20+Y),G=_+(O[0]-_)*B,X=y+(O[1]-y)*B,Z=Y===0&&v>200,j=Z?3+ut(_,y,30)*4:.8+ut(_,y,31+Y)*1.2,J=Z?2.4+ut(_,y,32)*1.5:.7+ut(_,y,33+Y)*.6,H=new _t(j,J,Z?j*.8:j*.6);H.rotateY(ut(_,y,34)*3),H.translate(G,k+J/2,X);let rt=new Et(Z?10525844:12763320).multiplyScalar(.85+.2*ut(_,y,35+Y));H.deleteAttribute("uv"),H.setAttribute("uv",new at(new Float32Array(H.attributes.position.count*2),2)),H.setAttribute("color",new at(new Float32Array(H.attributes.position.count*3).map((it,yt)=>[rt.r,rt.g,rt.b][yt%3]),3)),u.push(H)}}let lt=(W,Y,O,B,G,X,Z,j)=>{let J=new _t(W,Y,O);J.rotateY(Z),J.translate(B,G,X),J.deleteAttribute("uv"),J.setAttribute("uv",new at(new Float32Array(J.attributes.position.count*2),2));let H=j instanceof Et?j:new Et(j);J.setAttribute("color",new at(new Float32Array(J.attributes.position.count*3).map((rt,it)=>[H.r,H.g,H.b][it%3]),3)),u.push(J)},Nt=(W,Y,O,B,G,X)=>{let Z=new ce(W,W,Y,10);Z.translate(O,B,G),Z.deleteAttribute("uv"),Z.setAttribute("uv",new at(new Float32Array(Z.attributes.position.count*2),2));let j=new Et(X);Z.setAttribute("color",new at(new Float32Array(Z.attributes.position.count*3).map((J,H)=>[j.r,j.g,j.b][H%3]),3)),u.push(Z.toNonIndexed())};if((M<450||U==="glass"&&M<900)&&!m.part){let W=Mt?z.map(B=>{let G=Math.sqrt(v/Math.PI),X=Math.max(.55,1-1.8/G);return[_+(B[0]-_)*X,y+(B[1]-y)*X]}):z,Y=U==="glass"?new Et(6975604):f.clone().multiplyScalar(.9),O=U==="glass"?2.2:.9+.4*ut(E,R,40);for(let B=0;B<W.length;B++){let G=W[B],X=W[(B+1)%W.length],Z=Math.hypot(X[0]-G[0],X[1]-G[1]);Z<.5||lt(Z+.2,O,.22,(G[0]+X[0])/2,k+O/2,(G[1]+X[1])/2,Math.atan2(X[0]-G[0],X[1]-G[1])+Math.PI/2,Y)}if(U!=="glass"&&v>40&&v<500&&ut(E,R,41)<.4){let B=_+(ut(E,R,42)-.5)*2,G=y+(ut(E,R,43)-.5)*2;Nt(.85,1.5,B,k+1.2+.75,G,12105390);for(let[X,Z]of[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]])lt(.1,1.2,.1,B+X,k+.6,G+Z,0,7105640)}if(C>24&&ut(E,R,44)<.35){let B=_+(ut(E,R,45)-.5)*3,G=y+(ut(E,R,46)-.5)*3,X=3+ut(E,R,47)*6;Nt(.05,X,B,k+X/2,G,9079430)}if(U!=="glass"&&M<600&&C<40&&ut(E,R,48)<.2){let B=ut(E,R,49)*3;lt(5.5,2.4,.15,_,k+2.6,y,B,[15263456,12073518,2775690][Math.floor(ut(E,R,50)*3)]);for(let G of[-2.2,0,2.2])lt(.12,1.4,.12,_+Math.cos(B)*G,k+.7,y-Math.sin(B)*G,B,5921366)}}if(nt?.fins!==void 0)for(let W=0;W<z.length;W++){let Y=z[W],O=z[(W+1)%z.length],B=Math.hypot(O[0]-Y[0],O[1]-Y[1]);if(B<3)continue;let G=(O[0]-Y[0])/B,X=(O[1]-Y[1])/B,Z=X,j=-G,J=Math.atan2(G,X)-Math.PI/2;for(let H=.75;H<B-.3;H+=1.5)lt(.12,C,.55,Y[0]+G*H+Z*.28,w+C/2,Y[1]+X*H+j*.28,J,nt.fins)}if(m.key==="13101-bldg-9348"){let W=Math.min(9,Math.sqrt(v)*.5),Y=9,O=5921886;for(let[B,G]of[[-1,-1],[1,-1],[-1,1],[1,1]])lt(.18,Y,.18,_+B*W/2,k+Y/2,y+G*W/2,0,O);for(let B=k+1.5;B<=k+Y;B+=1.5){for(let X of[-1,1])lt(W,.1,.1,_,B,y+X*W/2,0,O),lt(.1,.1,W,_+X*W/2,B,y,0,O);let G=Math.hypot(W,1.5);for(let X of[-1,1]){let Z=new _t(.07,G,.07);Z.rotateZ(Math.atan2(W,1.5)*(X>0?1:-1)),Z.translate(_,B-.75,y+X*W/2),Z.deleteAttribute("uv"),Z.setAttribute("uv",new at(new Float32Array(Z.attributes.position.count*2),2));let j=new Et(O);Z.setAttribute("color",new at(new Float32Array(Z.attributes.position.count*3).map((J,H)=>[j.r,j.g,j.b][H%3]),3)),u.push(Z)}}}if(m.key==="13101-bldg-9349"){let W=[],Y=[_,k+6.5,y];for(let Q=0;Q<z.length;Q++){let At=z[Q],Vt=z[(Q+1)%z.length];W.push(At[0],k,At[1],Vt[0],k,Vt[1],Y[0],Y[1],Y[2])}let O=new Ut;O.setAttribute("position",new at(W,3)),O.computeVertexNormals(),O.setAttribute("uv",new at(new Float32Array(W.length/3*2),2));let B=new Et(9212054);O.setAttribute("color",new at(new Float32Array(W.length).map((Q,At)=>[B.r,B.g,B.b][At%3]),3)),a.push(O);let G=0,X=1;for(let Q=0;Q<z.length;Q++){let At=z[Q],Vt=z[(Q+1)%z.length],vt=Math.hypot(Vt[0]-At[0],Vt[1]-At[1]);if(vt<3)continue;let Dt=(Vt[1]-At[1])/vt;Dt<X&&(X=Dt,G=Q)}let Z=z[G],j=z[(G+1)%z.length],J=Math.hypot(j[0]-Z[0],j[1]-Z[1]),H=(j[0]-Z[0])/J,rt=(j[1]-Z[1])/J,it=rt,yt=-H,ct=Math.atan2(H,rt)-Math.PI/2,ot=7314636,et=J*.22,pt=Z[0]+H*et+it*1.1,mt=Z[1]+rt*et+yt*1.1;for(let Q=w+3;Q<k-.5;Q+=3)lt(3.2,.12,2,pt,Q,mt,ct,8225416),lt(3.2,1.1,.05,pt+it*1,Q+.6,mt+yt*1,ct,ot),lt(.05,1.1,2,pt+H*1.6,Q+.6,mt+rt*1.6,ct,ot),lt(.05,1.1,2,pt-H*1.6,Q+.6,mt-rt*1.6,ct,ot);for(let[Q,At]of[[-1.6,-1],[1.6,-1],[-1.6,1],[1.6,1]])lt(.12,k-w,.12,pt+H*Q+it*At,w+(k-w)/2,mt+rt*Q+yt*At,ct,ot)}if(M<320&&!m.part&&N===0&&C<70&&(U==="office"||U==="tile"||U==="old"||U==="flats"||U==="grid"||U==="hotel")||q){let W=f.clone().lerp(new Et(15921386),.25),Y=f.clone().multiplyScalar(.92);for(let O=0;O<z.length;O++){let B=z[O],G=z[(O+1)%z.length],X=Math.hypot(G[0]-B[0],G[1]-B[1]);if(X<4)continue;let Z=(G[0]-B[0])/X,j=(G[1]-B[1])/X,J=j,H=-Z,rt=Math.atan2(Z,j)-Math.PI/2,it=10-B[0],yt=-8-B[1];if((J*it+H*yt)/Math.hypot(it,yt)<-.25)continue;let ct=(pt,mt)=>Math.abs(J)>Math.abs(H)?mt*Math.sign(J):-pt*Math.sign(H),ot=ct(B[0],B[1]),et=ct(G[0],G[1]);if(U!=="flats"||ut(E,R,70)<.5){let pt=Math.min(ot,et),mt=Math.max(ot,et),Q=-zt*4*Ct;for(let At=Math.ceil((pt+.4-Q)/Ct);At*Ct+Q<mt-.4;At++){let Vt=(At*Ct+Q-ot)/(et-ot)*X;Vt<.4||Vt>X-.4||lt(.32,C-.4,.2,B[0]+Z*Vt+J*.1,w+(C-.4)/2,B[1]+j*Vt+H*.1,rt,W)}}if(!q)for(let pt=w+.8+It;pt<k-1.5;pt+=It)lt(X,.22,.16,(B[0]+G[0])/2+J*.08,pt-.11,(B[1]+G[1])/2+H*.08,rt,Y);lt(X+.3,.45,.4,(B[0]+G[0])/2+J*.18,k-.25,(B[1]+G[1])/2+H*.18,rt,W)}}if(M<320&&!m.part&&!D&&(U==="old"||U==="tile"||U==="office"||U==="grid")&&C<45){let W=0;for(let Y=0;Y<z.length&&W<36;Y++){let O=z[Y],B=z[(Y+1)%z.length],G=Math.hypot(B[0]-O[0],B[1]-O[1]);if(G<4)continue;let X=(B[0]-O[0])/G,Z=(B[1]-O[1])/G,j=Z,J=-X,H=Math.atan2(X,Z)-Math.PI/2,rt=10-O[0],it=-8-O[1];if((j*rt+J*it)/Math.hypot(rt,it)<-.1)continue;let yt=Math.floor((C-.8)/It);for(let ct=1;ct<yt&&W<36;ct++)for(let ot=Ct*.5;ot<G-.6&&W<36;ot+=Ct){if(ut(E+ot*1.3,R+ct*2.1+Y,176)>.16)continue;let et=O[0]+X*ot+j*.22,pt=O[1]+Z*ot+J*.22,mt=w+.8+ct*It-It*.08;lt(.78,.56,.3,et,mt,pt,H,13289664),lt(.7,.04,.45,et+j*.02,mt-.3,pt+J*.02,H,5921366),W++}}}if((U==="flats"||U==="wood")&&M<360&&!m.part){let W=-1,Y=0;for(let O=0;O<z.length;O++){let B=z[O],G=z[(O+1)%z.length],X=G[0]-B[0],Z=G[1]-B[1],j=Math.hypot(X,Z);if(j<(U==="wood"?3:5))continue;let J=Z/j,H=-X/j,rt=10-B[0],it=-8-B[1],yt=(J*rt+H*it)/Math.hypot(rt,it);yt>W&&(W=yt,Y=O)}if(W>0){let O=z[Y],B=z[(Y+1)%z.length],G=Math.hypot(B[0]-O[0],B[1]-O[1]),X=(B[0]-O[0])/G,Z=(B[1]-O[1])/G,j=Z,J=-X,H=Math.atan2(X,Z)-Math.PI/2,rt=(O[0]+B[0])/2,it=(O[1]+B[1])/2,yt=Math.floor((k-w)/It);for(let ct=1;ct<yt;ct++){let ot=w+.8+ct*It;if(U==="wood"){if(ut(E,R+ct,52)<.3)continue;let et=Math.min(G-.6,3.6);lt(et,.08,.8,rt+j*.4,ot,it+J*.4,H,9079428),lt(et,.05,.05,rt+j*.8,ot+.95,it+J*.8,H,10132632);for(let pt of[-et/2,0,et/2])lt(.04,.95,.04,rt+X*pt+j*.8,ot+.48,it+Z*pt+J*.8,H,10132632);lt(et*.9,.035,.035,rt+j*.55,ot+1.75,it+J*.55,H,13158592),ut(E,R+ct,53)<.6&&lt(.75,.55,.28,rt+X*(et/2-.5)+j*.3,ot+.32,it+Z*(et/2-.5)+J*.3,H,13947594);continue}lt(G-.4,.16,1,rt+j*.5,ot,it+J*.5,H,14210768),lt(G-.4,1,.1,rt+j*1,ot+.55,it+J*1,H,f.clone().lerp(new Et(15789800),.5));for(let et=-G/2+1;et<G/2-1;et+=Ct){ut(E+et,R+ct,51)<.45&&lt(.8,.55,.3,rt+X*et+j*.35,ot+.36,it+Z*et+J*.35,H,13684422);let pt=ut(E+et,R+ct,172);if(pt<.3&&M<300){let mt=.5+pt*1.2,Q=.4+ut(E+et,R+ct,173)*.5;lt(mt,Q,.04,rt+X*(et+.6)+j*.75,ot+1.6-Q/2,it+Z*(et+.6)+J*.75,H,[15263456,11058384,14198952,9079952,3819104,14208176][Math.floor(ut(E+et,R+ct,174)*6)])}else pt<.45&&lt(.6,.7,.5,rt+X*(et-.5)+j*.45,ot+.43,it+Z*(et-.5)+J*.45,H,[6974576,9075298,4872810][Math.floor(ut(E+et,R+ct,175)*3)])}}}}if(D&&M<420&&U!=="wood"){let W=[15263456,11058384,14198952,9079952,3819104,14208176,15790314,6978138];for(let Y=0;Y<z.length;Y++){let O=z[Y],B=z[(Y+1)%z.length],G=Math.hypot(B[0]-O[0],B[1]-O[1]);if(G<3)continue;let X=(B[0]-O[0])/G,Z=(B[1]-O[1])/G,j=Z,J=-X,H=Math.atan2(X,Z)-Math.PI/2,rt=-(j*I.nx+J*I.nz),it=10-O[0],yt=-8-O[1],ct=(j*it+J*yt)/Math.hypot(it,yt);if(rt<.5&&ct<.4)continue;let ot=(O[0]+B[0])/2,et=(O[1]+B[1])/2,pt=Math.floor((C-.8)/It),mt=(Q,At)=>ut(E+Y*3.1,R+Q*1.7,At);for(let Q=1;Q<=pt-(xt&&rt>.5?1:0);Q++){let At=w+.8+Q*It-It+.05;if(Q===1)continue;let Vt=mt(Q,150);if(rt>.5&&Vt<.62){let vt=Math.min(G-.5,2.4+mt(Q,151)*3),Dt=(mt(Q,152)-.5)*(G-vt)*.8,ft=ot+X*Dt,Kt=et+Z*Dt,Gt=.75+mt(Q,153)*.35;lt(vt,.14,Gt,ft+j*Gt/2,At,Kt+J*Gt/2,H,10131086);let fn=mt(Q,154)<.45,ci=fn?f.clone().lerp(new Et(14210252),.4):new Et(6185054);if(fn)lt(vt,1,.06,ft+j*Gt,At+.55,Kt+J*Gt,H,ci);else{lt(vt,.05,.06,ft+j*Gt,At+1.05,Kt+J*Gt,H,ci);for(let ye=-vt/2;ye<=vt/2+.01;ye+=.12)lt(.025,1,.025,ft+X*ye+j*Gt,At+.55,Kt+Z*ye+J*Gt,H,ci);for(let ye of[-1,1])lt(.05,1,Gt,ft+X*ye*vt/2+j*Gt/2,At+.55,Kt+Z*ye*vt/2+J*Gt/2,H,ci)}if(mt(Q,155)<.75){let ye=vt/2-.5;lt(.78,.58,.3,ft+X*ye+j*.3,At+.36,Kt+Z*ye+J*.3,H,13618372)}if(mt(Q,156)<.6){let ye=vt*.85,Yi=Gt*.55;lt(ye,.035,.035,ft+j*Yi,At+1.85,Kt+J*Yi,H,12105904);let ta=2+Math.floor(mt(Q,157)*4);for(let Bn=0;Bn<ta;Bn++){let ea=-ye/2+.3+(ye-.6)*(Bn+.5)/ta,mc=.35+mt(Q+Bn,158)*.35,na=.45+mt(Q+Bn,159)*.5;lt(mc,na,.03,ft+X*ea+j*Yi,At+1.83-na/2,Kt+Z*ea+J*Yi,H,W[Math.floor(mt(Q+Bn,160)*W.length)])}}}else if(Vt<.85){let vt=(mt(Q,161)-.5)*(G-1.2);lt(.78,.56,.3,ot+X*vt+j*.2,At+.45,et+Z*vt+J*.2,H,13289664),lt(.7,.04,.4,ot+X*vt+j*.22,At+.15,et+Z*vt+J*.22,H,6974054)}}if(rt>.5||ct>.6){let Q=(ut(E+Y,R,162)-.5)*(G-.6);if(lt(.1,C-.4,.1,ot+X*Q+j*.1,w+(C-.4)/2,et+Z*Q+J*.1,H,9079428),lt(.06,C*.6,.06,ot+X*(Q+.25)+j*.08,w+C*.3,et+Z*(Q+.25)+J*.08,H,10127978),ut(E+Y,R,163)<.35&&G>3.5){let At=new we(.55,1.4+ut(E+Y,R,164)*1.2);At.rotateZ(Math.PI/2),At.rotateY(Math.atan2(j,J)),At.translate(ot+X*(-Q*.5)+j*.08,w+3.4+ut(E+Y,R,165)*1.5,et+Z*(-Q*.5)+J*.08);let Vt=Math.floor(ut(E+Y,R,166)*8),vt=At.attributes.uv;for(let Dt=0;Dt<vt.count;Dt++)vt.setXY(Dt,(Vt+vt.getX(Dt))/8,vt.getY(Dt));r.push(At.toNonIndexed())}}}if(xt){let Y=1e9,O=0;for(let ot=0;ot<z.length;ot++){let et=z[ot],pt=z[(ot+1)%z.length];if(Math.hypot(pt[0]-et[0],pt[1]-et[1])<2)continue;let Q=((et[0]+pt[0])/2-_)*I.nx+((et[1]+pt[1])/2-y)*I.nz;Q<Y&&(Y=Q,O=ot)}let B=z[O],G=z[(O+1)%z.length],X=Math.hypot(G[0]-B[0],G[1]-B[1]),Z=(G[0]-B[0])/X,j=(G[1]-B[1])/X,J=j,H=-Z,rt=Math.atan2(Z,j)-Math.PI/2,it=(B[0]+G[0])/2,yt=(B[1]+G[1])/2,ct=k-It;lt(X,.05,.05,it+J*.1,ct+1.1,yt+H*.1,rt,6974570);for(let ot=-X/2;ot<=X/2;ot+=1.2)lt(.04,1.1,.04,it+Z*ot+J*.1,ct+.55,yt+j*ot+H*.1,rt,6974570);ut(E,R,167)<.5&&lt(.9,.6,.35,it+Z*X*.25+J*.6,ct+.3,yt+j*X*.25+H*.6,rt,13158078)}if(ut(E,R,168)<.45&&v>30){let O=(ut(E,R,169)-.5)*2,B=(ut(E,R,170)-.5)*2;lt(2.2,2.5,2.2*1.2,_+O,k+1.25,y+B,Math.atan2(I.tx,I.tz),f.clone().multiplyScalar(.92))}}p++}let g=new ie,x=(m,S)=>{for(let _=0;_<m.length;_+=500){let y=Mn(m.slice(_,_+500).map(v=>v.index?v.toNonIndexed():v),!1);if(!y)continue;let M=new Ot(y,S);M.castShadow=!0,M.receiveShadow=!0,g.add(M)}};["glass","wood",...Wo].forEach((m,S)=>{for(let _=0;_<3;_++){if(!i[m+_].length)continue;let y=m==="glass"||m==="wood"?Ud(m,11+S*7+_*101):Fl(m,11+S*7+_*101),M=new oe({vertexColors:!0,map:y,roughness:m==="glass"?.06:.85,metalness:m==="glass"?.75:0});M.name="facade_"+m,M.userData.weather=m==="wood"?.45:m==="old"?.15:m==="tile"?.1:.06,m!=="glass"&&m!=="wood"&&Object.assign(M.userData,Bl(m)),x(i[m+_],M)}});{let m=new oe({vertexColors:!0,roughness:.75,metalness:.15,side:xe});m.userData.weather=.8,x(a,m)}x(r,Dd()),x(o,Ld());{let m=new oe({vertexColors:!0,roughness:.9});m.userData.weather=.3,x(c,m)}{let m=new oe({vertexColors:!0,roughness:.7,metalness:.1});m.userData.weather=.15,x(u,m)}return console.log("town:",p,"buildings"),g}function kl(){let s=new ie,t=fe("#b3aea4"),e=fe("#8f8a82",!1),n=St(14868698,{map:"asphalt_02",rough:.9}),i=fe("#8a857c"),r=new Map,o=(l,h,d,f,p,g,x)=>{let b=new _t(Math.abs(p-h),Math.abs(g-d),Math.abs(x-f),Math.max(1,Math.ceil(Math.abs(p-h)/3)),1,Math.max(1,Math.ceil(Math.abs(x-f)/3)));b.translate((h+p)/2,(d+g)/2,(f+x)/2);let m=b.attributes.position,S=b.attributes.normal,_=b.attributes.uv;for(let M=0;M<m.count;M++){let v=Math.abs(S.getY(M)),T=Math.abs(S.getX(M));_.setXY(M,(v>.5?m.getX(M):T>.5?m.getZ(M):m.getX(M))/3,(v>.5?m.getZ(M):m.getY(M))/3)}let y=r.get(l);y||(y=[],r.set(l,y)),y.push(b.toNonIndexed())},a=Yt.z0-14,c=Yt.z1+4;o(e,Yt.x0,le-1.6,a,Yt.x1,le-.25,c),o(n,Yt.x0+3.6,le-.3,a,Yt.x1-3.6,le-.1,c);for(let[l,h]of[[Yt.x0,Yt.x0+3.6],[Yt.x1-3.6,Yt.x1]])o(i,l,le-.3,a,h,le,c);for(let l of[Yt.x0+.15,Yt.x1-.15]){o(t,l-.22,le,a,l+.22,le+.35,c),o(t,l-.25,le+.95,a,l+.25,le+1.18,c);for(let h=a+.6;h<c;h+=1.25)o(t,l-.16,le+.35,h-.18,l+.16,le+.95,h+.18);for(let h=a+4;h<c;h+=18)o(t,l-.4,le,h-.45,l+.4,le+1.5,h+.45)}let u=St(3092787,{rough:.5,metal:.5});for(let l=a+4;l<c;l+=36)for(let h of[Yt.x0+.15,Yt.x1-.15]){let d=new ce(.09,.12,4.2,8);d.translate(h,le+1.5+2.1,l);let f=r.get(u);f||(f=[],r.set(u,f)),f.push(d.toNonIndexed());let p=new _t(.5,.5,.5);p.translate(h,le+5.9,l),f.push(p.toNonIndexed())}{let f=Jt+3.2,p=[],g=[],x=[],b=32;for(let _=0;_<=b;_++){let y=_/b,M=0-64/2+64*y,v=f+11*(1-Math.pow(2*y-1,2));for(let T of[Yt.x0+.6,Yt.x1-.6])p.push(T,v,M),x.push(T/3,M/3)}for(let _=0;_<b;_++){let y=_*2,M=y+1,v=y+2,T=y+3;g.push(y,v,M,M,v,T)}let m=new Ut;m.setAttribute("position",new at(p,3)),m.setAttribute("uv",new at(x,2)),m.setIndex(g),m.computeVertexNormals();let S=t.clone();S.side=xe,s.add(new Ot(m,S));for(let _ of[Yt.x0+.6,Yt.x1-.6])for(let y=0;y<b;y++){let M=(y+.5)/b,v=0-64/2+64*M,T=f+11*(1-Math.pow(2*M-1,2));o(t,_-.5,T-1.2,v-64/b/2-.05,_+.5,T+.3,v+64/b/2+.05),y%3===1&&T<le-3&&o(t,_-.45,T,v-.5,_+.45,le-1.6,v+.5)}for(let _ of[0-64/2,0+64/2])o(e,Yt.x0,Jt-1,_-3,Yt.x1,le-1.6,_+3)}for(let[l,h]of r)We(s,l,h,400);return s.traverse(l=>{l instanceof Ot&&(l.castShadow=!0,l.receiveShadow=!0)}),jr(-(Yt.z1+4),Yt.x0+.5,-(Yt.z0-14),Yt.x1+.1,le),s}var Yo={kept:0,dropped:0,trees:[]},Gl=new Map;function Od(s){let t=Gl.get(s);if(t)return t;let e={r:s>>16&255,g:s>>8&255,b:s&255};return t=re(128,128,(n,i,r)=>{let o=qt(77);n.clearRect(0,0,i,r);for(let a=0;a<16;a++){let c=14+o()*100,u=14+o()*100;for(let l=0;l<9;l++){let h=c+(o()-.5)*22,d=u+(o()-.5)*22,f=2.6+o()*2.2,p=.8+o()*.35;n.fillStyle=`rgb(${Math.min(255,e.r*p)|0},${Math.min(255,e.g*p)|0},${Math.min(255,e.b*p)|0})`;for(let g=0;g<5;g++){let x=g*1.2566+o()*.3;n.beginPath(),n.arc(h+Math.cos(x)*f*.7,d+Math.sin(x)*f*.7,f*.62,0,7),n.fill()}n.fillStyle="rgba(200,90,120,.55)",n.beginPath(),n.arc(h,d,f*.3,0,7),n.fill()}}},{rough:.9}),t.alphaTest=.5,t.side=xe,t.userData.organic=!0,t.userData.gain=1.35,t.map.generateMipmaps=!1,t.map.minFilter=un,Gl.set(s,t),t}function zd(){let s=re(256,128,(t,e,n)=>{let i=qt(31);t.clearRect(0,0,e,n);for(let r=0;r<900;r++){let o=i()*e,a=(i()+i()+i())/3,c=a*n,u=1.6+i()*1.6,l=.82+i()*.3;t.fillStyle=`rgb(${Math.min(255,206*l)|0},${Math.min(255,158*l)|0},${Math.min(255,172*l)|0})`,t.beginPath(),t.ellipse(o,c,u,u*.6,i()*3.14,0,7),t.fill()}},{rough:.85});return s.alphaTest=.5,s.side=xe,s.map.generateMipmaps=!1,s.map.minFilter=un,s}function kd(s,t,e){let n=qt(57),i=[],r=(o,a,c,u,l,h,d)=>{let f=new we(h,d);f.rotateX(-Math.PI/2),f.rotateY(-Math.atan2(l,u)),f.translate(o,a,c),f.userData.keepUV=!0;let p=f.attributes.normal;for(let g=0;g<p.count;g++)p.setXYZ(g,0,1,0);i.push(f)};for(let[o,a]of[[t.riverN,t.riverS],[t.riverS,t.riverN]]){let c=o.project(-40,-10).s,u=o.project(260,140).s;for(let l=Math.min(c,u);l<Math.max(c,u);l+=1.2+n()*1.8){if(Math.sin(l*.11+o.len)*.5+.5<.25)continue;let h=o.at(l),d=h.dz,f=-h.dx,p=a.project(h.x+d*3,h.z+f*3).dist<a.project(h.x-d*3,h.z-f*3).dist?1:-1,g=.6+n()*2.6,x=(n()-.5)*1.2,b=Math.cos(x),m=Math.sin(x);r(h.x+d*g*p,Jt+.02,h.z+f*g*p,h.dx*b-h.dz*m,h.dz*b+h.dx*m,.9+n()*1.8,.5+n()*.8)}}{let o=t.riverN,a=o.project(-40,-10).s,c=o.project(260,140).s;for(let u=0;u<70;u++){let l=Math.min(a,c)+n()*Math.abs(c-a),h=o.at(l),d=t.riverS.project(h.x,h.z).dist,f=h.dz,p=-h.dx,g=t.riverS.project(h.x+f*3,h.z+p*3).dist<d?1:-1,x=.15+n()*.7,b=h.x+f*d*x*g,m=h.z+p*d*x*g,S=3+Math.floor(n()*4);for(let _=0;_<S;_++){let y=n()*6.28;r(b+(n()-.5)*1.4,Jt+.02,m+(n()-.5)*1.4,Math.cos(y),Math.sin(y),.5+n()*.8,.35+n()*.4)}}}for(let[o,a]of[[t.sotobori,7.3],[t.sotobori,-7.3],[t.riverN,17.4]]){let c=o.offset(a,2);for(let u=0;u<c.len;u+=1.5){let l=c.at(u);if(l.x<-60||l.x>260||Math.abs(l.z)>200||n()<.3)continue;let h=o===t.sotobori&&t.sbY&&l.x>-15&&l.x<85?t.sbY(l.x,l.z):e.height(l.x,l.z);r(l.x,h+.09,l.z,l.dx,l.dz,1.6,.25+n()*.2)}}Bi(s,zd(),i)}function Vl(s,t,e=()=>!0){let n=qt(91),i=[],r=s.riverN.offset(19,2);for(let m=r.project(-60,-50).s;m<r.project(330,120).s;m+=13+n()*9){let S=r.at(m);i.push({x:S.x,z:S.z,h:7+n()*3,w:2.3+n()*1.1,tone:n()<.3?"autumn":"green"})}{let m=s.sotobori.offset(9.8,2);for(let S=m.project(-10,-40).s;S<m.len;S+=12+n()*6){let _=m.at(S);if(_.x>330)break;i.push({x:_.x,z:_.z,h:7+n()*3,w:2.3+n()*1.1,tone:n()<.3?"autumn":"green"})}}for(let m=-5;m<110;m+=3.2)for(let S=-45;S<30;S+=3.2){let _=m+(n()-.5)*2.4,y=S+(n()-.5)*2.4,M=s.maruB.project(_,y),v=s.maruA.project(_,y),T=s.sotobori.project(_,y);if(M.dist>40||T.dist>40)continue;let w=Math.min(Math.abs(v.lat),Math.abs(M.lat))>4.5&&M.lat>0==v.lat>0,A=s.riverN.project(_,y);if(!w||T.lat>-6.5||A.lat<1.5||t.height(_,y)<4.5)continue;let E=n()<.12;i.push({x:_,z:y,h:E?6+n()*4:1.4+n()*1.8,w:E?2.6+n()*1.5:1.4+n()*1.4,tone:n()<.2?"autumn":E?"green":"dark"})}let o=s.maruB.offset(7,2);for(let m=o.project(40,-14).s;m<o.project(75,25).s;m+=9+n()*8){let S=o.at(m);i.push({x:S.x,z:S.z,h:1.2+n()*1.5,w:1.5+n()*1.5,tone:n()<.25?"autumn":"dark"})}for(let[m,S]of[[-30,62],[-18,66],[40,70],[70,78],[100,92]])i.push({x:m,z:S,h:7+n()*4,w:3+n()*2,tone:"green"});for(let[m,S,_,y,M]of[[85,-6,10,3.6,"green"],[66,-12,8,3.6,"autumn"]]){let v=null,T=1e9;for(let w=-12;w<=12;w+=1.5)for(let A=-12;A<=12;A+=1.5){let E=Math.hypot(w,A);E<T&&e(m+w,S+A,1.5)&&(T=E,v=[m+w,S+A])}v&&i.push({x:v[0],z:v[1],h:_,w:y,tone:M})}let a=i.length;for(let m=i.length-1;m>=0;m--)e(i[m].x,i[m].z,1)||i.splice(m,1);if(Pn==="spring")for(let m of i){let S=Math.abs(Math.sin(m.x*12.9898+m.z*78.233)*43758.5453)%1;m.h>=5&&m.tone!=="autumn"&&S<.4&&!(Math.abs(m.x-85)<13&&Math.abs(m.z+6)<13)&&(m.tone="autumn")}i.push(...li);{let m=s.riverN,S=m.project(14,-28).s,_=m.project(72,0).s;for(let y=Math.min(S,_);y<Math.max(S,_);y+=2.5+n()*4){let M=m.at(y),v=M.dz,T=-M.dx,w=Math.min(s.maruA.project(M.x,M.z).dist,s.maruB.project(M.x,M.z).dist),A=Math.max(1.2,Math.min(13,w-2.2)),E=.15+n()*.7,R=n()<.25;i.push({x:M.x+v*A*E,z:M.z+T*A*E,y:4.64+(wt-.42-4.64)*E,h:R?1.6+n()*1.2:.6+n()*.7,w:R?1.6+n()*1.2:.8+n()*.8,tone:n()<.15?"autumn":n()<.6?"dark":"green"})}}Yo.kept=i.length,Yo.dropped=a-i.length,Yo.trees=i.map(m=>[m.x,m.z]);let c=[[],[],[],[]],u=[[],[],[],[]],l=[],h=new ce(.09,.16,1,6);h.translate(0,.5,0);let d=new we(1,1);d.userData.keepUV=!0;for(let m of i){let S=m.y!==void 0?m.y:m.x>-12&&m.x<82&&m.h<7?wt-.4+Math.max(0,t.height(m.x,m.z)-wt)*.5:t.height(m.x,m.z);l.push(Oi(h,m.x,S,m.z,1.6,m.h*.55,1.6));let _=Pn==="spring",y=m.tone==="autumn"&&(!_||m.h>=5)?u:c;if(m.h>=5){let v=m.w,T=m.h*.62,w=S+m.h-T*.55,A=m.x,E=m.z,R=_?m.tone==="autumn"?1.05:.8:m.tone==="autumn"?.6:1,P=Math.round(v*v*T*5.5*R),C=new L(.45,.75,.48).normalize();for(let N=0;N<P;N++){let I=n()*6.283,D=1-n()*1.75,F=Math.sqrt(Math.max(0,1-D*D)),V=.86+.14*Math.sin(I*3+m.x)*Math.cos(D*4+m.z),q=Math.pow(n(),.35),$=(.55+.45*q)*V,nt=Math.cos(I)*F*$,U=D*$,z=Math.sin(I)*F*$,bt=A+nt*v,Rt=w+U*T*.55,It=E+z*v,Ct=new L(nt,U*1.3+.15,z).normalize(),zt=Ct.dot(C),Lt=q<.55?0:zt<-.1?1:zt<.45?2:3,$t=.55+n()*.45;for(let Zt of[0,1.5708]){let Qt=Oi(d,bt,Rt,It,$t,$t,$t,n()*6.283+Zt,(n()-.5)*1.4,(n()-.5)*1.4),k=Qt.attributes.normal;for(let tt=0;tt<k.count;tt++)k.setXYZ(tt,Ct.x,Ct.y,Ct.z);y[Lt].push(Qt)}}for(let N=0;N<6;N++){let I=n()*6.283,D=v*(.4+n()*.35),F=T*(.2+n()*.3),V=Math.hypot(D,F),q=new ce(.05,.11,V,5);q.translate(0,V/2,0),l.push(Oi(q,m.x,S+m.h*.42,m.z,1,1,1,-I,-Math.atan2(D,F)))}continue}let M=3+Math.floor(n()*3);for(let v=0;v<M;v++){let T=n()*6.283,w=m.w*(.2+n()*.4),A=m.x+Math.cos(T)*w,E=m.z+Math.sin(T)*w,R=S+m.h*(.3+n()*.4),P=m.w*(.4+n()*.3),C=m.h*(.4+n()*.3);_l(y,n,A,R-C*.3,E,P,C,P*(.7+n()*.5))}}let f=new ie,p=Pn==="spring",g=p?[3031584,4743722,6718522,8823372]:[2372380,3821354,5203510,6781002],x=[4863526,7228464,9070136,8024134],b=[11832988,14070976,15519704,16180458];return c.forEach((m,S)=>Bi(f,Do(g[S]),m)),u.forEach((m,S)=>Bi(f,p?Od(b[S]):Do(x[S]),m)),Bi(f,new oe({color:3879208,roughness:.9}),l),p&&kd(f,s,t),f.traverse(m=>{m instanceof Ot&&(m.castShadow=!0,m.receiveShadow=!0)}),f}var os={trunk:15,primary:14,secondary:12,tertiary:9,unclassified:6,residential:5.5,living_street:4.5,service:3.5,pedestrian:5};function Hl(s,t,e,n){let i=new ie,r=St(15658214,{map:"asphalt_02",rough:.92}),o=St(12434098,{rough:.8}),a=St(14211282,{rough:.5,metal:.3}),c=[],u=[],l=[],h=[],d=[];for(let f of s.roads){let p=os[f.k];if(!p||f.bridge)continue;let g=(f.id===254325088?t.sotobori.pts:f.g).filter(y=>Math.hypot(y[0],y[1])<700);if(g.length<2)continue;let x=new Fe(g);if(x.len<4)continue;let b=f.id===254325088,m=y=>{let M=x.at(y),v=e.height(M.x,M.z);return(b&&M.x>-15&&M.x<85?t.sbY(M.x,M.z):v)+.06},S=-1,_=y=>{if(S>=0&&y-S>2){if(c.push(Ft(x,[[p/2,0],[-p/2,0]],m,{s0:S,s1:y,step:3,tile:6})),p>=9)for(let M of[p/2-.4,-(p/2-.4)])u.push(Ft(x,[[M+.08,.01],[M-.08,.01]],m,{s0:S,s1:y,step:3}));if(p>=8)for(let M=S+2;M+5<y;M+=10)u.push(Ft(x,[[.07,.012],[-.07,.012]],m,{s0:M,s1:M+5,step:2.5}));if(p>=6)for(let M of[1,-1]){let v=M*p/2,T=M>0?[[v+.22,-.05],[v+.22,.15],[v,.15],[v,-.05]]:[[v,-.05],[v,.15],[v-.22,.15],[v-.22,-.05]];h.push(Ft(x,T,m,{s0:S,s1:y,step:3}))}for(let M=S+7;M<y;M+=23+M*7.3%11){let v=x.at(M),T=(M*3.1%1-.5)*p*.5,w=new ce(.32,.32,.02,14);w.translate(v.x+v.dz*T,m(M)+.012,v.z-v.dx*T),d.push(w.toNonIndexed())}if(p>=6){for(let[M,v]of[[S,1],[y,-1]])if(!(y-S<30))for(let T=-p/2+.6;T<p/2-.5;T+=.9)u.push(Ft(x,[[T+.225,.013],[T-.225,.013]],m,{s0:M+v*3.5-1.5,s1:M+v*3.5+1.5,step:1.5}))}}S=-1};for(let y=0;y<=x.len;y+=2){let M=x.at(y);n(M.x,M.z)?_(y):S<0&&(S=y)}_(x.len);for(let y=0;y<=x.len;y+=2){let M=x.at(y);if(Math.hypot(M.x,M.z)>300||n(M.x,M.z))continue;let v=Math.min(p,8)/2,T=f.id===254325088&&M.x>-15&&M.x<85?t.sbY(M.x,M.z):e.height(M.x,M.z);jr(-M.z-v,M.x-v,-M.z+v,M.x+v,T)}}{let f=t.riverN.offset(13.5,2),p=f.project(-60,-40).s,g=f.project(-8,-40).s,x=b=>{let m=f.at(b);return e.height(m.x,m.z)};for(let b of[.75,.4])l.push(Ft(f,[[.04,b-.05],[.04,b+.05],[-.04,b+.05],[-.04,b-.05]],x,{s0:p,s1:g,step:2,closed:!0}));for(let b of Be(f,2,p,g)){let m=new _t(.08,.85,.08);m.translate(b.x,x(b.s)+.42,b.z),l.push(m.toNonIndexed())}}return We(i,r,c,300),We(i,o,u,300),We(i,a,l,300),We(i,St(10262672,{rough:.8}),h,300),We(i,St(3815734,{rough:.6,metal:.4}),d,300),i.traverse(f=>{f instanceof Ot&&(f.receiveShadow=!0,f.castShadow=!1)}),i}var Wl={jr:[[1.36,.98],[1.42,1.1],[1.468,1.45],[1.475,1.9],[1.466,2.5],[1.44,3],[1.39,3.22],[1.28,3.4],[1.08,3.53],[.7,3.62],[.3,3.66],[0,3.67]],maru:[[1.34,.98],[1.38,1.08],[1.395,1.5],[1.398,2.4],[1.385,2.95],[1.34,3.18],[1.22,3.34],[1,3.44],[.6,3.5],[.25,3.53],[0,3.535]]},Xl={jr:3.22,maru:3.18},$o={jr:1.475,maru:1.398},ql=s=>s==="maru"?Wl.maru:Wl.jr,Gi=s=>s==="maru"?"maru":"jr";function Yl(s){let t=0;for(let e=1;e<s.length;e++)t+=Math.hypot(s[e][0]-s[e-1][0],s[e][1]-s[e-1][1]);return t}function Gd(s){let t=[s[0]];for(let e=1;e<s.length;e++){let[n,i]=s[e-1],[r,o]=s[e],a=Math.max(1,Math.ceil(Math.hypot(r-n,o-i)/.16));for(let c=1;c<=a;c++)t.push([n+(r-n)*c/a,i+(o-i)*c/a])}return t}var $l={chuo:"#ec6a1c",sobu:"#f5c81a"},Zl=s=>s==="maru"?18:20,Vd=(s,t)=>s==="maru"?t?[-5.9,-.3,4.95]:[-5.9,0,5.9]:[-7,-2.35,2.35,7];function Hd(s,t,e){let n=Math.min(1,Math.abs(t)/$o[Gi(s)]);if(s==="maru"){let a=.85*(1-Math.sqrt(Math.max(0,1-n*n))),c=Math.max(0,(e-2.9)/.64),u=.42*(1-Math.sqrt(Math.max(0,1-c*c)));return .62-a-u-Math.max(0,e-1.4)*.07-Math.max(0,1.15-e)*.35}let i=.3*(1-Math.sqrt(Math.max(0,1-Math.pow(n,6))))+.06*n*n,r=Math.max(0,(e-3.2)/.47),o=.28*(1-Math.sqrt(Math.max(0,1-r*r)));return .32-i-o-Math.max(0,e-2)*.12-Math.max(0,1.2-e)*.2}function as(s,t,e,n,i,r,o,a,c="#0e1113"){n<t&&([t,n]=[n,t]),s.fillStyle=c,s.beginPath(),s.roundRect(t-4*o,e-4*o,n-t+8*o,i-e+8*o,r+3*o),s.fill(),s.save(),s.beginPath(),s.roundRect(t,e,n-t,i-e,r),s.clip();let u=s.createLinearGradient(0,e,0,i);u.addColorStop(0,"#3c464a"),u.addColorStop(.5,"#283034"),u.addColorStop(1,"#1a2124"),s.fillStyle=u,s.fillRect(t,e,n-t,i-e),s.fillStyle="rgba(150,170,175,.32)",s.fillRect(t,e+(i-e)*.2,n-t,(i-e)*.42),s.fillStyle="rgba(255,250,235,.6)",s.fillRect(t,e+2*o,n-t,3.5*o);for(let h=t+7*o;h<n-4*o;h+=13*o)s.fillStyle="rgba(20,22,24,.7)",s.fillRect(h,e+7*o,1.4*o,9*o),s.beginPath(),s.arc(h+.7*o,e+19*o,2.6*o,0,7),s.strokeStyle="rgba(30,30,30,.7)",s.lineWidth=1.1*o,s.stroke();s.fillStyle=a,s.fillRect(t,i-(i-e)*.2,n-t,(i-e)*.2);let l=s.createLinearGradient(t,e,n,i);l.addColorStop(0,"rgba(225,235,242,.34)"),l.addColorStop(.45,"rgba(225,235,242,.08)"),l.addColorStop(.6,"rgba(225,235,242,.16)"),l.addColorStop(1,"rgba(225,235,242,0)"),s.fillStyle=l,s.fillRect(t,e,n-t,i-e),s.restore()}function Wd(s,t){let e=ql(s),n=Yl(e),i=Zl(s),r=s==="maru",o=re(4096,1024,(a,c,u)=>{let l=c/2048,h=qt(s.length*13+(t?5:0)),d=v=>{let T=0;for(let w=1;w<e.length;w++){let[A,E]=e[w-1],[R,P]=e[w],C=Math.hypot(R-A,P-E);if(v<=P){T+=C*Math.max(0,Math.min(1,(v-E)/(P-E)));break}T+=C}return u-T/n*u},f=v=>(v/i+.5)*c,p=Xl[Gi(s)],g=Vd(s,t),x=r?.64:.67,b=r?"rgba(150,40,50,.8)":s==="chuo"?"rgba(170,60,40,.75)":"rgba(60,90,140,.75)";if(r){let v=a.createLinearGradient(0,d(3.15),0,d(1));v.addColorStop(0,"#d72d24"),v.addColorStop(.55,"#c9261e"),v.addColorStop(1,"#b0201a"),a.fillStyle=v,a.fillRect(0,0,c,u),a.fillStyle="#5a5754",a.fillRect(0,0,c,d(p));for(let T=0;T<300;T++)a.fillStyle=`rgba(60,60,58,${.03+h()*.05})`,a.fillRect(h()*c,h()*d(p),20+h()*200,2+h()*6)}else{let v=a.createLinearGradient(0,d(3.2),0,d(1));v.addColorStop(0,"#d9dcde"),v.addColorStop(.3,"#c6cacd"),v.addColorStop(.48,"#d6d9db"),v.addColorStop(.62,"#bfc3c6"),v.addColorStop(1,"#a9adb0"),a.fillStyle=v,a.fillRect(0,0,c,u);for(let T=0;T<5e3;T++)a.fillStyle=`rgba(${h()<.5?"255,255,255":"70,72,74"},${.025+h()*.045})`,a.fillRect(h()*c,h()*u,40+h()*300,l*.8);for(let T=-i/2+1.6;T<i/2;T+=2.4)a.fillStyle="rgba(60,62,64,.10)",a.fillRect(f(T),d(3.15),1.2*l,d(1.05)-d(3.15));a.fillStyle="#8e9295",a.fillRect(0,0,c,d(p));for(let T=0;T<300;T++)a.fillStyle=`rgba(50,50,48,${.03+h()*.05})`,a.fillRect(h()*c,h()*d(p),20+h()*200,2+h()*6)}a.fillStyle="rgba(30,30,30,.4)",a.fillRect(0,d(p),c,2.5*l);let m=r?2.88:2.86,S=r?1.96:1.92,_=[-i/2+(r?1.75:.7),i/2-(t?r?2.35:2.6:r?1.75:.7)],y=[_[0],...g.flatMap(v=>[v-x-.32,v+x+.32]),_[1]];for(let v=0;v<y.length;v+=2){let T=y[v]+.2,w=y[v+1]-.2;if(w-T<.45)continue;let A=Math.max(1,Math.round((w-T)/1.75));for(let E=0;E<A;E++){let R=T+(w-T)*E/A+(E?.07:0),P=T+(w-T)*(E+1)/A-(E<A-1?.07:0);as(a,f(R),d(m),f(P),d(S),(r?9:5)*l,l,b)}}for(let v of g){let T=f(v-x),w=f(v+x),A=d(r?3:3.08),E=d(1);if(a.fillStyle=r?"#c4241d":"#bcc0c3",a.fillRect(T,A,w-T,E-A),!r){let R=a.createLinearGradient(T,0,w,0);R.addColorStop(0,"rgba(255,255,255,.08)"),R.addColorStop(.5,"rgba(0,0,0,.06)"),R.addColorStop(1,"rgba(255,255,255,.08)"),a.fillStyle=R,a.fillRect(T,A,w-T,E-A)}a.strokeStyle="rgba(20,20,20,.8)",a.lineWidth=2.4*l,a.strokeRect(T,A,w-T,E-A),a.lineWidth=2*l,a.beginPath(),a.moveTo((T+w)/2,A),a.lineTo((T+w)/2,E),a.stroke();for(let R of[-1,1])as(a,f(v+R*x*.5-.15),d(r?2.92:2.88),f(v+R*x*.5+.15),d(r?1.6:1.7),5*l,l,b)}if(r){let v=d(3.115),T=d(3.025);a.fillStyle="#f4f2ec",a.fillRect(0,v,c,T-v),a.strokeStyle="#c9261e",a.lineWidth=1.5*l,a.beginPath();for(let w=0;w<=c;w+=2){let A=(v+T)/2+Math.sin(w/c*i/.5*Math.PI*2)*(T-v)*.26;w?a.lineTo(w,A):a.moveTo(w,A)}a.stroke();for(let w of[-i/2+.95,...t?[]:[i/2-.95]]){let A=f(w),E=d(2.42),R=(d(2.18)-d(2.66))/2;a.fillStyle="#e8e6e0",a.beginPath(),a.arc(A,E,R+7*l,0,7),a.fill(),a.fillStyle="#0f1214",a.beginPath(),a.arc(A,E,R+3*l,0,7),a.fill();let P=a.createLinearGradient(A-R,E-R,A+R,E+R);P.addColorStop(0,"#5c6a70"),P.addColorStop(.5,"#283236"),P.addColorStop(1,"#1a2023"),a.fillStyle=P,a.beginPath(),a.arc(A,E,R,0,7),a.fill()}if(t){let w=i/2-1.15;a.fillStyle="#0e1012",a.beginPath(),a.roundRect(f(w),d(3.28),c-f(w)+60*l,d(1.34)-d(3.28),[80*l,0,0,80*l]),a.fill();let A=a.createLinearGradient(0,d(3),0,d(2));A.addColorStop(0,"#55636b"),A.addColorStop(.5,"#232d33"),A.addColorStop(1,"#151b1f"),a.fillStyle=A,a.beginPath(),a.roundRect(f(w+.28),d(2.98),c-f(w+.28)+40*l,d(2.02)-d(2.98),[50*l,0,0,50*l]),a.fill();let E=i/2-1.5,R=f(E-.27),P=f(E+.27);a.strokeStyle="rgba(20,20,20,.8)",a.lineWidth=2.4*l,a.beginPath(),a.roundRect(R,d(3),P-R,d(1.05)-d(3),8*l),a.stroke(),as(a,f(E-.19),d(2.88),f(E+.19),d(2.1),8*l,l,b),a.fillStyle="#cfd1d2",a.fillRect(P+6*l,d(2.2),4*l,d(1.4)-d(2.2)),a.fillStyle="#f4f2ec",a.beginPath(),a.moveTo(f(i/2-3.15),d(3.11)),a.lineTo(f(i/2-2.8),d(3.11)),a.bezierCurveTo(f(i/2-2.6),d(2.4),f(i/2-2.1),d(1.6),f(i/2-1.95),d(.98)),a.lineTo(f(i/2-2.75),d(.98)),a.bezierCurveTo(f(i/2-2.85),d(1.6),f(i/2-3.05),d(2.4),f(i/2-3.15),d(3.11)),a.fill(),a.strokeStyle="#f4f2ec",a.lineWidth=5*l,a.beginPath(),a.moveTo(f(i/2-3.4),d(3.07)),a.bezierCurveTo(f(i/2-3.32),d(2.4),f(i/2-3.1),d(1.6),f(i/2-3),d(.98)),a.stroke()}}else{let v=$l[s];if(a.fillStyle=v,a.fillRect(0,d(1.86),c,d(1.64)-d(1.86)),a.fillStyle="rgba(255,255,255,.18)",a.fillRect(0,d(1.86),c,2*l),a.fillStyle=v,a.fillRect(0,d(3.08),c,d(2.99)-d(3.08)),a.fillStyle="#141617",a.fillRect(f(g[1]+1.2),d(3.04),70*l,d(2.9)-d(3.04)),a.fillStyle="rgba(255,170,60,.85)",a.fillRect(f(g[1]+1.2)+8*l,d(3),50*l,4*l),t){let T=i/2-.75;a.fillStyle="#0e1012",a.fillRect(f(T),d(3.12),c,d(1.95)-d(3.12));let w=i/2-1.6,A=f(w-.3),E=f(w+.3);a.strokeStyle="rgba(20,20,20,.75)",a.lineWidth=2.4*l,a.strokeRect(A,d(3.05),E-A,d(1.05)-d(3.05)),as(a,f(w-.22),d(2.86),f(w+.22),d(2.1),5*l,l,b)}}a.fillStyle="rgba(25,25,25,.45)",a.fillRect(0,d(1.02),c,3*l);let M=a.createLinearGradient(0,d(1.45),0,d(.98));M.addColorStop(0,"rgba(70,58,48,0)"),M.addColorStop(1,"rgba(70,58,48,.32)"),a.fillStyle=M,a.fillRect(0,d(1.45),c,d(.98)-d(1.45)),ae(a,c,u,{streaks:.35,stains:.25,rust:.05,seed:71+s.length})},{rough:r?.3:.2,metal:r?.08:.5,clean:!0});return o.map.userData.maxTex=4096,o.map.anisotropy=8,o}function Xd(s){return re(1024,1024,(t,e,n)=>{let i=e/512,r=$o[Gi(s)],o=c=>(c/(2*r)+.5)*e,a=c=>n-(c-.95)/2.75*n;if(s==="maru"){let c=t.createLinearGradient(0,a(3.5),0,a(1));c.addColorStop(0,"#d42c23"),c.addColorStop(1,"#b3211b"),t.fillStyle=c,t.fillRect(0,0,e,n),t.fillStyle="#5a5754",t.fillRect(0,0,e,a(3.5)),t.fillStyle="#0e1012",t.beginPath(),t.roundRect(o(-1.36),a(3.4),o(1.36)-o(-1.36),a(1.3)-a(3.4),[170*i,170*i,110*i,110*i]),t.fill();let u=t.createLinearGradient(0,a(3),0,a(2));u.addColorStop(0,"#62717a"),u.addColorStop(.35,"#2c3840"),u.addColorStop(1,"#141a1e"),t.fillStyle=u,t.beginPath(),t.roundRect(o(-1.14),a(3),o(1.14)-o(-1.14),a(2.02)-a(3),[110*i,110*i,40*i,40*i]),t.fill(),t.fillStyle="rgba(0,0,0,.6)",t.fillRect(o(-.42),a(3),5*i,a(2.02)-a(3)),t.fillStyle="rgba(230,238,245,.18)",t.beginPath(),t.ellipse(o(-.4),a(2.8),110*i,34*i,-.15,0,7),t.fill(),t.fillStyle="#050607",t.fillRect(o(-.75),a(3.24),o(.75)-o(-.75),a(3.05)-a(3.24)),t.fillStyle="#ffb43a",t.font=`700 ${20*i}px ${$r}`,t.textAlign="center",t.fillText("\u6C60\u888B",o(.25),a(3.09)),t.fillStyle="#ff8a2a",t.font=`700 ${14*i}px ${$r}`,t.fillText("A",o(-.55),a(3.09));for(let h of[-1,1]){t.fillStyle="#24272a",t.beginPath(),t.roundRect(o(h*.98)-34*i,a(1.58)-13*i,68*i,26*i,12*i),t.fill();for(let d of[-1,1])t.fillStyle="#fffbe8",t.beginPath(),t.arc(o(h*.98)+d*12*i,a(1.58),7.5*i,0,7),t.fill();t.fillStyle="#5a1210",t.beginPath(),t.arc(o(h*.72),a(1.58),6*i,0,7),t.fill()}t.fillStyle="#e9e7e2",t.fillRect(o(-.18),a(1.25),o(.18)-o(-.18),4*i);let l=t.createLinearGradient(0,a(1.3),0,a(.95));l.addColorStop(0,"rgba(60,45,35,0)"),l.addColorStop(1,"rgba(40,30,25,.45)"),t.fillStyle=l,t.fillRect(0,a(1.3),e,a(.95)-a(1.3))}else{t.fillStyle="#cfd2d4",t.fillRect(0,0,e,n),t.fillStyle="#8e9295",t.fillRect(0,0,e,a(3.5)),t.fillStyle="#101315",t.beginPath(),t.roundRect(o(-1.42),a(3.42),o(1.42)-o(-1.42),a(1.95)-a(3.42),30*i),t.fill();let c=t.createLinearGradient(0,a(3.2),0,a(2.1));c.addColorStop(0,"#5a6870"),c.addColorStop(.45,"#25303a"),c.addColorStop(1,"#141a1d"),t.fillStyle=c,t.fillRect(o(-1.3),a(3.12),o(1.3)-o(-1.3),a(2.05)-a(3.12)),t.fillStyle="#0a0b0c",t.fillRect(o(-.36),a(3.12),o(.36)-o(-.36),a(2.05)-a(3.12)),t.fillStyle="rgba(60,72,80,.8)",t.fillRect(o(-.3),a(3),o(.3)-o(-.3),a(2.3)-a(3)),t.fillStyle="#050607",t.fillRect(o(-.78),a(3.37),o(.78)-o(-.78),a(3.17)-a(3.37)),t.fillStyle=s==="chuo"?"#ff8a2a":"#ffd23a",t.font=`700 ${20*i}px ${$r}`,t.textAlign="center",t.fillText(s==="chuo"?"\u5FEB\u901F":"\u5404\u99C5\u505C\u8ECA",o(0),a(3.21)),t.fillStyle=$l[s],t.fillRect(0,a(1.95),e,a(1.62)-a(1.95));for(let l of[-1,1])t.fillStyle="#1d1f21",t.beginPath(),t.roundRect(o(l*1.02)-34*i,a(1.47)-13*i,68*i,26*i,6*i),t.fill(),t.fillStyle="#fff6dc",t.fillRect(o(l*1.02)-26*i,a(1.47)-7*i,28*i,14*i),t.fillStyle="#6a1512",t.fillRect(o(l*1.02)+8*i,a(1.47)-6*i,16*i,12*i);let u=t.createLinearGradient(0,a(1.4),0,a(.95));u.addColorStop(0,"rgba(60,50,40,0)"),u.addColorStop(1,"rgba(50,42,35,.4)"),t.fillStyle=u,t.fillRect(0,a(1.4),e,a(.95)-a(1.4))}ae(t,e,n,{streaks:.3,stains:.2,seed:81})},{rough:s==="maru"?.3:.32,metal:s==="maru"?.08:.3,clean:!0})}function Kl(s,t){let e=ql(s),n=Gd(e),i=Yl(e),r=Zl(s),o=r-.5,a=o/2,c=s==="maru",u=Xl[Gi(s)],l=$o[Gi(s)],h=new ie,d=new Map,f=(v,T)=>{T.attributes.uv||T.setAttribute("uv",new at(new Float32Array(T.attributes.position.count*2),2));let w=d.get(v);w||(w=[],d.set(v,w)),w.push(T.index?T.toNonIndexed():T)},p=(v,T,w,A,E,R,P,C=0)=>{let N=new _t(E,R,P);C&&N.rotateX(C),N.translate(T,w,A),f(v,N)},g=(v,T,w,A,E,R,P,C)=>{let N=new Le,I=E/2-C,D=P/2-C;N.moveTo(-I,-P/2),N.lineTo(I,-P/2),N.absarc(I,-D,C,-Math.PI/2,0,!1),N.lineTo(E/2,D),N.absarc(I,D,C,0,Math.PI/2,!1),N.lineTo(-I,P/2),N.absarc(-I,D,C,Math.PI/2,Math.PI,!1),N.lineTo(-E/2,-D),N.absarc(-I,-D,C,Math.PI,Math.PI*1.5,!1);let F=new Ve(N,{depth:R,bevelEnabled:!0,bevelSize:Math.min(.04,R*.3),bevelThickness:Math.min(.04,R*.3),bevelSegments:2,curveSegments:4});F.rotateX(-Math.PI/2),F.translate(T,w-R/2,A),f(v,F)},x=(v,T,w,A,E,R,P,C=12)=>{let N=new ce(E,E,R,C);P==="x"?N.rotateZ(Math.PI/2):P==="z"&&N.rotateX(Math.PI/2),N.translate(T,w,A),f(v,N)},b=(v,T,w,A,E)=>{let R=[],P=[],C=[];for(let $=0;$<T;$++)for(let nt=0;nt<v;nt++){let U=w(nt,$);R.push(U[0],U[1],U[2]),P.push(U[3],U[4])}for(let $=0;$+1<T;$++)for(let nt=0;nt+1<v;nt++){let U=$*v+nt,z=U+1,bt=U+v,Rt=bt+1;C.push(U,z,Rt,U,Rt,bt)}let N=new Ut;N.setAttribute("position",new at(R,3)),N.setAttribute("uv",new at(P,2)),N.setIndex(C),N.computeVertexNormals();let I=0,D=N.attributes.normal,F=N.attributes.position,V=new L,q=new L;for(let $=0;$<D.count;$++)V.fromBufferAttribute(F,$),q.fromBufferAttribute(D,$),I+=Math.sign(E(V,q));if(I<0){for(let $=0;$<C.length;$+=3){let nt=C[$+1];C[$+1]=C[$+2],C[$+2]=nt}N.setIndex(C),N.computeVertexNormals()}f(A,N)},m=Wd(s,t),S=St(c?5920596:9080465,{rough:.6,metal:c?.15:.35}),_=(v,T,w)=>w>0&&t?a+Hd(s,v,T):w*a;{let v=[0];for(let A=1;A<n.length;A++)v.push(v[A-1]+Math.hypot(n[A][0]-n[A-1][0],n[A][1]-n[A-1][1]));let T=n.findIndex(A=>A[1]>=u-.01),w=4;for(let A of[1,-1])for(let[E,R,P]of[[0,T,m],[T,n.length-1,S]])b(w+1,R-E+1,(C,N)=>{let I=n[E+N],D=C/w,F=D<=0?_(I[0],I[1],-1):D>=1?_(I[0],I[1],1):-a+o*D;return[A*I[0],I[1],F,F/r+.5,v[E+N]/i]},P,(C,N)=>N.x*C.x+N.y*(C.y-2))}let y=St(c?12067613:11843771,{rough:.45,metal:c?.1:.5}),M=Xd(s);for(let v of[-1,1])if(t&&v>0){b(23,n.length,(E,R)=>{let[P,C]=n[R],N=P*(-1+2*E/22);return[N,C,_(N,C,1),N/(2*l)+.5,(C-.95)/2.75]},M,(E,R)=>R.z);let A=St(2763822,{rough:.6,metal:.4});c?(b(23,2,(E,R)=>{let P=n[0][0]*.92*(-1+2*E/22);return[P,R?1:.42,_(P,1,1)-.06-(1-R)*.05,0,0]},A,(E,R)=>R.z),p(St(3815478,{rough:.5,metal:.6}),0,.78,a+.55,.28,.2,.5)):(p(A,0,.6,a+.12,2.4,.5,.1,.3),p(St(3815478,{rough:.5,metal:.6}),0,.82,a+.35,.3,.22,.55));for(let E of[-1,1])p(St(1118481),E*.55,2.12,_(E*.55,2.12,1)+.02,.03,.5,.02)}else{let w=[...e.map(([N,I])=>[-N,I]),...[...e].reverse().map(([N,I])=>[N,I])];w.push(w[0]);let A=[],E=[],R=0,P=2.2;for(let N=0;N+1<w.length;N++){let I=w[N],D=w[N+1],F=[I,D,[R,P]],V=v>0?[0,1,2]:[0,2,1];for(let q of V){let $=F[q];A.push($[0],$[1],v*a),E.push(0,0)}}for(let N=0;N<A.length;N+=9){let I=A[N+3]-A[N],D=A[N+4]-A[N+1],F=A[N+6]-A[N],V=A[N+7]-A[N+1];if((I*V-D*F)*v<0)for(let q=0;q<3;q++){let $=A[N+3+q];A[N+3+q]=A[N+6+q],A[N+6+q]=$}}let C=new Ut;C.setAttribute("position",new at(A,3)),C.setAttribute("uv",new at(E,2)),C.computeVertexNormals(),f(y,C),p(St(1842462,{rough:.9}),0,2,v*(a+.12),1.05,2.05,.24);for(let N=0;N<4;N++)p(St(2895150,{rough:.8}),0,2,v*(a+.03+N*.055),1.09,2.09,.015)}{let v=e[e.length-1][1];if(c){let T=St(8224897,{rough:.6,metal:.2}),w=St(6975089,{rough:.6,metal:.3});for(let A of[-4.4,4.4]){g(T,0,v+.08,A,1.9,.16,3.3,.35);for(let E=-5;E<=5;E++)p(w,0,v+.165,A+E*.26,1.4,.01,.07)}}else{let T=St(12172736,{rough:.45,metal:.55}),w=St(4869713,{rough:.6,metal:.4});for(let A of[-4.6,4.6]){g(T,0,v+.14,A,1.9,.28,2.6,.2);for(let E of[-1,1])x(w,E*.45,v+.29,A,.32,.03,"y",16)}}for(let T of[-1,1])p(St(7238261,{rough:.5,metal:.6}),T*(e[5][0]-.02),u,0,.05,.05,o);if(!c&&!t){let T=St(3948353,{rough:.5,metal:.6}),w=St(14078664,{rough:.4}),A=1.2;for(let P of[-1,1])x(w,P*.5,v+.12,A,.08,.22,"y",8);p(T,0,v+.26,A,1.2,.06,.6);let E=(P,C,N,I,D,F,V)=>{let q=new L(P,C,N),$=new L(I,D,F),nt=q.distanceTo($),U=new ce(V,V,nt,6);U.applyQuaternion(new me().setFromUnitVectors(new L(0,1,0),$.clone().sub(q).normalize())),U.translate((P+I)/2,(C+D)/2,(N+F)/2),f(T,U)},R=4.95;E(0,v+.3,A-.3,0,v+.85,A+.9,.05),E(0,v+.85,A+.9,0,R-.05,A-.2,.035),p(T,0,R,A-.2,1.8,.05,.1),p(T,0,R-.06,A-.2,1.4,.04,.3)}}{let v=St(1513498,{rough:.85}),T=St(5001041,{rough:.6,metal:.4}),w=St(2763564,{rough:.7,metal:.3});p(v,0,.94,0,2.5,.1,o-6.4);let A=qt(s.length*3+(t?1:0));for(let E=-a+4.6;E<a-4.6;){let R=.8+A()*1.8,P=(A()<.5?-1:1)*(.55+A()*.35);p(A()<.5?T:w,P,.68,E+R/2,.7+A()*.4,.45+A()*.15,R),E+=R+.2+A()*.6}c&&p(St(3948096,{rough:.6,metal:.3}),0,.9,0,e[0][0]*2-.04,.16,o-5.6)}{let v=St(2960169,{rough:.6,metal:.5}),T=St(3814448,{rough:.4,metal:.7}),w=St(10131606,{rough:.25,metal:.9}),A=St(4867908,{rough:.5,metal:.5}),E=c?.7175:.5335;for(let R of[-a+2.6,a-2.6]){for(let P of[-1,1]){p(v,P*(E+.3),.62,R,.14,.22,2.5);for(let C of[-1.05,1.05])p(v,P*(E+.3),.46,R+C,.2,.24,.36),x(A,P*(E+.3),.66,R+C,.09,.22,"y",8),x(T,P*(E+.02),.43,R+C,.43,.1,"x",18),x(w,P*E,.43,R+C,.43,.04,"x",18);c&&(p(v,P*1.25,.45,R,.5,.08,.35),p(St(5920336,{rough:.5,metal:.6}),P*1.45,.22,R,.3,.05,.4))}for(let P of[-1.05,1.05])x(v,0,.43,R+P,.08,2*E,"x",8);p(v,0,.78,R,2,.16,.5)}}for(let[v,T]of d){let w=Mn(T.map(A=>{let E=A.clone();for(let R of Object.keys(E.attributes))R!=="position"&&R!=="normal"&&R!=="uv"&&E.deleteAttribute(R);return E}),!1);w&&h.add(new Ot(w,v))}return h.traverse(v=>{v instanceof Ot&&(v.castShadow=!0,v.receiveShadow=!0)}),{name:s+(t?"_cab":""),kind:s,cab:t,len:r,group:h}}function ls(s,t,e,n,i,r,o){let a=n*n/(2*i),c=n/i;return u=>{let l=u-r;if(l<-c){let g=t-a+(l+c)*n;return g<s?null:g}if(l<0){let g=l+c;return t-a+n*g-.5*i*g*g}if(l<o)return t;let h=l-o,d=22,f=d/i,p=h<f?t+.5*i*h*h:t+.5*i*f*f+d*(h-f);return p>e?null:p}}function Jl(s){let e=(y,M)=>{let v=0,T=y.len;for(let w=0;w<40;w++){let A=(v+T)/2;y.at(A).x<M?v=A:T=A}return(v+T)/2},n=(y,M)=>{let v=0,T=y.len;for(let w=0;w<40;w++){let A=(v+T)/2;y.at(A).x>M?v=A:T=A}return(v+T)/2},i=s.maruA.reversed(),r=s.maruB,o=n(i,oi),a=n(i,ai),c=e(r,oi),u=e(r,ai),l=e(r,51)+108+5*.5,h=y=>{let M=l+11*y;return M<c-30||M>u+150?null:M},d=y=>{let M=y-78,v=a-20+(M>0?8*M+.12*M*M:8*M);return v<a-150||v>o+150?null:v},f=s.chuoN,p=s.chuoS.reversed(),g=s.sobuA,x=s.sobuB.reversed(),b=y=>M=>_e(y.at(M).x),m=y=>M=>si(y.at(M).x),S=[{kind:"maru",path:i,y:()=>wt,cars:6,len:18,gap:.5,visible:y=>y>a-16&&y<o+16,head:d},{kind:"maru",path:r,y:()=>wt,cars:6,len:18,gap:.5,visible:y=>y>c-16&&y<u+16,head:h},{kind:"chuo",path:f,y:b(f),cars:10,len:20,gap:.5,head:ls(e(f,-420),e(f,64),e(f,1200),16,1,-55,35)},{kind:"chuo",path:p,y:b(p),cars:10,len:20,gap:.5,head:ls(n(p,900),n(p,-128),n(p,-700),16,1,55,35)},{kind:"sobu",path:g,y:m(g),cars:10,len:20,gap:.5,head:ls(e(g,-420),e(g,62),e(g,1500),16,.9,-62,35)},{kind:"sobu",path:x,y:m(x),cars:10,len:20,gap:.5,head:ls(n(x,1100),n(x,-128),n(x,-700),15,.9,100,30)}],_=[...S];for(let y of S)if(y.kind!=="maru"){let M=y.head;_.push({...y,head:v=>M(v-150/2)})}return{runs:_,period:150}}function jl(s,t){let e=[];for(let n of s.runs){let i=(t%s.period+s.period)%s.period;for(let r of[i-s.period,i,i+s.period]){let o=n.head(r);if(o!==null)for(let a=0;a<n.cars;a++){let c=o-a*(n.len+n.gap)-1.6,u=c-n.len+3.2;if(u<-50||c>n.path.len+50||n.visible&&!n.visible((c+u)/2))continue;let l=n.path.at(c),h=n.path.at(u),d=n.y(c),f=n.y(u),p=new L((l.x+h.x)/2,(d+f)/2,(l.z+h.z)/2),g=new L(l.x-h.x,d-f,l.z-h.z).normalize(),x=new L().crossVectors(g,new L(0,1,0)).normalize(),b=new L().crossVectors(x,g),m=new Wt().makeBasis(x.multiplyScalar(-1),b,g).setPosition(p),S=a===0||a===n.cars-1;a===n.cars-1&&m.multiply(new Wt().makeRotationY(Math.PI)),e.push({kind:n.kind,cab:S,front:a===0,m})}}}return e}function qd(s){return(t,e,n)=>{if(t>-160&&t<300){let i=s.riverS.project(t,e);if(i.lat<0&&i.dist<80){let r=s.chuoS.project(t,e);if(r.lat>-4&&r.dist<60)return _e(t)-.6}}if(t>-20&&t<82){let i=s.sotobori.project(t,e),r=s.maruA.project(t,e),o=s.maruB.project(t,e),a=r.lat>-8.5&&o.lat<8.5&&r.dist<30;if(i.dist<10&&i.lat>=-de-1&&i.lat<de+2.5&&a&&t>8)return Math.min(n,wt-.5);if(i.dist<10&&i.lat>=-de+1.5&&i.lat<de+1)return s.sbY(t,e);let c=s.riverN.project(t,e);if(t>8&&i.lat<-de+1.5&&c.lat>0&&c.dist<40&&r.lat>-11&&o.lat<9&&r.dist<30)return Math.min(n,wt-.5,4.6+Math.max(0,c.lat-.8)*.6)}return n}}function Yd(s,t,e){let n=s.roads.filter(a=>os[a.k]&&!a.bridge).map(a=>({w:os[a.k],g:a.g})),i=(a,c,u)=>{let l=1e9;for(let h=1;h<u.length;h++){let d=u[h-1][0],f=u[h-1][1],p=u[h][0]-d,g=u[h][1]-f,x=p*p+g*g||1,b=Math.max(0,Math.min(1,((a-d)*p+(c-f)*g)/x));l=Math.min(l,Math.hypot(a-d-p*b,c-f-g*b))}return l},r=(a,c,u)=>{let l=!1;for(let h=0,d=u.length-1;h<u.length;d=h++){let[f,p]=u[h],[g,x]=u[d];p>c!=x>c&&a<(g-f)*(c-p)/(x-p)+f&&(l=!l)}return l},o=e.filter(a=>Math.hypot(a.g[0][0],a.g[0][1])<900);return(a,c,u)=>{for(let d of n)if(i(a,c,d.g)<d.w/2+u)return!1;for(let d of s.rails)if(i(a,c,d.g)<3+u)return!1;let l=t.riverN.project(a,c),h=t.riverS.project(a,c);if(l.dist<60&&h.dist<60&&l.lat<u&&h.lat>-u)return!1;for(let d of o)if(Math.abs(d.g[0][0]-a)<150&&Math.abs(d.g[0][1]-c)<150&&r(a,c,d.g))return!1;return!0}}function $d(s,t){let e=s.sotobori,n=2,i=Math.ceil(e.len/n)+1,r=[];for(let h=0;h<i;h++){let d=e.at(h*n);r.push(t.raw(d.x,d.z))}let o=12,a=r.map((h,d)=>{let f=0,p=0;for(let g=-o;g<=o;g++){let x=r[Math.min(i-1,Math.max(0,d+g))],b=1-Math.abs(g)/(o+1);f+=x*b,p+=b}return f/p}),c=wt+4.6,u=0;for(let h=0;h<i;h++){let d=e.at(h*n).x;d>14&&d<42&&(u=Math.max(u,c-a[h]))}let l=a.map((h,d)=>{let f=e.at(d*n).x,p=f<14?14-f:f>42?f-42:0,g=Math.max(0,1-p/30);return h+u*g*g*(3-2*g)});return(h,d)=>{let f=Math.max(0,Math.min(e.len,e.project(h,d).s))/n,p=Math.min(i-2,Math.floor(f)),g=f-p;return l[p]*(1-g)+l[p+1]*g}}async function Ql(s,t=()=>{},e={}){dl("summer"),Tl(e.season??"spring");let[n,i,r,o,a,c]=await Promise.all([s.bin("dem_near.bin"),s.bin("dem_far.bin"),s.json("osm.json"),s.json("plateau.json"),s.image("photo_near.jpg"),s.image("photo_far.jpg")]);await pl(s.texture,e.normals),Jr.length=0,Io.length=0,No(!0),await t("data");let u=new ts(Uo(n),Uo(i)),l=Sl(r);u.flatten((_,y)=>{if(_<-250||_>800)return!1;let M=l.riverN.project(_,y),v=l.riverS.project(_,y);return M.dist<28&&M.lat<26||v.dist<28&&v.lat>-26||M.lat<0&&v.lat>0&&M.dist<200});let h=Rl(l,u);l.sbY=$d(l,u),u.override=qd(l);let d=Cl(l);u.hole=(_,y)=>d(_,y)||_>Yt.x0+.5&&_<Yt.x1-.5&&y>Yt.z0-12&&y<Yt.z1+2&&u.raw(_,y)<17;let f=new ie;f.add(Ml(u,Fo(a,640,u),Fo(c,5e3,u),e.detail??1)),await t("ground"),f.add(Il(l,h)),f.add(Ll(l,(_,y)=>u.height(_,y))),f.add(kl()),await t("rail");let p=(_,y)=>Math.hypot(_,y)<450||_>0&&Math.abs(Math.atan2(y,_)-.35)<.75,g=(_,y)=>{if(d(_,y))return!0;if(_>-170&&_<300){let M=l.riverS.project(_,y),v=l.chuoS.project(_,y);if(M.lat<.5&&v.lat>-2.5&&v.dist<70)return!0}return!1},x=o.buildings.map((_,y)=>({id:-1-y,key:_.id,g:_.g,h:_.h,lv:null,mh:null,ml:null,part:!1,k:"yes"})),b=(_,y)=>{if(_<40||_>330)return null;let M=l.riverN.project(_,y);if(!(M.lat>0&&M.lat<22&&M.dist<40))return null;let v=l.riverN.dir(M.s,4),T=l.riverN.at(M.s),w=v.dz,A=-v.dx;return(_-T.x)*w+(y-T.z)*A<0&&(w=-w,A=-A),{tx:v.dx,tz:v.dz,nx:w,nz:A}};f.add(zl(x,u,g,{radius:2600,keep:p,riverside:b})),f.add(Vl(l,u,Yd(r,l,x))),f.add(Hl(r,l,u,(_,y)=>u.hole(_,y))),No(!1),await t("town");let m=Jl(l),S=[];for(let _ of["chuo","sobu","maru"])for(let y of[!1,!0])S.push(Kl(_,y));return{world:f,ground:u,lines:l,models:S,timetable:m,walkways:[...Jr],obstacles:[...Io]}}function tc(){let s=wl,t=Math.cos(s.yaw),e=Math.sin(s.yaw);return{spawn:[s.x,s.z,Math.atan2(-t,-e),s.pitch],view:[1,0,s.y,s.fov],region:[-130,-170,660,380,Jt]}}function ec(s,t){let e=new Float32Array(t.length*13);return t.forEach((n,i)=>{let r=s.findIndex(a=>a.kind===n.kind&&a.cab===n.cab),o=n.m.elements;e[i*13]=r;for(let a=0;a<3;a++)for(let c=0;c<4;c++)e[i*13+1+a*4+c]=o[c*4+a]}),e}var Zd=Number(globalThis.process?.env?.MAX_TEX??2048);function nc(s,t){let e=document.createElement("canvas");return e.width=s,e.height=t,e}function ic(s){let t=s.image;if(!t)return null;let e=t.width,n=t.height;if(!e||!n)return null;if(!t.getContext&&!t.data){let i=nc(e,n);return i.getContext("2d").drawImage(t,0,0),ic(Object.assign(Object.create(s),{image:i}))}if(t.getContext){let i=1,r=Math.max(Zd,s.userData?.maxTex??0);for(;Math.max(e*i,n*i)>r;)i/=2;let o=Math.max(1,Math.round(e*i)),a=Math.max(1,Math.round(n*i)),c=t;if(i<1){c=nc(o,a);let l=c.getContext("2d");l.imageSmoothingQuality="high",l.drawImage(t,0,0,o,a)}let u=c.getContext("2d").getImageData(0,0,o,a).data;return{w:o,h:a,data:new Uint8Array(u.buffer,u.byteOffset,u.byteLength)}}if(t.data){let i=t.data,r=e*n,o=i.length/r,a=new Uint8Array(r*4),c=i instanceof Uint8Array||i instanceof Uint8ClampedArray?1:255;for(let l=0;l<r;l++)for(let h=0;h<4;h++){let d=h<o?i[l*o+h]*c:h===3?255:o===1?i[l*o]*c:0;a[l*4+h]=Math.max(0,Math.min(255,Math.round(d)))}let u=new Uint8Array(r*4);for(let l=0;l<n;l++)u.set(a.subarray((n-1-l)*e*4,(n-l)*e*4),l*e*4);return{w:e,h:n,data:u}}return console.warn("unreadable texture",s.name),null}async function rc(s,t,e,n){let i=new Map,r=new Map,o=[],a=Object.keys(s);e.begin(a);let c=0,u=0;function l(S){if(!S)return-1;if(i.has(S))return i.get(S);let _=ic(S);if(!_)return i.set(S,-1),-1;let y=S.image,M=(S.wrapS===Te?1:0)|(S.wrapT===Te?2:0)|(S.colorSpace===jt?4:0)|(y.getContext?S.flipY?8:0:8);return e.texture(_.w,_.h,M,S.name||S.userData.surface||"",_.data),i.set(S,c),c++}function h(S){if(r.has(S))return r.get(S);let _=S,y=_.color??new Et(1,1,1),M=_.emissive?_.emissive.clone().multiplyScalar(_.emissiveIntensity??1):new Et(0,0,0),v=new Int32Array([l(_.map),l(_.emissiveMap),l(_.alphaMap)]),T=new Float32Array([y.r,y.g,y.b,M.r,M.g,M.b,_.roughness??1,_.metalness??0,_.opacity??1,_.alphaTest??0]),w=(_.transparent?1:0)|(_.side===xe?2:0)|(_.side===qr?4:0)|(_.vertexColors?8:0)|(S instanceof Rn?16:0)|(_.depthWrite===!1?32:0)|(_.blending===lo?64:0);return e.material(T,v,w,JSON.stringify({type:S.type,name:S.name,...S.userData})),r.set(S,u),u++}let d=new Set;a.forEach((S,_)=>{let y=s[S];y.updateMatrixWorld(!0),y.traverseVisible(M=>{if(!(M instanceof Ot)||M instanceof wi)return;if(Array.isArray(M.material)){d.add("multi-material "+M.name);return}!(M.material instanceof oe)&&!(M.material instanceof Rn)&&d.add(M.material.type+" "+(M.material.name||M.name));let v=M instanceof jn?M.count:1;for(let T=0;T<v;T++)o.push({era:_,mesh:M,instance:M instanceof jn?T:-1})})});for(let S of d)console.warn("material kept as plain colour:",S);let f=new Wt,p=new Wt,g=new Pt,x=new L,b=new Et,m=0;if(globalThis.process?.env?.GEOSTATS){let S=new Map;for(let{mesh:_}of o){let y=_.geometry,M=y.attributes.position;if(!M)continue;let v=_.material,T=v.name||(v.vertexColors?"vc ":"")+(v.map?.name||v.map?.image?.width||"")+" #"+(v.color?.getHexString?.()??"")+(v.userData?.organic?" org":"")+(v.alphaTest?" cut":"");y.computeBoundingSphere();let w=y.boundingSphere.center.clone().applyMatrix4(_.matrixWorld),A=Math.hypot(w.x-10,w.z+8),E=A<150?0:A<300?1:A<600?2:3,R=S.get(T);R||(R=[0,0,0,0],S.set(T,R)),R[E]+=M.count}for(let[_,y]of[...S].sort((M,v)=>v[1].reduce((T,w)=>T+w)-M[1].reduce((T,w)=>T+w)).slice(0,30))console.log("geo",_.padEnd(28),y.map(M=>(M/1e3).toFixed(0)+"k").join(" "))}for(let{era:S,mesh:_,instance:y}of o){let M=_.geometry,v=M.attributes.position;if(!v)continue;M.attributes.normal||M.computeVertexNormals();let T=M.attributes.normal,w=M.attributes.uv,A=M.attributes.color,E=M.attributes.emissiveGain;f.copy(_.matrixWorld);let R=null;if(y>=0){let U=_;U.getMatrixAt(y,p),f.multiply(p),U.instanceColor&&(U.getColorAt(y,b),R=b)}g.getNormalMatrix(f);let P=v.count,C=M.index,N=C?C.count:P,I=h(_.material),D=new Float32Array(P*3),F=new Float32Array(P*3);for(let U=0;U<P;U++)x.fromBufferAttribute(v,U).applyMatrix4(f).toArray(D,U*3),x.fromBufferAttribute(T,U).applyNormalMatrix(g).toArray(F,U*3);let V=null,q=null,$=null;if(w){V=new Float32Array(P*2);for(let U=0;U<P;U++)V[U*2]=w.getX(U),V[U*2+1]=w.getY(U)}if(A||R){q=new Float32Array(P*3);for(let U=0;U<P;U++)q[U*3]=A?A.getX(U):1,q[U*3+1]=A?A.getY(U):1,q[U*3+2]=A?A.getZ(U):1,R&&(q[U*3]*=R.r,q[U*3+1]*=R.g,q[U*3+2]*=R.b)}if(E){$=new Float32Array(P);for(let U=0;U<P;U++)$[U]=E.getX(U)}let nt=new Uint32Array(N);for(let U=0;U<N;U++)nt[U]=C?C.getX(U):U;if(f.determinant()<0)for(let U=0;U<N;U+=3){let z=nt[U+1];nt[U+1]=nt[U+2],nt[U+2]=z}await e.mesh({era:S,material:I,pos:D,nrm:F,uv:V,col:q,gain:$,idx:nt}),n&&await n(++m,o.length)}for(let S of t.obstacles)e.obstacle(S);for(let S of t.walkways)e.walkway(S);e.layout(t.layout.spawn,t.layout.view,t.layout.region)}var Vi={path:""};async function sc(s){let t=await fetch(Vi.path+"textures/"+s+".jpg");if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC textures/"+s+".jpg");let e=await createImageBitmap(await t.blob()),n=document.createElement("canvas");n.width=e.width,n.height=e.height,n.getContext("2d",{willReadFrequently:!0}).drawImage(e,0,0);let i=new je(n);return i.name=s,i.colorSpace=s.endsWith("_nor")?Fi:jt,i.anisotropy=8,i.wrapS=i.wrapT=Te,i.needsUpdate=!0,i}var oc={bin:async s=>{let t=await fetch(Vi.path+"data/"+s);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+s);return t.arrayBuffer()},json:async s=>{let t=await fetch(Vi.path+"data/"+s);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+s);return t.json()},image:async s=>{let t=await fetch(Vi.path+"data/"+s);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+s);let e=await createImageBitmap(await t.blob()),n=document.createElement("canvas");return n.width=e.width,n.height=e.height,n.getContext("2d",{willReadFrequently:!0}).drawImage(e,0,0),n},texture:sc};var Jo=null;function fc(){return Jo.wasmMemory?.buffer??Jo.HEAPU8.buffer}var cs=null,us=null;function Xi(){let s=fc();return(!cs||cs.buffer!==s)&&(cs=new Uint8Array(s)),cs}function ac(){let s=fc();return(!us||us.buffer!==s)&&(us=new Float32Array(s)),us}var Ce=s=>document.getElementById(s),jo=document.getElementById("stage");function lc(){let s=document,t=jo;s.fullscreenElement||s.webkitFullscreenElement?(s.exitFullscreen||s.webkitExitFullscreen).call(s):(t.requestFullscreen||t.webkitRequestFullscreen).call(t)}var Qe=new URLSearchParams(location.search),hs=["overcast","clear"],qi=hs.includes(Qe.get("sky")??"")?Qe.get("sky"):"clear",Un=Qe.get("season")==="autumn"?"autumn":"spring",Fn=qi==="clear"?Un==="spring"?"spring":"clear":"day",cc=[Fn],Kd={day:Un==="spring"?"\u66C7\u308A\u306E\u6625\u306E\u663C":"\u66C7\u308A\u306E\u5348\u5F8C",clear:"\u6674\u308C\u305F\u79CB\u306E\u5348\u5F8C",spring:"\u6674\u308C\u305F\u6625\u306E\u663C\uFF08\u685C\uFF09"},dc={day:["data/sky_overcast.bin",.5],clear:["data/sky_clear.bin",.5],spring:["data/sky_spring.bin",.5]},Zo=qi==="overcast"?"overcast":Fn,Jd=qi==="overcast"?Un==="spring"?"gi_overcast_spring":"gi_overcast":"gi_"+Fn,jd=Fn,pc=Ce("status"),Qd=Ce("bar");function Ln(s,t){Qd.style.width=Math.round(s)+"%",t&&(pc.textContent=t)}var Hi=()=>new Promise(s=>setTimeout(s,0));async function Ko(s){let t=await fetch(s);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+s);return new Uint8Array(await t.arrayBuffer())}var Qo=class{constructor(t,e){this.M=t;this.skies=e}put(t){if(!t)return 0;let e=new Uint8Array(t.buffer,t.byteOffset,t.byteLength),n=this.M._malloc(Math.max(4,e.length));return Xi().set(e,n),n}begin(t){this.M.ccall("tp_begin",null,["string"],[t.join(",")]),t.forEach((e,n)=>{let i=dc[e];if(!i)return;let r=this.put(this.skies[e]);this.M._tp_sky(n,r,this.skies[e].length,i[1]),this.M._free(r)})}texture(t,e,n,i,r){let o=this.put(r);this.M.ccall("tp_texture","number",["number","number","number","string","number"],[t,e,n,i,o]),this.M._free(o)}material(t,e,n,i){let r=this.put(t),o=this.put(e);this.M.ccall("tp_material","number",["number","number","number","string"],[r,o,n,i]),this.M._free(r),this.M._free(o)}mesh(t){let e=[t.pos,t.nrm,t.uv,t.col,t.gain,t.idx].map(n=>this.put(n));this.M._tp_mesh(t.era,t.material,t.pos.length/3,t.idx.length,...e);for(let n of e)n&&this.M._free(n)}obstacle(t){this.M._tp_obstacle(t.x,t.z,t.w,t.d,t.y0,t.y1)}walkway(t){this.M._tp_walkway(t.x0,t.z0,t.x1,t.z1,t.y0,t.y1,t.axis)}layout(t,e,n){this.M._tp_layout(t[0],t[1],t[2],t[3],e[0],e[1],e[2],e[3]),this.M._tp_region(n[0],n[1],n[2],n[3],n[4])}};async function tp(){Ln(1,"WASM \u3092\u8AAD\u307F\u8FBC\u307F\u4E2D");let[s,...t]=await Promise.all([createKanda(),...cc.map(f=>Ko(dc[f][0]))]);Jo=s,s._tp_threads(KANDA_THREADS),Ln(5,"\u5730\u5F62\u3068\u753A\u3092\u7D44\u307F\u7ACB\u3066\u4E2D"),await Hi();let e=["data","ground","rail","town"],n={data:"\u30C7\u30FC\u30BF",ground:"\u5730\u5F62",rail:"\u795E\u7530\u5DDD\u3068\u7DDA\u8DEF",town:"\u753A\u3068\u6728"},{world:i,models:r,timetable:o,walkways:a,obstacles:c}=await Ql(oc,async f=>{let p=e.indexOf(f);Ln(5+(p+1)*9,"\u7D44\u307F\u7ACB\u3066\u4E2D: "+(n[f]??f)),await Hi()},{season:Un}),u={[Fn]:i};for(let f of r)u["car:"+f.name]=f.group;fs={models:r,timetable:o},Ln(42,"WASM \u306B\u6E21\u3057\u3066\u3044\u307E\u3059"),await Hi();let l={};cc.forEach((f,p)=>l[f]=t[p]);let h=new Qo(s,l),d=performance.now();await rc(u,{obstacles:c,walkways:a,layout:tc()},h,async(f,p)=>{performance.now()-d>60&&(Ln(42+40*f/p),d=performance.now(),await Hi())});try{let[f,p,g]=await Promise.all([fetch(`data/clouds_${Zo}.json`).then(T=>T.json()),fetch(`data/clouds_${Zo}.webp`).then(T=>T.blob()).then(T=>createImageBitmap(T)),Ko(`data/clouds_${Zo}_clear.bin`)]),x=f.w,b=f.h,m=document.createElement("canvas");m.width=x,m.height=2*b;let S=m.getContext("2d",{willReadFrequently:!0});S.drawImage(p,0,0);let _=S.getImageData(0,0,x,2*b).data,y=new Uint8Array(x*b*4);for(let T=0;T<x*b;T++){let w=T*4;y[w]=_[w],y[w+1]=_[w+1],y[w+2]=_[w+2],y[w+3]=_[(x*b+T)*4]}let M=s._malloc(y.length),v=s._malloc(g.length);Xi().set(y,M),Xi().set(g,v),s.ccall("tp_clouds","number",["string","number","number","number","number","number","number","number","number"],[Fn,M,x,b,f.e0,f.e1,f.scale,v,g.length]),s._free(M),s._free(v)}catch(f){console.warn("no clouds",f)}try{let f=await Ko(`data/${Jd}.bin`),p=s._malloc(f.length);Xi().set(f,p),s._tp_gi(p,f.length),s._free(p)}catch(f){console.warn("no gi.bin",f)}Ln(85,"\u5149\u3068\u5F71\u3092\u8A08\u7B97\u4E2D\uFF08\u7A7A\u306E\u898B\u3048\u5177\u5408\u3068\u3001\u4E8B\u524D\u8A08\u7B97\u3057\u305F\u9593\u63A5\u5149\uFF09"),await Hi(),s.ccall("tp_finish",null,["string"],[jd]),Ln(100,""),ep(s)}var fs=null,Wi={KeyW:0,KeyA:1,KeyS:2,KeyD:3,ShiftLeft:4,ShiftRight:4,KeyC:5,ArrowLeft:6,ArrowRight:7,ArrowUp:8,ArrowDown:9,KeyQ:10,KeyE:11};function uc(){let s=new URLSearchParams(location.search),t=hs[(hs.indexOf(qi)+1)%hs.length];t==="clear"?s.delete("sky"):s.set("sky",t),location.search=s.toString()}function hc(){let s=new URLSearchParams(location.search);Un==="spring"?s.set("season","autumn"):s.delete("season"),location.search=s.toString()}function ep(s){let t=Ce("view"),e=t.getContext("2d"),n=document.createElement("canvas"),i=!!(n.getContext("webgl2")||n.getContext("webgl")),r=!1;navigator.gpu?.requestAdapter().then(I=>{r=!!I},()=>{});let o=Ce("engine"),a=0;document.body.classList.add("ready");let c=Ce("info"),u=[.25,.33,.4,.5,.6,.75,1],l=Number(Qe.get("scale")??0)||.5,h=0,d=!Qe.get("scale"),f=(()=>{try{return localStorage.getItem("kanda_quality")}catch{return null}})(),p=Qe.has("quality")?Qe.get("quality")!=="0":f!=="0",g=()=>Math.min(2,window.devicePixelRatio||1),x=-1e9,b=.5,m=new Set;function S(I){p=I,l=I?g():b,h=performance.now();try{localStorage.setItem("kanda_quality",I?"1":"0")}catch{}Ce("quality").textContent=I?"\u901F\u5EA6\u512A\u5148\u306B\u3059\u308B (G)":"\u753B\u8CEA\u512A\u5148\u306B\u3059\u308B (G)",s._tp_petals(I&&Un==="spring"&&Qe.get("petals")!=="0"?1:0)}S(p),Ce("quality").addEventListener("click",I=>{I.stopPropagation(),S(!p)}),Ce("season").textContent=qi==="overcast"?"\u6674\u308C\u306B\u3059\u308B (Y)":"\u66C7\u308A\u306B\u3059\u308B (Y)",Ce("season").addEventListener("click",I=>{I.stopPropagation(),uc()}),Ce("wseason").textContent=Un==="spring"?"\u79CB\u306B\u3059\u308B (K)":"\u6625\u306B\u3059\u308B (K)",Ce("wseason").addEventListener("click",I=>{I.stopPropagation(),hc()});let _=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","KeyQ","KeyE"]);window.addEventListener("keydown",I=>{_.has(I.code)&&!I.metaKey&&!I.ctrlKey&&!I.altKey&&m.add(I.code)}),window.addEventListener("keyup",I=>m.delete(I.code)),window.addEventListener("blur",()=>m.clear()),window.addEventListener("mousemove",()=>{document.pointerLockElement===t&&(x=performance.now())}),window.addEventListener("pointermove",I=>{I.pointerType!=="mouse"&&(x=performance.now())});let y=Qe.get("perf")==="1";c.hidden=!y;let M=()=>{document.body.classList.remove("help"),t.requestPointerLock?.()};t.addEventListener("click",M),Ce("help").addEventListener("click",M),window.addEventListener("mousemove",I=>{document.pointerLockElement===t&&s._tp_look(I.movementX,I.movementY)}),window.addEventListener("keydown",I=>{if(!(I.metaKey||I.ctrlKey||I.altKey)){if(I.code in Wi){I.preventDefault(),s._tp_key(Wi[I.code],1);return}I.repeat||(I.code==="KeyT"?E=0:I.code==="KeyR"?s._tp_restart():I.code==="KeyH"?document.body.classList.toggle("help"):I.code==="KeyF"?lc():I.code==="KeyP"?(y=!y,c.hidden=!y):I.code==="KeyG"?S(!p):I.code==="KeyY"?uc():I.code==="KeyK"?hc():I.code==="Escape"&&document.body.classList.add("help"))}}),window.addEventListener("keyup",I=>{I.code in Wi&&s._tp_key(Wi[I.code],0)}),window.addEventListener("blur",()=>{for(let I of Object.values(Wi))s._tp_key(I,0)}),Ce("full").addEventListener("click",I=>{I.stopPropagation(),lc()});let v=new Map;t.addEventListener("pointerdown",I=>{I.pointerType!=="mouse"&&(v.set(I.pointerId,{x:I.clientX,y:I.clientY}),document.body.classList.remove("help"),v.size>=2&&s._tp_key(0,1))}),t.addEventListener("pointermove",I=>{let D=v.get(I.pointerId);D&&(s._tp_look((I.clientX-D.x)*1.6,(I.clientY-D.y)*1.6),D.x=I.clientX,D.y=I.clientY)});let T=I=>{v.delete(I.pointerId),v.size<2&&s._tp_key(0,0)};t.addEventListener("pointerup",T),t.addEventListener("pointercancel",T);let w=performance.now(),A=40,E=Number(Qe.get("tt")??-30),R=0,P=0,C=null;function N(I){let D=Math.min(.072,(I-w)/1e3);w=I,m.size&&(x=I),p&&(l=I-x<400?b:g());let F=Math.max(1,Math.round(jo.clientWidth*l)),V=Math.max(1,Math.round(jo.clientHeight*l));(t.width!==F||t.height!==V)&&(t.width=F,t.height=V);let q=performance.now();if(E+=D,fs){let bt=ec(fs.models,jl(fs.timetable,E));bt.byteLength>P&&(R&&s._free(R),P=bt.byteLength+1024,R=s._malloc(P)),ac().set(bt,R>>2),s._tp_cars(R,bt.length/13)}let $=s._tp_frame(D,F,V);(!C||C.width!==F||C.height!==V)&&(C=new ImageData(F,V)),C.data.set(Xi().subarray($,$+F*V*4)),e.putImageData(C,0,0);let nt=performance.now()-q;if(A=A*.9+nt*.1,d&&!p&&I-h>1500){let bt=u.indexOf(l);A>42&&bt>0?(l=u[bt-1],h=I):A<20&&bt<u.length-1&&(l=u[bt+1],h=I),b=l}let U=s._tp_info()>>2,z=ac();y&&(c.textContent=`${F}x${V}  ${A.toFixed(1)} ms  ${KANDA_THREADS} threads  ${z[U+1]} clusters  ${z[U+2]} tris  ${(z[U+3]/1e3).toFixed(0)}k px  x ${z[U+4].toFixed(2)} y ${z[U+10].toFixed(2)} z ${z[U+5].toFixed(2)}  scene ${z[U+9].toFixed(2)}M tris`),I-a>500&&(a=I,o.innerHTML=`\u63CF\u753B: <b>WebGL\u30FBWebGPU \u306A\u3057</b> \u2014 CPU\uFF08C++\u2192WASM, ${KANDA_THREADS} \u30B9\u30EC\u30C3\u30C9\uFF09\u3067\u63CF\u3044\u3066 Canvas 2D \u306B\u8EE2\u9001 \xB7 ${p?"\u753B\u8CEA\u512A\u5148":"\u901F\u5EA6\u512A\u5148"} ${F}\xD7${V} ${A.toFixed(0)} ms \xB7 \u3053\u306E\u30D6\u30E9\u30A6\u30B6\u306E WebGL ${i?"\u3042\u308A":"\u306A\u3057"} / WebGPU ${r?"\u3042\u308A":"\u306A\u3057"}\uFF08\u3069\u3061\u3089\u3082\u672A\u4F7F\u7528\uFF09`),Ce("year").textContent=Kd[Fn]??"",requestAnimationFrame(N)}requestAnimationFrame(N)}tp().catch(s=>{console.error(s),pc.textContent="\u30A8\u30E9\u30FC: "+(s?.message??s),document.body.classList.add("failed")});})();
