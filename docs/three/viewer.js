(()=>{var op=Object.defineProperty;var ap=(i,e,t)=>e in i?op(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var Pi=(i,e,t)=>ap(i,typeof e!="symbol"?e+"":e,t);var Fh=0,Lc=1,Oh=2;var Vs=1,Na=2,Vr=3,hi=0,dn=1,Ft=2,ln=0,Hr=1,Uc=2,Fc=3,Oc=4,La=5;var Zn=100,Bh=101,zh=102,Gh=103,kh=104,sr=200,Vh=201,Hh=202,Wh=203,Bc=204,zc=205,Hs=206,Xh=207,Ws=208,qh=209,Yh=210,Zh=211,jh=212,Kh=213,Jh=214,Ko=0,Jo=1,Qo=2,Pr=3,$o=4,ea=5,ta=6,na=7,Gc=0,Qh=1,$h=2,fi=0,Xs=1,qs=2,Ys=3,Zs=4,js=5,or=6,Ks=7;var kc=300,ar=301,Wr=302,Xr=303,Ua=304,Vt=1e3,Xn=1001,ia=1002,zt=1003,ef=1004;var Js=1005;var wt=1006,Fa=1007;var ri=1008;var bn=1009,Vc=1010,Hc=1011,qr=1012,Oa=1013,si=1014,Pn=1015,Ot=1016,Ba=1017,za=1018,Ai=1020,Wc=35902,Xc=35899,qc=1021,Yc=1022,cn=1023,wi=1026,oi=1027,Zc=1028,Ga=1029,Hi=1030,ka=1031;var Va=1033,Qs=33776,$s=33777,eo=33778,to=33779,Ha=35840,Wa=35841,Xa=35842,qa=35843,Ya=36196,Za=37492,ja=37496,Ka=37488,Ja=37489,no=37490,Qa=37491,$a=37808,el=37809,tl=37810,nl=37811,il=37812,rl=37813,sl=37814,ol=37815,al=37816,ll=37817,cl=37818,ul=37819,hl=37820,fl=37821,dl=36492,pl=36494,ml=36495,gl=36283,xl=36284,io=36285,vl=36286;var ms=2300,ra=2301,Yo=2302,Mc=2303,Sc=2400,Tc=2401,wc=2402;var tf=3200;var ro=0,nf=1,zn="",Ut="srgb",er="srgb-linear",gs="linear",Mt="srgb";var Zo=7680;var rf=519,sf=512,of=513,af=514,jc=515,lf=516,cf=517,Kc=518,Jc=519,uf=35044;var Qc="300 es",qn=2e3,Ir=2001;function lp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function cp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Dr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function hf(){let i=Dr("canvas");return i.style.display="block",i}var rh={},Nr=null;function $c(...i){let e="THREE."+i.shift();Nr?Nr("log",e,...i):console.log(e,...i)}function ff(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function rt(...i){i=ff(i);let e="THREE."+i.shift();if(Nr)Nr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ot(...i){i=ff(i);let e="THREE."+i.shift();if(Nr)Nr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function fs(...i){let e=i.join(" ");e in rh||(rh[e]=!0,rt(...i))}function df(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var pf={[Ko]:Ko,[Qo]:ta,[$o]:$o,[Pr]:ea,[Jo]:Jo,[ta]:Qo,[na]:na,[ea]:Pr},ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Jl=Math.PI/180,sa=180/Math.PI;function Yr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function mt(i,e,t){return Math.max(e,Math.min(t,i))}function up(i,e){return(i%e+e)%e}function Ql(i,e,t){return(1-t)*i+t*e}function mf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function eu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hp(i,e){if(e.constructor===Float32Array)return i;let t=eu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function fp(i,e){if(e.constructor===Float32Array)return i;let t=eu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ou=class ou{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ou.prototype.isVector2=!0;var Pe=ou,Zt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],d=n[r+3],f=s[o+0],h=s[o+1],p=s[o+2],y=s[o+3];if(d!==y||l!==f||c!==h||u!==p){let m=l*f+c*h+u*p+d*y;m<0&&(f=-f,h=-h,p=-p,y=-y,m=-m);let x=1-a;if(m<.9995){let v=Math.acos(m),T=Math.sin(v);x=Math.sin(x*v)/T,a=Math.sin(a*v)/T,l=l*x+f*a,c=c*x+h*a,u=u*x+p*a,d=d*x+y*a}else{l=l*x+f*a,c=c*x+h*a,u=u*x+p*a,d=d*x+y*a;let v=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=v,c*=v,u*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],d=s[o],f=s[o+1],h=s[o+2],p=s[o+3];return e[t]=a*p+u*d+l*h-c*f,e[t+1]=l*p+u*f+c*d-a*h,e[t+2]=c*p+u*h+a*f-l*d,e[t+3]=u*p-a*d-l*f-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),d=a(s/2),f=l(n/2),h=l(r/2),p=l(s/2);switch(o){case"XYZ":this._x=f*u*d+c*h*p,this._y=c*h*d-f*u*p,this._z=c*u*p+f*h*d,this._w=c*u*d-f*h*p;break;case"YXZ":this._x=f*u*d+c*h*p,this._y=c*h*d-f*u*p,this._z=c*u*p-f*h*d,this._w=c*u*d+f*h*p;break;case"ZXY":this._x=f*u*d-c*h*p,this._y=c*h*d+f*u*p,this._z=c*u*p+f*h*d,this._w=c*u*d-f*h*p;break;case"ZYX":this._x=f*u*d-c*h*p,this._y=c*h*d+f*u*p,this._z=c*u*p-f*h*d,this._w=c*u*d+f*h*p;break;case"YZX":this._x=f*u*d+c*h*p,this._y=c*h*d+f*u*p,this._z=c*u*p-f*h*d,this._w=c*u*d-f*h*p;break;case"XZY":this._x=f*u*d-c*h*p,this._y=c*h*d-f*u*p,this._z=c*u*p+f*h*d,this._w=c*u*d+f*h*p;break;default:rt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=n+a+d;if(f>0){let h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-c)*h,this._z=(o-r)*h}else if(n>a&&n>d){let h=2*Math.sqrt(1+n-a-d);this._w=(u-l)/h,this._x=.25*h,this._y=(r+o)/h,this._z=(s+c)/h}else if(a>d){let h=2*Math.sqrt(1+a-n-d);this._w=(s-c)/h,this._x=(r+o)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+d-n-a);this._w=(o-r)/h,this._x=(s+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},au=class au{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),u=2*(a*t-s*r),d=2*(s*n-o*t);return this.x=t+l*c+o*d-a*u,this.y=n+l*u+a*c-s*d,this.z=r+l*d+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return $l.copy(this).projectOnVector(e),this.sub($l)}reflect(e){return this.sub($l.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};au.prototype.isVector3=!0;var V=au,$l=new V,sh=new Zt,lu=class lu{constructor(e,t,n,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],f=n[2],h=n[5],p=n[8],y=r[0],m=r[3],x=r[6],v=r[1],T=r[4],b=r[7],_=r[2],S=r[5],g=r[8];return s[0]=o*y+a*v+l*_,s[3]=o*m+a*T+l*S,s[6]=o*x+a*b+l*g,s[1]=c*y+u*v+d*_,s[4]=c*m+u*T+d*S,s[7]=c*x+u*b+d*g,s[2]=f*y+h*v+p*_,s[5]=f*m+h*T+p*S,s[8]=f*x+h*b+p*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,f=a*l-u*s,h=c*s-o*l,p=t*d+n*f+r*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=d*y,e[1]=(r*c-u*n)*y,e[2]=(a*n-r*o)*y,e[3]=f*y,e[4]=(u*t-r*l)*y,e[5]=(r*s-a*t)*y,e[6]=h*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return fs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ec.makeScale(e,t)),this}rotate(e){return fs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ec.makeRotation(-e)),this}translate(e,t){return fs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ec.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};lu.prototype.isMatrix3=!0;var lt=lu,ec=new lt,oh=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ah=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dp(){let i={enabled:!0,workingColorSpace:er,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Mt&&(r.r=Ti(r.r),r.g=Ti(r.g),r.b=Ti(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(r.r=Cr(r.r),r.g=Cr(r.g),r.b=Cr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===zn?gs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[er]:{primaries:e,whitePoint:n,transfer:gs,toXYZ:oh,fromXYZ:ah,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:oh,fromXYZ:ah,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),i}var pt=dp();function Ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Cr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var mr,oa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{mr===void 0&&(mr=Dr("canvas")),mr.width=e.width,mr.height=e.height;let r=mr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=mr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Dr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ti(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ti(t[n]/255)*255):t[n]=Ti(t[n]);return{data:t,width:e.width,height:e.height}}else return rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},pp=0,Lr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=Yr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(tc(r[o].image)):s.push(tc(r[o]))}else s=tc(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function tc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?oa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(rt("Texture: Unable to serialize Texture."),{})}var mp=0,nc=new V,jt=class i extends ci{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Xn,r=Xn,s=wt,o=ri,a=cn,l=bn,c=i.DEFAULT_ANISOTROPY,u=zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=Yr(),this.name="",this.source=new Lr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nc).x}get height(){return this.source.getSize(nc).y}get depth(){return this.source.getSize(nc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){rt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){rt(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vt:e.x=e.x-Math.floor(e.x);break;case Xn:e.x=e.x<0?0:1;break;case ia:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vt:e.y=e.y-Math.floor(e.y);break;case Xn:e.y=e.y<0?0:1;break;case ia:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=kc;jt.DEFAULT_ANISOTROPY=1;var cu=class cu{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],h=l[5],p=l[9],y=l[2],m=l[6],x=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-y)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+y)<.1&&Math.abs(p+m)<.1&&Math.abs(c+h+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,b=(h+1)/2,_=(x+1)/2,S=(u+f)/4,g=(d+y)/4,M=(p+m)/4;return T>b&&T>_?T<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(T),r=S/n,s=g/n):b>_?b<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),n=S/r,s=M/r):_<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(_),n=g/s,r=M/s),this.set(n,r,s,t),this}let v=Math.sqrt((m-p)*(m-p)+(d-y)*(d-y)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(d-y)/v,this.z=(f-u)/v,this.w=Math.acos((c+h+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};cu.prototype.isVector4=!0;var Ct=cu,aa=class extends ci{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new jt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Lr(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ht=class extends aa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},xs=class extends jt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=zt,this.minFilter=zt,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ur=class extends jt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=zt,this.minFilter=zt,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Da=class Da{constructor(e,t,n,r,s,o,a,l,c,u,d,f,h,p,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,u,d,f,h,p,y,m)}set(e,t,n,r,s,o,a,l,c,u,d,f,h,p,y,m){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=r,x[1]=s,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=u,x[10]=d,x[14]=f,x[3]=h,x[7]=p,x[11]=y,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Da().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/gr.setFromMatrixColumn(e,0).length(),s=1/gr.setFromMatrixColumn(e,1).length(),o=1/gr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let f=o*u,h=o*d,p=a*u,y=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=h+p*c,t[5]=f-y*c,t[9]=-a*l,t[2]=y-f*c,t[6]=p+h*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,h=l*d,p=c*u,y=c*d;t[0]=f+y*a,t[4]=p*a-h,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=h*a-p,t[6]=y+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,h=l*d,p=c*u,y=c*d;t[0]=f-y*a,t[4]=-o*d,t[8]=p+h*a,t[1]=h+p*a,t[5]=o*u,t[9]=y-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,h=o*d,p=a*u,y=a*d;t[0]=l*u,t[4]=p*c-h,t[8]=f*c+y,t[1]=l*d,t[5]=y*c+f,t[9]=h*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,h=o*c,p=a*l,y=a*c;t[0]=l*u,t[4]=y-f*d,t[8]=p*d+h,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=h*d+p,t[10]=f-y*d}else if(e.order==="XZY"){let f=o*l,h=o*c,p=a*l,y=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+y,t[5]=o*u,t[9]=h*d-p,t[2]=p*d-h,t[6]=a*u,t[10]=y*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gp,e,xp)}lookAt(e,t,n){let r=this.elements;return In.subVectors(e,t),In.lengthSq()===0&&(In.z=1),In.normalize(),Ii.crossVectors(n,In),Ii.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Ii.crossVectors(n,In)),Ii.normalize(),So.crossVectors(In,Ii),r[0]=Ii.x,r[4]=So.x,r[8]=In.x,r[1]=Ii.y,r[5]=So.y,r[9]=In.y,r[2]=Ii.z,r[6]=So.z,r[10]=In.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],f=n[9],h=n[13],p=n[2],y=n[6],m=n[10],x=n[14],v=n[3],T=n[7],b=n[11],_=n[15],S=r[0],g=r[4],M=r[8],R=r[12],w=r[1],A=r[5],P=r[9],O=r[13],C=r[2],N=r[6],F=r[10],U=r[14],G=r[3],B=r[7],H=r[11],q=r[15];return s[0]=o*S+a*w+l*C+c*G,s[4]=o*g+a*A+l*N+c*B,s[8]=o*M+a*P+l*F+c*H,s[12]=o*R+a*O+l*U+c*q,s[1]=u*S+d*w+f*C+h*G,s[5]=u*g+d*A+f*N+h*B,s[9]=u*M+d*P+f*F+h*H,s[13]=u*R+d*O+f*U+h*q,s[2]=p*S+y*w+m*C+x*G,s[6]=p*g+y*A+m*N+x*B,s[10]=p*M+y*P+m*F+x*H,s[14]=p*R+y*O+m*U+x*q,s[3]=v*S+T*w+b*C+_*G,s[7]=v*g+T*A+b*N+_*B,s[11]=v*M+T*P+b*F+_*H,s[15]=v*R+T*O+b*U+_*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],h=e[14],p=e[3],y=e[7],m=e[11],x=e[15],v=l*h-c*f,T=a*h-c*d,b=a*f-l*d,_=o*h-c*u,S=o*f-l*u,g=o*d-a*u;return t*(y*v-m*T+x*b)-n*(p*v-m*_+x*S)+r*(p*T-y*_+x*g)-s*(p*b-y*S+m*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(s*u-a*l)+r*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],h=e[11],p=e[12],y=e[13],m=e[14],x=e[15],v=t*a-n*o,T=t*l-r*o,b=t*c-s*o,_=n*l-r*a,S=n*c-s*a,g=r*c-s*l,M=u*y-d*p,R=u*m-f*p,w=u*x-h*p,A=d*m-f*y,P=d*x-h*y,O=f*x-h*m,C=v*O-T*P+b*A+_*w-S*R+g*M;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/C;return e[0]=(a*O-l*P+c*A)*N,e[1]=(r*P-n*O-s*A)*N,e[2]=(y*g-m*S+x*_)*N,e[3]=(f*S-d*g-h*_)*N,e[4]=(l*w-o*O-c*R)*N,e[5]=(t*O-r*w+s*R)*N,e[6]=(m*b-p*g-x*T)*N,e[7]=(u*g-f*b+h*T)*N,e[8]=(o*P-a*w+c*M)*N,e[9]=(n*w-t*P-s*M)*N,e[10]=(p*S-y*b+x*v)*N,e[11]=(d*b-u*S-h*v)*N,e[12]=(a*R-o*A-l*M)*N,e[13]=(t*A-n*R+r*M)*N,e[14]=(y*T-p*_-m*v)*N,e[15]=(u*_-d*T+f*v)*N,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,d=a+a,f=s*c,h=s*u,p=s*d,y=o*u,m=o*d,x=a*d,v=l*c,T=l*u,b=l*d,_=n.x,S=n.y,g=n.z;return r[0]=(1-(y+x))*_,r[1]=(h+b)*_,r[2]=(p-T)*_,r[3]=0,r[4]=(h-b)*S,r[5]=(1-(f+x))*S,r[6]=(m+v)*S,r[7]=0,r[8]=(p+T)*g,r[9]=(m-v)*g,r[10]=(1-(f+y))*g,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let o=gr.set(r[0],r[1],r[2]).length(),a=gr.set(r[4],r[5],r[6]).length(),l=gr.set(r[8],r[9],r[10]).length();s<0&&(o=-o),$n.copy(this);let c=1/o,u=1/a,d=1/l;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=u,$n.elements[5]*=u,$n.elements[6]*=u,$n.elements[8]*=d,$n.elements[9]*=d,$n.elements[10]*=d,t.setFromRotationMatrix($n),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,r,s,o,a=qn,l=!1){let c=this.elements,u=2*s/(t-e),d=2*s/(n-r),f=(t+e)/(t-e),h=(n+r)/(n-r),p,y;if(l)p=s/(o-s),y=o*s/(o-s);else if(a===qn)p=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===Ir)p=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=qn,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-r),f=-(t+e)/(t-e),h=-(n+r)/(n-r),p,y;if(l)p=1/(o-s),y=o/(o-s);else if(a===qn)p=-2/(o-s),y=-(o+s)/(o-s);else if(a===Ir)p=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Da.prototype.isMatrix4=!0;var ut=Da,gr=new V,$n=new ut,gp=new V(0,0,0),xp=new V(1,1,1),Ii=new V,So=new V,In=new V,lh=new ut,ch=new Zt,Ln=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],d=r[2],f=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin(mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(mt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-mt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return lh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ch.setFromEuler(this),this.setFromQuaternion(ch,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ln.DEFAULT_ORDER="XYZ";var vs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},vp=0,uh=new V,xr=new Zt,vi=new ut,To=new V,as=new V,yp=new V,bp=new Zt,hh=new V(1,0,0),fh=new V(0,1,0),dh=new V(0,0,1),ph={type:"added"},_p={type:"removed"},vr={type:"childadded",child:null},ic={type:"childremoved",child:null},yn=class i extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=Yr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new Ln,n=new Zt,r=new V(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ut},normalMatrix:{value:new lt}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.multiply(xr),this}rotateOnWorldAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.premultiply(xr),this}rotateX(e){return this.rotateOnAxis(hh,e)}rotateY(e){return this.rotateOnAxis(fh,e)}rotateZ(e){return this.rotateOnAxis(dh,e)}translateOnAxis(e,t){return uh.copy(e).applyQuaternion(this.quaternion),this.position.add(uh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hh,e)}translateY(e){return this.translateOnAxis(fh,e)}translateZ(e){return this.translateOnAxis(dh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?To.copy(e):To.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),as.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(as,To,this.up):vi.lookAt(To,as,this.up),this.quaternion.setFromRotationMatrix(vi),r&&(vi.extractRotation(r.matrixWorld),xr.setFromRotationMatrix(vi),this.quaternion.premultiply(xr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ph),vr.child=e,this.dispatchEvent(vr),vr.child=null):ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_p),ic.child=e,this.dispatchEvent(ic),ic.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ph),vr.child=e,this.dispatchEvent(vr),vr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,e,yp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,bp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),f=o(e.skeletons),h=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),h.length>0&&(n.animations=h),p.length>0&&(n.nodes=p)}return n.object=r,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};yn.DEFAULT_UP=new V(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rt=class extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Mp={type:"move"},Fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),x=this._getHandJoint(c,y);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),h=.02,p=.005;c.inputState.pinching&&f>h+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=h-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Mp)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Rt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},gf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},wo={h:0,s:0,l:0};function rc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var He=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=pt.workingColorSpace){if(e=up(e,1),t=mt(t,0,1),n=mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=rc(o,s,e+1/3),this.g=rc(o,s,e),this.b=rc(o,s,e-1/3)}return pt.colorSpaceToWorking(this,r),this}setStyle(e,t=Ut){function n(s){s!==void 0&&parseFloat(s)<1&&rt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:rt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);rt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let n=gf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):rt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ti(e.r),this.g=Ti(e.g),this.b=Ti(e.b),this}copyLinearToSRGB(e){return this.r=Cr(e.r),this.g=Cr(e.g),this.b=Cr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return pt.workingToColorSpace(vn.copy(this),e),Math.round(mt(vn.r*255,0,255))*65536+Math.round(mt(vn.g*255,0,255))*256+Math.round(mt(vn.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(vn.copy(this),t);let n=vn.r,r=vn.g,s=vn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-n)/d+2;break;case s:l=(n-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=Ut){pt.workingToColorSpace(vn.copy(this),e);let t=vn.r,n=vn.g,r=vn.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Di),this.setHSL(Di.h+e,Di.s+t,Di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Di),e.getHSL(wo);let n=Ql(Di.h,wo.h,t),r=Ql(Di.s,wo.s,t),s=Ql(Di.l,wo.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new He;He.NAMES=gf;var Or=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new He(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ys=class extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ei=new V,yi=new V,sc=new V,bi=new V,yr=new V,br=new V,mh=new V,oc=new V,ac=new V,lc=new V,cc=new Ct,uc=new Ct,hc=new Ct,Fi=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ei.subVectors(e,t),r.cross(ei);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){ei.subVectors(r,t),yi.subVectors(n,t),sc.subVectors(e,t);let o=ei.dot(ei),a=ei.dot(yi),l=ei.dot(sc),c=yi.dot(yi),u=yi.dot(sc),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let f=1/d,h=(c*l-a*u)*f,p=(o*u-a*l)*f;return s.set(1-h-p,p,h)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,bi.x),l.addScaledVector(o,bi.y),l.addScaledVector(a,bi.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return cc.setScalar(0),uc.setScalar(0),hc.setScalar(0),cc.fromBufferAttribute(e,t),uc.fromBufferAttribute(e,n),hc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(cc,s.x),o.addScaledVector(uc,s.y),o.addScaledVector(hc,s.z),o}static isFrontFacing(e,t,n,r){return ei.subVectors(n,t),yi.subVectors(e,t),ei.cross(yi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),ei.cross(yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;yr.subVectors(r,n),br.subVectors(s,n),oc.subVectors(e,n);let l=yr.dot(oc),c=br.dot(oc);if(l<=0&&c<=0)return t.copy(n);ac.subVectors(e,r);let u=yr.dot(ac),d=br.dot(ac);if(u>=0&&d<=u)return t.copy(r);let f=l*d-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(yr,o);lc.subVectors(e,s);let h=yr.dot(lc),p=br.dot(lc);if(p>=0&&h<=p)return t.copy(s);let y=h*c-l*p;if(y<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(br,a);let m=u*p-h*d;if(m<=0&&d-u>=0&&h-p>=0)return mh.subVectors(s,r),a=(d-u)/(d-u+(h-p)),t.copy(r).addScaledVector(mh,a);let x=1/(m+y+f);return o=y*x,a=f*x,t.copy(n).addScaledVector(yr,o).addScaledVector(br,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Oi=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ti):ti.fromBufferAttribute(s,o),ti.applyMatrix4(e.matrixWorld),this.expandByPoint(ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ao.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ao.copy(n.boundingBox)),Ao.applyMatrix4(e.matrixWorld),this.union(Ao)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ti),ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ls),Eo.subVectors(this.max,ls),_r.subVectors(e.a,ls),Mr.subVectors(e.b,ls),Sr.subVectors(e.c,ls),Ni.subVectors(Mr,_r),Li.subVectors(Sr,Mr),ji.subVectors(_r,Sr);let t=[0,-Ni.z,Ni.y,0,-Li.z,Li.y,0,-ji.z,ji.y,Ni.z,0,-Ni.x,Li.z,0,-Li.x,ji.z,0,-ji.x,-Ni.y,Ni.x,0,-Li.y,Li.x,0,-ji.y,ji.x,0];return!fc(t,_r,Mr,Sr,Eo)||(t=[1,0,0,0,1,0,0,0,1],!fc(t,_r,Mr,Sr,Eo))?!1:(Ro.crossVectors(Ni,Li),t=[Ro.x,Ro.y,Ro.z],fc(t,_r,Mr,Sr,Eo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_i=[new V,new V,new V,new V,new V,new V,new V,new V],ti=new V,Ao=new Oi,_r=new V,Mr=new V,Sr=new V,Ni=new V,Li=new V,ji=new V,ls=new V,Eo=new V,Ro=new V,Ki=new V;function fc(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Ki.fromArray(i,s);let a=r.x*Math.abs(Ki.x)+r.y*Math.abs(Ki.y)+r.z*Math.abs(Ki.z),l=e.dot(Ki),c=t.dot(Ki),u=n.dot(Ki);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Si=Sp();function Sp(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,r[l]=24,r[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,r[l]=-c-1,r[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,r[l]=13,r[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,r[l]=24,r[l|256]=24):(n[l]=31744,n[l|256]=64512,r[l]=13,r[l|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,s[l]=c|u}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:a}}function Tp(i){Math.abs(i)>65504&&rt("DataUtils.toHalfFloat(): Value out of range."),i=mt(i,-65504,65504),Si.floatView[0]=i;let e=Si.uint32View[0],t=e>>23&511;return Si.baseTable[t]+((e&8388607)>>Si.shiftTable[t])}function wp(i){let e=i>>10;return Si.uint32View[0]=Si.mantissaTable[Si.offsetTable[e]+(i&1023)]+Si.exponentTable[e],Si.floatView[0]}var tr=class{static toHalfFloat(e){return Tp(e)}static fromHalfFloat(e){return wp(e)}},Qt=new V,Co=new Pe,Ap=0,$t=class extends ci{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ap++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=uf,this.updateRanges=[],this.gpuType=Pn,this.version=0,this._normalizationScale=e!==void 0?eu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Co.fromBufferAttribute(this,t),Co.applyMatrix3(e),this.setXY(t,Co.x,Co.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):hp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):fp(e,this.array)}};var bs=class extends $t{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var _s=class extends $t{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ne=class extends $t{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ep=new Oi,cs=new V,dc=new V,nr=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ep.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cs.subVectors(e,this.center);let t=cs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(cs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(dc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cs.copy(e.center).add(dc)),this.expandByPoint(cs.copy(e.center).sub(dc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Rp=0,Wn=new ut,pc=new yn,Tr=new V,Dn=new Oi,us=new Oi,an=new V,ct=class i extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=Yr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(lp(e)?_s:bs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new lt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,t,n){return Wn.makeTranslation(e,t,n),this.applyMatrix4(Wn),this}scale(e,t,n){return Wn.makeScale(e,t,n),this.applyMatrix4(Wn),this}lookAt(e){return pc.lookAt(e),pc.updateMatrix(),this.applyMatrix4(pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tr).negate(),this.translate(Tr.x,Tr.y,Tr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ne(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Dn.setFromBufferAttribute(s),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];us.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(Dn.min,us.min),Dn.expandByPoint(an),an.addVectors(Dn.max,us.max),Dn.expandByPoint(an)):(Dn.expandByPoint(us.min),Dn.expandByPoint(us.max))}Dn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)an.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(an));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)an.fromBufferAttribute(a,c),l&&(Tr.fromBufferAttribute(e,c),an.add(Tr)),r=Math.max(r,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new $t(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new V,l[R]=new V;let u=new V,d=new V,f=new V,h=new Pe,p=new Pe,y=new Pe,m=new V,x=new V;function v(R,w,A){c[R]=c[w]=c[A]=1,u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,w),f.fromBufferAttribute(n,A),h.fromBufferAttribute(s,R),p.fromBufferAttribute(s,w),y.fromBufferAttribute(s,A),d.sub(u),f.sub(u),p.sub(h),y.sub(h);let P=1/(p.x*y.y-y.x*p.y);isFinite(P)&&(m.copy(d).multiplyScalar(y.y).addScaledVector(f,-p.y).multiplyScalar(P),x.copy(f).multiplyScalar(p.x).addScaledVector(d,-y.x).multiplyScalar(P),a[R].add(m),a[w].add(m),a[A].add(m),l[R].add(x),l[w].add(x),l[A].add(x))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let R=0,w=T.length;R<w;++R){let A=T[R],P=A.start,O=A.count;for(let C=P,N=P+O;C<N;C+=3)v(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let b=new V,_=new V,S=new V,g=new V;function M(R){S.fromBufferAttribute(r,R),g.copy(S);let w=a[R];b.copy(w),b.sub(S.multiplyScalar(S.dot(w))).normalize(),_.crossVectors(g,w);let P=_.dot(l[R])<0?-1:1;o.setXYZW(R,b.x,b.y,b.z,P)}for(let R=0,w=n.count;R<w;++R)c[R]&&M(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new $t(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,h=n.count;f<h;f++)n.setXYZ(f,0,0,0);let r=new V,s=new V,o=new V,a=new V,l=new V,c=new V,u=new V,d=new V;if(e)for(let f=0,h=e.count;f<h;f+=3){let p=e.getX(f+0),y=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,h=t.count;f<h;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,f=new c.constructor(l.length*u),h=0,p=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?h=l[y]*a.data.stride+a.offset:h=l[y]*u;for(let x=0;x<u;x++)f[p++]=c[h++]}return new $t(f,u,d)}if(this.index===null)return rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,d=c.length;u<d;u++){let f=c[u],h=e(f,n);l.push(h)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){let h=c[d];u.push(h.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],d=s[c];for(let f=0,h=d.length;f<h;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var mc=new V,Cp=new V,Pp=new lt,Nn=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=mc.subVectors(n,t).cross(Cp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(mc),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Pp.getNormalMatrix(e),r=this.coplanarPoint(mc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ip=0,ui=class extends ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=Yr(),this.name="",this.type="Material",this.blending=Hr,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bc,this.blendDst=zc,this.blendEquation=Zn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=Pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zo,this.stencilZFail=Zo,this.stencilZPass=Zo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){rt(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){rt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new He().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Nn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Pe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Mi=new V,gc=new V,Po=new V,Io=new V,Ms=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mi.copy(this.origin).addScaledVector(this.direction,t),Mi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){gc.copy(e).add(t).multiplyScalar(.5),Po.copy(t).sub(e).normalize(),Io.copy(this.origin).sub(gc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Po),a=Io.dot(this.direction),l=-Io.dot(Po),c=Io.lengthSq(),u=Math.abs(1-o*o),d,f,h,p;if(u>0)if(d=o*l-a,f=o*a-l,p=s*u,d>=0)if(f>=-p)if(f<=p){let y=1/u;d*=y,f*=y,h=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=s,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;else f=-s,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;else f<=-p?(d=Math.max(0,-(-o*s+a)),f=d>0?-s:Math.min(Math.max(-s,-l),s),h=-d*d+f*(f+2*l)+c):f<=p?(d=0,f=Math.min(Math.max(-s,-l),s),h=f*(f+2*l)+c):(d=Math.max(0,-(o*s+a)),f=d>0?s:Math.min(Math.max(-s,-l),s),h=-d*d+f*(f+2*l)+c);else f=o>0?-s:s,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(gc).addScaledVector(Po,f),h}intersectSphere(e,t){if(e.radius<0)return null;Mi.subVectors(e.center,this.origin);let n=Mi.dot(this.direction),r=Mi.dot(Mi)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Mi)!==null}intersectTriangle(e,t,n,r,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=e.x-o.x,f=e.y-o.y,h=e.z-o.z,p=t.x-o.x,y=t.y-o.y,m=t.z-o.z,x=n.x-o.x,v=n.y-o.y,T=n.z-o.z,b=Math.abs(l),_=Math.abs(c),S=Math.abs(u),g,M,R,w,A,P,O,C,N,F,U,G;if(b>=_&&b>=S?(R=l,P=d,N=p,G=x,l>=0?(g=c,M=u,w=f,A=h,O=y,C=m,F=v,U=T):(g=u,M=c,w=h,A=f,O=m,C=y,F=T,U=v)):_>=S?(R=c,P=f,N=y,G=v,c>=0?(g=u,M=l,w=h,A=d,O=m,C=p,F=T,U=x):(g=l,M=u,w=d,A=h,O=p,C=m,F=x,U=T)):(R=u,P=h,N=m,G=T,u>=0?(g=l,M=c,w=d,A=f,O=p,C=y,F=x,U=v):(g=c,M=l,w=f,A=d,O=y,C=p,F=v,U=x)),R===0)return null;let B=g/R,H=M/R,q=1/R,ue=w-B*P,ne=A-H*P,z=O-B*N,be=C-H*N,Se=F-B*G,Ie=U-H*G,ye=Se*be-Ie*z,De=ue*Ie-ne*Se,Ve=z*ne-be*ue;if(r){if(ye<0||De<0||Ve<0)return null}else if((ye<0||De<0||Ve<0)&&(ye>0||De>0||Ve>0))return null;let Le=ye+De+Ve;if(Le===0)return null;let We=q*(ye*P+De*N+Ve*G);return(Le>0?We<0:We>0)?null:this.at(We/Le,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},la=class extends ui{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=Gc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},gh=new ut,Ji=new Ms,Do=new nr,xh=new V,No=new V,Lo=new V,Uo=new V,xc=new V,Fo=new V,vh=new V,Oo=new V,it=class extends yn{constructor(e=new ct,t=new la){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Fo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],d=s[l];u!==0&&(xc.fromBufferAttribute(d,e),o?Fo.addScaledVector(xc,u):Fo.addScaledVector(xc.sub(t),u))}t.add(Fo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Do.copy(n.boundingSphere),Do.applyMatrix4(s),Ji.copy(e.ray).recast(e.near),!(Do.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(Do,xh)===null||Ji.origin.distanceToSquared(xh)>(e.far-e.near)**2))&&(gh.copy(s).invert(),Ji.copy(e.ray).applyMatrix4(gh),!(n.boundingBox!==null&&Ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ji)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,f=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,y=f.length;p<y;p++){let m=f[p],x=o[m.materialIndex],v=Math.max(m.start,h.start),T=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let b=v,_=T;b<_;b+=3){let S=a.getX(b),g=a.getX(b+1),M=a.getX(b+2);r=Bo(this,x,e,n,c,u,d,S,g,M),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,h.start),y=Math.min(a.count,h.start+h.count);for(let m=p,x=y;m<x;m+=3){let v=a.getX(m),T=a.getX(m+1),b=a.getX(m+2);r=Bo(this,o,e,n,c,u,d,v,T,b),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,y=f.length;p<y;p++){let m=f[p],x=o[m.materialIndex],v=Math.max(m.start,h.start),T=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let b=v,_=T;b<_;b+=3){let S=b,g=b+1,M=b+2;r=Bo(this,x,e,n,c,u,d,S,g,M),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,h.start),y=Math.min(l.count,h.start+h.count);for(let m=p,x=y;m<x;m+=3){let v=m,T=m+1,b=m+2;r=Bo(this,o,e,n,c,u,d,v,T,b),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Dp(i,e,t,n,r,s,o,a){let l;if(e.side===dn?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===hi,a),l===null)return null;Oo.copy(a),Oo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Oo);return c<t.near||c>t.far?null:{distance:c,point:Oo.clone(),object:i}}function Bo(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,No),i.getVertexPosition(l,Lo),i.getVertexPosition(c,Uo);let u=Dp(i,e,t,n,No,Lo,Uo,vh);if(u){let d=new V;Fi.getBarycoord(vh,No,Lo,Uo,d),r&&(u.uv=Fi.getInterpolatedAttribute(r,a,l,c,d,new Pe)),s&&(u.uv1=Fi.getInterpolatedAttribute(s,a,l,c,d,new Pe)),o&&(u.normal=Fi.getInterpolatedAttribute(o,a,l,c,d,new V),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new V,materialIndex:0};Fi.getNormal(No,Lo,Uo,f.normal),u.face=f,u.barycoord=d}return u}var ni=class extends jt{constructor(e=null,t=1,n=1,r,s,o,a,l,c=zt,u=zt,d,f){super(null,o,a,l,c,u,r,s,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qi=new nr,Np=new Pe(.5,.5),zo=new V,Bi=class{constructor(e=new Nn,t=new Nn,n=new Nn,r=new Nn,s=new Nn,o=new Nn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=qn,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],d=s[5],f=s[6],h=s[7],p=s[8],y=s[9],m=s[10],x=s[11],v=s[12],T=s[13],b=s[14],_=s[15];if(r[0].setComponents(c-o,h-u,x-p,_-v).normalize(),r[1].setComponents(c+o,h+u,x+p,_+v).normalize(),r[2].setComponents(c+a,h+d,x+y,_+T).normalize(),r[3].setComponents(c-a,h-d,x-y,_-T).normalize(),n)r[4].setComponents(l,f,m,b).normalize(),r[5].setComponents(c-l,h-f,x-m,_-b).normalize();else if(r[4].setComponents(c-l,h-f,x-m,_-b).normalize(),t===qn)r[5].setComponents(c+l,h+f,x+m,_+b).normalize();else if(t===Ir)r[5].setComponents(l,f,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(e){Qi.center.set(0,0,0);let t=Np.distanceTo(e.center);return Qi.radius=.7071067811865476+t,Qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(zo.x=r.normal.x>0?e.max.x:e.min.x,zo.y=r.normal.y>0?e.max.y:e.min.y,zo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(zo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yh=new ut,ca=class i{constructor(){this.coordinateSystem=qn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];yh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new Bi),n[r].setFromProjectionMatrix(yh,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Bi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ua=class extends ui{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},bh=new ut,Ac=new Ms,Go=new nr,ko=new V,Ss=class extends yn{constructor(e=new ct,t=new ua){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Go.copy(n.boundingSphere),Go.applyMatrix4(r),Go.radius+=s,e.ray.intersectsSphere(Go)===!1)return;bh.copy(r).invert(),Ac.copy(e.ray).applyMatrix4(bh);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),h=Math.min(c.count,o.start+o.count);for(let p=f,y=h;p<y;p++){let m=c.getX(p);ko.fromBufferAttribute(d,m),_h(ko,m,l,r,e,t,this)}}else{let f=Math.max(0,o.start),h=Math.min(d.count,o.start+o.count);for(let p=f,y=h;p<y;p++)ko.fromBufferAttribute(d,p),_h(ko,p,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function _h(i,e,t,n,r,s,o){let a=Ac.distanceSqToPoint(i);if(a<t){let l=new V;Ac.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ts=class extends jt{constructor(e=[],t=ar,n,r,s,o,a,l,c,u){super(e,t,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Un=class extends jt{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ii=class extends jt{constructor(e,t,n=si,r,s,o,a=zt,l=zt,c,u=wi,d=1){if(u!==wi&&u!==oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Lr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ws=class extends ii{constructor(e,t=si,n=ar,r,s,o=zt,a=zt,l,c=wi){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,s,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},As=class extends jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Xe=class i extends ct{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],d=[],f=0,h=0;p("z","y","x",-1,-1,n,t,e,o,s,0),p("z","y","x",1,-1,n,t,-e,o,s,1),p("x","z","y",1,1,e,n,t,r,o,2),p("x","z","y",1,-1,e,n,-t,r,o,3),p("x","y","z",1,-1,e,t,n,r,s,4),p("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(u,3)),this.setAttribute("uv",new Ne(d,2));function p(y,m,x,v,T,b,_,S,g,M,R){let w=b/g,A=_/M,P=b/2,O=_/2,C=S/2,N=g+1,F=M+1,U=0,G=0,B=new V;for(let H=0;H<F;H++){let q=H*A-O;for(let ue=0;ue<N;ue++){let ne=ue*w-P;B[y]=ne*v,B[m]=q*T,B[x]=C,c.push(B.x,B.y,B.z),B[y]=0,B[m]=0,B[x]=S>0?1:-1,u.push(B.x,B.y,B.z),d.push(ue/g),d.push(1-H/M),U+=1}}for(let H=0;H<M;H++)for(let q=0;q<g;q++){let ue=f+q+N*H,ne=f+q+N*(H+1),z=f+(q+1)+N*(H+1),be=f+(q+1)+N*H;l.push(ue,ne,be),l.push(ne,z,be),G+=6}a.addGroup(h,G,R),h+=G,f+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Xt=class i extends ct{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],d=[],f=[],h=[],p=0,y=[],m=n/2,x=0;v(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new Ne(d,3)),this.setAttribute("normal",new Ne(f,3)),this.setAttribute("uv",new Ne(h,2));function v(){let b=new V,_=new V,S=0,g=(t-e)/n;for(let M=0;M<=s;M++){let R=[],w=M/s,A=w*(t-e)+e;for(let P=0;P<=r;P++){let O=P/r,C=O*l+a,N=Math.sin(C),F=Math.cos(C);_.x=A*N,_.y=-w*n+m,_.z=A*F,d.push(_.x,_.y,_.z),b.set(N,g,F).normalize(),f.push(b.x,b.y,b.z),h.push(O,1-w),R.push(p++)}y.push(R)}for(let M=0;M<r;M++)for(let R=0;R<s;R++){let w=y[R][M],A=y[R+1][M],P=y[R+1][M+1],O=y[R][M+1];(e>0||R!==0)&&(u.push(w,A,O),S+=3),(t>0||R!==s-1)&&(u.push(A,P,O),S+=3)}c.addGroup(x,S,0),x+=S}function T(b){let _=p,S=new Pe,g=new V,M=0,R=b===!0?e:t,w=b===!0?1:-1;for(let P=1;P<=r;P++)d.push(0,m*w,0),f.push(0,w,0),h.push(.5,.5),p++;let A=p;for(let P=0;P<=r;P++){let C=P/r*l+a,N=Math.cos(C),F=Math.sin(C);g.x=R*F,g.y=m*w,g.z=R*N,d.push(g.x,g.y,g.z),f.push(0,w,0),S.x=N*.5+.5,S.y=F*.5*w+.5,h.push(S.x,S.y),p++}for(let P=0;P<r;P++){let O=_+P,C=A+P;b===!0?u.push(C,C+1,O):u.push(C+1,C,O),M+=3}c.addGroup(x,M,b===!0?1:2),x+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){rt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let u=n[r],f=n[r+1]-u,h=(o-u)/f;return(r+h)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Pe:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,r=[],s=[],o=[],a=new V,l=new ut;for(let h=0;h<=e;h++){let p=h/e;r[h]=this.getTangentAt(p,new V)}s[0]=new V,o[0]=new V;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),d=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(r[h-1],r[h]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(mt(r[h-1].dot(r[h]),-1,1));s[h].applyMatrix4(l.makeRotationAxis(a,p))}o[h].crossVectors(r[h],s[h])}if(t===!0){let h=Math.acos(mt(s[0].dot(s[e]),-1,1));h/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(h=-h);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],h*p)),o[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Br=class extends Fn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Pe){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,h=c-this.aY;l=f*u-h*d+this.aX,c=f*d+h*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ha=class extends Br{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function tu(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,d){let f=(o-s)/c-(a-s)/(c+u)+(a-o)/u,h=(a-o)/u-(l-o)/(u+d)+(l-a)/d;f*=u,h*=u,r(o,a,f,h)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var Mh=new V,Sh=new V,vc=new tu,yc=new tu,bc=new tu,fa=class extends Fn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new V){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(Sh.subVectors(r[0],r[1]).add(r[0]),c=Sh);let d=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Mh.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Mh),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),h),y=Math.pow(d.distanceToSquared(f),h),m=Math.pow(f.distanceToSquared(u),h);y<1e-4&&(y=1),p<1e-4&&(p=y),m<1e-4&&(m=y),vc.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,p,y,m),yc.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,p,y,m),bc.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,p,y,m)}else this.curveType==="catmullrom"&&(vc.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),yc.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),bc.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return n.set(vc.calc(l),yc.calc(l),bc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new V().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Th(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function Lp(i,e){let t=1-i;return t*t*e}function Up(i,e){return 2*(1-i)*i*e}function Fp(i,e){return i*i*e}function ds(i,e,t,n){return Lp(i,e)+Up(i,t)+Fp(i,n)}function Op(i,e){let t=1-i;return t*t*t*e}function Bp(i,e){let t=1-i;return 3*t*t*i*e}function zp(i,e){return 3*(1-i)*i*i*e}function Gp(i,e){return i*i*i*e}function ps(i,e,t,n,r){return Op(i,e)+Bp(i,t)+zp(i,n)+Gp(i,r)}var Es=class extends Fn{constructor(e=new Pe,t=new Pe,n=new Pe,r=new Pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Pe){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ps(e,r.x,s.x,o.x,a.x),ps(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},da=class extends Fn{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ps(e,r.x,s.x,o.x,a.x),ps(e,r.y,s.y,o.y,a.y),ps(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Rs=class extends Fn{constructor(e=new Pe,t=new Pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pa=class extends Fn{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cs=class extends Fn{constructor(e=new Pe,t=new Pe,n=new Pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Pe){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(ds(e,r.x,s.x,o.x),ds(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ma=class extends Fn{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(ds(e,r.x,s.x,o.x),ds(e,r.y,s.y,o.y),ds(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ps=class extends Fn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Pe){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return n.set(Th(a,l.x,c.x,u.x,d.x),Th(a,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Pe().fromArray(r))}return this}},Ec=Object.freeze({__proto__:null,ArcCurve:ha,CatmullRomCurve3:fa,CubicBezierCurve:Es,CubicBezierCurve3:da,EllipseCurve:Br,LineCurve:Rs,LineCurve3:pa,QuadraticBezierCurve:Cs,QuadraticBezierCurve3:ma,SplineCurve:Ps}),ga=class extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ec[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Ec[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Is=class extends ga{constructor(e){super(),this.type="Path",this.currentPoint=new Pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Rs(this.currentPoint.clone(),new Pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Cs(this.currentPoint.clone(),new Pe(e,t),new Pe(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new Es(this.currentPoint.clone(),new Pe(e,t),new Pe(n,r),new Pe(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ps(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,r,s,o,a,l),this}absellipse(e,t,n,r,s,o,a,l){let c=new Br(e,t,n,r,s,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},On=class extends Is{constructor(e){super(e),this.uuid=Yr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Is().fromJSON(r))}return this}};function kp(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=xf(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=qp(i,e,s,t)),i.length>80*t){a=i[0],l=i[1];let u=a,d=l;for(let f=t;f<r;f+=t){let h=i[f],p=i[f+1];h<a&&(a=h),p<l&&(l=p),h>u&&(u=h),p>d&&(d=p)}c=Math.max(u-a,d-l),c=c!==0?32767/c:0}return Ds(s,o,t,a,l,c,0),o}function xf(i,e,t,n,r){let s;if(r===im(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=wh(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=wh(o/n|0,i[o],i[o+1],s);return s&&zr(s,s.next)&&(Ls(s),s=s.next),s}function ir(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(zr(t,t.next)||kt(t.prev,t,t.next)===0)){if(Ls(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ds(i,e,t,n,r,s,o){if(!i)return;!o&&s&&Jp(i,n,r,s);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?Hp(i,n,r,s):Vp(i)){e.push(l.i,i.i,c.i),Ls(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Wp(ir(i),e),Ds(i,e,t,n,r,s,2)):o===2&&Xp(i,e,t,n,r,s):Ds(ir(i),e,t,n,r,s,1);break}}}function Vp(i){let e=i.prev,t=i,n=i.next;if(kt(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(r,s,o),d=Math.min(a,l,c),f=Math.max(r,s,o),h=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=f&&p.y>=d&&p.y<=h&&hs(r,a,s,l,o,c,p.x,p.y)&&kt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Hp(i,e,t,n){let r=i.prev,s=i,o=i.next;if(kt(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,u=r.y,d=s.y,f=o.y,h=Math.min(a,l,c),p=Math.min(u,d,f),y=Math.max(a,l,c),m=Math.max(u,d,f),x=Rc(h,p,e,t,n),v=Rc(y,m,e,t,n),T=i.prevZ,b=i.nextZ;for(;T&&T.z>=x&&b&&b.z<=v;){if(T.x>=h&&T.x<=y&&T.y>=p&&T.y<=m&&T!==r&&T!==o&&hs(a,u,l,d,c,f,T.x,T.y)&&kt(T.prev,T,T.next)>=0||(T=T.prevZ,b.x>=h&&b.x<=y&&b.y>=p&&b.y<=m&&b!==r&&b!==o&&hs(a,u,l,d,c,f,b.x,b.y)&&kt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;T&&T.z>=x;){if(T.x>=h&&T.x<=y&&T.y>=p&&T.y<=m&&T!==r&&T!==o&&hs(a,u,l,d,c,f,T.x,T.y)&&kt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;b&&b.z<=v;){if(b.x>=h&&b.x<=y&&b.y>=p&&b.y<=m&&b!==r&&b!==o&&hs(a,u,l,d,c,f,b.x,b.y)&&kt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Wp(i,e){let t=i;do{let n=t.prev,r=t.next.next;!zr(n,r)&&yf(n,t,t.next,r)&&Ns(n,r)&&Ns(r,n)&&(e.push(n.i,t.i,r.i),Ls(t),Ls(t.next),t=i=r),t=t.next}while(t!==i);return ir(t)}function Xp(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&em(o,a)){let l=bf(o,a);o=ir(o,o.next),l=ir(l,l.next),Ds(o,e,t,n,r,s,0),Ds(l,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function qp(i,e,t,n){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*n,l=s<o-1?e[s+1]*n:i.length,c=xf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),r.push($p(c))}r.sort(Yp);for(let s=0;s<r.length;s++)t=Zp(r[s],t);return t}function Yp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function Zp(i,e){let t=jp(i,e);if(!t)return e;let n=bf(t,i);return ir(n,n.next),ir(t,t.next)}function jp(i,e){let t=e,n=i.x,r=i.y,s=-1/0,o;if(zr(i,t))return t;do{if(zr(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let d=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>s&&(s=d,o=t.x<t.next.x?t:t.next,d===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&vf(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){let d=Math.abs(r-t.y)/(n-t.x);Ns(t,i)&&(d<u||d===u&&(t.x>o.x||t.x===o.x&&Kp(o,t)))&&(o=t,u=d)}t=t.next}while(t!==a);return o}function Kp(i,e){return kt(i.prev,i,e.prev)<0&&kt(e.next,i,i.next)<0}function Jp(i,e,t,n){let r=i;do r.z===0&&(r.z=Rc(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Qp(r)}function Qp(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function Rc(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function $p(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function vf(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function hs(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&vf(i,e,t,n,r,s,o,a)}function em(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!tm(i,e)&&(Ns(i,e)&&Ns(e,i)&&nm(i,e)&&(kt(i.prev,i,e.prev)||kt(i,e.prev,e))||zr(i,e)&&kt(i.prev,i,i.next)>0&&kt(e.prev,e,e.next)>0)}function kt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function zr(i,e){return i.x===e.x&&i.y===e.y}function yf(i,e,t,n){let r=Ho(kt(i,e,t)),s=Ho(kt(i,e,n)),o=Ho(kt(t,n,i)),a=Ho(kt(t,n,e));return!!(r!==s&&o!==a||r===0&&Vo(i,t,e)||s===0&&Vo(i,n,e)||o===0&&Vo(t,i,n)||a===0&&Vo(t,e,n))}function Vo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ho(i){return i>0?1:i<0?-1:0}function tm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&yf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ns(i,e){return kt(i.prev,i,i.next)<0?kt(i,e,i.next)>=0&&kt(i,i.prev,e)>=0:kt(i,e,i.prev)<0||kt(i,i.next,e)<0}function nm(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function bf(i,e){let t=Cc(i.i,i.x,i.y),n=Cc(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function wh(i,e,t,n){let r=Cc(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Ls(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Cc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function im(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var Pc=class{static triangulate(e,t,n=2){return kp(e,t,n)}},$i=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];Ah(e),Eh(n,e);let o=e.length;t.forEach(Ah);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Eh(n,t[l]);let a=Pc.triangulate(n,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Ah(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Eh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Yn=class i extends ct{constructor(e=new On([new Pe(.5,.5),new Pe(-.5,.5),new Pe(-.5,-.5),new Pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Ne(r,3)),this.setAttribute("uv",new Ne(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:h-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:rm,T,b=!1,_,S,g,M;if(x){T=x.getSpacedPoints(u),b=!0,f=!1;let oe=x.isCatmullRomCurve3?x.closed:!1;_=x.computeFrenetFrames(u,oe),S=new V,g=new V,M=new V}f||(m=0,h=0,p=0,y=0);let R=a.extractPoints(c),w=R.shape,A=R.holes;if(!$i.isClockWise(w)){w=w.reverse();for(let oe=0,me=A.length;oe<me;oe++){let we=A[oe];$i.isClockWise(we)&&(A[oe]=we.reverse())}}function O(oe){let we=10000000000000001e-36,Ce=oe[0];for(let Re=1;Re<=oe.length;Re++){let tt=Re%oe.length,Me=oe[tt],st=Me.x-Ce.x,ce=Me.y-Ce.y,he=st*st+ce*ce,D=Math.max(Math.abs(Me.x),Math.abs(Me.y),Math.abs(Ce.x),Math.abs(Ce.y)),$=we*D*D;if(he<=$){oe.splice(tt,1),Re--;continue}Ce=Me}}O(w),A.forEach(O);let C=A.length,N=w;for(let oe=0;oe<C;oe++){let me=A[oe];w=w.concat(me)}function F(oe,me,we){return me||ot("ExtrudeGeometry: vec does not exist"),oe.clone().addScaledVector(me,we)}let U=w.length;function G(oe,me,we){let Ce,Re,tt,Me=oe.x-me.x,st=oe.y-me.y,ce=we.x-oe.x,he=we.y-oe.y,D=Me*Me+st*st,$=Me*he-st*ce;if(Math.abs($)>Number.EPSILON){let Q=Math.sqrt(D),de=Math.sqrt(ce*ce+he*he),Y=me.x-st/Q,ve=me.y+Me/Q,se=we.x-he/de,J=we.y+ce/de,I=((se-Y)*he-(J-ve)*ce)/(Me*he-st*ce);Ce=Y+Me*I-oe.x,Re=ve+st*I-oe.y;let E=Ce*Ce+Re*Re;if(E<=2)return new Pe(Ce,Re);tt=Math.sqrt(E/2)}else{let Q=!1;Me>Number.EPSILON?ce>Number.EPSILON&&(Q=!0):Me<-Number.EPSILON?ce<-Number.EPSILON&&(Q=!0):Math.sign(st)===Math.sign(he)&&(Q=!0),Q?(Ce=-st,Re=Me,tt=Math.sqrt(D)):(Ce=Me,Re=st,tt=Math.sqrt(D/2))}return new Pe(Ce/tt,Re/tt)}let B=[];for(let oe=0,me=N.length,we=me-1,Ce=oe+1;oe<me;oe++,we++,Ce++)we===me&&(we=0),Ce===me&&(Ce=0),B[oe]=G(N[oe],N[we],N[Ce]);let H=[],q,ue=B.concat();for(let oe=0,me=C;oe<me;oe++){let we=A[oe];q=[];for(let Ce=0,Re=we.length,tt=Re-1,Me=Ce+1;Ce<Re;Ce++,tt++,Me++)tt===Re&&(tt=0),Me===Re&&(Me=0),q[Ce]=G(we[Ce],we[tt],we[Me]);H.push(q),ue=ue.concat(q)}let ne;if(m===0)ne=$i.triangulateShape(N,A);else{let oe=[],me=[];for(let we=0;we<m;we++){let Ce=we/m,Re=h*Math.cos(Ce*Math.PI/2),tt=p*Math.sin(Ce*Math.PI/2)+y;for(let Me=0,st=N.length;Me<st;Me++){let ce=F(N[Me],B[Me],tt);De(ce.x,ce.y,-Re),Ce===0&&oe.push(ce)}for(let Me=0,st=C;Me<st;Me++){let ce=A[Me];q=H[Me];let he=[];for(let D=0,$=ce.length;D<$;D++){let Q=F(ce[D],q[D],tt);De(Q.x,Q.y,-Re),Ce===0&&he.push(Q)}Ce===0&&me.push(he)}}ne=$i.triangulateShape(oe,me)}let z=ne.length,be=p+y;for(let oe=0;oe<U;oe++){let me=f?F(w[oe],ue[oe],be):w[oe];b?(g.copy(_.normals[0]).multiplyScalar(me.x),S.copy(_.binormals[0]).multiplyScalar(me.y),M.copy(T[0]).add(g).add(S),De(M.x,M.y,M.z)):De(me.x,me.y,0)}for(let oe=1;oe<=u;oe++)for(let me=0;me<U;me++){let we=f?F(w[me],ue[me],be):w[me];b?(g.copy(_.normals[oe]).multiplyScalar(we.x),S.copy(_.binormals[oe]).multiplyScalar(we.y),M.copy(T[oe]).add(g).add(S),De(M.x,M.y,M.z)):De(we.x,we.y,d/u*oe)}for(let oe=m-1;oe>=0;oe--){let me=oe/m,we=h*Math.cos(me*Math.PI/2),Ce=p*Math.sin(me*Math.PI/2)+y;for(let Re=0,tt=N.length;Re<tt;Re++){let Me=F(N[Re],B[Re],Ce);De(Me.x,Me.y,d+we)}for(let Re=0,tt=A.length;Re<tt;Re++){let Me=A[Re];q=H[Re];for(let st=0,ce=Me.length;st<ce;st++){let he=F(Me[st],q[st],Ce);b?De(he.x,he.y+T[u-1].y,T[u-1].x+we):De(he.x,he.y,d+we)}}}Se(),Ie();function Se(){let oe=r.length/3;if(f){let me=0,we=U*me;for(let Ce=0;Ce<z;Ce++){let Re=ne[Ce];Ve(Re[2]+we,Re[1]+we,Re[0]+we)}me=u+m*2,we=U*me;for(let Ce=0;Ce<z;Ce++){let Re=ne[Ce];Ve(Re[0]+we,Re[1]+we,Re[2]+we)}}else{for(let me=0;me<z;me++){let we=ne[me];Ve(we[2],we[1],we[0])}for(let me=0;me<z;me++){let we=ne[me];Ve(we[0]+U*u,we[1]+U*u,we[2]+U*u)}}n.addGroup(oe,r.length/3-oe,0)}function Ie(){let oe=r.length/3,me=0;ye(N,me),me+=N.length;for(let we=0,Ce=A.length;we<Ce;we++){let Re=A[we];ye(Re,me),me+=Re.length}n.addGroup(oe,r.length/3-oe,1)}function ye(oe,me){let we=oe.length;for(;--we>=0;){let Ce=we,Re=we-1;Re<0&&(Re=oe.length-1);for(let tt=0,Me=u+m*2;tt<Me;tt++){let st=U*tt,ce=U*(tt+1),he=me+Ce+st,D=me+Re+st,$=me+Re+ce,Q=me+Ce+ce;Le(he,D,$,Q)}}}function De(oe,me,we){l.push(oe),l.push(me),l.push(we)}function Ve(oe,me,we){We(oe),We(me),We(we);let Ce=r.length/3,Re=v.generateTopUV(n,r,Ce-3,Ce-2,Ce-1);Ke(Re[0]),Ke(Re[1]),Ke(Re[2])}function Le(oe,me,we,Ce){We(oe),We(me),We(Ce),We(me),We(we),We(Ce);let Re=r.length/3,tt=v.generateSideWallUV(n,r,Re-6,Re-3,Re-2,Re-1);Ke(tt[0]),Ke(tt[1]),Ke(tt[3]),Ke(tt[1]),Ke(tt[2]),Ke(tt[3])}function We(oe){r.push(l[oe*3+0]),r.push(l[oe*3+1]),r.push(l[oe*3+2])}function Ke(oe){s.push(oe.x),s.push(oe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return sm(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Ec[r.type]().fromJSON(r)),new i(n,e.options)}},rm={generateTopUV:function(i,e,t,n,r){let s=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[r*3],u=e[r*3+1];return[new Pe(s,o),new Pe(a,l),new Pe(c,u)]},generateSideWallUV:function(i,e,t,n,r,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],d=e[n*3+2],f=e[r*3],h=e[r*3+1],p=e[r*3+2],y=e[s*3],m=e[s*3+1],x=e[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Pe(o,1-l),new Pe(c,1-d),new Pe(f,1-p),new Pe(y,1-x)]:[new Pe(a,1-l),new Pe(u,1-d),new Pe(h,1-p),new Pe(m,1-x)]}};function sm(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var fn=class i extends ct{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,d=e/a,f=t/l,h=[],p=[],y=[],m=[];for(let x=0;x<u;x++){let v=x*f-o;for(let T=0;T<c;T++){let b=T*d-s;p.push(b,-v,0),y.push(0,0,1),m.push(T/a),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<a;v++){let T=v+c*x,b=v+c*(x+1),_=v+1+c*(x+1),S=v+1+c*x;h.push(T,b,S),h.push(b,_,S)}this.setIndex(h),this.setAttribute("position",new Ne(p,3)),this.setAttribute("normal",new Ne(y,3)),this.setAttribute("uv",new Ne(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Us=class i extends ct{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],d=new V,f=new V,h=[],p=[],y=[],m=[];for(let x=0;x<=n;x++){let v=[],T=x/n,b=o+T*a,_=e*Math.cos(b),S=Math.sqrt(e*e-_*_),g=0;x===0&&o===0?g=.5/t:x===n&&l===Math.PI&&(g=-.5/t);for(let M=0;M<=t;M++){let R=M/t,w=r+R*s;d.x=-S*Math.cos(w),d.y=_,d.z=S*Math.sin(w),p.push(d.x,d.y,d.z),f.copy(d).normalize(),y.push(f.x,f.y,f.z),m.push(R+g,1-T),v.push(c++)}u.push(v)}for(let x=0;x<n;x++)for(let v=0;v<t;v++){let T=u[x][v+1],b=u[x][v],_=u[x+1][v],S=u[x+1][v+1];(x!==0||o>0)&&h.push(T,b,S),(x!==n-1||l<Math.PI)&&h.push(b,_,S)}this.setIndex(h),this.setAttribute("position",new Ne(p,3)),this.setAttribute("normal",new Ne(y,3)),this.setAttribute("uv",new Ne(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function lr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(Rh(r))r.isRenderTargetTexture?(rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Rh(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function _n(i){let e={};for(let t=0;t<i.length;t++){let n=lr(i[t]);for(let r in n)e[r]=n[r]}return e}function Rh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function om(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function nu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}var un={clone:lr,merge:_n},am=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pt=class extends ui{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=am,this.fragmentShader=lm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=lr(e.uniforms),this.uniformsGroups=om(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new He().setHex(r.value);break;case"v2":this.uniforms[n].value=new Pe().fromArray(r.value);break;case"v3":this.uniforms[n].value=new V().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Ct().fromArray(r.value);break;case"m3":this.uniforms[n].value=new lt().fromArray(r.value);break;case"m4":this.uniforms[n].value=new ut().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Gr=class extends Pt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},qt=class extends ui{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ro,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Fs=class extends ui{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ro,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};var xa=class extends ui{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},va=class extends ui{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function wr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Wo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var zi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ya=class extends zi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sc,endingEnd:Sc}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Tc:s=e,a=2*t-n;break;case wc:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Tc:o=e,l=2*n-t;break;case wc:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,h=this._weightNext,p=(n-t)/(r-t),y=p*p,m=y*p,x=-f*m+2*f*y-f*p,v=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*p+1,T=(-1-h)*m+(1.5+h)*y+.5*p,b=h*m-h*y;for(let _=0;_!==a;++_)s[_]=x*o[u+_]+v*o[c+_]+T*o[l+_]+b*o[d+_];return s}},ba=class extends zi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(r-t),d=1-u;for(let f=0;f!==a;++f)s[f]=o[c+f]*d+o[l+f]*u;return s}},_a=class extends zi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ma=class extends zi{interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(n-t)/(r-t),y=1-p;for(let m=0;m!==a;++m)s[m]=o[c+m]*y+o[l+m]*p;return s}let f=a*2,h=e-1;for(let p=0;p!==a;++p){let y=o[c+p],m=o[l+p],x=h*f+p*2,v=d[x],T=d[x+1],b=e*f+p*2,_=u[b],S=u[b+1],g=um(n,t,v,_,r);s[p]=_f(g,y,T,S,m)}return s}};function _f(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function cm(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function um(i,e,t,n,r){let s=(i-e)/(r-e);for(let o=0;o<8;o++){let a=_f(s,e,t,n,r)-i;if(Math.abs(a)<1e-10)break;let l=cm(s,e,t,n,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var Bn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=wr(t,this.TimeBufferType),this.values=wr(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:wr(e.times,Array),values:wr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),Wo(e.settings)&&(n.settings={inTangents:wr(e.settings.inTangents,Array),outTangents:wr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new _a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ba(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ya(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ma(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ms:t=this.InterpolantFactoryMethodDiscrete;break;case ra:t=this.InterpolantFactoryMethodLinear;break;case Yo:t=this.InterpolantFactoryMethodSmooth;break;case Mc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return rt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ms;case this.InterpolantFactoryMethodLinear:return ra;case this.InterpolantFactoryMethodSmooth:return Yo;case this.InterpolantFactoryMethodBezier:return Mc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Wo(this.settings)&&(Ch(this.settings.inTangents,e),Ch(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Wo(this.settings)&&(Ph(this.settings.inTangents,e),Ph(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ot("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(ot("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ot("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ot("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&cp(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){ot("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Yo,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let d=a*n,f=d-n,h=d+n;for(let p=0;p!==n;++p){let y=t[d+p];if(y!==t[f+p]||y!==t[h+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,f=o*n;for(let h=0;h!==n;++h)t[f+h]=t[d+h]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Wo(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Ch(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Ph(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=ra;var Gi=class extends Bn{constructor(e,t,n){super(e,t,n)}};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=ms;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Sa=class extends Bn{constructor(e,t,n,r){super(e,t,n,r)}};Sa.prototype.ValueTypeName="color";var Ta=class extends Bn{constructor(e,t,n,r){super(e,t,n,r)}};Ta.prototype.ValueTypeName="number";var wa=class extends zi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)Zt.slerpFlat(s,0,o,c-a,o,c,l);return s}},Os=class extends Bn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new wa(this.times,this.values,this.getValueSize(),e)}};Os.prototype.ValueTypeName="quaternion";Os.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends Bn{constructor(e,t,n){super(e,t,n)}};ki.prototype.ValueTypeName="string";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=ms;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Aa=class extends Bn{constructor(e,t,n,r){super(e,t,n,r)}};Aa.prototype.ValueTypeName="vector";var jo={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Ih(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Ih(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Ih(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ea=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){let h=c[d],p=c[d+1];if(h.global&&(h.lastIndex=0),h.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Mf=new Ea,kr=class{constructor(e){this.manager=e!==void 0?e:Mf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};kr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ar=new WeakMap,Ra=class extends kr{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=jo.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let d=Ar.get(o);d===void 0&&(d=[],Ar.set(o,d)),d.push({onLoad:t,onError:r})}return o}let a=Dr("img");function l(){u(),t&&t(this);let d=Ar.get(this)||[];for(let f=0;f<d.length;f++){let h=d[f];h.onLoad&&h.onLoad(this)}Ar.delete(this),s.manager.itemEnd(e)}function c(d){u(),r&&r(d),jo.remove(`image:${e}`);let f=Ar.get(this)||[];for(let h=0;h<f.length;h++){let p=f[h];p.onError&&p.onError(d)}Ar.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),jo.add(`image:${e}`,a),s.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Bs=class extends kr{constructor(e){super(e)}load(e,t,n,r){let s=new jt,o=new Ra(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Ca=class extends yn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var _c=new ut,Dh=new V,Nh=new V,Pa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bi,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Dh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Dh),Nh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){_c.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(_c,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Ir||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(_c)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Xo=new V,qo=new Zt,li=new V,zs=class extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Xo,qo,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xo,qo,li.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Xo,qo,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xo,qo,li.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ui=new V,Lh=new Pe,Uh=new Pe,En=class extends zs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=sa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Jl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return sa*2*Math.atan(Math.tan(Jl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z)}getViewSize(e,t){return this.getViewBounds(e,Lh,Uh),t.subVectors(Uh,Lh)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Jl*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var rr=class extends zs{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ic=class extends Pa{constructor(){super(new rr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gs=class extends Ca{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new Ic}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Er=-90,Rr=1,Vi=class extends yn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new En(Er,Rr,e,t);r.layers=this.layers,this.add(r);let s=new En(Er,Rr,e,t);s.layers=this.layers,this.add(s);let o=new En(Er,Rr,e,t);o.layers=this.layers,this.add(o);let a=new En(Er,Rr,e,t);a.layers=this.layers,this.add(a);let l=new En(Er,Rr,e,t);l.layers=this.layers,this.add(l);let c=new En(Er,Rr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===qn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ir)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,f,h),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ia=class extends En{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ks=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=hm.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function hm(){this._document.hidden===!1&&this.reset()}var iu="\\[\\]\\.:\\/",fm=new RegExp("["+iu+"]","g"),ru="[^"+iu+"]",dm="[^"+iu.replace("\\.","")+"]",pm=/((?:WC+[\/:])*)/.source.replace("WC",ru),mm=/(WCOD+)?/.source.replace("WCOD",dm),gm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ru),xm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ru),vm=new RegExp("^"+pm+mm+gm+xm+"$"),ym=["material","materials","bones","map"],Dc=class{constructor(e,t,n){let r=n||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Lt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(fm,"")}static parseTrackName(e){let t=vm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);ym.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){rt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;ot("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=Dc;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cy=new Float32Array(1);var uu=class uu{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};uu.prototype.isMatrix2=!0;var Nc=uu;function su(i,e,t,n){let r=bm(n);switch(t){case qc:return i*e;case Zc:return i*e/r.components*r.byteLength;case Ga:return i*e/r.components*r.byteLength;case Hi:return i*e*2/r.components*r.byteLength;case ka:return i*e*2/r.components*r.byteLength;case Yc:return i*e*3/r.components*r.byteLength;case cn:return i*e*4/r.components*r.byteLength;case Va:return i*e*4/r.components*r.byteLength;case Qs:case $s:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case eo:case to:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wa:case qa:return Math.max(i,16)*Math.max(e,8)/4;case Ha:case Xa:return Math.max(i,8)*Math.max(e,8)/2;case Ya:case Za:case Ka:case Ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ja:case no:case Qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case el:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case tl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case nl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case il:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case rl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case sl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ol:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case al:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ll:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case cl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ul:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case hl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case fl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case dl:case pl:case ml:return Math.ceil(i/4)*Math.ceil(e/4)*16;case gl:case xl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case io:case vl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function bm(i){switch(i){case bn:case Vc:return{byteLength:1,components:1};case qr:case Hc:case Ot:return{byteLength:2,components:1};case Ba:case za:return{byteLength:2,components:4};case si:case Oa:case Pn:return{byteLength:4,components:1};case Wc:case Xc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Wf(){let i=null,e=!1,t=null,n=null;function r(s,o){n=i.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Pm(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),a.onUploadCallback();let h;if(c instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=i.SHORT;else if(c instanceof Uint32Array)h=i.UNSIGNED_INT;else if(c instanceof Int32Array)h=i.INT;else if(c instanceof Int8Array)h=i.BYTE;else if(c instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let u=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,u);else{d.sort((h,p)=>h.start-p.start);let f=0;for(let h=1;h<d.length;h++){let p=d[f],y=d[h];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++f,d[f]=y)}d.length=f+1;for(let h=0,p=d.length;h<p;h++){let y=d[h];i.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Im=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dm=`#ifdef USE_ALPHAHASH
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
#endif`,Nm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Um=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Om=`#ifdef USE_AOMAP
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
#endif`,Bm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zm=`#ifdef USE_BATCHING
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
#endif`,Gm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,km=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wm=`#ifdef USE_IRIDESCENCE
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
#endif`,Xm=`#ifdef USE_BUMPMAP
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
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,e0=`#define PI 3.141592653589793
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
} // validated`,t0=`vec3 transformedNormal = objectNormal;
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
#endif`,n0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,i0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,r0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,s0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,o0="gl_FragColor = linearToOutputTexel( gl_FragColor );",a0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,l0=`#ifdef USE_ENVMAP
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
#endif`,c0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,u0=`#ifdef USE_ENVMAP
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
#endif`,h0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,f0=`#ifdef USE_ENVMAP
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
#endif`,d0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,p0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,m0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,g0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,x0=`#ifdef USE_GRADIENTMAP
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
}`,v0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,y0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,b0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,M0=`#ifdef USE_ENVMAP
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
#endif`,S0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,T0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,w0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,A0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,E0=`PhysicalMaterial material;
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
#endif`,R0=`uniform sampler2D dfgLUT;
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
}`,C0=`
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
#endif`,P0=`#if defined( RE_IndirectDiffuse )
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
#endif`,I0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,D0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,N0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,L0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,O0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,B0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,z0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,G0=`#if defined( USE_POINTS_UV )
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
#endif`,k0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,V0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,H0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,W0=`#if defined( USE_MORPHCOLORS )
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
#endif`,X0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q0=`#ifdef USE_MORPHTARGETS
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
#endif`,Y0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Z0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,j0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,K0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$0=`#ifdef USE_NORMALMAP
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
#endif`,eg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ng=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ig=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,og=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ag=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ug=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mg=`float getShadowMask() {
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
}`,gg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xg=`#ifdef USE_SKINNING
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
#endif`,vg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yg=`#ifdef USE_SKINNING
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
#endif`,bg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_g=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tg=`#ifdef USE_TRANSMISSION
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
#endif`,wg=`#ifdef USE_TRANSMISSION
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
#endif`,Ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Pg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ig=`uniform sampler2D t2D;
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
}`,Dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ng=`uniform float backgroundBlurriness;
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
}`,Lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ug=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fg=`#include <common>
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
}`,Og=`#if DEPTH_PACKING == 3200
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
}`,Bg=`#define DISTANCE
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
}`,zg=`#define DISTANCE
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
}`,Gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vg=`uniform float scale;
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
}`,Hg=`uniform vec3 diffuse;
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
}`,Wg=`#include <common>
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
}`,Xg=`uniform vec3 diffuse;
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
}`,qg=`#define LAMBERT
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
}`,Yg=`#define LAMBERT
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
}`,Zg=`#define MATCAP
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
}`,jg=`#define MATCAP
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
}`,Kg=`#define NORMAL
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
}`,Jg=`#define NORMAL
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
}`,Qg=`#define PHONG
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
}`,$g=`#define PHONG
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
}`,ex=`#define STANDARD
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
}`,tx=`#define STANDARD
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
}`,nx=`#define TOON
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
}`,ix=`#define TOON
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
}`,rx=`uniform float size;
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
}`,sx=`uniform vec3 diffuse;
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
}`,ox=`#include <common>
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
}`,ax=`uniform vec3 color;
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
}`,lx=`uniform float rotation;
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
}`,cx=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:Im,alphahash_pars_fragment:Dm,alphamap_fragment:Nm,alphamap_pars_fragment:Lm,alphatest_fragment:Um,alphatest_pars_fragment:Fm,aomap_fragment:Om,aomap_pars_fragment:Bm,batching_pars_vertex:zm,batching_vertex:Gm,begin_vertex:km,beginnormal_vertex:Vm,bsdfs:Hm,iridescence_fragment:Wm,bumpmap_pars_fragment:Xm,clipping_planes_fragment:qm,clipping_planes_pars_fragment:Ym,clipping_planes_pars_vertex:Zm,clipping_planes_vertex:jm,color_fragment:Km,color_pars_fragment:Jm,color_pars_vertex:Qm,color_vertex:$m,common:e0,defaultnormal_vertex:t0,displacementmap_pars_vertex:n0,displacementmap_vertex:i0,emissivemap_fragment:r0,emissivemap_pars_fragment:s0,colorspace_fragment:o0,colorspace_pars_fragment:a0,envmap_fragment:l0,envmap_common_pars_fragment:c0,envmap_pars_fragment:u0,envmap_pars_vertex:h0,envmap_physical_pars_fragment:M0,envmap_vertex:f0,fog_vertex:d0,fog_pars_vertex:p0,fog_fragment:m0,fog_pars_fragment:g0,gradientmap_pars_fragment:x0,lightmap_pars_fragment:v0,lights_lambert_fragment:y0,lights_lambert_pars_fragment:b0,lights_pars_begin:_0,lights_toon_fragment:S0,lights_toon_pars_fragment:T0,lights_phong_fragment:w0,lights_phong_pars_fragment:A0,lights_physical_fragment:E0,lights_physical_pars_fragment:R0,lights_fragment_begin:C0,lights_fragment_maps:P0,lights_fragment_end:I0,lightprobes_pars_fragment:D0,logdepthbuf_fragment:N0,logdepthbuf_pars_fragment:L0,logdepthbuf_pars_vertex:U0,logdepthbuf_vertex:F0,map_fragment:O0,map_pars_fragment:B0,map_particle_fragment:z0,map_particle_pars_fragment:G0,metalnessmap_fragment:k0,metalnessmap_pars_fragment:V0,morphinstance_vertex:H0,morphcolor_vertex:W0,morphnormal_vertex:X0,morphtarget_pars_vertex:q0,morphtarget_vertex:Y0,normal_fragment_begin:Z0,normal_fragment_maps:j0,normal_pars_fragment:K0,normal_pars_vertex:J0,normal_vertex:Q0,normalmap_pars_fragment:$0,clearcoat_normal_fragment_begin:eg,clearcoat_normal_fragment_maps:tg,clearcoat_pars_fragment:ng,iridescence_pars_fragment:ig,opaque_fragment:rg,packing:sg,premultiplied_alpha_fragment:og,project_vertex:ag,dithering_fragment:lg,dithering_pars_fragment:cg,roughnessmap_fragment:ug,roughnessmap_pars_fragment:hg,shadowmap_pars_fragment:fg,shadowmap_pars_vertex:dg,shadowmap_vertex:pg,shadowmask_pars_fragment:mg,skinbase_vertex:gg,skinning_pars_vertex:xg,skinning_vertex:vg,skinnormal_vertex:yg,specularmap_fragment:bg,specularmap_pars_fragment:_g,tonemapping_fragment:Mg,tonemapping_pars_fragment:Sg,transmission_fragment:Tg,transmission_pars_fragment:wg,uv_pars_fragment:Ag,uv_pars_vertex:Eg,uv_vertex:Rg,worldpos_vertex:Cg,background_vert:Pg,background_frag:Ig,backgroundCube_vert:Dg,backgroundCube_frag:Ng,cube_vert:Lg,cube_frag:Ug,depth_vert:Fg,depth_frag:Og,distance_vert:Bg,distance_frag:zg,equirect_vert:Gg,equirect_frag:kg,linedashed_vert:Vg,linedashed_frag:Hg,meshbasic_vert:Wg,meshbasic_frag:Xg,meshlambert_vert:qg,meshlambert_frag:Yg,meshmatcap_vert:Zg,meshmatcap_frag:jg,meshnormal_vert:Kg,meshnormal_frag:Jg,meshphong_vert:Qg,meshphong_frag:$g,meshphysical_vert:ex,meshphysical_frag:tx,meshtoon_vert:nx,meshtoon_frag:ix,points_vert:rx,points_frag:sx,shadow_vert:ox,shadow_frag:ax,sprite_vert:lx,sprite_frag:cx},ze={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},pi={basic:{uniforms:_n([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:_n([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new He(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:_n([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:_n([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:_n([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new He(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:_n([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:_n([ze.points,ze.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:_n([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:_n([ze.common,ze.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:_n([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:_n([ze.sprite,ze.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:_n([ze.common,ze.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:_n([ze.lights,ze.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};pi.physical={uniforms:_n([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var yl={r:0,b:0,g:0},ux=new ut,Xf=new lt;Xf.set(-1,0,0,0,1,0,0,0,1);function hx(i,e,t,n,r,s){let o=new He(0),a=r===!0?0:1,l,c,u=null,d=0,f=null;function h(v){let T=v.isScene===!0?v.background:null;if(T&&T.isTexture){let b=v.backgroundBlurriness>0;T=e.get(T,b)}return T}function p(v){let T=!1,b=h(v);b===null?m(o,a):b&&b.isColor&&(m(b,1),T=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,s):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(v,T){let b=h(T);b&&b.isCubeTexture?(c===void 0&&(c=new it(new Xe(1,1,1),new Pt({name:"BackgroundCubeMaterial",uniforms:lr(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,S,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ux.makeRotationFromEuler(T.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Xf),c.material.toneMapped=pt.getTransfer(b.colorSpace)!==Mt,(u!==b||d!==b.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=b,d=b.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new it(new fn(2,2),new Pt({name:"BackgroundMaterial",uniforms:lr(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=pt.getTransfer(b.colorSpace)!==Mt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=b,d=b.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,T){v.getRGB(yl,nu(i)),t.buffers.color.setClear(yl.r,yl.g,yl.b,T,s)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,T=1){o.set(v),a=T,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,m(o,a)},render:p,addToRenderList:y,dispose:x}}function fx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,o=!1;function a(A,P,O,C,N){let F=!1,U=d(A,C,O,P);s!==U&&(s=U,c(s.object)),F=h(A,C,O,N),F&&p(A,C,O,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,b(A,P,O,C),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function u(A){return i.deleteVertexArray(A)}function d(A,P,O,C){let N=C.wireframe===!0,F=n[P.id];F===void 0&&(F={},n[P.id]=F);let U=A.isInstancedMesh===!0?A.id:0,G=F[U];G===void 0&&(G={},F[U]=G);let B=G[O.id];B===void 0&&(B={},G[O.id]=B);let H=B[N];return H===void 0&&(H=f(l()),B[N]=H),H}function f(A){let P=[],O=[],C=[];for(let N=0;N<t;N++)P[N]=0,O[N]=0,C[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:O,attributeDivisors:C,object:A,attributes:{},index:null}}function h(A,P,O,C){let N=s.attributes,F=P.attributes,U=0,G=O.getAttributes();for(let B in G)if(G[B].location>=0){let q=N[B],ue=F[B];if(ue===void 0&&(B==="instanceMatrix"&&A.instanceMatrix&&(ue=A.instanceMatrix),B==="instanceColor"&&A.instanceColor&&(ue=A.instanceColor)),q===void 0||q.attribute!==ue||ue&&q.data!==ue.data)return!0;U++}return s.attributesNum!==U||s.index!==C}function p(A,P,O,C){let N={},F=P.attributes,U=0,G=O.getAttributes();for(let B in G)if(G[B].location>=0){let q=F[B];q===void 0&&(B==="instanceMatrix"&&A.instanceMatrix&&(q=A.instanceMatrix),B==="instanceColor"&&A.instanceColor&&(q=A.instanceColor));let ue={};ue.attribute=q,q&&q.data&&(ue.data=q.data),N[B]=ue,U++}s.attributes=N,s.attributesNum=U,s.index=C}function y(){let A=s.newAttributes;for(let P=0,O=A.length;P<O;P++)A[P]=0}function m(A){x(A,0)}function x(A,P){let O=s.newAttributes,C=s.enabledAttributes,N=s.attributeDivisors;O[A]=1,C[A]===0&&(i.enableVertexAttribArray(A),C[A]=1),N[A]!==P&&(i.vertexAttribDivisor(A,P),N[A]=P)}function v(){let A=s.newAttributes,P=s.enabledAttributes;for(let O=0,C=P.length;O<C;O++)P[O]!==A[O]&&(i.disableVertexAttribArray(O),P[O]=0)}function T(A,P,O,C,N,F,U){U===!0?i.vertexAttribIPointer(A,P,O,N,F):i.vertexAttribPointer(A,P,O,C,N,F)}function b(A,P,O,C){y();let N=C.attributes,F=O.getAttributes(),U=P.defaultAttributeValues;for(let G in F){let B=F[G];if(B.location>=0){let H=N[G];if(H===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(H=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(H=A.instanceColor)),H!==void 0){let q=H.normalized,ue=H.itemSize,ne=e.get(H);if(ne===void 0)continue;let z=ne.buffer,be=ne.type,Se=ne.bytesPerElement,Ie=be===i.INT||be===i.UNSIGNED_INT||H.gpuType===Oa;if(H.isInterleavedBufferAttribute){let ye=H.data,De=ye.isInterleavedBuffer===!0?ye.stride:ye.itemSize,Ve=H.offset;if(ye.isInstancedInterleavedBuffer||ye.isInstancedBufferAttribute){for(let Le=0;Le<B.locationSize;Le++)x(B.location+Le,ye.meshPerAttribute);A.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let Le=0;Le<B.locationSize;Le++)m(B.location+Le);i.bindBuffer(i.ARRAY_BUFFER,z);for(let Le=0;Le<B.locationSize;Le++)T(B.location+Le,ue/B.locationSize,be,q,De*Se,(Ve+ue/B.locationSize*Le)*Se,Ie)}else{if(H.isInstancedBufferAttribute){for(let ye=0;ye<B.locationSize;ye++)x(B.location+ye,H.meshPerAttribute);A.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let ye=0;ye<B.locationSize;ye++)m(B.location+ye);i.bindBuffer(i.ARRAY_BUFFER,z);for(let ye=0;ye<B.locationSize;ye++)T(B.location+ye,ue/B.locationSize,be,q,ue*Se,ue/B.locationSize*ye*Se,Ie)}}else if(U!==void 0){let q=U[G];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(B.location,q);break;case 3:i.vertexAttrib3fv(B.location,q);break;case 4:i.vertexAttrib4fv(B.location,q);break;default:i.vertexAttrib1fv(B.location,q)}}}}v()}function _(){R();for(let A in n){let P=n[A];for(let O in P){let C=P[O];for(let N in C){let F=C[N];for(let U in F)u(F[U].object),delete F[U];delete C[N]}}delete n[A]}}function S(A){if(n[A.id]===void 0)return;let P=n[A.id];for(let O in P){let C=P[O];for(let N in C){let F=C[N];for(let U in F)u(F[U].object),delete F[U];delete C[N]}}delete n[A.id]}function g(A){for(let P in n){let O=n[P];for(let C in O){let N=O[C];if(N[A.id]===void 0)continue;let F=N[A.id];for(let U in F)u(F[U].object),delete F[U];delete N[A.id]}}}function M(A){for(let P in n){let O=n[P],C=A.isInstancedMesh===!0?A.id:0,N=O[C];if(N!==void 0){for(let F in N){let U=N[F];for(let G in U)u(U[G].object),delete U[G];delete N[F]}delete O[C],Object.keys(O).length===0&&delete n[P]}}}function R(){w(),o=!0,s!==r&&(s=r,c(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:w,dispose:_,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:m,disableUnusedAttributes:v}}function dx(i,e,t){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let h=0;h<u;h++)f+=c[h];t.update(f,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function px(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(g){return!(g!==cn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let M=g===Ot&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==bn&&g!==Pn&&!M&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(rt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&rt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:b,maxSamples:_,samples:S}}function mx(i){let e=this,t=null,n=0,r=!1,s=!1,o=new Nn,a=new lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let h=d.length!==0||f||n!==0||r;return r=f,n=d.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,h){let p=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,x=i.get(d);if(!r||p===null||p.length===0||s&&!m)s?u(null):c();else{let v=s?0:n,T=v*4,b=x.clippingState||null;l.value=b,b=u(p,f,T,h);for(let _=0;_!==T;++_)b[_]=t[_];x.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,f,h,p){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=l.value,p!==!0||m===null){let x=h+y*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<x)&&(m=new Float32Array(x));for(let T=0,b=h;T!==y;++T,b+=4)o.copy(d[T]).applyMatrix4(v,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var cr=class extends Ht{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ts(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Xe(5,5,5),s=new Pt({name:"CubemapFromEquirect",uniforms:lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:ln});s.uniforms.tEquirect.value=t;let o=new it(r,s),a=t.minFilter;return t.minFilter===ri&&(t.minFilter=wt),new Vi(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},Sf=256,gx=3,xx=20,qf=256,Yf=16,vx=3,yx=new V,bx=new He,_l=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Vi(1,10,null),this._boxMesh=new it(new Xe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=yx}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,h=l.autoClearDepth,p=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(bx));let m=new Vi(n,r,u);return m.position.copy(a),m.update(l,e),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=h,l.autoClearStencil=p,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Af(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Sf,mf(e))}_fromTexture(e,t){e.mapping===ar||e.mapping===Wr?this._setSize(e.image.length===0?Sf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Tf(e,!1,!1),n=Math.log2(e)-gx;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Tf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ar||e.mapping===Wr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Af()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=_x(),this._integrationMaterial=Mx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Yf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-vx)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(qf*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Sx());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(s,0,n)}};function Tf(i,e,t){return new cr(i,{minFilter:ri,generateMipmaps:e,type:Ot,colorSpace:er,depthBuffer:t})}function ao(i,e,t){return new Pt({name:i,uniforms:e,vertexShader:dt.cube_vert,fragmentShader:t,side:dn,blending:ln,depthTest:!1,depthWrite:!1})}function _x(){return ao("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qf}u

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
	`)}function Mx(){return ao("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Yf}},`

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
	`)}function Sx(){return ao("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xx}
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
	`)}function wf(){return ao("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Af(){return ao("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Tx(i){let e=new WeakMap,t=new WeakMap,n=null;function r(f,h=!1){return f==null?null:h?o(f):s(f)}function s(f){if(f&&f.isTexture){let h=f.mapping;if(h===Xr||h===Ua)if(e.has(f)){let p=e.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let y=new cr(p.height);return y.fromEquirectangularTexture(i,f),e.set(f,y),f.addEventListener("dispose",c),a(y.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let h=f.mapping,p=h===Xr||h===Ua,y=h===ar||h===Wr;if(p||y){let m=t.get(f),x=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return n===null&&(n=new _l(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let v=f.image;return p&&v&&v.height>0||y&&v&&l(v)?(n===null&&(n=new _l(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function a(f,h){return h===Xr?f.mapping=ar:h===Ua&&(f.mapping=Wr),f}function l(f){let h=0,p=6;for(let y=0;y<p;y++)f[y]!==void 0&&h++;return h===p}function c(f){let h=f.target;h.removeEventListener("dispose",c);let p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function u(f){let h=f.target;h.removeEventListener("dispose",u);let p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:d}}function wx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&fs("WebGLRenderer: "+n+" extension not supported."),r}}}function Ax(i,e,t,n){let r={},s=new WeakMap,o=new FinalizationRegistry(p=>delete r[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete r[p.id],o.unregister(p);let y=s.get(p);y&&(e.remove(y),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,y){return r[y.id]!==void 0||(y.addEventListener("dispose",a),r[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function u(p){let y=p.attributes;for(let m in y)e.update(y[m],i.ARRAY_BUFFER)}function d(p){let y=p.index,m=p.attributes.position,x=0;if(m===void 0)return;let v=y!==null?y.array.length:m.array.length/3-1,T=m.count>=65535?_s:bs,b=new T(Math.ceil(v/3)*6,1),_=b.array;if(y!==null){let g=y.array;x=y.version;for(let M=0,R=0;M<v;M+=3){let w=g[M+0],A=g[M+1],P=g[M+2];_[R++]=w,_[R++]=A,_[R++]=A,_[R++]=P,_[R++]=P,_[R++]=w}}else{x=m.version;for(let g=0,M=0;g<v;g+=3){let R=g+0,w=g+1,A=g+2;_[M++]=R,_[M++]=w,_[M++]=w,_[M++]=A,_[M++]=A,_[M++]=R}}b.version=x;let S=s.get(p);S&&e.remove(S),s.set(p,b)}function f(p){let y=s.get(p);if(y){let m=p.index;m!==null&&y.version<m.version&&d(p)}else d(p);return s.get(p)}function h(){for(let p in r){let y=r[p].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:f,dispose:h}}function Ex(i,e,t){let n;function r(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,s,d*o),t.update(f,n,1)}function c(d,f,h){h!==0&&(i.drawElementsInstanced(n,f,s,d*o,h),t.update(f,n,h))}function u(d,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,h);let y=0;for(let m=0;m<h;m++)y+=f[m];t.update(y,n,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Rx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:ot("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Cx(i,e,t){let n=new WeakMap,r=new Ct;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==d){let R=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();let h=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],T=0;h===!0&&(T=1),p===!0&&(T=2),y===!0&&(T=3);let b=a.attributes.position.count*T,_=1;b>e.maxTextureSize&&(_=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let S=new Float32Array(b*_*4*d),g=new xs(S,b,_,d);g.type=Pn,g.needsUpdate=!0;let M=T*4;for(let w=0;w<d;w++){let A=m[w],P=x[w],O=v[w],C=b*_*4*w;for(let N=0;N<A.count;N++){let F=N*M;h===!0&&(r.fromBufferAttribute(A,N),S[C+F+0]=r.x,S[C+F+1]=r.y,S[C+F+2]=r.z,S[C+F+3]=0),p===!0&&(r.fromBufferAttribute(P,N),S[C+F+4]=r.x,S[C+F+5]=r.y,S[C+F+6]=r.z,S[C+F+7]=0),y===!0&&(r.fromBufferAttribute(O,N),S[C+F+8]=r.x,S[C+F+9]=r.y,S[C+F+10]=r.z,S[C+F+11]=O.itemSize===4?r.w:1)}}f={count:d,texture:g,size:new Pe(b,_)},n.set(a,f),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let h=0;for(let y=0;y<c.length;y++)h+=c[y];let p=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function Px(i,e,t,n,r){let s=new WeakMap;function o(c){let u=r.render.frame,d=c.geometry,f=e.get(c,d);if(s.get(f)!==u&&(e.update(f),s.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let h=c.skeleton;s.get(h)!==u&&(h.update(),s.set(h,u))}return f}function a(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var Ix={[Xs]:"LINEAR_TONE_MAPPING",[qs]:"REINHARD_TONE_MAPPING",[Ys]:"CINEON_TONE_MAPPING",[Zs]:"ACES_FILMIC_TONE_MAPPING",[or]:"AGX_TONE_MAPPING",[Ks]:"NEUTRAL_TONE_MAPPING",[js]:"CUSTOM_TONE_MAPPING"};function Dx(i,e,t,n,r,s){let o=new Ht(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new ct;u.setAttribute("position",new Ne([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ne([0,2,0,0,2,0],2));let d=new Gr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new it(u,d),h=new rr(-1,1,1,-1,0,1),p=null,y=null,m=!1,x,v=null,T=[],b=!1;this.setSize=function(_,S){o.setSize(_,S),a!==null&&a.setSize(_,S),l!==null&&l.setSize(_,S);for(let g=0;g<T.length;g++){let M=T[g];M.setSize&&M.setSize(_,S)}},this.setEffects=function(_){T=_,b=T.length>0&&T[0].isRenderPass===!0;let S=o.width,g=o.height;T.length>0&&a===null&&(a=new Ht(S,g,{type:Ot,depthBuffer:!1,stencilBuffer:!1}),l=new Ht(S,g,{type:Ot,depthBuffer:!1,stencilBuffer:!1}));let M=r===!0&&T.some(R=>R.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new ii(S,g),s===!0&&(c.format=oi,c.type=Ai)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let R=0;R<T.length;R++){let w=T[R];w.setSize&&w.setSize(S,g),M&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(c)}},this.begin=function(_,S){if(m||_.toneMapping===fi&&T.length===0)return!1;if(v=S,S!==null){let g=S.width,M=S.height;(o.width!==g||o.height!==M)&&this.setSize(g,M)}return b===!1&&_.setRenderTarget(o),x=_.toneMapping,_.toneMapping=fi,!0},this.hasRenderPass=function(){return b},this.end=function(_,S){_.toneMapping=x,m=!0;let g=o,M=a;for(let R=0;R<T.length;R++){let w=T[R];w.enabled!==!1&&(w.render(_,M,g,S),w.needsSwap!==!1&&(g=M,M=M===a?l:a))}if(p!==_.outputColorSpace||y!==_.toneMapping){p=_.outputColorSpace,y=_.toneMapping,d.defines={},pt.getTransfer(p)===Mt&&(d.defines.SRGB_TRANSFER="");let R=Ix[y];R&&(d.defines[R]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=g.texture,_.setRenderTarget(v),_.render(f,h),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Zf=new jt,jf=new ii(1,1),Kf=new ws(1),Jf=new xs,Qf=new Ur,$f=new Ts,Ef=[],Rf=[],Cf=new Float32Array(16),Pf=new Float32Array(9),If=new Float32Array(4);function jr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Ef[r];if(s===void 0&&(s=new Float32Array(r),Ef[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function nn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function rn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Sl(i,e){let t=Rf[e];t===void 0&&(t=new Int32Array(e),Rf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Nx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2fv(this.addr,e),rn(t,e)}}function Ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;i.uniform3fv(this.addr,e),rn(t,e)}}function Fx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4fv(this.addr,e),rn(t,e)}}function Ox(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,n))return;If.set(n),i.uniformMatrix2fv(this.addr,!1,If),rn(t,n)}}function Bx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,n))return;Pf.set(n),i.uniformMatrix3fv(this.addr,!1,Pf),rn(t,n)}}function zx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,n))return;Cf.set(n),i.uniformMatrix4fv(this.addr,!1,Cf),rn(t,n)}}function Gx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2iv(this.addr,e),rn(t,e)}}function Vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3iv(this.addr,e),rn(t,e)}}function Hx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4iv(this.addr,e),rn(t,e)}}function Wx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Xx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2uiv(this.addr,e),rn(t,e)}}function qx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3uiv(this.addr,e),rn(t,e)}}function Yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4uiv(this.addr,e),rn(t,e)}}function Tl(i){return i.version===0&&(i.compareFunction=Jc,i.needsUpdate=!0),i}function Zx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=Tl(jf):s=Zf,t.setTexture2D(e||s,r)}function jx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Qf,r)}function Kx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Tl(Kf):s=$f,t.setTextureCube(e||s,r)}function Jx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Jf,r)}function Qx(i){switch(i){case 5126:return Nx;case 35664:return Lx;case 35665:return Ux;case 35666:return Fx;case 35674:return Ox;case 35675:return Bx;case 35676:return zx;case 5124:case 35670:return Gx;case 35667:case 35671:return kx;case 35668:case 35672:return Vx;case 35669:case 35673:return Hx;case 5125:return Wx;case 36294:return Xx;case 36295:return qx;case 36296:return Yx;case 35678:case 36198:case 36298:case 36306:case 35682:return Zx;case 35679:case 36299:case 36307:return jx;case 35680:case 36300:case 36308:case 36293:return Kx;case 36289:case 36303:case 36311:case 36292:return Jx}}function $x(i,e){i.uniform1fv(this.addr,e)}function ev(i,e){let t=jr(e,this.size,2);i.uniform2fv(this.addr,t)}function tv(i,e){let t=jr(e,this.size,3);i.uniform3fv(this.addr,t)}function nv(i,e){let t=jr(e,this.size,4);i.uniform4fv(this.addr,t)}function iv(i,e){let t=jr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function rv(i,e){let t=jr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function sv(i,e){let t=jr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ov(i,e){i.uniform1iv(this.addr,e)}function av(i,e){i.uniform2iv(this.addr,e)}function lv(i,e){i.uniform3iv(this.addr,e)}function cv(i,e){i.uniform4iv(this.addr,e)}function uv(i,e){i.uniform1uiv(this.addr,e)}function hv(i,e){i.uniform2uiv(this.addr,e)}function fv(i,e){i.uniform3uiv(this.addr,e)}function dv(i,e){i.uniform4uiv(this.addr,e)}function pv(i,e,t){let n=this.cache,r=e.length,s=Sl(t,r);nn(n,s)||(i.uniform1iv(this.addr,s),rn(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=Tl(jf):o=Zf;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function mv(i,e,t){let n=this.cache,r=e.length,s=Sl(t,r);nn(n,s)||(i.uniform1iv(this.addr,s),rn(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Qf,s[o])}function gv(i,e,t){let n=this.cache,r=e.length,s=Sl(t,r);nn(n,s)||(i.uniform1iv(this.addr,s),rn(n,s));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Tl(Kf):o=$f;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function xv(i,e,t){let n=this.cache,r=e.length,s=Sl(t,r);nn(n,s)||(i.uniform1iv(this.addr,s),rn(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Jf,s[o])}function vv(i){switch(i){case 5126:return $x;case 35664:return ev;case 35665:return tv;case 35666:return nv;case 35674:return iv;case 35675:return rv;case 35676:return sv;case 5124:case 35670:return ov;case 35667:case 35671:return av;case 35668:case 35672:return lv;case 35669:case 35673:return cv;case 5125:return uv;case 36294:return hv;case 36295:return fv;case 36296:return dv;case 35678:case 36198:case 36298:case 36306:case 35682:return pv;case 35679:case 36299:case 36307:return mv;case 35680:case 36300:case 36308:case 36293:return gv;case 36289:case 36303:case 36311:case 36292:return xv}}var du=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Qx(t.type)}},pu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vv(t.type)}},mu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},hu=/(\w+)(\])?(\[|\.)?/g;function Df(i,e){i.seq.push(e),i.map[e.id]=e}function yv(i,e,t){let n=i.name,r=n.length;for(hu.lastIndex=0;;){let s=hu.exec(n),o=hu.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Df(t,c===void 0?new du(a,i,e):new pu(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new mu(a),Df(t,d)),t=d}}}var Zr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);yv(a,l,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function Nf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var bv=37297,_v=0;function Mv(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Lf=new lt;function Sv(i){pt._getMatrix(Lf,pt.workingColorSpace,i);let e=`mat3( ${Lf.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(i)){case gs:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return rt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Uf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Mv(i.getShaderSource(e),a)}else return s}function Tv(i,e){let t=Sv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var wv={[Xs]:"Linear",[qs]:"Reinhard",[Ys]:"Cineon",[Zs]:"ACESFilmic",[or]:"AgX",[Ks]:"Neutral",[js]:"Custom"};function Av(i,e){let t=wv[e];return t===void 0?(rt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var bl=new V;function Ev(){pt.getLuminanceCoefficients(bl);let i=bl.x.toFixed(4),e=bl.y.toFixed(4),t=bl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oo).join(`
`)}function Cv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Pv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function oo(i){return i!==""}function Ff(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Of(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Iv=/^[ \t]*#include +<([\w\d./]+)>/gm;function gu(i){return i.replace(Iv,Dv)}function Dv(i,e){let t=dt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return gu(t)}var Nv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bf(i){return i.replace(Nv,Lv)}function Lv(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function zf(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Uv={[Vs]:"SHADOWMAP_TYPE_PCF",[Vr]:"SHADOWMAP_TYPE_VSM"};function Fv(i){return Uv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ov={[Wr]:"ENVMAP_MODE_REFRACTION"};function Bv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ov[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var zv={[Gc]:"ENVMAP_BLENDING_MULTIPLY",[Qh]:"ENVMAP_BLENDING_MIX",[$h]:"ENVMAP_BLENDING_ADD"};function Gv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":zv[i.combine]||"ENVMAP_BLENDING_NONE"}function kv(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Fv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Bv(t),d=Gv(t),f=Rv(t),h=Cv(s),p=r.createProgram(),y,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(oo).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(oo).join(`
`),m.length>0&&(m+=`
`)):(y=[zf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oo).join(`
`),m=[zf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fi?"#define TONE_MAPPING":"",t.toneMapping!==fi?dt.tonemapping_pars_fragment:"",t.toneMapping!==fi?Av("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,Tv("linearToOutputTexel",t.outputColorSpace),Ev(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(oo).join(`
`)),o=gu(o),o=Ff(o,t),o=Of(o,t),a=gu(a),a=Ff(a,t),a=Of(a,t),o=Bf(o),a=Bf(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===Qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=x+y+o,T=x+m+a,b=Nf(r,r.VERTEX_SHADER,v),_=Nf(r,r.FRAGMENT_SHADER,T);r.attachShader(p,b),r.attachShader(p,_),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function S(w){if(i.debug.checkShaderErrors){let A=r.getProgramInfoLog(p)||"",P=r.getShaderInfoLog(b)||"",O=r.getShaderInfoLog(_)||"",C=A.trim(),N=P.trim(),F=O.trim(),U=!0,G=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,p,b,_);else{let B=Uf(r,b,"vertex"),H=Uf(r,_,"fragment");ot("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+C+`
`+B+`
`+H)}else C!==""?rt("WebGLProgram: Program Info Log:",C):(N===""||F==="")&&(G=!1);G&&(w.diagnostics={runnable:U,programLog:C,vertexShader:{log:N,prefix:y},fragmentShader:{log:F,prefix:m}})}r.deleteShader(b),r.deleteShader(_),g=new Zr(r,p),M=Pv(r,p)}let g;this.getUniforms=function(){return g===void 0&&S(this),g};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(p,bv)),R},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_v++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=_,this}var Vv=0,xu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new vu(e),t.set(e,n)),n}},vu=class{constructor(e){this.id=Vv++,this.code=e,this.usedTimes=0}};function Hv(i){return i===Hi||i===no||i===io}function Wv(i,e,t,n,r,s){let o=new vs,a=new xu,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(g){return l.add(g),g===0?"uv":`uv${g}`}function p(g,M,R,w,A,P){let O=w.fog,C=A.geometry,N=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?w.environment:null,F=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,U=e.get(g.envMap||N,F),G=f[g.type],B=n.precision;g.precision!==null&&(B=n.getMaxPrecision(g.precision),B!==g.precision&&rt("WebGLProgram.getParameters:",g.precision,"not supported, using",B,"instead."));let H=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,q=H!==void 0?H.length:0,ue=0;C.morphAttributes.position!==void 0&&(ue=1),C.morphAttributes.normal!==void 0&&(ue=2),C.morphAttributes.color!==void 0&&(ue=3);let ne,z,be,Se;if(G){let Ue=pi[G];ne=Ue.vertexShader,z=Ue.fragmentShader}else{ne=g.vertexShader,z=g.fragmentShader;let Ue=a.getVertexShaderStage(g),_t=a.getFragmentShaderStage(g);a.update(g,Ue,_t),be=Ue.id,Se=_t.id}let Ie=i.getRenderTarget(),ye=i.state.buffers.depth.getReversed(),De=A.isInstancedMesh===!0,Ve=A.isBatchedMesh===!0,Le=!!g.map,We=!!g.matcap,Ke=!!U,oe=Ke&&U.isPMREMTexture===!0,me=!!g.aoMap,we=!!g.lightMap,Ce=!!g.bumpMap&&g.wireframe===!1,Re=!!g.normalMap,tt=!!g.displacementMap,Me=!!g.emissiveMap,st=!!g.metalnessMap,ce=!!g.roughnessMap,he=g.anisotropy>0,D=g.clearcoat>0,$=g.diffuseRoughness>0,Q=g.dispersion>0,de=g.retroreflectivity>0,Y=g.iridescence>0,ve=g.sheen>0,se=g.transmission>0,J=he&&!!g.anisotropyMap,I=D&&!!g.clearcoatMap,E=D&&!!g.clearcoatNormalMap,X=D&&!!g.clearcoatRoughnessMap,ie=$&&!!g.diffuseRoughnessMap,K=Y&&!!g.iridescenceMap,te=Y&&!!g.iridescenceThicknessMap,fe=ve&&!!g.sheenColorMap,j=ve&&!!g.sheenRoughnessMap,W=!!g.specularMap,xe=!!g.specularColorMap,k=!!g.specularIntensityMap,ee=se&&!!g.transmissionMap,re=se&&!!g.thicknessMap,pe=!!g.gradientMap,Te=!!g.alphaMap,_e=g.alphaTest>0,qe=!!g.alphaHash,at=!!g.extensions,Ee=fi;g.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&(Ee=i.toneMapping);let $e=oe?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,ht={shaderID:G,shaderType:g.type,shaderName:g.name,vertexShader:ne,fragmentShader:z,defines:g.defines,customVertexShaderID:be,customFragmentShaderID:Se,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:B,batching:Ve,batchingColor:Ve&&A._colorsTexture!==null,instancing:De,instancingColor:De&&A.instanceColor!==null,instancingMorph:De&&A.morphTexture!==null,outputColorSpace:Ie===null?i.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Le,matcap:We,envMap:Ke,envMapMode:Ke&&U.mapping,envMapPMREM:oe,envMapMaxLod:oe?$e.length-1:null,envMapSize:oe?$e[0].width:null,aoMap:me,lightMap:we,bumpMap:Ce,normalMap:Re,displacementMap:tt,emissiveMap:Me,normalMapObjectSpace:Re&&g.normalMapType===nf,normalMapTangentSpace:Re&&g.normalMapType===ro,packedNormalMap:Re&&g.normalMapType===ro&&Hv(g.normalMap.format),metalnessMap:st,roughnessMap:ce,anisotropy:he,anisotropyMap:J,clearcoat:D,clearcoatMap:I,clearcoatNormalMap:E,clearcoatRoughnessMap:X,diffuseRoughness:$,diffuseRoughnessMap:ie,dispersion:Q,retroreflection:de,iridescence:Y,iridescenceMap:K,iridescenceThicknessMap:te,sheen:ve,sheenColorMap:fe,sheenRoughnessMap:j,specularMap:W,specularColorMap:xe,specularIntensityMap:k,transmission:se,transmissionMap:ee,thicknessMap:re,gradientMap:pe,opaque:g.transparent===!1&&g.blending===Hr&&g.alphaToCoverage===!1,alphaMap:Te,alphaTest:_e,alphaHash:qe,combine:g.combine,mapUv:Le&&h(g.map.channel),aoMapUv:me&&h(g.aoMap.channel),lightMapUv:we&&h(g.lightMap.channel),bumpMapUv:Ce&&h(g.bumpMap.channel),normalMapUv:Re&&h(g.normalMap.channel),displacementMapUv:tt&&h(g.displacementMap.channel),emissiveMapUv:Me&&h(g.emissiveMap.channel),metalnessMapUv:st&&h(g.metalnessMap.channel),roughnessMapUv:ce&&h(g.roughnessMap.channel),anisotropyMapUv:J&&h(g.anisotropyMap.channel),clearcoatMapUv:I&&h(g.clearcoatMap.channel),clearcoatNormalMapUv:E&&h(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&h(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&h(g.diffuseRoughnessMap.channel),iridescenceMapUv:K&&h(g.iridescenceMap.channel),iridescenceThicknessMapUv:te&&h(g.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&h(g.sheenColorMap.channel),sheenRoughnessMapUv:j&&h(g.sheenRoughnessMap.channel),specularMapUv:W&&h(g.specularMap.channel),specularColorMapUv:xe&&h(g.specularColorMap.channel),specularIntensityMapUv:k&&h(g.specularIntensityMap.channel),transmissionMapUv:ee&&h(g.transmissionMap.channel),thicknessMapUv:re&&h(g.thicknessMap.channel),alphaMapUv:Te&&h(g.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(Re||he),vertexNormals:!!C.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!C.attributes.uv&&(Le||Te),fog:!!O,useFog:g.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||C.attributes.normal===void 0&&Re===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ye,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:ue,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:P.filter(Ue=>Ue.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ee,decodeVideoTexture:Le&&g.map.isVideoTexture===!0&&pt.getTransfer(g.map.colorSpace)===Mt,decodeVideoTextureEmissive:Me&&g.emissiveMap.isVideoTexture===!0&&pt.getTransfer(g.emissiveMap.colorSpace)===Mt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Ft,flipSided:g.side===dn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:at&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&g.extensions.multiDraw===!0||Ve)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return ht.vertexUv1s=l.has(1),ht.vertexUv2s=l.has(2),ht.vertexUv3s=l.has(3),l.clear(),ht}function y(g){let M=[];if(g.shaderID?M.push(g.shaderID):(M.push(g.customVertexShaderID),M.push(g.customFragmentShaderID)),g.defines!==void 0)for(let R in g.defines)M.push(R),M.push(g.defines[R]);return g.isRawShaderMaterial===!1&&(m(M,g),x(M,g),M.push(i.outputColorSpace)),M.push(g.customProgramCacheKey),M.join()}function m(g,M){g.push(M.precision),g.push(M.outputColorSpace),g.push(M.envMapMode),g.push(M.envMapPMREM),g.push(M.envMapMaxLod),g.push(M.envMapSize),g.push(M.mapUv),g.push(M.alphaMapUv),g.push(M.lightMapUv),g.push(M.aoMapUv),g.push(M.bumpMapUv),g.push(M.normalMapUv),g.push(M.displacementMapUv),g.push(M.emissiveMapUv),g.push(M.metalnessMapUv),g.push(M.roughnessMapUv),g.push(M.anisotropyMapUv),g.push(M.clearcoatMapUv),g.push(M.clearcoatNormalMapUv),g.push(M.clearcoatRoughnessMapUv),g.push(M.diffuseRoughnessMapUv),g.push(M.iridescenceMapUv),g.push(M.iridescenceThicknessMapUv),g.push(M.sheenColorMapUv),g.push(M.sheenRoughnessMapUv),g.push(M.specularMapUv),g.push(M.specularColorMapUv),g.push(M.specularIntensityMapUv),g.push(M.transmissionMapUv),g.push(M.thicknessMapUv),g.push(M.combine),g.push(M.fogExp2),g.push(M.sizeAttenuation),g.push(M.morphTargetsCount),g.push(M.numSunLights),g.push(M.numDirLights),g.push(M.numPointLights),g.push(M.numSpotLights),g.push(M.numSpotLightMaps),g.push(M.numHemiLights),g.push(M.numRectAreaLights),g.push(M.numSunLightShadows),g.push(M.numDirLightShadows),g.push(M.numPointLightShadows),g.push(M.numSpotLightShadows),g.push(M.numSpotLightShadowsWithMaps),g.push(M.numLightProbes),g.push(M.numLightProbeGrids),g.push(M.shadowMapType),g.push(M.toneMapping),g.push(M.numClippingPlanes),g.push(M.numClipIntersection),g.push(M.depthPacking)}function x(g,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function v(g){let M=f[g.type],R;if(M){let w=pi[M];R=un.clone(w.uniforms)}else R=g.uniforms;return R}function T(g,M){let R=u.get(M);return R!==void 0?++R.usedTimes:(R=new kv(i,M,g,r),c.push(R),u.set(M,R)),R}function b(g){if(--g.usedTimes===0){let M=c.indexOf(g);c[M]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function _(g){a.remove(g)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:v,acquireProgram:T,releaseProgram:b,releaseShaderCache:_,programs:c,dispose:S}}function Xv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function qv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Gf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function kf(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(f){let h=0;return f.isInstancedMesh&&(h+=2),f.isSkinnedMesh&&(h+=1),h}function a(f,h,p,y,m,x){let v=i[e];return v===void 0?(v={id:f.id,object:f,geometry:h,material:p,materialVariant:o(f),groupOrder:y,renderOrder:f.renderOrder,z:m,group:x},i[e]=v):(v.id=f.id,v.object=f,v.geometry=h,v.material=p,v.materialVariant=o(f),v.groupOrder=y,v.renderOrder=f.renderOrder,v.z=m,v.group=x),e++,v}function l(f,h,p,y,m,x,v){v.reversedDepth===!0&&(m=-m);let T=a(f,h,p,y,m,x);p.transmission>0?n.push(T):p.transparent===!0?r.push(T):t.push(T)}function c(f,h,p,y,m,x){let v=a(f,h,p,y,m,x);p.transmission>0?n.unshift(v):p.transparent===!0?r.unshift(v):t.unshift(v)}function u(f,h){t.length>1&&t.sort(f||qv),n.length>1&&n.sort(h||Gf),r.length>1&&r.sort(h||Gf)}function d(){for(let f=e,h=i.length;f<h;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:d,sort:u}}function Yv(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new kf,i.set(n,[o])):r>=s.length?(o=new kf,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Zv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new He};break;case"SpotLight":t={position:new V,direction:new V,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function jv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Kv=0;function Jv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Qv(i){let e=new Zv,t=jv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);let r=new V,s=new ut,o=new ut;function a(c){let u=0,d=0,f=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let h=0,p=0,y=0,m=0,x=0,v=0,T=0,b=0,_=0,S=0,g=0,M=0,R=0,w=0;c.sort(Jv);for(let P=0,O=c.length;P<O;P++){let C=c[P],N=C.color,F=C.intensity,U=C.distance,G=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Hi?G=C.shadow.map.texture:G=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=N.r*F,d+=N.g*F,f+=N.b*F;else if(C.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(C.sh.coefficients[B],F);w++}else if(C.isSunLight){let B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let H=C.shadow,q=t.get(C);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[p]=q,n.sunShadowMap[p]=G;let ue=H.getViewportCount();for(let ne=0;ne<ue;ne++)n.sunShadowMatrix[y+ne]=H.getMatrix(ne),n.sunShadowCascade[y+ne]=H._cascadeData[ne];y+=ue,p++}n.sun[h]=B,h++}else if(C.isDirectionalLight){let B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let H=C.shadow,q=t.get(C);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize=H.mapSize,n.directionalShadow[m]=q,n.directionalShadowMap[m]=G,n.directionalShadowMatrix[m]=C.shadow.matrix,_++}n.directional[m]=B,m++}else if(C.isSpotLight){let B=e.get(C);B.position.setFromMatrixPosition(C.matrixWorld),B.color.copy(N).multiplyScalar(F),B.distance=U,B.coneCos=Math.cos(C.angle),B.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),B.decay=C.decay,n.spot[v]=B;let H=C.shadow;if(C.map&&(n.spotLightMap[M]=C.map,M++,H.updateMatrices(C),C.castShadow&&R++),n.spotLightMatrix[v]=H.matrix,C.castShadow){let q=t.get(C);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize=H.mapSize,n.spotShadow[v]=q,n.spotShadowMap[v]=G,g++}v++}else if(C.isRectAreaLight){let B=e.get(C);B.color.copy(N).multiplyScalar(F),B.halfWidth.set(C.width*.5,0,0),B.halfHeight.set(0,C.height*.5,0),n.rectArea[T]=B,T++}else if(C.isPointLight){let B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),B.distance=C.distance,B.decay=C.decay,C.castShadow){let H=C.shadow,q=t.get(C);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize=H.mapSize,q.shadowCameraNear=H.camera.near,q.shadowCameraFar=H.camera.far,n.pointShadow[x]=q,n.pointShadowMap[x]=G,n.pointShadowMatrix[x]=C.shadow.matrix,S++}n.point[x]=B,x++}else if(C.isHemisphereLight){let B=e.get(C);B.skyColor.copy(C.color).multiplyScalar(F),B.groundColor.copy(C.groundColor).multiplyScalar(F),n.hemi[b]=B,b++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ze.LTC_FLOAT_1,n.rectAreaLTC2=ze.LTC_FLOAT_2):(n.rectAreaLTC1=ze.LTC_HALF_1,n.rectAreaLTC2=ze.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;let A=n.hash;(A.sunLength!==h||A.directionalLength!==m||A.pointLength!==x||A.spotLength!==v||A.rectAreaLength!==T||A.hemiLength!==b||A.numSunShadows!==p||A.numDirectionalShadows!==_||A.numPointShadows!==S||A.numSpotShadows!==g||A.numSpotMaps!==M||A.numLightProbes!==w)&&(n.sun.length=h,n.directional.length=m,n.spot.length=v,n.rectArea.length=T,n.point.length=x,n.hemi.length=b,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.directionalShadowMatrix.length=_,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+M-R,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=w,A.sunLength=h,A.directionalLength=m,A.pointLength=x,A.spotLength=v,A.rectAreaLength=T,A.hemiLength=b,A.numSunShadows=p,A.numDirectionalShadows=_,A.numPointShadows=S,A.numSpotShadows=g,A.numSpotMaps=M,A.numLightProbes=w,n.version=Kv++)}function l(c,u){let d=0,f=0,h=0,p=0,y=0,m=0,x=u.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){let b=c[v];if(b.isSunLight){let _=n.sun[d];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(x),d++}else if(b.isDirectionalLight){let _=n.directional[f];_.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(x),f++}else if(b.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(x),_.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(x),p++}else if(b.isRectAreaLight){let _=n.rectArea[y];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(x),o.identity(),s.copy(b.matrixWorld),s.premultiply(x),o.extractRotation(s),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),y++}else if(b.isPointLight){let _=n.point[h];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(x),h++}else if(b.isHemisphereLight){let _=n.hemi[m];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(x),m++}}}return{setup:a,setupView:l,state:n}}function Vf(i){let e=new Qv(i),t=[],n=[],r=[];function s(d){u.camera=d,t.length=0,n.length=0,r.length=0}function o(d){d.isLightProbeGrid?r.push(d):t.push(d)}function a(d){n.push(d)}function l(){e.setup(t),r.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function $v(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Vf(i),e.set(r,[a])):s>=o.length?(a=new Vf(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var e1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t1=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,n1=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],i1=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Hf=new ut,so=new V,fu=new V;function r1(i,e,t){let n=new Bi,r=new Pe,s=new Pe,o=new Ct,a=new xa,l=new va,c={},u=t.maxTextureSize,d={[hi]:dn,[dn]:hi,[Ft]:Ft},f=new Pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:e1,fragmentShader:t1}),h=f.clone();h.defines.HORIZONTAL_PASS=1;let p=new ct;p.setAttribute("position",new $t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new it(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vs;let x=this.type;this.render=function(S,g,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Na&&(rt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vs);let R=i.getRenderTarget(),w=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),P=i.state;P.setBlending(ln),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let O=x!==this.type;O&&g.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(N=>N.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,N=S.length;C<N;C++){let F=S[C],U=F.shadow;if(U===void 0){rt("WebGLShadowMap:",F,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);let G=U.getFrameExtents();r.multiply(G),s.copy(U.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/G.x),r.x=s.x*G.x,U.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/G.y),r.y=s.y*G.y,U.mapSize.y=s.y));let B=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=B,U.map===null||O===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Vr){if(F.isPointLight){rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Ht(r.x,r.y,{format:Hi,type:Ot,minFilter:wt,magFilter:wt,generateMipmaps:!1}),U.map.texture.name=F.name+".shadowMap",U.map.depthTexture=new ii(r.x,r.y,Pn),U.map.depthTexture.name=F.name+".shadowMapDepth",U.map.depthTexture.format=wi,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=zt,U.map.depthTexture.magFilter=zt}else F.isPointLight?(U.map=new cr(r.x),U.map.depthTexture=new ws(r.x,si)):(U.map=new Ht(r.x,r.y),U.map.depthTexture=new ii(r.x,r.y,si)),U.map.depthTexture.name=F.name+".shadowMap",U.map.depthTexture.format=wi,this.type===Vs?(U.map.depthTexture.compareFunction=B?Kc:jc,U.map.depthTexture.minFilter=wt,U.map.depthTexture.magFilter=wt):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=zt,U.map.depthTexture.magFilter=zt);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==r.x||U.map.height!==r.y)&&U.map.setSize(r.x,r.y);let H=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();F.isPointLight!==!0&&U.updateMatrices(F,M);let q=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:M.layers;for(let ue=0;ue<H;ue++){let ne=U.getCamera(ue);if(F.isPointLight){let z=U.camera,be=U.matrix,Se=F.distance||z.far;Se!==z.far&&(z.far=Se,z.updateProjectionMatrix()),so.setFromMatrixPosition(F.matrixWorld),z.position.copy(so),fu.copy(z.position),fu.add(n1[ue]),z.up.copy(i1[ue]),z.lookAt(fu),z.updateMatrixWorld(),be.makeTranslation(-so.x,-so.y,-so.z),Hf.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Hf,z.coordinateSystem,z.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,ue),i.clear();else{ue===0&&(i.setRenderTarget(U.map),i.clear());let z=U.getViewport(ue);o.set(s.x*z.x,s.y*z.y,s.x*z.z,s.y*z.w),P.viewport(o)}n=U.getFrustum(ue),b(g,M,ne,F,q,this.type)}U.isPointLightShadow!==!0&&this.type===Vr&&v(U,M),U.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(R,w,A)};function v(S,g){let M=e.update(y);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,h.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),S.mapPass===null?S.mapPass=new Ht(r.x,r.y,{format:Hi,type:Ot}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(g,null,M,f,y,null),h.uniforms.shadow_pass.value=S.mapPass.texture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(g,null,M,h,y,null)}function T(S,g,M,R){let w=null,A=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)w=A;else if(w=M.isPointLight===!0?l:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let P=w.uuid,O=g.uuid,C=c[P];C===void 0&&(C={},c[P]=C);let N=C[O];N===void 0&&(N=w.clone(),C[O]=N,g.addEventListener("dispose",_)),w=N}if(w.visible=g.visible,w.wireframe=g.wireframe,R===Vr?w.side=g.shadowSide!==null?g.shadowSide:g.side:w.side=g.shadowSide!==null?g.shadowSide:d[g.side],w.alphaMap=g.alphaMap,w.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,w.map=g.map,w.clipShadows=g.clipShadows,w.clippingPlanes=g.clippingPlanes,w.clipIntersection=g.clipIntersection,w.displacementMap=g.displacementMap,w.displacementScale=g.displacementScale,w.displacementBias=g.displacementBias,w.wireframeLinewidth=g.wireframeLinewidth,w.linewidth=g.linewidth,M.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let P=i.properties.get(w);P.light=M}return w}function b(S,g,M,R,w,A){if(S.visible===!1)return;if(S.layers.test(w)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&A===Vr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let C=e.update(S),N=S.material;if(Array.isArray(N)){let F=C.groups;for(let U=0,G=F.length;U<G;U++){let B=F[U],H=N[B.materialIndex];if(H&&H.visible){let q=T(S,H,R,A);S.onBeforeShadow(i,S,g,M,C,q,B),i.renderBufferDirect(M,null,C,q,S,B),S.onAfterShadow(i,S,g,M,C,q,B)}}}else if(N.visible){let F=T(S,N,R,A);S.onBeforeShadow(i,S,g,M,C,F,null),i.renderBufferDirect(M,null,C,F,S,null),S.onAfterShadow(i,S,g,M,C,F,null)}}let O=S.children;for(let C=0,N=O.length;C<N;C++)b(O[C],g,M,R,w,A)}function _(S){S.target.removeEventListener("dispose",_);for(let M in c){let R=c[M],w=S.target.uuid;w in R&&(R[w].dispose(),delete R[w])}}}function s1(i,e){function t(){let k=!1,ee=new Ct,re=null,pe=new Ct(0,0,0,0);return{setMask:function(Te){re!==Te&&!k&&(i.colorMask(Te,Te,Te,Te),re=Te)},setLocked:function(Te){k=Te},setClear:function(Te,_e,qe,at,Ee){Ee===!0&&(Te*=at,_e*=at,qe*=at),ee.set(Te,_e,qe,at),pe.equals(ee)===!1&&(i.clearColor(Te,_e,qe,at),pe.copy(ee))},reset:function(){k=!1,re=null,pe.set(-1,0,0,0)}}}function n(){let k=!1,ee=!1,re=null,pe=null,Te=null;return{setReversed:function(_e){if(ee!==_e){let qe=e.get("EXT_clip_control");_e?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),ee=_e;let at=Te;Te=null,this.setClear(at)}},getReversed:function(){return ee},setTest:function(_e){_e?ye(i.DEPTH_TEST):De(i.DEPTH_TEST)},setMask:function(_e){re!==_e&&!k&&(i.depthMask(_e),re=_e)},setFunc:function(_e){if(ee&&(_e=pf[_e]),pe!==_e){switch(_e){case Ko:i.depthFunc(i.NEVER);break;case Jo:i.depthFunc(i.ALWAYS);break;case Qo:i.depthFunc(i.LESS);break;case Pr:i.depthFunc(i.LEQUAL);break;case $o:i.depthFunc(i.EQUAL);break;case ea:i.depthFunc(i.GEQUAL);break;case ta:i.depthFunc(i.GREATER);break;case na:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pe=_e}},setLocked:function(_e){k=_e},setClear:function(_e){Te!==_e&&(Te=_e,ee&&(_e=1-_e),i.clearDepth(_e))},reset:function(){k=!1,re=null,pe=null,Te=null,ee=!1}}}function r(){let k=!1,ee=null,re=null,pe=null,Te=null,_e=null,qe=null,at=null,Ee=null;return{setTest:function($e){k||($e?ye(i.STENCIL_TEST):De(i.STENCIL_TEST))},setMask:function($e){ee!==$e&&!k&&(i.stencilMask($e),ee=$e)},setFunc:function($e,ht,Ue){(re!==$e||pe!==ht||Te!==Ue)&&(i.stencilFunc($e,ht,Ue),re=$e,pe=ht,Te=Ue)},setOp:function($e,ht,Ue){(_e!==$e||qe!==ht||at!==Ue)&&(i.stencilOp($e,ht,Ue),_e=$e,qe=ht,at=Ue)},setLocked:function($e){k=$e},setClear:function($e){Ee!==$e&&(i.clearStencil($e),Ee=$e)},reset:function(){k=!1,ee=null,re=null,pe=null,Te=null,_e=null,qe=null,at=null,Ee=null}}}let s=new t,o=new n,a=new r,l={},c=new WeakMap,u={},d={},f={},h=new WeakMap,p=[],y=null,m=!1,x=null,v=null,T=null,b=null,_=null,S=null,g=null,M=new He(0,0,0),R=0,w=!1,A=null,P=null,O=null,C=null,N=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,G=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(B)[1]),U=G>=1):B.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),U=G>=2);let H=null,q={},ue=i.getParameter(i.SCISSOR_BOX),ne=i.getParameter(i.VIEWPORT),z=new Ct().fromArray(ue),be=new Ct().fromArray(ne);function Se(k,ee,re,pe){let Te=new Uint8Array(4),_e=i.createTexture();i.bindTexture(k,_e),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qe=0;qe<re;qe++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(ee,0,i.RGBA,1,1,pe,0,i.RGBA,i.UNSIGNED_BYTE,Te):i.texImage2D(ee+qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Te);return _e}let Ie={};Ie[i.TEXTURE_2D]=Se(i.TEXTURE_2D,i.TEXTURE_2D,1),Ie[i.TEXTURE_CUBE_MAP]=Se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ie[i.TEXTURE_2D_ARRAY]=Se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ie[i.TEXTURE_3D]=Se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ye(i.DEPTH_TEST),o.setFunc(Pr),Ce(!1),Re(Lc),ye(i.CULL_FACE),me(ln);function ye(k){u[k]!==!0&&(i.enable(k),u[k]=!0)}function De(k){u[k]!==!1&&(i.disable(k),u[k]=!1)}function Ve(k,ee){return f[k]!==ee?(i.bindFramebuffer(k,ee),f[k]=ee,k===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ee),k===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ee),!0):!1}function Le(k,ee){let re=p,pe=!1;if(k){re=h.get(ee),re===void 0&&(re=[],h.set(ee,re));let Te=k.textures;if(re.length!==Te.length||re[0]!==i.COLOR_ATTACHMENT0){for(let _e=0,qe=Te.length;_e<qe;_e++)re[_e]=i.COLOR_ATTACHMENT0+_e;re.length=Te.length,pe=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,pe=!0);pe&&i.drawBuffers(re)}function We(k){return y!==k?(i.useProgram(k),y=k,!0):!1}let Ke={[Zn]:i.FUNC_ADD,[Bh]:i.FUNC_SUBTRACT,[zh]:i.FUNC_REVERSE_SUBTRACT};Ke[Gh]=i.MIN,Ke[kh]=i.MAX;let oe={[sr]:i.ZERO,[Vh]:i.ONE,[Hh]:i.SRC_COLOR,[Bc]:i.SRC_ALPHA,[Yh]:i.SRC_ALPHA_SATURATE,[Ws]:i.DST_COLOR,[Hs]:i.DST_ALPHA,[Wh]:i.ONE_MINUS_SRC_COLOR,[zc]:i.ONE_MINUS_SRC_ALPHA,[qh]:i.ONE_MINUS_DST_COLOR,[Xh]:i.ONE_MINUS_DST_ALPHA,[Zh]:i.CONSTANT_COLOR,[jh]:i.ONE_MINUS_CONSTANT_COLOR,[Kh]:i.CONSTANT_ALPHA,[Jh]:i.ONE_MINUS_CONSTANT_ALPHA};function me(k,ee,re,pe,Te,_e,qe,at,Ee,$e){if(k===ln){m===!0&&(De(i.BLEND),m=!1);return}if(m===!1&&(ye(i.BLEND),m=!0),k!==La){if(k!==x||$e!==w){if((v!==Zn||_!==Zn)&&(i.blendEquation(i.FUNC_ADD),v=Zn,_=Zn),$e)switch(k){case Hr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Uc:i.blendFunc(i.ONE,i.ONE);break;case Fc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Oc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ot("WebGLState: Invalid blending: ",k);break}else switch(k){case Hr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Uc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fc:ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Oc:ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ot("WebGLState: Invalid blending: ",k);break}T=null,b=null,S=null,g=null,M.set(0,0,0),R=0,x=k,w=$e}return}Te=Te||ee,_e=_e||re,qe=qe||pe,(ee!==v||Te!==_)&&(i.blendEquationSeparate(Ke[ee],Ke[Te]),v=ee,_=Te),(re!==T||pe!==b||_e!==S||qe!==g)&&(i.blendFuncSeparate(oe[re],oe[pe],oe[_e],oe[qe]),T=re,b=pe,S=_e,g=qe),(at.equals(M)===!1||Ee!==R)&&(i.blendColor(at.r,at.g,at.b,Ee),M.copy(at),R=Ee),x=k,w=!1}function we(k,ee){k.side===Ft?De(i.CULL_FACE):ye(i.CULL_FACE);let re=k.side===dn;ee&&(re=!re),Ce(re),k.blending===Hr&&k.transparent===!1?me(ln):me(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),s.setMask(k.colorWrite);let pe=k.stencilWrite;a.setTest(pe),pe&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Me(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ye(i.SAMPLE_ALPHA_TO_COVERAGE):De(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(k){A!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),A=k)}function Re(k){k!==Fh?(ye(i.CULL_FACE),k!==P&&(k===Lc?i.cullFace(i.BACK):k===Oh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):De(i.CULL_FACE),P=k}function tt(k){k!==O&&(U&&i.lineWidth(k),O=k)}function Me(k,ee,re){k?(ye(i.POLYGON_OFFSET_FILL),(C!==ee||N!==re)&&(C=ee,N=re,o.getReversed()&&(ee=-ee,re=-re),i.polygonOffset(ee,re))):De(i.POLYGON_OFFSET_FILL)}function st(k){k?ye(i.SCISSOR_TEST):De(i.SCISSOR_TEST)}function ce(k){k===void 0&&(k=i.TEXTURE0+F-1),H!==k&&(i.activeTexture(k),H=k)}function he(k,ee,re){re===void 0&&(H===null?re=i.TEXTURE0+F-1:re=H);let pe=q[re];pe===void 0&&(pe={type:void 0,texture:void 0},q[re]=pe),(pe.type!==k||pe.texture!==ee)&&(H!==re&&(i.activeTexture(re),H=re),i.bindTexture(k,ee||Ie[k]),pe.type=k,pe.texture=ee)}function D(){let k=q[H];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function $(){try{i.compressedTexImage2D(...arguments)}catch(k){ot("WebGLState:",k)}}function Q(){try{i.compressedTexImage3D(...arguments)}catch(k){ot("WebGLState:",k)}}function de(){try{i.texSubImage2D(...arguments)}catch(k){ot("WebGLState:",k)}}function Y(){try{i.texSubImage3D(...arguments)}catch(k){ot("WebGLState:",k)}}function ve(){try{i.compressedTexSubImage2D(...arguments)}catch(k){ot("WebGLState:",k)}}function se(){try{i.compressedTexSubImage3D(...arguments)}catch(k){ot("WebGLState:",k)}}function J(){try{i.texStorage2D(...arguments)}catch(k){ot("WebGLState:",k)}}function I(){try{i.texStorage3D(...arguments)}catch(k){ot("WebGLState:",k)}}function E(){try{i.texImage2D(...arguments)}catch(k){ot("WebGLState:",k)}}function X(){try{i.texImage3D(...arguments)}catch(k){ot("WebGLState:",k)}}function ie(k){return d[k]!==void 0?d[k]:i.getParameter(k)}function K(k,ee){d[k]!==ee&&(i.pixelStorei(k,ee),d[k]=ee)}function te(k){z.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),z.copy(k))}function fe(k){be.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),be.copy(k))}function j(k,ee){let re=c.get(ee);re===void 0&&(re=new WeakMap,c.set(ee,re));let pe=re.get(k);pe===void 0&&(pe=i.getUniformBlockIndex(ee,k.name),i.uniformBlockBinding(ee,pe,pe),re.set(k,pe))}function W(k,ee,re){let Te=c.get(ee).get(k);l[Te]!==re&&(i.bindBufferBase(i.UNIFORM_BUFFER,Te,re),l[Te]=re)}function xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},H=null,q={},f={},l={},h=new WeakMap,p=[],y=null,m=!1,x=null,v=null,T=null,b=null,_=null,S=null,g=null,M=new He(0,0,0),R=0,w=!1,A=null,P=null,O=null,C=null,N=null,z.set(0,0,i.canvas.width,i.canvas.height),be.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ye,disable:De,bindFramebuffer:Ve,drawBuffers:Le,useProgram:We,setBlending:me,setMaterial:we,setFlipSided:Ce,setCullFace:Re,setLineWidth:tt,setPolygonOffset:Me,setScissorTest:st,activeTexture:ce,bindTexture:he,unbindTexture:D,compressedTexImage2D:$,compressedTexImage3D:Q,texImage2D:E,texImage3D:X,pixelStorei:K,getParameter:ie,updateUBOMapping:j,uniformBlockBinding:W,texStorage2D:J,texStorage3D:I,texSubImage2D:de,texSubImage3D:Y,compressedTexSubImage2D:ve,compressedTexSubImage3D:se,scissor:te,viewport:fe,reset:xe}}function o1(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pe,u=new WeakMap,d=new Set,f,h=new WeakMap,p=new Set,y=new FinalizationRegistry(I=>p.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,E){return m?new OffscreenCanvas(I,E):Dr("canvas")}function v(I,E,X){let ie=1,K=J(I);if((K.width>X||K.height>X)&&(ie=X/Math.max(K.width,K.height)),ie<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let te=Math.floor(ie*K.width),fe=Math.floor(ie*K.height);f===void 0&&(f=x(te,fe));let j=E?x(te,fe):f;return j.width=te,j.height=fe,j.getContext("2d").drawImage(I,0,0,te,fe),rt("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+te+"x"+fe+")."),j}else return"data"in I&&rt("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),I;return I}function T(I){return I.generateMipmaps}function b(I){i.generateMipmap(I)}function _(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(I,E,X,ie,K,te=!1){if(I!==null){if(i[I]!==void 0)return i[I];rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let fe;ie&&(fe=e.get("EXT_texture_norm16"),fe||rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=E;if(E===i.RED&&(X===i.FLOAT&&(j=i.R32F),X===i.HALF_FLOAT&&(j=i.R16F),X===i.UNSIGNED_BYTE&&(j=i.R8),X===i.UNSIGNED_SHORT&&fe&&(j=fe.R16_EXT),X===i.SHORT&&fe&&(j=fe.R16_SNORM_EXT)),E===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.R8UI),X===i.UNSIGNED_SHORT&&(j=i.R16UI),X===i.UNSIGNED_INT&&(j=i.R32UI),X===i.BYTE&&(j=i.R8I),X===i.SHORT&&(j=i.R16I),X===i.INT&&(j=i.R32I)),E===i.RG&&(X===i.FLOAT&&(j=i.RG32F),X===i.HALF_FLOAT&&(j=i.RG16F),X===i.UNSIGNED_BYTE&&(j=i.RG8),X===i.UNSIGNED_SHORT&&fe&&(j=fe.RG16_EXT),X===i.SHORT&&fe&&(j=fe.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.RG8UI),X===i.UNSIGNED_SHORT&&(j=i.RG16UI),X===i.UNSIGNED_INT&&(j=i.RG32UI),X===i.BYTE&&(j=i.RG8I),X===i.SHORT&&(j=i.RG16I),X===i.INT&&(j=i.RG32I)),E===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.RGB8UI),X===i.UNSIGNED_SHORT&&(j=i.RGB16UI),X===i.UNSIGNED_INT&&(j=i.RGB32UI),X===i.BYTE&&(j=i.RGB8I),X===i.SHORT&&(j=i.RGB16I),X===i.INT&&(j=i.RGB32I)),E===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),X===i.UNSIGNED_INT&&(j=i.RGBA32UI),X===i.BYTE&&(j=i.RGBA8I),X===i.SHORT&&(j=i.RGBA16I),X===i.INT&&(j=i.RGBA32I)),E===i.RGB&&(X===i.UNSIGNED_SHORT&&fe&&(j=fe.RGB16_EXT),X===i.SHORT&&fe&&(j=fe.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),E===i.RGBA){let W=te?gs:pt.getTransfer(K);X===i.FLOAT&&(j=i.RGBA32F),X===i.HALF_FLOAT&&(j=i.RGBA16F),X===i.UNSIGNED_BYTE&&(j=W===Mt?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&fe&&(j=fe.RGBA16_EXT),X===i.SHORT&&fe&&(j=fe.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function g(I,E){let X;return I?E===null||E===si||E===Ai?X=i.DEPTH24_STENCIL8:E===Pn?X=i.DEPTH32F_STENCIL8:E===qr&&(X=i.DEPTH24_STENCIL8,rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===si||E===Ai?X=i.DEPTH_COMPONENT24:E===Pn?X=i.DEPTH_COMPONENT32F:E===qr&&(X=i.DEPTH_COMPONENT16),X}function M(I,E){return T(I)===!0||I.isFramebufferTexture&&I.minFilter!==zt&&I.minFilter!==wt?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function R(I){let E=new WeakRef(I);n.get(I).__ref=E,p.add(E),y.register(I,E,E)}function w(I){let E=n.get(I).__ref;E!==void 0&&(p.delete(E),y.unregister(E))}function A(I){O(I.target)}function P(I){C(I.target)}function O(I){I.removeEventListener("dispose",A),w(I),F(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&d.delete(I)}function C(I){I.removeEventListener("dispose",P),w(I),G(I)}function N(){for(let I of p){let E=I.deref();E!==void 0&&(E.isRenderTarget===!0?C(E):O(E))}p.clear(),d.clear()}function F(I){let E=n.get(I);if(E.__webglInit===void 0)return;let X=I.source,ie=h.get(X);if(ie){let K=ie[E.__cacheKey];K.usedTimes--,K.usedTimes===0&&U(I),Object.keys(ie).length===0&&h.delete(X)}n.remove(I)}function U(I){let E=n.get(I);i.deleteTexture(E.__webglTexture);let X=I.source,ie=h.get(X);delete ie[E.__cacheKey],o.memory.textures--}function G(I){let E=n.get(I);E.__depthDisposeCallback&&E.__depthDisposeCallback();let X=I.depthTexture;if(X&&X.renderTarget===I&&O(X),I.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(E.__webglFramebuffer[K]))for(let te=0;te<E.__webglFramebuffer[K].length;te++)i.deleteFramebuffer(E.__webglFramebuffer[K][te]);else i.deleteFramebuffer(E.__webglFramebuffer[K]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[K])}else{if(Array.isArray(E.__webglFramebuffer))for(let K=0;K<E.__webglFramebuffer.length;K++)i.deleteFramebuffer(E.__webglFramebuffer[K]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let K=0;K<E.__webglColorRenderbuffer.length;K++)E.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[K]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ie=I.textures;for(let K=0,te=ie.length;K<te;K++){let fe=n.get(ie[K]);fe.__webglTexture&&(i.deleteTexture(fe.__webglTexture),o.memory.textures--),n.remove(ie[K])}n.remove(I)}let B=0;function H(){B=0}function q(){return B}function ue(I){B=I}function ne(){let I=B;return I>=r.maxTextures&&rt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+r.maxTextures),B+=1,I}function z(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.mipmapsAutoUpdate),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function be(I,E){let X=n.get(I);if(I.isVideoTexture&&ve(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&X.__version!==I.version){let ie=I.image;if(ie===null)rt("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)rt("WebGLRenderer: Texture marked for update but image is incomplete");else{we(X,I,E);return}}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+E)}function Se(I,E){let X=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){we(X,I,E);return}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+E)}function Ie(I,E){let X=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){we(X,I,E);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+E)}function ye(I,E){let X=n.get(I);if(I.version>0&&X.__version!==I.version){Ce(X,I,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+E)}let De={[Vt]:i.REPEAT,[Xn]:i.CLAMP_TO_EDGE,[ia]:i.MIRRORED_REPEAT},Ve={[zt]:i.NEAREST,[ef]:i.NEAREST_MIPMAP_NEAREST,[Js]:i.NEAREST_MIPMAP_LINEAR,[wt]:i.LINEAR,[Fa]:i.LINEAR_MIPMAP_NEAREST,[ri]:i.LINEAR_MIPMAP_LINEAR},Le={[sf]:i.NEVER,[Jc]:i.ALWAYS,[of]:i.LESS,[jc]:i.LEQUAL,[af]:i.EQUAL,[Kc]:i.GEQUAL,[lf]:i.GREATER,[cf]:i.NOTEQUAL};function We(I,E){if(E.type===Pn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===wt||E.magFilter===Fa||E.magFilter===Js||E.magFilter===ri||E.minFilter===wt||E.minFilter===Fa||E.minFilter===Js||E.minFilter===ri)&&rt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,De[E.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,De[E.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,De[E.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Ve[E.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Ve[E.minFilter]),E.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Le[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===zt||E.minFilter!==Js&&E.minFilter!==ri||E.type===Pn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Ke(I,E){let X=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",A),R(E));let ie=E.source,K=h.get(ie);K===void 0&&(K={},h.set(ie,K));let te=z(E);if(te!==I.__cacheKey){K[te]===void 0&&(K[te]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),K[te].usedTimes++;let fe=K[I.__cacheKey];fe!==void 0&&(K[I.__cacheKey].usedTimes--,fe.usedTimes===0&&U(E)),I.__cacheKey=te,I.__webglTexture=K[te].texture}return X}function oe(I,E,X){return Math.floor(Math.floor(I/X)/E)}function me(I,E,X,ie){let te=I.updateRanges;if(te.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,X,ie,E.data);else{te.sort((k,ee)=>k.start-ee.start);let fe=0;for(let k=1;k<te.length;k++){let ee=te[fe],re=te[k],pe=ee.start+ee.count,Te=oe(re.start,E.width,4),_e=oe(ee.start,E.width,4);re.start<=pe+1&&Te===_e&&oe(re.start+re.count-1,E.width,4)===Te?ee.count=Math.max(ee.count,re.start+re.count-ee.start):(++fe,te[fe]=re)}te.length=fe+1;let j=t.getParameter(i.UNPACK_ROW_LENGTH),W=t.getParameter(i.UNPACK_SKIP_PIXELS),xe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let k=0,ee=te.length;k<ee;k++){let re=te[k],pe=Math.floor(re.start/4),Te=Math.ceil(re.count/4),_e=pe%E.width,qe=Math.floor(pe/E.width),at=Te,Ee=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(i.UNPACK_SKIP_ROWS,qe),t.texSubImage2D(i.TEXTURE_2D,0,_e,qe,at,Ee,X,ie,E.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,j),t.pixelStorei(i.UNPACK_SKIP_PIXELS,W),t.pixelStorei(i.UNPACK_SKIP_ROWS,xe)}}function we(I,E,X){let ie=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ie=i.TEXTURE_3D);let K=Ke(I,E),te=E.source;t.bindTexture(ie,I.__webglTexture,i.TEXTURE0+X);let fe=n.get(te);if(te.version!==fe.__version||K===!0){if(t.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let Ee=pt.getPrimaries(pt.workingColorSpace),$e=E.colorSpace===zn?null:pt.getPrimaries(E.colorSpace),ht=E.colorSpace===zn||Ee===$e?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let W=v(E.image,!1,r.maxTextureSize);W=se(E,W);let xe=s.convert(E.format,E.colorSpace),k=s.convert(E.type),ee=S(E.internalFormat,xe,k,E.normalized,E.colorSpace,E.isVideoTexture);We(ie,E);let re,pe=E.mipmaps,Te=E.isVideoTexture!==!0,_e=fe.__version===void 0||K===!0,qe=te.dataReady,at=M(E,W);if(E.isDepthTexture)ee=g(E.format===oi,E.type),_e&&(Te?t.texStorage2D(i.TEXTURE_2D,1,ee,W.width,W.height):t.texImage2D(i.TEXTURE_2D,0,ee,W.width,W.height,0,xe,k,null));else if(E.isDataTexture)if(pe.length>0){Te&&_e&&t.texStorage2D(i.TEXTURE_2D,at,ee,pe[0].width,pe[0].height);for(let Ee=0,$e=pe.length;Ee<$e;Ee++)re=pe[Ee],Te?qe&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,re.width,re.height,xe,k,re.data):t.texImage2D(i.TEXTURE_2D,Ee,ee,re.width,re.height,0,xe,k,re.data);E.generateMipmaps=!1}else Te?(_e&&t.texStorage2D(i.TEXTURE_2D,at,ee,W.width,W.height),qe&&me(E,W,xe,k)):t.texImage2D(i.TEXTURE_2D,0,ee,W.width,W.height,0,xe,k,W.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Te&&_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,at,ee,pe[0].width,pe[0].height,W.depth);for(let Ee=0,$e=pe.length;Ee<$e;Ee++)if(re=pe[Ee],E.format!==cn)if(xe!==null)if(Te){if(qe)if(E.layerUpdates.size>0){let ht=su(re.width,re.height,E.format,E.type);for(let Ue of E.layerUpdates){let _t=re.data.subarray(Ue*ht/re.data.BYTES_PER_ELEMENT,(Ue+1)*ht/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,Ue,re.width,re.height,1,xe,_t)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,0,re.width,re.height,W.depth,xe,re.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ee,ee,re.width,re.height,W.depth,0,re.data,0,0);else rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?qe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,0,re.width,re.height,W.depth,xe,k,re.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ee,ee,re.width,re.height,W.depth,0,xe,k,re.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Te&&_e&&t.texStorage2D(i.TEXTURE_2D,at,ee,pe[0].width,pe[0].height);for(let Ee=0,$e=pe.length;Ee<$e;Ee++)re=pe[Ee],E.format!==cn?xe!==null?Te?qe&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ee,0,0,re.width,re.height,xe,re.data):t.compressedTexImage2D(i.TEXTURE_2D,Ee,ee,re.width,re.height,0,re.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?qe&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,re.width,re.height,xe,k,re.data):t.texImage2D(i.TEXTURE_2D,Ee,ee,re.width,re.height,0,xe,k,re.data)}else if(E.isDataArrayTexture)if(Te){if(_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,at,ee,W.width,W.height,W.depth),qe)if(E.layerUpdates.size>0){let Ee=su(W.width,W.height,E.format,E.type);for(let $e of E.layerUpdates){let ht=W.data.subarray($e*Ee/W.data.BYTES_PER_ELEMENT,($e+1)*Ee/W.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$e,W.width,W.height,1,xe,k,ht)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,W.width,W.height,W.depth,xe,k,W.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ee,W.width,W.height,W.depth,0,xe,k,W.data);else if(E.isData3DTexture)Te?(_e&&t.texStorage3D(i.TEXTURE_3D,at,ee,W.width,W.height,W.depth),qe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,W.width,W.height,W.depth,xe,k,W.data)):t.texImage3D(i.TEXTURE_3D,0,ee,W.width,W.height,W.depth,0,xe,k,W.data);else if(E.isFramebufferTexture){if(_e)if(Te)t.texStorage2D(i.TEXTURE_2D,at,ee,W.width,W.height);else{let Ee=W.width,$e=W.height;for(let ht=0;ht<at;ht++)t.texImage2D(i.TEXTURE_2D,ht,ee,Ee,$e,0,xe,k,null),Ee>>=1,$e>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let Ee=i.canvas;if(Ee.hasAttribute("layoutsubtree")||Ee.setAttribute("layoutsubtree","true"),W.parentNode!==Ee){Ee.appendChild(W),d.add(E),Ee.onpaint=$e=>{let ht=$e.changedElements;for(let Ue of d)ht.includes(Ue.image)&&(Ue.needsUpdate=!0)},Ee.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,W);else{let ht=i.RGBA,Ue=i.RGBA,_t=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ht,Ue,_t,W)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(pe.length>0){if(Te&&_e){let Ee=J(pe[0]);t.texStorage2D(i.TEXTURE_2D,at,ee,Ee.width,Ee.height)}for(let Ee=0,$e=pe.length;Ee<$e;Ee++)re=pe[Ee],Te?qe&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,xe,k,re):t.texImage2D(i.TEXTURE_2D,Ee,ee,xe,k,re);E.generateMipmaps=!1}else if(Te){if(_e){let Ee=J(W);t.texStorage2D(i.TEXTURE_2D,at,ee,Ee.width,Ee.height)}qe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,xe,k,W)}else t.texImage2D(i.TEXTURE_2D,0,ee,xe,k,W);T(E)&&E.mipmapsAutoUpdate===!0&&b(ie),fe.__version=te.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function Ce(I,E,X){if(E.image.length!==6)return;let ie=Ke(I,E),K=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+X);let te=n.get(K);if(K.version!==te.__version||ie===!0){t.activeTexture(i.TEXTURE0+X);let fe=pt.getPrimaries(pt.workingColorSpace),j=E.colorSpace===zn?null:pt.getPrimaries(E.colorSpace),W=E.colorSpace===zn||fe===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,W);let xe=E.isCompressedTexture||E.image[0].isCompressedTexture,k=E.image[0]&&E.image[0].isDataTexture,ee=[];for(let Ue=0;Ue<6;Ue++)!xe&&!k?ee[Ue]=v(E.image[Ue],!0,r.maxCubemapSize):ee[Ue]=k?E.image[Ue].image:E.image[Ue],ee[Ue]=se(E,ee[Ue]);let re=ee[0],pe=s.convert(E.format,E.colorSpace),Te=s.convert(E.type),_e=S(E.internalFormat,pe,Te,E.normalized,E.colorSpace),qe=E.isVideoTexture!==!0,at=te.__version===void 0||ie===!0,Ee=K.dataReady,$e=M(E,re);We(i.TEXTURE_CUBE_MAP,E);let ht;if(E.isDepthTexture){if(_e=g(E.format===oi,E.type),at)if(qe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,_e,re.width,re.height);else for(let Ue=0;Ue<6;Ue++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,_e,re.width,re.height,0,pe,Te,null)}else if(xe){qe&&at&&t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,_e,re.width,re.height);for(let Ue=0;Ue<6;Ue++){ht=ee[Ue].mipmaps;for(let _t=0;_t<ht.length;_t++){let Kt=ht[_t];E.format!==cn?pe!==null?qe?Ee&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,_t,0,0,Kt.width,Kt.height,pe,Kt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,_t,_e,Kt.width,Kt.height,0,Kt.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qe?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,_t,0,0,Kt.width,Kt.height,pe,Te,Kt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,_t,_e,Kt.width,Kt.height,0,pe,Te,Kt.data)}}}else{if(ht=E.mipmaps,qe&&at){ht.length>0&&$e++;let Ue=J(ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,_e,Ue.width,Ue.height)}for(let Ue=0;Ue<6;Ue++)if(k){qe?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,ee[Ue].width,ee[Ue].height,pe,Te,ee[Ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,_e,ee[Ue].width,ee[Ue].height,0,pe,Te,ee[Ue].data);for(let _t=0;_t<ht.length;_t++){let Jn=ht[_t].image[Ue].image;qe?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,_t+1,0,0,Jn.width,Jn.height,pe,Te,Jn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,_t+1,_e,Jn.width,Jn.height,0,pe,Te,Jn.data)}}else{qe?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,pe,Te,ee[Ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,_e,pe,Te,ee[Ue]);for(let _t=0;_t<ht.length;_t++){let Kt=ht[_t];qe?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,_t+1,0,0,pe,Te,Kt.image[Ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,_t+1,_e,pe,Te,Kt.image[Ue])}}}T(E)&&E.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),te.__version=K.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function Re(I,E,X,ie,K,te){let fe=s.convert(X.format,X.colorSpace),j=s.convert(X.type),W=S(X.internalFormat,fe,j,X.normalized,X.colorSpace),xe=n.get(E),k=n.get(X);if(k.__renderTarget=E,!xe.__hasExternalTextures){let ee=Math.max(1,E.width>>te),re=Math.max(1,E.height>>te);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,te,W,ee,re,E.depth,0,fe,j,null):t.texImage2D(K,te,W,ee,re,0,fe,j,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),Y(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,K,k.__webglTexture,0,de(E)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,K,k.__webglTexture,te),t.bindFramebuffer(i.FRAMEBUFFER,null)}function tt(I,E,X){if(i.bindRenderbuffer(i.RENDERBUFFER,I),E.depthBuffer){let ie=E.depthTexture,K=ie&&ie.isDepthTexture?ie.type:null,te=g(E.stencilBuffer,K),fe=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Y(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de(E),te,E.width,E.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,de(E),te,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,te,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,I)}else{let ie=E.textures;for(let K=0;K<ie.length;K++){let te=ie[K],fe=s.convert(te.format,te.colorSpace),j=s.convert(te.type),W=S(te.internalFormat,fe,j,te.normalized,te.colorSpace);Y(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de(E),W,E.width,E.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,de(E),W,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,W,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Me(I,E,X){let ie=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(E.depthTexture);K.__renderTarget=E;let te=ie?E.depthTexture.image[0]:E.depthTexture.image;(!K.__webglTexture||te.width!==E.width||te.height!==E.height)&&(te.width=E.width,te.height=E.height,E.depthTexture.needsUpdate=!0),ie?ye(E.depthTexture,0):be(E.depthTexture,0);let fe=K.__webglTexture,j=de(E),W=ie?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,xe=E.depthTexture.format===oi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===wi)Y(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,W,fe,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,xe,W,fe,0);else if(E.depthTexture.format===oi)Y(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,W,fe,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,xe,W,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function st(I){let E=n.get(I),X=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let ie=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ie){let K=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ie.removeEventListener("dispose",K)};ie.addEventListener("dispose",K),E.__depthDisposeCallback=K}E.__boundDepthTexture=ie}if(I.depthTexture&&!E.__autoAllocateDepthBuffer)if(X)for(let ie=0;ie<6;ie++)Me(E.__webglFramebuffer[ie],I,ie);else I.texture.mipmaps.length>0?Me(E.__webglFramebuffer[0],I,0):Me(E.__webglFramebuffer,I,0);else if(X){E.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ie]),E.__webglDepthbuffer[ie]===void 0)E.__webglDepthbuffer[ie]=i.createRenderbuffer(),tt(E.__webglDepthbuffer[ie],I,!1);else{let K=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=E.__webglDepthbuffer[ie];i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,te)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),tt(E.__webglDepthbuffer,I,!1);else{let K=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,te)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(I,E,X){let ie=n.get(I);E!==void 0&&Re(ie.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&st(I)}function he(I){let E=I.texture,X=n.get(I),ie=n.get(E);I.addEventListener("dispose",P),R(I);let K=I.textures,te=I.isWebGLCubeRenderTarget===!0,fe=K.length>1;if(fe||(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=E.version,o.memory.textures++),te){X.__webglFramebuffer=[];for(let j=0;j<6;j++)if(E.mipmaps.length>0){X.__webglFramebuffer[j]=[];for(let W=0;W<E.mipmaps.length;W++)X.__webglFramebuffer[j][W]=i.createFramebuffer()}else X.__webglFramebuffer[j]=i.createFramebuffer()}else{if(E.mipmaps.length>0){X.__webglFramebuffer=[];for(let j=0;j<E.mipmaps.length;j++)X.__webglFramebuffer[j]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(fe)for(let j=0,W=K.length;j<W;j++){let xe=n.get(K[j]);xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&Y(I)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let j=0;j<K.length;j++){let W=K[j];X.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[j]);let xe=s.convert(W.format,W.colorSpace),k=s.convert(W.type),ee=S(W.internalFormat,xe,k,W.normalized,W.colorSpace,I.isXRRenderTarget===!0),re=de(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,re,ee,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,X.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),tt(X.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(te){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),We(i.TEXTURE_CUBE_MAP,E);for(let j=0;j<6;j++)if(E.mipmaps.length>0)for(let W=0;W<E.mipmaps.length;W++)Re(X.__webglFramebuffer[j][W],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,W);else Re(X.__webglFramebuffer[j],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);T(E)?b(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let j=0,W=K.length;j<W;j++){let xe=K[j],k=n.get(xe),ee=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ee=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,k.__webglTexture),We(ee,xe),Re(X.__webglFramebuffer,I,xe,i.COLOR_ATTACHMENT0+j,ee,0),T(xe)&&b(ee)}t.unbindTexture()}else{let j=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(j=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,ie.__webglTexture),We(j,E),E.mipmaps.length>0)for(let W=0;W<E.mipmaps.length;W++)Re(X.__webglFramebuffer[W],I,E,i.COLOR_ATTACHMENT0,j,W);else Re(X.__webglFramebuffer,I,E,i.COLOR_ATTACHMENT0,j,0);T(E)?b(j):E.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&st(I)}function D(I){let E=I.textures;for(let X=0,ie=E.length;X<ie;X++){let K=E[X];if(T(K)&&K.mipmapsAutoUpdate===!0){let te=_(I),fe=n.get(K).__webglTexture;t.bindTexture(te,fe),b(te),t.unbindTexture()}}}let $=[];function Q(I){if(I.samples>0){if(Y(I)===!1){let E=I.textures,X=I.width,ie=I.height,K=i.COLOR_BUFFER_BIT,te=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=n.get(I),j=E.length>1;if(j)for(let xe=0;xe<E.length;xe++)t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let xe=0;xe<E.length;xe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,fe.__webglColorRenderbuffer[xe]);let k=n.get(E[xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,k,0)}i.blitFramebuffer(0,0,X,ie,0,0,X,ie,K,i.NEAREST),l===!0&&($.length=0,$.push(i.COLOR_ATTACHMENT0+xe),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&$.push(te),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let xe=0;xe<E.length;xe++){t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,fe.__webglColorRenderbuffer[xe]);let k=n.get(E[xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,k,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let E=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function de(I){return Math.min(r.maxSamples,I.samples)}function Y(I){let E=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ve(I){let E=o.render.frame;u.get(I)!==E&&(u.set(I,E),I.update())}function se(I,E){let X=I.colorSpace,ie=I.format,K=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||X!==er&&X!==zn&&(pt.getTransfer(X)===Mt?(ie!==cn||K!==bn)&&rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ot("WebGLTextures: Unsupported texture color space:",X)),E}function J(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=ne,this.resetTextureUnits=H,this.getTextureUnits=q,this.setTextureUnits=ue,this.setTexture2D=be,this.setTexture2DArray=Se,this.setTexture3D=Ie,this.setTextureCube=ye,this.rebindTextures=ce,this.setupRenderTarget=he,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=Y,this.dispose=N}function a1(i,e){function t(n,r=zn){let s,o=pt.getTransfer(r);if(n===bn)return i.UNSIGNED_BYTE;if(n===Ba)return i.UNSIGNED_SHORT_4_4_4_4;if(n===za)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Xc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Vc)return i.BYTE;if(n===Hc)return i.SHORT;if(n===qr)return i.UNSIGNED_SHORT;if(n===Oa)return i.INT;if(n===si)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===Ot)return i.HALF_FLOAT;if(n===qc)return i.ALPHA;if(n===Yc)return i.RGB;if(n===cn)return i.RGBA;if(n===wi)return i.DEPTH_COMPONENT;if(n===oi)return i.DEPTH_STENCIL;if(n===Zc)return i.RED;if(n===Ga)return i.RED_INTEGER;if(n===Hi)return i.RG;if(n===ka)return i.RG_INTEGER;if(n===Va)return i.RGBA_INTEGER;if(n===Qs||n===$s||n===eo||n===to)if(o===Mt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Qs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$s)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===eo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===to)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Qs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$s)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===eo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===to)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ha||n===Wa||n===Xa||n===qa)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ha)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ya||n===Za||n===ja||n===Ka||n===Ja||n===no||n===Qa)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ya||n===Za)return o===Mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ja)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ka)return s.COMPRESSED_R11_EAC;if(n===Ja)return s.COMPRESSED_SIGNED_R11_EAC;if(n===no)return s.COMPRESSED_RG11_EAC;if(n===Qa)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===$a||n===el||n===tl||n===nl||n===il||n===rl||n===sl||n===ol||n===al||n===ll||n===cl||n===ul||n===hl||n===fl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===$a)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===el)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===tl)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nl)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===il)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rl)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===sl)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ol)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===al)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ll)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cl)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ul)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hl)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fl)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===dl||n===pl||n===ml)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===dl)return o===Mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ml)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gl||n===xl||n===io||n===vl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===gl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===xl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===io)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ai?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var l1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c1=`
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

}`,yu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new As(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Pt({vertexShader:l1,fragmentShader:c1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new it(new fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bu=class extends ci{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,f=null,h=null,p=null,y=typeof XRWebGLBinding<"u",m=new yu,x={},v=t.getContextAttributes(),T=null,b=null,_=[],S=[],g=new Pe,M=null,R=null,w=new En;w.viewport=new Ct;let A=new En;A.viewport=new Ct;let P=[w,A],O=new Ia,C=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let be=_[z];return be===void 0&&(be=new Fr,_[z]=be),be.getTargetRaySpace()},this.getControllerGrip=function(z){let be=_[z];return be===void 0&&(be=new Fr,_[z]=be),be.getGripSpace()},this.getHand=function(z){let be=_[z];return be===void 0&&(be=new Fr,_[z]=be),be.getHandSpace()};function F(z){let be=S.indexOf(z.inputSource);if(be===-1)return;let Se=_[be];Se!==void 0&&(Se.update(z.inputSource,z.frame,c||o),Se.dispatchEvent({type:z.type,data:z.inputSource}))}function U(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",G);for(let z=0;z<_.length;z++){let be=S[z];be!==null&&(S[z]=null,_[z].disconnect(be))}C=null,N=null,m.reset();for(let z in x)delete x[z];if(e.setRenderTarget(T),h=null,f=null,d=null,r=null,b=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(g.width,g.height,!1),R!==null){let z=R.camera;z.fov=R.fov,z.zoom=R.zoom,z.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){s=z,n.isPresenting===!0&&rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,n.isPresenting===!0&&rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(z){if(r=z,r!==null){if(T=e.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",U),r.addEventListener("inputsourceschange",G),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Ie=null,ye=null;v.depth&&(ye=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=v.stencil?oi:wi,Ie=v.stencil?Ai:si);let De={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(De),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new Ht(f.textureWidth,f.textureHeight,{format:cn,type:bn,depthTexture:new ii(f.textureWidth,f.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Se={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,t,Se),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),b=new Ht(h.framebufferWidth,h.framebufferHeight,{format:cn,type:bn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ne.setContext(r),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(z){for(let be=0;be<z.removed.length;be++){let Se=z.removed[be],Ie=S.indexOf(Se);Ie>=0&&(S[Ie]=null,_[Ie].disconnect(Se))}for(let be=0;be<z.added.length;be++){let Se=z.added[be],Ie=S.indexOf(Se);if(Ie===-1){for(let De=0;De<_.length;De++)if(De>=S.length){S.push(Se),Ie=De;break}else if(S[De]===null){S[De]=Se,Ie=De;break}if(Ie===-1)break}let ye=_[Ie];ye&&ye.connect(Se)}}function B(z,be){be===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(be.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(r===null)return;let be=z.near,Se=z.far;m.texture!==null&&(m.depthNear>0&&(be=m.depthNear),m.depthFar>0&&(Se=m.depthFar)),O.near=A.near=w.near=be,O.far=A.far=w.far=Se,(C!==O.near||N!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),C=O.near,N=O.far),O.layers.mask=z.layers.mask|6,w.layers.mask=O.layers.mask&-5,A.layers.mask=O.layers.mask&-3;let Ie=z.parent,ye=O.cameras;B(O,Ie);for(let De=0;De<ye.length;De++)B(ye[De],Ie);O.projectionMatrix.copy(w.projectionMatrix),O.projectionMatrixInverse.copy(w.projectionMatrixInverse),R===null&&z.isPerspectiveCamera&&(R={camera:z,fov:z.fov,zoom:z.zoom}),H(z,O,Ie)};function H(z,be,Se){Se===null?z.matrix.copy(be.matrixWorld):(z.matrix.copy(Se.matrixWorld),z.matrix.invert(),z.matrix.multiply(be.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(be.projectionMatrix),z.projectionMatrixInverse.copy(be.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=sa*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&h===null))return l},this.setFoveation=function(z){l=z,f!==null&&(f.fixedFoveation=z),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(z){return x[z]};let q=null;function ue(z,be){if(u=be.getViewerPose(c||o),p=be,u!==null){let Se=u.views;h!==null&&(e.setRenderTargetFramebuffer(b,h.framebuffer),e.setRenderTarget(b));let Ie=!1;Se.length!==O.cameras.length&&(O.cameras.length=0,Ie=!0);for(let Le=0;Le<Se.length;Le++){let We=Se[Le],Ke=null;if(h!==null)Ke=h.getViewport(We);else{let me=d.getViewSubImage(f,We);Ke=me.viewport,Le===0&&(e.setRenderTargetTextures(b,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(b))}let oe=P[Le];oe===void 0&&(oe=new En,oe.layers.enable(Le),oe.viewport=new Ct,P[Le]=oe),oe.matrix.fromArray(We.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(We.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(Ke.x,Ke.y,Ke.width,Ke.height),Le===0&&(O.matrix.copy(oe.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Ie===!0&&O.cameras.push(oe)}let ye=r.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let Le=d.getDepthInformation(Se[0]);Le&&Le.isValid&&Le.texture&&m.init(Le,r.renderState)}if(ye&&ye.includes("camera-access")&&y){e.state.unbindTexture(),d=n.getBinding();for(let Le=0;Le<Se.length;Le++){let We=Se[Le].camera;if(We){let Ke=x[We];Ke||(Ke=new As,x[We]=Ke);let oe=d.getCameraImage(We);Ke.sourceTexture=oe}}}}for(let Se=0;Se<_.length;Se++){let Ie=S[Se],ye=_[Se];Ie!==null&&ye!==void 0&&ye.update(Ie,be,c||o)}q&&q(z,be),be.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:be}),p=null}let ne=new Wf;ne.setAnimationLoop(ue),this.setAnimationLoop=function(z){q=z},this.dispose=function(){}}},u1=new ut,ed=new lt;ed.set(-1,0,0,0,1,0,0,0,1);function h1(i,e){function t(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,nu(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function r(m,x,v,T,b){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?s(m,x):x.isMeshLambertMaterial?(s(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(s(m,x),d(m,x)):x.isMeshPhongMaterial?(s(m,x),u(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(s(m,x),f(m,x),x.isMeshPhysicalMaterial&&h(m,x,b)):x.isMeshMatcapMaterial?(s(m,x),p(m,x)):x.isMeshDepthMaterial?s(m,x):x.isMeshDistanceMaterial?(s(m,x),y(m,x)):x.isMeshNormalMaterial?s(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?l(m,x,v,T):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function s(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,t(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===dn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,t(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===dn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,t(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,t(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let v=e.get(x),T=v.envMap,b=v.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(u1.makeRotationFromEuler(b)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(ed),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,v,T){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*v,m.scale.value=T*.5,x.map&&(m.map.value=x.map,t(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function u(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function d(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function f(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function h(m,x,v){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===dn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function y(m,x){let v=e.get(x).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function f1(i,e,t,n){let r={},s={};function o(v,T){let b=T.program;n.uniformBlockBinding(v,b,r[v.id])}function a(v,T){let b=r[v.id];b===void 0&&(p(v),b=l(v),r[v.id]=b,v.addEventListener("dispose",m));let _=T.program;n.updateUBOMapping(v,_);let S=e.render.frame;s[v.id]!==S&&(c(v),s[v.id]=S)}function l(v){let T=i.createBuffer(),b=v.__size,_=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,b,_),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(v){let T=r[v.id],b=v.uniforms,_=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let S=0,g=b.length;S<g;S++){let M=b[S];if(Array.isArray(M))for(let R=0,w=M.length;R<w;R++)u(M[R],S,R,_);else u(M,S,0,_)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,T,b,_){if(f(v,T,b,_)===!0){let S=v.__offset,g=v.value;if(Array.isArray(g)){let M=0;for(let R=0;R<g.length;R++){let w=g[R],A=y(w,!0);d(w,v.__data,M),M+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function d(v,T,b){typeof v=="number"||typeof v=="boolean"?T[b]=v:v.isMatrix3?(T[b]=v.elements[0],T[b+1]=v.elements[1],T[b+2]=v.elements[2],T[b+3]=0,T[b+4]=v.elements[3],T[b+5]=v.elements[4],T[b+6]=v.elements[5],T[b+7]=0,T[b+8]=v.elements[6],T[b+9]=v.elements[7],T[b+10]=v.elements[8],T[b+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-b),b):v.toArray(T,b)}function f(v,T,b,_){let S=v.value,g=T+"_"+b;if(Array.isArray(S)){_[g]===void 0&&(_[g]=[]);let M=_[g],R=!1;for(let w=0;w<S.length;w++)h(S[w],M,w)===!0&&(R=!0);return R}return h(S,_,g)}function h(v,T,b){if(T[b]===void 0)return typeof v=="number"||typeof v=="boolean"?T[b]=v:ArrayBuffer.isView(v)?T[b]=v.slice():T[b]=v.clone(),!0;{let _=T[b];if(typeof v=="number"||typeof v=="boolean"){if(_!==v)return T[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(_.equals(v)===!1)return _.copy(v),!0}}return!1}function p(v){let T=v.uniforms,b=0,_=16;for(let g=0,M=T.length;g<M;g++){let R=Array.isArray(T[g])?T[g]:[T[g]];for(let w=0,A=R.length;w<A;w++){let P=R[w],O=Array.isArray(P.value)?P.value:[P.value],C=Array.isArray(T[g])||Array.isArray(P.value),N=b;for(let U=0,G=O.length;U<G;U++){let B=O[U],H=y(B,C),q=b%_,ue=q%H.boundary,ne=q+ue;b+=ue,ne!==0&&_-ne<H.storage&&(b+=_-ne),U===0&&(N=b),b+=H.storage}let F=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new F((b-N)/Float32Array.BYTES_PER_ELEMENT),P.__offset=N}}let S=b%_;return S>0&&(b+=_-S),v.__size=b,v.__cache={},this}function y(v,T){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):rt("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(v){let T=v.target;T.removeEventListener("dispose",m),i.deleteBuffer(r[T.id]),delete r[T.id],delete s[T.id]}function x(){for(let v in r)i.deleteBuffer(r[v]);r={},s={}}return{bind:o,update:a,dispose:x}}var d1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),di=null;function p1(){return di===null&&(di=new ni(d1,16,16,Hi,Ot),di.name="DFG_LUT",di.minFilter=wt,di.magFilter=wt,di.wrapS=Xn,di.wrapT=Xn,di.generateMipmaps=!1,di.needsUpdate=!0),di}var Ml=class{constructor(e={}){let{canvas:t=hf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:h=bn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let y=h,m=new Set([Va,ka,Ga]),x=new Set([bn,si,qr,Ai,Ba,za]),v=new Uint32Array(4),T=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},_=null,S=null,g=[],M=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,A=!1,P=null,O=null,C=null,N=null;this._outputColorSpace=Ut;let F=0,U=0,G=null,B=-1,H=null,q=new Ct,ue=new Ct,ne=null,z=new He(0),be=0,Se=t.width,Ie=t.height,ye=1,De=null,Ve=null,Le=new Ct(0,0,Se,Ie),We=new Ct(0,0,Se,Ie),Ke=!1,oe=new Bi,me=new ca,we=!1,Ce=!1,Re=new ut,tt=new V,Me=new Ct,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ce=!1;function he(){return G===null?ye:1}let D=n;function $(L,Z){return t.getContext(L,Z)}let Q,de,Y,ve,se,J,I,E,X,ie,K,te,fe,j,W,xe,k,ee,re,pe,Te,_e,qe;try{let L={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",$e,!1),t.addEventListener("webglcontextrestored",ht,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),D===null){let Z="webgl2";if(D=$(Z,L),D===null)throw $(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}at()}catch(L){throw t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",ht,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),ot("WebGLRenderer: "+L.message),L}function at(){Q=new wx(D),Q.init(),Te=new a1(D,Q),de=new px(D,Q,e,Te),Y=new s1(D,Q),de.reversedDepthBuffer&&f&&Y.buffers.depth.setReversed(!0),O=D.createFramebuffer(),C=D.createFramebuffer(),N=D.createFramebuffer(),ve=new Rx(D),se=new Xv,J=new o1(D,Q,Y,se,de,Te,ve),I=new Tx(w),E=new Pm(D),_e=new fx(D,E),X=new Ax(D,E,ve,_e),ie=new Px(D,X,E,_e,ve),ee=new Cx(D,de,J),W=new mx(se),K=new Wv(w,I,Q,de,_e,W),te=new h1(w,se),fe=new Yv,j=new $v(Q),k=new hx(w,I,Y,ie,p,l),xe=new r1(w,ie,de),qe=new f1(D,ve,de,Y),re=new dx(D,Q,ve),pe=new Ex(D,Q,ve),ve.programs=K.programs,w.capabilities=de,w.extensions=Q,w.properties=se,w.renderLists=fe,w.shadowMap=xe,w.state=Y,w.info=ve}y!==bn&&(R=new Dx(y,t.width,t.height,a,r,s));let Ee=new bu(w,D);this.xr=Ee,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let L=Q.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Q.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(L){L!==void 0&&(ye=L,this.setSize(Se,Ie,!1))},this.getSize=function(L){return L.set(Se,Ie)},this.setSize=function(L,Z,ge=!0){if(Ee.isPresenting){rt("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=L,Ie=Z,t.width=Math.floor(L*ye),t.height=Math.floor(Z*ye),ge===!0&&(t.style.width=L+"px",t.style.height=Z+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,L,Z)},this.getDrawingBufferSize=function(L){return L.set(Se*ye,Ie*ye).floor()},this.setDrawingBufferSize=function(L,Z,ge){Se=L,Ie=Z,ye=ge,t.width=Math.floor(L*ge),t.height=Math.floor(Z*ge),this.setViewport(0,0,L,Z)},this.setEffects=function(L){if(y===bn){ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let Z=0;Z<L.length;Z++)if(L[Z].isOutputPass===!0){rt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(q)},this.getViewport=function(L){return L.copy(Le)},this.setViewport=function(L,Z,ge,ae){L.isVector4?Le.set(L.x,L.y,L.z,L.w):Le.set(L,Z,ge,ae),Y.viewport(q.copy(Le).multiplyScalar(he()).round())},this.getScissor=function(L){return L.copy(We)},this.setScissor=function(L,Z,ge,ae){L.isVector4?We.set(L.x,L.y,L.z,L.w):We.set(L,Z,ge,ae),Y.scissor(ue.copy(We).multiplyScalar(he()).round())},this.getScissorTest=function(){return Ke},this.setScissorTest=function(L){Y.setScissorTest(Ke=L)},this.setOpaqueSort=function(L){De=L},this.setTransparentSort=function(L){Ve=L},this.getClearColor=function(L){return L.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(L=!0,Z=!0,ge=!0){let ae=0;if(L){let le=!1;if(G!==null){let Oe=G.texture.format;le=m.has(Oe)}if(le){let Oe=G.texture.type,Ye=x.has(Oe),Fe=k.getClearColor(),ke=k.getClearAlpha(),Qe=Fe.r,ft=Fe.g,xt=Fe.b;Ye?(v[0]=Qe,v[1]=ft,v[2]=xt,v[3]=ke,D.clearBufferuiv(D.COLOR,0,v)):(T[0]=Qe,T[1]=ft,T[2]=xt,T[3]=ke,D.clearBufferiv(D.COLOR,0,T))}else ae|=D.COLOR_BUFFER_BIT}Z&&(ae|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ge&&(ae|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ae!==0&&D.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),P=L},this.dispose=function(){t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",ht,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),k.dispose(),fe.dispose(),j.dispose(),J.dispose(),se.dispose(),I.dispose(),ie.dispose(),X.dispose(),_e.dispose(),qe.dispose(),K.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",Zu),Ee.removeEventListener("sessionend",ju),qi.stop()};function $e(L){L.preventDefault(),$c("WebGLRenderer: Context Lost."),A=!0}function ht(){$c("WebGLRenderer: Context Restored."),A=!1;let L=ve.autoReset,Z=xe.enabled,ge=xe.autoUpdate,ae=xe.needsUpdate,le=xe.type;at(),ve.autoReset=L,xe.enabled=Z,xe.autoUpdate=ge,xe.needsUpdate=ae,xe.type=le}function Ue(L){ot("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function _t(L){let Z=L.target;Z.removeEventListener("dispose",_t),Kt(Z)}function Kt(L){Jn(L),se.remove(L)}function Jn(L){let Z=se.get(L).programs;Z!==void 0&&(Z.forEach(function(ge){K.releaseProgram(ge)}),L.isShaderMaterial&&K.releaseShaderCache(L))}this.renderBufferDirect=function(L,Z,ge,ae,le,Oe){Z===null&&(Z=st);let Ye=le.isMesh&&le.matrixWorld.determinantAffine()<0,Fe=ip(L,Z,ge,ae,le);Y.setMaterial(ae,Ye);let ke=ge.index,Qe=1;if(ae.wireframe===!0){if(ke=X.getWireframeAttribute(ge),ke===void 0)return;Qe=2}let ft=ge.drawRange,xt=ge.attributes.position,Ze=ft.start*Qe,vt=(ft.start+ft.count)*Qe;Oe!==null&&(Ze=Math.max(Ze,Oe.start*Qe),vt=Math.min(vt,(Oe.start+Oe.count)*Qe)),ke!==null?(Ze=Math.max(Ze,0),vt=Math.min(vt,ke.count)):xt!=null&&(Ze=Math.max(Ze,0),vt=Math.min(vt,xt.count));let Jt=vt-Ze;if(Jt<0||Jt===1/0)return;_e.setup(le,ae,Fe,ge,ke);let Nt,Dt=re;if(ke!==null&&(Nt=E.get(ke),Dt=pe,Dt.setIndex(Nt)),le.isMesh)ae.wireframe===!0?(Y.setLineWidth(ae.wireframeLinewidth*he()),Dt.setMode(D.LINES)):Dt.setMode(D.TRIANGLES);else if(le.isLine){let mn=ae.linewidth;mn===void 0&&(mn=1),Y.setLineWidth(mn*he()),le.isLineSegments?Dt.setMode(D.LINES):le.isLineLoop?Dt.setMode(D.LINE_LOOP):Dt.setMode(D.LINE_STRIP)}else le.isPoints?Dt.setMode(D.POINTS):le.isSprite&&Dt.setMode(D.TRIANGLES);if(le.isBatchedMesh)if(Q.get("WEBGL_multi_draw"))Dt.renderMultiDraw(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount);else{let mn=le._multiDrawStarts,je=le._multiDrawCounts,An=le._multiDrawCount,Tt=ke?E.get(ke).bytesPerElement:1,Yi=se.get(ae).currentProgram.getUniforms();for(let gn=0;gn<An;gn++)Yi.setValue(D,"_gl_DrawID",gn),Dt.render(mn[gn]/Tt,je[gn])}else if(le.isInstancedMesh)Dt.renderInstances(Ze,Jt,le.count);else if(ge.isInstancedBufferGeometry){let mn=ge._maxInstanceCount!==void 0?ge._maxInstanceCount:1/0,je=Math.min(ge.instanceCount,mn);Dt.renderInstances(Ze,Jt,je)}else Dt.render(Ze,Jt)};function Yu(L,Z,ge,ae){P!==null&&L.isNodeMaterial&&P.setObject(ae,L),we===!0&&W.setState(L,ge,!1),L.transparent===!0&&L.side===Ft&&L.forceSinglePass===!1?(L.side=dn,L.needsUpdate=!0,os(L,Z,ae),L.side=hi,L.needsUpdate=!0,os(L,Z,ae),L.side=Ft):os(L,Z,ae)}this.compile=function(L,Z,ge=null){ge===null&&(ge=L),P!==null&&P.renderStart(L,Z,ge),S=j.get(ge),S.init(Z),M.push(S),ge.traverseVisible(function(le){le.isLight&&le.layers.test(Z.layers)&&(S.pushLight(le),le.castShadow&&S.pushShadow(le))}),L!==ge&&L.traverseVisible(function(le){le.isLight&&le.layers.test(Z.layers)&&(S.pushLight(le),le.castShadow&&S.pushShadow(le))}),S.setupLights(),P!==null&&P.updateLights(S.state.lightsArray),Ce=this.localClippingEnabled,we=W.init(this.clippingPlanes,Ce),we===!0&&W.setGlobalState(this.clippingPlanes,Z),P!==null&&xe.render(S.state.shadowsArray,ge,Z);let ae=new Set;return L.traverse(function(le){if(!(le.isMesh||le.isPoints||le.isLine||le.isSprite))return;let Oe=le.material;if(Oe)if(Array.isArray(Oe))for(let Ye=0;Ye<Oe.length;Ye++){let Fe=Oe[Ye];Yu(Fe,ge,Z,le),ae.add(Fe)}else Yu(Oe,ge,Z,le),ae.add(Oe)}),S=M.pop(),P!==null&&P.renderEnd(),ae},this.compileAsync=function(L,Z,ge=null){let ae=this.compile(L,Z,ge);return new Promise(le=>{function Oe(){if(ae.forEach(function(Ye){let ke=se.get(Ye).currentProgram;(ke===void 0||ke.isReady())&&ae.delete(Ye)}),ae.size===0){le(L);return}setTimeout(Oe,10)}Q.get("KHR_parallel_shader_compile")!==null?Oe():setTimeout(Oe,10)})};let jl=null;function tp(L){jl&&jl(L)}function Zu(){qi.stop()}function ju(){qi.start()}let qi=new Wf;qi.setAnimationLoop(tp),typeof self<"u"&&qi.setContext(self),this.setAnimationLoop=function(L){jl=L,Ee.setAnimationLoop(L),L===null?qi.stop():qi.start()},Ee.addEventListener("sessionstart",Zu),Ee.addEventListener("sessionend",ju),this.render=function(L,Z){if(Z!==void 0&&Z.isCamera!==!0){ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;P!==null&&P.renderStart(L,Z);let ge=Ee.enabled===!0&&Ee.isPresenting===!0,ae=R!==null&&(G===null||ge)&&R.begin(w,G);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera(Z),Z=Ee.getCamera()),L.isScene===!0&&L.onBeforeRender(w,L,Z,G),S=j.get(L,M.length),S.init(Z),S.state.textureUnits=J.getTextureUnits(),M.push(S),Re.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Z.isArrayCamera?me.setFromArrayCamera(Z):oe.setFromProjectionMatrix(Re,qn,Z.reversedDepth),Ce=this.localClippingEnabled,we=W.init(this.clippingPlanes,Ce),_=fe.get(L,g.length),_.init(),g.push(_),this.info.render.frame++,Ee.enabled===!0&&Ee.isPresenting===!0){let Ye=w.xr.getDepthSensingMesh();Ye!==null&&Kl(Ye,Z,-1/0,w.sortObjects)}Kl(L,Z,0,w.sortObjects),_.finish(),P!==null&&P.updateLights(S.state.lightsArray),w.sortObjects===!0&&_.sort(De,Ve),ce=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,ce&&k.addToRenderList(_,L),this.info.autoReset===!0&&this.info.reset(),we===!0&&W.beginShadows();let le=S.state.shadowsArray;if(xe.render(le,L,Z),we===!0&&W.endShadows(),(ae&&R.hasRenderPass())===!1){let Ye=_.opaque,Fe=_.transmissive;if(S.setupLights(),Z.isArrayCamera){let ke=Z.cameras;if(Fe.length>0)for(let Qe=0,ft=ke.length;Qe<ft;Qe++){let xt=ke[Qe];Ju(Ye,Fe,L,xt)}ce&&k.render(L);for(let Qe=0,ft=ke.length;Qe<ft;Qe++){let xt=ke[Qe];Ku(_,L,xt,xt.viewport)}}else Fe.length>0&&Ju(Ye,Fe,L,Z),ce&&k.render(L),Ku(_,L,Z)}G!==null&&U===0&&(J.updateMultisampleRenderTarget(G),J.updateRenderTargetMipmap(G)),ae&&R.end(w),L.isScene===!0&&L.onAfterRender(w,L,Z),_e.resetDefaultState(),B=-1,H=null,M.pop(),M.length>0?(S=M[M.length-1],J.setTextureUnits(S.state.textureUnits),we===!0&&W.setGlobalState(w.clippingPlanes,S.state.camera)):S=null,g.pop(),g.length>0?_=g[g.length-1]:_=null,P!==null&&P.renderEnd()};function Kl(L,Z,ge,ae){if(L.visible===!1)return;if(L.layers.test(Z.layers)){if(L.isGroup)ge=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(Z);else if(L.isLight)S.pushLight(L),L.castShadow&&S.pushShadow(L);else if(L.isSprite){let Ye=Z.isArrayCamera?me:oe;if(!L.frustumCulled||L.intersectsFrustum(Ye)){ae&&Me.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Re);let Fe=ie.update(L),ke=L.material;ke.visible&&_.push(L,Fe,ke,ge,Me.z,null,Z)}}else if(L.isMesh||L.isLine||L.isPoints){let Ye=Z.isArrayCamera?me:oe;if(!L.frustumCulled||L.intersectsFrustum(Ye)){let Fe=ie.update(L),ke=L.material;if(ae&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Me.copy(L.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),Me.copy(Fe.boundingSphere.center)),Me.applyMatrix4(L.matrixWorld).applyMatrix4(Re)),Array.isArray(ke)){let Qe=Fe.groups;for(let ft=0,xt=Qe.length;ft<xt;ft++){let Ze=Qe[ft],vt=ke[Ze.materialIndex];vt&&vt.visible&&_.push(L,Fe,vt,ge,Me.z,Ze,Z)}}else ke.visible&&_.push(L,Fe,ke,ge,Me.z,null,Z)}}}let Oe=L.children;for(let Ye=0,Fe=Oe.length;Ye<Fe;Ye++)Kl(Oe[Ye],Z,ge,ae)}function Ku(L,Z,ge,ae){let{opaque:le,transmissive:Oe,transparent:Ye}=L;S.setupLightsView(ge),we===!0&&W.setGlobalState(w.clippingPlanes,ge),ae&&Y.viewport(q.copy(ae)),le.length>0&&_o(le,Z,ge),Oe.length>0&&_o(Oe,Z,ge),Ye.length>0&&_o(Ye,Z,ge),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function Ju(L,Z,ge,ae){if((ge.isScene===!0?ge.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[ae.id]===void 0){let Ze=Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[ae.id]=new Ht(1,1,{generateMipmaps:!0,type:Ze?Ot:bn,minFilter:ri,samples:Math.max(4,de.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}let Oe=S.state.transmissionRenderTarget[ae.id],Ye=ae.viewport||q;Oe.setSize(Ye.z*w.transmissionResolutionScale,Ye.w*w.transmissionResolutionScale);let Fe=w.getRenderTarget(),ke=w.getActiveCubeFace(),Qe=w.getActiveMipmapLevel();w.setRenderTarget(Oe),w.getClearColor(z),be=w.getClearAlpha(),be<1&&w.setClearColor(16777215,.5),w.clear(),ce&&k.render(ge);let ft=w.toneMapping;w.toneMapping=fi;let xt=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),S.setupLightsView(ae),we===!0&&W.setGlobalState(w.clippingPlanes,ae),_o(L,ge,ae),J.updateMultisampleRenderTarget(Oe),J.updateRenderTargetMipmap(Oe),Q.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let vt=0,Jt=Z.length;vt<Jt;vt++){let Nt=Z[vt],{object:Dt,geometry:mn,material:je,group:An}=Nt;if(je.side===Ft&&Dt.layers.test(ae.layers)){let Tt=je.side;je.side=dn,je.needsUpdate=!0,Qu(Dt,ge,ae,mn,je,An),je.side=Tt,je.needsUpdate=!0,Ze=!0}}Ze===!0&&(J.updateMultisampleRenderTarget(Oe),J.updateRenderTargetMipmap(Oe))}w.setRenderTarget(Fe,ke,Qe),w.setClearColor(z,be),xt!==void 0&&(ae.viewport=xt),w.toneMapping=ft}function _o(L,Z,ge){let ae=Z.isScene===!0?Z.overrideMaterial:null;for(let le=0,Oe=L.length;le<Oe;le++){let Ye=L[le],{object:Fe,geometry:ke,group:Qe}=Ye,ft=Ye.material;ft.allowOverride===!0&&ae!==null&&(ft=ae),Fe.layers.test(ge.layers)&&Qu(Fe,Z,ge,ke,ft,Qe)}}function Qu(L,Z,ge,ae,le,Oe){P!==null&&le.isNodeMaterial&&P.setObject(L,le),L.onBeforeRender(w,Z,ge,ae,le,Oe),L.modelViewMatrix.multiplyMatrices(ge.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),le.onBeforeRender(w,Z,ge,ae,L,Oe),le.transparent===!0&&le.side===Ft&&le.forceSinglePass===!1?(le.side=dn,le.needsUpdate=!0,w.renderBufferDirect(ge,Z,ae,le,L,Oe),le.side=hi,le.needsUpdate=!0,w.renderBufferDirect(ge,Z,ae,le,L,Oe),le.side=Ft):w.renderBufferDirect(ge,Z,ae,le,L,Oe),L.onAfterRender(w,Z,ge,ae,le,Oe)}function $u(L){let Z=0;for(let ge of L)ge.texture!==null&&Z++;return Z}function os(L,Z,ge){Z.isScene!==!0&&(Z=st);let ae=se.get(L),le=S.state.lights,Oe=S.state.shadowsArray,Ye=le.state.version,Fe=K.getParameters(L,le.state,Oe,Z,ge,S.state.lightProbeGridArray),ke=K.getProgramCacheKey(Fe),Qe=ae.programs;ae.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?Z.environment:null,ae.fog=Z.fog;let ft=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;ae.envMap=I.get(L.envMap||ae.environment,ft),ae.envMapRotation=ae.environment!==null&&L.envMap===null?Z.environmentRotation:L.envMapRotation,Qe===void 0&&(L.addEventListener("dispose",_t),Qe=new Map,ae.programs=Qe,ae.programVariants=new Map);let xt=Qe.get(ke);if(xt!==void 0){if(ae.currentProgram===xt&&ae.lightsStateVersion===Ye)return th(L,Fe),xt}else Fe.uniforms=K.getUniforms(L),P!==null&&L.isNodeMaterial&&P.build(L,ge,Fe),L.onBeforeCompile(Fe,w),xt=K.acquireProgram(Fe,ke),Qe.set(ke,xt),ae.uniforms=Fe.uniforms;let Ze=ae.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Ze.clippingPlanes=W.uniform),th(L,Fe),ae.needsLights=sp(L),ae.lightsStateVersion=Ye,ae.needsLights&&(Ze.ambientLightColor.value=le.state.ambient,Ze.lightProbe.value=le.state.probe,Ze.sunLights.value=le.state.sun,Ze.sunLightShadows.value=le.state.sunShadow,Ze.directionalLights.value=le.state.directional,Ze.directionalLightShadows.value=le.state.directionalShadow,Ze.spotLights.value=le.state.spot,Ze.spotLightShadows.value=le.state.spotShadow,Ze.rectAreaLights.value=le.state.rectArea,Ze.ltc_1.value=le.state.rectAreaLTC1,Ze.ltc_2.value=le.state.rectAreaLTC2,Ze.pointLights.value=le.state.point,Ze.pointLightShadows.value=le.state.pointShadow,Ze.hemisphereLights.value=le.state.hemi,Ze.sunShadowMatrix.value=le.state.sunShadowMatrix,Ze.sunShadowCascade.value=le.state.sunShadowCascade,Ze.directionalShadowMatrix.value=le.state.directionalShadowMatrix,Ze.spotLightMatrix.value=le.state.spotLightMatrix,Ze.spotLightMap.value=le.state.spotLightMap,Ze.pointShadowMatrix.value=le.state.pointShadowMatrix),ae.numLightProbeGrids=$u(S.state.lightProbeGridArray),ae.currentProgram=xt,ae.uniformsList=null,xt}function np(L,Z,ge,ae,le){let Oe=se.get(L),Ye=Oe.currentProgram.id+","+ae+","+le,Fe=Oe.programVariants.get(Ye);return Fe===void 0?(Fe=os(L,Z,ge),Oe.programVariants.set(Ye,Fe)):(Oe.currentProgram=Fe,Oe.uniformsList=null,Oe.outputColorSpace=ae,Oe.toneMapping=le),Fe}function eh(L){if(L.uniformsList===null){let Z=L.currentProgram.getUniforms();L.uniformsList=Zr.seqWithValue(Z.seq,L.uniforms)}return L.uniformsList}function th(L,Z){let ge=se.get(L);ge.outputColorSpace=Z.outputColorSpace,ge.batching=Z.batching,ge.batchingColor=Z.batchingColor,ge.instancing=Z.instancing,ge.instancingColor=Z.instancingColor,ge.instancingMorph=Z.instancingMorph,ge.skinning=Z.skinning,ge.morphTargets=Z.morphTargets,ge.morphNormals=Z.morphNormals,ge.morphColors=Z.morphColors,ge.morphTargetsCount=Z.morphTargetsCount,ge.numClippingPlanes=Z.numClippingPlanes,ge.numIntersection=Z.numClipIntersection,ge.vertexAlphas=Z.vertexAlphas,ge.vertexTangents=Z.vertexTangents,ge.toneMapping=Z.toneMapping}function ip(L,Z,ge,ae,le){Z.isScene!==!0&&(Z=st),J.resetTextureUnits();let Oe=Z.fog,Ye=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial?Z.environment:null,Fe=G===null?w.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:pt.workingColorSpace,ke=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial&&!ae.envMap||ae.isMeshPhongMaterial&&!ae.envMap,Qe=I.get(ae.envMap||Ye,ke),ft=ae.vertexColors===!0&&!!ge.attributes.color&&ge.attributes.color.itemSize===4,xt=!!ge.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),Ze=!!ge.morphAttributes.position,vt=!!ge.morphAttributes.normal,Jt=!!ge.morphAttributes.color,Nt=fi;ae.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Nt=w.toneMapping);let Dt=ge.morphAttributes.position||ge.morphAttributes.normal||ge.morphAttributes.color,mn=Dt!==void 0?Dt.length:0,je=se.get(ae),An=S.state.lights;if(we===!0&&(Ce===!0||L!==H)){let Gt=L===H&&ae.id===B;W.setState(ae,L,Gt)}let Tt=!1,Yi=!1;ae.version===je.__version?je.needsLights&&je.lightsStateVersion!==An.state.version||le.isBatchedMesh&&je.batching===!1||!le.isBatchedMesh&&je.batching===!0||le.isBatchedMesh&&je.batchingColor===!0&&le._colorsTexture===null||le.isBatchedMesh&&je.batchingColor===!1&&le._colorsTexture!==null||le.isInstancedMesh&&je.instancing===!1||!le.isInstancedMesh&&je.instancing===!0||le.isSkinnedMesh&&je.skinning===!1||!le.isSkinnedMesh&&je.skinning===!0||le.isInstancedMesh&&je.instancingColor===!0&&le.instanceColor===null||le.isInstancedMesh&&je.instancingColor===!1&&le.instanceColor!==null||le.isInstancedMesh&&je.instancingMorph===!0&&le.morphTexture===null||le.isInstancedMesh&&je.instancingMorph===!1&&le.morphTexture!==null||je.envMap!==Qe||ae.fog===!0&&je.fog!==Oe||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==W.numPlanes||je.numIntersection!==W.numIntersection)||je.vertexAlphas!==ft||je.vertexTangents!==xt||je.morphTargets!==Ze||je.morphNormals!==vt||je.morphColors!==Jt||je.morphTargetsCount!==mn||je.numLightProbeGrids!==$u(S.state.lightProbeGridArray)?Tt=!0:(je.outputColorSpace!==Fe||je.toneMapping!==Nt)&&(Yi=!0):(Tt=!0,je.__version=ae.version);let gn=je.currentProgram;(Tt===!0||Yi===!0)&&(gn=Yi===!0?np(ae,Z,le,Fe,Nt):os(ae,Z,le),P&&ae.isNodeMaterial&&P.onUpdateProgram(ae,gn,je));let Mo=!1,Ci=!1,Zi=!1,yt=gn.getUniforms(),hn=je.uniforms;if(Y.useProgram(gn.program)&&(Mo=!0,Ci=!0,Zi=!0),ae.id!==B&&(B=ae.id,Ci=!0),Mo||H!==L){Y.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),yt.setValue(D,"projectionMatrix",L.projectionMatrix),yt.setValue(D,"viewMatrix",L.matrixWorldInverse);let on=yt.map.cameraPosition;on!==void 0&&on.setValue(D,tt.setFromMatrixPosition(L.matrixWorld)),de.logarithmicDepthBuffer&&yt.setValue(D,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&yt.setValue(D,"isOrthographic",L.isOrthographicCamera===!0),H!==L&&(H=L,Ci=!0,Zi=!0)}if(je.needsLights&&(An.state.sunShadowMap.length>0&&yt.setValue(D,"sunShadowMap",An.state.sunShadowMap,J),An.state.directionalShadowMap.length>0&&yt.setValue(D,"directionalShadowMap",An.state.directionalShadowMap,J),An.state.spotShadowMap.length>0&&yt.setValue(D,"spotShadowMap",An.state.spotShadowMap,J),An.state.pointShadowMap.length>0&&yt.setValue(D,"pointShadowMap",An.state.pointShadowMap,J)),le.isSkinnedMesh){yt.setOptional(D,le,"bindMatrix"),yt.setOptional(D,le,"bindMatrixInverse");let Gt=le.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),yt.setValue(D,"boneTexture",Gt.boneTexture,J))}le.isBatchedMesh&&(yt.setOptional(D,le,"batchingTexture"),yt.setValue(D,"batchingTexture",le._matricesTexture,J),yt.setOptional(D,le,"batchingIdTexture"),yt.setValue(D,"batchingIdTexture",le._indirectTexture,J),yt.setOptional(D,le,"batchingColorTexture"),le._colorsTexture!==null&&yt.setValue(D,"batchingColorTexture",le._colorsTexture,J));let Qn=ge.morphAttributes;if((Qn.position!==void 0||Qn.normal!==void 0||Qn.color!==void 0)&&ee.update(le,ge,gn),(Ci||je.receiveShadow!==le.receiveShadow)&&(je.receiveShadow=le.receiveShadow,yt.setValue(D,"receiveShadow",le.receiveShadow)),(ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial)&&ae.envMap===null&&Z.environment!==null&&(hn.envMapIntensity.value=Z.environmentIntensity),hn.dfgLUT!==void 0&&(hn.dfgLUT.value=p1()),Ci){if(yt.setValue(D,"toneMappingExposure",w.toneMappingExposure),je.needsLights&&rp(hn,Zi),Oe&&ae.fog===!0&&te.refreshFogUniforms(hn,Oe),te.refreshMaterialUniforms(hn,ae,ye,Ie,S.state.transmissionRenderTarget[L.id]),je.needsLights&&je.numLightProbeGrids>0){let Gt=b,on=0;for(let xi of S.state.lightProbeGridArray)xi.texture!==null&&(Gt.textures[on]=xi.texture,Gt.min[on]=xi.boundingBox.min,Gt.max[on]=xi.boundingBox.max,Gt.resolution[on]=xi.resolution,on++);for(let xi in Gt)Gt[xi].length=on;hn.probesSH.value=Gt.textures,hn.probesMin.value=Gt.min,hn.probesMax.value=Gt.max,hn.probesResolution.value=Gt.resolution}Zr.upload(D,eh(je),hn,J)}if(ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(Zr.upload(D,eh(je),hn,J),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&yt.setValue(D,"center",le.center),yt.setValue(D,"modelViewMatrix",le.modelViewMatrix),yt.setValue(D,"normalMatrix",le.normalMatrix),yt.setValue(D,"modelMatrix",le.matrixWorld),ae.uniformsGroups!==void 0){let Gt=ae.uniformsGroups;for(let on=0,xi=Gt.length;on<xi;on++){let ih=Gt[on];qe.update(ih,gn),qe.bind(ih,gn)}}return gn}function rp(L,Z){L.ambientLightColor.needsUpdate=Z,L.lightProbe.needsUpdate=Z,L.sunLights.needsUpdate=Z,L.sunLightShadows.needsUpdate=Z,L.directionalLights.needsUpdate=Z,L.directionalLightShadows.needsUpdate=Z,L.pointLights.needsUpdate=Z,L.pointLightShadows.needsUpdate=Z,L.spotLights.needsUpdate=Z,L.spotLightShadows.needsUpdate=Z,L.rectAreaLights.needsUpdate=Z,L.hemisphereLights.needsUpdate=Z}function sp(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(L,Z,ge){let ae=se.get(L);ae.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,ae.__autoAllocateDepthBuffer===!1&&(ae.__useRenderToTexture=!1),se.get(L.texture).__webglTexture=Z,se.get(L.depthTexture).__webglTexture=ae.__autoAllocateDepthBuffer?void 0:ge,ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,Z){let ge=se.get(L);ge.__webglFramebuffer=Z,ge.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(L,Z=0,ge=0){G=L,F=Z,U=ge;let ae=null,le=!1,Oe=!1;if(L){let Fe=se.get(L);if(Fe.__useDefaultFramebuffer!==void 0){Y.bindFramebuffer(D.FRAMEBUFFER,Fe.__webglFramebuffer),q.copy(L.viewport),ue.copy(L.scissor),ne=L.scissorTest,Y.viewport(q),Y.scissor(ue),Y.setScissorTest(ne),B=-1;return}else if(Fe.__webglFramebuffer===void 0)J.setupRenderTarget(L);else if(Fe.__hasExternalTextures)J.rebindTextures(L,se.get(L.texture).__webglTexture,se.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let ft=L.depthTexture;if(Fe.__boundDepthTexture!==ft){if(ft!==null&&se.has(ft)&&(L.width!==ft.image.width||L.height!==ft.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");J.setupDepthRenderbuffer(L)}}let ke=L.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Oe=!0);let Qe=se.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Qe[Z])?ae=Qe[Z][ge]:ae=Qe[Z],le=!0):L.samples>0&&J.useMultisampledRTT(L)===!1?ae=se.get(L).__webglMultisampledFramebuffer:Array.isArray(Qe)?ae=Qe[ge]:ae=Qe,q.copy(L.viewport),ue.copy(L.scissor),ne=L.scissorTest}else q.copy(Le).multiplyScalar(ye).floor(),ue.copy(We).multiplyScalar(ye).floor(),ne=Ke;if(ge!==0&&(ae=O),Y.bindFramebuffer(D.FRAMEBUFFER,ae)&&Y.drawBuffers(L,ae),Y.viewport(q),Y.scissor(ue),Y.setScissorTest(ne),le){let Fe=se.get(L.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Fe.__webglTexture,ge)}else if(Oe){let Fe=Z;for(let ke=0;ke<L.textures.length;ke++){let Qe=se.get(L.textures[ke]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+ke,Qe.__webglTexture,ge,Fe)}}else if(L!==null&&ge!==0){let Fe=se.get(L.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Fe.__webglTexture,ge)}B=-1};function nh(L){let Z=se.get(L);return(Z.__readFormat!==L.format||Z.__readType!==L.type)&&(Z.__readFormat=L.format,Z.__readType=L.type,Z.__formatReadable=de.textureFormatReadable(L.format),Z.__typeReadable=de.textureTypeReadable(L.type)),Z}this.readRenderTargetPixels=function(L,Z,ge,ae,le,Oe,Ye,Fe=0){if(!(L&&L.isWebGLRenderTarget)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=se.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ye!==void 0&&(ke=ke[Ye],Array.isArray(ke)&&(ke=ke[0])),ke){Y.bindFramebuffer(D.FRAMEBUFFER,ke);try{let Qe=L.textures[Fe],ft=Qe.format,xt=Qe.type;L.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Fe);let Ze=nh(Qe);if(Ze.__formatReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ze.__typeReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=L.width-ae&&ge>=0&&ge<=L.height-le&&D.readPixels(Z,ge,ae,le,Te.convert(ft),Te.convert(xt),Oe)}finally{let Qe=G!==null?se.get(G).__webglFramebuffer:null;Y.bindFramebuffer(D.FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(L,Z,ge,ae,le,Oe,Ye,Fe=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=se.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ye!==void 0&&(ke=ke[Ye],Array.isArray(ke)&&(ke=ke[0])),ke)if(Z>=0&&Z<=L.width-ae&&ge>=0&&ge<=L.height-le){Y.bindFramebuffer(D.FRAMEBUFFER,ke);let Qe=L.textures[Fe],ft=Qe.format,xt=Qe.type;L.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Fe);let Ze=nh(Qe);if(Ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let vt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,vt),D.bufferData(D.PIXEL_PACK_BUFFER,Oe.byteLength,D.STREAM_READ),D.readPixels(Z,ge,ae,le,Te.convert(ft),Te.convert(xt),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);let Jt=G!==null?se.get(G).__webglFramebuffer:null;Y.bindFramebuffer(D.FRAMEBUFFER,Jt);let Nt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await df(D,Nt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,vt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Oe),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(vt),D.deleteSync(Nt),Oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,Z=null,ge=0){let ae=Math.pow(2,-ge),le=Math.floor(L.image.width*ae),Oe=Math.floor(L.image.height*ae),Ye=Z!==null?Z.x:0,Fe=Z!==null?Z.y:0;J.setTexture2D(L,0),D.copyTexSubImage2D(D.TEXTURE_2D,ge,0,0,Ye,Fe,le,Oe),Y.unbindTexture()},this.copyTextureToTexture=function(L,Z,ge=null,ae=null,le=0,Oe=0){let Ye,Fe,ke,Qe,ft,xt,Ze,vt,Jt,Nt=L.isCompressedTexture?L.mipmaps[Oe]:L.image;if(ge!==null)Ye=ge.max.x-ge.min.x,Fe=ge.max.y-ge.min.y,ke=ge.isBox3?ge.max.z-ge.min.z:1,Qe=ge.min.x,ft=ge.min.y,xt=ge.isBox3?ge.min.z:0;else{let yt=Math.pow(2,-le);Ye=Math.floor(Nt.width*yt),Fe=Math.floor(Nt.height*yt),L.isDataArrayTexture?ke=Nt.depth:L.isData3DTexture?ke=Math.floor(Nt.depth*yt):ke=1,Qe=0,ft=0,xt=0}ae!==null?(Ze=ae.x,vt=ae.y,Jt=ae.z):(Ze=0,vt=0,Jt=0);let Dt=Te.convert(Z.format),mn=Te.convert(Z.type),je;Z.isData3DTexture?(J.setTexture3D(Z,0),je=D.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(J.setTexture2DArray(Z,0),je=D.TEXTURE_2D_ARRAY):(J.setTexture2D(Z,0),je=D.TEXTURE_2D),Y.activeTexture(D.TEXTURE0),Y.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,Z.flipY),Y.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),Y.pixelStorei(D.UNPACK_ALIGNMENT,Z.unpackAlignment);let An=Y.getParameter(D.UNPACK_ROW_LENGTH),Tt=Y.getParameter(D.UNPACK_IMAGE_HEIGHT),Yi=Y.getParameter(D.UNPACK_SKIP_PIXELS),gn=Y.getParameter(D.UNPACK_SKIP_ROWS),Mo=Y.getParameter(D.UNPACK_SKIP_IMAGES);Y.pixelStorei(D.UNPACK_ROW_LENGTH,Nt.width),Y.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Nt.height),Y.pixelStorei(D.UNPACK_SKIP_PIXELS,Qe),Y.pixelStorei(D.UNPACK_SKIP_ROWS,ft),Y.pixelStorei(D.UNPACK_SKIP_IMAGES,xt);let Ci=L.isDataArrayTexture||L.isData3DTexture,Zi=Z.isDataArrayTexture||Z.isData3DTexture;if(L.isDepthTexture){let yt=se.get(L),hn=se.get(Z),Qn=se.get(yt.__renderTarget),Gt=se.get(hn.__renderTarget);Y.bindFramebuffer(D.READ_FRAMEBUFFER,Qn.__webglFramebuffer),Y.bindFramebuffer(D.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let on=0;on<ke;on++)Ci&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,se.get(L).__webglTexture,le,xt+on),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,se.get(Z).__webglTexture,Oe,Jt+on)),D.blitFramebuffer(Qe,ft,Qe+Ye,ft+Fe,Ze,vt,Ze+Ye,vt+Fe,D.DEPTH_BUFFER_BIT,D.NEAREST);Y.bindFramebuffer(D.READ_FRAMEBUFFER,null),Y.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(le!==0||L.isRenderTargetTexture||se.has(L)){let yt=se.get(L),hn=se.get(Z);Y.bindFramebuffer(D.READ_FRAMEBUFFER,C),Y.bindFramebuffer(D.DRAW_FRAMEBUFFER,N);for(let Qn=0;Qn<ke;Qn++)Ci?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,yt.__webglTexture,le,xt+Qn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,yt.__webglTexture,le),Zi?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,hn.__webglTexture,Oe,Jt+Qn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,hn.__webglTexture,Oe),le!==0?D.blitFramebuffer(Qe,ft,Qe+Ye,ft+Fe,Ze,vt,Ze+Ye,vt+Fe,D.COLOR_BUFFER_BIT,D.NEAREST):Zi?D.copyTexSubImage3D(je,Oe,Ze,vt,Jt+Qn,Qe,ft,Ye,Fe):D.copyTexSubImage2D(je,Oe,Ze,vt,Qe,ft,Ye,Fe);Y.bindFramebuffer(D.READ_FRAMEBUFFER,null),Y.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Zi?L.isDataTexture||L.isData3DTexture?D.texSubImage3D(je,Oe,Ze,vt,Jt,Ye,Fe,ke,Dt,mn,Nt.data):Z.isCompressedArrayTexture?D.compressedTexSubImage3D(je,Oe,Ze,vt,Jt,Ye,Fe,ke,Dt,Nt.data):D.texSubImage3D(je,Oe,Ze,vt,Jt,Ye,Fe,ke,Dt,mn,Nt):L.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Oe,Ze,vt,Ye,Fe,Dt,mn,Nt.data):L.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Oe,Ze,vt,Nt.width,Nt.height,Dt,Nt.data):D.texSubImage2D(D.TEXTURE_2D,Oe,Ze,vt,Ye,Fe,Dt,mn,Nt);Y.pixelStorei(D.UNPACK_ROW_LENGTH,An),Y.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Tt),Y.pixelStorei(D.UNPACK_SKIP_PIXELS,Yi),Y.pixelStorei(D.UNPACK_SKIP_ROWS,gn),Y.pixelStorei(D.UNPACK_SKIP_IMAGES,Mo),Oe===0&&Z.generateMipmaps===!0&&Z.mipmapsAutoUpdate===!0&&D.generateMipmap(je),Y.unbindTexture()},this.initRenderTarget=function(L){se.get(L).__webglFramebuffer===void 0&&J.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?J.setTextureCube(L,0):L.isData3DTexture?J.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?J.setTexture2DArray(L,0):J.setTexture2D(L,0),Y.unbindTexture()},this.resetState=function(){F=0,U=0,G=null,Y.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}};var Kr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Rn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},m1=new rr(-1,1,1,-1,0,1),_u=class extends ct{constructor(){super(),this.setAttribute("position",new Ne([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ne([0,2,0,0,2,0],2))}},g1=new _u,mi=class{constructor(e){this._mesh=new it(g1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,m1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Jr=class extends Rn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Pt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=un.clone(e.uniforms),this.material=new Pt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new mi(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var lo=class extends Rn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}},wl=class extends Rn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Al=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Pe);this._width=n.width,this._height=n.height,t=new Ht(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ot}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Jr(Kr),this.copyPass.material.blending=ln,this.timer=new ks}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let r=0,s=this.passes.length;r<s;r++){let o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}lo!==void 0&&(o instanceof lo?n=!0:o instanceof wl&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Pe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var El=class extends Rn{constructor(e,t,n=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new He}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}};var co={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Pe},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new ut},cameraProjectionMatrixInverse:{value:new ut},cameraWorldMatrix:{value:new ut},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new V(-1,-1,-1)},sceneBoxMax:{value:new V(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				#if PERSPECTIVE_CAMERA == 1
					vec3 viewDir = normalize(-viewPos.xyz);
				#else
					vec3 viewDir = vec3(0., 0., 1.);
				#endif
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},uo={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Rl={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function td(i=5){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=x1(e),n=t.length,r=new Uint8Array(n*4);for(let o=0;o<n;++o){let a=t[o],l=2*Math.PI*a/n,c=new V(Math.cos(l),Math.sin(l),0).normalize();r[o*4]=(c.x*.5+.5)*255,r[o*4+1]=(c.y*.5+.5)*255,r[o*4+2]=127,r[o*4+3]=255}let s=new ni(r,e,e);return s.wrapS=Vt,s.wrapT=Vt,s.needsUpdate=!0,s}function x1(i){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0),r=Math.floor(e/2),s=e-1;for(let o=1;o<=t;){if(r===-1&&s===e?(s=e-2,r=0):(s===e&&(s=0),r<0&&(r=e-1)),n[r*e+s]!==0){s-=2,r++;continue}else n[r*e+s]=o++;s++,r--}return n}var ho={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:Mu(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Pe},cameraProjectionMatrixInverse:{value:new ut},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function Mu(i,e,t){let n=v1(i,e,t),r="vec3[SAMPLES](";for(let s=0;s<i;s++){let o=n[s];r+=`vec3(${o.x}, ${o.y}, ${o.z})${s<i-1?",":")"}`}return r}function v1(i,e,t){let n=[];for(let r=0;r<i;r++){let s=2*Math.PI*e*r/i,o=Math.pow(r/(i-1),t);n.push(new V(Math.cos(s),Math.sin(s),o))}return n}var Cl=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,r,s,o=.5*(Math.sqrt(3)-1),a=(e+t)*o,l=Math.floor(e+a),c=Math.floor(t+a),u=(3-Math.sqrt(3))/6,d=(l+c)*u,f=l-d,h=c-d,p=e-f,y=t-h,m,x;p>y?(m=1,x=0):(m=0,x=1);let v=p-m+u,T=y-x+u,b=p-1+2*u,_=y-1+2*u,S=l&255,g=c&255,M=this.perm[S+this.perm[g]]%12,R=this.perm[S+m+this.perm[g+x]]%12,w=this.perm[S+1+this.perm[g+1]]%12,A=.5-p*p-y*y;A<0?n=0:(A*=A,n=A*A*this._dot(this.grad3[M],p,y));let P=.5-v*v-T*T;P<0?r=0:(P*=P,r=P*P*this._dot(this.grad3[R],v,T));let O=.5-b*b-_*_;return O<0?s=0:(O*=O,s=O*O*this._dot(this.grad3[w],b,_)),70*(n+r+s)}noise3d(e,t,n){let r,s,o,a,c=(e+t+n)*.3333333333333333,u=Math.floor(e+c),d=Math.floor(t+c),f=Math.floor(n+c),h=1/6,p=(u+d+f)*h,y=u-p,m=d-p,x=f-p,v=e-y,T=t-m,b=n-x,_,S,g,M,R,w;v>=T?T>=b?(_=1,S=0,g=0,M=1,R=1,w=0):v>=b?(_=1,S=0,g=0,M=1,R=0,w=1):(_=0,S=0,g=1,M=1,R=0,w=1):T<b?(_=0,S=0,g=1,M=0,R=1,w=1):v<b?(_=0,S=1,g=0,M=0,R=1,w=1):(_=0,S=1,g=0,M=1,R=1,w=0);let A=v-_+h,P=T-S+h,O=b-g+h,C=v-M+2*h,N=T-R+2*h,F=b-w+2*h,U=v-1+3*h,G=T-1+3*h,B=b-1+3*h,H=u&255,q=d&255,ue=f&255,ne=this.perm[H+this.perm[q+this.perm[ue]]]%12,z=this.perm[H+_+this.perm[q+S+this.perm[ue+g]]]%12,be=this.perm[H+M+this.perm[q+R+this.perm[ue+w]]]%12,Se=this.perm[H+1+this.perm[q+1+this.perm[ue+1]]]%12,Ie=.6-v*v-T*T-b*b;Ie<0?r=0:(Ie*=Ie,r=Ie*Ie*this._dot3(this.grad3[ne],v,T,b));let ye=.6-A*A-P*P-O*O;ye<0?s=0:(ye*=ye,s=ye*ye*this._dot3(this.grad3[z],A,P,O));let De=.6-C*C-N*N-F*F;De<0?o=0:(De*=De,o=De*De*this._dot3(this.grad3[be],C,N,F));let Ve=.6-U*U-G*G-B*B;return Ve<0?a=0:(Ve*=Ve,a=Ve*Ve*this._dot3(this.grad3[Se],U,G,B)),32*(r+s+o+a)}noise4d(e,t,n,r){let s=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,u,d,f,h,p,y=(e+t+n+r)*l,m=Math.floor(e+y),x=Math.floor(t+y),v=Math.floor(n+y),T=Math.floor(r+y),b=(m+x+v+T)*c,_=m-b,S=x-b,g=v-b,M=T-b,R=e-_,w=t-S,A=n-g,P=r-M,O=R>w?32:0,C=R>A?16:0,N=w>A?8:0,F=R>P?4:0,U=w>P?2:0,G=A>P?1:0,B=O+C+N+F+U+G,H=o[B][0]>=3?1:0,q=o[B][1]>=3?1:0,ue=o[B][2]>=3?1:0,ne=o[B][3]>=3?1:0,z=o[B][0]>=2?1:0,be=o[B][1]>=2?1:0,Se=o[B][2]>=2?1:0,Ie=o[B][3]>=2?1:0,ye=o[B][0]>=1?1:0,De=o[B][1]>=1?1:0,Ve=o[B][2]>=1?1:0,Le=o[B][3]>=1?1:0,We=R-H+c,Ke=w-q+c,oe=A-ue+c,me=P-ne+c,we=R-z+2*c,Ce=w-be+2*c,Re=A-Se+2*c,tt=P-Ie+2*c,Me=R-ye+3*c,st=w-De+3*c,ce=A-Ve+3*c,he=P-Le+3*c,D=R-1+4*c,$=w-1+4*c,Q=A-1+4*c,de=P-1+4*c,Y=m&255,ve=x&255,se=v&255,J=T&255,I=a[Y+a[ve+a[se+a[J]]]]%32,E=a[Y+H+a[ve+q+a[se+ue+a[J+ne]]]]%32,X=a[Y+z+a[ve+be+a[se+Se+a[J+Ie]]]]%32,ie=a[Y+ye+a[ve+De+a[se+Ve+a[J+Le]]]]%32,K=a[Y+1+a[ve+1+a[se+1+a[J+1]]]]%32,te=.6-R*R-w*w-A*A-P*P;te<0?u=0:(te*=te,u=te*te*this._dot4(s[I],R,w,A,P));let fe=.6-We*We-Ke*Ke-oe*oe-me*me;fe<0?d=0:(fe*=fe,d=fe*fe*this._dot4(s[E],We,Ke,oe,me));let j=.6-we*we-Ce*Ce-Re*Re-tt*tt;j<0?f=0:(j*=j,f=j*j*this._dot4(s[X],we,Ce,Re,tt));let W=.6-Me*Me-st*st-ce*ce-he*he;W<0?h=0:(W*=W,h=W*W*this._dot4(s[ie],Me,st,ce,he));let xe=.6-D*D-$*$-Q*Q-de*de;return xe<0?p=0:(xe*=xe,p=xe*xe*this._dot4(s[K],D,$,Q,de)),27*(u+d+f+h+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,r){return e[0]*t+e[1]*n+e[2]*r}_dot4(e,t,n,r,s){return e[0]*t+e[1]*n+e[2]*r+e[3]*s}};var fo=class i extends Rn{constructor(e,t,n=512,r=512,s,o,a){super(),this.width=n,this.height=r,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=td(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Ht(this.width,this.height,{type:Ot,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Pt({defines:Object.assign({},co.defines),uniforms:un.clone(co.uniforms),vertexShader:co.vertexShader,fragmentShader:co.fragmentShader,blending:ln,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Fs,this.normalMaterial.blending=ln,this.pdMaterial=new Pt({defines:Object.assign({},ho.defines),uniforms:un.clone(ho.uniforms),vertexShader:ho.vertexShader,fragmentShader:ho.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Pt({defines:Object.assign({},uo.defines),uniforms:un.clone(uo.uniforms),vertexShader:uo.vertexShader,fragmentShader:uo.fragmentShader,blending:ln}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Pt({uniforms:un.clone(Kr.uniforms),vertexShader:Kr.vertexShader,fragmentShader:Kr.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Ws,blendDst:sr,blendEquation:Zn,blendSrcAlpha:Hs,blendDstAlpha:sr,blendEquationAlpha:Zn}),this.blendMaterial=new Pt({uniforms:un.clone(Rl.uniforms),vertexShader:Rl.vertexShader,fragmentShader:Rl.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:La,blendSrc:Ws,blendDst:sr,blendEquation:Zn,blendSrcAlpha:Hs,blendDstAlpha:sr,blendEquationAlpha:Zn}),this._fsQuad=new mi(null),this._originalClearColor=new He,this.setGBuffer(s?s.depthTexture:void 0,s?s.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let r=new ii;r.format=oi,r.type=Ai,this.normalRenderTarget=new Ht(this.width,this.height,{minFilter:zt,magFilter:zt,type:Ot,depthTexture:r})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Mu(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=ln,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=ln,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=ln,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=ln,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=ln,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,r,s){e.getClearColor(this._originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r!=null&&(e.setClearColor(r),e.setClearAlpha(s||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_renderOverride(e,t,n,r,s){e.getClearColor(this._originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r=t.clearColor||r,s=t.clearAlpha||s,r!=null&&(e.setClearColor(r),e.setClearAlpha(s||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new Cl,n=e*e*4,r=new Uint8Array(n);for(let o=0;o<e;o++)for(let a=0;a<e;a++){let l=o,c=a;r[(o*e+a)*4]=(t.noise(l,c)*.5+.5)*255,r[(o*e+a)*4+1]=(t.noise(l+e,c)*.5+.5)*255,r[(o*e+a)*4+2]=(t.noise(l,c+e)*.5+.5)*255,r[(o*e+a)*4+3]=(t.noise(l+e,c+e)*.5+.5)*255}let s=new ni(r,e,e,cn,bn);return s.wrapS=Vt,s.wrapT=Vt,s.needsUpdate=!0,s}};fo.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var po={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Pl=class extends Rn{constructor(){super(),this.isOutputPass=!0,this.uniforms=un.clone(po.uniforms),this.material=new Gr({name:po.name,uniforms:this.uniforms,vertexShader:po.vertexShader,fragmentShader:po.fragmentShader}),this._fsQuad=new mi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},pt.getTransfer(this._outputColorSpace)===Mt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Xs?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===qs?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ys?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Zs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===or?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ks?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===js&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var mo={name:"SMAAEdgesShader",defines:{SMAA_THRESHOLD:"0.1"},uniforms:{tDiffuse:{value:null},resolution:{value:new Pe(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		void SMAAEdgeDetectionVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0,  1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4(  1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 2 ] = texcoord.xyxy + resolution.xyxy * vec4( -2.0, 0.0, 0.0,  2.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAAEdgeDetectionVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		vec4 SMAAColorEdgeDetectionPS( vec2 texcoord, vec4 offset[3], sampler2D colorTex ) {
			vec2 threshold = vec2( SMAA_THRESHOLD, SMAA_THRESHOLD );

			// Calculate color deltas:
			vec4 delta;
			vec3 C = texture2D( colorTex, texcoord ).rgb;

			vec3 Cleft = texture2D( colorTex, offset[0].xy ).rgb;
			vec3 t = abs( C - Cleft );
			delta.x = max( max( t.r, t.g ), t.b );

			vec3 Ctop = texture2D( colorTex, offset[0].zw ).rgb;
			t = abs( C - Ctop );
			delta.y = max( max( t.r, t.g ), t.b );

			// We do the usual threshold:
			vec2 edges = step( threshold, delta.xy );

			// Then discard if there is no edge:
			if ( dot( edges, vec2( 1.0, 1.0 ) ) == 0.0 )
				discard;

			// Calculate right and bottom deltas:
			vec3 Cright = texture2D( colorTex, offset[1].xy ).rgb;
			t = abs( C - Cright );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Cbottom  = texture2D( colorTex, offset[1].zw ).rgb;
			t = abs( C - Cbottom );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the maximum delta in the direct neighborhood:
			float maxDelta = max( max( max( delta.x, delta.y ), delta.z ), delta.w );

			// Calculate left-left and top-top deltas:
			vec3 Cleftleft  = texture2D( colorTex, offset[2].xy ).rgb;
			t = abs( C - Cleftleft );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Ctoptop = texture2D( colorTex, offset[2].zw ).rgb;
			t = abs( C - Ctoptop );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the final maximum delta:
			maxDelta = max( max( maxDelta, delta.z ), delta.w );

			// Local contrast adaptation in action:
			edges.xy *= step( 0.5 * maxDelta, delta.xy );

			return vec4( edges, 0.0, 0.0 );
		}

		void main() {

			gl_FragColor = SMAAColorEdgeDetectionPS( vUv, vOffset, tDiffuse );

		}`},go={name:"SMAAWeightsShader",defines:{SMAA_MAX_SEARCH_STEPS:"8",SMAA_AREATEX_MAX_DISTANCE:"16",SMAA_AREATEX_PIXEL_SIZE:"( 1.0 / vec2( 160.0, 560.0 ) )",SMAA_AREATEX_SUBTEX_SIZE:"( 1.0 / 7.0 )"},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new Pe(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];
		varying vec2 vPixcoord;

		void SMAABlendingWeightCalculationVS( vec2 texcoord ) {
			vPixcoord = texcoord / resolution;

			// We will use these offsets for the searches later on (see @PSEUDO_GATHER4):
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.25, 0.125, 1.25, 0.125 ); // WebGL port note: Changed sign in Y and W components
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.125, 0.25, -0.125, -1.25 ); // WebGL port note: Changed sign in Y and W components

			// And these for the searches, they indicate the ends of the loops:
			vOffset[ 2 ] = vec4( vOffset[ 0 ].xz, vOffset[ 1 ].yw ) + vec4( -2.0, 2.0, -2.0, 2.0 ) * resolution.xxyy * float( SMAA_MAX_SEARCH_STEPS );

		}

		void main() {

			vUv = uv;

			SMAABlendingWeightCalculationVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#define SMAASampleLevelZeroOffset( tex, coord, offset ) texture2D( tex, coord + float( offset ) * resolution, 0.0 )

		uniform sampler2D tDiffuse;
		uniform sampler2D tArea;
		uniform sampler2D tSearch;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[3];
		varying vec2 vPixcoord;

		#if __VERSION__ == 100
		vec2 round( vec2 x ) {
			return sign( x ) * floor( abs( x ) + 0.5 );
		}
		#endif

		float SMAASearchLength( sampler2D searchTex, vec2 e, float bias, float scale ) {
			// Not required if searchTex accesses are set to point:
			// float2 SEARCH_TEX_PIXEL_SIZE = 1.0 / float2(66.0, 33.0);
			// e = float2(bias, 0.0) + 0.5 * SEARCH_TEX_PIXEL_SIZE +
			//     e * float2(scale, 1.0) * float2(64.0, 32.0) * SEARCH_TEX_PIXEL_SIZE;
			e.r = bias + e.r * scale;
			return 255.0 * texture2D( searchTex, e, 0.0 ).r;
		}

		float SMAASearchXLeft( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			/**
				* @PSEUDO_GATHER4
				* This texcoord has been offset by (-0.25, -0.125) in the vertex shader to
				* sample between edge, thus fetching four edges in a row.
				* Sampling with different offsets in each direction allows to disambiguate
				* which edges are active from the four fetched ones.
				*/
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x > end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			// We correct the previous (-0.25, -0.125) offset we applied:
			texcoord.x += 0.25 * resolution.x;

			// The searches are bias by 1, so adjust the coords accordingly:
			texcoord.x += resolution.x;

			// Disambiguate the length added by the last step:
			texcoord.x += 2.0 * resolution.x; // Undo last step
			texcoord.x -= resolution.x * SMAASearchLength(searchTex, e, 0.0, 0.5);

			return texcoord.x;
		}

		float SMAASearchXRight( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x < end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			texcoord.x -= 0.25 * resolution.x;
			texcoord.x -= resolution.x;
			texcoord.x -= 2.0 * resolution.x;
			texcoord.x += resolution.x * SMAASearchLength( searchTex, e, 0.5, 0.5 );

			return texcoord.x;
		}

		float SMAASearchYUp( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y > end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y -= 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y; // WebGL port note: Changed sign
			texcoord.y -= 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y * SMAASearchLength( searchTex, e.gr, 0.0, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		float SMAASearchYDown( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y < end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y += 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y; // WebGL port note: Changed sign
			texcoord.y += 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y * SMAASearchLength( searchTex, e.gr, 0.5, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		vec2 SMAAArea( sampler2D areaTex, vec2 dist, float e1, float e2, float offset ) {
			// Rounding prevents precision errors of bilinear filtering:
			vec2 texcoord = float( SMAA_AREATEX_MAX_DISTANCE ) * round( 4.0 * vec2( e1, e2 ) ) + dist;

			// We do a scale and bias for mapping to texel space:
			texcoord = SMAA_AREATEX_PIXEL_SIZE * texcoord + ( 0.5 * SMAA_AREATEX_PIXEL_SIZE );

			// Move to proper place, according to the subpixel offset:
			texcoord.y += SMAA_AREATEX_SUBTEX_SIZE * offset;

			return texture2D( areaTex, texcoord, 0.0 ).rg;
		}

		vec4 SMAABlendingWeightCalculationPS( vec2 texcoord, vec2 pixcoord, vec4 offset[ 3 ], sampler2D edgesTex, sampler2D areaTex, sampler2D searchTex, ivec4 subsampleIndices ) {
			vec4 weights = vec4( 0.0, 0.0, 0.0, 0.0 );

			vec2 e = texture2D( edgesTex, texcoord ).rg;

			if ( e.g > 0.0 ) { // Edge at north
				vec2 d;

				// Find the distance to the left:
				vec2 coords;
				coords.x = SMAASearchXLeft( edgesTex, searchTex, offset[ 0 ].xy, offset[ 2 ].x );
				coords.y = offset[ 1 ].y; // offset[1].y = texcoord.y - 0.25 * resolution.y (@CROSSING_OFFSET)
				d.x = coords.x;

				// Now fetch the left crossing edges, two at a time using bilinear
				// filtering. Sampling at -0.25 (see @CROSSING_OFFSET) enables to
				// discern what value each edge has:
				float e1 = texture2D( edgesTex, coords, 0.0 ).r;

				// Find the distance to the right:
				coords.x = SMAASearchXRight( edgesTex, searchTex, offset[ 0 ].zw, offset[ 2 ].y );
				d.y = coords.x;

				// We want the distances to be in pixel units (doing this here allow to
				// better interleave arithmetic and memory accesses):
				d = d / resolution.x - pixcoord.x;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the right crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 1, 0 ) ).r;

				// Ok, we know how this pattern looks like, now it is time for getting
				// the actual area:
				weights.rg = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.y ) );
			}

			if ( e.r > 0.0 ) { // Edge at west
				vec2 d;

				// Find the distance to the top:
				vec2 coords;

				coords.y = SMAASearchYUp( edgesTex, searchTex, offset[ 1 ].xy, offset[ 2 ].z );
				coords.x = offset[ 0 ].x; // offset[1].x = texcoord.x - 0.25 * resolution.x;
				d.x = coords.y;

				// Fetch the top crossing edges:
				float e1 = texture2D( edgesTex, coords, 0.0 ).g;

				// Find the distance to the bottom:
				coords.y = SMAASearchYDown( edgesTex, searchTex, offset[ 1 ].zw, offset[ 2 ].w );
				d.y = coords.y;

				// We want the distances to be in pixel units:
				d = d / resolution.y - pixcoord.y;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the bottom crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 0, 1 ) ).g;

				// Get the area for this direction:
				weights.ba = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.x ) );
			}

			return weights;
		}

		void main() {

			gl_FragColor = SMAABlendingWeightCalculationPS( vUv, vPixcoord, vOffset, tDiffuse, tArea, tSearch, ivec4( 0.0 ) );

		}`},Il={name:"SMAABlendShader",uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new Pe(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		void SMAANeighborhoodBlendingVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0, 1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( 1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAANeighborhoodBlendingVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform sampler2D tColor;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		vec4 SMAANeighborhoodBlendingPS( vec2 texcoord, vec4 offset[ 2 ], sampler2D colorTex, sampler2D blendTex ) {
			// Fetch the blending weights for current pixel:
			vec4 a;
			a.xz = texture2D( blendTex, texcoord ).xz;
			a.y = texture2D( blendTex, offset[ 1 ].zw ).g;
			a.w = texture2D( blendTex, offset[ 1 ].xy ).a;

			// Is there any blending weight with a value greater than 0.0?
			if ( dot(a, vec4( 1.0, 1.0, 1.0, 1.0 )) < 1e-5 ) {
				return texture2D( colorTex, texcoord, 0.0 );
			} else {
				// Up to 4 lines can be crossing a pixel (one through each edge). We
				// favor blending by choosing the line with the maximum weight for each
				// direction:
				vec2 offset;
				offset.x = a.a > a.b ? a.a : -a.b; // left vs. right
				offset.y = a.g > a.r ? -a.g : a.r; // top vs. bottom // WebGL port note: Changed signs

				// Then we go in the direction that has the maximum weight:
				if ( abs( offset.x ) > abs( offset.y )) { // horizontal vs. vertical
					offset.y = 0.0;
				} else {
					offset.x = 0.0;
				}

				// Fetch the opposite color and lerp by hand:
				vec4 C = texture2D( colorTex, texcoord, 0.0 );
				texcoord += sign( offset ) * resolution;
				vec4 Cop = texture2D( colorTex, texcoord, 0.0 );
				float s = abs( offset.x ) > abs( offset.y ) ? abs( offset.x ) : abs( offset.y );

				// WebGL port note: Added gamma correction
				C.xyz = pow(C.xyz, vec3(2.2));
				Cop.xyz = pow(Cop.xyz, vec3(2.2));
				vec4 mixed = mix(C, Cop, s);
				mixed.xyz = pow(mixed.xyz, vec3(1.0 / 2.2));

				return mixed;
			}
		}

		void main() {

			gl_FragColor = SMAANeighborhoodBlendingPS( vUv, vOffset, tColor, tDiffuse );

		}`};var Dl=class extends Rn{constructor(){super(),this._edgesRT=new Ht(1,1,{depthBuffer:!1,type:Ot}),this._edgesRT.texture.name="SMAAPass.edges",this._weightsRT=new Ht(1,1,{depthBuffer:!1,type:Ot}),this._weightsRT.texture.name="SMAAPass.weights";let e=this,t=new Image;t.src=this._getAreaTexture(),t.onload=function(){e._areaTexture.needsUpdate=!0},this._areaTexture=new jt,this._areaTexture.name="SMAAPass.area",this._areaTexture.image=t,this._areaTexture.minFilter=wt,this._areaTexture.generateMipmaps=!1,this._areaTexture.flipY=!1;let n=new Image;n.src=this._getSearchTexture(),n.onload=function(){e._searchTexture.needsUpdate=!0},this._searchTexture=new jt,this._searchTexture.name="SMAAPass.search",this._searchTexture.image=n,this._searchTexture.magFilter=zt,this._searchTexture.minFilter=zt,this._searchTexture.generateMipmaps=!1,this._searchTexture.flipY=!1,this._uniformsEdges=un.clone(mo.uniforms),this._materialEdges=new Pt({defines:Object.assign({},mo.defines),uniforms:this._uniformsEdges,vertexShader:mo.vertexShader,fragmentShader:mo.fragmentShader}),this._uniformsWeights=un.clone(go.uniforms),this._uniformsWeights.tDiffuse.value=this._edgesRT.texture,this._uniformsWeights.tArea.value=this._areaTexture,this._uniformsWeights.tSearch.value=this._searchTexture,this._materialWeights=new Pt({defines:Object.assign({},go.defines),uniforms:this._uniformsWeights,vertexShader:go.vertexShader,fragmentShader:go.fragmentShader}),this._uniformsBlend=un.clone(Il.uniforms),this._uniformsBlend.tDiffuse.value=this._weightsRT.texture,this._materialBlend=new Pt({uniforms:this._uniformsBlend,vertexShader:Il.vertexShader,fragmentShader:Il.fragmentShader}),this._fsQuad=new mi(null)}render(e,t,n){this._uniformsEdges.tDiffuse.value=n.texture,this._fsQuad.material=this._materialEdges,e.setRenderTarget(this._edgesRT),this.clear&&e.clear(),this._fsQuad.render(e),this._fsQuad.material=this._materialWeights,e.setRenderTarget(this._weightsRT),this.clear&&e.clear(),this._fsQuad.render(e),this._uniformsBlend.tColor.value=n.texture,this._fsQuad.material=this._materialBlend,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(),this._fsQuad.render(e))}setSize(e,t){this._edgesRT.setSize(e,t),this._weightsRT.setSize(e,t),this._materialEdges.uniforms.resolution.value.set(1/e,1/t),this._materialWeights.uniforms.resolution.value.set(1/e,1/t),this._materialBlend.uniforms.resolution.value.set(1/e,1/t)}dispose(){this._edgesRT.dispose(),this._weightsRT.dispose(),this._areaTexture.dispose(),this._searchTexture.dispose(),this._materialEdges.dispose(),this._materialWeights.dispose(),this._materialBlend.dispose(),this._fsQuad.dispose()}_getAreaTexture(){return"data:image/png;base64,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"}_getSearchTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII="}};var xo=class i extends it{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,r=t.color!==void 0?new He(t.color):new He(8355711),s=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,u=new Nn,d=new V,f=new V,h=new V,p=new ut,y=new V(0,0,-1),m=new Ct,x=new V,v=new V,T=new Ct,b=new ut,_=new Ht(s,o,{samples:c,type:Ot}),S=new Pt({name:l.name!==void 0?l.name:"unspecified",uniforms:un.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});S.uniforms.tDiffuse.value=_.texture,S.uniforms.color.value=r,S.uniforms.textureMatrix.value=b,this.material=S,this.onBeforeRender=function(g,M,R){let w=this.getReflectionCamera(R);if(f.setFromMatrixPosition(n.matrixWorld),h.setFromMatrixPosition(R.matrixWorld),p.extractRotation(n.matrixWorld),d.set(0,0,1),d.applyMatrix4(p),x.subVectors(f,h),x.dot(d)>0===!0&&this.forceUpdate===!1)return;x.reflect(d).negate(),x.add(f),p.extractRotation(R.matrixWorld),y.set(0,0,-1),y.applyMatrix4(p),y.add(h),v.subVectors(f,y),v.reflect(d).negate(),v.add(f),w.position.copy(x),w.up.set(0,1,0),w.up.applyMatrix4(p),w.up.reflect(d),w.lookAt(v),w.far=R.far,w.updateMatrixWorld(),w.projectionMatrix.copy(R.projectionMatrix),w.projectionMatrix.elements[8]*=-1,w.projectionMatrix.elements[12]*=-1,b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(w.projectionMatrix),b.multiply(w.matrixWorldInverse),b.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(d,f),u.applyMatrix4(w.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let P=w.projectionMatrix;w.isOrthographicCamera?(T.x=(Math.sign(m.x)+P.elements[8])/P.elements[0],T.y=(Math.sign(m.y)+P.elements[9])/P.elements[5],T.z=-R.far,T.w=1):(T.x=(Math.sign(m.x)+P.elements[8])/P.elements[0],T.y=(Math.sign(m.y)+P.elements[9])/P.elements[5],T.z=-1,T.w=(1+P.elements[10])/P.elements[14]),m.multiplyScalar(2/m.dot(T)),P.elements[2]=m.x,P.elements[6]=m.y,w.isOrthographicCamera?(P.elements[10]=m.z-a,P.elements[14]=m.w-1):(P.elements[10]=m.z+1-a,P.elements[14]=m.w),n.visible=!1;let O=g.getRenderTarget(),C=g.xr.enabled,N=g.shadowMap.autoUpdate;g.xr.enabled=!1,g.shadowMap.autoUpdate=!1,g.setRenderTarget(_),g.state.buffers.depth.setMask(!0),g.autoClear===!1&&g.clear(),g.render(M,w),g.xr.enabled=C,g.shadowMap.autoUpdate=N,g.setRenderTarget(O);let F=R.viewport;F!==void 0&&g.state.viewport(F),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return _},this.dispose=function(){_.dispose(),n.material.dispose()},this.getReflectionCamera=function(g){let M=this._reflectionCameras.get(g);return M===void 0&&(M=g.clone(),this._reflectionCameras.set(g,M)),M}}};xo.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function Wi(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new ct;l.morphTargetsRelative=a;let c=0;for(let u=0;u<i.length;++u){let d=i[u],f=0,h=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(d.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.morphAttributes[p]),h++}if(h!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,d=[];for(let f=0;f<i.length;++f){let h=i[f].index;for(let p=0;p<h.count;++p)d.push(h.getX(p)+u);u+=i[f].attributes.position.count}l.setIndex(d)}for(let u in s){let d=nd(s[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in o){let d=o[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<d;++f){let h=[];for(let y=0;y<o[u].length;++y)h.push(o[u][y][f]);let p=nd(h);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function nd(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new $t(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let d=l/t;for(let f=0,h=u.count;f<h;f++)for(let p=0;p<t;p++){let y=u.getComponent(f,p);a.setComponent(f+d,p,y)}}else o.set(u.array,l);l+=u.count*t}return r!==void 0&&(a.gpuType=r),a}var y1="summer";function cd(i){y1=i}var Xi=new Map,b1=["asphalt_02","ballast","ballast_light","concrete_floor","concrete_floor_worn_001","concrete_moss","corrugated_iron","forest_floor","rusty_metal_04"],_1=["asphalt_02_nor","concrete_floor_nor","corrugated_iron_nor"];async function ud(i,e=!1){for(let t of b1)Xi.has(t)||Xi.set(t,await i(t));if(e)for(let t of _1)Xi.has(t)||Xi.set(t,await i(t))}function M1(i){let e=Xi.get(i);if(!e)throw Error("surface not loaded: "+i);return e}var id=new Map;function Je(i,e={}){let t=JSON.stringify([new He(i).getHex(),e]),n=id.get(t);return n||(n=new qt({color:i,roughness:e.rough??.8,metalness:e.metal??0,map:e.map?M1(e.map):null,side:e.side??hi}),e.map&&Xi.has(e.map+"_nor")&&(n.normalMap=Xi.get(e.map+"_nor")),e.emissive!==void 0&&(n.emissive=new He(e.emissive),n.emissiveIntensity=e.glow??1),e.opacity!==void 0&&e.opacity<1&&(n.transparent=!0,n.opacity=e.opacity,n.depthWrite=!1),e.lamp&&(n.userData.lamp=!0),e.indoor&&(n.userData.indoor=!0),e.organic&&(n.userData.organic=!0),e.finish&&(n.userData.finish=e.finish),id.set(t,n)),n}var Ll='"Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans CJK JP","Noto Sans JP","Yu Gothic",sans-serif';function Bt(i,e,t,n={}){let r=document.createElement("canvas");r.width=i,r.height=e,t(r.getContext("2d"),i,e);let s=new Un(r);s.colorSpace=Ut,n.repeat&&(s.wrapS=s.wrapT=Vt);let o=new qt({map:s,roughness:n.rough??.7});return n.glow&&(o.emissive=new He(16777215),o.emissiveMap=s,o.emissiveIntensity=n.glow),n.lamp&&(o.userData.lamp=!0),n.indoor&&(o.userData.indoor=!0),n.clean&&(o.userData.clean=!0),n.metal&&(o.metalness=n.metal),o}function Wt(i,e,t,n){let r=St(n.seed??97);for(let s=0;s<(n.stains??0)*18;s++){let o=r()*e,a=r()*t,l=6+r()*e*.18,c=4+r()*t*.12,u=i.createRadialGradient(o,a,0,o,a,Math.max(l,c)),d=.04+r()*.08;u.addColorStop(0,`rgba(40,34,28,${d})`),u.addColorStop(1,"rgba(40,34,28,0)"),i.fillStyle=u,i.beginPath(),i.ellipse(o,a,l,c,r()*3,0,7),i.fill()}for(let s=0;s<(n.streaks??0)*30;s++){let o=r()*e,a=t*(.2+r()*.8),l=1+r()*3,c=i.createLinearGradient(0,0,0,a);c.addColorStop(0,`rgba(30,28,24,${.1+r()*.14})`),c.addColorStop(1,"rgba(30,28,24,0)"),i.fillStyle=c,i.fillRect(o,0,l,a)}i.lineCap="round";for(let s=0;s<(n.cracks??0)*8;s++){let o=r()*e,a=r()*t,l=r()*6.28;i.strokeStyle=`rgba(25,22,20,${.25+r()*.25})`,i.lineWidth=.6+r()*.8,i.beginPath(),i.moveTo(o,a);for(let c=0;c<6+r()*14;c++)l+=(r()-.5)*1.2,o+=Math.cos(l)*(3+r()*6),a+=Math.sin(l)*(3+r()*6),i.lineTo(o,a);i.stroke()}for(let s=0;s<(n.gum??0)*60;s++){let o=r()*e,a=r()*t,l=1+r()*2.2;i.fillStyle=r()<.7?`rgba(40,38,36,${.35+r()*.3})`:`rgba(210,205,195,${.3+r()*.3})`,i.beginPath(),i.ellipse(o,a,l,l*(.7+r()*.3),r()*3,0,7),i.fill()}for(let s=0;s<(n.rust??0)*24;s++){let o=r()*e,a=r()*t,l=1+r()*4;if(i.fillStyle=`rgba(${120+r()*40|0},${60+r()*20|0},${30+r()*15|0},${.25+r()*.35})`,i.beginPath(),i.ellipse(o,a,l,l*.7,r()*3,0,7),i.fill(),r()<.5){let c=i.createLinearGradient(0,a,0,a+12+r()*30);c.addColorStop(0,"rgba(120,60,30,.25)"),c.addColorStop(1,"rgba(120,60,30,0)"),i.fillStyle=c,i.fillRect(o-1,a,2,40)}}if(n.moss){let s=i.createLinearGradient(0,t*.7,0,t);s.addColorStop(0,"rgba(60,80,40,0)"),s.addColorStop(1,`rgba(60,80,40,${.25*n.moss})`),i.fillStyle=s,i.fillRect(0,t*.7,e,t*.3);for(let o=0;o<40*n.moss;o++)i.fillStyle=`rgba(${50+r()*30|0},${80+r()*30|0},${35+r()*15|0},${.2+r()*.3})`,i.beginPath(),i.ellipse(r()*e,t*(.8+r()*.2),2+r()*6,1+r()*3,0,0,7),i.fill()}}function Ul(i="#77736d"){return Su("wa"+i,()=>Bt(512,512,(e,t,n)=>{let r=Xi.get("asphalt_02")?.image;r?e.drawImage(r,0,0,t,n):(e.fillStyle="#555",e.fillRect(0,0,t,n)),e.globalCompositeOperation="multiply",e.fillStyle=i,e.fillRect(0,0,t,n),e.globalCompositeOperation="source-over";let s=St(5);for(let o=0;o<5;o++)e.fillStyle=`rgba(${s()<.5?"25,25,25":"120,112,100"},${.07+s()*.08})`,e.fillRect(s()*t*.8,s()*n*.8,30+s()*140,20+s()*90);Wt(e,t,n,{stains:1.6,cracks:2.2,gum:1,moss:.3,seed:31});for(let o=0;o<7;o++){let a=s()*t,l=s()*n,c=20+s()*60,u=e.createRadialGradient(a,l,0,a,l,c);u.addColorStop(0,`rgba(15,14,12,${.25+s()*.25})`),u.addColorStop(1,"rgba(15,14,12,0)"),e.fillStyle=u,e.fillRect(a-c,l-c,2*c,2*c)}{let o=e.createLinearGradient(t*.3,0,t*.7,0);o.addColorStop(0,"rgba(230,225,215,0)"),o.addColorStop(.5,"rgba(230,225,215,.12)"),o.addColorStop(1,"rgba(230,225,215,0)"),e.fillStyle=o,e.fillRect(0,0,t,n)}},{repeat:!0,rough:.85}),!0)}function hd(i="#6d7678"){return Su("ps"+i,()=>Bt(128,128,(e,t,n)=>{e.fillStyle=i,e.fillRect(0,0,t,n),fd(e,t,n,600,.06,13),Wt(e,t,n,{stains:.8,rust:1.4,streaks:.6,seed:17})},{repeat:!0,rough:.72,metal:.25}))}var rd=new Map;function Su(i,e,t=!1){let n=rd.get(i);return n||(n=e(),t&&(n.userData.cleared=!0),rd.set(i,n)),n}function fd(i,e,t,n,r,s){let o=St(s);for(let a=0;a<n;a++)i.fillStyle=o()<.5?`rgba(0,0,0,${r*o()})`:`rgba(255,255,255,${r*o()})`,i.fillRect(o()*e,o()*t,1+o()*2,1+o()*2)}function Tu(i,e=8,t={}){return Su("sd"+i+e+t.roof,()=>Bt(128,128,(n,r,s)=>{n.fillStyle=i,n.fillRect(0,0,r,s);let o=r/e;for(let l=0;l<r;l+=o){let c=t.roof?n.createLinearGradient(0,l,0,l+o):n.createLinearGradient(l,0,l+o,0);c.addColorStop(0,"rgba(255,255,255,.12)"),c.addColorStop(.5,"rgba(0,0,0,.14)"),c.addColorStop(1,"rgba(255,255,255,.12)"),n.fillStyle=c,t.roof?n.fillRect(0,l,r,o):n.fillRect(l,0,o,s)}let a=St(i.length*7+e);for(let l=0;l<10;l++)n.fillStyle=`rgba(${t.roof?110:90},${t.roof?60:70},40,${.03+a()*.05})`,n.fillRect(a()*r,a()*s,2+a()*6,10+a()*40);fd(n,r,s,600,.05,9),n.fillStyle=`rgba(255,250,240,${.05+a()*.05})`,n.fillRect(0,0,r,s);{let l=Math.floor(a()*4)*r/4;n.fillStyle=`rgba(${a()<.5?"40,30,25":"150,140,125"},${.12+a()*.1})`,n.fillRect(l,a()*s*.5,r/4,s*.5)}Wt(n,r,s,{rust:1.2,streaks:.6,stains:.7,seed:i.length*5+e})},{repeat:!0,rough:.74,metal:.2}))}var sd=new Map;function en(i="#bdbab3",e=!0){let t=i+e,n=sd.get(t);if(!n){let r=St(7);n=Bt(256,256,(s,o,a)=>{s.fillStyle=i,s.fillRect(0,0,o,a);for(let l=0;l<5e3;l++){let c=r();s.fillStyle=c<.5?`rgba(0,0,0,${.03+r()*.05})`:`rgba(255,255,255,${.03+r()*.05})`,s.fillRect(r()*o,r()*a,1+r()*2,1+r()*2)}for(let l=0;l<8;l++)s.fillStyle=`rgba(80,70,60,${.03+r()*.04})`,s.beginPath(),s.ellipse(r()*o,r()*a,20+r()*50,10+r()*30,r()*3,0,7),s.fill();e&&(s.fillStyle="rgba(0,0,0,.18)",s.fillRect(0,0,o,2),s.fillRect(0,0,2,a)),Wt(s,o,a,{stains:2,cracks:1.2,streaks:1.3,moss:1.2,seed:i.length*13+(e?1:0)});for(let l=0;l<60;l++)s.fillStyle=r()<.5?`rgba(225,220,210,${.25+r()*.3})`:`rgba(40,36,32,${.25+r()*.3})`,s.fillRect(r()*o,r()*a,1+r()*4,1+r()*3)},{repeat:!0,rough:.85}),sd.set(t,n)}return n}function Fl(i,e){let t=i.attributes.position,n=i.attributes.normal,r=new Float32Array(t.count*2);for(let s=0;s<t.count;s++){let o=Math.abs(n.getX(s)),a=Math.abs(n.getY(s)),l=Math.abs(n.getZ(s)),c,u;a>=o&&a>=l?(c=t.getX(s),u=t.getZ(s)):o>=l?(c=t.getZ(s),u=t.getY(s)):(c=t.getX(s),u=t.getY(s)),r[s*2]=c/e,r[s*2+1]=u/e}return i.setAttribute("uv",new $t(r,2)),i}var iS=new V(0,1,0);function St(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}var Ol=[],wu=[],dd=!0;function Au(i){dd=i}var Nl=null;var od=i=>Nl?Nl.ax-i:i,ad=i=>Nl?Nl.az-i:i;function Bl(i,e,t,n,r){i=od(i),t=od(t),e=ad(e),n=ad(n),dd&&Ol.push({x0:Math.min(i,t),z0:Math.min(e,n),x1:Math.max(i,t),z1:Math.max(e,n),y0:r,y1:r,axis:-1})}function Qr(i,e,t){if(!t.length)return;let n=Wi(t.map(r=>(r.userData.keepUV||(r.deleteAttribute("uv"),r.setAttribute("uv",new Ne(new Float32Array(r.attributes.position.count*2),2))),r.index?r.toNonIndexed():r)),!1);n&&i.add(new it(n,e))}var ur=(i,e,t,n,r=1,s=1,o=1,a=0,l=0,c=0)=>{let u=new ut().compose(new V(e,t,n),new Zt().setFromEuler(new Ln(c,a,l)),new V(r,s,o)),d=i.clone().applyMatrix4(u);return d.userData={...i.userData},d},ld=new Map;function Eu(i,e="leaf"){let t=i+e,n=ld.get(t);if(!n){let r=St(e==="needle"?5:9);n=Bt(128,128,(s,o,a)=>{s.clearRect(0,0,o,a);let l={r:(i>>16&255)/255,g:(i>>8&255)/255,b:(i&255)/255},c=u=>`rgb(${Math.min(255,l.r*255*u)|0},${Math.min(255,l.g*255*u)|0},${Math.min(255,l.b*255*u)|0})`;if(e==="needle")for(let u=0;u<9;u++){let d=16+r()*96,f=16+r()*96;for(let h=0;h<40;h++){let p=r()*6.283,y=8+r()*16;s.strokeStyle=c(.6+r()*.7),s.lineWidth=1.2+r()*.8,s.beginPath(),s.moveTo(d,f),s.lineTo(d+Math.cos(p)*y,f+Math.sin(p)*y),s.stroke()}}else for(let u=0;u<70;u++){let d=12+r()*104,f=12+r()*104,h=r()*6.283,p=5+r()*7;s.fillStyle=c(.55+r()*.8),s.beginPath(),s.ellipse(d,f,p,p*.5,h,0,7),s.fill()}},{rough:.9}),n.alphaTest=.5,n.side=Ft,n.userData.organic=!0,n.map.generateMipmaps=!1,n.map.minFilter=wt,ld.set(t,n)}return n}function pd(i,e,t,n,r,s,o,a){let l=new fn(1,1);l.userData.keepUV=!0;let c=Math.round(8+s*a*o*7),u=n+o*.45;for(let d=0;d<c;d++){let f=e()*6.283,h=Math.acos(1-e()*1.6),p=.5+.5*Math.sqrt(e()),y=Math.sin(h)*Math.cos(f)*p,m=Math.cos(h)*p,x=Math.sin(h)*Math.sin(f)*p,v=(.35+e()*.35)*Math.min(s,a,1.6),T=m<.3?0:m<.7?1:2,b=t+y*s*.5,_=n+m*o,S=r+x*a*.5;for(let g of[0,1.5708]){let M=ur(l,b,_,S,v,v,v,e()*6.283+g,(e()-.5)*1.2,(e()-.5)*1.2),R=new V(b-t,(_-u)*1.5,S-r).normalize(),w=M.attributes.normal;for(let A=0;A<w.count;A++)w.setXYZ(A,R.x,R.y,R.z);i[Math.min(3,T+(e()<.25?1:0))].push(M)}}}function Cu(i){let e=new DataView(i),t=e.getUint32(4,!0),n=e.getFloat32(8,!0),r=e.getFloat32(12,!0);return{n:t,spacing:n,half:r,h:new Float32Array(i,16,t*t)}}function md(i,e,t){let n=(e+i.half)/i.spacing,r=(t+i.half)/i.spacing;if(n<0||r<0||n>i.n-1.001||r>i.n-1.001)return NaN;let s=Math.floor(n),o=Math.floor(r),a=n-s,l=r-o,c=i.n,u=i.h[o*c+s],d=i.h[o*c+s+1],f=i.h[(o+1)*c+s],h=i.h[(o+1)*c+s+1];return(u*(1-a)+d*a)*(1-l)+(f*(1-a)+h*a)*l}var Gl=class{constructor(e,t){this.near=e;this.far=t;Pi(this,"base",0);Pi(this,"override",null);Pi(this,"hole",null)}raw(e,t){let n=md(this.near,e,t);return n!==n&&(n=md(this.far,e,t)),n!==n&&(n=5),n}flatten(e){let t=this.near,n=t.n,r=2,s=new Uint8Array(n*n);for(let o=0;o<n;o++)for(let a=0;a<n;a++)s[o*n+a]=e(-t.half+a*t.spacing,-t.half+o*t.spacing)?1:0;for(let o=0;o<2;o++){let a=t.h.slice();for(let l=r;l<n-r;l++)for(let c=r;c<n-r;c++){if(s[l*n+c])continue;let u=0,d=0;for(let f=-r;f<=r;f++)for(let h=-r;h<=r;h++){let p=(l+f)*n+c+h;if(s[p])continue;let y=3-Math.max(Math.abs(h),Math.abs(f));u+=a[p]*y,d+=y}d&&(t.h[l*n+c]=u/d)}}}height(e,t){let n=this.raw(e,t);return this.override?this.override(e,t,n):n}};function gd(i,e,t,n,r){let s=Math.round(2*e/t)+1,o=new Float32Array(s*s*3),a=new Float32Array(s*s*2);for(let u=0;u<s;u++)for(let d=0;d<s;d++){let f=-e+d*t,h=-e+u*t,p=u*s+d,y=i.height(f,h);n>0&&Math.abs(f)<n&&Math.abs(h)<n&&(y-=r),o[p*3]=f,o[p*3+1]=y,o[p*3+2]=h,a[p*2]=d/(s-1),a[p*2+1]=1-u/(s-1)}let l=[];for(let u=0;u<s-1;u++)for(let d=0;d<s-1;d++){let f=u*s+d,h=f+1,p=f+s,y=p+1;if(i.hole){let m=-e+(d+.5)*t,x=-e+(u+.5)*t,v=t*.5;if(i.hole(m-v,x-v)||i.hole(m+v,x-v)||i.hole(m-v,x+v)||i.hole(m+v,x+v)||i.hole(m,x))continue}l.push(f,p,h,h,p,y)}let c=new ct;return c.setAttribute("position",new $t(o,3)),c.setAttribute("uv",new $t(a,2)),c.setIndex(l),c.computeVertexNormals(),c}function jn(i,e){let t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)}function zl(i,e){let t=Math.floor(i),n=Math.floor(e),r=i-t,s=e-n;r=r*r*(3-2*r),s=s*s*(3-2*s);let o=jn(t,n),a=jn(t+1,n),l=jn(t,n+1),c=jn(t+1,n+1);return o+(a-o)*r+(l-o)*s+(o-a-l+c)*r*s}var S1=i=>(i/=255,i<=.04045?i/12.92:Math.pow((i+.055)/1.055,2.4)),Ru=i=>(i=Math.max(0,Math.min(1,i)),255*(i<=.0031308?i*12.92:1.055*Math.pow(i,1/2.4)-.055));function Pu(i,e,t){let n=i.width,r=i.height,s=document.createElement("canvas");s.width=n,s.height=r;let o=s.getContext("2d");o.drawImage(i,0,0);let a=o.getImageData(0,0,n,r),l=a.data,c=new Float32Array(256);for(let u=0;u<256;u++)c[u]=S1(u);for(let u=0;u<r;u++)for(let d=0;d<n;d++){let f=(u*n+d)*4,h=c[l[f]],p=c[l[f+1]],y=c[l[f+2]],m=.2126*h+.7152*p+.0722*y;h=(m+(h-m)*.8)*.9+.012,p=(m+(p-m)*.8)*.9+.013,y=(m+(y-m)*.8)*.9+.013;let x=.2126*h+.7152*p+.0722*y;if(x>.1){let v=(.1+(x-.1)*.35)/x;h*=v,p*=v,y*=v}if(e<1e3&&!(p>h*1.1&&p>y*1.06&&p>.02)){let v=-e+(d+.5)*2*e/n,T=-e+(u+.5)*2*e/r,b=jn(Math.floor(v/3),Math.floor(T/3)),_=.95+.1*jn(d,u),S=(.2+.035*b)*_;h=S*1.02*.8+h*.2,p=S*.8+p*.2,y=S*.94*.8+y*.2}else if(e<1e3&&(()=>{let v=-e+(d+.5)*2*e/n,T=-e+(u+.5)*2*e/r;if(v<-10||v>120||T<-50||T>35)return!1;let b=t.height(v,T);return b>4.5&&b<12})()){let v=-e+(d+.5)*2*e/n,T=-e+(u+.5)*2*e/r,b=.85+.3*jn(d,u);if(zl(v*.35,T*.35)>.5)h=.034*b,p=.058*b,y=.022*b;else{let S=Math.floor(t.height(v,T)*2.5)%2?1:.86;h=.13*S*b,p=.118*S*b,y=.098*S*b}}else if(e<1e3){let v=-e+(d+.5)*2*e/n,T=-e+(u+.5)*2*e/r,b=zl(v*.22+11,T*.22+5)*.7+zl(v*.6,T*.6)*.3,_=.8+.4*jn(d,u);if(b>.6)h=(.045*.7+h*.3)*_,p=(.085*.7+p*.3)*_,y=(.03*.7+y*.3)*_;else if(b>.57){let S=.26*(.95+.1*jn(d,u));h=S*1.01,p=S,y=S*.96}else{let S=jn(Math.floor(v/3),Math.floor(T/3)),g=.95+.1*jn(d,u),M=(.2+.035*S)*g;h=M*1.02*.85+h*.15,p=M*.85+p*.15,y=M*.94*.85+y*.15}}l[f]=Ru(h),l[f+1]=Ru(p),l[f+2]=Ru(y),l[f+3]=255}return o.putImageData(a,0,0),s}function xd(i,e){let t=new Un(i);t.colorSpace=Ut,t.anisotropy=8,t.name=e;let n=new qt({map:t,roughness:.95,metalness:0});return n.userData.canopy=e==="photo_far",n.onBeforeCompile=r=>{r.uniforms.canSun={value:new Pe(-.709,.497)},r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vCanW;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vCanW=(modelMatrix*vec4(transformed,1.)).xyz;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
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
      }`)},n.customProgramCacheKey=()=>"canopy",n}function vd(i,e,t,n=1){let r=new Rt,s=new it(gd(i,5e3,25*n,630,4),xd(t,"photo_far"));s.receiveShadow=!0,r.add(s);let o=new it(gd(i,640,2.5*n,0,0),xd(e,"photo_near"));return o.receiveShadow=!0,r.add(o),r}var Gn=class i{constructor(e){Pi(this,"pts");Pi(this,"cum");Pi(this,"len");let t=[];for(let n of e)(!t.length||Math.hypot(n[0]-t[t.length-1][0],n[1]-t[t.length-1][1])>.05)&&t.push([n[0],n[1]]);this.pts=t,this.cum=[0];for(let n=1;n<t.length;n++)this.cum.push(this.cum[n-1]+Math.hypot(t[n][0]-t[n-1][0],t[n][1]-t[n-1][1]));this.len=this.cum[this.cum.length-1]}at(e){let t=this.cum,n=this.pts,r=1;if(e<=0)r=1;else if(e>=this.len)r=n.length-1;else{let d=1,f=t.length-1;for(;d<f;){let h=d+f>>1;t[h]<e?d=h+1:f=h}r=d}let s=n[r-1],o=n[r],a=t[r]-t[r-1]||1e-6,l=(e-t[r-1])/a,c=(o[0]-s[0])/a,u=(o[1]-s[1])/a;return{x:s[0]+(o[0]-s[0])*l,z:s[1]+(o[1]-s[1])*l,dx:c,dz:u}}dir(e,t=3){let n=this.at(e-t),r=this.at(e+t),s=Math.hypot(r.x-n.x,r.z-n.z)||1;return{dx:(r.x-n.x)/s,dz:(r.z-n.z)/s}}smooth(e=2,t=3){let n=[],r=Math.max(2,Math.ceil(this.len/e));for(let s=0;s<=r;s++){let o=this.at(this.len*s/r);n.push([o.x,o.z])}for(let s=0;s<t;s++){let o=[n[0]];for(let a=1;a<n.length-1;a++)o.push([(n[a-1][0]+2*n[a][0]+n[a+1][0])/4,(n[a-1][1]+2*n[a][1]+n[a+1][1])/4]);o.push(n[n.length-1]),n=o}return new i(n)}offset(e,t=1){let n=[],r=Math.max(2,Math.ceil(this.len/t));for(let s=0;s<=r;s++){let o=this.len*s/r,a=this.at(o),l=this.dir(o,Math.min(2,t*2)),c=typeof e=="number"?e:e(o);n.push([a.x+l.dz*c,a.z-l.dx*c])}return new i(n)}slice(e,t,n=1){let r=[],s=Math.max(1,Math.ceil(Math.abs(t-e)/n));for(let o=0;o<=s;o++){let a=this.at(e+(t-e)*o/s);r.push([a.x,a.z])}return new i(r)}reversed(){return new i([...this.pts].reverse())}project(e,t){let n=1e18,r=0,s=0;for(let o=1;o<this.pts.length;o++){let a=this.pts[o-1],l=this.pts[o],c=l[0]-a[0],u=l[1]-a[1],d=c*c+u*u||1e-9,f=((e-a[0])*c+(t-a[1])*u)/d;f=Math.max(0,Math.min(1,f));let h=a[0]+c*f,p=a[1]+u*f,y=(e-h)**2+(t-p)**2;if(y<n){n=y,r=this.cum[o-1]+Math.sqrt(d)*f;let m=Math.sqrt(d);s=((e-a[0])*u-(t-a[1])*c)/m*-1}}return{s:r,lat:-s,dist:Math.sqrt(n)}}};function gt(i,e,t,n={}){let r=n.step??2,s=n.tile??2,o=n.s0??0,a=n.s1??i.len,l=Math.max(1,Math.ceil((a-o)/r)),c=e.length,u=n.closed?[...e,e[0]]:e,d=u.length,f=[0];for(let x=1;x<d;x++)f.push(f[x-1]+Math.hypot(u[x][0]-u[x-1][0],u[x][1]-u[x-1][1]));let h=[],p=[],y=[];for(let x=0;x<=l;x++){let v=o+(a-o)*x/l,T=i.at(v),b=i.dir(v,Math.min(3,r)),_=t(v),S=n.lateral?n.lateral(v):0;for(let g=0;g<d;g++){let M=u[g][0]+S;h.push(T.x+b.dz*M,_+u[g][1],T.z-b.dx*M),p.push(v/s,f[g]/s)}}for(let x=0;x<l;x++)for(let v=0;v<d-1;v++){let T=x*d+v,b=T+1,_=T+d,S=_+1;y.push(T,b,_,b,S,_)}let m=new ct;return m.setAttribute("position",new Ne(h,3)),m.setAttribute("uv",new Ne(p,2)),m.setIndex(y),m.computeVertexNormals(),m}function kn(i,e,t=0,n=i.len,r){let s=[];for(let o=t;o<=n;o+=e){let a=o+(r?r():0),l=i.at(a),c=i.dir(a,1.5);s.push({s:a,x:l.x,z:l.z,dx:c.dx,dz:c.dz})}return s}function $r(i,e){let t=[];for(let n of e){let r=n.startsWith("-"),s=i.rails.find(a=>a.id===Number(r?n.slice(1):n));if(!s)throw Error("no way "+n);let o=r?[...s.g].reverse():s.g;for(let a of o)(!t.length||Math.hypot(a[0]-t[t.length-1][0],a[1]-t[t.length-1][1])>.3)&&t.push(a)}return new Gn(t)}function yd(i){let e=$r(i,["1414342138","645982034","1565065314","638655475","638655473","137964516","171225090","143819527"]).smooth(2,4),t=$r(i,["-211148725","-1565099677","-645982052","-638655476","-638655472","-28728110","-171225087","-171225089"]).smooth(2,4),n=$r(i,["746751547","1433501319","249149387","496678289","137958727","1410539132","1410539131"]).smooth(2,4),r=$r(i,["-171216007","-1433501320","-1565444286","-645982045","-496678290","-181579928","-1410539134","-1410539133"]).smooth(2,4),s=$r(i,["-665043832","-495005748","-171491644","-495005745","171491638"]).smooth(2,4),o=$r(i,["184693566","171491642","495005747","171491643","495005746","171491641"]).smooth(2,4),a=i.water.filter(x=>x.role==="outer"),l=x=>{let v=[];for(let T of a){let b=T.g.filter(_=>_[0]>-400&&_[0]<1200&&Math.abs(_[1])<600);b.length>v.length&&x(b)&&(v=b)}return v},c=a.map(x=>x.g.filter(v=>v[0]>-400&&v[0]<1e3&&Math.abs(v[1])<600)).filter(x=>x.length>10),u=x=>{let v=x[0];for(let T of x)Math.abs(T[0])<Math.abs(v[0])&&(v=T);return v[1]};c.sort((x,v)=>u(x)-u(v));let d=x=>x[0][0]<x[x.length-1][0]?x:[...x].reverse(),f=new Gn(d(c[0])).smooth(2,2),h=new Gn(d(c[c.length-1])).smooth(2,2),p=i.platforms.filter(x=>!x.tunnel&&(x.ref==="1;2"||x.ref==="3;4")).map(x=>x.g),y=i.roads.find(x=>x.id===254325088),m=new Gn(y?[...y.g].sort((x,v)=>x[0]-v[0]):[[-60,-50],[120,4]]).smooth(2,3);return{chuoN:e,chuoS:t,sobuA:n,sobuB:r,maruA:s,maruB:o,riverN:f,riverS:h,platforms:p,sotobori:m}}var Ei="spring";function bd(i){Ei=i}var Iu={x:1,z:0},Du={x:0,z:-1};var It=1.2,Nu=11.1,tn=Nu+1.1,Yt=18.9,Et={x0:-11.5,x1:10.6,z0:-46,z1:50},gi={x:10.55,z:-8,y:Yt+1.55,yaw:.53,pitch:-.065,fov:50},_d=(i,e=gi.fov)=>i<1?e*1.6:2*Math.atan(Math.tan(e*Math.PI/360)*Math.min(1.2,Math.max(.6,1.333/i)))*180/Math.PI;function Lu(i,e){return new V(Math.cos(i)*Math.cos(e),Math.sin(e),Math.sin(i)*Math.cos(e))}function kl(i,e){let t=(Math.imul(i,1597334677)^Math.imul(e,3812015801))>>>0;return t^=t>>>16,t=Math.imul(t,2246822519)>>>0,t^=t>>>13,(t&65535)/65535}function ts(i,e){let t=Math.floor(i),n=Math.floor(e),r=i-t,s=e-n;r=r*r*(3-2*r),s=s*s*(3-2*s);let o=kl(t,n),a=kl(t+1,n),l=kl(t,n+1),c=kl(t+1,n+1);return o+(a-o)*r+(l-o)*s+(o-a-l+c)*r*s}var Ri=(i,e)=>ts(i,e)*.55+ts(i*2.1+7,e*2.1+3)*.3+ts(i*4.3+1,e*4.3+11)*.15,pn=i=>Nu-6e-4*Math.max(0,i-60),ns=i=>{let e=pn(Math.min(i,60));if(i<60)return e;if(i<190){let t=(i-60)/130;return e+4.4*t*t*(3-2*t)}return e+4.4+Math.min(3.5,(i-190)*.0075)},nt=6.3,is=28,sn=6.2,rs=86;var Hn=4.1,Vn=2.1,dr=-1.3,Md=new WeakMap;function Hl(i){let e=Md.get(i);if(e)return e;let t=i.riverS,n=Math.ceil(t.len/2)+1,r=new Float32Array(n);for(let o=0;o<n;o++){let a=t.at(o*2),l=i.chuoN.project(a.x,a.z).dist,c=Math.min(5.5,Math.max(1.6,l-3.4)),u=a.x<62?Math.min(1,(62-a.x)/14):a.x>112?Math.min(1,(a.x-112)/14):0;r[o]=a.x<-60||a.x>210?1.6:1.6+(c-1.6)*u*u*(3-2*u)}let s=r.map((o,a)=>{let l=0,c=0;for(let u=-3;u<=3;u++){let d=a+u;d>=0&&d<n&&(l+=r[d],c++)}return l/c});return e=o=>{let a=Math.max(0,Math.min(n-1.001,o/2)),l=Math.floor(a);return s[l]+(s[l+1]-s[l])*(a-l)},Md.set(i,e),e}function Wl(i){let e=i.riverS,t=(o,a)=>{let l=p=>{let y=o.at(p);return e.project(y.x+y.dz*a,y.z-y.dx*a).lat-dr},c=0,u=o.len;for(let p=0;p<50;p++){let y=(c+u)/2;o.at(y).x<70?c=y:u=y}let d=c;for(;d<o.len&&l(d)>0;)d+=.5;let f=d-.5,h=d;for(let p=0;p<30;p++){let y=(f+h)/2;l(y)>0?f=y:h=y}return(f+h)/2},n=(o,a)=>{let l=t(o,a),c=o.at(l);return e.project(c.x+c.dz*a,c.z-c.dx*a).s},r=[n(i.maruA,-Vn),n(i.maruB,Vn)],s=[n(i.maruA,Vn),n(i.maruB,-Vn)];return{h0:Math.min(...r),h1:Math.max(...r),p0:Math.min(...s),p1:Math.max(...s),cross:t}}function T1(i){let e=Wl(i),t=i.maruA,n=i.maruB,r=i.riverS;return s=>{if(s.x<-40||s.x>140)return!1;let o=s.y-nt,a=r.project(s.x,s.z);if(a.s>e.h0-2.8&&a.s<e.h1+2.8&&a.lat>-8&&a.lat<4&&o>-2&&o<Hn+.85+1.6)return!0;if(o>-1&&o<3.7+.5+.6){for(let l of[t,n])if(l.project(s.x,s.z).dist<1.4+.3+.5)return!0}return!1}}function wd(i,e){let t=(s,o,a)=>{let l=Math.ceil(s.len/2)+1,c=new Float32Array(l);for(let d=0;d<l;d++){let f=d*2,h=s.at(f),p=s.dir(f),y=0;for(let m of[7,9,11])y+=e.raw(h.x+p.dz*m*o,h.z-p.dx*m*o);c[d]=a(h.x,Math.max(It+2.2,Math.min(16,y/3)),h.z)}let u=new Float32Array(l);for(let d=0;d<l;d++){let f=0,h=0;for(let p=-4;p<=4;p++){let y=d+p;y>=0&&y<l&&(f+=c[y],h++)}u[d]=f/h}return d=>{let f=Math.max(0,Math.min(l-1.001,d/2)),h=Math.floor(f);return u[h]+(u[h+1]-u[h])*(f-h)}},n=t(i.riverN,1,(s,o)=>s<74&&s>10?4.6:o),r=t(i.riverS,-1,(s,o)=>s<205?pn(s)-.6:s<285?Math.max(o,9.6):o);return{north:n,south:r}}var Ou=90,Bu=300,Uu=1.3,fr=1.75;function Ad(i){let e=Hl(i);return(t,n)=>{if(t<-120||t>700)return!1;let r=i.riverN.project(t,n),s=i.riverS.project(t,n),o=t>Ou-2&&t<Bu+2?fr+1.6:1.2;return r.lat<o&&r.dist<120&&s.dist<120?s.lat>-Math.max(1.2,e(s.s)-.2):!1}}function Sd(i,e,t){return Bt(512,512,(n,r,s)=>{let o=St(e);n.fillStyle=i,n.fillRect(0,0,r,s);for(let a=0;a<9e3;a++){let l=o();n.fillStyle=l<.5?`rgba(0,0,0,${.04+o()*.06})`:`rgba(255,255,255,${.03+o()*.05})`,n.fillRect(o()*r,o()*s,1+o()*2.5,1+o()*2.5)}if(t){let a=s/8,l=r/5;for(let c=0;c<8;c++)for(let u=-1;u<6;u++){let d=c%2*l/2,f=o();n.fillStyle=`rgba(${f<.5?"30,28,25":"235,230,220"},${.05+o()*.08})`,n.fillRect(u*l+d+2,c*a+2,l-4,a-4),n.fillStyle="rgba(20,18,16,.45)",n.fillRect(u*l+d,c*a,l,2.5),n.fillRect(u*l+d,c*a,2.5,a)}}else{for(let a=0;a<s;a+=s/8)n.fillStyle="rgba(25,22,20,.25)",n.fillRect(0,a,r,2);for(let a=0;a<40;a++)n.fillStyle="rgba(30,28,26,.5)",n.beginPath(),n.arc(o()*r,Math.floor(o()*8)*s/8+s/16,2.5,0,7),n.fill()}Wt(n,r,s,{stains:3,streaks:3.5,cracks:1.5,moss:1.5,rust:.6,seed:e+5});for(let a=0;a<70;a++){let l=o()*r,c=s*(.2+o()*.9),u=n.createLinearGradient(0,0,0,c);u.addColorStop(0,`rgba(18,18,16,${.18+o()*.25})`),u.addColorStop(1,"rgba(18,18,16,0)"),n.fillStyle=u,n.fillRect(l,0,2+o()*7,c)}},{repeat:!0,rough:.92})}var w1=null;function A1(i){return Bt(512,512,(e,t,n)=>{let r=St(i),s=64;e.fillStyle="#1d1c1a",e.fillRect(0,0,t,n);for(let o=0;o<n/s*2;o++)for(let a=0;a<t/s;a++){let l=a*s+o%2*s/2+(r()-.5)*9,c=o*s/2+(r()-.5)*9,u=s/2-2-r()*6,d=r(),f=(r()-.5)*.5,h=.1+r()*.2,p=58+d*30,y=(r()-.5)*6;for(let[m,x]of[[0,0],[t,0],[-t,0],[0,n],[0,-n]]){let v=l+m,T=c+x;if(v<-s||v>t+s||T<-s||T>n+s)continue;e.save(),e.translate(v,T),e.rotate(f*.4),e.beginPath(),e.moveTo(0,-u),e.quadraticCurveTo(u*h,-u*h,u*(1+f*.3),0),e.quadraticCurveTo(u*h,u*h,0,u),e.quadraticCurveTo(-u*h,u*h,-u*(1-f*.3),0),e.quadraticCurveTo(-u*h,-u*h,0,-u),e.closePath(),e.restore();let b=e.createLinearGradient(v,T-u,v,T+u);b.addColorStop(0,`rgb(${p+26+y|0},${p+25|0},${p+22-y|0})`),b.addColorStop(.45,`rgb(${p+y|0},${p-1|0},${p-4-y|0})`),b.addColorStop(1,`rgb(${p*.62+y|0},${p*.6|0},${p*.58|0})`),e.fillStyle=b,e.fill();for(let _=0;_<14;_++)e.fillStyle=`rgba(${r()<.5?"0,0,0":"220,216,205"},${.05+r()*.08})`,e.fillRect(v+(r()-.5)*u,T+(r()-.5)*u,1.5+r()*3,1.5+r()*3)}}Wt(e,t,n,{stains:2,streaks:2.5,moss:.8,seed:i+5});for(let o=0;o<50;o++){let a=r()*t,l=n*(.2+r()*.8),c=e.createLinearGradient(0,0,0,l);c.addColorStop(0,`rgba(14,14,12,${.15+r()*.2})`),c.addColorStop(1,"rgba(14,14,12,0)"),e.fillStyle=c,e.fillRect(a,0,2+r()*6,l)}},{repeat:!0,rough:.93})}function Ed(){return w1??(w1=A1(12))}var Td=new Map;function E1(i,e=3){let t=i+":"+e,n=Td.get(t);if(n)return n;let r={r:(i>>16&255)/255,g:(i>>8&255)/255,b:(i&255)/255};return n=Bt(256,256,(s,o,a)=>{let l=St(e);s.clearRect(0,0,o,a);let c=(u,d=0)=>`rgb(${Math.min(255,r.r*255*u+d*10)|0},${Math.min(255,r.g*255*u+d*6)|0},${Math.min(255,r.b*255*u)|0})`;s.strokeStyle="rgba(70,60,40,.9)",s.lineWidth=1.4;for(let u=0;u<10;u++){s.beginPath();let d=l()*o,f=l()*a;s.moveTo(d,f);for(let h=0;h<5;h++)d+=(l()-.5)*60,f+=(l()-.5)*60,s.lineTo(d,f);s.stroke()}for(let u=0;u<46;u++){let d=22+l()*(o-44),f=22+l()*(a-44),h=10+l()*15,p=l()*6.283,y=.55+l()*.75,m=l()<.15?1:0;s.save(),s.translate(d,f),s.rotate(p),s.scale(1,.55+l()*.45),s.fillStyle=c(y,m),s.beginPath(),s.moveTo(0,h*.9),s.bezierCurveTo(-h*1.1,h*.3,-h*1,-h*.6,-h*.35,-h*.55),s.bezierCurveTo(-h*.2,-h*1.05,h*.2,-h*1.05,h*.35,-h*.55),s.bezierCurveTo(h*1,-h*.6,h*1.1,h*.3,0,h*.9),s.fill(),s.strokeStyle=`rgba(255,255,220,${.12+l()*.12})`,s.lineWidth=1,s.beginPath(),s.moveTo(0,h*.8),s.lineTo(0,-h*.6),s.stroke(),s.restore()}},{rough:.8}),n.alphaTest=.5,n.side=Ft,n.userData.organic=!0,n.userData.gain=Ei==="spring"?2.25:2.4,n.map.generateMipmaps=!1,n.map.minFilter=wt,Td.set(t,n),n}var Fu=new fn(1,1);function es(i,e,t,n,r){let s=St(r.seed),o=r.avoid??(()=>!1),a=r.density??2.6,l=r.scale??1,c=new ut,u=new Zt,d=new Ln,f=new V,h=new V;for(let p=t;p<n;p+=.45){let y=e(p,0),m=y.h,x=Math.max(1,Math.round(m*a/2.2));for(let v=0;v<x;v++){let T=Math.min(1.08,(v+s())/x*1.08),b=T*m,_=Ri(p*.07+r.seed,b*.12)*.75+Ri(p*.3,b*.3)*.25,S=Ri(p*.022+r.seed*1.3,b*.05+2),g=Ri(p*.05+7+r.seed,b*.09+5),M=Ri(p*.06+11,b*.11+r.seed),R=r.cover-(T<.15?(.15-T)*2.5:0)-(S>.55?(S-.55)*2.4:0);if(_>R)continue;let w=.12+1*Math.pow(Math.max(0,(R-_)/Math.max(.05,R)),.7)*(.6+.8*Ri(p*.15+3,b*.2+9)),A=e(p+(s()-.5)*.4,T),P=w>.55?3:w>.3?2:1;for(let O=0;O<P;O++){let C=w*(O+.4+s()*.6)/P,N=(.55+s()*.65)*l*(O===P-1?1.15:.9);f.copy(A.p).addScaledVector(A.n,C),f.y+=(s()-.5)*.3;let F=Math.atan2(A.n.x,A.n.z)+(s()-.5)*1.4;d.set(-(.2+s()*.9),F,(s()-.5)*3,"YXZ"),u.setFromEuler(d),h.set(N,N,N),c.compose(f,u,h);let U=Fu.clone().applyMatrix4(c),G=new V().copy(A.n).multiplyScalar(.8).add(new V(s()-.5,.55+s()*.3,s()-.5).multiplyScalar(.6)).normalize(),B=U.attributes.normal;for(let q=0;q<B.count;q++)B.setXYZ(q,G.x,G.y,G.z);U.userData.keepUV=!0;let H=O<P-1?0:s()<.12?3:T>.6||s()<.45?2:1;O===P-1&&(g<.36||T<.35&&s()<.6-T?H=s()<.6?4:0:M>.64&&s()<.55&&(H=5)),o(f)||i[H].push(U)}if(r.curtains&&v===x-1&&Ri(p*.045+r.seed*3,1.7)>1-r.curtains){let O=Math.min(m*.7,2.5+Ri(p*.13,4.1)*6);for(let C=0;C<O;C+=.32){let N=e(p+(s()-.5)*.8,1-C/m),F=.25+.75*Math.sin(Math.PI*Math.min(1,C/O))*(.6+.6*Ri(p*.3,C*.2));for(let U=0;U<3;U++){f.copy(N.p).addScaledVector(N.n,F*(.5+s()*.7)),f.y+=(s()-.5)*.25,d.set(-(.1+s()*.6),Math.atan2(N.n.x,N.n.z)+(s()-.5)*1.6,(s()-.5)*3,"YXZ"),u.setFromEuler(d),h.setScalar((.6+s()*.5)*l),c.compose(f,u,h);let G=Fu.clone().applyMatrix4(c);G.userData.keepUV=!0;let B=Ei==="spring",H=new V(N.n.x,B?.22+s()*.3:.5+s()*.4,N.n.z).normalize(),q=G.attributes.normal;for(let ue=0;ue<q.count;ue++)q.setXYZ(ue,H.x,H.y,H.z);o(f)||i[B?s()<.08?3:s()<.55?2:s()<.85?1:0:s()<.25?3:s()<.8?2:1].push(G)}}}if(r.drape&&T>.92&&s()<r.drape)for(let O=0;O<3;O++){let C=e(p+(s()-.5)*.6,1-O*.07-s()*.05);f.copy(C.p).addScaledVector(C.n,.25+s()*.2),d.set(-.1,Math.atan2(C.n.x,C.n.z)+(s()-.5),(s()-.5)*2,"YXZ"),u.setFromEuler(d),h.setScalar(.6+s()*.4),c.compose(f,u,h);let N=Fu.clone().applyMatrix4(c);N.userData.keepUV=!0;let F=N.attributes.normal;for(let U=0;U<F.count;U++)F.setXYZ(U,C.n.x,.3,C.n.z);o(f)||i[1].push(N)}}}}function Kn(i,e,t,n=1500){for(let r=0;r<t.length;r+=n){let s=Wi(t.slice(r,r+n).map(o=>o.index?o.toNonIndexed():o),!1);if(s){let o=new it(s,e);o.castShadow=!0,o.receiveShadow=!0,i.add(o)}}}function hr(i,e,t,n,r,s,o,a,l){let c=typeof s=="number"?()=>s:s,u=[],d=[],f=[],h=7,p=Math.ceil((r-n)/1.5);for(let S=0;S<=p;S++){let g=n+(r-n)*S/p,M=i.at(g),R=i.dir(g,2),w=R.dz*e,A=-R.dx*e,P=t(g),O=c(g);for(let C=0;C<=h;C++){let N=l?Math.max(It-1.5,l[0]):It-1.5,F=l?Math.min(P,l[1]):P,U=N+(F-N)*C/h,G=(U-(It-1.5))/(P-(It-1.5)),B=O*Math.pow(Math.max(0,G),1.3);u.push(M.x+w*B,U,M.z+A*B),d.push(g/4,U/4)}}let y=h+1;for(let S=0;S<p;S++)for(let g=0;g<h;g++){let M=S*y+g,R=M+1,w=M+y,A=w+1;e>0?f.push(M,w,R,R,w,A):f.push(M,R,w,R,A,w)}let m=new ct;m.setAttribute("position",new Ne(u,3)),m.setAttribute("uv",new Ne(d,2)),m.setIndex(f),m.computeVertexNormals();let x=new Rt;if(x.add(new it(m,o)),l&&l[1]<99)return x;let v=[],T=[],b=[];for(let S=0;S<=p;S++){let g=n+(r-n)*S/p,M=i.at(g),R=i.dir(g,2),w=R.dz*e,A=-R.dx*e,P=t(g),O=c(g);for(let C of[O-.05,O+.45,O+3])v.push(M.x+w*C,P+(C<O+.4?.05:0),M.z+A*C),T.push(g/2,C/2)}for(let S=0;S<p;S++)for(let g=0;g<2;g++){let M=S*3+g,R=M+1,w=M+3,A=w+1;e>0?b.push(M,w,R,R,w,A):b.push(M,R,w,R,A,w)}let _=new ct;return _.setAttribute("position",new Ne(v,3)),_.setAttribute("uv",new Ne(T,2)),_.setIndex(b),_.computeVertexNormals(),x.add(new it(_,a)),x}function Vl(i,e,t,n){let r=typeof n=="number"?()=>n:n;return(s,o)=>{let a=r(s),l=i.at(s),c=i.dir(s,2),u=c.dz*e,d=-c.dx*e,f=t(s),h=It-.2,p=h+(f-h)*Math.min(1,o),y=a*Math.pow(Math.min(1,(p-(It-1.5))/(f-(It-1.5))),1.3);return{p:new V(l.x+u*y,p,l.z+d*y),n:new V(-u,0,-d),h:f-h}}}var R1=()=>{let i=new qt({color:2304539,roughness:.04,metalness:0});return i.userData.water=!0,i.name="water",i};function C1(i){let e=i.riverN,t=i.riverS,n=[],r=[],s=[],o=Math.ceil(e.len/2);for(let c=0;c<=o;c++){let u=e.at(e.len*c/o),d=t.project(u.x,u.z),f=t.at(d.s);for(let[h,p]of[[u,0],[f,1]]){let y=(u.x+f.x)/2,m=(u.z+f.z)/2,x=h.x-y,v=h.z-m,T=Math.hypot(x,v)||1;n.push(h.x+x/T*.6,It,h.z+v/T*.6),r.push(h.x/8,h.z/8)}}for(let c=0;c<o;c++){let u=c*2,d=u+1,f=u+2,h=u+3;s.push(u,d,f,d,h,f)}let a=new ct;return a.setAttribute("position",new Ne(n,3)),a.setAttribute("uv",new Ne(r,2)),a.setIndex(s),a.computeVertexNormals(),a.attributes.normal.getY(0)<0&&(a.setIndex(s.map((c,u)=>s[u-u%3+[0,2,1][u%3]])),a.computeVertexNormals()),a}function Rd(i,e){let t=new Rt;t.add(new it(C1(i),R1()));let n=Sd("#8d8a82",11,!0),r=Sd("#7f7c75",23,!1),s=en("#8f8b83",!1),o=i.riverN.project(-110,-45).s,a=i.riverN.project(680,300).s,l=i.riverS.project(-110,-30).s,c=i.riverS.project(680,320).s,u=(_,S)=>{let g=0,M=_.len;for(let R=0;R<40;R++){let w=(g+M)/2;_.at(w).x<S?g=w:M=w}return g},d=u(i.riverN,Ou),f=u(i.riverN,Bu);t.add(hr(i.riverN,1,e.north,o,d,.9,n,s)),t.add(hr(i.riverN,1,e.north,f,a,.9,n,s));{let _=P=>e.north(P)-Uu;t.add(hr(i.riverN,1,_,d,f,.25,n,en("#6f6a60",!1)));let S=[[fr,-Uu-.05],[fr,.55],[fr+.3,.55],[fr+.3,0],[fr+1.8,0]],g=gt(i.riverN,S,P=>e.north(P),{s0:d,s1:f,step:1.5,tile:2});t.add(new it(g,s));let M=St(91),R=[12888168,11045458,14205064,9731662],w=[7109180,5793838],A=[[],[],[],[],[],[]];for(let P=d+1;P<f-1;P+=.45+M()*.9){if(ts(P*.08,3)<.25)continue;let O=i.riverN.at(P),C=i.riverN.dir(P,2),N=.55+M()*(fr-.8),F=_(P)+.05,U=O.x+C.dz*N,G=O.z-C.dx*N,B=M()<.6,H=B?18+Math.floor(M()*14):7+Math.floor(M()*7),q=B?1.2+M()*.9:.3+M()*.4;for(let ue=0;ue<H;ue++){let ne=M()*6.283,z=(M()*.6+.1)*(B?1:.6),be=.03+M()*.03,Se=q*(.6+M()*.5),Ie=U+(M()-.5)*.3,ye=G+(M()-.5)*.3,De=Ie+Math.cos(ne)*Se*z,Ve=ye+Math.sin(ne)*Se*z,Le=-Math.sin(ne)*be,We=Math.cos(ne)*be,Ke=A[M()<(B?.8:.4)?Math.floor(M()*4):4+Math.floor(M()*2)],oe=[Ie-Le,F,ye-We,Ie+Le,F,ye+We,De,F+Se*(1-z*z*.5),Ve];Ke.push(...oe,oe[0],oe[1],oe[2],oe[6],oe[7],oe[8],oe[3],oe[4],oe[5])}}A.forEach((P,O)=>{if(!P.length)return;let C=new ct;C.setAttribute("position",new Ne(P,3)),C.computeVertexNormals(),C.setAttribute("uv",new Ne(new Float32Array(P.length/3*2),2));let N=new qt({color:O<4?R[O]:w[O-4],roughness:.9});N.userData.weather=0,t.add(new it(C,N))})}let h=Hl(i);{let _=Wl(i);t.add(hr(i.riverS,-1,e.south,l,_.h0,h,r,s)),t.add(hr(i.riverS,-1,e.south,_.h1,c,h,r,s)),t.add(hr(i.riverS,-1,e.south,_.h0,_.h1,1.6,r,s,[It-1.5,nt-.75])),t.add(hr(i.riverS,-1,e.south,_.h0,_.h1,1.6,r,s,[nt+Hn,999]))}{let _=Vl(i.riverS,-1,e.south,h),S=[];for(let g=i.riverS.project(-30,0).s;g<i.riverS.project(215,100).s;g+=5.5){let M=_(g,0),R=_(g,.86),w=M.p.clone().add(R.p).multiplyScalar(.5).addScaledVector(M.n,.12),A=M.p.distanceTo(R.p),P=new Xe(1.1,A,.45),O=R.p.clone().sub(M.p).normalize(),C=new Zt().setFromRotationMatrix(new ut().makeBasis(new V().crossVectors(O,M.n).normalize(),O,M.n));P.applyQuaternion(C),P.translate(w.x,w.y,w.z);let N=P.attributes.position,F=P.attributes.uv;for(let U=0;U<N.count;U++)F.setXY(U,(N.getX(U)+N.getZ(U))/4,N.getY(U)/4);S.push(P.toNonIndexed())}Kn(t,en("#a29e95"),S)}let p=Ei==="spring",y=p?[4609322,5926964,7505982,8820812,3687970,7503446]:[6319142,8295474,11189316,13153362,4082722,11840632],m=_=>p?_-.12:_,x=[[],[],[],[],[],[]],v=Vl(i.riverS,-1,e.south,h),T=Vl(i.riverN,1,e.north,.9),b=T1(i);es(x,v,i.riverS.project(-40,0).s,i.riverS.project(300,170).s,{cover:m(.76),seed:5,drape:.6,density:2.6,curtains:.45,avoid:b}),es(x,v,i.riverS.project(300,170).s,i.riverS.project(560,320).s,{cover:m(.42),seed:6,density:1.6,avoid:b}),es(x,T,i.riverN.project(-30,-25).s,i.riverN.project(80,15).s,{cover:m(.55),seed:7,drape:.3,avoid:b});{let _=(R,w)=>{let A=0,P=R.len;for(let O=0;O<40;O++){let C=(A+P)/2;R.at(C).x<w?A=C:P=C}return A},S=_(i.riverN,Ou),g=_(i.riverN,Bu),M=Vl(i.riverN,1,R=>e.north(R)-Uu,.25);es(x,T,i.riverN.project(80,15).s,S,{cover:m(.38),seed:8,density:1.8,avoid:b}),es(x,M,S,g,{cover:m(.3),seed:9,density:1.6,avoid:b}),es(x,T,g,i.riverN.project(560,290).s,{cover:m(.38),seed:10,density:1.8,avoid:b})}return console.log("ivy cards",x.map(_=>_.length).join(" ")),x.forEach((_,S)=>Kn(t,E1(y[S],3+S),_)),t.traverse(_=>{_ instanceof it&&(_.receiveShadow=!0,_.castShadow=!0)}),t}var At=(i,e)=>{let t=0,n=i.len;for(let r=0;r<40;r++){let s=(t+n)/2;i.at(s).x<e?t=s:n=s}return(t+n)/2},Ae=(i,e,t)=>{t.attributes.uv||t.setAttribute("uv",new Ne(new Float32Array(t.attributes.position.count*2),2));let n=i.get(e);n||(n=[],i.set(e,n)),n.push(t)},bt=(i,e,t,n,r,s,o=0,a=0,l=0)=>{let c=new Xe(i,e,t);return c.rotateZ(l),c.rotateX(a),c.rotateY(o),c.translate(n,r,s),c},ai=(i,e,t,n=4)=>{let r=new V().subVectors(e,i),s=new Xt(t,t,r.length(),n,1,!0);return s.applyQuaternion(new Zt().setFromUnitVectors(new V(0,1,0),r.clone().normalize())),s.translate((i.x+e.x)/2,(i.y+e.y)/2,(i.z+e.z)/2),s},Tn=(i,e)=>Math.atan2(i,e);function Sn(i,e,t,n,r){let s=new V().subVectors(e,i),o=s.length();s.divideScalar(o);let a=r.clone().addScaledVector(s,-r.dot(s));a.lengthSq()<1e-6&&a.set(0,1,0).addScaledVector(s,-s.y),a.normalize();let l=new V().crossVectors(s,a),c=new Xe(t,n,o);return c.applyMatrix4(new ut().makeBasis(a,l,s).setPosition((i.x+e.x)/2,(i.y+e.y)/2,(i.z+e.z)/2)),c}var vo=312,yo=36,P1=()=>({ballast:Je(11046522,{map:"ballast_light",rough:.95}),ballastDark:Je(4866619,{map:"ballast",rough:.95}),sleeper:en("#7a756e",!1),rail:Je(6109736,{rough:.8,metal:.3}),head:Je(12105392,{rough:.25,metal:.9}),steel:hd("#7c8480"),galv:Je(13948626,{rough:.45,metal:.25}),wire:Je(2762274,{rough:.5,metal:.6}),copper:Je(5982776,{rough:.45,metal:.7}),insul:Je(7031354,{rough:.4}),fence:Je(7106668,{rough:.6,metal:.4}),conc:en("#a19d95"),concDark:en("#7c7871",!1),girder:(()=>{let i=Bt(256,256,(e,t,n)=>{e.fillStyle="#f3f2ee",e.fillRect(0,0,t,n);let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,"rgba(255,255,255,.05)"),r.addColorStop(1,"rgba(90,86,80,.06)"),e.fillStyle=r,e.fillRect(0,0,t,n),Wt(e,t,n,{stains:.06,streaks:.08,rust:0,seed:71}),e.fillStyle="rgba(60,55,50,.16)",e.fillRect(0,0,1.5,n),e.fillStyle="rgba(255,255,255,.25)",e.fillRect(2,0,1,n)},{repeat:!0,rough:.3});return i.userData.weather=.08,i.userData.gain=1.7,i})(),archGreen:(()=>{let i=Bt(128,128,(e,t,n)=>{e.fillStyle="#4f8c62",e.fillRect(0,0,t,n),Wt(e,t,n,{stains:.4,rust:.15,streaks:.3,seed:13})},{repeat:!0,rough:.5,metal:.15});return i.userData.weather=.1,i})(),blue:Bt(128,128,(i,e,t)=>{i.fillStyle="#4f6b80",i.fillRect(0,0,e,t),Wt(i,e,t,{stains:1,rust:1.2,streaks:1,seed:19})},{repeat:!0,rough:.65,metal:.2}),brick:Bt(256,256,(i,e,t)=>{let n=St(33);i.fillStyle="#5b3a2e",i.fillRect(0,0,e,t);for(let r=0;r<16;r++)for(let s=-1;s<9;s++){let o=n();i.fillStyle=`rgb(${120+o*50|0},${62+o*30|0},${48+o*20|0})`,i.fillRect(s*32+r%2*16+1,r*16+1,30,14)}Wt(i,e,t,{stains:2.5,streaks:2,seed:35})},{repeat:!0,rough:.9}),asphalt:Ul("#bcae98"),paving:(()=>{let i=Bt(512,512,(e,t,n)=>{let r=St(57);e.fillStyle="#ab9686",e.fillRect(0,0,t,n);for(let s=0;s<16;s++)for(let o=0;o<16;o++){let a=r();e.fillStyle=`rgba(${a<.5?"255,255,255":"70,66,60"},${.02+r()*.05})`,e.fillRect(s*32,o*32,32,32)}for(let s=0;s<4e3;s++)e.fillStyle=`rgba(${r()<.5?"255,255,255":"40,38,34"},${r()*.08})`,e.fillRect(r()*t,r()*n,1.5,1.5);Wt(e,t,n,{stains:.5,gum:.35,seed:58});for(let s=0;s<=16;s++)e.fillStyle="rgba(70,68,64,.35)",e.fillRect(s*32-.75,0,1.5,n),e.fillRect(0,s*32-.75,t,1.5)},{repeat:!0,rough:.85});return i.userData.weather=.25,i})(),platSide:en("#8d8981"),white:Je(15000284,{rough:.8}),yellow:Je(14463532,{rough:.75}),canopyRoof:Je(5198162,{rough:.6,metal:.3}),canopyUnder:Je(14276300,{rough:.8}),column:Je(14207370,{rough:.6,metal:.1}),lamp:(()=>{let i=Je(16776175,{emissive:16774364,glow:1.6,rough:.5});return i.userData.clean=!0,i})(),red:Je(10107692,{rough:.7}),dark:Je(789774,{rough:.95})});function Xl(i,e,t,n,r,s,o={}){let a=(o.gauge??1.067)/2+0,l=o.gauge&&o.gauge>1.3?2.4:2;o.ballast!==!1&&Ae(i,e.ballast,gt(t,[[2.2,-.85],[1.45,-.33],[-1.45,-.33],[-2.2,-.85]],s,{s0:n,s1:r,step:3,tile:3}));let c=o.detail!==!1;if(o.sleepers!==!1&&c)for(let u of kn(t,.62,Math.min(n,r)+.3,Math.max(n,r))){let d=bt(l,.16,.24,u.x,s(u.s)-.24,u.z,Tn(u.dx,u.dz));Ae(i,e.sleeper,d)}for(let u of[a,-a])Ae(i,e.rail,gt(t,[[.07,-.17],[.07,-.15],[.012,-.13],[.012,-.04],[-.012,-.04],[-.012,-.13],[-.07,-.15],[-.07,-.17]].map(([d,f])=>[d+u,f]),s,{s0:n,s1:r,step:4,tile:4})),Ae(i,e.head,gt(t,[[.034,-.04],[.034,0],[-.034,0],[-.034,-.04]].map(([d,f])=>[d+u,f]),s,{s0:n,s1:r,step:4,tile:4,closed:!1}));if(o.third&&(Ae(i,e.steel,gt(t,[[.05,-.02],[.05,.12],[-.05,.12],[-.05,-.02]].map(([u,d])=>[u+o.third,d]),s,{s0:n,s1:r,step:4})),Ae(i,e.sleeper,gt(t,[[.16,.2],[.16,.24],[-.14,.24],[-.14,.2]].map(([u,d])=>[u+o.third,d]),s,{s0:n,s1:r,step:4,closed:!0})),c))for(let u of kn(t,5,n+1,r))Ae(i,e.steel,bt(.08,.4,.12,u.x+u.dz*o.third,s(u.s)+.02,u.z-u.dx*o.third,Tn(u.dx,u.dz)))}var Cd=i=>ns(i);function zu(i,e,t,n,r,s,o,a,l){let c=St(41),u=kn(a,o,n,r),d=[];for(let f of u){let h=f.dz,p=-f.dx,y=t.map(S=>{let g=S.project(f.x,f.z);return g.dist<12?(S.at(g.s).x-f.x)*h+(S.at(g.s).z-f.z)*p:NaN}).filter(S=>S===S);if(!y.length)continue;let m=Math.min(...y)-3.1,x=Math.max(...y)+3.1,v=s(f.x)-.4,T=7,b=(S,g)=>new V(f.x+h*S,v+g,f.z+p*S),_=Math.abs(f.x-vo)<yo-2&&a.project(f.x,f.z).dist<12&&s===Cd;for(let S of _?[]:[m,x]){Ae(i,e.galv,bt(.32,T,.22,f.x+h*S,v+T/2,f.z+p*S,Tn(f.dx,f.dz))),Ae(i,e.concDark,bt(.7,.5,.7,f.x+h*S,v+.1,f.z+p*S,Tn(f.dx,f.dz)));for(let g=.6;g<T-.4;g+=.55)Ae(i,e.galv,ai(b(S-.14,g),b(S+.14,g+.5),.018))}for(let S of[T-.15,T-.85])Ae(i,e.galv,ai(b(m,S),b(x,S),.05,5));for(let S=m;S<x-.6;S+=.7)Ae(i,e.galv,ai(b(S,T-.85),b(S+.7,T-.15),.02));d.push(y.map(S=>({x:f.x+h*S,z:f.z+p*S})));for(let S of y)Ae(i,e.galv,ai(b(S+.2,T-.85),b(S+.2,5.95),.03)),Ae(i,e.insul,ai(b(S+.2,6.2),b(S+.2,5.85),.05,6)),Ae(i,e.galv,ai(b(S+.2,5.85),b(S,5.25),.022))}for(let f of t){let h=f.project(a.at(n).x,a.at(n).z).s,p=f.project(a.at(r).x,a.at(r).z).s,y=2.5,m=null,x=null;for(let v=h;v<=p;v+=y){let T=f.at(v),b=s(T.x),_=(v-h)%o/o,S=4*_*(1-_)*.55,g=Math.sin((v-h)/o*Math.PI)*.2,M=f.dir(v),R=M.dz,w=-M.dx,A=new V(T.x+R*g*.3,b+6.35-S,T.z+w*g*.3),P=new V(T.x+R*g,b+5.1,T.z+w*g);m&&(Ae(i,e.wire,ai(m,A,.014,3)),Ae(i,e.copper,ai(x,P,.012,3))),Math.round(v/y)%2===0&&Ae(i,e.wire,ai(A,P,.005,3)),m=A,x=P}}}function I1(i,e,t,n){for(let r of t.platforms){let s=r.slice(0,-1),o=new On(s.map(F=>new Pe(F[0],-F[1]))),a=new Yn(o,{depth:tn-(pn(0)-1.2),bevelEnabled:!1});a.rotateX(-Math.PI/2),a.translate(0,pn(0)-1.2,0);let l=a.attributes.position,c=a.attributes.uv,u=a.attributes.normal;for(let F=0;F<l.count;F++)Math.abs(u.getY(F))>.5?c.setXY(F,l.getX(F)/5,l.getZ(F)/5):c.setXY(F,(l.getX(F)+l.getZ(F))/3,l.getY(F)/3);let d=a.clone(),f=a.clone(),h=(F,U)=>{let G=F.toNonIndexed(),B=G.attributes.position,H=G.attributes.normal,q=G.attributes.uv,ue=[],ne=[],z=[];for(let Se=0;Se<B.count;Se+=3)if(H.getY(Se)>.5===U)for(let ye=0;ye<3;ye++)ue.push(B.getX(Se+ye),B.getY(Se+ye),B.getZ(Se+ye)),ne.push(H.getX(Se+ye),H.getY(Se+ye),H.getZ(Se+ye)),z.push(q.getX(Se+ye),q.getY(Se+ye));let be=new ct;return be.setAttribute("position",new Ne(ue,3)),be.setAttribute("normal",new Ne(ne,3)),be.setAttribute("uv",new Ne(z,2)),be};n.add(new it(h(f,!1),e.platSide));let p=0,y=1,m=0;for(let F=0;F<s.length;F++){let U=s[F],G=s[(F+1)%s.length],B=Math.hypot(G[0]-U[0],G[1]-U[1]);B>p&&(p=B,y=(G[0]-U[0])/B,m=(G[1]-U[1])/B)}let x=0,v=0;for(let F of s)x+=F[0],v+=F[1];x/=s.length,v/=s.length;let T=1e9,b=-1e9,_=1e9,S=-1e9;for(let F of s){let U=(F[0]-x)*y+(F[1]-v)*m,G=-(F[0]-x)*m+(F[1]-v)*y;T=Math.min(T,U),b=Math.max(b,U),_=Math.min(_,G),S=Math.max(S,G)}let g=Tn(y,m),M=(F,U)=>({x:x+y*F-m*U,z:v+m*F+y*U}),R=b-T,w=S-_;for(let F of[_,S]){let U=M((T+b)/2,F-Math.sign(F)*.15),G=M((T+b)/2,F-Math.sign(F)*.9);Ae(i,e.white,bt(.18,.02,R-1,U.x,tn+.01,U.z,g)),Ae(i,e.yellow,bt(.3,.02,R-1,G.x,tn+.012,G.z,g))}let A=F=>{let U=1e9,G=-1e9;for(let B=0;B<s.length;B++){let H=s[B],q=s[(B+1)%s.length],ue=(H[0]-x)*y+(H[1]-v)*m,ne=(q[0]-x)*y+(q[1]-v)*m;if((ue-F)*(ne-F)>0||ue===ne)continue;let z=(F-ue)/(ne-ue),be=-(H[0]-x)*m+(H[1]-v)*y,Se=-(q[0]-x)*m+(q[1]-v)*y,Ie=be+(Se-be)*z;U=Math.min(U,Ie),G=Math.max(G,Ie)}return U<G?[(U+G)/2,G-U]:[(_+S)/2,w]};{let F=[],U=[],G=[],q=(ne,z)=>{let be=M(ne,z);return[be.x,tn,be.z]};for(let ne=T;ne<b-.001;ne+=1.5){let z=Math.min(b,ne+1.5),[be,Se]=A(ne+.01),[Ie,ye]=A(z-.01);for(let De=0;De<6;De++){let Ve=be-Se/2+Se*De/6,Le=be-Se/2+Se*(De+1)/6,We=Ie-ye/2+ye*De/6,Ke=Ie-ye/2+ye*(De+1)/6,oe=[q(ne,Ve),q(z,We),q(z,Ke),q(ne,Le)];for(let me of[0,2,3,0,1,2])F.push(...oe[me]),U.push(0,1,0),G.push(oe[me][0]/5,oe[me][2]/5)}}let ue=new ct;ue.setAttribute("position",new Ne(F,3)),ue.setAttribute("normal",new Ne(U,3)),ue.setAttribute("uv",new Ne(G,2));{let ne=ue.attributes.position,z=new V,be=new V,Se=new V;for(let Ie=0;Ie<ne.count;Ie+=3)z.fromBufferAttribute(ne,Ie),be.fromBufferAttribute(ne,Ie+1),Se.fromBufferAttribute(ne,Ie+2),(be.z-z.z)*(Se.x-z.x)-(be.x-z.x)*(Se.z-z.z)<0&&(ne.setXYZ(Ie+1,Se.x,Se.y,Se.z),ne.setXYZ(Ie+2,be.x,be.y,be.z))}n.add(new it(ue,e.paving))}let P=T+3,O=b-3,C=Tu("#8a725c",10,{roof:!0}),N=4.5;for(let F=P;F<O-.1;F+=N){let U=Math.min(O,F+N),G=(F+U)/2,[B,H]=A(F),[q,ue]=A(U),[ne,z]=A(G),be=M(F,B),Se=M(U,q),Ie=Se.x-be.x,ye=Se.z-be.z,De=Math.hypot(Ie,ye),Ve=Tn(Ie/De,ye/De),Le={x:(be.x+Se.x)/2,z:(be.z+Se.z)/2},We=Math.max(2.5,Math.min(H,ue,z));for(let oe of[-1,1]){let me=(We-.1)/2,we=new Xe(me,.1,De+.05);we.translate(oe*me/2,0,0),we.rotateZ(oe*.07),we.translate(0,tn+3.62,0),Fl(we,2),we.rotateY(Ve),we.translate(Le.x,0,Le.z),Ae(i,C,we);let Ce=Math.cos(Ve)*oe*me,Re=-Math.sin(Ve)*oe*me;Ae(i,e.steel,bt(.1,.38,De+.05,Le.x+Ce,tn+3.7,Le.z+Re,Ve))}Ae(i,e.canopyUnder,bt(We-.4,.04,De+.05,Le.x,tn+3.46,Le.z,Ve));for(let oe of[-We*.22,We*.22]){let me=Math.cos(Ve)*oe,we=-Math.sin(Ve)*oe;Ae(i,e.lamp,bt(.12,.05,1.2,Le.x+me,tn+3.42,Le.z+we,Ve))}let Ke=Math.round((F-P)/N);if(Ke%2===0){let oe=M(F,B);if(Ae(i,e.column,bt(.3,3.4,.3,oe.x,tn+1.7,oe.z,Ve)),Ae(i,e.red,bt(.34,.5,.34,oe.x,tn+.25,oe.z,Ve)),Ae(i,e.steel,bt(H-.6,.25,.2,oe.x,tn+3.35,oe.z,Ve)),Ke%8!==6)for(let me of[-1,1]){let we=A(F+3.2)[0]+me*.45,Ce=M(F+3.2,we),Re=Math.cos(Ve)*me*.2,tt=-Math.sin(Ve)*me*.2;Ae(i,e.red,bt(.42,.08,2.2,Ce.x,tn+.42,Ce.z,Ve)),Ae(i,e.red,bt(.06,.4,2.2,Ce.x-Re,tn+.66,Ce.z-tt,Ve)),Ae(i,e.steel,bt(.3,.38,.06,Ce.x,tn+.19,Ce.z,Ve))}if(Ke%4===2){let me=M(F+2,A(F+2)[0]);Ae(i,e.white,bt(.08,.45,1.8,me.x,tn+2.95,me.z,Ve)),Ae(i,e.dark,bt(.09,.1,1.8,me.x,tn+3.1,me.z,Ve))}Ke%8===4&&Ae(i,e.yellow,bt(.42,1.1,.06,oe.x,tn+1.9,oe.z,Ve))}}}}function D1(i,e,t,n){let r=t.maruA,s=t.maruB,o=At(r,is)-12,a=At(r,rs)+24,l=At(s,is)-12,c=At(s,rs+4)+22,u=new Gn(r.pts.map((y,m)=>{let x=s.at(s.project(y[0],y[1]).s);return[(y[0]+x.x)/2,(y[1]+x.z)/2]})).smooth(1.5,3),d=(y,m)=>{let x=t.riverN.project(y,m),v=t.riverS.project(y,m);return x.lat<.5&&v.lat>-.5},f=()=>nt;for(let[y,m,x]of[[r,o,a],[s,l,c]])Xl(i,e,y,m,x,f,{third:-1.45,gauge:1.435});{let y=u.project(r.at(o).x,r.at(o).z).s,m=u.project(r.at(a).x,r.at(a).z).s;Ae(i,e.ballast,gt(u,[[3.2,-.44],[-3.2,-.44]],()=>nt,{s0:Math.min(y,m),s1:Math.max(y,m),step:2,tile:3}))}{let y=t.riverN,m=y.project(12,-30).s,x=y.project(76,0).s,v=Math.min(m,x),T=Math.max(m,x),b=[],_=[],S=[],g=U=>{let G=y.at(U),B=G.dz,H=-G.dx,q=Math.min(r.project(G.x,G.z).dist,s.project(G.x,G.z).dist),ue=Math.max(1.2,Math.min(13,q-2.2));return[{x:G.x+B*(ue+.8),z:G.z+H*(ue+.8),y:nt-.42},{x:G.x+B*ue,z:G.z+H*ue,y:nt-.42},{x:G.x-B*.05,z:G.z-H*.05,y:4.64}]},M=g(v),R=v;S.push(M[1]);for(let U=v+1.5;U<=T+1e-6;U+=1.5){let G=g(U);for(let B=0;B<2;B++){let H=M[B],q=M[B+1],ue=G[B],ne=G[B+1],z=Math.hypot(q.x-H.x,q.y-H.y,q.z-H.z)/3,be=B?.27:0;b.push(H.x,H.y,H.z,ue.x,ue.y,ue.z,q.x,q.y,q.z,q.x,q.y,q.z,ue.x,ue.y,ue.z,ne.x,ne.y,ne.z),_.push(R/3,be,U/3,be,R/3,be+z,R/3,be+z,U/3,be,U/3,be+z)}S.push(G[1]),M=G,R=U}let w=new ct;if(w.setAttribute("position",new Ne(b,3)),w.setAttribute("uv",new Ne(_,2)),w.computeVertexNormals(),w.attributes.normal.getY(0)<0){let U=w.attributes.position;for(let G=0;G<U.count;G+=3){for(let H of[0,1,2]){let q=U.getComponent(G+1,H);U.setComponent(G+1,H,U.getComponent(G+2,H)),U.setComponent(G+2,H,q)}let B=w.attributes.uv;for(let H of[0,1]){let q=B.getComponent(G+1,H);B.setComponent(G+1,H,B.getComponent(G+2,H)),B.setComponent(G+2,H,q)}}w.computeVertexNormals()}Ae(i,Ed(),w);let A=Je(10132889,{rough:.55,metal:.3}),P=Bt(64,64,(U,G,B)=>{U.clearRect(0,0,G,B),U.strokeStyle="rgba(104,108,106,1)",U.lineWidth=1.3;for(let H=-G;H<G*2;H+=11)U.beginPath(),U.moveTo(H,0),U.lineTo(H+B,B),U.stroke(),U.beginPath(),U.moveTo(H,B),U.lineTo(H+B,0),U.stroke()},{repeat:!0});P.transparent=!0,P.alphaTest=.3,P.side=Ft;let O=[],C=[],N=0;for(let U=0;U+1<S.length;U++){let G=S[U],B=S[U+1],H=Math.hypot(B.x-G.x,B.z-G.z),q=Tn(B.x-G.x,B.z-G.z);for(let be of[1.6,.12])Ae(i,A,bt(.05,.05,H+.02,(G.x+B.x)/2,G.y+be,(G.z+B.z)/2,q));Ae(i,A,bt(.07,1.62,.07,G.x,G.y+.81,G.z));let ue=G.y+.15,ne=G.y+1.58,z=N+H/.45;O.push(G.x,ue,G.z,B.x,ue,B.z,G.x,ne,G.z,G.x,ne,G.z,B.x,ue,B.z,B.x,ne,B.z),C.push(N,0,z,0,N,3.2,N,3.2,z,0,z,3.2),N=z}let F=new ct;F.setAttribute("position",new Ne(O,3)),F.setAttribute("uv",new Ne(C,2)),F.computeVertexNormals(),Ae(i,P,F)}let h=-1,p=-1;for(let y=0;y<u.len;y+=.5){let m=u.at(y);d(m.x,m.z)&&(h<0&&(h=y),p=y)}h-=2.5,p+=2.5;{let T=[[4.4,.12]];for(let b=0;b<=5;b++){let _=b/5*Math.PI/2;T.push([4.4-.4+.4*Math.cos(_),-1.85+.4-.4*Math.sin(_)])}for(let b=0;b<=5;b++){let _=Math.PI/2+b/5*Math.PI/2;T.push([-(4.4-.4)+.4*Math.cos(_),-1.85+.4-.4*Math.sin(_)])}T.push([-4.4,.12]),Ae(i,e.girder,gt(u,[...T].reverse(),()=>nt,{s0:h+.3,s1:p-.3,step:1,tile:3})),Ae(i,e.concDark,gt(u,[[4.3,-.42],[4.3,-.6],[-4.3,-.6],[-4.3,-.42],[4.3,-.42]].reverse(),()=>nt,{s0:h-.9,s1:p+.9,step:2,tile:3}));for(let b of[h,p]){let _=u.at(b),S=u.dir(b),g=1,M=4.4,R=1,w=new On;w.moveTo(-M+g,-R),w.lineTo(M-g,-R),w.absarc(M-g,-R+g,g,-Math.PI/2,0,!1),w.lineTo(M,R-g),w.absarc(M-g,R-g,g,0,Math.PI/2,!1),w.lineTo(-M+g,R),w.absarc(-M+g,R-g,g,Math.PI/2,Math.PI,!1),w.lineTo(-M,-R+g),w.absarc(-M+g,-R+g,g,Math.PI,Math.PI*1.5,!1);let A=new Yn(w,{depth:-.5- -1.85,bevelEnabled:!0,bevelSize:.12,bevelThickness:.12,bevelSegments:3,curveSegments:10});A.rotateX(-Math.PI/2),A.translate(0,nt+-1.85,0),A.rotateY(Tn(S.dx,S.dz)),A.translate(_.x,0,_.z);let P=A.attributes.uv;for(let O=0;O<P.count;O++)P.setXY(O,P.getX(O)/3,P.getY(O)/3);Ae(i,e.girder,A.toNonIndexed())}for(let b of[h+.4,p-.4]){let _=u.at(b),S=u.dir(b),g=nt+-1.85-.12;Ae(i,e.concDark,bt(9,g-It+1.5,1.8,_.x,(g+It-1.5)/2,_.z,Tn(S.dx,S.dz)+Math.PI/2))}}for(let y of[4.5,-4.5]){let m=u.offset(y,1),x=h-14,v=m.project(u.at(x).x,u.at(x).z).s,T=m.project(u.at(p).x,u.at(p).z).s;for(let _ of[1.05,.55])Ae(i,e.fence,gt(m,[[.025,_-.025],[.025,_+.025],[-.025,_+.025],[-.025,_-.025]],f,{s0:v,s1:T,step:3,closed:!0}));for(let _ of kn(m,2,v,T))Ae(i,e.fence,bt(.05,1.1,.05,_.x,nt+.55-.4,_.z));let b=m.project(u.at(h+.3).x,u.at(h+.3).z).s;Ae(i,e.concDark,gt(m,[[.25,-.4],[.25,0],[-.25,0],[-.25,-.4]],()=>nt-.35,{s0:v,s1:Math.min(T,b),step:3})),Ae(i,e.girder,gt(m,[[.16,-.1],[.16,.05],[-.16,.05],[-.16,-.1]],()=>nt+.12,{s0:Math.min(T,b),s1:T,step:2}))}{let y=Wl(t),m=t.riverS,x=en("#8a867e"),v=Hn,T=(g,M)=>m.project(g,M).lat<dr+.35,b=(g,M,R,w,A=dr+.4,P=dr-3)=>{let O=m.at((g+M)/2),C=m.dir((g+M)/2),N=C.dz,F=-C.dx,U=(A+P)/2;Ae(i,x,bt(Math.abs(A-P),w-R,M-g,O.x+N*U,(R+w)/2,O.z+F*U,Tn(C.dx,C.dz)))},_=pn(m.at(y.h0).x)-.6;b(y.h0-1.2,y.h0,nt-.9,nt+v),b(y.h1,y.h1+1.2,nt-.9,nt+v),b(y.p0-.1,y.p1+.1,nt-.9,nt+v,dr+.2,dr-2.5),b(y.h0-1.2,y.h1+1.2,nt+v,Math.max(_,nt+v+.6)+.5);let S=26;for(let g of[r,s]){for(let A of[-Vn,Vn]){let P=y.cross(g,A)-.2;for(let O of[[[A,nt-.7],[A,nt+v]],[[A,nt+v],[A,nt-.7]]])Ae(i,e.dark,gt(g,O,()=>0,{s0:P,s1:P+S,step:1}))}let M=y.cross(g,0);for(let[A,P]of[[nt+v,!1],[nt-.47,!0]]){let O=[],C=M-6;for(let F=C;F<M+S;F+=.5)for(let U=-Vn;U<Vn-.001;U+=Vn/6){let G=(ue,ne)=>{let z=g.at(ue);return[z.x+z.dz*ne,z.z-z.dx*ne]},B=[G(F,U),G(F+.5,U),G(F+.5,U+Vn/6),G(F,U+Vn/6)];if(!B.every(([ue,ne])=>T(ue,ne)))continue;let H=B.map(([ue,ne])=>[ue,A,ne]),q=P?[0,3,2,0,2,1]:[0,1,2,0,2,3];for(let ue of q)O.push(...H[ue]);for(let ue of[...q].reverse())O.push(...H[ue])}let N=new ct;N.setAttribute("position",new Ne(O,3)),N.computeVertexNormals(),Ae(i,e.dark,N)}let R=g.at(M+S),w=g.dir(M+S);Ae(i,e.dark,bt(2*Vn,v+1,.3,R.x,nt-.7+(v+1)/2,R.z,Tn(w.dx,w.dz)))}}{let y=t.sotobori,m=y.offset(-sn,1),x=en("#2b2926",!1),v=en("#a29d94"),T=(C,N)=>t.sbY(C,N),b=(C,N)=>{let F=r.project(C,N),U=s.project(C,N);return Math.min(Math.abs(F.lat),Math.abs(U.lat))>2.6||F.dist>30},_=m.project(-8,-40).s,S=m.project(76,22).s,g=-1,M=-1;for(let C=_;C<S;C+=1){let N=m.at(C),F=m.dir(C),U=Tn(F.dx,F.dz)+Math.PI/2;if(N.x<14)continue;let G=b(N.x,N.z);G||(g<0&&(g=C),M=C);let B=r.project(N.x,N.z),H=s.project(N.x,N.z);if(!(B.lat<12&&H.lat>-12&&B.dist<30))continue;let ue=G?nt-.6:nt+Hn+.2,ne=T(N.x,N.z);Ae(i,v,bt(1.05,ne+.2-ue,.7,N.x,(ne+.2+ue)/2,N.z,U))}if(g>=0){let C=y.project(m.at(g).x,m.at(g).z).s-3,N=y.project(m.at(M).x,m.at(M).z).s+3;for(let F of[[[-sn,nt+Hn+.2],[sn,nt+Hn+.2]],[[sn,nt+Hn+.2],[-sn,nt+Hn+.2]]])Ae(i,x,gt(y,F,()=>0,{s0:C,s1:N,step:1}));for(let F of[[[sn,nt+Hn+.3],[sn,nt-.7]],[[sn,nt-.7],[sn,nt+Hn+.3]]])Ae(i,x,gt(y,F,()=>0,{s0:C,s1:N,step:1}))}for(let[C,N]of[[r,-4.9],[s,4.9]]){let F=-1,U=-1;for(let G=0;G<C.len;G+=.5){let B=C.at(G),H={x:B.x+B.dz*N,z:B.z-B.dx*N};if(H.x<-20||H.x>70)continue;let q=y.project(H.x,H.z);q.lat>-sn-.5&&q.lat<sn+.5&&q.dist<12&&(F<0&&(F=G),U=G)}if(F>=0){let G=[[[N,nt+Hn+.3],[N,nt-.7]],[[N,nt-.7],[N,nt+Hn+.3]]];N<0&&G.reverse(),Ae(i,x,gt(C,G[0],()=>0,{s0:F,s1:U+1,step:1})),Ae(i,v,gt(C,G[1],()=>0,{s0:F,s1:U+1,step:1,tile:3}))}}let R=Je(14869212,{rough:.5,metal:.3}),w=y.offset(-sn+.25,1),A=w.project(-8,-40).s,P=w.project(76,22).s,O=C=>{let N=w.at(C);return N.x>-15&&N.x<85?T(N.x,N.z):n(N.x,N.z)};Ae(i,v,gt(w,[[.15,0],[.15,.45],[-.15,.45],[-.15,0],[.15,0]],O,{s0:A,s1:P,step:1.5,tile:3}));for(let C of[1.15,.8])Ae(i,R,gt(w,[[.035,C-.035],[.035,C+.035],[-.035,C+.035],[-.035,C-.035]],O,{s0:A,s1:P,step:1.5,closed:!0}));for(let C of kn(w,2,A,P))Ae(i,R,bt(.07,.75,.07,C.x,O(C.s)+.45+.37,C.z))}}function N1(i,e,t){let n=t.sobuA,r=t.sobuB,s=new Gn(n.pts.map(d=>{let f=r.at(r.project(d[0],d[1]).s);return[(d[0]+f.x)/2,(d[1]+f.z)/2]})).smooth(2,3),o=d=>ns(s.at(d).x),a=At(s,196),l=At(s,640);Ae(i,e.blue,gt(s,[[4.4,-.6],[4.4,-2.6],[-4.4,-2.6],[-4.4,-.6],[4.4,-.6]].reverse(),o,{s0:a,s1:At(s,262),step:2,tile:3}));let c=At(s,vo-yo),u=At(s,vo+yo);Ae(i,e.concDark,gt(s,[[4.4,-.6],[4.4,-1.9],[-4.4,-1.9],[-4.4,-.6],[4.4,-.6]].reverse(),o,{s0:At(s,262),s1:c,step:3,tile:3})),Ae(i,e.concDark,gt(s,[[4.4,-.6],[4.4,-1.9],[-4.4,-1.9],[-4.4,-.6],[4.4,-.6]].reverse(),o,{s0:u,s1:l,step:3,tile:3})),Ae(i,e.concDark,gt(s,[[3.9,-.6],[3.9,-1.2],[-3.9,-1.2],[-3.9,-.6],[3.9,-.6]].reverse(),o,{s0:c,s1:u,step:3,tile:3}));for(let d of[4.5,-4.5])for(let[f,h]of[[a,c],[u,l]])Ae(i,e.concDark,gt(s.offset(d,2),[[.15,-.6],[.15,.9],[-.15,.9],[-.15,-.6],[.15,-.6]].reverse(),o,{s0:f,s1:h,step:3,tile:3}));for(let d of kn(s,16,At(s,262),l)){if(Math.abs(d.x-vo)<yo+3)continue;let f=o(d.s)-2.6;Ae(i,e.concDark,bt(8,f-3,1.6,d.x,(f+3)/2,d.z,Tn(d.dx,d.dz)+Math.PI/2))}{let d=At(s,vo),f=yo,h=o(d),p=4.25,y=s.at(d-f),m=s.at(d+f),x=(m.x-y.x)/(2*f),v=(m.z-y.z)/(2*f),T=v,b=-x,_=(O,C,N)=>new V(y.x+x*2*f*O+T*C,h+N,y.z+v*2*f*O+b*C),S=new V(T,0,b),g=e.archGreen,M=O=>4*O*(1-O),R=O=>.4+6.3*M(O),w=O=>.4+1.5+7.6*M(O),A=16;for(let O of[p,-p]){Ae(i,g,Sn(_(-.012,O,-.8),_(1.012,O,-.8),.6,2.4,S)),Ae(i,g,Sn(_(-.012,O,.42),_(1.012,O,.42),.85,.1,S));for(let C=0;C<=A*2;C++){let N=C/(A*2);Ae(i,g,Sn(_(N,O+Math.sign(O)*.33,-1.95),_(N,O+Math.sign(O)*.33,.35),.12,.08,S))}for(let C=0;C<A;C++){let N=C/A,F=(C+1)/A;Ae(i,g,Sn(_(N,O,w(N)),_(F,O,w(F)),.62,.62,S)),Ae(i,g,Sn(_(N,O,R(N)),_(F,O,R(F)),.58,.55,S));let[U,G]=C%2?[N,F]:[F,N];Ae(i,g,Sn(_(U,O,w(U)-.2),_(G,O,R(G)+.2),.32,.22,S)),C>0&&Ae(i,g,Sn(_(N,O,R(N)),_(N,O,w(N)),.36,.26,S)),C>0&&Ae(i,g,Sn(_(N,O,.45),_(N,O,R(N)-.2),.22,.18,S))}for(let C of[0,1])Ae(i,g,Sn(_(C,O,-.6),_(C,O,w(C)+.3),.8,.9,S))}for(let O=1;O<A;O++){let C=O/A,N=(O+1)/A;R(C)<5.6||(Ae(i,g,Sn(_(C,p,w(C)),_(C,-p,w(C)),.4,.45,S.clone().set(x,0,v))),Ae(i,g,Sn(_(C,p,R(C)),_(C,-p,R(C)),.3,.35,S.clone().set(x,0,v))),R(N)>=5.6&&(Ae(i,g,Sn(_(C,p,w(C)),_(N,-p,w(N)),.2,.18,S.clone().set(x,0,v))),Ae(i,g,Sn(_(C,-p,w(C)),_(N,p,w(N)),.2,.18,S.clone().set(x,0,v)))))}for(let O of[3/A,1-3/A]){let C=new V(x,0,v);Ae(i,g,Sn(_(O,p,R(O)-.6),_(O,-p,R(O)-.6),.35,1.1,C));for(let N of[p,-p])Ae(i,g,Sn(_(O,N,R(O)-2.2),_(O,N-Math.sign(N)*1.6,R(O)-.6),.25,.2,C))}for(let O=0;O<=A;O++){let C=O/A;Ae(i,g,Sn(_(C,p,-1.4),_(C,-p,-1.4),.3,1,new V(x,0,v)))}let P=en("#8f877b",!1);for(let[O,C]of[[0,-1],[1,1]]){let N=_(O,0,0),F=Tn(x,v)+Math.PI/2,U=N.x+x*C*1.6,G=N.z+v*C*1.6;Ae(i,P,bt(11.2,h-2.6,4.4,U,(h-2.6)/2,G,F)),Ae(i,P,bt(11.8,.5,5,U,h-2.6+.1,G,F))}}for(let d of[n,r])Xl(i,e,d,At(d,60),At(d,640),f=>ns(d.at(f).x),{detail:!0});{let d=At(s,70),f=At(s,196);Ae(i,e.concDark,gt(s,[[4.4,-.6],[4.4,-1.7],[-4.4,-1.7],[-4.4,-.6],[4.4,-.6]].reverse(),o,{s0:d,s1:f,step:2,tile:3}));for(let h of[4.5,-4.5])Ae(i,e.concDark,gt(s.offset(h,2),[[.15,-.6],[.15,.9],[-.15,.9],[-.15,-.6],[.15,-.6]].reverse(),o,{s0:d,s1:f,step:3,tile:3}));for(let h of kn(s,14,d+10,f-4)){let p=o(h.s)-1.7,y=pn(h.x)-1;p-y>.5&&Ae(i,e.concDark,bt(1.4,p-y,1.4,h.x,(p+y)/2,h.z))}}}function Pd(i,e,t,n,r,s,o=1.5){let a=t/2,l=(a*a+r*r)/(2*r),c=n+r-l,u=new On;u.moveTo(-i/2,0),u.lineTo(-t/2,0),u.lineTo(-t/2,n),u.absarc(0,c,l,Math.atan2(n-c,-a),Math.atan2(n-c,a),!0),u.lineTo(t/2,0),u.lineTo(i/2,0),u.lineTo(i/2,e),u.lineTo(-i/2,e),u.closePath();let d=new Yn(u,{depth:s,bevelEnabled:!1,curveSegments:12});d.translate(0,0,-s/2);let f=d.attributes.position,h=d.attributes.uv,p=d.attributes.normal;for(let y=0;y<f.count;y++){let m=Math.abs(p.getZ(y));h.setXY(y,(m>.5?f.getX(y):f.getX(y)+f.getZ(y))/o,f.getY(y)/o)}return d}var Cn=(i,e,t,n,r)=>(i.rotateY(r),i.translate(e,t,n),i);function L1(i,e,t,n){let r=new Gn(t.chuoN.pts.map(d=>{let f=t.chuoS.at(t.chuoS.project(d[0],d[1]).s);return[(d[0]+f.x)/2,(d[1]+f.z)/2]})).smooth(2,3),s=d=>pn(r.at(d).x),o=At(r,300),a=At(r,560),l=en("#9a9286",!1),c=Je(2827810,{rough:.8});Ae(i,e.brick,gt(r,[[5.2,-.4],[5.2,-1.2],[-5.2,-1.2],[-5.2,-.4],[5.2,-.4]].reverse(),s,{s0:o,s1:a,step:3,tile:4}));let u=10.5;for(let d of kn(r,u,o+u/2,a-u/2)){let f=s(d.s)-1.2,h=Math.min(n(d.x,d.z),f-4)-.3,p=f-h,y=Tn(d.dx,d.dz)+Math.PI/2;for(let m of[5.3,-5.3]){let x=d.x+d.dz*m,v=d.z-d.dx*m;Ae(i,e.brick,Cn(Pd(u,p,7.2,Math.min(p-1,5.4)-3.6,3.6,.9),x,h,v,y)),Ae(i,c,Cn(new Xe(7.2,Math.min(p-1,5.4),.2),x-d.dz*Math.sign(m)*.6,h+Math.min(p-1,5.4)/2,v+d.dx*Math.sign(m)*.6,y)),Ae(i,e.brick,Cn(new Xe(1.2,p,.5),x+d.dx*u/2+d.dz*Math.sign(m)*.35,h+p/2,v+d.dz*u/2-d.dx*Math.sign(m)*.35,y)),Ae(i,l,Cn(new Xe(u,.25,1.1),x,h+Math.min(p-1,5.4)-3.6,v,y)),Ae(i,l,Cn(new Xe(u,.4,1.3),x,f-.1,v,y))}}}function U1(i,e,t){let n=[[299,136],[289,158],[293,162],[301,168],[304,170],[314,147],[311,144],[303,139]],r=0,s=0;for(let _ of n)r+=_[0],s+=_[1];r/=n.length,s/=n.length;let o=-10/26,a=24/26,l=a,c=-o,u=4.9,d=34,f=15,h=Math.atan2(o,a),p=en("#8a8172",!1),y=en("#a39b8e",!1),m=(_,S)=>({x:r+o*_+l*S,z:s+a*_+c*S}),x=m(0,0);Ae(i,p,Cn(new Xe(f,1.1,d),x.x,u-.6,x.z,h)),Ae(i,Je(14473940,{map:"asphalt_02",rough:.9}),Cn(new Xe(f-5,.12,d),x.x,u,x.z,h));let v=24,T=2.6,b=It+.4;for(let _ of[-1,1]){let S=_*(f/2-.3),g=m(0,S);Ae(i,p,Cn(Pd(v+6,u-.1-(It-.5),v,b-(It-.5),T,.6,1.2),g.x,It-.5,g.z,h+Math.PI/2));for(let M=0;M<=14;M++){let R=M/14,w=-v/2+v*R,A=b+T*(1-Math.pow(2*R-1,2)),P=m(w,S+_*.05);Ae(i,y,Cn(new Xe(.65,.5,1.9),P.x,A+.25,P.z,h))}for(let M=-d/2+.6;M<=d/2-.6;M+=1.1){let R=m(M,S);Ae(i,y,Cn(new Xe(.3,.8,.3),R.x,u+.4,R.z,h))}{let M=m(0,S);Ae(i,y,Cn(new Xe(.4,.22,d),M.x,u+.9,M.z,h))}for(let M of[-d/2+1,d/2-1]){let R=m(M,S);Ae(i,y,Cn(new Xe(1,1.5,1),R.x,u+.75,R.z,h));let w=new Xt(.07,.1,3.4,8);w.translate(R.x,u+1.5+1.7,R.z),Ae(i,e.steel,w)}}{let _=[],S=[];for(let R=0;R<=16;R++){let w=R/16,A=-v/2+v*w,P=b+T*(1-Math.pow(2*w-1,2));for(let O of[-f/2+.3,f/2-.3]){let C=m(A,O);_.push(C.x,P,C.z)}}for(let R=0;R<16;R++){let w=R*2;S.push(w,w+2,w+1,w+1,w+2,w+3)}let M=new ct;M.setAttribute("position",new Ne(_,3)),M.setIndex(S),M.computeVertexNormals(),M.attributes.normal.getY(0)>0&&(M.setIndex(S.map((R,w)=>S[w-w%3+[0,2,1][w%3]])),M.computeVertexNormals()),Ae(i,p,M.toNonIndexed())}for(let[_,S]of[[[290,131],[283,154]],[[318,149],[309,175]]]){let g=Math.hypot(S[0]-_[0],S[1]-_[1]),M=(_[0]+S[0])/2,R=(_[1]+S[1])/2,w=Math.atan2(S[0]-_[0],S[1]-_[1]);Ae(i,e.blue,Cn(new Xe(2.6,1.1,g+4),M,4.2,R,w));for(let A of[-1.2,1.2]){let P=new Xt(.35,.35,g+4,10);P.rotateX(Math.PI/2),Ae(i,e.galv,Cn(P,M+Math.cos(w)*A,5.1,R-Math.sin(w)*A,w))}}}function F1(i,e,t){let n=(c,u,d)=>(f,h,p,y,m,x=0)=>{h.translate(p,y,m),Cn(h,c,0,u,d),x&&Fl(h,x),Ae(i,f,h)},r=(c,u)=>{let d=c.dir(At(c,u));return Tn(d.dx,d.dz)},s=(c,u,d)=>{let f=c.at(At(c,d)),h=u.at(At(u,d));return{x:(f.x+h.x)/2,z:(f.z+h.z)/2,gap:Math.hypot(h.x-f.x,h.z-f.z)}},o=Je(15658213,{rough:.7}),a=(c,u)=>Bt(128,128,(d,f,h)=>{d.fillStyle=c,d.fillRect(0,0,f,h),Wt(d,f,h,{streaks:1.1,stains:.7,rust:.35,seed:u})},{repeat:!0,rough:.85}),l=Je(1843750,{rough:.15,metal:.4});{let c=s(t.sobuB,t.chuoS,45),u=r(t.chuoS,45)+Math.PI/2,d=n(c.x,c.z,u),f=Bt(128,128,(R,w,A)=>{R.fillStyle="#e9e7e0",R.fillRect(0,0,w,A);for(let P=0;P<A;P+=16)R.fillStyle="rgba(0,0,0,.22)",R.fillRect(0,P,w,1.6),R.fillStyle="rgba(0,0,0,.06)",R.fillRect(0,P+1.6,w,3),R.fillStyle="rgba(255,255,255,.3)",R.fillRect(0,P+5,w,1);Wt(R,w,A,{streaks:.5,stains:.3,seed:91})},{repeat:!0,rough:.85}),h=a("#c9c7c0",92),p=Je(13350536,{rough:.8}),y=Tu("#7d7f7c",10,{roof:!0}),m=8,x=5.6,v=9.2,T=5.8,b=1.8,_=tn,S=new Xe(m,v-T,x);{let R=S.attributes.position,w=S.attributes.uv;for(let A=0;A<R.count;A++)w.setXY(A,(R.getX(A)+R.getZ(A))/4.2,(R.getY(A)+v-T)/3.1*1.6)}d(f,S,0,_+(v+T)/2,0),d(h,new Xe(m-.1,T,x-.1),0,_+T/2,0,3),d(o,new Xe(m+.3,.32,x+.3),0,_+T,0),d(o,new Xe(m+.24,.22,x+.24),0,_+v-.05,0);for(let R of[-1,1])for(let w of[-1,1])d(o,new Xe(.32,v-T,.32),R*(m/2-.1),_+(v+T)/2,w*(x/2-.1));for(let R of[-1,1])d(o,new Xe(.26,v-T,.1),0,_+(v+T)/2,R*(x/2+.04));let g=Math.atan2(b,m/2),M=Math.hypot(b,m/2);for(let R of[-1,1]){let w=R*x/2,A=m/2,P=R>0?[-A,0,w,A,0,w,0,b,w]:[A,0,w,-A,0,w,0,b,w],O=new ct;O.setAttribute("position",new Ne(P,3)),O.computeVertexNormals(),O.setAttribute("uv",new Ne([0,0,m/4.2,0,m/8.4,b/3.1*1.6],2)),d(f,O,0,_+v,0);for(let C of[-1,1]){let N=new Xe(M+.35,.3,.16);N.rotateZ(-C*g),d(o,N,C*m/4,_+v+b/2+.12,w+R*.1)}d(o,new Xe(.24,b-.3,.06),0,_+v+(b-.3)/2,w+R*.03)}for(let R of[-1,1]){let w=new Xe(M+.45,.09,x+.9);w.translate(R*(M+.45)/2,0,0),w.rotateZ(-R*g),Fl(w,2),d(y,w,0,_+v+b+.2,0)}d(o,new Xe(.18,.16,x+.95),0,_+v+b+.25,0),d(p,new Xe(1.1,1.7,.05),-m/2+1.5,_+T-1.5,x/2+.03),d(l,new Xe(1,2.1,.05),m/2-1.6,_+1.05,x/2+.03);for(let R of[-1,1])d(l,new Xe(.05,.5,.9),R*(m/2+.03),_+T-1.2,0)}{let u=s(t.chuoN,t.sobuA,70),d=r(t.chuoN,70),f=n(u.x,u.z,d),h=pn(70)-.25,p=Math.max(3.2,Math.min(5.2,u.gap-3.6)),y=8,m=2.9,x=2.8,v=a("#dbd8cf",93),T=a("#8f8d88",94);f(v,new Xe(p,m+x,y),0,h+(m+x)/2,0,2.5),f(v,new Xe(p+.9,.28,y+.9),0,h+m+x+.14,0,2.5),f(T,new Xe(p+.94,.1,y+.94),0,h+m+x+.02,0,2.5);let b=h+m+1.55;f(l,new Xe(.06,1.3,y-1),p/2+.02,b,0);for(let _ of[-1,1])f(l,new Xe(p-.8,1.3,.06),0,b,_*(y/2+.02));for(let _=-y/2+.5;_<=y/2-.5+1e-6;_+=1.1)f(o,new Xe(.1,1.32,.1),p/2+.04,b,_);for(let _ of[-1,1])for(let S=-p/2+.4;S<=p/2-.4+1e-6;S+=1.1)f(o,new Xe(.1,1.32,.1),S,b,_*(y/2+.04));f(v,new Xe(p+1.2,.14,y+1.2),0,h+m,0,2.5),f(l,new Xe(.06,1.1,1.8),p/2+.02,h+1.7,-1.6),f(l,new Xe(.06,1.1,1.2),p/2+.02,h+1.7,1.4),f(T,new Xe(.9,2.05,.06),-p/2+1.1,h+1.03,-y/2-.03),f(l,new Xe(1.2,.9,.06),p/2-1.1,h+1.8,-y/2-.03);for(let _ of[-3.2,.1])f(e.galv,new Xe(.32,.6,.85),p/2+.2,h+.5+(_>0?m+.2:0),_,1);for(let _ of[-2,1.5])f(e.galv,new Xe(.8,.65,1),-p/4,h+m+x+.6,_,1)}{let u=s(t.sobuB,t.chuoS,58),d=r(t.chuoS,58),f=n(u.x,u.z,d),h=tn,p=Math.max(2.6,Math.min(4,u.gap-4.4)),y=7,m=3.4,x=a("#d8d5cc",95);f(x,new Xe(p,m,y),0,h+m/2,0,2.5),f(x,new Xe(p+1.4,.3,y+1.6),0,h+m+.15,0,2.5),f(l,new Xe(.06,1.2,y-1.4),p/2+.02,h+1.9,0);for(let v=-y/2+.7;v<=y/2-.7+1e-6;v+=1.4)f(o,new Xe(.1,1.22,.1),p/2+.04,h+1.9,v);f(l,new Xe(p-.8,1.2,.06),0,h+1.9,-y/2-.02)}}function Id(i,e){let t=new Rt,n=new Map,r=P1(),s=o=>a=>pn(o.at(a).x);for(let o of[i.chuoN,i.chuoS])Xl(n,r,o,At(o,-140),At(o,560),s(o),{detail:!0});for(let o of[i.sobuA,i.sobuB])Xl(n,r,o,At(o,-140),At(o,62),s(o));I1(n,r,i,t),F1(n,r,i),zu(n,r,[i.chuoN,i.sobuA,i.sobuB,i.chuoS],At(i.chuoN,-130),At(i.chuoN,62),o=>pn(o),48,i.chuoN,"beam"),zu(n,r,[i.chuoN,i.chuoS],At(i.chuoN,100),At(i.chuoN,520),o=>pn(o),50,i.chuoN,"beam"),zu(n,r,[i.sobuA,i.sobuB],At(i.sobuA,100),At(i.sobuA,600),Cd,50,i.sobuA,"beam"),D1(n,r,i,e),N1(n,r,i),L1(n,r,i,e),U1(n,r,i);{let o=Hl(i),a=i.riverS.offset(h=>-(o(h)+.3),1),l=a.project(-30,8).s,c=a.project(210,110).s,u=Je(4016964,{rough:.6,metal:.35}),d=h=>pn(a.at(h).x)-.55;Ae(n,r.concDark,gt(a,[[.2,0],[.2,.35],[-.2,.35],[-.2,0]],d,{s0:l,s1:c,step:3,tile:2}));for(let h of[1.15,.75])Ae(n,u,gt(a,[[.03,h-.03],[.03,h+.03],[-.03,h+.03],[-.03,h-.03]],d,{s0:l,s1:c,step:3}));for(let h of kn(a,1.8,l,c))Ae(n,u,bt(.05,1.15,.05,h.x,d(h.s)+.35+.4,h.z));let f=Je(9212047,{rough:.45,metal:.55});for(let h of kn(a,44,l+10,c)){let p=d(h.s),y=new Xt(.16,.2,8.6,10);y.translate(h.x,p+4.3,h.z),Ae(n,f,y),Ae(n,r.concDark,bt(.9,.6,.9,h.x,p+.2,h.z));let m=i.chuoN.at(i.chuoN.project(h.x,h.z).s);Ae(n,f,ai(new V(h.x,p+7.2,h.z),new V(m.x,p+7.2,m.z),.06,6)),Ae(n,f,ai(new V(h.x,p+5.8,h.z),new V(m.x,p+7.1,m.z),.04,5)),Ae(n,r.galv,bt(.5,.5,.4,h.x,p+2.2,h.z))}}for(let[o,a]of n)Kn(t,o,a,800);return t.traverse(o=>{o instanceof it&&(o.castShadow=!0,o.receiveShadow=!0)}),t}var Gu=["flats","office","tile","panel","old","hotel","grid","band"],Dd={flats:[3.4,3],office:[3.2,3.9],tile:[2.7,3.3],panel:[3,3.1],old:[2.6,3.1],hotel:[2.9,3.05],grid:[3.2,3.8],band:[3.6,3.5]},O1={flats:{lit:.06,blind:.55,depth:1.4},office:{lit:.3,blind:.35,depth:2},tile:{lit:.12,blind:.4,depth:1.3},panel:{lit:.1,blind:.5,depth:1.4},old:{lit:.12,blind:.45,depth:1.3},hotel:{lit:.14,blind:.7,depth:1.6},grid:{lit:.28,blind:.3,depth:2},band:{lit:.22,blind:.4,depth:1.8}},et=512,Ge=et/4;function Nd(i,e){let t=document.createElement("canvas");t.width=t.height=et;let n=document.createElement("canvas");n.width=n.height=et;let r=t.getContext("2d"),s=n.getContext("2d"),o=St(e);s.fillStyle="#fff",s.fillRect(0,0,et,et);let a=(p,y,m,x)=>{let v=o(),T=r.createLinearGradient(0,y,0,y+x);T.addColorStop(0,`rgb(${120+v*30|0},${130+v*30|0},${140+v*28|0})`),T.addColorStop(1,`rgb(${92+v*26|0},${100+v*26|0},${108+v*24|0})`),r.fillStyle=T,r.fillRect(p,y,m,x),o()<.4&&(r.fillStyle=`rgba(232,228,216,${.5+o()*.3})`,r.fillRect(p,y,m,x*(.15+o()*.5))),s.fillStyle="#000",s.fillRect(p,y,m,x)},l=(p,y,m,x,v)=>{r.fillStyle=v,r.fillRect(p,y,m,x),s.fillStyle="#fff",s.fillRect(p,y,m,x)},c=(p,y)=>{for(let m=0;m<p;m++)r.fillStyle=`rgba(${o()<.5?"0,0,0":"255,255,255"},${o()*y})`,r.fillRect(o()*et,o()*et,2,2)},u=o()<.5?"#b4b8bb":"#8a8e90";if(i==="flats"){r.fillStyle="#ebe8e1",r.fillRect(0,0,et,et),c(1200,.03);let p=e%2===0;for(let y=0;y<4;y++){let m=y*Ge;r.fillStyle="#7d8288",r.fillRect(0,m+8,et,Ge-44);for(let x=0;x<4;x++){let v=x*Ge;a(v+12,m+14,Ge-24,Ge-62),l(v+Ge/2-2,m+14,4,Ge-62,u),l(v+12,m+12,Ge-24,3,u),l(v,m+8,7,Ge-40,"#d9d6ce")}if(p){r.fillStyle="rgba(168,184,196,.85)",r.fillRect(0,m+Ge-38,et,32);for(let x=0;x<8;x++)r.fillStyle="#c8ccd0",r.fillRect(x*Ge/2,m+Ge-38,2,32);r.fillStyle="#d4d8dc",r.fillRect(0,m+Ge-40,et,4)}else{r.fillStyle="#f2f0ea",r.fillRect(0,m+Ge-38,et,32),r.fillStyle="rgba(0,0,0,.06)";for(let x=0;x<4;x++)r.fillRect(x*Ge,m+Ge-38,1.5,32)}r.fillStyle="rgba(0,0,0,.2)",r.fillRect(0,m+Ge-38,et,3),r.fillStyle="rgba(0,0,0,.28)",r.fillRect(0,m+Ge-5,et,5);for(let x=0;x<4;x++)o()<.5&&(r.fillStyle="#d2d0c8",r.fillRect(x*Ge+Ge-48,m+Ge-60,34,22),r.fillStyle="#9a9892",r.fillRect(x*Ge+Ge-44,m+Ge-56,14,14))}}else if(i==="office"){r.fillStyle="#e2e0da",r.fillRect(0,0,et,et),c(1e3,.03);for(let p=0;p<4;p++){let y=p*Ge,m=y+Ge*.3,x=Ge*.5;for(let v=0;v<16;v++)r.fillStyle="rgba(0,0,0,.07)",r.fillRect(v*Ge/4,y,1.5,m-y-4),r.fillRect(v*Ge/4,m+x+4,1.5,y+Ge-m-x-4);l(0,m-4,et,x+8,u);for(let v=0;v<8;v++)a(v*Ge/2+3,m+2,Ge/2-6,x-4);r.fillStyle="rgba(0,0,0,.25)",r.fillRect(0,m-4,et,4),r.fillStyle="rgba(255,255,255,.3)",r.fillRect(0,m+x+4,et,3)}}else if(i==="tile"){r.fillStyle="#d6ccba",r.fillRect(0,0,et,et);for(let p=0;p<et;p+=4)r.fillStyle="rgba(0,0,0,.06)",r.fillRect(0,p,et,1);for(let p=0;p<et;p+=4)for(let y=p/4%2*5;y<et;y+=10)r.fillStyle="rgba(0,0,0,.035)",r.fillRect(y,p,1,4);for(let p=0;p<3e3;p++){let y=o();r.fillStyle=`rgba(${y<.5?"90,70,50":"255,250,240"},${o()*.06})`,r.fillRect(o()*et,(o()*et/4|0)*4,9,3)}for(let p=0;p<4;p++){let y=p*Ge,m=y+Ge*.26,x=Ge*.5;for(let v=0;v<4;v++){let T=Ge*.7,b=v*Ge+(Ge-T)/2;l(b-4,m-4,T+8,x+8,u),a(b,m,T/2-2,x*.78),a(b+T/2+2,m,T/2-2,x*.78),a(b,m+x*.82,T,x*.18),r.fillStyle="rgba(20,22,24,.4)",r.fillRect(b,m,T,5),r.fillStyle="#c8bca6",r.fillRect(b-8,m+x+4,T+16,6)}}}else if(i==="panel"){r.fillStyle="#e4e2e6",r.fillRect(0,0,et,et),c(1500,.035);for(let p=0;p<et;p+=Ge/2)r.fillStyle="rgba(0,0,0,.09)",r.fillRect(p,0,1.5,et);for(let p=0;p<et;p+=Ge/2)r.fillStyle="rgba(0,0,0,.08)",r.fillRect(0,p,et,1.5);for(let p=0;p<4;p++){let y=p*Ge;for(let m=0;m<4;m++){let x=1+(o()<.6?1:0);for(let v=0;v<x;v++){let T=Ge*(.14+o()*.06),b=m*Ge+Ge*(x===1?.43:.18+v*.46)+(o()-.5)*6,_=y+Ge*.16,S=Ge*.68;l(b-3,_-3,T+6,S+6,u),a(b,_,T,S),r.fillStyle="rgba(20,22,24,.35)",r.fillRect(b,_,T,6)}}}}else if(i==="old"){r.fillStyle="#d8d2c6",r.fillRect(0,0,et,et),c(2500,.05);for(let p=0;p<4;p++){let y=p*Ge;for(let m=0;m<4;m++){if(o()<.08)continue;let x=Ge*(.5+o()*.15),v=m*Ge+(Ge-x)/2,T=y+Ge*.24,b=Ge*.48;if(l(v-4,T-4,x+8,b+8,u),a(v,T,x/2-1.5,b),a(v+x/2+1.5,T,x/2-1.5,b),r.fillStyle="rgba(20,22,24,.45)",r.fillRect(v,T,x,b*.14),r.fillStyle="rgba(255,255,255,.35)",r.fillRect(v-6,T+b+4,x+12,4),o()<.35&&(r.fillStyle="#c4c3bd",r.fillRect(v+x+8,T+b*.55,30,20),r.fillStyle="#8a8985",r.fillRect(v+x+10,T+b*.55+4,12,12)),o()<.35){let _=r.createLinearGradient(0,T+b,0,T+b+44);_.addColorStop(0,"rgba(70,66,60,.16)"),_.addColorStop(1,"rgba(70,66,60,0)"),r.fillStyle=_,r.fillRect(v+o()*x,T+b+8,2.5,44)}}r.fillStyle="rgba(60,55,50,.12)",r.fillRect(0,y+Ge-5,et,5)}}else if(i==="hotel"){r.fillStyle="#f0efea",r.fillRect(0,0,et,et),c(900,.025);for(let p=0;p<4;p++){let y=p*Ge;for(let m=0;m<4;m++){let x=Ge*.42,v=m*Ge+(Ge-x)/2,T=y+Ge*.3,b=Ge*.42;l(v-3,T-3,x+6,b+6,"#c0c2c4"),a(v,T,x,b),r.fillStyle="rgba(20,22,24,.35)",r.fillRect(v,T,x,5),r.fillRect(v,T,4,b)}}for(let p=0;p<=4;p+=2)r.fillStyle="rgba(0,0,0,.08)",r.fillRect(p*Ge-3,0,6,et)}else if(i==="grid"){r.fillStyle="#d4d6d8",r.fillRect(0,0,et,et),c(1200,.04);for(let p=0;p<4;p++)for(let y=0;y<4;y++){let m=y*Ge,x=p*Ge;a(m+16,x+14,Ge-32,Ge-40),l(m+Ge/2-2,x+14,4,Ge-40,"#6a6e72"),r.fillStyle="rgba(0,0,0,.4)",r.fillRect(m+16,x+14,Ge-32,6),r.fillRect(m+16,x+14,5,Ge-40),r.fillStyle="rgba(255,255,255,.15)",r.fillRect(m+12,x+Ge-26,Ge-24,4)}}else{r.fillStyle="#eeeeec",r.fillRect(0,0,et,et),c(800,.025);for(let p=0;p<4;p++){let y=p*Ge,m=y+Ge*.22,x=Ge*.6;for(let v=0;v<12;v++)a(v*et/12+2,m,et/12-4,x);for(let v=0;v<=12;v++)l(v*et/12-2,m,4,x,"#9ea4a8");r.fillStyle="rgba(0,0,0,.3)",r.fillRect(0,m,et,8),r.fillStyle="#f6f6f4",r.fillRect(0,y+Ge-14,et,10),r.fillStyle="rgba(0,0,0,.25)",r.fillRect(0,y+Ge-4,et,4)}}Wt(r,et,et,{streaks:i==="old"?.25:i==="tile"?.12:.05,stains:i==="old"?.15:.03,cracks:0,seed:e+3});let d=r.getImageData(0,0,et,et),f=s.getImageData(0,0,et,et).data;for(let p=0;p<et*et;p++)d.data[p*4+3]=128+(f[p*4]>>1);r.putImageData(d,0,0);let h=new Un(t);return h.colorSpace=Ut,h.wrapS=h.wrapT=Vt,h.anisotropy=8,h.name="win:"+i+e,h.premultiplyAlpha=!1,h}function Ld(i){let e=O1[i];return{winBays:4,winStoreys:4,winLit:e.lit,winBlind:e.blind,winDepth:e.depth}}function ku(i){let e=0;for(let t=0;t<i.length-1;t++)e+=i[t][0]*i[t+1][1]-i[t+1][0]*i[t][1];return e/2}var Be=(i,e,t=0)=>Math.abs(Math.sin(i*12.9898+e*78.233+t*37.719)*43758.5453)%1;function Vu(i,e,t,n,r){let s=i.slice(0,-1),o=[],a=l=>(l[0]-e)*n+(l[1]-t)*r;for(let l=0;l<s.length;l++){let c=s[l],u=s[(l+1)%s.length],d=a(c),f=a(u);if(d>=0&&o.push(c),d>=0!=f>=0){let h=d/(d-f);o.push([c[0]+(u[0]-c[0])*h,c[1]+(u[1]-c[1])*h])}}return o.length<3?null:(o.push(o[0]),o)}var ss=[];function B1(i,e){let t=i.g,n=1e9,r=-1e9;for(let u of t){let d=u[0]*e.tx+u[1]*e.tz;n=Math.min(n,d),r=Math.max(r,d)}if(r-n<8.5)return[i];let s=(()=>{let u=7,d=i.key??String(i.id);for(let f=0;f<d.length;f++)u=u*31+d.charCodeAt(f)|0;return u})(),o=[n],a=n,l=0;for(;;){let u=4.5+3*Be(s*.013,l++,140);if(a+u>r-4)break;a+=u,o.push(a)}o.push(r);let c=[];for(let u=0;u<o.length-1;u++){let d=t;if(d=Vu(d,e.tx*o[u],e.tz*o[u],e.tx,e.tz),!d||(d=Vu(d,e.tx*o[u+1],e.tz*o[u+1],-e.tx,-e.tz),!d))continue;let f=Be(s*.017,u,141),h=3.05,p=i.h??10,y=Math.max(6.6,Math.min(p+3.2,p+(f<.3?-h:f<.75?0:f<.92?h:-2*h)));c.push({...i,key:(i.key??"o"+i.id)+"#"+u,g:d,h:y})}return c}function z1(){let i=document.createElement("canvas");i.width=512,i.height=256;let e=i.getContext("2d"),t=St(77),n=["#f2f0ea","#b8312a","#1f4f8a","#e8c330","#2f6a3c","#eeeeee","#d8641f","#3a3a3a"];for(let o=0;o<8;o++){let a=o*64;e.fillStyle=n[o],e.fillRect(a+3,2,58,252),e.strokeStyle="rgba(0,0,0,.4)",e.lineWidth=3,e.strokeRect(a+4,3,56,250);let l=o===0||o===5||o===3?"#2a2a2a":"#f4f2ea";e.fillStyle=l;for(let c=18;c<236;c+=30){let u=3+Math.floor(t()*4);for(let d=0;d<u;d++)t()<.5?e.fillRect(a+14+t()*24,c+t()*18,14+t()*14,3):e.fillRect(a+16+t()*28,c+t()*6,3,10+t()*14)}}let r=new Un(i);r.colorSpace=Ut;let s=new qt({map:r,roughness:.6,side:Ft});return s.userData.weather=.15,s}function G1(){let t=document.createElement("canvas");t.width=512,t.height=384;let n=t.getContext("2d"),r=St(303),s=["#b8312a","#1f4f8a","#2f6a3c","#e8c330","#3a3a3a","#d8641f","#f2f0ea","#6a3a6a"],o=c=>(2-c)*128;{let c=o(0);n.fillStyle="#c8c6c0",n.fillRect(0,c,512,128);for(let u=0;u<4;u++){let d=u*128,f=s[Math.floor(r()*s.length)];n.fillStyle=f,n.fillRect(d+2,c+2,124,22),n.fillStyle=f==="#f2f0ea"||f==="#e8c330"?"#2a2a2a":"#f4f2ea";for(let p=0;p<5+r()*4;p++)n.fillRect(d+10+p*12+r()*3,c+7,8,3),n.fillRect(d+12+p*12,c+9+r()*4,3,8);let h=n.createLinearGradient(0,c+30,0,c+128);h.addColorStop(0,"#8c867a"),h.addColorStop(1,"#5a564e"),n.fillStyle=h,n.fillRect(d+6,c+34,116,90);for(let p=0;p<14;p++)n.fillStyle=`hsl(${r()*360|0},${30+r()*40|0}%,${45+r()*30|0}%)`,n.fillRect(d+10+r()*100,c+60+r()*50,6+r()*10,8+r()*14);if(n.fillStyle="rgba(255,245,225,.5)",n.fillRect(d+6,c+34,116,5),r()<.5){n.fillStyle=f;for(let p=0;p<8;p++)n.fillStyle=p%2?f:"#f2f0ea",n.fillRect(d+6+p*14.5,c+24,14.5,10)}n.fillStyle="#b0b2b4",n.fillRect(d+62,c+34,3,90),n.fillStyle="rgba(255,255,255,.12)",n.fillRect(d+8,c+36,40,86)}}{let c=o(1);n.fillStyle="#c4c8cc",n.fillRect(0,c,512,128);for(let u=0;u<8;u++){let d=u*64,f=n.createLinearGradient(0,c+10,0,c+128);f.addColorStop(0,"#5a5e60"),f.addColorStop(.5,"#8a8274"),f.addColorStop(1,"#4a4844"),n.fillStyle=f,n.fillRect(d+3,c+10,58,116),n.fillStyle="rgba(255,240,210,.55)",n.fillRect(d+3,c+10,58,6),r()<.5&&(n.fillStyle=`rgba(${180+r()*60|0},${170+r()*50|0},${150+r()*40|0},.5)`,n.fillRect(d+8+r()*20,c+70+r()*20,20+r()*20,30)),n.fillStyle="rgba(255,255,255,.12)",n.fillRect(d+3,c+10,58*.4,116)}n.fillStyle="#d0d4d8",n.fillRect(0,c,512,10)}{let c=o(2);n.fillStyle="#b4b2ac",n.fillRect(0,c,512,128);for(let u=0;u<4;u++){let d=u*128,f=r();if(f<.5){n.fillStyle="#a8aaac",n.fillRect(d+6,c+20,116,108);for(let h=c+20;h<c+128;h+=4)n.fillStyle="rgba(0,0,0,.12)",n.fillRect(d+6,h,116,1.5)}else if(f<.8)n.fillStyle="#3a3c3e",n.fillRect(d+40,c+30,44,98),n.fillStyle="#8a8c8e",n.fillRect(d+44,c+34,36,90);else{n.fillStyle="#e8e8e4",n.fillRect(d+30,c+40,34,88),n.fillStyle="#3a6aa8",n.fillRect(d+33,c+44,28,40);for(let h=0;h<6;h++)n.fillStyle=`hsl(${r()*360|0},60%,55%)`,n.fillRect(d+35+h%3*8,c+48+Math.floor(h/3)*14,6,10)}n.fillStyle="rgba(0,0,0,.25)",n.fillRect(d,c+12,128,4)}}let a=new Un(t);a.colorSpace=Ut,a.wrapS=Vt,a.anisotropy=8;let l=new qt({map:a,roughness:.3,metalness:.05,emissive:new He(.2,.18,.15),emissiveMap:a});return l.name="lobby",l.userData.weather=0,l}function k1(i,e,t=!1){let r=document.createElement("canvas");r.width=512,r.height=512;let s=r.getContext("2d"),o=St(e),a=512,l=512,c=l/4,u=()=>{let f=o();return f<.2?`rgb(${160+o()*25|0},${166+o()*25|0},${172+o()*25|0})`:`rgb(${108+f*30|0},${116+f*30|0},${124+f*30|0})`};if(i==="glass"){s.fillStyle="#38434b",s.fillRect(0,0,a,l);for(let f=0;f<4;f++)for(let h=0;h<8;h++){let p=h*a/8,y=f*c,m=o();s.fillStyle=`rgb(${52+m*8|0},${63+m*8|0},${72+m*9|0})`,s.fillRect(p+2,y+3,a/8-4,c-6),o()<.015&&(s.fillStyle="rgba(120,124,120,.25)",s.fillRect(p+2,y+3,a/8-4,(c-6)*(.3+o()*.5)))}for(let f=0;f<4;f++)s.fillStyle="rgb(64,74,82)",s.fillRect(0,f*c+c-6,a,4);if(t)for(let f=0;f<4;f++)s.fillStyle="rgb(112,120,126)",s.fillRect(0,f*c+c-7,a,6),s.fillStyle="rgba(30,34,38,.45)",s.fillRect(0,f*c+c-1,a,2);for(let f=0;f<=8;f++)s.fillStyle="rgb(112,120,126)",s.fillRect(f*a/8-3,0,6,l),s.fillStyle="rgba(30,34,38,.5)",s.fillRect(f*a/8+2,0,2,l)}else if(i==="wood"){let f=e%3===0;if(s.fillStyle="#ddd6c8",s.fillRect(0,0,a,l),f)for(let h=0;h<a;h+=6)s.fillStyle="rgba(0,0,0,.08)",s.fillRect(h,0,2,l),s.fillStyle="rgba(255,255,255,.08)",s.fillRect(h+3,0,1,l);else for(let h=0;h<2500;h++)s.fillStyle=`rgba(${o()<.5?"0,0,0":"255,255,255"},${o()*.06})`,s.fillRect(o()*a,o()*l,3,3);for(let h=0;h<4;h++){let p=h*c;for(let y=0;y<4;y++){let m=y*a/4,x=o();if(x<.35){let v=a/4*.6,T=m+(a/4-v)/2,b=p+c*.3,_=c*.35;s.fillStyle="#b4b6b4",s.fillRect(T-3,b-3,v+6,_+6),s.fillStyle=o()<.5?"#c8ccc8":"#8e969c",s.fillRect(T,b,v,_),s.fillStyle="#a2a4a2",s.fillRect(T+v/2-1.5,b,3,_);for(let g=T+6;g<T+v;g+=8)s.fillStyle="rgba(90,90,88,.5)",s.fillRect(g,b,1.5,_);let S=s.createLinearGradient(0,b+_,0,b+_+50);S.addColorStop(0,"rgba(60,56,50,.22)"),S.addColorStop(1,"rgba(60,56,50,0)"),s.fillStyle=S,s.fillRect(T+o()*v,b+_+4,3,50)}else if(x<.6){let v=a/4*.7,T=m+(a/4-v)/2,b=p+c*.12,_=c*.72;s.fillStyle="#a8aaa8",s.fillRect(T-3,b-3,v+6,_+6),s.fillStyle="#6e767c",s.fillRect(T,b,v,_),o()<.6&&(s.fillStyle="rgba(225,220,205,.85)",s.fillRect(T,b,v*.5,_)),s.fillStyle="#9a9c9a",s.fillRect(T+v/2-1.5,b,3,_)}else x<.7&&(s.fillStyle="#8a8c8a",s.fillRect(m+a/8-8,p+c*.3,16,16))}s.fillStyle="rgba(50,46,40,.18)",s.fillRect(0,p+c-4,a,4)}Wt(s,a,l,{streaks:.35,stains:.22,cracks:f?0:.15,seed:e+3})}else{let f=i==="tile"?"#d8cfbe":i==="old"?"#d2ccbf":i==="flats"?"#e6e3dc":"#dcd9d2";if(s.fillStyle=f,s.fillRect(0,0,a,l),i==="tile"||i==="old")for(let h=0;h<l;h+=6)s.fillStyle="rgba(0,0,0,.05)",s.fillRect(0,h,a,1);for(let h=0;h<1500;h++)s.fillStyle=`rgba(${o()<.5?"0,0,0":"255,255,255"},${o()*.025})`,s.fillRect(o()*a,o()*l,2,2);for(let h=0;h<4;h++){let p=h*c;if(i==="flats"){s.fillStyle="#8c9196",s.fillRect(0,p+6,a,c-40);for(let y=0;y<4;y++){let m=y*a/4;s.fillStyle=u(),s.fillRect(m+14,p+12,a/4-28,c-56),s.fillStyle="rgba(230,230,225,.8)",s.fillRect(m+a/8-2,p+12,4,c-56),o()<.35&&(s.fillStyle="rgba(235,230,215,.85)",s.fillRect(m+14,p+12,(a/4-28)*.5,c-56)),s.fillStyle="#d9d6ce",s.fillRect(m,p+6,6,c-40)}if(e%2===0){s.fillStyle="rgba(176,192,204,.8)",s.fillRect(0,p+c-36,a,32);for(let y=0;y<8;y++)s.fillStyle="rgba(200,206,210,.9)",s.fillRect(y*a/8,p+c-36,2,32);s.fillStyle="#d4d8dc",s.fillRect(0,p+c-38,a,4)}else s.fillStyle="#f0eee8",s.fillRect(0,p+c-36,a,32);s.fillStyle="rgba(0,0,0,.18)",s.fillRect(0,p+c-36,a,3),s.fillStyle="rgba(0,0,0,.25)",s.fillRect(0,p+c-4,a,4);for(let y=0;y<4;y++)o()<.5&&(s.fillStyle="#cfcdc6",s.fillRect(y*a/4+a/4-46,p+c-58,34,22))}else if(i==="office"){let y=p+c*.28,m=c*.5;s.fillStyle="#b8bdc2",s.fillRect(0,y-3,a,m+6);for(let x=0;x<16;x++)s.fillStyle="rgba(0,0,0,.07)",s.fillRect(x*a/16,p,1.5,y-p-3),s.fillRect(x*a/16,y+m+3,1.5,p+c-y-m-3);s.fillStyle="rgba(0,0,0,.06)",s.fillRect(0,p+(y-p)*.5,a,1.5),s.fillStyle="rgba(20,22,24,.4)",s.fillRect(0,y-3,a,8);for(let x=0;x<8;x++)s.fillStyle=u(),s.fillRect(x*a/8+3,y+5,a/8-6,m-5),o()<.3&&(s.fillStyle="rgba(235,232,222,.75)",s.fillRect(x*a/8+3,y,a/8-6,m*(.15+o()*.5)));s.fillStyle="rgba(255,255,255,.12)",s.fillRect(0,y,a,4),s.fillStyle="rgba(60,55,50,.15)",s.fillRect(0,p+c-5,a,5)}else{for(let y=0;y<4;y++){if(i==="old"&&o()<.1)continue;let m=a/4*.58,x=y*a/4+(a/4-m)/2,v=p+c*.24,T=c*.48;if(s.fillStyle="#a9aca9",s.fillRect(x-4,v-4,m+8,T+8),s.fillStyle=u(),s.fillRect(x,v,m,T),s.fillStyle="#b9bcba",s.fillRect(x+m/2-2,v,4,T),s.fillStyle="rgba(20,22,24,.45)",s.fillRect(x,v,m,T*.16),s.fillRect(x,v,m*.06,T),s.fillStyle="rgba(255,255,255,.35)",s.fillRect(x-5,v+T+4,m+10,4),o()<.3&&(s.fillStyle="rgba(235,230,215,.8)",s.fillRect(x,v,m,T*(.2+o()*.5))),o()<.35)s.fillStyle="#c4c3bd",s.fillRect(x+m+8,v+T*.55,30,20),s.fillStyle="#8a8985",s.fillRect(x+m+10,v+T*.55+4,12,12);else if(o()<.25){s.fillStyle="#c9ccce",s.fillRect(x+m+8,v+T*.2,26,T*.7);for(let b=0;b<T*.7;b+=5)s.fillStyle="rgba(60,62,64,.35)",s.fillRect(x+m+8,v+T*.2+b,26,2)}if(i==="old"&&o()<.3){let b=s.createLinearGradient(0,v+T,0,v+T+40);b.addColorStop(0,"rgba(70,68,64,.12)"),b.addColorStop(1,"rgba(70,68,64,0)"),s.fillStyle=b,s.fillRect(x+o()*m,v+T+8,2,40)}}s.fillStyle="rgba(60,55,50,.12)",s.fillRect(0,p+c-5,a,5)}}Wt(s,a,l,{streaks:i==="old"?.25:.08,stains:i==="old"?.15:.04,cracks:0,seed:e+3})}let d=new Un(r);return d.colorSpace=Ut,d.wrapS=d.wrapT=Vt,d.anisotropy=8,d}var V1={glass:[6259844,10269880,12635348,8033960,9085112,5207156,12109004,6851216],office:[14210768,12632771,11843770,13682874,10659498,13025460,12371148,9343636,10261126],flats:[14867661,13944494,12760220,14339768,11707020,9863274,13288118,12634320,9073764,12099724],old:[13944492,12629148,11840670,14208178,10655364,12496534,11975356,10128508,9341574],wood:[14735560,13682876,15525594,11839640,12893876,11048064,14471356,12365984],tile:[13417632,12232330,11179130,13943464,9864306,12759710,11707540,9204322,10783350],panel:[14210778,13289678,12500162,14473424,12106944,13618114,11052724],hotel:[15526630,14868698,14211804,15131352,13488079],grid:[9080466,7238262,10131604,6053988,11053736,8025192],band:[15790318,14869734,14080732,15394526]},Ud=[10257778,9073764,8022106,11049094,11839120,9342088,10657946,8157814,12629668,7234138,12104358,9732204],H1={"13101-bldg-9607":{fins:4869716},"13101-bldg-9349":{kind:"panel",tone:4608620},"13101-bldg-8475":{kind:"grid",tone:6975090},"13101-bldg-8174":{kind:"grid",tone:5922402},"13101-bldg-9348":{kind:"grid",tone:7369848},"13101-bldg-8372":{kind:"hotel",tone:15921386},"13101-bldg-9230":{kind:"office",tone:13159116},"13101-bldg-9019":{kind:"office",tone:12370114},"13101-bldg-9315":{kind:"flats",tone:14997700},"13101-bldg-9265":{kind:"flats",tone:14471356},"13101-bldg-9016":{kind:"flats",tone:10124388},"13101-bldg-11664":{kind:"band",tone:15132386},"13101-bldg-11666":{kind:"office",tone:14079698},"13105-bldg-35587":{kind:"old",tone:10521208},"13105-bldg-42":{kind:"old",tone:14734524},"13105-bldg-66002":{kind:"tile",tone:14207148},"13101-bldg-9438":{kind:"old",tone:13945526},"13101-bldg-9380":{kind:"tile",tone:13417634}};function Fd(i,e,t,n){let r={};for(let v of["glass","wood",...Gu])for(let T=0;T<3;T++)r[v+T]=[];let s=[],o=[],a=[];ss.length=0;let l=[],c=[],u=i.filter(v=>v.part),d=new Set,f=(v,T)=>{let b=!1;for(let _=0,S=T.length-1;_<T.length;S=_++){let g=T[_],M=T[S];g[1]>v[1]!=M[1]>v[1]&&v[0]<(M[0]-g[0])*(v[1]-g[1])/(M[1]-g[1])+g[0]&&(b=!b)}return b};for(let v of u){let T=0,b=0;for(let _ of v.g)T+=_[0],b+=_[1];T/=v.g.length,b/=v.g.length;for(let _ of i)!_.part&&Math.abs(_.g[0][0]-T)<300&&Math.abs(_.g[0][1]-b)<300&&f([T,b],_.g)&&d.add(_.id)}if(n.riverside){let v=[];for(let T of i){if(T.part||T.key==="13105-bldg-35587"){v.push(T);continue}let b=0,_=0;for(let g of T.g)b+=g[0],_+=g[1];b/=T.g.length,_/=T.g.length;let S=n.riverside(b,_);S&&(T.h??0)<20?v.push(...B1(T,S)):v.push(T)}i=v}let h=new He,p=0;for(let v of i){if(!v.part&&d.has(v.id))continue;let T=v.g;if(T.length<4)continue;let b=0,_=0;for(let ce of T)b+=ce[0],_+=ce[1];b/=T.length,_/=T.length;let S=Math.hypot(b,_);if(S>n.radius||!n.keep(b,_)||t(b,_))continue;let g=Math.abs(ku(T));if(g<8)continue;let M=T.map(ce=>e.height(ce[0],ce[1])).sort((ce,he)=>ce-he),R=M[Math.floor(M.length/4)],w=v.key?(()=>{let ce=7;for(let he=0;he<v.key.length;he++)ce=ce*31+v.key.charCodeAt(he)|0;return ce})():0,A=v.key?w*.0137:b,P=v.key?w*.0071:_,O=Be(A,P),C=v.h??(v.lv?v.lv*3.35+1.2:0);C||(C=(g<60?2+Math.floor(O*3):g<250?3+Math.floor(O*5):g<900?5+Math.floor(O*6):6+Math.floor(O*7))*3.3+1);let N=v.mh??(v.ml?v.ml*3.35:0);if(C-N<1)continue;let F=C<20&&g<420?n.riverside?.(b,_)??null:null,U=!!F&&!v.key?.startsWith("13105-bldg-35587"),G=Be(A,P,142)<.42?"old":Be(A,P,143)<.4?"tile":Be(A,P,144)<.6||C>10.5?"flats":"wood";U&&G==="wood"&&(C=Math.min(10,Math.max(6,C)));let H=v.key==="13101-bldg-7903",q=ce=>{let he=0;for(let[D,$]of ce)if(he+=$,O<he)return D;return ce[ce.length-1][0]},ue=v.key?H1[v.key]:void 0,ne=ue?.kind??(H?"office":U?G:C>55||C>35&&g>1500?"glass":C>24?q([["office",.28],["band",.18],["grid",.14],["flats",.24],["tile",.16]]):g<200?q([["old",.42],["tile",.25],["flats",.15],["hotel",.18]]):q([["office",.2],["tile",.2],["flats",.2],["old",.15],["panel",.1],["hotel",.1],["grid",.05]])),z=T.slice(0,-1);ku(T)<0&&(z=[...z].reverse());let be=v.key==="13101-bldg-11322"||v.key==="13101-bldg-9067",Se=ne==="glass"?be?2:Math.floor(Be(A,P,8)*2):Math.floor(Be(A,P,8)*3),Ie=ne==="glass"?[1.6,3.9]:ne==="wood"?[2.6,3.1]:Dd[ne],ye=Ie[1]*(ne==="glass"?1:.96+.08*Be(A,P,6)),De=Ie[0]*(ne==="glass"?1:.92+.16*Be(A,P,5)),Ve=Math.floor(Be(A,P,4)*4)/4,Le=V1[ne],We=Le[Math.floor(Be(A,P,2)*Le.length)],Ke={"13101-bldg-8611":5603466,"13101-bldg-11322":6069432,"13101-bldg-9067":12374232,"13101-bldg-9607":3159096,"13101-bldg-9346":3422268};ne==="glass"&&v.key&&Ke[v.key]!==void 0&&(We=Ke[v.key]),ue?.tone!==void 0&&(We=ue.tone),U&&(We=Ud[Math.floor(Be(A,P,145)*Ud.length)]),H&&(We=15131870),h.setHex(We).lerp(new He(11052188),.1*Be(A,P,3)),ne!=="glass"&&!U&&ue?.tone===void 0&&!H&&h.multiplyScalar(.86+.08*Be(A,P,171)),ne==="wood"&&h.lerp(new He(9078139),.12+.2*Be(A,P,3));let oe=new He(ne==="glass"?5593178:7828332).multiplyScalar(.8+.3*Be(b,_,4)),me=R+C,we=R+N-(N>0?0:.5),Ce=(ce,he,D,$=ne,Q=h)=>{let de=.01+.03*(Math.abs(Math.sin(b*12.7+_*4.3)*9631.7)%1),Y=1-de/(Math.sqrt(g)/2),ve=ce.map(pe=>[b+(pe[0]-b)*Y,_+(pe[1]-_)*Y]),se=new On;se.moveTo(ve[0][0],-ve[0][1]);for(let pe of ve.slice(1))se.lineTo(pe[0],-pe[1]);let J=new Yn(se,{depth:D-he,bevelEnabled:!1});J.rotateX(-Math.PI/2),J.translate(0,he,0);let I=J.attributes.position,E=J.attributes.normal,X=J.attributes.uv;for(let pe=0;pe<I.count;pe++){let Te=E.getX(pe),_e=E.getZ(pe);if(Math.abs(E.getY(pe))>.5){X.setXY(pe,0,0);continue}let qe=Math.abs(Te)>Math.abs(_e)?I.getZ(pe)*Math.sign(Te):-I.getX(pe)*Math.sign(_e);X.setXY(pe,qe/(De*4)+Ve,(I.getY(pe)-R-.8)/(ye*4))}let ie=J.index?J.toNonIndexed():J,K=ie.attributes.position,te=ie.attributes.normal,fe=ie.attributes.uv,j=[],W=[],xe=[],k=[];for(let pe=0;pe<K.count;pe+=3){let Te=te.getY(pe);if(Math.abs(Te)>.5){if(Te>0)for(let _e=0;_e<3;_e++)k.push(K.getX(pe+_e),K.getY(pe+_e),K.getZ(pe+_e));continue}for(let _e=0;_e<3;_e++)j.push(K.getX(pe+_e),K.getY(pe+_e),K.getZ(pe+_e)),W.push(te.getX(pe+_e),te.getY(pe+_e),te.getZ(pe+_e)),xe.push(fe.getX(pe+_e),fe.getY(pe+_e))}let ee=new ct;ee.setAttribute("position",new Ne(j,3)),ee.setAttribute("normal",new Ne(W,3)),ee.setAttribute("uv",new Ne(xe,2)),ee.setAttribute("color",new Ne(new Float32Array(j.length).map((pe,Te)=>[Q.r,Q.g,Q.b][Te%3]),3)),r[$+Se].push(ee);let re=new ct;re.setAttribute("position",new Ne(k,3)),re.computeVertexNormals(),re.setAttribute("color",new Ne(new Float32Array(k.length).map((pe,Te)=>[oe.r,oe.g,oe.b][Te%3]),3)),re.setAttribute("uv",new Ne(new Float32Array(k.length/3*2),2)),l.push(re)},Re=U&&ne!=="wood"&&C>9&&g>25&&Be(A,P,146)<.5,tt=ne!=="glass"&&!U&&C>17&&g>150&&!v.part&&Be(A,P,7)<.45;if(tt){let ce=ye*(1+Math.floor(Be(A,P,9)*2)),he=Math.sqrt(g/Math.PI),D=Math.max(.55,1-1.8/he);Ce(z,we,me-ce),Ce(z.map($=>[b+($[0]-b)*D,_+($[1]-_)*D]),me-ce,me)}else if(Re){let ce=1e9;for(let $ of z)ce=Math.min(ce,($[0]-b)*F.nx+($[1]-_)*F.nz);let he=1.4+Be(A,P,147)*1.4,D=Vu([...z,z[0]],b+F.nx*(ce+he),_+F.nz*(ce+he),F.nx,F.nz);Ce(z,we,me-ye),D&&Ce(D.slice(0,-1),me-ye,me)}else Ce(z,we,me);if(v.key==="13101-bldg-8611"&&!v.part){let ce=[74.4,93.6],he=[154.3,121.1],D=he[0]-ce[0],$=he[1]-ce[1],Q=Math.hypot(D,$),de=D/Q,Y=$/Q,ve=Y,se=-de,J=(fe,j)=>[ce[0]+de*fe+ve*j,ce[1]+Y*fe+se*j],I=fe=>ku([...fe,fe[0]])<0?[...fe].reverse():fe,E=20.4,X=16.9,ie=new He(7236712);Ce(I([J(1,-.5),J(Q-1,-.5),J(Q-2.5,9),J(2.5,9)]),we,E,"band",ie),Ce(I([J(4,9),J(Q-4,9),J(Q-5,15.5),J(5.5,15.5)]),we,X,"band",ie.clone().multiplyScalar(.9));let K=(fe,j,W,xe,k,ee,re)=>{let pe=new Xe(fe,j,W);pe.rotateY(Math.atan2(de,Y)-Math.PI/2);let[Te,_e]=J(xe,k);pe.translate(Te,ee,_e),pe.deleteAttribute("uv"),pe.setAttribute("uv",new Ne(new Float32Array(pe.attributes.position.count*2),2));let qe=new He(re);pe.setAttribute("color",new Ne(new Float32Array(pe.attributes.position.count*3).map((at,Ee)=>[qe.r,qe.g,qe.b][Ee%3]),3)),c.push(pe.toNonIndexed())};K(Q-5,.9,.35,Q/2,8.8,E+.45,10131600),K(Q-10,.9,.35,Q/2,15.3,X+.45,10131600),K(Q-6,.5,7.5,Q/2,4.6,E+.25,4866098),K(Q-11,.5,5.5,Q/2,12.2,X+.25,4866098),Ce(I([J(2,0),J(Q-2,0),J(Q-2,.35),J(2,.35)]),E,E+9.5,"glass",new He(9069632));let te=St(8611);for(let fe of[0,1])for(let j=4+fe*1.7;j<Q-4;j+=3+te()*2.2){let W=fe?6+te()*2:1.5+te()*2.5,[xe,k]=J(j,W),ee=te();ss.push({x:xe,z:k,y:E+.4,h:4.5+te()*4,w:1.9+te()*1.4,tone:ee<.45?"autumn":ee<.85?"green":"dark"})}for(let fe=3.5;fe<Q-3.5;fe+=1.8+te()*1.4){let[j,W]=J(fe,7.8+te()*.8),xe=te();ss.push({x:j,z:W,y:E+.3,h:1.3+te()*1.2,w:1.4+te()*1.1,tone:xe<.35?"autumn":xe<.75?"green":"dark"})}for(let fe of[0,1,2])for(let j=6+fe*.9;j<Q-5;j+=(fe===1?3.5:1.7)+te()*1.3){let W=fe===0?10.3+te():fe===1?12+te()*1.5:14.4+te()*.8,[xe,k]=J(j,W),ee=te(),re=fe===1&&te()<.5;ss.push({x:xe,z:k,y:X+.3,h:re?4+te()*2.5:1.1+te()*1.4,w:re?1.6+te():1.3+te()*1.2,tone:ee<.4?"autumn":ee<.8?"green":"dark"})}}if(ne==="wood"){let ce=0,he=0;for(let ee=0;ee<z.length;ee++){let re=z[ee],pe=z[(ee+1)%z.length],Te=Math.hypot(pe[0]-re[0],pe[1]-re[1]);Te>he&&(he=Te,ce=ee)}let D=z[ce],$=z[(ce+1)%z.length],Q=($[0]-D[0])/he,de=($[1]-D[1])/he,Y=-de,ve=Q,se=1e9,J=-1e9,I=1e9,E=-1e9;for(let ee of z){let re=(ee[0]-b)*Q+(ee[1]-_)*de,pe=(ee[0]-b)*Y+(ee[1]-_)*ve;se=Math.min(se,re),J=Math.max(J,re),I=Math.min(I,pe),E=Math.max(E,pe)}let X=.35;se-=X,J+=X,I-=X,E+=X;let ie=(ee,re)=>[b+Q*ee[0]+Y*ee[1],re,_+de*ee[0]+ve*ee[1]],K=Be(A,P,60)<.3,te=Math.min(2.2,(E-I)*(K?.18:.3)),fe=[],j=(ee,re,pe)=>{fe.push(...ee,...re,...pe,...ee,...pe,...re)},W=me-.1;if(K){let ee=ie([se,I],W),re=ie([J,I],W),pe=ie([J,E],W+te),Te=ie([se,E],W+te);j(ee,re,pe),j(ee,pe,Te),j(ie([se,I],W),ie([se,E],W),Te),j(ie([J,I],W),pe,ie([J,E],W)),j(ie([se,E],W),ie([J,E],W),pe),j(ie([se,E],W),pe,Te)}else{let ee=(I+E)/2,re=ie([se,ee],W+te),pe=ie([J,ee],W+te);j(ie([se,I],W),ie([J,I],W),pe),j(ie([se,I],W),pe,re),j(ie([J,E],W),ie([se,E],W),re),j(ie([J,E],W),re,pe),j(ie([se,I],W),re,ie([se,E],W)),j(ie([J,I],W),ie([J,E],W),pe)}let xe=new ct;xe.setAttribute("position",new Ne(fe,3)),xe.computeVertexNormals(),xe.setAttribute("uv",new Ne(new Float32Array(fe.length/3*2),2));let k=new He([9343636,8224900,10791082,6055536,4869200,7233106,10133148,8022622][Math.floor(Be(A,P,61)*8)]).multiplyScalar(.85+.3*Be(A,P,62));xe.setAttribute("color",new Ne(new Float32Array(fe.length).map((ee,re)=>[k.r,k.g,k.b][re%3]),3)),a.push(xe)}if(S<380&&ne!=="glass"&&!v.part&&C<40&&g>40){let ce=-1,he=0;for(let D=0;D<z.length;D++){let $=z[D],Q=z[(D+1)%z.length],de=Q[0]-$[0],Y=Q[1]-$[1],ve=Math.hypot(de,Y);if(ve<5)continue;let se=Y/ve,J=-de/ve,I=10-$[0],E=-8-$[1],X=(se*I+J*E)/Math.hypot(I,E);X>ce&&(ce=X,he=D)}if(ce>0){let D=z[he],$=z[(he+1)%z.length],Q=Math.hypot($[0]-D[0],$[1]-D[1]),de=($[0]-D[0])/Q,Y=($[1]-D[1])/Q,ve=Y,se=-de,J=(I,E,X,ie,K,te,fe)=>{let j=new Xe(I,E,X);j.rotateY(Math.atan2(de,Y)-Math.PI/2),j.translate(ie,K,te),j.deleteAttribute("uv"),j.setAttribute("uv",new Ne(new Float32Array(j.attributes.position.count*2),2));let W=new He(fe);j.setAttribute("color",new Ne(new Float32Array(j.attributes.position.count*3).map((xe,k)=>[W.r,W.g,W.b][k%3]),3)),c.push(j)};for(let I of[.15+Be(A,P,15)*.2,.6+Be(A,P,16)*.3]){let E=D[0]+de*Q*I+ve*.18,X=D[1]+Y*Q*I+se*.18;J(.12,C,.12,E,R+C/2,X,Be(A,P,17)<.5?9211014:7237740)}if(Be(A,P,18)<.4&&C<26){let I=D[0]+de*(Q-1.3)+ve*1,E=D[1]+Y*(Q-1.3)+se*1,X=Be(A,P,19)<.5?7305844:9078912,ie=Math.max(1,Math.floor(C/3.1));for(let K=1;K<=ie;K++){let te=R+K*3.1;J(2.4,.12,1.6,I,te,E,X),J(2.4,1,.06,I+ve*.8,te+.55,E+se*.8,X)}for(let[K,te]of[[-1.15,-.75],[1.15,-.75],[-1.15,.75],[1.15,.75]])J(.1,C,.1,I+de*K+ve*te,R+C/2,E+Y*K+se*te,X)}}}if(S<500&&!v.part&&N===0&&ne!=="wood"&&!U&&v.key!=="13105-bldg-35587"&&g>(ne==="old"?40:80)&&C>6)for(let ce=0;ce<z.length;ce++){let he=z[ce],D=z[(ce+1)%z.length],$=Math.hypot(D[0]-he[0],D[1]-he[1]);if($<2.5)continue;let Q=(D[0]-he[0])/$,de=(D[1]-he[1])/$,Y=de,ve=-Q,se=ne==="glass"?5.5:3.6,J=(he[0]+D[0])/2+Y*.08,I=(he[1]+D[1])/2+ve*.08,E=new fn($,se+.6);E.rotateY(Math.atan2(Y,ve)),E.translate(J,R-.6+(se+.6)/2,I);let X=ne==="glass"||ne==="office"||ne==="band"||ne==="grid"?Be(A,P,80)<.75?1:0:Be(A+ce,P,81)<.7?0:Be(A+ce,P,82)<.5?2:1,ie=E.attributes.uv;for(let K=0;K<ie.count;K++)ie.setXY(K,ie.getX(K)*$/12+Be(A+ce,P,83),(X+ie.getY(K))/3);o.push(E.toNonIndexed())}if(S<480&&C<45&&ne!=="glass"&&!v.part&&Be(A,P,12)<(ne==="old"||ne==="tile"?.7:.45)){let ce=-1,he=0;for(let D=0;D<z.length;D++){let $=z[D],Q=z[(D+1)%z.length],de=Q[0]-$[0],Y=Q[1]-$[1],ve=Math.hypot(de,Y);if(ve<4)continue;let se=Y/ve,J=-de/ve,I=10-$[0],E=-8-$[1],X=(se*I+J*E)/Math.hypot(I,E);X>ce&&(ce=X,he=D)}if(ce>.2){let D=z[he],$=z[(he+1)%z.length],Q=Math.hypot($[0]-D[0],$[1]-D[1]),de=($[0]-D[0])/Q,Y=($[1]-D[1])/Q,ve=Y,se=-de,J=Math.min(C-5,3+Be(A,P,13)*5),I=R+3.2+J/2,E=D[0]+de*.7+ve*.55,X=D[1]+Y*.7+se*.55,ie=new fn(.9,J);ie.rotateY(Math.atan2(de,Y)),ie.translate(E,I,X);let K=Math.floor(Be(A,P,14)*8),te=ie.attributes.uv;for(let fe=0;fe<te.count;fe++)te.setXY(fe,(K+te.getX(fe))/8,te.getY(fe));s.push(ie.toNonIndexed())}}if(S<420&&C>10&&C<50&&ne!=="glass"&&ne!=="wood"&&!v.part&&(Be(A,P,90)<.35||v.key==="13105-bldg-35587")){let ce=-1,he=0;for(let D=0;D<z.length;D++){let $=z[D],Q=z[(D+1)%z.length],de=Q[0]-$[0],Y=Q[1]-$[1],ve=Math.hypot(de,Y);if(ve<6)continue;let se=Y/ve,J=-de/ve,I=10-$[0],E=-8-$[1],X=(se*I+J*E)/Math.hypot(I,E);X>ce&&(ce=X,he=D)}if(ce>.3){let D=z[he],$=z[(he+1)%z.length],Q=Math.hypot($[0]-D[0],$[1]-D[1]),de=($[0]-D[0])/Q,Y=($[1]-D[1])/Q,ve=Y,se=-de,J=Math.min(Q*.5,3+Be(A,P,91)*4),I=1.1,E=Q*(.3+.4*Be(A,P,92)),X=new fn(I,J);X.rotateZ(Math.PI/2),X.rotateY(Math.atan2(ve,se)),X.translate(D[0]+de*E+ve*.12,me-1.6,D[1]+Y*E+se*.12);let ie=v.key==="13105-bldg-35587"?0:Math.floor(Be(A,P,93)*8),K=X.attributes.uv;for(let te=0;te<K.count;te++)K.setXY(te,(ie+K.getX(te))/8,K.getY(te));s.push(X.toNonIndexed())}}if(S<450&&g>40&&!v.part){let ce=Math.min(10,2+Math.floor(g/90));for(let he=0;he<ce;he++){let D=z[Math.floor(Be(b,_,10+he)*z.length)],$=.25+.5*Be(b,_,20+he),Q=b+(D[0]-b)*$,de=_+(D[1]-_)*$,Y=he===0&&g>200,ve=Y?3+Be(b,_,30)*4:.8+Be(b,_,31+he)*1.2,se=Y?2.4+Be(b,_,32)*1.5:.7+Be(b,_,33+he)*.6,J=new Xe(ve,se,Y?ve*.8:ve*.6);J.rotateY(Be(b,_,34)*3),J.translate(Q,me+se/2,de);let I=new He(Y?10525844:12763320).multiplyScalar(.85+.2*Be(b,_,35+he));J.deleteAttribute("uv"),J.setAttribute("uv",new Ne(new Float32Array(J.attributes.position.count*2),2)),J.setAttribute("color",new Ne(new Float32Array(J.attributes.position.count*3).map((E,X)=>[I.r,I.g,I.b][X%3]),3)),c.push(J)}}let Me=(ce,he,D,$,Q,de,Y,ve)=>{let se=new Xe(ce,he,D);se.rotateY(Y),se.translate($,Q,de),se.deleteAttribute("uv"),se.setAttribute("uv",new Ne(new Float32Array(se.attributes.position.count*2),2));let J=ve instanceof He?ve:new He(ve);se.setAttribute("color",new Ne(new Float32Array(se.attributes.position.count*3).map((I,E)=>[J.r,J.g,J.b][E%3]),3)),c.push(se)},st=(ce,he,D,$,Q,de)=>{let Y=new Xt(ce,ce,he,10);Y.translate(D,$,Q),Y.deleteAttribute("uv"),Y.setAttribute("uv",new Ne(new Float32Array(Y.attributes.position.count*2),2));let ve=new He(de);Y.setAttribute("color",new Ne(new Float32Array(Y.attributes.position.count*3).map((se,J)=>[ve.r,ve.g,ve.b][J%3]),3)),c.push(Y.toNonIndexed())};if((S<450||ne==="glass"&&S<900)&&!v.part){let ce=tt?z.map($=>{let Q=Math.sqrt(g/Math.PI),de=Math.max(.55,1-1.8/Q);return[b+($[0]-b)*de,_+($[1]-_)*de]}):z,he=ne==="glass"?new He(6975604):h.clone().multiplyScalar(.9),D=ne==="glass"?2.2:.9+.4*Be(A,P,40);for(let $=0;$<ce.length;$++){let Q=ce[$],de=ce[($+1)%ce.length],Y=Math.hypot(de[0]-Q[0],de[1]-Q[1]);Y<.5||Me(Y+.2,D,.22,(Q[0]+de[0])/2,me+D/2,(Q[1]+de[1])/2,Math.atan2(de[0]-Q[0],de[1]-Q[1])+Math.PI/2,he)}if(ne!=="glass"&&g>40&&g<500&&Be(A,P,41)<.4){let $=b+(Be(A,P,42)-.5)*2,Q=_+(Be(A,P,43)-.5)*2;st(.85,1.5,$,me+1.2+.75,Q,12105390);for(let[de,Y]of[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]])Me(.1,1.2,.1,$+de,me+.6,Q+Y,0,7105640)}if(C>24&&Be(A,P,44)<.35){let $=b+(Be(A,P,45)-.5)*3,Q=_+(Be(A,P,46)-.5)*3,de=3+Be(A,P,47)*6;st(.05,de,$,me+de/2,Q,9079430)}if(ne!=="glass"&&S<600&&C<40&&Be(A,P,48)<.2){let $=Be(A,P,49)*3;Me(5.5,2.4,.15,b,me+2.6,_,$,[15263456,12073518,2775690][Math.floor(Be(A,P,50)*3)]);for(let Q of[-2.2,0,2.2])Me(.12,1.4,.12,b+Math.cos($)*Q,me+.7,_-Math.sin($)*Q,$,5921366)}}if(ue?.fins!==void 0)for(let ce=0;ce<z.length;ce++){let he=z[ce],D=z[(ce+1)%z.length],$=Math.hypot(D[0]-he[0],D[1]-he[1]);if($<3)continue;let Q=(D[0]-he[0])/$,de=(D[1]-he[1])/$,Y=de,ve=-Q,se=Math.atan2(Q,de)-Math.PI/2;for(let J=.75;J<$-.3;J+=1.5)Me(.12,C,.55,he[0]+Q*J+Y*.28,R+C/2,he[1]+de*J+ve*.28,se,ue.fins)}if(H)for(let ce=0;ce<z.length;ce++){let he=z[ce],D=z[(ce+1)%z.length],$=Math.hypot(D[0]-he[0],D[1]-he[1]);if($<3)continue;let Q=(D[0]-he[0])/$,de=(D[1]-he[1])/$,Y=de,ve=-Q,se=Math.atan2(Q,de)-Math.PI/2;for(let J=.9;J<$-.4;J+=1.8)Me(.6,C-1,.8,he[0]+Q*J+Y*.4,R+(C-1)/2,he[1]+de*J+ve*.4,se,15789542)}if(v.key==="13101-bldg-8611"){let ce=-1,he=-1;for(let D=0;D<z.length;D++){let $=z[D],Q=z[(D+1)%z.length],de=Math.hypot(Q[0]-$[0],Q[1]-$[1]);if(de<10)continue;let Y=(Q[1]-$[1])/de,ve=-(Q[0]-$[0])/de;-Y>ce&&(ce=-Y,he=D)}if(he>=0){let D=z[he],$=z[(he+1)%z.length],Q=Math.hypot($[0]-D[0],$[1]-D[1]),de=($[0]-D[0])/Q,Y=($[1]-D[1])/Q,ve=Y,se=-de,J=Math.atan2(de,Y)-Math.PI/2,I=C-1.5;Me(Q-.4,I,.3,(D[0]+$[0])/2+ve*.2,R+I/2,(D[1]+$[1])/2+se*.2,J,7238774);for(let E=1.2;E<Q-1;E+=1.8)Me(.7,I,.9,D[0]+de*E+ve*.6,R+I/2,D[1]+Y*E+se*.6,J,15000024);for(let E of[.5,Q-.5])Me(1.2,I+.6,1.1,D[0]+de*E+ve*.6,R+(I+.6)/2,D[1]+Y*E+se*.6,J,14210508);for(let E=R+12;E<R+I;E+=34)Me(Q,.5,1.05,(D[0]+$[0])/2+ve*.55,E,(D[1]+$[1])/2+se*.55,J,14210508)}}if(v.key==="13101-bldg-9348"){let ce=Math.min(9,Math.sqrt(g)*.5),he=9,D=5921886;for(let[$,Q]of[[-1,-1],[1,-1],[-1,1],[1,1]])Me(.18,he,.18,b+$*ce/2,me+he/2,_+Q*ce/2,0,D);for(let $=me+1.5;$<=me+he;$+=1.5){for(let de of[-1,1])Me(ce,.1,.1,b,$,_+de*ce/2,0,D),Me(.1,.1,ce,b+de*ce/2,$,_,0,D);let Q=Math.hypot(ce,1.5);for(let de of[-1,1]){let Y=new Xe(.07,Q,.07);Y.rotateZ(Math.atan2(ce,1.5)*(de>0?1:-1)),Y.translate(b,$-.75,_+de*ce/2),Y.deleteAttribute("uv"),Y.setAttribute("uv",new Ne(new Float32Array(Y.attributes.position.count*2),2));let ve=new He(D);Y.setAttribute("color",new Ne(new Float32Array(Y.attributes.position.count*3).map((se,J)=>[ve.r,ve.g,ve.b][J%3]),3)),c.push(Y)}}}if(v.key==="13101-bldg-9349"){let ce=[],he=[b,me+6.5,_];for(let W=0;W<z.length;W++){let xe=z[W],k=z[(W+1)%z.length];ce.push(xe[0],me,xe[1],k[0],me,k[1],he[0],he[1],he[2])}let D=new ct;D.setAttribute("position",new Ne(ce,3)),D.computeVertexNormals(),D.setAttribute("uv",new Ne(new Float32Array(ce.length/3*2),2));let $=new He(9212054);D.setAttribute("color",new Ne(new Float32Array(ce.length).map((W,xe)=>[$.r,$.g,$.b][xe%3]),3)),a.push(D);let Q=0,de=1;for(let W=0;W<z.length;W++){let xe=z[W],k=z[(W+1)%z.length],ee=Math.hypot(k[0]-xe[0],k[1]-xe[1]);if(ee<3)continue;let re=(k[1]-xe[1])/ee;re<de&&(de=re,Q=W)}let Y=z[Q],ve=z[(Q+1)%z.length],se=Math.hypot(ve[0]-Y[0],ve[1]-Y[1]),J=(ve[0]-Y[0])/se,I=(ve[1]-Y[1])/se,E=I,X=-J,ie=Math.atan2(J,I)-Math.PI/2,K=7314636,te=se*.22,fe=Y[0]+J*te+E*1.1,j=Y[1]+I*te+X*1.1;for(let W=R+3;W<me-.5;W+=3)Me(3.2,.12,2,fe,W,j,ie,8225416),Me(3.2,1.1,.05,fe+E*1,W+.6,j+X*1,ie,K),Me(.05,1.1,2,fe+J*1.6,W+.6,j+I*1.6,ie,K),Me(.05,1.1,2,fe-J*1.6,W+.6,j-I*1.6,ie,K);for(let[W,xe]of[[-1.6,-1],[1.6,-1],[-1.6,1],[1.6,1]])Me(.12,me-R,.12,fe+J*W+E*xe,R+(me-R)/2,j+I*W+X*xe,ie,K)}if(S<320&&!v.part&&N===0&&C<70&&(ne==="office"||ne==="tile"||ne==="old"||ne==="flats"||ne==="grid"||ne==="hotel")||H){let ce=h.clone().lerp(new He(15921386),.25),he=h.clone().multiplyScalar(.92);for(let D=0;D<z.length;D++){let $=z[D],Q=z[(D+1)%z.length],de=Math.hypot(Q[0]-$[0],Q[1]-$[1]);if(de<4)continue;let Y=(Q[0]-$[0])/de,ve=(Q[1]-$[1])/de,se=ve,J=-Y,I=Math.atan2(Y,ve)-Math.PI/2,E=10-$[0],X=-8-$[1];if((se*E+J*X)/Math.hypot(E,X)<-.25)continue;let ie=(fe,j)=>Math.abs(se)>Math.abs(J)?j*Math.sign(se):-fe*Math.sign(J),K=ie($[0],$[1]),te=ie(Q[0],Q[1]);if(ne!=="flats"||Be(A,P,70)<.5){let fe=Math.min(K,te),j=Math.max(K,te),W=-Ve*4*De;for(let xe=Math.ceil((fe+.4-W)/De);xe*De+W<j-.4;xe++){let k=(xe*De+W-K)/(te-K)*de;k<.4||k>de-.4||(H?Me(.55,C-.4,.75,$[0]+Y*k+se*.37,R+(C-.4)/2,$[1]+ve*k+J*.37,I,ce):Me(.32,C-.4,.2,$[0]+Y*k+se*.1,R+(C-.4)/2,$[1]+ve*k+J*.1,I,ce))}}if(!H)for(let fe=R+.8+ye;fe<me-1.5;fe+=ye)Me(de,.22,.16,($[0]+Q[0])/2+se*.08,fe-.11,($[1]+Q[1])/2+J*.08,I,he);Me(de+.3,.45,.4,($[0]+Q[0])/2+se*.18,me-.25,($[1]+Q[1])/2+J*.18,I,ce)}}if(S<320&&!v.part&&!U&&(ne==="old"||ne==="tile"||ne==="office"||ne==="grid")&&C<45){let ce=0;for(let he=0;he<z.length&&ce<36;he++){let D=z[he],$=z[(he+1)%z.length],Q=Math.hypot($[0]-D[0],$[1]-D[1]);if(Q<4)continue;let de=($[0]-D[0])/Q,Y=($[1]-D[1])/Q,ve=Y,se=-de,J=Math.atan2(de,Y)-Math.PI/2,I=10-D[0],E=-8-D[1];if((ve*I+se*E)/Math.hypot(I,E)<-.1)continue;let X=Math.floor((C-.8)/ye);for(let ie=1;ie<X&&ce<36;ie++)for(let K=De*.5;K<Q-.6&&ce<36;K+=De){if(Be(A+K*1.3,P+ie*2.1+he,176)>.16)continue;let te=D[0]+de*K+ve*.22,fe=D[1]+Y*K+se*.22,j=R+.8+ie*ye-ye*.08;Me(.78,.56,.3,te,j,fe,J,13289664),Me(.7,.04,.45,te+ve*.02,j-.3,fe+se*.02,J,5921366),ce++}}}if((ne==="flats"||ne==="wood")&&S<360&&!v.part){let ce=-1,he=0;for(let D=0;D<z.length;D++){let $=z[D],Q=z[(D+1)%z.length],de=Q[0]-$[0],Y=Q[1]-$[1],ve=Math.hypot(de,Y);if(ve<(ne==="wood"?3:5))continue;let se=Y/ve,J=-de/ve,I=10-$[0],E=-8-$[1],X=(se*I+J*E)/Math.hypot(I,E);X>ce&&(ce=X,he=D)}if(ce>0){let D=z[he],$=z[(he+1)%z.length],Q=Math.hypot($[0]-D[0],$[1]-D[1]),de=($[0]-D[0])/Q,Y=($[1]-D[1])/Q,ve=Y,se=-de,J=Math.atan2(de,Y)-Math.PI/2,I=(D[0]+$[0])/2,E=(D[1]+$[1])/2,X=Math.floor((me-R)/ye);for(let ie=1;ie<X;ie++){let K=R+.8+ie*ye;if(ne==="wood"){if(Be(A,P+ie,52)<.3)continue;let te=Math.min(Q-.6,3.6);Me(te,.08,.8,I+ve*.4,K,E+se*.4,J,9079428),Me(te,.05,.05,I+ve*.8,K+.95,E+se*.8,J,10132632);for(let fe of[-te/2,0,te/2])Me(.04,.95,.04,I+de*fe+ve*.8,K+.48,E+Y*fe+se*.8,J,10132632);Me(te*.9,.035,.035,I+ve*.55,K+1.75,E+se*.55,J,13158592),Be(A,P+ie,53)<.6&&Me(.75,.55,.28,I+de*(te/2-.5)+ve*.3,K+.32,E+Y*(te/2-.5)+se*.3,J,13947594);continue}Me(Q-.4,.16,1,I+ve*.5,K,E+se*.5,J,14210768),Me(Q-.4,1,.1,I+ve*1,K+.55,E+se*1,J,h.clone().lerp(new He(15789800),.5));for(let te=-Q/2+1;te<Q/2-1;te+=De){Be(A+te,P+ie,51)<.45&&Me(.8,.55,.3,I+de*te+ve*.35,K+.36,E+Y*te+se*.35,J,13684422);let fe=Be(A+te,P+ie,172);if(fe<.3&&S<300){let j=.5+fe*1.2,W=.4+Be(A+te,P+ie,173)*.5;Me(j,W,.04,I+de*(te+.6)+ve*.75,K+1.6-W/2,E+Y*(te+.6)+se*.75,J,[15263456,11058384,14198952,9079952,3819104,14208176][Math.floor(Be(A+te,P+ie,174)*6)])}else fe<.45&&Me(.6,.7,.5,I+de*(te-.5)+ve*.45,K+.43,E+Y*(te-.5)+se*.45,J,[6974576,9075298,4872810][Math.floor(Be(A+te,P+ie,175)*3)])}}}}if(U&&S<420&&ne!=="wood"){let ce=[15263456,11058384,14198952,9079952,3819104,14208176,15790314,6978138];for(let he=0;he<z.length;he++){let D=z[he],$=z[(he+1)%z.length],Q=Math.hypot($[0]-D[0],$[1]-D[1]);if(Q<3)continue;let de=($[0]-D[0])/Q,Y=($[1]-D[1])/Q,ve=Y,se=-de,J=Math.atan2(de,Y)-Math.PI/2,I=-(ve*F.nx+se*F.nz),E=10-D[0],X=-8-D[1],ie=(ve*E+se*X)/Math.hypot(E,X);if(I<.5&&ie<.4)continue;let K=(D[0]+$[0])/2,te=(D[1]+$[1])/2,fe=Math.floor((C-.8)/ye),j=(W,xe)=>Be(A+he*3.1,P+W*1.7,xe);for(let W=1;W<=fe-(Re&&I>.5?1:0);W++){let xe=R+.8+W*ye-ye+.05;if(W===1)continue;let k=j(W,150);if(I>.5&&k<.62){let ee=Math.min(Q-.5,2.4+j(W,151)*3),re=(j(W,152)-.5)*(Q-ee)*.8,pe=K+de*re,Te=te+Y*re,_e=.75+j(W,153)*.35;Me(ee,.14,_e,pe+ve*_e/2,xe,Te+se*_e/2,J,10131086);let qe=j(W,154)<.45,at=qe?h.clone().lerp(new He(14210252),.4):new He(6185054);if(qe)Me(ee,1,.06,pe+ve*_e,xe+.55,Te+se*_e,J,at);else{Me(ee,.05,.06,pe+ve*_e,xe+1.05,Te+se*_e,J,at);for(let Ee=-ee/2;Ee<=ee/2+.01;Ee+=.12)Me(.025,1,.025,pe+de*Ee+ve*_e,xe+.55,Te+Y*Ee+se*_e,J,at);for(let Ee of[-1,1])Me(.05,1,_e,pe+de*Ee*ee/2+ve*_e/2,xe+.55,Te+Y*Ee*ee/2+se*_e/2,J,at)}if(j(W,155)<.75){let Ee=ee/2-.5;Me(.78,.58,.3,pe+de*Ee+ve*.3,xe+.36,Te+Y*Ee+se*.3,J,13618372)}if(j(W,156)<.6){let Ee=ee*.85,$e=_e*.55;Me(Ee,.035,.035,pe+ve*$e,xe+1.85,Te+se*$e,J,12105904);let ht=2+Math.floor(j(W,157)*4);for(let Ue=0;Ue<ht;Ue++){let _t=-Ee/2+.3+(Ee-.6)*(Ue+.5)/ht,Kt=.35+j(W+Ue,158)*.35,Jn=.45+j(W+Ue,159)*.5;Me(Kt,Jn,.03,pe+de*_t+ve*$e,xe+1.83-Jn/2,Te+Y*_t+se*$e,J,ce[Math.floor(j(W+Ue,160)*ce.length)])}}}else if(k<.85){let ee=(j(W,161)-.5)*(Q-1.2);Me(.78,.56,.3,K+de*ee+ve*.2,xe+.45,te+Y*ee+se*.2,J,13289664),Me(.7,.04,.4,K+de*ee+ve*.22,xe+.15,te+Y*ee+se*.22,J,6974054)}}if(I>.5||ie>.6){let W=(Be(A+he,P,162)-.5)*(Q-.6);if(Me(.1,C-.4,.1,K+de*W+ve*.1,R+(C-.4)/2,te+Y*W+se*.1,J,9079428),Me(.06,C*.6,.06,K+de*(W+.25)+ve*.08,R+C*.3,te+Y*(W+.25)+se*.08,J,10127978),Be(A+he,P,163)<.35&&Q>3.5){let xe=new fn(.55,1.4+Be(A+he,P,164)*1.2);xe.rotateZ(Math.PI/2),xe.rotateY(Math.atan2(ve,se)),xe.translate(K+de*(-W*.5)+ve*.08,R+3.4+Be(A+he,P,165)*1.5,te+Y*(-W*.5)+se*.08);let k=Math.floor(Be(A+he,P,166)*8),ee=xe.attributes.uv;for(let re=0;re<ee.count;re++)ee.setXY(re,(k+ee.getX(re))/8,ee.getY(re));s.push(xe.toNonIndexed())}}}if(Re){let he=1e9,D=0;for(let K=0;K<z.length;K++){let te=z[K],fe=z[(K+1)%z.length];if(Math.hypot(fe[0]-te[0],fe[1]-te[1])<2)continue;let W=((te[0]+fe[0])/2-b)*F.nx+((te[1]+fe[1])/2-_)*F.nz;W<he&&(he=W,D=K)}let $=z[D],Q=z[(D+1)%z.length],de=Math.hypot(Q[0]-$[0],Q[1]-$[1]),Y=(Q[0]-$[0])/de,ve=(Q[1]-$[1])/de,se=ve,J=-Y,I=Math.atan2(Y,ve)-Math.PI/2,E=($[0]+Q[0])/2,X=($[1]+Q[1])/2,ie=me-ye;Me(de,.05,.05,E+se*.1,ie+1.1,X+J*.1,I,6974570);for(let K=-de/2;K<=de/2;K+=1.2)Me(.04,1.1,.04,E+Y*K+se*.1,ie+.55,X+ve*K+J*.1,I,6974570);Be(A,P,167)<.5&&Me(.9,.6,.35,E+Y*de*.25+se*.6,ie+.3,X+ve*de*.25+J*.6,I,13158078)}if(Be(A,P,168)<.45&&g>30){let D=(Be(A,P,169)-.5)*2,$=(Be(A,P,170)-.5)*2;Me(2.2,2.5,2.2*1.2,b+D,me+1.25,_+$,Math.atan2(F.tx,F.tz),h.clone().multiplyScalar(.92))}}p++}let y=new Rt,m=(v,T)=>{for(let b=0;b<v.length;b+=500){let _=Wi(v.slice(b,b+500).map(g=>g.index?g.toNonIndexed():g),!1);if(!_)continue;let S=new it(_,T);S.castShadow=!0,S.receiveShadow=!0,y.add(S)}};["glass","wood",...Gu].forEach((v,T)=>{for(let b=0;b<3;b++){if(!r[v+b].length)continue;let _=v==="glass"||v==="wood"?k1(v,11+T*7+b*101,v==="glass"&&b===2):Nd(v,11+T*7+b*101),S=new qt({vertexColors:!0,map:_,roughness:v==="glass"?.06:.85,metalness:v==="glass"?.75:0});S.name="facade_"+v,S.userData.weather=v==="wood"?.45:v==="old"?.15:v==="tile"?.1:.06,v!=="glass"&&v!=="wood"&&Object.assign(S.userData,Ld(v)),m(r[v+b],S)}});{let v=new qt({vertexColors:!0,roughness:.75,metalness:.15,side:Ft});v.userData.weather=.8,m(a,v)}m(s,z1()),m(o,G1());{let v=new qt({vertexColors:!0,roughness:.9});v.userData.weather=.3,m(l,v)}{let v=new qt({vertexColors:!0,roughness:.7,metalness:.1});v.userData.weather=.15,m(c,v)}return console.log("town:",p,"buildings"),y}function Od(){let i=new Rt,e=en("#b3aea4"),t=en("#8f8a82",!1),n=Je(14868698,{map:"asphalt_02",rough:.9}),r=en("#8a857c"),s=new Map,o=(u,d,f,h,p,y,m)=>{let x=new Xe(Math.abs(p-d),Math.abs(y-f),Math.abs(m-h),Math.max(1,Math.ceil(Math.abs(p-d)/3)),1,Math.max(1,Math.ceil(Math.abs(m-h)/3)));x.translate((d+p)/2,(f+y)/2,(h+m)/2);let v=x.attributes.position,T=x.attributes.normal,b=x.attributes.uv;for(let S=0;S<v.count;S++){let g=Math.abs(T.getY(S)),M=Math.abs(T.getX(S));b.setXY(S,(g>.5?v.getX(S):M>.5?v.getZ(S):v.getX(S))/3,(g>.5?v.getZ(S):v.getY(S))/3)}let _=s.get(u);_||(_=[],s.set(u,_)),_.push(x.toNonIndexed())},a=Et.z0-14,l=Et.z1+4;o(t,Et.x0,Yt-1.6,a,Et.x1,Yt-.25,l),o(n,Et.x0+3.6,Yt-.3,a,Et.x1-3.6,Yt-.1,l);for(let[u,d]of[[Et.x0,Et.x0+3.6],[Et.x1-3.6,Et.x1]])o(r,u,Yt-.3,a,d,Yt,l);for(let u of[Et.x0+.15,Et.x1-.15]){o(e,u-.22,Yt,a,u+.22,Yt+.35,l),o(e,u-.25,Yt+.95,a,u+.25,Yt+1.18,l);for(let d=a+.6;d<l;d+=1.25)o(e,u-.16,Yt+.35,d-.18,u+.16,Yt+.95,d+.18);for(let d=a+4;d<l;d+=18)o(e,u-.4,Yt,d-.45,u+.4,Yt+1.5,d+.45)}let c=Je(3092787,{rough:.5,metal:.5});for(let u=a+4;u<l;u+=36)for(let d of[Et.x0+.15,Et.x1-.15]){let f=new Xt(.09,.12,4.2,8);f.translate(d,Yt+1.5+2.1,u);let h=s.get(c);h||(h=[],s.set(c,h)),h.push(f.toNonIndexed());let p=new Xe(.5,.5,.5);p.translate(d,Yt+5.9,u),h.push(p.toNonIndexed())}{let h=It+3.2,p=[],y=[],m=[],x=32;for(let b=0;b<=x;b++){let _=b/x,S=0-64/2+64*_,g=h+11*(1-Math.pow(2*_-1,2));for(let M of[Et.x0+.6,Et.x1-.6])p.push(M,g,S),m.push(M/3,S/3)}for(let b=0;b<x;b++){let _=b*2,S=_+1,g=_+2,M=_+3;y.push(_,g,S,S,g,M)}let v=new ct;v.setAttribute("position",new Ne(p,3)),v.setAttribute("uv",new Ne(m,2)),v.setIndex(y),v.computeVertexNormals();let T=e.clone();T.side=Ft,i.add(new it(v,T));for(let b of[Et.x0+.6,Et.x1-.6])for(let _=0;_<x;_++){let S=(_+.5)/x,g=0-64/2+64*S,M=h+11*(1-Math.pow(2*S-1,2));o(e,b-.5,M-1.2,g-64/x/2-.05,b+.5,M+.3,g+64/x/2+.05),_%3===1&&M<Yt-3&&o(e,b-.45,M,g-.5,b+.45,Yt-1.6,g+.5)}for(let b of[0-64/2,0+64/2])o(t,Et.x0,It-1,b-3,Et.x1,Yt-1.6,b+3)}for(let[u,d]of s)Kn(i,u,d,400);return i.traverse(u=>{u instanceof it&&(u.castShadow=!0,u.receiveShadow=!0)}),Bl(-(Et.z1+4),Et.x0+.5,-(Et.z0-14),Et.x1+.1,Yt),i}var Hu={kept:0,dropped:0,trees:[]},Bd=new Map;function W1(i){let e=Bd.get(i);if(e)return e;let t={r:i>>16&255,g:i>>8&255,b:i&255};return e=Bt(128,128,(n,r,s)=>{let o=St(77);n.clearRect(0,0,r,s);for(let a=0;a<22;a++){let l=14+o()*100,c=14+o()*100;for(let u=0;u<11;u++){let d=l+(o()-.5)*22,f=c+(o()-.5)*22,h=2.6+o()*2.2,p=.8+o()*.35;n.fillStyle=`rgb(${Math.min(255,t.r*p)|0},${Math.min(255,t.g*p)|0},${Math.min(255,t.b*p)|0})`;for(let y=0;y<5;y++){let m=y*1.2566+o()*.3;n.beginPath(),n.arc(d+Math.cos(m)*h*.7,f+Math.sin(m)*h*.7,h*.62,0,7),n.fill()}n.fillStyle="rgba(200,90,120,.55)",n.beginPath(),n.arc(d,f,h*.3,0,7),n.fill()}}},{rough:.9}),e.alphaTest=.5,e.side=Ft,e.userData.organic=!0,e.userData.gain=1.35,e.map.generateMipmaps=!1,e.map.minFilter=wt,Bd.set(i,e),e}function X1(){let i=Bt(256,128,(e,t,n)=>{let r=St(31);e.clearRect(0,0,t,n);for(let s=0;s<900;s++){let o=r()*t,a=(r()+r()+r())/3,l=a*n,c=1.6+r()*1.6,u=.82+r()*.3;e.fillStyle=`rgb(${Math.min(255,206*u)|0},${Math.min(255,158*u)|0},${Math.min(255,172*u)|0})`,e.beginPath(),e.ellipse(o,l,c,c*.6,r()*3.14,0,7),e.fill()}},{rough:.85});return i.alphaTest=.5,i.side=Ft,i.map.generateMipmaps=!1,i.map.minFilter=wt,i}function q1(){let i=Bt(256,256,(e,t,n)=>{let r=St(43);e.clearRect(0,0,t,n);let s=Array.from({length:5},()=>({x:t*(.3+r()*.4),y:n*(.3+r()*.4),R:t*(.14+r()*.14)})),o=(a,l)=>{let c=0;for(let u of s){let d=Math.hypot(a-u.x,l-u.y)/u.R;c=Math.max(c,Math.exp(-d*d*1.4))}return c};for(let a=0;a<12e3;a++){let l=r()*t,c=r()*n,u=o(l,c);if(r()>u*.62+.035)continue;let d=1.3+r()*1.3,f=.74+r()*.3-.1*(1-u);e.fillStyle=`rgb(${Math.min(255,210*f)|0},${Math.min(255,164*f)|0},${Math.min(255,176*f)|0})`,e.beginPath(),e.ellipse(l,c,d,d*.62,r()*3.14,0,7),e.fill()}},{rough:.85});return i.alphaTest=.5,i.side=Ft,i.map.generateMipmaps=!1,i.map.minFilter=wt,i}function Y1(i,e,t){let n=[],r=St(57),s=[],o=(l,c,u,d,f,h,p)=>{let y=new fn(h,p);y.rotateX(-Math.PI/2),y.rotateY(-Math.atan2(f,d)),y.translate(l,c,u),y.userData.keepUV=!0;let m=y.attributes.normal;for(let x=0;x<m.count;x++)m.setXYZ(x,0,1,0);s.push(y)},a=(l,c,u,d,f,h)=>{o(l,It+.02,c,u,d,f,h),n.push(s.pop())};for(let[l,c]of[[e.riverN,e.riverS],[e.riverS,e.riverN]]){let u=l.project(-40,-10).s,d=l.project(260,140).s;for(let f=Math.min(u,d);f<Math.max(u,d);f+=1.2+r()*1.8){if(Math.sin(f*.11+l.len)*.5+.5<.25)continue;let h=l.at(f),p=h.dz,y=-h.dx,m=c.project(h.x+p*3,h.z+y*3).dist<c.project(h.x-p*3,h.z-y*3).dist?1:-1,x=.6+r()*2.6,v=(r()-.5)*.5,T=Math.cos(v),b=Math.sin(v);r()<.35||a(h.x+p*x*m,h.z+y*x*m,h.dx*T-h.dz*b,h.dz*T+h.dx*b,1.6+r()*2.4,.9+r()*1.1)}}{let l=e.riverN,c=l.project(-40,-10).s,u=l.project(260,140).s;for(let d=0;d<45;d++){let f=Math.min(c,u)+r()*Math.abs(u-c),h=l.at(f),p=e.riverS.project(h.x,h.z).dist,y=h.dz,m=-h.dx,x=e.riverS.project(h.x+y*3,h.z+m*3).dist<p?1:-1,v=.15+r()*.7,T=h.x+y*p*v*x,b=h.z+m*p*v*x,_=r()<.35?2:1;for(let S=0;S<_;S++){let g=(r()-.5)*.7,M=Math.cos(g),R=Math.sin(g),w=.8+r()*1.4;a(T+(r()-.5)*1.6*S,b+(r()-.5)*1.6*S,h.dx*M-h.dz*R,h.dz*M+h.dx*R,w*(1.6+r()*.8),w)}}}for(let[l,c]of[[e.sotobori,7.3],[e.sotobori,-7.3],[e.riverN,17.4]]){let u=l.offset(c,2);for(let d=0;d<u.len;d+=1.5){let f=u.at(d);if(f.x<-60||f.x>260||Math.abs(f.z)>200||r()<.3)continue;let h=l===e.sotobori&&e.sbY&&f.x>-15&&f.x<85?e.sbY(f.x,f.z):t.height(f.x,f.z);o(f.x,h+.09,f.z,f.dx,f.dz,1.6,.25+r()*.2)}}Qr(i,X1(),s),Qr(i,q1(),n)}function zd(i,e,t=()=>!0){let n=St(91),r=[],s=i.riverN.offset(19,2);for(let v=s.project(-60,-50).s;v<s.project(330,120).s;v+=13+n()*9){let T=s.at(v);r.push({x:T.x,z:T.z,h:7+n()*3,w:2.3+n()*1.1,tone:n()<.3?"autumn":"green"})}{let v=i.sotobori.offset(9.8,2);for(let T=v.project(-10,-40).s;T<v.len;T+=12+n()*6){let b=v.at(T);if(b.x>330)break;r.push({x:b.x,z:b.z,h:7+n()*3,w:2.3+n()*1.1,tone:n()<.3?"autumn":"green"})}}for(let v=-5;v<110;v+=3.2)for(let T=-45;T<30;T+=3.2){let b=v+(n()-.5)*2.4,_=T+(n()-.5)*2.4,S=i.maruB.project(b,_),g=i.maruA.project(b,_),M=i.sotobori.project(b,_);if(S.dist>40||M.dist>40)continue;let R=Math.min(Math.abs(g.lat),Math.abs(S.lat))>4.5&&S.lat>0==g.lat>0,w=i.riverN.project(b,_);if(!R||M.lat>-6.5||w.lat<1.5||e.height(b,_)<4.5)continue;let A=n()<.12;r.push({x:b,z:_,h:A?6+n()*4:1.4+n()*1.8,w:A?2.6+n()*1.5:1.4+n()*1.4,tone:n()<.2?"autumn":A?"green":"dark"})}let o=i.maruB.offset(7,2);for(let v=o.project(40,-14).s;v<o.project(75,25).s;v+=9+n()*8){let T=o.at(v);r.push({x:T.x,z:T.z,h:1.2+n()*1.5,w:1.5+n()*1.5,tone:n()<.25?"autumn":"dark"})}for(let[v,T]of[[-30,62],[-18,66],[40,70],[70,78],[100,92]])r.push({x:v,z:T,h:7+n()*4,w:3+n()*2,tone:"green"});for(let[v,T,b,_,S]of[[85,-6,10,3.6,"green"],[66,-12,8,3.6,"autumn"]]){let g=null,M=1e9;for(let R=-12;R<=12;R+=1.5)for(let w=-12;w<=12;w+=1.5){let A=Math.hypot(R,w);A<M&&t(v+R,T+w,1.5)&&(M=A,g=[v+R,T+w])}g&&r.push({x:g[0],z:g[1],h:b,w:_,tone:S})}let a=r.length;for(let v=r.length-1;v>=0;v--)t(r[v].x,r[v].z,1)||r.splice(v,1);if(Ei==="spring")for(let v of r){let T=Math.abs(Math.sin(v.x*12.9898+v.z*78.233)*43758.5453)%1;v.h>=5&&v.tone!=="autumn"&&T<.4&&!(Math.abs(v.x-85)<13&&Math.abs(v.z+6)<13)&&(v.tone="autumn")}r.push(...ss);{let v=i.riverN,T=v.project(14,-28).s,b=v.project(72,0).s;for(let _=Math.min(T,b);_<Math.max(T,b);_+=2.5+n()*4){let S=v.at(_),g=S.dz,M=-S.dx,R=Math.min(i.maruA.project(S.x,S.z).dist,i.maruB.project(S.x,S.z).dist),w=Math.max(1.2,Math.min(13,R-2.2)),A=.15+n()*.7,P=n()<.25;r.push({x:S.x+g*w*A,z:S.z+M*w*A,y:4.64+(nt-.42-4.64)*A,h:P?1.6+n()*1.2:.6+n()*.7,w:P?1.6+n()*1.2:.8+n()*.8,tone:n()<.15?"autumn":n()<.6?"dark":"green"})}}Hu.kept=r.length,Hu.dropped=a-r.length,Hu.trees=r.map(v=>[v.x,v.z]);let l=[[],[],[],[]],c=[[],[],[],[]],u=[],d=new Xt(.09,.16,1,6);d.translate(0,.5,0);let f=new fn(1,1);f.userData.keepUV=!0;for(let v of r){let T=v.y!==void 0?v.y:v.x>-12&&v.x<82&&v.h<7?nt-.4+Math.max(0,e.height(v.x,v.z)-nt)*.5:e.height(v.x,v.z);u.push(ur(d,v.x,T,v.z,1.6,v.h*.55,1.6));let b=Ei==="spring",_=v.tone==="autumn"&&(!b||v.h>=5)?c:l;if(v.h>=5){let g=v.w,M=v.h*.62,R=T+v.h-M*.55,w=v.x,A=v.z,P=b?v.tone==="autumn"?1.05:.8:v.tone==="autumn"?.6:1,O=Math.round(g*g*M*5.5*P),C=new V(.45,.75,.48).normalize();if(b&&v.tone==="autumn"){let N=Math.round(11+g*1.8),F=Math.max(8,Math.round(O*1.5/N));for(let U=0;U<N;U++){let G=n()*6.283,B=-.35+n()*1.25,H=Math.sqrt(Math.max(0,1-B*B)),q=.62+n()*.3,ue=Math.cos(G)*H*q,ne=Math.min(.95,B)*q,z=Math.sin(G)*H*q,be=w+ue*g,Se=R+ne*M*.55,Ie=A+z*g,ye=g*(.28+n()*.14),De=new V(ue,ne*1.3+.15,z).normalize();{let Ve=T+v.h*.42,Le=w+ue*g*.5+(n()-.5)*.6,We=Ve+(Se-Ve)*.55+(n()-.2)*.5,Ke=A+z*g*.5+(n()-.5)*.6;for(let[oe,me,we,Ce,Re,tt,Me,st]of[[w,Ve,A,Le,We,Ke,.1,.065],[Le,We,Ke,be,Se-ye*.2,Ie,.065,.03]]){let ce=Math.hypot(Ce-oe,Re-me,tt-we),he=new Xt(st,Me,ce,5);he.translate(0,ce/2,0),he.applyQuaternion(new Zt().setFromUnitVectors(new V(0,1,0),new V(Ce-oe,Re-me,tt-we).normalize())),he.translate(oe,me,we),u.push(he)}}for(let Ve=0;Ve<F;Ve++){let Le=new V(n()*2-1,n()*2-1,n()*2-1);if(Le.lengthSq()>1||Le.lengthSq()<.001){Ve--;continue}Le.normalize();let We=Math.pow(n(),.3),Ke=be+Le.x*ye*We,oe=Se+Le.y*ye*.78*We,me=Ie+Le.z*ye*We,we=Le.clone().multiplyScalar(.65).add(De.clone().multiplyScalar(.45)).add(new V(0,.12,0)).normalize(),Ce=we.dot(C),Re=Le.y*.55+Le.dot(C)*.35+De.dot(C)*.35,tt=We<.4||Re<-.3?0:Re<.05?1:Re<.35?2:3,Me=.38+n()*.28;for(let st of[0,1.5708]){let ce=ur(f,Ke,oe,me,Me,Me,Me,n()*6.283+st,(n()-.5)*1.4,(n()-.5)*1.4),he=ce.attributes.normal;for(let D=0;D<he.count;D++)he.setXYZ(D,we.x,we.y,we.z);_[tt].push(ce)}}}u.push(ur(d,v.x,T+v.h*.3,v.z,1.3,v.h*.25,1.3));continue}for(let N=0;N<O;N++){let F=n()*6.283,U=1-n()*1.75,G=Math.sqrt(Math.max(0,1-U*U)),B=.86+.14*Math.sin(F*3+v.x)*Math.cos(U*4+v.z),H=Math.pow(n(),.35),q=(.55+.45*H)*B,ue=Math.cos(F)*G*q,ne=U*q,z=Math.sin(F)*G*q,be=w+ue*g,Se=R+ne*M*.55,Ie=A+z*g,ye=new V(ue,ne*1.3+.15,z).normalize(),De=ye.dot(C),Ve=H<.55?0:De<-.1?1:De<.45?2:3,Le=.55+n()*.45;for(let We of[0,1.5708]){let Ke=ur(f,be,Se,Ie,Le,Le,Le,n()*6.283+We,(n()-.5)*1.4,(n()-.5)*1.4),oe=Ke.attributes.normal;for(let me=0;me<oe.count;me++)oe.setXYZ(me,ye.x,ye.y,ye.z);_[Ve].push(Ke)}}for(let N=0;N<6;N++){let F=n()*6.283,U=g*(.4+n()*.35),G=M*(.2+n()*.3),B=Math.hypot(U,G),H=new Xt(.05,.11,B,5);H.translate(0,B/2,0),u.push(ur(H,v.x,T+v.h*.42,v.z,1,1,1,-F,-Math.atan2(U,G)))}continue}let S=3+Math.floor(n()*3);for(let g=0;g<S;g++){let M=n()*6.283,R=v.w*(.2+n()*.4),w=v.x+Math.cos(M)*R,A=v.z+Math.sin(M)*R,P=T+v.h*(.3+n()*.4),O=v.w*(.4+n()*.3),C=v.h*(.4+n()*.3);pd(_,n,w,P-C*.3,A,O,C,O*(.7+n()*.5))}}let h=new Rt,p=Ei==="spring",y=p?[3031584,4743722,6718522,8823372]:[2372380,3821354,5203510,6781002],m=[4863526,7228464,9070136,8024134],x=[9664126,13149874,15255764,16312558];return l.forEach((v,T)=>Qr(h,Eu(y[T]),v)),c.forEach((v,T)=>Qr(h,p?W1(x[T]):Eu(m[T]),v)),Qr(h,new qt({color:3879208,roughness:.9}),u),p&&Y1(h,i,e),h.traverse(v=>{v instanceof it&&(v.castShadow=!0,v.receiveShadow=!0)}),h}var ql={trunk:15,primary:14,secondary:12,tertiary:9,unclassified:6,residential:5.5,living_street:4.5,service:3.5,pedestrian:5};function Gd(i,e,t,n){let r=new Rt,s=Je(15658214,{map:"asphalt_02",rough:.92}),o=Je(12434098,{rough:.8}),a=Je(14211282,{rough:.5,metal:.3}),l=[],c=[],u=[],d=[],f=[];for(let h of i.roads){let p=ql[h.k];if(!p||h.bridge)continue;let y=(h.id===254325088?e.sotobori.pts:h.g).filter(_=>Math.hypot(_[0],_[1])<700);if(y.length<2)continue;let m=new Gn(y);if(m.len<4)continue;let x=h.id===254325088,v=_=>{let S=m.at(_),g=t.height(S.x,S.z);return(x&&S.x>-15&&S.x<85?e.sbY(S.x,S.z):g)+.06},T=-1,b=_=>{if(T>=0&&_-T>2){if(l.push(gt(m,[[p/2,0],[-p/2,0]],v,{s0:T,s1:_,step:3,tile:6})),p>=9)for(let S of[p/2-.4,-(p/2-.4)])c.push(gt(m,[[S+.08,.01],[S-.08,.01]],v,{s0:T,s1:_,step:3}));if(p>=8)for(let S=T+2;S+5<_;S+=10)c.push(gt(m,[[.07,.012],[-.07,.012]],v,{s0:S,s1:S+5,step:2.5}));if(p>=6)for(let S of[1,-1]){let g=S*p/2,M=S>0?[[g+.22,-.05],[g+.22,.15],[g,.15],[g,-.05]]:[[g,-.05],[g,.15],[g-.22,.15],[g-.22,-.05]];d.push(gt(m,M,v,{s0:T,s1:_,step:3}))}for(let S=T+7;S<_;S+=23+S*7.3%11){let g=m.at(S),M=(S*3.1%1-.5)*p*.5,R=new Xt(.32,.32,.02,14);R.translate(g.x+g.dz*M,v(S)+.012,g.z-g.dx*M),f.push(R.toNonIndexed())}if(p>=6){for(let[S,g]of[[T,1],[_,-1]])if(!(_-T<30))for(let M=-p/2+.6;M<p/2-.5;M+=.9)c.push(gt(m,[[M+.225,.013],[M-.225,.013]],v,{s0:S+g*3.5-1.5,s1:S+g*3.5+1.5,step:1.5}))}}T=-1};for(let _=0;_<=m.len;_+=2){let S=m.at(_);n(S.x,S.z)?b(_):T<0&&(T=_)}b(m.len);for(let _=0;_<=m.len;_+=2){let S=m.at(_);if(Math.hypot(S.x,S.z)>300||n(S.x,S.z))continue;let g=Math.min(p,8)/2,M=h.id===254325088&&S.x>-15&&S.x<85?e.sbY(S.x,S.z):t.height(S.x,S.z);Bl(-S.z-g,S.x-g,-S.z+g,S.x+g,M)}}{let h=e.riverN.offset(13.5,2),p=h.project(-60,-40).s,y=h.project(-8,-40).s,m=x=>{let v=h.at(x);return t.height(v.x,v.z)};for(let x of[.75,.4])u.push(gt(h,[[.04,x-.05],[.04,x+.05],[-.04,x+.05],[-.04,x-.05]],m,{s0:p,s1:y,step:2,closed:!0}));for(let x of kn(h,2,p,y)){let v=new Xe(.08,.85,.08);v.translate(x.x,m(x.s)+.42,x.z),u.push(v.toNonIndexed())}}return Kn(r,s,l,300),Kn(r,o,c,300),Kn(r,a,u,300),Kn(r,Je(10262672,{rough:.8}),d,300),Kn(r,Je(3815734,{rough:.6,metal:.4}),f,300),r.traverse(h=>{h instanceof it&&(h.receiveShadow=!0,h.castShadow=!1)}),r}var kd={jr:[[1.36,.98],[1.42,1.1],[1.468,1.45],[1.475,1.9],[1.466,2.5],[1.44,3],[1.39,3.22],[1.28,3.4],[1.08,3.53],[.7,3.62],[.3,3.66],[0,3.67]],maru:[[1.34,.98],[1.38,1.08],[1.395,1.5],[1.398,2.4],[1.385,2.95],[1.34,3.18],[1.22,3.34],[1,3.44],[.6,3.5],[.25,3.53],[0,3.535]]},Vd={jr:3.22,maru:3.18},Wu={jr:1.475,maru:1.398},Hd=i=>i==="maru"?kd.maru:kd.jr,bo=i=>i==="maru"?"maru":"jr";function Wd(i){let e=0;for(let t=1;t<i.length;t++)e+=Math.hypot(i[t][0]-i[t-1][0],i[t][1]-i[t-1][1]);return e}function Z1(i){let e=[i[0]];for(let t=1;t<i.length;t++){let[n,r]=i[t-1],[s,o]=i[t],a=Math.max(1,Math.ceil(Math.hypot(s-n,o-r)/.16));for(let l=1;l<=a;l++)e.push([n+(s-n)*l/a,r+(o-r)*l/a])}return e}var Xd={chuo:"#ec6a1c",sobu:"#f5c81a"},qd=i=>i==="maru"?18:20,j1=(i,e)=>i==="maru"?e?[-5.9,-.3,4.95]:[-5.9,0,5.9]:[-7,-2.35,2.35,7];function K1(i,e,t){let n=Math.min(1,Math.abs(e)/Wu[bo(i)]);if(i==="maru"){let a=.85*(1-Math.sqrt(Math.max(0,1-n*n))),l=Math.max(0,(t-2.9)/.64),c=.42*(1-Math.sqrt(Math.max(0,1-l*l)));return .62-a-c-Math.max(0,t-1.4)*.07-Math.max(0,1.15-t)*.35}let r=.3*(1-Math.sqrt(Math.max(0,1-Math.pow(n,6))))+.06*n*n,s=Math.max(0,(t-3.2)/.47),o=.28*(1-Math.sqrt(Math.max(0,1-s*s)));return .32-r-o-Math.max(0,t-2)*.12-Math.max(0,1.2-t)*.2}function Yl(i,e,t,n,r,s,o,a,l="#0e1113"){n<e&&([e,n]=[n,e]),i.fillStyle=l,i.beginPath(),i.roundRect(e-4*o,t-4*o,n-e+8*o,r-t+8*o,s+3*o),i.fill(),i.save(),i.beginPath(),i.roundRect(e,t,n-e,r-t,s),i.clip();let c=i.createLinearGradient(0,t,0,r);c.addColorStop(0,"#3c464a"),c.addColorStop(.5,"#283034"),c.addColorStop(1,"#1a2124"),i.fillStyle=c,i.fillRect(e,t,n-e,r-t),i.fillStyle="rgba(150,170,175,.32)",i.fillRect(e,t+(r-t)*.2,n-e,(r-t)*.42),i.fillStyle="rgba(255,250,235,.6)",i.fillRect(e,t+2*o,n-e,3.5*o);for(let d=e+7*o;d<n-4*o;d+=13*o)i.fillStyle="rgba(20,22,24,.7)",i.fillRect(d,t+7*o,1.4*o,9*o),i.beginPath(),i.arc(d+.7*o,t+19*o,2.6*o,0,7),i.strokeStyle="rgba(30,30,30,.7)",i.lineWidth=1.1*o,i.stroke();i.fillStyle=a,i.fillRect(e,r-(r-t)*.2,n-e,(r-t)*.2);let u=i.createLinearGradient(e,t,n,r);u.addColorStop(0,"rgba(225,235,242,.34)"),u.addColorStop(.45,"rgba(225,235,242,.08)"),u.addColorStop(.6,"rgba(225,235,242,.16)"),u.addColorStop(1,"rgba(225,235,242,0)"),i.fillStyle=u,i.fillRect(e,t,n-e,r-t),i.restore()}function J1(i,e){let t=Hd(i),n=Wd(t),r=qd(i),s=i==="maru",o=Bt(4096,1024,(a,l,c)=>{let u=l/2048,d=St(i.length*13+(e?5:0)),f=g=>{let M=0;for(let R=1;R<t.length;R++){let[w,A]=t[R-1],[P,O]=t[R],C=Math.hypot(P-w,O-A);if(g<=O){M+=C*Math.max(0,Math.min(1,(g-A)/(O-A)));break}M+=C}return c-M/n*c},h=g=>(g/r+.5)*l,p=Vd[bo(i)],y=j1(i,e),m=s?.64:.67,x=s?"rgba(150,40,50,.8)":i==="chuo"?"rgba(170,60,40,.75)":"rgba(60,90,140,.75)";if(s){let g=a.createLinearGradient(0,f(3.15),0,f(1));g.addColorStop(0,"#d72d24"),g.addColorStop(.55,"#c9261e"),g.addColorStop(1,"#b0201a"),a.fillStyle=g,a.fillRect(0,0,l,c),a.fillStyle="#5a5754",a.fillRect(0,0,l,f(p));for(let M=0;M<300;M++)a.fillStyle=`rgba(60,60,58,${.03+d()*.05})`,a.fillRect(d()*l,d()*f(p),20+d()*200,2+d()*6)}else{let g=a.createLinearGradient(0,f(3.2),0,f(1));g.addColorStop(0,"#d9dcde"),g.addColorStop(.3,"#c6cacd"),g.addColorStop(.48,"#d6d9db"),g.addColorStop(.62,"#bfc3c6"),g.addColorStop(1,"#a9adb0"),a.fillStyle=g,a.fillRect(0,0,l,c);for(let M=0;M<5e3;M++)a.fillStyle=`rgba(${d()<.5?"255,255,255":"70,72,74"},${.025+d()*.045})`,a.fillRect(d()*l,d()*c,40+d()*300,u*.8);for(let M=-r/2+1.6;M<r/2;M+=2.4)a.fillStyle="rgba(60,62,64,.10)",a.fillRect(h(M),f(3.15),1.2*u,f(1.05)-f(3.15));a.fillStyle="#8e9295",a.fillRect(0,0,l,f(p));for(let M=0;M<300;M++)a.fillStyle=`rgba(50,50,48,${.03+d()*.05})`,a.fillRect(d()*l,d()*f(p),20+d()*200,2+d()*6)}a.fillStyle="rgba(30,30,30,.4)",a.fillRect(0,f(p),l,2.5*u);let v=s?2.88:2.86,T=s?1.96:1.92,b=[-r/2+(s?1.75:.7),r/2-(e?s?2.35:2.6:s?1.75:.7)],_=[b[0],...y.flatMap(g=>[g-m-.32,g+m+.32]),b[1]];for(let g=0;g<_.length;g+=2){let M=_[g]+.2,R=_[g+1]-.2;if(R-M<.45)continue;let w=Math.max(1,Math.round((R-M)/1.75));for(let A=0;A<w;A++){let P=M+(R-M)*A/w+(A?.07:0),O=M+(R-M)*(A+1)/w-(A<w-1?.07:0);Yl(a,h(P),f(v),h(O),f(T),(s?9:5)*u,u,x)}}for(let g of y){let M=h(g-m),R=h(g+m),w=f(s?3:3.08),A=f(1);if(a.fillStyle=s?"#c4241d":"#bcc0c3",a.fillRect(M,w,R-M,A-w),!s){let P=a.createLinearGradient(M,0,R,0);P.addColorStop(0,"rgba(255,255,255,.08)"),P.addColorStop(.5,"rgba(0,0,0,.06)"),P.addColorStop(1,"rgba(255,255,255,.08)"),a.fillStyle=P,a.fillRect(M,w,R-M,A-w)}a.strokeStyle="rgba(20,20,20,.8)",a.lineWidth=2.4*u,a.strokeRect(M,w,R-M,A-w),a.lineWidth=2*u,a.beginPath(),a.moveTo((M+R)/2,w),a.lineTo((M+R)/2,A),a.stroke();for(let P of[-1,1])Yl(a,h(g+P*m*.5-.15),f(s?2.92:2.88),h(g+P*m*.5+.15),f(s?1.6:1.7),5*u,u,x)}if(s){let g=f(3.115),M=f(3.025);a.fillStyle="#f4f2ec",a.fillRect(0,g,l,M-g),a.strokeStyle="#c9261e",a.lineWidth=1.5*u,a.beginPath();for(let R=0;R<=l;R+=2){let w=(g+M)/2+Math.sin(R/l*r/.5*Math.PI*2)*(M-g)*.26;R?a.lineTo(R,w):a.moveTo(R,w)}a.stroke();for(let R of[-r/2+.95,...e?[]:[r/2-.95]]){let w=h(R),A=f(2.42),P=(f(2.18)-f(2.66))/2;a.fillStyle="#e8e6e0",a.beginPath(),a.arc(w,A,P+7*u,0,7),a.fill(),a.fillStyle="#0f1214",a.beginPath(),a.arc(w,A,P+3*u,0,7),a.fill();let O=a.createLinearGradient(w-P,A-P,w+P,A+P);O.addColorStop(0,"#5c6a70"),O.addColorStop(.5,"#283236"),O.addColorStop(1,"#1a2023"),a.fillStyle=O,a.beginPath(),a.arc(w,A,P,0,7),a.fill()}if(e){let R=r/2-1.15;a.fillStyle="#0e1012",a.beginPath(),a.roundRect(h(R),f(3.28),l-h(R)+60*u,f(1.34)-f(3.28),[80*u,0,0,80*u]),a.fill();let w=a.createLinearGradient(0,f(3),0,f(2));w.addColorStop(0,"#55636b"),w.addColorStop(.5,"#232d33"),w.addColorStop(1,"#151b1f"),a.fillStyle=w,a.beginPath(),a.roundRect(h(R+.28),f(2.98),l-h(R+.28)+40*u,f(2.02)-f(2.98),[50*u,0,0,50*u]),a.fill();let A=r/2-1.5,P=h(A-.27),O=h(A+.27);a.strokeStyle="rgba(20,20,20,.8)",a.lineWidth=2.4*u,a.beginPath(),a.roundRect(P,f(3),O-P,f(1.05)-f(3),8*u),a.stroke(),Yl(a,h(A-.19),f(2.88),h(A+.19),f(2.1),8*u,u,x),a.fillStyle="#cfd1d2",a.fillRect(O+6*u,f(2.2),4*u,f(1.4)-f(2.2)),a.fillStyle="#f4f2ec",a.beginPath(),a.moveTo(h(r/2-3.15),f(3.11)),a.lineTo(h(r/2-2.8),f(3.11)),a.bezierCurveTo(h(r/2-2.6),f(2.4),h(r/2-2.1),f(1.6),h(r/2-1.95),f(.98)),a.lineTo(h(r/2-2.75),f(.98)),a.bezierCurveTo(h(r/2-2.85),f(1.6),h(r/2-3.05),f(2.4),h(r/2-3.15),f(3.11)),a.fill(),a.strokeStyle="#f4f2ec",a.lineWidth=5*u,a.beginPath(),a.moveTo(h(r/2-3.4),f(3.07)),a.bezierCurveTo(h(r/2-3.32),f(2.4),h(r/2-3.1),f(1.6),h(r/2-3),f(.98)),a.stroke()}}else{let g=Xd[i];if(a.fillStyle=g,a.fillRect(0,f(1.86),l,f(1.64)-f(1.86)),a.fillStyle="rgba(255,255,255,.18)",a.fillRect(0,f(1.86),l,2*u),a.fillStyle=g,a.fillRect(0,f(3.08),l,f(2.99)-f(3.08)),a.fillStyle="#141617",a.fillRect(h(y[1]+1.2),f(3.04),70*u,f(2.9)-f(3.04)),a.fillStyle="rgba(255,170,60,.85)",a.fillRect(h(y[1]+1.2)+8*u,f(3),50*u,4*u),e){let M=r/2-.75;a.fillStyle="#0e1012",a.fillRect(h(M),f(3.12),l,f(1.95)-f(3.12));let R=r/2-1.6,w=h(R-.3),A=h(R+.3);a.strokeStyle="rgba(20,20,20,.75)",a.lineWidth=2.4*u,a.strokeRect(w,f(3.05),A-w,f(1.05)-f(3.05)),Yl(a,h(R-.22),f(2.86),h(R+.22),f(2.1),5*u,u,x)}}a.fillStyle="rgba(25,25,25,.45)",a.fillRect(0,f(1.02),l,3*u);let S=a.createLinearGradient(0,f(1.45),0,f(.98));S.addColorStop(0,"rgba(70,58,48,0)"),S.addColorStop(1,"rgba(70,58,48,.32)"),a.fillStyle=S,a.fillRect(0,f(1.45),l,f(.98)-f(1.45)),Wt(a,l,c,{streaks:.35,stains:.25,rust:.05,seed:71+i.length})},{rough:s?.3:.2,metal:s?.08:.5,clean:!0});return o.map.userData.maxTex=4096,o.map.anisotropy=8,o}function Q1(i){return Bt(1024,1024,(e,t,n)=>{let r=t/512,s=Wu[bo(i)],o=l=>(l/(2*s)+.5)*t,a=l=>n-(l-.95)/2.75*n;if(i==="maru"){let l=e.createLinearGradient(0,a(3.5),0,a(1));l.addColorStop(0,"#d42c23"),l.addColorStop(1,"#b3211b"),e.fillStyle=l,e.fillRect(0,0,t,n),e.fillStyle="#5a5754",e.fillRect(0,0,t,a(3.5)),e.fillStyle="#0e1012",e.beginPath(),e.roundRect(o(-1.36),a(3.4),o(1.36)-o(-1.36),a(1.3)-a(3.4),[170*r,170*r,110*r,110*r]),e.fill();let c=e.createLinearGradient(0,a(3),0,a(2));c.addColorStop(0,"#62717a"),c.addColorStop(.35,"#2c3840"),c.addColorStop(1,"#141a1e"),e.fillStyle=c,e.beginPath(),e.roundRect(o(-1.14),a(3),o(1.14)-o(-1.14),a(2.02)-a(3),[110*r,110*r,40*r,40*r]),e.fill(),e.fillStyle="rgba(0,0,0,.6)",e.fillRect(o(-.42),a(3),5*r,a(2.02)-a(3)),e.fillStyle="rgba(230,238,245,.18)",e.beginPath(),e.ellipse(o(-.4),a(2.8),110*r,34*r,-.15,0,7),e.fill(),e.fillStyle="#050607",e.fillRect(o(-.75),a(3.24),o(.75)-o(-.75),a(3.05)-a(3.24)),e.fillStyle="#ffb43a",e.font=`700 ${20*r}px ${Ll}`,e.textAlign="center",e.fillText("\u6C60\u888B",o(.25),a(3.09)),e.fillStyle="#ff8a2a",e.font=`700 ${14*r}px ${Ll}`,e.fillText("A",o(-.55),a(3.09));for(let d of[-1,1]){e.fillStyle="#24272a",e.beginPath(),e.roundRect(o(d*.98)-34*r,a(1.58)-13*r,68*r,26*r,12*r),e.fill();for(let f of[-1,1])e.fillStyle="#fffbe8",e.beginPath(),e.arc(o(d*.98)+f*12*r,a(1.58),7.5*r,0,7),e.fill();e.fillStyle="#5a1210",e.beginPath(),e.arc(o(d*.72),a(1.58),6*r,0,7),e.fill()}e.fillStyle="#e9e7e2",e.fillRect(o(-.18),a(1.25),o(.18)-o(-.18),4*r);let u=e.createLinearGradient(0,a(1.3),0,a(.95));u.addColorStop(0,"rgba(60,45,35,0)"),u.addColorStop(1,"rgba(40,30,25,.45)"),e.fillStyle=u,e.fillRect(0,a(1.3),t,a(.95)-a(1.3))}else{e.fillStyle="#cfd2d4",e.fillRect(0,0,t,n),e.fillStyle="#8e9295",e.fillRect(0,0,t,a(3.5)),e.fillStyle="#101315",e.beginPath(),e.roundRect(o(-1.42),a(3.42),o(1.42)-o(-1.42),a(1.95)-a(3.42),30*r),e.fill();let l=e.createLinearGradient(0,a(3.2),0,a(2.1));l.addColorStop(0,"#5a6870"),l.addColorStop(.45,"#25303a"),l.addColorStop(1,"#141a1d"),e.fillStyle=l,e.fillRect(o(-1.3),a(3.12),o(1.3)-o(-1.3),a(2.05)-a(3.12)),e.fillStyle="#0a0b0c",e.fillRect(o(-.36),a(3.12),o(.36)-o(-.36),a(2.05)-a(3.12)),e.fillStyle="rgba(60,72,80,.8)",e.fillRect(o(-.3),a(3),o(.3)-o(-.3),a(2.3)-a(3)),e.fillStyle="#050607",e.fillRect(o(-.78),a(3.37),o(.78)-o(-.78),a(3.17)-a(3.37)),e.fillStyle=i==="chuo"?"#ff8a2a":"#ffd23a",e.font=`700 ${20*r}px ${Ll}`,e.textAlign="center",e.fillText(i==="chuo"?"\u5FEB\u901F":"\u5404\u99C5\u505C\u8ECA",o(0),a(3.21)),e.fillStyle=Xd[i],e.fillRect(0,a(1.95),t,a(1.62)-a(1.95));for(let u of[-1,1])e.fillStyle="#1d1f21",e.beginPath(),e.roundRect(o(u*1.02)-34*r,a(1.47)-13*r,68*r,26*r,6*r),e.fill(),e.fillStyle="#fff6dc",e.fillRect(o(u*1.02)-26*r,a(1.47)-7*r,28*r,14*r),e.fillStyle="#6a1512",e.fillRect(o(u*1.02)+8*r,a(1.47)-6*r,16*r,12*r);let c=e.createLinearGradient(0,a(1.4),0,a(.95));c.addColorStop(0,"rgba(60,50,40,0)"),c.addColorStop(1,"rgba(50,42,35,.4)"),e.fillStyle=c,e.fillRect(0,a(1.4),t,a(.95)-a(1.4))}Wt(e,t,n,{streaks:.3,stains:.2,seed:81})},{rough:i==="maru"?.3:.32,metal:i==="maru"?.08:.3,clean:!0})}function Yd(i,e){let t=Hd(i),n=Z1(t),r=Wd(t),s=qd(i),o=s-.5,a=o/2,l=i==="maru",c=Vd[bo(i)],u=Wu[bo(i)],d=new Rt,f=new Map,h=(g,M)=>{M.attributes.uv||M.setAttribute("uv",new Ne(new Float32Array(M.attributes.position.count*2),2));let R=f.get(g);R||(R=[],f.set(g,R)),R.push(M.index?M.toNonIndexed():M)},p=(g,M,R,w,A,P,O,C=0)=>{let N=new Xe(A,P,O);C&&N.rotateX(C),N.translate(M,R,w),h(g,N)},y=(g,M,R,w,A,P,O,C)=>{let N=new On,F=A/2-C,U=O/2-C;N.moveTo(-F,-O/2),N.lineTo(F,-O/2),N.absarc(F,-U,C,-Math.PI/2,0,!1),N.lineTo(A/2,U),N.absarc(F,U,C,0,Math.PI/2,!1),N.lineTo(-F,O/2),N.absarc(-F,U,C,Math.PI/2,Math.PI,!1),N.lineTo(-A/2,-U),N.absarc(-F,-U,C,Math.PI,Math.PI*1.5,!1);let G=new Yn(N,{depth:P,bevelEnabled:!0,bevelSize:Math.min(.04,P*.3),bevelThickness:Math.min(.04,P*.3),bevelSegments:2,curveSegments:4});G.rotateX(-Math.PI/2),G.translate(M,R-P/2,w),h(g,G)},m=(g,M,R,w,A,P,O,C=12)=>{let N=new Xt(A,A,P,C);O==="x"?N.rotateZ(Math.PI/2):O==="z"&&N.rotateX(Math.PI/2),N.translate(M,R,w),h(g,N)},x=(g,M,R,w,A)=>{let P=[],O=[],C=[];for(let q=0;q<M;q++)for(let ue=0;ue<g;ue++){let ne=R(ue,q);P.push(ne[0],ne[1],ne[2]),O.push(ne[3],ne[4])}for(let q=0;q+1<M;q++)for(let ue=0;ue+1<g;ue++){let ne=q*g+ue,z=ne+1,be=ne+g,Se=be+1;C.push(ne,z,Se,ne,Se,be)}let N=new ct;N.setAttribute("position",new Ne(P,3)),N.setAttribute("uv",new Ne(O,2)),N.setIndex(C),N.computeVertexNormals();let F=0,U=N.attributes.normal,G=N.attributes.position,B=new V,H=new V;for(let q=0;q<U.count;q++)B.fromBufferAttribute(G,q),H.fromBufferAttribute(U,q),F+=Math.sign(A(B,H));if(F<0){for(let q=0;q<C.length;q+=3){let ue=C[q+1];C[q+1]=C[q+2],C[q+2]=ue}N.setIndex(C),N.computeVertexNormals()}h(w,N)},v=J1(i,e),T=Je(l?5920596:9080465,{rough:.6,metal:l?.15:.35}),b=(g,M,R)=>R>0&&e?a+K1(i,g,M):R*a;{let g=[0];for(let w=1;w<n.length;w++)g.push(g[w-1]+Math.hypot(n[w][0]-n[w-1][0],n[w][1]-n[w-1][1]));let M=n.findIndex(w=>w[1]>=c-.01),R=4;for(let w of[1,-1])for(let[A,P,O]of[[0,M,v],[M,n.length-1,T]])x(R+1,P-A+1,(C,N)=>{let F=n[A+N],U=C/R,G=U<=0?b(F[0],F[1],-1):U>=1?b(F[0],F[1],1):-a+o*U;return[w*F[0],F[1],G,G/s+.5,g[A+N]/r]},O,(C,N)=>N.x*C.x+N.y*(C.y-2))}let _=Je(l?12067613:11843771,{rough:.45,metal:l?.1:.5}),S=Q1(i);for(let g of[-1,1])if(e&&g>0){x(23,n.length,(A,P)=>{let[O,C]=n[P],N=O*(-1+2*A/22);return[N,C,b(N,C,1),N/(2*u)+.5,(C-.95)/2.75]},S,(A,P)=>P.z);let w=Je(2763822,{rough:.6,metal:.4});l?(x(23,2,(A,P)=>{let O=n[0][0]*.92*(-1+2*A/22);return[O,P?1:.42,b(O,1,1)-.06-(1-P)*.05,0,0]},w,(A,P)=>P.z),p(Je(3815478,{rough:.5,metal:.6}),0,.78,a+.55,.28,.2,.5)):(p(w,0,.6,a+.12,2.4,.5,.1,.3),p(Je(3815478,{rough:.5,metal:.6}),0,.82,a+.35,.3,.22,.55));for(let A of[-1,1])p(Je(1118481),A*.55,2.12,b(A*.55,2.12,1)+.02,.03,.5,.02)}else{let R=[...t.map(([N,F])=>[-N,F]),...[...t].reverse().map(([N,F])=>[N,F])];R.push(R[0]);let w=[],A=[],P=0,O=2.2;for(let N=0;N+1<R.length;N++){let F=R[N],U=R[N+1],G=[F,U,[P,O]],B=g>0?[0,1,2]:[0,2,1];for(let H of B){let q=G[H];w.push(q[0],q[1],g*a),A.push(0,0)}}for(let N=0;N<w.length;N+=9){let F=w[N+3]-w[N],U=w[N+4]-w[N+1],G=w[N+6]-w[N],B=w[N+7]-w[N+1];if((F*B-U*G)*g<0)for(let H=0;H<3;H++){let q=w[N+3+H];w[N+3+H]=w[N+6+H],w[N+6+H]=q}}let C=new ct;C.setAttribute("position",new Ne(w,3)),C.setAttribute("uv",new Ne(A,2)),C.computeVertexNormals(),h(_,C),p(Je(1842462,{rough:.9}),0,2,g*(a+.12),1.05,2.05,.24);for(let N=0;N<4;N++)p(Je(2895150,{rough:.8}),0,2,g*(a+.03+N*.055),1.09,2.09,.015)}{let g=t[t.length-1][1];if(l){let M=Je(8224897,{rough:.6,metal:.2}),R=Je(6975089,{rough:.6,metal:.3});for(let w of[-4.4,4.4]){y(M,0,g+.08,w,1.9,.16,3.3,.35);for(let A=-5;A<=5;A++)p(R,0,g+.165,w+A*.26,1.4,.01,.07)}}else{let M=Je(12172736,{rough:.45,metal:.55}),R=Je(4869713,{rough:.6,metal:.4});for(let w of[-4.6,4.6]){y(M,0,g+.14,w,1.9,.28,2.6,.2);for(let A of[-1,1])m(R,A*.45,g+.29,w,.32,.03,"y",16)}}for(let M of[-1,1])p(Je(7238261,{rough:.5,metal:.6}),M*(t[5][0]-.02),c,0,.05,.05,o);if(!l&&!e){let M=Je(3948353,{rough:.5,metal:.6}),R=Je(14078664,{rough:.4}),w=1.2;for(let O of[-1,1])m(R,O*.5,g+.12,w,.08,.22,"y",8);p(M,0,g+.26,w,1.2,.06,.6);let A=(O,C,N,F,U,G,B)=>{let H=new V(O,C,N),q=new V(F,U,G),ue=H.distanceTo(q),ne=new Xt(B,B,ue,6);ne.applyQuaternion(new Zt().setFromUnitVectors(new V(0,1,0),q.clone().sub(H).normalize())),ne.translate((O+F)/2,(C+U)/2,(N+G)/2),h(M,ne)},P=4.95;A(0,g+.3,w-.3,0,g+.85,w+.9,.05),A(0,g+.85,w+.9,0,P-.05,w-.2,.035),p(M,0,P,w-.2,1.8,.05,.1),p(M,0,P-.06,w-.2,1.4,.04,.3)}}{let g=Je(1513498,{rough:.85}),M=Je(5001041,{rough:.6,metal:.4}),R=Je(2763564,{rough:.7,metal:.3});p(g,0,.94,0,2.5,.1,o-6.4);let w=St(i.length*3+(e?1:0));for(let A=-a+4.6;A<a-4.6;){let P=.8+w()*1.8,O=(w()<.5?-1:1)*(.55+w()*.35);p(w()<.5?M:R,O,.68,A+P/2,.7+w()*.4,.45+w()*.15,P),A+=P+.2+w()*.6}l&&p(Je(3948096,{rough:.6,metal:.3}),0,.9,0,t[0][0]*2-.04,.16,o-5.6)}{let g=Je(2960169,{rough:.6,metal:.5}),M=Je(3814448,{rough:.4,metal:.7}),R=Je(10131606,{rough:.25,metal:.9}),w=Je(4867908,{rough:.5,metal:.5}),A=l?.7175:.5335;for(let P of[-a+2.6,a-2.6]){for(let O of[-1,1]){p(g,O*(A+.3),.62,P,.14,.22,2.5);for(let C of[-1.05,1.05])p(g,O*(A+.3),.46,P+C,.2,.24,.36),m(w,O*(A+.3),.66,P+C,.09,.22,"y",8),m(M,O*(A+.02),.43,P+C,.43,.1,"x",18),m(R,O*A,.43,P+C,.43,.04,"x",18);l&&(p(g,O*1.25,.45,P,.5,.08,.35),p(Je(5920336,{rough:.5,metal:.6}),O*1.45,.22,P,.3,.05,.4))}for(let O of[-1.05,1.05])m(g,0,.43,P+O,.08,2*A,"x",8);p(g,0,.78,P,2,.16,.5)}}for(let[g,M]of f){let R=Wi(M.map(w=>{let A=w.clone();for(let P of Object.keys(A.attributes))P!=="position"&&P!=="normal"&&P!=="uv"&&A.deleteAttribute(P);return A}),!1);R&&d.add(new it(R,g))}return d.traverse(g=>{g instanceof it&&(g.castShadow=!0,g.receiveShadow=!0)}),{name:i+(e?"_cab":""),kind:i,cab:e,len:s,group:d}}function Zl(i,e,t,n,r,s,o){let a=n*n/(2*r),l=n/r;return c=>{let u=c-s;if(u<-l){let y=e-a+(u+l)*n;return y<i?null:y}if(u<0){let y=u+l;return e-a+n*y-.5*r*y*y}if(u<o)return e;let d=u-o,f=22,h=f/r,p=d<h?e+.5*r*d*d:e+.5*r*h*h+f*(d-h);return p>t?null:p}}function Zd(i){let t=(_,S)=>{let g=0,M=_.len;for(let R=0;R<40;R++){let w=(g+M)/2;_.at(w).x<S?g=w:M=w}return(g+M)/2},n=(_,S)=>{let g=0,M=_.len;for(let R=0;R<40;R++){let w=(g+M)/2;_.at(w).x>S?g=w:M=w}return(g+M)/2},r=i.maruA.reversed(),s=i.maruB,o=n(r,is),a=n(r,rs),l=t(s,is),c=t(s,rs),u=t(s,51)+108+5*.5,d=_=>{let S=u+11*_;return S<l-30||S>c+150?null:S},f=_=>{let S=_-78,g=a-20+(S>0?8*S+.12*S*S:8*S);return g<a-150||g>o+150?null:g},h=i.chuoN,p=i.chuoS.reversed(),y=i.sobuA,m=i.sobuB.reversed(),x=_=>S=>pn(_.at(S).x),v=_=>S=>ns(_.at(S).x),T=[{kind:"maru",path:r,y:()=>nt,cars:6,len:18,gap:.5,visible:_=>_>a-16&&_<o+16,head:f},{kind:"maru",path:s,y:()=>nt,cars:6,len:18,gap:.5,visible:_=>_>l-16&&_<c+16,head:d},{kind:"chuo",path:h,y:x(h),cars:10,len:20,gap:.5,head:Zl(t(h,-420),t(h,64),t(h,1200),16,1,-55,35)},{kind:"chuo",path:p,y:x(p),cars:10,len:20,gap:.5,head:Zl(n(p,900),n(p,-128),n(p,-700),16,1,55,35)},{kind:"sobu",path:y,y:v(y),cars:10,len:20,gap:.5,head:Zl(t(y,-420),t(y,62),t(y,1500),16,.9,-62,35)},{kind:"sobu",path:m,y:v(m),cars:10,len:20,gap:.5,head:Zl(n(m,1100),n(m,-128),n(m,-700),15,.9,100,30)}],b=[...T];for(let _ of T)if(_.kind!=="maru"){let S=_.head;b.push({..._,head:g=>S(g-150/2)})}return{runs:b,period:150}}function jd(i,e){let t=[];for(let n of i.runs){let r=(e%i.period+i.period)%i.period;for(let s of[r-i.period,r,r+i.period]){let o=n.head(s);if(o!==null)for(let a=0;a<n.cars;a++){let l=o-a*(n.len+n.gap)-1.6,c=l-n.len+3.2;if(c<-50||l>n.path.len+50||n.visible&&!n.visible((l+c)/2))continue;let u=n.path.at(l),d=n.path.at(c),f=n.y(l),h=n.y(c),p=new V((u.x+d.x)/2,(f+h)/2,(u.z+d.z)/2),y=new V(u.x-d.x,f-h,u.z-d.z).normalize(),m=new V().crossVectors(y,new V(0,1,0)).normalize(),x=new V().crossVectors(m,y),v=new ut().makeBasis(m.multiplyScalar(-1),x,y).setPosition(p),T=a===0||a===n.cars-1;a===n.cars-1&&v.multiply(new ut().makeRotationY(Math.PI)),t.push({kind:n.kind,cab:T,front:a===0,m:v})}}}return t}function $1(i){return(e,t,n)=>{if(e>-160&&e<300){let r=i.riverS.project(e,t);if(r.lat<0&&r.dist<80){let s=i.chuoS.project(e,t);if(s.lat>-4&&s.dist<60)return pn(e)-.6}}if(e>-20&&e<82){let r=i.sotobori.project(e,t),s=i.maruA.project(e,t),o=i.maruB.project(e,t),a=s.lat>-8.5&&o.lat<8.5&&s.dist<30;if(r.dist<10&&r.lat>=-sn-1&&r.lat<sn+2.5&&a&&e>8)return Math.min(n,nt-.5);if(r.dist<10&&r.lat>=-sn+1.5&&r.lat<sn+1)return i.sbY(e,t);let l=i.riverN.project(e,t);if(e>8&&r.lat<-sn+1.5&&l.lat>0&&l.dist<40&&s.lat>-11&&o.lat<9&&s.dist<30)return Math.min(n,nt-.5,4.6+Math.max(0,l.lat-.8)*.6)}return n}}function ey(i,e,t){let n=i.roads.filter(a=>ql[a.k]&&!a.bridge).map(a=>({w:ql[a.k],g:a.g})),r=(a,l,c)=>{let u=1e9;for(let d=1;d<c.length;d++){let f=c[d-1][0],h=c[d-1][1],p=c[d][0]-f,y=c[d][1]-h,m=p*p+y*y||1,x=Math.max(0,Math.min(1,((a-f)*p+(l-h)*y)/m));u=Math.min(u,Math.hypot(a-f-p*x,l-h-y*x))}return u},s=(a,l,c)=>{let u=!1;for(let d=0,f=c.length-1;d<c.length;f=d++){let[h,p]=c[d],[y,m]=c[f];p>l!=m>l&&a<(y-h)*(l-p)/(m-p)+h&&(u=!u)}return u},o=t.filter(a=>Math.hypot(a.g[0][0],a.g[0][1])<900);return(a,l,c)=>{for(let f of n)if(r(a,l,f.g)<f.w/2+c)return!1;for(let f of i.rails)if(r(a,l,f.g)<3+c)return!1;let u=e.riverN.project(a,l),d=e.riverS.project(a,l);if(u.dist<60&&d.dist<60&&u.lat<c&&d.lat>-c)return!1;for(let f of o)if(Math.abs(f.g[0][0]-a)<150&&Math.abs(f.g[0][1]-l)<150&&s(a,l,f.g))return!1;return!0}}function ty(i,e){let t=i.sotobori,n=2,r=Math.ceil(t.len/n)+1,s=[];for(let d=0;d<r;d++){let f=t.at(d*n);s.push(e.raw(f.x,f.z))}let o=12,a=s.map((d,f)=>{let h=0,p=0;for(let y=-o;y<=o;y++){let m=s[Math.min(r-1,Math.max(0,f+y))],x=1-Math.abs(y)/(o+1);h+=m*x,p+=x}return h/p}),l=nt+4.6,c=0;for(let d=0;d<r;d++){let f=t.at(d*n).x;f>14&&f<42&&(c=Math.max(c,l-a[d]))}let u=a.map((d,f)=>{let h=t.at(f*n).x,p=h<14?14-h:h>42?h-42:0,y=Math.max(0,1-p/30);return d+c*y*y*(3-2*y)});return(d,f)=>{let h=Math.max(0,Math.min(t.len,t.project(d,f).s))/n,p=Math.min(r-2,Math.floor(h)),y=h-p;return u[p]*(1-y)+u[p+1]*y}}async function Kd(i,e=()=>{},t={}){cd("summer"),bd(t.season??"spring");let[n,r,s,o,a,l]=await Promise.all([i.bin("dem_near.bin"),i.bin("dem_far.bin"),i.json("osm.json"),i.json("plateau.json"),i.image("photo_near.jpg"),i.image("photo_far.jpg")]);await ud(i.texture,t.normals),Ol.length=0,wu.length=0,Au(!0),await e("data");let c=new Gl(Cu(n),Cu(r)),u=yd(s);c.flatten((b,_)=>{if(b<-250||b>800)return!1;let S=u.riverN.project(b,_),g=u.riverS.project(b,_);return S.dist<28&&S.lat<26||g.dist<28&&g.lat>-26||S.lat<0&&g.lat>0&&S.dist<200});let d=wd(u,c);u.sbY=ty(u,c),c.override=$1(u);let f=Ad(u);c.hole=(b,_)=>f(b,_)||b>Et.x0+.5&&b<Et.x1-.5&&_>Et.z0-12&&_<Et.z1+2&&c.raw(b,_)<17;let h=new Rt;h.add(vd(c,Pu(a,640,c),Pu(l,5e3,c),t.detail??1)),await e("ground"),h.add(Rd(u,d)),h.add(Id(u,(b,_)=>c.height(b,_))),h.add(Od()),await e("rail");let p=(b,_)=>Math.hypot(b,_)<450||b>0&&Math.abs(Math.atan2(_,b)-.35)<.75,y=(b,_)=>{if(f(b,_))return!0;if(b>-170&&b<300){let S=u.riverS.project(b,_),g=u.chuoS.project(b,_);if(S.lat<.5&&g.lat>-2.5&&g.dist<70)return!0}return!1},m=o.buildings.map((b,_)=>({id:-1-_,key:b.id,g:b.g,h:b.h,lv:null,mh:null,ml:null,part:!1,k:"yes"})),x=(b,_)=>{if(b<40||b>330)return null;let S=u.riverN.project(b,_);if(!(S.lat>0&&S.lat<22&&S.dist<40))return null;let g=u.riverN.dir(S.s,4),M=u.riverN.at(S.s),R=g.dz,w=-g.dx;return(b-M.x)*R+(_-M.z)*w<0&&(R=-R,w=-w),{tx:g.dx,tz:g.dz,nx:R,nz:w}};h.add(Fd(m,c,y,{radius:2600,keep:p,riverside:x})),h.add(zd(u,c,ey(s,u,m))),h.add(Gd(s,u,c,(b,_)=>c.hole(b,_))),Au(!1),await e("town");let v=Zd(u),T=[];for(let b of["chuo","sobu","maru"])for(let _ of[!1,!0])T.push(Yd(b,_));return{world:h,ground:c,lines:u,models:T,timetable:v,walkways:[...Ol],obstacles:[...wu]}}var pr={path:""};async function Jd(i){let e=await fetch(pr.path+"textures/"+i+".jpg");if(!e.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC textures/"+i+".jpg");let t=await createImageBitmap(await e.blob()),n=document.createElement("canvas");n.width=t.width,n.height=t.height,n.getContext("2d",{willReadFrequently:!0}).drawImage(t,0,0);let r=new jt(n);return r.name=i,r.colorSpace=i.endsWith("_nor")?zn:Ut,r.anisotropy=8,r.wrapS=r.wrapT=Vt,r.needsUpdate=!0,r}var Qd={bin:async i=>{let e=await fetch(pr.path+"data/"+i);if(!e.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+i);return e.arrayBuffer()},json:async i=>{let e=await fetch(pr.path+"data/"+i);if(!e.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+i);return e.json()},image:async i=>{let e=await fetch(pr.path+"data/"+i);if(!e.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+i);let t=await createImageBitmap(await e.blob()),n=document.createElement("canvas");return n.width=t.width,n.height=t.height,n.getContext("2d",{willReadFrequently:!0}).drawImage(t,0,0),n},texture:Jd};function ny(i){let e=new Float32Array(i.length);for(let t=0;t<i.length;t++)e[t]=tr.fromHalfFloat(i[t]);return e}function $d(i){let e=new DataView(i),t=n=>e.getFloat32(16+n*4,!0);return{nu:e.getUint32(4,!0),nv:e.getUint32(8,!0),ny:e.getUint32(12,!0),u0:t(0),v0:t(1),y0:t(2),pu:t(3),pv:t(4),py:t(5),data:new Uint8Array(i,3,1)[0]===50?ny(new Uint16Array(i,40)):new Float32Array(i,40)}}function iy(i){let e=i.nu*i.nv*i.ny,t=[];for(let n=0;n<6;n++){let r=new Uint16Array(e*4);for(let o=0;o<e;o++){for(let a=0;a<3;a++)r[o*4+a]=tr.toHalfFloat(Math.max(0,i.data[o*18+n*3+a]));r[o*4+3]=tr.toHalfFloat(1)}let s=new Ur(r,i.nu,i.nv,i.ny);s.format=cn,s.type=Ot,s.minFilter=s.magFilter=wt,s.wrapS=s.wrapT=s.wrapR=Xn,s.needsUpdate=!0,t.push(s)}return t}function ep(i,e,t){let n=iy(e),r={giTex0:{value:n[0]},giTex1:{value:n[1]},giTex2:{value:n[2]},giTex3:{value:n[3]},giTex4:{value:n[4]},giTex5:{value:n[5]},giOrigin:{value:new V(e.u0,e.v0,e.y0)},giPitch:{value:new V(e.pu,e.pv,e.py)},giCount:{value:new V(e.nu,e.nv,e.ny)},giAxes:{value:new Ct(Iu.x,Iu.z,Du.x,Du.z)},giScale:{value:t}},s=new Set;return i.traverse(o=>{if(!(o instanceof it))return;let a=o.material;if(!(a instanceof qt)||s.has(a))return;s.add(a);let l=a.onBeforeCompile,c=a.customProgramCacheKey(),u=a.userData,d=typeof u.weather=="number"?u.weather:1,f=!(u.organic||u.canopy||u.indoor||u.lamp||u.clean)&&!a.transparent&&a.emissive.r+a.emissive.g+a.emissive.b<=0&&d>0;a.onBeforeCompile=(h,p)=>{l?.call(a,h,p),Object.assign(h.uniforms,r,{weatherAmt:{value:d}}),h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vGiWorld;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
          { vec4 gp=vec4(transformed,1.0);
            #ifdef USE_INSTANCING
              gp=instanceMatrix*gp;
            #endif
            vGiWorld=(modelMatrix*gp).xyz; }`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vGiWorld;
        uniform highp sampler3D giTex0,giTex1,giTex2,giTex3,giTex4,giTex5;
        uniform vec3 giOrigin,giPitch,giCount;uniform vec4 giAxes;uniform float giScale;uniform float weatherAmt;
        ${f?`
        float wvh(ivec2 p){uint h=uint(p.x)*1597334677u^uint(p.y)*3812015801u;h^=h>>16;h*=2246822519u;h^=h>>13;return float(h&65535u)/65535.;}
        float wvn(vec2 x){vec2 i=floor(x),f=x-i;f=f*f*(3.-2.*f);ivec2 k=ivec2(i);
          float a=wvh(k),b=wvh(k+ivec2(1,0)),c=wvh(k+ivec2(0,1)),d=wvh(k+ivec2(1,1));return a+(b-a)*f.x+(c-a)*f.y+(a-b-c+d)*f.x*f.y;}`:""}`).replace("#include <map_fragment>",f?`#include <map_fragment>
        { // age: grime blotches and rain streaks (src/render.cpp weatherK)
          vec3 n=normalize(cross(dFdx(vGiWorld),dFdy(vGiWorld)));
          float vert=1.-abs(n.y),a=abs(n.x)>abs(n.z)?vGiWorld.z:vGiWorld.x;
          vec2 p=vert>.5?vec2(a,vGiWorld.y):vGiWorld.xz;
          float g=wvn(p*.7)*.6+wvn(p*2.3+vec2(17,3))*.4;
          // (gentle, as the WASM renderer: strong blotches read as CG noise)
          float k=.95-.2*smoothstep(.45,.85,g);
          if(vert>.5){float st=wvn(vec2(a*3.5,vGiWorld.y*.35+5.));k*=1.-.22*smoothstep(.5,.9,st)*vert;}
          k=1.-(1.-k)*weatherAmt;
          float t=min(1.,(1.-k)*2.2);
          diffuseColor.rgb*=k*vec3(1.,1.-.07*t,1.-.18*t);
        }`:"#include <map_fragment>").replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
        {
          vec3 nw=normalize(inverseTransformDirection(geometryNormal,viewMatrix));
          vec3 p=vGiWorld+nw*.7;   // clear of the probes inside solids (cells are 1-1.25 m)
          vec3 t=vec3(dot(p.xz,giAxes.zw),p.y,dot(p.xz,giAxes.xy));      // (v, y, u)
          vec3 g=(vec3(t.z,t.x,t.y)-giOrigin)/giPitch;                     // (u, v, y) in cells
          vec3 uvw=(g+.5)/giCount;
          vec3 edge=min(g,giCount-1.-g);
          float inside=smoothstep(0.,2.,min(edge.x,min(edge.y,edge.z)));
          if(inside>0.){
            vec3 nl=vec3(dot(nw.xz,giAxes.zw),nw.y,dot(nw.xz,giAxes.xy));   // (v, y, u)
            vec3 w=nl*nl;
            vec3 e=(nl.x>=0.?texture(giTex0,uvw).rgb:texture(giTex1,uvw).rgb)*w.x
                  +(nl.y>=0.?texture(giTex2,uvw).rgb:texture(giTex3,uvw).rgb)*w.y
                  +(nl.z>=0.?texture(giTex4,uvw).rgb:texture(giTex5,uvw).rgb)*w.z;
            vec3 giIrr=e*PI*giScale;
            // Reflections dim with the ambient light (canopies, rooms).
            float ratio=clamp(dot(giIrr,vec3(.2126,.7152,.0722))/max(1e-3,dot(iblIrradiance,vec3(.2126,.7152,.0722))),0.,1.5);
            #if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
              radiance*=mix(1.,ratio,inside);
            #endif
            iblIrradiance=mix(iblIrradiance,giIrr,inside);
          }
        }`)},a.customProgramCacheKey=()=>"gi"+(f?"w":"")+c,a.needsUpdate=!0}),s.size}var wn=new URLSearchParams(location.search),ry=document.getElementById("status"),Xu=i=>{ry.textContent=i},qu=async i=>{let e=await fetch(i);if(!e.ok)throw Error(i);return e.arrayBuffer()};function sy(i){let e=new DataView(i),t=e.getUint32(4,!0),n=e.getUint32(8,!0),r=new Uint8Array(i,12),s=new Float32Array(t*n*4);for(let a=0;a<n;a++)for(let l=0;l<t;l++){let c=a*t+l,u=((n-1-a)*t+l)*4,d=r[c*4+3],f=d?Math.pow(2,d-136):0;s[u]=(r[c*4]+.5)*f,s[u+1]=(r[c*4+1]+.5)*f,s[u+2]=(r[c*4+2]+.5)*f,s[u+3]=1}let o=new ni(s,t,n,cn,Pn);return o.mapping=Xr,o.colorSpace=er,o.magFilter=o.minFilter=wt,o.generateMipmaps=!1,o.wrapS=Vt,o.needsUpdate=!0,o}async function oy(i,e,t,n,r,s=0){let o=await(await fetch(`../data/clouds_${t}.json`)).json(),a=await new Bs().loadAsync(`../data/clouds_${t}.webp`);a.colorSpace=zn,a.premultiplyAlpha=!1,a.generateMipmaps=!1,a.minFilter=a.magFilter=wt,a.wrapS=Vt;let l=await qu(`../data/clouds_${t}_clear.bin`),c=new DataView(l),u=c.getUint32(4,!0),d=c.getUint32(8,!0),f=new Float32Array(l,12,u*d*3),h=new Float32Array(u*d*4);for(let x=0;x<u*d;x++)h[x*4]=f[x*3],h[x*4+1]=f[x*3+1],h[x*4+2]=f[x*3+2],h[x*4+3]=1;let p=new ni(h,u,d,cn,Pn);p.magFilter=p.minFilter=wt,p.wrapS=Vt,p.needsUpdate=!0;let y=new Pt({side:dn,depthWrite:!1,fog:!1,uniforms:{pano:{value:i},layer:{value:a},clear:{value:p},sun:{value:e},e0:{value:o.e0},e1:{value:o.e1},S:{value:o.scale},view:{value:n},sat:{value:r},zen:{value:s}},vertexShader:`varying vec3 vDir;void main(){vDir=(modelMatrix*vec4(position,0.)).xyz;
      vec4 p=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);gl_Position=p.xyww;}`,fragmentShader:`precision highp float;varying vec3 vDir;
      uniform sampler2D pano,layer,clear;uniform vec3 sun;uniform float e0,e1,S,view,sat,zen;
      void main(){
        vec3 d=normalize(vDir);float el=asin(clamp(d.y,-1.,1.));
        float u=fract(.5+(atan(d.z,d.x)-atan(sun.z,sun.x))/6.2831853);
        vec3 v=texture2D(pano,vec2(u,.5+el/3.14159265)).rgb;
        float wt=smoothstep(e1-.06,e1,el);
        if(d.y>0.&&wt<1.)v=mix(texture2D(clear,vec2(u,1.-el/1.5707963)).rgb,v,wt);
        if(el>=e0&&el<=e1){
          float f=(el-e0)/(e1-e0);
          vec3 c=texture2D(layer,vec2(u,.5+.5*f)).rgb;float a=texture2D(layer,vec2(u,.5*f)).r;
          float k=1.-wt;
          v=v*(1.-a*k)+pow(c,vec3(2.2))*S*k;
        }
        float l=dot(v,vec3(.2126,.7152,.0722));
        v=(vec3(l)+(v-vec3(l))*sat)*view;
        // the upper sky toward lavender-grey (Era::zenith in src/scene.cpp: the autumn photo)
        if(zen>0.){float l2=dot(v,vec3(.2126,.7152,.0722));v+=(vec3(1.,.8,1.15)*l2-v)*zen*smoothstep(.08,.55,d.y);}
        gl_FragColor=vec4(v,1.);
      }`}),m=new it(new Us(8e3,64,32),y);return m.frustumCulled=!1,m.renderOrder=-1,m}async function ay(){let i=new Ml({antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0});i.setPixelRatio(Math.min(devicePixelRatio,2)),i.setSize(innerWidth,innerHeight),i.toneMapping=or,i.toneMappingExposure=Number(wn.get("exposure")??1.6),i.shadowMap.enabled=!0,i.shadowMap.type=Na,document.body.prepend(i.domElement),Xu("\u5730\u5F62\u3068\u5EFA\u7269\u306E\u30C7\u30FC\u30BF\u3092\u8AAD\u307F\u8FBC\u307F\u4E2D"),pr.path="../";let e=wn.get("sky")==="overcast"?"overcast":"clear",t=wn.get("season")==="autumn"?"autumn":"spring",n=e==="clear"&&t==="spring",r=e==="overcast"?"overcast":n?"spring":"clear",s=await qu(`../data/sky_${r}.bin`),{world:o,models:a,timetable:l}=await Kd(Qd,F=>Xu("\u7D44\u307F\u7ACB\u3066\u4E2D: "+F),{normals:!0,season:t}),c=new ys,u=sy(s);c.environment=u,c.environmentIntensity=1;let d=n?new V(-.6,1,.5).normalize():e==="clear"?new V(-.7,.4,.58).normalize():new V(-.45,.75,.48).normalize();c.environmentRotation.set(0,Math.atan2(d.z,d.x),0);let f=await oy(u,d,r,n?.9:e==="clear"?1.15:.62,n?3.2:e==="clear"?2.2:1.3,!n&&e==="clear"?.85:0);c.add(f);let h=new Gs(16773856,e==="clear"?3.2:.6);h.castShadow=!0,h.shadow.mapSize.set(4096,4096);let p=220;if(Object.assign(h.shadow.camera,{left:-p,right:p,top:p,bottom:-p,near:1,far:1200}),h.shadow.bias=-4e-4,h.shadow.normalBias=.06,h.shadow.radius=6,c.add(h,h.target),c.fog=n?new Or(11844811,45e-5):new Or(12106948,6e-4),c.add(o),wn.get("gi")!=="0")try{let F=$d(await qu(`../data/gi_${e==="overcast"?t==="spring"?"overcast_spring":"overcast":r}.bin`));console.log("gi materials",ep(o,F,Number(wn.get("gis")??.87)))}catch(F){console.warn("no gi",F)}o.traverse(F=>{if(F instanceof it&&F.material.userData?.water){let U=F.geometry.clone();U.translate(0,-It,0),U.rotateX(Math.PI/2);let G=new xo(U,{textureWidth:innerWidth,textureHeight:innerHeight,color:10134432,clipBias:.003}),B=G.material;B.fragmentShader=B.fragmentShader.replace("gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );","vec3 body=vec3(.028,.036,.03);gl_FragColor=vec4(mix(body,base.rgb*color,.82),1.);"),G.rotation.x=-Math.PI/2,G.position.y=It,F.visible=!1,F.parent.add(G)}});{let F=[];if(o.traverse(U=>{U instanceof it&&U.material.name==="facade_glass"&&F.push(U.material)}),F.length){let U=new cr(512,{type:Ot,generateMipmaps:!0,minFilter:ri}),G=new Vi(4,4e3,U);G.position.set(40,55,25),c.add(G),o.traverse(B=>{B instanceof it&&B.material.name==="facade_glass"&&(B.visible=!1)}),G.update(i,c),o.traverse(B=>{B instanceof it&&B.material.name==="facade_glass"&&(B.visible=!0)});for(let B of F){B.envMap=U.texture,B.envMapIntensity=.4;let H=B.onBeforeCompile,q=B.customProgramCacheKey();B.onBeforeCompile=(ue,ne)=>{H?.call(B,ue,ne),ue.fragmentShader=ue.fragmentShader.replace("#include <color_fragment>",`
            float glassPane=1.-clamp(dot(diffuseColor.rgb,vec3(.2126,.7152,.0722))*6.,0.,.85);
            #include <color_fragment>
            { vec3 tn=vColor.rgb;float mx=max(tn.r,max(tn.g,tn.b))+1e-4;
              float tb=clamp(.38+dot(tn,vec3(.2126,.7152,.0722))*1.2,.38,1.15);
              diffuseColor.rgb=mix(diffuseColor.rgb,(.5+.5*tn/mx)*tb*.38,glassPane); }`).replace("#include <metalness_fragment>",`#include <metalness_fragment>
metalnessFactor=mix(.1,1.,glassPane);`).replace("#include <opaque_fragment>",`{ vec3 tn=vColor.rgb;float mx=max(tn.r,max(tn.g,tn.b))+1e-4;float tl=dot(tn,vec3(.2126,.7152,.0722));
              outgoingLight*=mix(vec3(1.),(.25+.75*tn/mx)*mix(.6,1.,clamp(tl*2.5,0.,1.)),glassPane); }
            #include <opaque_fragment>`)},B.customProgramCacheKey=()=>q+"|glass",B.needsUpdate=!0}}}o.traverse(F=>{if(!(F instanceof it))return;let U=F.material;if(!U||!U.map||!U.userData?.winBays||U.userData.winPatched)return;U.userData.winPatched=!0;let G=U.userData,B=U.onBeforeCompile,H=U.customProgramCacheKey();U.onBeforeCompile=(q,ue)=>{B?.call(U,q,ue),q.uniforms.winLit={value:G.winLit??.1},q.uniforms.winDepth={value:G.winDepth??1.5},q.uniforms.winBlind={value:G.winBlind??.4},q.vertexShader=q.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWinP;`).replace("#include <project_vertex>",`#include <project_vertex>
vWinP=(modelMatrix*vec4(transformed,1.)).xyz;`),q.fragmentShader=q.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWinP;uniform float winLit,winDepth,winBlind;`).replace("#include <map_fragment>",`#include <map_fragment>
          float roomK=0.;vec3 roomCol=vec3(0.),roomEm=vec3(0.);
          {
            float ga=texture2D(map,vMapUv).a;
            vec3 dpx=dFdx(vWinP),dpy=dFdy(vWinP);vec2 dux=dFdx(vMapUv),duy=dFdy(vMapUv);
            float det=dux.x*duy.y-dux.y*duy.x;
            if(ga<.74&&abs(det)>1e-14){
              vec3 dpdu=(dpx*duy.y-dpy*dux.y)/det,dpdv=(dpy*dux.x-dpx*duy.x)/det;
              float bayM=length(dpdu)*.25,stM=length(dpdv)*.25;
              vec3 tu=normalize(dpdu),tv=normalize(dpdv),nn=normalize(cross(tu,tv));
              vec3 vd=normalize(vWinP-cameraPosition);
              if(dot(nn,vd)>0.)nn=-nn;
              vec2 cell=vMapUv*4.,id=floor(cell),f=fract(cell);
              vec3 p=vec3(f,0.),d=vec3(dot(vd,tu)/bayM,dot(vd,tv)/stM,max(1e-4,dot(vd,-nn))/(bayM*winDepth));
              vec3 tt=(step(0.,d)-p)/d;
              float t=min(min(tt.x,tt.y),tt.z);vec3 h=p+d*t;
              float hs=fract(sin(dot(id,vec2(12.9898,78.233)))*43758.5453);
              vec3 wall=mix(vec3(.62,.58,.52),vec3(.5,.52,.54),fract(hs*5.7));
              vec3 c=t==tt.z?wall*.75:(t==tt.y?(d.y>0.?vec3(.8,.79,.76):vec3(.32,.27,.22)):wall*.6);
              c*=1.-.55*h.z;
              float lit=step(hs,winLit);
              roomEm=lit*c*vec3(1.,.86,.66)*.55;
              // blinds: some panes covered from the top
              float blind=step(fract(hs*7.31),winBlind)*step(1.-(.25+.6*fract(hs*3.17)),f.y);
              c=mix(c*.35,vec3(.78,.76,.7)*.6,blind);roomEm*=1.-blind*.7;
              roomCol=c;roomK=.6;
            }
          }`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb=mix(diffuseColor.rgb,roomCol*.5,roomK);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=roomEm*roomK;`)},U.customProgramCacheKey=()=>H+"|win",U.needsUpdate=!0});let y=new Map;for(let F of a)y.set(F.name,F.group);let m=new Rt;c.add(m);let x=Number(wn.get("t")??-30),v=()=>{m.clear();for(let F of jd(l,x)){let U=y.get(F.kind+(F.cab?"_cab":"")).clone();U.matrixAutoUpdate=!1,U.matrix.copy(F.m),m.add(U)}};v();let T=()=>wn.get("fov")?Number(wn.get("fov")):_d(innerWidth/innerHeight),b=new En(T(),innerWidth/innerHeight,.1,9e3),_={yaw:gi.yaw,pitch:gi.pitch};b.position.set(gi.x,gi.y,gi.z);let g={photo:gi,aerial:{x:-120,y:160,z:-160,yaw:.7,pitch:-.6},bank:{x:120,y:14,z:-20,yaw:2.6,pitch:-.15},platform:{x:30,y:13.8,z:32,yaw:.35,pitch:0}}[wn.get("view")??"photo"]??gi;b.position.set(g.x,g.y,g.z),_.yaw=g.yaw,_.pitch=g.pitch,wn.get("yaw")&&(_.yaw=Number(wn.get("yaw"))),wn.get("pitch")&&(_.pitch=Number(wn.get("pitch")));let M=new Al(i);M.addPass(new El(c,b));let R=new fo(c,b,innerWidth,innerHeight);R.updateGtaoMaterial({radius:1.2,distanceExponent:1.4,thickness:1.2,scale:1,samples:16}),R.blendIntensity=.9,wn.get("ao")!=="0"&&M.addPass(R),M.addPass(new Pl),M.addPass(new Jr({uniforms:{tDiffuse:{value:null},warm:{value:e==="clear"?new V(1.035,1,.95):new V(1,1,1)},curve:{value:e==="clear"?.35:.15}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D tDiffuse;uniform vec3 warm;uniform float curve;varying vec2 vUv;
      void main(){vec4 c=texture2D(tDiffuse,vUv);vec3 v=clamp(c.rgb*warm,0.,1.);v+=(v*v*(3.-2.*v)-v)*curve;
        vec2 d=vUv-.5;v*=1.-.35*dot(d,d);gl_FragColor=vec4(v,c.a);}`})),M.addPass(new Dl),addEventListener("resize",()=>{b.aspect=innerWidth/innerHeight,b.fov=T(),b.updateProjectionMatrix(),i.setSize(innerWidth,innerHeight),M.setSize(innerWidth,innerHeight)});let w=new Set;addEventListener("keydown",F=>{if(w.add(F.code),F.code==="KeyT"&&(x=0,v()),F.code==="KeyY"){let U=new URLSearchParams(location.search);e==="clear"?U.set("sky","overcast"):U.delete("sky"),location.search=U.toString()}if(F.code==="KeyK"){let U=new URLSearchParams(location.search);t==="spring"?U.set("season","autumn"):U.delete("season"),location.search=U.toString()}}),addEventListener("keyup",F=>w.delete(F.code)),i.domElement.addEventListener("click",()=>i.domElement.requestPointerLock?.()),addEventListener("mousemove",F=>{document.pointerLockElement===i.domElement&&(_.yaw+=F.movementX*.0022,_.pitch=Math.max(-1.4,Math.min(1.4,_.pitch-F.movementY*.0022)))});let A=t==="spring"&&wn.get("petals")!=="0"?(()=>{let U=new Float32Array(5600);for(let q=0;q<1400*4;q++)U[q]=Math.random();let G=new ct;G.setAttribute("position",new $t(new Float32Array(1400*3),3)),G.setAttribute("seed",new $t(U,4));let B=new Pt({transparent:!0,depthWrite:!1,uniforms:{time:{value:0},scale:{value:i.domElement.height*.5/Math.tan(b.fov*Math.PI/360)}},vertexShader:`attribute vec4 seed;uniform float time,scale;varying float vFace,vFade,vAng;
        void main(){
          float B=40.,BY=20.,ph=seed.w*40.,vy=.35+.3*seed.w;
          vec3 p=vec3(seed.x*B+.6*sin(time*(.5+seed.w*.6)+ph)+.55*time,seed.y*BY-vy*time+.15*sin(time*1.7+ph),seed.z*B+.5*cos(time*(.4+seed.w*.5)+ph*1.3)+.2*time);
          vec3 w=p-cameraPosition;w-=vec3(B,BY,B)*floor(w/vec3(B,BY,B)+.5);
          vec4 mv=viewMatrix*vec4(cameraPosition+w,1.);
          gl_Position=projectionMatrix*mv;
          float z=-mv.z;vFade=clamp((B*.5-length(w))/5.,0.,1.)*clamp((z-.4)/.6,0.,1.);
          vFace=.25+.75*abs(sin(time*(2.2+2.5*seed.x)+ph*3.));vAng=ph+time*(.8+seed.y);
          gl_PointSize=clamp(2.*(.006+.003*seed.w)*scale/max(z,.1),1.,12.);
        }`,fragmentShader:`varying float vFace,vFade,vAng;
        void main(){
          vec2 u=gl_PointCoord*2.-1.;float c=cos(vAng),s=sin(vAng);u=vec2(u.x*c+u.y*s,-u.x*s+u.y*c);
          u/=vec2(.55+.45*vFace,1.1-.3*vFace);float d2=dot(u,u);if(d2>=1.)discard;
          vec3 col=vec3(246.-14.*(1.-vFace),228.-30.*(1.-vFace),234.-22.*(1.-vFace))/255.;
          gl_FragColor=vec4(col,.9*vFade*(1.-d2*d2));
        }`}),H=new Ss(G,B);return H.frustumCulled=!1,H.renderOrder=5,c.add(H),H})():null,P=wn.get("still")===null,O=performance.now(),C=0;function N(F){let U=Math.min(.05,(F-O)/1e3);O=F;let G=(w.has("ShiftLeft")?14:4)*U,B=Lu(_.yaw,0),H=new V(-B.z,0,B.x);w.has("KeyW")&&b.position.addScaledVector(B,G),w.has("KeyS")&&b.position.addScaledVector(B,-G),w.has("KeyD")&&b.position.addScaledVector(H,G),w.has("KeyA")&&b.position.addScaledVector(H,-G),w.has("KeyE")&&(b.position.y+=G),w.has("KeyQ")&&(b.position.y-=G),b.lookAt(b.position.clone().add(Lu(_.yaw,_.pitch))),P&&C>4&&(x+=U,v());let q=b.position.clone().addScaledVector(B,p*.6);h.target.position.copy(q),h.position.copy(q).addScaledVector(d,500),f.position.copy(b.position),A&&(A.position.copy(b.position),A.material.uniforms.time.value=F/1e3),M.render(U),++C===4&&(document.body.classList.add("ready"),window.__ready=!0),requestAnimationFrame(N)}requestAnimationFrame(N)}ay().catch(i=>{console.error(i),Xu("\u30A8\u30E9\u30FC: "+(i?.message??i))});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
