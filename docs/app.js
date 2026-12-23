(()=>{var xc=Object.defineProperty;var _c=(s,t,e)=>t in s?xc(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var nn=(s,t,e)=>_c(s,typeof t!="symbol"?t+"":t,e);var Da=1;var La=3,Oi=0,Yr=1,xe=2;var Ua=1,co=2;var Fa=100;var Ba=204,Oa=205;var zs=0,ks=1,Gs=2,br=3,Vs=4,Hs=5,Ws=6,Xs=7,uo=0,za=1,ka=2;var ho=1,fo=2,po=3,mo=4,go=5,xo=6,_o=7,qs="attached",Ga="detached",yo=300;var Va=302;var we=1e3,bi=1001,Ys=1002,$s=1003;var tn=1006;var Ha=1008;var Wa=1009;var bo=1015;var Xa=1023;var qa=1028;var wi=2300,vr=2301,gr=2302,Zs=2303,Ks=2400,Js=2401,js=2402;var Ya=0;var zi="",Qt="srgb",Qs="srgb-linear",to="linear",xr="srgb";var _r=7680;var $a=519;var Za=35044;var vi=2e3,eo=2001;function yc(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function bc(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function no(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}var ia={},Mr=null;function Ka(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ae(...s){s=Ka(s);let t="THREE."+s.shift();if(Mr)Mr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function ie(...s){s=Ka(s);let t="THREE."+s.shift();if(Mr)Mr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function yr(...s){let t=s.join(" ");t in ia||(ia[t]=!0,ae(...s))}var vc={[zs]:zs,[Gs]:Ws,[Vs]:Vs,[br]:Hs,[ks]:ks,[Ws]:Gs,[Xs]:Xs,[Hs]:br},bn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var op=Math.PI/180,Mc=180/Math.PI;function ii(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ve[s&255]+ve[s>>8&255]+ve[s>>16&255]+ve[s>>24&255]+"-"+ve[t&255]+ve[t>>8&255]+"-"+ve[t>>16&15|64]+ve[t>>24&255]+"-"+ve[e&63|128]+ve[e>>8&255]+"-"+ve[e>>16&255]+ve[e>>24&255]+ve[n&255]+ve[n>>8&255]+ve[n>>16&255]+ve[n>>24&255]).toLowerCase()}function zt(s,t,e){return Math.max(t,Math.min(e,s))}function Sc(s,t){return(s%t+t)%t}function ps(s,t,e){return(1-e)*s+e*t}function vo(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Tc(s,t){if(t.constructor===Float32Array)return s;let e=vo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function wc(s,t){if(t.constructor===Float32Array)return s;let e=vo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var wo=class wo{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=zt(this.x,t.x,e.x),this.y=zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=zt(this.x,t,e),this.y=zt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};wo.prototype.isVector2=!0;var _t=wo,fe=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],u=n[i+1],l=n[i+2],f=n[i+3],d=r[o+0],h=r[o+1],p=r[o+2],g=r[o+3];if(f!==g||c!==d||u!==h||l!==p){let _=c*d+u*h+l*p+f*g;_<0&&(d=-d,h=-h,p=-p,g=-g,_=-_);let b=1-a;if(_<.9995){let m=Math.acos(_),M=Math.sin(m);b=Math.sin(b*m)/M,a=Math.sin(a*m)/M,c=c*b+d*a,u=u*b+h*a,l=l*b+p*a,f=f*b+g*a}else{c=c*b+d*a,u=u*b+h*a,l=l*b+p*a,f=f*b+g*a;let m=1/Math.sqrt(c*c+u*u+l*l+f*f);c*=m,u*=m,l*=m,f*=m}}t[e]=c,t[e+1]=u,t[e+2]=l,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],c=n[i+1],u=n[i+2],l=n[i+3],f=r[o],d=r[o+1],h=r[o+2],p=r[o+3];return t[e]=a*p+l*f+c*h-u*d,t[e+1]=c*p+l*d+u*f-a*h,t[e+2]=u*p+l*h+a*d-c*f,t[e+3]=l*p-a*f-c*d-u*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,u=a(n/2),l=a(i/2),f=a(r/2),d=c(n/2),h=c(i/2),p=c(r/2);switch(o){case"XYZ":this._x=d*l*f+u*h*p,this._y=u*h*f-d*l*p,this._z=u*l*p+d*h*f,this._w=u*l*f-d*h*p;break;case"YXZ":this._x=d*l*f+u*h*p,this._y=u*h*f-d*l*p,this._z=u*l*p-d*h*f,this._w=u*l*f+d*h*p;break;case"ZXY":this._x=d*l*f-u*h*p,this._y=u*h*f+d*l*p,this._z=u*l*p+d*h*f,this._w=u*l*f-d*h*p;break;case"ZYX":this._x=d*l*f-u*h*p,this._y=u*h*f+d*l*p,this._z=u*l*p-d*h*f,this._w=u*l*f+d*h*p;break;case"YZX":this._x=d*l*f+u*h*p,this._y=u*h*f+d*l*p,this._z=u*l*p-d*h*f,this._w=u*l*f-d*h*p;break;case"XZY":this._x=d*l*f-u*h*p,this._y=u*h*f-d*l*p,this._z=u*l*p+d*h*f,this._w=u*l*f+d*h*p;break;default:ae("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],u=e[2],l=e[6],f=e[10],d=n+a+f;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(l-c)*h,this._y=(r-u)*h,this._z=(o-i)*h}else if(n>a&&n>f){let h=2*Math.sqrt(1+n-a-f);this._w=(l-c)/h,this._x=.25*h,this._y=(i+o)/h,this._z=(r+u)/h}else if(a>f){let h=2*Math.sqrt(1+a-n-f);this._w=(r-u)/h,this._x=(i+o)/h,this._y=.25*h,this._z=(c+l)/h}else{let h=2*Math.sqrt(1+f-n-a);this._w=(o-i)/h,this._x=(r+u)/h,this._y=(c+l)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(zt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,u=e._z,l=e._w;return this._x=n*l+o*a+i*u-r*c,this._y=i*l+o*c+r*a-n*u,this._z=r*l+o*u+n*c-i*a,this._w=o*l-n*a-i*c-r*u,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let u=Math.acos(a),l=Math.sin(u);c=Math.sin(c*u)/l,e=Math.sin(e*u)/l,this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ao=class Ao{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ra.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ra.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,u=2*(o*i-a*n),l=2*(a*e-r*i),f=2*(r*n-o*e);return this.x=e+c*u+o*f-a*l,this.y=n+c*l+a*u-r*f,this.z=i+c*f+r*l-o*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=zt(this.x,t.x,e.x),this.y=zt(this.y,t.y,e.y),this.z=zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=zt(this.x,t,e),this.y=zt(this.y,t,e),this.z=zt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ms.copy(this).projectOnVector(t),this.sub(ms)}reflect(t){return this.sub(ms.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ao.prototype.isVector3=!0;var D=Ao,ms=new D,ra=new fe,Eo=class Eo{constructor(t,e,n,i,r,o,a,c,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,u)}set(t,e,n,i,r,o,a,c,u){let l=this.elements;return l[0]=t,l[1]=i,l[2]=a,l[3]=e,l[4]=r,l[5]=c,l[6]=n,l[7]=o,l[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],u=n[1],l=n[4],f=n[7],d=n[2],h=n[5],p=n[8],g=i[0],_=i[3],b=i[6],m=i[1],M=i[4],x=i[7],y=i[2],S=i[5],v=i[8];return r[0]=o*g+a*m+c*y,r[3]=o*_+a*M+c*S,r[6]=o*b+a*x+c*v,r[1]=u*g+l*m+f*y,r[4]=u*_+l*M+f*S,r[7]=u*b+l*x+f*v,r[2]=d*g+h*m+p*y,r[5]=d*_+h*M+p*S,r[8]=d*b+h*x+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],u=t[7],l=t[8];return e*o*l-e*a*u-n*r*l+n*a*c+i*r*u-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],u=t[7],l=t[8],f=l*o-a*u,d=a*c-l*r,h=u*r-o*c,p=e*f+n*d+i*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return t[0]=f*g,t[1]=(i*u-l*n)*g,t[2]=(a*n-i*o)*g,t[3]=d*g,t[4]=(l*e-i*c)*g,t[5]=(i*r-a*e)*g,t[6]=h*g,t[7]=(n*c-u*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let c=Math.cos(r),u=Math.sin(r);return this.set(n*c,n*u,-n*(c*o+u*a)+o+t,-i*u,i*c,-i*(-u*o+c*a)+a+e,0,0,1),this}scale(t,e){return yr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gs.makeScale(t,e)),this}rotate(t){return yr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gs.makeRotation(-t)),this}translate(t,e){return yr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gs.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Eo.prototype.isMatrix3=!0;var Nt=Eo,gs=new Nt,sa=new Nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),oa=new Nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ac(){let s={enabled:!0,workingColorSpace:Qs,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===xr&&(i.r=cn(i.r),i.g=cn(i.g),i.b=cn(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xr&&(i.r=jn(i.r),i.g=jn(i.g),i.b=jn(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===zi?to:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Qs]:{primaries:t,whitePoint:n,transfer:to,toXYZ:sa,fromXYZ:oa,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Qt},outputColorSpaceConfig:{drawingBufferColorSpace:Qt}},[Qt]:{primaries:t,whitePoint:n,transfer:xr,toXYZ:sa,fromXYZ:oa,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Qt}}}),s}var Ve=Ac();function cn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function jn(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var kn,Sr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{kn===void 0&&(kn=no("canvas")),kn.width=t.width,kn.height=t.height;let i=kn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=kn}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=no("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=cn(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(cn(e[n]/255)*255):e[n]=cn(e[n]);return{data:e,width:t.width,height:t.height}}else return ae("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ec=0,Tr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ec++}),this.uuid=ii(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(xs(i[o].image)):r.push(xs(i[o]))}else r=xs(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function xs(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Sr.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ae("Texture: Unable to serialize Texture."),{})}var Rc=0,_s=new D,Qe=class s extends bn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=bi,i=bi,r=tn,o=Ha,a=Xa,c=Wa,u=s.DEFAULT_ANISOTROPY,l=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rc++}),this.uuid=ii(),this.name="",this.source=new Tr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=c,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_s).x}get height(){return this.source.getSize(_s).y}get depth(){return this.source.getSize(_s).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ae(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ae(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yo)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case we:t.x=t.x-Math.floor(t.x);break;case bi:t.x=t.x<0?0:1;break;case Ys:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case we:t.y=t.y-Math.floor(t.y);break;case bi:t.y=t.y<0?0:1;break;case Ys:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=yo;Qe.DEFAULT_ANISOTROPY=1;var Ro=class Ro{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,u=c[0],l=c[4],f=c[8],d=c[1],h=c[5],p=c[9],g=c[2],_=c[6],b=c[10];if(Math.abs(l-d)<.01&&Math.abs(f-g)<.01&&Math.abs(p-_)<.01){if(Math.abs(l+d)<.1&&Math.abs(f+g)<.1&&Math.abs(p+_)<.1&&Math.abs(u+h+b-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(u+1)/2,x=(h+1)/2,y=(b+1)/2,S=(l+d)/4,v=(f+g)/4,w=(p+_)/4;return M>x&&M>y?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=S/n,r=v/n):x>y?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=S/i,r=w/i):y<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(y),n=v/r,i=w/r),this.set(n,i,r,e),this}let m=Math.sqrt((_-p)*(_-p)+(f-g)*(f-g)+(d-l)*(d-l));return Math.abs(m)<.001&&(m=1),this.x=(_-p)/m,this.y=(f-g)/m,this.z=(d-l)/m,this.w=Math.acos((u+h+b-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=zt(this.x,t.x,e.x),this.y=zt(this.y,t.y,e.y),this.z=zt(this.z,t.z,e.z),this.w=zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=zt(this.x,t,e),this.y=zt(this.y,t,e),this.z=zt(this.z,t,e),this.w=zt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ro.prototype.isVector4=!0;var Ze=Ro;var qr=class qr{constructor(t,e,n,i,r,o,a,c,u,l,f,d,h,p,g,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,u,l,f,d,h,p,g,_)}set(t,e,n,i,r,o,a,c,u,l,f,d,h,p,g,_){let b=this.elements;return b[0]=t,b[4]=e,b[8]=n,b[12]=i,b[1]=r,b[5]=o,b[9]=a,b[13]=c,b[2]=u,b[6]=l,b[10]=f,b[14]=d,b[3]=h,b[7]=p,b[11]=g,b[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qr().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Gn.setFromMatrixColumn(t,0).length(),r=1/Gn.setFromMatrixColumn(t,1).length(),o=1/Gn.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),u=Math.sin(i),l=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*l,h=o*f,p=a*l,g=a*f;e[0]=c*l,e[4]=-c*f,e[8]=u,e[1]=h+p*u,e[5]=d-g*u,e[9]=-a*c,e[2]=g-d*u,e[6]=p+h*u,e[10]=o*c}else if(t.order==="YXZ"){let d=c*l,h=c*f,p=u*l,g=u*f;e[0]=d+g*a,e[4]=p*a-h,e[8]=o*u,e[1]=o*f,e[5]=o*l,e[9]=-a,e[2]=h*a-p,e[6]=g+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*l,h=c*f,p=u*l,g=u*f;e[0]=d-g*a,e[4]=-o*f,e[8]=p+h*a,e[1]=h+p*a,e[5]=o*l,e[9]=g-d*a,e[2]=-o*u,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*l,h=o*f,p=a*l,g=a*f;e[0]=c*l,e[4]=p*u-h,e[8]=d*u+g,e[1]=c*f,e[5]=g*u+d,e[9]=h*u-p,e[2]=-u,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,h=o*u,p=a*c,g=a*u;e[0]=c*l,e[4]=g-d*f,e[8]=p*f+h,e[1]=f,e[5]=o*l,e[9]=-a*l,e[2]=-u*l,e[6]=h*f+p,e[10]=d-g*f}else if(t.order==="XZY"){let d=o*c,h=o*u,p=a*c,g=a*u;e[0]=c*l,e[4]=-f,e[8]=u*l,e[1]=d*f+g,e[5]=o*l,e[9]=h*f-p,e[2]=p*f-h,e[6]=a*l,e[10]=g*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cc,t,Pc)}lookAt(t,e,n){let i=this.elements;return Ie.subVectors(t,e),Ie.lengthSq()===0&&(Ie.z=1),Ie.normalize(),mn.crossVectors(n,Ie),mn.lengthSq()===0&&(Math.abs(n.z)===1?Ie.x+=1e-4:Ie.z+=1e-4,Ie.normalize(),mn.crossVectors(n,Ie)),mn.normalize(),Zi.crossVectors(Ie,mn),i[0]=mn.x,i[4]=Zi.x,i[8]=Ie.x,i[1]=mn.y,i[5]=Zi.y,i[9]=Ie.y,i[2]=mn.z,i[6]=Zi.z,i[10]=Ie.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],u=n[12],l=n[1],f=n[5],d=n[9],h=n[13],p=n[2],g=n[6],_=n[10],b=n[14],m=n[3],M=n[7],x=n[11],y=n[15],S=i[0],v=i[4],w=i[8],T=i[12],A=i[1],E=i[5],R=i[9],N=i[13],C=i[2],I=i[6],P=i[10],L=i[14],B=i[3],V=i[7],X=i[11],K=i[15];return r[0]=o*S+a*A+c*C+u*B,r[4]=o*v+a*E+c*I+u*V,r[8]=o*w+a*R+c*P+u*X,r[12]=o*T+a*N+c*L+u*K,r[1]=l*S+f*A+d*C+h*B,r[5]=l*v+f*E+d*I+h*V,r[9]=l*w+f*R+d*P+h*X,r[13]=l*T+f*N+d*L+h*K,r[2]=p*S+g*A+_*C+b*B,r[6]=p*v+g*E+_*I+b*V,r[10]=p*w+g*R+_*P+b*X,r[14]=p*T+g*N+_*L+b*K,r[3]=m*S+M*A+x*C+y*B,r[7]=m*v+M*E+x*I+y*V,r[11]=m*w+M*R+x*P+y*X,r[15]=m*T+M*N+x*L+y*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],u=t[13],l=t[2],f=t[6],d=t[10],h=t[14],p=t[3],g=t[7],_=t[11],b=t[15],m=c*h-u*d,M=a*h-u*f,x=a*d-c*f,y=o*h-u*l,S=o*d-c*l,v=o*f-a*l;return e*(g*m-_*M+b*x)-n*(p*m-_*y+b*S)+i*(p*M-g*y+b*v)-r*(p*x-g*S+_*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],c=t[2],u=t[6],l=t[10];return e*(o*l-a*u)-n*(r*l-a*c)+i*(r*u-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],u=t[7],l=t[8],f=t[9],d=t[10],h=t[11],p=t[12],g=t[13],_=t[14],b=t[15],m=e*a-n*o,M=e*c-i*o,x=e*u-r*o,y=n*c-i*a,S=n*u-r*a,v=i*u-r*c,w=l*g-f*p,T=l*_-d*p,A=l*b-h*p,E=f*_-d*g,R=f*b-h*g,N=d*b-h*_,C=m*N-M*R+x*E+y*A-S*T+v*w;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/C;return t[0]=(a*N-c*R+u*E)*I,t[1]=(i*R-n*N-r*E)*I,t[2]=(g*v-_*S+b*y)*I,t[3]=(d*S-f*v-h*y)*I,t[4]=(c*A-o*N-u*T)*I,t[5]=(e*N-i*A+r*T)*I,t[6]=(_*x-p*v-b*M)*I,t[7]=(l*v-d*x+h*M)*I,t[8]=(o*R-a*A+u*w)*I,t[9]=(n*A-e*R-r*w)*I,t[10]=(p*S-g*x+b*m)*I,t[11]=(f*x-l*S-h*m)*I,t[12]=(a*T-o*E-c*w)*I,t[13]=(e*E-n*T+i*w)*I,t[14]=(g*M-p*y-_*m)*I,t[15]=(l*y-f*M+d*m)*I,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,u=r*o,l=r*a;return this.set(u*o+n,u*a-i*c,u*c+i*a,0,u*a+i*c,l*a+n,l*c-i*o,0,u*c-i*a,l*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,u=r+r,l=o+o,f=a+a,d=r*u,h=r*l,p=r*f,g=o*l,_=o*f,b=a*f,m=c*u,M=c*l,x=c*f,y=n.x,S=n.y,v=n.z;return i[0]=(1-(g+b))*y,i[1]=(h+x)*y,i[2]=(p-M)*y,i[3]=0,i[4]=(h-x)*S,i[5]=(1-(d+b))*S,i[6]=(_+m)*S,i[7]=0,i[8]=(p+M)*v,i[9]=(_-m)*v,i[10]=(1-(d+g))*v,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Gn.set(i[0],i[1],i[2]).length(),a=Gn.set(i[4],i[5],i[6]).length(),c=Gn.set(i[8],i[9],i[10]).length();r<0&&(o=-o),qe.copy(this);let u=1/o,l=1/a,f=1/c;return qe.elements[0]*=u,qe.elements[1]*=u,qe.elements[2]*=u,qe.elements[4]*=l,qe.elements[5]*=l,qe.elements[6]*=l,qe.elements[8]*=f,qe.elements[9]*=f,qe.elements[10]*=f,e.setFromRotationMatrix(qe),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,i,r,o,a=vi,c=!1){let u=this.elements,l=2*r/(e-t),f=2*r/(n-i),d=(e+t)/(e-t),h=(n+i)/(n-i),p,g;if(c)p=r/(o-r),g=o*r/(o-r);else if(a===vi)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===eo)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=l,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=f,u[9]=h,u[13]=0,u[2]=0,u[6]=0,u[10]=p,u[14]=g,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=vi,c=!1){let u=this.elements,l=2/(e-t),f=2/(n-i),d=-(e+t)/(e-t),h=-(n+i)/(n-i),p,g;if(c)p=1/(o-r),g=o/(o-r);else if(a===vi)p=-2/(o-r),g=-(o+r)/(o-r);else if(a===eo)p=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=l,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=f,u[9]=0,u[13]=h,u[2]=0,u[6]=0,u[10]=p,u[14]=g,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};qr.prototype.isMatrix4=!0;var qt=qr,Gn=new D,qe=new qt,Cc=new D(0,0,0),Pc=new D(1,1,1),mn=new D,Zi=new D,Ie=new D,aa=new qt,la=new fe,Ke=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],u=i[5],l=i[9],f=i[2],d=i[6],h=i[10];switch(e){case"XYZ":this._y=Math.asin(zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-zt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(zt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-zt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(zt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,u),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,h),this._y=0);break;default:ae("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return aa.makeRotationFromQuaternion(t),this.setFromRotationMatrix(aa,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return la.setFromEuler(this),this.setFromQuaternion(la,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ke.DEFAULT_ORDER="XYZ";var wr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ic=0,ca=new D,Vn=new fe,rn=new qt,Ki=new D,di=new D,Nc=new D,Dc=new fe,ua=new D(1,0,0),ha=new D(0,1,0),fa=new D(0,0,1),da={type:"added"},Lc={type:"removed"},Hn={type:"childadded",child:null},ys={type:"childremoved",child:null},un=class s extends bn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ic++}),this.uuid=ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new D,e=new Ke,n=new fe,i=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new qt},normalMatrix:{value:new Nt}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vn.setFromAxisAngle(t,e),this.quaternion.multiply(Vn),this}rotateOnWorldAxis(t,e){return Vn.setFromAxisAngle(t,e),this.quaternion.premultiply(Vn),this}rotateX(t){return this.rotateOnAxis(ua,t)}rotateY(t){return this.rotateOnAxis(ha,t)}rotateZ(t){return this.rotateOnAxis(fa,t)}translateOnAxis(t,e){return ca.copy(t).applyQuaternion(this.quaternion),this.position.add(ca.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ua,t)}translateY(t){return this.translateOnAxis(ha,t)}translateZ(t){return this.translateOnAxis(fa,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(rn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ki.copy(t):Ki.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),di.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rn.lookAt(di,Ki,this.up):rn.lookAt(Ki,di,this.up),this.quaternion.setFromRotationMatrix(rn),i&&(rn.extractRotation(i.matrixWorld),Vn.setFromRotationMatrix(rn),this.quaternion.premultiply(Vn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ie("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(da),Hn.child=t,this.dispatchEvent(Hn),Hn.child=null):ie("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Lc),ys.child=t,this.dispatchEvent(ys),ys.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),rn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),rn.multiply(t.parent.matrixWorld)),t.applyMatrix4(rn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(da),Hn.child=t,this.dispatchEvent(Hn),Hn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(di,t,Nc),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(di,Dc,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let u=0,l=c.length;u<l;u++){let f=c[u];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,u=this.material.length;c<u;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),u=o(t.textures),l=o(t.images),f=o(t.shapes),d=o(t.skeletons),h=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),u.length>0&&(n.textures=u),l.length>0&&(n.images=l),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let c=[];for(let u in a){let l=a[u];delete l.metadata,c.push(l)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};un.DEFAULT_UP=new D(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var se=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Ja={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gn={h:0,s:0,l:0},Ji={h:0,s:0,l:0};function bs(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Rt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ve.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ve.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Ve.workingColorSpace){if(t=Sc(t,1),e=zt(e,0,1),n=zt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=bs(o,r,t+1/3),this.g=bs(o,r,t),this.b=bs(o,r,t-1/3)}return Ve.colorSpaceToWorking(this,i),this}setStyle(t,e=Qt){function n(r){r!==void 0&&parseFloat(r)<1&&ae("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ae("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ae("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qt){let n=Ja[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ae("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=cn(t.r),this.g=cn(t.g),this.b=cn(t.b),this}copyLinearToSRGB(t){return this.r=jn(t.r),this.g=jn(t.g),this.b=jn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qt){return Ve.workingToColorSpace(Me.copy(this),t),Math.round(zt(Me.r*255,0,255))*65536+Math.round(zt(Me.g*255,0,255))*256+Math.round(zt(Me.b*255,0,255))}getHexString(t=Qt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ve.workingColorSpace){Ve.workingToColorSpace(Me.copy(this),e);let n=Me.r,i=Me.g,r=Me.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,u,l=(a+o)/2;if(a===o)c=0,u=0;else{let f=o-a;switch(u=l<=.5?f/(o+a):f/(2-o-a),o){case n:c=(i-r)/f+(i<r?6:0);break;case i:c=(r-n)/f+2;break;case r:c=(n-i)/f+4;break}c/=6}return t.h=c,t.s=u,t.l=l,t}getRGB(t,e=Ve.workingColorSpace){return Ve.workingToColorSpace(Me.copy(this),e),t.r=Me.r,t.g=Me.g,t.b=Me.b,t}getStyle(t=Qt){Ve.workingToColorSpace(Me.copy(this),t);let e=Me.r,n=Me.g,i=Me.b;return t!==Qt?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(gn),this.setHSL(gn.h+t,gn.s+e,gn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(gn),t.getHSL(Ji);let n=ps(gn.h,Ji.h,e),i=ps(gn.s,Ji.s,e),r=ps(gn.l,Ji.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Me=new Rt;Rt.NAMES=Ja;var Ye=new D,sn=new D,vs=new D,on=new D,Wn=new D,Xn=new D,pa=new D,Ms=new D,Ss=new D,Ts=new D,ws=new Ze,As=new Ze,Es=new Ze,yn=class s{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Ye.subVectors(t,e),i.cross(Ye);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Ye.subVectors(i,e),sn.subVectors(n,e),vs.subVectors(t,e);let o=Ye.dot(Ye),a=Ye.dot(sn),c=Ye.dot(vs),u=sn.dot(sn),l=sn.dot(vs),f=o*u-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,h=(u*c-a*l)*d,p=(o*l-a*c)*d;return r.set(1-h-p,p,h)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,on)===null?!1:on.x>=0&&on.y>=0&&on.x+on.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,on)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,on.x),c.addScaledVector(o,on.y),c.addScaledVector(a,on.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return ws.setScalar(0),As.setScalar(0),Es.setScalar(0),ws.fromBufferAttribute(t,e),As.fromBufferAttribute(t,n),Es.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(ws,r.x),o.addScaledVector(As,r.y),o.addScaledVector(Es,r.z),o}static isFrontFacing(t,e,n,i){return Ye.subVectors(n,e),sn.subVectors(t,e),Ye.cross(sn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ye.subVectors(this.c,this.b),sn.subVectors(this.a,this.b),Ye.cross(sn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Wn.subVectors(i,n),Xn.subVectors(r,n),Ms.subVectors(t,n);let c=Wn.dot(Ms),u=Xn.dot(Ms);if(c<=0&&u<=0)return e.copy(n);Ss.subVectors(t,i);let l=Wn.dot(Ss),f=Xn.dot(Ss);if(l>=0&&f<=l)return e.copy(i);let d=c*f-l*u;if(d<=0&&c>=0&&l<=0&&c-l>0)return o=c/(c-l),e.copy(n).addScaledVector(Wn,o);Ts.subVectors(t,r);let h=Wn.dot(Ts),p=Xn.dot(Ts);if(p>=0&&h<=p)return e.copy(r);let g=h*u-c*p;if(g<=0&&u>=0&&p<=0)return a=u/(u-p),e.copy(n).addScaledVector(Xn,a);let _=l*p-h*f;if(_<=0&&f-l>=0&&h-p>=0)return pa.subVectors(r,i),a=(f-l)/(f-l+(h-p)),e.copy(i).addScaledVector(pa,a);let b=1/(_+g+d);return o=g*b,a=d*b,e.copy(n).addScaledVector(Wn,o).addScaledVector(Xn,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Je=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint($e.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint($e.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=$e.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,$e):$e.fromBufferAttribute(r,o),$e.applyMatrix4(t.matrixWorld),this.expandByPoint($e);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ji.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ji.copy(n.boundingBox)),ji.applyMatrix4(t.matrixWorld),this.union(ji)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,$e),$e.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(pi),Qi.subVectors(this.max,pi),qn.subVectors(t.a,pi),Yn.subVectors(t.b,pi),$n.subVectors(t.c,pi),xn.subVectors(Yn,qn),_n.subVectors($n,Yn),An.subVectors(qn,$n);let e=[0,-xn.z,xn.y,0,-_n.z,_n.y,0,-An.z,An.y,xn.z,0,-xn.x,_n.z,0,-_n.x,An.z,0,-An.x,-xn.y,xn.x,0,-_n.y,_n.x,0,-An.y,An.x,0];return!Rs(e,qn,Yn,$n,Qi)||(e=[1,0,0,0,1,0,0,0,1],!Rs(e,qn,Yn,$n,Qi))?!1:(tr.crossVectors(xn,_n),e=[tr.x,tr.y,tr.z],Rs(e,qn,Yn,$n,Qi))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$e).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($e).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(an[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),an[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),an[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),an[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),an[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),an[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),an[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),an[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(an),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},an=[new D,new D,new D,new D,new D,new D,new D,new D],$e=new D,ji=new Je,qn=new D,Yn=new D,$n=new D,xn=new D,_n=new D,An=new D,pi=new D,Qi=new D,tr=new D,En=new D;function Rs(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){En.fromArray(s,r);let a=i.x*Math.abs(En.x)+i.y*Math.abs(En.y)+i.z*Math.abs(En.z),c=t.dot(En),u=e.dot(En),l=n.dot(En);if(Math.max(-Math.max(c,u,l),Math.min(c,u,l))>a)return!1}return!0}var he=new D,er=new _t,Uc=0,_e=class extends bn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Uc++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Za,this.updateRanges=[],this.gpuType=bo,this.version=0,this._normalizationScale=t!==void 0?vo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)er.fromBufferAttribute(this,e),er.applyMatrix3(t),this.setXY(e,er.x,er.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)he.fromBufferAttribute(this,e),he.applyMatrix3(t),this.setXYZ(e,he.x,he.y,he.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)he.fromBufferAttribute(this,e),he.applyMatrix4(t),this.setXYZ(e,he.x,he.y,he.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)he.fromBufferAttribute(this,e),he.applyNormalMatrix(t),this.setXYZ(e,he.x,he.y,he.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)he.fromBufferAttribute(this,e),he.transformDirection(t),this.setXYZ(e,he.x,he.y,he.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Tc(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):wc(t,this.array)}};var Ar=class extends _e{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Er=class extends _e{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var lt=class extends _e{constructor(t,e,n){super(new Float32Array(t),e,n)}},Fc=new Je,mi=new D,Cs=new D,hn=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Fc.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;mi.subVectors(t,this.center);let e=mi.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(mi,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Cs.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(mi.copy(t.center).add(Cs)),this.expandByPoint(mi.copy(t.center).sub(Cs))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Bc=0,Ge=new qt,Ps=new un,Zn=new D,Ne=new Je,gi=new Je,ge=new D,Bt=class s extends bn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bc++}),this.uuid=ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yc(t)?Er:Ar)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Nt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ge.makeRotationFromQuaternion(t),this.applyMatrix4(Ge),this}rotateX(t){return Ge.makeRotationX(t),this.applyMatrix4(Ge),this}rotateY(t){return Ge.makeRotationY(t),this.applyMatrix4(Ge),this}rotateZ(t){return Ge.makeRotationZ(t),this.applyMatrix4(Ge),this}translate(t,e,n){return Ge.makeTranslation(t,e,n),this.applyMatrix4(Ge),this}scale(t,e,n){return Ge.makeScale(t,e,n),this.applyMatrix4(Ge),this}lookAt(t){return Ps.lookAt(t),Ps.updateMatrix(),this.applyMatrix4(Ps.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zn).negate(),this.translate(Zn.x,Zn.y,Zn.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new lt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&ae("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Je);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Ne.setFromBufferAttribute(r),this.morphTargetsRelative?(ge.addVectors(this.boundingBox.min,Ne.min),this.boundingBox.expandByPoint(ge),ge.addVectors(this.boundingBox.max,Ne.max),this.boundingBox.expandByPoint(ge)):(this.boundingBox.expandByPoint(Ne.min),this.boundingBox.expandByPoint(Ne.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ie('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(Ne.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];gi.setFromBufferAttribute(a),this.morphTargetsRelative?(ge.addVectors(Ne.min,gi.min),Ne.expandByPoint(ge),ge.addVectors(Ne.max,gi.max),Ne.expandByPoint(ge)):(Ne.expandByPoint(gi.min),Ne.expandByPoint(gi.max))}Ne.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)ge.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(ge));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let u=0,l=a.count;u<l;u++)ge.fromBufferAttribute(a,u),c&&(Zn.fromBufferAttribute(t,u),ge.add(Zn)),i=Math.max(i,n.distanceToSquared(ge))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ie('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ie("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new _e(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],u=new Uint8Array(n.count);for(let T=0;T<n.count;T++)a[T]=new D,c[T]=new D;let l=new D,f=new D,d=new D,h=new _t,p=new _t,g=new _t,_=new D,b=new D;function m(T,A,E){u[T]=u[A]=u[E]=1,l.fromBufferAttribute(n,T),f.fromBufferAttribute(n,A),d.fromBufferAttribute(n,E),h.fromBufferAttribute(r,T),p.fromBufferAttribute(r,A),g.fromBufferAttribute(r,E),f.sub(l),d.sub(l),p.sub(h),g.sub(h);let R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(_.copy(f).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(R),b.copy(d).multiplyScalar(p.x).addScaledVector(f,-g.x).multiplyScalar(R),a[T].add(_),a[A].add(_),a[E].add(_),c[T].add(b),c[A].add(b),c[E].add(b))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let T=0,A=M.length;T<A;++T){let E=M[T],R=E.start,N=E.count;for(let C=R,I=R+N;C<I;C+=3)m(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let x=new D,y=new D,S=new D,v=new D;function w(T){S.fromBufferAttribute(i,T),v.copy(S);let A=a[T];x.copy(A),x.sub(S.multiplyScalar(S.dot(A))).normalize(),y.crossVectors(v,A);let R=y.dot(c[T])<0?-1:1;o.setXYZW(T,x.x,x.y,x.z,R)}for(let T=0,A=n.count;T<A;++T)u[T]&&w(T);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new _e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);let i=new D,r=new D,o=new D,a=new D,c=new D,u=new D,l=new D,f=new D;if(t)for(let d=0,h=t.count;d<h;d+=3){let p=t.getX(d+0),g=t.getX(d+1),_=t.getX(d+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,_),l.subVectors(o,r),f.subVectors(i,r),l.cross(f),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,g),u.fromBufferAttribute(n,_),a.add(l),c.add(l),u.add(l),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(_,u.x,u.y,u.z)}else for(let d=0,h=e.count;d<h;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),l.subVectors(o,r),f.subVectors(i,r),l.cross(f),n.setXYZ(d+0,l.x,l.y,l.z),n.setXYZ(d+1,l.x,l.y,l.z),n.setXYZ(d+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ge.fromBufferAttribute(t,e),ge.normalize(),t.setXYZ(e,ge.x,ge.y,ge.z)}toNonIndexed(){function t(a,c){let u=a.array,l=a.itemSize,f=a.normalized,d=new u.constructor(c.length*l),h=0,p=0;for(let g=0,_=c.length;g<_;g++){a.isInterleavedBufferAttribute?h=c[g]*a.data.stride+a.offset:h=c[g]*l;for(let b=0;b<l;b++)d[p++]=u[h++]}return new _e(d,l,f)}if(this.index===null)return ae("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],u=t(c,n);e.setAttribute(a,u)}let r=this.morphAttributes;for(let a in r){let c=[],u=r[a];for(let l=0,f=u.length;l<f;l++){let d=u[l],h=t(d,n);c.push(h)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let u=o[a];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let u in c)c[u]!==void 0&&(t[u]=c[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let u=n[c];t.data.attributes[c]=u.toJSON(t.data)}let i={},r=!1;for(let c in this.morphAttributes){let u=this.morphAttributes[c],l=[];for(let f=0,d=u.length;f<d;f++){let h=u[f];l.push(h.toJSON(t.data))}l.length>0&&(i[c]=l,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let u in i){let l=i[u];this.setAttribute(u,l.clone(e))}let r=t.morphAttributes;for(let u in r){let l=[],f=r[u];for(let d=0,h=f.length;d<h;d++)l.push(f[d].clone(e));this.morphAttributes[u]=l}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let u=0,l=o.length;u<l;u++){let f=o[u];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Is=new D,Oc=new D,zc=new Nt,Rr=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Is.subVectors(n,e).cross(Oc.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Is),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||zc.getNormalMatrix(t),i=this.coplanarPoint(Is).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},kc=0,Ai=class extends bn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kc++}),this.uuid=ii(),this.name="",this.type="Material",this.blending=Ua,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ba,this.blendDst=Oa,this.blendEquation=Fa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$a,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_r,this.stencilZFail=_r,this.stencilZPass=_r,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ae(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ae(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Rt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Rr().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new _t().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _t().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ln=new D,Ns=new D,nr=new D,ir=new D,Ei=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ln)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ln.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ln.copy(this.origin).addScaledVector(this.direction,e),ln.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ns.copy(t).add(e).multiplyScalar(.5),nr.copy(e).sub(t).normalize(),ir.copy(this.origin).sub(Ns);let r=t.distanceTo(e)*.5,o=-this.direction.dot(nr),a=ir.dot(this.direction),c=-ir.dot(nr),u=ir.lengthSq(),l=Math.abs(1-o*o),f,d,h,p;if(l>0)if(f=o*c-a,d=o*a-c,p=r*l,f>=0)if(d>=-p)if(d<=p){let g=1/l;f*=g,d*=g,h=f*(f+o*d+2*a)+d*(o*f+d+2*c)+u}else d=r,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*c)+u;else d=-r,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*c)+u;else d<=-p?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),h=-f*f+d*(d+2*c)+u):d<=p?(f=0,d=Math.min(Math.max(-r,-c),r),h=d*(d+2*c)+u):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),h=-f*f+d*(d+2*c)+u);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*c)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Ns).addScaledVector(nr,d),h}intersectSphere(t,e){if(t.radius<0)return null;ln.subVectors(t.center,this.origin);let n=ln.dot(this.direction),i=ln.dot(ln)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c,u=1/this.direction.x,l=1/this.direction.y,f=1/this.direction.z,d=this.origin;return u>=0?(n=(t.min.x-d.x)*u,i=(t.max.x-d.x)*u):(n=(t.max.x-d.x)*u,i=(t.min.x-d.x)*u),l>=0?(r=(t.min.y-d.y)*l,o=(t.max.y-d.y)*l):(r=(t.max.y-d.y)*l,o=(t.min.y-d.y)*l),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),f>=0?(a=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ln)!==null}intersectTriangle(t,e,n,i,r){let o=this.origin,a=this.direction,c=a.x,u=a.y,l=a.z,f=t.x-o.x,d=t.y-o.y,h=t.z-o.z,p=e.x-o.x,g=e.y-o.y,_=e.z-o.z,b=n.x-o.x,m=n.y-o.y,M=n.z-o.z,x=Math.abs(c),y=Math.abs(u),S=Math.abs(l),v,w,T,A,E,R,N,C,I,P,L,B;if(x>=y&&x>=S?(T=c,R=f,I=p,B=b,c>=0?(v=u,w=l,A=d,E=h,N=g,C=_,P=m,L=M):(v=l,w=u,A=h,E=d,N=_,C=g,P=M,L=m)):y>=S?(T=u,R=d,I=g,B=m,u>=0?(v=l,w=c,A=h,E=f,N=_,C=p,P=M,L=b):(v=c,w=l,A=f,E=h,N=p,C=_,P=b,L=M)):(T=l,R=h,I=_,B=M,l>=0?(v=c,w=u,A=f,E=d,N=p,C=g,P=b,L=m):(v=u,w=c,A=d,E=f,N=g,C=p,P=m,L=b)),T===0)return null;let V=v/T,X=w/T,K=1/T,et=A-V*R,U=E-X*R,z=N-V*I,yt=C-X*I,Ct=P-V*B,Wt=L-X*B,Tt=Ct*yt-Wt*z,It=et*Wt-U*Ct,Pt=z*U-yt*et;if(i){if(Tt<0||It<0||Pt<0)return null}else if((Tt<0||It<0||Pt<0)&&(Tt>0||It>0||Pt>0))return null;let Ut=Tt+It+Pt;if(Ut===0)return null;let Ft=K*(Tt*R+It*I+Pt*B);return(Ut>0?Ft<0:Ft>0)?null:this.at(Ft/Ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pn=class extends Ai{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.combine=uo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ma=new qt,Rn=new Ei,rr=new hn,ga=new D,sr=new D,or=new D,ar=new D,Ds=new D,lr=new D,xa=new D,cr=new D,kt=class extends un{constructor(t=new Bt,e=new Pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){lr.set(0,0,0);for(let c=0,u=r.length;c<u;c++){let l=a[c],f=r[c];l!==0&&(Ds.fromBufferAttribute(f,t),o?lr.addScaledVector(Ds,l):lr.addScaledVector(Ds.sub(e),l))}e.add(lr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),rr.copy(n.boundingSphere),rr.applyMatrix4(r),Rn.copy(t.ray).recast(t.near),!(rr.containsPoint(Rn.origin)===!1&&(Rn.intersectSphere(rr,ga)===null||Rn.origin.distanceToSquared(ga)>(t.far-t.near)**2))&&(ma.copy(r).invert(),Rn.copy(t.ray).applyMatrix4(ma),!(n.boundingBox!==null&&Rn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Rn)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,u=r.attributes.uv,l=r.attributes.uv1,f=r.attributes.normal,d=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,g=d.length;p<g;p++){let _=d[p],b=o[_.materialIndex],m=Math.max(_.start,h.start),M=Math.min(a.count,Math.min(_.start+_.count,h.start+h.count));for(let x=m,y=M;x<y;x+=3){let S=a.getX(x),v=a.getX(x+1),w=a.getX(x+2);i=ur(this,b,t,n,u,l,f,S,v,w),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=_.materialIndex,e.push(i))}}else{let p=Math.max(0,h.start),g=Math.min(a.count,h.start+h.count);for(let _=p,b=g;_<b;_+=3){let m=a.getX(_),M=a.getX(_+1),x=a.getX(_+2);i=ur(this,o,t,n,u,l,f,m,M,x),i&&(i.faceIndex=Math.floor(_/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,g=d.length;p<g;p++){let _=d[p],b=o[_.materialIndex],m=Math.max(_.start,h.start),M=Math.min(c.count,Math.min(_.start+_.count,h.start+h.count));for(let x=m,y=M;x<y;x+=3){let S=x,v=x+1,w=x+2;i=ur(this,b,t,n,u,l,f,S,v,w),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=_.materialIndex,e.push(i))}}else{let p=Math.max(0,h.start),g=Math.min(c.count,h.start+h.count);for(let _=p,b=g;_<b;_+=3){let m=_,M=_+1,x=_+2;i=ur(this,o,t,n,u,l,f,m,M,x),i&&(i.faceIndex=Math.floor(_/3),e.push(i))}}}};function Gc(s,t,e,n,i,r,o,a){let c;if(t.side===Yr?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===Oi,a),c===null)return null;cr.copy(a),cr.applyMatrix4(s.matrixWorld);let u=e.ray.origin.distanceTo(cr);return u<e.near||u>e.far?null:{distance:u,point:cr.clone(),object:s}}function ur(s,t,e,n,i,r,o,a,c,u){s.getVertexPosition(a,sr),s.getVertexPosition(c,or),s.getVertexPosition(u,ar);let l=Gc(s,t,e,n,sr,or,ar,xa);if(l){let f=new D;yn.getBarycoord(xa,sr,or,ar,f),i&&(l.uv=yn.getInterpolatedAttribute(i,a,c,u,f,new _t)),r&&(l.uv1=yn.getInterpolatedAttribute(r,a,c,u,f,new _t)),o&&(l.normal=yn.getInterpolatedAttribute(o,a,c,u,f,new D),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let d={a,b:c,c:u,normal:new D,materialIndex:0};yn.getNormal(sr,or,ar,d.normal),l.face=d,l.barycoord=f}return l}var xi=new Ze,_a=new Ze,ya=new Ze,Vc=new Ze,ba=new qt,hr=new D,Ls=new hn,va=new qt,Us=new Ei,Ri=class extends kt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=qs,this.bindMatrix=new qt,this.bindMatrixInverse=new qt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Je),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,hr),this.boundingBox.expandByPoint(hr)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new hn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,hr),this.boundingSphere.expandByPoint(hr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ls.copy(this.boundingSphere),Ls.applyMatrix4(i),t.ray.intersectsSphere(Ls)!==!1&&(va.copy(i).invert(),Us.copy(t.ray).applyMatrix4(va),!(this.boundingBox!==null&&Us.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Us)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ze,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===qs?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ga?this.bindMatrixInverse.copy(this.bindMatrix).invert():ae("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;_a.fromBufferAttribute(i.attributes.skinIndex,t),ya.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(xi.copy(e),e.set(0,0,0,0)):(xi.set(e.x,e.y,e.z,1),e.set(0,0,0)),xi.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=ya.getComponent(r);if(o!==0){let a=_a.getComponent(r);ba.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Vc.copy(xi).applyMatrix4(ba),o)}}return e.isVector4&&(e.w=xi.w),e.applyMatrix4(this.bindMatrixInverse)}};var Cr=class extends Qe{constructor(t=null,e=1,n=1,i,r,o,a,c,u=$s,l=$s,f,d){super(null,o,a,c,u,l,i,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qn=class extends _e{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Kn=new qt,Ma=new qt,fr=[],Sa=new Je,Hc=new qt,_i=new kt,yi=new hn,ti=class extends kt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Qn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Hc)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Je),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Kn),Sa.copy(t.boundingBox).applyMatrix4(Kn),this.boundingBox.union(Sa)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Kn),yi.copy(t.boundingSphere).applyMatrix4(Kn),this.boundingSphere.union(yi)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(_i.geometry=this.geometry,_i.material=this.material,_i.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yi.copy(this.boundingSphere),yi.applyMatrix4(n),t.ray.intersectsSphere(yi)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Kn),Ma.multiplyMatrices(n,Kn),_i.matrixWorld=Ma,_i.raycast(t,fr);for(let o=0,a=fr.length;o<a;o++){let c=fr[o];c.instanceId=r,c.object=this,e.push(c)}fr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Qn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Cr(new Float32Array(i*this.count),i,this.count,qa,bo));let r=this.morphTexture.source.data.data,o=0;for(let u=0;u<n.length;u++)o+=n[u];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}};var De=class extends Qe{constructor(t,e,n,i,r,o,a,c,u){super(t,e,n,i,r,o,a,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var bt=class s extends Bt{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],u=[],l=[],f=[],d=0,h=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(l,3)),this.setAttribute("uv",new lt(f,2));function p(g,_,b,m,M,x,y,S,v,w,T){let A=x/v,E=y/w,R=x/2,N=y/2,C=S/2,I=v+1,P=w+1,L=0,B=0,V=new D;for(let X=0;X<P;X++){let K=X*E-N;for(let et=0;et<I;et++){let U=et*A-R;V[g]=U*m,V[_]=K*M,V[b]=C,u.push(V.x,V.y,V.z),V[g]=0,V[_]=0,V[b]=S>0?1:-1,l.push(V.x,V.y,V.z),f.push(et/v),f.push(1-X/w),L+=1}}for(let X=0;X<w;X++)for(let K=0;K<v;K++){let et=d+K+I*X,U=d+K+I*(X+1),z=d+(K+1)+I*(X+1),yt=d+(K+1)+I*X;c.push(et,U,yt),c.push(U,z,yt),B+=6}a.addGroup(h,B,T),h+=B,d+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var le=class s extends Bt{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let u=this;i=Math.floor(i),r=Math.floor(r);let l=[],f=[],d=[],h=[],p=0,g=[],_=n/2,b=0;m(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(l),this.setAttribute("position",new lt(f,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(h,2));function m(){let x=new D,y=new D,S=0,v=(e-t)/n;for(let w=0;w<=r;w++){let T=[],A=w/r,E=A*(e-t)+t;for(let R=0;R<=i;R++){let N=R/i,C=N*c+a,I=Math.sin(C),P=Math.cos(C);y.x=E*I,y.y=-A*n+_,y.z=E*P,f.push(y.x,y.y,y.z),x.set(I,v,P).normalize(),d.push(x.x,x.y,x.z),h.push(N,1-A),T.push(p++)}g.push(T)}for(let w=0;w<i;w++)for(let T=0;T<r;T++){let A=g[T][w],E=g[T+1][w],R=g[T+1][w+1],N=g[T][w+1];(t>0||T!==0)&&(l.push(A,E,N),S+=3),(e>0||T!==r-1)&&(l.push(E,R,N),S+=3)}u.addGroup(b,S,0),b+=S}function M(x){let y=p,S=new _t,v=new D,w=0,T=x===!0?t:e,A=x===!0?1:-1;for(let R=1;R<=i;R++)f.push(0,_*A,0),d.push(0,A,0),h.push(.5,.5),p++;let E=p;for(let R=0;R<=i;R++){let C=R/i*c+a,I=Math.cos(C),P=Math.sin(C);v.x=T*P,v.y=_*A,v.z=T*I,f.push(v.x,v.y,v.z),d.push(0,A,0),S.x=I*.5+.5,S.y=P*.5*A+.5,h.push(S.x,S.y),p++}for(let R=0;R<i;R++){let N=y+R,C=E+R;x===!0?l.push(C,C+1,N):l.push(C+1,C,N),w+=3}u.addGroup(b,w,x===!0?1:2),b+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Le=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ae("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,u;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),u=n[i]-o,u<0)a=i+1;else if(u>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let l=n[i],d=n[i+1]-l,h=(o-l)/d;return(i+h)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new _t:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,i=[],r=[],o=[],a=new D,c=new qt;for(let h=0;h<=t;h++){let p=h/t;i[h]=this.getTangentAt(p,new D)}r[0]=new D,o[0]=new D;let u=Number.MAX_VALUE,l=Math.abs(i[0].x),f=Math.abs(i[0].y),d=Math.abs(i[0].z);l<=u&&(u=l,n.set(1,0,0)),f<=u&&(u=f,n.set(0,1,0)),d<=u&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let h=1;h<=t;h++){if(r[h]=r[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(i[h-1],i[h]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(zt(i[h-1].dot(i[h]),-1,1));r[h].applyMatrix4(c.makeRotationAxis(a,p))}o[h].crossVectors(i[h],r[h])}if(e===!0){let h=Math.acos(zt(r[0].dot(r[t]),-1,1));h/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(h=-h);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(i[p],h*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ei=class extends Le{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new _t){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let l=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,h=u-this.aY;c=d*l-h*f+this.aX,u=d*f+h*l+this.aY}return n.set(c,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Pr=class extends ei{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Mo(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,u){i(o,a,u*(a-r),u*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,u,l,f){let d=(o-r)/u-(a-r)/(u+l)+(a-o)/l,h=(a-o)/l-(c-o)/(l+f)+(c-a)/f;d*=l,h*=l,i(o,a,d,h)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var Ta=new D,wa=new D,Fs=new Mo,Bs=new Mo,Os=new Mo,Ir=class extends Le{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new D){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let u,l;this.closed||a>0?u=i[(a-1)%r]:(wa.subVectors(i[0],i[1]).add(i[0]),u=wa);let f=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?l=i[(a+2)%r]:(Ta.subVectors(i[r-1],i[r-2]).add(i[r-1]),l=Ta),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,p=Math.pow(u.distanceToSquared(f),h),g=Math.pow(f.distanceToSquared(d),h),_=Math.pow(d.distanceToSquared(l),h);g<1e-4&&(g=1),p<1e-4&&(p=g),_<1e-4&&(_=g),Fs.initNonuniformCatmullRom(u.x,f.x,d.x,l.x,p,g,_),Bs.initNonuniformCatmullRom(u.y,f.y,d.y,l.y,p,g,_),Os.initNonuniformCatmullRom(u.z,f.z,d.z,l.z,p,g,_)}else this.curveType==="catmullrom"&&(Fs.initCatmullRom(u.x,f.x,d.x,l.x,this.tension),Bs.initCatmullRom(u.y,f.y,d.y,l.y,this.tension),Os.initCatmullRom(u.z,f.z,d.z,l.z,this.tension));return n.set(Fs.calc(c),Bs.calc(c),Os.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new D().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Aa(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*s+e}function Wc(s,t){let e=1-s;return e*e*t}function Xc(s,t){return 2*(1-s)*s*t}function qc(s,t){return s*s*t}function Si(s,t,e,n){return Wc(s,t)+Xc(s,e)+qc(s,n)}function Yc(s,t){let e=1-s;return e*e*e*t}function $c(s,t){let e=1-s;return 3*e*e*s*t}function Zc(s,t){return 3*(1-s)*s*s*t}function Kc(s,t){return s*s*s*t}function Ti(s,t,e,n,i){return Yc(s,t)+$c(s,e)+Zc(s,n)+Kc(s,i)}var Ci=class extends Le{constructor(t=new _t,e=new _t,n=new _t,i=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new _t){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ti(t,i.x,r.x,o.x,a.x),Ti(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Nr=class extends Le{constructor(t=new D,e=new D,n=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new D){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ti(t,i.x,r.x,o.x,a.x),Ti(t,i.y,r.y,o.y,a.y),Ti(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Pi=class extends Le{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dr=class extends Le{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ii=class extends Le{constructor(t=new _t,e=new _t,n=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new _t){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Si(t,i.x,r.x,o.x),Si(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lr=class extends Le{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Si(t,i.x,r.x,o.x),Si(t,i.y,r.y,o.y),Si(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ni=class extends Le{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],u=i[o],l=i[o>i.length-2?i.length-1:o+1],f=i[o>i.length-3?i.length-1:o+2];return n.set(Aa(a,c.x,u.x,l.x,f.x),Aa(a,c.y,u.y,l.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new _t().fromArray(i))}return this}},io=Object.freeze({__proto__:null,ArcCurve:Pr,CatmullRomCurve3:Ir,CubicBezierCurve:Ci,CubicBezierCurve3:Nr,EllipseCurve:ei,LineCurve:Pi,LineCurve3:Dr,QuadraticBezierCurve:Ii,QuadraticBezierCurve3:Lr,SplineCurve:Ni}),Ur=class extends Le{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new io[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),u=c===0?0:1-o/c;return a.getPointAt(u,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let u=0;u<c.length;u++){let l=c[u];n&&n.equals(l)||(e.push(l),n=l)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new io[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Di=class extends Ur{constructor(t){super(),this.type="Path",this.currentPoint=new _t,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Pi(this.currentPoint.clone(),new _t(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Ii(this.currentPoint.clone(),new _t(t,e),new _t(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new Ci(this.currentPoint.clone(),new _t(t,e),new _t(n,i),new _t(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ni(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,c){let u=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(t+u,e+l,n,i,r,o,a,c),this}absellipse(t,e,n,i,r,o,a,c){let u=new ei(t,e,n,i,r,o,a,c);if(this.curves.length>0){let f=u.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(u);let l=u.getPoint(1);return this.currentPoint.copy(l),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ue=class extends Di{constructor(t){super(t),this.uuid=ii(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Di().fromJSON(i))}return this}};function Jc(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=ja(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,u;if(n&&(r=nu(s,t,r,e)),s.length>80*e){a=s[0],c=s[1];let l=a,f=c;for(let d=e;d<i;d+=e){let h=s[d],p=s[d+1];h<a&&(a=h),p<c&&(c=p),h>l&&(l=h),p>f&&(f=p)}u=Math.max(l-a,f-c),u=u!==0?32767/u:0}return Li(r,o,e,a,c,u,0),o}function ja(s,t,e,n,i){let r;if(i===du(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=Ea(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Ea(o/n|0,s[o],s[o+1],r);return r&&ni(r,r.next)&&(Fi(r),r=r.next),r}function In(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(ni(e,e.next)||re(e.prev,e,e.next)===0)){if(Fi(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Li(s,t,e,n,i,r,o){if(!s)return;!o&&r&&au(s,n,i,r);let a=s;for(;s.prev!==s.next;){let c=s.prev,u=s.next;if(r?Qc(s,n,i,r):jc(s)){t.push(c.i,s.i,u.i),Fi(s),s=u.next,a=u.next;continue}if(s=u,s===a){o?o===1?(s=tu(In(s),t),Li(s,t,e,n,i,r,2)):o===2&&eu(s,t,e,n,i,r):Li(In(s),t,e,n,i,r,1);break}}}function jc(s){let t=s.prev,e=s,n=s.next;if(re(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,c=e.y,u=n.y,l=Math.min(i,r,o),f=Math.min(a,c,u),d=Math.max(i,r,o),h=Math.max(a,c,u),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=f&&p.y<=h&&Mi(i,a,r,c,o,u,p.x,p.y)&&re(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Qc(s,t,e,n){let i=s.prev,r=s,o=s.next;if(re(i,r,o)>=0)return!1;let a=i.x,c=r.x,u=o.x,l=i.y,f=r.y,d=o.y,h=Math.min(a,c,u),p=Math.min(l,f,d),g=Math.max(a,c,u),_=Math.max(l,f,d),b=ro(h,p,t,e,n),m=ro(g,_,t,e,n),M=s.prevZ,x=s.nextZ;for(;M&&M.z>=b&&x&&x.z<=m;){if(M.x>=h&&M.x<=g&&M.y>=p&&M.y<=_&&M!==i&&M!==o&&Mi(a,l,c,f,u,d,M.x,M.y)&&re(M.prev,M,M.next)>=0||(M=M.prevZ,x.x>=h&&x.x<=g&&x.y>=p&&x.y<=_&&x!==i&&x!==o&&Mi(a,l,c,f,u,d,x.x,x.y)&&re(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;M&&M.z>=b;){if(M.x>=h&&M.x<=g&&M.y>=p&&M.y<=_&&M!==i&&M!==o&&Mi(a,l,c,f,u,d,M.x,M.y)&&re(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;x&&x.z<=m;){if(x.x>=h&&x.x<=g&&x.y>=p&&x.y<=_&&x!==i&&x!==o&&Mi(a,l,c,f,u,d,x.x,x.y)&&re(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function tu(s,t){let e=s;do{let n=e.prev,i=e.next.next;!ni(n,i)&&tl(n,e,e.next,i)&&Ui(n,i)&&Ui(i,n)&&(t.push(n.i,e.i,i.i),Fi(e),Fi(e.next),e=s=i),e=e.next}while(e!==s);return In(e)}function eu(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&uu(o,a)){let c=el(o,a);o=In(o,o.next),c=In(c,c.next),Li(o,t,e,n,i,r,0),Li(c,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function nu(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:s.length,u=ja(s,a,c,n,!1);u===u.next&&(u.steiner=!0),i.push(cu(u))}i.sort(iu);for(let r=0;r<i.length;r++)e=ru(i[r],e);return e}function iu(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function ru(s,t){let e=su(s,t);if(!e)return t;let n=el(e,s);return In(n,n.next),In(e,e.next)}function su(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(ni(s,e))return e;do{if(ni(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let f=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,u=o.y,l=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Qa(i<u?n:r,i,c,u,i<u?r:n,i,e.x,e.y)){let f=Math.abs(i-e.y)/(n-e.x);Ui(e,s)&&(f<l||f===l&&(e.x>o.x||e.x===o.x&&ou(o,e)))&&(o=e,l=f)}e=e.next}while(e!==a);return o}function ou(s,t){return re(s.prev,s,t.prev)<0&&re(t.next,s,s.next)<0}function au(s,t,e,n){let i=s;do i.z===0&&(i.z=ro(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,lu(i)}function lu(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let u=0;u<e&&(a++,o=o.nextZ,!!o);u++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function ro(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function cu(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Qa(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Mi(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&Qa(s,t,e,n,i,r,o,a)}function uu(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!hu(s,t)&&(Ui(s,t)&&Ui(t,s)&&fu(s,t)&&(re(s.prev,s,t.prev)||re(s,t.prev,t))||ni(s,t)&&re(s.prev,s,s.next)>0&&re(t.prev,t,t.next)>0)}function re(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function ni(s,t){return s.x===t.x&&s.y===t.y}function tl(s,t,e,n){let i=pr(re(s,t,e)),r=pr(re(s,t,n)),o=pr(re(e,n,s)),a=pr(re(e,n,t));return!!(i!==r&&o!==a||i===0&&dr(s,e,t)||r===0&&dr(s,n,t)||o===0&&dr(e,s,n)||a===0&&dr(e,t,n))}function dr(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function pr(s){return s>0?1:s<0?-1:0}function hu(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&tl(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Ui(s,t){return re(s.prev,s,s.next)<0?re(s,t,s.next)>=0&&re(s,s.prev,t)>=0:re(s,t,s.prev)<0||re(s,s.next,t)<0}function fu(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function el(s,t){let e=so(s.i,s.x,s.y),n=so(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ea(s,t,e,n){let i=so(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Fi(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function so(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function du(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var oo=class{static triangulate(t,e,n=2){return Jc(t,e,n)}},Cn=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Ra(t),Ca(n,t);let o=t.length;e.forEach(Ra);for(let c=0;c<e.length;c++)i.push(o),o+=e[c].length,Ca(n,e[c]);let a=oo.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Ra(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Ca(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var He=class s extends Bt{constructor(t=new Ue([new _t(.5,.5),new _t(-.5,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,c=t.length;a<c;a++){let u=t[a];o(u)}this.setAttribute("position",new lt(i,3)),this.setAttribute("uv",new lt(r,2)),this.computeVertexNormals();function o(a){let c=[],u=e.curveSegments!==void 0?e.curveSegments:12,l=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,h=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:h-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,_=e.bevelSegments!==void 0?e.bevelSegments:3,b=e.extrudePath,m=e.UVGenerator!==void 0?e.UVGenerator:pu,M,x=!1,y,S,v,w;if(b){M=b.getSpacedPoints(l),x=!0,d=!1;let Z=b.isCatmullRomCurve3?b.closed:!1;y=b.computeFrenetFrames(l,Z),S=new D,v=new D,w=new D}d||(_=0,h=0,p=0,g=0);let T=a.extractPoints(u),A=T.shape,E=T.holes;if(!Cn.isClockWise(A)){A=A.reverse();for(let Z=0,Y=E.length;Z<Y;Z++){let ot=E[Z];Cn.isClockWise(ot)&&(E[Z]=ot.reverse())}}function N(Z){let ot=10000000000000001e-36,ht=Z[0];for(let mt=1;mt<=Z.length;mt++){let Dt=mt%Z.length,it=Z[Dt],$t=it.x-ht.x,G=it.y-ht.y,H=$t*$t+G*G,F=Math.max(Math.abs(it.x),Math.abs(it.y),Math.abs(ht.x),Math.abs(ht.y)),O=ot*F*F;if(H<=O){Z.splice(Dt,1),mt--;continue}ht=it}}N(A),E.forEach(N);let C=E.length,I=A;for(let Z=0;Z<C;Z++){let Y=E[Z];A=A.concat(Y)}function P(Z,Y,ot){return Y||ie("ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(Y,ot)}let L=A.length;function B(Z,Y,ot){let ht,mt,Dt,it=Z.x-Y.x,$t=Z.y-Y.y,G=ot.x-Z.x,H=ot.y-Z.y,F=it*it+$t*$t,O=it*H-$t*G;if(Math.abs(O)>Number.EPSILON){let k=Math.sqrt(F),q=Math.sqrt(G*G+H*H),$=Y.x-$t/k,j=Y.y+it/k,J=ot.x-H/q,W=ot.y+G/q,nt=((J-$)*H-(W-j)*G)/(it*H-$t*G);ht=$+it*nt-Z.x,mt=j+$t*nt-Z.y;let tt=ht*ht+mt*mt;if(tt<=2)return new _t(ht,mt);Dt=Math.sqrt(tt/2)}else{let k=!1;it>Number.EPSILON?G>Number.EPSILON&&(k=!0):it<-Number.EPSILON?G<-Number.EPSILON&&(k=!0):Math.sign($t)===Math.sign(H)&&(k=!0),k?(ht=-$t,mt=it,Dt=Math.sqrt(F)):(ht=it,mt=$t,Dt=Math.sqrt(F/2))}return new _t(ht/Dt,mt/Dt)}let V=[];for(let Z=0,Y=I.length,ot=Y-1,ht=Z+1;Z<Y;Z++,ot++,ht++)ot===Y&&(ot=0),ht===Y&&(ht=0),V[Z]=B(I[Z],I[ot],I[ht]);let X=[],K,et=V.concat();for(let Z=0,Y=C;Z<Y;Z++){let ot=E[Z];K=[];for(let ht=0,mt=ot.length,Dt=mt-1,it=ht+1;ht<mt;ht++,Dt++,it++)Dt===mt&&(Dt=0),it===mt&&(it=0),K[ht]=B(ot[ht],ot[Dt],ot[it]);X.push(K),et=et.concat(K)}let U;if(_===0)U=Cn.triangulateShape(I,E);else{let Z=[],Y=[];for(let ot=0;ot<_;ot++){let ht=ot/_,mt=h*Math.cos(ht*Math.PI/2),Dt=p*Math.sin(ht*Math.PI/2)+g;for(let it=0,$t=I.length;it<$t;it++){let G=P(I[it],V[it],Dt);It(G.x,G.y,-mt),ht===0&&Z.push(G)}for(let it=0,$t=C;it<$t;it++){let G=E[it];K=X[it];let H=[];for(let F=0,O=G.length;F<O;F++){let k=P(G[F],K[F],Dt);It(k.x,k.y,-mt),ht===0&&H.push(k)}ht===0&&Y.push(H)}}U=Cn.triangulateShape(Z,Y)}let z=U.length,yt=p+g;for(let Z=0;Z<L;Z++){let Y=d?P(A[Z],et[Z],yt):A[Z];x?(v.copy(y.normals[0]).multiplyScalar(Y.x),S.copy(y.binormals[0]).multiplyScalar(Y.y),w.copy(M[0]).add(v).add(S),It(w.x,w.y,w.z)):It(Y.x,Y.y,0)}for(let Z=1;Z<=l;Z++)for(let Y=0;Y<L;Y++){let ot=d?P(A[Y],et[Y],yt):A[Y];x?(v.copy(y.normals[Z]).multiplyScalar(ot.x),S.copy(y.binormals[Z]).multiplyScalar(ot.y),w.copy(M[Z]).add(v).add(S),It(w.x,w.y,w.z)):It(ot.x,ot.y,f/l*Z)}for(let Z=_-1;Z>=0;Z--){let Y=Z/_,ot=h*Math.cos(Y*Math.PI/2),ht=p*Math.sin(Y*Math.PI/2)+g;for(let mt=0,Dt=I.length;mt<Dt;mt++){let it=P(I[mt],V[mt],ht);It(it.x,it.y,f+ot)}for(let mt=0,Dt=E.length;mt<Dt;mt++){let it=E[mt];K=X[mt];for(let $t=0,G=it.length;$t<G;$t++){let H=P(it[$t],K[$t],ht);x?It(H.x,H.y+M[l-1].y,M[l-1].x+ot):It(H.x,H.y,f+ot)}}}Ct(),Wt();function Ct(){let Z=i.length/3;if(d){let Y=0,ot=L*Y;for(let ht=0;ht<z;ht++){let mt=U[ht];Pt(mt[2]+ot,mt[1]+ot,mt[0]+ot)}Y=l+_*2,ot=L*Y;for(let ht=0;ht<z;ht++){let mt=U[ht];Pt(mt[0]+ot,mt[1]+ot,mt[2]+ot)}}else{for(let Y=0;Y<z;Y++){let ot=U[Y];Pt(ot[2],ot[1],ot[0])}for(let Y=0;Y<z;Y++){let ot=U[Y];Pt(ot[0]+L*l,ot[1]+L*l,ot[2]+L*l)}}n.addGroup(Z,i.length/3-Z,0)}function Wt(){let Z=i.length/3,Y=0;Tt(I,Y),Y+=I.length;for(let ot=0,ht=E.length;ot<ht;ot++){let mt=E[ot];Tt(mt,Y),Y+=mt.length}n.addGroup(Z,i.length/3-Z,1)}function Tt(Z,Y){let ot=Z.length;for(;--ot>=0;){let ht=ot,mt=ot-1;mt<0&&(mt=Z.length-1);for(let Dt=0,it=l+_*2;Dt<it;Dt++){let $t=L*Dt,G=L*(Dt+1),H=Y+ht+$t,F=Y+mt+$t,O=Y+mt+G,k=Y+ht+G;Ut(H,F,O,k)}}}function It(Z,Y,ot){c.push(Z),c.push(Y),c.push(ot)}function Pt(Z,Y,ot){Ft(Z),Ft(Y),Ft(ot);let ht=i.length/3,mt=m.generateTopUV(n,i,ht-3,ht-2,ht-1);Jt(mt[0]),Jt(mt[1]),Jt(mt[2])}function Ut(Z,Y,ot,ht){Ft(Z),Ft(Y),Ft(ht),Ft(Y),Ft(ot),Ft(ht);let mt=i.length/3,Dt=m.generateSideWallUV(n,i,mt-6,mt-3,mt-2,mt-1);Jt(Dt[0]),Jt(Dt[1]),Jt(Dt[3]),Jt(Dt[1]),Jt(Dt[2]),Jt(Dt[3])}function Ft(Z){i.push(c[Z*3+0]),i.push(c[Z*3+1]),i.push(c[Z*3+2])}function Jt(Z){r.push(Z.x),r.push(Z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return mu(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new io[i.type]().fromJSON(i)),new s(n,t.options)}},pu={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],u=t[i*3],l=t[i*3+1];return[new _t(r,o),new _t(a,c),new _t(u,l)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],u=t[n*3],l=t[n*3+1],f=t[n*3+2],d=t[i*3],h=t[i*3+1],p=t[i*3+2],g=t[r*3],_=t[r*3+1],b=t[r*3+2];return Math.abs(a-l)<Math.abs(o-u)?[new _t(o,1-c),new _t(u,1-f),new _t(d,1-p),new _t(g,1-b)]:[new _t(a,1-c),new _t(l,1-f),new _t(h,1-p),new _t(_,1-b)]}};function mu(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ae=class s extends Bt{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),u=a+1,l=c+1,f=t/a,d=e/c,h=[],p=[],g=[],_=[];for(let b=0;b<l;b++){let m=b*d-o;for(let M=0;M<u;M++){let x=M*f-r;p.push(x,-m,0),g.push(0,0,1),_.push(M/a),_.push(1-b/c)}}for(let b=0;b<c;b++)for(let m=0;m<a;m++){let M=m+u*b,x=m+u*(b+1),y=m+1+u*(b+1),S=m+1+u*b;h.push(M,x,S),h.push(x,y,S)}this.setIndex(h),this.setAttribute("position",new lt(p,3)),this.setAttribute("normal",new lt(g,3)),this.setAttribute("uv",new lt(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};function nl(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Pa(i))i.isRenderTargetTexture?(ae("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Pa(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Ee(s){let t={};for(let e=0;e<s.length;e++){let n=nl(s[e]);for(let i in n)t[i]=n[i]}return t}function Pa(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}var ce=class extends Ai{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ya,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Jn(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function mr(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var vn=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fr=class extends vn{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ks,endingEnd:Ks}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Js:r=t,a=2*e-n;break;case js:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Js:o=t,c=2*n-e;break;case js:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let u=(n-e)*.5,l=this.valueSize;this._weightPrev=u/(e-a),this._weightNext=u/(c-n),this._offsetPrev=r*l,this._offsetNext=o*l}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,u=c-a,l=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,h=this._weightNext,p=(n-e)/(i-e),g=p*p,_=g*p,b=-d*_+2*d*g-d*p,m=(1+d)*_+(-1.5-2*d)*g+(-.5+d)*p+1,M=(-1-h)*_+(1.5+h)*g+.5*p,x=h*_-h*g;for(let y=0;y!==a;++y)r[y]=b*o[l+y]+m*o[u+y]+M*o[c+y]+x*o[f+y];return r}},Br=class extends vn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,u=c-a,l=(n-e)/(i-e),f=1-l;for(let d=0;d!==a;++d)r[d]=o[u+d]*f+o[c+d]*l;return r}},Or=class extends vn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},zr=class extends vn{interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,u=c-a,l=this.inTangents,f=this.outTangents;if(!l||!f){let p=(n-e)/(i-e),g=1-p;for(let _=0;_!==a;++_)r[_]=o[u+_]*g+o[c+_]*p;return r}let d=a*2,h=t-1;for(let p=0;p!==a;++p){let g=o[u+p],_=o[c+p],b=h*d+p*2,m=f[b],M=f[b+1],x=t*d+p*2,y=l[x],S=l[x+1],v=xu(n,e,m,y,i);r[p]=il(v,g,M,S,_)}return r}};function il(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function gu(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function xu(s,t,e,n,i){let r=(s-t)/(i-t);for(let o=0;o<8;o++){let a=il(r,t,e,n,i)-s;if(Math.abs(a)<1e-10)break;let c=gu(r,t,e,n,i);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Fe=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Jn(e,this.TimeBufferType),this.values=Jn(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Jn(t.times,Array),values:Jn(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),mr(t.settings)&&(n.settings={inTangents:Jn(t.settings.inTangents,Array),outTangents:Jn(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Or(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Br(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new zr(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case wi:e=this.InterpolantFactoryMethodDiscrete;break;case vr:e=this.InterpolantFactoryMethodLinear;break;case gr:e=this.InterpolantFactoryMethodSmooth;break;case Zs:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ae("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wi;case this.InterpolantFactoryMethodLinear:return vr;case this.InterpolantFactoryMethodSmooth:return gr;case this.InterpolantFactoryMethodBezier:return Zs}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;mr(this.settings)&&(Ia(this.settings.inTangents,t),Ia(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;mr(this.settings)&&(Na(this.settings.inTangents,t),Na(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ie("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(ie("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){ie("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){ie("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&bc(i))for(let a=0,c=i.length;a!==c;++a){let u=i[a];if(isNaN(u)){ie("KeyframeTrack: Value is not a valid number.",this,a,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===gr,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,u=t[a],l=t[a+1];if(u!==l&&(a!==1||u!==t[0]))if(i)c=!0;else{let f=a*n,d=f-n,h=f+n;for(let p=0;p!==n;++p){let g=e[f+p];if(g!==e[d+p]||g!==e[h+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,d=o*n;for(let h=0;h!==n;++h)e[d+h]=e[f+h]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,u=0;u!==n;++u)e[c+u]=e[a+u];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,mr(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Ia(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Na(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Fe.prototype.ValueTypeName="";Fe.prototype.TimeBufferType=Float32Array;Fe.prototype.ValueBufferType=Float32Array;Fe.prototype.DefaultInterpolation=vr;var Mn=class extends Fe{constructor(t,e,n){super(t,e,n)}};Mn.prototype.ValueTypeName="bool";Mn.prototype.ValueBufferType=Array;Mn.prototype.DefaultInterpolation=wi;Mn.prototype.InterpolantFactoryMethodLinear=void 0;Mn.prototype.InterpolantFactoryMethodSmooth=void 0;var kr=class extends Fe{constructor(t,e,n,i){super(t,e,n,i)}};kr.prototype.ValueTypeName="color";var Gr=class extends Fe{constructor(t,e,n,i){super(t,e,n,i)}};Gr.prototype.ValueTypeName="number";var Vr=class extends vn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),u=t*a;for(let l=u+a;u!==l;u+=4)fe.slerpFlat(r,0,o,u-a,o,u,c);return r}},Bi=class extends Fe{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Vr(this.times,this.values,this.getValueSize(),t)}};Bi.prototype.ValueTypeName="quaternion";Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Sn=class extends Fe{constructor(t,e,n){super(t,e,n)}};Sn.prototype.ValueTypeName="string";Sn.prototype.ValueBufferType=Array;Sn.prototype.DefaultInterpolation=wi;Sn.prototype.InterpolantFactoryMethodLinear=void 0;Sn.prototype.InterpolantFactoryMethodSmooth=void 0;var Hr=class extends Fe{constructor(t,e,n,i){super(t,e,n,i)}};Hr.prototype.ValueTypeName="vector";var Wr=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,c,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(l){a++,r===!1&&i.onStart!==void 0&&i.onStart(l,o,a),r=!0},this.itemEnd=function(l){o++,i.onProgress!==void 0&&i.onProgress(l,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(l){i.onError!==void 0&&i.onError(l)},this.resolveURL=function(l){return l=l.normalize("NFC"),c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,f){return u.push(l,f),this},this.removeHandler=function(l){let f=u.indexOf(l);return f!==-1&&u.splice(f,2),this},this.getHandler=function(l){for(let f=0,d=u.length;f<d;f+=2){let h=u[f],p=u[f+1];if(h.global&&(h.lastIndex=0),h.test(l))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},rl=new Wr,Xr=class{constructor(t){this.manager=t!==void 0?t:rl,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Xr.DEFAULT_MATERIAL_NAME="__DEFAULT";var So="\\[\\]\\.:\\/",_u=new RegExp("["+So+"]","g"),To="[^"+So+"]",yu="[^"+So.replace("\\.","")+"]",bu=/((?:WC+[\/:])*)/.source.replace("WC",To),vu=/(WCOD+)?/.source.replace("WCOD",yu),Mu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",To),Su=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",To),Tu=new RegExp("^"+bu+vu+Mu+Su+"$"),wu=["material","materials","bones","map"],ao=class{constructor(t,e,n){let i=n||ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ee=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_u,"")}static parseTrackName(t){let e=Tu.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);wu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ae("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ie("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ie("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let l=0;l<t.length;l++)if(t[l].name===u){u=l;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ie("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ie("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){ie("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let o=t[i];if(o===void 0){let u=e.nodeName;ie("PropertyBinding: Trying to update property for track: "+u+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ee.Composite=ao;ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ee.prototype.GetterByBindingType=[ee.prototype._getValue_direct,ee.prototype._getValue_array,ee.prototype._getValue_arrayElement,ee.prototype._getValue_toArray];ee.prototype.SetterByBindingTypeAndVersioning=[[ee.prototype._setValue_direct,ee.prototype._setValue_direct_setNeedsUpdate,ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ee.prototype._setValue_array,ee.prototype._setValue_array_setNeedsUpdate,ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ee.prototype._setValue_arrayElement,ee.prototype._setValue_arrayElement_setNeedsUpdate,ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ee.prototype._setValue_fromArray,ee.prototype._setValue_fromArray_setNeedsUpdate,ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ap=new Float32Array(1);var Co=class Co{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};Co.prototype.isMatrix2=!0;var lo=Co;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ae("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");var Du=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lu=`#ifdef USE_ALPHAHASH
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
#endif`,Uu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ou=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zu=`#ifdef USE_AOMAP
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
#endif`,ku=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gu=`#ifdef USE_BATCHING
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
#endif`,Vu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qu=`#ifdef USE_IRIDESCENCE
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
#endif`,Yu=`#ifdef USE_BUMPMAP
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
#endif`,$u=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ku=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ju=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ju=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Qu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,th=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,eh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,nh=`#define PI 3.141592653589793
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
} // validated`,ih=`vec3 transformedNormal = objectNormal;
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
#endif`,rh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,oh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ah=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lh="gl_FragColor = linearToOutputTexel( gl_FragColor );",ch=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,uh=`#ifdef USE_ENVMAP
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
#endif`,hh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,fh=`#ifdef USE_ENVMAP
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
#endif`,dh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ph=`#ifdef USE_ENVMAP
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
#endif`,mh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_h=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yh=`#ifdef USE_GRADIENTMAP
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
}`,bh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sh=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Th=`#ifdef USE_ENVMAP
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
#endif`,wh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ah=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Eh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ch=`PhysicalMaterial material;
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
#endif`,Ph=`uniform sampler2D dfgLUT;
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
}`,Ih=`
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
#endif`,Nh=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dh=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lh=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Uh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Oh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vh=`#if defined( USE_POINTS_UV )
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
#endif`,Hh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qh=`#if defined( USE_MORPHCOLORS )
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
#endif`,Yh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$h=`#ifdef USE_MORPHTARGETS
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
#endif`,Zh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jh=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ef=`#ifdef USE_NORMALMAP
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
#endif`,nf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,of=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,af=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,uf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ff=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,df=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_f=`float getShadowMask() {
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
}`,yf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bf=`#ifdef USE_SKINNING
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
#endif`,vf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mf=`#ifdef USE_SKINNING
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
#endif`,Sf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Af=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ef=`#ifdef USE_TRANSMISSION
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
#endif`,Rf=`#ifdef USE_TRANSMISSION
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
#endif`,Cf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,If=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Df=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lf=`uniform sampler2D t2D;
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
}`,Uf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ff=`uniform float backgroundBlurriness;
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
}`,Bf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Of=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zf=`#include <common>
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
}`,kf=`#if DEPTH_PACKING == 3200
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
}`,Gf=`#define DISTANCE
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
}`,Vf=`#define DISTANCE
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
}`,Hf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xf=`uniform float scale;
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
}`,qf=`uniform vec3 diffuse;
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
}`,Yf=`#include <common>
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
}`,$f=`uniform vec3 diffuse;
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
}`,Zf=`#define LAMBERT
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
}`,Kf=`#define LAMBERT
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
}`,Jf=`#define MATCAP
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
}`,jf=`#define MATCAP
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
}`,Qf=`#define NORMAL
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
}`,td=`#define NORMAL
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
}`,ed=`#define PHONG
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
}`,nd=`#define PHONG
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
}`,id=`#define STANDARD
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
}`,rd=`#define STANDARD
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
}`,sd=`#define TOON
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
}`,od=`#define TOON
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
}`,ad=`uniform float size;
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
}`,ld=`uniform vec3 diffuse;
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
}`,cd=`#include <common>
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
}`,ud=`uniform vec3 color;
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
}`,hd=`uniform float rotation;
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
}`,fd=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:Du,alphahash_pars_fragment:Lu,alphamap_fragment:Uu,alphamap_pars_fragment:Fu,alphatest_fragment:Bu,alphatest_pars_fragment:Ou,aomap_fragment:zu,aomap_pars_fragment:ku,batching_pars_vertex:Gu,batching_vertex:Vu,begin_vertex:Hu,beginnormal_vertex:Wu,bsdfs:Xu,iridescence_fragment:qu,bumpmap_pars_fragment:Yu,clipping_planes_fragment:$u,clipping_planes_pars_fragment:Zu,clipping_planes_pars_vertex:Ku,clipping_planes_vertex:Ju,color_fragment:ju,color_pars_fragment:Qu,color_pars_vertex:th,color_vertex:eh,common:nh,defaultnormal_vertex:ih,displacementmap_pars_vertex:rh,displacementmap_vertex:sh,emissivemap_fragment:oh,emissivemap_pars_fragment:ah,colorspace_fragment:lh,colorspace_pars_fragment:ch,envmap_fragment:uh,envmap_common_pars_fragment:hh,envmap_pars_fragment:fh,envmap_pars_vertex:dh,envmap_physical_pars_fragment:Th,envmap_vertex:ph,fog_vertex:mh,fog_pars_vertex:gh,fog_fragment:xh,fog_pars_fragment:_h,gradientmap_pars_fragment:yh,lightmap_pars_fragment:bh,lights_lambert_fragment:vh,lights_lambert_pars_fragment:Mh,lights_pars_begin:Sh,lights_toon_fragment:wh,lights_toon_pars_fragment:Ah,lights_phong_fragment:Eh,lights_phong_pars_fragment:Rh,lights_physical_fragment:Ch,lights_physical_pars_fragment:Ph,lights_fragment_begin:Ih,lights_fragment_maps:Nh,lights_fragment_end:Dh,lightprobes_pars_fragment:Lh,logdepthbuf_fragment:Uh,logdepthbuf_pars_fragment:Fh,logdepthbuf_pars_vertex:Bh,logdepthbuf_vertex:Oh,map_fragment:zh,map_pars_fragment:kh,map_particle_fragment:Gh,map_particle_pars_fragment:Vh,metalnessmap_fragment:Hh,metalnessmap_pars_fragment:Wh,morphinstance_vertex:Xh,morphcolor_vertex:qh,morphnormal_vertex:Yh,morphtarget_pars_vertex:$h,morphtarget_vertex:Zh,normal_fragment_begin:Kh,normal_fragment_maps:Jh,normal_pars_fragment:jh,normal_pars_vertex:Qh,normal_vertex:tf,normalmap_pars_fragment:ef,clearcoat_normal_fragment_begin:nf,clearcoat_normal_fragment_maps:rf,clearcoat_pars_fragment:sf,iridescence_pars_fragment:of,opaque_fragment:af,packing:lf,premultiplied_alpha_fragment:cf,project_vertex:uf,dithering_fragment:hf,dithering_pars_fragment:ff,roughnessmap_fragment:df,roughnessmap_pars_fragment:pf,shadowmap_pars_fragment:mf,shadowmap_pars_vertex:gf,shadowmap_vertex:xf,shadowmask_pars_fragment:_f,skinbase_vertex:yf,skinning_pars_vertex:bf,skinning_vertex:vf,skinnormal_vertex:Mf,specularmap_fragment:Sf,specularmap_pars_fragment:Tf,tonemapping_fragment:wf,tonemapping_pars_fragment:Af,transmission_fragment:Ef,transmission_pars_fragment:Rf,uv_pars_fragment:Cf,uv_pars_vertex:Pf,uv_vertex:If,worldpos_vertex:Nf,background_vert:Df,background_frag:Lf,backgroundCube_vert:Uf,backgroundCube_frag:Ff,cube_vert:Bf,cube_frag:Of,depth_vert:zf,depth_frag:kf,distance_vert:Gf,distance_frag:Vf,equirect_vert:Hf,equirect_frag:Wf,linedashed_vert:Xf,linedashed_frag:qf,meshbasic_vert:Yf,meshbasic_frag:$f,meshlambert_vert:Zf,meshlambert_frag:Kf,meshmatcap_vert:Jf,meshmatcap_frag:jf,meshnormal_vert:Qf,meshnormal_frag:td,meshphong_vert:ed,meshphong_frag:nd,meshphysical_vert:id,meshphysical_frag:rd,meshtoon_vert:sd,meshtoon_frag:od,points_vert:ad,points_frag:ld,shadow_vert:cd,shadow_frag:ud,sprite_vert:hd,sprite_frag:fd},pt={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Nt}},envmap:{envMap:{value:null},envMapRotation:{value:new Nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Nt},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0},uvTransform:{value:new Nt}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}}},sl={basic:{uniforms:Ee([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:Ee([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Rt(0)},envMapIntensity:{value:1}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:Ee([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:Ee([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:Ee([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new Rt(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:Ee([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:Ee([pt.points,pt.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:Ee([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:Ee([pt.common,pt.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:Ee([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:Ee([pt.sprite,pt.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Nt}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distance:{uniforms:Ee([pt.common,pt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distance_vert,fragmentShader:Gt.distance_frag},shadow:{uniforms:Ee([pt.lights,pt.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};sl.physical={uniforms:Ee([sl.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Nt},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Nt},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Nt},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Nt},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Nt},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Nt}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};var dd=new Nt;dd.set(-1,0,0,0,1,0,0,0,1);var O_={[ho]:"LINEAR_TONE_MAPPING",[fo]:"REINHARD_TONE_MAPPING",[po]:"CINEON_TONE_MAPPING",[mo]:"ACES_FILMIC_TONE_MAPPING",[xo]:"AGX_TONE_MAPPING",[_o]:"NEUTRAL_TONE_MAPPING",[go]:"CUSTOM_TONE_MAPPING"};var z_=new Float32Array(16),k_=new Float32Array(9),G_=new Float32Array(4);var V_={[ho]:"Linear",[fo]:"Reinhard",[po]:"Cineon",[mo]:"ACESFilmic",[xo]:"AgX",[_o]:"Neutral",[go]:"Custom"};var H_={[Da]:"SHADOWMAP_TYPE_PCF",[La]:"SHADOWMAP_TYPE_VSM"};var W_={[Va]:"ENVMAP_MODE_REFRACTION"};var X_={[uo]:"ENVMAP_BLENDING_MULTIPLY",[za]:"ENVMAP_BLENDING_MIX",[ka]:"ENVMAP_BLENDING_ADD"};var pd=new Nt;pd.set(-1,0,0,0,1,0,0,0,1);var q_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);function Tn(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new Bt;c.morphTargetsRelative=a;let u=0;for(let l=0;l<s.length;++l){let f=s[l],d=0,h=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;c.addGroup(u,p,l),u+=p}}if(e){let l=0,f=[];for(let d=0;d<s.length;++d){let h=s[d].index;for(let p=0;p<h.count;++p)f.push(h.getX(p)+l);l+=s[d].attributes.position.count}c.setIndex(f)}for(let l in r){let f=ol(r[l]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;c.setAttribute(l,f)}for(let l in o){let f=o[l][0].length;if(f!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[l]=[];for(let d=0;d<f;++d){let h=[];for(let g=0;g<o[l].length;++g)h.push(o[l][g][d]);let p=ol(h);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;c.morphAttributes[l].push(p)}}}return c}function ol(s){let t,e,n,i=-1,r=0;for(let u=0;u<s.length;++u){let l=s[u];if(t===void 0&&(t=l.array.constructor),t!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=l.itemSize),e!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=l.normalized),n!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=l.gpuType),i!==l.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=l.count*e}let o=new t(r),a=new _e(o,e,n),c=0;for(let u=0;u<s.length;++u){let l=s[u];if(l.isInterleavedBufferAttribute){let f=c/e;for(let d=0,h=l.count;d<h;d++)for(let p=0;p<e;p++){let g=l.getComponent(d,p);a.setComponent(d+f,p,g)}}else o.set(l.array,c);c+=l.count*e}return i!==void 0&&(a.gpuType=i),a}var md="summer";function dl(s){md=s}var wn=new Map,gd=["asphalt_02","ballast","ballast_light","concrete_floor","concrete_floor_worn_001","concrete_moss","corrugated_iron","forest_floor","rusty_metal_04"],xd=["asphalt_02_nor","concrete_floor_nor","corrugated_iron_nor"];async function pl(s,t=!1){for(let e of gd)wn.has(e)||wn.set(e,await s(e));if(t)for(let e of xd)wn.has(e)||wn.set(e,await s(e))}function _d(s){let t=wn.get(s);if(!t)throw Error("surface not loaded: "+s);return t}var al=new Map;function St(s,t={}){let e=JSON.stringify([new Rt(s).getHex(),t]),n=al.get(e);return n||(n=new ce({color:s,roughness:t.rough??.8,metalness:t.metal??0,map:t.map?_d(t.map):null,side:t.side??Oi}),t.map&&wn.has(t.map+"_nor")&&(n.normalMap=wn.get(t.map+"_nor")),t.emissive!==void 0&&(n.emissive=new Rt(t.emissive),n.emissiveIntensity=t.glow??1),t.opacity!==void 0&&t.opacity<1&&(n.transparent=!0,n.opacity=t.opacity,n.depthWrite=!1),t.lamp&&(n.userData.lamp=!0),t.indoor&&(n.userData.indoor=!0),t.organic&&(n.userData.organic=!0),t.finish&&(n.userData.finish=t.finish),al.set(e,n)),n}var Zr='"Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans CJK JP","Noto Sans JP","Yu Gothic",sans-serif';function ne(s,t,e,n={}){let i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d"),s,t);let r=new De(i);r.colorSpace=Qt,n.repeat&&(r.wrapS=r.wrapT=we);let o=new ce({map:r,roughness:n.rough??.7});return n.glow&&(o.emissive=new Rt(16777215),o.emissiveMap=r,o.emissiveIntensity=n.glow),n.lamp&&(o.userData.lamp=!0),n.indoor&&(o.userData.indoor=!0),n.clean&&(o.userData.clean=!0),n.metal&&(o.metalness=n.metal),o}function oe(s,t,e,n){let i=Yt(n.seed??97);for(let r=0;r<(n.stains??0)*18;r++){let o=i()*t,a=i()*e,c=6+i()*t*.18,u=4+i()*e*.12,l=s.createRadialGradient(o,a,0,o,a,Math.max(c,u)),f=.04+i()*.08;l.addColorStop(0,`rgba(40,34,28,${f})`),l.addColorStop(1,"rgba(40,34,28,0)"),s.fillStyle=l,s.beginPath(),s.ellipse(o,a,c,u,i()*3,0,7),s.fill()}for(let r=0;r<(n.streaks??0)*30;r++){let o=i()*t,a=e*(.2+i()*.8),c=1+i()*3,u=s.createLinearGradient(0,0,0,a);u.addColorStop(0,`rgba(30,28,24,${.1+i()*.14})`),u.addColorStop(1,"rgba(30,28,24,0)"),s.fillStyle=u,s.fillRect(o,0,c,a)}s.lineCap="round";for(let r=0;r<(n.cracks??0)*8;r++){let o=i()*t,a=i()*e,c=i()*6.28;s.strokeStyle=`rgba(25,22,20,${.25+i()*.25})`,s.lineWidth=.6+i()*.8,s.beginPath(),s.moveTo(o,a);for(let u=0;u<6+i()*14;u++)c+=(i()-.5)*1.2,o+=Math.cos(c)*(3+i()*6),a+=Math.sin(c)*(3+i()*6),s.lineTo(o,a);s.stroke()}for(let r=0;r<(n.gum??0)*60;r++){let o=i()*t,a=i()*e,c=1+i()*2.2;s.fillStyle=i()<.7?`rgba(40,38,36,${.35+i()*.3})`:`rgba(210,205,195,${.3+i()*.3})`,s.beginPath(),s.ellipse(o,a,c,c*(.7+i()*.3),i()*3,0,7),s.fill()}for(let r=0;r<(n.rust??0)*24;r++){let o=i()*t,a=i()*e,c=1+i()*4;if(s.fillStyle=`rgba(${120+i()*40|0},${60+i()*20|0},${30+i()*15|0},${.25+i()*.35})`,s.beginPath(),s.ellipse(o,a,c,c*.7,i()*3,0,7),s.fill(),i()<.5){let u=s.createLinearGradient(0,a,0,a+12+i()*30);u.addColorStop(0,"rgba(120,60,30,.25)"),u.addColorStop(1,"rgba(120,60,30,0)"),s.fillStyle=u,s.fillRect(o-1,a,2,40)}}if(n.moss){let r=s.createLinearGradient(0,e*.7,0,e);r.addColorStop(0,"rgba(60,80,40,0)"),r.addColorStop(1,`rgba(60,80,40,${.25*n.moss})`),s.fillStyle=r,s.fillRect(0,e*.7,t,e*.3);for(let o=0;o<40*n.moss;o++)s.fillStyle=`rgba(${50+i()*30|0},${80+i()*30|0},${35+i()*15|0},${.2+i()*.3})`,s.beginPath(),s.ellipse(i()*t,e*(.8+i()*.2),2+i()*6,1+i()*3,0,0,7),s.fill()}}function Kr(s="#77736d"){return Po("wa"+s,()=>ne(512,512,(t,e,n)=>{let i=wn.get("asphalt_02")?.image;i?t.drawImage(i,0,0,e,n):(t.fillStyle="#555",t.fillRect(0,0,e,n)),t.globalCompositeOperation="multiply",t.fillStyle=s,t.fillRect(0,0,e,n),t.globalCompositeOperation="source-over";let r=Yt(5);for(let o=0;o<5;o++)t.fillStyle=`rgba(${r()<.5?"25,25,25":"120,112,100"},${.07+r()*.08})`,t.fillRect(r()*e*.8,r()*n*.8,30+r()*140,20+r()*90);oe(t,e,n,{stains:1.6,cracks:2.2,gum:1,moss:.3,seed:31});for(let o=0;o<7;o++){let a=r()*e,c=r()*n,u=20+r()*60,l=t.createRadialGradient(a,c,0,a,c,u);l.addColorStop(0,`rgba(15,14,12,${.25+r()*.25})`),l.addColorStop(1,"rgba(15,14,12,0)"),t.fillStyle=l,t.fillRect(a-u,c-u,2*u,2*u)}{let o=t.createLinearGradient(e*.3,0,e*.7,0);o.addColorStop(0,"rgba(230,225,215,0)"),o.addColorStop(.5,"rgba(230,225,215,.12)"),o.addColorStop(1,"rgba(230,225,215,0)"),t.fillStyle=o,t.fillRect(0,0,e,n)}},{repeat:!0,rough:.85}),!0)}function ml(s="#6d7678"){return Po("ps"+s,()=>ne(128,128,(t,e,n)=>{t.fillStyle=s,t.fillRect(0,0,e,n),gl(t,e,n,600,.06,13),oe(t,e,n,{stains:.8,rust:1.4,streaks:.6,seed:17})},{repeat:!0,rough:.72,metal:.25}))}var ll=new Map;function Po(s,t,e=!1){let n=ll.get(s);return n||(n=t(),e&&(n.userData.cleared=!0),ll.set(s,n)),n}function gl(s,t,e,n,i,r){let o=Yt(r);for(let a=0;a<n;a++)s.fillStyle=o()<.5?`rgba(0,0,0,${i*o()})`:`rgba(255,255,255,${i*o()})`,s.fillRect(o()*t,o()*e,1+o()*2,1+o()*2)}function Io(s,t=8,e={}){return Po("sd"+s+t+e.roof,()=>ne(128,128,(n,i,r)=>{n.fillStyle=s,n.fillRect(0,0,i,r);let o=i/t;for(let c=0;c<i;c+=o){let u=e.roof?n.createLinearGradient(0,c,0,c+o):n.createLinearGradient(c,0,c+o,0);u.addColorStop(0,"rgba(255,255,255,.12)"),u.addColorStop(.5,"rgba(0,0,0,.14)"),u.addColorStop(1,"rgba(255,255,255,.12)"),n.fillStyle=u,e.roof?n.fillRect(0,c,i,o):n.fillRect(c,0,o,r)}let a=Yt(s.length*7+t);for(let c=0;c<10;c++)n.fillStyle=`rgba(${e.roof?110:90},${e.roof?60:70},40,${.03+a()*.05})`,n.fillRect(a()*i,a()*r,2+a()*6,10+a()*40);gl(n,i,r,600,.05,9),n.fillStyle=`rgba(255,250,240,${.05+a()*.05})`,n.fillRect(0,0,i,r);{let c=Math.floor(a()*4)*i/4;n.fillStyle=`rgba(${a()<.5?"40,30,25":"150,140,125"},${.12+a()*.1})`,n.fillRect(c,a()*r*.5,i/4,r*.5)}oe(n,i,r,{rust:1.2,streaks:.6,stains:.7,seed:s.length*5+t})},{repeat:!0,rough:.74,metal:.2}))}var cl=new Map;function de(s="#bdbab3",t=!0){let e=s+t,n=cl.get(e);if(!n){let i=Yt(7);n=ne(256,256,(r,o,a)=>{r.fillStyle=s,r.fillRect(0,0,o,a);for(let c=0;c<5e3;c++){let u=i();r.fillStyle=u<.5?`rgba(0,0,0,${.03+i()*.05})`:`rgba(255,255,255,${.03+i()*.05})`,r.fillRect(i()*o,i()*a,1+i()*2,1+i()*2)}for(let c=0;c<8;c++)r.fillStyle=`rgba(80,70,60,${.03+i()*.04})`,r.beginPath(),r.ellipse(i()*o,i()*a,20+i()*50,10+i()*30,i()*3,0,7),r.fill();t&&(r.fillStyle="rgba(0,0,0,.18)",r.fillRect(0,0,o,2),r.fillRect(0,0,2,a)),oe(r,o,a,{stains:2,cracks:1.2,streaks:1.3,moss:1.2,seed:s.length*13+(t?1:0)});for(let c=0;c<60;c++)r.fillStyle=i()<.5?`rgba(225,220,210,${.25+i()*.3})`:`rgba(40,36,32,${.25+i()*.3})`,r.fillRect(i()*o,i()*a,1+i()*4,1+i()*3)},{repeat:!0,rough:.85}),cl.set(e,n)}return n}function Jr(s,t){let e=s.attributes.position,n=s.attributes.normal,i=new Float32Array(e.count*2);for(let r=0;r<e.count;r++){let o=Math.abs(n.getX(r)),a=Math.abs(n.getY(r)),c=Math.abs(n.getZ(r)),u,l;a>=o&&a>=c?(u=e.getX(r),l=e.getZ(r)):o>=c?(u=e.getZ(r),l=e.getY(r)):(u=e.getX(r),l=e.getY(r)),i[r*2]=u/t,i[r*2+1]=l/t}return s.setAttribute("uv",new _e(i,2)),s}var J_=new D(0,1,0);function Yt(s){return()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296}var jr=[],No=[],xl=!0;function Do(s){xl=s}var $r=null;var ul=s=>$r?$r.ax-s:s,hl=s=>$r?$r.az-s:s;function Qr(s,t,e,n,i){s=ul(s),e=ul(e),t=hl(t),n=hl(n),xl&&jr.push({x0:Math.min(s,e),z0:Math.min(t,n),x1:Math.max(s,e),z1:Math.max(t,n),y0:i,y1:i,axis:-1})}function ri(s,t,e){if(!e.length)return;let n=Tn(e.map(i=>(i.userData.keepUV||(i.deleteAttribute("uv"),i.setAttribute("uv",new lt(new Float32Array(i.attributes.position.count*2),2))),i.index?i.toNonIndexed():i)),!1);n&&s.add(new kt(n,t))}var Nn=(s,t,e,n,i=1,r=1,o=1,a=0,c=0,u=0)=>{let l=new qt().compose(new D(t,e,n),new fe().setFromEuler(new Ke(u,a,c)),new D(i,r,o)),f=s.clone().applyMatrix4(l);return f.userData={...s.userData},f},fl=new Map;function Lo(s,t="leaf"){let e=s+t,n=fl.get(e);if(!n){let i=Yt(t==="needle"?5:9);n=ne(128,128,(r,o,a)=>{r.clearRect(0,0,o,a);let c={r:(s>>16&255)/255,g:(s>>8&255)/255,b:(s&255)/255},u=l=>`rgb(${Math.min(255,c.r*255*l)|0},${Math.min(255,c.g*255*l)|0},${Math.min(255,c.b*255*l)|0})`;if(t==="needle")for(let l=0;l<9;l++){let f=16+i()*96,d=16+i()*96;for(let h=0;h<40;h++){let p=i()*6.283,g=8+i()*16;r.strokeStyle=u(.6+i()*.7),r.lineWidth=1.2+i()*.8,r.beginPath(),r.moveTo(f,d),r.lineTo(f+Math.cos(p)*g,d+Math.sin(p)*g),r.stroke()}}else for(let l=0;l<70;l++){let f=12+i()*104,d=12+i()*104,h=i()*6.283,p=5+i()*7;r.fillStyle=u(.55+i()*.8),r.beginPath(),r.ellipse(f,d,p,p*.5,h,0,7),r.fill()}},{rough:.9}),n.alphaTest=.5,n.side=xe,n.userData.organic=!0,n.map.generateMipmaps=!1,n.map.minFilter=tn,fl.set(e,n)}return n}function _l(s,t,e,n,i,r,o,a){let c=new Ae(1,1);c.userData.keepUV=!0;let u=Math.round(8+r*a*o*7),l=n+o*.45;for(let f=0;f<u;f++){let d=t()*6.283,h=Math.acos(1-t()*1.6),p=.5+.5*Math.sqrt(t()),g=Math.sin(h)*Math.cos(d)*p,_=Math.cos(h)*p,b=Math.sin(h)*Math.sin(d)*p,m=(.35+t()*.35)*Math.min(r,a,1.6),M=_<.3?0:_<.7?1:2,x=e+g*r*.5,y=n+_*o,S=i+b*a*.5;for(let v of[0,1.5708]){let w=Nn(c,x,y,S,m,m,m,t()*6.283+v,(t()-.5)*1.2,(t()-.5)*1.2),T=new D(x-e,(y-l)*1.5,S-i).normalize(),A=w.attributes.normal;for(let E=0;E<A.count;E++)A.setXYZ(E,T.x,T.y,T.z);s[Math.min(3,M+(t()<.25?1:0))].push(w)}}}function Fo(s){let t=new DataView(s),e=t.getUint32(4,!0),n=t.getFloat32(8,!0),i=t.getFloat32(12,!0);return{n:e,spacing:n,half:i,h:new Float32Array(s,16,e*e)}}function yl(s,t,e){let n=(t+s.half)/s.spacing,i=(e+s.half)/s.spacing;if(n<0||i<0||n>s.n-1.001||i>s.n-1.001)return NaN;let r=Math.floor(n),o=Math.floor(i),a=n-r,c=i-o,u=s.n,l=s.h[o*u+r],f=s.h[o*u+r+1],d=s.h[(o+1)*u+r],h=s.h[(o+1)*u+r+1];return(l*(1-a)+f*a)*(1-c)+(d*(1-a)+h*a)*c}var es=class{constructor(t,e){this.near=t;this.far=e;nn(this,"base",0);nn(this,"override",null);nn(this,"hole",null)}raw(t,e){let n=yl(this.near,t,e);return n!==n&&(n=yl(this.far,t,e)),n!==n&&(n=5),n}flatten(t){let e=this.near,n=e.n,i=2,r=new Uint8Array(n*n);for(let o=0;o<n;o++)for(let a=0;a<n;a++)r[o*n+a]=t(-e.half+a*e.spacing,-e.half+o*e.spacing)?1:0;for(let o=0;o<2;o++){let a=e.h.slice();for(let c=i;c<n-i;c++)for(let u=i;u<n-i;u++){if(r[c*n+u])continue;let l=0,f=0;for(let d=-i;d<=i;d++)for(let h=-i;h<=i;h++){let p=(c+d)*n+u+h;if(r[p])continue;let g=3-Math.max(Math.abs(h),Math.abs(d));l+=a[p]*g,f+=g}f&&(e.h[c*n+u]=l/f)}}}height(t,e){let n=this.raw(t,e);return this.override?this.override(t,e,n):n}};function bl(s,t,e,n,i){let r=Math.round(2*t/e)+1,o=new Float32Array(r*r*3),a=new Float32Array(r*r*2);for(let l=0;l<r;l++)for(let f=0;f<r;f++){let d=-t+f*e,h=-t+l*e,p=l*r+f,g=s.height(d,h);n>0&&Math.abs(d)<n&&Math.abs(h)<n&&(g-=i),o[p*3]=d,o[p*3+1]=g,o[p*3+2]=h,a[p*2]=f/(r-1),a[p*2+1]=1-l/(r-1)}let c=[];for(let l=0;l<r-1;l++)for(let f=0;f<r-1;f++){let d=l*r+f,h=d+1,p=d+r,g=p+1;if(s.hole){let _=-t+(f+.5)*e,b=-t+(l+.5)*e,m=e*.5;if(s.hole(_-m,b-m)||s.hole(_+m,b-m)||s.hole(_-m,b+m)||s.hole(_+m,b+m)||s.hole(_,b))continue}c.push(d,p,h,h,p,g)}let u=new Bt;return u.setAttribute("position",new _e(o,3)),u.setAttribute("uv",new _e(a,2)),u.setIndex(c),u.computeVertexNormals(),u}function We(s,t){let e=Math.sin(s*127.1+t*311.7)*43758.5453;return e-Math.floor(e)}function ts(s,t){let e=Math.floor(s),n=Math.floor(t),i=s-e,r=t-n;i=i*i*(3-2*i),r=r*r*(3-2*r);let o=We(e,n),a=We(e+1,n),c=We(e,n+1),u=We(e+1,n+1);return o+(a-o)*i+(c-o)*r+(o-a-c+u)*i*r}var yd=s=>(s/=255,s<=.04045?s/12.92:Math.pow((s+.055)/1.055,2.4)),Uo=s=>(s=Math.max(0,Math.min(1,s)),255*(s<=.0031308?s*12.92:1.055*Math.pow(s,1/2.4)-.055));function Bo(s,t,e){let n=s.width,i=s.height,r=document.createElement("canvas");r.width=n,r.height=i;let o=r.getContext("2d");o.drawImage(s,0,0);let a=o.getImageData(0,0,n,i),c=a.data,u=new Float32Array(256);for(let l=0;l<256;l++)u[l]=yd(l);for(let l=0;l<i;l++)for(let f=0;f<n;f++){let d=(l*n+f)*4,h=u[c[d]],p=u[c[d+1]],g=u[c[d+2]],_=.2126*h+.7152*p+.0722*g;h=(_+(h-_)*.8)*.9+.012,p=(_+(p-_)*.8)*.9+.013,g=(_+(g-_)*.8)*.9+.013;let b=.2126*h+.7152*p+.0722*g;if(b>.1){let m=(.1+(b-.1)*.35)/b;h*=m,p*=m,g*=m}if(t<1e3&&!(p>h*1.1&&p>g*1.06&&p>.02)){let m=-t+(f+.5)*2*t/n,M=-t+(l+.5)*2*t/i,x=We(Math.floor(m/3),Math.floor(M/3)),y=.95+.1*We(f,l),S=(.2+.035*x)*y;h=S*1.02*.8+h*.2,p=S*.8+p*.2,g=S*.94*.8+g*.2}else if(t<1e3&&(()=>{let m=-t+(f+.5)*2*t/n,M=-t+(l+.5)*2*t/i;if(m<-10||m>120||M<-50||M>35)return!1;let x=e.height(m,M);return x>4.5&&x<12})()){let m=-t+(f+.5)*2*t/n,M=-t+(l+.5)*2*t/i,x=.85+.3*We(f,l);if(ts(m*.35,M*.35)>.5)h=.034*x,p=.058*x,g=.022*x;else{let S=Math.floor(e.height(m,M)*2.5)%2?1:.86;h=.13*S*x,p=.118*S*x,g=.098*S*x}}else if(t<1e3){let m=-t+(f+.5)*2*t/n,M=-t+(l+.5)*2*t/i,x=ts(m*.22+11,M*.22+5)*.7+ts(m*.6,M*.6)*.3,y=.8+.4*We(f,l);if(x>.6)h=(.045*.7+h*.3)*y,p=(.085*.7+p*.3)*y,g=(.03*.7+g*.3)*y;else if(x>.57){let S=.26*(.95+.1*We(f,l));h=S*1.01,p=S,g=S*.96}else{let S=We(Math.floor(m/3),Math.floor(M/3)),v=.95+.1*We(f,l),w=(.2+.035*S)*v;h=w*1.02*.85+h*.15,p=w*.85+p*.15,g=w*.94*.85+g*.15}}c[d]=Uo(h),c[d+1]=Uo(p),c[d+2]=Uo(g),c[d+3]=255}return o.putImageData(a,0,0),r}function vl(s,t){let e=new De(s);e.colorSpace=Qt,e.anisotropy=8,e.name=t;let n=new ce({map:e,roughness:.95,metalness:0});return n.userData.canopy=t==="photo_far",n.onBeforeCompile=i=>{i.uniforms.canSun={value:new _t(-.709,.497)},i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
      }`)},n.customProgramCacheKey=()=>"canopy",n}function Ml(s,t,e,n=1){let i=new se,r=new kt(bl(s,5e3,25*n,630,4),vl(e,"photo_far"));r.receiveShadow=!0,i.add(r);let o=new kt(bl(s,640,2.5*n,0,0),vl(t,"photo_near"));return o.receiveShadow=!0,i.add(o),i}var Be=class s{constructor(t){nn(this,"pts");nn(this,"cum");nn(this,"len");let e=[];for(let n of t)(!e.length||Math.hypot(n[0]-e[e.length-1][0],n[1]-e[e.length-1][1])>.05)&&e.push([n[0],n[1]]);this.pts=e,this.cum=[0];for(let n=1;n<e.length;n++)this.cum.push(this.cum[n-1]+Math.hypot(e[n][0]-e[n-1][0],e[n][1]-e[n-1][1]));this.len=this.cum[this.cum.length-1]}at(t){let e=this.cum,n=this.pts,i=1;if(t<=0)i=1;else if(t>=this.len)i=n.length-1;else{let f=1,d=e.length-1;for(;f<d;){let h=f+d>>1;e[h]<t?f=h+1:d=h}i=f}let r=n[i-1],o=n[i],a=e[i]-e[i-1]||1e-6,c=(t-e[i-1])/a,u=(o[0]-r[0])/a,l=(o[1]-r[1])/a;return{x:r[0]+(o[0]-r[0])*c,z:r[1]+(o[1]-r[1])*c,dx:u,dz:l}}dir(t,e=3){let n=this.at(t-e),i=this.at(t+e),r=Math.hypot(i.x-n.x,i.z-n.z)||1;return{dx:(i.x-n.x)/r,dz:(i.z-n.z)/r}}smooth(t=2,e=3){let n=[],i=Math.max(2,Math.ceil(this.len/t));for(let r=0;r<=i;r++){let o=this.at(this.len*r/i);n.push([o.x,o.z])}for(let r=0;r<e;r++){let o=[n[0]];for(let a=1;a<n.length-1;a++)o.push([(n[a-1][0]+2*n[a][0]+n[a+1][0])/4,(n[a-1][1]+2*n[a][1]+n[a+1][1])/4]);o.push(n[n.length-1]),n=o}return new s(n)}offset(t,e=1){let n=[],i=Math.max(2,Math.ceil(this.len/e));for(let r=0;r<=i;r++){let o=this.len*r/i,a=this.at(o),c=this.dir(o,Math.min(2,e*2)),u=typeof t=="number"?t:t(o);n.push([a.x+c.dz*u,a.z-c.dx*u])}return new s(n)}slice(t,e,n=1){let i=[],r=Math.max(1,Math.ceil(Math.abs(e-t)/n));for(let o=0;o<=r;o++){let a=this.at(t+(e-t)*o/r);i.push([a.x,a.z])}return new s(i)}reversed(){return new s([...this.pts].reverse())}project(t,e){let n=1e18,i=0,r=0;for(let o=1;o<this.pts.length;o++){let a=this.pts[o-1],c=this.pts[o],u=c[0]-a[0],l=c[1]-a[1],f=u*u+l*l||1e-9,d=((t-a[0])*u+(e-a[1])*l)/f;d=Math.max(0,Math.min(1,d));let h=a[0]+u*d,p=a[1]+l*d,g=(t-h)**2+(e-p)**2;if(g<n){n=g,i=this.cum[o-1]+Math.sqrt(f)*d;let _=Math.sqrt(f);r=((t-a[0])*l-(e-a[1])*u)/_*-1}}return{s:i,lat:-r,dist:Math.sqrt(n)}}};function Ot(s,t,e,n={}){let i=n.step??2,r=n.tile??2,o=n.s0??0,a=n.s1??s.len,c=Math.max(1,Math.ceil((a-o)/i)),u=t.length,l=n.closed?[...t,t[0]]:t,f=l.length,d=[0];for(let b=1;b<f;b++)d.push(d[b-1]+Math.hypot(l[b][0]-l[b-1][0],l[b][1]-l[b-1][1]));let h=[],p=[],g=[];for(let b=0;b<=c;b++){let m=o+(a-o)*b/c,M=s.at(m),x=s.dir(m,Math.min(3,i)),y=e(m),S=n.lateral?n.lateral(m):0;for(let v=0;v<f;v++){let w=l[v][0]+S;h.push(M.x+x.dz*w,y+l[v][1],M.z-x.dx*w),p.push(m/r,d[v]/r)}}for(let b=0;b<c;b++)for(let m=0;m<f-1;m++){let M=b*f+m,x=M+1,y=M+f,S=y+1;g.push(M,x,y,x,S,y)}let _=new Bt;return _.setAttribute("position",new lt(h,3)),_.setAttribute("uv",new lt(p,2)),_.setIndex(g),_.computeVertexNormals(),_}function Oe(s,t,e=0,n=s.len,i){let r=[];for(let o=e;o<=n;o+=t){let a=o+(i?i():0),c=s.at(a),u=s.dir(a,1.5);r.push({s:a,x:c.x,z:c.z,dx:u.dx,dz:u.dz})}return r}function si(s,t){let e=[];for(let n of t){let i=n.startsWith("-"),r=s.rails.find(a=>a.id===Number(i?n.slice(1):n));if(!r)throw Error("no way "+n);let o=i?[...r.g].reverse():r.g;for(let a of o)(!e.length||Math.hypot(a[0]-e[e.length-1][0],a[1]-e[e.length-1][1])>.3)&&e.push(a)}return new Be(e)}function Sl(s){let t=si(s,["1414342138","645982034","1565065314","638655475","638655473","137964516","171225090","143819527"]).smooth(2,4),e=si(s,["-211148725","-1565099677","-645982052","-638655476","-638655472","-28728110","-171225087","-171225089"]).smooth(2,4),n=si(s,["746751547","1433501319","249149387","496678289","137958727","1410539132","1410539131"]).smooth(2,4),i=si(s,["-171216007","-1433501320","-1565444286","-645982045","-496678290","-181579928","-1410539134","-1410539133"]).smooth(2,4),r=si(s,["-665043832","-495005748","-171491644","-495005745","171491638"]).smooth(2,4),o=si(s,["184693566","171491642","495005747","171491643","495005746","171491641"]).smooth(2,4),a=s.water.filter(b=>b.role==="outer"),c=b=>{let m=[];for(let M of a){let x=M.g.filter(y=>y[0]>-400&&y[0]<1200&&Math.abs(y[1])<600);x.length>m.length&&b(x)&&(m=x)}return m},u=a.map(b=>b.g.filter(m=>m[0]>-400&&m[0]<1e3&&Math.abs(m[1])<600)).filter(b=>b.length>10),l=b=>{let m=b[0];for(let M of b)Math.abs(M[0])<Math.abs(m[0])&&(m=M);return m[1]};u.sort((b,m)=>l(b)-l(m));let f=b=>b[0][0]<b[b.length-1][0]?b:[...b].reverse(),d=new Be(f(u[0])).smooth(2,2),h=new Be(f(u[u.length-1])).smooth(2,2),p=s.platforms.filter(b=>!b.tunnel&&(b.ref==="1;2"||b.ref==="3;4")).map(b=>b.g),g=s.roads.find(b=>b.id===254325088),_=new Be(g?[...g.g].sort((b,m)=>b[0]-m[0]):[[-60,-50],[120,4]]).smooth(2,3);return{chuoN:t,chuoS:e,sobuA:n,sobuB:i,maruA:r,maruB:o,riverN:d,riverS:h,platforms:p,sotobori:_}}var fn="spring";function Tl(s){fn=s}var te=1.2,Oo=11.1,pe=Oo+1.1,ue=18.9,Kt={x0:-11.5,x1:10.6,z0:-46,z1:50},wl={x:10.55,z:-8,y:ue+1.55,yaw:.53,pitch:-.065,fov:50};function ns(s,t){let e=(Math.imul(s,1597334677)^Math.imul(t,3812015801))>>>0;return e^=e>>>16,e=Math.imul(e,2246822519)>>>0,e^=e>>>13,(e&65535)/65535}function ai(s,t){let e=Math.floor(s),n=Math.floor(t),i=s-e,r=t-n;i=i*i*(3-2*i),r=r*r*(3-2*r);let o=ns(e,n),a=ns(e+1,n),c=ns(e,n+1),u=ns(e+1,n+1);return o+(a-o)*i+(c-o)*r+(o-a-c+u)*i*r}var dn=(s,t)=>ai(s,t)*.55+ai(s*2.1+7,t*2.1+3)*.3+ai(s*4.3+1,t*4.3+11)*.15,ye=s=>Oo-6e-4*Math.max(0,s-60),li=s=>{let t=ye(Math.min(s,60));if(s<60)return t;if(s<190){let e=(s-60)/130;return t+4.4*e*e*(3-2*e)}return t+4.4+Math.min(3.5,(s-190)*.0075)},At=6.3,ci=28,me=6.2,ui=86;var ke=4.1,ze=2.1,Un=-1.3,Al=new WeakMap;function rs(s){let t=Al.get(s);if(t)return t;let e=s.riverS,n=Math.ceil(e.len/2)+1,i=new Float32Array(n);for(let o=0;o<n;o++){let a=e.at(o*2),c=s.chuoN.project(a.x,a.z).dist,u=Math.min(5.5,Math.max(1.6,c-3.4)),l=a.x<62?Math.min(1,(62-a.x)/14):a.x>112?Math.min(1,(a.x-112)/14):0;i[o]=a.x<-60||a.x>210?1.6:1.6+(u-1.6)*l*l*(3-2*l)}let r=i.map((o,a)=>{let c=0,u=0;for(let l=-3;l<=3;l++){let f=a+l;f>=0&&f<n&&(c+=i[f],u++)}return c/u});return t=o=>{let a=Math.max(0,Math.min(n-1.001,o/2)),c=Math.floor(a);return r[c]+(r[c+1]-r[c])*(a-c)},Al.set(s,t),t}function ss(s){let t=s.riverS,e=(o,a)=>{let c=p=>{let g=o.at(p);return t.project(g.x+g.dz*a,g.z-g.dx*a).lat-Un},u=0,l=o.len;for(let p=0;p<50;p++){let g=(u+l)/2;o.at(g).x<70?u=g:l=g}let f=u;for(;f<o.len&&c(f)>0;)f+=.5;let d=f-.5,h=f;for(let p=0;p<30;p++){let g=(d+h)/2;c(g)>0?d=g:h=g}return(d+h)/2},n=(o,a)=>{let c=e(o,a),u=o.at(c);return t.project(u.x+u.dz*a,u.z-u.dx*a).s},i=[n(s.maruA,-ze),n(s.maruB,ze)],r=[n(s.maruA,ze),n(s.maruB,-ze)];return{h0:Math.min(...i),h1:Math.max(...i),p0:Math.min(...r),p1:Math.max(...r),cross:e}}function bd(s){let t=ss(s),e=s.maruA,n=s.maruB,i=s.riverS;return r=>{if(r.x<-40||r.x>140)return!1;let o=r.y-At,a=i.project(r.x,r.z);if(a.s>t.h0-2.8&&a.s<t.h1+2.8&&a.lat>-8&&a.lat<4&&o>-2&&o<ke+.85+1.6)return!0;if(o>-1&&o<3.7+.5+.6){for(let c of[e,n])if(c.project(r.x,r.z).dist<1.4+.3+.5)return!0}return!1}}function Cl(s,t){let e=(r,o,a)=>{let c=Math.ceil(r.len/2)+1,u=new Float32Array(c);for(let f=0;f<c;f++){let d=f*2,h=r.at(d),p=r.dir(d),g=0;for(let _ of[7,9,11])g+=t.raw(h.x+p.dz*_*o,h.z-p.dx*_*o);u[f]=a(h.x,Math.max(te+2.2,Math.min(16,g/3)),h.z)}let l=new Float32Array(c);for(let f=0;f<c;f++){let d=0,h=0;for(let p=-4;p<=4;p++){let g=f+p;g>=0&&g<c&&(d+=u[g],h++)}l[f]=d/h}return f=>{let d=Math.max(0,Math.min(c-1.001,f/2)),h=Math.floor(d);return l[h]+(l[h+1]-l[h])*(d-h)}},n=e(s.riverN,1,(r,o)=>r<74&&r>10?4.6:o),i=e(s.riverS,-1,(r,o)=>r<205?ye(r)-.6:r<285?Math.max(o,9.6):o);return{north:n,south:i}}var Go=90,Vo=300,zo=1.3,Ln=1.75;function Pl(s){let t=rs(s);return(e,n)=>{if(e<-120||e>700)return!1;let i=s.riverN.project(e,n),r=s.riverS.project(e,n),o=e>Go-2&&e<Vo+2?Ln+1.6:1.2;return i.lat<o&&i.dist<120&&r.dist<120?r.lat>-Math.max(1.2,t(r.s)-.2):!1}}function El(s,t,e){return ne(512,512,(n,i,r)=>{let o=Yt(t);n.fillStyle=s,n.fillRect(0,0,i,r);for(let a=0;a<9e3;a++){let c=o();n.fillStyle=c<.5?`rgba(0,0,0,${.04+o()*.06})`:`rgba(255,255,255,${.03+o()*.05})`,n.fillRect(o()*i,o()*r,1+o()*2.5,1+o()*2.5)}if(e){let a=r/8,c=i/5;for(let u=0;u<8;u++)for(let l=-1;l<6;l++){let f=u%2*c/2,d=o();n.fillStyle=`rgba(${d<.5?"30,28,25":"235,230,220"},${.05+o()*.08})`,n.fillRect(l*c+f+2,u*a+2,c-4,a-4),n.fillStyle="rgba(20,18,16,.45)",n.fillRect(l*c+f,u*a,c,2.5),n.fillRect(l*c+f,u*a,2.5,a)}}else{for(let a=0;a<r;a+=r/8)n.fillStyle="rgba(25,22,20,.25)",n.fillRect(0,a,i,2);for(let a=0;a<40;a++)n.fillStyle="rgba(30,28,26,.5)",n.beginPath(),n.arc(o()*i,Math.floor(o()*8)*r/8+r/16,2.5,0,7),n.fill()}oe(n,i,r,{stains:3,streaks:3.5,cracks:1.5,moss:1.5,rust:.6,seed:t+5});for(let a=0;a<70;a++){let c=o()*i,u=r*(.2+o()*.9),l=n.createLinearGradient(0,0,0,u);l.addColorStop(0,`rgba(18,18,16,${.18+o()*.25})`),l.addColorStop(1,"rgba(18,18,16,0)"),n.fillStyle=l,n.fillRect(c,0,2+o()*7,u)}},{repeat:!0,rough:.92})}var vd=null;function Md(s){return ne(512,512,(t,e,n)=>{let i=Yt(s),r=64;t.fillStyle="#1d1c1a",t.fillRect(0,0,e,n);for(let o=0;o<n/r*2;o++)for(let a=0;a<e/r;a++){let c=a*r+o%2*r/2+(i()-.5)*9,u=o*r/2+(i()-.5)*9,l=r/2-2-i()*6,f=i(),d=(i()-.5)*.5,h=.1+i()*.2,p=58+f*30,g=(i()-.5)*6;for(let[_,b]of[[0,0],[e,0],[-e,0],[0,n],[0,-n]]){let m=c+_,M=u+b;if(m<-r||m>e+r||M<-r||M>n+r)continue;t.save(),t.translate(m,M),t.rotate(d*.4),t.beginPath(),t.moveTo(0,-l),t.quadraticCurveTo(l*h,-l*h,l*(1+d*.3),0),t.quadraticCurveTo(l*h,l*h,0,l),t.quadraticCurveTo(-l*h,l*h,-l*(1-d*.3),0),t.quadraticCurveTo(-l*h,-l*h,0,-l),t.closePath(),t.restore();let x=t.createLinearGradient(m,M-l,m,M+l);x.addColorStop(0,`rgb(${p+26+g|0},${p+25|0},${p+22-g|0})`),x.addColorStop(.45,`rgb(${p+g|0},${p-1|0},${p-4-g|0})`),x.addColorStop(1,`rgb(${p*.62+g|0},${p*.6|0},${p*.58|0})`),t.fillStyle=x,t.fill();for(let y=0;y<14;y++)t.fillStyle=`rgba(${i()<.5?"0,0,0":"220,216,205"},${.05+i()*.08})`,t.fillRect(m+(i()-.5)*l,M+(i()-.5)*l,1.5+i()*3,1.5+i()*3)}}oe(t,e,n,{stains:2,streaks:2.5,moss:.8,seed:s+5});for(let o=0;o<50;o++){let a=i()*e,c=n*(.2+i()*.8),u=t.createLinearGradient(0,0,0,c);u.addColorStop(0,`rgba(14,14,12,${.15+i()*.2})`),u.addColorStop(1,"rgba(14,14,12,0)"),t.fillStyle=u,t.fillRect(a,0,2+i()*6,c)}},{repeat:!0,rough:.93})}function Il(){return vd??(vd=Md(12))}var Rl=new Map;function Sd(s,t=3){let e=s+":"+t,n=Rl.get(e);if(n)return n;let i={r:(s>>16&255)/255,g:(s>>8&255)/255,b:(s&255)/255};return n=ne(256,256,(r,o,a)=>{let c=Yt(t);r.clearRect(0,0,o,a);let u=(l,f=0)=>`rgb(${Math.min(255,i.r*255*l+f*10)|0},${Math.min(255,i.g*255*l+f*6)|0},${Math.min(255,i.b*255*l)|0})`;r.strokeStyle="rgba(70,60,40,.9)",r.lineWidth=1.4;for(let l=0;l<10;l++){r.beginPath();let f=c()*o,d=c()*a;r.moveTo(f,d);for(let h=0;h<5;h++)f+=(c()-.5)*60,d+=(c()-.5)*60,r.lineTo(f,d);r.stroke()}for(let l=0;l<46;l++){let f=22+c()*(o-44),d=22+c()*(a-44),h=10+c()*15,p=c()*6.283,g=.55+c()*.75,_=c()<.15?1:0;r.save(),r.translate(f,d),r.rotate(p),r.scale(1,.55+c()*.45),r.fillStyle=u(g,_),r.beginPath(),r.moveTo(0,h*.9),r.bezierCurveTo(-h*1.1,h*.3,-h*1,-h*.6,-h*.35,-h*.55),r.bezierCurveTo(-h*.2,-h*1.05,h*.2,-h*1.05,h*.35,-h*.55),r.bezierCurveTo(h*1,-h*.6,h*1.1,h*.3,0,h*.9),r.fill(),r.strokeStyle=`rgba(255,255,220,${.12+c()*.12})`,r.lineWidth=1,r.beginPath(),r.moveTo(0,h*.8),r.lineTo(0,-h*.6),r.stroke(),r.restore()}},{rough:.8}),n.alphaTest=.5,n.side=xe,n.userData.organic=!0,n.userData.gain=fn==="spring"?2.25:2.4,n.map.generateMipmaps=!1,n.map.minFilter=tn,Rl.set(e,n),n}var ko=new Ae(1,1);function oi(s,t,e,n,i){let r=Yt(i.seed),o=i.avoid??(()=>!1),a=i.density??2.6,c=i.scale??1,u=new qt,l=new fe,f=new Ke,d=new D,h=new D;for(let p=e;p<n;p+=.45){let g=t(p,0),_=g.h,b=Math.max(1,Math.round(_*a/2.2));for(let m=0;m<b;m++){let M=Math.min(1.08,(m+r())/b*1.08),x=M*_,y=dn(p*.07+i.seed,x*.12)*.75+dn(p*.3,x*.3)*.25,S=dn(p*.022+i.seed*1.3,x*.05+2),v=dn(p*.05+7+i.seed,x*.09+5),w=dn(p*.06+11,x*.11+i.seed),T=i.cover-(M<.15?(.15-M)*2.5:0)-(S>.55?(S-.55)*2.4:0);if(y>T)continue;let A=.12+1*Math.pow(Math.max(0,(T-y)/Math.max(.05,T)),.7)*(.6+.8*dn(p*.15+3,x*.2+9)),E=t(p+(r()-.5)*.4,M),R=A>.55?3:A>.3?2:1;for(let N=0;N<R;N++){let C=A*(N+.4+r()*.6)/R,I=(.55+r()*.65)*c*(N===R-1?1.15:.9);d.copy(E.p).addScaledVector(E.n,C),d.y+=(r()-.5)*.3;let P=Math.atan2(E.n.x,E.n.z)+(r()-.5)*1.4;f.set(-(.2+r()*.9),P,(r()-.5)*3,"YXZ"),l.setFromEuler(f),h.set(I,I,I),u.compose(d,l,h);let L=ko.clone().applyMatrix4(u),B=new D().copy(E.n).multiplyScalar(.8).add(new D(r()-.5,.55+r()*.3,r()-.5).multiplyScalar(.6)).normalize(),V=L.attributes.normal;for(let K=0;K<V.count;K++)V.setXYZ(K,B.x,B.y,B.z);L.userData.keepUV=!0;let X=N<R-1?0:r()<.12?3:M>.6||r()<.45?2:1;N===R-1&&(v<.36||M<.35&&r()<.6-M?X=r()<.6?4:0:w>.64&&r()<.55&&(X=5)),o(d)||s[X].push(L)}if(i.curtains&&m===b-1&&dn(p*.045+i.seed*3,1.7)>1-i.curtains){let N=Math.min(_*.7,2.5+dn(p*.13,4.1)*6);for(let C=0;C<N;C+=.32){let I=t(p+(r()-.5)*.8,1-C/_),P=.25+.75*Math.sin(Math.PI*Math.min(1,C/N))*(.6+.6*dn(p*.3,C*.2));for(let L=0;L<3;L++){d.copy(I.p).addScaledVector(I.n,P*(.5+r()*.7)),d.y+=(r()-.5)*.25,f.set(-(.1+r()*.6),Math.atan2(I.n.x,I.n.z)+(r()-.5)*1.6,(r()-.5)*3,"YXZ"),l.setFromEuler(f),h.setScalar((.6+r()*.5)*c),u.compose(d,l,h);let B=ko.clone().applyMatrix4(u);B.userData.keepUV=!0;let V=fn==="spring",X=new D(I.n.x,V?.22+r()*.3:.5+r()*.4,I.n.z).normalize(),K=B.attributes.normal;for(let et=0;et<K.count;et++)K.setXYZ(et,X.x,X.y,X.z);o(d)||s[V?r()<.08?3:r()<.55?2:r()<.85?1:0:r()<.25?3:r()<.8?2:1].push(B)}}}if(i.drape&&M>.92&&r()<i.drape)for(let N=0;N<3;N++){let C=t(p+(r()-.5)*.6,1-N*.07-r()*.05);d.copy(C.p).addScaledVector(C.n,.25+r()*.2),f.set(-.1,Math.atan2(C.n.x,C.n.z)+(r()-.5),(r()-.5)*2,"YXZ"),l.setFromEuler(f),h.setScalar(.6+r()*.4),u.compose(d,l,h);let I=ko.clone().applyMatrix4(u);I.userData.keepUV=!0;let P=I.attributes.normal;for(let L=0;L<P.count;L++)P.setXYZ(L,C.n.x,.3,C.n.z);o(d)||s[1].push(I)}}}}function Xe(s,t,e,n=1500){for(let i=0;i<e.length;i+=n){let r=Tn(e.slice(i,i+n).map(o=>o.index?o.toNonIndexed():o),!1);if(r){let o=new kt(r,t);o.castShadow=!0,o.receiveShadow=!0,s.add(o)}}}function Dn(s,t,e,n,i,r,o,a,c){let u=typeof r=="number"?()=>r:r,l=[],f=[],d=[],h=7,p=Math.ceil((i-n)/1.5);for(let S=0;S<=p;S++){let v=n+(i-n)*S/p,w=s.at(v),T=s.dir(v,2),A=T.dz*t,E=-T.dx*t,R=e(v),N=u(v);for(let C=0;C<=h;C++){let I=c?Math.max(te-1.5,c[0]):te-1.5,P=c?Math.min(R,c[1]):R,L=I+(P-I)*C/h,B=(L-(te-1.5))/(R-(te-1.5)),V=N*Math.pow(Math.max(0,B),1.3);l.push(w.x+A*V,L,w.z+E*V),f.push(v/4,L/4)}}let g=h+1;for(let S=0;S<p;S++)for(let v=0;v<h;v++){let w=S*g+v,T=w+1,A=w+g,E=A+1;t>0?d.push(w,A,T,T,A,E):d.push(w,T,A,T,E,A)}let _=new Bt;_.setAttribute("position",new lt(l,3)),_.setAttribute("uv",new lt(f,2)),_.setIndex(d),_.computeVertexNormals();let b=new se;if(b.add(new kt(_,o)),c&&c[1]<99)return b;let m=[],M=[],x=[];for(let S=0;S<=p;S++){let v=n+(i-n)*S/p,w=s.at(v),T=s.dir(v,2),A=T.dz*t,E=-T.dx*t,R=e(v),N=u(v);for(let C of[N-.05,N+.45,N+3])m.push(w.x+A*C,R+(C<N+.4?.05:0),w.z+E*C),M.push(v/2,C/2)}for(let S=0;S<p;S++)for(let v=0;v<2;v++){let w=S*3+v,T=w+1,A=w+3,E=A+1;t>0?x.push(w,A,T,T,A,E):x.push(w,T,A,T,E,A)}let y=new Bt;return y.setAttribute("position",new lt(m,3)),y.setAttribute("uv",new lt(M,2)),y.setIndex(x),y.computeVertexNormals(),b.add(new kt(y,a)),b}function is(s,t,e,n){let i=typeof n=="number"?()=>n:n;return(r,o)=>{let a=i(r),c=s.at(r),u=s.dir(r,2),l=u.dz*t,f=-u.dx*t,d=e(r),h=te-.2,p=h+(d-h)*Math.min(1,o),g=a*Math.pow(Math.min(1,(p-(te-1.5))/(d-(te-1.5))),1.3);return{p:new D(c.x+l*g,p,c.z+f*g),n:new D(-l,0,-f),h:d-h}}}var Td=()=>{let s=new ce({color:2304539,roughness:.04,metalness:0});return s.userData.water=!0,s.name="water",s};function wd(s){let t=s.riverN,e=s.riverS,n=[],i=[],r=[],o=Math.ceil(t.len/2);for(let u=0;u<=o;u++){let l=t.at(t.len*u/o),f=e.project(l.x,l.z),d=e.at(f.s);for(let[h,p]of[[l,0],[d,1]]){let g=(l.x+d.x)/2,_=(l.z+d.z)/2,b=h.x-g,m=h.z-_,M=Math.hypot(b,m)||1;n.push(h.x+b/M*.6,te,h.z+m/M*.6),i.push(h.x/8,h.z/8)}}for(let u=0;u<o;u++){let l=u*2,f=l+1,d=l+2,h=l+3;r.push(l,f,d,f,h,d)}let a=new Bt;return a.setAttribute("position",new lt(n,3)),a.setAttribute("uv",new lt(i,2)),a.setIndex(r),a.computeVertexNormals(),a.attributes.normal.getY(0)<0&&(a.setIndex(r.map((u,l)=>r[l-l%3+[0,2,1][l%3]])),a.computeVertexNormals()),a}function Nl(s,t){let e=new se;e.add(new kt(wd(s),Td()));let n=El("#8d8a82",11,!0),i=El("#7f7c75",23,!1),r=de("#8f8b83",!1),o=s.riverN.project(-110,-45).s,a=s.riverN.project(680,300).s,c=s.riverS.project(-110,-30).s,u=s.riverS.project(680,320).s,l=(y,S)=>{let v=0,w=y.len;for(let T=0;T<40;T++){let A=(v+w)/2;y.at(A).x<S?v=A:w=A}return v},f=l(s.riverN,Go),d=l(s.riverN,Vo);e.add(Dn(s.riverN,1,t.north,o,f,.9,n,r)),e.add(Dn(s.riverN,1,t.north,d,a,.9,n,r));{let y=R=>t.north(R)-zo;e.add(Dn(s.riverN,1,y,f,d,.25,n,de("#6f6a60",!1)));let S=[[Ln,-zo-.05],[Ln,.55],[Ln+.3,.55],[Ln+.3,0],[Ln+1.8,0]],v=Ot(s.riverN,S,R=>t.north(R),{s0:f,s1:d,step:1.5,tile:2});e.add(new kt(v,r));let w=Yt(91),T=[12888168,11045458,14205064,9731662],A=[7109180,5793838],E=[[],[],[],[],[],[]];for(let R=f+1;R<d-1;R+=.45+w()*.9){if(ai(R*.08,3)<.25)continue;let N=s.riverN.at(R),C=s.riverN.dir(R,2),I=.55+w()*(Ln-.8),P=y(R)+.05,L=N.x+C.dz*I,B=N.z-C.dx*I,V=w()<.6,X=V?18+Math.floor(w()*14):7+Math.floor(w()*7),K=V?1.2+w()*.9:.3+w()*.4;for(let et=0;et<X;et++){let U=w()*6.283,z=(w()*.6+.1)*(V?1:.6),yt=.03+w()*.03,Ct=K*(.6+w()*.5),Wt=L+(w()-.5)*.3,Tt=B+(w()-.5)*.3,It=Wt+Math.cos(U)*Ct*z,Pt=Tt+Math.sin(U)*Ct*z,Ut=-Math.sin(U)*yt,Ft=Math.cos(U)*yt,Jt=E[w()<(V?.8:.4)?Math.floor(w()*4):4+Math.floor(w()*2)],Z=[Wt-Ut,P,Tt-Ft,Wt+Ut,P,Tt+Ft,It,P+Ct*(1-z*z*.5),Pt];Jt.push(...Z,Z[0],Z[1],Z[2],Z[6],Z[7],Z[8],Z[3],Z[4],Z[5])}}E.forEach((R,N)=>{if(!R.length)return;let C=new Bt;C.setAttribute("position",new lt(R,3)),C.computeVertexNormals(),C.setAttribute("uv",new lt(new Float32Array(R.length/3*2),2));let I=new ce({color:N<4?T[N]:A[N-4],roughness:.9});I.userData.weather=0,e.add(new kt(C,I))})}let h=rs(s);{let y=ss(s);e.add(Dn(s.riverS,-1,t.south,c,y.h0,h,i,r)),e.add(Dn(s.riverS,-1,t.south,y.h1,u,h,i,r)),e.add(Dn(s.riverS,-1,t.south,y.h0,y.h1,1.6,i,r,[te-1.5,At-.75])),e.add(Dn(s.riverS,-1,t.south,y.h0,y.h1,1.6,i,r,[At+ke,999]))}{let y=is(s.riverS,-1,t.south,h),S=[];for(let v=s.riverS.project(-30,0).s;v<s.riverS.project(215,100).s;v+=5.5){let w=y(v,0),T=y(v,.86),A=w.p.clone().add(T.p).multiplyScalar(.5).addScaledVector(w.n,.12),E=w.p.distanceTo(T.p),R=new bt(1.1,E,.45),N=T.p.clone().sub(w.p).normalize(),C=new fe().setFromRotationMatrix(new qt().makeBasis(new D().crossVectors(N,w.n).normalize(),N,w.n));R.applyQuaternion(C),R.translate(A.x,A.y,A.z);let I=R.attributes.position,P=R.attributes.uv;for(let L=0;L<I.count;L++)P.setXY(L,(I.getX(L)+I.getZ(L))/4,I.getY(L)/4);S.push(R.toNonIndexed())}Xe(e,de("#a29e95"),S)}let p=fn==="spring",g=p?[4609322,5926964,7505982,8820812,3687970,7503446]:[6319142,8295474,11189316,13153362,4082722,11840632],_=y=>p?y-.12:y,b=[[],[],[],[],[],[]],m=is(s.riverS,-1,t.south,h),M=is(s.riverN,1,t.north,.9),x=bd(s);oi(b,m,s.riverS.project(-40,0).s,s.riverS.project(300,170).s,{cover:_(.76),seed:5,drape:.6,density:2.6,curtains:.45,avoid:x}),oi(b,m,s.riverS.project(300,170).s,s.riverS.project(560,320).s,{cover:_(.42),seed:6,density:1.6,avoid:x}),oi(b,M,s.riverN.project(-30,-25).s,s.riverN.project(80,15).s,{cover:_(.55),seed:7,drape:.3,avoid:x});{let y=(T,A)=>{let E=0,R=T.len;for(let N=0;N<40;N++){let C=(E+R)/2;T.at(C).x<A?E=C:R=C}return E},S=y(s.riverN,Go),v=y(s.riverN,Vo),w=is(s.riverN,1,T=>t.north(T)-zo,.25);oi(b,M,s.riverN.project(80,15).s,S,{cover:_(.38),seed:8,density:1.8,avoid:x}),oi(b,w,S,v,{cover:_(.3),seed:9,density:1.6,avoid:x}),oi(b,M,v,s.riverN.project(560,290).s,{cover:_(.38),seed:10,density:1.8,avoid:x})}return console.log("ivy cards",b.map(y=>y.length).join(" ")),b.forEach((y,S)=>Xe(e,Sd(g[S],3+S),y)),e.traverse(y=>{y instanceof kt&&(y.receiveShadow=!0,y.castShadow=!0)}),e}var Zt=(s,t)=>{let e=0,n=s.len;for(let i=0;i<40;i++){let r=(e+n)/2;s.at(r).x<t?e=r:n=r}return(e+n)/2},Q=(s,t,e)=>{e.attributes.uv||e.setAttribute("uv",new lt(new Float32Array(e.attributes.position.count*2),2));let n=s.get(t);n||(n=[],s.set(t,n)),n.push(e)},Xt=(s,t,e,n,i,r,o=0,a=0,c=0)=>{let u=new bt(s,t,e);return u.rotateZ(c),u.rotateX(a),u.rotateY(o),u.translate(n,i,r),u},je=(s,t,e,n=4)=>{let i=new D().subVectors(t,s),r=new le(e,e,i.length(),n,1,!0);return r.applyQuaternion(new fe().setFromUnitVectors(new D(0,1,0),i.clone().normalize())),r.translate((s.x+t.x)/2,(s.y+t.y)/2,(s.z+t.z)/2),r},Te=(s,t)=>Math.atan2(s,t);function Se(s,t,e,n,i){let r=new D().subVectors(t,s),o=r.length();r.divideScalar(o);let a=i.clone().addScaledVector(r,-i.dot(r));a.lengthSq()<1e-6&&a.set(0,1,0).addScaledVector(r,-r.y),a.normalize();let c=new D().crossVectors(r,a),u=new bt(e,n,o);return u.applyMatrix4(new qt().makeBasis(a,c,r).setPosition((s.x+t.x)/2,(s.y+t.y)/2,(s.z+t.z)/2)),u}var ki=312,Gi=36,Ad=()=>({ballast:St(11046522,{map:"ballast_light",rough:.95}),ballastDark:St(4866619,{map:"ballast",rough:.95}),sleeper:de("#7a756e",!1),rail:St(6109736,{rough:.8,metal:.3}),head:St(12105392,{rough:.25,metal:.9}),steel:ml("#7c8480"),galv:St(13948626,{rough:.45,metal:.25}),wire:St(2762274,{rough:.5,metal:.6}),copper:St(5982776,{rough:.45,metal:.7}),insul:St(7031354,{rough:.4}),fence:St(7106668,{rough:.6,metal:.4}),conc:de("#a19d95"),concDark:de("#7c7871",!1),girder:(()=>{let s=ne(256,256,(t,e,n)=>{t.fillStyle="#f3f2ee",t.fillRect(0,0,e,n);let i=t.createLinearGradient(0,0,0,n);i.addColorStop(0,"rgba(255,255,255,.05)"),i.addColorStop(1,"rgba(90,86,80,.06)"),t.fillStyle=i,t.fillRect(0,0,e,n),oe(t,e,n,{stains:.06,streaks:.08,rust:0,seed:71}),t.fillStyle="rgba(60,55,50,.16)",t.fillRect(0,0,1.5,n),t.fillStyle="rgba(255,255,255,.25)",t.fillRect(2,0,1,n)},{repeat:!0,rough:.3});return s.userData.weather=.08,s.userData.gain=1.7,s})(),archGreen:(()=>{let s=ne(128,128,(t,e,n)=>{t.fillStyle="#4f8c62",t.fillRect(0,0,e,n),oe(t,e,n,{stains:.4,rust:.15,streaks:.3,seed:13})},{repeat:!0,rough:.5,metal:.15});return s.userData.weather=.1,s})(),blue:ne(128,128,(s,t,e)=>{s.fillStyle="#4f6b80",s.fillRect(0,0,t,e),oe(s,t,e,{stains:1,rust:1.2,streaks:1,seed:19})},{repeat:!0,rough:.65,metal:.2}),brick:ne(256,256,(s,t,e)=>{let n=Yt(33);s.fillStyle="#5b3a2e",s.fillRect(0,0,t,e);for(let i=0;i<16;i++)for(let r=-1;r<9;r++){let o=n();s.fillStyle=`rgb(${120+o*50|0},${62+o*30|0},${48+o*20|0})`,s.fillRect(r*32+i%2*16+1,i*16+1,30,14)}oe(s,t,e,{stains:2.5,streaks:2,seed:35})},{repeat:!0,rough:.9}),asphalt:Kr("#bcae98"),paving:(()=>{let s=ne(512,512,(t,e,n)=>{let i=Yt(57);t.fillStyle="#ab9686",t.fillRect(0,0,e,n);for(let r=0;r<16;r++)for(let o=0;o<16;o++){let a=i();t.fillStyle=`rgba(${a<.5?"255,255,255":"70,66,60"},${.02+i()*.05})`,t.fillRect(r*32,o*32,32,32)}for(let r=0;r<4e3;r++)t.fillStyle=`rgba(${i()<.5?"255,255,255":"40,38,34"},${i()*.08})`,t.fillRect(i()*e,i()*n,1.5,1.5);oe(t,e,n,{stains:.5,gum:.35,seed:58});for(let r=0;r<=16;r++)t.fillStyle="rgba(70,68,64,.35)",t.fillRect(r*32-.75,0,1.5,n),t.fillRect(0,r*32-.75,e,1.5)},{repeat:!0,rough:.85});return s.userData.weather=.25,s})(),platSide:de("#8d8981"),white:St(15000284,{rough:.8}),yellow:St(14463532,{rough:.75}),canopyRoof:St(5198162,{rough:.6,metal:.3}),canopyUnder:St(14276300,{rough:.8}),column:St(14207370,{rough:.6,metal:.1}),lamp:(()=>{let s=St(16776175,{emissive:16774364,glow:1.6,rough:.5});return s.userData.clean=!0,s})(),red:St(10107692,{rough:.7}),dark:St(789774,{rough:.95})});function os(s,t,e,n,i,r,o={}){let a=(o.gauge??1.067)/2+0,c=o.gauge&&o.gauge>1.3?2.4:2;o.ballast!==!1&&Q(s,t.ballast,Ot(e,[[2.2,-.85],[1.45,-.33],[-1.45,-.33],[-2.2,-.85]],r,{s0:n,s1:i,step:3,tile:3}));let u=o.detail!==!1;if(o.sleepers!==!1&&u)for(let l of Oe(e,.62,Math.min(n,i)+.3,Math.max(n,i))){let f=Xt(c,.16,.24,l.x,r(l.s)-.24,l.z,Te(l.dx,l.dz));Q(s,t.sleeper,f)}for(let l of[a,-a])Q(s,t.rail,Ot(e,[[.07,-.17],[.07,-.15],[.012,-.13],[.012,-.04],[-.012,-.04],[-.012,-.13],[-.07,-.15],[-.07,-.17]].map(([f,d])=>[f+l,d]),r,{s0:n,s1:i,step:4,tile:4})),Q(s,t.head,Ot(e,[[.034,-.04],[.034,0],[-.034,0],[-.034,-.04]].map(([f,d])=>[f+l,d]),r,{s0:n,s1:i,step:4,tile:4,closed:!1}));if(o.third&&(Q(s,t.steel,Ot(e,[[.05,-.02],[.05,.12],[-.05,.12],[-.05,-.02]].map(([l,f])=>[l+o.third,f]),r,{s0:n,s1:i,step:4})),Q(s,t.sleeper,Ot(e,[[.16,.2],[.16,.24],[-.14,.24],[-.14,.2]].map(([l,f])=>[l+o.third,f]),r,{s0:n,s1:i,step:4,closed:!0})),u))for(let l of Oe(e,5,n+1,i))Q(s,t.steel,Xt(.08,.4,.12,l.x+l.dz*o.third,r(l.s)+.02,l.z-l.dx*o.third,Te(l.dx,l.dz)))}var Dl=s=>li(s);function Ho(s,t,e,n,i,r,o,a,c){let u=Yt(41),l=Oe(a,o,n,i),f=[];for(let d of l){let h=d.dz,p=-d.dx,g=e.map(S=>{let v=S.project(d.x,d.z);return v.dist<12?(S.at(v.s).x-d.x)*h+(S.at(v.s).z-d.z)*p:NaN}).filter(S=>S===S);if(!g.length)continue;let _=Math.min(...g)-3.1,b=Math.max(...g)+3.1,m=r(d.x)-.4,M=7,x=(S,v)=>new D(d.x+h*S,m+v,d.z+p*S),y=Math.abs(d.x-ki)<Gi-2&&a.project(d.x,d.z).dist<12&&r===Dl;for(let S of y?[]:[_,b]){Q(s,t.galv,Xt(.32,M,.22,d.x+h*S,m+M/2,d.z+p*S,Te(d.dx,d.dz))),Q(s,t.concDark,Xt(.7,.5,.7,d.x+h*S,m+.1,d.z+p*S,Te(d.dx,d.dz)));for(let v=.6;v<M-.4;v+=.55)Q(s,t.galv,je(x(S-.14,v),x(S+.14,v+.5),.018))}for(let S of[M-.15,M-.85])Q(s,t.galv,je(x(_,S),x(b,S),.05,5));for(let S=_;S<b-.6;S+=.7)Q(s,t.galv,je(x(S,M-.85),x(S+.7,M-.15),.02));f.push(g.map(S=>({x:d.x+h*S,z:d.z+p*S})));for(let S of g)Q(s,t.galv,je(x(S+.2,M-.85),x(S+.2,5.95),.03)),Q(s,t.insul,je(x(S+.2,6.2),x(S+.2,5.85),.05,6)),Q(s,t.galv,je(x(S+.2,5.85),x(S,5.25),.022))}for(let d of e){let h=d.project(a.at(n).x,a.at(n).z).s,p=d.project(a.at(i).x,a.at(i).z).s,g=2.5,_=null,b=null;for(let m=h;m<=p;m+=g){let M=d.at(m),x=r(M.x),y=(m-h)%o/o,S=4*y*(1-y)*.55,v=Math.sin((m-h)/o*Math.PI)*.2,w=d.dir(m),T=w.dz,A=-w.dx,E=new D(M.x+T*v*.3,x+6.35-S,M.z+A*v*.3),R=new D(M.x+T*v,x+5.1,M.z+A*v);_&&(Q(s,t.wire,je(_,E,.014,3)),Q(s,t.copper,je(b,R,.012,3))),Math.round(m/g)%2===0&&Q(s,t.wire,je(E,R,.005,3)),_=E,b=R}}}function Ed(s,t,e,n){for(let i of e.platforms){let r=i.slice(0,-1),o=new Ue(r.map(P=>new _t(P[0],-P[1]))),a=new He(o,{depth:pe-(ye(0)-1.2),bevelEnabled:!1});a.rotateX(-Math.PI/2),a.translate(0,ye(0)-1.2,0);let c=a.attributes.position,u=a.attributes.uv,l=a.attributes.normal;for(let P=0;P<c.count;P++)Math.abs(l.getY(P))>.5?u.setXY(P,c.getX(P)/5,c.getZ(P)/5):u.setXY(P,(c.getX(P)+c.getZ(P))/3,c.getY(P)/3);let f=a.clone(),d=a.clone(),h=(P,L)=>{let B=P.toNonIndexed(),V=B.attributes.position,X=B.attributes.normal,K=B.attributes.uv,et=[],U=[],z=[];for(let Ct=0;Ct<V.count;Ct+=3)if(X.getY(Ct)>.5===L)for(let Tt=0;Tt<3;Tt++)et.push(V.getX(Ct+Tt),V.getY(Ct+Tt),V.getZ(Ct+Tt)),U.push(X.getX(Ct+Tt),X.getY(Ct+Tt),X.getZ(Ct+Tt)),z.push(K.getX(Ct+Tt),K.getY(Ct+Tt));let yt=new Bt;return yt.setAttribute("position",new lt(et,3)),yt.setAttribute("normal",new lt(U,3)),yt.setAttribute("uv",new lt(z,2)),yt};n.add(new kt(h(d,!1),t.platSide));let p=0,g=1,_=0;for(let P=0;P<r.length;P++){let L=r[P],B=r[(P+1)%r.length],V=Math.hypot(B[0]-L[0],B[1]-L[1]);V>p&&(p=V,g=(B[0]-L[0])/V,_=(B[1]-L[1])/V)}let b=0,m=0;for(let P of r)b+=P[0],m+=P[1];b/=r.length,m/=r.length;let M=1e9,x=-1e9,y=1e9,S=-1e9;for(let P of r){let L=(P[0]-b)*g+(P[1]-m)*_,B=-(P[0]-b)*_+(P[1]-m)*g;M=Math.min(M,L),x=Math.max(x,L),y=Math.min(y,B),S=Math.max(S,B)}let v=Te(g,_),w=(P,L)=>({x:b+g*P-_*L,z:m+_*P+g*L}),T=x-M,A=S-y;for(let P of[y,S]){let L=w((M+x)/2,P-Math.sign(P)*.15),B=w((M+x)/2,P-Math.sign(P)*.9);Q(s,t.white,Xt(.18,.02,T-1,L.x,pe+.01,L.z,v)),Q(s,t.yellow,Xt(.3,.02,T-1,B.x,pe+.012,B.z,v))}let E=P=>{let L=1e9,B=-1e9;for(let V=0;V<r.length;V++){let X=r[V],K=r[(V+1)%r.length],et=(X[0]-b)*g+(X[1]-m)*_,U=(K[0]-b)*g+(K[1]-m)*_;if((et-P)*(U-P)>0||et===U)continue;let z=(P-et)/(U-et),yt=-(X[0]-b)*_+(X[1]-m)*g,Ct=-(K[0]-b)*_+(K[1]-m)*g,Wt=yt+(Ct-yt)*z;L=Math.min(L,Wt),B=Math.max(B,Wt)}return L<B?[(L+B)/2,B-L]:[(y+S)/2,A]};{let P=[],L=[],B=[],K=(U,z)=>{let yt=w(U,z);return[yt.x,pe,yt.z]};for(let U=M;U<x-.001;U+=1.5){let z=Math.min(x,U+1.5),[yt,Ct]=E(U+.01),[Wt,Tt]=E(z-.01);for(let It=0;It<6;It++){let Pt=yt-Ct/2+Ct*It/6,Ut=yt-Ct/2+Ct*(It+1)/6,Ft=Wt-Tt/2+Tt*It/6,Jt=Wt-Tt/2+Tt*(It+1)/6,Z=[K(U,Pt),K(z,Ft),K(z,Jt),K(U,Ut)];for(let Y of[0,2,3,0,1,2])P.push(...Z[Y]),L.push(0,1,0),B.push(Z[Y][0]/5,Z[Y][2]/5)}}let et=new Bt;et.setAttribute("position",new lt(P,3)),et.setAttribute("normal",new lt(L,3)),et.setAttribute("uv",new lt(B,2));{let U=et.attributes.position,z=new D,yt=new D,Ct=new D;for(let Wt=0;Wt<U.count;Wt+=3)z.fromBufferAttribute(U,Wt),yt.fromBufferAttribute(U,Wt+1),Ct.fromBufferAttribute(U,Wt+2),(yt.z-z.z)*(Ct.x-z.x)-(yt.x-z.x)*(Ct.z-z.z)<0&&(U.setXYZ(Wt+1,Ct.x,Ct.y,Ct.z),U.setXYZ(Wt+2,yt.x,yt.y,yt.z))}n.add(new kt(et,t.paving))}let R=M+3,N=x-3,C=Io("#8a725c",10,{roof:!0}),I=4.5;for(let P=R;P<N-.1;P+=I){let L=Math.min(N,P+I),B=(P+L)/2,[V,X]=E(P),[K,et]=E(L),[U,z]=E(B),yt=w(P,V),Ct=w(L,K),Wt=Ct.x-yt.x,Tt=Ct.z-yt.z,It=Math.hypot(Wt,Tt),Pt=Te(Wt/It,Tt/It),Ut={x:(yt.x+Ct.x)/2,z:(yt.z+Ct.z)/2},Ft=Math.max(2.5,Math.min(X,et,z));for(let Z of[-1,1]){let Y=(Ft-.1)/2,ot=new bt(Y,.1,It+.05);ot.translate(Z*Y/2,0,0),ot.rotateZ(Z*.07),ot.translate(0,pe+3.62,0),Jr(ot,2),ot.rotateY(Pt),ot.translate(Ut.x,0,Ut.z),Q(s,C,ot);let ht=Math.cos(Pt)*Z*Y,mt=-Math.sin(Pt)*Z*Y;Q(s,t.steel,Xt(.1,.38,It+.05,Ut.x+ht,pe+3.7,Ut.z+mt,Pt))}Q(s,t.canopyUnder,Xt(Ft-.4,.04,It+.05,Ut.x,pe+3.46,Ut.z,Pt));for(let Z of[-Ft*.22,Ft*.22]){let Y=Math.cos(Pt)*Z,ot=-Math.sin(Pt)*Z;Q(s,t.lamp,Xt(.12,.05,1.2,Ut.x+Y,pe+3.42,Ut.z+ot,Pt))}let Jt=Math.round((P-R)/I);if(Jt%2===0){let Z=w(P,V);if(Q(s,t.column,Xt(.3,3.4,.3,Z.x,pe+1.7,Z.z,Pt)),Q(s,t.red,Xt(.34,.5,.34,Z.x,pe+.25,Z.z,Pt)),Q(s,t.steel,Xt(X-.6,.25,.2,Z.x,pe+3.35,Z.z,Pt)),Jt%8!==6)for(let Y of[-1,1]){let ot=E(P+3.2)[0]+Y*.45,ht=w(P+3.2,ot),mt=Math.cos(Pt)*Y*.2,Dt=-Math.sin(Pt)*Y*.2;Q(s,t.red,Xt(.42,.08,2.2,ht.x,pe+.42,ht.z,Pt)),Q(s,t.red,Xt(.06,.4,2.2,ht.x-mt,pe+.66,ht.z-Dt,Pt)),Q(s,t.steel,Xt(.3,.38,.06,ht.x,pe+.19,ht.z,Pt))}if(Jt%4===2){let Y=w(P+2,E(P+2)[0]);Q(s,t.white,Xt(.08,.45,1.8,Y.x,pe+2.95,Y.z,Pt)),Q(s,t.dark,Xt(.09,.1,1.8,Y.x,pe+3.1,Y.z,Pt))}Jt%8===4&&Q(s,t.yellow,Xt(.42,1.1,.06,Z.x,pe+1.9,Z.z,Pt))}}}}function Rd(s,t,e,n){let i=e.maruA,r=e.maruB,o=Zt(i,ci)-12,a=Zt(i,ui)+24,c=Zt(r,ci)-12,u=Zt(r,ui+4)+22,l=new Be(i.pts.map((g,_)=>{let b=r.at(r.project(g[0],g[1]).s);return[(g[0]+b.x)/2,(g[1]+b.z)/2]})).smooth(1.5,3),f=(g,_)=>{let b=e.riverN.project(g,_),m=e.riverS.project(g,_);return b.lat<.5&&m.lat>-.5},d=()=>At;for(let[g,_,b]of[[i,o,a],[r,c,u]])os(s,t,g,_,b,d,{third:-1.45,gauge:1.435});{let g=l.project(i.at(o).x,i.at(o).z).s,_=l.project(i.at(a).x,i.at(a).z).s;Q(s,t.ballast,Ot(l,[[3.2,-.44],[-3.2,-.44]],()=>At,{s0:Math.min(g,_),s1:Math.max(g,_),step:2,tile:3}))}{let g=e.riverN,_=g.project(12,-30).s,b=g.project(76,0).s,m=Math.min(_,b),M=Math.max(_,b),x=[],y=[],S=[],v=L=>{let B=g.at(L),V=B.dz,X=-B.dx,K=Math.min(i.project(B.x,B.z).dist,r.project(B.x,B.z).dist),et=Math.max(1.2,Math.min(13,K-2.2));return[{x:B.x+V*(et+.8),z:B.z+X*(et+.8),y:At-.42},{x:B.x+V*et,z:B.z+X*et,y:At-.42},{x:B.x-V*.05,z:B.z-X*.05,y:4.64}]},w=v(m),T=m;S.push(w[1]);for(let L=m+1.5;L<=M+1e-6;L+=1.5){let B=v(L);for(let V=0;V<2;V++){let X=w[V],K=w[V+1],et=B[V],U=B[V+1],z=Math.hypot(K.x-X.x,K.y-X.y,K.z-X.z)/3,yt=V?.27:0;x.push(X.x,X.y,X.z,et.x,et.y,et.z,K.x,K.y,K.z,K.x,K.y,K.z,et.x,et.y,et.z,U.x,U.y,U.z),y.push(T/3,yt,L/3,yt,T/3,yt+z,T/3,yt+z,L/3,yt,L/3,yt+z)}S.push(B[1]),w=B,T=L}let A=new Bt;if(A.setAttribute("position",new lt(x,3)),A.setAttribute("uv",new lt(y,2)),A.computeVertexNormals(),A.attributes.normal.getY(0)<0){let L=A.attributes.position;for(let B=0;B<L.count;B+=3){for(let X of[0,1,2]){let K=L.getComponent(B+1,X);L.setComponent(B+1,X,L.getComponent(B+2,X)),L.setComponent(B+2,X,K)}let V=A.attributes.uv;for(let X of[0,1]){let K=V.getComponent(B+1,X);V.setComponent(B+1,X,V.getComponent(B+2,X)),V.setComponent(B+2,X,K)}}A.computeVertexNormals()}Q(s,Il(),A);let E=St(10132889,{rough:.55,metal:.3}),R=ne(64,64,(L,B,V)=>{L.clearRect(0,0,B,V),L.strokeStyle="rgba(104,108,106,1)",L.lineWidth=1.3;for(let X=-B;X<B*2;X+=11)L.beginPath(),L.moveTo(X,0),L.lineTo(X+V,V),L.stroke(),L.beginPath(),L.moveTo(X,V),L.lineTo(X+V,0),L.stroke()},{repeat:!0});R.transparent=!0,R.alphaTest=.3,R.side=xe;let N=[],C=[],I=0;for(let L=0;L+1<S.length;L++){let B=S[L],V=S[L+1],X=Math.hypot(V.x-B.x,V.z-B.z),K=Te(V.x-B.x,V.z-B.z);for(let yt of[1.6,.12])Q(s,E,Xt(.05,.05,X+.02,(B.x+V.x)/2,B.y+yt,(B.z+V.z)/2,K));Q(s,E,Xt(.07,1.62,.07,B.x,B.y+.81,B.z));let et=B.y+.15,U=B.y+1.58,z=I+X/.45;N.push(B.x,et,B.z,V.x,et,V.z,B.x,U,B.z,B.x,U,B.z,V.x,et,V.z,V.x,U,V.z),C.push(I,0,z,0,I,3.2,I,3.2,z,0,z,3.2),I=z}let P=new Bt;P.setAttribute("position",new lt(N,3)),P.setAttribute("uv",new lt(C,2)),P.computeVertexNormals(),Q(s,R,P)}let h=-1,p=-1;for(let g=0;g<l.len;g+=.5){let _=l.at(g);f(_.x,_.z)&&(h<0&&(h=g),p=g)}h-=2.5,p+=2.5;{let M=[[4.4,.12]];for(let x=0;x<=5;x++){let y=x/5*Math.PI/2;M.push([4.4-.4+.4*Math.cos(y),-1.85+.4-.4*Math.sin(y)])}for(let x=0;x<=5;x++){let y=Math.PI/2+x/5*Math.PI/2;M.push([-(4.4-.4)+.4*Math.cos(y),-1.85+.4-.4*Math.sin(y)])}M.push([-4.4,.12]),Q(s,t.girder,Ot(l,[...M].reverse(),()=>At,{s0:h+.3,s1:p-.3,step:1,tile:3})),Q(s,t.concDark,Ot(l,[[4.3,-.42],[4.3,-.6],[-4.3,-.6],[-4.3,-.42],[4.3,-.42]].reverse(),()=>At,{s0:h-.9,s1:p+.9,step:2,tile:3}));for(let x of[h,p]){let y=l.at(x),S=l.dir(x),v=1,w=4.4,T=1,A=new Ue;A.moveTo(-w+v,-T),A.lineTo(w-v,-T),A.absarc(w-v,-T+v,v,-Math.PI/2,0,!1),A.lineTo(w,T-v),A.absarc(w-v,T-v,v,0,Math.PI/2,!1),A.lineTo(-w+v,T),A.absarc(-w+v,T-v,v,Math.PI/2,Math.PI,!1),A.lineTo(-w,-T+v),A.absarc(-w+v,-T+v,v,Math.PI,Math.PI*1.5,!1);let E=new He(A,{depth:-.5- -1.85,bevelEnabled:!0,bevelSize:.12,bevelThickness:.12,bevelSegments:3,curveSegments:10});E.rotateX(-Math.PI/2),E.translate(0,At+-1.85,0),E.rotateY(Te(S.dx,S.dz)),E.translate(y.x,0,y.z);let R=E.attributes.uv;for(let N=0;N<R.count;N++)R.setXY(N,R.getX(N)/3,R.getY(N)/3);Q(s,t.girder,E.toNonIndexed())}for(let x of[h+.4,p-.4]){let y=l.at(x),S=l.dir(x),v=At+-1.85-.12;Q(s,t.concDark,Xt(9,v-te+1.5,1.8,y.x,(v+te-1.5)/2,y.z,Te(S.dx,S.dz)+Math.PI/2))}}for(let g of[4.5,-4.5]){let _=l.offset(g,1),b=h-14,m=_.project(l.at(b).x,l.at(b).z).s,M=_.project(l.at(p).x,l.at(p).z).s;for(let y of[1.05,.55])Q(s,t.fence,Ot(_,[[.025,y-.025],[.025,y+.025],[-.025,y+.025],[-.025,y-.025]],d,{s0:m,s1:M,step:3,closed:!0}));for(let y of Oe(_,2,m,M))Q(s,t.fence,Xt(.05,1.1,.05,y.x,At+.55-.4,y.z));let x=_.project(l.at(h+.3).x,l.at(h+.3).z).s;Q(s,t.concDark,Ot(_,[[.25,-.4],[.25,0],[-.25,0],[-.25,-.4]],()=>At-.35,{s0:m,s1:Math.min(M,x),step:3})),Q(s,t.girder,Ot(_,[[.16,-.1],[.16,.05],[-.16,.05],[-.16,-.1]],()=>At+.12,{s0:Math.min(M,x),s1:M,step:2}))}{let g=ss(e),_=e.riverS,b=de("#8a867e"),m=ke,M=(v,w)=>_.project(v,w).lat<Un+.35,x=(v,w,T,A,E=Un+.4,R=Un-3)=>{let N=_.at((v+w)/2),C=_.dir((v+w)/2),I=C.dz,P=-C.dx,L=(E+R)/2;Q(s,b,Xt(Math.abs(E-R),A-T,w-v,N.x+I*L,(T+A)/2,N.z+P*L,Te(C.dx,C.dz)))},y=ye(_.at(g.h0).x)-.6;x(g.h0-1.2,g.h0,At-.9,At+m),x(g.h1,g.h1+1.2,At-.9,At+m),x(g.p0-.1,g.p1+.1,At-.9,At+m,Un+.2,Un-2.5),x(g.h0-1.2,g.h1+1.2,At+m,Math.max(y,At+m+.6)+.5);let S=26;for(let v of[i,r]){for(let E of[-ze,ze]){let R=g.cross(v,E)-.2;for(let N of[[[E,At-.7],[E,At+m]],[[E,At+m],[E,At-.7]]])Q(s,t.dark,Ot(v,N,()=>0,{s0:R,s1:R+S,step:1}))}let w=g.cross(v,0);for(let[E,R]of[[At+m,!1],[At-.47,!0]]){let N=[],C=w-6;for(let P=C;P<w+S;P+=.5)for(let L=-ze;L<ze-.001;L+=ze/6){let B=(et,U)=>{let z=v.at(et);return[z.x+z.dz*U,z.z-z.dx*U]},V=[B(P,L),B(P+.5,L),B(P+.5,L+ze/6),B(P,L+ze/6)];if(!V.every(([et,U])=>M(et,U)))continue;let X=V.map(([et,U])=>[et,E,U]),K=R?[0,3,2,0,2,1]:[0,1,2,0,2,3];for(let et of K)N.push(...X[et]);for(let et of[...K].reverse())N.push(...X[et])}let I=new Bt;I.setAttribute("position",new lt(N,3)),I.computeVertexNormals(),Q(s,t.dark,I)}let T=v.at(w+S),A=v.dir(w+S);Q(s,t.dark,Xt(2*ze,m+1,.3,T.x,At-.7+(m+1)/2,T.z,Te(A.dx,A.dz)))}}{let g=e.sotobori,_=g.offset(-me,1),b=de("#2b2926",!1),m=de("#a29d94"),M=(C,I)=>e.sbY(C,I),x=(C,I)=>{let P=i.project(C,I),L=r.project(C,I);return Math.min(Math.abs(P.lat),Math.abs(L.lat))>2.6||P.dist>30},y=_.project(-8,-40).s,S=_.project(76,22).s,v=-1,w=-1;for(let C=y;C<S;C+=1){let I=_.at(C),P=_.dir(C),L=Te(P.dx,P.dz)+Math.PI/2;if(I.x<14)continue;let B=x(I.x,I.z);B||(v<0&&(v=C),w=C);let V=i.project(I.x,I.z),X=r.project(I.x,I.z);if(!(V.lat<12&&X.lat>-12&&V.dist<30))continue;let et=B?At-.6:At+ke+.2,U=M(I.x,I.z);Q(s,m,Xt(1.05,U+.2-et,.7,I.x,(U+.2+et)/2,I.z,L))}if(v>=0){let C=g.project(_.at(v).x,_.at(v).z).s-3,I=g.project(_.at(w).x,_.at(w).z).s+3;for(let P of[[[-me,At+ke+.2],[me,At+ke+.2]],[[me,At+ke+.2],[-me,At+ke+.2]]])Q(s,b,Ot(g,P,()=>0,{s0:C,s1:I,step:1}));for(let P of[[[me,At+ke+.3],[me,At-.7]],[[me,At-.7],[me,At+ke+.3]]])Q(s,b,Ot(g,P,()=>0,{s0:C,s1:I,step:1}))}for(let[C,I]of[[i,-4.9],[r,4.9]]){let P=-1,L=-1;for(let B=0;B<C.len;B+=.5){let V=C.at(B),X={x:V.x+V.dz*I,z:V.z-V.dx*I};if(X.x<-20||X.x>70)continue;let K=g.project(X.x,X.z);K.lat>-me-.5&&K.lat<me+.5&&K.dist<12&&(P<0&&(P=B),L=B)}if(P>=0){let B=[[[I,At+ke+.3],[I,At-.7]],[[I,At-.7],[I,At+ke+.3]]];I<0&&B.reverse(),Q(s,b,Ot(C,B[0],()=>0,{s0:P,s1:L+1,step:1})),Q(s,m,Ot(C,B[1],()=>0,{s0:P,s1:L+1,step:1,tile:3}))}}let T=St(14869212,{rough:.5,metal:.3}),A=g.offset(-me+.25,1),E=A.project(-8,-40).s,R=A.project(76,22).s,N=C=>{let I=A.at(C);return I.x>-15&&I.x<85?M(I.x,I.z):n(I.x,I.z)};Q(s,m,Ot(A,[[.15,0],[.15,.45],[-.15,.45],[-.15,0],[.15,0]],N,{s0:E,s1:R,step:1.5,tile:3}));for(let C of[1.15,.8])Q(s,T,Ot(A,[[.035,C-.035],[.035,C+.035],[-.035,C+.035],[-.035,C-.035]],N,{s0:E,s1:R,step:1.5,closed:!0}));for(let C of Oe(A,2,E,R))Q(s,T,Xt(.07,.75,.07,C.x,N(C.s)+.45+.37,C.z))}}function Cd(s,t,e){let n=e.sobuA,i=e.sobuB,r=new Be(n.pts.map(f=>{let d=i.at(i.project(f[0],f[1]).s);return[(f[0]+d.x)/2,(f[1]+d.z)/2]})).smooth(2,3),o=f=>li(r.at(f).x),a=Zt(r,196),c=Zt(r,640);Q(s,t.blue,Ot(r,[[4.4,-.6],[4.4,-2.6],[-4.4,-2.6],[-4.4,-.6],[4.4,-.6]].reverse(),o,{s0:a,s1:Zt(r,262),step:2,tile:3}));let u=Zt(r,ki-Gi),l=Zt(r,ki+Gi);Q(s,t.concDark,Ot(r,[[4.4,-.6],[4.4,-1.9],[-4.4,-1.9],[-4.4,-.6],[4.4,-.6]].reverse(),o,{s0:Zt(r,262),s1:u,step:3,tile:3})),Q(s,t.concDark,Ot(r,[[4.4,-.6],[4.4,-1.9],[-4.4,-1.9],[-4.4,-.6],[4.4,-.6]].reverse(),o,{s0:l,s1:c,step:3,tile:3})),Q(s,t.concDark,Ot(r,[[3.9,-.6],[3.9,-1.2],[-3.9,-1.2],[-3.9,-.6],[3.9,-.6]].reverse(),o,{s0:u,s1:l,step:3,tile:3}));for(let f of[4.5,-4.5])for(let[d,h]of[[a,u],[l,c]])Q(s,t.concDark,Ot(r.offset(f,2),[[.15,-.6],[.15,.9],[-.15,.9],[-.15,-.6],[.15,-.6]].reverse(),o,{s0:d,s1:h,step:3,tile:3}));for(let f of Oe(r,16,Zt(r,262),c)){if(Math.abs(f.x-ki)<Gi+3)continue;let d=o(f.s)-2.6;Q(s,t.concDark,Xt(8,d-3,1.6,f.x,(d+3)/2,f.z,Te(f.dx,f.dz)+Math.PI/2))}{let f=Zt(r,ki),d=Gi,h=o(f),p=4.25,g=r.at(f-d),_=r.at(f+d),b=(_.x-g.x)/(2*d),m=(_.z-g.z)/(2*d),M=m,x=-b,y=(N,C,I)=>new D(g.x+b*2*d*N+M*C,h+I,g.z+m*2*d*N+x*C),S=new D(M,0,x),v=t.archGreen,w=N=>4*N*(1-N),T=N=>.4+6.3*w(N),A=N=>.4+1.5+7.6*w(N),E=16;for(let N of[p,-p]){Q(s,v,Se(y(-.012,N,-.8),y(1.012,N,-.8),.6,2.4,S)),Q(s,v,Se(y(-.012,N,.42),y(1.012,N,.42),.85,.1,S));for(let C=0;C<=E*2;C++){let I=C/(E*2);Q(s,v,Se(y(I,N+Math.sign(N)*.33,-1.95),y(I,N+Math.sign(N)*.33,.35),.12,.08,S))}for(let C=0;C<E;C++){let I=C/E,P=(C+1)/E;Q(s,v,Se(y(I,N,A(I)),y(P,N,A(P)),.62,.62,S)),Q(s,v,Se(y(I,N,T(I)),y(P,N,T(P)),.58,.55,S));let[L,B]=C%2?[I,P]:[P,I];Q(s,v,Se(y(L,N,A(L)-.2),y(B,N,T(B)+.2),.32,.22,S)),C>0&&Q(s,v,Se(y(I,N,T(I)),y(I,N,A(I)),.36,.26,S)),C>0&&Q(s,v,Se(y(I,N,.45),y(I,N,T(I)-.2),.22,.18,S))}for(let C of[0,1])Q(s,v,Se(y(C,N,-.6),y(C,N,A(C)+.3),.8,.9,S))}for(let N=1;N<E;N++){let C=N/E,I=(N+1)/E;T(C)<5.6||(Q(s,v,Se(y(C,p,A(C)),y(C,-p,A(C)),.4,.45,S.clone().set(b,0,m))),Q(s,v,Se(y(C,p,T(C)),y(C,-p,T(C)),.3,.35,S.clone().set(b,0,m))),T(I)>=5.6&&(Q(s,v,Se(y(C,p,A(C)),y(I,-p,A(I)),.2,.18,S.clone().set(b,0,m))),Q(s,v,Se(y(C,-p,A(C)),y(I,p,A(I)),.2,.18,S.clone().set(b,0,m)))))}for(let N of[3/E,1-3/E]){let C=new D(b,0,m);Q(s,v,Se(y(N,p,T(N)-.6),y(N,-p,T(N)-.6),.35,1.1,C));for(let I of[p,-p])Q(s,v,Se(y(N,I,T(N)-2.2),y(N,I-Math.sign(I)*1.6,T(N)-.6),.25,.2,C))}for(let N=0;N<=E;N++){let C=N/E;Q(s,v,Se(y(C,p,-1.4),y(C,-p,-1.4),.3,1,new D(b,0,m)))}let R=de("#8f877b",!1);for(let[N,C]of[[0,-1],[1,1]]){let I=y(N,0,0),P=Te(b,m)+Math.PI/2,L=I.x+b*C*1.6,B=I.z+m*C*1.6;Q(s,R,Xt(11.2,h-2.6,4.4,L,(h-2.6)/2,B,P)),Q(s,R,Xt(11.8,.5,5,L,h-2.6+.1,B,P))}}for(let f of[n,i])os(s,t,f,Zt(f,60),Zt(f,640),d=>li(f.at(d).x),{detail:!0});{let f=Zt(r,70),d=Zt(r,196);Q(s,t.concDark,Ot(r,[[4.4,-.6],[4.4,-1.7],[-4.4,-1.7],[-4.4,-.6],[4.4,-.6]].reverse(),o,{s0:f,s1:d,step:2,tile:3}));for(let h of[4.5,-4.5])Q(s,t.concDark,Ot(r.offset(h,2),[[.15,-.6],[.15,.9],[-.15,.9],[-.15,-.6],[.15,-.6]].reverse(),o,{s0:f,s1:d,step:3,tile:3}));for(let h of Oe(r,14,f+10,d-4)){let p=o(h.s)-1.7,g=ye(h.x)-1;p-g>.5&&Q(s,t.concDark,Xt(1.4,p-g,1.4,h.x,(p+g)/2,h.z))}}}function Ll(s,t,e,n,i,r,o=1.5){let a=e/2,c=(a*a+i*i)/(2*i),u=n+i-c,l=new Ue;l.moveTo(-s/2,0),l.lineTo(-e/2,0),l.lineTo(-e/2,n),l.absarc(0,u,c,Math.atan2(n-u,-a),Math.atan2(n-u,a),!0),l.lineTo(e/2,0),l.lineTo(s/2,0),l.lineTo(s/2,t),l.lineTo(-s/2,t),l.closePath();let f=new He(l,{depth:r,bevelEnabled:!1,curveSegments:12});f.translate(0,0,-r/2);let d=f.attributes.position,h=f.attributes.uv,p=f.attributes.normal;for(let g=0;g<d.count;g++){let _=Math.abs(p.getZ(g));h.setXY(g,(_>.5?d.getX(g):d.getX(g)+d.getZ(g))/o,d.getY(g)/o)}return f}var Re=(s,t,e,n,i)=>(s.rotateY(i),s.translate(t,e,n),s);function Pd(s,t,e,n){let i=new Be(e.chuoN.pts.map(f=>{let d=e.chuoS.at(e.chuoS.project(f[0],f[1]).s);return[(f[0]+d.x)/2,(f[1]+d.z)/2]})).smooth(2,3),r=f=>ye(i.at(f).x),o=Zt(i,300),a=Zt(i,560),c=de("#9a9286",!1),u=St(2827810,{rough:.8});Q(s,t.brick,Ot(i,[[5.2,-.4],[5.2,-1.2],[-5.2,-1.2],[-5.2,-.4],[5.2,-.4]].reverse(),r,{s0:o,s1:a,step:3,tile:4}));let l=10.5;for(let f of Oe(i,l,o+l/2,a-l/2)){let d=r(f.s)-1.2,h=Math.min(n(f.x,f.z),d-4)-.3,p=d-h,g=Te(f.dx,f.dz)+Math.PI/2;for(let _ of[5.3,-5.3]){let b=f.x+f.dz*_,m=f.z-f.dx*_;Q(s,t.brick,Re(Ll(l,p,7.2,Math.min(p-1,5.4)-3.6,3.6,.9),b,h,m,g)),Q(s,u,Re(new bt(7.2,Math.min(p-1,5.4),.2),b-f.dz*Math.sign(_)*.6,h+Math.min(p-1,5.4)/2,m+f.dx*Math.sign(_)*.6,g)),Q(s,t.brick,Re(new bt(1.2,p,.5),b+f.dx*l/2+f.dz*Math.sign(_)*.35,h+p/2,m+f.dz*l/2-f.dx*Math.sign(_)*.35,g)),Q(s,c,Re(new bt(l,.25,1.1),b,h+Math.min(p-1,5.4)-3.6,m,g)),Q(s,c,Re(new bt(l,.4,1.3),b,d-.1,m,g))}}}function Id(s,t,e){let n=[[299,136],[289,158],[293,162],[301,168],[304,170],[314,147],[311,144],[303,139]],i=0,r=0;for(let y of n)i+=y[0],r+=y[1];i/=n.length,r/=n.length;let o=-10/26,a=24/26,c=a,u=-o,l=4.9,f=34,d=15,h=Math.atan2(o,a),p=de("#8a8172",!1),g=de("#a39b8e",!1),_=(y,S)=>({x:i+o*y+c*S,z:r+a*y+u*S}),b=_(0,0);Q(s,p,Re(new bt(d,1.1,f),b.x,l-.6,b.z,h)),Q(s,St(14473940,{map:"asphalt_02",rough:.9}),Re(new bt(d-5,.12,f),b.x,l,b.z,h));let m=24,M=2.6,x=te+.4;for(let y of[-1,1]){let S=y*(d/2-.3),v=_(0,S);Q(s,p,Re(Ll(m+6,l-.1-(te-.5),m,x-(te-.5),M,.6,1.2),v.x,te-.5,v.z,h+Math.PI/2));for(let w=0;w<=14;w++){let T=w/14,A=-m/2+m*T,E=x+M*(1-Math.pow(2*T-1,2)),R=_(A,S+y*.05);Q(s,g,Re(new bt(.65,.5,1.9),R.x,E+.25,R.z,h))}for(let w=-f/2+.6;w<=f/2-.6;w+=1.1){let T=_(w,S);Q(s,g,Re(new bt(.3,.8,.3),T.x,l+.4,T.z,h))}{let w=_(0,S);Q(s,g,Re(new bt(.4,.22,f),w.x,l+.9,w.z,h))}for(let w of[-f/2+1,f/2-1]){let T=_(w,S);Q(s,g,Re(new bt(1,1.5,1),T.x,l+.75,T.z,h));let A=new le(.07,.1,3.4,8);A.translate(T.x,l+1.5+1.7,T.z),Q(s,t.steel,A)}}{let y=[],S=[];for(let T=0;T<=16;T++){let A=T/16,E=-m/2+m*A,R=x+M*(1-Math.pow(2*A-1,2));for(let N of[-d/2+.3,d/2-.3]){let C=_(E,N);y.push(C.x,R,C.z)}}for(let T=0;T<16;T++){let A=T*2;S.push(A,A+2,A+1,A+1,A+2,A+3)}let w=new Bt;w.setAttribute("position",new lt(y,3)),w.setIndex(S),w.computeVertexNormals(),w.attributes.normal.getY(0)>0&&(w.setIndex(S.map((T,A)=>S[A-A%3+[0,2,1][A%3]])),w.computeVertexNormals()),Q(s,p,w.toNonIndexed())}for(let[y,S]of[[[290,131],[283,154]],[[318,149],[309,175]]]){let v=Math.hypot(S[0]-y[0],S[1]-y[1]),w=(y[0]+S[0])/2,T=(y[1]+S[1])/2,A=Math.atan2(S[0]-y[0],S[1]-y[1]);Q(s,t.blue,Re(new bt(2.6,1.1,v+4),w,4.2,T,A));for(let E of[-1.2,1.2]){let R=new le(.35,.35,v+4,10);R.rotateX(Math.PI/2),Q(s,t.galv,Re(R,w+Math.cos(A)*E,5.1,T-Math.sin(A)*E,A))}}}function Nd(s,t,e){let n=(u,l,f)=>(d,h,p,g,_,b=0)=>{h.translate(p,g,_),Re(h,u,0,l,f),b&&Jr(h,b),Q(s,d,h)},i=(u,l)=>{let f=u.dir(Zt(u,l));return Te(f.dx,f.dz)},r=(u,l,f)=>{let d=u.at(Zt(u,f)),h=l.at(Zt(l,f));return{x:(d.x+h.x)/2,z:(d.z+h.z)/2,gap:Math.hypot(h.x-d.x,h.z-d.z)}},o=St(15658213,{rough:.7}),a=(u,l)=>ne(128,128,(f,d,h)=>{f.fillStyle=u,f.fillRect(0,0,d,h),oe(f,d,h,{streaks:1.1,stains:.7,rust:.35,seed:l})},{repeat:!0,rough:.85}),c=St(1843750,{rough:.15,metal:.4});{let u=r(e.sobuB,e.chuoS,45),l=i(e.chuoS,45)+Math.PI/2,f=n(u.x,u.z,l),d=ne(128,128,(T,A,E)=>{T.fillStyle="#e9e7e0",T.fillRect(0,0,A,E);for(let R=0;R<E;R+=16)T.fillStyle="rgba(0,0,0,.22)",T.fillRect(0,R,A,1.6),T.fillStyle="rgba(0,0,0,.06)",T.fillRect(0,R+1.6,A,3),T.fillStyle="rgba(255,255,255,.3)",T.fillRect(0,R+5,A,1);oe(T,A,E,{streaks:.5,stains:.3,seed:91})},{repeat:!0,rough:.85}),h=a("#c9c7c0",92),p=St(13350536,{rough:.8}),g=Io("#7d7f7c",10,{roof:!0}),_=8,b=5.6,m=9.2,M=5.8,x=1.8,y=pe,S=new bt(_,m-M,b);{let T=S.attributes.position,A=S.attributes.uv;for(let E=0;E<T.count;E++)A.setXY(E,(T.getX(E)+T.getZ(E))/4.2,(T.getY(E)+m-M)/3.1*1.6)}f(d,S,0,y+(m+M)/2,0),f(h,new bt(_-.1,M,b-.1),0,y+M/2,0,3),f(o,new bt(_+.3,.32,b+.3),0,y+M,0),f(o,new bt(_+.24,.22,b+.24),0,y+m-.05,0);for(let T of[-1,1])for(let A of[-1,1])f(o,new bt(.32,m-M,.32),T*(_/2-.1),y+(m+M)/2,A*(b/2-.1));for(let T of[-1,1])f(o,new bt(.26,m-M,.1),0,y+(m+M)/2,T*(b/2+.04));let v=Math.atan2(x,_/2),w=Math.hypot(x,_/2);for(let T of[-1,1]){let A=T*b/2,E=_/2,R=T>0?[-E,0,A,E,0,A,0,x,A]:[E,0,A,-E,0,A,0,x,A],N=new Bt;N.setAttribute("position",new lt(R,3)),N.computeVertexNormals(),N.setAttribute("uv",new lt([0,0,_/4.2,0,_/8.4,x/3.1*1.6],2)),f(d,N,0,y+m,0);for(let C of[-1,1]){let I=new bt(w+.35,.3,.16);I.rotateZ(-C*v),f(o,I,C*_/4,y+m+x/2+.12,A+T*.1)}f(o,new bt(.24,x-.3,.06),0,y+m+(x-.3)/2,A+T*.03)}for(let T of[-1,1]){let A=new bt(w+.45,.09,b+.9);A.translate(T*(w+.45)/2,0,0),A.rotateZ(-T*v),Jr(A,2),f(g,A,0,y+m+x+.2,0)}f(o,new bt(.18,.16,b+.95),0,y+m+x+.25,0),f(p,new bt(1.1,1.7,.05),-_/2+1.5,y+M-1.5,b/2+.03),f(c,new bt(1,2.1,.05),_/2-1.6,y+1.05,b/2+.03);for(let T of[-1,1])f(c,new bt(.05,.5,.9),T*(_/2+.03),y+M-1.2,0)}{let l=r(e.chuoN,e.sobuA,70),f=i(e.chuoN,70),d=n(l.x,l.z,f),h=ye(70)-.25,p=Math.max(3.2,Math.min(5.2,l.gap-3.6)),g=8,_=2.9,b=2.8,m=a("#dbd8cf",93),M=a("#8f8d88",94);d(m,new bt(p,_+b,g),0,h+(_+b)/2,0,2.5),d(m,new bt(p+.9,.28,g+.9),0,h+_+b+.14,0,2.5),d(M,new bt(p+.94,.1,g+.94),0,h+_+b+.02,0,2.5);let x=h+_+1.55;d(c,new bt(.06,1.3,g-1),p/2+.02,x,0);for(let y of[-1,1])d(c,new bt(p-.8,1.3,.06),0,x,y*(g/2+.02));for(let y=-g/2+.5;y<=g/2-.5+1e-6;y+=1.1)d(o,new bt(.1,1.32,.1),p/2+.04,x,y);for(let y of[-1,1])for(let S=-p/2+.4;S<=p/2-.4+1e-6;S+=1.1)d(o,new bt(.1,1.32,.1),S,x,y*(g/2+.04));d(m,new bt(p+1.2,.14,g+1.2),0,h+_,0,2.5),d(c,new bt(.06,1.1,1.8),p/2+.02,h+1.7,-1.6),d(c,new bt(.06,1.1,1.2),p/2+.02,h+1.7,1.4),d(M,new bt(.9,2.05,.06),-p/2+1.1,h+1.03,-g/2-.03),d(c,new bt(1.2,.9,.06),p/2-1.1,h+1.8,-g/2-.03);for(let y of[-3.2,.1])d(t.galv,new bt(.32,.6,.85),p/2+.2,h+.5+(y>0?_+.2:0),y,1);for(let y of[-2,1.5])d(t.galv,new bt(.8,.65,1),-p/4,h+_+b+.6,y,1)}{let l=r(e.sobuB,e.chuoS,58),f=i(e.chuoS,58),d=n(l.x,l.z,f),h=pe,p=Math.max(2.6,Math.min(4,l.gap-4.4)),g=7,_=3.4,b=a("#d8d5cc",95);d(b,new bt(p,_,g),0,h+_/2,0,2.5),d(b,new bt(p+1.4,.3,g+1.6),0,h+_+.15,0,2.5),d(c,new bt(.06,1.2,g-1.4),p/2+.02,h+1.9,0);for(let m=-g/2+.7;m<=g/2-.7+1e-6;m+=1.4)d(o,new bt(.1,1.22,.1),p/2+.04,h+1.9,m);d(c,new bt(p-.8,1.2,.06),0,h+1.9,-g/2-.02)}}function Ul(s,t){let e=new se,n=new Map,i=Ad(),r=o=>a=>ye(o.at(a).x);for(let o of[s.chuoN,s.chuoS])os(n,i,o,Zt(o,-140),Zt(o,560),r(o),{detail:!0});for(let o of[s.sobuA,s.sobuB])os(n,i,o,Zt(o,-140),Zt(o,62),r(o));Ed(n,i,s,e),Nd(n,i,s),Ho(n,i,[s.chuoN,s.sobuA,s.sobuB,s.chuoS],Zt(s.chuoN,-130),Zt(s.chuoN,62),o=>ye(o),48,s.chuoN,"beam"),Ho(n,i,[s.chuoN,s.chuoS],Zt(s.chuoN,100),Zt(s.chuoN,520),o=>ye(o),50,s.chuoN,"beam"),Ho(n,i,[s.sobuA,s.sobuB],Zt(s.sobuA,100),Zt(s.sobuA,600),Dl,50,s.sobuA,"beam"),Rd(n,i,s,t),Cd(n,i,s),Pd(n,i,s,t),Id(n,i,s);{let o=rs(s),a=s.riverS.offset(h=>-(o(h)+.3),1),c=a.project(-30,8).s,u=a.project(210,110).s,l=St(4016964,{rough:.6,metal:.35}),f=h=>ye(a.at(h).x)-.55;Q(n,i.concDark,Ot(a,[[.2,0],[.2,.35],[-.2,.35],[-.2,0]],f,{s0:c,s1:u,step:3,tile:2}));for(let h of[1.15,.75])Q(n,l,Ot(a,[[.03,h-.03],[.03,h+.03],[-.03,h+.03],[-.03,h-.03]],f,{s0:c,s1:u,step:3}));for(let h of Oe(a,1.8,c,u))Q(n,l,Xt(.05,1.15,.05,h.x,f(h.s)+.35+.4,h.z));let d=St(9212047,{rough:.45,metal:.55});for(let h of Oe(a,44,c+10,u)){let p=f(h.s),g=new le(.16,.2,8.6,10);g.translate(h.x,p+4.3,h.z),Q(n,d,g),Q(n,i.concDark,Xt(.9,.6,.9,h.x,p+.2,h.z));let _=s.chuoN.at(s.chuoN.project(h.x,h.z).s);Q(n,d,je(new D(h.x,p+7.2,h.z),new D(_.x,p+7.2,_.z),.06,6)),Q(n,d,je(new D(h.x,p+5.8,h.z),new D(_.x,p+7.1,_.z),.04,5)),Q(n,i.galv,Xt(.5,.5,.4,h.x,p+2.2,h.z))}}for(let[o,a]of n)Xe(e,o,a,800);return e.traverse(o=>{o instanceof kt&&(o.castShadow=!0,o.receiveShadow=!0)}),e}var Wo=["flats","office","tile","panel","old","hotel","grid","band"],Fl={flats:[3.4,3],office:[3.2,3.9],tile:[2.7,3.3],panel:[3,3.1],old:[2.6,3.1],hotel:[2.9,3.05],grid:[3.2,3.8],band:[3.6,3.5]},Dd={flats:{lit:.06,blind:.55,depth:1.4},office:{lit:.3,blind:.35,depth:2},tile:{lit:.12,blind:.4,depth:1.3},panel:{lit:.1,blind:.5,depth:1.4},old:{lit:.12,blind:.45,depth:1.3},hotel:{lit:.14,blind:.7,depth:1.6},grid:{lit:.28,blind:.3,depth:2},band:{lit:.22,blind:.4,depth:1.8}},wt=512,ft=wt/4;function Bl(s,t){let e=document.createElement("canvas");e.width=e.height=wt;let n=document.createElement("canvas");n.width=n.height=wt;let i=e.getContext("2d"),r=n.getContext("2d"),o=Yt(t);r.fillStyle="#fff",r.fillRect(0,0,wt,wt);let a=(p,g,_,b)=>{let m=o(),M=i.createLinearGradient(0,g,0,g+b);M.addColorStop(0,`rgb(${120+m*30|0},${130+m*30|0},${140+m*28|0})`),M.addColorStop(1,`rgb(${92+m*26|0},${100+m*26|0},${108+m*24|0})`),i.fillStyle=M,i.fillRect(p,g,_,b),o()<.4&&(i.fillStyle=`rgba(232,228,216,${.5+o()*.3})`,i.fillRect(p,g,_,b*(.15+o()*.5))),r.fillStyle="#000",r.fillRect(p,g,_,b)},c=(p,g,_,b,m)=>{i.fillStyle=m,i.fillRect(p,g,_,b),r.fillStyle="#fff",r.fillRect(p,g,_,b)},u=(p,g)=>{for(let _=0;_<p;_++)i.fillStyle=`rgba(${o()<.5?"0,0,0":"255,255,255"},${o()*g})`,i.fillRect(o()*wt,o()*wt,2,2)},l=o()<.5?"#b4b8bb":"#8a8e90";if(s==="flats"){i.fillStyle="#ebe8e1",i.fillRect(0,0,wt,wt),u(1200,.03);let p=t%2===0;for(let g=0;g<4;g++){let _=g*ft;i.fillStyle="#7d8288",i.fillRect(0,_+8,wt,ft-44);for(let b=0;b<4;b++){let m=b*ft;a(m+12,_+14,ft-24,ft-62),c(m+ft/2-2,_+14,4,ft-62,l),c(m+12,_+12,ft-24,3,l),c(m,_+8,7,ft-40,"#d9d6ce")}if(p){i.fillStyle="rgba(168,184,196,.85)",i.fillRect(0,_+ft-38,wt,32);for(let b=0;b<8;b++)i.fillStyle="#c8ccd0",i.fillRect(b*ft/2,_+ft-38,2,32);i.fillStyle="#d4d8dc",i.fillRect(0,_+ft-40,wt,4)}else{i.fillStyle="#f2f0ea",i.fillRect(0,_+ft-38,wt,32),i.fillStyle="rgba(0,0,0,.06)";for(let b=0;b<4;b++)i.fillRect(b*ft,_+ft-38,1.5,32)}i.fillStyle="rgba(0,0,0,.2)",i.fillRect(0,_+ft-38,wt,3),i.fillStyle="rgba(0,0,0,.28)",i.fillRect(0,_+ft-5,wt,5);for(let b=0;b<4;b++)o()<.5&&(i.fillStyle="#d2d0c8",i.fillRect(b*ft+ft-48,_+ft-60,34,22),i.fillStyle="#9a9892",i.fillRect(b*ft+ft-44,_+ft-56,14,14))}}else if(s==="office"){i.fillStyle="#e2e0da",i.fillRect(0,0,wt,wt),u(1e3,.03);for(let p=0;p<4;p++){let g=p*ft,_=g+ft*.3,b=ft*.5;for(let m=0;m<16;m++)i.fillStyle="rgba(0,0,0,.07)",i.fillRect(m*ft/4,g,1.5,_-g-4),i.fillRect(m*ft/4,_+b+4,1.5,g+ft-_-b-4);c(0,_-4,wt,b+8,l);for(let m=0;m<8;m++)a(m*ft/2+3,_+2,ft/2-6,b-4);i.fillStyle="rgba(0,0,0,.25)",i.fillRect(0,_-4,wt,4),i.fillStyle="rgba(255,255,255,.3)",i.fillRect(0,_+b+4,wt,3)}}else if(s==="tile"){i.fillStyle="#d6ccba",i.fillRect(0,0,wt,wt);for(let p=0;p<wt;p+=4)i.fillStyle="rgba(0,0,0,.06)",i.fillRect(0,p,wt,1);for(let p=0;p<wt;p+=4)for(let g=p/4%2*5;g<wt;g+=10)i.fillStyle="rgba(0,0,0,.035)",i.fillRect(g,p,1,4);for(let p=0;p<3e3;p++){let g=o();i.fillStyle=`rgba(${g<.5?"90,70,50":"255,250,240"},${o()*.06})`,i.fillRect(o()*wt,(o()*wt/4|0)*4,9,3)}for(let p=0;p<4;p++){let g=p*ft,_=g+ft*.26,b=ft*.5;for(let m=0;m<4;m++){let M=ft*.7,x=m*ft+(ft-M)/2;c(x-4,_-4,M+8,b+8,l),a(x,_,M/2-2,b*.78),a(x+M/2+2,_,M/2-2,b*.78),a(x,_+b*.82,M,b*.18),i.fillStyle="rgba(20,22,24,.4)",i.fillRect(x,_,M,5),i.fillStyle="#c8bca6",i.fillRect(x-8,_+b+4,M+16,6)}}}else if(s==="panel"){i.fillStyle="#e4e2e6",i.fillRect(0,0,wt,wt),u(1500,.035);for(let p=0;p<wt;p+=ft/2)i.fillStyle="rgba(0,0,0,.09)",i.fillRect(p,0,1.5,wt);for(let p=0;p<wt;p+=ft/2)i.fillStyle="rgba(0,0,0,.08)",i.fillRect(0,p,wt,1.5);for(let p=0;p<4;p++){let g=p*ft;for(let _=0;_<4;_++){let b=1+(o()<.6?1:0);for(let m=0;m<b;m++){let M=ft*(.14+o()*.06),x=_*ft+ft*(b===1?.43:.18+m*.46)+(o()-.5)*6,y=g+ft*.16,S=ft*.68;c(x-3,y-3,M+6,S+6,l),a(x,y,M,S),i.fillStyle="rgba(20,22,24,.35)",i.fillRect(x,y,M,6)}}}}else if(s==="old"){i.fillStyle="#d8d2c6",i.fillRect(0,0,wt,wt),u(2500,.05);for(let p=0;p<4;p++){let g=p*ft;for(let _=0;_<4;_++){if(o()<.08)continue;let b=ft*(.5+o()*.15),m=_*ft+(ft-b)/2,M=g+ft*.24,x=ft*.48;if(c(m-4,M-4,b+8,x+8,l),a(m,M,b/2-1.5,x),a(m+b/2+1.5,M,b/2-1.5,x),i.fillStyle="rgba(20,22,24,.45)",i.fillRect(m,M,b,x*.14),i.fillStyle="rgba(255,255,255,.35)",i.fillRect(m-6,M+x+4,b+12,4),o()<.35&&(i.fillStyle="#c4c3bd",i.fillRect(m+b+8,M+x*.55,30,20),i.fillStyle="#8a8985",i.fillRect(m+b+10,M+x*.55+4,12,12)),o()<.35){let y=i.createLinearGradient(0,M+x,0,M+x+44);y.addColorStop(0,"rgba(70,66,60,.16)"),y.addColorStop(1,"rgba(70,66,60,0)"),i.fillStyle=y,i.fillRect(m+o()*b,M+x+8,2.5,44)}}i.fillStyle="rgba(60,55,50,.12)",i.fillRect(0,g+ft-5,wt,5)}}else if(s==="hotel"){i.fillStyle="#f0efea",i.fillRect(0,0,wt,wt),u(900,.025);for(let p=0;p<4;p++){let g=p*ft;for(let _=0;_<4;_++){let b=ft*.42,m=_*ft+(ft-b)/2,M=g+ft*.3,x=ft*.42;c(m-3,M-3,b+6,x+6,"#c0c2c4"),a(m,M,b,x),i.fillStyle="rgba(20,22,24,.35)",i.fillRect(m,M,b,5),i.fillRect(m,M,4,x)}}for(let p=0;p<=4;p+=2)i.fillStyle="rgba(0,0,0,.08)",i.fillRect(p*ft-3,0,6,wt)}else if(s==="grid"){i.fillStyle="#d4d6d8",i.fillRect(0,0,wt,wt),u(1200,.04);for(let p=0;p<4;p++)for(let g=0;g<4;g++){let _=g*ft,b=p*ft;a(_+16,b+14,ft-32,ft-40),c(_+ft/2-2,b+14,4,ft-40,"#6a6e72"),i.fillStyle="rgba(0,0,0,.4)",i.fillRect(_+16,b+14,ft-32,6),i.fillRect(_+16,b+14,5,ft-40),i.fillStyle="rgba(255,255,255,.15)",i.fillRect(_+12,b+ft-26,ft-24,4)}}else{i.fillStyle="#eeeeec",i.fillRect(0,0,wt,wt),u(800,.025);for(let p=0;p<4;p++){let g=p*ft,_=g+ft*.22,b=ft*.6;for(let m=0;m<12;m++)a(m*wt/12+2,_,wt/12-4,b);for(let m=0;m<=12;m++)c(m*wt/12-2,_,4,b,"#9ea4a8");i.fillStyle="rgba(0,0,0,.3)",i.fillRect(0,_,wt,8),i.fillStyle="#f6f6f4",i.fillRect(0,g+ft-14,wt,10),i.fillStyle="rgba(0,0,0,.25)",i.fillRect(0,g+ft-4,wt,4)}}oe(i,wt,wt,{streaks:s==="old"?.25:s==="tile"?.12:.05,stains:s==="old"?.15:.03,cracks:0,seed:t+3});let f=i.getImageData(0,0,wt,wt),d=r.getImageData(0,0,wt,wt).data;for(let p=0;p<wt*wt;p++)f.data[p*4+3]=128+(d[p*4]>>1);i.putImageData(f,0,0);let h=new De(e);return h.colorSpace=Qt,h.wrapS=h.wrapT=we,h.anisotropy=8,h.name="win:"+s+t,h.premultiplyAlpha=!1,h}function Ol(s){let t=Dd[s];return{winBays:4,winStoreys:4,winLit:t.lit,winBlind:t.blind,winDepth:t.depth}}function Xo(s){let t=0;for(let e=0;e<s.length-1;e++)t+=s[e][0]*s[e+1][1]-s[e+1][0]*s[e][1];return t/2}var ut=(s,t,e=0)=>Math.abs(Math.sin(s*12.9898+t*78.233+e*37.719)*43758.5453)%1;function qo(s,t,e,n,i){let r=s.slice(0,-1),o=[],a=c=>(c[0]-t)*n+(c[1]-e)*i;for(let c=0;c<r.length;c++){let u=r[c],l=r[(c+1)%r.length],f=a(u),d=a(l);if(f>=0&&o.push(u),f>=0!=d>=0){let h=f/(f-d);o.push([u[0]+(l[0]-u[0])*h,u[1]+(l[1]-u[1])*h])}}return o.length<3?null:(o.push(o[0]),o)}var hi=[];function Ld(s,t){let e=s.g,n=1e9,i=-1e9;for(let l of e){let f=l[0]*t.tx+l[1]*t.tz;n=Math.min(n,f),i=Math.max(i,f)}if(i-n<8.5)return[s];let r=(()=>{let l=7,f=s.key??String(s.id);for(let d=0;d<f.length;d++)l=l*31+f.charCodeAt(d)|0;return l})(),o=[n],a=n,c=0;for(;;){let l=4.5+3*ut(r*.013,c++,140);if(a+l>i-4)break;a+=l,o.push(a)}o.push(i);let u=[];for(let l=0;l<o.length-1;l++){let f=e;if(f=qo(f,t.tx*o[l],t.tz*o[l],t.tx,t.tz),!f||(f=qo(f,t.tx*o[l+1],t.tz*o[l+1],-t.tx,-t.tz),!f))continue;let d=ut(r*.017,l,141),h=3.05,p=s.h??10,g=Math.max(6.6,Math.min(p+3.2,p+(d<.3?-h:d<.75?0:d<.92?h:-2*h)));u.push({...s,key:(s.key??"o"+s.id)+"#"+l,g:f,h:g})}return u}function Ud(){let s=document.createElement("canvas");s.width=512,s.height=256;let t=s.getContext("2d"),e=Yt(77),n=["#f2f0ea","#b8312a","#1f4f8a","#e8c330","#2f6a3c","#eeeeee","#d8641f","#3a3a3a"];for(let o=0;o<8;o++){let a=o*64;t.fillStyle=n[o],t.fillRect(a+3,2,58,252),t.strokeStyle="rgba(0,0,0,.4)",t.lineWidth=3,t.strokeRect(a+4,3,56,250);let c=o===0||o===5||o===3?"#2a2a2a":"#f4f2ea";t.fillStyle=c;for(let u=18;u<236;u+=30){let l=3+Math.floor(e()*4);for(let f=0;f<l;f++)e()<.5?t.fillRect(a+14+e()*24,u+e()*18,14+e()*14,3):t.fillRect(a+16+e()*28,u+e()*6,3,10+e()*14)}}let i=new De(s);i.colorSpace=Qt;let r=new ce({map:i,roughness:.6,side:xe});return r.userData.weather=.15,r}function Fd(){let e=document.createElement("canvas");e.width=512,e.height=384;let n=e.getContext("2d"),i=Yt(303),r=["#b8312a","#1f4f8a","#2f6a3c","#e8c330","#3a3a3a","#d8641f","#f2f0ea","#6a3a6a"],o=u=>(2-u)*128;{let u=o(0);n.fillStyle="#c8c6c0",n.fillRect(0,u,512,128);for(let l=0;l<4;l++){let f=l*128,d=r[Math.floor(i()*r.length)];n.fillStyle=d,n.fillRect(f+2,u+2,124,22),n.fillStyle=d==="#f2f0ea"||d==="#e8c330"?"#2a2a2a":"#f4f2ea";for(let p=0;p<5+i()*4;p++)n.fillRect(f+10+p*12+i()*3,u+7,8,3),n.fillRect(f+12+p*12,u+9+i()*4,3,8);let h=n.createLinearGradient(0,u+30,0,u+128);h.addColorStop(0,"#8c867a"),h.addColorStop(1,"#5a564e"),n.fillStyle=h,n.fillRect(f+6,u+34,116,90);for(let p=0;p<14;p++)n.fillStyle=`hsl(${i()*360|0},${30+i()*40|0}%,${45+i()*30|0}%)`,n.fillRect(f+10+i()*100,u+60+i()*50,6+i()*10,8+i()*14);if(n.fillStyle="rgba(255,245,225,.5)",n.fillRect(f+6,u+34,116,5),i()<.5){n.fillStyle=d;for(let p=0;p<8;p++)n.fillStyle=p%2?d:"#f2f0ea",n.fillRect(f+6+p*14.5,u+24,14.5,10)}n.fillStyle="#b0b2b4",n.fillRect(f+62,u+34,3,90),n.fillStyle="rgba(255,255,255,.12)",n.fillRect(f+8,u+36,40,86)}}{let u=o(1);n.fillStyle="#c4c8cc",n.fillRect(0,u,512,128);for(let l=0;l<8;l++){let f=l*64,d=n.createLinearGradient(0,u+10,0,u+128);d.addColorStop(0,"#5a5e60"),d.addColorStop(.5,"#8a8274"),d.addColorStop(1,"#4a4844"),n.fillStyle=d,n.fillRect(f+3,u+10,58,116),n.fillStyle="rgba(255,240,210,.55)",n.fillRect(f+3,u+10,58,6),i()<.5&&(n.fillStyle=`rgba(${180+i()*60|0},${170+i()*50|0},${150+i()*40|0},.5)`,n.fillRect(f+8+i()*20,u+70+i()*20,20+i()*20,30)),n.fillStyle="rgba(255,255,255,.12)",n.fillRect(f+3,u+10,58*.4,116)}n.fillStyle="#d0d4d8",n.fillRect(0,u,512,10)}{let u=o(2);n.fillStyle="#b4b2ac",n.fillRect(0,u,512,128);for(let l=0;l<4;l++){let f=l*128,d=i();if(d<.5){n.fillStyle="#a8aaac",n.fillRect(f+6,u+20,116,108);for(let h=u+20;h<u+128;h+=4)n.fillStyle="rgba(0,0,0,.12)",n.fillRect(f+6,h,116,1.5)}else if(d<.8)n.fillStyle="#3a3c3e",n.fillRect(f+40,u+30,44,98),n.fillStyle="#8a8c8e",n.fillRect(f+44,u+34,36,90);else{n.fillStyle="#e8e8e4",n.fillRect(f+30,u+40,34,88),n.fillStyle="#3a6aa8",n.fillRect(f+33,u+44,28,40);for(let h=0;h<6;h++)n.fillStyle=`hsl(${i()*360|0},60%,55%)`,n.fillRect(f+35+h%3*8,u+48+Math.floor(h/3)*14,6,10)}n.fillStyle="rgba(0,0,0,.25)",n.fillRect(f,u+12,128,4)}}let a=new De(e);a.colorSpace=Qt,a.wrapS=we,a.anisotropy=8;let c=new ce({map:a,roughness:.3,metalness:.05,emissive:new Rt(.2,.18,.15),emissiveMap:a});return c.name="lobby",c.userData.weather=0,c}function Bd(s,t,e=!1){let i=document.createElement("canvas");i.width=512,i.height=512;let r=i.getContext("2d"),o=Yt(t),a=512,c=512,u=c/4,l=()=>{let d=o();return d<.2?`rgb(${160+o()*25|0},${166+o()*25|0},${172+o()*25|0})`:`rgb(${108+d*30|0},${116+d*30|0},${124+d*30|0})`};if(s==="glass"){r.fillStyle="#38434b",r.fillRect(0,0,a,c);for(let d=0;d<4;d++)for(let h=0;h<8;h++){let p=h*a/8,g=d*u,_=o();r.fillStyle=`rgb(${52+_*8|0},${63+_*8|0},${72+_*9|0})`,r.fillRect(p+2,g+3,a/8-4,u-6),o()<.015&&(r.fillStyle="rgba(120,124,120,.25)",r.fillRect(p+2,g+3,a/8-4,(u-6)*(.3+o()*.5)))}for(let d=0;d<4;d++)r.fillStyle="rgb(64,74,82)",r.fillRect(0,d*u+u-6,a,4);if(e)for(let d=0;d<4;d++)r.fillStyle="rgb(112,120,126)",r.fillRect(0,d*u+u-7,a,6),r.fillStyle="rgba(30,34,38,.45)",r.fillRect(0,d*u+u-1,a,2);for(let d=0;d<=8;d++)r.fillStyle="rgb(112,120,126)",r.fillRect(d*a/8-3,0,6,c),r.fillStyle="rgba(30,34,38,.5)",r.fillRect(d*a/8+2,0,2,c)}else if(s==="wood"){let d=t%3===0;if(r.fillStyle="#ddd6c8",r.fillRect(0,0,a,c),d)for(let h=0;h<a;h+=6)r.fillStyle="rgba(0,0,0,.08)",r.fillRect(h,0,2,c),r.fillStyle="rgba(255,255,255,.08)",r.fillRect(h+3,0,1,c);else for(let h=0;h<2500;h++)r.fillStyle=`rgba(${o()<.5?"0,0,0":"255,255,255"},${o()*.06})`,r.fillRect(o()*a,o()*c,3,3);for(let h=0;h<4;h++){let p=h*u;for(let g=0;g<4;g++){let _=g*a/4,b=o();if(b<.35){let m=a/4*.6,M=_+(a/4-m)/2,x=p+u*.3,y=u*.35;r.fillStyle="#b4b6b4",r.fillRect(M-3,x-3,m+6,y+6),r.fillStyle=o()<.5?"#c8ccc8":"#8e969c",r.fillRect(M,x,m,y),r.fillStyle="#a2a4a2",r.fillRect(M+m/2-1.5,x,3,y);for(let v=M+6;v<M+m;v+=8)r.fillStyle="rgba(90,90,88,.5)",r.fillRect(v,x,1.5,y);let S=r.createLinearGradient(0,x+y,0,x+y+50);S.addColorStop(0,"rgba(60,56,50,.22)"),S.addColorStop(1,"rgba(60,56,50,0)"),r.fillStyle=S,r.fillRect(M+o()*m,x+y+4,3,50)}else if(b<.6){let m=a/4*.7,M=_+(a/4-m)/2,x=p+u*.12,y=u*.72;r.fillStyle="#a8aaa8",r.fillRect(M-3,x-3,m+6,y+6),r.fillStyle="#6e767c",r.fillRect(M,x,m,y),o()<.6&&(r.fillStyle="rgba(225,220,205,.85)",r.fillRect(M,x,m*.5,y)),r.fillStyle="#9a9c9a",r.fillRect(M+m/2-1.5,x,3,y)}else b<.7&&(r.fillStyle="#8a8c8a",r.fillRect(_+a/8-8,p+u*.3,16,16))}r.fillStyle="rgba(50,46,40,.18)",r.fillRect(0,p+u-4,a,4)}oe(r,a,c,{streaks:.35,stains:.22,cracks:d?0:.15,seed:t+3})}else{let d=s==="tile"?"#d8cfbe":s==="old"?"#d2ccbf":s==="flats"?"#e6e3dc":"#dcd9d2";if(r.fillStyle=d,r.fillRect(0,0,a,c),s==="tile"||s==="old")for(let h=0;h<c;h+=6)r.fillStyle="rgba(0,0,0,.05)",r.fillRect(0,h,a,1);for(let h=0;h<1500;h++)r.fillStyle=`rgba(${o()<.5?"0,0,0":"255,255,255"},${o()*.025})`,r.fillRect(o()*a,o()*c,2,2);for(let h=0;h<4;h++){let p=h*u;if(s==="flats"){r.fillStyle="#8c9196",r.fillRect(0,p+6,a,u-40);for(let g=0;g<4;g++){let _=g*a/4;r.fillStyle=l(),r.fillRect(_+14,p+12,a/4-28,u-56),r.fillStyle="rgba(230,230,225,.8)",r.fillRect(_+a/8-2,p+12,4,u-56),o()<.35&&(r.fillStyle="rgba(235,230,215,.85)",r.fillRect(_+14,p+12,(a/4-28)*.5,u-56)),r.fillStyle="#d9d6ce",r.fillRect(_,p+6,6,u-40)}if(t%2===0){r.fillStyle="rgba(176,192,204,.8)",r.fillRect(0,p+u-36,a,32);for(let g=0;g<8;g++)r.fillStyle="rgba(200,206,210,.9)",r.fillRect(g*a/8,p+u-36,2,32);r.fillStyle="#d4d8dc",r.fillRect(0,p+u-38,a,4)}else r.fillStyle="#f0eee8",r.fillRect(0,p+u-36,a,32);r.fillStyle="rgba(0,0,0,.18)",r.fillRect(0,p+u-36,a,3),r.fillStyle="rgba(0,0,0,.25)",r.fillRect(0,p+u-4,a,4);for(let g=0;g<4;g++)o()<.5&&(r.fillStyle="#cfcdc6",r.fillRect(g*a/4+a/4-46,p+u-58,34,22))}else if(s==="office"){let g=p+u*.28,_=u*.5;r.fillStyle="#b8bdc2",r.fillRect(0,g-3,a,_+6);for(let b=0;b<16;b++)r.fillStyle="rgba(0,0,0,.07)",r.fillRect(b*a/16,p,1.5,g-p-3),r.fillRect(b*a/16,g+_+3,1.5,p+u-g-_-3);r.fillStyle="rgba(0,0,0,.06)",r.fillRect(0,p+(g-p)*.5,a,1.5),r.fillStyle="rgba(20,22,24,.4)",r.fillRect(0,g-3,a,8);for(let b=0;b<8;b++)r.fillStyle=l(),r.fillRect(b*a/8+3,g+5,a/8-6,_-5),o()<.3&&(r.fillStyle="rgba(235,232,222,.75)",r.fillRect(b*a/8+3,g,a/8-6,_*(.15+o()*.5)));r.fillStyle="rgba(255,255,255,.12)",r.fillRect(0,g,a,4),r.fillStyle="rgba(60,55,50,.15)",r.fillRect(0,p+u-5,a,5)}else{for(let g=0;g<4;g++){if(s==="old"&&o()<.1)continue;let _=a/4*.58,b=g*a/4+(a/4-_)/2,m=p+u*.24,M=u*.48;if(r.fillStyle="#a9aca9",r.fillRect(b-4,m-4,_+8,M+8),r.fillStyle=l(),r.fillRect(b,m,_,M),r.fillStyle="#b9bcba",r.fillRect(b+_/2-2,m,4,M),r.fillStyle="rgba(20,22,24,.45)",r.fillRect(b,m,_,M*.16),r.fillRect(b,m,_*.06,M),r.fillStyle="rgba(255,255,255,.35)",r.fillRect(b-5,m+M+4,_+10,4),o()<.3&&(r.fillStyle="rgba(235,230,215,.8)",r.fillRect(b,m,_,M*(.2+o()*.5))),o()<.35)r.fillStyle="#c4c3bd",r.fillRect(b+_+8,m+M*.55,30,20),r.fillStyle="#8a8985",r.fillRect(b+_+10,m+M*.55+4,12,12);else if(o()<.25){r.fillStyle="#c9ccce",r.fillRect(b+_+8,m+M*.2,26,M*.7);for(let x=0;x<M*.7;x+=5)r.fillStyle="rgba(60,62,64,.35)",r.fillRect(b+_+8,m+M*.2+x,26,2)}if(s==="old"&&o()<.3){let x=r.createLinearGradient(0,m+M,0,m+M+40);x.addColorStop(0,"rgba(70,68,64,.12)"),x.addColorStop(1,"rgba(70,68,64,0)"),r.fillStyle=x,r.fillRect(b+o()*_,m+M+8,2,40)}}r.fillStyle="rgba(60,55,50,.12)",r.fillRect(0,p+u-5,a,5)}}oe(r,a,c,{streaks:s==="old"?.25:.08,stains:s==="old"?.15:.04,cracks:0,seed:t+3})}let f=new De(i);return f.colorSpace=Qt,f.wrapS=f.wrapT=we,f.anisotropy=8,f}var Od={glass:[6259844,10269880,12635348,8033960,9085112,5207156,12109004,6851216],office:[14210768,12632771,11843770,13682874,10659498,13025460,12371148,9343636,10261126],flats:[14867661,13944494,12760220,14339768,11707020,9863274,13288118,12634320,9073764,12099724],old:[13944492,12629148,11840670,14208178,10655364,12496534,11975356,10128508,9341574],wood:[14735560,13682876,15525594,11839640,12893876,11048064,14471356,12365984],tile:[13417632,12232330,11179130,13943464,9864306,12759710,11707540,9204322,10783350],panel:[14210778,13289678,12500162,14473424,12106944,13618114,11052724],hotel:[15526630,14868698,14211804,15131352,13488079],grid:[9080466,7238262,10131604,6053988,11053736,8025192],band:[15790318,14869734,14080732,15394526]},zl=[10257778,9073764,8022106,11049094,11839120,9342088,10657946,8157814,12629668,7234138,12104358,9732204],zd={"13101-bldg-9607":{fins:4869716},"13101-bldg-9349":{kind:"panel",tone:4608620},"13101-bldg-8475":{kind:"grid",tone:6975090},"13101-bldg-8174":{kind:"grid",tone:5922402},"13101-bldg-9348":{kind:"grid",tone:7369848},"13101-bldg-8372":{kind:"hotel",tone:15921386},"13101-bldg-9230":{kind:"office",tone:13159116},"13101-bldg-9019":{kind:"office",tone:12370114},"13101-bldg-9315":{kind:"flats",tone:14997700},"13101-bldg-9265":{kind:"flats",tone:14471356},"13101-bldg-9016":{kind:"flats",tone:10124388},"13101-bldg-11664":{kind:"band",tone:15132386},"13101-bldg-11666":{kind:"office",tone:14079698},"13105-bldg-35587":{kind:"old",tone:10521208},"13105-bldg-42":{kind:"old",tone:14734524},"13105-bldg-66002":{kind:"tile",tone:14207148},"13101-bldg-9438":{kind:"old",tone:13945526},"13101-bldg-9380":{kind:"tile",tone:13417634}};function kl(s,t,e,n){let i={};for(let m of["glass","wood",...Wo])for(let M=0;M<3;M++)i[m+M]=[];let r=[],o=[],a=[];hi.length=0;let c=[],u=[],l=s.filter(m=>m.part),f=new Set,d=(m,M)=>{let x=!1;for(let y=0,S=M.length-1;y<M.length;S=y++){let v=M[y],w=M[S];v[1]>m[1]!=w[1]>m[1]&&m[0]<(w[0]-v[0])*(m[1]-v[1])/(w[1]-v[1])+v[0]&&(x=!x)}return x};for(let m of l){let M=0,x=0;for(let y of m.g)M+=y[0],x+=y[1];M/=m.g.length,x/=m.g.length;for(let y of s)!y.part&&Math.abs(y.g[0][0]-M)<300&&Math.abs(y.g[0][1]-x)<300&&d([M,x],y.g)&&f.add(y.id)}if(n.riverside){let m=[];for(let M of s){if(M.part||M.key==="13105-bldg-35587"){m.push(M);continue}let x=0,y=0;for(let v of M.g)x+=v[0],y+=v[1];x/=M.g.length,y/=M.g.length;let S=n.riverside(x,y);S&&(M.h??0)<20?m.push(...Ld(M,S)):m.push(M)}s=m}let h=new Rt,p=0;for(let m of s){if(!m.part&&f.has(m.id))continue;let M=m.g;if(M.length<4)continue;let x=0,y=0;for(let G of M)x+=G[0],y+=G[1];x/=M.length,y/=M.length;let S=Math.hypot(x,y);if(S>n.radius||!n.keep(x,y)||e(x,y))continue;let v=Math.abs(Xo(M));if(v<8)continue;let w=M.map(G=>t.height(G[0],G[1])).sort((G,H)=>G-H),T=w[Math.floor(w.length/4)],A=m.key?(()=>{let G=7;for(let H=0;H<m.key.length;H++)G=G*31+m.key.charCodeAt(H)|0;return G})():0,E=m.key?A*.0137:x,R=m.key?A*.0071:y,N=ut(E,R),C=m.h??(m.lv?m.lv*3.35+1.2:0);C||(C=(v<60?2+Math.floor(N*3):v<250?3+Math.floor(N*5):v<900?5+Math.floor(N*6):6+Math.floor(N*7))*3.3+1);let I=m.mh??(m.ml?m.ml*3.35:0);if(C-I<1)continue;let P=C<20&&v<420?n.riverside?.(x,y)??null:null,L=!!P&&!m.key?.startsWith("13105-bldg-35587"),B=ut(E,R,142)<.42?"old":ut(E,R,143)<.4?"tile":ut(E,R,144)<.6||C>10.5?"flats":"wood";L&&B==="wood"&&(C=Math.min(10,Math.max(6,C)));let X=m.key==="13101-bldg-7903",K=G=>{let H=0;for(let[F,O]of G)if(H+=O,N<H)return F;return G[G.length-1][0]},et=m.key?zd[m.key]:void 0,U=et?.kind??(X?"office":L?B:C>55||C>35&&v>1500?"glass":C>24?K([["office",.28],["band",.18],["grid",.14],["flats",.24],["tile",.16]]):v<200?K([["old",.42],["tile",.25],["flats",.15],["hotel",.18]]):K([["office",.2],["tile",.2],["flats",.2],["old",.15],["panel",.1],["hotel",.1],["grid",.05]])),z=M.slice(0,-1);Xo(M)<0&&(z=[...z].reverse());let yt=m.key==="13101-bldg-11322"||m.key==="13101-bldg-9067",Ct=U==="glass"?yt?2:Math.floor(ut(E,R,8)*2):Math.floor(ut(E,R,8)*3),Wt=U==="glass"?[1.6,3.9]:U==="wood"?[2.6,3.1]:Fl[U],Tt=Wt[1]*(U==="glass"?1:.96+.08*ut(E,R,6)),It=Wt[0]*(U==="glass"?1:.92+.16*ut(E,R,5)),Pt=Math.floor(ut(E,R,4)*4)/4,Ut=Od[U],Ft=Ut[Math.floor(ut(E,R,2)*Ut.length)],Jt={"13101-bldg-8611":5603466,"13101-bldg-11322":6069432,"13101-bldg-9067":12374232,"13101-bldg-9607":3159096,"13101-bldg-9346":3422268};U==="glass"&&m.key&&Jt[m.key]!==void 0&&(Ft=Jt[m.key]),et?.tone!==void 0&&(Ft=et.tone),L&&(Ft=zl[Math.floor(ut(E,R,145)*zl.length)]),X&&(Ft=15131870),h.setHex(Ft).lerp(new Rt(11052188),.1*ut(E,R,3)),U!=="glass"&&!L&&et?.tone===void 0&&!X&&h.multiplyScalar(.86+.08*ut(E,R,171)),U==="wood"&&h.lerp(new Rt(9078139),.12+.2*ut(E,R,3));let Z=new Rt(U==="glass"?5593178:7828332).multiplyScalar(.8+.3*ut(x,y,4)),Y=T+C,ot=T+I-(I>0?0:.5),ht=(G,H,F,O=U,k=h)=>{let q=.01+.03*(Math.abs(Math.sin(x*12.7+y*4.3)*9631.7)%1),$=1-q/(Math.sqrt(v)/2),j=G.map(dt=>[x+(dt[0]-x)*$,y+(dt[1]-y)*$]),J=new Ue;J.moveTo(j[0][0],-j[0][1]);for(let dt of j.slice(1))J.lineTo(dt[0],-dt[1]);let W=new He(J,{depth:F-H,bevelEnabled:!1});W.rotateX(-Math.PI/2),W.translate(0,H,0);let nt=W.attributes.position,tt=W.attributes.normal,Mt=W.attributes.uv;for(let dt=0;dt<nt.count;dt++){let jt=tt.getX(dt),Ht=tt.getZ(dt);if(Math.abs(tt.getY(dt))>.5){Mt.setXY(dt,0,0);continue}let pn=Math.abs(jt)>Math.abs(Ht)?nt.getZ(dt)*Math.sign(jt):-nt.getX(dt)*Math.sign(Ht);Mt.setXY(dt,pn/(It*4)+Pt,(nt.getY(dt)-T-.8)/(Tt*4))}let ct=W.index?W.toNonIndexed():W,at=ct.attributes.position,st=ct.attributes.normal,gt=ct.attributes.uv,xt=[],rt=[],Et=[],Vt=[];for(let dt=0;dt<at.count;dt+=3){let jt=st.getY(dt);if(Math.abs(jt)>.5){if(jt>0)for(let Ht=0;Ht<3;Ht++)Vt.push(at.getX(dt+Ht),at.getY(dt+Ht),at.getZ(dt+Ht));continue}for(let Ht=0;Ht<3;Ht++)xt.push(at.getX(dt+Ht),at.getY(dt+Ht),at.getZ(dt+Ht)),rt.push(st.getX(dt+Ht),st.getY(dt+Ht),st.getZ(dt+Ht)),Et.push(gt.getX(dt+Ht),gt.getY(dt+Ht))}let vt=new Bt;vt.setAttribute("position",new lt(xt,3)),vt.setAttribute("normal",new lt(rt,3)),vt.setAttribute("uv",new lt(Et,2)),vt.setAttribute("color",new lt(new Float32Array(xt.length).map((dt,jt)=>[k.r,k.g,k.b][jt%3]),3)),i[O+Ct].push(vt);let Lt=new Bt;Lt.setAttribute("position",new lt(Vt,3)),Lt.computeVertexNormals(),Lt.setAttribute("color",new lt(new Float32Array(Vt.length).map((dt,jt)=>[Z.r,Z.g,Z.b][jt%3]),3)),Lt.setAttribute("uv",new lt(new Float32Array(Vt.length/3*2),2)),c.push(Lt)},mt=L&&U!=="wood"&&C>9&&v>25&&ut(E,R,146)<.5,Dt=U!=="glass"&&!L&&C>17&&v>150&&!m.part&&ut(E,R,7)<.45;if(Dt){let G=Tt*(1+Math.floor(ut(E,R,9)*2)),H=Math.sqrt(v/Math.PI),F=Math.max(.55,1-1.8/H);ht(z,ot,Y-G),ht(z.map(O=>[x+(O[0]-x)*F,y+(O[1]-y)*F]),Y-G,Y)}else if(mt){let G=1e9;for(let O of z)G=Math.min(G,(O[0]-x)*P.nx+(O[1]-y)*P.nz);let H=1.4+ut(E,R,147)*1.4,F=qo([...z,z[0]],x+P.nx*(G+H),y+P.nz*(G+H),P.nx,P.nz);ht(z,ot,Y-Tt),F&&ht(F.slice(0,-1),Y-Tt,Y)}else ht(z,ot,Y);if(m.key==="13101-bldg-8611"&&!m.part){let G=[74.4,93.6],H=[154.3,121.1],F=H[0]-G[0],O=H[1]-G[1],k=Math.hypot(F,O),q=F/k,$=O/k,j=$,J=-q,W=(gt,xt)=>[G[0]+q*gt+j*xt,G[1]+$*gt+J*xt],nt=gt=>Xo([...gt,gt[0]])<0?[...gt].reverse():gt,tt=20.4,Mt=16.9,ct=new Rt(7236712);ht(nt([W(1,-.5),W(k-1,-.5),W(k-2.5,9),W(2.5,9)]),ot,tt,"band",ct),ht(nt([W(4,9),W(k-4,9),W(k-5,15.5),W(5.5,15.5)]),ot,Mt,"band",ct.clone().multiplyScalar(.9));let at=(gt,xt,rt,Et,Vt,vt,Lt)=>{let dt=new bt(gt,xt,rt);dt.rotateY(Math.atan2(q,$)-Math.PI/2);let[jt,Ht]=W(Et,Vt);dt.translate(jt,vt,Ht),dt.deleteAttribute("uv"),dt.setAttribute("uv",new lt(new Float32Array(dt.attributes.position.count*2),2));let pn=new Rt(Lt);dt.setAttribute("color",new lt(new Float32Array(dt.attributes.position.count*3).map((fi,be)=>[pn.r,pn.g,pn.b][be%3]),3)),u.push(dt.toNonIndexed())};at(k-5,.9,.35,k/2,8.8,tt+.45,10131600),at(k-10,.9,.35,k/2,15.3,Mt+.45,10131600),at(k-6,.5,7.5,k/2,4.6,tt+.25,4866098),at(k-11,.5,5.5,k/2,12.2,Mt+.25,4866098),ht(nt([W(2,0),W(k-2,0),W(k-2,.35),W(2,.35)]),tt,tt+9.5,"glass",new Rt(9069632));let st=Yt(8611);for(let gt of[0,1])for(let xt=4+gt*1.7;xt<k-4;xt+=3+st()*2.2){let rt=gt?6+st()*2:1.5+st()*2.5,[Et,Vt]=W(xt,rt),vt=st();hi.push({x:Et,z:Vt,y:tt+.4,h:4.5+st()*4,w:1.9+st()*1.4,tone:vt<.45?"autumn":vt<.85?"green":"dark"})}for(let gt=3.5;gt<k-3.5;gt+=1.8+st()*1.4){let[xt,rt]=W(gt,7.8+st()*.8),Et=st();hi.push({x:xt,z:rt,y:tt+.3,h:1.3+st()*1.2,w:1.4+st()*1.1,tone:Et<.35?"autumn":Et<.75?"green":"dark"})}for(let gt of[0,1,2])for(let xt=6+gt*.9;xt<k-5;xt+=(gt===1?3.5:1.7)+st()*1.3){let rt=gt===0?10.3+st():gt===1?12+st()*1.5:14.4+st()*.8,[Et,Vt]=W(xt,rt),vt=st(),Lt=gt===1&&st()<.5;hi.push({x:Et,z:Vt,y:Mt+.3,h:Lt?4+st()*2.5:1.1+st()*1.4,w:Lt?1.6+st():1.3+st()*1.2,tone:vt<.4?"autumn":vt<.8?"green":"dark"})}}if(U==="wood"){let G=0,H=0;for(let vt=0;vt<z.length;vt++){let Lt=z[vt],dt=z[(vt+1)%z.length],jt=Math.hypot(dt[0]-Lt[0],dt[1]-Lt[1]);jt>H&&(H=jt,G=vt)}let F=z[G],O=z[(G+1)%z.length],k=(O[0]-F[0])/H,q=(O[1]-F[1])/H,$=-q,j=k,J=1e9,W=-1e9,nt=1e9,tt=-1e9;for(let vt of z){let Lt=(vt[0]-x)*k+(vt[1]-y)*q,dt=(vt[0]-x)*$+(vt[1]-y)*j;J=Math.min(J,Lt),W=Math.max(W,Lt),nt=Math.min(nt,dt),tt=Math.max(tt,dt)}let Mt=.35;J-=Mt,W+=Mt,nt-=Mt,tt+=Mt;let ct=(vt,Lt)=>[x+k*vt[0]+$*vt[1],Lt,y+q*vt[0]+j*vt[1]],at=ut(E,R,60)<.3,st=Math.min(2.2,(tt-nt)*(at?.18:.3)),gt=[],xt=(vt,Lt,dt)=>{gt.push(...vt,...Lt,...dt,...vt,...dt,...Lt)},rt=Y-.1;if(at){let vt=ct([J,nt],rt),Lt=ct([W,nt],rt),dt=ct([W,tt],rt+st),jt=ct([J,tt],rt+st);xt(vt,Lt,dt),xt(vt,dt,jt),xt(ct([J,nt],rt),ct([J,tt],rt),jt),xt(ct([W,nt],rt),dt,ct([W,tt],rt)),xt(ct([J,tt],rt),ct([W,tt],rt),dt),xt(ct([J,tt],rt),dt,jt)}else{let vt=(nt+tt)/2,Lt=ct([J,vt],rt+st),dt=ct([W,vt],rt+st);xt(ct([J,nt],rt),ct([W,nt],rt),dt),xt(ct([J,nt],rt),dt,Lt),xt(ct([W,tt],rt),ct([J,tt],rt),Lt),xt(ct([W,tt],rt),Lt,dt),xt(ct([J,nt],rt),Lt,ct([J,tt],rt)),xt(ct([W,nt],rt),ct([W,tt],rt),dt)}let Et=new Bt;Et.setAttribute("position",new lt(gt,3)),Et.computeVertexNormals(),Et.setAttribute("uv",new lt(new Float32Array(gt.length/3*2),2));let Vt=new Rt([9343636,8224900,10791082,6055536,4869200,7233106,10133148,8022622][Math.floor(ut(E,R,61)*8)]).multiplyScalar(.85+.3*ut(E,R,62));Et.setAttribute("color",new lt(new Float32Array(gt.length).map((vt,Lt)=>[Vt.r,Vt.g,Vt.b][Lt%3]),3)),a.push(Et)}if(S<380&&U!=="glass"&&!m.part&&C<40&&v>40){let G=-1,H=0;for(let F=0;F<z.length;F++){let O=z[F],k=z[(F+1)%z.length],q=k[0]-O[0],$=k[1]-O[1],j=Math.hypot(q,$);if(j<5)continue;let J=$/j,W=-q/j,nt=10-O[0],tt=-8-O[1],Mt=(J*nt+W*tt)/Math.hypot(nt,tt);Mt>G&&(G=Mt,H=F)}if(G>0){let F=z[H],O=z[(H+1)%z.length],k=Math.hypot(O[0]-F[0],O[1]-F[1]),q=(O[0]-F[0])/k,$=(O[1]-F[1])/k,j=$,J=-q,W=(nt,tt,Mt,ct,at,st,gt)=>{let xt=new bt(nt,tt,Mt);xt.rotateY(Math.atan2(q,$)-Math.PI/2),xt.translate(ct,at,st),xt.deleteAttribute("uv"),xt.setAttribute("uv",new lt(new Float32Array(xt.attributes.position.count*2),2));let rt=new Rt(gt);xt.setAttribute("color",new lt(new Float32Array(xt.attributes.position.count*3).map((Et,Vt)=>[rt.r,rt.g,rt.b][Vt%3]),3)),u.push(xt)};for(let nt of[.15+ut(E,R,15)*.2,.6+ut(E,R,16)*.3]){let tt=F[0]+q*k*nt+j*.18,Mt=F[1]+$*k*nt+J*.18;W(.12,C,.12,tt,T+C/2,Mt,ut(E,R,17)<.5?9211014:7237740)}if(ut(E,R,18)<.4&&C<26){let nt=F[0]+q*(k-1.3)+j*1,tt=F[1]+$*(k-1.3)+J*1,Mt=ut(E,R,19)<.5?7305844:9078912,ct=Math.max(1,Math.floor(C/3.1));for(let at=1;at<=ct;at++){let st=T+at*3.1;W(2.4,.12,1.6,nt,st,tt,Mt),W(2.4,1,.06,nt+j*.8,st+.55,tt+J*.8,Mt)}for(let[at,st]of[[-1.15,-.75],[1.15,-.75],[-1.15,.75],[1.15,.75]])W(.1,C,.1,nt+q*at+j*st,T+C/2,tt+$*at+J*st,Mt)}}}if(S<500&&!m.part&&I===0&&U!=="wood"&&!L&&m.key!=="13105-bldg-35587"&&v>(U==="old"?40:80)&&C>6)for(let G=0;G<z.length;G++){let H=z[G],F=z[(G+1)%z.length],O=Math.hypot(F[0]-H[0],F[1]-H[1]);if(O<2.5)continue;let k=(F[0]-H[0])/O,q=(F[1]-H[1])/O,$=q,j=-k,J=U==="glass"?5.5:3.6,W=(H[0]+F[0])/2+$*.08,nt=(H[1]+F[1])/2+j*.08,tt=new Ae(O,J+.6);tt.rotateY(Math.atan2($,j)),tt.translate(W,T-.6+(J+.6)/2,nt);let Mt=U==="glass"||U==="office"||U==="band"||U==="grid"?ut(E,R,80)<.75?1:0:ut(E+G,R,81)<.7?0:ut(E+G,R,82)<.5?2:1,ct=tt.attributes.uv;for(let at=0;at<ct.count;at++)ct.setXY(at,ct.getX(at)*O/12+ut(E+G,R,83),(Mt+ct.getY(at))/3);o.push(tt.toNonIndexed())}if(S<480&&C<45&&U!=="glass"&&!m.part&&ut(E,R,12)<(U==="old"||U==="tile"?.7:.45)){let G=-1,H=0;for(let F=0;F<z.length;F++){let O=z[F],k=z[(F+1)%z.length],q=k[0]-O[0],$=k[1]-O[1],j=Math.hypot(q,$);if(j<4)continue;let J=$/j,W=-q/j,nt=10-O[0],tt=-8-O[1],Mt=(J*nt+W*tt)/Math.hypot(nt,tt);Mt>G&&(G=Mt,H=F)}if(G>.2){let F=z[H],O=z[(H+1)%z.length],k=Math.hypot(O[0]-F[0],O[1]-F[1]),q=(O[0]-F[0])/k,$=(O[1]-F[1])/k,j=$,J=-q,W=Math.min(C-5,3+ut(E,R,13)*5),nt=T+3.2+W/2,tt=F[0]+q*.7+j*.55,Mt=F[1]+$*.7+J*.55,ct=new Ae(.9,W);ct.rotateY(Math.atan2(q,$)),ct.translate(tt,nt,Mt);let at=Math.floor(ut(E,R,14)*8),st=ct.attributes.uv;for(let gt=0;gt<st.count;gt++)st.setXY(gt,(at+st.getX(gt))/8,st.getY(gt));r.push(ct.toNonIndexed())}}if(S<420&&C>10&&C<50&&U!=="glass"&&U!=="wood"&&!m.part&&(ut(E,R,90)<.35||m.key==="13105-bldg-35587")){let G=-1,H=0;for(let F=0;F<z.length;F++){let O=z[F],k=z[(F+1)%z.length],q=k[0]-O[0],$=k[1]-O[1],j=Math.hypot(q,$);if(j<6)continue;let J=$/j,W=-q/j,nt=10-O[0],tt=-8-O[1],Mt=(J*nt+W*tt)/Math.hypot(nt,tt);Mt>G&&(G=Mt,H=F)}if(G>.3){let F=z[H],O=z[(H+1)%z.length],k=Math.hypot(O[0]-F[0],O[1]-F[1]),q=(O[0]-F[0])/k,$=(O[1]-F[1])/k,j=$,J=-q,W=Math.min(k*.5,3+ut(E,R,91)*4),nt=1.1,tt=k*(.3+.4*ut(E,R,92)),Mt=new Ae(nt,W);Mt.rotateZ(Math.PI/2),Mt.rotateY(Math.atan2(j,J)),Mt.translate(F[0]+q*tt+j*.12,Y-1.6,F[1]+$*tt+J*.12);let ct=m.key==="13105-bldg-35587"?0:Math.floor(ut(E,R,93)*8),at=Mt.attributes.uv;for(let st=0;st<at.count;st++)at.setXY(st,(ct+at.getX(st))/8,at.getY(st));r.push(Mt.toNonIndexed())}}if(S<450&&v>40&&!m.part){let G=Math.min(10,2+Math.floor(v/90));for(let H=0;H<G;H++){let F=z[Math.floor(ut(x,y,10+H)*z.length)],O=.25+.5*ut(x,y,20+H),k=x+(F[0]-x)*O,q=y+(F[1]-y)*O,$=H===0&&v>200,j=$?3+ut(x,y,30)*4:.8+ut(x,y,31+H)*1.2,J=$?2.4+ut(x,y,32)*1.5:.7+ut(x,y,33+H)*.6,W=new bt(j,J,$?j*.8:j*.6);W.rotateY(ut(x,y,34)*3),W.translate(k,Y+J/2,q);let nt=new Rt($?10525844:12763320).multiplyScalar(.85+.2*ut(x,y,35+H));W.deleteAttribute("uv"),W.setAttribute("uv",new lt(new Float32Array(W.attributes.position.count*2),2)),W.setAttribute("color",new lt(new Float32Array(W.attributes.position.count*3).map((tt,Mt)=>[nt.r,nt.g,nt.b][Mt%3]),3)),u.push(W)}}let it=(G,H,F,O,k,q,$,j)=>{let J=new bt(G,H,F);J.rotateY($),J.translate(O,k,q),J.deleteAttribute("uv"),J.setAttribute("uv",new lt(new Float32Array(J.attributes.position.count*2),2));let W=j instanceof Rt?j:new Rt(j);J.setAttribute("color",new lt(new Float32Array(J.attributes.position.count*3).map((nt,tt)=>[W.r,W.g,W.b][tt%3]),3)),u.push(J)},$t=(G,H,F,O,k,q)=>{let $=new le(G,G,H,10);$.translate(F,O,k),$.deleteAttribute("uv"),$.setAttribute("uv",new lt(new Float32Array($.attributes.position.count*2),2));let j=new Rt(q);$.setAttribute("color",new lt(new Float32Array($.attributes.position.count*3).map((J,W)=>[j.r,j.g,j.b][W%3]),3)),u.push($.toNonIndexed())};if((S<450||U==="glass"&&S<900)&&!m.part){let G=Dt?z.map(O=>{let k=Math.sqrt(v/Math.PI),q=Math.max(.55,1-1.8/k);return[x+(O[0]-x)*q,y+(O[1]-y)*q]}):z,H=U==="glass"?new Rt(6975604):h.clone().multiplyScalar(.9),F=U==="glass"?2.2:.9+.4*ut(E,R,40);for(let O=0;O<G.length;O++){let k=G[O],q=G[(O+1)%G.length],$=Math.hypot(q[0]-k[0],q[1]-k[1]);$<.5||it($+.2,F,.22,(k[0]+q[0])/2,Y+F/2,(k[1]+q[1])/2,Math.atan2(q[0]-k[0],q[1]-k[1])+Math.PI/2,H)}if(U!=="glass"&&v>40&&v<500&&ut(E,R,41)<.4){let O=x+(ut(E,R,42)-.5)*2,k=y+(ut(E,R,43)-.5)*2;$t(.85,1.5,O,Y+1.2+.75,k,12105390);for(let[q,$]of[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]])it(.1,1.2,.1,O+q,Y+.6,k+$,0,7105640)}if(C>24&&ut(E,R,44)<.35){let O=x+(ut(E,R,45)-.5)*3,k=y+(ut(E,R,46)-.5)*3,q=3+ut(E,R,47)*6;$t(.05,q,O,Y+q/2,k,9079430)}if(U!=="glass"&&S<600&&C<40&&ut(E,R,48)<.2){let O=ut(E,R,49)*3;it(5.5,2.4,.15,x,Y+2.6,y,O,[15263456,12073518,2775690][Math.floor(ut(E,R,50)*3)]);for(let k of[-2.2,0,2.2])it(.12,1.4,.12,x+Math.cos(O)*k,Y+.7,y-Math.sin(O)*k,O,5921366)}}if(et?.fins!==void 0)for(let G=0;G<z.length;G++){let H=z[G],F=z[(G+1)%z.length],O=Math.hypot(F[0]-H[0],F[1]-H[1]);if(O<3)continue;let k=(F[0]-H[0])/O,q=(F[1]-H[1])/O,$=q,j=-k,J=Math.atan2(k,q)-Math.PI/2;for(let W=.75;W<O-.3;W+=1.5)it(.12,C,.55,H[0]+k*W+$*.28,T+C/2,H[1]+q*W+j*.28,J,et.fins)}if(X)for(let G=0;G<z.length;G++){let H=z[G],F=z[(G+1)%z.length],O=Math.hypot(F[0]-H[0],F[1]-H[1]);if(O<3)continue;let k=(F[0]-H[0])/O,q=(F[1]-H[1])/O,$=q,j=-k,J=Math.atan2(k,q)-Math.PI/2;for(let W=.9;W<O-.4;W+=1.8)it(.6,C-1,.8,H[0]+k*W+$*.4,T+(C-1)/2,H[1]+q*W+j*.4,J,15789542)}if(m.key==="13101-bldg-8611"){let G=-1,H=-1;for(let F=0;F<z.length;F++){let O=z[F],k=z[(F+1)%z.length],q=Math.hypot(k[0]-O[0],k[1]-O[1]);if(q<10)continue;let $=(k[1]-O[1])/q,j=-(k[0]-O[0])/q;-$>G&&(G=-$,H=F)}if(H>=0){let F=z[H],O=z[(H+1)%z.length],k=Math.hypot(O[0]-F[0],O[1]-F[1]),q=(O[0]-F[0])/k,$=(O[1]-F[1])/k,j=$,J=-q,W=Math.atan2(q,$)-Math.PI/2,nt=C-1.5;it(k-.4,nt,.3,(F[0]+O[0])/2+j*.2,T+nt/2,(F[1]+O[1])/2+J*.2,W,7238774);for(let tt=1.2;tt<k-1;tt+=1.8)it(.7,nt,.9,F[0]+q*tt+j*.6,T+nt/2,F[1]+$*tt+J*.6,W,15000024);for(let tt of[.5,k-.5])it(1.2,nt+.6,1.1,F[0]+q*tt+j*.6,T+(nt+.6)/2,F[1]+$*tt+J*.6,W,14210508);for(let tt=T+12;tt<T+nt;tt+=34)it(k,.5,1.05,(F[0]+O[0])/2+j*.55,tt,(F[1]+O[1])/2+J*.55,W,14210508)}}if(m.key==="13101-bldg-9348"){let G=Math.min(9,Math.sqrt(v)*.5),H=9,F=5921886;for(let[O,k]of[[-1,-1],[1,-1],[-1,1],[1,1]])it(.18,H,.18,x+O*G/2,Y+H/2,y+k*G/2,0,F);for(let O=Y+1.5;O<=Y+H;O+=1.5){for(let q of[-1,1])it(G,.1,.1,x,O,y+q*G/2,0,F),it(.1,.1,G,x+q*G/2,O,y,0,F);let k=Math.hypot(G,1.5);for(let q of[-1,1]){let $=new bt(.07,k,.07);$.rotateZ(Math.atan2(G,1.5)*(q>0?1:-1)),$.translate(x,O-.75,y+q*G/2),$.deleteAttribute("uv"),$.setAttribute("uv",new lt(new Float32Array($.attributes.position.count*2),2));let j=new Rt(F);$.setAttribute("color",new lt(new Float32Array($.attributes.position.count*3).map((J,W)=>[j.r,j.g,j.b][W%3]),3)),u.push($)}}}if(m.key==="13101-bldg-9349"){let G=[],H=[x,Y+6.5,y];for(let rt=0;rt<z.length;rt++){let Et=z[rt],Vt=z[(rt+1)%z.length];G.push(Et[0],Y,Et[1],Vt[0],Y,Vt[1],H[0],H[1],H[2])}let F=new Bt;F.setAttribute("position",new lt(G,3)),F.computeVertexNormals(),F.setAttribute("uv",new lt(new Float32Array(G.length/3*2),2));let O=new Rt(9212054);F.setAttribute("color",new lt(new Float32Array(G.length).map((rt,Et)=>[O.r,O.g,O.b][Et%3]),3)),a.push(F);let k=0,q=1;for(let rt=0;rt<z.length;rt++){let Et=z[rt],Vt=z[(rt+1)%z.length],vt=Math.hypot(Vt[0]-Et[0],Vt[1]-Et[1]);if(vt<3)continue;let Lt=(Vt[1]-Et[1])/vt;Lt<q&&(q=Lt,k=rt)}let $=z[k],j=z[(k+1)%z.length],J=Math.hypot(j[0]-$[0],j[1]-$[1]),W=(j[0]-$[0])/J,nt=(j[1]-$[1])/J,tt=nt,Mt=-W,ct=Math.atan2(W,nt)-Math.PI/2,at=7314636,st=J*.22,gt=$[0]+W*st+tt*1.1,xt=$[1]+nt*st+Mt*1.1;for(let rt=T+3;rt<Y-.5;rt+=3)it(3.2,.12,2,gt,rt,xt,ct,8225416),it(3.2,1.1,.05,gt+tt*1,rt+.6,xt+Mt*1,ct,at),it(.05,1.1,2,gt+W*1.6,rt+.6,xt+nt*1.6,ct,at),it(.05,1.1,2,gt-W*1.6,rt+.6,xt-nt*1.6,ct,at);for(let[rt,Et]of[[-1.6,-1],[1.6,-1],[-1.6,1],[1.6,1]])it(.12,Y-T,.12,gt+W*rt+tt*Et,T+(Y-T)/2,xt+nt*rt+Mt*Et,ct,at)}if(S<320&&!m.part&&I===0&&C<70&&(U==="office"||U==="tile"||U==="old"||U==="flats"||U==="grid"||U==="hotel")||X){let G=h.clone().lerp(new Rt(15921386),.25),H=h.clone().multiplyScalar(.92);for(let F=0;F<z.length;F++){let O=z[F],k=z[(F+1)%z.length],q=Math.hypot(k[0]-O[0],k[1]-O[1]);if(q<4)continue;let $=(k[0]-O[0])/q,j=(k[1]-O[1])/q,J=j,W=-$,nt=Math.atan2($,j)-Math.PI/2,tt=10-O[0],Mt=-8-O[1];if((J*tt+W*Mt)/Math.hypot(tt,Mt)<-.25)continue;let ct=(gt,xt)=>Math.abs(J)>Math.abs(W)?xt*Math.sign(J):-gt*Math.sign(W),at=ct(O[0],O[1]),st=ct(k[0],k[1]);if(U!=="flats"||ut(E,R,70)<.5){let gt=Math.min(at,st),xt=Math.max(at,st),rt=-Pt*4*It;for(let Et=Math.ceil((gt+.4-rt)/It);Et*It+rt<xt-.4;Et++){let Vt=(Et*It+rt-at)/(st-at)*q;Vt<.4||Vt>q-.4||(X?it(.55,C-.4,.75,O[0]+$*Vt+J*.37,T+(C-.4)/2,O[1]+j*Vt+W*.37,nt,G):it(.32,C-.4,.2,O[0]+$*Vt+J*.1,T+(C-.4)/2,O[1]+j*Vt+W*.1,nt,G))}}if(!X)for(let gt=T+.8+Tt;gt<Y-1.5;gt+=Tt)it(q,.22,.16,(O[0]+k[0])/2+J*.08,gt-.11,(O[1]+k[1])/2+W*.08,nt,H);it(q+.3,.45,.4,(O[0]+k[0])/2+J*.18,Y-.25,(O[1]+k[1])/2+W*.18,nt,G)}}if(S<320&&!m.part&&!L&&(U==="old"||U==="tile"||U==="office"||U==="grid")&&C<45){let G=0;for(let H=0;H<z.length&&G<36;H++){let F=z[H],O=z[(H+1)%z.length],k=Math.hypot(O[0]-F[0],O[1]-F[1]);if(k<4)continue;let q=(O[0]-F[0])/k,$=(O[1]-F[1])/k,j=$,J=-q,W=Math.atan2(q,$)-Math.PI/2,nt=10-F[0],tt=-8-F[1];if((j*nt+J*tt)/Math.hypot(nt,tt)<-.1)continue;let Mt=Math.floor((C-.8)/Tt);for(let ct=1;ct<Mt&&G<36;ct++)for(let at=It*.5;at<k-.6&&G<36;at+=It){if(ut(E+at*1.3,R+ct*2.1+H,176)>.16)continue;let st=F[0]+q*at+j*.22,gt=F[1]+$*at+J*.22,xt=T+.8+ct*Tt-Tt*.08;it(.78,.56,.3,st,xt,gt,W,13289664),it(.7,.04,.45,st+j*.02,xt-.3,gt+J*.02,W,5921366),G++}}}if((U==="flats"||U==="wood")&&S<360&&!m.part){let G=-1,H=0;for(let F=0;F<z.length;F++){let O=z[F],k=z[(F+1)%z.length],q=k[0]-O[0],$=k[1]-O[1],j=Math.hypot(q,$);if(j<(U==="wood"?3:5))continue;let J=$/j,W=-q/j,nt=10-O[0],tt=-8-O[1],Mt=(J*nt+W*tt)/Math.hypot(nt,tt);Mt>G&&(G=Mt,H=F)}if(G>0){let F=z[H],O=z[(H+1)%z.length],k=Math.hypot(O[0]-F[0],O[1]-F[1]),q=(O[0]-F[0])/k,$=(O[1]-F[1])/k,j=$,J=-q,W=Math.atan2(q,$)-Math.PI/2,nt=(F[0]+O[0])/2,tt=(F[1]+O[1])/2,Mt=Math.floor((Y-T)/Tt);for(let ct=1;ct<Mt;ct++){let at=T+.8+ct*Tt;if(U==="wood"){if(ut(E,R+ct,52)<.3)continue;let st=Math.min(k-.6,3.6);it(st,.08,.8,nt+j*.4,at,tt+J*.4,W,9079428),it(st,.05,.05,nt+j*.8,at+.95,tt+J*.8,W,10132632);for(let gt of[-st/2,0,st/2])it(.04,.95,.04,nt+q*gt+j*.8,at+.48,tt+$*gt+J*.8,W,10132632);it(st*.9,.035,.035,nt+j*.55,at+1.75,tt+J*.55,W,13158592),ut(E,R+ct,53)<.6&&it(.75,.55,.28,nt+q*(st/2-.5)+j*.3,at+.32,tt+$*(st/2-.5)+J*.3,W,13947594);continue}it(k-.4,.16,1,nt+j*.5,at,tt+J*.5,W,14210768),it(k-.4,1,.1,nt+j*1,at+.55,tt+J*1,W,h.clone().lerp(new Rt(15789800),.5));for(let st=-k/2+1;st<k/2-1;st+=It){ut(E+st,R+ct,51)<.45&&it(.8,.55,.3,nt+q*st+j*.35,at+.36,tt+$*st+J*.35,W,13684422);let gt=ut(E+st,R+ct,172);if(gt<.3&&S<300){let xt=.5+gt*1.2,rt=.4+ut(E+st,R+ct,173)*.5;it(xt,rt,.04,nt+q*(st+.6)+j*.75,at+1.6-rt/2,tt+$*(st+.6)+J*.75,W,[15263456,11058384,14198952,9079952,3819104,14208176][Math.floor(ut(E+st,R+ct,174)*6)])}else gt<.45&&it(.6,.7,.5,nt+q*(st-.5)+j*.45,at+.43,tt+$*(st-.5)+J*.45,W,[6974576,9075298,4872810][Math.floor(ut(E+st,R+ct,175)*3)])}}}}if(L&&S<420&&U!=="wood"){let G=[15263456,11058384,14198952,9079952,3819104,14208176,15790314,6978138];for(let H=0;H<z.length;H++){let F=z[H],O=z[(H+1)%z.length],k=Math.hypot(O[0]-F[0],O[1]-F[1]);if(k<3)continue;let q=(O[0]-F[0])/k,$=(O[1]-F[1])/k,j=$,J=-q,W=Math.atan2(q,$)-Math.PI/2,nt=-(j*P.nx+J*P.nz),tt=10-F[0],Mt=-8-F[1],ct=(j*tt+J*Mt)/Math.hypot(tt,Mt);if(nt<.5&&ct<.4)continue;let at=(F[0]+O[0])/2,st=(F[1]+O[1])/2,gt=Math.floor((C-.8)/Tt),xt=(rt,Et)=>ut(E+H*3.1,R+rt*1.7,Et);for(let rt=1;rt<=gt-(mt&&nt>.5?1:0);rt++){let Et=T+.8+rt*Tt-Tt+.05;if(rt===1)continue;let Vt=xt(rt,150);if(nt>.5&&Vt<.62){let vt=Math.min(k-.5,2.4+xt(rt,151)*3),Lt=(xt(rt,152)-.5)*(k-vt)*.8,dt=at+q*Lt,jt=st+$*Lt,Ht=.75+xt(rt,153)*.35;it(vt,.14,Ht,dt+j*Ht/2,Et,jt+J*Ht/2,W,10131086);let pn=xt(rt,154)<.45,fi=pn?h.clone().lerp(new Rt(14210252),.4):new Rt(6185054);if(pn)it(vt,1,.06,dt+j*Ht,Et+.55,jt+J*Ht,W,fi);else{it(vt,.05,.06,dt+j*Ht,Et+1.05,jt+J*Ht,W,fi);for(let be=-vt/2;be<=vt/2+.01;be+=.12)it(.025,1,.025,dt+q*be+j*Ht,Et+.55,jt+$*be+J*Ht,W,fi);for(let be of[-1,1])it(.05,1,Ht,dt+q*be*vt/2+j*Ht/2,Et+.55,jt+$*be*vt/2+J*Ht/2,W,fi)}if(xt(rt,155)<.75){let be=vt/2-.5;it(.78,.58,.3,dt+q*be+j*.3,Et+.36,jt+$*be+J*.3,W,13618372)}if(xt(rt,156)<.6){let be=vt*.85,$i=Ht*.55;it(be,.035,.035,dt+j*$i,Et+1.85,jt+J*$i,W,12105904);let ta=2+Math.floor(xt(rt,157)*4);for(let zn=0;zn<ta;zn++){let ea=-be/2+.3+(be-.6)*(zn+.5)/ta,gc=.35+xt(rt+zn,158)*.35,na=.45+xt(rt+zn,159)*.5;it(gc,na,.03,dt+q*ea+j*$i,Et+1.83-na/2,jt+$*ea+J*$i,W,G[Math.floor(xt(rt+zn,160)*G.length)])}}}else if(Vt<.85){let vt=(xt(rt,161)-.5)*(k-1.2);it(.78,.56,.3,at+q*vt+j*.2,Et+.45,st+$*vt+J*.2,W,13289664),it(.7,.04,.4,at+q*vt+j*.22,Et+.15,st+$*vt+J*.22,W,6974054)}}if(nt>.5||ct>.6){let rt=(ut(E+H,R,162)-.5)*(k-.6);if(it(.1,C-.4,.1,at+q*rt+j*.1,T+(C-.4)/2,st+$*rt+J*.1,W,9079428),it(.06,C*.6,.06,at+q*(rt+.25)+j*.08,T+C*.3,st+$*(rt+.25)+J*.08,W,10127978),ut(E+H,R,163)<.35&&k>3.5){let Et=new Ae(.55,1.4+ut(E+H,R,164)*1.2);Et.rotateZ(Math.PI/2),Et.rotateY(Math.atan2(j,J)),Et.translate(at+q*(-rt*.5)+j*.08,T+3.4+ut(E+H,R,165)*1.5,st+$*(-rt*.5)+J*.08);let Vt=Math.floor(ut(E+H,R,166)*8),vt=Et.attributes.uv;for(let Lt=0;Lt<vt.count;Lt++)vt.setXY(Lt,(Vt+vt.getX(Lt))/8,vt.getY(Lt));r.push(Et.toNonIndexed())}}}if(mt){let H=1e9,F=0;for(let at=0;at<z.length;at++){let st=z[at],gt=z[(at+1)%z.length];if(Math.hypot(gt[0]-st[0],gt[1]-st[1])<2)continue;let rt=((st[0]+gt[0])/2-x)*P.nx+((st[1]+gt[1])/2-y)*P.nz;rt<H&&(H=rt,F=at)}let O=z[F],k=z[(F+1)%z.length],q=Math.hypot(k[0]-O[0],k[1]-O[1]),$=(k[0]-O[0])/q,j=(k[1]-O[1])/q,J=j,W=-$,nt=Math.atan2($,j)-Math.PI/2,tt=(O[0]+k[0])/2,Mt=(O[1]+k[1])/2,ct=Y-Tt;it(q,.05,.05,tt+J*.1,ct+1.1,Mt+W*.1,nt,6974570);for(let at=-q/2;at<=q/2;at+=1.2)it(.04,1.1,.04,tt+$*at+J*.1,ct+.55,Mt+j*at+W*.1,nt,6974570);ut(E,R,167)<.5&&it(.9,.6,.35,tt+$*q*.25+J*.6,ct+.3,Mt+j*q*.25+W*.6,nt,13158078)}if(ut(E,R,168)<.45&&v>30){let F=(ut(E,R,169)-.5)*2,O=(ut(E,R,170)-.5)*2;it(2.2,2.5,2.2*1.2,x+F,Y+1.25,y+O,Math.atan2(P.tx,P.tz),h.clone().multiplyScalar(.92))}}p++}let g=new se,_=(m,M)=>{for(let x=0;x<m.length;x+=500){let y=Tn(m.slice(x,x+500).map(v=>v.index?v.toNonIndexed():v),!1);if(!y)continue;let S=new kt(y,M);S.castShadow=!0,S.receiveShadow=!0,g.add(S)}};["glass","wood",...Wo].forEach((m,M)=>{for(let x=0;x<3;x++){if(!i[m+x].length)continue;let y=m==="glass"||m==="wood"?Bd(m,11+M*7+x*101,m==="glass"&&x===2):Bl(m,11+M*7+x*101),S=new ce({vertexColors:!0,map:y,roughness:m==="glass"?.06:.85,metalness:m==="glass"?.75:0});S.name="facade_"+m,S.userData.weather=m==="wood"?.45:m==="old"?.15:m==="tile"?.1:.06,m!=="glass"&&m!=="wood"&&Object.assign(S.userData,Ol(m)),_(i[m+x],S)}});{let m=new ce({vertexColors:!0,roughness:.75,metalness:.15,side:xe});m.userData.weather=.8,_(a,m)}_(r,Ud()),_(o,Fd());{let m=new ce({vertexColors:!0,roughness:.9});m.userData.weather=.3,_(c,m)}{let m=new ce({vertexColors:!0,roughness:.7,metalness:.1});m.userData.weather=.15,_(u,m)}return console.log("town:",p,"buildings"),g}function Gl(){let s=new se,t=de("#b3aea4"),e=de("#8f8a82",!1),n=St(14868698,{map:"asphalt_02",rough:.9}),i=de("#8a857c"),r=new Map,o=(l,f,d,h,p,g,_)=>{let b=new bt(Math.abs(p-f),Math.abs(g-d),Math.abs(_-h),Math.max(1,Math.ceil(Math.abs(p-f)/3)),1,Math.max(1,Math.ceil(Math.abs(_-h)/3)));b.translate((f+p)/2,(d+g)/2,(h+_)/2);let m=b.attributes.position,M=b.attributes.normal,x=b.attributes.uv;for(let S=0;S<m.count;S++){let v=Math.abs(M.getY(S)),w=Math.abs(M.getX(S));x.setXY(S,(v>.5?m.getX(S):w>.5?m.getZ(S):m.getX(S))/3,(v>.5?m.getZ(S):m.getY(S))/3)}let y=r.get(l);y||(y=[],r.set(l,y)),y.push(b.toNonIndexed())},a=Kt.z0-14,c=Kt.z1+4;o(e,Kt.x0,ue-1.6,a,Kt.x1,ue-.25,c),o(n,Kt.x0+3.6,ue-.3,a,Kt.x1-3.6,ue-.1,c);for(let[l,f]of[[Kt.x0,Kt.x0+3.6],[Kt.x1-3.6,Kt.x1]])o(i,l,ue-.3,a,f,ue,c);for(let l of[Kt.x0+.15,Kt.x1-.15]){o(t,l-.22,ue,a,l+.22,ue+.35,c),o(t,l-.25,ue+.95,a,l+.25,ue+1.18,c);for(let f=a+.6;f<c;f+=1.25)o(t,l-.16,ue+.35,f-.18,l+.16,ue+.95,f+.18);for(let f=a+4;f<c;f+=18)o(t,l-.4,ue,f-.45,l+.4,ue+1.5,f+.45)}let u=St(3092787,{rough:.5,metal:.5});for(let l=a+4;l<c;l+=36)for(let f of[Kt.x0+.15,Kt.x1-.15]){let d=new le(.09,.12,4.2,8);d.translate(f,ue+1.5+2.1,l);let h=r.get(u);h||(h=[],r.set(u,h)),h.push(d.toNonIndexed());let p=new bt(.5,.5,.5);p.translate(f,ue+5.9,l),h.push(p.toNonIndexed())}{let h=te+3.2,p=[],g=[],_=[],b=32;for(let x=0;x<=b;x++){let y=x/b,S=0-64/2+64*y,v=h+11*(1-Math.pow(2*y-1,2));for(let w of[Kt.x0+.6,Kt.x1-.6])p.push(w,v,S),_.push(w/3,S/3)}for(let x=0;x<b;x++){let y=x*2,S=y+1,v=y+2,w=y+3;g.push(y,v,S,S,v,w)}let m=new Bt;m.setAttribute("position",new lt(p,3)),m.setAttribute("uv",new lt(_,2)),m.setIndex(g),m.computeVertexNormals();let M=t.clone();M.side=xe,s.add(new kt(m,M));for(let x of[Kt.x0+.6,Kt.x1-.6])for(let y=0;y<b;y++){let S=(y+.5)/b,v=0-64/2+64*S,w=h+11*(1-Math.pow(2*S-1,2));o(t,x-.5,w-1.2,v-64/b/2-.05,x+.5,w+.3,v+64/b/2+.05),y%3===1&&w<ue-3&&o(t,x-.45,w,v-.5,x+.45,ue-1.6,v+.5)}for(let x of[0-64/2,0+64/2])o(e,Kt.x0,te-1,x-3,Kt.x1,ue-1.6,x+3)}for(let[l,f]of r)Xe(s,l,f,400);return s.traverse(l=>{l instanceof kt&&(l.castShadow=!0,l.receiveShadow=!0)}),Qr(-(Kt.z1+4),Kt.x0+.5,-(Kt.z0-14),Kt.x1+.1,ue),s}var Yo={kept:0,dropped:0,trees:[]},Vl=new Map;function kd(s){let t=Vl.get(s);if(t)return t;let e={r:s>>16&255,g:s>>8&255,b:s&255};return t=ne(128,128,(n,i,r)=>{let o=Yt(77);n.clearRect(0,0,i,r);for(let a=0;a<22;a++){let c=14+o()*100,u=14+o()*100;for(let l=0;l<11;l++){let f=c+(o()-.5)*22,d=u+(o()-.5)*22,h=2.6+o()*2.2,p=.8+o()*.35;n.fillStyle=`rgb(${Math.min(255,e.r*p)|0},${Math.min(255,e.g*p)|0},${Math.min(255,e.b*p)|0})`;for(let g=0;g<5;g++){let _=g*1.2566+o()*.3;n.beginPath(),n.arc(f+Math.cos(_)*h*.7,d+Math.sin(_)*h*.7,h*.62,0,7),n.fill()}n.fillStyle="rgba(200,90,120,.55)",n.beginPath(),n.arc(f,d,h*.3,0,7),n.fill()}}},{rough:.9}),t.alphaTest=.5,t.side=xe,t.userData.organic=!0,t.userData.gain=1.35,t.map.generateMipmaps=!1,t.map.minFilter=tn,Vl.set(s,t),t}function Gd(){let s=ne(256,128,(t,e,n)=>{let i=Yt(31);t.clearRect(0,0,e,n);for(let r=0;r<900;r++){let o=i()*e,a=(i()+i()+i())/3,c=a*n,u=1.6+i()*1.6,l=.82+i()*.3;t.fillStyle=`rgb(${Math.min(255,206*l)|0},${Math.min(255,158*l)|0},${Math.min(255,172*l)|0})`,t.beginPath(),t.ellipse(o,c,u,u*.6,i()*3.14,0,7),t.fill()}},{rough:.85});return s.alphaTest=.5,s.side=xe,s.map.generateMipmaps=!1,s.map.minFilter=tn,s}function Vd(){let s=ne(256,256,(t,e,n)=>{let i=Yt(43);t.clearRect(0,0,e,n);let r=Array.from({length:5},()=>({x:e*(.3+i()*.4),y:n*(.3+i()*.4),R:e*(.14+i()*.14)})),o=(a,c)=>{let u=0;for(let l of r){let f=Math.hypot(a-l.x,c-l.y)/l.R;u=Math.max(u,Math.exp(-f*f*1.4))}return u};for(let a=0;a<12e3;a++){let c=i()*e,u=i()*n,l=o(c,u);if(i()>l*.62+.035)continue;let f=1.3+i()*1.3,d=.74+i()*.3-.1*(1-l);t.fillStyle=`rgb(${Math.min(255,210*d)|0},${Math.min(255,164*d)|0},${Math.min(255,176*d)|0})`,t.beginPath(),t.ellipse(c,u,f,f*.62,i()*3.14,0,7),t.fill()}},{rough:.85});return s.alphaTest=.5,s.side=xe,s.map.generateMipmaps=!1,s.map.minFilter=tn,s}function Hd(s,t,e){let n=[],i=Yt(57),r=[],o=(c,u,l,f,d,h,p)=>{let g=new Ae(h,p);g.rotateX(-Math.PI/2),g.rotateY(-Math.atan2(d,f)),g.translate(c,u,l),g.userData.keepUV=!0;let _=g.attributes.normal;for(let b=0;b<_.count;b++)_.setXYZ(b,0,1,0);r.push(g)},a=(c,u,l,f,d,h)=>{o(c,te+.02,u,l,f,d,h),n.push(r.pop())};for(let[c,u]of[[t.riverN,t.riverS],[t.riverS,t.riverN]]){let l=c.project(-40,-10).s,f=c.project(260,140).s;for(let d=Math.min(l,f);d<Math.max(l,f);d+=1.2+i()*1.8){if(Math.sin(d*.11+c.len)*.5+.5<.25)continue;let h=c.at(d),p=h.dz,g=-h.dx,_=u.project(h.x+p*3,h.z+g*3).dist<u.project(h.x-p*3,h.z-g*3).dist?1:-1,b=.6+i()*2.6,m=(i()-.5)*.5,M=Math.cos(m),x=Math.sin(m);i()<.35||a(h.x+p*b*_,h.z+g*b*_,h.dx*M-h.dz*x,h.dz*M+h.dx*x,1.6+i()*2.4,.9+i()*1.1)}}{let c=t.riverN,u=c.project(-40,-10).s,l=c.project(260,140).s;for(let f=0;f<45;f++){let d=Math.min(u,l)+i()*Math.abs(l-u),h=c.at(d),p=t.riverS.project(h.x,h.z).dist,g=h.dz,_=-h.dx,b=t.riverS.project(h.x+g*3,h.z+_*3).dist<p?1:-1,m=.15+i()*.7,M=h.x+g*p*m*b,x=h.z+_*p*m*b,y=i()<.35?2:1;for(let S=0;S<y;S++){let v=(i()-.5)*.7,w=Math.cos(v),T=Math.sin(v),A=.8+i()*1.4;a(M+(i()-.5)*1.6*S,x+(i()-.5)*1.6*S,h.dx*w-h.dz*T,h.dz*w+h.dx*T,A*(1.6+i()*.8),A)}}}for(let[c,u]of[[t.sotobori,7.3],[t.sotobori,-7.3],[t.riverN,17.4]]){let l=c.offset(u,2);for(let f=0;f<l.len;f+=1.5){let d=l.at(f);if(d.x<-60||d.x>260||Math.abs(d.z)>200||i()<.3)continue;let h=c===t.sotobori&&t.sbY&&d.x>-15&&d.x<85?t.sbY(d.x,d.z):e.height(d.x,d.z);o(d.x,h+.09,d.z,d.dx,d.dz,1.6,.25+i()*.2)}}ri(s,Gd(),r),ri(s,Vd(),n)}function Hl(s,t,e=()=>!0){let n=Yt(91),i=[],r=s.riverN.offset(19,2);for(let m=r.project(-60,-50).s;m<r.project(330,120).s;m+=13+n()*9){let M=r.at(m);i.push({x:M.x,z:M.z,h:7+n()*3,w:2.3+n()*1.1,tone:n()<.3?"autumn":"green"})}{let m=s.sotobori.offset(9.8,2);for(let M=m.project(-10,-40).s;M<m.len;M+=12+n()*6){let x=m.at(M);if(x.x>330)break;i.push({x:x.x,z:x.z,h:7+n()*3,w:2.3+n()*1.1,tone:n()<.3?"autumn":"green"})}}for(let m=-5;m<110;m+=3.2)for(let M=-45;M<30;M+=3.2){let x=m+(n()-.5)*2.4,y=M+(n()-.5)*2.4,S=s.maruB.project(x,y),v=s.maruA.project(x,y),w=s.sotobori.project(x,y);if(S.dist>40||w.dist>40)continue;let T=Math.min(Math.abs(v.lat),Math.abs(S.lat))>4.5&&S.lat>0==v.lat>0,A=s.riverN.project(x,y);if(!T||w.lat>-6.5||A.lat<1.5||t.height(x,y)<4.5)continue;let E=n()<.12;i.push({x,z:y,h:E?6+n()*4:1.4+n()*1.8,w:E?2.6+n()*1.5:1.4+n()*1.4,tone:n()<.2?"autumn":E?"green":"dark"})}let o=s.maruB.offset(7,2);for(let m=o.project(40,-14).s;m<o.project(75,25).s;m+=9+n()*8){let M=o.at(m);i.push({x:M.x,z:M.z,h:1.2+n()*1.5,w:1.5+n()*1.5,tone:n()<.25?"autumn":"dark"})}for(let[m,M]of[[-30,62],[-18,66],[40,70],[70,78],[100,92]])i.push({x:m,z:M,h:7+n()*4,w:3+n()*2,tone:"green"});for(let[m,M,x,y,S]of[[85,-6,10,3.6,"green"],[66,-12,8,3.6,"autumn"]]){let v=null,w=1e9;for(let T=-12;T<=12;T+=1.5)for(let A=-12;A<=12;A+=1.5){let E=Math.hypot(T,A);E<w&&e(m+T,M+A,1.5)&&(w=E,v=[m+T,M+A])}v&&i.push({x:v[0],z:v[1],h:x,w:y,tone:S})}let a=i.length;for(let m=i.length-1;m>=0;m--)e(i[m].x,i[m].z,1)||i.splice(m,1);if(fn==="spring")for(let m of i){let M=Math.abs(Math.sin(m.x*12.9898+m.z*78.233)*43758.5453)%1;m.h>=5&&m.tone!=="autumn"&&M<.4&&!(Math.abs(m.x-85)<13&&Math.abs(m.z+6)<13)&&(m.tone="autumn")}i.push(...hi);{let m=s.riverN,M=m.project(14,-28).s,x=m.project(72,0).s;for(let y=Math.min(M,x);y<Math.max(M,x);y+=2.5+n()*4){let S=m.at(y),v=S.dz,w=-S.dx,T=Math.min(s.maruA.project(S.x,S.z).dist,s.maruB.project(S.x,S.z).dist),A=Math.max(1.2,Math.min(13,T-2.2)),E=.15+n()*.7,R=n()<.25;i.push({x:S.x+v*A*E,z:S.z+w*A*E,y:4.64+(At-.42-4.64)*E,h:R?1.6+n()*1.2:.6+n()*.7,w:R?1.6+n()*1.2:.8+n()*.8,tone:n()<.15?"autumn":n()<.6?"dark":"green"})}}Yo.kept=i.length,Yo.dropped=a-i.length,Yo.trees=i.map(m=>[m.x,m.z]);let c=[[],[],[],[]],u=[[],[],[],[]],l=[],f=new le(.09,.16,1,6);f.translate(0,.5,0);let d=new Ae(1,1);d.userData.keepUV=!0;for(let m of i){let M=m.y!==void 0?m.y:m.x>-12&&m.x<82&&m.h<7?At-.4+Math.max(0,t.height(m.x,m.z)-At)*.5:t.height(m.x,m.z);l.push(Nn(f,m.x,M,m.z,1.6,m.h*.55,1.6));let x=fn==="spring",y=m.tone==="autumn"&&(!x||m.h>=5)?u:c;if(m.h>=5){let v=m.w,w=m.h*.62,T=M+m.h-w*.55,A=m.x,E=m.z,R=x?m.tone==="autumn"?1.05:.8:m.tone==="autumn"?.6:1,N=Math.round(v*v*w*5.5*R),C=new D(.45,.75,.48).normalize();if(x&&m.tone==="autumn"){let I=Math.round(11+v*1.8),P=Math.max(8,Math.round(N*1.5/I));for(let L=0;L<I;L++){let B=n()*6.283,V=-.35+n()*1.25,X=Math.sqrt(Math.max(0,1-V*V)),K=.62+n()*.3,et=Math.cos(B)*X*K,U=Math.min(.95,V)*K,z=Math.sin(B)*X*K,yt=A+et*v,Ct=T+U*w*.55,Wt=E+z*v,Tt=v*(.28+n()*.14),It=new D(et,U*1.3+.15,z).normalize();{let Pt=M+m.h*.42,Ut=A+et*v*.5+(n()-.5)*.6,Ft=Pt+(Ct-Pt)*.55+(n()-.2)*.5,Jt=E+z*v*.5+(n()-.5)*.6;for(let[Z,Y,ot,ht,mt,Dt,it,$t]of[[A,Pt,E,Ut,Ft,Jt,.1,.065],[Ut,Ft,Jt,yt,Ct-Tt*.2,Wt,.065,.03]]){let G=Math.hypot(ht-Z,mt-Y,Dt-ot),H=new le($t,it,G,5);H.translate(0,G/2,0),H.applyQuaternion(new fe().setFromUnitVectors(new D(0,1,0),new D(ht-Z,mt-Y,Dt-ot).normalize())),H.translate(Z,Y,ot),l.push(H)}}for(let Pt=0;Pt<P;Pt++){let Ut=new D(n()*2-1,n()*2-1,n()*2-1);if(Ut.lengthSq()>1||Ut.lengthSq()<.001){Pt--;continue}Ut.normalize();let Ft=Math.pow(n(),.3),Jt=yt+Ut.x*Tt*Ft,Z=Ct+Ut.y*Tt*.78*Ft,Y=Wt+Ut.z*Tt*Ft,ot=Ut.clone().multiplyScalar(.65).add(It.clone().multiplyScalar(.45)).add(new D(0,.12,0)).normalize(),ht=ot.dot(C),mt=Ut.y*.55+Ut.dot(C)*.35+It.dot(C)*.35,Dt=Ft<.4||mt<-.3?0:mt<.05?1:mt<.35?2:3,it=.38+n()*.28;for(let $t of[0,1.5708]){let G=Nn(d,Jt,Z,Y,it,it,it,n()*6.283+$t,(n()-.5)*1.4,(n()-.5)*1.4),H=G.attributes.normal;for(let F=0;F<H.count;F++)H.setXYZ(F,ot.x,ot.y,ot.z);y[Dt].push(G)}}}l.push(Nn(f,m.x,M+m.h*.3,m.z,1.3,m.h*.25,1.3));continue}for(let I=0;I<N;I++){let P=n()*6.283,L=1-n()*1.75,B=Math.sqrt(Math.max(0,1-L*L)),V=.86+.14*Math.sin(P*3+m.x)*Math.cos(L*4+m.z),X=Math.pow(n(),.35),K=(.55+.45*X)*V,et=Math.cos(P)*B*K,U=L*K,z=Math.sin(P)*B*K,yt=A+et*v,Ct=T+U*w*.55,Wt=E+z*v,Tt=new D(et,U*1.3+.15,z).normalize(),It=Tt.dot(C),Pt=X<.55?0:It<-.1?1:It<.45?2:3,Ut=.55+n()*.45;for(let Ft of[0,1.5708]){let Jt=Nn(d,yt,Ct,Wt,Ut,Ut,Ut,n()*6.283+Ft,(n()-.5)*1.4,(n()-.5)*1.4),Z=Jt.attributes.normal;for(let Y=0;Y<Z.count;Y++)Z.setXYZ(Y,Tt.x,Tt.y,Tt.z);y[Pt].push(Jt)}}for(let I=0;I<6;I++){let P=n()*6.283,L=v*(.4+n()*.35),B=w*(.2+n()*.3),V=Math.hypot(L,B),X=new le(.05,.11,V,5);X.translate(0,V/2,0),l.push(Nn(X,m.x,M+m.h*.42,m.z,1,1,1,-P,-Math.atan2(L,B)))}continue}let S=3+Math.floor(n()*3);for(let v=0;v<S;v++){let w=n()*6.283,T=m.w*(.2+n()*.4),A=m.x+Math.cos(w)*T,E=m.z+Math.sin(w)*T,R=M+m.h*(.3+n()*.4),N=m.w*(.4+n()*.3),C=m.h*(.4+n()*.3);_l(y,n,A,R-C*.3,E,N,C,N*(.7+n()*.5))}}let h=new se,p=fn==="spring",g=p?[3031584,4743722,6718522,8823372]:[2372380,3821354,5203510,6781002],_=[4863526,7228464,9070136,8024134],b=[9664126,13149874,15255764,16312558];return c.forEach((m,M)=>ri(h,Lo(g[M]),m)),u.forEach((m,M)=>ri(h,p?kd(b[M]):Lo(_[M]),m)),ri(h,new ce({color:3879208,roughness:.9}),l),p&&Hd(h,s,t),h.traverse(m=>{m instanceof kt&&(m.castShadow=!0,m.receiveShadow=!0)}),h}var as={trunk:15,primary:14,secondary:12,tertiary:9,unclassified:6,residential:5.5,living_street:4.5,service:3.5,pedestrian:5};function Wl(s,t,e,n){let i=new se,r=St(15658214,{map:"asphalt_02",rough:.92}),o=St(12434098,{rough:.8}),a=St(14211282,{rough:.5,metal:.3}),c=[],u=[],l=[],f=[],d=[];for(let h of s.roads){let p=as[h.k];if(!p||h.bridge)continue;let g=(h.id===254325088?t.sotobori.pts:h.g).filter(y=>Math.hypot(y[0],y[1])<700);if(g.length<2)continue;let _=new Be(g);if(_.len<4)continue;let b=h.id===254325088,m=y=>{let S=_.at(y),v=e.height(S.x,S.z);return(b&&S.x>-15&&S.x<85?t.sbY(S.x,S.z):v)+.06},M=-1,x=y=>{if(M>=0&&y-M>2){if(c.push(Ot(_,[[p/2,0],[-p/2,0]],m,{s0:M,s1:y,step:3,tile:6})),p>=9)for(let S of[p/2-.4,-(p/2-.4)])u.push(Ot(_,[[S+.08,.01],[S-.08,.01]],m,{s0:M,s1:y,step:3}));if(p>=8)for(let S=M+2;S+5<y;S+=10)u.push(Ot(_,[[.07,.012],[-.07,.012]],m,{s0:S,s1:S+5,step:2.5}));if(p>=6)for(let S of[1,-1]){let v=S*p/2,w=S>0?[[v+.22,-.05],[v+.22,.15],[v,.15],[v,-.05]]:[[v,-.05],[v,.15],[v-.22,.15],[v-.22,-.05]];f.push(Ot(_,w,m,{s0:M,s1:y,step:3}))}for(let S=M+7;S<y;S+=23+S*7.3%11){let v=_.at(S),w=(S*3.1%1-.5)*p*.5,T=new le(.32,.32,.02,14);T.translate(v.x+v.dz*w,m(S)+.012,v.z-v.dx*w),d.push(T.toNonIndexed())}if(p>=6){for(let[S,v]of[[M,1],[y,-1]])if(!(y-M<30))for(let w=-p/2+.6;w<p/2-.5;w+=.9)u.push(Ot(_,[[w+.225,.013],[w-.225,.013]],m,{s0:S+v*3.5-1.5,s1:S+v*3.5+1.5,step:1.5}))}}M=-1};for(let y=0;y<=_.len;y+=2){let S=_.at(y);n(S.x,S.z)?x(y):M<0&&(M=y)}x(_.len);for(let y=0;y<=_.len;y+=2){let S=_.at(y);if(Math.hypot(S.x,S.z)>300||n(S.x,S.z))continue;let v=Math.min(p,8)/2,w=h.id===254325088&&S.x>-15&&S.x<85?t.sbY(S.x,S.z):e.height(S.x,S.z);Qr(-S.z-v,S.x-v,-S.z+v,S.x+v,w)}}{let h=t.riverN.offset(13.5,2),p=h.project(-60,-40).s,g=h.project(-8,-40).s,_=b=>{let m=h.at(b);return e.height(m.x,m.z)};for(let b of[.75,.4])l.push(Ot(h,[[.04,b-.05],[.04,b+.05],[-.04,b+.05],[-.04,b-.05]],_,{s0:p,s1:g,step:2,closed:!0}));for(let b of Oe(h,2,p,g)){let m=new bt(.08,.85,.08);m.translate(b.x,_(b.s)+.42,b.z),l.push(m.toNonIndexed())}}return Xe(i,r,c,300),Xe(i,o,u,300),Xe(i,a,l,300),Xe(i,St(10262672,{rough:.8}),f,300),Xe(i,St(3815734,{rough:.6,metal:.4}),d,300),i.traverse(h=>{h instanceof kt&&(h.receiveShadow=!0,h.castShadow=!1)}),i}var Xl={jr:[[1.36,.98],[1.42,1.1],[1.468,1.45],[1.475,1.9],[1.466,2.5],[1.44,3],[1.39,3.22],[1.28,3.4],[1.08,3.53],[.7,3.62],[.3,3.66],[0,3.67]],maru:[[1.34,.98],[1.38,1.08],[1.395,1.5],[1.398,2.4],[1.385,2.95],[1.34,3.18],[1.22,3.34],[1,3.44],[.6,3.5],[.25,3.53],[0,3.535]]},ql={jr:3.22,maru:3.18},$o={jr:1.475,maru:1.398},Yl=s=>s==="maru"?Xl.maru:Xl.jr,Vi=s=>s==="maru"?"maru":"jr";function $l(s){let t=0;for(let e=1;e<s.length;e++)t+=Math.hypot(s[e][0]-s[e-1][0],s[e][1]-s[e-1][1]);return t}function Wd(s){let t=[s[0]];for(let e=1;e<s.length;e++){let[n,i]=s[e-1],[r,o]=s[e],a=Math.max(1,Math.ceil(Math.hypot(r-n,o-i)/.16));for(let c=1;c<=a;c++)t.push([n+(r-n)*c/a,i+(o-i)*c/a])}return t}var Zl={chuo:"#ec6a1c",sobu:"#f5c81a"},Kl=s=>s==="maru"?18:20,Xd=(s,t)=>s==="maru"?t?[-5.9,-.3,4.95]:[-5.9,0,5.9]:[-7,-2.35,2.35,7];function qd(s,t,e){let n=Math.min(1,Math.abs(t)/$o[Vi(s)]);if(s==="maru"){let a=.85*(1-Math.sqrt(Math.max(0,1-n*n))),c=Math.max(0,(e-2.9)/.64),u=.42*(1-Math.sqrt(Math.max(0,1-c*c)));return .62-a-u-Math.max(0,e-1.4)*.07-Math.max(0,1.15-e)*.35}let i=.3*(1-Math.sqrt(Math.max(0,1-Math.pow(n,6))))+.06*n*n,r=Math.max(0,(e-3.2)/.47),o=.28*(1-Math.sqrt(Math.max(0,1-r*r)));return .32-i-o-Math.max(0,e-2)*.12-Math.max(0,1.2-e)*.2}function ls(s,t,e,n,i,r,o,a,c="#0e1113"){n<t&&([t,n]=[n,t]),s.fillStyle=c,s.beginPath(),s.roundRect(t-4*o,e-4*o,n-t+8*o,i-e+8*o,r+3*o),s.fill(),s.save(),s.beginPath(),s.roundRect(t,e,n-t,i-e,r),s.clip();let u=s.createLinearGradient(0,e,0,i);u.addColorStop(0,"#3c464a"),u.addColorStop(.5,"#283034"),u.addColorStop(1,"#1a2124"),s.fillStyle=u,s.fillRect(t,e,n-t,i-e),s.fillStyle="rgba(150,170,175,.32)",s.fillRect(t,e+(i-e)*.2,n-t,(i-e)*.42),s.fillStyle="rgba(255,250,235,.6)",s.fillRect(t,e+2*o,n-t,3.5*o);for(let f=t+7*o;f<n-4*o;f+=13*o)s.fillStyle="rgba(20,22,24,.7)",s.fillRect(f,e+7*o,1.4*o,9*o),s.beginPath(),s.arc(f+.7*o,e+19*o,2.6*o,0,7),s.strokeStyle="rgba(30,30,30,.7)",s.lineWidth=1.1*o,s.stroke();s.fillStyle=a,s.fillRect(t,i-(i-e)*.2,n-t,(i-e)*.2);let l=s.createLinearGradient(t,e,n,i);l.addColorStop(0,"rgba(225,235,242,.34)"),l.addColorStop(.45,"rgba(225,235,242,.08)"),l.addColorStop(.6,"rgba(225,235,242,.16)"),l.addColorStop(1,"rgba(225,235,242,0)"),s.fillStyle=l,s.fillRect(t,e,n-t,i-e),s.restore()}function Yd(s,t){let e=Yl(s),n=$l(e),i=Kl(s),r=s==="maru",o=ne(4096,1024,(a,c,u)=>{let l=c/2048,f=Yt(s.length*13+(t?5:0)),d=v=>{let w=0;for(let T=1;T<e.length;T++){let[A,E]=e[T-1],[R,N]=e[T],C=Math.hypot(R-A,N-E);if(v<=N){w+=C*Math.max(0,Math.min(1,(v-E)/(N-E)));break}w+=C}return u-w/n*u},h=v=>(v/i+.5)*c,p=ql[Vi(s)],g=Xd(s,t),_=r?.64:.67,b=r?"rgba(150,40,50,.8)":s==="chuo"?"rgba(170,60,40,.75)":"rgba(60,90,140,.75)";if(r){let v=a.createLinearGradient(0,d(3.15),0,d(1));v.addColorStop(0,"#d72d24"),v.addColorStop(.55,"#c9261e"),v.addColorStop(1,"#b0201a"),a.fillStyle=v,a.fillRect(0,0,c,u),a.fillStyle="#5a5754",a.fillRect(0,0,c,d(p));for(let w=0;w<300;w++)a.fillStyle=`rgba(60,60,58,${.03+f()*.05})`,a.fillRect(f()*c,f()*d(p),20+f()*200,2+f()*6)}else{let v=a.createLinearGradient(0,d(3.2),0,d(1));v.addColorStop(0,"#d9dcde"),v.addColorStop(.3,"#c6cacd"),v.addColorStop(.48,"#d6d9db"),v.addColorStop(.62,"#bfc3c6"),v.addColorStop(1,"#a9adb0"),a.fillStyle=v,a.fillRect(0,0,c,u);for(let w=0;w<5e3;w++)a.fillStyle=`rgba(${f()<.5?"255,255,255":"70,72,74"},${.025+f()*.045})`,a.fillRect(f()*c,f()*u,40+f()*300,l*.8);for(let w=-i/2+1.6;w<i/2;w+=2.4)a.fillStyle="rgba(60,62,64,.10)",a.fillRect(h(w),d(3.15),1.2*l,d(1.05)-d(3.15));a.fillStyle="#8e9295",a.fillRect(0,0,c,d(p));for(let w=0;w<300;w++)a.fillStyle=`rgba(50,50,48,${.03+f()*.05})`,a.fillRect(f()*c,f()*d(p),20+f()*200,2+f()*6)}a.fillStyle="rgba(30,30,30,.4)",a.fillRect(0,d(p),c,2.5*l);let m=r?2.88:2.86,M=r?1.96:1.92,x=[-i/2+(r?1.75:.7),i/2-(t?r?2.35:2.6:r?1.75:.7)],y=[x[0],...g.flatMap(v=>[v-_-.32,v+_+.32]),x[1]];for(let v=0;v<y.length;v+=2){let w=y[v]+.2,T=y[v+1]-.2;if(T-w<.45)continue;let A=Math.max(1,Math.round((T-w)/1.75));for(let E=0;E<A;E++){let R=w+(T-w)*E/A+(E?.07:0),N=w+(T-w)*(E+1)/A-(E<A-1?.07:0);ls(a,h(R),d(m),h(N),d(M),(r?9:5)*l,l,b)}}for(let v of g){let w=h(v-_),T=h(v+_),A=d(r?3:3.08),E=d(1);if(a.fillStyle=r?"#c4241d":"#bcc0c3",a.fillRect(w,A,T-w,E-A),!r){let R=a.createLinearGradient(w,0,T,0);R.addColorStop(0,"rgba(255,255,255,.08)"),R.addColorStop(.5,"rgba(0,0,0,.06)"),R.addColorStop(1,"rgba(255,255,255,.08)"),a.fillStyle=R,a.fillRect(w,A,T-w,E-A)}a.strokeStyle="rgba(20,20,20,.8)",a.lineWidth=2.4*l,a.strokeRect(w,A,T-w,E-A),a.lineWidth=2*l,a.beginPath(),a.moveTo((w+T)/2,A),a.lineTo((w+T)/2,E),a.stroke();for(let R of[-1,1])ls(a,h(v+R*_*.5-.15),d(r?2.92:2.88),h(v+R*_*.5+.15),d(r?1.6:1.7),5*l,l,b)}if(r){let v=d(3.115),w=d(3.025);a.fillStyle="#f4f2ec",a.fillRect(0,v,c,w-v),a.strokeStyle="#c9261e",a.lineWidth=1.5*l,a.beginPath();for(let T=0;T<=c;T+=2){let A=(v+w)/2+Math.sin(T/c*i/.5*Math.PI*2)*(w-v)*.26;T?a.lineTo(T,A):a.moveTo(T,A)}a.stroke();for(let T of[-i/2+.95,...t?[]:[i/2-.95]]){let A=h(T),E=d(2.42),R=(d(2.18)-d(2.66))/2;a.fillStyle="#e8e6e0",a.beginPath(),a.arc(A,E,R+7*l,0,7),a.fill(),a.fillStyle="#0f1214",a.beginPath(),a.arc(A,E,R+3*l,0,7),a.fill();let N=a.createLinearGradient(A-R,E-R,A+R,E+R);N.addColorStop(0,"#5c6a70"),N.addColorStop(.5,"#283236"),N.addColorStop(1,"#1a2023"),a.fillStyle=N,a.beginPath(),a.arc(A,E,R,0,7),a.fill()}if(t){let T=i/2-1.15;a.fillStyle="#0e1012",a.beginPath(),a.roundRect(h(T),d(3.28),c-h(T)+60*l,d(1.34)-d(3.28),[80*l,0,0,80*l]),a.fill();let A=a.createLinearGradient(0,d(3),0,d(2));A.addColorStop(0,"#55636b"),A.addColorStop(.5,"#232d33"),A.addColorStop(1,"#151b1f"),a.fillStyle=A,a.beginPath(),a.roundRect(h(T+.28),d(2.98),c-h(T+.28)+40*l,d(2.02)-d(2.98),[50*l,0,0,50*l]),a.fill();let E=i/2-1.5,R=h(E-.27),N=h(E+.27);a.strokeStyle="rgba(20,20,20,.8)",a.lineWidth=2.4*l,a.beginPath(),a.roundRect(R,d(3),N-R,d(1.05)-d(3),8*l),a.stroke(),ls(a,h(E-.19),d(2.88),h(E+.19),d(2.1),8*l,l,b),a.fillStyle="#cfd1d2",a.fillRect(N+6*l,d(2.2),4*l,d(1.4)-d(2.2)),a.fillStyle="#f4f2ec",a.beginPath(),a.moveTo(h(i/2-3.15),d(3.11)),a.lineTo(h(i/2-2.8),d(3.11)),a.bezierCurveTo(h(i/2-2.6),d(2.4),h(i/2-2.1),d(1.6),h(i/2-1.95),d(.98)),a.lineTo(h(i/2-2.75),d(.98)),a.bezierCurveTo(h(i/2-2.85),d(1.6),h(i/2-3.05),d(2.4),h(i/2-3.15),d(3.11)),a.fill(),a.strokeStyle="#f4f2ec",a.lineWidth=5*l,a.beginPath(),a.moveTo(h(i/2-3.4),d(3.07)),a.bezierCurveTo(h(i/2-3.32),d(2.4),h(i/2-3.1),d(1.6),h(i/2-3),d(.98)),a.stroke()}}else{let v=Zl[s];if(a.fillStyle=v,a.fillRect(0,d(1.86),c,d(1.64)-d(1.86)),a.fillStyle="rgba(255,255,255,.18)",a.fillRect(0,d(1.86),c,2*l),a.fillStyle=v,a.fillRect(0,d(3.08),c,d(2.99)-d(3.08)),a.fillStyle="#141617",a.fillRect(h(g[1]+1.2),d(3.04),70*l,d(2.9)-d(3.04)),a.fillStyle="rgba(255,170,60,.85)",a.fillRect(h(g[1]+1.2)+8*l,d(3),50*l,4*l),t){let w=i/2-.75;a.fillStyle="#0e1012",a.fillRect(h(w),d(3.12),c,d(1.95)-d(3.12));let T=i/2-1.6,A=h(T-.3),E=h(T+.3);a.strokeStyle="rgba(20,20,20,.75)",a.lineWidth=2.4*l,a.strokeRect(A,d(3.05),E-A,d(1.05)-d(3.05)),ls(a,h(T-.22),d(2.86),h(T+.22),d(2.1),5*l,l,b)}}a.fillStyle="rgba(25,25,25,.45)",a.fillRect(0,d(1.02),c,3*l);let S=a.createLinearGradient(0,d(1.45),0,d(.98));S.addColorStop(0,"rgba(70,58,48,0)"),S.addColorStop(1,"rgba(70,58,48,.32)"),a.fillStyle=S,a.fillRect(0,d(1.45),c,d(.98)-d(1.45)),oe(a,c,u,{streaks:.35,stains:.25,rust:.05,seed:71+s.length})},{rough:r?.3:.2,metal:r?.08:.5,clean:!0});return o.map.userData.maxTex=4096,o.map.anisotropy=8,o}function $d(s){return ne(1024,1024,(t,e,n)=>{let i=e/512,r=$o[Vi(s)],o=c=>(c/(2*r)+.5)*e,a=c=>n-(c-.95)/2.75*n;if(s==="maru"){let c=t.createLinearGradient(0,a(3.5),0,a(1));c.addColorStop(0,"#d42c23"),c.addColorStop(1,"#b3211b"),t.fillStyle=c,t.fillRect(0,0,e,n),t.fillStyle="#5a5754",t.fillRect(0,0,e,a(3.5)),t.fillStyle="#0e1012",t.beginPath(),t.roundRect(o(-1.36),a(3.4),o(1.36)-o(-1.36),a(1.3)-a(3.4),[170*i,170*i,110*i,110*i]),t.fill();let u=t.createLinearGradient(0,a(3),0,a(2));u.addColorStop(0,"#62717a"),u.addColorStop(.35,"#2c3840"),u.addColorStop(1,"#141a1e"),t.fillStyle=u,t.beginPath(),t.roundRect(o(-1.14),a(3),o(1.14)-o(-1.14),a(2.02)-a(3),[110*i,110*i,40*i,40*i]),t.fill(),t.fillStyle="rgba(0,0,0,.6)",t.fillRect(o(-.42),a(3),5*i,a(2.02)-a(3)),t.fillStyle="rgba(230,238,245,.18)",t.beginPath(),t.ellipse(o(-.4),a(2.8),110*i,34*i,-.15,0,7),t.fill(),t.fillStyle="#050607",t.fillRect(o(-.75),a(3.24),o(.75)-o(-.75),a(3.05)-a(3.24)),t.fillStyle="#ffb43a",t.font=`700 ${20*i}px ${Zr}`,t.textAlign="center",t.fillText("\u6C60\u888B",o(.25),a(3.09)),t.fillStyle="#ff8a2a",t.font=`700 ${14*i}px ${Zr}`,t.fillText("A",o(-.55),a(3.09));for(let f of[-1,1]){t.fillStyle="#24272a",t.beginPath(),t.roundRect(o(f*.98)-34*i,a(1.58)-13*i,68*i,26*i,12*i),t.fill();for(let d of[-1,1])t.fillStyle="#fffbe8",t.beginPath(),t.arc(o(f*.98)+d*12*i,a(1.58),7.5*i,0,7),t.fill();t.fillStyle="#5a1210",t.beginPath(),t.arc(o(f*.72),a(1.58),6*i,0,7),t.fill()}t.fillStyle="#e9e7e2",t.fillRect(o(-.18),a(1.25),o(.18)-o(-.18),4*i);let l=t.createLinearGradient(0,a(1.3),0,a(.95));l.addColorStop(0,"rgba(60,45,35,0)"),l.addColorStop(1,"rgba(40,30,25,.45)"),t.fillStyle=l,t.fillRect(0,a(1.3),e,a(.95)-a(1.3))}else{t.fillStyle="#cfd2d4",t.fillRect(0,0,e,n),t.fillStyle="#8e9295",t.fillRect(0,0,e,a(3.5)),t.fillStyle="#101315",t.beginPath(),t.roundRect(o(-1.42),a(3.42),o(1.42)-o(-1.42),a(1.95)-a(3.42),30*i),t.fill();let c=t.createLinearGradient(0,a(3.2),0,a(2.1));c.addColorStop(0,"#5a6870"),c.addColorStop(.45,"#25303a"),c.addColorStop(1,"#141a1d"),t.fillStyle=c,t.fillRect(o(-1.3),a(3.12),o(1.3)-o(-1.3),a(2.05)-a(3.12)),t.fillStyle="#0a0b0c",t.fillRect(o(-.36),a(3.12),o(.36)-o(-.36),a(2.05)-a(3.12)),t.fillStyle="rgba(60,72,80,.8)",t.fillRect(o(-.3),a(3),o(.3)-o(-.3),a(2.3)-a(3)),t.fillStyle="#050607",t.fillRect(o(-.78),a(3.37),o(.78)-o(-.78),a(3.17)-a(3.37)),t.fillStyle=s==="chuo"?"#ff8a2a":"#ffd23a",t.font=`700 ${20*i}px ${Zr}`,t.textAlign="center",t.fillText(s==="chuo"?"\u5FEB\u901F":"\u5404\u99C5\u505C\u8ECA",o(0),a(3.21)),t.fillStyle=Zl[s],t.fillRect(0,a(1.95),e,a(1.62)-a(1.95));for(let l of[-1,1])t.fillStyle="#1d1f21",t.beginPath(),t.roundRect(o(l*1.02)-34*i,a(1.47)-13*i,68*i,26*i,6*i),t.fill(),t.fillStyle="#fff6dc",t.fillRect(o(l*1.02)-26*i,a(1.47)-7*i,28*i,14*i),t.fillStyle="#6a1512",t.fillRect(o(l*1.02)+8*i,a(1.47)-6*i,16*i,12*i);let u=t.createLinearGradient(0,a(1.4),0,a(.95));u.addColorStop(0,"rgba(60,50,40,0)"),u.addColorStop(1,"rgba(50,42,35,.4)"),t.fillStyle=u,t.fillRect(0,a(1.4),e,a(.95)-a(1.4))}oe(t,e,n,{streaks:.3,stains:.2,seed:81})},{rough:s==="maru"?.3:.32,metal:s==="maru"?.08:.3,clean:!0})}function Jl(s,t){let e=Yl(s),n=Wd(e),i=$l(e),r=Kl(s),o=r-.5,a=o/2,c=s==="maru",u=ql[Vi(s)],l=$o[Vi(s)],f=new se,d=new Map,h=(v,w)=>{w.attributes.uv||w.setAttribute("uv",new lt(new Float32Array(w.attributes.position.count*2),2));let T=d.get(v);T||(T=[],d.set(v,T)),T.push(w.index?w.toNonIndexed():w)},p=(v,w,T,A,E,R,N,C=0)=>{let I=new bt(E,R,N);C&&I.rotateX(C),I.translate(w,T,A),h(v,I)},g=(v,w,T,A,E,R,N,C)=>{let I=new Ue,P=E/2-C,L=N/2-C;I.moveTo(-P,-N/2),I.lineTo(P,-N/2),I.absarc(P,-L,C,-Math.PI/2,0,!1),I.lineTo(E/2,L),I.absarc(P,L,C,0,Math.PI/2,!1),I.lineTo(-P,N/2),I.absarc(-P,L,C,Math.PI/2,Math.PI,!1),I.lineTo(-E/2,-L),I.absarc(-P,-L,C,Math.PI,Math.PI*1.5,!1);let B=new He(I,{depth:R,bevelEnabled:!0,bevelSize:Math.min(.04,R*.3),bevelThickness:Math.min(.04,R*.3),bevelSegments:2,curveSegments:4});B.rotateX(-Math.PI/2),B.translate(w,T-R/2,A),h(v,B)},_=(v,w,T,A,E,R,N,C=12)=>{let I=new le(E,E,R,C);N==="x"?I.rotateZ(Math.PI/2):N==="z"&&I.rotateX(Math.PI/2),I.translate(w,T,A),h(v,I)},b=(v,w,T,A,E)=>{let R=[],N=[],C=[];for(let K=0;K<w;K++)for(let et=0;et<v;et++){let U=T(et,K);R.push(U[0],U[1],U[2]),N.push(U[3],U[4])}for(let K=0;K+1<w;K++)for(let et=0;et+1<v;et++){let U=K*v+et,z=U+1,yt=U+v,Ct=yt+1;C.push(U,z,Ct,U,Ct,yt)}let I=new Bt;I.setAttribute("position",new lt(R,3)),I.setAttribute("uv",new lt(N,2)),I.setIndex(C),I.computeVertexNormals();let P=0,L=I.attributes.normal,B=I.attributes.position,V=new D,X=new D;for(let K=0;K<L.count;K++)V.fromBufferAttribute(B,K),X.fromBufferAttribute(L,K),P+=Math.sign(E(V,X));if(P<0){for(let K=0;K<C.length;K+=3){let et=C[K+1];C[K+1]=C[K+2],C[K+2]=et}I.setIndex(C),I.computeVertexNormals()}h(A,I)},m=Yd(s,t),M=St(c?5920596:9080465,{rough:.6,metal:c?.15:.35}),x=(v,w,T)=>T>0&&t?a+qd(s,v,w):T*a;{let v=[0];for(let A=1;A<n.length;A++)v.push(v[A-1]+Math.hypot(n[A][0]-n[A-1][0],n[A][1]-n[A-1][1]));let w=n.findIndex(A=>A[1]>=u-.01),T=4;for(let A of[1,-1])for(let[E,R,N]of[[0,w,m],[w,n.length-1,M]])b(T+1,R-E+1,(C,I)=>{let P=n[E+I],L=C/T,B=L<=0?x(P[0],P[1],-1):L>=1?x(P[0],P[1],1):-a+o*L;return[A*P[0],P[1],B,B/r+.5,v[E+I]/i]},N,(C,I)=>I.x*C.x+I.y*(C.y-2))}let y=St(c?12067613:11843771,{rough:.45,metal:c?.1:.5}),S=$d(s);for(let v of[-1,1])if(t&&v>0){b(23,n.length,(E,R)=>{let[N,C]=n[R],I=N*(-1+2*E/22);return[I,C,x(I,C,1),I/(2*l)+.5,(C-.95)/2.75]},S,(E,R)=>R.z);let A=St(2763822,{rough:.6,metal:.4});c?(b(23,2,(E,R)=>{let N=n[0][0]*.92*(-1+2*E/22);return[N,R?1:.42,x(N,1,1)-.06-(1-R)*.05,0,0]},A,(E,R)=>R.z),p(St(3815478,{rough:.5,metal:.6}),0,.78,a+.55,.28,.2,.5)):(p(A,0,.6,a+.12,2.4,.5,.1,.3),p(St(3815478,{rough:.5,metal:.6}),0,.82,a+.35,.3,.22,.55));for(let E of[-1,1])p(St(1118481),E*.55,2.12,x(E*.55,2.12,1)+.02,.03,.5,.02)}else{let T=[...e.map(([I,P])=>[-I,P]),...[...e].reverse().map(([I,P])=>[I,P])];T.push(T[0]);let A=[],E=[],R=0,N=2.2;for(let I=0;I+1<T.length;I++){let P=T[I],L=T[I+1],B=[P,L,[R,N]],V=v>0?[0,1,2]:[0,2,1];for(let X of V){let K=B[X];A.push(K[0],K[1],v*a),E.push(0,0)}}for(let I=0;I<A.length;I+=9){let P=A[I+3]-A[I],L=A[I+4]-A[I+1],B=A[I+6]-A[I],V=A[I+7]-A[I+1];if((P*V-L*B)*v<0)for(let X=0;X<3;X++){let K=A[I+3+X];A[I+3+X]=A[I+6+X],A[I+6+X]=K}}let C=new Bt;C.setAttribute("position",new lt(A,3)),C.setAttribute("uv",new lt(E,2)),C.computeVertexNormals(),h(y,C),p(St(1842462,{rough:.9}),0,2,v*(a+.12),1.05,2.05,.24);for(let I=0;I<4;I++)p(St(2895150,{rough:.8}),0,2,v*(a+.03+I*.055),1.09,2.09,.015)}{let v=e[e.length-1][1];if(c){let w=St(8224897,{rough:.6,metal:.2}),T=St(6975089,{rough:.6,metal:.3});for(let A of[-4.4,4.4]){g(w,0,v+.08,A,1.9,.16,3.3,.35);for(let E=-5;E<=5;E++)p(T,0,v+.165,A+E*.26,1.4,.01,.07)}}else{let w=St(12172736,{rough:.45,metal:.55}),T=St(4869713,{rough:.6,metal:.4});for(let A of[-4.6,4.6]){g(w,0,v+.14,A,1.9,.28,2.6,.2);for(let E of[-1,1])_(T,E*.45,v+.29,A,.32,.03,"y",16)}}for(let w of[-1,1])p(St(7238261,{rough:.5,metal:.6}),w*(e[5][0]-.02),u,0,.05,.05,o);if(!c&&!t){let w=St(3948353,{rough:.5,metal:.6}),T=St(14078664,{rough:.4}),A=1.2;for(let N of[-1,1])_(T,N*.5,v+.12,A,.08,.22,"y",8);p(w,0,v+.26,A,1.2,.06,.6);let E=(N,C,I,P,L,B,V)=>{let X=new D(N,C,I),K=new D(P,L,B),et=X.distanceTo(K),U=new le(V,V,et,6);U.applyQuaternion(new fe().setFromUnitVectors(new D(0,1,0),K.clone().sub(X).normalize())),U.translate((N+P)/2,(C+L)/2,(I+B)/2),h(w,U)},R=4.95;E(0,v+.3,A-.3,0,v+.85,A+.9,.05),E(0,v+.85,A+.9,0,R-.05,A-.2,.035),p(w,0,R,A-.2,1.8,.05,.1),p(w,0,R-.06,A-.2,1.4,.04,.3)}}{let v=St(1513498,{rough:.85}),w=St(5001041,{rough:.6,metal:.4}),T=St(2763564,{rough:.7,metal:.3});p(v,0,.94,0,2.5,.1,o-6.4);let A=Yt(s.length*3+(t?1:0));for(let E=-a+4.6;E<a-4.6;){let R=.8+A()*1.8,N=(A()<.5?-1:1)*(.55+A()*.35);p(A()<.5?w:T,N,.68,E+R/2,.7+A()*.4,.45+A()*.15,R),E+=R+.2+A()*.6}c&&p(St(3948096,{rough:.6,metal:.3}),0,.9,0,e[0][0]*2-.04,.16,o-5.6)}{let v=St(2960169,{rough:.6,metal:.5}),w=St(3814448,{rough:.4,metal:.7}),T=St(10131606,{rough:.25,metal:.9}),A=St(4867908,{rough:.5,metal:.5}),E=c?.7175:.5335;for(let R of[-a+2.6,a-2.6]){for(let N of[-1,1]){p(v,N*(E+.3),.62,R,.14,.22,2.5);for(let C of[-1.05,1.05])p(v,N*(E+.3),.46,R+C,.2,.24,.36),_(A,N*(E+.3),.66,R+C,.09,.22,"y",8),_(w,N*(E+.02),.43,R+C,.43,.1,"x",18),_(T,N*E,.43,R+C,.43,.04,"x",18);c&&(p(v,N*1.25,.45,R,.5,.08,.35),p(St(5920336,{rough:.5,metal:.6}),N*1.45,.22,R,.3,.05,.4))}for(let N of[-1.05,1.05])_(v,0,.43,R+N,.08,2*E,"x",8);p(v,0,.78,R,2,.16,.5)}}for(let[v,w]of d){let T=Tn(w.map(A=>{let E=A.clone();for(let R of Object.keys(E.attributes))R!=="position"&&R!=="normal"&&R!=="uv"&&E.deleteAttribute(R);return E}),!1);T&&f.add(new kt(T,v))}return f.traverse(v=>{v instanceof kt&&(v.castShadow=!0,v.receiveShadow=!0)}),{name:s+(t?"_cab":""),kind:s,cab:t,len:r,group:f}}function cs(s,t,e,n,i,r,o){let a=n*n/(2*i),c=n/i;return u=>{let l=u-r;if(l<-c){let g=t-a+(l+c)*n;return g<s?null:g}if(l<0){let g=l+c;return t-a+n*g-.5*i*g*g}if(l<o)return t;let f=l-o,d=22,h=d/i,p=f<h?t+.5*i*f*f:t+.5*i*h*h+d*(f-h);return p>e?null:p}}function jl(s){let e=(y,S)=>{let v=0,w=y.len;for(let T=0;T<40;T++){let A=(v+w)/2;y.at(A).x<S?v=A:w=A}return(v+w)/2},n=(y,S)=>{let v=0,w=y.len;for(let T=0;T<40;T++){let A=(v+w)/2;y.at(A).x>S?v=A:w=A}return(v+w)/2},i=s.maruA.reversed(),r=s.maruB,o=n(i,ci),a=n(i,ui),c=e(r,ci),u=e(r,ui),l=e(r,51)+108+5*.5,f=y=>{let S=l+11*y;return S<c-30||S>u+150?null:S},d=y=>{let S=y-78,v=a-20+(S>0?8*S+.12*S*S:8*S);return v<a-150||v>o+150?null:v},h=s.chuoN,p=s.chuoS.reversed(),g=s.sobuA,_=s.sobuB.reversed(),b=y=>S=>ye(y.at(S).x),m=y=>S=>li(y.at(S).x),M=[{kind:"maru",path:i,y:()=>At,cars:6,len:18,gap:.5,visible:y=>y>a-16&&y<o+16,head:d},{kind:"maru",path:r,y:()=>At,cars:6,len:18,gap:.5,visible:y=>y>c-16&&y<u+16,head:f},{kind:"chuo",path:h,y:b(h),cars:10,len:20,gap:.5,head:cs(e(h,-420),e(h,64),e(h,1200),16,1,-55,35)},{kind:"chuo",path:p,y:b(p),cars:10,len:20,gap:.5,head:cs(n(p,900),n(p,-128),n(p,-700),16,1,55,35)},{kind:"sobu",path:g,y:m(g),cars:10,len:20,gap:.5,head:cs(e(g,-420),e(g,62),e(g,1500),16,.9,-62,35)},{kind:"sobu",path:_,y:m(_),cars:10,len:20,gap:.5,head:cs(n(_,1100),n(_,-128),n(_,-700),15,.9,100,30)}],x=[...M];for(let y of M)if(y.kind!=="maru"){let S=y.head;x.push({...y,head:v=>S(v-150/2)})}return{runs:x,period:150}}function Ql(s,t){let e=[];for(let n of s.runs){let i=(t%s.period+s.period)%s.period;for(let r of[i-s.period,i,i+s.period]){let o=n.head(r);if(o!==null)for(let a=0;a<n.cars;a++){let c=o-a*(n.len+n.gap)-1.6,u=c-n.len+3.2;if(u<-50||c>n.path.len+50||n.visible&&!n.visible((c+u)/2))continue;let l=n.path.at(c),f=n.path.at(u),d=n.y(c),h=n.y(u),p=new D((l.x+f.x)/2,(d+h)/2,(l.z+f.z)/2),g=new D(l.x-f.x,d-h,l.z-f.z).normalize(),_=new D().crossVectors(g,new D(0,1,0)).normalize(),b=new D().crossVectors(_,g),m=new qt().makeBasis(_.multiplyScalar(-1),b,g).setPosition(p),M=a===0||a===n.cars-1;a===n.cars-1&&m.multiply(new qt().makeRotationY(Math.PI)),e.push({kind:n.kind,cab:M,front:a===0,m})}}}return e}function Zd(s){return(t,e,n)=>{if(t>-160&&t<300){let i=s.riverS.project(t,e);if(i.lat<0&&i.dist<80){let r=s.chuoS.project(t,e);if(r.lat>-4&&r.dist<60)return ye(t)-.6}}if(t>-20&&t<82){let i=s.sotobori.project(t,e),r=s.maruA.project(t,e),o=s.maruB.project(t,e),a=r.lat>-8.5&&o.lat<8.5&&r.dist<30;if(i.dist<10&&i.lat>=-me-1&&i.lat<me+2.5&&a&&t>8)return Math.min(n,At-.5);if(i.dist<10&&i.lat>=-me+1.5&&i.lat<me+1)return s.sbY(t,e);let c=s.riverN.project(t,e);if(t>8&&i.lat<-me+1.5&&c.lat>0&&c.dist<40&&r.lat>-11&&o.lat<9&&r.dist<30)return Math.min(n,At-.5,4.6+Math.max(0,c.lat-.8)*.6)}return n}}function Kd(s,t,e){let n=s.roads.filter(a=>as[a.k]&&!a.bridge).map(a=>({w:as[a.k],g:a.g})),i=(a,c,u)=>{let l=1e9;for(let f=1;f<u.length;f++){let d=u[f-1][0],h=u[f-1][1],p=u[f][0]-d,g=u[f][1]-h,_=p*p+g*g||1,b=Math.max(0,Math.min(1,((a-d)*p+(c-h)*g)/_));l=Math.min(l,Math.hypot(a-d-p*b,c-h-g*b))}return l},r=(a,c,u)=>{let l=!1;for(let f=0,d=u.length-1;f<u.length;d=f++){let[h,p]=u[f],[g,_]=u[d];p>c!=_>c&&a<(g-h)*(c-p)/(_-p)+h&&(l=!l)}return l},o=e.filter(a=>Math.hypot(a.g[0][0],a.g[0][1])<900);return(a,c,u)=>{for(let d of n)if(i(a,c,d.g)<d.w/2+u)return!1;for(let d of s.rails)if(i(a,c,d.g)<3+u)return!1;let l=t.riverN.project(a,c),f=t.riverS.project(a,c);if(l.dist<60&&f.dist<60&&l.lat<u&&f.lat>-u)return!1;for(let d of o)if(Math.abs(d.g[0][0]-a)<150&&Math.abs(d.g[0][1]-c)<150&&r(a,c,d.g))return!1;return!0}}function Jd(s,t){let e=s.sotobori,n=2,i=Math.ceil(e.len/n)+1,r=[];for(let f=0;f<i;f++){let d=e.at(f*n);r.push(t.raw(d.x,d.z))}let o=12,a=r.map((f,d)=>{let h=0,p=0;for(let g=-o;g<=o;g++){let _=r[Math.min(i-1,Math.max(0,d+g))],b=1-Math.abs(g)/(o+1);h+=_*b,p+=b}return h/p}),c=At+4.6,u=0;for(let f=0;f<i;f++){let d=e.at(f*n).x;d>14&&d<42&&(u=Math.max(u,c-a[f]))}let l=a.map((f,d)=>{let h=e.at(d*n).x,p=h<14?14-h:h>42?h-42:0,g=Math.max(0,1-p/30);return f+u*g*g*(3-2*g)});return(f,d)=>{let h=Math.max(0,Math.min(e.len,e.project(f,d).s))/n,p=Math.min(i-2,Math.floor(h)),g=h-p;return l[p]*(1-g)+l[p+1]*g}}async function tc(s,t=()=>{},e={}){dl("summer"),Tl(e.season??"spring");let[n,i,r,o,a,c]=await Promise.all([s.bin("dem_near.bin"),s.bin("dem_far.bin"),s.json("osm.json"),s.json("plateau.json"),s.image("photo_near.jpg"),s.image("photo_far.jpg")]);await pl(s.texture,e.normals),jr.length=0,No.length=0,Do(!0),await t("data");let u=new es(Fo(n),Fo(i)),l=Sl(r);u.flatten((x,y)=>{if(x<-250||x>800)return!1;let S=l.riverN.project(x,y),v=l.riverS.project(x,y);return S.dist<28&&S.lat<26||v.dist<28&&v.lat>-26||S.lat<0&&v.lat>0&&S.dist<200});let f=Cl(l,u);l.sbY=Jd(l,u),u.override=Zd(l);let d=Pl(l);u.hole=(x,y)=>d(x,y)||x>Kt.x0+.5&&x<Kt.x1-.5&&y>Kt.z0-12&&y<Kt.z1+2&&u.raw(x,y)<17;let h=new se;h.add(Ml(u,Bo(a,640,u),Bo(c,5e3,u),e.detail??1)),await t("ground"),h.add(Nl(l,f)),h.add(Ul(l,(x,y)=>u.height(x,y))),h.add(Gl()),await t("rail");let p=(x,y)=>Math.hypot(x,y)<450||x>0&&Math.abs(Math.atan2(y,x)-.35)<.75,g=(x,y)=>{if(d(x,y))return!0;if(x>-170&&x<300){let S=l.riverS.project(x,y),v=l.chuoS.project(x,y);if(S.lat<.5&&v.lat>-2.5&&v.dist<70)return!0}return!1},_=o.buildings.map((x,y)=>({id:-1-y,key:x.id,g:x.g,h:x.h,lv:null,mh:null,ml:null,part:!1,k:"yes"})),b=(x,y)=>{if(x<40||x>330)return null;let S=l.riverN.project(x,y);if(!(S.lat>0&&S.lat<22&&S.dist<40))return null;let v=l.riverN.dir(S.s,4),w=l.riverN.at(S.s),T=v.dz,A=-v.dx;return(x-w.x)*T+(y-w.z)*A<0&&(T=-T,A=-A),{tx:v.dx,tz:v.dz,nx:T,nz:A}};h.add(kl(_,u,g,{radius:2600,keep:p,riverside:b})),h.add(Hl(l,u,Kd(r,l,_))),h.add(Wl(r,l,u,(x,y)=>u.hole(x,y))),Do(!1),await t("town");let m=jl(l),M=[];for(let x of["chuo","sobu","maru"])for(let y of[!1,!0])M.push(Jl(x,y));return{world:h,ground:u,lines:l,models:M,timetable:m,walkways:[...jr],obstacles:[...No]}}function ec(){let s=wl,t=Math.cos(s.yaw),e=Math.sin(s.yaw);return{spawn:[s.x,s.z,Math.atan2(-t,-e),s.pitch],view:[1,0,s.y,s.fov],region:[-130,-170,660,380,te]}}function nc(s,t){let e=new Float32Array(t.length*13);return t.forEach((n,i)=>{let r=s.findIndex(a=>a.kind===n.kind&&a.cab===n.cab),o=n.m.elements;e[i*13]=r;for(let a=0;a<3;a++)for(let c=0;c<4;c++)e[i*13+1+a*4+c]=o[c*4+a]}),e}var jd=Number(globalThis.process?.env?.MAX_TEX??2048);function ic(s,t){let e=document.createElement("canvas");return e.width=s,e.height=t,e}function rc(s){let t=s.image;if(!t)return null;let e=t.width,n=t.height;if(!e||!n)return null;if(!t.getContext&&!t.data){let i=ic(e,n);return i.getContext("2d").drawImage(t,0,0),rc(Object.assign(Object.create(s),{image:i}))}if(t.getContext){let i=1,r=Math.max(jd,s.userData?.maxTex??0);for(;Math.max(e*i,n*i)>r;)i/=2;let o=Math.max(1,Math.round(e*i)),a=Math.max(1,Math.round(n*i)),c=t;if(i<1){c=ic(o,a);let l=c.getContext("2d");l.imageSmoothingQuality="high",l.drawImage(t,0,0,o,a)}let u=c.getContext("2d").getImageData(0,0,o,a).data;return{w:o,h:a,data:new Uint8Array(u.buffer,u.byteOffset,u.byteLength)}}if(t.data){let i=t.data,r=e*n,o=i.length/r,a=new Uint8Array(r*4),c=i instanceof Uint8Array||i instanceof Uint8ClampedArray?1:255;for(let l=0;l<r;l++)for(let f=0;f<4;f++){let d=f<o?i[l*o+f]*c:f===3?255:o===1?i[l*o]*c:0;a[l*4+f]=Math.max(0,Math.min(255,Math.round(d)))}let u=new Uint8Array(r*4);for(let l=0;l<n;l++)u.set(a.subarray((n-1-l)*e*4,(n-l)*e*4),l*e*4);return{w:e,h:n,data:u}}return console.warn("unreadable texture",s.name),null}async function sc(s,t,e,n){let i=new Map,r=new Map,o=[],a=Object.keys(s);e.begin(a);let c=0,u=0;function l(M){if(!M)return-1;if(i.has(M))return i.get(M);let x=rc(M);if(!x)return i.set(M,-1),-1;let y=M.image,S=(M.wrapS===we?1:0)|(M.wrapT===we?2:0)|(M.colorSpace===Qt?4:0)|(y.getContext?M.flipY?8:0:8);return e.texture(x.w,x.h,S,M.name||M.userData.surface||"",x.data),i.set(M,c),c++}function f(M){if(r.has(M))return r.get(M);let x=M,y=x.color??new Rt(1,1,1),S=x.emissive?x.emissive.clone().multiplyScalar(x.emissiveIntensity??1):new Rt(0,0,0),v=new Int32Array([l(x.map),l(x.emissiveMap),l(x.alphaMap)]),w=new Float32Array([y.r,y.g,y.b,S.r,S.g,S.b,x.roughness??1,x.metalness??0,x.opacity??1,x.alphaTest??0]),T=(x.transparent?1:0)|(x.side===xe?2:0)|(x.side===Yr?4:0)|(x.vertexColors?8:0)|(M instanceof Pn?16:0)|(x.depthWrite===!1?32:0)|(x.blending===co?64:0);return e.material(w,v,T,JSON.stringify({type:M.type,name:M.name,...M.userData})),r.set(M,u),u++}let d=new Set;a.forEach((M,x)=>{let y=s[M];y.updateMatrixWorld(!0),y.traverseVisible(S=>{if(!(S instanceof kt)||S instanceof Ri)return;if(Array.isArray(S.material)){d.add("multi-material "+S.name);return}!(S.material instanceof ce)&&!(S.material instanceof Pn)&&d.add(S.material.type+" "+(S.material.name||S.name));let v=S instanceof ti?S.count:1;for(let w=0;w<v;w++)o.push({era:x,mesh:S,instance:S instanceof ti?w:-1})})});for(let M of d)console.warn("material kept as plain colour:",M);let h=new qt,p=new qt,g=new Nt,_=new D,b=new Rt,m=0;if(globalThis.process?.env?.GEOSTATS){let M=new Map;for(let{mesh:x}of o){let y=x.geometry,S=y.attributes.position;if(!S)continue;let v=x.material,w=v.name||(v.vertexColors?"vc ":"")+(v.map?.name||v.map?.image?.width||"")+" #"+(v.color?.getHexString?.()??"")+(v.userData?.organic?" org":"")+(v.alphaTest?" cut":"");y.computeBoundingSphere();let T=y.boundingSphere.center.clone().applyMatrix4(x.matrixWorld),A=Math.hypot(T.x-10,T.z+8),E=A<150?0:A<300?1:A<600?2:3,R=M.get(w);R||(R=[0,0,0,0],M.set(w,R)),R[E]+=S.count}for(let[x,y]of[...M].sort((S,v)=>v[1].reduce((w,T)=>w+T)-S[1].reduce((w,T)=>w+T)).slice(0,30))console.log("geo",x.padEnd(28),y.map(S=>(S/1e3).toFixed(0)+"k").join(" "))}for(let{era:M,mesh:x,instance:y}of o){let S=x.geometry,v=S.attributes.position;if(!v)continue;S.attributes.normal||S.computeVertexNormals();let w=S.attributes.normal,T=S.attributes.uv,A=S.attributes.color,E=S.attributes.emissiveGain;h.copy(x.matrixWorld);let R=null;if(y>=0){let U=x;U.getMatrixAt(y,p),h.multiply(p),U.instanceColor&&(U.getColorAt(y,b),R=b)}g.getNormalMatrix(h);let N=v.count,C=S.index,I=C?C.count:N,P=f(x.material),L=new Float32Array(N*3),B=new Float32Array(N*3);for(let U=0;U<N;U++)_.fromBufferAttribute(v,U).applyMatrix4(h).toArray(L,U*3),_.fromBufferAttribute(w,U).applyNormalMatrix(g).toArray(B,U*3);let V=null,X=null,K=null;if(T){V=new Float32Array(N*2);for(let U=0;U<N;U++)V[U*2]=T.getX(U),V[U*2+1]=T.getY(U)}if(A||R){X=new Float32Array(N*3);for(let U=0;U<N;U++)X[U*3]=A?A.getX(U):1,X[U*3+1]=A?A.getY(U):1,X[U*3+2]=A?A.getZ(U):1,R&&(X[U*3]*=R.r,X[U*3+1]*=R.g,X[U*3+2]*=R.b)}if(E){K=new Float32Array(N);for(let U=0;U<N;U++)K[U]=E.getX(U)}let et=new Uint32Array(I);for(let U=0;U<I;U++)et[U]=C?C.getX(U):U;if(h.determinant()<0)for(let U=0;U<I;U+=3){let z=et[U+1];et[U+1]=et[U+2],et[U+2]=z}await e.mesh({era:M,material:P,pos:L,nrm:B,uv:V,col:X,gain:K,idx:et}),n&&await n(++m,o.length)}for(let M of t.obstacles)e.obstacle(M);for(let M of t.walkways)e.walkway(M);e.layout(t.layout.spawn,t.layout.view,t.layout.region)}var Hi={path:""};async function oc(s){let t=await fetch(Hi.path+"textures/"+s+".jpg");if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC textures/"+s+".jpg");let e=await createImageBitmap(await t.blob()),n=document.createElement("canvas");n.width=e.width,n.height=e.height,n.getContext("2d",{willReadFrequently:!0}).drawImage(e,0,0);let i=new Qe(n);return i.name=s,i.colorSpace=s.endsWith("_nor")?zi:Qt,i.anisotropy=8,i.wrapS=i.wrapT=we,i.needsUpdate=!0,i}var ac={bin:async s=>{let t=await fetch(Hi.path+"data/"+s);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+s);return t.arrayBuffer()},json:async s=>{let t=await fetch(Hi.path+"data/"+s);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+s);return t.json()},image:async s=>{let t=await fetch(Hi.path+"data/"+s);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+s);let e=await createImageBitmap(await t.blob()),n=document.createElement("canvas");return n.width=e.width,n.height=e.height,n.getContext("2d",{willReadFrequently:!0}).drawImage(e,0,0),n},texture:oc};var Jo=null;function dc(){return Jo.wasmMemory?.buffer??Jo.HEAPU8.buffer}var us=null,hs=null;function qi(){let s=dc();return(!us||us.buffer!==s)&&(us=new Uint8Array(s)),us}function lc(){let s=dc();return(!hs||hs.buffer!==s)&&(hs=new Float32Array(s)),hs}var Pe=s=>document.getElementById(s),jo=document.getElementById("stage");function cc(){let s=document,t=jo;s.fullscreenElement||s.webkitFullscreenElement?(s.exitFullscreen||s.webkitExitFullscreen).call(s):(t.requestFullscreen||t.webkitRequestFullscreen).call(t)}var en=new URLSearchParams(location.search),fs=["overcast","clear"],Yi=fs.includes(en.get("sky")??"")?en.get("sky"):"clear",Bn=en.get("season")==="autumn"?"autumn":"spring",On=Yi==="clear"?Bn==="spring"?"spring":"clear":"day",uc=[On],Qd={day:Bn==="spring"?"\u66C7\u308A\u306E\u6625\u306E\u663C":"\u66C7\u308A\u306E\u5348\u5F8C",clear:"\u6674\u308C\u305F\u79CB\u306E\u5348\u5F8C",spring:"\u6674\u308C\u305F\u6625\u306E\u663C\uFF08\u685C\uFF09"},pc={day:["data/sky_overcast.bin",.5],clear:["data/sky_clear.bin",.5],spring:["data/sky_spring.bin",.5]},Zo=Yi==="overcast"?"overcast":On,tp=Yi==="overcast"?Bn==="spring"?"gi_overcast_spring":"gi_overcast":"gi_"+On,ep=On,mc=Pe("status"),np=Pe("bar");function Fn(s,t){np.style.width=Math.round(s)+"%",t&&(mc.textContent=t)}var Wi=()=>new Promise(s=>setTimeout(s,0));async function Ko(s){let t=await fetch(s);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+s);return new Uint8Array(await t.arrayBuffer())}var Qo=class{constructor(t,e){this.M=t;this.skies=e}put(t){if(!t)return 0;let e=new Uint8Array(t.buffer,t.byteOffset,t.byteLength),n=this.M._malloc(Math.max(4,e.length));return qi().set(e,n),n}begin(t){this.M.ccall("tp_begin",null,["string"],[t.join(",")]),t.forEach((e,n)=>{let i=pc[e];if(!i)return;let r=this.put(this.skies[e]);this.M._tp_sky(n,r,this.skies[e].length,i[1]),this.M._free(r)})}texture(t,e,n,i,r){let o=this.put(r);this.M.ccall("tp_texture","number",["number","number","number","string","number"],[t,e,n,i,o]),this.M._free(o)}material(t,e,n,i){let r=this.put(t),o=this.put(e);this.M.ccall("tp_material","number",["number","number","number","string"],[r,o,n,i]),this.M._free(r),this.M._free(o)}mesh(t){let e=[t.pos,t.nrm,t.uv,t.col,t.gain,t.idx].map(n=>this.put(n));this.M._tp_mesh(t.era,t.material,t.pos.length/3,t.idx.length,...e);for(let n of e)n&&this.M._free(n)}obstacle(t){this.M._tp_obstacle(t.x,t.z,t.w,t.d,t.y0,t.y1)}walkway(t){this.M._tp_walkway(t.x0,t.z0,t.x1,t.z1,t.y0,t.y1,t.axis)}layout(t,e,n){this.M._tp_layout(t[0],t[1],t[2],t[3],e[0],e[1],e[2],e[3]),this.M._tp_region(n[0],n[1],n[2],n[3],n[4])}};async function ip(){Fn(1,"WASM \u3092\u8AAD\u307F\u8FBC\u307F\u4E2D");let[s,...t]=await Promise.all([createKanda(),...uc.map(h=>Ko(pc[h][0]))]);Jo=s,s._tp_threads(KANDA_THREADS),Fn(5,"\u5730\u5F62\u3068\u753A\u3092\u7D44\u307F\u7ACB\u3066\u4E2D"),await Wi();let e=["data","ground","rail","town"],n={data:"\u30C7\u30FC\u30BF",ground:"\u5730\u5F62",rail:"\u795E\u7530\u5DDD\u3068\u7DDA\u8DEF",town:"\u753A\u3068\u6728"},{world:i,models:r,timetable:o,walkways:a,obstacles:c}=await tc(ac,async h=>{let p=e.indexOf(h);Fn(5+(p+1)*9,"\u7D44\u307F\u7ACB\u3066\u4E2D: "+(n[h]??h)),await Wi()},{season:Bn}),u={[On]:i};for(let h of r)u["car:"+h.name]=h.group;ds={models:r,timetable:o},Fn(42,"WASM \u306B\u6E21\u3057\u3066\u3044\u307E\u3059"),await Wi();let l={};uc.forEach((h,p)=>l[h]=t[p]);let f=new Qo(s,l),d=performance.now();await sc(u,{obstacles:c,walkways:a,layout:ec()},f,async(h,p)=>{performance.now()-d>60&&(Fn(42+40*h/p),d=performance.now(),await Wi())});try{let[h,p,g]=await Promise.all([fetch(`data/clouds_${Zo}.json`).then(w=>w.json()),fetch(`data/clouds_${Zo}.webp`).then(w=>w.blob()).then(w=>createImageBitmap(w)),Ko(`data/clouds_${Zo}_clear.bin`)]),_=h.w,b=h.h,m=document.createElement("canvas");m.width=_,m.height=2*b;let M=m.getContext("2d",{willReadFrequently:!0});M.drawImage(p,0,0);let x=M.getImageData(0,0,_,2*b).data,y=new Uint8Array(_*b*4);for(let w=0;w<_*b;w++){let T=w*4;y[T]=x[T],y[T+1]=x[T+1],y[T+2]=x[T+2],y[T+3]=x[(_*b+w)*4]}let S=s._malloc(y.length),v=s._malloc(g.length);qi().set(y,S),qi().set(g,v),s.ccall("tp_clouds","number",["string","number","number","number","number","number","number","number","number"],[On,S,_,b,h.e0,h.e1,h.scale,v,g.length]),s._free(S),s._free(v)}catch(h){console.warn("no clouds",h)}try{let h=await Ko(`data/${tp}.bin`),p=s._malloc(h.length);qi().set(h,p),s._tp_gi(p,h.length),s._free(p)}catch(h){console.warn("no gi.bin",h)}Fn(85,"\u5149\u3068\u5F71\u3092\u8A08\u7B97\u4E2D\uFF08\u7A7A\u306E\u898B\u3048\u5177\u5408\u3068\u3001\u4E8B\u524D\u8A08\u7B97\u3057\u305F\u9593\u63A5\u5149\uFF09"),await Wi(),s.ccall("tp_finish",null,["string"],[ep]),Fn(100,""),rp(s)}var ds=null,Xi={KeyW:0,KeyA:1,KeyS:2,KeyD:3,ShiftLeft:4,ShiftRight:4,KeyC:5,ArrowLeft:6,ArrowRight:7,ArrowUp:8,ArrowDown:9,KeyQ:10,KeyE:11};function hc(){let s=new URLSearchParams(location.search),t=fs[(fs.indexOf(Yi)+1)%fs.length];t==="clear"?s.delete("sky"):s.set("sky",t),location.search=s.toString()}function fc(){let s=new URLSearchParams(location.search);Bn==="spring"?s.set("season","autumn"):s.delete("season"),location.search=s.toString()}function rp(s){let t=Pe("view"),e=t.getContext("2d"),n=document.createElement("canvas"),i=!!(n.getContext("webgl2")||n.getContext("webgl")),r=!1;navigator.gpu?.requestAdapter().then(P=>{r=!!P},()=>{});let o=Pe("engine"),a=0;document.body.classList.add("ready");let c=Pe("info"),u=[.25,.33,.4,.5,.6,.75,1],l=Number(en.get("scale")??0)||.5,f=0,d=!en.get("scale"),h=(()=>{try{return localStorage.getItem("kanda_quality")}catch{return null}})(),p=en.has("quality")?en.get("quality")!=="0":h!=="0",g=()=>Math.min(2,window.devicePixelRatio||1),_=-1e9,b=.5,m=new Set;function M(P){p=P,l=P?g():b,f=performance.now();try{localStorage.setItem("kanda_quality",P?"1":"0")}catch{}Pe("quality").textContent=P?"\u901F\u5EA6\u512A\u5148\u306B\u3059\u308B (G)":"\u753B\u8CEA\u512A\u5148\u306B\u3059\u308B (G)",s._tp_petals(P&&Bn==="spring"&&en.get("petals")!=="0"?1:0)}M(p),Pe("quality").addEventListener("click",P=>{P.stopPropagation(),M(!p)}),Pe("season").textContent=Yi==="overcast"?"\u6674\u308C\u306B\u3059\u308B (Y)":"\u66C7\u308A\u306B\u3059\u308B (Y)",Pe("season").addEventListener("click",P=>{P.stopPropagation(),hc()}),Pe("wseason").textContent=Bn==="spring"?"\u79CB\u306B\u3059\u308B (K)":"\u6625\u306B\u3059\u308B (K)",Pe("wseason").addEventListener("click",P=>{P.stopPropagation(),fc()});let x=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","KeyQ","KeyE"]);window.addEventListener("keydown",P=>{x.has(P.code)&&!P.metaKey&&!P.ctrlKey&&!P.altKey&&m.add(P.code)}),window.addEventListener("keyup",P=>m.delete(P.code)),window.addEventListener("blur",()=>m.clear()),window.addEventListener("mousemove",()=>{document.pointerLockElement===t&&(_=performance.now())}),window.addEventListener("pointermove",P=>{P.pointerType!=="mouse"&&(_=performance.now())});let y=en.get("perf")==="1";c.hidden=!y;let S=()=>{document.body.classList.remove("help"),t.requestPointerLock?.()};t.addEventListener("click",S),Pe("help").addEventListener("click",S),window.addEventListener("mousemove",P=>{document.pointerLockElement===t&&s._tp_look(P.movementX,P.movementY)}),window.addEventListener("keydown",P=>{if(!(P.metaKey||P.ctrlKey||P.altKey)){if(P.code in Xi){P.preventDefault(),s._tp_key(Xi[P.code],1);return}P.repeat||(P.code==="KeyT"?E=0:P.code==="KeyR"?s._tp_restart():P.code==="KeyH"?document.body.classList.toggle("help"):P.code==="KeyF"?cc():P.code==="KeyP"?(y=!y,c.hidden=!y):P.code==="KeyG"?M(!p):P.code==="KeyY"?hc():P.code==="KeyK"?fc():P.code==="Escape"&&document.body.classList.add("help"))}}),window.addEventListener("keyup",P=>{P.code in Xi&&s._tp_key(Xi[P.code],0)}),window.addEventListener("blur",()=>{for(let P of Object.values(Xi))s._tp_key(P,0)}),Pe("full").addEventListener("click",P=>{P.stopPropagation(),cc()});let v=new Map;t.addEventListener("pointerdown",P=>{P.pointerType!=="mouse"&&(v.set(P.pointerId,{x:P.clientX,y:P.clientY}),document.body.classList.remove("help"),v.size>=2&&s._tp_key(0,1))}),t.addEventListener("pointermove",P=>{let L=v.get(P.pointerId);L&&(s._tp_look((P.clientX-L.x)*1.6,(P.clientY-L.y)*1.6),L.x=P.clientX,L.y=P.clientY)});let w=P=>{v.delete(P.pointerId),v.size<2&&s._tp_key(0,0)};t.addEventListener("pointerup",w),t.addEventListener("pointercancel",w);let T=performance.now(),A=40,E=Number(en.get("tt")??-30),R=0,N=0,C=null;function I(P){let L=Math.min(.072,(P-T)/1e3);T=P,m.size&&(_=P),p&&(l=P-_<400?b:g());let B=Math.max(1,Math.round(jo.clientWidth*l)),V=Math.max(1,Math.round(jo.clientHeight*l));(t.width!==B||t.height!==V)&&(t.width=B,t.height=V);let X=performance.now();if(E+=L,ds){let yt=nc(ds.models,Ql(ds.timetable,E));yt.byteLength>N&&(R&&s._free(R),N=yt.byteLength+1024,R=s._malloc(N)),lc().set(yt,R>>2),s._tp_cars(R,yt.length/13)}let K=s._tp_frame(L,B,V);(!C||C.width!==B||C.height!==V)&&(C=new ImageData(B,V)),C.data.set(qi().subarray(K,K+B*V*4)),e.putImageData(C,0,0);let et=performance.now()-X;if(A=A*.9+et*.1,d&&!p&&P-f>1500){let yt=u.indexOf(l);A>42&&yt>0?(l=u[yt-1],f=P):A<20&&yt<u.length-1&&(l=u[yt+1],f=P),b=l}let U=s._tp_info()>>2,z=lc();y&&(c.textContent=`${B}x${V}  ${A.toFixed(1)} ms  ${KANDA_THREADS} threads  ${z[U+1]} clusters  ${z[U+2]} tris  ${(z[U+3]/1e3).toFixed(0)}k px  x ${z[U+4].toFixed(2)} y ${z[U+10].toFixed(2)} z ${z[U+5].toFixed(2)}  scene ${z[U+9].toFixed(2)}M tris`),P-a>500&&(a=P,o.innerHTML=`\u63CF\u753B: <b>WebGL\u30FBWebGPU \u306A\u3057</b> \u2014 CPU\uFF08C++\u2192WASM, ${KANDA_THREADS} \u30B9\u30EC\u30C3\u30C9\uFF09\u3067\u63CF\u3044\u3066 Canvas 2D \u306B\u8EE2\u9001 \xB7 ${p?"\u753B\u8CEA\u512A\u5148":"\u901F\u5EA6\u512A\u5148"} ${B}\xD7${V} ${A.toFixed(0)} ms \xB7 \u3053\u306E\u30D6\u30E9\u30A6\u30B6\u306E WebGL ${i?"\u3042\u308A":"\u306A\u3057"} / WebGPU ${r?"\u3042\u308A":"\u306A\u3057"}\uFF08\u3069\u3061\u3089\u3082\u672A\u4F7F\u7528\uFF09`),Pe("year").textContent=Qd[On]??"",requestAnimationFrame(I)}requestAnimationFrame(I)}ip().catch(s=>{console.error(s),mc.textContent="\u30A8\u30E9\u30FC: "+(s?.message??s),document.body.classList.add("failed")});})();
