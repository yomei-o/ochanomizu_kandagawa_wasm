(()=>{var yl=Object.defineProperty;var vl=(s,t,e)=>t in s?yl(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var Ue=(s,t,e)=>vl(s,typeof t!="symbol"?t+"":t,e);var Vo=1;var Ho=3,ci=0,gr=1,ue=2;var Wo=1,Es=2;var Xo=100;var qo=204,Yo=205;var is=0,rs=1,ss=2,Hi=3,os=4,as=5,ls=6,cs=7,Rs=0,Zo=1,$o=2;var Cs=1,Ps=2,Is=3,Ls=4,Ns=5,Ds=6,Us=7,us="attached",Jo="detached",Fs=300;var Ko=302;var me=1e3,Xn=1001,hs=1002,fs=1003;var Ln=1006;var jo=1008;var Qo=1009;var Os=1015;var ta=1023;var ea=1028;var Jn=2300,Wi=2301,zi=2302,ds=2303,ps=2400,ms=2401,gs=2402;var na=0;var ui="",Ot="srgb",xs="srgb-linear",_s="linear",ki="srgb";var Gi=7680;var ia=519;var ra=35044;var qn=2e3,ys=2001;function bl(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Ml(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function vs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}var ho={},Xi=null;function sa(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Gt(...s){s=sa(s);let t="THREE."+s.shift();if(Xi)Xi("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Ft(...s){s=sa(s);let t="THREE."+s.shift();if(Xi)Xi("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Vi(...s){let t=s.join(" ");t in ho||(ho[t]=!0,Gt(...s))}var Sl={[is]:is,[ss]:ls,[os]:os,[Hi]:as,[rs]:rs,[ls]:ss,[cs]:cs,[as]:Hi},je=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},se=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Zf=Math.PI/180,Tl=180/Math.PI;function Nn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(se[s&255]+se[s>>8&255]+se[s>>16&255]+se[s>>24&255]+"-"+se[t&255]+se[t>>8&255]+"-"+se[t>>16&15|64]+se[t>>24&255]+"-"+se[e&63|128]+se[e>>8&255]+"-"+se[e>>16&255]+se[e>>24&255]+se[n&255]+se[n>>8&255]+se[n>>16&255]+se[n>>24&255]).toLowerCase()}function xt(s,t,e){return Math.max(t,Math.min(e,s))}function wl(s,t){return(s%t+t)%t}function Lr(s,t,e){return(1-e)*s+e*t}function Bs(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Al(s,t){if(t.constructor===Float32Array)return s;let e=Bs(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function El(s,t){if(t.constructor===Float32Array)return s;let e=Bs(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Vs=class Vs{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=xt(this.x,t.x,e.x),this.y=xt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=xt(this.x,t,e),this.y=xt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Vs.prototype.isVector2=!0;var nt=Vs,Kt=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],u=n[i+1],l=n[i+2],h=n[i+3],d=r[o+0],f=r[o+1],p=r[o+2],m=r[o+3];if(h!==m||c!==d||u!==f||l!==p){let _=c*d+u*f+l*p+h*m;_<0&&(d=-d,f=-f,p=-p,m=-m,_=-_);let b=1-a;if(_<.9995){let v=Math.acos(_),M=Math.sin(v);b=Math.sin(b*v)/M,a=Math.sin(a*v)/M,c=c*b+d*a,u=u*b+f*a,l=l*b+p*a,h=h*b+m*a}else{c=c*b+d*a,u=u*b+f*a,l=l*b+p*a,h=h*b+m*a;let v=1/Math.sqrt(c*c+u*u+l*l+h*h);c*=v,u*=v,l*=v,h*=v}}t[e]=c,t[e+1]=u,t[e+2]=l,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],c=n[i+1],u=n[i+2],l=n[i+3],h=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+l*h+c*f-u*d,t[e+1]=c*p+l*d+u*h-a*f,t[e+2]=u*p+l*f+a*d-c*h,t[e+3]=l*p-a*h-c*d-u*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,u=a(n/2),l=a(i/2),h=a(r/2),d=c(n/2),f=c(i/2),p=c(r/2);switch(o){case"XYZ":this._x=d*l*h+u*f*p,this._y=u*f*h-d*l*p,this._z=u*l*p+d*f*h,this._w=u*l*h-d*f*p;break;case"YXZ":this._x=d*l*h+u*f*p,this._y=u*f*h-d*l*p,this._z=u*l*p-d*f*h,this._w=u*l*h+d*f*p;break;case"ZXY":this._x=d*l*h-u*f*p,this._y=u*f*h+d*l*p,this._z=u*l*p+d*f*h,this._w=u*l*h-d*f*p;break;case"ZYX":this._x=d*l*h-u*f*p,this._y=u*f*h+d*l*p,this._z=u*l*p-d*f*h,this._w=u*l*h+d*f*p;break;case"YZX":this._x=d*l*h+u*f*p,this._y=u*f*h+d*l*p,this._z=u*l*p-d*f*h,this._w=u*l*h-d*f*p;break;case"XZY":this._x=d*l*h-u*f*p,this._y=u*f*h-d*l*p,this._z=u*l*p+d*f*h,this._w=u*l*h+d*f*p;break;default:Gt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],u=e[2],l=e[6],h=e[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(l-c)*f,this._y=(r-u)*f,this._z=(o-i)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(l-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+u)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-u)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+l)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-i)/f,this._x=(r+u)/f,this._y=(c+l)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,u=e._z,l=e._w;return this._x=n*l+o*a+i*u-r*c,this._y=i*l+o*c+r*a-n*u,this._z=r*l+o*u+n*c-i*a,this._w=o*l-n*a-i*c-r*u,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let u=Math.acos(a),l=Math.sin(u);c=Math.sin(c*u)/l,e=Math.sin(e*u)/l,this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Hs=class Hs{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fo.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,u=2*(o*i-a*n),l=2*(a*e-r*i),h=2*(r*n-o*e);return this.x=e+c*u+o*h-a*l,this.y=n+c*l+a*u-r*h,this.z=i+c*h+r*l-o*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=xt(this.x,t.x,e.x),this.y=xt(this.y,t.y,e.y),this.z=xt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=xt(this.x,t,e),this.y=xt(this.y,t,e),this.z=xt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Nr.copy(this).projectOnVector(t),this.sub(Nr)}reflect(t){return this.sub(Nr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Hs.prototype.isVector3=!0;var I=Hs,Nr=new I,fo=new Kt,Ws=class Ws{constructor(t,e,n,i,r,o,a,c,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,u)}set(t,e,n,i,r,o,a,c,u){let l=this.elements;return l[0]=t,l[1]=i,l[2]=a,l[3]=e,l[4]=r,l[5]=c,l[6]=n,l[7]=o,l[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],u=n[1],l=n[4],h=n[7],d=n[2],f=n[5],p=n[8],m=i[0],_=i[3],b=i[6],v=i[1],M=i[4],g=i[7],x=i[2],y=i[5],S=i[8];return r[0]=o*m+a*v+c*x,r[3]=o*_+a*M+c*y,r[6]=o*b+a*g+c*S,r[1]=u*m+l*v+h*x,r[4]=u*_+l*M+h*y,r[7]=u*b+l*g+h*S,r[2]=d*m+f*v+p*x,r[5]=d*_+f*M+p*y,r[8]=d*b+f*g+p*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],u=t[7],l=t[8];return e*o*l-e*a*u-n*r*l+n*a*c+i*r*u-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],u=t[7],l=t[8],h=l*o-a*u,d=a*c-l*r,f=u*r-o*c,p=e*h+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=h*m,t[1]=(i*u-l*n)*m,t[2]=(a*n-i*o)*m,t[3]=d*m,t[4]=(l*e-i*c)*m,t[5]=(i*r-a*e)*m,t[6]=f*m,t[7]=(n*c-u*e)*m,t[8]=(o*e-n*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let c=Math.cos(r),u=Math.sin(r);return this.set(n*c,n*u,-n*(c*o+u*a)+o+t,-i*u,i*c,-i*(-u*o+c*a)+a+e,0,0,1),this}scale(t,e){return Vi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dr.makeScale(t,e)),this}rotate(t){return Vi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dr.makeRotation(-t)),this}translate(t,e){return Vi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ws.prototype.isMatrix3=!0;var ft=Ws,Dr=new ft,po=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mo=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rl(){let s={enabled:!0,workingColorSpace:xs,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ki&&(i.r=Ge(i.r),i.g=Ge(i.g),i.b=Ge(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ki&&(i.r=En(i.r),i.g=En(i.g),i.b=En(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ui?_s:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[xs]:{primaries:t,whitePoint:n,transfer:_s,toXYZ:po,fromXYZ:mo,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:t,whitePoint:n,transfer:ki,toXYZ:po,fromXYZ:mo,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}}),s}var Me=Rl();function Ge(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function En(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var mn,qi=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{mn===void 0&&(mn=vs("canvas")),mn.width=t.width,mn.height=t.height;let i=mn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=mn}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=vs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ge(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ge(e[n]/255)*255):e[n]=Ge(e[n]);return{data:e,width:t.width,height:t.height}}else return Gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Cl=0,Yi=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cl++}),this.uuid=Nn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ur(i[o].image)):r.push(Ur(i[o]))}else r=Ur(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ur(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?qi.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Gt("Texture: Unable to serialize Texture."),{})}var Pl=0,Fr=new I,Le=class s extends je{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Xn,i=Xn,r=Ln,o=jo,a=ta,c=Qo,u=s.DEFAULT_ANISOTROPY,l=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pl++}),this.uuid=Nn(),this.name="",this.source=new Yi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=c,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fr).x}get height(){return this.source.getSize(Fr).y}get depth(){return this.source.getSize(Fr).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Gt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Gt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fs)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case me:t.x=t.x-Math.floor(t.x);break;case Xn:t.x=t.x<0?0:1;break;case hs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case me:t.y=t.y-Math.floor(t.y);break;case Xn:t.y=t.y<0?0:1;break;case hs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Le.DEFAULT_IMAGE=null;Le.DEFAULT_MAPPING=Fs;Le.DEFAULT_ANISOTROPY=1;var Xs=class Xs{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,u=c[0],l=c[4],h=c[8],d=c[1],f=c[5],p=c[9],m=c[2],_=c[6],b=c[10];if(Math.abs(l-d)<.01&&Math.abs(h-m)<.01&&Math.abs(p-_)<.01){if(Math.abs(l+d)<.1&&Math.abs(h+m)<.1&&Math.abs(p+_)<.1&&Math.abs(u+f+b-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(u+1)/2,g=(f+1)/2,x=(b+1)/2,y=(l+d)/4,S=(h+m)/4,T=(p+_)/4;return M>g&&M>x?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=y/n,r=S/n):g>x?g<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(g),n=y/i,r=T/i):x<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(x),n=S/r,i=T/r),this.set(n,i,r,e),this}let v=Math.sqrt((_-p)*(_-p)+(h-m)*(h-m)+(d-l)*(d-l));return Math.abs(v)<.001&&(v=1),this.x=(_-p)/v,this.y=(h-m)/v,this.z=(d-l)/v,this.w=Math.acos((u+f+b-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=xt(this.x,t.x,e.x),this.y=xt(this.y,t.y,e.y),this.z=xt(this.z,t.z,e.z),this.w=xt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=xt(this.x,t,e),this.y=xt(this.y,t,e),this.z=xt(this.z,t,e),this.w=xt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Xs.prototype.isVector4=!0;var Re=Xs;var mr=class mr{constructor(t,e,n,i,r,o,a,c,u,l,h,d,f,p,m,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,u,l,h,d,f,p,m,_)}set(t,e,n,i,r,o,a,c,u,l,h,d,f,p,m,_){let b=this.elements;return b[0]=t,b[4]=e,b[8]=n,b[12]=i,b[1]=r,b[5]=o,b[9]=a,b[13]=c,b[2]=u,b[6]=l,b[10]=h,b[14]=d,b[3]=f,b[7]=p,b[11]=m,b[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new mr().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/gn.setFromMatrixColumn(t,0).length(),r=1/gn.setFromMatrixColumn(t,1).length(),o=1/gn.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),u=Math.sin(i),l=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=o*l,f=o*h,p=a*l,m=a*h;e[0]=c*l,e[4]=-c*h,e[8]=u,e[1]=f+p*u,e[5]=d-m*u,e[9]=-a*c,e[2]=m-d*u,e[6]=p+f*u,e[10]=o*c}else if(t.order==="YXZ"){let d=c*l,f=c*h,p=u*l,m=u*h;e[0]=d+m*a,e[4]=p*a-f,e[8]=o*u,e[1]=o*h,e[5]=o*l,e[9]=-a,e[2]=f*a-p,e[6]=m+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*l,f=c*h,p=u*l,m=u*h;e[0]=d-m*a,e[4]=-o*h,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*l,e[9]=m-d*a,e[2]=-o*u,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*l,f=o*h,p=a*l,m=a*h;e[0]=c*l,e[4]=p*u-f,e[8]=d*u+m,e[1]=c*h,e[5]=m*u+d,e[9]=f*u-p,e[2]=-u,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*u,p=a*c,m=a*u;e[0]=c*l,e[4]=m-d*h,e[8]=p*h+f,e[1]=h,e[5]=o*l,e[9]=-a*l,e[2]=-u*l,e[6]=f*h+p,e[10]=d-m*h}else if(t.order==="XZY"){let d=o*c,f=o*u,p=a*c,m=a*u;e[0]=c*l,e[4]=-h,e[8]=u*l,e[1]=d*h+m,e[5]=o*l,e[9]=f*h-p,e[2]=p*h-f,e[6]=a*l,e[10]=m*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Il,t,Ll)}lookAt(t,e,n){let i=this.elements;return de.subVectors(t,e),de.lengthSq()===0&&(de.z=1),de.normalize(),Ye.crossVectors(n,de),Ye.lengthSq()===0&&(Math.abs(n.z)===1?de.x+=1e-4:de.z+=1e-4,de.normalize(),Ye.crossVectors(n,de)),Ye.normalize(),_i.crossVectors(de,Ye),i[0]=Ye.x,i[4]=_i.x,i[8]=de.x,i[1]=Ye.y,i[5]=_i.y,i[9]=de.y,i[2]=Ye.z,i[6]=_i.z,i[10]=de.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],u=n[12],l=n[1],h=n[5],d=n[9],f=n[13],p=n[2],m=n[6],_=n[10],b=n[14],v=n[3],M=n[7],g=n[11],x=n[15],y=i[0],S=i[4],T=i[8],w=i[12],E=i[1],C=i[5],R=i[9],L=i[13],D=i[2],k=i[6],A=i[10],U=i[14],N=i[3],P=i[7],Z=i[11],j=i[15];return r[0]=o*y+a*E+c*D+u*N,r[4]=o*S+a*C+c*k+u*P,r[8]=o*T+a*R+c*A+u*Z,r[12]=o*w+a*L+c*U+u*j,r[1]=l*y+h*E+d*D+f*N,r[5]=l*S+h*C+d*k+f*P,r[9]=l*T+h*R+d*A+f*Z,r[13]=l*w+h*L+d*U+f*j,r[2]=p*y+m*E+_*D+b*N,r[6]=p*S+m*C+_*k+b*P,r[10]=p*T+m*R+_*A+b*Z,r[14]=p*w+m*L+_*U+b*j,r[3]=v*y+M*E+g*D+x*N,r[7]=v*S+M*C+g*k+x*P,r[11]=v*T+M*R+g*A+x*Z,r[15]=v*w+M*L+g*U+x*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],u=t[13],l=t[2],h=t[6],d=t[10],f=t[14],p=t[3],m=t[7],_=t[11],b=t[15],v=c*f-u*d,M=a*f-u*h,g=a*d-c*h,x=o*f-u*l,y=o*d-c*l,S=o*h-a*l;return e*(m*v-_*M+b*g)-n*(p*v-_*x+b*y)+i*(p*M-m*x+b*S)-r*(p*g-m*y+_*S)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],c=t[2],u=t[6],l=t[10];return e*(o*l-a*u)-n*(r*l-a*c)+i*(r*u-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],u=t[7],l=t[8],h=t[9],d=t[10],f=t[11],p=t[12],m=t[13],_=t[14],b=t[15],v=e*a-n*o,M=e*c-i*o,g=e*u-r*o,x=n*c-i*a,y=n*u-r*a,S=i*u-r*c,T=l*m-h*p,w=l*_-d*p,E=l*b-f*p,C=h*_-d*m,R=h*b-f*m,L=d*b-f*_,D=v*L-M*R+g*C+x*E-y*w+S*T;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/D;return t[0]=(a*L-c*R+u*C)*k,t[1]=(i*R-n*L-r*C)*k,t[2]=(m*S-_*y+b*x)*k,t[3]=(d*y-h*S-f*x)*k,t[4]=(c*E-o*L-u*w)*k,t[5]=(e*L-i*E+r*w)*k,t[6]=(_*g-p*S-b*M)*k,t[7]=(l*S-d*g+f*M)*k,t[8]=(o*R-a*E+u*T)*k,t[9]=(n*E-e*R-r*T)*k,t[10]=(p*y-m*g+b*v)*k,t[11]=(h*g-l*y-f*v)*k,t[12]=(a*w-o*C-c*T)*k,t[13]=(e*C-n*w+i*T)*k,t[14]=(m*M-p*x-_*v)*k,t[15]=(l*x-h*M+d*v)*k,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,u=r*o,l=r*a;return this.set(u*o+n,u*a-i*c,u*c+i*a,0,u*a+i*c,l*a+n,l*c-i*o,0,u*c-i*a,l*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,u=r+r,l=o+o,h=a+a,d=r*u,f=r*l,p=r*h,m=o*l,_=o*h,b=a*h,v=c*u,M=c*l,g=c*h,x=n.x,y=n.y,S=n.z;return i[0]=(1-(m+b))*x,i[1]=(f+g)*x,i[2]=(p-M)*x,i[3]=0,i[4]=(f-g)*y,i[5]=(1-(d+b))*y,i[6]=(_+v)*y,i[7]=0,i[8]=(p+M)*S,i[9]=(_-v)*S,i[10]=(1-(d+m))*S,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=gn.set(i[0],i[1],i[2]).length(),a=gn.set(i[4],i[5],i[6]).length(),c=gn.set(i[8],i[9],i[10]).length();r<0&&(o=-o),we.copy(this);let u=1/o,l=1/a,h=1/c;return we.elements[0]*=u,we.elements[1]*=u,we.elements[2]*=u,we.elements[4]*=l,we.elements[5]*=l,we.elements[6]*=l,we.elements[8]*=h,we.elements[9]*=h,we.elements[10]*=h,e.setFromRotationMatrix(we),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,i,r,o,a=qn,c=!1){let u=this.elements,l=2*r/(e-t),h=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i),p,m;if(c)p=r/(o-r),m=o*r/(o-r);else if(a===qn)p=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===ys)p=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=l,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=h,u[9]=f,u[13]=0,u[2]=0,u[6]=0,u[10]=p,u[14]=m,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=qn,c=!1){let u=this.elements,l=2/(e-t),h=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i),p,m;if(c)p=1/(o-r),m=o/(o-r);else if(a===qn)p=-2/(o-r),m=-(o+r)/(o-r);else if(a===ys)p=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=l,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=h,u[9]=0,u[13]=f,u[2]=0,u[6]=0,u[10]=p,u[14]=m,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};mr.prototype.isMatrix4=!0;var It=mr,gn=new I,we=new It,Il=new I(0,0,0),Ll=new I(1,1,1),Ye=new I,_i=new I,de=new I,go=new It,xo=new Kt,Ce=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],u=i[5],l=i[9],h=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-xt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(xt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-xt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(xt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,u),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,f),this._y=0);break;default:Gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return go.makeRotationFromQuaternion(t),this.setFromRotationMatrix(go,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xo.setFromEuler(this),this.setFromQuaternion(xo,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ce.DEFAULT_ORDER="XYZ";var Zi=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Nl=0,_o=new I,xn=new Kt,Fe=new It,yi=new I,Bn=new I,Dl=new I,Ul=new Kt,yo=new I(1,0,0),vo=new I(0,1,0),bo=new I(0,0,1),Mo={type:"added"},Fl={type:"removed"},_n={type:"childadded",child:null},Or={type:"childremoved",child:null},Ve=class s extends je{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nl++}),this.uuid=Nn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new I,e=new Ce,n=new Kt,i=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new It},normalMatrix:{value:new ft}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xn.setFromAxisAngle(t,e),this.quaternion.multiply(xn),this}rotateOnWorldAxis(t,e){return xn.setFromAxisAngle(t,e),this.quaternion.premultiply(xn),this}rotateX(t){return this.rotateOnAxis(yo,t)}rotateY(t){return this.rotateOnAxis(vo,t)}rotateZ(t){return this.rotateOnAxis(bo,t)}translateOnAxis(t,e){return _o.copy(t).applyQuaternion(this.quaternion),this.position.add(_o.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yo,t)}translateY(t){return this.translateOnAxis(vo,t)}translateZ(t){return this.translateOnAxis(bo,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fe.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?yi.copy(t):yi.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Bn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fe.lookAt(Bn,yi,this.up):Fe.lookAt(yi,Bn,this.up),this.quaternion.setFromRotationMatrix(Fe),i&&(Fe.extractRotation(i.matrixWorld),xn.setFromRotationMatrix(Fe),this.quaternion.premultiply(xn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ft("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mo),_n.child=t,this.dispatchEvent(_n),_n.child=null):Ft("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Fl),Or.child=t,this.dispatchEvent(Or),Or.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fe.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fe.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fe),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mo),_n.child=t,this.dispatchEvent(_n),_n.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bn,t,Dl),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bn,Ul,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let u=0,l=c.length;u<l;u++){let h=c[u];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,u=this.material.length;c<u;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),u=o(t.textures),l=o(t.images),h=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),u.length>0&&(n.textures=u),l.length>0&&(n.images=l),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let c=[];for(let u in a){let l=a[u];delete l.metadata,c.push(l)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ve.DEFAULT_UP=new I(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var kt=class extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}};var oa={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ze={h:0,s:0,l:0},vi={h:0,s:0,l:0};function Br(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var ut=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ot){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Me.workingColorSpace){return this.r=t,this.g=e,this.b=n,Me.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Me.workingColorSpace){if(t=wl(t,1),e=xt(e,0,1),n=xt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Br(o,r,t+1/3),this.g=Br(o,r,t),this.b=Br(o,r,t-1/3)}return Me.colorSpaceToWorking(this,i),this}setStyle(t,e=Ot){function n(r){r!==void 0&&parseFloat(r)<1&&Gt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Gt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Gt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ot){let n=oa[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Gt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ge(t.r),this.g=Ge(t.g),this.b=Ge(t.b),this}copyLinearToSRGB(t){return this.r=En(t.r),this.g=En(t.g),this.b=En(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ot){return Me.workingToColorSpace(oe.copy(this),t),Math.round(xt(oe.r*255,0,255))*65536+Math.round(xt(oe.g*255,0,255))*256+Math.round(xt(oe.b*255,0,255))}getHexString(t=Ot){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(oe.copy(this),e);let n=oe.r,i=oe.g,r=oe.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,u,l=(a+o)/2;if(a===o)c=0,u=0;else{let h=o-a;switch(u=l<=.5?h/(o+a):h/(2-o-a),o){case n:c=(i-r)/h+(i<r?6:0);break;case i:c=(r-n)/h+2;break;case r:c=(n-i)/h+4;break}c/=6}return t.h=c,t.s=u,t.l=l,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(oe.copy(this),e),t.r=oe.r,t.g=oe.g,t.b=oe.b,t}getStyle(t=Ot){Me.workingToColorSpace(oe.copy(this),t);let e=oe.r,n=oe.g,i=oe.b;return t!==Ot?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ze),this.setHSL(Ze.h+t,Ze.s+e,Ze.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ze),t.getHSL(vi);let n=Lr(Ze.h,vi.h,e),i=Lr(Ze.s,vi.s,e),r=Lr(Ze.l,vi.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},oe=new ut;ut.NAMES=oa;var Ae=new I,Oe=new I,zr=new I,Be=new I,yn=new I,vn=new I,So=new I,kr=new I,Gr=new I,Vr=new I,Hr=new Re,Wr=new Re,Xr=new Re,Ke=class s{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Ae.subVectors(t,e),i.cross(Ae);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Ae.subVectors(i,e),Oe.subVectors(n,e),zr.subVectors(t,e);let o=Ae.dot(Ae),a=Ae.dot(Oe),c=Ae.dot(zr),u=Oe.dot(Oe),l=Oe.dot(zr),h=o*u-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(u*c-a*l)*d,p=(o*l-a*c)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Be)===null?!1:Be.x>=0&&Be.y>=0&&Be.x+Be.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,Be)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Be.x),c.addScaledVector(o,Be.y),c.addScaledVector(a,Be.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return Hr.setScalar(0),Wr.setScalar(0),Xr.setScalar(0),Hr.fromBufferAttribute(t,e),Wr.fromBufferAttribute(t,n),Xr.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Hr,r.x),o.addScaledVector(Wr,r.y),o.addScaledVector(Xr,r.z),o}static isFrontFacing(t,e,n,i){return Ae.subVectors(n,e),Oe.subVectors(t,e),Ae.cross(Oe).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ae.subVectors(this.c,this.b),Oe.subVectors(this.a,this.b),Ae.cross(Oe).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;yn.subVectors(i,n),vn.subVectors(r,n),kr.subVectors(t,n);let c=yn.dot(kr),u=vn.dot(kr);if(c<=0&&u<=0)return e.copy(n);Gr.subVectors(t,i);let l=yn.dot(Gr),h=vn.dot(Gr);if(l>=0&&h<=l)return e.copy(i);let d=c*h-l*u;if(d<=0&&c>=0&&l<=0&&c-l>0)return o=c/(c-l),e.copy(n).addScaledVector(yn,o);Vr.subVectors(t,r);let f=yn.dot(Vr),p=vn.dot(Vr);if(p>=0&&f<=p)return e.copy(r);let m=f*u-c*p;if(m<=0&&u>=0&&p<=0)return a=u/(u-p),e.copy(n).addScaledVector(vn,a);let _=l*p-f*h;if(_<=0&&h-l>=0&&f-p>=0)return So.subVectors(r,i),a=(h-l)/(h-l+(f-p)),e.copy(i).addScaledVector(So,a);let b=1/(_+m+d);return o=m*b,a=d*b,e.copy(n).addScaledVector(yn,o).addScaledVector(vn,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Pe=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ee.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ee.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ee.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ee):Ee.fromBufferAttribute(r,o),Ee.applyMatrix4(t.matrixWorld),this.expandByPoint(Ee);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),bi.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),bi.copy(n.boundingBox)),bi.applyMatrix4(t.matrixWorld),this.union(bi)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ee),Ee.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zn),Mi.subVectors(this.max,zn),bn.subVectors(t.a,zn),Mn.subVectors(t.b,zn),Sn.subVectors(t.c,zn),$e.subVectors(Mn,bn),Je.subVectors(Sn,Mn),an.subVectors(bn,Sn);let e=[0,-$e.z,$e.y,0,-Je.z,Je.y,0,-an.z,an.y,$e.z,0,-$e.x,Je.z,0,-Je.x,an.z,0,-an.x,-$e.y,$e.x,0,-Je.y,Je.x,0,-an.y,an.x,0];return!qr(e,bn,Mn,Sn,Mi)||(e=[1,0,0,0,1,0,0,0,1],!qr(e,bn,Mn,Sn,Mi))?!1:(Si.crossVectors($e,Je),e=[Si.x,Si.y,Si.z],qr(e,bn,Mn,Sn,Mi))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ee).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ee).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ze[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ze[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ze[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ze[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ze[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ze[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ze[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ze[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ze),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ze=[new I,new I,new I,new I,new I,new I,new I,new I],Ee=new I,bi=new Pe,bn=new I,Mn=new I,Sn=new I,$e=new I,Je=new I,an=new I,zn=new I,Mi=new I,Si=new I,ln=new I;function qr(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ln.fromArray(s,r);let a=i.x*Math.abs(ln.x)+i.y*Math.abs(ln.y)+i.z*Math.abs(ln.z),c=t.dot(ln),u=e.dot(ln),l=n.dot(ln);if(Math.max(-Math.max(c,u,l),Math.min(c,u,l))>a)return!1}return!0}var Zt=new I,Ti=new nt,Ol=0,ee=class extends je{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ol++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ra,this.updateRanges=[],this.gpuType=Os,this.version=0,this._normalizationScale=t!==void 0?Bs(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ti.fromBufferAttribute(this,e),Ti.applyMatrix3(t),this.setXY(e,Ti.x,Ti.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Zt.fromBufferAttribute(this,e),Zt.applyMatrix3(t),this.setXYZ(e,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Zt.fromBufferAttribute(this,e),Zt.applyMatrix4(t),this.setXYZ(e,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Zt.fromBufferAttribute(this,e),Zt.applyNormalMatrix(t),this.setXYZ(e,Zt.x,Zt.y,Zt.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Zt.fromBufferAttribute(this,e),Zt.transformDirection(t),this.setXYZ(e,Zt.x,Zt.y,Zt.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Al(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):El(t,this.array)}};var $i=class extends ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ji=class extends ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Q=class extends ee{constructor(t,e,n){super(new Float32Array(t),e,n)}},Bl=new Pe,kn=new I,Yr=new I,He=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Bl.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;kn.subVectors(t,this.center);let e=kn.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(kn,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Yr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(kn.copy(t.center).add(Yr)),this.expandByPoint(kn.copy(t.center).sub(Yr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},zl=0,be=new It,Zr=new Ve,Tn=new I,pe=new Pe,Gn=new Pe,Jt=new I,Mt=class s extends je{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zl++}),this.uuid=Nn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bl(t)?Ji:$i)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ft().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return be.makeRotationFromQuaternion(t),this.applyMatrix4(be),this}rotateX(t){return be.makeRotationX(t),this.applyMatrix4(be),this}rotateY(t){return be.makeRotationY(t),this.applyMatrix4(be),this}rotateZ(t){return be.makeRotationZ(t),this.applyMatrix4(be),this}translate(t,e,n){return be.makeTranslation(t,e,n),this.applyMatrix4(be),this}scale(t,e,n){return be.makeScale(t,e,n),this.applyMatrix4(be),this}lookAt(t){return Zr.lookAt(t),Zr.updateMatrix(),this.applyMatrix4(Zr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tn).negate(),this.translate(Tn.x,Tn.y,Tn.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Q(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pe);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];pe.setFromBufferAttribute(r),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,pe.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,pe.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(pe.min),this.boundingBox.expandByPoint(pe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new He);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(pe.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Gn.setFromBufferAttribute(a),this.morphTargetsRelative?(Jt.addVectors(pe.min,Gn.min),pe.expandByPoint(Jt),Jt.addVectors(pe.max,Gn.max),pe.expandByPoint(Jt)):(pe.expandByPoint(Gn.min),pe.expandByPoint(Gn.max))}pe.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Jt.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Jt));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let u=0,l=a.count;u<l;u++)Jt.fromBufferAttribute(a,u),c&&(Tn.fromBufferAttribute(t,u),Jt.add(Tn)),i=Math.max(i,n.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ee(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],u=new Uint8Array(n.count);for(let w=0;w<n.count;w++)a[w]=new I,c[w]=new I;let l=new I,h=new I,d=new I,f=new nt,p=new nt,m=new nt,_=new I,b=new I;function v(w,E,C){u[w]=u[E]=u[C]=1,l.fromBufferAttribute(n,w),h.fromBufferAttribute(n,E),d.fromBufferAttribute(n,C),f.fromBufferAttribute(r,w),p.fromBufferAttribute(r,E),m.fromBufferAttribute(r,C),h.sub(l),d.sub(l),p.sub(f),m.sub(f);let R=1/(p.x*m.y-m.x*p.y);isFinite(R)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(R),b.copy(d).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(R),a[w].add(_),a[E].add(_),a[C].add(_),c[w].add(b),c[E].add(b),c[C].add(b))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let w=0,E=M.length;w<E;++w){let C=M[w],R=C.start,L=C.count;for(let D=R,k=R+L;D<k;D+=3)v(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let g=new I,x=new I,y=new I,S=new I;function T(w){y.fromBufferAttribute(i,w),S.copy(y);let E=a[w];g.copy(E),g.sub(y.multiplyScalar(y.dot(E))).normalize(),x.crossVectors(S,E);let R=x.dot(c[w])<0?-1:1;o.setXYZW(w,g.x,g.y,g.z,R)}for(let w=0,E=n.count;w<E;++w)u[w]&&T(w);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new I,r=new I,o=new I,a=new I,c=new I,u=new I,l=new I,h=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),m=t.getX(d+1),_=t.getX(d+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,_),l.subVectors(o,r),h.subVectors(i,r),l.cross(h),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),u.fromBufferAttribute(n,_),a.add(l),c.add(l),u.add(l),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(_,u.x,u.y,u.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),l.subVectors(o,r),h.subVectors(i,r),l.cross(h),n.setXYZ(d+0,l.x,l.y,l.z),n.setXYZ(d+1,l.x,l.y,l.z),n.setXYZ(d+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Jt.fromBufferAttribute(t,e),Jt.normalize(),t.setXYZ(e,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function t(a,c){let u=a.array,l=a.itemSize,h=a.normalized,d=new u.constructor(c.length*l),f=0,p=0;for(let m=0,_=c.length;m<_;m++){a.isInterleavedBufferAttribute?f=c[m]*a.data.stride+a.offset:f=c[m]*l;for(let b=0;b<l;b++)d[p++]=u[f++]}return new ee(d,l,h)}if(this.index===null)return Gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],u=t(c,n);e.setAttribute(a,u)}let r=this.morphAttributes;for(let a in r){let c=[],u=r[a];for(let l=0,h=u.length;l<h;l++){let d=u[l],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let u=o[a];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let u in c)c[u]!==void 0&&(t[u]=c[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let u=n[c];t.data.attributes[c]=u.toJSON(t.data)}let i={},r=!1;for(let c in this.morphAttributes){let u=this.morphAttributes[c],l=[];for(let h=0,d=u.length;h<d;h++){let f=u[h];l.push(f.toJSON(t.data))}l.length>0&&(i[c]=l,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let u in i){let l=i[u];this.setAttribute(u,l.clone(e))}let r=t.morphAttributes;for(let u in r){let l=[],h=r[u];for(let d=0,f=h.length;d<f;d++)l.push(h[d].clone(e));this.morphAttributes[u]=l}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let u=0,l=o.length;u<l;u++){let h=o[u];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var $r=new I,kl=new I,Gl=new ft,Ki=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=$r.subVectors(n,e).cross(kl.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta($r),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Gl.getNormalMatrix(t),i=this.coplanarPoint($r).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Vl=0,Kn=class extends je{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vl++}),this.uuid=Nn(),this.name="",this.type="Material",this.blending=Wo,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qo,this.blendDst=Yo,this.blendEquation=Xo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ut(0,0,0),this.blendAlpha=0,this.depthFunc=Hi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ia,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gi,this.stencilZFail=Gi,this.stencilZPass=Gi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Gt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Gt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ut().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ki().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new nt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new nt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ke=new I,Jr=new I,wi=new I,Ai=new I,jn=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ke)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ke.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ke.copy(this.origin).addScaledVector(this.direction,e),ke.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Jr.copy(t).add(e).multiplyScalar(.5),wi.copy(e).sub(t).normalize(),Ai.copy(this.origin).sub(Jr);let r=t.distanceTo(e)*.5,o=-this.direction.dot(wi),a=Ai.dot(this.direction),c=-Ai.dot(wi),u=Ai.lengthSq(),l=Math.abs(1-o*o),h,d,f,p;if(l>0)if(h=o*c-a,d=o*a-c,p=r*l,h>=0)if(d>=-p)if(d<=p){let m=1/l;h*=m,d*=m,f=h*(h+o*d+2*a)+d*(o*h+d+2*c)+u}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+u;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+u;else d<=-p?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+u):d<=p?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+u):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+u);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Jr).addScaledVector(wi,d),f}intersectSphere(t,e){if(t.radius<0)return null;ke.subVectors(t.center,this.origin);let n=ke.dot(this.direction),i=ke.dot(ke)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c,u=1/this.direction.x,l=1/this.direction.y,h=1/this.direction.z,d=this.origin;return u>=0?(n=(t.min.x-d.x)*u,i=(t.max.x-d.x)*u):(n=(t.max.x-d.x)*u,i=(t.min.x-d.x)*u),l>=0?(r=(t.min.y-d.y)*l,o=(t.max.y-d.y)*l):(r=(t.max.y-d.y)*l,o=(t.min.y-d.y)*l),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(t.min.z-d.z)*h,c=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,c=(t.min.z-d.z)*h),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ke)!==null}intersectTriangle(t,e,n,i,r){let o=this.origin,a=this.direction,c=a.x,u=a.y,l=a.z,h=t.x-o.x,d=t.y-o.y,f=t.z-o.z,p=e.x-o.x,m=e.y-o.y,_=e.z-o.z,b=n.x-o.x,v=n.y-o.y,M=n.z-o.z,g=Math.abs(c),x=Math.abs(u),y=Math.abs(l),S,T,w,E,C,R,L,D,k,A,U,N;if(g>=x&&g>=y?(w=c,R=h,k=p,N=b,c>=0?(S=u,T=l,E=d,C=f,L=m,D=_,A=v,U=M):(S=l,T=u,E=f,C=d,L=_,D=m,A=M,U=v)):x>=y?(w=u,R=d,k=m,N=v,u>=0?(S=l,T=c,E=f,C=h,L=_,D=p,A=M,U=b):(S=c,T=l,E=h,C=f,L=p,D=_,A=b,U=M)):(w=l,R=f,k=_,N=M,l>=0?(S=c,T=u,E=h,C=d,L=p,D=m,A=b,U=v):(S=u,T=c,E=d,C=h,L=m,D=p,A=v,U=b)),w===0)return null;let P=S/w,Z=T/w,j=1/w,rt=E-P*R,H=C-Z*R,lt=L-P*k,ct=D-Z*k,Ut=A-P*N,wt=U-Z*N,_t=Ut*ct-wt*lt,Bt=rt*wt-H*Ut,fe=lt*H-ct*rt;if(i){if(_t<0||Bt<0||fe<0)return null}else if((_t<0||Bt<0||fe<0)&&(_t>0||Bt>0||fe>0))return null;let Nt=_t+Bt+fe;if(Nt===0)return null;let re=j*(_t*R+Bt*k+fe*N);return(Nt>0?re<0:re>0)?null:this.at(re/Nt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},hn=class extends Kn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ce,this.combine=Rs,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},To=new It,cn=new jn,Ei=new He,wo=new I,Ri=new I,Ci=new I,Pi=new I,Kr=new I,Ii=new I,Ao=new I,Li=new I,St=class extends Ve{constructor(t=new Mt,e=new hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){Ii.set(0,0,0);for(let c=0,u=r.length;c<u;c++){let l=a[c],h=r[c];l!==0&&(Kr.fromBufferAttribute(h,t),o?Ii.addScaledVector(Kr,l):Ii.addScaledVector(Kr.sub(e),l))}e.add(Ii)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ei.copy(n.boundingSphere),Ei.applyMatrix4(r),cn.copy(t.ray).recast(t.near),!(Ei.containsPoint(cn.origin)===!1&&(cn.intersectSphere(Ei,wo)===null||cn.origin.distanceToSquared(wo)>(t.far-t.near)**2))&&(To.copy(r).invert(),cn.copy(t.ray).applyMatrix4(To),!(n.boundingBox!==null&&cn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,cn)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,u=r.attributes.uv,l=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,m=d.length;p<m;p++){let _=d[p],b=o[_.materialIndex],v=Math.max(_.start,f.start),M=Math.min(a.count,Math.min(_.start+_.count,f.start+f.count));for(let g=v,x=M;g<x;g+=3){let y=a.getX(g),S=a.getX(g+1),T=a.getX(g+2);i=Ni(this,b,t,n,u,l,h,y,S,T),i&&(i.faceIndex=Math.floor(g/3),i.face.materialIndex=_.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),m=Math.min(a.count,f.start+f.count);for(let _=p,b=m;_<b;_+=3){let v=a.getX(_),M=a.getX(_+1),g=a.getX(_+2);i=Ni(this,o,t,n,u,l,h,v,M,g),i&&(i.faceIndex=Math.floor(_/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,m=d.length;p<m;p++){let _=d[p],b=o[_.materialIndex],v=Math.max(_.start,f.start),M=Math.min(c.count,Math.min(_.start+_.count,f.start+f.count));for(let g=v,x=M;g<x;g+=3){let y=g,S=g+1,T=g+2;i=Ni(this,b,t,n,u,l,h,y,S,T),i&&(i.faceIndex=Math.floor(g/3),i.face.materialIndex=_.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),m=Math.min(c.count,f.start+f.count);for(let _=p,b=m;_<b;_+=3){let v=_,M=_+1,g=_+2;i=Ni(this,o,t,n,u,l,h,v,M,g),i&&(i.faceIndex=Math.floor(_/3),e.push(i))}}}};function Hl(s,t,e,n,i,r,o,a){let c;if(t.side===gr?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===ci,a),c===null)return null;Li.copy(a),Li.applyMatrix4(s.matrixWorld);let u=e.ray.origin.distanceTo(Li);return u<e.near||u>e.far?null:{distance:u,point:Li.clone(),object:s}}function Ni(s,t,e,n,i,r,o,a,c,u){s.getVertexPosition(a,Ri),s.getVertexPosition(c,Ci),s.getVertexPosition(u,Pi);let l=Hl(s,t,e,n,Ri,Ci,Pi,Ao);if(l){let h=new I;Ke.getBarycoord(Ao,Ri,Ci,Pi,h),i&&(l.uv=Ke.getInterpolatedAttribute(i,a,c,u,h,new nt)),r&&(l.uv1=Ke.getInterpolatedAttribute(r,a,c,u,h,new nt)),o&&(l.normal=Ke.getInterpolatedAttribute(o,a,c,u,h,new I),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let d={a,b:c,c:u,normal:new I,materialIndex:0};Ke.getNormal(Ri,Ci,Pi,d.normal),l.face=d,l.barycoord=h}return l}var Vn=new Re,Eo=new Re,Ro=new Re,Wl=new Re,Co=new It,Di=new I,jr=new He,Po=new It,Qr=new jn,Qn=class extends St{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=us,this.bindMatrix=new It,this.bindMatrixInverse=new It,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Pe),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Di),this.boundingBox.expandByPoint(Di)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new He),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Di),this.boundingSphere.expandByPoint(Di)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jr.copy(this.boundingSphere),jr.applyMatrix4(i),t.ray.intersectsSphere(jr)!==!1&&(Po.copy(i).invert(),Qr.copy(t.ray).applyMatrix4(Po),!(this.boundingBox!==null&&Qr.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Qr)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Re,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===us?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Jo?this.bindMatrixInverse.copy(this.bindMatrix).invert():Gt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;Eo.fromBufferAttribute(i.attributes.skinIndex,t),Ro.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(Vn.copy(e),e.set(0,0,0,0)):(Vn.set(e.x,e.y,e.z,1),e.set(0,0,0)),Vn.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Ro.getComponent(r);if(o!==0){let a=Eo.getComponent(r);Co.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Wl.copy(Vn).applyMatrix4(Co),o)}}return e.isVector4&&(e.w=Vn.w),e.applyMatrix4(this.bindMatrixInverse)}};var ji=class extends Le{constructor(t=null,e=1,n=1,i,r,o,a,c,u=fs,l=fs,h,d){super(null,o,a,c,u,l,i,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rn=class extends ee{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},wn=new It,Io=new It,Ui=[],Lo=new Pe,Xl=new It,Hn=new St,Wn=new He,Cn=class extends St{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Rn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Xl)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Pe),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,wn),Lo.copy(t.boundingBox).applyMatrix4(wn),this.boundingBox.union(Lo)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new He),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,wn),Wn.copy(t.boundingSphere).applyMatrix4(wn),this.boundingSphere.union(Wn)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Hn.geometry=this.geometry,Hn.material=this.material,Hn.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wn.copy(this.boundingSphere),Wn.applyMatrix4(n),t.ray.intersectsSphere(Wn)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,wn),Io.multiplyMatrices(n,wn),Hn.matrixWorld=Io,Hn.raycast(t,Ui);for(let o=0,a=Ui.length;o<a;o++){let c=Ui[o];c.instanceId=r,c.object=this,e.push(c)}Ui.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Rn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ji(new Float32Array(i*this.count),i,this.count,ea,Os));let r=this.morphTexture.source.data.data,o=0;for(let u=0;u<n.length;u++)o+=n[u];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}};var Ie=class extends Le{constructor(t,e,n,i,r,o,a,c,u){super(t,e,n,i,r,o,a,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Et=class s extends Mt{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],u=[],l=[],h=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Q(u,3)),this.setAttribute("normal",new Q(l,3)),this.setAttribute("uv",new Q(h,2));function p(m,_,b,v,M,g,x,y,S,T,w){let E=g/S,C=x/T,R=g/2,L=x/2,D=y/2,k=S+1,A=T+1,U=0,N=0,P=new I;for(let Z=0;Z<A;Z++){let j=Z*C-L;for(let rt=0;rt<k;rt++){let H=rt*E-R;P[m]=H*v,P[_]=j*M,P[b]=D,u.push(P.x,P.y,P.z),P[m]=0,P[_]=0,P[b]=y>0?1:-1,l.push(P.x,P.y,P.z),h.push(rt/S),h.push(1-Z/T),U+=1}}for(let Z=0;Z<T;Z++)for(let j=0;j<S;j++){let rt=d+j+k*Z,H=d+j+k*(Z+1),lt=d+(j+1)+k*(Z+1),ct=d+(j+1)+k*Z;c.push(rt,H,ct),c.push(H,lt,ct),N+=6}a.addGroup(f,N,w),f+=N,d+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Vt=class s extends Mt{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let u=this;i=Math.floor(i),r=Math.floor(r);let l=[],h=[],d=[],f=[],p=0,m=[],_=n/2,b=0;v(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(l),this.setAttribute("position",new Q(h,3)),this.setAttribute("normal",new Q(d,3)),this.setAttribute("uv",new Q(f,2));function v(){let g=new I,x=new I,y=0,S=(e-t)/n;for(let T=0;T<=r;T++){let w=[],E=T/r,C=E*(e-t)+t;for(let R=0;R<=i;R++){let L=R/i,D=L*c+a,k=Math.sin(D),A=Math.cos(D);x.x=C*k,x.y=-E*n+_,x.z=C*A,h.push(x.x,x.y,x.z),g.set(k,S,A).normalize(),d.push(g.x,g.y,g.z),f.push(L,1-E),w.push(p++)}m.push(w)}for(let T=0;T<i;T++)for(let w=0;w<r;w++){let E=m[w][T],C=m[w+1][T],R=m[w+1][T+1],L=m[w][T+1];(t>0||w!==0)&&(l.push(E,C,L),y+=3),(e>0||w!==r-1)&&(l.push(C,R,L),y+=3)}u.addGroup(b,y,0),b+=y}function M(g){let x=p,y=new nt,S=new I,T=0,w=g===!0?t:e,E=g===!0?1:-1;for(let R=1;R<=i;R++)h.push(0,_*E,0),d.push(0,E,0),f.push(.5,.5),p++;let C=p;for(let R=0;R<=i;R++){let D=R/i*c+a,k=Math.cos(D),A=Math.sin(D);S.x=w*A,S.y=_*E,S.z=w*k,h.push(S.x,S.y,S.z),d.push(0,E,0),y.x=k*.5+.5,y.y=A*.5*E+.5,f.push(y.x,y.y),p++}for(let R=0;R<i;R++){let L=x+R,D=C+R;g===!0?l.push(D,D+1,L):l.push(D+1,D,L),T+=3}u.addGroup(b,T,g===!0?1:2),b+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ge=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Gt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,u;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),u=n[i]-o,u<0)a=i+1;else if(u>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let l=n[i],d=n[i+1]-l,f=(o-l)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new nt:new I);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new I,i=[],r=[],o=[],a=new I,c=new It;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new I)}r[0]=new I,o[0]=new I;let u=Number.MAX_VALUE,l=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);l<=u&&(u=l,n.set(1,0,0)),h<=u&&(u=h,n.set(0,1,0)),d<=u&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(xt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,p))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(xt(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Pn=class extends ge{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new nt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let l=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,f=u-this.aY;c=d*l-f*h+this.aX,u=d*h+f*l+this.aY}return n.set(c,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Qi=class extends Pn{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function zs(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,u){i(o,a,u*(a-r),u*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,u,l,h){let d=(o-r)/u-(a-r)/(u+l)+(a-o)/l,f=(a-o)/l-(c-o)/(l+h)+(c-a)/h;d*=l,f*=l,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var No=new I,Do=new I,ts=new zs,es=new zs,ns=new zs,tr=class extends ge{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new I){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let u,l;this.closed||a>0?u=i[(a-1)%r]:(Do.subVectors(i[0],i[1]).add(i[0]),u=Do);let h=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?l=i[(a+2)%r]:(No.subVectors(i[r-1],i[r-2]).add(i[r-1]),l=No),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(u.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(l),f);m<1e-4&&(m=1),p<1e-4&&(p=m),_<1e-4&&(_=m),ts.initNonuniformCatmullRom(u.x,h.x,d.x,l.x,p,m,_),es.initNonuniformCatmullRom(u.y,h.y,d.y,l.y,p,m,_),ns.initNonuniformCatmullRom(u.z,h.z,d.z,l.z,p,m,_)}else this.curveType==="catmullrom"&&(ts.initCatmullRom(u.x,h.x,d.x,l.x,this.tension),es.initCatmullRom(u.y,h.y,d.y,l.y,this.tension),ns.initCatmullRom(u.z,h.z,d.z,l.z,this.tension));return n.set(ts.calc(c),es.calc(c),ns.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new I().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Uo(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*s+e}function ql(s,t){let e=1-s;return e*e*t}function Yl(s,t){return 2*(1-s)*s*t}function Zl(s,t){return s*s*t}function Zn(s,t,e,n){return ql(s,t)+Yl(s,e)+Zl(s,n)}function $l(s,t){let e=1-s;return e*e*e*t}function Jl(s,t){let e=1-s;return 3*e*e*s*t}function Kl(s,t){return 3*(1-s)*s*s*t}function jl(s,t){return s*s*s*t}function $n(s,t,e,n,i){return $l(s,t)+Jl(s,e)+Kl(s,n)+jl(s,i)}var ti=class extends ge{constructor(t=new nt,e=new nt,n=new nt,i=new nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new nt){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set($n(t,i.x,r.x,o.x,a.x),$n(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},er=class extends ge{constructor(t=new I,e=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new I){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set($n(t,i.x,r.x,o.x,a.x),$n(t,i.y,r.y,o.y,a.y),$n(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ei=class extends ge{constructor(t=new nt,e=new nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new nt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nr=class extends ge{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ni=class extends ge{constructor(t=new nt,e=new nt,n=new nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new nt){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Zn(t,i.x,r.x,o.x),Zn(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ir=class extends ge{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Zn(t,i.x,r.x,o.x),Zn(t,i.y,r.y,o.y),Zn(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ii=class extends ge{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new nt){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],u=i[o],l=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(Uo(a,c.x,u.x,l.x,h.x),Uo(a,c.y,u.y,l.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new nt().fromArray(i))}return this}},bs=Object.freeze({__proto__:null,ArcCurve:Qi,CatmullRomCurve3:tr,CubicBezierCurve:ti,CubicBezierCurve3:er,EllipseCurve:Pn,LineCurve:ei,LineCurve3:nr,QuadraticBezierCurve:ni,QuadraticBezierCurve3:ir,SplineCurve:ii}),rr=class extends ge{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bs[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),u=c===0?0:1-o/c;return a.getPointAt(u,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let u=0;u<c.length;u++){let l=c[u];n&&n.equals(l)||(e.push(l),n=l)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new bs[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},ri=class extends rr{constructor(t){super(),this.type="Path",this.currentPoint=new nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ei(this.currentPoint.clone(),new nt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new ni(this.currentPoint.clone(),new nt(t,e),new nt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new ti(this.currentPoint.clone(),new nt(t,e),new nt(n,i),new nt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ii(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,c){let u=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(t+u,e+l,n,i,r,o,a,c),this}absellipse(t,e,n,i,r,o,a,c){let u=new Pn(t,e,n,i,r,o,a,c);if(this.curves.length>0){let h=u.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(u);let l=u.getPoint(1);return this.currentPoint.copy(l),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ne=class extends ri{constructor(t){super(t),this.uuid=Nn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new ri().fromJSON(i))}return this}};function Ql(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=aa(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,u;if(n&&(r=rc(s,t,r,e)),s.length>80*e){a=s[0],c=s[1];let l=a,h=c;for(let d=e;d<i;d+=e){let f=s[d],p=s[d+1];f<a&&(a=f),p<c&&(c=p),f>l&&(l=f),p>h&&(h=p)}u=Math.max(l-a,h-c),u=u!==0?32767/u:0}return si(r,o,e,a,c,u,0),o}function aa(s,t,e,n,i){let r;if(i===mc(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=Fo(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Fo(o/n|0,s[o],s[o+1],r);return r&&In(r,r.next)&&(ai(r),r=r.next),r}function fn(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(In(e,e.next)||zt(e.prev,e,e.next)===0)){if(ai(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function si(s,t,e,n,i,r,o){if(!s)return;!o&&r&&cc(s,n,i,r);let a=s;for(;s.prev!==s.next;){let c=s.prev,u=s.next;if(r?ec(s,n,i,r):tc(s)){t.push(c.i,s.i,u.i),ai(s),s=u.next,a=u.next;continue}if(s=u,s===a){o?o===1?(s=nc(fn(s),t),si(s,t,e,n,i,r,2)):o===2&&ic(s,t,e,n,i,r):si(fn(s),t,e,n,i,r,1);break}}}function tc(s){let t=s.prev,e=s,n=s.next;if(zt(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,c=e.y,u=n.y,l=Math.min(i,r,o),h=Math.min(a,c,u),d=Math.max(i,r,o),f=Math.max(a,c,u),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=h&&p.y<=f&&Yn(i,a,r,c,o,u,p.x,p.y)&&zt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ec(s,t,e,n){let i=s.prev,r=s,o=s.next;if(zt(i,r,o)>=0)return!1;let a=i.x,c=r.x,u=o.x,l=i.y,h=r.y,d=o.y,f=Math.min(a,c,u),p=Math.min(l,h,d),m=Math.max(a,c,u),_=Math.max(l,h,d),b=Ms(f,p,t,e,n),v=Ms(m,_,t,e,n),M=s.prevZ,g=s.nextZ;for(;M&&M.z>=b&&g&&g.z<=v;){if(M.x>=f&&M.x<=m&&M.y>=p&&M.y<=_&&M!==i&&M!==o&&Yn(a,l,c,h,u,d,M.x,M.y)&&zt(M.prev,M,M.next)>=0||(M=M.prevZ,g.x>=f&&g.x<=m&&g.y>=p&&g.y<=_&&g!==i&&g!==o&&Yn(a,l,c,h,u,d,g.x,g.y)&&zt(g.prev,g,g.next)>=0))return!1;g=g.nextZ}for(;M&&M.z>=b;){if(M.x>=f&&M.x<=m&&M.y>=p&&M.y<=_&&M!==i&&M!==o&&Yn(a,l,c,h,u,d,M.x,M.y)&&zt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;g&&g.z<=v;){if(g.x>=f&&g.x<=m&&g.y>=p&&g.y<=_&&g!==i&&g!==o&&Yn(a,l,c,h,u,d,g.x,g.y)&&zt(g.prev,g,g.next)>=0)return!1;g=g.nextZ}return!0}function nc(s,t){let e=s;do{let n=e.prev,i=e.next.next;!In(n,i)&&ca(n,e,e.next,i)&&oi(n,i)&&oi(i,n)&&(t.push(n.i,e.i,i.i),ai(e),ai(e.next),e=s=i),e=e.next}while(e!==s);return fn(e)}function ic(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&fc(o,a)){let c=ua(o,a);o=fn(o,o.next),c=fn(c,c.next),si(o,t,e,n,i,r,0),si(c,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function rc(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:s.length,u=aa(s,a,c,n,!1);u===u.next&&(u.steiner=!0),i.push(hc(u))}i.sort(sc);for(let r=0;r<i.length;r++)e=oc(i[r],e);return e}function sc(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function oc(s,t){let e=ac(s,t);if(!e)return t;let n=ua(e,s);return fn(n,n.next),fn(e,e.next)}function ac(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(In(s,e))return e;do{if(In(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let h=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,u=o.y,l=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&la(i<u?n:r,i,c,u,i<u?r:n,i,e.x,e.y)){let h=Math.abs(i-e.y)/(n-e.x);oi(e,s)&&(h<l||h===l&&(e.x>o.x||e.x===o.x&&lc(o,e)))&&(o=e,l=h)}e=e.next}while(e!==a);return o}function lc(s,t){return zt(s.prev,s,t.prev)<0&&zt(t.next,s,s.next)<0}function cc(s,t,e,n){let i=s;do i.z===0&&(i.z=Ms(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,uc(i)}function uc(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let u=0;u<e&&(a++,o=o.nextZ,!!o);u++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function Ms(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function hc(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function la(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Yn(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&la(s,t,e,n,i,r,o,a)}function fc(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!dc(s,t)&&(oi(s,t)&&oi(t,s)&&pc(s,t)&&(zt(s.prev,s,t.prev)||zt(s,t.prev,t))||In(s,t)&&zt(s.prev,s,s.next)>0&&zt(t.prev,t,t.next)>0)}function zt(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function In(s,t){return s.x===t.x&&s.y===t.y}function ca(s,t,e,n){let i=Oi(zt(s,t,e)),r=Oi(zt(s,t,n)),o=Oi(zt(e,n,s)),a=Oi(zt(e,n,t));return!!(i!==r&&o!==a||i===0&&Fi(s,e,t)||r===0&&Fi(s,n,t)||o===0&&Fi(e,s,n)||a===0&&Fi(e,t,n))}function Fi(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Oi(s){return s>0?1:s<0?-1:0}function dc(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&ca(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function oi(s,t){return zt(s.prev,s,s.next)<0?zt(s,t,s.next)>=0&&zt(s,s.prev,t)>=0:zt(s,t,s.prev)<0||zt(s,s.next,t)<0}function pc(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function ua(s,t){let e=Ss(s.i,s.x,s.y),n=Ss(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Fo(s,t,e,n){let i=Ss(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ai(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Ss(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function mc(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Ts=class{static triangulate(t,e,n=2){return Ql(t,e,n)}},un=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Oo(t),Bo(n,t);let o=t.length;e.forEach(Oo);for(let c=0;c<e.length;c++)i.push(o),o+=e[c].length,Bo(n,e[c]);let a=Ts.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Oo(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Bo(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var We=class s extends Mt{constructor(t=new Ne([new nt(.5,.5),new nt(-.5,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,c=t.length;a<c;a++){let u=t[a];o(u)}this.setAttribute("position",new Q(i,3)),this.setAttribute("uv",new Q(r,2)),this.computeVertexNormals();function o(a){let c=[],u=e.curveSegments!==void 0?e.curveSegments:12,l=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,_=e.bevelSegments!==void 0?e.bevelSegments:3,b=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:gc,M,g=!1,x,y,S,T;if(b){M=b.getSpacedPoints(l),g=!0,d=!1;let B=b.isCatmullRomCurve3?b.closed:!1;x=b.computeFrenetFrames(l,B),y=new I,S=new I,T=new I}d||(_=0,f=0,p=0,m=0);let w=a.extractPoints(u),E=w.shape,C=w.holes;if(!un.isClockWise(E)){E=E.reverse();for(let B=0,O=C.length;B<O;B++){let F=C[B];un.isClockWise(F)&&(C[B]=F.reverse())}}function L(B){let F=10000000000000001e-36,z=B[0];for(let G=1;G<=B.length;G++){let X=G%B.length,V=B[X],Y=V.x-z.x,q=V.y-z.y,$=Y*Y+q*q,J=Math.max(Math.abs(V.x),Math.abs(V.y),Math.abs(z.x),Math.abs(z.y)),ot=F*J*J;if($<=ot){B.splice(X,1),G--;continue}z=V}}L(E),C.forEach(L);let D=C.length,k=E;for(let B=0;B<D;B++){let O=C[B];E=E.concat(O)}function A(B,O,F){return O||Ft("ExtrudeGeometry: vec does not exist"),B.clone().addScaledVector(O,F)}let U=E.length;function N(B,O,F){let z,G,X,V=B.x-O.x,Y=B.y-O.y,q=F.x-B.x,$=F.y-B.y,J=V*V+Y*Y,ot=V*$-Y*q;if(Math.abs(ot)>Number.EPSILON){let K=Math.sqrt(J),gt=Math.sqrt(q*q+$*$),ht=O.x-Y/K,bt=O.y+V/K,yt=F.x-$/gt,st=F.y+q/gt,Rt=((yt-ht)*$-(st-bt)*q)/(V*$-Y*q);z=ht+V*Rt-B.x,G=bt+Y*Rt-B.y;let Xt=z*z+G*G;if(Xt<=2)return new nt(z,G);X=Math.sqrt(Xt/2)}else{let K=!1;V>Number.EPSILON?q>Number.EPSILON&&(K=!0):V<-Number.EPSILON?q<-Number.EPSILON&&(K=!0):Math.sign(Y)===Math.sign($)&&(K=!0),K?(z=-Y,G=V,X=Math.sqrt(J)):(z=V,G=Y,X=Math.sqrt(J/2))}return new nt(z/X,G/X)}let P=[];for(let B=0,O=k.length,F=O-1,z=B+1;B<O;B++,F++,z++)F===O&&(F=0),z===O&&(z=0),P[B]=N(k[B],k[F],k[z]);let Z=[],j,rt=P.concat();for(let B=0,O=D;B<O;B++){let F=C[B];j=[];for(let z=0,G=F.length,X=G-1,V=z+1;z<G;z++,X++,V++)X===G&&(X=0),V===G&&(V=0),j[z]=N(F[z],F[X],F[V]);Z.push(j),rt=rt.concat(j)}let H;if(_===0)H=un.triangulateShape(k,C);else{let B=[],O=[];for(let F=0;F<_;F++){let z=F/_,G=f*Math.cos(z*Math.PI/2),X=p*Math.sin(z*Math.PI/2)+m;for(let V=0,Y=k.length;V<Y;V++){let q=A(k[V],P[V],X);Bt(q.x,q.y,-G),z===0&&B.push(q)}for(let V=0,Y=D;V<Y;V++){let q=C[V];j=Z[V];let $=[];for(let J=0,ot=q.length;J<ot;J++){let K=A(q[J],j[J],X);Bt(K.x,K.y,-G),z===0&&$.push(K)}z===0&&O.push($)}}H=un.triangulateShape(B,O)}let lt=H.length,ct=p+m;for(let B=0;B<U;B++){let O=d?A(E[B],rt[B],ct):E[B];g?(S.copy(x.normals[0]).multiplyScalar(O.x),y.copy(x.binormals[0]).multiplyScalar(O.y),T.copy(M[0]).add(S).add(y),Bt(T.x,T.y,T.z)):Bt(O.x,O.y,0)}for(let B=1;B<=l;B++)for(let O=0;O<U;O++){let F=d?A(E[O],rt[O],ct):E[O];g?(S.copy(x.normals[B]).multiplyScalar(F.x),y.copy(x.binormals[B]).multiplyScalar(F.y),T.copy(M[B]).add(S).add(y),Bt(T.x,T.y,T.z)):Bt(F.x,F.y,h/l*B)}for(let B=_-1;B>=0;B--){let O=B/_,F=f*Math.cos(O*Math.PI/2),z=p*Math.sin(O*Math.PI/2)+m;for(let G=0,X=k.length;G<X;G++){let V=A(k[G],P[G],z);Bt(V.x,V.y,h+F)}for(let G=0,X=C.length;G<X;G++){let V=C[G];j=Z[G];for(let Y=0,q=V.length;Y<q;Y++){let $=A(V[Y],j[Y],z);g?Bt($.x,$.y+M[l-1].y,M[l-1].x+F):Bt($.x,$.y,h+F)}}}Ut(),wt();function Ut(){let B=i.length/3;if(d){let O=0,F=U*O;for(let z=0;z<lt;z++){let G=H[z];fe(G[2]+F,G[1]+F,G[0]+F)}O=l+_*2,F=U*O;for(let z=0;z<lt;z++){let G=H[z];fe(G[0]+F,G[1]+F,G[2]+F)}}else{for(let O=0;O<lt;O++){let F=H[O];fe(F[2],F[1],F[0])}for(let O=0;O<lt;O++){let F=H[O];fe(F[0]+U*l,F[1]+U*l,F[2]+U*l)}}n.addGroup(B,i.length/3-B,0)}function wt(){let B=i.length/3,O=0;_t(k,O),O+=k.length;for(let F=0,z=C.length;F<z;F++){let G=C[F];_t(G,O),O+=G.length}n.addGroup(B,i.length/3-B,1)}function _t(B,O){let F=B.length;for(;--F>=0;){let z=F,G=F-1;G<0&&(G=B.length-1);for(let X=0,V=l+_*2;X<V;X++){let Y=U*X,q=U*(X+1),$=O+z+Y,J=O+G+Y,ot=O+G+q,K=O+z+q;Nt($,J,ot,K)}}}function Bt(B,O,F){c.push(B),c.push(O),c.push(F)}function fe(B,O,F){re(B),re(O),re(F);let z=i.length/3,G=v.generateTopUV(n,i,z-3,z-2,z-1);et(G[0]),et(G[1]),et(G[2])}function Nt(B,O,F,z){re(B),re(O),re(z),re(O),re(F),re(z);let G=i.length/3,X=v.generateSideWallUV(n,i,G-6,G-3,G-2,G-1);et(X[0]),et(X[1]),et(X[3]),et(X[1]),et(X[2]),et(X[3])}function re(B){i.push(c[B*3+0]),i.push(c[B*3+1]),i.push(c[B*3+2])}function et(B){r.push(B.x),r.push(B.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return xc(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new bs[i.type]().fromJSON(i)),new s(n,t.options)}},gc={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],u=t[i*3],l=t[i*3+1];return[new nt(r,o),new nt(a,c),new nt(u,l)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],u=t[n*3],l=t[n*3+1],h=t[n*3+2],d=t[i*3],f=t[i*3+1],p=t[i*3+2],m=t[r*3],_=t[r*3+1],b=t[r*3+2];return Math.abs(a-l)<Math.abs(o-u)?[new nt(o,1-c),new nt(u,1-h),new nt(d,1-p),new nt(m,1-b)]:[new nt(a,1-c),new nt(l,1-h),new nt(f,1-p),new nt(_,1-b)]}};function xc(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var De=class s extends Mt{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),u=a+1,l=c+1,h=t/a,d=e/c,f=[],p=[],m=[],_=[];for(let b=0;b<l;b++){let v=b*d-o;for(let M=0;M<u;M++){let g=M*h-r;p.push(g,-v,0),m.push(0,0,1),_.push(M/a),_.push(1-b/c)}}for(let b=0;b<c;b++)for(let v=0;v<a;v++){let M=v+u*b,g=v+u*(b+1),x=v+1+u*(b+1),y=v+1+u*b;f.push(M,g,y),f.push(g,x,y)}this.setIndex(f),this.setAttribute("position",new Q(p,3)),this.setAttribute("normal",new Q(m,3)),this.setAttribute("uv",new Q(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};function ha(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(zo(i))i.isRenderTargetTexture?(Gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(zo(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function ae(s){let t={};for(let e=0;e<s.length;e++){let n=ha(s[e]);for(let i in n)t[i]=n[i]}return t}function zo(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}var qt=class extends Kn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=na,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ce,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function An(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Bi(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Qe=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},sr=class extends Qe{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ps,endingEnd:ps}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case ms:r=t,a=2*e-n;break;case gs:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ms:o=t,c=2*n-e;break;case gs:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let u=(n-e)*.5,l=this.valueSize;this._weightPrev=u/(e-a),this._weightNext=u/(c-n),this._offsetPrev=r*l,this._offsetNext=o*l}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,u=c-a,l=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),m=p*p,_=m*p,b=-d*_+2*d*m-d*p,v=(1+d)*_+(-1.5-2*d)*m+(-.5+d)*p+1,M=(-1-f)*_+(1.5+f)*m+.5*p,g=f*_-f*m;for(let x=0;x!==a;++x)r[x]=b*o[l+x]+v*o[u+x]+M*o[c+x]+g*o[h+x];return r}},or=class extends Qe{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,u=c-a,l=(n-e)/(i-e),h=1-l;for(let d=0;d!==a;++d)r[d]=o[u+d]*h+o[c+d]*l;return r}},ar=class extends Qe{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},lr=class extends Qe{interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,u=c-a,l=this.inTangents,h=this.outTangents;if(!l||!h){let p=(n-e)/(i-e),m=1-p;for(let _=0;_!==a;++_)r[_]=o[u+_]*m+o[c+_]*p;return r}let d=a*2,f=t-1;for(let p=0;p!==a;++p){let m=o[u+p],_=o[c+p],b=f*d+p*2,v=h[b],M=h[b+1],g=t*d+p*2,x=l[g],y=l[g+1],S=yc(n,e,v,x,i);r[p]=fa(S,m,M,y,_)}return r}};function fa(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function _c(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function yc(s,t,e,n,i){let r=(s-t)/(i-t);for(let o=0;o<8;o++){let a=fa(r,t,e,n,i)-s;if(Math.abs(a)<1e-10)break;let c=_c(r,t,e,n,i);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var xe=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=An(e,this.TimeBufferType),this.values=An(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:An(t.times,Array),values:An(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Bi(t.settings)&&(n.settings={inTangents:An(t.settings.inTangents,Array),outTangents:An(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ar(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new or(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new sr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new lr(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Jn:e=this.InterpolantFactoryMethodDiscrete;break;case Wi:e=this.InterpolantFactoryMethodLinear;break;case zi:e=this.InterpolantFactoryMethodSmooth;break;case ds:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Gt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jn;case this.InterpolantFactoryMethodLinear:return Wi;case this.InterpolantFactoryMethodSmooth:return zi;case this.InterpolantFactoryMethodBezier:return ds}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Bi(this.settings)&&(ko(this.settings.inTangents,t),ko(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Bi(this.settings)&&(Go(this.settings.inTangents,t),Go(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ft("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Ft("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Ft("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Ft("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&Ml(i))for(let a=0,c=i.length;a!==c;++a){let u=i[a];if(isNaN(u)){Ft("KeyframeTrack: Value is not a valid number.",this,a,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===zi,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,u=t[a],l=t[a+1];if(u!==l&&(a!==1||u!==t[0]))if(i)c=!0;else{let h=a*n,d=h-n,f=h+n;for(let p=0;p!==n;++p){let m=e[h+p];if(m!==e[d+p]||m!==e[f+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[h+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,u=0;u!==n;++u)e[c+u]=e[a+u];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Bi(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function ko(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Go(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}xe.prototype.ValueTypeName="";xe.prototype.TimeBufferType=Float32Array;xe.prototype.ValueBufferType=Float32Array;xe.prototype.DefaultInterpolation=Wi;var tn=class extends xe{constructor(t,e,n){super(t,e,n)}};tn.prototype.ValueTypeName="bool";tn.prototype.ValueBufferType=Array;tn.prototype.DefaultInterpolation=Jn;tn.prototype.InterpolantFactoryMethodLinear=void 0;tn.prototype.InterpolantFactoryMethodSmooth=void 0;var cr=class extends xe{constructor(t,e,n,i){super(t,e,n,i)}};cr.prototype.ValueTypeName="color";var ur=class extends xe{constructor(t,e,n,i){super(t,e,n,i)}};ur.prototype.ValueTypeName="number";var hr=class extends Qe{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),u=t*a;for(let l=u+a;u!==l;u+=4)Kt.slerpFlat(r,0,o,u-a,o,u,c);return r}},li=class extends xe{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new hr(this.times,this.values,this.getValueSize(),t)}};li.prototype.ValueTypeName="quaternion";li.prototype.InterpolantFactoryMethodSmooth=void 0;var en=class extends xe{constructor(t,e,n){super(t,e,n)}};en.prototype.ValueTypeName="string";en.prototype.ValueBufferType=Array;en.prototype.DefaultInterpolation=Jn;en.prototype.InterpolantFactoryMethodLinear=void 0;en.prototype.InterpolantFactoryMethodSmooth=void 0;var fr=class extends xe{constructor(t,e,n,i){super(t,e,n,i)}};fr.prototype.ValueTypeName="vector";var dr=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,c,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(l){a++,r===!1&&i.onStart!==void 0&&i.onStart(l,o,a),r=!0},this.itemEnd=function(l){o++,i.onProgress!==void 0&&i.onProgress(l,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(l){i.onError!==void 0&&i.onError(l)},this.resolveURL=function(l){return l=l.normalize("NFC"),c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,h){return u.push(l,h),this},this.removeHandler=function(l){let h=u.indexOf(l);return h!==-1&&u.splice(h,2),this},this.getHandler=function(l){for(let h=0,d=u.length;h<d;h+=2){let f=u[h],p=u[h+1];if(f.global&&(f.lastIndex=0),f.test(l))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},da=new dr,pr=class{constructor(t){this.manager=t!==void 0?t:da,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};pr.DEFAULT_MATERIAL_NAME="__DEFAULT";var ks="\\[\\]\\.:\\/",vc=new RegExp("["+ks+"]","g"),Gs="[^"+ks+"]",bc="[^"+ks.replace("\\.","")+"]",Mc=/((?:WC+[\/:])*)/.source.replace("WC",Gs),Sc=/(WCOD+)?/.source.replace("WCOD",bc),Tc=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gs),wc=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gs),Ac=new RegExp("^"+Mc+Sc+Tc+wc+"$"),Ec=["material","materials","bones","map"],ws=class{constructor(t,e,n){let i=n||Dt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Dt=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(vc,"")}static parseTrackName(t){let e=Ac.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Ec.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Gt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let l=0;l<t.length;l++)if(t[l].name===u){u=l;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){Ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let o=t[i];if(o===void 0){let u=e.nodeName;Ft("PropertyBinding: Trying to update property for track: "+u+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=ws;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $f=new Float32Array(1);var qs=class qs{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};qs.prototype.isMatrix2=!0;var As=qs;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");var Uc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fc=`#ifdef USE_ALPHAHASH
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
#endif`,Oc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gc=`#ifdef USE_AOMAP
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
#endif`,Vc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hc=`#ifdef USE_BATCHING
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
#endif`,Wc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yc=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zc=`#ifdef USE_IRIDESCENCE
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
#endif`,$c=`#ifdef USE_BUMPMAP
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
#endif`,Jc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,eu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,nu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,iu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ru=`#define PI 3.141592653589793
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
} // validated`,su=`vec3 transformedNormal = objectNormal;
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
#endif`,ou=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,au=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,uu="gl_FragColor = linearToOutputTexel( gl_FragColor );",hu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fu=`#ifdef USE_ENVMAP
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
#endif`,du=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,pu=`#ifdef USE_ENVMAP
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
#endif`,mu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gu=`#ifdef USE_ENVMAP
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
#endif`,xu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_u=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bu=`#ifdef USE_GRADIENTMAP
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
}`,Mu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Su=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wu=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Au=`#ifdef USE_ENVMAP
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
#endif`,Eu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ru=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Iu=`PhysicalMaterial material;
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
#endif`,Lu=`uniform sampler2D dfgLUT;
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
}`,Nu=`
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
#endif`,Du=`#if defined( RE_IndirectDiffuse )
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
#endif`,Uu=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fu=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ou=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ku=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wu=`#if defined( USE_POINTS_UV )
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
#endif`,Xu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zu=`#if defined( USE_MORPHCOLORS )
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
#endif`,$u=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ju=`#ifdef USE_MORPHTARGETS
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
#endif`,Ku=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ju=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,th=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ih=`#ifdef USE_NORMALMAP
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
#endif`,rh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,oh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ah=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ch=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,uh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fh=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ph=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mh=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_h=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yh=`float getShadowMask() {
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
}`,vh=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bh=`#ifdef USE_SKINNING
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
#endif`,Mh=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sh=`#ifdef USE_SKINNING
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
#endif`,Th=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wh=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ah=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Eh=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rh=`#ifdef USE_TRANSMISSION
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
#endif`,Ch=`#ifdef USE_TRANSMISSION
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
#endif`,Ph=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ih=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nh=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dh=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Uh=`uniform sampler2D t2D;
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
}`,Fh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Oh=`uniform float backgroundBlurriness;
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
}`,Bh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zh=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kh=`#include <common>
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
}`,Gh=`#if DEPTH_PACKING == 3200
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
}`,Vh=`#define DISTANCE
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
}`,Hh=`#define DISTANCE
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
}`,Wh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xh=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qh=`uniform float scale;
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
}`,Yh=`uniform vec3 diffuse;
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
}`,Zh=`#include <common>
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
}`,$h=`uniform vec3 diffuse;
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
}`,Jh=`#define LAMBERT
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
}`,Kh=`#define LAMBERT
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
}`,jh=`#define MATCAP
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
}`,Qh=`#define MATCAP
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
}`,tf=`#define NORMAL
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
}`,ef=`#define NORMAL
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
}`,nf=`#define PHONG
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
}`,rf=`#define PHONG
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
}`,sf=`#define STANDARD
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
}`,of=`#define STANDARD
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
}`,af=`#define TOON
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
}`,lf=`#define TOON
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
}`,cf=`uniform float size;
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
}`,uf=`uniform vec3 diffuse;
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
}`,hf=`#include <common>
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
}`,ff=`uniform vec3 color;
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
}`,df=`uniform float rotation;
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
}`,pf=`uniform vec3 diffuse;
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
}`,vt={alphahash_fragment:Uc,alphahash_pars_fragment:Fc,alphamap_fragment:Oc,alphamap_pars_fragment:Bc,alphatest_fragment:zc,alphatest_pars_fragment:kc,aomap_fragment:Gc,aomap_pars_fragment:Vc,batching_pars_vertex:Hc,batching_vertex:Wc,begin_vertex:Xc,beginnormal_vertex:qc,bsdfs:Yc,iridescence_fragment:Zc,bumpmap_pars_fragment:$c,clipping_planes_fragment:Jc,clipping_planes_pars_fragment:Kc,clipping_planes_pars_vertex:jc,clipping_planes_vertex:Qc,color_fragment:tu,color_pars_fragment:eu,color_pars_vertex:nu,color_vertex:iu,common:ru,defaultnormal_vertex:su,displacementmap_pars_vertex:ou,displacementmap_vertex:au,emissivemap_fragment:lu,emissivemap_pars_fragment:cu,colorspace_fragment:uu,colorspace_pars_fragment:hu,envmap_fragment:fu,envmap_common_pars_fragment:du,envmap_pars_fragment:pu,envmap_pars_vertex:mu,envmap_physical_pars_fragment:Au,envmap_vertex:gu,fog_vertex:xu,fog_pars_vertex:_u,fog_fragment:yu,fog_pars_fragment:vu,gradientmap_pars_fragment:bu,lightmap_pars_fragment:Mu,lights_lambert_fragment:Su,lights_lambert_pars_fragment:Tu,lights_pars_begin:wu,lights_toon_fragment:Eu,lights_toon_pars_fragment:Ru,lights_phong_fragment:Cu,lights_phong_pars_fragment:Pu,lights_physical_fragment:Iu,lights_physical_pars_fragment:Lu,lights_fragment_begin:Nu,lights_fragment_maps:Du,lights_fragment_end:Uu,lightprobes_pars_fragment:Fu,logdepthbuf_fragment:Ou,logdepthbuf_pars_fragment:Bu,logdepthbuf_pars_vertex:zu,logdepthbuf_vertex:ku,map_fragment:Gu,map_pars_fragment:Vu,map_particle_fragment:Hu,map_particle_pars_fragment:Wu,metalnessmap_fragment:Xu,metalnessmap_pars_fragment:qu,morphinstance_vertex:Yu,morphcolor_vertex:Zu,morphnormal_vertex:$u,morphtarget_pars_vertex:Ju,morphtarget_vertex:Ku,normal_fragment_begin:ju,normal_fragment_maps:Qu,normal_pars_fragment:th,normal_pars_vertex:eh,normal_vertex:nh,normalmap_pars_fragment:ih,clearcoat_normal_fragment_begin:rh,clearcoat_normal_fragment_maps:sh,clearcoat_pars_fragment:oh,iridescence_pars_fragment:ah,opaque_fragment:lh,packing:ch,premultiplied_alpha_fragment:uh,project_vertex:hh,dithering_fragment:fh,dithering_pars_fragment:dh,roughnessmap_fragment:ph,roughnessmap_pars_fragment:mh,shadowmap_pars_fragment:gh,shadowmap_pars_vertex:xh,shadowmap_vertex:_h,shadowmask_pars_fragment:yh,skinbase_vertex:vh,skinning_pars_vertex:bh,skinning_vertex:Mh,skinnormal_vertex:Sh,specularmap_fragment:Th,specularmap_pars_fragment:wh,tonemapping_fragment:Ah,tonemapping_pars_fragment:Eh,transmission_fragment:Rh,transmission_pars_fragment:Ch,uv_pars_fragment:Ph,uv_pars_vertex:Ih,uv_vertex:Lh,worldpos_vertex:Nh,background_vert:Dh,background_frag:Uh,backgroundCube_vert:Fh,backgroundCube_frag:Oh,cube_vert:Bh,cube_frag:zh,depth_vert:kh,depth_frag:Gh,distance_vert:Vh,distance_frag:Hh,equirect_vert:Wh,equirect_frag:Xh,linedashed_vert:qh,linedashed_frag:Yh,meshbasic_vert:Zh,meshbasic_frag:$h,meshlambert_vert:Jh,meshlambert_frag:Kh,meshmatcap_vert:jh,meshmatcap_frag:Qh,meshnormal_vert:tf,meshnormal_frag:ef,meshphong_vert:nf,meshphong_frag:rf,meshphysical_vert:sf,meshphysical_frag:of,meshtoon_vert:af,meshtoon_frag:lf,points_vert:cf,points_frag:uf,shadow_vert:hf,shadow_frag:ff,sprite_vert:df,sprite_frag:pf},tt={common:{diffuse:{value:new ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new ut(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},pa={basic:{uniforms:ae([tt.common,tt.specularmap,tt.envmap,tt.aomap,tt.lightmap,tt.fog]),vertexShader:vt.meshbasic_vert,fragmentShader:vt.meshbasic_frag},lambert:{uniforms:ae([tt.common,tt.specularmap,tt.envmap,tt.aomap,tt.lightmap,tt.emissivemap,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.fog,tt.lights,{emissive:{value:new ut(0)},envMapIntensity:{value:1}}]),vertexShader:vt.meshlambert_vert,fragmentShader:vt.meshlambert_frag},phong:{uniforms:ae([tt.common,tt.specularmap,tt.envmap,tt.aomap,tt.lightmap,tt.emissivemap,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.fog,tt.lights,{emissive:{value:new ut(0)},specular:{value:new ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:vt.meshphong_vert,fragmentShader:vt.meshphong_frag},standard:{uniforms:ae([tt.common,tt.envmap,tt.aomap,tt.lightmap,tt.emissivemap,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.roughnessmap,tt.metalnessmap,tt.fog,tt.lights,{emissive:{value:new ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag},toon:{uniforms:ae([tt.common,tt.aomap,tt.lightmap,tt.emissivemap,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.gradientmap,tt.fog,tt.lights,{emissive:{value:new ut(0)}}]),vertexShader:vt.meshtoon_vert,fragmentShader:vt.meshtoon_frag},matcap:{uniforms:ae([tt.common,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.fog,{matcap:{value:null}}]),vertexShader:vt.meshmatcap_vert,fragmentShader:vt.meshmatcap_frag},points:{uniforms:ae([tt.points,tt.fog]),vertexShader:vt.points_vert,fragmentShader:vt.points_frag},dashed:{uniforms:ae([tt.common,tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vt.linedashed_vert,fragmentShader:vt.linedashed_frag},depth:{uniforms:ae([tt.common,tt.displacementmap]),vertexShader:vt.depth_vert,fragmentShader:vt.depth_frag},normal:{uniforms:ae([tt.common,tt.bumpmap,tt.normalmap,tt.displacementmap,{opacity:{value:1}}]),vertexShader:vt.meshnormal_vert,fragmentShader:vt.meshnormal_frag},sprite:{uniforms:ae([tt.sprite,tt.fog]),vertexShader:vt.sprite_vert,fragmentShader:vt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vt.background_vert,fragmentShader:vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:vt.backgroundCube_vert,fragmentShader:vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vt.cube_vert,fragmentShader:vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vt.equirect_vert,fragmentShader:vt.equirect_frag},distance:{uniforms:ae([tt.common,tt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vt.distance_vert,fragmentShader:vt.distance_frag},shadow:{uniforms:ae([tt.lights,tt.fog,{color:{value:new ut(0)},opacity:{value:1}}]),vertexShader:vt.shadow_vert,fragmentShader:vt.shadow_frag}};pa.physical={uniforms:ae([pa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new ut(0)},specularColor:{value:new ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag};var mf=new ft;mf.set(-1,0,0,0,1,0,0,0,1);var Ax={[Cs]:"LINEAR_TONE_MAPPING",[Ps]:"REINHARD_TONE_MAPPING",[Is]:"CINEON_TONE_MAPPING",[Ls]:"ACES_FILMIC_TONE_MAPPING",[Ds]:"AGX_TONE_MAPPING",[Us]:"NEUTRAL_TONE_MAPPING",[Ns]:"CUSTOM_TONE_MAPPING"};var Ex=new Float32Array(16),Rx=new Float32Array(9),Cx=new Float32Array(4);var Px={[Cs]:"Linear",[Ps]:"Reinhard",[Is]:"Cineon",[Ls]:"ACESFilmic",[Ds]:"AgX",[Us]:"Neutral",[Ns]:"Custom"};var Ix={[Vo]:"SHADOWMAP_TYPE_PCF",[Ho]:"SHADOWMAP_TYPE_VSM"};var Lx={[Ko]:"ENVMAP_MODE_REFRACTION"};var Nx={[Rs]:"ENVMAP_BLENDING_MULTIPLY",[Zo]:"ENVMAP_BLENDING_MIX",[$o]:"ENVMAP_BLENDING_ADD"};var gf=new ft;gf.set(-1,0,0,0,1,0,0,0,1);var Dx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);function nn(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new Mt;c.morphTargetsRelative=a;let u=0;for(let l=0;l<s.length;++l){let h=s[l],d=0,f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;c.addGroup(u,p,l),u+=p}}if(e){let l=0,h=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let p=0;p<f.count;++p)h.push(f.getX(p)+l);l+=s[d].attributes.position.count}c.setIndex(h)}for(let l in r){let h=ma(r[l]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;c.setAttribute(l,h)}for(let l in o){let h=o[l][0].length;if(h!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[l]=[];for(let d=0;d<h;++d){let f=[];for(let m=0;m<o[l].length;++m)f.push(o[l][m][d]);let p=ma(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;c.morphAttributes[l].push(p)}}}return c}function ma(s){let t,e,n,i=-1,r=0;for(let u=0;u<s.length;++u){let l=s[u];if(t===void 0&&(t=l.array.constructor),t!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=l.itemSize),e!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=l.normalized),n!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=l.gpuType),i!==l.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=l.count*e}let o=new t(r),a=new ee(o,e,n),c=0;for(let u=0;u<s.length;++u){let l=s[u];if(l.isInterleavedBufferAttribute){let h=c/e;for(let d=0,f=l.count;d<f;d++)for(let p=0;p<e;p++){let m=l.getComponent(d,p);a.setComponent(d+h,p,m)}}else o.set(l.array,c);c+=l.count*e}return i!==void 0&&(a.gpuType=i),a}var xf="summer";function Ma(s){xf=s}var rn=new Map,_f=["asphalt_02","ballast","ballast_light","concrete_floor","concrete_floor_worn_001","concrete_moss","corrugated_iron","forest_floor","rusty_metal_04"],yf=["asphalt_02_nor","concrete_floor_nor","corrugated_iron_nor"];async function Sa(s,t=!1){for(let e of _f)rn.has(e)||rn.set(e,await s(e));if(t)for(let e of yf)rn.has(e)||rn.set(e,await s(e))}function vf(s){let t=rn.get(s);if(!t)throw Error("surface not loaded: "+s);return t}var ga=new Map;function at(s,t={}){let e=JSON.stringify([new ut(s).getHex(),t]),n=ga.get(e);return n||(n=new qt({color:s,roughness:t.rough??.8,metalness:t.metal??0,map:t.map?vf(t.map):null,side:t.side??ci}),t.map&&rn.has(t.map+"_nor")&&(n.normalMap=rn.get(t.map+"_nor")),t.emissive!==void 0&&(n.emissive=new ut(t.emissive),n.emissiveIntensity=t.glow??1),t.opacity!==void 0&&t.opacity<1&&(n.transparent=!0,n.opacity=t.opacity,n.depthWrite=!1),t.lamp&&(n.userData.lamp=!0),t.indoor&&(n.userData.indoor=!0),t.organic&&(n.userData.organic=!0),t.finish&&(n.userData.finish=t.finish),ga.set(e,n)),n}var Ys='"Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans CJK JP","Noto Sans JP","Yu Gothic",sans-serif';function jt(s,t,e,n={}){let i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d"),s,t);let r=new Ie(i);r.colorSpace=Ot,n.repeat&&(r.wrapS=r.wrapT=me);let o=new qt({map:r,roughness:n.rough??.7});return n.glow&&(o.emissive=new ut(16777215),o.emissiveMap=r,o.emissiveIntensity=n.glow),n.lamp&&(o.userData.lamp=!0),n.indoor&&(o.userData.indoor=!0),n.clean&&(o.userData.clean=!0),n.metal&&(o.metalness=n.metal),o}function Qt(s,t,e,n){let i=Ht(n.seed??97);for(let r=0;r<(n.stains??0)*18;r++){let o=i()*t,a=i()*e,c=6+i()*t*.18,u=4+i()*e*.12,l=s.createRadialGradient(o,a,0,o,a,Math.max(c,u)),h=.04+i()*.08;l.addColorStop(0,`rgba(40,34,28,${h})`),l.addColorStop(1,"rgba(40,34,28,0)"),s.fillStyle=l,s.beginPath(),s.ellipse(o,a,c,u,i()*3,0,7),s.fill()}for(let r=0;r<(n.streaks??0)*30;r++){let o=i()*t,a=e*(.2+i()*.8),c=1+i()*3,u=s.createLinearGradient(0,0,0,a);u.addColorStop(0,`rgba(30,28,24,${.1+i()*.14})`),u.addColorStop(1,"rgba(30,28,24,0)"),s.fillStyle=u,s.fillRect(o,0,c,a)}s.lineCap="round";for(let r=0;r<(n.cracks??0)*8;r++){let o=i()*t,a=i()*e,c=i()*6.28;s.strokeStyle=`rgba(25,22,20,${.25+i()*.25})`,s.lineWidth=.6+i()*.8,s.beginPath(),s.moveTo(o,a);for(let u=0;u<6+i()*14;u++)c+=(i()-.5)*1.2,o+=Math.cos(c)*(3+i()*6),a+=Math.sin(c)*(3+i()*6),s.lineTo(o,a);s.stroke()}for(let r=0;r<(n.gum??0)*60;r++){let o=i()*t,a=i()*e,c=1+i()*2.2;s.fillStyle=i()<.7?`rgba(40,38,36,${.35+i()*.3})`:`rgba(210,205,195,${.3+i()*.3})`,s.beginPath(),s.ellipse(o,a,c,c*(.7+i()*.3),i()*3,0,7),s.fill()}for(let r=0;r<(n.rust??0)*24;r++){let o=i()*t,a=i()*e,c=1+i()*4;if(s.fillStyle=`rgba(${120+i()*40|0},${60+i()*20|0},${30+i()*15|0},${.25+i()*.35})`,s.beginPath(),s.ellipse(o,a,c,c*.7,i()*3,0,7),s.fill(),i()<.5){let u=s.createLinearGradient(0,a,0,a+12+i()*30);u.addColorStop(0,"rgba(120,60,30,.25)"),u.addColorStop(1,"rgba(120,60,30,0)"),s.fillStyle=u,s.fillRect(o-1,a,2,40)}}if(n.moss){let r=s.createLinearGradient(0,e*.7,0,e);r.addColorStop(0,"rgba(60,80,40,0)"),r.addColorStop(1,`rgba(60,80,40,${.25*n.moss})`),s.fillStyle=r,s.fillRect(0,e*.7,t,e*.3);for(let o=0;o<40*n.moss;o++)s.fillStyle=`rgba(${50+i()*30|0},${80+i()*30|0},${35+i()*15|0},${.2+i()*.3})`,s.beginPath(),s.ellipse(i()*t,e*(.8+i()*.2),2+i()*6,1+i()*3,0,0,7),s.fill()}}function _r(s="#77736d"){return Zs("wa"+s,()=>jt(512,512,(t,e,n)=>{let i=rn.get("asphalt_02")?.image;i?t.drawImage(i,0,0,e,n):(t.fillStyle="#555",t.fillRect(0,0,e,n)),t.globalCompositeOperation="multiply",t.fillStyle=s,t.fillRect(0,0,e,n),t.globalCompositeOperation="source-over";let r=Ht(5);for(let o=0;o<5;o++)t.fillStyle=`rgba(${r()<.5?"25,25,25":"120,112,100"},${.07+r()*.08})`,t.fillRect(r()*e*.8,r()*n*.8,30+r()*140,20+r()*90);Qt(t,e,n,{stains:1.6,cracks:2.2,gum:1,moss:.3,seed:31});for(let o=0;o<7;o++){let a=r()*e,c=r()*n,u=20+r()*60,l=t.createRadialGradient(a,c,0,a,c,u);l.addColorStop(0,`rgba(15,14,12,${.25+r()*.25})`),l.addColorStop(1,"rgba(15,14,12,0)"),t.fillStyle=l,t.fillRect(a-u,c-u,2*u,2*u)}{let o=t.createLinearGradient(e*.3,0,e*.7,0);o.addColorStop(0,"rgba(230,225,215,0)"),o.addColorStop(.5,"rgba(230,225,215,.12)"),o.addColorStop(1,"rgba(230,225,215,0)"),t.fillStyle=o,t.fillRect(0,0,e,n)}},{repeat:!0,rough:.85}),!0)}function Ta(s="#6d7678"){return Zs("ps"+s,()=>jt(128,128,(t,e,n)=>{t.fillStyle=s,t.fillRect(0,0,e,n),wa(t,e,n,600,.06,13),Qt(t,e,n,{stains:.8,rust:1.4,streaks:.6,seed:17})},{repeat:!0,rough:.72,metal:.25}))}var xa=new Map;function Zs(s,t,e=!1){let n=xa.get(s);return n||(n=t(),e&&(n.userData.cleared=!0),xa.set(s,n)),n}function wa(s,t,e,n,i,r){let o=Ht(r);for(let a=0;a<n;a++)s.fillStyle=o()<.5?`rgba(0,0,0,${i*o()})`:`rgba(255,255,255,${i*o()})`,s.fillRect(o()*t,o()*e,1+o()*2,1+o()*2)}function Aa(s,t=8,e={}){return Zs("sd"+s+t+e.roof,()=>jt(128,128,(n,i,r)=>{n.fillStyle=s,n.fillRect(0,0,i,r);let o=i/t;for(let c=0;c<i;c+=o){let u=e.roof?n.createLinearGradient(0,c,0,c+o):n.createLinearGradient(c,0,c+o,0);u.addColorStop(0,"rgba(255,255,255,.12)"),u.addColorStop(.5,"rgba(0,0,0,.14)"),u.addColorStop(1,"rgba(255,255,255,.12)"),n.fillStyle=u,e.roof?n.fillRect(0,c,i,o):n.fillRect(c,0,o,r)}let a=Ht(s.length*7+t);for(let c=0;c<10;c++)n.fillStyle=`rgba(${e.roof?110:90},${e.roof?60:70},40,${.03+a()*.05})`,n.fillRect(a()*i,a()*r,2+a()*6,10+a()*40);wa(n,i,r,600,.05,9),n.fillStyle=`rgba(255,250,240,${.05+a()*.05})`,n.fillRect(0,0,i,r);{let c=Math.floor(a()*4)*i/4;n.fillStyle=`rgba(${a()<.5?"40,30,25":"150,140,125"},${.12+a()*.1})`,n.fillRect(c,a()*r*.5,i/4,r*.5)}Qt(n,i,r,{rust:1.2,streaks:.6,stains:.7,seed:s.length*5+t})},{repeat:!0,rough:.74,metal:.2}))}var _a=new Map;function ne(s="#bdbab3",t=!0){let e=s+t,n=_a.get(e);if(!n){let i=Ht(7);n=jt(256,256,(r,o,a)=>{r.fillStyle=s,r.fillRect(0,0,o,a);for(let c=0;c<5e3;c++){let u=i();r.fillStyle=u<.5?`rgba(0,0,0,${.03+i()*.05})`:`rgba(255,255,255,${.03+i()*.05})`,r.fillRect(i()*o,i()*a,1+i()*2,1+i()*2)}for(let c=0;c<8;c++)r.fillStyle=`rgba(80,70,60,${.03+i()*.04})`,r.beginPath(),r.ellipse(i()*o,i()*a,20+i()*50,10+i()*30,i()*3,0,7),r.fill();t&&(r.fillStyle="rgba(0,0,0,.18)",r.fillRect(0,0,o,2),r.fillRect(0,0,2,a)),Qt(r,o,a,{stains:2,cracks:1.2,streaks:1.3,moss:1.2,seed:s.length*13+(t?1:0)});for(let c=0;c<60;c++)r.fillStyle=i()<.5?`rgba(225,220,210,${.25+i()*.3})`:`rgba(40,36,32,${.25+i()*.3})`,r.fillRect(i()*o,i()*a,1+i()*4,1+i()*3)},{repeat:!0,rough:.85}),_a.set(e,n)}return n}function Ea(s,t){let e=s.attributes.position,n=s.attributes.normal,i=new Float32Array(e.count*2);for(let r=0;r<e.count;r++){let o=Math.abs(n.getX(r)),a=Math.abs(n.getY(r)),c=Math.abs(n.getZ(r)),u,l;a>=o&&a>=c?(u=e.getX(r),l=e.getZ(r)):o>=c?(u=e.getZ(r),l=e.getY(r)):(u=e.getX(r),l=e.getY(r)),i[r*2]=u/t,i[r*2+1]=l/t}return s.setAttribute("uv",new ee(i,2)),s}var zx=new I(0,1,0);function Ht(s){return()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296}var yr=[],$s=[],Ra=!0;function Js(s){Ra=s}var xr=null;var ya=s=>xr?xr.ax-s:s,va=s=>xr?xr.az-s:s;function vr(s,t,e,n,i){s=ya(s),e=ya(e),t=va(t),n=va(n),Ra&&yr.push({x0:Math.min(s,e),z0:Math.min(t,n),x1:Math.max(s,e),z1:Math.max(t,n),y0:i,y1:i,axis:-1})}function br(s,t,e){if(!e.length)return;let n=nn(e.map(i=>(i.userData.keepUV||(i.deleteAttribute("uv"),i.setAttribute("uv",new Q(new Float32Array(i.attributes.position.count*2),2))),i.index?i.toNonIndexed():i)),!1);n&&s.add(new St(n,t))}var hi=(s,t,e,n,i=1,r=1,o=1,a=0,c=0,u=0)=>{let l=new It().compose(new I(t,e,n),new Kt().setFromEuler(new Ce(u,a,c)),new I(i,r,o)),h=s.clone().applyMatrix4(l);return h.userData={...s.userData},h},ba=new Map;function Ks(s,t="leaf"){let e=s+t,n=ba.get(e);if(!n){let i=Ht(t==="needle"?5:9);n=jt(128,128,(r,o,a)=>{r.clearRect(0,0,o,a);let c={r:(s>>16&255)/255,g:(s>>8&255)/255,b:(s&255)/255},u=l=>`rgb(${Math.min(255,c.r*255*l)|0},${Math.min(255,c.g*255*l)|0},${Math.min(255,c.b*255*l)|0})`;if(t==="needle")for(let l=0;l<9;l++){let h=16+i()*96,d=16+i()*96;for(let f=0;f<40;f++){let p=i()*6.283,m=8+i()*16;r.strokeStyle=u(.6+i()*.7),r.lineWidth=1.2+i()*.8,r.beginPath(),r.moveTo(h,d),r.lineTo(h+Math.cos(p)*m,d+Math.sin(p)*m),r.stroke()}}else for(let l=0;l<70;l++){let h=12+i()*104,d=12+i()*104,f=i()*6.283,p=5+i()*7;r.fillStyle=u(.55+i()*.8),r.beginPath(),r.ellipse(h,d,p,p*.5,f,0,7),r.fill()}},{rough:.9}),n.alphaTest=.5,n.side=ue,n.userData.organic=!0,n.map.generateMipmaps=!1,n.map.minFilter=Ln,ba.set(e,n)}return n}function Ca(s,t,e,n,i,r,o,a){let c=new De(1,1);c.userData.keepUV=!0;let u=Math.round(8+r*a*o*7),l=n+o*.45;for(let h=0;h<u;h++){let d=t()*6.283,f=Math.acos(1-t()*1.6),p=.5+.5*Math.sqrt(t()),m=Math.sin(f)*Math.cos(d)*p,_=Math.cos(f)*p,b=Math.sin(f)*Math.sin(d)*p,v=(.35+t()*.35)*Math.min(r,a,1.6),M=_<.3?0:_<.7?1:2,g=e+m*r*.5,x=n+_*o,y=i+b*a*.5;for(let S of[0,1.5708]){let T=hi(c,g,x,y,v,v,v,t()*6.283+S,(t()-.5)*1.2,(t()-.5)*1.2),w=new I(g-e,(x-l)*1.5,y-i).normalize(),E=T.attributes.normal;for(let C=0;C<E.count;C++)E.setXYZ(C,w.x,w.y,w.z);s[Math.min(3,M+(t()<.25?1:0))].push(T)}}}function Qs(s){let t=new DataView(s),e=t.getUint32(4,!0),n=t.getFloat32(8,!0),i=t.getFloat32(12,!0);return{n:e,spacing:n,half:i,h:new Float32Array(s,16,e*e)}}function Pa(s,t,e){let n=(t+s.half)/s.spacing,i=(e+s.half)/s.spacing;if(n<0||i<0||n>s.n-1.001||i>s.n-1.001)return NaN;let r=Math.floor(n),o=Math.floor(i),a=n-r,c=i-o,u=s.n,l=s.h[o*u+r],h=s.h[o*u+r+1],d=s.h[(o+1)*u+r],f=s.h[(o+1)*u+r+1];return(l*(1-a)+h*a)*(1-c)+(d*(1-a)+f*a)*c}var Mr=class{constructor(t,e){this.near=t;this.far=e;Ue(this,"base",0);Ue(this,"override",null);Ue(this,"hole",null)}raw(t,e){let n=Pa(this.near,t,e);return n!==n&&(n=Pa(this.far,t,e)),n!==n&&(n=5),n}height(t,e){let n=this.raw(t,e);return this.override?this.override(t,e,n):n}};function Ia(s,t,e,n,i){let r=Math.round(2*t/e)+1,o=new Float32Array(r*r*3),a=new Float32Array(r*r*2);for(let l=0;l<r;l++)for(let h=0;h<r;h++){let d=-t+h*e,f=-t+l*e,p=l*r+h,m=s.height(d,f);n>0&&Math.abs(d)<n&&Math.abs(f)<n&&(m-=i),o[p*3]=d,o[p*3+1]=m,o[p*3+2]=f,a[p*2]=h/(r-1),a[p*2+1]=1-l/(r-1)}let c=[];for(let l=0;l<r-1;l++)for(let h=0;h<r-1;h++){let d=l*r+h,f=d+1,p=d+r,m=p+1;if(s.hole){let _=-t+(h+.5)*e,b=-t+(l+.5)*e,v=e*.5;if(s.hole(_-v,b-v)||s.hole(_+v,b-v)||s.hole(_-v,b+v)||s.hole(_+v,b+v)||s.hole(_,b))continue}c.push(d,p,f,f,p,m)}let u=new Mt;return u.setAttribute("position",new ee(o,3)),u.setAttribute("uv",new ee(a,2)),u.setIndex(c),u.computeVertexNormals(),u}function Xe(s,t){let e=Math.sin(s*127.1+t*311.7)*43758.5453;return e-Math.floor(e)}function La(s,t){let e=Math.floor(s),n=Math.floor(t),i=s-e,r=t-n;i=i*i*(3-2*i),r=r*r*(3-2*r);let o=Xe(e,n),a=Xe(e+1,n),c=Xe(e,n+1),u=Xe(e+1,n+1);return o+(a-o)*i+(c-o)*r+(o-a-c+u)*i*r}var bf=s=>(s/=255,s<=.04045?s/12.92:Math.pow((s+.055)/1.055,2.4)),js=s=>(s=Math.max(0,Math.min(1,s)),255*(s<=.0031308?s*12.92:1.055*Math.pow(s,1/2.4)-.055));function to(s,t,e){let n=s.width,i=s.height,r=document.createElement("canvas");r.width=n,r.height=i;let o=r.getContext("2d");o.drawImage(s,0,0);let a=o.getImageData(0,0,n,i),c=a.data,u=new Float32Array(256);for(let l=0;l<256;l++)u[l]=bf(l);for(let l=0;l<i;l++)for(let h=0;h<n;h++){let d=(l*n+h)*4,f=u[c[d]],p=u[c[d+1]],m=u[c[d+2]],_=.2126*f+.7152*p+.0722*m;f=(_+(f-_)*.8)*.9+.012,p=(_+(p-_)*.8)*.9+.013,m=(_+(m-_)*.8)*.9+.013;let b=.2126*f+.7152*p+.0722*m;if(b>.1){let v=(.1+(b-.1)*.35)/b;f*=v,p*=v,m*=v}if(t<1e3&&!(p>f*1.1&&p>m*1.06&&p>.02)){let v=-t+(h+.5)*2*t/n,M=-t+(l+.5)*2*t/i,g=Xe(Math.floor(v/3),Math.floor(M/3)),x=.95+.1*Xe(h,l),y=(.2+.035*g)*x;f=y*1.02*.8+f*.2,p=y*.8+p*.2,m=y*.94*.8+m*.2}else if(t<1e3&&(()=>{let v=-t+(h+.5)*2*t/n,M=-t+(l+.5)*2*t/i;if(v<-10||v>120||M<-50||M>35)return!1;let g=e.height(v,M);return g>4.5&&g<12})()){let v=-t+(h+.5)*2*t/n,M=-t+(l+.5)*2*t/i,g=.85+.3*Xe(h,l);if(La(v*.35,M*.35)>.5)f=.034*g,p=.058*g,m=.022*g;else{let y=Math.floor(e.height(v,M)*2.5)%2?1:.86;f=.13*y*g,p=.118*y*g,m=.098*y*g}}else if(t<1e3){let v=.8+.4*Xe(h,l);f=(.045*.7+f*.3)*v,p=(.085*.7+p*.3)*v,m=(.03*.7+m*.3)*v}c[d]=js(f),c[d+1]=js(p),c[d+2]=js(m),c[d+3]=255}return o.putImageData(a,0,0),r}function Na(s,t){let e=new Ie(s);e.colorSpace=Ot,e.anisotropy=8,e.name=t;let n=new qt({map:e,roughness:.95,metalness:0});return n.userData.canopy=t==="photo_far",n.onBeforeCompile=i=>{i.uniforms.canSun={value:new nt(-.709,.497)},i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
      }`)},n.customProgramCacheKey=()=>"canopy",n}function Da(s,t,e,n=1){let i=new kt,r=new St(Ia(s,5e3,25*n,630,4),Na(e,"photo_far"));r.receiveShadow=!0,i.add(r);let o=new St(Ia(s,640,2.5*n,0,0),Na(t,"photo_near"));return o.receiveShadow=!0,i.add(o),i}var ye=class s{constructor(t){Ue(this,"pts");Ue(this,"cum");Ue(this,"len");let e=[];for(let n of t)(!e.length||Math.hypot(n[0]-e[e.length-1][0],n[1]-e[e.length-1][1])>.05)&&e.push([n[0],n[1]]);this.pts=e,this.cum=[0];for(let n=1;n<e.length;n++)this.cum.push(this.cum[n-1]+Math.hypot(e[n][0]-e[n-1][0],e[n][1]-e[n-1][1]));this.len=this.cum[this.cum.length-1]}at(t){let e=this.cum,n=this.pts,i=1;if(t<=0)i=1;else if(t>=this.len)i=n.length-1;else{let h=1,d=e.length-1;for(;h<d;){let f=h+d>>1;e[f]<t?h=f+1:d=f}i=h}let r=n[i-1],o=n[i],a=e[i]-e[i-1]||1e-6,c=(t-e[i-1])/a,u=(o[0]-r[0])/a,l=(o[1]-r[1])/a;return{x:r[0]+(o[0]-r[0])*c,z:r[1]+(o[1]-r[1])*c,dx:u,dz:l}}dir(t,e=3){let n=this.at(t-e),i=this.at(t+e),r=Math.hypot(i.x-n.x,i.z-n.z)||1;return{dx:(i.x-n.x)/r,dz:(i.z-n.z)/r}}smooth(t=2,e=3){let n=[],i=Math.max(2,Math.ceil(this.len/t));for(let r=0;r<=i;r++){let o=this.at(this.len*r/i);n.push([o.x,o.z])}for(let r=0;r<e;r++){let o=[n[0]];for(let a=1;a<n.length-1;a++)o.push([(n[a-1][0]+2*n[a][0]+n[a+1][0])/4,(n[a-1][1]+2*n[a][1]+n[a+1][1])/4]);o.push(n[n.length-1]),n=o}return new s(n)}offset(t,e=1){let n=[],i=Math.max(2,Math.ceil(this.len/e));for(let r=0;r<=i;r++){let o=this.len*r/i,a=this.at(o),c=this.dir(o,Math.min(2,e*2)),u=typeof t=="number"?t:t(o);n.push([a.x+c.dz*u,a.z-c.dx*u])}return new s(n)}slice(t,e,n=1){let i=[],r=Math.max(1,Math.ceil(Math.abs(e-t)/n));for(let o=0;o<=r;o++){let a=this.at(t+(e-t)*o/r);i.push([a.x,a.z])}return new s(i)}reversed(){return new s([...this.pts].reverse())}project(t,e){let n=1e18,i=0,r=0;for(let o=1;o<this.pts.length;o++){let a=this.pts[o-1],c=this.pts[o],u=c[0]-a[0],l=c[1]-a[1],h=u*u+l*l||1e-9,d=((t-a[0])*u+(e-a[1])*l)/h;d=Math.max(0,Math.min(1,d));let f=a[0]+u*d,p=a[1]+l*d,m=(t-f)**2+(e-p)**2;if(m<n){n=m,i=this.cum[o-1]+Math.sqrt(h)*d;let _=Math.sqrt(h);r=((t-a[0])*l-(e-a[1])*u)/_*-1}}return{s:i,lat:-r,dist:Math.sqrt(n)}}};function At(s,t,e,n={}){let i=n.step??2,r=n.tile??2,o=n.s0??0,a=n.s1??s.len,c=Math.max(1,Math.ceil((a-o)/i)),u=t.length,l=n.closed?[...t,t[0]]:t,h=l.length,d=[0];for(let b=1;b<h;b++)d.push(d[b-1]+Math.hypot(l[b][0]-l[b-1][0],l[b][1]-l[b-1][1]));let f=[],p=[],m=[];for(let b=0;b<=c;b++){let v=o+(a-o)*b/c,M=s.at(v),g=s.dir(v,Math.min(3,i)),x=e(v),y=n.lateral?n.lateral(v):0;for(let S=0;S<h;S++){let T=l[S][0]+y;f.push(M.x+g.dz*T,x+l[S][1],M.z-g.dx*T),p.push(v/r,d[S]/r)}}for(let b=0;b<c;b++)for(let v=0;v<h-1;v++){let M=b*h+v,g=M+1,x=M+h,y=x+1;m.push(M,g,x,g,y,x)}let _=new Mt;return _.setAttribute("position",new Q(f,3)),_.setAttribute("uv",new Q(p,2)),_.setIndex(m),_.computeVertexNormals(),_}function ve(s,t,e=0,n=s.len,i){let r=[];for(let o=e;o<=n;o+=t){let a=o+(i?i():0),c=s.at(a),u=s.dir(a,1.5);r.push({s:a,x:c.x,z:c.z,dx:u.dx,dz:u.dz})}return r}function Dn(s,t){let e=[];for(let n of t){let i=n.startsWith("-"),r=s.rails.find(a=>a.id===Number(i?n.slice(1):n));if(!r)throw Error("no way "+n);let o=i?[...r.g].reverse():r.g;for(let a of o)(!e.length||Math.hypot(a[0]-e[e.length-1][0],a[1]-e[e.length-1][1])>.3)&&e.push(a)}return new ye(e)}function Ua(s){let t=Dn(s,["1414342138","645982034","1565065314","638655475","638655473","137964516","171225090","143819527"]).smooth(2,4),e=Dn(s,["-211148725","-1565099677","-645982052","-638655476","-638655472","-28728110","-171225087","-171225089"]).smooth(2,4),n=Dn(s,["746751547","1433501319","249149387","496678289","137958727","1410539132","1410539131"]).smooth(2,4),i=Dn(s,["-171216007","-1433501320","-1565444286","-645982045","-496678290","-181579928","-1410539134","-1410539133"]).smooth(2,4),r=Dn(s,["-665043832","-495005748","-171491644","-495005745","171491638"]).smooth(2,4),o=Dn(s,["184693566","171491642","495005747","171491643","495005746","171491641"]).smooth(2,4),a=s.water.filter(b=>b.role==="outer"),c=b=>{let v=[];for(let M of a){let g=M.g.filter(x=>x[0]>-400&&x[0]<1200&&Math.abs(x[1])<600);g.length>v.length&&b(g)&&(v=g)}return v},u=a.map(b=>b.g.filter(v=>v[0]>-400&&v[0]<1e3&&Math.abs(v[1])<600)).filter(b=>b.length>10),l=b=>{let v=b[0];for(let M of b)Math.abs(M[0])<Math.abs(v[0])&&(v=M);return v[1]};u.sort((b,v)=>l(b)-l(v));let h=b=>b[0][0]<b[b.length-1][0]?b:[...b].reverse(),d=new ye(h(u[0])).smooth(2,2),f=new ye(h(u[u.length-1])).smooth(2,2),p=s.platforms.filter(b=>!b.tunnel&&(b.ref==="1;2"||b.ref==="3;4")).map(b=>b.g),m=s.roads.find(b=>b.id===254325088),_=new ye(m?[...m.g].sort((b,v)=>b[0]-v[0]):[[-60,-50],[120,4]]).smooth(2,3);return{chuoN:t,chuoS:e,sobuA:n,sobuB:i,maruA:r,maruB:o,riverN:d,riverS:f,platforms:p,sotobori:_}}var Yt=1.2,eo=11.1,te=eo+1.1,Wt=18.9,Lt={x0:-11.5,x1:10.6,z0:-46,z1:50},Fa={x:10.55,z:-8,y:Wt+1.55,yaw:.49,pitch:-.13,fov:50};function Sr(s,t){let e=(Math.imul(s,1597334677)^Math.imul(t,3812015801))>>>0;return e^=e>>>16,e=Math.imul(e,2246822519)>>>0,e^=e>>>13,(e&65535)/65535}function fi(s,t){let e=Math.floor(s),n=Math.floor(t),i=s-e,r=t-n;i=i*i*(3-2*i),r=r*r*(3-2*r);let o=Sr(e,n),a=Sr(e+1,n),c=Sr(e,n+1),u=Sr(e+1,n+1);return o+(a-o)*i+(c-o)*r+(o-a-c+u)*i*r}var Un=(s,t)=>fi(s,t)*.55+fi(s*2.1+7,t*2.1+3)*.3+fi(s*4.3+1,t*4.3+11)*.15,le=s=>eo-6e-4*Math.max(0,s-60),Fn=s=>{let t=le(Math.min(s,60));if(s<60)return t;if(s<190){let e=(s-60)/130;return t+4.4*e*e*(3-2*e)}return t+4.4+Math.min(3.5,(s-190)*.0075)},pt=6.3,On=28,$t=6.2,sn=86;function za(s,t){let e=(r,o,a)=>{let c=Math.ceil(r.len/2)+1,u=new Float32Array(c);for(let h=0;h<c;h++){let d=h*2,f=r.at(d),p=r.dir(d),m=0;for(let _ of[7,9,11])m+=t.raw(f.x+p.dz*_*o,f.z-p.dx*_*o);u[h]=a(f.x,Math.max(Yt+2.2,Math.min(16,m/3)),f.z)}let l=new Float32Array(c);for(let h=0;h<c;h++){let d=0,f=0;for(let p=-4;p<=4;p++){let m=h+p;m>=0&&m<c&&(d+=u[m],f++)}l[h]=d/f}return h=>{let d=Math.max(0,Math.min(c-1.001,h/2)),f=Math.floor(d);return l[f]+(l[f+1]-l[f])*(d-f)}},n=e(s.riverN,1,(r,o)=>r<74&&r>10?4.6:o),i=e(s.riverS,-1,(r,o)=>r<205?le(r)-.6:r<285?Math.max(o,9.6):o);return{north:n,south:i}}function ka(s){return(t,e)=>{if(t<-120||t>700)return!1;let n=s.riverN.project(t,e),i=s.riverS.project(t,e);return n.lat<1.2&&i.lat>-1.2&&n.dist<120&&i.dist<120}}function ro(s,t,e){return jt(512,512,(n,i,r)=>{let o=Ht(t);n.fillStyle=s,n.fillRect(0,0,i,r);for(let a=0;a<9e3;a++){let c=o();n.fillStyle=c<.5?`rgba(0,0,0,${.04+o()*.06})`:`rgba(255,255,255,${.03+o()*.05})`,n.fillRect(o()*i,o()*r,1+o()*2.5,1+o()*2.5)}if(e){let a=r/8,c=i/5;for(let u=0;u<8;u++)for(let l=-1;l<6;l++){let h=u%2*c/2,d=o();n.fillStyle=`rgba(${d<.5?"30,28,25":"235,230,220"},${.05+o()*.08})`,n.fillRect(l*c+h+2,u*a+2,c-4,a-4),n.fillStyle="rgba(20,18,16,.45)",n.fillRect(l*c+h,u*a,c,2.5),n.fillRect(l*c+h,u*a,2.5,a)}}else{for(let a=0;a<r;a+=r/8)n.fillStyle="rgba(25,22,20,.25)",n.fillRect(0,a,i,2);for(let a=0;a<40;a++)n.fillStyle="rgba(30,28,26,.5)",n.beginPath(),n.arc(o()*i,Math.floor(o()*8)*r/8+r/16,2.5,0,7),n.fill()}Qt(n,i,r,{stains:3,streaks:3.5,cracks:1.5,moss:1.5,rust:.6,seed:t+5});for(let a=0;a<70;a++){let c=o()*i,u=r*(.2+o()*.9),l=n.createLinearGradient(0,0,0,u);l.addColorStop(0,`rgba(18,18,16,${.18+o()*.25})`),l.addColorStop(1,"rgba(18,18,16,0)"),n.fillStyle=l,n.fillRect(c,0,2+o()*7,u)}},{repeat:!0,rough:.92})}var Mf=null;function Ga(){return Mf??(Mf=ro("#6c6a64",12,!0))}var Oa=new Map;function Sf(s,t=3){let e=s+":"+t,n=Oa.get(e);if(n)return n;let i={r:(s>>16&255)/255,g:(s>>8&255)/255,b:(s&255)/255};return n=jt(256,256,(r,o,a)=>{let c=Ht(t);r.clearRect(0,0,o,a);let u=(l,h=0)=>`rgb(${Math.min(255,i.r*255*l+h*10)|0},${Math.min(255,i.g*255*l+h*6)|0},${Math.min(255,i.b*255*l)|0})`;r.strokeStyle="rgba(70,60,40,.9)",r.lineWidth=1.4;for(let l=0;l<10;l++){r.beginPath();let h=c()*o,d=c()*a;r.moveTo(h,d);for(let f=0;f<5;f++)h+=(c()-.5)*60,d+=(c()-.5)*60,r.lineTo(h,d);r.stroke()}for(let l=0;l<46;l++){let h=22+c()*(o-44),d=22+c()*(a-44),f=10+c()*15,p=c()*6.283,m=.55+c()*.75,_=c()<.15?1:0;r.save(),r.translate(h,d),r.rotate(p),r.scale(1,.55+c()*.45),r.fillStyle=u(m,_),r.beginPath(),r.moveTo(0,f*.9),r.bezierCurveTo(-f*1.1,f*.3,-f*1,-f*.6,-f*.35,-f*.55),r.bezierCurveTo(-f*.2,-f*1.05,f*.2,-f*1.05,f*.35,-f*.55),r.bezierCurveTo(f*1,-f*.6,f*1.1,f*.3,0,f*.9),r.fill(),r.strokeStyle=`rgba(255,255,220,${.12+c()*.12})`,r.lineWidth=1,r.beginPath(),r.moveTo(0,f*.8),r.lineTo(0,-f*.6),r.stroke(),r.restore()}},{rough:.8}),n.alphaTest=.5,n.side=ue,n.userData.organic=!0,n.userData.gain=2.4,n.map.generateMipmaps=!1,n.map.minFilter=Ln,Oa.set(e,n),n}var no=new De(1,1);function Tr(s,t,e,n,i){let r=Ht(i.seed),o=i.density??2.6,a=i.scale??1,c=new It,u=new Kt,l=new Ce,h=new I,d=new I;for(let f=e;f<n;f+=.45){let p=t(f,0),m=p.h,_=Math.max(1,Math.round(m*o/2.2));for(let b=0;b<_;b++){let v=Math.min(1.08,(b+r())/_*1.08),M=v*m,g=Un(f*.07+i.seed,M*.12)*.75+Un(f*.3,M*.3)*.25,x=i.cover-(v<.15?(.15-v)*2.5:0);if(g>x)continue;let y=.12+1*Math.pow(Math.max(0,(x-g)/Math.max(.05,x)),.7)*(.6+.8*Un(f*.15+3,M*.2+9)),S=t(f+(r()-.5)*.4,v),T=y>.55?3:y>.3?2:1;for(let w=0;w<T;w++){let E=y*(w+.4+r()*.6)/T,C=(.55+r()*.65)*a*(w===T-1?1.15:.9);h.copy(S.p).addScaledVector(S.n,E),h.y+=(r()-.5)*.3;let R=Math.atan2(S.n.x,S.n.z)+(r()-.5)*1.4;l.set(-(.2+r()*.9),R,(r()-.5)*3,"YXZ"),u.setFromEuler(l),d.set(C,C,C),c.compose(h,u,d);let L=no.clone().applyMatrix4(c),D=new I().copy(S.n).multiplyScalar(.8).add(new I(r()-.5,.55+r()*.3,r()-.5).multiplyScalar(.6)).normalize(),k=L.attributes.normal;for(let U=0;U<k.count;U++)k.setXYZ(U,D.x,D.y,D.z);L.userData.keepUV=!0;let A=w<T-1?0:r()<.12?3:v>.6||r()<.45?2:1;s[A].push(L)}if(i.curtains&&b===_-1&&Un(f*.045+i.seed*3,1.7)>1-i.curtains){let w=Math.min(m*.7,2.5+Un(f*.13,4.1)*6);for(let E=0;E<w;E+=.32){let C=t(f+(r()-.5)*.8,1-E/m),R=.25+.75*Math.sin(Math.PI*Math.min(1,E/w))*(.6+.6*Un(f*.3,E*.2));for(let L=0;L<3;L++){h.copy(C.p).addScaledVector(C.n,R*(.5+r()*.7)),h.y+=(r()-.5)*.25,l.set(-(.1+r()*.6),Math.atan2(C.n.x,C.n.z)+(r()-.5)*1.6,(r()-.5)*3,"YXZ"),u.setFromEuler(l),d.setScalar((.6+r()*.5)*a),c.compose(h,u,d);let D=no.clone().applyMatrix4(c);D.userData.keepUV=!0;let k=new I(C.n.x,.5+r()*.4,C.n.z).normalize(),A=D.attributes.normal;for(let U=0;U<A.count;U++)A.setXYZ(U,k.x,k.y,k.z);s[r()<.25?3:r()<.8?2:1].push(D)}}}if(i.drape&&v>.92&&r()<i.drape)for(let w=0;w<3;w++){let E=t(f+(r()-.5)*.6,1-w*.07-r()*.05);h.copy(E.p).addScaledVector(E.n,.25+r()*.2),l.set(-.1,Math.atan2(E.n.x,E.n.z)+(r()-.5),(r()-.5)*2,"YXZ"),u.setFromEuler(l),d.setScalar(.6+r()*.4),c.compose(h,u,d);let C=no.clone().applyMatrix4(c);C.userData.keepUV=!0;let R=C.attributes.normal;for(let L=0;L<R.count;L++)R.setXYZ(L,E.n.x,.3,E.n.z);s[1].push(C)}}}}function Se(s,t,e,n=1500){for(let i=0;i<e.length;i+=n){let r=nn(e.slice(i,i+n).map(o=>o.index?o.toNonIndexed():o),!1);if(r){let o=new St(r,t);o.castShadow=!0,o.receiveShadow=!0,s.add(o)}}}function Ba(s,t,e,n,i,r,o,a){let c=[],u=[],l=[],d=Math.ceil((i-n)/1.5);for(let g=0;g<=d;g++){let x=n+(i-n)*g/d,y=s.at(x),S=s.dir(x,2),T=S.dz*t,w=-S.dx*t,E=e(x);for(let C=0;C<=7;C++){let R=C/7,L=Yt-1.5+(E-(Yt-1.5))*R,D=r*Math.pow(R,1.3);c.push(y.x+T*D,L,y.z+w*D),u.push(x/4,L/4)}}let f=8;for(let g=0;g<d;g++)for(let x=0;x<7;x++){let y=g*f+x,S=y+1,T=y+f,w=T+1;t>0?l.push(y,T,S,S,T,w):l.push(y,S,T,S,w,T)}let p=new Mt;p.setAttribute("position",new Q(c,3)),p.setAttribute("uv",new Q(u,2)),p.setIndex(l),p.computeVertexNormals();let m=new kt;m.add(new St(p,o));let _=[],b=[],v=[];for(let g=0;g<=d;g++){let x=n+(i-n)*g/d,y=s.at(x),S=s.dir(x,2),T=S.dz*t,w=-S.dx*t,E=e(x);for(let C of[r-.05,r+.45,r+3])_.push(y.x+T*C,E+(C<r+.4?.05:0),y.z+w*C),b.push(x/2,C/2)}for(let g=0;g<d;g++)for(let x=0;x<2;x++){let y=g*3+x,S=y+1,T=y+3,w=T+1;t>0?v.push(y,T,S,S,T,w):v.push(y,S,T,S,w,T)}let M=new Mt;return M.setAttribute("position",new Q(_,3)),M.setAttribute("uv",new Q(b,2)),M.setIndex(v),M.computeVertexNormals(),m.add(new St(M,a)),m}function io(s,t,e,n){return(i,r)=>{let o=s.at(i),a=s.dir(i,2),c=a.dz*t,u=-a.dx*t,l=e(i),h=Yt-.2,d=h+(l-h)*Math.min(1,r),f=n*Math.pow(Math.min(1,(d-(Yt-1.5))/(l-(Yt-1.5))),1.3);return{p:new I(o.x+c*f,d,o.z+u*f),n:new I(-c,0,-u),h:l-h}}}var Tf=()=>{let s=new qt({color:2304539,roughness:.04,metalness:0});return s.userData.water=!0,s.name="water",s};function wf(s){let t=s.riverN,e=s.riverS,n=[],i=[],r=[],o=Math.ceil(t.len/2);for(let u=0;u<=o;u++){let l=t.at(t.len*u/o),h=e.project(l.x,l.z),d=e.at(h.s);for(let[f,p]of[[l,0],[d,1]]){let m=(l.x+d.x)/2,_=(l.z+d.z)/2,b=f.x-m,v=f.z-_,M=Math.hypot(b,v)||1;n.push(f.x+b/M*.6,Yt,f.z+v/M*.6),i.push(f.x/8,f.z/8)}}for(let u=0;u<o;u++){let l=u*2,h=l+1,d=l+2,f=l+3;r.push(l,h,d,h,f,d)}let a=new Mt;return a.setAttribute("position",new Q(n,3)),a.setAttribute("uv",new Q(i,2)),a.setIndex(r),a.computeVertexNormals(),a.attributes.normal.getY(0)<0&&(a.setIndex(r.map((u,l)=>r[l-l%3+[0,2,1][l%3]])),a.computeVertexNormals()),a}function Va(s,t){let e=new kt;e.add(new St(wf(s),Tf()));let n=ro("#8d8a82",11,!0),i=ro("#7f7c75",23,!1),r=ne("#8f8b83",!1),o=s.riverN.project(-110,-45).s,a=s.riverN.project(680,300).s,c=s.riverS.project(-110,-30).s,u=s.riverS.project(680,320).s;e.add(Ba(s.riverN,1,t.north,o,a,.9,n,r)),e.add(Ba(s.riverS,-1,t.south,c,u,1.6,i,r));{let p=io(s.riverS,-1,t.south,1.6),m=[];for(let _=s.riverS.project(-30,0).s;_<s.riverS.project(215,100).s;_+=5.5){let b=p(_,0),v=p(_,.86),M=b.p.clone().add(v.p).multiplyScalar(.5).addScaledVector(b.n,.12),g=b.p.distanceTo(v.p),x=new Et(1.1,g,.45),y=v.p.clone().sub(b.p).normalize(),S=new Kt().setFromRotationMatrix(new It().makeBasis(new I().crossVectors(y,b.n).normalize(),y,b.n));x.applyQuaternion(S),x.translate(M.x,M.y,M.z);let T=x.attributes.position,w=x.attributes.uv;for(let E=0;E<T.count;E++)w.setXY(E,(T.getX(E)+T.getZ(E))/4,T.getY(E)/4);m.push(x.toNonIndexed())}Se(e,i,m)}let l=[6976552,9348150,12373064,13678674],h=[[],[],[],[]],d=io(s.riverS,-1,t.south,1.6),f=io(s.riverN,1,t.north,.9);return Tr(h,d,s.riverS.project(-40,0).s,s.riverS.project(300,170).s,{cover:.76,seed:5,drape:.6,density:2.6,curtains:.45}),Tr(h,d,s.riverS.project(300,170).s,s.riverS.project(560,320).s,{cover:.42,seed:6,density:1.6}),Tr(h,f,s.riverN.project(-30,-25).s,s.riverN.project(80,15).s,{cover:.55,seed:7,drape:.3}),Tr(h,f,s.riverN.project(80,15).s,s.riverN.project(560,290).s,{cover:.38,seed:8,density:1.8}),console.log("ivy cards",h.map(p=>p.length).join(" ")),h.forEach((p,m)=>Se(e,Sf(l[m],3+m),p)),e.traverse(p=>{p instanceof St&&(p.receiveShadow=!0,p.castShadow=!0)}),e}var Pt=(s,t)=>{let e=0,n=s.len;for(let i=0;i<40;i++){let r=(e+n)/2;s.at(r).x<t?e=r:n=r}return(e+n)/2},W=(s,t,e)=>{e.attributes.uv||e.setAttribute("uv",new Q(new Float32Array(e.attributes.position.count*2),2));let n=s.get(t);n||(n=[],s.set(t,n)),n.push(e)},Tt=(s,t,e,n,i,r,o=0,a=0,c=0)=>{let u=new Et(s,t,e);return u.rotateZ(c),u.rotateX(a),u.rotateY(o),u.translate(n,i,r),u},ce=(s,t,e,n=4)=>{let i=new I().subVectors(t,s),r=new Vt(e,e,i.length(),n,1,!0);return r.applyQuaternion(new Kt().setFromUnitVectors(new I(0,1,0),i.clone().normalize())),r.translate((s.x+t.x)/2,(s.y+t.y)/2,(s.z+t.z)/2),r},he=(s,t)=>Math.atan2(s,t),Af=()=>({ballast:at(13811366,{map:"ballast_light",rough:.95}),ballastDark:at(4866619,{map:"ballast",rough:.95}),sleeper:ne("#6d6760",!1),rail:at(6109736,{rough:.8,metal:.3}),head:at(12105392,{rough:.25,metal:.9}),steel:Ta("#7c8480"),galv:at(13948626,{rough:.45,metal:.25}),wire:at(2762274,{rough:.5,metal:.6}),copper:at(5982776,{rough:.45,metal:.7}),insul:at(7031354,{rough:.4}),fence:at(7106668,{rough:.6,metal:.4}),conc:ne("#a19d95"),concDark:ne("#7c7871",!1),girder:jt(256,256,(s,t,e)=>{s.fillStyle="#e6e5e0",s.fillRect(0,0,t,e),Qt(s,t,e,{stains:.35,streaks:.5,rust:0,seed:71});for(let n=0;n<t;n+=128)s.fillStyle="rgba(60,55,50,.08)",s.fillRect(n,0,1,e)},{repeat:!0,rough:.7}),green:jt(128,128,(s,t,e)=>{s.fillStyle="#3e7a55",s.fillRect(0,0,t,e),Qt(s,t,e,{stains:1,rust:.8,streaks:.8,seed:13})},{repeat:!0,rough:.6,metal:.2}),blue:jt(128,128,(s,t,e)=>{s.fillStyle="#4f6b80",s.fillRect(0,0,t,e),Qt(s,t,e,{stains:1,rust:1.2,streaks:1,seed:19})},{repeat:!0,rough:.65,metal:.2}),brick:jt(256,256,(s,t,e)=>{let n=Ht(33);s.fillStyle="#5b3a2e",s.fillRect(0,0,t,e);for(let i=0;i<16;i++)for(let r=-1;r<9;r++){let o=n();s.fillStyle=`rgb(${120+o*50|0},${62+o*30|0},${48+o*20|0})`,s.fillRect(r*32+i%2*16+1,i*16+1,30,14)}Qt(s,t,e,{stains:2.5,streaks:2,seed:35})},{repeat:!0,rough:.9}),asphalt:_r("#bcae98"),platSide:ne("#8d8981"),white:at(13618371,{rough:.85}),yellow:at(13214268,{rough:.8}),canopyRoof:at(5198162,{rough:.6,metal:.3}),canopyUnder:at(14276300,{rough:.8}),column:at(14207370,{rough:.6,metal:.1}),lamp:(()=>{let s=at(16776175,{emissive:16774364,glow:1.6,rough:.5});return s.userData.clean=!0,s})(),red:at(10107692,{rough:.7}),dark:at(789774,{rough:.95})});function wr(s,t,e,n,i,r,o={}){let a=(o.gauge??1.067)/2+0,c=o.gauge&&o.gauge>1.3?2.4:2;o.ballast!==!1&&W(s,t.ballast,At(e,[[2.2,-.85],[1.45,-.33],[-1.45,-.33],[-2.2,-.85]],r,{s0:n,s1:i,step:3,tile:3}));let u=o.detail!==!1;if(o.sleepers!==!1&&u)for(let l of ve(e,.62,n+.3,i)){let h=Tt(c,.16,.24,l.x,r(l.s)-.24,l.z,he(l.dx,l.dz)+Math.PI/2);W(s,t.sleeper,h)}for(let l of[a,-a])W(s,t.rail,At(e,[[.07,-.17],[.07,-.15],[.012,-.13],[.012,-.04],[-.012,-.04],[-.012,-.13],[-.07,-.15],[-.07,-.17]].map(([h,d])=>[h+l,d]),r,{s0:n,s1:i,step:4,tile:4})),W(s,t.head,At(e,[[.034,-.04],[.034,0],[-.034,0],[-.034,-.04]].map(([h,d])=>[h+l,d]),r,{s0:n,s1:i,step:4,tile:4,closed:!1}));if(o.third&&(W(s,t.steel,At(e,[[.05,-.02],[.05,.12],[-.05,.12],[-.05,-.02]].map(([l,h])=>[l+o.third,h]),r,{s0:n,s1:i,step:4})),W(s,t.sleeper,At(e,[[.16,.2],[.16,.24],[-.14,.24],[-.14,.2]].map(([l,h])=>[l+o.third,h]),r,{s0:n,s1:i,step:4,closed:!0})),u))for(let l of ve(e,5,n+1,i))W(s,t.steel,Tt(.08,.4,.12,l.x+l.dz*o.third,r(l.s)+.02,l.z-l.dx*o.third,he(l.dx,l.dz)))}function so(s,t,e,n,i,r,o,a,c){let u=Ht(41),l=ve(a,o,n,i),h=[];for(let d of l){let f=d.dz,p=-d.dx,m=e.map(x=>{let y=x.project(d.x,d.z);return y.dist<12?(x.at(y.s).x-d.x)*f+(x.at(y.s).z-d.z)*p:NaN}).filter(x=>x===x);if(!m.length)continue;let _=Math.min(...m)-3.1,b=Math.max(...m)+3.1,v=r(d.x)-.4,M=7,g=(x,y)=>new I(d.x+f*x,v+y,d.z+p*x);for(let x of[_,b]){W(s,t.galv,Tt(.32,M,.22,d.x+f*x,v+M/2,d.z+p*x,he(d.dx,d.dz))),W(s,t.concDark,Tt(.7,.5,.7,d.x+f*x,v+.1,d.z+p*x,he(d.dx,d.dz)));for(let y=.6;y<M-.4;y+=.55)W(s,t.galv,ce(g(x-.14,y),g(x+.14,y+.5),.018))}for(let x of[M-.15,M-.85])W(s,t.galv,ce(g(_,x),g(b,x),.05,5));for(let x=_;x<b-.6;x+=.7)W(s,t.galv,ce(g(x,M-.85),g(x+.7,M-.15),.02));h.push(m.map(x=>({x:d.x+f*x,z:d.z+p*x})));for(let x of m)W(s,t.galv,ce(g(x+.2,M-.85),g(x+.2,5.95),.03)),W(s,t.insul,ce(g(x+.2,6.2),g(x+.2,5.85),.05,6)),W(s,t.galv,ce(g(x+.2,5.85),g(x,5.25),.022))}for(let d of e){let f=d.project(a.at(n).x,a.at(n).z).s,p=d.project(a.at(i).x,a.at(i).z).s,m=2.5,_=null,b=null;for(let v=f;v<=p;v+=m){let M=d.at(v),g=r(M.x),x=(v-f)%o/o,y=4*x*(1-x)*.55,S=Math.sin((v-f)/o*Math.PI)*.2,T=d.dir(v),w=T.dz,E=-T.dx,C=new I(M.x+w*S*.3,g+6.35-y,M.z+E*S*.3),R=new I(M.x+w*S,g+5.1,M.z+E*S);_&&(W(s,t.wire,ce(_,C,.014,3)),W(s,t.copper,ce(b,R,.012,3))),Math.round(v/m)%2===0&&W(s,t.wire,ce(C,R,.005,3)),_=C,b=R}}}function Ef(s,t,e,n){for(let i of e.platforms){let r=i.slice(0,-1),o=new Ne(r.map(A=>new nt(A[0],-A[1]))),a=new We(o,{depth:te-(le(0)-1.2),bevelEnabled:!1});a.rotateX(-Math.PI/2),a.translate(0,le(0)-1.2,0);let c=a.attributes.position,u=a.attributes.uv,l=a.attributes.normal;for(let A=0;A<c.count;A++)Math.abs(l.getY(A))>.5?u.setXY(A,c.getX(A)/5,c.getZ(A)/5):u.setXY(A,(c.getX(A)+c.getZ(A))/3,c.getY(A)/3);let h=a.clone(),d=a.clone(),f=(A,U)=>{let N=A.toNonIndexed(),P=N.attributes.position,Z=N.attributes.normal,j=N.attributes.uv,rt=[],H=[],lt=[];for(let Ut=0;Ut<P.count;Ut+=3)if(Z.getY(Ut)>.5===U)for(let _t=0;_t<3;_t++)rt.push(P.getX(Ut+_t),P.getY(Ut+_t),P.getZ(Ut+_t)),H.push(Z.getX(Ut+_t),Z.getY(Ut+_t),Z.getZ(Ut+_t)),lt.push(j.getX(Ut+_t),j.getY(Ut+_t));let ct=new Mt;return ct.setAttribute("position",new Q(rt,3)),ct.setAttribute("normal",new Q(H,3)),ct.setAttribute("uv",new Q(lt,2)),ct};n.add(new St(f(h,!0),t.asphalt)),n.add(new St(f(d,!1),t.platSide));let p=0,m=1,_=0;for(let A=0;A<r.length;A++){let U=r[A],N=r[(A+1)%r.length],P=Math.hypot(N[0]-U[0],N[1]-U[1]);P>p&&(p=P,m=(N[0]-U[0])/P,_=(N[1]-U[1])/P)}let b=0,v=0;for(let A of r)b+=A[0],v+=A[1];b/=r.length,v/=r.length;let M=1e9,g=-1e9,x=1e9,y=-1e9;for(let A of r){let U=(A[0]-b)*m+(A[1]-v)*_,N=-(A[0]-b)*_+(A[1]-v)*m;M=Math.min(M,U),g=Math.max(g,U),x=Math.min(x,N),y=Math.max(y,N)}let S=he(m,_),T=(A,U)=>({x:b+m*A-_*U,z:v+_*A+m*U}),w=g-M,E=y-x;for(let A of[x,y]){let U=T((M+g)/2,A-Math.sign(A)*.15),N=T((M+g)/2,A-Math.sign(A)*.9);W(s,t.white,Tt(.18,.02,w-1,U.x,te+.01,U.z,S)),W(s,t.yellow,Tt(.3,.02,w-1,N.x,te+.012,N.z,S))}let C=M+3,R=g-3;for(let A=C;A<=R;A+=9){let U=T(A,(x+y)/2);if(W(s,t.column,Tt(.3,3.4,.3,U.x,te+1.7,U.z,S)),W(s,t.red,Tt(.34,.5,.34,U.x,te+.25,U.z,S)),W(s,t.steel,Tt(E-.6,.25,.2,U.x,te+3.35,U.z,S)),Math.round(A/9)%3===0){let N=T(A+3,(x+y)/2);W(s,t.red,Tt(.5,.45,1.8,N.x,te+.23,N.z,S))}}let L=T((C+R)/2,(x+y)/2),D=R-C+3,k=Aa("#3e4142",10,{roof:!0});for(let A of[-1,1]){let U=(E-.1)/2,N=new Et(U,.1,D);N.translate(A*U/2,0,0),N.rotateZ(A*.07),N.translate(0,te+3.62,0),Ea(N,2),N.rotateY(S),N.translate(L.x,0,L.z),W(s,k,N);let P=T((C+R)/2,(x+y)/2+A*(E-.1)/2);W(s,t.steel,Tt(.1,.38,D,P.x,te+3.7,P.z,S))}W(s,t.canopyUnder,Tt(E-.4,.04,D-.2,L.x,te+3.46,L.z,S));for(let A=C;A<=R;A+=4.5)for(let U of[-E*.22,E*.22]){let N=T(A,(x+y)/2+U);W(s,t.lamp,Tt(.12,.05,1.2,N.x,te+3.42,N.z,S))}for(let A=C+5;A<=R;A+=18){let U=T(A,(x+y)/2);W(s,t.white,Tt(.08,.45,1.8,U.x,te+2.95,U.z,S)),W(s,t.dark,Tt(.09,.1,1.8,U.x,te+3.1,U.z,S))}for(let A=C;A<=R;A+=27){let U=T(A,(x+y)/2);W(s,t.yellow,Tt(.42,1.1,.06,U.x,te+1.9,U.z,S))}}}function Rf(s,t,e,n){let i=e.maruA,r=e.maruB,o=Pt(i,On)-12,a=Pt(i,sn)+8,c=Pt(r,On)-12,u=Pt(r,sn+4)+8,l=new ye(i.pts.map((m,_)=>{let b=r.at(r.project(m[0],m[1]).s);return[(m[0]+b.x)/2,(m[1]+b.z)/2]})).smooth(1.5,3),h=(m,_)=>{let b=e.riverN.project(m,_),v=e.riverS.project(m,_);return b.lat<.5&&v.lat>-.5},d=()=>pt;for(let[m,_,b]of[[i,o,a],[r,c,u]])wr(s,t,m,_,b,d,{third:-1.45,gauge:1.435});{let m=l.project(i.at(o).x,i.at(o).z).s,_=l.project(i.at(a).x,i.at(a).z).s;W(s,t.ballast,At(l,[[3.2,-.44],[-3.2,-.44]],()=>pt,{s0:Math.min(m,_),s1:Math.max(m,_),step:2,tile:3}))}{let m=e.riverN,_=m.project(12,-30).s,b=m.project(76,0).s,v=Math.min(_,b),M=Math.max(_,b),g=[],x=[],y=[],S=U=>{let N=m.at(U),P=N.dz,Z=-N.dx,j=Math.min(i.project(N.x,N.z).dist,r.project(N.x,N.z).dist),rt=Math.max(1.2,Math.min(13,j-2.2));return[{x:N.x+P*(rt+.8),z:N.z+Z*(rt+.8),y:pt-.42},{x:N.x+P*rt,z:N.z+Z*rt,y:pt-.42},{x:N.x-P*.05,z:N.z-Z*.05,y:4.64}]},T=S(v),w=v;y.push(T[1]);for(let U=v+1.5;U<=M+1e-6;U+=1.5){let N=S(U);for(let P=0;P<2;P++){let Z=T[P],j=T[P+1],rt=N[P],H=N[P+1],lt=Math.hypot(j.x-Z.x,j.y-Z.y,j.z-Z.z)/3,ct=P?.27:0;g.push(Z.x,Z.y,Z.z,rt.x,rt.y,rt.z,j.x,j.y,j.z,j.x,j.y,j.z,rt.x,rt.y,rt.z,H.x,H.y,H.z),x.push(w/3,ct,U/3,ct,w/3,ct+lt,w/3,ct+lt,U/3,ct,U/3,ct+lt)}y.push(N[1]),T=N,w=U}let E=new Mt;if(E.setAttribute("position",new Q(g,3)),E.setAttribute("uv",new Q(x,2)),E.computeVertexNormals(),E.attributes.normal.getY(0)<0){let U=E.attributes.position;for(let N=0;N<U.count;N+=3){for(let Z of[0,1,2]){let j=U.getComponent(N+1,Z);U.setComponent(N+1,Z,U.getComponent(N+2,Z)),U.setComponent(N+2,Z,j)}let P=E.attributes.uv;for(let Z of[0,1]){let j=P.getComponent(N+1,Z);P.setComponent(N+1,Z,P.getComponent(N+2,Z)),P.setComponent(N+2,Z,j)}}E.computeVertexNormals()}W(s,Ga(),E);let C=at(13159110,{rough:.5,metal:.3}),R=jt(64,64,(U,N,P)=>{U.clearRect(0,0,N,P),U.strokeStyle="rgba(150,154,150,1)",U.lineWidth=2.2;for(let Z=-N;Z<N*2;Z+=11)U.beginPath(),U.moveTo(Z,0),U.lineTo(Z+P,P),U.stroke(),U.beginPath(),U.moveTo(Z,P),U.lineTo(Z+P,0),U.stroke()},{repeat:!0});R.transparent=!0,R.alphaTest=.3,R.side=ue;let L=[],D=[],k=0;for(let U=0;U+1<y.length;U++){let N=y[U],P=y[U+1],Z=Math.hypot(P.x-N.x,P.z-N.z),j=he(P.x-N.x,P.z-N.z);for(let ct of[1.6,.12])W(s,C,Tt(.05,.05,Z+.02,(N.x+P.x)/2,N.y+ct,(N.z+P.z)/2,j));W(s,C,Tt(.07,1.62,.07,N.x,N.y+.81,N.z));let rt=N.y+.15,H=N.y+1.58,lt=k+Z/.45;L.push(N.x,rt,N.z,P.x,rt,P.z,N.x,H,N.z,N.x,H,N.z,P.x,rt,P.z,P.x,H,P.z),D.push(k,0,lt,0,k,3.2,k,3.2,lt,0,lt,3.2),k=lt}let A=new Mt;A.setAttribute("position",new Q(L,3)),A.setAttribute("uv",new Q(D,2)),A.computeVertexNormals(),W(s,R,A)}let f=-1,p=-1;for(let m=0;m<l.len;m+=.5){let _=l.at(m);h(_.x,_.z)&&(f<0&&(f=m),p=m)}f-=2.5,p+=2.5,W(s,t.girder,At(l,[[4.4,-.4],[4.4,-2.95],[3.9,-3.15],[-3.9,-3.15],[-4.4,-2.95],[-4.4,-.4],[4.4,-.4]].reverse(),()=>pt,{s0:f,s1:p,step:1.5,tile:3})),W(s,t.girder,At(l,[[4.45,-.4],[4.45,-.6],[-4.45,-.6],[-4.45,-.4],[4.45,-.4]].reverse(),()=>pt,{s0:f,s1:p,step:2,tile:3}));for(let m of[f,p]){let _=l.at(m),b=l.dir(m);W(s,t.girder,Tt(8.8,2.75,.3,_.x,pt-1.77,_.z,he(b.dx,b.dz)+Math.PI/2))}for(let m of[f+.8,p-.8]){let _=l.at(m),b=l.dir(m);W(s,t.concDark,Tt(9.5,pt-2.9-Yt+1.5,2.2,_.x,(pt-2.9+Yt-1.5)/2,_.z,he(b.dx,b.dz)+Math.PI/2))}for(let m of[4.5,-4.5]){let _=l.offset(m,1),b=f-14,v=_.project(l.at(b).x,l.at(b).z).s,M=_.project(l.at(p).x,l.at(p).z).s;for(let g of[1.05,.55])W(s,t.fence,At(_,[[.025,g-.025],[.025,g+.025],[-.025,g+.025],[-.025,g-.025]],d,{s0:v,s1:M,step:3,closed:!0}));for(let g of ve(_,2,v,M))W(s,t.fence,Tt(.05,1.1,.05,g.x,pt+.55-.4,g.z));W(s,t.concDark,At(_,[[.25,-.4],[.25,0],[-.25,0],[-.25,-.4]],()=>pt-.35,{s0:v,s1:M,step:3}))}{let m=l.at(Pt(l,sn-1)),_=l.dir(Pt(l,sn-1)),b=he(_.dx,_.dz),v=_.dz,M=-_.dx,g=ne("#8a867e");for(let x of[4.9,-4.9])W(s,g,Tt(1.2,5.4,3,m.x+v*x,pt-.8+2.7-1,m.z+M*x,b));W(s,g,Tt(11,2.4,3,m.x,pt+4.2,m.z,b)),W(s,t.dark,Tt(9.2,5.2,.2,m.x+_.dx*9,pt+1.4,m.z+_.dz*9,b)),W(s,t.dark,Tt(.2,5.2,9,m.x+_.dx*4.5+v*4.5,pt+1.4,m.z+_.dz*4.5+M*4.5,b)),W(s,t.dark,Tt(.2,5.2,9,m.x+_.dx*4.5-v*4.5,pt+1.4,m.z+_.dz*4.5-M*4.5,b)),W(s,t.dark,Tt(9.2,.2,9,m.x+_.dx*4.5,pt+3.8,m.z+_.dz*4.5,b))}{let m=e.sotobori,_=m.offset(-$t,1),b=ne("#a29d94"),v=(L,D)=>e.sbY(L,D),M=(L,D)=>{let k=i.project(L,D),A=r.project(L,D);return Math.min(Math.abs(k.lat),Math.abs(A.lat))>2.6||k.dist>30},g=_.project(-8,-40).s,x=_.project(76,22).s,y=-1,S=-1;for(let L=g;L<x;L+=1){let D=_.at(L),k=_.dir(L),A=he(k.dx,k.dz)+Math.PI/2;if(D.x<14)continue;let U=M(D.x,D.z);U||(y<0&&(y=L),S=L);let N=i.project(D.x,D.z),P=r.project(D.x,D.z);if(!(N.lat<12&&P.lat>-12&&N.dist<30))continue;let j=U?pt-.6:pt+3.9,rt=v(D.x,D.z);W(s,b,Tt(1.05,rt+.2-j,.7,D.x,(rt+.2+j)/2,D.z,A))}if(y>=0){let L=m.project(_.at(y).x,_.at(y).z).s-3,D=m.project(_.at(S).x,_.at(S).z).s+3;for(let k of[[[-$t,pt+3.85],[$t,pt+3.85]],[[$t,pt+3.85],[-$t,pt+3.85]]])W(s,t.dark,At(m,k,()=>0,{s0:L,s1:D,step:1}));for(let k of[[[$t,pt+4],[$t,pt-.7]],[[$t,pt-.7],[$t,pt+4]]])W(s,t.dark,At(m,k,()=>0,{s0:L,s1:D,step:1}))}for(let[L,D]of[[i,-4.9],[r,4.9]]){let k=-1,A=-1;for(let U=0;U<L.len;U+=.5){let N=L.at(U),P={x:N.x+N.dz*D,z:N.z-N.dx*D};if(P.x<-20||P.x>70)continue;let Z=m.project(P.x,P.z);Z.lat>-$t-.5&&Z.lat<$t+.5&&Z.dist<12&&(k<0&&(k=U),A=U)}if(k>=0){let U=[[[D,pt+4],[D,pt-.7]],[[D,pt-.7],[D,pt+4]]];D<0&&U.reverse(),W(s,t.dark,At(L,U[0],()=>0,{s0:k,s1:A+1,step:1})),W(s,b,At(L,U[1],()=>0,{s0:k,s1:A+1,step:1,tile:3}))}}let T=at(14869212,{rough:.5,metal:.3}),w=m.offset(-$t+.25,1),E=w.project(-8,-40).s,C=w.project(76,22).s,R=L=>{let D=w.at(L);return D.x>-15&&D.x<85?v(D.x,D.z):n(D.x,D.z)};W(s,b,At(w,[[.15,0],[.15,.45],[-.15,.45],[-.15,0],[.15,0]],R,{s0:E,s1:C,step:1.5,tile:3}));for(let L of[1.15,.8])W(s,T,At(w,[[.035,L-.035],[.035,L+.035],[-.035,L+.035],[-.035,L-.035]],R,{s0:E,s1:C,step:1.5,closed:!0}));for(let L of ve(w,2,E,C))W(s,T,Tt(.07,.75,.07,L.x,R(L.s)+.45+.37,L.z))}}function Cf(s,t,e){let n=e.sobuA,i=e.sobuB,r=new ye(n.pts.map(u=>{let l=i.at(i.project(u[0],u[1]).s);return[(u[0]+l.x)/2,(u[1]+l.z)/2]})).smooth(2,3),o=u=>Fn(r.at(u).x),a=Pt(r,196),c=Pt(r,640);W(s,t.blue,At(r,[[4.4,-.6],[4.4,-2.6],[-4.4,-2.6],[-4.4,-.6],[4.4,-.6]].reverse(),o,{s0:a,s1:Pt(r,262),step:2,tile:3})),W(s,t.concDark,At(r,[[4.4,-.6],[4.4,-1.9],[-4.4,-1.9],[-4.4,-.6],[4.4,-.6]].reverse(),o,{s0:Pt(r,262),s1:c,step:3,tile:3}));for(let u of[4.5,-4.5])W(s,t.concDark,At(r.offset(u,2),[[.15,-.6],[.15,.9],[-.15,.9],[-.15,-.6],[.15,-.6]].reverse(),o,{s0:a,s1:c,step:3,tile:3}));for(let u of ve(r,16,Pt(r,262),c)){if(Math.abs(u.x-326)<18)continue;let l=o(u.s)-2.6;W(s,t.concDark,Tt(8,l-3,1.6,u.x,(l+3)/2,u.z,he(u.dx,u.dz)+Math.PI/2))}{let u=Pt(r,327),l=21,h=o(u)-.6,d=8.2,f=u-l,p=u+l;for(let m of[4.8,-4.8]){let _=r.offset(m,1),b=_.project(r.at(f).x,r.at(f).z).s,v=_.project(r.at(p).x,r.at(p).z).s,M=g=>h+d*Math.sin(Math.PI*Math.max(0,Math.min(1,(g-b)/(v-b))));W(s,t.green,At(_,[[.35,-.5],[.35,.5],[-.35,.5],[-.35,-.5]],M,{s0:b,s1:v,step:1.2,tile:2,closed:!0})),W(s,t.green,At(_,[[.4,0],[.4,-1.6],[-.4,-1.6],[-.4,0]],()=>h+.2,{s0:b-1,s1:v+1,step:2,closed:!0}));for(let g=1;g<12;g++){let x=b+(v-b)*g/12,y=_.at(x);W(s,t.green,ce(new I(y.x,h,y.z),new I(y.x,M(x)-.4,y.z),.06,4))}}for(let m=3;m<=9;m++){let _=m/12,b=(m+1)/12,v=(M,g)=>{let x=f+(p-f)*M,y=r.at(x),S=r.dir(x);return new I(y.x+S.dz*g,h+d*Math.sin(Math.PI*M)+.3,y.z-S.dx*g)};W(s,t.green,ce(v(_,4.8),v(b,-4.8),.08,4)),W(s,t.green,ce(v(_,-4.8),v(b,4.8),.08,4)),W(s,t.green,ce(v(_,4.8),v(_,-4.8),.12,4))}for(let m of[f-1,p+1]){let _=r.at(m),b=r.dir(m);W(s,ne("#8c867c",!1),Tt(10.5,h-4,2.2,_.x,(h+4)/2-.6,_.z,he(b.dx,b.dz)+Math.PI/2))}}for(let u of[n,i])wr(s,t,u,Pt(u,60),Pt(u,640),l=>Fn(u.at(l).x),{detail:!0});{let u=Pt(r,70),l=Pt(r,196);W(s,t.concDark,At(r,[[4.4,-.6],[4.4,-1.7],[-4.4,-1.7],[-4.4,-.6],[4.4,-.6]].reverse(),o,{s0:u,s1:l,step:2,tile:3}));for(let h of[4.5,-4.5])W(s,t.concDark,At(r.offset(h,2),[[.15,-.6],[.15,.9],[-.15,.9],[-.15,-.6],[.15,-.6]].reverse(),o,{s0:u,s1:l,step:3,tile:3}));for(let h of ve(r,14,u+10,l-4)){let d=o(h.s)-1.7,f=le(h.x)-1;d-f>.5&&W(s,t.concDark,Tt(1.4,d-f,1.4,h.x,(d+f)/2,h.z))}}}function Ha(s,t,e,n,i,r,o=1.5){let a=e/2,c=(a*a+i*i)/(2*i),u=n+i-c,l=new Ne;l.moveTo(-s/2,0),l.lineTo(-e/2,0),l.lineTo(-e/2,n),l.absarc(0,u,c,Math.atan2(n-u,-a),Math.atan2(n-u,a),!0),l.lineTo(e/2,0),l.lineTo(s/2,0),l.lineTo(s/2,t),l.lineTo(-s/2,t),l.closePath();let h=new We(l,{depth:r,bevelEnabled:!1,curveSegments:12});h.translate(0,0,-r/2);let d=h.attributes.position,f=h.attributes.uv,p=h.attributes.normal;for(let m=0;m<d.count;m++){let _=Math.abs(p.getZ(m));f.setXY(m,(_>.5?d.getX(m):d.getX(m)+d.getZ(m))/o,d.getY(m)/o)}return h}var ie=(s,t,e,n,i)=>(s.rotateY(i),s.translate(t,e,n),s);function Pf(s,t,e,n){let i=new ye(e.chuoN.pts.map(h=>{let d=e.chuoS.at(e.chuoS.project(h[0],h[1]).s);return[(h[0]+d.x)/2,(h[1]+d.z)/2]})).smooth(2,3),r=h=>le(i.at(h).x),o=Pt(i,300),a=Pt(i,560),c=ne("#9a9286",!1),u=at(2827810,{rough:.8});W(s,t.brick,At(i,[[5.2,-.4],[5.2,-1.2],[-5.2,-1.2],[-5.2,-.4],[5.2,-.4]].reverse(),r,{s0:o,s1:a,step:3,tile:4}));let l=10.5;for(let h of ve(i,l,o+l/2,a-l/2)){let d=r(h.s)-1.2,f=Math.min(n(h.x,h.z),d-4)-.3,p=d-f,m=he(h.dx,h.dz)+Math.PI/2;for(let _ of[5.3,-5.3]){let b=h.x+h.dz*_,v=h.z-h.dx*_;W(s,t.brick,ie(Ha(l,p,7.2,Math.min(p-1,5.4)-3.6,3.6,.9),b,f,v,m)),W(s,u,ie(new Et(7.2,Math.min(p-1,5.4),.2),b-h.dz*Math.sign(_)*.6,f+Math.min(p-1,5.4)/2,v+h.dx*Math.sign(_)*.6,m)),W(s,t.brick,ie(new Et(1.2,p,.5),b+h.dx*l/2+h.dz*Math.sign(_)*.35,f+p/2,v+h.dz*l/2-h.dx*Math.sign(_)*.35,m)),W(s,c,ie(new Et(l,.25,1.1),b,f+Math.min(p-1,5.4)-3.6,v,m)),W(s,c,ie(new Et(l,.4,1.3),b,d-.1,v,m))}}}function If(s,t,e){let n=[[299,136],[289,158],[293,162],[301,168],[304,170],[314,147],[311,144],[303,139]],i=0,r=0;for(let x of n)i+=x[0],r+=x[1];i/=n.length,r/=n.length;let o=-10/26,a=24/26,c=a,u=-o,l=4.9,h=34,d=15,f=Math.atan2(o,a),p=ne("#8a8172",!1),m=ne("#a39b8e",!1),_=(x,y)=>({x:i+o*x+c*y,z:r+a*x+u*y}),b=_(0,0);W(s,p,ie(new Et(d,1.1,h),b.x,l-.6,b.z,f)),W(s,at(14473940,{map:"asphalt_02",rough:.9}),ie(new Et(d-5,.12,h),b.x,l,b.z,f));let v=24,M=2.6,g=Yt+.4;for(let x of[-1,1]){let y=x*(d/2-.3),S=_(0,y);W(s,p,ie(Ha(v+6,l-.1-(Yt-.5),v,g-(Yt-.5),M,.6,1.2),S.x,Yt-.5,S.z,f+Math.PI/2));for(let T=0;T<=14;T++){let w=T/14,E=-v/2+v*w,C=g+M*(1-Math.pow(2*w-1,2)),R=_(E,y+x*.05);W(s,m,ie(new Et(.65,.5,1.9),R.x,C+.25,R.z,f))}for(let T=-h/2+.6;T<=h/2-.6;T+=1.1){let w=_(T,y);W(s,m,ie(new Et(.3,.8,.3),w.x,l+.4,w.z,f))}{let T=_(0,y);W(s,m,ie(new Et(.4,.22,h),T.x,l+.9,T.z,f))}for(let T of[-h/2+1,h/2-1]){let w=_(T,y);W(s,m,ie(new Et(1,1.5,1),w.x,l+.75,w.z,f));let E=new Vt(.07,.1,3.4,8);E.translate(w.x,l+1.5+1.7,w.z),W(s,t.steel,E)}}{let x=[],y=[];for(let w=0;w<=16;w++){let E=w/16,C=-v/2+v*E,R=g+M*(1-Math.pow(2*E-1,2));for(let L of[-d/2+.3,d/2-.3]){let D=_(C,L);x.push(D.x,R,D.z)}}for(let w=0;w<16;w++){let E=w*2;y.push(E,E+2,E+1,E+1,E+2,E+3)}let T=new Mt;T.setAttribute("position",new Q(x,3)),T.setIndex(y),T.computeVertexNormals(),T.attributes.normal.getY(0)>0&&(T.setIndex(y.map((w,E)=>y[E-E%3+[0,2,1][E%3]])),T.computeVertexNormals()),W(s,p,T.toNonIndexed())}for(let[x,y]of[[[290,131],[283,154]],[[318,149],[309,175]]]){let S=Math.hypot(y[0]-x[0],y[1]-x[1]),T=(x[0]+y[0])/2,w=(x[1]+y[1])/2,E=Math.atan2(y[0]-x[0],y[1]-x[1]);W(s,t.blue,ie(new Et(2.6,1.1,S+4),T,4.2,w,E));for(let C of[-1.2,1.2]){let R=new Vt(.35,.35,S+4,10);R.rotateX(Math.PI/2),W(s,t.galv,ie(R,T+Math.cos(E)*C,5.1,w-Math.sin(E)*C,E))}}}function Wa(s,t){let e=new kt,n=new Map,i=Af(),r=o=>a=>le(o.at(a).x);for(let o of[s.chuoN,s.chuoS])wr(n,i,o,Pt(o,-140),Pt(o,560),r(o),{detail:!0});for(let o of[s.sobuA,s.sobuB])wr(n,i,o,Pt(o,-140),Pt(o,62),r(o));if(Ef(n,i,s,e),s.platforms.find(a=>a.some(c=>c[1]<10))){let c=s.chuoN.at(Pt(s.chuoN,34)),u=s.sobuA.at(Pt(s.sobuA,34)),l=(c.z+u.z)/2,h=s.chuoN.dir(Pt(s.chuoN,34)),d=he(h.dx,h.dz),f=jt(128,128,(v,M,g)=>{v.fillStyle="#e7e5de",v.fillRect(0,0,M,g);for(let x=0;x<g;x+=8)v.fillStyle="rgba(0,0,0,.18)",v.fillRect(0,x,M,1.5),v.fillStyle="rgba(255,255,255,.3)",v.fillRect(0,x+2,M,1);Qt(v,M,g,{streaks:.6,stains:.4,seed:91})},{repeat:!0,rough:.85}),p=9.2,m=new Et(4.6,p,9),_=m.attributes.position,b=m.attributes.uv;for(let v=0;v<_.count;v++)b.setXY(v,(_.getX(v)+_.getZ(v))/4.2,_.getY(v)/3.1);W(n,f,ie(m,34,te+p/2,l,d));{let v=[-2.3,0,0,2.3,0,0,0,1.5,0],M=new Mt;M.setAttribute("position",new Q(v,3)),M.computeVertexNormals(),M.setAttribute("uv",new Q(new Float32Array(6),2));for(let g of[-4.5,4.5]){let x=M.clone();x.translate(0,0,g),W(n,f,ie(x,34,te+p,l,d))}}for(let v of[-1,1]){let M=new Et(2.85,.1,9.8);M.rotateZ(v*.58),M.translate(v*1.2,0,0),W(n,i.canopyRoof,ie(M,34,te+p+.8,l,d))}}so(n,i,[s.chuoN,s.sobuA,s.sobuB,s.chuoS],Pt(s.chuoN,-130),Pt(s.chuoN,62),o=>le(o),48,s.chuoN,"beam"),so(n,i,[s.chuoN,s.chuoS],Pt(s.chuoN,100),Pt(s.chuoN,520),o=>le(o),50,s.chuoN,"beam"),so(n,i,[s.sobuA,s.sobuB],Pt(s.sobuA,100),Pt(s.sobuA,600),o=>Fn(o),50,s.sobuA,"beam"),Rf(n,i,s,t),Cf(n,i,s),Pf(n,i,s,t),If(n,i,s);{let o=s.riverS.offset(-1.9,1),a=o.project(-30,8).s,c=o.project(210,110).s,u=at(4016964,{rough:.6,metal:.35}),l=d=>le(o.at(d).x)-.55;W(n,i.concDark,At(o,[[.2,0],[.2,.35],[-.2,.35],[-.2,0]],l,{s0:a,s1:c,step:3,tile:2}));for(let d of[1.15,.75])W(n,u,At(o,[[.03,d-.03],[.03,d+.03],[-.03,d+.03],[-.03,d-.03]],l,{s0:a,s1:c,step:3}));for(let d of ve(o,1.8,a,c))W(n,u,Tt(.05,1.15,.05,d.x,l(d.s)+.35+.4,d.z));let h=at(9212047,{rough:.45,metal:.55});for(let d of ve(o,44,a+10,c)){let f=l(d.s),p=new Vt(.16,.2,8.6,10);p.translate(d.x,f+4.3,d.z),W(n,h,p),W(n,i.concDark,Tt(.9,.6,.9,d.x,f+.2,d.z));let m=s.chuoN.at(s.chuoN.project(d.x,d.z).s);W(n,h,ce(new I(d.x,f+7.2,d.z),new I(m.x,f+7.2,m.z),.06,6)),W(n,h,ce(new I(d.x,f+5.8,d.z),new I(m.x,f+7.1,m.z),.04,5)),W(n,i.galv,Tt(.5,.5,.4,d.x,f+2.2,d.z))}}for(let[o,a]of n)Se(e,o,a,800);return e.traverse(o=>{o instanceof St&&(o.castShadow=!0,o.receiveShadow=!0)}),e}function Xa(s){let t=0;for(let e=0;e<s.length-1;e++)t+=s[e][0]*s[e+1][1]-s[e+1][0]*s[e][1];return t/2}var dt=(s,t,e=0)=>Math.abs(Math.sin(s*12.9898+t*78.233+e*37.719)*43758.5453)%1;function Lf(){let s=document.createElement("canvas");s.width=512,s.height=256;let t=s.getContext("2d"),e=Ht(77),n=["#f2f0ea","#b8312a","#1f4f8a","#e8c330","#2f6a3c","#eeeeee","#d8641f","#3a3a3a"];for(let o=0;o<8;o++){let a=o*64;t.fillStyle=n[o],t.fillRect(a+3,2,58,252),t.strokeStyle="rgba(0,0,0,.4)",t.lineWidth=3,t.strokeRect(a+4,3,56,250);let c=o===0||o===5||o===3?"#2a2a2a":"#f4f2ea";t.fillStyle=c;for(let u=18;u<236;u+=30){let l=3+Math.floor(e()*4);for(let h=0;h<l;h++)e()<.5?t.fillRect(a+14+e()*24,u+e()*18,14+e()*14,3):t.fillRect(a+16+e()*28,u+e()*6,3,10+e()*14)}}let i=new Ie(s);i.colorSpace=Ot;let r=new qt({map:i,roughness:.6,side:ue});return r.userData.weather=.15,r}function Nf(){let s=document.createElement("canvas");s.width=256,s.height=128;let t=s.getContext("2d"),e=Ht(303);t.fillStyle="#c4c8cc",t.fillRect(0,0,256,128);for(let r=0;r<4;r++){let o=r*64,a=t.createLinearGradient(0,10,0,120);a.addColorStop(0,"#5a5e60"),a.addColorStop(.5,"#8a8274"),a.addColorStop(1,"#4a4844"),t.fillStyle=a,t.fillRect(o+3,10,58,112),t.fillStyle="rgba(255,240,210,.55)",t.fillRect(o+3,10,58,6),e()<.6&&(t.fillStyle=`rgba(${180+e()*60|0},${170+e()*50|0},${150+e()*40|0},.5)`,t.fillRect(o+8+e()*20,70+e()*20,20+e()*20,30)),t.fillStyle="rgba(255,255,255,.12)",t.fillRect(o+3,10,58*.4,112)}t.fillStyle="#d0d4d8",t.fillRect(0,0,256,10);let n=new Ie(s);n.colorSpace=Ot,n.wrapS=me,n.anisotropy=8;let i=new qt({map:n,roughness:.25,metalness:.1,emissive:new ut(.22,.19,.15),emissiveMap:n});return i.name="lobby",i.userData.weather=0,i}function Df(s,t){let n=document.createElement("canvas");n.width=512,n.height=512;let i=n.getContext("2d"),r=Ht(t),o=512,a=512,c=a/4,u=()=>{let h=r();return h<.2?`rgb(${160+r()*25|0},${166+r()*25|0},${172+r()*25|0})`:`rgb(${108+h*30|0},${116+h*30|0},${124+h*30|0})`};if(s==="glass"){i.fillStyle="#38434b",i.fillRect(0,0,o,a);for(let h=0;h<4;h++)for(let d=0;d<8;d++){let f=d*o/8,p=h*c,m=r();i.fillStyle=`rgb(${52+m*8|0},${63+m*8|0},${72+m*9|0})`,i.fillRect(f+2,p+3,o/8-4,c-6),r()<.015&&(i.fillStyle="rgba(120,124,120,.25)",i.fillRect(f+2,p+3,o/8-4,(c-6)*(.3+r()*.5)))}for(let h=0;h<4;h++)i.fillStyle="rgb(112,122,128)",i.fillRect(0,h*c+c-9,o,7);for(let h=0;h<=8;h++)i.fillStyle="rgba(150,158,164,.5)",i.fillRect(h*o/8-1,0,2,a)}else if(s==="wood"){let h=t%3===0;if(i.fillStyle="#ddd6c8",i.fillRect(0,0,o,a),h)for(let d=0;d<o;d+=6)i.fillStyle="rgba(0,0,0,.08)",i.fillRect(d,0,2,a),i.fillStyle="rgba(255,255,255,.08)",i.fillRect(d+3,0,1,a);else for(let d=0;d<2500;d++)i.fillStyle=`rgba(${r()<.5?"0,0,0":"255,255,255"},${r()*.06})`,i.fillRect(r()*o,r()*a,3,3);for(let d=0;d<4;d++){let f=d*c;for(let p=0;p<4;p++){let m=p*o/4,_=r();if(_<.35){let b=o/4*.6,v=m+(o/4-b)/2,M=f+c*.3,g=c*.35;i.fillStyle="#b4b6b4",i.fillRect(v-3,M-3,b+6,g+6),i.fillStyle=r()<.5?"#c8ccc8":"#8e969c",i.fillRect(v,M,b,g),i.fillStyle="#a2a4a2",i.fillRect(v+b/2-1.5,M,3,g);for(let y=v+6;y<v+b;y+=8)i.fillStyle="rgba(90,90,88,.5)",i.fillRect(y,M,1.5,g);let x=i.createLinearGradient(0,M+g,0,M+g+50);x.addColorStop(0,"rgba(60,56,50,.22)"),x.addColorStop(1,"rgba(60,56,50,0)"),i.fillStyle=x,i.fillRect(v+r()*b,M+g+4,3,50)}else if(_<.6){let b=o/4*.7,v=m+(o/4-b)/2,M=f+c*.12,g=c*.72;i.fillStyle="#a8aaa8",i.fillRect(v-3,M-3,b+6,g+6),i.fillStyle="#6e767c",i.fillRect(v,M,b,g),r()<.6&&(i.fillStyle="rgba(225,220,205,.85)",i.fillRect(v,M,b*.5,g)),i.fillStyle="#9a9c9a",i.fillRect(v+b/2-1.5,M,3,g)}else _<.7&&(i.fillStyle="#8a8c8a",i.fillRect(m+o/8-8,f+c*.3,16,16))}i.fillStyle="rgba(50,46,40,.18)",i.fillRect(0,f+c-4,o,4)}Qt(i,o,a,{streaks:.35,stains:.22,cracks:h?0:.15,seed:t+3})}else{let h=s==="tile"?"#d8cfbe":s==="old"?"#d2ccbf":s==="flats"?"#e6e3dc":"#dcd9d2";if(i.fillStyle=h,i.fillRect(0,0,o,a),s==="tile"||s==="old")for(let d=0;d<a;d+=6)i.fillStyle="rgba(0,0,0,.05)",i.fillRect(0,d,o,1);for(let d=0;d<1500;d++)i.fillStyle=`rgba(${r()<.5?"0,0,0":"255,255,255"},${r()*.025})`,i.fillRect(r()*o,r()*a,2,2);for(let d=0;d<4;d++){let f=d*c;if(s==="flats"){i.fillStyle="#8c9196",i.fillRect(0,f+6,o,c-40);for(let p=0;p<4;p++){let m=p*o/4;i.fillStyle=u(),i.fillRect(m+14,f+12,o/4-28,c-56),i.fillStyle="rgba(230,230,225,.8)",i.fillRect(m+o/8-2,f+12,4,c-56),r()<.35&&(i.fillStyle="rgba(235,230,215,.85)",i.fillRect(m+14,f+12,(o/4-28)*.5,c-56)),i.fillStyle="#d9d6ce",i.fillRect(m,f+6,6,c-40)}if(t%2===0){i.fillStyle="rgba(176,192,204,.8)",i.fillRect(0,f+c-36,o,32);for(let p=0;p<8;p++)i.fillStyle="rgba(200,206,210,.9)",i.fillRect(p*o/8,f+c-36,2,32);i.fillStyle="#d4d8dc",i.fillRect(0,f+c-38,o,4)}else i.fillStyle="#f0eee8",i.fillRect(0,f+c-36,o,32);i.fillStyle="rgba(0,0,0,.18)",i.fillRect(0,f+c-36,o,3),i.fillStyle="rgba(0,0,0,.25)",i.fillRect(0,f+c-4,o,4);for(let p=0;p<4;p++)r()<.5&&(i.fillStyle="#cfcdc6",i.fillRect(p*o/4+o/4-46,f+c-58,34,22))}else if(s==="office"){let p=f+c*.28,m=c*.5;i.fillStyle="#b8bdc2",i.fillRect(0,p-3,o,m+6);for(let _=0;_<16;_++)i.fillStyle="rgba(0,0,0,.07)",i.fillRect(_*o/16,f,1.5,p-f-3),i.fillRect(_*o/16,p+m+3,1.5,f+c-p-m-3);i.fillStyle="rgba(0,0,0,.06)",i.fillRect(0,f+(p-f)*.5,o,1.5),i.fillStyle="rgba(20,22,24,.4)",i.fillRect(0,p-3,o,8);for(let _=0;_<8;_++)i.fillStyle=u(),i.fillRect(_*o/8+3,p+5,o/8-6,m-5),r()<.3&&(i.fillStyle="rgba(235,232,222,.75)",i.fillRect(_*o/8+3,p,o/8-6,m*(.15+r()*.5)));i.fillStyle="rgba(255,255,255,.12)",i.fillRect(0,p,o,4),i.fillStyle="rgba(60,55,50,.15)",i.fillRect(0,f+c-5,o,5)}else{for(let p=0;p<4;p++){if(s==="old"&&r()<.1)continue;let m=o/4*.58,_=p*o/4+(o/4-m)/2,b=f+c*.24,v=c*.48;if(i.fillStyle="#a9aca9",i.fillRect(_-4,b-4,m+8,v+8),i.fillStyle=u(),i.fillRect(_,b,m,v),i.fillStyle="#b9bcba",i.fillRect(_+m/2-2,b,4,v),i.fillStyle="rgba(20,22,24,.45)",i.fillRect(_,b,m,v*.16),i.fillRect(_,b,m*.06,v),i.fillStyle="rgba(255,255,255,.35)",i.fillRect(_-5,b+v+4,m+10,4),r()<.3&&(i.fillStyle="rgba(235,230,215,.8)",i.fillRect(_,b,m,v*(.2+r()*.5))),r()<.35)i.fillStyle="#c4c3bd",i.fillRect(_+m+8,b+v*.55,30,20),i.fillStyle="#8a8985",i.fillRect(_+m+10,b+v*.55+4,12,12);else if(r()<.25){i.fillStyle="#c9ccce",i.fillRect(_+m+8,b+v*.2,26,v*.7);for(let M=0;M<v*.7;M+=5)i.fillStyle="rgba(60,62,64,.35)",i.fillRect(_+m+8,b+v*.2+M,26,2)}if(s==="old"&&r()<.3){let M=i.createLinearGradient(0,b+v,0,b+v+40);M.addColorStop(0,"rgba(70,68,64,.12)"),M.addColorStop(1,"rgba(70,68,64,0)"),i.fillStyle=M,i.fillRect(_+r()*m,b+v+8,2,40)}}i.fillStyle="rgba(60,55,50,.12)",i.fillRect(0,f+c-5,o,5)}}Qt(i,o,a,{streaks:s==="old"?.25:.08,stains:s==="old"?.15:.04,cracks:0,seed:t+3})}let l=new Ie(n);return l.colorSpace=Ot,l.wrapS=l.wrapT=me,l.anisotropy=8,l}var Uf={glass:[6259844,10269880,12635348,8033960,9085112,5207156,12109004,6851216],office:[15526628,14474456,13619924,14998992,12896460,15789800,13161180,14212318],flats:[15921386,15131352,14473422,15656148,13161698,14866120,13950436,15787734],old:[14735560,13682872,13157564,14998732,12368048,14208184,13160662,14469296,12897488],wood:[14735560,13682876,15525594,11839640,12893876,11048064,14471356,12365984],tile:[14866630,13943978,13420220,15525078,12104360,13151896,12492938,14733500]};function qa(s,t,e,n){let i={};for(let v of["glass","office","flats","old","tile","wood"])for(let M=0;M<3;M++)i[v+M]=[];let r=[],o=[],a=[],c=[],u=[],l=s.filter(v=>v.part),h=new Set,d=(v,M)=>{let g=!1;for(let x=0,y=M.length-1;x<M.length;y=x++){let S=M[x],T=M[y];S[1]>v[1]!=T[1]>v[1]&&v[0]<(T[0]-S[0])*(v[1]-S[1])/(T[1]-S[1])+S[0]&&(g=!g)}return g};for(let v of l){let M=0,g=0;for(let x of v.g)M+=x[0],g+=x[1];M/=v.g.length,g/=v.g.length;for(let x of s)!x.part&&Math.abs(x.g[0][0]-M)<300&&Math.abs(x.g[0][1]-g)<300&&d([M,g],x.g)&&h.add(x.id)}let f=new ut,p=0;for(let v of s){if(!v.part&&h.has(v.id))continue;let M=v.g;if(M.length<4)continue;let g=0,x=0;for(let et of M)g+=et[0],x+=et[1];g/=M.length,x/=M.length;let y=Math.hypot(g,x);if(y>n.radius||!n.keep(g,x)||e(g,x))continue;let S=Math.abs(Xa(M));if(S<8)continue;let T=M.map(et=>t.height(et[0],et[1])).sort((et,B)=>et-B),w=T[Math.floor(T.length/4)],E=v.key?(()=>{let et=7;for(let B=0;B<v.key.length;B++)et=et*31+v.key.charCodeAt(B)|0;return et})():0,C=v.key?E*.0137:g,R=v.key?E*.0071:x,L=dt(C,R),D=v.h??(v.lv?v.lv*3.35+1.2:0);D||(D=(S<60?2+Math.floor(L*3):S<250?3+Math.floor(L*5):S<900?5+Math.floor(L*6):6+Math.floor(L*7))*3.3+1);let k=v.mh??(v.ml?v.ml*3.35:0);if(D-k<1)continue;let A=!!n.riverside?.(g,x)&&D<16&&S<260;A&&(D=Math.min(10,Math.max(6,D)));let U=v.key==="13101-bldg-7903",N=U?"office":A?"wood":D>55||D>35&&S>1500?"glass":D>24?L<.4?"office":L<.75?"flats":"tile":S<200?L<.5?"old":L<.75?"tile":"flats":L<.35?"office":L<.65?"tile":L<.85?"flats":"old",P=M.slice(0,-1);Xa(M)<0&&(P=[...P].reverse());let Z=Math.floor(dt(C,R,8)*3),j=(N==="glass"?3.9:N==="office"?3.8:3.1)*(N==="glass"?1:.95+.12*dt(C,R,6)),rt=(N==="glass"?1.6:N==="office"?3.2:N==="flats"?3.4:2.6)*(N==="glass"?1:.85+.35*dt(C,R,5)),H=Uf[N],lt=H[Math.floor(dt(C,R,2)*H.length)],ct={"13101-bldg-8611":3167834,"13101-bldg-11322":12899556,"13101-bldg-9067":12374232,"13101-bldg-9607":3159096,"13101-bldg-9346":3422268};N==="glass"&&v.key&&ct[v.key]!==void 0&&(lt=ct[v.key]),v.key==="13101-bldg-9349"&&(lt=11842754),U&&(lt=15131870),f.setHex(lt).lerp(new ut(11052188),.1*dt(C,R,3)),N==="wood"&&f.lerp(new ut(9078139),.12+.2*dt(C,R,3));let Ut=new ut(N==="glass"?5593178:7828332).multiplyScalar(.8+.3*dt(g,x,4)),wt=w+D,_t=w+k-(k>0?0:.5),Bt=(et,B,O)=>{let F=.01+.03*(Math.abs(Math.sin(g*12.7+x*4.3)*9631.7)%1),z=1-F/(Math.sqrt(S)/2),G=et.map(it=>[g+(it[0]-g)*z,x+(it[1]-x)*z]),X=new Ne;X.moveTo(G[0][0],-G[0][1]);for(let it of G.slice(1))X.lineTo(it[0],-it[1]);let V=new We(X,{depth:O-B,bevelEnabled:!1});V.rotateX(-Math.PI/2),V.translate(0,B,0);let Y=V.attributes.position,q=V.attributes.normal,$=V.attributes.uv;for(let it=0;it<Y.count;it++){let Ct=q.getX(it),mt=q.getZ(it);if(Math.abs(q.getY(it))>.5){$.setXY(it,0,0);continue}let qe=Math.abs(Ct)>Math.abs(mt)?Y.getZ(it)*Math.sign(Ct):-Y.getX(it)*Math.sign(mt);$.setXY(it,qe/(rt*4),(Y.getY(it)-w-.8)/(j*4))}let J=V.index?V.toNonIndexed():V,ot=J.attributes.position,K=J.attributes.normal,gt=J.attributes.uv,ht=[],bt=[],yt=[],st=[];for(let it=0;it<ot.count;it+=3){let Ct=K.getY(it);if(Math.abs(Ct)>.5){if(Ct>0)for(let mt=0;mt<3;mt++)st.push(ot.getX(it+mt),ot.getY(it+mt),ot.getZ(it+mt));continue}for(let mt=0;mt<3;mt++)ht.push(ot.getX(it+mt),ot.getY(it+mt),ot.getZ(it+mt)),bt.push(K.getX(it+mt),K.getY(it+mt),K.getZ(it+mt)),yt.push(gt.getX(it+mt),gt.getY(it+mt))}let Rt=new Mt;Rt.setAttribute("position",new Q(ht,3)),Rt.setAttribute("normal",new Q(bt,3)),Rt.setAttribute("uv",new Q(yt,2)),Rt.setAttribute("color",new Q(new Float32Array(ht.length).map((it,Ct)=>[f.r,f.g,f.b][Ct%3]),3)),i[N+Z].push(Rt);let Xt=new Mt;Xt.setAttribute("position",new Q(st,3)),Xt.computeVertexNormals(),Xt.setAttribute("color",new Q(new Float32Array(st.length).map((it,Ct)=>[Ut.r,Ut.g,Ut.b][Ct%3]),3)),Xt.setAttribute("uv",new Q(new Float32Array(st.length/3*2),2)),c.push(Xt)},fe=N!=="glass"&&D>17&&S>150&&!v.part&&dt(C,R,7)<.45;if(fe){let et=j*(1+Math.floor(dt(C,R,9)*2)),B=Math.sqrt(S/Math.PI),O=Math.max(.55,1-1.8/B);Bt(P,_t,wt-et),Bt(P.map(F=>[g+(F[0]-g)*O,x+(F[1]-x)*O]),wt-et,wt)}else Bt(P,_t,wt);if(N==="wood"){let et=0,B=0;for(let it=0;it<P.length;it++){let Ct=P[it],mt=P[(it+1)%P.length],qe=Math.hypot(mt[0]-Ct[0],mt[1]-Ct[1]);qe>B&&(B=qe,et=it)}let O=P[et],F=P[(et+1)%P.length],z=(F[0]-O[0])/B,G=(F[1]-O[1])/B,X=-G,V=z,Y=1e9,q=-1e9,$=1e9,J=-1e9;for(let it of P){let Ct=(it[0]-g)*z+(it[1]-x)*G,mt=(it[0]-g)*X+(it[1]-x)*V;Y=Math.min(Y,Ct),q=Math.max(q,Ct),$=Math.min($,mt),J=Math.max(J,mt)}let ot=.35;Y-=ot,q+=ot,$-=ot,J+=ot;let K=(it,Ct)=>[g+z*it[0]+X*it[1],Ct,x+G*it[0]+V*it[1]],gt=dt(C,R,60)<.3,ht=Math.min(2.2,(J-$)*(gt?.18:.3)),bt=[],yt=(it,Ct,mt)=>{bt.push(...it,...Ct,...mt,...it,...mt,...Ct)},st=wt-.1;if(gt){let it=K([Y,$],st),Ct=K([q,$],st),mt=K([q,J],st+ht),qe=K([Y,J],st+ht);yt(it,Ct,mt),yt(it,mt,qe),yt(K([Y,$],st),K([Y,J],st),qe),yt(K([q,$],st),mt,K([q,J],st)),yt(K([Y,J],st),K([q,J],st),mt),yt(K([Y,J],st),mt,qe)}else{let it=($+J)/2,Ct=K([Y,it],st+ht),mt=K([q,it],st+ht);yt(K([Y,$],st),K([q,$],st),mt),yt(K([Y,$],st),mt,Ct),yt(K([q,J],st),K([Y,J],st),Ct),yt(K([q,J],st),Ct,mt),yt(K([Y,$],st),Ct,K([Y,J],st)),yt(K([q,$],st),K([q,J],st),mt)}let Rt=new Mt;Rt.setAttribute("position",new Q(bt,3)),Rt.computeVertexNormals(),Rt.setAttribute("uv",new Q(new Float32Array(bt.length/3*2),2));let Xt=new ut([9343636,8224900,10791082,6055536,4869200,7233106,10133148,8022622][Math.floor(dt(C,R,61)*8)]).multiplyScalar(.85+.3*dt(C,R,62));Rt.setAttribute("color",new Q(new Float32Array(bt.length).map((it,Ct)=>[Xt.r,Xt.g,Xt.b][Ct%3]),3)),a.push(Rt)}if(y<380&&N!=="glass"&&!v.part&&D<40&&S>40){let et=-1,B=0;for(let O=0;O<P.length;O++){let F=P[O],z=P[(O+1)%P.length],G=z[0]-F[0],X=z[1]-F[1],V=Math.hypot(G,X);if(V<5)continue;let Y=X/V,q=-G/V,$=10-F[0],J=-8-F[1],ot=(Y*$+q*J)/Math.hypot($,J);ot>et&&(et=ot,B=O)}if(et>0){let O=P[B],F=P[(B+1)%P.length],z=Math.hypot(F[0]-O[0],F[1]-O[1]),G=(F[0]-O[0])/z,X=(F[1]-O[1])/z,V=X,Y=-G,q=($,J,ot,K,gt,ht,bt)=>{let yt=new Et($,J,ot);yt.rotateY(Math.atan2(G,X)-Math.PI/2),yt.translate(K,gt,ht),yt.deleteAttribute("uv"),yt.setAttribute("uv",new Q(new Float32Array(yt.attributes.position.count*2),2));let st=new ut(bt);yt.setAttribute("color",new Q(new Float32Array(yt.attributes.position.count*3).map((Rt,Xt)=>[st.r,st.g,st.b][Xt%3]),3)),u.push(yt)};for(let $ of[.15+dt(C,R,15)*.2,.6+dt(C,R,16)*.3]){let J=O[0]+G*z*$+V*.18,ot=O[1]+X*z*$+Y*.18;q(.12,D,.12,J,w+D/2,ot,dt(C,R,17)<.5?9211014:7237740)}if(dt(C,R,18)<.4&&D<26){let $=O[0]+G*(z-1.3)+V*1,J=O[1]+X*(z-1.3)+Y*1,ot=dt(C,R,19)<.5?7305844:9078912,K=Math.max(1,Math.floor(D/3.1));for(let gt=1;gt<=K;gt++){let ht=w+gt*3.1;q(2.4,.12,1.6,$,ht,J,ot),q(2.4,1,.06,$+V*.8,ht+.55,J+Y*.8,ot)}for(let[gt,ht]of[[-1.15,-.75],[1.15,-.75],[-1.15,.75],[1.15,.75]])q(.1,D,.1,$+G*gt+V*ht,w+D/2,J+X*gt+Y*ht,ot)}}}if(y<500&&!v.part&&k===0&&N!=="old"&&N!=="wood"&&S>80&&D>9)for(let et=0;et<P.length;et++){let B=P[et],O=P[(et+1)%P.length],F=Math.hypot(O[0]-B[0],O[1]-B[1]);if(F<2.5)continue;let z=(O[0]-B[0])/F,G=(O[1]-B[1])/F,X=G,V=-z,Y=N==="glass"?5.5:3.6,q=(B[0]+O[0])/2+X*.08,$=(B[1]+O[1])/2+V*.08,J=new De(F,Y+.6);J.rotateY(Math.atan2(X,V)),J.translate(q,w-.6+(Y+.6)/2,$);let ot=J.attributes.uv;for(let K=0;K<ot.count;K++)ot.setXY(K,ot.getX(K)*F/(N==="glass"?12:9),ot.getY(K));o.push(J.toNonIndexed())}if(y<480&&D<45&&N!=="glass"&&!v.part&&dt(C,R,12)<.38){let et=-1,B=0;for(let O=0;O<P.length;O++){let F=P[O],z=P[(O+1)%P.length],G=z[0]-F[0],X=z[1]-F[1],V=Math.hypot(G,X);if(V<4)continue;let Y=X/V,q=-G/V,$=10-F[0],J=-8-F[1],ot=(Y*$+q*J)/Math.hypot($,J);ot>et&&(et=ot,B=O)}if(et>.2){let O=P[B],F=P[(B+1)%P.length],z=Math.hypot(F[0]-O[0],F[1]-O[1]),G=(F[0]-O[0])/z,X=(F[1]-O[1])/z,V=X,Y=-G,q=Math.min(D-5,3+dt(C,R,13)*5),$=w+3.2+q/2,J=O[0]+G*.7+V*.55,ot=O[1]+X*.7+Y*.55,K=new De(.9,q);K.rotateY(Math.atan2(G,X)),K.translate(J,$,ot);let gt=Math.floor(dt(C,R,14)*8),ht=K.attributes.uv;for(let bt=0;bt<ht.count;bt++)ht.setXY(bt,(gt+ht.getX(bt))/8,ht.getY(bt));r.push(K.toNonIndexed())}}if(y<700&&S>40&&!v.part){let et=Math.min(6,1+Math.floor(S/150));for(let B=0;B<et;B++){let O=P[Math.floor(dt(g,x,10+B)*P.length)],F=.25+.5*dt(g,x,20+B),z=g+(O[0]-g)*F,G=x+(O[1]-x)*F,X=B===0&&S>200,V=X?3+dt(g,x,30)*4:.8+dt(g,x,31+B)*1.2,Y=X?2.4+dt(g,x,32)*1.5:.7+dt(g,x,33+B)*.6,q=new Et(V,Y,X?V*.8:V*.6);q.rotateY(dt(g,x,34)*3),q.translate(z,wt+Y/2,G);let $=new ut(X?10525844:12763320).multiplyScalar(.85+.2*dt(g,x,35+B));q.deleteAttribute("uv"),q.setAttribute("uv",new Q(new Float32Array(q.attributes.position.count*2),2)),q.setAttribute("color",new Q(new Float32Array(q.attributes.position.count*3).map((J,ot)=>[$.r,$.g,$.b][ot%3]),3)),u.push(q)}}let Nt=(et,B,O,F,z,G,X,V)=>{let Y=new Et(et,B,O);Y.rotateY(X),Y.translate(F,z,G),Y.deleteAttribute("uv"),Y.setAttribute("uv",new Q(new Float32Array(Y.attributes.position.count*2),2));let q=V instanceof ut?V:new ut(V);Y.setAttribute("color",new Q(new Float32Array(Y.attributes.position.count*3).map(($,J)=>[q.r,q.g,q.b][J%3]),3)),u.push(Y)},re=(et,B,O,F,z,G)=>{let X=new Vt(et,et,B,10);X.translate(O,F,z),X.deleteAttribute("uv"),X.setAttribute("uv",new Q(new Float32Array(X.attributes.position.count*2),2));let V=new ut(G);X.setAttribute("color",new Q(new Float32Array(X.attributes.position.count*3).map((Y,q)=>[V.r,V.g,V.b][q%3]),3)),u.push(X.toNonIndexed())};if(y<900&&!v.part){let et=fe?P.map(F=>{let z=Math.sqrt(S/Math.PI),G=Math.max(.55,1-1.8/z);return[g+(F[0]-g)*G,x+(F[1]-x)*G]}):P,B=N==="glass"?new ut(6975604):f.clone().multiplyScalar(.9),O=N==="glass"?2.2:.9+.4*dt(C,R,40);for(let F=0;F<et.length;F++){let z=et[F],G=et[(F+1)%et.length],X=Math.hypot(G[0]-z[0],G[1]-z[1]);X<.5||Nt(X+.2,O,.22,(z[0]+G[0])/2,wt+O/2,(z[1]+G[1])/2,Math.atan2(G[0]-z[0],G[1]-z[1])+Math.PI/2,B)}if(N!=="glass"&&S>40&&S<500&&dt(C,R,41)<.4){let F=g+(dt(C,R,42)-.5)*2,z=x+(dt(C,R,43)-.5)*2;re(.85,1.5,F,wt+1.2+.75,z,12105390);for(let[G,X]of[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]])Nt(.1,1.2,.1,F+G,wt+.6,z+X,0,7105640)}if(D>24&&dt(C,R,44)<.35){let F=g+(dt(C,R,45)-.5)*3,z=x+(dt(C,R,46)-.5)*3,G=3+dt(C,R,47)*6;re(.05,G,F,wt+G/2,z,9079430)}if(N!=="glass"&&y<600&&D<40&&dt(C,R,48)<.12){let F=dt(C,R,49)*3;Nt(5.5,2.4,.15,g,wt+2.6,x,F,[15263456,12073518,2775690][Math.floor(dt(C,R,50)*3)]);for(let z of[-2.2,0,2.2])Nt(.12,1.4,.12,g+Math.cos(F)*z,wt+.7,x-Math.sin(F)*z,F,5921366)}}if(v.key==="13101-bldg-9349"){let et=[],B=[g,wt+6.5,x];for(let st=0;st<P.length;st++){let Rt=P[st],Xt=P[(st+1)%P.length];et.push(Rt[0],wt,Rt[1],Xt[0],wt,Xt[1],B[0],B[1],B[2])}let O=new Mt;O.setAttribute("position",new Q(et,3)),O.computeVertexNormals(),O.setAttribute("uv",new Q(new Float32Array(et.length/3*2),2));let F=new ut(9212054);O.setAttribute("color",new Q(new Float32Array(et.length).map((st,Rt)=>[F.r,F.g,F.b][Rt%3]),3)),a.push(O);let z=0,G=1;for(let st=0;st<P.length;st++){let Rt=P[st],Xt=P[(st+1)%P.length],it=Math.hypot(Xt[0]-Rt[0],Xt[1]-Rt[1]);if(it<3)continue;let Ct=(Xt[1]-Rt[1])/it;Ct<G&&(G=Ct,z=st)}let X=P[z],V=P[(z+1)%P.length],Y=Math.hypot(V[0]-X[0],V[1]-X[1]),q=(V[0]-X[0])/Y,$=(V[1]-X[1])/Y,J=$,ot=-q,K=Math.atan2(q,$)-Math.PI/2,gt=7314636,ht=Y*.22,bt=X[0]+q*ht+J*1.1,yt=X[1]+$*ht+ot*1.1;for(let st=w+3;st<wt-.5;st+=3)Nt(3.2,.12,2,bt,st,yt,K,8225416),Nt(3.2,1.1,.05,bt+J*1,st+.6,yt+ot*1,K,gt),Nt(.05,1.1,2,bt+q*1.6,st+.6,yt+$*1.6,K,gt),Nt(.05,1.1,2,bt-q*1.6,st+.6,yt-$*1.6,K,gt);for(let[st,Rt]of[[-1.6,-1],[1.6,-1],[-1.6,1],[1.6,1]])Nt(.12,wt-w,.12,bt+q*st+J*Rt,w+(wt-w)/2,yt+$*st+ot*Rt,K,gt)}if(y<320&&!v.part&&k===0&&D<70&&(N==="office"||N==="tile"||N==="old"||N==="flats")||U){let et=f.clone().lerp(new ut(15921386),.25),B=f.clone().multiplyScalar(.92);for(let O=0;O<P.length;O++){let F=P[O],z=P[(O+1)%P.length],G=Math.hypot(z[0]-F[0],z[1]-F[1]);if(G<4)continue;let X=(z[0]-F[0])/G,V=(z[1]-F[1])/G,Y=V,q=-X,$=Math.atan2(X,V)-Math.PI/2,J=10-F[0],ot=-8-F[1];if((Y*J+q*ot)/Math.hypot(J,ot)<-.25)continue;let K=(bt,yt)=>Math.abs(Y)>Math.abs(q)?yt*Math.sign(Y):-bt*Math.sign(q),gt=K(F[0],F[1]),ht=K(z[0],z[1]);if(N!=="flats"||dt(C,R,70)<.5){let bt=Math.min(gt,ht),yt=Math.max(gt,ht);for(let st=Math.ceil((bt+.4)/rt);st*rt<yt-.4;st++){let Rt=(st*rt-gt)/(ht-gt)*G;Rt<.4||Rt>G-.4||Nt(.32,D-.4,.2,F[0]+X*Rt+Y*.1,w+(D-.4)/2,F[1]+V*Rt+q*.1,$,et)}}if(!U)for(let bt=w+.8+j;bt<wt-1.5;bt+=j)Nt(G,.22,.16,(F[0]+z[0])/2+Y*.08,bt-.11,(F[1]+z[1])/2+q*.08,$,B);Nt(G+.3,.45,.4,(F[0]+z[0])/2+Y*.18,wt-.25,(F[1]+z[1])/2+q*.18,$,et)}}if((N==="flats"||N==="wood")&&y<360&&!v.part){let et=-1,B=0;for(let O=0;O<P.length;O++){let F=P[O],z=P[(O+1)%P.length],G=z[0]-F[0],X=z[1]-F[1],V=Math.hypot(G,X);if(V<(N==="wood"?3:5))continue;let Y=X/V,q=-G/V,$=10-F[0],J=-8-F[1],ot=(Y*$+q*J)/Math.hypot($,J);ot>et&&(et=ot,B=O)}if(et>0){let O=P[B],F=P[(B+1)%P.length],z=Math.hypot(F[0]-O[0],F[1]-O[1]),G=(F[0]-O[0])/z,X=(F[1]-O[1])/z,V=X,Y=-G,q=Math.atan2(G,X)-Math.PI/2,$=(O[0]+F[0])/2,J=(O[1]+F[1])/2,ot=Math.floor((wt-w)/j);for(let K=1;K<ot;K++){let gt=w+.8+K*j;if(N==="wood"){if(dt(C,R+K,52)<.3)continue;let ht=Math.min(z-.6,3.6);Nt(ht,.08,.8,$+V*.4,gt,J+Y*.4,q,9079428),Nt(ht,.05,.05,$+V*.8,gt+.95,J+Y*.8,q,10132632);for(let bt of[-ht/2,0,ht/2])Nt(.04,.95,.04,$+G*bt+V*.8,gt+.48,J+X*bt+Y*.8,q,10132632);Nt(ht*.9,.035,.035,$+V*.55,gt+1.75,J+Y*.55,q,13158592),dt(C,R+K,53)<.6&&Nt(.75,.55,.28,$+G*(ht/2-.5)+V*.3,gt+.32,J+X*(ht/2-.5)+Y*.3,q,13947594);continue}Nt(z-.4,.16,1,$+V*.5,gt,J+Y*.5,q,14210768),Nt(z-.4,1,.1,$+V*1,gt+.55,J+Y*1,q,f.clone().lerp(new ut(15789800),.5));for(let ht=-z/2+1;ht<z/2-1;ht+=rt)dt(C+ht,R+K,51)<.35&&Nt(.8,.55,.3,$+G*ht+V*.35,gt+.36,J+X*ht+Y*.35,q,13684422)}}}p++}let m=new kt,_=(v,M)=>{for(let g=0;g<v.length;g+=500){let x=nn(v.slice(g,g+500).map(S=>S.index?S.toNonIndexed():S),!1);if(!x)continue;let y=new St(x,M);y.castShadow=!0,y.receiveShadow=!0,m.add(y)}};["glass","office","flats","old","tile","wood"].forEach((v,M)=>{for(let g=0;g<3;g++){let x=new qt({vertexColors:!0,map:Df(v,11+M*7+g*101),roughness:v==="glass"?.06:.85,metalness:v==="glass"?.75:0});x.name="facade_"+v,x.userData.weather=v==="wood"?.45:v==="old"?.15:.06,_(i[v+g],x)}});{let v=new qt({vertexColors:!0,roughness:.75,metalness:.15,side:ue});v.userData.weather=.8,_(a,v)}_(r,Lf()),_(o,Nf());{let v=new qt({vertexColors:!0,roughness:.9});v.userData.weather=.3,_(c,v)}{let v=new qt({vertexColors:!0,roughness:.7,metalness:.1});v.userData.weather=.15,_(u,v)}return console.log("town:",p,"buildings"),m}function Ya(){let s=new kt,t=ne("#b3aea4"),e=ne("#8f8a82",!1),n=at(14868698,{map:"asphalt_02",rough:.9}),i=ne("#8a857c"),r=new Map,o=(l,h,d,f,p,m,_)=>{let b=new Et(Math.abs(p-h),Math.abs(m-d),Math.abs(_-f),Math.max(1,Math.ceil(Math.abs(p-h)/3)),1,Math.max(1,Math.ceil(Math.abs(_-f)/3)));b.translate((h+p)/2,(d+m)/2,(f+_)/2);let v=b.attributes.position,M=b.attributes.normal,g=b.attributes.uv;for(let y=0;y<v.count;y++){let S=Math.abs(M.getY(y)),T=Math.abs(M.getX(y));g.setXY(y,(S>.5?v.getX(y):T>.5?v.getZ(y):v.getX(y))/3,(S>.5?v.getZ(y):v.getY(y))/3)}let x=r.get(l);x||(x=[],r.set(l,x)),x.push(b.toNonIndexed())},a=Lt.z0-14,c=Lt.z1+4;o(e,Lt.x0,Wt-1.6,a,Lt.x1,Wt-.25,c),o(n,Lt.x0+3.6,Wt-.3,a,Lt.x1-3.6,Wt-.1,c);for(let[l,h]of[[Lt.x0,Lt.x0+3.6],[Lt.x1-3.6,Lt.x1]])o(i,l,Wt-.3,a,h,Wt,c);for(let l of[Lt.x0+.15,Lt.x1-.15]){o(t,l-.22,Wt,a,l+.22,Wt+.35,c),o(t,l-.25,Wt+.95,a,l+.25,Wt+1.18,c);for(let h=a+.6;h<c;h+=1.25)o(t,l-.16,Wt+.35,h-.18,l+.16,Wt+.95,h+.18);for(let h=a+4;h<c;h+=18)o(t,l-.4,Wt,h-.45,l+.4,Wt+1.5,h+.45)}let u=at(3092787,{rough:.5,metal:.5});for(let l=a+4;l<c;l+=36)for(let h of[Lt.x0+.15,Lt.x1-.15]){let d=new Vt(.09,.12,4.2,8);d.translate(h,Wt+1.5+2.1,l);let f=r.get(u);f||(f=[],r.set(u,f)),f.push(d.toNonIndexed());let p=new Et(.5,.5,.5);p.translate(h,Wt+5.9,l),f.push(p.toNonIndexed())}{let f=Yt+3.2,p=[],m=[],_=[],b=32;for(let g=0;g<=b;g++){let x=g/b,y=0-64/2+64*x,S=f+11*(1-Math.pow(2*x-1,2));for(let T of[Lt.x0+.6,Lt.x1-.6])p.push(T,S,y),_.push(T/3,y/3)}for(let g=0;g<b;g++){let x=g*2,y=x+1,S=x+2,T=x+3;m.push(x,S,y,y,S,T)}let v=new Mt;v.setAttribute("position",new Q(p,3)),v.setAttribute("uv",new Q(_,2)),v.setIndex(m),v.computeVertexNormals();let M=t.clone();M.side=ue,s.add(new St(v,M));for(let g of[Lt.x0+.6,Lt.x1-.6])for(let x=0;x<b;x++){let y=(x+.5)/b,S=0-64/2+64*y,T=f+11*(1-Math.pow(2*y-1,2));o(t,g-.5,T-1.2,S-64/b/2-.05,g+.5,T+.3,S+64/b/2+.05),x%3===1&&T<Wt-3&&o(t,g-.45,T,S-.5,g+.45,Wt-1.6,S+.5)}for(let g of[0-64/2,0+64/2])o(e,Lt.x0,Yt-1,g-3,Lt.x1,Wt-1.6,g+3)}for(let[l,h]of r)Se(s,l,h,400);return s.traverse(l=>{l instanceof St&&(l.castShadow=!0,l.receiveShadow=!0)}),vr(-(Lt.z1+4),Lt.x0+.5,-(Lt.z0-14),Lt.x1+.1,Wt),s}var oo={kept:0,dropped:0,trees:[]};function Za(s,t,e=()=>!0){let n=Ht(91),i=[],r=s.riverN.offset(19,2);for(let m=r.project(-60,-50).s;m<r.project(330,120).s;m+=13+n()*9){let _=r.at(m);i.push({x:_.x,z:_.z,h:6+n()*4,w:2.2+n()*1.6,tone:n()<.35?"autumn":"green"})}{let m=s.sotobori.offset(9.8,2);for(let _=m.project(-10,-40).s;_<m.len;_+=12+n()*6){let b=m.at(_);if(b.x>330)break;i.push({x:b.x,z:b.z,h:6+n()*3,w:2+n()*1.4,tone:n()<.3?"autumn":"green"})}}for(let m=-5;m<110;m+=3.2)for(let _=-45;_<30;_+=3.2){let b=m+(n()-.5)*2.4,v=_+(n()-.5)*2.4,M=s.maruB.project(b,v),g=s.maruA.project(b,v),x=s.sotobori.project(b,v);if(M.dist>40||x.dist>40)continue;let y=Math.min(Math.abs(g.lat),Math.abs(M.lat))>4.5&&M.lat>0==g.lat>0,S=s.riverN.project(b,v);if(!y||x.lat>-6.5||S.lat<1.5||t.height(b,v)<4.5)continue;let T=n()<.12;i.push({x:b,z:v,h:T?6+n()*4:1.4+n()*1.8,w:T?2.6+n()*1.5:1.4+n()*1.4,tone:n()<.2?"autumn":T?"green":"dark"})}let o=s.maruB.offset(7,2);for(let m=o.project(40,-14).s;m<o.project(75,25).s;m+=9+n()*8){let _=o.at(m);i.push({x:_.x,z:_.z,h:1.2+n()*1.5,w:1.5+n()*1.5,tone:n()<.25?"autumn":"dark"})}for(let[m,_]of[[-30,62],[-18,66],[40,70],[70,78],[100,92]])i.push({x:m,z:_,h:7+n()*4,w:3+n()*2,tone:"green"});for(let[m,_,b,v,M]of[[85,-6,11,5,"green"],[66,-12,8,3.5,"autumn"]]){let g=null,x=1e9;for(let y=-12;y<=12;y+=1.5)for(let S=-12;S<=12;S+=1.5){let T=Math.hypot(y,S);T<x&&e(m+y,_+S,1.5)&&(x=T,g=[m+y,_+S])}g&&i.push({x:g[0],z:g[1],h:b,w:v,tone:M})}let a=i.length;for(let m=i.length-1;m>=0;m--)e(i[m].x,i[m].z,1)||i.splice(m,1);oo.kept=i.length,oo.dropped=a-i.length,oo.trees=i.map(m=>[m.x,m.z]);let c=[[],[],[],[]],u=[[],[],[],[]],l=[],h=new Vt(.09,.16,1,6);h.translate(0,.5,0);for(let m of i){let _=m.x>-12&&m.x<82&&m.h<7?pt-.4+Math.max(0,t.height(m.x,m.z)-pt)*.5:t.height(m.x,m.z);l.push(hi(h,m.x,_,m.z,1.6,m.h*.55,1.6));let b=m.tone==="autumn"?u:c,v=10+Math.floor(n()*7);for(let M=0;M<v;M++){let g=n()*6.283,x=.45+n()*.45,y=m.w*(.35+n()*.6),S=m.x+Math.cos(g)*y,T=m.z+Math.sin(g)*y,w=_+m.h*x,E=Math.hypot(y,m.h*x-m.h*.45),C=new Vt(.03,.07,E,5);C.translate(0,E/2,0),l.push(hi(C,m.x,_+m.h*.45,m.z,1,1,1,-g,-Math.atan2(y,m.h*x-m.h*.45)));let R=m.w*(.22+n()*.25),L=m.h*(.1+n()*.12),D=[[],[],[],[]];Ca(D,n,S,w-L*.3,T,R,L,R*(.7+n()*.5));let k=m.tone==="autumn"?.35:.75;D.forEach((A,U)=>{for(let N of A)n()<k&&b[U].push(N)});for(let A=0;A<4;A++){let U=new Vt(.012,.025,R*.6,4);U.translate(0,R*.3,0),l.push(hi(U,S,w-L*.2,T,1,1,1,n()*6.28,(n()-.5)*2.2))}}}let d=new kt,f=[2372380,3821354,5203510,6781002],p=[4863526,7228464,9070136,8024134];return c.forEach((m,_)=>br(d,Ks(f[_]),m)),u.forEach((m,_)=>br(d,Ks(p[_]),m)),br(d,new qt({color:3879208,roughness:.9}),l),d.traverse(m=>{m instanceof St&&(m.castShadow=!0,m.receiveShadow=!0)}),d}var Ar={trunk:15,primary:14,secondary:12,tertiary:9,unclassified:6,residential:5.5,living_street:4.5,service:3.5,pedestrian:5};function $a(s,t,e,n){let i=new kt,r=at(15658214,{map:"asphalt_02",rough:.92}),o=at(12434098,{rough:.8}),a=at(14211282,{rough:.5,metal:.3}),c=[],u=[],l=[],h=[],d=[];for(let f of s.roads){let p=Ar[f.k];if(!p||f.bridge)continue;let m=(f.id===254325088?t.sotobori.pts:f.g).filter(x=>Math.hypot(x[0],x[1])<700);if(m.length<2)continue;let _=new ye(m);if(_.len<4)continue;let b=f.id===254325088,v=x=>{let y=_.at(x),S=e.height(y.x,y.z);return(b&&y.x>-15&&y.x<85?t.sbY(y.x,y.z):S)+.06},M=-1,g=x=>{if(M>=0&&x-M>2){if(c.push(At(_,[[p/2,0],[-p/2,0]],v,{s0:M,s1:x,step:3,tile:6})),p>=9)for(let y of[p/2-.4,-(p/2-.4)])u.push(At(_,[[y+.08,.01],[y-.08,.01]],v,{s0:M,s1:x,step:3}));if(p>=8)for(let y=M+2;y+5<x;y+=10)u.push(At(_,[[.07,.012],[-.07,.012]],v,{s0:y,s1:y+5,step:2.5}));if(p>=6)for(let y of[1,-1]){let S=y*p/2,T=y>0?[[S+.22,-.05],[S+.22,.15],[S,.15],[S,-.05]]:[[S,-.05],[S,.15],[S-.22,.15],[S-.22,-.05]];h.push(At(_,T,v,{s0:M,s1:x,step:3}))}for(let y=M+7;y<x;y+=23+y*7.3%11){let S=_.at(y),T=(y*3.1%1-.5)*p*.5,w=new Vt(.32,.32,.02,14);w.translate(S.x+S.dz*T,v(y)+.012,S.z-S.dx*T),d.push(w.toNonIndexed())}if(p>=6){for(let[y,S]of[[M,1],[x,-1]])if(!(x-M<30))for(let T=-p/2+.6;T<p/2-.5;T+=.9)u.push(At(_,[[T+.225,.013],[T-.225,.013]],v,{s0:y+S*3.5-1.5,s1:y+S*3.5+1.5,step:1.5}))}}M=-1};for(let x=0;x<=_.len;x+=2){let y=_.at(x);n(y.x,y.z)?g(x):M<0&&(M=x)}g(_.len);for(let x=0;x<=_.len;x+=2){let y=_.at(x);if(Math.hypot(y.x,y.z)>300||n(y.x,y.z))continue;let S=Math.min(p,8)/2,T=f.id===254325088&&y.x>-15&&y.x<85?t.sbY(y.x,y.z):e.height(y.x,y.z);vr(-y.z-S,y.x-S,-y.z+S,y.x+S,T)}}{let f=t.riverN.offset(13.5,2),p=f.project(-60,-40).s,m=f.project(-8,-40).s,_=b=>{let v=f.at(b);return e.height(v.x,v.z)};for(let b of[.75,.4])l.push(At(f,[[.04,b-.05],[.04,b+.05],[-.04,b+.05],[-.04,b-.05]],_,{s0:p,s1:m,step:2,closed:!0}));for(let b of ve(f,2,p,m)){let v=new Et(.08,.85,.08);v.translate(b.x,_(b.s)+.42,b.z),l.push(v.toNonIndexed())}}return Se(i,r,c,300),Se(i,o,u,300),Se(i,a,l,300),Se(i,at(10262672,{rough:.8}),h,300),Se(i,at(3815734,{rough:.6,metal:.4}),d,300),i.traverse(f=>{f instanceof St&&(f.receiveShadow=!0,f.castShadow=!1)}),i}var Ja={jr:[[1.36,.98],[1.42,1.1],[1.468,1.45],[1.475,1.9],[1.466,2.5],[1.44,3],[1.39,3.22],[1.28,3.4],[1.08,3.53],[.7,3.62],[.3,3.66],[0,3.67]],maru:[[1.34,.98],[1.38,1.08],[1.395,1.5],[1.398,2.4],[1.385,2.95],[1.34,3.18],[1.22,3.34],[1,3.44],[.6,3.5],[.25,3.53],[0,3.535]]},Ka={jr:3.22,maru:3.18},ja=s=>s==="maru"?Ja.maru:Ja.jr;function Qa(s){let t=0;for(let e=1;e<s.length;e++)t+=Math.hypot(s[e][0]-s[e-1][0],s[e][1]-s[e-1][1]);return t}var tl={chuo:"#e8601a",sobu:"#f3c418"};function Ff(s,t){let e=ja(s),n=Qa(e),i=s==="maru"?18:20;return jt(2048,512,(r,o,a)=>{let c=Ht(s.length*13+(t?5:0)),u=g=>{let x=0;for(let y=1;y<e.length;y++){let[S,T]=e[y-1],[w,E]=e[y],C=Math.hypot(w-S,E-T);if(g<=E){x+=C*Math.max(0,Math.min(1,(g-T)/(E-T)));break}x+=C}return a-x/n*a},l=g=>(g/i+.5)*o,h=Ka[s==="maru"?"maru":"jr"];if(s==="maru"){let g=r.createLinearGradient(0,u(3.1),0,u(1));g.addColorStop(0,"#d42a22"),g.addColorStop(.5,"#c4231c"),g.addColorStop(1,"#a81d18"),r.fillStyle=g,r.fillRect(0,0,o,a),r.fillStyle="#5a3a33",r.fillRect(0,0,o,u(h))}else{let g=r.createLinearGradient(0,u(3.2),0,u(1));g.addColorStop(0,"#d3d6d8"),g.addColorStop(.42,"#bfc3c6"),g.addColorStop(.55,"#ced1d4"),g.addColorStop(1,"#a6aaad"),r.fillStyle=g,r.fillRect(0,0,o,a);for(let x=0;x<1400;x++)r.fillStyle=`rgba(${c()<.5?"255,255,255":"70,72,74"},${.03+c()*.05})`,r.fillRect(c()*o,c()*a,30+c()*160,1);for(let x=-i/2;x<i/2;x+=1.25)r.fillStyle="rgba(60,62,64,.12)",r.fillRect(l(x),u(3.15),1.5,u(1.05)-u(3.15));r.fillStyle="#7c8083",r.fillRect(0,0,o,u(h))}r.fillStyle="rgba(30,30,30,.35)",r.fillRect(0,u(h),o,3);let d=s==="maru"?[-5.9,0,5.9]:[-7,-2.35,2.35,7],f=s==="maru"?.65:.67,p=s==="maru"?2.95:2.86,m=s==="maru"?1.86:1.92,_=(g,x,y,S,T)=>{let w=Math.min(l(g),l(x)),E=Math.max(l(g),l(x)),C=u(y),R=u(S);r.fillStyle="#101416",r.beginPath(),r.roundRect(w-5,C-5,E-w+10,R-C+10,T+4),r.fill(),r.save(),r.beginPath(),r.roundRect(w,C,E-w,R-C,T),r.clip();let L=r.createLinearGradient(0,C,0,R);L.addColorStop(0,"#3a4448"),L.addColorStop(.5,"#2a3236"),L.addColorStop(1,"#1c2326"),r.fillStyle=L,r.fillRect(w,C,E-w,R-C),r.fillStyle="rgba(150,170,175,.35)",r.fillRect(w,C+(R-C)*.18,E-w,(R-C)*.45),r.fillStyle="rgba(255,250,235,.55)",r.fillRect(w,C+2,E-w,4);for(let k=w+8;k<E-4;k+=14)r.fillStyle="rgba(20,22,24,.7)",r.fillRect(k,C+8,1.5,10),r.beginPath(),r.arc(k+.7,C+21,3,0,7),r.strokeStyle="rgba(30,30,30,.7)",r.lineWidth=1.2,r.stroke();r.fillStyle=s==="maru"?"rgba(150,40,50,.8)":s==="chuo"?"rgba(170,60,40,.75)":"rgba(60,90,140,.75)",r.fillRect(w,R-(R-C)*.22,E-w,(R-C)*.22);let D=r.createLinearGradient(0,C,0,C+(R-C)*.5);D.addColorStop(0,"rgba(220,232,240,.35)"),D.addColorStop(1,"rgba(220,232,240,0)"),r.fillStyle=D,r.fillRect(w,C,E-w,(R-C)*.5),r.restore()},b=[-i/2+(t?2.6:.7),i/2-(t?2.6:.7)],v=[b[0],...d.flatMap(g=>[g-f-.35,g+f+.35]),b[1]];for(let g=0;g<v.length;g+=2){let x=v[g]+.25,y=v[g+1]-.25;if(y-x<.5)continue;let S=Math.max(1,Math.round((y-x)/1.7));for(let T=0;T<S;T++){let w=x+(y-x)*T/S+(T?.08:0),E=x+(y-x)*(T+1)/S-(T<S-1?.08:0);_(w,E,p,m,s==="maru"?10:5)}}for(let g of d){let x=Math.min(l(g-f),l(g+f)),y=Math.max(l(g-f),l(g+f));r.fillStyle=s==="maru"?"#c0221c":"#b9bdc0",r.fillRect(x,u(3.08),y-x,u(1)-u(3.08)),r.strokeStyle="rgba(25,25,25,.75)",r.lineWidth=3,r.strokeRect(x,u(3.08),y-x,u(1)-u(3.08)),r.beginPath(),r.moveTo((x+y)/2,u(3.08)),r.lineTo((x+y)/2,u(1)),r.stroke();for(let S of[-1,1])_(g+S*f*.5-.2,g+S*f*.5+.2,s==="maru"?2.9:2.8,s==="maru"?1.75:1.85,6)}if(s==="maru"){r.fillStyle="#f4f2ec",r.fillRect(0,u(3.12),o,u(3)-u(3.12)),r.strokeStyle="#c4231c",r.lineWidth=2.2,r.beginPath();for(let g=0;g<=o;g+=3){let x=(u(3.12)+u(3))/2+Math.sin(g/o*Math.PI*18)*(u(3)-u(3.12))*.28;g?r.lineTo(g,x):r.moveTo(g,x)}r.stroke();for(let g of[-i/2+1.25,...t?[]:[i/2-1.25]]){let x=l(g),y=u(2.45),S=(u(2.2)-u(2.7))/2;r.fillStyle="#101416",r.beginPath(),r.arc(x,y,S+5,0,7),r.fill(),r.fillStyle="#2c3538",r.beginPath(),r.arc(x,y,S,0,7),r.fill(),r.fillStyle="rgba(220,232,240,.3)",r.beginPath(),r.arc(x-S*.2,y-S*.3,S*.5,0,7),r.fill()}t&&(r.strokeStyle="#f4f2ec",r.lineWidth=12,r.beginPath(),r.moveTo(l(i/2-3.6),u(3.06)),r.bezierCurveTo(l(i/2-3.1),u(2.4),l(i/2-3.4),u(1.6),l(i/2-4.2),u(1.05)),r.stroke())}else{let g=tl[s];r.fillStyle=g,r.fillRect(0,u(1.86),o,u(1.62)-u(1.86)),s==="chuo"?(r.fillStyle=g,r.fillRect(0,u(3.06),o,u(2.98)-u(3.06))):(r.fillStyle=g,r.fillRect(0,u(3.1),o,u(3.02)-u(3.1))),r.fillStyle="#17191a",r.fillRect(l(d[1]+1.2),u(3.02),60,u(2.9)-u(3.02))}r.fillStyle="rgba(25,25,25,.4)",r.fillRect(0,u(1.02),o,4);let M=r.createLinearGradient(0,u(1.5),0,u(.98));M.addColorStop(0,"rgba(70,58,48,0)"),M.addColorStop(1,"rgba(70,58,48,.38)"),r.fillStyle=M,r.fillRect(0,u(1.5),o,u(.98)-u(1.5)),Qt(r,o,a,{streaks:.8,stains:.5,rust:.15,seed:71+s.length})},{rough:s==="maru"?.4:.32,metal:s==="maru"?.1:.55,clean:!0})}function Of(s){return jt(512,512,(t,e,n)=>{let i=s==="maru"?1.4:1.475,r=a=>(a/(2*i)+.5)*e,o=a=>n-(a-.95)/2.75*n;if(s==="maru"){t.fillStyle="#c8241d",t.fillRect(0,0,e,n),t.fillStyle="#0f1113",t.beginPath(),t.roundRect(r(-1.18),o(3.32),r(1.18)-r(-1.18),o(1.86)-o(3.32),90),t.fill();let a=t.createLinearGradient(0,o(3),0,o(2));a.addColorStop(0,"#5b6a72"),a.addColorStop(.4,"#26323a"),a.addColorStop(1,"#151b1f"),t.fillStyle=a,t.beginPath(),t.roundRect(r(-1.04),o(2.98),r(1.04)-r(-1.04),o(2)-o(2.98),60),t.fill(),t.fillStyle="#0a0b0c",t.fillRect(r(-.6),o(3.22),r(.6)-r(-.6),o(3.02)-o(3.22)),t.fillStyle="#ffb43a",t.font=`700 22px ${Ys}`,t.textAlign="center",t.fillText("\u6C60\u888B",r(.2),o(3.06)),t.fillStyle="#f4f2ec",t.fillRect(0,o(1.7),e,o(1.6)-o(1.7));for(let u of[-1,1])t.fillStyle="#202224",t.beginPath(),t.roundRect(r(u*.95)-26,o(1.45)-14,52,28,10),t.fill(),t.fillStyle="#fff6dc",t.beginPath(),t.arc(r(u*.95)-8,o(1.45),8,0,7),t.fill();let c=t.createLinearGradient(0,o(1.4),0,o(.95));c.addColorStop(0,"rgba(60,45,35,0)"),c.addColorStop(1,"rgba(60,45,35,.4)"),t.fillStyle=c,t.fillRect(0,o(1.4),e,o(.95)-o(1.4))}else{t.fillStyle="#c3c6c9",t.fillRect(0,0,e,n),t.fillStyle="#121517",t.fillRect(r(-1.4),o(3.4),r(1.4)-r(-1.4),o(1.95)-o(3.4));let a=t.createLinearGradient(0,o(3.2),0,o(2.1));a.addColorStop(0,"#55636b"),a.addColorStop(.45,"#232d33"),a.addColorStop(1,"#14191c"),t.fillStyle=a,t.fillRect(r(-1.28),o(3.12),r(1.28)-r(-1.28),o(2.05)-o(3.12)),t.fillStyle="#0b0c0d",t.fillRect(r(-.08),o(3.12),r(.08)-r(-.08),o(2.05)-o(3.12)),t.fillStyle="#0a0b0c",t.fillRect(r(-.75),o(3.36),r(.75)-r(-.75),o(3.16)-o(3.36)),t.fillStyle=s==="chuo"?"#ff8a2a":"#ffd23a",t.font=`700 22px ${Ys}`,t.textAlign="center",t.fillText(s==="chuo"?"\u5FEB\u901F":"\u5404\u99C5\u505C\u8ECA",r(0),o(3.2)),t.fillStyle=tl[s],t.fillRect(0,o(1.95),e,o(1.6)-o(1.95));for(let u of[-1,1])t.fillStyle="#1d1f21",t.fillRect(r(u*1)-30,o(1.48)-12,60,24),t.fillStyle="#fff6dc",t.fillRect(r(u*1)-22,o(1.48)-7,26,14);let c=t.createLinearGradient(0,o(1.5),0,o(.95));c.addColorStop(0,"rgba(60,50,40,0)"),c.addColorStop(1,"rgba(60,50,40,.35)"),t.fillStyle=c,t.fillRect(0,o(1.5),e,o(.95)-o(1.5))}Qt(t,e,n,{streaks:.6,stains:.4,seed:81})},{rough:.35,metal:s==="maru"?.15:.45,clean:!0})}function el(s,t){let e=ja(s),n=Qa(e),i=s==="maru"?18:20,r=i-.5,o=r/2,a=Ka[s==="maru"?"maru":"jr"],c=new kt,u=new Map,l=(g,x)=>{x.attributes.uv||x.setAttribute("uv",new Q(new Float32Array(x.attributes.position.count*2),2));let y=u.get(g);y||(y=[],u.set(g,y)),y.push(x.index?x.toNonIndexed():x)},h=(g,x,y,S,T,w,E,C=0)=>{let R=new Et(T,w,E);C&&R.rotateX(C),R.translate(x,y,S),l(g,R)},d=(g,x,y,S,T,w,E,C=12)=>{let R=new Vt(T,T,w,C);E==="x"?R.rotateZ(Math.PI/2):E==="z"&&R.rotateX(Math.PI/2),R.translate(x,y,S),l(g,R)},f=Ff(s,t),p=at(s==="maru"?5913653:8027777,{rough:.7,metal:.3}),m=s==="maru"?.55:.28,_=s==="maru"?.32:.18,b=(g,x,y)=>{let S=e[3][0],T=Math.min(1,Math.abs(g)/S);return y*(o+(t&&y>0?m*(1-T*T)-Math.max(0,x-2.1)*_*(1-.4*T*T)-Math.max(0,1.2-x)*.25:0))};{let g=[],x=[],y=[],S=[],w=[],E=0;w.push({x:e[0][0],y:e[0][1],s:0});for(let R=1;R<e.length;R++)E+=Math.hypot(e[R][0]-e[R-1][0],e[R][1]-e[R-1][1]),w.push({x:e[R][0],y:e[R][1],s:E});for(let R of[1,-1])for(let L=0;L+1<w.length;L++){let D=w[L],k=w[L+1],A=D.y>=a-.01;for(let U=0;U<14;U++){let N=U/14,P=(U+1)/14,Z=(H,lt)=>lt<=0?b(H.x,H.y,-1):lt>=1?b(H.x,H.y,1):-o+r*lt,j=[[D,N],[k,N],[k,P],[D,P]],rt=R>0?[0,1,2,0,2,3]:[0,2,1,0,3,2];for(let H of rt){let[lt,ct]=j[H],Ut=A?y:g,wt=A?S:x;Ut.push(R*lt.x,lt.y,Z(lt,ct)),wt.push(ct,lt.s/n)}}}let C=(R,L,D)=>{for(let A=0;A<R.length;A+=9){let U=R[A+3]-R[A],N=R[A+4]-R[A+1],P=R[A+5]-R[A+2],Z=R[A+6]-R[A],j=R[A+7]-R[A+1],rt=R[A+8]-R[A+2],H=N*rt-P*j,lt=P*Z-U*rt,ct=(R[A]+R[A+3]+R[A+6])/3,Ut=(R[A+1]+R[A+4]+R[A+7])/3;if(H*ct+lt*(Ut-2)<0){for(let _t=0;_t<3;_t++){let Bt=R[A+3+_t];R[A+3+_t]=R[A+6+_t],R[A+6+_t]=Bt}let wt=A/9*6;for(let _t=0;_t<2;_t++){let Bt=L[wt+2+_t];L[wt+2+_t]=L[wt+4+_t],L[wt+4+_t]=Bt}}}let k=new Mt;k.setAttribute("position",new Q(R,3)),k.setAttribute("uv",new Q(L,2)),k.computeVertexNormals(),l(D,k)};C(g,x,f),C(y,S,p)}let v=at(s==="maru"?12067613:11843771,{rough:.45,metal:s==="maru"?.1:.55}),M=Of(s);for(let g of[-1,1]){let x=t&&g>0,y=[...e.map(([L,D])=>[-L,D]),...[...e].reverse().map(([L,D])=>[L,D])];y.push(y[0]);let S=[],T=[],w=0,E=2.2,C=e[3][0];for(let L=0;L+1<y.length;L++){let D=y[L],k=y[L+1];for(let[A,U]of[[1,.55],[.55,0]]){let N=[w+(D[0]-w)*A,E+(D[1]-E)*A],P=[w+(k[0]-w)*A,E+(k[1]-E)*A],Z=[w+(D[0]-w)*U,E+(D[1]-E)*U],j=[w+(k[0]-w)*U,E+(k[1]-E)*U],rt=[N,P,j,Z],H=g>0?[0,1,2,0,2,3]:[0,2,1,0,3,2];for(let lt of H){let ct=rt[lt];S.push(ct[0],ct[1],b(ct[0],ct[1],g)+0),T.push(ct[0]/(2*C)+.5,(ct[1]-.95)/2.75)}}}for(let L=0;L<S.length;L+=9){let D=S[L+3]-S[L],k=S[L+4]-S[L+1],A=S[L+6]-S[L],U=S[L+7]-S[L+1];if((D*U-k*A)*g<0){for(let P=0;P<3;P++){let Z=S[L+3+P];S[L+3+P]=S[L+6+P],S[L+6+P]=Z}let N=L/9*6;for(let P=0;P<2;P++){let Z=T[N+2+P];T[N+2+P]=T[N+4+P],T[N+4+P]=Z}}}let R=new Mt;if(R.setAttribute("position",new Q(S,3)),R.setAttribute("uv",new Q(T,2)),R.computeVertexNormals(),l(x?M:v,R),x){let L=at(3026994,{rough:.6,metal:.4});h(L,0,.6,o+m*.6,2.4,.5,.1,.3),h(at(3815478,{rough:.5,metal:.6}),0,.82,o+m+.15,.3,.22,.55);for(let D of[-1,1])h(at(1118481),D*.6,2.15,o+m*.8,.03,.55,.02)}else{h(at(1842462,{rough:.9}),0,2.05,g*(o+.13),1.2,2.15,.28);for(let L=0;L<5;L++)h(at(2895150,{rough:.8}),0,2.05,g*(o+.04+L*.05),1.24,2.19,.015)}}{let g=at(s==="maru"?12895942:12172736,{rough:.45,metal:.55}),x=at(4869713,{rough:.6,metal:.4}),y=e[e.length-1][1],S=s==="maru"?[-4.5,4.5]:[-4.6,4.6];for(let T of S){h(g,0,y+.13,T,1.9,.28,2.6);for(let w of[-1,1])d(x,w*.45,y+.28,T,.34,.04,"y",16);for(let w=-4;w<=4;w++)h(x,0,y+.28,T+w*.26,1.5,.015,.08)}for(let T of[-1,1])h(at(7238261,{rough:.5,metal:.6}),T*(e[5][0]-.02),a,0,.05,.05,r);if(s!=="maru"&&!t){let T=at(3948353,{rough:.5,metal:.6}),w=at(14078664,{rough:.4}),E=1.2;for(let L of[-1,1])d(w,L*.5,y+.12,E,.08,.22,"y",8);h(T,0,y+.26,E,1.2,.06,.6);let C=(L,D,k,A,U,N,P)=>{let Z=new I(L,D,k),j=new I(A,U,N),rt=Z.distanceTo(j),H=new Vt(P,P,rt,6);H.applyQuaternion(new Kt().setFromUnitVectors(new I(0,1,0),j.clone().sub(Z).normalize())),H.translate((L+A)/2,(D+U)/2,(k+N)/2),l(T,H)},R=4.95;C(0,y+.3,E-.3,0,y+.85,E+.9,.05),C(0,y+.85,E+.9,0,R-.05,E-.2,.035),h(T,0,R,E-.2,1.8,.05,.1),h(T,0,R-.06,E-.2,1.4,.04,.3)}}{let g=at(1513498,{rough:.85}),x=at(6053729,{rough:.6,metal:.4}),y=at(2763564,{rough:.7,metal:.3});h(g,0,.94,0,2.5,.1,r-6.4);let S=Ht(s.length*3+(t?1:0));for(let T=-o+4.6;T<o-4.6;){let w=.8+S()*1.8,E=(S()<.5?-1:1)*(.55+S()*.35);h(S()<.5?x:y,E,.68,T+w/2,.7+S()*.4,.45+S()*.15,w),T+=w+.2+S()*.6}s==="maru"&&h(at(7172210,{rough:.6,metal:.3}),0,.98,0,e[1][0]*2-.05,.12,r-.4)}{let g=at(2960169,{rough:.6,metal:.5}),x=at(3814448,{rough:.4,metal:.7}),y=at(10131606,{rough:.25,metal:.9}),S=at(4867908,{rough:.5,metal:.5}),T=s==="maru"?.7175:.5335;for(let w of[-o+2.6,o-2.6]){for(let E of[-1,1]){h(g,E*(T+.3),.62,w,.14,.22,2.5);for(let C of[-1.05,1.05])h(g,E*(T+.3),.46,w+C,.2,.24,.36),d(S,E*(T+.3),.66,w+C,.09,.22,"y",8),d(x,E*(T+.02),.43,w+C,.43,.1,"x",18),d(y,E*T,.43,w+C,.43,.04,"x",18);s==="maru"&&(h(g,E*1.25,.45,w,.5,.08,.35),h(at(5920336,{rough:.5,metal:.6}),E*1.45,.22,w,.3,.05,.4))}for(let E of[-1.05,1.05])d(g,0,.43,w+E,.08,2*T,"x",8);h(g,0,.78,w,2,.16,.5)}}for(let[g,x]of u){let y=nn(x,!1);y&&c.add(new St(y,g))}return c.traverse(g=>{g instanceof St&&(g.castShadow=!0,g.receiveShadow=!0)}),{name:s+(t?"_cab":""),kind:s,cab:t,len:i,group:c}}function Er(s,t,e,n,i,r,o){let a=n*n/(2*i),c=n/i;return u=>{let l=u-r;if(l<-c){let m=t-a+(l+c)*n;return m<s?null:m}if(l<0){let m=l+c;return t-a+n*m-.5*i*m*m}if(l<o)return t;let h=l-o,d=22,f=d/i,p=h<f?t+.5*i*h*h:t+.5*i*f*f+d*(h-f);return p>e?null:p}}function nl(s){let e=(x,y)=>{let S=0,T=x.len;for(let w=0;w<40;w++){let E=(S+T)/2;x.at(E).x<y?S=E:T=E}return(S+T)/2},n=(x,y)=>{let S=0,T=x.len;for(let w=0;w<40;w++){let E=(S+T)/2;x.at(E).x>y?S=E:T=E}return(S+T)/2},i=s.maruA.reversed(),r=s.maruB,o=n(i,On),a=n(i,sn),c=e(r,On),u=e(r,sn),l=e(r,51)+108+5*.5,h=x=>{let y=l+11*x;return y<c-30||y>u+150?null:y},d=x=>{let y=x-78,S=a-20+(y>0?8*y+.12*y*y:8*y);return S<a-150||S>o+150?null:S},f=s.chuoN,p=s.chuoS.reversed(),m=s.sobuA,_=s.sobuB.reversed(),b=x=>y=>le(x.at(y).x),v=x=>y=>Fn(x.at(y).x),M=[{kind:"maru",path:i,y:()=>pt,cars:6,len:18,gap:.5,visible:x=>x>a-16&&x<o+16,head:d},{kind:"maru",path:r,y:()=>pt,cars:6,len:18,gap:.5,visible:x=>x>c-16&&x<u+16,head:h},{kind:"chuo",path:f,y:b(f),cars:10,len:20,gap:.5,head:Er(e(f,-420),e(f,64),e(f,1200),16,1,-55,35)},{kind:"chuo",path:p,y:b(p),cars:10,len:20,gap:.5,head:Er(n(p,900),n(p,-128),n(p,-700),16,1,55,35)},{kind:"sobu",path:m,y:v(m),cars:10,len:20,gap:.5,head:Er(e(m,-420),e(m,62),e(m,1500),16,.9,-62,35)},{kind:"sobu",path:_,y:v(_),cars:10,len:20,gap:.5,head:Er(n(_,1100),n(_,-128),n(_,-700),15,.9,100,30)}],g=[...M];for(let x of M)if(x.kind!=="maru"){let y=x.head;g.push({...x,head:S=>y(S-150/2)})}return{runs:g,period:150}}function il(s,t){let e=[];for(let n of s.runs){let i=(t%s.period+s.period)%s.period;for(let r of[i-s.period,i,i+s.period]){let o=n.head(r);if(o!==null)for(let a=0;a<n.cars;a++){let c=o-a*(n.len+n.gap)-1.6,u=c-n.len+3.2;if(u<-50||c>n.path.len+50||n.visible&&!n.visible((c+u)/2))continue;let l=n.path.at(c),h=n.path.at(u),d=n.y(c),f=n.y(u),p=new I((l.x+h.x)/2,(d+f)/2,(l.z+h.z)/2),m=new I(l.x-h.x,d-f,l.z-h.z).normalize(),_=new I().crossVectors(m,new I(0,1,0)).normalize(),b=new I().crossVectors(_,m),v=new It().makeBasis(_.multiplyScalar(-1),b,m).setPosition(p),M=a===0||a===n.cars-1;a===n.cars-1&&v.multiply(new It().makeRotationY(Math.PI)),e.push({kind:n.kind,cab:M,front:a===0,m:v})}}}return e}function Bf(s){return(t,e,n)=>{if(t>-160&&t<300){let i=s.riverS.project(t,e);if(i.lat<0&&i.dist<80){let r=s.chuoS.project(t,e);if(r.lat>-4&&r.dist<60)return le(t)-.6}}if(t>-20&&t<82){let i=s.sotobori.project(t,e),r=s.maruA.project(t,e),o=s.maruB.project(t,e),a=r.lat>-8.5&&o.lat<8.5&&r.dist<30;if(i.dist<10&&i.lat>=-$t-1&&i.lat<$t+2.5&&a&&t>8)return Math.min(n,pt-.5);if(i.dist<10&&i.lat>=-$t+1.5&&i.lat<$t+1)return s.sbY(t,e);let c=s.riverN.project(t,e);if(t>8&&i.lat<-$t+1.5&&c.lat>0&&c.dist<40&&r.lat>-11&&o.lat<9&&r.dist<30)return Math.min(n,pt-.5,4.6+Math.max(0,c.lat-.8)*.6)}return n}}function zf(s,t,e){let n=s.roads.filter(a=>Ar[a.k]&&!a.bridge).map(a=>({w:Ar[a.k],g:a.g})),i=(a,c,u)=>{let l=1e9;for(let h=1;h<u.length;h++){let d=u[h-1][0],f=u[h-1][1],p=u[h][0]-d,m=u[h][1]-f,_=p*p+m*m||1,b=Math.max(0,Math.min(1,((a-d)*p+(c-f)*m)/_));l=Math.min(l,Math.hypot(a-d-p*b,c-f-m*b))}return l},r=(a,c,u)=>{let l=!1;for(let h=0,d=u.length-1;h<u.length;d=h++){let[f,p]=u[h],[m,_]=u[d];p>c!=_>c&&a<(m-f)*(c-p)/(_-p)+f&&(l=!l)}return l},o=e.filter(a=>Math.hypot(a.g[0][0],a.g[0][1])<900);return(a,c,u)=>{for(let d of n)if(i(a,c,d.g)<d.w/2+u)return!1;for(let d of s.rails)if(i(a,c,d.g)<3+u)return!1;let l=t.riverN.project(a,c),h=t.riverS.project(a,c);if(l.dist<60&&h.dist<60&&l.lat<u&&h.lat>-u)return!1;for(let d of o)if(Math.abs(d.g[0][0]-a)<150&&Math.abs(d.g[0][1]-c)<150&&r(a,c,d.g))return!1;return!0}}function kf(s,t){let e=s.sotobori,n=2,i=Math.ceil(e.len/n)+1,r=[];for(let h=0;h<i;h++){let d=e.at(h*n);r.push(t.raw(d.x,d.z))}let o=12,a=r.map((h,d)=>{let f=0,p=0;for(let m=-o;m<=o;m++){let _=r[Math.min(i-1,Math.max(0,d+m))],b=1-Math.abs(m)/(o+1);f+=_*b,p+=b}return f/p}),c=pt+4.6,u=0;for(let h=0;h<i;h++){let d=e.at(h*n).x;d>14&&d<42&&(u=Math.max(u,c-a[h]))}let l=a.map((h,d)=>{let f=e.at(d*n).x,p=f<14?14-f:f>42?f-42:0,m=Math.max(0,1-p/30);return h+u*m*m*(3-2*m)});return(h,d)=>{let f=Math.max(0,Math.min(e.len,e.project(h,d).s))/n,p=Math.min(i-2,Math.floor(f)),m=f-p;return l[p]*(1-m)+l[p+1]*m}}async function rl(s,t=()=>{},e={}){Ma("summer");let[n,i,r,o,a,c]=await Promise.all([s.bin("dem_near.bin"),s.bin("dem_far.bin"),s.json("osm.json"),s.json("plateau.json"),s.image("photo_near.jpg"),s.image("photo_far.jpg")]);await Sa(s.texture,e.normals),yr.length=0,$s.length=0,Js(!0),await t("data");let u=new Mr(Qs(n),Qs(i)),l=Ua(r),h=za(l,u);l.sbY=kf(l,u),u.override=Bf(l);let d=ka(l);u.hole=(g,x)=>d(g,x)||g>Lt.x0+.5&&g<Lt.x1-.5&&x>Lt.z0-12&&x<Lt.z1+2&&u.raw(g,x)<17;let f=new kt;f.add(Da(u,to(a,640,u),to(c,5e3,u),e.detail??1)),await t("ground"),f.add(Va(l,h)),f.add(Wa(l,(g,x)=>u.height(g,x))),f.add(Ya()),await t("rail");let p=(g,x)=>Math.hypot(g,x)<450||g>0&&Math.abs(Math.atan2(x,g)-.35)<.75,m=(g,x)=>{if(d(g,x))return!0;if(g>-170&&g<300){let y=l.riverS.project(g,x),S=l.chuoS.project(g,x);if(y.lat<.5&&S.lat>-2.5&&S.dist<70)return!0}return!1},_=o.buildings.map((g,x)=>({id:-1-x,key:g.id,g:g.g,h:g.h,lv:null,mh:null,ml:null,part:!1,k:"yes"})),b=(g,x)=>{if(g<40||g>330)return!1;let y=l.riverN.project(g,x);return y.lat>0&&y.lat<22&&y.dist<40};f.add(qa(_,u,m,{radius:2600,keep:p,riverside:b})),f.add(Za(l,u,zf(r,l,_))),f.add($a(r,l,u,(g,x)=>u.hole(g,x))),Js(!1),await t("town");let v=nl(l),M=[];for(let g of["chuo","sobu","maru"])for(let x of[!1,!0])M.push(el(g,x));return{world:f,ground:u,lines:l,models:M,timetable:v,walkways:[...yr],obstacles:[...$s]}}function sl(){let s=Fa,t=Math.cos(s.yaw),e=Math.sin(s.yaw);return{spawn:[s.x,s.z,Math.atan2(-t,-e),s.pitch],view:[1,0,s.y,s.fov],region:[-130,-170,660,380,Yt]}}function ol(s,t){let e=new Float32Array(t.length*13);return t.forEach((n,i)=>{let r=s.findIndex(a=>a.kind===n.kind&&a.cab===n.cab),o=n.m.elements;e[i*13]=r;for(let a=0;a<3;a++)for(let c=0;c<4;c++)e[i*13+1+a*4+c]=o[c*4+a]}),e}var Gf=Number(globalThis.process?.env?.MAX_TEX??2048);function al(s,t){let e=document.createElement("canvas");return e.width=s,e.height=t,e}function ll(s){let t=s.image;if(!t)return null;let e=t.width,n=t.height;if(!e||!n)return null;if(!t.getContext&&!t.data){let i=al(e,n);return i.getContext("2d").drawImage(t,0,0),ll(Object.assign(Object.create(s),{image:i}))}if(t.getContext){let i=1;for(;Math.max(e*i,n*i)>Gf;)i/=2;let r=Math.max(1,Math.round(e*i)),o=Math.max(1,Math.round(n*i)),a=t;if(i<1){a=al(r,o);let u=a.getContext("2d");u.imageSmoothingQuality="high",u.drawImage(t,0,0,r,o)}let c=a.getContext("2d").getImageData(0,0,r,o).data;return{w:r,h:o,data:new Uint8Array(c.buffer,c.byteOffset,c.byteLength)}}if(t.data){let i=t.data,r=e*n,o=i.length/r,a=new Uint8Array(r*4),c=i instanceof Uint8Array||i instanceof Uint8ClampedArray?1:255;for(let l=0;l<r;l++)for(let h=0;h<4;h++){let d=h<o?i[l*o+h]*c:h===3?255:o===1?i[l*o]*c:0;a[l*4+h]=Math.max(0,Math.min(255,Math.round(d)))}let u=new Uint8Array(r*4);for(let l=0;l<n;l++)u.set(a.subarray((n-1-l)*e*4,(n-l)*e*4),l*e*4);return{w:e,h:n,data:u}}return console.warn("unreadable texture",s.name),null}async function cl(s,t,e,n){let i=new Map,r=new Map,o=[],a=Object.keys(s);e.begin(a);let c=0,u=0;function l(M){if(!M)return-1;if(i.has(M))return i.get(M);let g=ll(M);if(!g)return i.set(M,-1),-1;let x=M.image,y=(M.wrapS===me?1:0)|(M.wrapT===me?2:0)|(M.colorSpace===Ot?4:0)|(x.getContext?M.flipY?8:0:8);return e.texture(g.w,g.h,y,M.name||M.userData.surface||"",g.data),i.set(M,c),c++}function h(M){if(r.has(M))return r.get(M);let g=M,x=g.color??new ut(1,1,1),y=g.emissive?g.emissive.clone().multiplyScalar(g.emissiveIntensity??1):new ut(0,0,0),S=new Int32Array([l(g.map),l(g.emissiveMap),l(g.alphaMap)]),T=new Float32Array([x.r,x.g,x.b,y.r,y.g,y.b,g.roughness??1,g.metalness??0,g.opacity??1,g.alphaTest??0]),w=(g.transparent?1:0)|(g.side===ue?2:0)|(g.side===gr?4:0)|(g.vertexColors?8:0)|(M instanceof hn?16:0)|(g.depthWrite===!1?32:0)|(g.blending===Es?64:0);return e.material(T,S,w,JSON.stringify({type:M.type,name:M.name,...M.userData})),r.set(M,u),u++}let d=new Set;a.forEach((M,g)=>{let x=s[M];x.updateMatrixWorld(!0),x.traverseVisible(y=>{if(!(y instanceof St)||y instanceof Qn)return;if(Array.isArray(y.material)){d.add("multi-material "+y.name);return}!(y.material instanceof qt)&&!(y.material instanceof hn)&&d.add(y.material.type+" "+(y.material.name||y.name));let S=y instanceof Cn?y.count:1;for(let T=0;T<S;T++)o.push({era:g,mesh:y,instance:y instanceof Cn?T:-1})})});for(let M of d)console.warn("material kept as plain colour:",M);let f=new It,p=new It,m=new ft,_=new I,b=new ut,v=0;for(let{era:M,mesh:g,instance:x}of o){let y=g.geometry,S=y.attributes.position;if(!S)continue;y.attributes.normal||y.computeVertexNormals();let T=y.attributes.normal,w=y.attributes.uv,E=y.attributes.color,C=y.attributes.emissiveGain;f.copy(g.matrixWorld);let R=null;if(x>=0){let H=g;H.getMatrixAt(x,p),f.multiply(p),H.instanceColor&&(H.getColorAt(x,b),R=b)}m.getNormalMatrix(f);let L=S.count,D=y.index,k=D?D.count:L,A=h(g.material),U=new Float32Array(L*3),N=new Float32Array(L*3);for(let H=0;H<L;H++)_.fromBufferAttribute(S,H).applyMatrix4(f).toArray(U,H*3),_.fromBufferAttribute(T,H).applyNormalMatrix(m).toArray(N,H*3);let P=null,Z=null,j=null;if(w){P=new Float32Array(L*2);for(let H=0;H<L;H++)P[H*2]=w.getX(H),P[H*2+1]=w.getY(H)}if(E||R){Z=new Float32Array(L*3);for(let H=0;H<L;H++)Z[H*3]=E?E.getX(H):1,Z[H*3+1]=E?E.getY(H):1,Z[H*3+2]=E?E.getZ(H):1,R&&(Z[H*3]*=R.r,Z[H*3+1]*=R.g,Z[H*3+2]*=R.b)}if(C){j=new Float32Array(L);for(let H=0;H<L;H++)j[H]=C.getX(H)}let rt=new Uint32Array(k);for(let H=0;H<k;H++)rt[H]=D?D.getX(H):H;if(f.determinant()<0)for(let H=0;H<k;H+=3){let lt=rt[H+1];rt[H+1]=rt[H+2],rt[H+2]=lt}await e.mesh({era:M,material:A,pos:U,nrm:N,uv:P,col:Z,gain:j,idx:rt}),n&&await n(++v,o.length)}for(let M of t.obstacles)e.obstacle(M);for(let M of t.walkways)e.walkway(M);e.layout(t.layout.spawn,t.layout.view,t.layout.region)}var di={path:""};async function ul(s){let t=await fetch(di.path+"textures/"+s+".jpg");if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC textures/"+s+".jpg");let e=await createImageBitmap(await t.blob()),n=document.createElement("canvas");n.width=e.width,n.height=e.height,n.getContext("2d",{willReadFrequently:!0}).drawImage(e,0,0);let i=new Le(n);return i.name=s,i.colorSpace=s.endsWith("_nor")?ui:Ot,i.anisotropy=8,i.wrapS=i.wrapT=me,i.needsUpdate=!0,i}var hl={bin:async s=>{let t=await fetch(di.path+"data/"+s);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+s);return t.arrayBuffer()},json:async s=>{let t=await fetch(di.path+"data/"+s);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+s);return t.json()},image:async s=>{let t=await fetch(di.path+"data/"+s);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+s);let e=await createImageBitmap(await t.blob()),n=document.createElement("canvas");return n.width=e.width,n.height=e.height,n.getContext("2d",{willReadFrequently:!0}).drawImage(e,0,0),n},texture:ul};var lo=null;function gl(){return lo.wasmMemory?.buffer??lo.HEAPU8.buffer}var Rr=null,Cr=null;function gi(){let s=gl();return(!Rr||Rr.buffer!==s)&&(Rr=new Uint8Array(s)),Rr}function fl(){let s=gl();return(!Cr||Cr.buffer!==s)&&(Cr=new Float32Array(s)),Cr}var Te=s=>document.getElementById(s),co=document.getElementById("stage");function dl(){let s=document,t=co;s.fullscreenElement||s.webkitFullscreenElement?(s.exitFullscreen||s.webkitExitFullscreen).call(s):(t.requestFullscreen||t.webkitRequestFullscreen).call(t)}var on=new URLSearchParams(location.search),Pr=["overcast","clear"],pn=Pr.includes(on.get("sky")??"")?on.get("sky"):"clear",xi=pn==="clear"?"clear":"day",pl=[xi],Vf={day:"\u66C7\u308A\u306E\u5348\u5F8C",clear:"\u6674\u308C\u305F\u5348\u5F8C"},xl={day:["data/sky_overcast.bin",.5],clear:["data/sky_clear.bin",.5]},Hf=xi,_l=Te("status"),Wf=Te("bar");function dn(s,t){Wf.style.width=Math.round(s)+"%",t&&(_l.textContent=t)}var pi=()=>new Promise(s=>setTimeout(s,0));async function ao(s){let t=await fetch(s);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+s);return new Uint8Array(await t.arrayBuffer())}var uo=class{constructor(t,e){this.M=t;this.skies=e}put(t){if(!t)return 0;let e=new Uint8Array(t.buffer,t.byteOffset,t.byteLength),n=this.M._malloc(Math.max(4,e.length));return gi().set(e,n),n}begin(t){this.M.ccall("tp_begin",null,["string"],[t.join(",")]),t.forEach((e,n)=>{let i=xl[e];if(!i)return;let r=this.put(this.skies[e]);this.M._tp_sky(n,r,this.skies[e].length,i[1]),this.M._free(r)})}texture(t,e,n,i,r){let o=this.put(r);this.M.ccall("tp_texture","number",["number","number","number","string","number"],[t,e,n,i,o]),this.M._free(o)}material(t,e,n,i){let r=this.put(t),o=this.put(e);this.M.ccall("tp_material","number",["number","number","number","string"],[r,o,n,i]),this.M._free(r),this.M._free(o)}mesh(t){let e=[t.pos,t.nrm,t.uv,t.col,t.gain,t.idx].map(n=>this.put(n));this.M._tp_mesh(t.era,t.material,t.pos.length/3,t.idx.length,...e);for(let n of e)n&&this.M._free(n)}obstacle(t){this.M._tp_obstacle(t.x,t.z,t.w,t.d,t.y0,t.y1)}walkway(t){this.M._tp_walkway(t.x0,t.z0,t.x1,t.z1,t.y0,t.y1,t.axis)}layout(t,e,n){this.M._tp_layout(t[0],t[1],t[2],t[3],e[0],e[1],e[2],e[3]),this.M._tp_region(n[0],n[1],n[2],n[3],n[4])}};async function Xf(){dn(1,"WASM \u3092\u8AAD\u307F\u8FBC\u307F\u4E2D");let[s,...t]=await Promise.all([createKanda(),...pl.map(f=>ao(xl[f][0]))]);lo=s,s._tp_threads(KANDA_THREADS),dn(5,"\u5730\u5F62\u3068\u753A\u3092\u7D44\u307F\u7ACB\u3066\u4E2D"),await pi();let e=["data","ground","rail","town"],n={data:"\u30C7\u30FC\u30BF",ground:"\u5730\u5F62",rail:"\u795E\u7530\u5DDD\u3068\u7DDA\u8DEF",town:"\u753A\u3068\u6728"},{world:i,models:r,timetable:o,walkways:a,obstacles:c}=await rl(hl,async f=>{let p=e.indexOf(f);dn(5+(p+1)*9,"\u7D44\u307F\u7ACB\u3066\u4E2D: "+(n[f]??f)),await pi()}),u={[xi]:i};for(let f of r)u["car:"+f.name]=f.group;Ir={models:r,timetable:o},dn(42,"WASM \u306B\u6E21\u3057\u3066\u3044\u307E\u3059"),await pi();let l={};pl.forEach((f,p)=>l[f]=t[p]);let h=new uo(s,l),d=performance.now();await cl(u,{obstacles:c,walkways:a,layout:sl()},h,async(f,p)=>{performance.now()-d>60&&(dn(42+40*f/p),d=performance.now(),await pi())});try{let[f,p,m]=await Promise.all([fetch(`data/clouds_${pn}.json`).then(T=>T.json()),fetch(`data/clouds_${pn}.webp`).then(T=>T.blob()).then(T=>createImageBitmap(T)),ao(`data/clouds_${pn}_clear.bin`)]),_=f.w,b=f.h,v=document.createElement("canvas");v.width=_,v.height=2*b;let M=v.getContext("2d",{willReadFrequently:!0});M.drawImage(p,0,0);let g=M.getImageData(0,0,_,2*b).data,x=new Uint8Array(_*b*4);for(let T=0;T<_*b;T++){let w=T*4;x[w]=g[w],x[w+1]=g[w+1],x[w+2]=g[w+2],x[w+3]=g[(_*b+T)*4]}let y=s._malloc(x.length),S=s._malloc(m.length);gi().set(x,y),gi().set(m,S),s.ccall("tp_clouds","number",["string","number","number","number","number","number","number","number","number"],[xi,y,_,b,f.e0,f.e1,f.scale,S,m.length]),s._free(y),s._free(S)}catch(f){console.warn("no clouds",f)}try{let f=await ao(`data/gi_${pn}.bin`),p=s._malloc(f.length);gi().set(f,p),s._tp_gi(p,f.length),s._free(p)}catch(f){console.warn("no gi.bin",f)}dn(85,"\u5149\u3068\u5F71\u3092\u8A08\u7B97\u4E2D\uFF08\u7A7A\u306E\u898B\u3048\u5177\u5408\u3068\u3001\u4E8B\u524D\u8A08\u7B97\u3057\u305F\u9593\u63A5\u5149\uFF09"),await pi(),s.ccall("tp_finish",null,["string"],[Hf]),dn(100,""),qf(s)}var Ir=null,mi={KeyW:0,KeyA:1,KeyS:2,KeyD:3,ShiftLeft:4,ShiftRight:4,KeyC:5,ArrowLeft:6,ArrowRight:7,ArrowUp:8,ArrowDown:9,KeyQ:10,KeyE:11};function ml(){let s=new URLSearchParams(location.search),t=Pr[(Pr.indexOf(pn)+1)%Pr.length];t==="clear"?s.delete("sky"):s.set("sky",t),location.search=s.toString()}function qf(s){let t=Te("view"),e=t.getContext("2d"),n=document.createElement("canvas"),i=!!(n.getContext("webgl2")||n.getContext("webgl")),r=!1;navigator.gpu?.requestAdapter().then(A=>{r=!!A},()=>{});let o=Te("engine"),a=0;document.body.classList.add("ready");let c=Te("info"),u=[.25,.33,.4,.5,.6,.75,1],l=Number(on.get("scale")??0)||.5,h=0,d=!on.get("scale"),f=(()=>{try{return localStorage.getItem("kanda_quality")}catch{return null}})(),p=on.has("quality")?on.get("quality")!=="0":f!=="0",m=()=>Math.min(2,window.devicePixelRatio||1),_=-1e9,b=.5,v=new Set;function M(A){p=A,l=A?m():b,h=performance.now();try{localStorage.setItem("kanda_quality",A?"1":"0")}catch{}Te("quality").textContent=A?"\u901F\u5EA6\u512A\u5148\u306B\u3059\u308B (G)":"\u753B\u8CEA\u512A\u5148\u306B\u3059\u308B (G)"}M(p),Te("quality").addEventListener("click",A=>{A.stopPropagation(),M(!p)}),Te("season").textContent=pn==="overcast"?"\u6674\u308C\u306B\u3059\u308B (Y)":"\u66C7\u308A\u306B\u3059\u308B (Y)",Te("season").addEventListener("click",A=>{A.stopPropagation(),ml()});let g=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","KeyQ","KeyE"]);window.addEventListener("keydown",A=>{g.has(A.code)&&!A.metaKey&&!A.ctrlKey&&!A.altKey&&v.add(A.code)}),window.addEventListener("keyup",A=>v.delete(A.code)),window.addEventListener("blur",()=>v.clear()),window.addEventListener("mousemove",()=>{document.pointerLockElement===t&&(_=performance.now())}),window.addEventListener("pointermove",A=>{A.pointerType!=="mouse"&&(_=performance.now())});let x=on.get("perf")==="1";c.hidden=!x;let y=()=>{document.body.classList.remove("help"),t.requestPointerLock?.()};t.addEventListener("click",y),Te("help").addEventListener("click",y),window.addEventListener("mousemove",A=>{document.pointerLockElement===t&&s._tp_look(A.movementX,A.movementY)}),window.addEventListener("keydown",A=>{if(!(A.metaKey||A.ctrlKey||A.altKey)){if(A.code in mi){A.preventDefault(),s._tp_key(mi[A.code],1);return}A.repeat||(A.code==="KeyT"?C=0:A.code==="KeyR"?s._tp_restart():A.code==="KeyH"?document.body.classList.toggle("help"):A.code==="KeyF"?dl():A.code==="KeyP"?(x=!x,c.hidden=!x):A.code==="KeyG"?M(!p):A.code==="KeyY"?ml():A.code==="Escape"&&document.body.classList.add("help"))}}),window.addEventListener("keyup",A=>{A.code in mi&&s._tp_key(mi[A.code],0)}),window.addEventListener("blur",()=>{for(let A of Object.values(mi))s._tp_key(A,0)}),Te("full").addEventListener("click",A=>{A.stopPropagation(),dl()});let S=new Map;t.addEventListener("pointerdown",A=>{A.pointerType!=="mouse"&&(S.set(A.pointerId,{x:A.clientX,y:A.clientY}),document.body.classList.remove("help"),S.size>=2&&s._tp_key(0,1))}),t.addEventListener("pointermove",A=>{let U=S.get(A.pointerId);U&&(s._tp_look((A.clientX-U.x)*1.6,(A.clientY-U.y)*1.6),U.x=A.clientX,U.y=A.clientY)});let T=A=>{S.delete(A.pointerId),S.size<2&&s._tp_key(0,0)};t.addEventListener("pointerup",T),t.addEventListener("pointercancel",T);let w=performance.now(),E=40,C=Number(on.get("tt")??-30),R=0,L=0,D=null;function k(A){let U=Math.min(.072,(A-w)/1e3);w=A,v.size&&(_=A),p&&(l=A-_<400?b:m());let N=Math.max(1,Math.round(co.clientWidth*l)),P=Math.max(1,Math.round(co.clientHeight*l));(t.width!==N||t.height!==P)&&(t.width=N,t.height=P);let Z=performance.now();if(C+=U,Ir){let ct=ol(Ir.models,il(Ir.timetable,C));ct.byteLength>L&&(R&&s._free(R),L=ct.byteLength+1024,R=s._malloc(L)),fl().set(ct,R>>2),s._tp_cars(R,ct.length/13)}let j=s._tp_frame(U,N,P);(!D||D.width!==N||D.height!==P)&&(D=new ImageData(N,P)),D.data.set(gi().subarray(j,j+N*P*4)),e.putImageData(D,0,0);let rt=performance.now()-Z;if(E=E*.9+rt*.1,d&&!p&&A-h>1500){let ct=u.indexOf(l);E>42&&ct>0?(l=u[ct-1],h=A):E<20&&ct<u.length-1&&(l=u[ct+1],h=A),b=l}let H=s._tp_info()>>2,lt=fl();x&&(c.textContent=`${N}x${P}  ${E.toFixed(1)} ms  ${KANDA_THREADS} threads  ${lt[H+1]} clusters  ${lt[H+2]} tris  ${(lt[H+3]/1e3).toFixed(0)}k px  x ${lt[H+4].toFixed(2)} y ${lt[H+10].toFixed(2)} z ${lt[H+5].toFixed(2)}  scene ${lt[H+9].toFixed(2)}M tris`),A-a>500&&(a=A,o.innerHTML=`\u63CF\u753B: <b>WebGL\u30FBWebGPU \u306A\u3057</b> \u2014 CPU\uFF08C++\u2192WASM, ${KANDA_THREADS} \u30B9\u30EC\u30C3\u30C9\uFF09\u3067\u63CF\u3044\u3066 Canvas 2D \u306B\u8EE2\u9001 \xB7 ${p?"\u753B\u8CEA\u512A\u5148":"\u901F\u5EA6\u512A\u5148"} ${N}\xD7${P} ${E.toFixed(0)} ms \xB7 \u3053\u306E\u30D6\u30E9\u30A6\u30B6\u306E WebGL ${i?"\u3042\u308A":"\u306A\u3057"} / WebGPU ${r?"\u3042\u308A":"\u306A\u3057"}\uFF08\u3069\u3061\u3089\u3082\u672A\u4F7F\u7528\uFF09`),Te("year").textContent=Vf[xi]??"",requestAnimationFrame(k)}requestAnimationFrame(k)}Xf().catch(s=>{console.error(s),_l.textContent="\u30A8\u30E9\u30FC: "+(s?.message??s),document.body.classList.add("failed")});})();
