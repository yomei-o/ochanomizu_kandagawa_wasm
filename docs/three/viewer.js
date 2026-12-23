(()=>{var Kd=Object.defineProperty;var Jd=(i,e,t)=>e in i?Kd(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var Ci=(i,e,t)=>Jd(i,typeof e!="symbol"?e+"":e,t);var Eh=0,Ec=1,Rh=2;var Os=1,Ea=2,zr=3,ci=0,fn=1,Yt=2,an=0,Gr=1,Rc=2,Cc=3,Pc=4,Ra=5;var Zn=100,Ch=101,Ph=102,Ih=103,Dh=104,ir=200,Nh=201,Lh=202,Uh=203,Ic=204,Dc=205,Bs=206,Fh=207,zs=208,Oh=209,Bh=210,zh=211,Gh=212,kh=213,Vh=214,Wo=0,Xo=1,qo=2,Er=3,Yo=4,Zo=5,jo=6,Ko=7,Nc=0,Hh=1,Wh=2,ui=0,Gs=1,ks=2,Vs=3,Hs=4,Ws=5,rr=6,Xs=7;var Lc=300,sr=301,kr=302,Vr=303,Ca=304,Gt=1e3,Xn=1001,Jo=1002,Ot=1003,Xh=1004;var qs=1005;var Ct=1006,Pa=1007;var ii=1008;var yn=1009,Uc=1010,Fc=1011,Hr=1012,Ia=1013,ri=1014,Cn=1015,Ft=1016,Da=1017,Na=1018,wi=1020,Oc=35902,Bc=35899,zc=1021,Gc=1022,ln=1023,Si=1026,si=1027,kc=1028,La=1029,Vi=1030,Ua=1031;var Fa=1033,Ys=33776,Zs=33777,js=33778,Ks=33779,Oa=35840,Ba=35841,za=35842,Ga=35843,ka=36196,Va=37492,Ha=37496,Wa=37488,Xa=37489,Js=37490,qa=37491,Ya=37808,Za=37809,ja=37810,Ka=37811,Ja=37812,Qa=37813,$a=37814,el=37815,tl=37816,nl=37817,il=37818,rl=37819,sl=37820,ol=37821,al=36492,ll=36494,cl=36495,ul=36283,hl=36284,Qs=36285,fl=36286;var hs=2300,Qo=2301,ko=2302,gc=2303,xc=2400,vc=2401,yc=2402;var qh=3200;var $s=0,Yh=1,zn="",Ut="srgb",$i="srgb-linear",fs="linear",_t="srgb";var Vo=7680;var Zh=519,jh=512,Kh=513,Jh=514,Vc=515,Qh=516,$h=517,Hc=518,Wc=519,ef=35044;var Xc="300 es",qn=2e3,Rr=2001;function Qd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function $d(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Cr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function tf(){let i=Cr("canvas");return i.style.display="block",i}var Ju={},Pr=null;function qc(...i){let e="THREE."+i.shift();Pr?Pr("log",e,...i):console.log(e,...i)}function nf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function st(...i){i=nf(i);let e="THREE."+i.shift();if(Pr)Pr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function at(...i){i=nf(i);let e="THREE."+i.shift();if(Pr)Pr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ls(...i){let e=i.join(" ");e in Ju||(Ju[e]=!0,st(...i))}function rf(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var sf={[Wo]:Wo,[qo]:jo,[Yo]:Yo,[Er]:Zo,[Xo]:Xo,[jo]:qo,[Ko]:Ko,[Zo]:Er},li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Xl=Math.PI/180,$o=180/Math.PI;function Wr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function mt(i,e,t){return Math.max(e,Math.min(t,i))}function ep(i,e){return(i%e+e)%e}function ql(i,e,t){return(1-t)*i+t*e}function of(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Yc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function tp(i,e){if(e.constructor===Float32Array)return i;let t=Yc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function np(i,e){if(e.constructor===Float32Array)return i;let t=Yc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var $c=class $c{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};$c.prototype.isVector2=!0;var Ce=$c,Qt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],d=n[r+3],h=s[o+0],f=s[o+1],p=s[o+2],y=s[o+3];if(d!==y||l!==h||c!==f||u!==p){let m=l*h+c*f+u*p+d*y;m<0&&(h=-h,f=-f,p=-p,y=-y,m=-m);let g=1-a;if(m<.9995){let v=Math.acos(m),T=Math.sin(v);g=Math.sin(g*v)/T,a=Math.sin(a*v)/T,l=l*g+h*a,c=c*g+f*a,u=u*g+p*a,d=d*g+y*a}else{l=l*g+h*a,c=c*g+f*a,u=u*g+p*a,d=d*g+y*a;let v=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=v,c*=v,u*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],d=s[o],h=s[o+1],f=s[o+2],p=s[o+3];return e[t]=a*p+u*d+l*f-c*h,e[t+1]=l*p+u*h+c*d-a*f,e[t+2]=c*p+u*f+a*h-l*d,e[t+3]=u*p-a*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),d=a(s/2),h=l(n/2),f=l(r/2),p=l(s/2);switch(o){case"XYZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"YZX":this._x=h*u*d+c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d-h*f*p;break;case"XZY":this._x=h*u*d-c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d+h*f*p;break;default:st("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},eu=class eu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Qu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Qu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),u=2*(a*t-s*r),d=2*(s*n-o*t);return this.x=t+l*c+o*d-a*u,this.y=n+l*u+a*c-s*d,this.z=r+l*d+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Yl.copy(this).projectOnVector(e),this.sub(Yl)}reflect(e){return this.sub(Yl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};eu.prototype.isVector3=!0;var k=eu,Yl=new k,Qu=new Qt,tu=class tu{constructor(e,t,n,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],p=n[8],y=r[0],m=r[3],g=r[6],v=r[1],T=r[4],b=r[7],_=r[2],M=r[5],x=r[8];return s[0]=o*y+a*v+l*_,s[3]=o*m+a*T+l*M,s[6]=o*g+a*b+l*x,s[1]=c*y+u*v+d*_,s[4]=c*m+u*T+d*M,s[7]=c*g+u*b+d*x,s[2]=h*y+f*v+p*_,s[5]=h*m+f*T+p*M,s[8]=h*g+f*b+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,h=a*l-u*s,f=c*s-o*l,p=t*d+n*h+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=d*y,e[1]=(r*c-u*n)*y,e[2]=(a*n-r*o)*y,e[3]=h*y,e[4]=(u*t-r*l)*y,e[5]=(r*s-a*t)*y,e[6]=f*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return ls("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zl.makeScale(e,t)),this}rotate(e){return ls("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zl.makeRotation(-e)),this}translate(e,t){return ls("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};tu.prototype.isMatrix3=!0;var lt=tu,Zl=new lt,$u=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eh=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ip(){let i={enabled:!0,workingColorSpace:$i,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===_t&&(r.r=Mi(r.r),r.g=Mi(r.g),r.b=Mi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_t&&(r.r=Ar(r.r),r.g=Ar(r.g),r.b=Ar(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===zn?fs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$i]:{primaries:e,whitePoint:n,transfer:fs,toXYZ:$u,fromXYZ:eh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:$u,fromXYZ:eh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),i}var pt=ip();function Mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ar(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var fr,ea=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{fr===void 0&&(fr=Cr("canvas")),fr.width=e.width,fr.height=e.height;let r=fr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=fr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Cr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Mi(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Mi(t[n]/255)*255):t[n]=Mi(t[n]);return{data:t,width:e.width,height:e.height}}else return st("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},rp=0,Ir=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=Wr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(jl(r[o].image)):s.push(jl(r[o]))}else s=jl(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function jl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ea.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(st("Texture: Unable to serialize Texture."),{})}var sp=0,Kl=new k,Xt=class i extends li{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Xn,r=Xn,s=Ct,o=ii,a=ln,l=yn,c=i.DEFAULT_ANISOTROPY,u=zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=Wr(),this.name="",this.source=new Ir(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Kl).x}get height(){return this.source.getSize(Kl).y}get depth(){return this.source.getSize(Kl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){st(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){st(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gt:e.x=e.x-Math.floor(e.x);break;case Xn:e.x=e.x<0?0:1;break;case Jo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gt:e.y=e.y-Math.floor(e.y);break;case Xn:e.y=e.y<0?0:1;break;case Jo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=Lc;Xt.DEFAULT_ANISOTROPY=1;var nu=class nu{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],p=l[9],y=l[2],m=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-y)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+y)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,b=(f+1)/2,_=(g+1)/2,M=(u+h)/4,x=(d+y)/4,S=(p+m)/4;return T>b&&T>_?T<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(T),r=M/n,s=x/n):b>_?b<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),n=M/r,s=S/r):_<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(_),n=x/s,r=S/s),this.set(n,r,s,t),this}let v=Math.sqrt((m-p)*(m-p)+(d-y)*(d-y)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(d-y)/v,this.z=(h-u)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};nu.prototype.isVector4=!0;var Et=nu,ta=class extends li{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ct,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Xt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ct,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ir(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},kt=class extends ta{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ds=class extends Xt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Dr=class extends Xt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Aa=class Aa{constructor(e,t,n,r,s,o,a,l,c,u,d,h,f,p,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,u,d,h,f,p,y,m)}set(e,t,n,r,s,o,a,l,c,u,d,h,f,p,y,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=h,g[3]=f,g[7]=p,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Aa().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/dr.setFromMatrixColumn(e,0).length(),s=1/dr.setFromMatrixColumn(e,1).length(),o=1/dr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let h=o*u,f=o*d,p=a*u,y=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+p*c,t[5]=h-y*c,t[9]=-a*l,t[2]=y-h*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,p=c*u,y=c*d;t[0]=h+y*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-p,t[6]=y+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,p=c*u,y=c*d;t[0]=h-y*a,t[4]=-o*d,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*u,t[9]=y-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,f=o*d,p=a*u,y=a*d;t[0]=l*u,t[4]=p*c-f,t[8]=h*c+y,t[1]=l*d,t[5]=y*c+h,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,f=o*c,p=a*l,y=a*c;t[0]=l*u,t[4]=y-h*d,t[8]=p*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*d+p,t[10]=h-y*d}else if(e.order==="XZY"){let h=o*l,f=o*c,p=a*l,y=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+y,t[5]=o*u,t[9]=f*d-p,t[2]=p*d-f,t[6]=a*u,t[10]=y*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(op,e,ap)}lookAt(e,t,n){let r=this.elements;return In.subVectors(e,t),In.lengthSq()===0&&(In.z=1),In.normalize(),Pi.crossVectors(n,In),Pi.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Pi.crossVectors(n,In)),Pi.normalize(),yo.crossVectors(In,Pi),r[0]=Pi.x,r[4]=yo.x,r[8]=In.x,r[1]=Pi.y,r[5]=yo.y,r[9]=In.y,r[2]=Pi.z,r[6]=yo.z,r[10]=In.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],p=n[2],y=n[6],m=n[10],g=n[14],v=n[3],T=n[7],b=n[11],_=n[15],M=r[0],x=r[4],S=r[8],P=r[12],w=r[1],E=r[5],R=r[9],I=r[13],A=r[2],L=r[6],O=r[10],F=r[14],H=r[3],G=r[7],q=r[11],j=r[15];return s[0]=o*M+a*w+l*A+c*H,s[4]=o*x+a*E+l*L+c*G,s[8]=o*S+a*R+l*O+c*q,s[12]=o*P+a*I+l*F+c*j,s[1]=u*M+d*w+h*A+f*H,s[5]=u*x+d*E+h*L+f*G,s[9]=u*S+d*R+h*O+f*q,s[13]=u*P+d*I+h*F+f*j,s[2]=p*M+y*w+m*A+g*H,s[6]=p*x+y*E+m*L+g*G,s[10]=p*S+y*R+m*O+g*q,s[14]=p*P+y*I+m*F+g*j,s[3]=v*M+T*w+b*A+_*H,s[7]=v*x+T*E+b*L+_*G,s[11]=v*S+T*R+b*O+_*q,s[15]=v*P+T*I+b*F+_*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],p=e[3],y=e[7],m=e[11],g=e[15],v=l*f-c*h,T=a*f-c*d,b=a*h-l*d,_=o*f-c*u,M=o*h-l*u,x=o*d-a*u;return t*(y*v-m*T+g*b)-n*(p*v-m*_+g*M)+r*(p*T-y*_+g*x)-s*(p*b-y*M+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(s*u-a*l)+r*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],p=e[12],y=e[13],m=e[14],g=e[15],v=t*a-n*o,T=t*l-r*o,b=t*c-s*o,_=n*l-r*a,M=n*c-s*a,x=r*c-s*l,S=u*y-d*p,P=u*m-h*p,w=u*g-f*p,E=d*m-h*y,R=d*g-f*y,I=h*g-f*m,A=v*I-T*R+b*E+_*w-M*P+x*S;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/A;return e[0]=(a*I-l*R+c*E)*L,e[1]=(r*R-n*I-s*E)*L,e[2]=(y*x-m*M+g*_)*L,e[3]=(h*M-d*x-f*_)*L,e[4]=(l*w-o*I-c*P)*L,e[5]=(t*I-r*w+s*P)*L,e[6]=(m*b-p*x-g*T)*L,e[7]=(u*x-h*b+f*T)*L,e[8]=(o*R-a*w+c*S)*L,e[9]=(n*w-t*R-s*S)*L,e[10]=(p*M-y*b+g*v)*L,e[11]=(d*b-u*M-f*v)*L,e[12]=(a*P-o*E-l*S)*L,e[13]=(t*E-n*P+r*S)*L,e[14]=(y*T-p*_-m*v)*L,e[15]=(u*_-d*T+h*v)*L,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,d=a+a,h=s*c,f=s*u,p=s*d,y=o*u,m=o*d,g=a*d,v=l*c,T=l*u,b=l*d,_=n.x,M=n.y,x=n.z;return r[0]=(1-(y+g))*_,r[1]=(f+b)*_,r[2]=(p-T)*_,r[3]=0,r[4]=(f-b)*M,r[5]=(1-(h+g))*M,r[6]=(m+v)*M,r[7]=0,r[8]=(p+T)*x,r[9]=(m-v)*x,r[10]=(1-(h+y))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let o=dr.set(r[0],r[1],r[2]).length(),a=dr.set(r[4],r[5],r[6]).length(),l=dr.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Qn.copy(this);let c=1/o,u=1/a,d=1/l;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=u,Qn.elements[5]*=u,Qn.elements[6]*=u,Qn.elements[8]*=d,Qn.elements[9]*=d,Qn.elements[10]*=d,t.setFromRotationMatrix(Qn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,r,s,o,a=qn,l=!1){let c=this.elements,u=2*s/(t-e),d=2*s/(n-r),h=(t+e)/(t-e),f=(n+r)/(n-r),p,y;if(l)p=s/(o-s),y=o*s/(o-s);else if(a===qn)p=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===Rr)p=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=qn,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-r),h=-(t+e)/(t-e),f=-(n+r)/(n-r),p,y;if(l)p=1/(o-s),y=o/(o-s);else if(a===qn)p=-2/(o-s),y=-(o+s)/(o-s);else if(a===Rr)p=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Aa.prototype.isMatrix4=!0;var ut=Aa,dr=new k,Qn=new ut,op=new k(0,0,0),ap=new k(1,1,1),Pi=new k,yo=new k,In=new k,th=new ut,nh=new Qt,Ln=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],d=r[2],h=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-mt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:st("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return th.makeRotationFromQuaternion(e),this.setFromRotationMatrix(th,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nh.setFromEuler(this),this.setFromQuaternion(nh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ln.DEFAULT_ORDER="XYZ";var ps=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},lp=0,ih=new k,pr=new Qt,gi=new ut,bo=new k,is=new k,cp=new k,up=new Qt,rh=new k(1,0,0),sh=new k(0,1,0),oh=new k(0,0,1),ah={type:"added"},hp={type:"removed"},mr={type:"childadded",child:null},Jl={type:"childremoved",child:null},En=class i extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=Wr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new Ln,n=new Qt,r=new k(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ut},normalMatrix:{value:new lt}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ps,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.multiply(pr),this}rotateOnWorldAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.premultiply(pr),this}rotateX(e){return this.rotateOnAxis(rh,e)}rotateY(e){return this.rotateOnAxis(sh,e)}rotateZ(e){return this.rotateOnAxis(oh,e)}translateOnAxis(e,t){return ih.copy(e).applyQuaternion(this.quaternion),this.position.add(ih.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rh,e)}translateY(e){return this.translateOnAxis(sh,e)}translateZ(e){return this.translateOnAxis(oh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?bo.copy(e):bo.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(is,bo,this.up):gi.lookAt(bo,is,this.up),this.quaternion.setFromRotationMatrix(gi),r&&(gi.extractRotation(r.matrixWorld),pr.setFromRotationMatrix(gi),this.quaternion.premultiply(pr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(at("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ah),mr.child=e,this.dispatchEvent(mr),mr.child=null):at("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(hp),Jl.child=e,this.dispatchEvent(Jl),Jl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ah),mr.child=e,this.dispatchEvent(mr),mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(is,e,cp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(is,up,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=r,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};En.DEFAULT_UP=new k(0,1,0);En.DEFAULT_MATRIX_AUTO_UPDATE=!0;En.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var At=class extends En{constructor(){super(),this.isGroup=!0,this.type="Group"}},fp={type:"move"},Nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new At,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new At,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new At,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),g=this._getHandJoint(c,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&h>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(fp)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new At;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},_o={h:0,s:0,l:0};function Ql(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var He=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=pt.workingColorSpace){if(e=ep(e,1),t=mt(t,0,1),n=mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Ql(o,s,e+1/3),this.g=Ql(o,s,e),this.b=Ql(o,s,e-1/3)}return pt.colorSpaceToWorking(this,r),this}setStyle(e,t=Ut){function n(s){s!==void 0&&parseFloat(s)<1&&st("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:st("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);st("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let n=af[e.toLowerCase()];return n!==void 0?this.setHex(n,t):st("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}copyLinearToSRGB(e){return this.r=Ar(e.r),this.g=Ar(e.g),this.b=Ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return pt.workingToColorSpace(xn.copy(this),e),Math.round(mt(xn.r*255,0,255))*65536+Math.round(mt(xn.g*255,0,255))*256+Math.round(mt(xn.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(xn.copy(this),t);let n=xn.r,r=xn.g,s=xn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-n)/d+2;break;case s:l=(n-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(xn.copy(this),t),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=Ut){pt.workingToColorSpace(xn.copy(this),e);let t=xn.r,n=xn.g,r=xn.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Ii),this.setHSL(Ii.h+e,Ii.s+t,Ii.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ii),e.getHSL(_o);let n=ql(Ii.h,_o.h,t),r=ql(Ii.s,_o.s,t),s=ql(Ii.l,_o.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new He;He.NAMES=af;var ms=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new He(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var gs=class extends En{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},$n=new k,xi=new k,$l=new k,vi=new k,gr=new k,xr=new k,lh=new k,ec=new k,tc=new k,nc=new k,ic=new Et,rc=new Et,sc=new Et,Ui=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),$n.subVectors(e,t),r.cross($n);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){$n.subVectors(r,t),xi.subVectors(n,t),$l.subVectors(e,t);let o=$n.dot($n),a=$n.dot(xi),l=$n.dot($l),c=xi.dot(xi),u=xi.dot($l),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let h=1/d,f=(c*l-a*u)*h,p=(o*u-a*l)*h;return s.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,vi.x),l.addScaledVector(o,vi.y),l.addScaledVector(a,vi.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return ic.setScalar(0),rc.setScalar(0),sc.setScalar(0),ic.fromBufferAttribute(e,t),rc.fromBufferAttribute(e,n),sc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(ic,s.x),o.addScaledVector(rc,s.y),o.addScaledVector(sc,s.z),o}static isFrontFacing(e,t,n,r){return $n.subVectors(n,t),xi.subVectors(e,t),$n.cross(xi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),$n.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;gr.subVectors(r,n),xr.subVectors(s,n),ec.subVectors(e,n);let l=gr.dot(ec),c=xr.dot(ec);if(l<=0&&c<=0)return t.copy(n);tc.subVectors(e,r);let u=gr.dot(tc),d=xr.dot(tc);if(u>=0&&d<=u)return t.copy(r);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(gr,o);nc.subVectors(e,s);let f=gr.dot(nc),p=xr.dot(nc);if(p>=0&&f<=p)return t.copy(s);let y=f*c-l*p;if(y<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(xr,a);let m=u*p-f*d;if(m<=0&&d-u>=0&&f-p>=0)return lh.subVectors(s,r),a=(d-u)/(d-u+(f-p)),t.copy(r).addScaledVector(lh,a);let g=1/(m+y+h);return o=y*g,a=h*g,t.copy(n).addScaledVector(gr,o).addScaledVector(xr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Fi=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ei):ei.fromBufferAttribute(s,o),ei.applyMatrix4(e.matrixWorld),this.expandByPoint(ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Mo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mo.copy(n.boundingBox)),Mo.applyMatrix4(e.matrixWorld),this.union(Mo)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ei),ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(rs),So.subVectors(this.max,rs),vr.subVectors(e.a,rs),yr.subVectors(e.b,rs),br.subVectors(e.c,rs),Di.subVectors(yr,vr),Ni.subVectors(br,yr),Zi.subVectors(vr,br);let t=[0,-Di.z,Di.y,0,-Ni.z,Ni.y,0,-Zi.z,Zi.y,Di.z,0,-Di.x,Ni.z,0,-Ni.x,Zi.z,0,-Zi.x,-Di.y,Di.x,0,-Ni.y,Ni.x,0,-Zi.y,Zi.x,0];return!oc(t,vr,yr,br,So)||(t=[1,0,0,0,1,0,0,0,1],!oc(t,vr,yr,br,So))?!1:(To.crossVectors(Di,Ni),t=[To.x,To.y,To.z],oc(t,vr,yr,br,So))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},yi=[new k,new k,new k,new k,new k,new k,new k,new k],ei=new k,Mo=new Fi,vr=new k,yr=new k,br=new k,Di=new k,Ni=new k,Zi=new k,rs=new k,So=new k,To=new k,ji=new k;function oc(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){ji.fromArray(i,s);let a=r.x*Math.abs(ji.x)+r.y*Math.abs(ji.y)+r.z*Math.abs(ji.z),l=e.dot(ji),c=t.dot(ji),u=n.dot(ji);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var _i=dp();function dp(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,r[l]=24,r[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,r[l]=-c-1,r[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,r[l]=13,r[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,r[l]=24,r[l|256]=24):(n[l]=31744,n[l|256]=64512,r[l]=13,r[l|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,s[l]=c|u}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:a}}function pp(i){Math.abs(i)>65504&&st("DataUtils.toHalfFloat(): Value out of range."),i=mt(i,-65504,65504),_i.floatView[0]=i;let e=_i.uint32View[0],t=e>>23&511;return _i.baseTable[t]+((e&8388607)>>_i.shiftTable[t])}function mp(i){let e=i>>10;return _i.uint32View[0]=_i.mantissaTable[_i.offsetTable[e]+(i&1023)]+_i.exponentTable[e],_i.floatView[0]}var er=class{static toHalfFloat(e){return pp(e)}static fromHalfFloat(e){return mp(e)}},Jt=new k,wo=new Ce,gp=0,hn=class extends li{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ef,this.updateRanges=[],this.gpuType=Cn,this.version=0,this._normalizationScale=e!==void 0?Yc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wo.fromBufferAttribute(this,t),wo.applyMatrix3(e),this.setXY(t,wo.x,wo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):tp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):np(e,this.array)}};var xs=class extends hn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var vs=class extends hn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var De=class extends hn{constructor(e,t,n){super(new Float32Array(e),t,n)}},xp=new Fi,ss=new k,ac=new k,Lr=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):xp.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ss.subVectors(e,this.center);let t=ss.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(ss,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ac.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ss.copy(e.center).add(ac)),this.expandByPoint(ss.copy(e.center).sub(ac))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},vp=0,Wn=new ut,lc=new En,_r=new k,Dn=new Fi,os=new Fi,on=new k,ht=class i extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=Wr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qd(e)?vs:xs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new lt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,t,n){return Wn.makeTranslation(e,t,n),this.applyMatrix4(Wn),this}scale(e,t,n){return Wn.makeScale(e,t,n),this.applyMatrix4(Wn),this}lookAt(e){return lc.lookAt(e),lc.updateMatrix(),this.applyMatrix4(lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_r).negate(),this.translate(_r.x,_r.y,_r.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new De(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&st("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Dn.setFromBufferAttribute(s),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&at('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Lr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];os.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(Dn.min,os.min),Dn.expandByPoint(on),on.addVectors(Dn.max,os.max),Dn.expandByPoint(on)):(Dn.expandByPoint(os.min),Dn.expandByPoint(os.max))}Dn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)on.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(on));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)on.fromBufferAttribute(a,c),l&&(_r.fromBufferAttribute(e,c),on.add(_r)),r=Math.max(r,n.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&at('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){at("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new hn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new k,l[P]=new k;let u=new k,d=new k,h=new k,f=new Ce,p=new Ce,y=new Ce,m=new k,g=new k;function v(P,w,E){c[P]=c[w]=c[E]=1,u.fromBufferAttribute(n,P),d.fromBufferAttribute(n,w),h.fromBufferAttribute(n,E),f.fromBufferAttribute(s,P),p.fromBufferAttribute(s,w),y.fromBufferAttribute(s,E),d.sub(u),h.sub(u),p.sub(f),y.sub(f);let R=1/(p.x*y.y-y.x*p.y);isFinite(R)&&(m.copy(d).multiplyScalar(y.y).addScaledVector(h,-p.y).multiplyScalar(R),g.copy(h).multiplyScalar(p.x).addScaledVector(d,-y.x).multiplyScalar(R),a[P].add(m),a[w].add(m),a[E].add(m),l[P].add(g),l[w].add(g),l[E].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let P=0,w=T.length;P<w;++P){let E=T[P],R=E.start,I=E.count;for(let A=R,L=R+I;A<L;A+=3)v(e.getX(A+0),e.getX(A+1),e.getX(A+2))}let b=new k,_=new k,M=new k,x=new k;function S(P){M.fromBufferAttribute(r,P),x.copy(M);let w=a[P];b.copy(w),b.sub(M.multiplyScalar(M.dot(w))).normalize(),_.crossVectors(x,w);let R=_.dot(l[P])<0?-1:1;o.setXYZW(P,b.x,b.y,b.z,R)}for(let P=0,w=n.count;P<w;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new hn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let r=new k,s=new k,o=new k,a=new k,l=new k,c=new k,u=new k,d=new k;if(e)for(let h=0,f=e.count;h<f;h+=3){let p=e.getX(h+0),y=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)on.fromBufferAttribute(e,t),on.normalize(),e.setXYZ(t,on.x,on.y,on.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u),f=0,p=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?f=l[y]*a.data.stride+a.offset:f=l[y]*u;for(let g=0;g<u;g++)h[p++]=c[f++]}return new hn(h,u,d)}if(this.index===null)return st("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],d=s[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var cc=new k,yp=new k,bp=new lt,Nn=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=cc.subVectors(n,t).cross(yp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(cc),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||bp.getNormalMatrix(e),r=this.coplanarPoint(cc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},_p=0,Ti=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=Wr(),this.name="",this.type="Material",this.blending=Gr,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ic,this.blendDst=Dc,this.blendEquation=Zn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=Er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vo,this.stencilZFail=Vo,this.stencilZPass=Vo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){st(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){st(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new He().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Nn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ce().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var bi=new k,uc=new k,Ao=new k,Eo=new k,na=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bi.copy(this.origin).addScaledVector(this.direction,t),bi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){uc.copy(e).add(t).multiplyScalar(.5),Ao.copy(t).sub(e).normalize(),Eo.copy(this.origin).sub(uc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Ao),a=Eo.dot(this.direction),l=-Eo.dot(Ao),c=Eo.lengthSq(),u=Math.abs(1-o*o),d,h,f,p;if(u>0)if(d=o*l-a,h=o*a-l,p=s*u,d>=0)if(h>=-p)if(h<=p){let y=1/u;d*=y,h*=y,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-o*s+a)),h=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-s,-l),s),f=h*(h+2*l)+c):(d=Math.max(0,-(o*s+a)),h=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c);else h=o>0?-s:s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(uc).addScaledVector(Ao,h),f}intersectSphere(e,t){if(e.radius<0)return null;bi.subVectors(e.center,this.origin);let n=bi.dot(this.direction),r=bi.dot(bi)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,bi)!==null}intersectTriangle(e,t,n,r,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=e.x-o.x,h=e.y-o.y,f=e.z-o.z,p=t.x-o.x,y=t.y-o.y,m=t.z-o.z,g=n.x-o.x,v=n.y-o.y,T=n.z-o.z,b=Math.abs(l),_=Math.abs(c),M=Math.abs(u),x,S,P,w,E,R,I,A,L,O,F,H;if(b>=_&&b>=M?(P=l,R=d,L=p,H=g,l>=0?(x=c,S=u,w=h,E=f,I=y,A=m,O=v,F=T):(x=u,S=c,w=f,E=h,I=m,A=y,O=T,F=v)):_>=M?(P=c,R=h,L=y,H=v,c>=0?(x=u,S=l,w=f,E=d,I=m,A=p,O=T,F=g):(x=l,S=u,w=d,E=f,I=p,A=m,O=g,F=T)):(P=u,R=f,L=m,H=T,u>=0?(x=l,S=c,w=d,E=h,I=p,A=y,O=g,F=v):(x=c,S=l,w=h,E=d,I=y,A=p,O=v,F=g)),P===0)return null;let G=x/P,q=S/P,j=1/P,he=w-G*R,ne=E-q*R,z=I-G*L,xe=A-q*L,_e=O-G*H,Ae=F-q*H,be=_e*xe-Ae*z,Le=he*Ae-ne*_e,Xe=z*ne-xe*he;if(r){if(be<0||Le<0||Xe<0)return null}else if((be<0||Le<0||Xe<0)&&(be>0||Le>0||Xe>0))return null;let ze=be+Le+Xe;if(ze===0)return null;let We=j*(be*R+Le*L+Xe*H);return(ze>0?We<0:We>0)?null:this.at(We/ze,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ia=class extends Ti{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=Nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ch=new ut,Ki=new na,Ro=new Lr,uh=new k,Co=new k,Po=new k,Io=new k,hc=new k,Do=new k,hh=new k,No=new k,rt=class extends En{constructor(e=new ht,t=new ia){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Do.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],d=s[l];u!==0&&(hc.fromBufferAttribute(d,e),o?Do.addScaledVector(hc,u):Do.addScaledVector(hc.sub(t),u))}t.add(Do)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ro.copy(n.boundingSphere),Ro.applyMatrix4(s),Ki.copy(e.ray).recast(e.near),!(Ro.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(Ro,uh)===null||Ki.origin.distanceToSquared(uh)>(e.far-e.near)**2))&&(ch.copy(s).invert(),Ki.copy(e.ray).applyMatrix4(ch),!(n.boundingBox!==null&&Ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ki)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,y=h.length;p<y;p++){let m=h[p],g=o[m.materialIndex],v=Math.max(m.start,f.start),T=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let b=v,_=T;b<_;b+=3){let M=a.getX(b),x=a.getX(b+1),S=a.getX(b+2);r=Lo(this,g,e,n,c,u,d,M,x,S),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let m=p,g=y;m<g;m+=3){let v=a.getX(m),T=a.getX(m+1),b=a.getX(m+2);r=Lo(this,o,e,n,c,u,d,v,T,b),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,y=h.length;p<y;p++){let m=h[p],g=o[m.materialIndex],v=Math.max(m.start,f.start),T=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=v,_=T;b<_;b+=3){let M=b,x=b+1,S=b+2;r=Lo(this,g,e,n,c,u,d,M,x,S),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=p,g=y;m<g;m+=3){let v=m,T=m+1,b=m+2;r=Lo(this,o,e,n,c,u,d,v,T,b),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Mp(i,e,t,n,r,s,o,a){let l;if(e.side===fn?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===ci,a),l===null)return null;No.copy(a),No.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(No);return c<t.near||c>t.far?null:{distance:c,point:No.clone(),object:i}}function Lo(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,Co),i.getVertexPosition(l,Po),i.getVertexPosition(c,Io);let u=Mp(i,e,t,n,Co,Po,Io,hh);if(u){let d=new k;Ui.getBarycoord(hh,Co,Po,Io,d),r&&(u.uv=Ui.getInterpolatedAttribute(r,a,l,c,d,new Ce)),s&&(u.uv1=Ui.getInterpolatedAttribute(s,a,l,c,d,new Ce)),o&&(u.normal=Ui.getInterpolatedAttribute(o,a,l,c,d,new k),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new k,materialIndex:0};Ui.getNormal(Co,Po,Io,h.normal),u.face=h,u.barycoord=d}return u}var ti=class extends Xt{constructor(e=null,t=1,n=1,r,s,o,a,l,c=Ot,u=Ot,d,h){super(null,o,a,l,c,u,r,s,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ji=new Lr,Sp=new Ce(.5,.5),Uo=new k,Oi=class{constructor(e=new Nn,t=new Nn,n=new Nn,r=new Nn,s=new Nn,o=new Nn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=qn,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],d=s[5],h=s[6],f=s[7],p=s[8],y=s[9],m=s[10],g=s[11],v=s[12],T=s[13],b=s[14],_=s[15];if(r[0].setComponents(c-o,f-u,g-p,_-v).normalize(),r[1].setComponents(c+o,f+u,g+p,_+v).normalize(),r[2].setComponents(c+a,f+d,g+y,_+T).normalize(),r[3].setComponents(c-a,f-d,g-y,_-T).normalize(),n)r[4].setComponents(l,h,m,b).normalize(),r[5].setComponents(c-l,f-h,g-m,_-b).normalize();else if(r[4].setComponents(c-l,f-h,g-m,_-b).normalize(),t===qn)r[5].setComponents(c+l,f+h,g+m,_+b).normalize();else if(t===Rr)r[5].setComponents(l,h,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(e){Ji.center.set(0,0,0);let t=Sp.distanceTo(e.center);return Ji.radius=.7071067811865476+t,Ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Uo.x=r.normal.x>0?e.max.x:e.min.x,Uo.y=r.normal.y>0?e.max.y:e.min.y,Uo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Uo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fh=new ut,ra=class i{constructor(){this.coordinateSystem=qn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];fh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new Oi),n[r].setFromProjectionMatrix(fh,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Oi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ys=class extends Xt{constructor(e=[],t=sr,n,r,s,o,a,l,c,u){super(e,t,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Un=class extends Xt{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ni=class extends Xt{constructor(e,t,n=ri,r,s,o,a=Ot,l=Ot,c,u=Si,d=1){if(u!==Si&&u!==si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ir(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},bs=class extends ni{constructor(e,t=ri,n=sr,r,s,o=Ot,a=Ot,l,c=Si){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,s,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},_s=class extends Xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},dt=class i extends ht{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],d=[],h=0,f=0;p("z","y","x",-1,-1,n,t,e,o,s,0),p("z","y","x",1,-1,n,t,-e,o,s,1),p("x","z","y",1,1,e,n,t,r,o,2),p("x","z","y",1,-1,e,n,-t,r,o,3),p("x","y","z",1,-1,e,t,n,r,s,4),p("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(u,3)),this.setAttribute("uv",new De(d,2));function p(y,m,g,v,T,b,_,M,x,S,P){let w=b/x,E=_/S,R=b/2,I=_/2,A=M/2,L=x+1,O=S+1,F=0,H=0,G=new k;for(let q=0;q<O;q++){let j=q*E-I;for(let he=0;he<L;he++){let ne=he*w-R;G[y]=ne*v,G[m]=j*T,G[g]=A,c.push(G.x,G.y,G.z),G[y]=0,G[m]=0,G[g]=M>0?1:-1,u.push(G.x,G.y,G.z),d.push(he/x),d.push(1-q/S),F+=1}}for(let q=0;q<S;q++)for(let j=0;j<x;j++){let he=h+j+L*q,ne=h+j+L*(q+1),z=h+(j+1)+L*(q+1),xe=h+(j+1)+L*q;l.push(he,ne,xe),l.push(ne,z,xe),H+=6}a.addGroup(f,H,P),f+=H,h+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var qt=class i extends ht{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],d=[],h=[],f=[],p=0,y=[],m=n/2,g=0;v(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new De(d,3)),this.setAttribute("normal",new De(h,3)),this.setAttribute("uv",new De(f,2));function v(){let b=new k,_=new k,M=0,x=(t-e)/n;for(let S=0;S<=s;S++){let P=[],w=S/s,E=w*(t-e)+e;for(let R=0;R<=r;R++){let I=R/r,A=I*l+a,L=Math.sin(A),O=Math.cos(A);_.x=E*L,_.y=-w*n+m,_.z=E*O,d.push(_.x,_.y,_.z),b.set(L,x,O).normalize(),h.push(b.x,b.y,b.z),f.push(I,1-w),P.push(p++)}y.push(P)}for(let S=0;S<r;S++)for(let P=0;P<s;P++){let w=y[P][S],E=y[P+1][S],R=y[P+1][S+1],I=y[P][S+1];(e>0||P!==0)&&(u.push(w,E,I),M+=3),(t>0||P!==s-1)&&(u.push(E,R,I),M+=3)}c.addGroup(g,M,0),g+=M}function T(b){let _=p,M=new Ce,x=new k,S=0,P=b===!0?e:t,w=b===!0?1:-1;for(let R=1;R<=r;R++)d.push(0,m*w,0),h.push(0,w,0),f.push(.5,.5),p++;let E=p;for(let R=0;R<=r;R++){let A=R/r*l+a,L=Math.cos(A),O=Math.sin(A);x.x=P*O,x.y=m*w,x.z=P*L,d.push(x.x,x.y,x.z),h.push(0,w,0),M.x=L*.5+.5,M.y=O*.5*w+.5,f.push(M.x,M.y),p++}for(let R=0;R<r;R++){let I=_+R,A=E+R;b===!0?u.push(A,A+1,I):u.push(A+1,A,I),S+=3}c.addGroup(g,S,b===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){st("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let u=n[r],h=n[r+1]-u,f=(o-u)/h;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Ce:new k);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new k,r=[],s=[],o=[],a=new k,l=new ut;for(let f=0;f<=e;f++){let p=f/e;r[f]=this.getTangentAt(p,new k)}s[0]=new k,o[0]=new k;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),d=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(mt(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(mt(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],f*p)),o[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ur=class extends Fn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ce){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},sa=class extends Ur{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Zc(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,d){let h=(o-s)/c-(a-s)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+d)+(l-a)/d;h*=u,f*=u,r(o,a,h,f)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var dh=new k,ph=new k,fc=new Zc,dc=new Zc,pc=new Zc,oa=class extends Fn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new k){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(ph.subVectors(r[0],r[1]).add(r[0]),c=ph);let d=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(dh.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=dh),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);y<1e-4&&(y=1),p<1e-4&&(p=y),m<1e-4&&(m=y),fc.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,p,y,m),dc.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,p,y,m),pc.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,p,y,m)}else this.curveType==="catmullrom"&&(fc.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),dc.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),pc.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(fc.calc(l),dc.calc(l),pc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new k().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function mh(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function Tp(i,e){let t=1-i;return t*t*e}function wp(i,e){return 2*(1-i)*i*e}function Ap(i,e){return i*i*e}function cs(i,e,t,n){return Tp(i,e)+wp(i,t)+Ap(i,n)}function Ep(i,e){let t=1-i;return t*t*t*e}function Rp(i,e){let t=1-i;return 3*t*t*i*e}function Cp(i,e){return 3*(1-i)*i*i*e}function Pp(i,e){return i*i*i*e}function us(i,e,t,n,r){return Ep(i,e)+Rp(i,t)+Cp(i,n)+Pp(i,r)}var Ms=class extends Fn{constructor(e=new Ce,t=new Ce,n=new Ce,r=new Ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Ce){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(us(e,r.x,s.x,o.x,a.x),us(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},aa=class extends Fn{constructor(e=new k,t=new k,n=new k,r=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new k){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(us(e,r.x,s.x,o.x,a.x),us(e,r.y,s.y,o.y,a.y),us(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ss=class extends Fn{constructor(e=new Ce,t=new Ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},la=class extends Fn{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ts=class extends Fn{constructor(e=new Ce,t=new Ce,n=new Ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ce){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(cs(e,r.x,s.x,o.x),cs(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ca=class extends Fn{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(cs(e,r.x,s.x,o.x),cs(e,r.y,s.y,o.y),cs(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ws=class extends Fn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ce){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return n.set(mh(a,l.x,c.x,u.x,d.x),mh(a,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Ce().fromArray(r))}return this}},bc=Object.freeze({__proto__:null,ArcCurve:sa,CatmullRomCurve3:oa,CubicBezierCurve:Ms,CubicBezierCurve3:aa,EllipseCurve:Ur,LineCurve:Ss,LineCurve3:la,QuadraticBezierCurve:Ts,QuadraticBezierCurve3:ca,SplineCurve:ws}),ua=class extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new bc[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},As=class extends ua{constructor(e){super(),this.type="Path",this.currentPoint=new Ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ss(this.currentPoint.clone(),new Ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Ts(this.currentPoint.clone(),new Ce(e,t),new Ce(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new Ms(this.currentPoint.clone(),new Ce(e,t),new Ce(n,r),new Ce(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ws(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,r,s,o,a,l),this}absellipse(e,t,n,r,s,o,a,l){let c=new Ur(e,t,n,r,s,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},On=class extends As{constructor(e){super(e),this.uuid=Wr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new As().fromJSON(r))}return this}};function Ip(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=lf(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=Fp(i,e,s,t)),i.length>80*t){a=i[0],l=i[1];let u=a,d=l;for(let h=t;h<r;h+=t){let f=i[h],p=i[h+1];f<a&&(a=f),p<l&&(l=p),f>u&&(u=f),p>d&&(d=p)}c=Math.max(u-a,d-l),c=c!==0?32767/c:0}return Es(s,o,t,a,l,c,0),o}function lf(i,e,t,n,r){let s;if(r===Yp(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=gh(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=gh(o/n|0,i[o],i[o+1],s);return s&&Fr(s,s.next)&&(Cs(s),s=s.next),s}function tr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Fr(t,t.next)||zt(t.prev,t,t.next)===0)){if(Cs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Es(i,e,t,n,r,s,o){if(!i)return;!o&&s&&kp(i,n,r,s);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?Np(i,n,r,s):Dp(i)){e.push(l.i,i.i,c.i),Cs(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Lp(tr(i),e),Es(i,e,t,n,r,s,2)):o===2&&Up(i,e,t,n,r,s):Es(tr(i),e,t,n,r,s,1);break}}}function Dp(i){let e=i.prev,t=i,n=i.next;if(zt(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(r,s,o),d=Math.min(a,l,c),h=Math.max(r,s,o),f=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=h&&p.y>=d&&p.y<=f&&as(r,a,s,l,o,c,p.x,p.y)&&zt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Np(i,e,t,n){let r=i.prev,s=i,o=i.next;if(zt(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,u=r.y,d=s.y,h=o.y,f=Math.min(a,l,c),p=Math.min(u,d,h),y=Math.max(a,l,c),m=Math.max(u,d,h),g=_c(f,p,e,t,n),v=_c(y,m,e,t,n),T=i.prevZ,b=i.nextZ;for(;T&&T.z>=g&&b&&b.z<=v;){if(T.x>=f&&T.x<=y&&T.y>=p&&T.y<=m&&T!==r&&T!==o&&as(a,u,l,d,c,h,T.x,T.y)&&zt(T.prev,T,T.next)>=0||(T=T.prevZ,b.x>=f&&b.x<=y&&b.y>=p&&b.y<=m&&b!==r&&b!==o&&as(a,u,l,d,c,h,b.x,b.y)&&zt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;T&&T.z>=g;){if(T.x>=f&&T.x<=y&&T.y>=p&&T.y<=m&&T!==r&&T!==o&&as(a,u,l,d,c,h,T.x,T.y)&&zt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;b&&b.z<=v;){if(b.x>=f&&b.x<=y&&b.y>=p&&b.y<=m&&b!==r&&b!==o&&as(a,u,l,d,c,h,b.x,b.y)&&zt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Lp(i,e){let t=i;do{let n=t.prev,r=t.next.next;!Fr(n,r)&&uf(n,t,t.next,r)&&Rs(n,r)&&Rs(r,n)&&(e.push(n.i,t.i,r.i),Cs(t),Cs(t.next),t=i=r),t=t.next}while(t!==i);return tr(t)}function Up(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Wp(o,a)){let l=hf(o,a);o=tr(o,o.next),l=tr(l,l.next),Es(o,e,t,n,r,s,0),Es(l,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function Fp(i,e,t,n){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*n,l=s<o-1?e[s+1]*n:i.length,c=lf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),r.push(Hp(c))}r.sort(Op);for(let s=0;s<r.length;s++)t=Bp(r[s],t);return t}function Op(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function Bp(i,e){let t=zp(i,e);if(!t)return e;let n=hf(t,i);return tr(n,n.next),tr(t,t.next)}function zp(i,e){let t=e,n=i.x,r=i.y,s=-1/0,o;if(Fr(i,t))return t;do{if(Fr(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let d=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>s&&(s=d,o=t.x<t.next.x?t:t.next,d===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&cf(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){let d=Math.abs(r-t.y)/(n-t.x);Rs(t,i)&&(d<u||d===u&&(t.x>o.x||t.x===o.x&&Gp(o,t)))&&(o=t,u=d)}t=t.next}while(t!==a);return o}function Gp(i,e){return zt(i.prev,i,e.prev)<0&&zt(e.next,i,i.next)<0}function kp(i,e,t,n){let r=i;do r.z===0&&(r.z=_c(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Vp(r)}function Vp(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function _c(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Hp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function cf(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function as(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&cf(i,e,t,n,r,s,o,a)}function Wp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Xp(i,e)&&(Rs(i,e)&&Rs(e,i)&&qp(i,e)&&(zt(i.prev,i,e.prev)||zt(i,e.prev,e))||Fr(i,e)&&zt(i.prev,i,i.next)>0&&zt(e.prev,e,e.next)>0)}function zt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Fr(i,e){return i.x===e.x&&i.y===e.y}function uf(i,e,t,n){let r=Oo(zt(i,e,t)),s=Oo(zt(i,e,n)),o=Oo(zt(t,n,i)),a=Oo(zt(t,n,e));return!!(r!==s&&o!==a||r===0&&Fo(i,t,e)||s===0&&Fo(i,n,e)||o===0&&Fo(t,i,n)||a===0&&Fo(t,e,n))}function Fo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Oo(i){return i>0?1:i<0?-1:0}function Xp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&uf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Rs(i,e){return zt(i.prev,i,i.next)<0?zt(i,e,i.next)>=0&&zt(i,i.prev,e)>=0:zt(i,e,i.prev)<0||zt(i,i.next,e)<0}function qp(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function hf(i,e){let t=Mc(i.i,i.x,i.y),n=Mc(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function gh(i,e,t,n){let r=Mc(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Cs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Mc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Yp(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var Sc=class{static triangulate(e,t,n=2){return Ip(e,t,n)}},Qi=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];xh(e),vh(n,e);let o=e.length;t.forEach(xh);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,vh(n,t[l]);let a=Sc.triangulate(n,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function xh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function vh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Yn=class i extends ht{constructor(e=new On([new Ce(.5,.5),new Ce(-.5,.5),new Ce(-.5,-.5),new Ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new De(r,3)),this.setAttribute("uv",new De(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Zp,T,b=!1,_,M,x,S;if(g){T=g.getSpacedPoints(u),b=!0,h=!1;let ee=g.isCatmullRomCurve3?g.closed:!1;_=g.computeFrenetFrames(u,ee),M=new k,x=new k,S=new k}h||(m=0,f=0,p=0,y=0);let P=a.extractPoints(c),w=P.shape,E=P.holes;if(!Qi.isClockWise(w)){w=w.reverse();for(let ee=0,Me=E.length;ee<Me;ee++){let we=E[ee];Qi.isClockWise(we)&&(E[ee]=we.reverse())}}function I(ee){let we=10000000000000001e-36,Ne=ee[0];for(let Ie=1;Ie<=ee.length;Ie++){let Re=Ie%ee.length,qe=ee[Re],fe=qe.x-Ne.x,pe=qe.y-Ne.y,te=fe*fe+pe*pe,U=Math.max(Math.abs(qe.x),Math.abs(qe.y),Math.abs(Ne.x),Math.abs(Ne.y)),le=we*U*U;if(te<=le){ee.splice(Re,1),Ie--;continue}Ne=qe}}I(w),E.forEach(I);let A=E.length,L=w;for(let ee=0;ee<A;ee++){let Me=E[ee];w=w.concat(Me)}function O(ee,Me,we){return Me||at("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(Me,we)}let F=w.length;function H(ee,Me,we){let Ne,Ie,Re,qe=ee.x-Me.x,fe=ee.y-Me.y,pe=we.x-ee.x,te=we.y-ee.y,U=qe*qe+fe*fe,le=qe*te-fe*pe;if(Math.abs(le)>Number.EPSILON){let ce=Math.sqrt(U),me=Math.sqrt(pe*pe+te*te),K=Me.x-fe/ce,ge=Me.y+qe/ce,J=we.x-te/me,de=we.y+pe/me,D=((J-K)*te-(de-ge)*pe)/(qe*te-fe*pe);Ne=K+qe*D-ee.x,Ie=ge+fe*D-ee.y;let C=Ne*Ne+Ie*Ie;if(C<=2)return new Ce(Ne,Ie);Re=Math.sqrt(C/2)}else{let ce=!1;qe>Number.EPSILON?pe>Number.EPSILON&&(ce=!0):qe<-Number.EPSILON?pe<-Number.EPSILON&&(ce=!0):Math.sign(fe)===Math.sign(te)&&(ce=!0),ce?(Ne=-fe,Ie=qe,Re=Math.sqrt(U)):(Ne=qe,Ie=fe,Re=Math.sqrt(U/2))}return new Ce(Ne/Re,Ie/Re)}let G=[];for(let ee=0,Me=L.length,we=Me-1,Ne=ee+1;ee<Me;ee++,we++,Ne++)we===Me&&(we=0),Ne===Me&&(Ne=0),G[ee]=H(L[ee],L[we],L[Ne]);let q=[],j,he=G.concat();for(let ee=0,Me=A;ee<Me;ee++){let we=E[ee];j=[];for(let Ne=0,Ie=we.length,Re=Ie-1,qe=Ne+1;Ne<Ie;Ne++,Re++,qe++)Re===Ie&&(Re=0),qe===Ie&&(qe=0),j[Ne]=H(we[Ne],we[Re],we[qe]);q.push(j),he=he.concat(j)}let ne;if(m===0)ne=Qi.triangulateShape(L,E);else{let ee=[],Me=[];for(let we=0;we<m;we++){let Ne=we/m,Ie=f*Math.cos(Ne*Math.PI/2),Re=p*Math.sin(Ne*Math.PI/2)+y;for(let qe=0,fe=L.length;qe<fe;qe++){let pe=O(L[qe],G[qe],Re);Le(pe.x,pe.y,-Ie),Ne===0&&ee.push(pe)}for(let qe=0,fe=A;qe<fe;qe++){let pe=E[qe];j=q[qe];let te=[];for(let U=0,le=pe.length;U<le;U++){let ce=O(pe[U],j[U],Re);Le(ce.x,ce.y,-Ie),Ne===0&&te.push(ce)}Ne===0&&Me.push(te)}}ne=Qi.triangulateShape(ee,Me)}let z=ne.length,xe=p+y;for(let ee=0;ee<F;ee++){let Me=h?O(w[ee],he[ee],xe):w[ee];b?(x.copy(_.normals[0]).multiplyScalar(Me.x),M.copy(_.binormals[0]).multiplyScalar(Me.y),S.copy(T[0]).add(x).add(M),Le(S.x,S.y,S.z)):Le(Me.x,Me.y,0)}for(let ee=1;ee<=u;ee++)for(let Me=0;Me<F;Me++){let we=h?O(w[Me],he[Me],xe):w[Me];b?(x.copy(_.normals[ee]).multiplyScalar(we.x),M.copy(_.binormals[ee]).multiplyScalar(we.y),S.copy(T[ee]).add(x).add(M),Le(S.x,S.y,S.z)):Le(we.x,we.y,d/u*ee)}for(let ee=m-1;ee>=0;ee--){let Me=ee/m,we=f*Math.cos(Me*Math.PI/2),Ne=p*Math.sin(Me*Math.PI/2)+y;for(let Ie=0,Re=L.length;Ie<Re;Ie++){let qe=O(L[Ie],G[Ie],Ne);Le(qe.x,qe.y,d+we)}for(let Ie=0,Re=E.length;Ie<Re;Ie++){let qe=E[Ie];j=q[Ie];for(let fe=0,pe=qe.length;fe<pe;fe++){let te=O(qe[fe],j[fe],Ne);b?Le(te.x,te.y+T[u-1].y,T[u-1].x+we):Le(te.x,te.y,d+we)}}}_e(),Ae();function _e(){let ee=r.length/3;if(h){let Me=0,we=F*Me;for(let Ne=0;Ne<z;Ne++){let Ie=ne[Ne];Xe(Ie[2]+we,Ie[1]+we,Ie[0]+we)}Me=u+m*2,we=F*Me;for(let Ne=0;Ne<z;Ne++){let Ie=ne[Ne];Xe(Ie[0]+we,Ie[1]+we,Ie[2]+we)}}else{for(let Me=0;Me<z;Me++){let we=ne[Me];Xe(we[2],we[1],we[0])}for(let Me=0;Me<z;Me++){let we=ne[Me];Xe(we[0]+F*u,we[1]+F*u,we[2]+F*u)}}n.addGroup(ee,r.length/3-ee,0)}function Ae(){let ee=r.length/3,Me=0;be(L,Me),Me+=L.length;for(let we=0,Ne=E.length;we<Ne;we++){let Ie=E[we];be(Ie,Me),Me+=Ie.length}n.addGroup(ee,r.length/3-ee,1)}function be(ee,Me){let we=ee.length;for(;--we>=0;){let Ne=we,Ie=we-1;Ie<0&&(Ie=ee.length-1);for(let Re=0,qe=u+m*2;Re<qe;Re++){let fe=F*Re,pe=F*(Re+1),te=Me+Ne+fe,U=Me+Ie+fe,le=Me+Ie+pe,ce=Me+Ne+pe;ze(te,U,le,ce)}}}function Le(ee,Me,we){l.push(ee),l.push(Me),l.push(we)}function Xe(ee,Me,we){We(ee),We(Me),We(we);let Ne=r.length/3,Ie=v.generateTopUV(n,r,Ne-3,Ne-2,Ne-1);it(Ie[0]),it(Ie[1]),it(Ie[2])}function ze(ee,Me,we,Ne){We(ee),We(Me),We(Ne),We(Me),We(we),We(Ne);let Ie=r.length/3,Re=v.generateSideWallUV(n,r,Ie-6,Ie-3,Ie-2,Ie-1);it(Re[0]),it(Re[1]),it(Re[3]),it(Re[1]),it(Re[2]),it(Re[3])}function We(ee){r.push(l[ee*3+0]),r.push(l[ee*3+1]),r.push(l[ee*3+2])}function it(ee){s.push(ee.x),s.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return jp(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new bc[r.type]().fromJSON(r)),new i(n,e.options)}},Zp={generateTopUV:function(i,e,t,n,r){let s=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[r*3],u=e[r*3+1];return[new Ce(s,o),new Ce(a,l),new Ce(c,u)]},generateSideWallUV:function(i,e,t,n,r,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],d=e[n*3+2],h=e[r*3],f=e[r*3+1],p=e[r*3+2],y=e[s*3],m=e[s*3+1],g=e[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Ce(o,1-l),new Ce(c,1-d),new Ce(h,1-p),new Ce(y,1-g)]:[new Ce(a,1-l),new Ce(u,1-d),new Ce(f,1-p),new Ce(m,1-g)]}};function jp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var vn=class i extends ht{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,d=e/a,h=t/l,f=[],p=[],y=[],m=[];for(let g=0;g<u;g++){let v=g*h-o;for(let T=0;T<c;T++){let b=T*d-s;p.push(b,-v,0),y.push(0,0,1),m.push(T/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){let T=v+c*g,b=v+c*(g+1),_=v+1+c*(g+1),M=v+1+c*g;f.push(T,b,M),f.push(b,_,M)}this.setIndex(f),this.setAttribute("position",new De(p,3)),this.setAttribute("normal",new De(y,3)),this.setAttribute("uv",new De(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ps=class i extends ht{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],d=new k,h=new k,f=[],p=[],y=[],m=[];for(let g=0;g<=n;g++){let v=[],T=g/n,b=o+T*a,_=e*Math.cos(b),M=Math.sqrt(e*e-_*_),x=0;g===0&&o===0?x=.5/t:g===n&&l===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){let P=S/t,w=r+P*s;d.x=-M*Math.cos(w),d.y=_,d.z=M*Math.sin(w),p.push(d.x,d.y,d.z),h.copy(d).normalize(),y.push(h.x,h.y,h.z),m.push(P+x,1-T),v.push(c++)}u.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let T=u[g][v+1],b=u[g][v],_=u[g+1][v],M=u[g+1][v+1];(g!==0||o>0)&&f.push(T,b,M),(g!==n-1||l<Math.PI)&&f.push(b,_,M)}this.setIndex(f),this.setAttribute("position",new De(p,3)),this.setAttribute("normal",new De(y,3)),this.setAttribute("uv",new De(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function or(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(yh(r))r.isRenderTargetTexture?(st("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(yh(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function bn(i){let e={};for(let t=0;t<i.length;t++){let n=or(i[t]);for(let r in n)e[r]=n[r]}return e}function yh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Kp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function jc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}var cn={clone:or,merge:bn},Jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pt=class extends Ti{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jp,this.fragmentShader=Qp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=or(e.uniforms),this.uniformsGroups=Kp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new He().setHex(r.value);break;case"v2":this.uniforms[n].value=new Ce().fromArray(r.value);break;case"v3":this.uniforms[n].value=new k().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Et().fromArray(r.value);break;case"m3":this.uniforms[n].value=new lt().fromArray(r.value);break;case"m4":this.uniforms[n].value=new ut().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Or=class extends Pt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Vt=class extends Ti{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$s,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Is=class extends Ti{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$s,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};var ha=class extends Ti{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fa=class extends Ti{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Mr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Bo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Bi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},da=class extends Bi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xc,endingEnd:xc}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case vc:s=e,a=2*t-n;break;case yc:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case vc:o=e,l=2*n-t;break;case yc:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),y=p*p,m=y*p,g=-h*m+2*h*y-h*p,v=(1+h)*m+(-1.5-2*h)*y+(-.5+h)*p+1,T=(-1-f)*m+(1.5+f)*y+.5*p,b=f*m-f*y;for(let _=0;_!==a;++_)s[_]=g*o[u+_]+v*o[c+_]+T*o[l+_]+b*o[d+_];return s}},pa=class extends Bi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(r-t),d=1-u;for(let h=0;h!==a;++h)s[h]=o[c+h]*d+o[l+h]*u;return s}},ma=class extends Bi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ga=class extends Bi{interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(n-t)/(r-t),y=1-p;for(let m=0;m!==a;++m)s[m]=o[c+m]*y+o[l+m]*p;return s}let h=a*2,f=e-1;for(let p=0;p!==a;++p){let y=o[c+p],m=o[l+p],g=f*h+p*2,v=d[g],T=d[g+1],b=e*h+p*2,_=u[b],M=u[b+1],x=em(n,t,v,_,r);s[p]=ff(x,y,T,M,m)}return s}};function ff(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function $p(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function em(i,e,t,n,r){let s=(i-e)/(r-e);for(let o=0;o<8;o++){let a=ff(s,e,t,n,r)-i;if(Math.abs(a)<1e-10)break;let l=$p(s,e,t,n,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var Bn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Mr(t,this.TimeBufferType),this.values=Mr(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Mr(e.times,Array),values:Mr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),Bo(e.settings)&&(n.settings={inTangents:Mr(e.settings.inTangents,Array),outTangents:Mr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ma(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new da(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ga(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case hs:t=this.InterpolantFactoryMethodDiscrete;break;case Qo:t=this.InterpolantFactoryMethodLinear;break;case ko:t=this.InterpolantFactoryMethodSmooth;break;case gc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return st("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hs;case this.InterpolantFactoryMethodLinear:return Qo;case this.InterpolantFactoryMethodSmooth:return ko;case this.InterpolantFactoryMethodBezier:return gc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Bo(this.settings)&&(bh(this.settings.inTangents,e),bh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Bo(this.settings)&&(_h(this.settings.inTangents,e),_h(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(at("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(at("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){at("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){at("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&$d(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){at("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ko,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let d=a*n,h=d-n,f=d+n;for(let p=0;p!==n;++p){let y=t[d+p];if(y!==t[h+p]||y!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,h=o*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Bo(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function bh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function _h(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=Qo;var zi=class extends Bn{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=hs;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var xa=class extends Bn{constructor(e,t,n,r){super(e,t,n,r)}};xa.prototype.ValueTypeName="color";var va=class extends Bn{constructor(e,t,n,r){super(e,t,n,r)}};va.prototype.ValueTypeName="number";var ya=class extends Bi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)Qt.slerpFlat(s,0,o,c-a,o,c,l);return s}},Ds=class extends Bn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ya(this.times,this.values,this.getValueSize(),e)}};Ds.prototype.ValueTypeName="quaternion";Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends Bn{constructor(e,t,n){super(e,t,n)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=hs;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var ba=class extends Bn{constructor(e,t,n,r){super(e,t,n,r)}};ba.prototype.ValueTypeName="vector";var Ho={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Mh(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Mh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Mh(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var _a=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},df=new _a,Br=class{constructor(e){this.manager=e!==void 0?e:df,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Br.DEFAULT_MATERIAL_NAME="__DEFAULT";var Sr=new WeakMap,Ma=class extends Br{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Ho.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let d=Sr.get(o);d===void 0&&(d=[],Sr.set(o,d)),d.push({onLoad:t,onError:r})}return o}let a=Cr("img");function l(){u(),t&&t(this);let d=Sr.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}Sr.delete(this),s.manager.itemEnd(e)}function c(d){u(),r&&r(d),Ho.remove(`image:${e}`);let h=Sr.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onError&&p.onError(d)}Sr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ho.add(`image:${e}`,a),s.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Ns=class extends Br{constructor(e){super(e)}load(e,t,n,r){let s=new Xt,o=new Ma(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Sa=class extends En{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var mc=new ut,Sh=new k,Th=new k,Ta=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.mapType=yn,this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Oi,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Sh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sh),Th.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Th),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){mc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(mc,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Rr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(mc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},zo=new k,Go=new Qt,ai=new k,Ls=class extends En{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(zo,Go,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zo,Go,ai.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(zo,Go,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zo,Go,ai.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Li=new k,wh=new Ce,Ah=new Ce,An=class extends Ls{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=$o*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Xl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $o*2*Math.atan(Math.tan(Xl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Li.x,Li.y).multiplyScalar(-e/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Li.x,Li.y).multiplyScalar(-e/Li.z)}getViewSize(e,t){return this.getViewBounds(e,wh,Ah),t.subVectors(Ah,wh)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Xl*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var nr=class extends Ls{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Tc=class extends Ta{constructor(){super(new nr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Us=class extends Sa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.target=new En,this.shadow=new Tc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Tr=-90,wr=1,ki=class extends En{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new An(Tr,wr,e,t);r.layers=this.layers,this.add(r);let s=new An(Tr,wr,e,t);s.layers=this.layers,this.add(s);let o=new An(Tr,wr,e,t);o.layers=this.layers,this.add(o);let a=new An(Tr,wr,e,t);a.layers=this.layers,this.add(a);let l=new An(Tr,wr,e,t);l.layers=this.layers,this.add(l);let c=new An(Tr,wr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===qn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},wa=class extends An{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Fs=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=tm.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function tm(){this._document.hidden===!1&&this.reset()}var Kc="\\[\\]\\.:\\/",nm=new RegExp("["+Kc+"]","g"),Jc="[^"+Kc+"]",im="[^"+Kc.replace("\\.","")+"]",rm=/((?:WC+[\/:])*)/.source.replace("WC",Jc),sm=/(WCOD+)?/.source.replace("WCOD",im),om=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jc),am=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jc),lm=new RegExp("^"+rm+sm+om+am+"$"),cm=["material","materials","bones","map"],wc=class{constructor(e,t,n){let r=n||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Lt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(nm,"")}static parseTrackName(e){let t=lm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);cm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){st("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){at("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){at("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){at("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){at("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){at("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;at("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=wc;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Y1=new Float32Array(1);var iu=class iu{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};iu.prototype.isMatrix2=!0;var Ac=iu;function Qc(i,e,t,n){let r=um(n);switch(t){case zc:return i*e;case kc:return i*e/r.components*r.byteLength;case La:return i*e/r.components*r.byteLength;case Vi:return i*e*2/r.components*r.byteLength;case Ua:return i*e*2/r.components*r.byteLength;case Gc:return i*e*3/r.components*r.byteLength;case ln:return i*e*4/r.components*r.byteLength;case Fa:return i*e*4/r.components*r.byteLength;case Ys:case Zs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case js:case Ks:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ba:case Ga:return Math.max(i,16)*Math.max(e,8)/4;case Oa:case za:return Math.max(i,8)*Math.max(e,8)/2;case ka:case Va:case Wa:case Xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ha:case Js:case qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Za:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ja:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ka:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ja:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Qa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case $a:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case el:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case tl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case nl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case il:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case rl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case sl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ol:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case al:case ll:case cl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ul:case hl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Qs:case fl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function um(i){switch(i){case yn:case Uc:return{byteLength:1,components:1};case Hr:case Fc:case Ft:return{byteLength:2,components:1};case Da:case Na:return{byteLength:2,components:4};case ri:case Ia:case Cn:return{byteLength:4,components:1};case Oc:case Bc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?st("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Uf(){let i=null,e=!1,t=null,n=null;function r(s,o){n=i.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function bm(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,d=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let u=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,u);else{d.sort((f,p)=>f.start-p.start);let h=0;for(let f=1;f<d.length;f++){let p=d[h],y=d[f];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++h,d[h]=y)}d.length=h+1;for(let f=0,p=d.length;f<p;f++){let y=d[f];i.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var _m=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mm=`#ifdef USE_ALPHAHASH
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
#endif`,Sm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Am=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Em=`#ifdef USE_AOMAP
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
#endif`,Rm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cm=`#ifdef USE_BATCHING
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
#endif`,Pm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Im=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lm=`#ifdef USE_IRIDESCENCE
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
#endif`,Um=`#ifdef USE_BUMPMAP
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
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Wm=`#define PI 3.141592653589793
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
} // validated`,Xm=`vec3 transformedNormal = objectNormal;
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
#endif`,qm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ym=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Km="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qm=`#ifdef USE_ENVMAP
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
#endif`,$m=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,e0=`#ifdef USE_ENVMAP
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
#endif`,t0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,n0=`#ifdef USE_ENVMAP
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
#endif`,i0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,r0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,s0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,o0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,a0=`#ifdef USE_GRADIENTMAP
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
}`,l0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,c0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,u0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,h0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,f0=`#ifdef USE_ENVMAP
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
#endif`,d0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,p0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,m0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,g0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,x0=`PhysicalMaterial material;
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
#endif`,v0=`uniform sampler2D dfgLUT;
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
}`,y0=`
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
#endif`,b0=`#if defined( RE_IndirectDiffuse )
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
#endif`,_0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,M0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,S0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,T0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,E0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,R0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,C0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,P0=`#if defined( USE_POINTS_UV )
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
#endif`,I0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,D0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,N0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,L0=`#if defined( USE_MORPHCOLORS )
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
#endif`,U0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F0=`#ifdef USE_MORPHTARGETS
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
#endif`,O0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,z0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,G0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,H0=`#ifdef USE_NORMALMAP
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
#endif`,W0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,X0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,q0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Y0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Z0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,j0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,K0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,J0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Q0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,eg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ng=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sg=`float getShadowMask() {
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
}`,og=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ag=`#ifdef USE_SKINNING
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
#endif`,lg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cg=`#ifdef USE_SKINNING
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
#endif`,ug=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pg=`#ifdef USE_TRANSMISSION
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
#endif`,mg=`#ifdef USE_TRANSMISSION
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
#endif`,gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_g=`uniform sampler2D t2D;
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
}`,Mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sg=`uniform float backgroundBlurriness;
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ag=`#include <common>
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
}`,Eg=`#if DEPTH_PACKING == 3200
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
}`,Rg=`#define DISTANCE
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
}`,Cg=`#define DISTANCE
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
}`,Pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ig=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dg=`uniform float scale;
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
}`,Ng=`uniform vec3 diffuse;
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
}`,Lg=`#include <common>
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
}`,Ug=`uniform vec3 diffuse;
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
}`,Fg=`#define LAMBERT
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
}`,Og=`#define LAMBERT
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
}`,Bg=`#define MATCAP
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
}`,zg=`#define MATCAP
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
}`,Gg=`#define NORMAL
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
}`,kg=`#define NORMAL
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
}`,Vg=`#define PHONG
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
}`,Hg=`#define PHONG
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
}`,Wg=`#define STANDARD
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
}`,Xg=`#define STANDARD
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
}`,qg=`#define TOON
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
}`,Yg=`#define TOON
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
}`,Zg=`uniform float size;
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
}`,jg=`uniform vec3 diffuse;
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
}`,Kg=`#include <common>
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
}`,Jg=`uniform vec3 color;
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
}`,Qg=`uniform float rotation;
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
}`,$g=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:_m,alphahash_pars_fragment:Mm,alphamap_fragment:Sm,alphamap_pars_fragment:Tm,alphatest_fragment:wm,alphatest_pars_fragment:Am,aomap_fragment:Em,aomap_pars_fragment:Rm,batching_pars_vertex:Cm,batching_vertex:Pm,begin_vertex:Im,beginnormal_vertex:Dm,bsdfs:Nm,iridescence_fragment:Lm,bumpmap_pars_fragment:Um,clipping_planes_fragment:Fm,clipping_planes_pars_fragment:Om,clipping_planes_pars_vertex:Bm,clipping_planes_vertex:zm,color_fragment:Gm,color_pars_fragment:km,color_pars_vertex:Vm,color_vertex:Hm,common:Wm,defaultnormal_vertex:Xm,displacementmap_pars_vertex:qm,displacementmap_vertex:Ym,emissivemap_fragment:Zm,emissivemap_pars_fragment:jm,colorspace_fragment:Km,colorspace_pars_fragment:Jm,envmap_fragment:Qm,envmap_common_pars_fragment:$m,envmap_pars_fragment:e0,envmap_pars_vertex:t0,envmap_physical_pars_fragment:f0,envmap_vertex:n0,fog_vertex:i0,fog_pars_vertex:r0,fog_fragment:s0,fog_pars_fragment:o0,gradientmap_pars_fragment:a0,lightmap_pars_fragment:l0,lights_lambert_fragment:c0,lights_lambert_pars_fragment:u0,lights_pars_begin:h0,lights_toon_fragment:d0,lights_toon_pars_fragment:p0,lights_phong_fragment:m0,lights_phong_pars_fragment:g0,lights_physical_fragment:x0,lights_physical_pars_fragment:v0,lights_fragment_begin:y0,lights_fragment_maps:b0,lights_fragment_end:_0,lightprobes_pars_fragment:M0,logdepthbuf_fragment:S0,logdepthbuf_pars_fragment:T0,logdepthbuf_pars_vertex:w0,logdepthbuf_vertex:A0,map_fragment:E0,map_pars_fragment:R0,map_particle_fragment:C0,map_particle_pars_fragment:P0,metalnessmap_fragment:I0,metalnessmap_pars_fragment:D0,morphinstance_vertex:N0,morphcolor_vertex:L0,morphnormal_vertex:U0,morphtarget_pars_vertex:F0,morphtarget_vertex:O0,normal_fragment_begin:B0,normal_fragment_maps:z0,normal_pars_fragment:G0,normal_pars_vertex:k0,normal_vertex:V0,normalmap_pars_fragment:H0,clearcoat_normal_fragment_begin:W0,clearcoat_normal_fragment_maps:X0,clearcoat_pars_fragment:q0,iridescence_pars_fragment:Y0,opaque_fragment:Z0,packing:j0,premultiplied_alpha_fragment:K0,project_vertex:J0,dithering_fragment:Q0,dithering_pars_fragment:$0,roughnessmap_fragment:eg,roughnessmap_pars_fragment:tg,shadowmap_pars_fragment:ng,shadowmap_pars_vertex:ig,shadowmap_vertex:rg,shadowmask_pars_fragment:sg,skinbase_vertex:og,skinning_pars_vertex:ag,skinning_vertex:lg,skinnormal_vertex:cg,specularmap_fragment:ug,specularmap_pars_fragment:hg,tonemapping_fragment:fg,tonemapping_pars_fragment:dg,transmission_fragment:pg,transmission_pars_fragment:mg,uv_pars_fragment:gg,uv_pars_vertex:xg,uv_vertex:vg,worldpos_vertex:yg,background_vert:bg,background_frag:_g,backgroundCube_vert:Mg,backgroundCube_frag:Sg,cube_vert:Tg,cube_frag:wg,depth_vert:Ag,depth_frag:Eg,distance_vert:Rg,distance_frag:Cg,equirect_vert:Pg,equirect_frag:Ig,linedashed_vert:Dg,linedashed_frag:Ng,meshbasic_vert:Lg,meshbasic_frag:Ug,meshlambert_vert:Fg,meshlambert_frag:Og,meshmatcap_vert:Bg,meshmatcap_frag:zg,meshnormal_vert:Gg,meshnormal_frag:kg,meshphong_vert:Vg,meshphong_frag:Hg,meshphysical_vert:Wg,meshphysical_frag:Xg,meshtoon_vert:qg,meshtoon_frag:Yg,points_vert:Zg,points_frag:jg,shadow_vert:Kg,shadow_frag:Jg,sprite_vert:Qg,sprite_frag:$g},Ge={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},fi={basic:{uniforms:bn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:bn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new He(0)},envMapIntensity:{value:1}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:bn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:bn([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:bn([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new He(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:bn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:bn([Ge.points,Ge.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:bn([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:bn([Ge.common,Ge.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:bn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:bn([Ge.sprite,Ge.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distance:{uniforms:bn([Ge.common,Ge.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distance_vert,fragmentShader:ft.distance_frag},shadow:{uniforms:bn([Ge.lights,Ge.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};fi.physical={uniforms:bn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var dl={r:0,b:0,g:0},ex=new ut,Ff=new lt;Ff.set(-1,0,0,0,1,0,0,0,1);function tx(i,e,t,n,r,s){let o=new He(0),a=r===!0?0:1,l,c,u=null,d=0,h=null;function f(v){let T=v.isScene===!0?v.background:null;if(T&&T.isTexture){let b=v.backgroundBlurriness>0;T=e.get(T,b)}return T}function p(v){let T=!1,b=f(v);b===null?m(o,a):b&&b.isColor&&(m(b,1),T=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,s):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(v,T){let b=f(T);b&&b.isCubeTexture?(c===void 0&&(c=new rt(new dt(1,1,1),new Pt({name:"BackgroundCubeMaterial",uniforms:or(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,M,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ex.makeRotationFromEuler(T.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ff),c.material.toneMapped=pt.getTransfer(b.colorSpace)!==_t,(u!==b||d!==b.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=b,d=b.version,h=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new rt(new vn(2,2),new Pt({name:"BackgroundMaterial",uniforms:or(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=pt.getTransfer(b.colorSpace)!==_t,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=b,d=b.version,h=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,T){v.getRGB(dl,jc(i)),t.buffers.color.setClear(dl.r,dl.g,dl.b,T,s)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,T=1){o.set(v),a=T,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,m(o,a)},render:p,addToRenderList:y,dispose:g}}function nx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null),s=r,o=!1;function a(E,R,I,A,L){let O=!1,F=d(E,A,I,R);s!==F&&(s=F,c(s.object)),O=f(E,A,I,L),O&&p(E,A,I,L),L!==null&&e.update(L,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,b(E,R,I,A),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return i.createVertexArray()}function c(E){return i.bindVertexArray(E)}function u(E){return i.deleteVertexArray(E)}function d(E,R,I,A){let L=A.wireframe===!0,O=n[R.id];O===void 0&&(O={},n[R.id]=O);let F=E.isInstancedMesh===!0?E.id:0,H=O[F];H===void 0&&(H={},O[F]=H);let G=H[I.id];G===void 0&&(G={},H[I.id]=G);let q=G[L];return q===void 0&&(q=h(l()),G[L]=q),q}function h(E){let R=[],I=[],A=[];for(let L=0;L<t;L++)R[L]=0,I[L]=0,A[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:I,attributeDivisors:A,object:E,attributes:{},index:null}}function f(E,R,I,A){let L=s.attributes,O=R.attributes,F=0,H=I.getAttributes();for(let G in H)if(H[G].location>=0){let j=L[G],he=O[G];if(he===void 0&&(G==="instanceMatrix"&&E.instanceMatrix&&(he=E.instanceMatrix),G==="instanceColor"&&E.instanceColor&&(he=E.instanceColor)),j===void 0||j.attribute!==he||he&&j.data!==he.data)return!0;F++}return s.attributesNum!==F||s.index!==A}function p(E,R,I,A){let L={},O=R.attributes,F=0,H=I.getAttributes();for(let G in H)if(H[G].location>=0){let j=O[G];j===void 0&&(G==="instanceMatrix"&&E.instanceMatrix&&(j=E.instanceMatrix),G==="instanceColor"&&E.instanceColor&&(j=E.instanceColor));let he={};he.attribute=j,j&&j.data&&(he.data=j.data),L[G]=he,F++}s.attributes=L,s.attributesNum=F,s.index=A}function y(){let E=s.newAttributes;for(let R=0,I=E.length;R<I;R++)E[R]=0}function m(E){g(E,0)}function g(E,R){let I=s.newAttributes,A=s.enabledAttributes,L=s.attributeDivisors;I[E]=1,A[E]===0&&(i.enableVertexAttribArray(E),A[E]=1),L[E]!==R&&(i.vertexAttribDivisor(E,R),L[E]=R)}function v(){let E=s.newAttributes,R=s.enabledAttributes;for(let I=0,A=R.length;I<A;I++)R[I]!==E[I]&&(i.disableVertexAttribArray(I),R[I]=0)}function T(E,R,I,A,L,O,F){F===!0?i.vertexAttribIPointer(E,R,I,L,O):i.vertexAttribPointer(E,R,I,A,L,O)}function b(E,R,I,A){y();let L=A.attributes,O=I.getAttributes(),F=R.defaultAttributeValues;for(let H in O){let G=O[H];if(G.location>=0){let q=L[H];if(q===void 0&&(H==="instanceMatrix"&&E.instanceMatrix&&(q=E.instanceMatrix),H==="instanceColor"&&E.instanceColor&&(q=E.instanceColor)),q!==void 0){let j=q.normalized,he=q.itemSize,ne=e.get(q);if(ne===void 0)continue;let z=ne.buffer,xe=ne.type,_e=ne.bytesPerElement,Ae=xe===i.INT||xe===i.UNSIGNED_INT||q.gpuType===Ia;if(q.isInterleavedBufferAttribute){let be=q.data,Le=be.isInterleavedBuffer===!0?be.stride:be.itemSize,Xe=q.offset;if(be.isInstancedInterleavedBuffer||be.isInstancedBufferAttribute){for(let ze=0;ze<G.locationSize;ze++)g(G.location+ze,be.meshPerAttribute);E.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let ze=0;ze<G.locationSize;ze++)m(G.location+ze);i.bindBuffer(i.ARRAY_BUFFER,z);for(let ze=0;ze<G.locationSize;ze++)T(G.location+ze,he/G.locationSize,xe,j,Le*_e,(Xe+he/G.locationSize*ze)*_e,Ae)}else{if(q.isInstancedBufferAttribute){for(let be=0;be<G.locationSize;be++)g(G.location+be,q.meshPerAttribute);E.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let be=0;be<G.locationSize;be++)m(G.location+be);i.bindBuffer(i.ARRAY_BUFFER,z);for(let be=0;be<G.locationSize;be++)T(G.location+be,he/G.locationSize,xe,j,he*_e,he/G.locationSize*be*_e,Ae)}}else if(F!==void 0){let j=F[H];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(G.location,j);break;case 3:i.vertexAttrib3fv(G.location,j);break;case 4:i.vertexAttrib4fv(G.location,j);break;default:i.vertexAttrib1fv(G.location,j)}}}}v()}function _(){P();for(let E in n){let R=n[E];for(let I in R){let A=R[I];for(let L in A){let O=A[L];for(let F in O)u(O[F].object),delete O[F];delete A[L]}}delete n[E]}}function M(E){if(n[E.id]===void 0)return;let R=n[E.id];for(let I in R){let A=R[I];for(let L in A){let O=A[L];for(let F in O)u(O[F].object),delete O[F];delete A[L]}}delete n[E.id]}function x(E){for(let R in n){let I=n[R];for(let A in I){let L=I[A];if(L[E.id]===void 0)continue;let O=L[E.id];for(let F in O)u(O[F].object),delete O[F];delete L[E.id]}}}function S(E){for(let R in n){let I=n[R],A=E.isInstancedMesh===!0?E.id:0,L=I[A];if(L!==void 0){for(let O in L){let F=L[O];for(let H in F)u(F[H].object),delete F[H];delete L[O]}delete I[A],Object.keys(I).length===0&&delete n[R]}}}function P(){w(),o=!0,s!==r&&(s=r,c(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:P,resetDefaultState:w,dispose:_,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:m,disableUnusedAttributes:v}}function ix(i,e,t){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function rx(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(x){return!(x!==ln&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let S=x===Ft&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==yn&&x!==Cn&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(st("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&st("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&st("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:b,maxSamples:_,samples:M}}function sx(i){let e=this,t=null,n=0,r=!1,s=!1,o=new Nn,a=new lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||r;return r=h,n=d.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let p=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!r||p===null||p.length===0||s&&!m)s?u(null):c();else{let v=s?0:n,T=v*4,b=g.clippingState||null;l.value=b,b=u(p,h,T,f);for(let _=0;_!==T;++_)b[_]=t[_];g.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,p){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=l.value,p!==!0||m===null){let g=f+y*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,b=f;T!==y;++T,b+=4)o.copy(d[T]).applyMatrix4(v,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var ar=class extends kt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ys(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new dt(5,5,5),s=new Pt({name:"CubemapFromEquirect",uniforms:or(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:an});s.uniforms.tEquirect.value=t;let o=new rt(r,s),a=t.minFilter;return t.minFilter===ii&&(t.minFilter=Ct),new ki(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},pf=256,ox=3,ax=20,Of=256,Bf=16,lx=3,cx=new k,ux=new He,ml=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ki(1,10,null),this._boxMesh=new rt(new dt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=cx}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(ux));let m=new ki(n,r,u);return m.position.copy(a),m.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=p,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(pf,of(e))}_fromTexture(e,t){e.mapping===sr||e.mapping===kr?this._setSize(e.image.length===0?pf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=mf(e,!1,!1),n=Math.log2(e)-ox;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=mf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===sr||e.mapping===kr?(this._cubemapMaterial===null&&(this._cubemapMaterial=xf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=hx(),this._integrationMaterial=fx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Bf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-lx)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Of*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=dx());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(s,0,n)}};function mf(i,e,t){return new ar(i,{minFilter:ii,generateMipmaps:e,type:Ft,colorSpace:$i,depthBuffer:t})}function no(i,e,t){return new Pt({name:i,uniforms:e,vertexShader:ft.cube_vert,fragmentShader:t,side:fn,blending:an,depthTest:!1,depthWrite:!1})}function hx(){return no("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Of}u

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
	`)}function fx(){return no("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bf}},`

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
	`)}function dx(){return no("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ax}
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
	`)}function gf(){return no("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function xf(){return no("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function px(i){let e=new WeakMap,t=new WeakMap,n=null;function r(h,f=!1){return h==null?null:f?o(h):s(h)}function s(h){if(h&&h.isTexture){let f=h.mapping;if(f===Vr||f===Ca)if(e.has(h)){let p=e.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let y=new ar(p.height);return y.fromEquirectangularTexture(i,h),e.set(h,y),h.addEventListener("dispose",c),a(y.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,p=f===Vr||f===Ca,y=f===sr||f===kr;if(p||y){let m=t.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new ml(i)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let v=h.image;return p&&v&&v.height>0||y&&v&&l(v)?(n===null&&(n=new ml(i)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,f){return f===Vr?h.mapping=sr:f===Ca&&(h.mapping=kr),h}function l(h){let f=0,p=6;for(let y=0;y<p;y++)h[y]!==void 0&&f++;return f===p}function c(h){let f=h.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:d}}function mx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&ls("WebGLRenderer: "+n+" extension not supported."),r}}}function gx(i,e,t,n){let r={},s=new WeakMap,o=new FinalizationRegistry(p=>delete r[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete r[p.id],o.unregister(p);let y=s.get(p);y&&(e.remove(y),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,y){return r[y.id]!==void 0||(y.addEventListener("dispose",a),r[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function u(p){let y=p.attributes;for(let m in y)e.update(y[m],i.ARRAY_BUFFER)}function d(p){let y=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=y!==null?y.array.length:m.array.length/3-1,T=m.count>=65535?vs:xs,b=new T(Math.ceil(v/3)*6,1),_=b.array;if(y!==null){let x=y.array;g=y.version;for(let S=0,P=0;S<v;S+=3){let w=x[S+0],E=x[S+1],R=x[S+2];_[P++]=w,_[P++]=E,_[P++]=E,_[P++]=R,_[P++]=R,_[P++]=w}}else{g=m.version;for(let x=0,S=0;x<v;x+=3){let P=x+0,w=x+1,E=x+2;_[S++]=P,_[S++]=w,_[S++]=w,_[S++]=E,_[S++]=E,_[S++]=P}}b.version=g;let M=s.get(p);M&&e.remove(M),s.set(p,b)}function h(p){let y=s.get(p);if(y){let m=p.index;m!==null&&y.version<m.version&&d(p)}else d(p);return s.get(p)}function f(){for(let p in r){let y=r[p].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function xx(i,e,t){let n;function r(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,h){i.drawElements(n,h,s,d*o),t.update(h,n,1)}function c(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,s,d*o,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,d,0,f);let y=0;for(let m=0;m<f;m++)y+=h[m];t.update(y,n,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function vx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:at("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function yx(i,e,t){let n=new WeakMap,r=new Et;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==d){let P=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",P)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],T=0;f===!0&&(T=1),p===!0&&(T=2),y===!0&&(T=3);let b=a.attributes.position.count*T,_=1;b>e.maxTextureSize&&(_=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let M=new Float32Array(b*_*4*d),x=new ds(M,b,_,d);x.type=Cn,x.needsUpdate=!0;let S=T*4;for(let w=0;w<d;w++){let E=m[w],R=g[w],I=v[w],A=b*_*4*w;for(let L=0;L<E.count;L++){let O=L*S;f===!0&&(r.fromBufferAttribute(E,L),M[A+O+0]=r.x,M[A+O+1]=r.y,M[A+O+2]=r.z,M[A+O+3]=0),p===!0&&(r.fromBufferAttribute(R,L),M[A+O+4]=r.x,M[A+O+5]=r.y,M[A+O+6]=r.z,M[A+O+7]=0),y===!0&&(r.fromBufferAttribute(I,L),M[A+O+8]=r.x,M[A+O+9]=r.y,M[A+O+10]=r.z,M[A+O+11]=I.itemSize===4?r.w:1)}}h={count:d,texture:x,size:new Ce(b,_)},n.set(a,h),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function bx(i,e,t,n,r){let s=new WeakMap;function o(c){let u=r.render.frame,d=c.geometry,h=e.get(c,d);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return h}function a(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var _x={[Gs]:"LINEAR_TONE_MAPPING",[ks]:"REINHARD_TONE_MAPPING",[Vs]:"CINEON_TONE_MAPPING",[Hs]:"ACES_FILMIC_TONE_MAPPING",[rr]:"AGX_TONE_MAPPING",[Xs]:"NEUTRAL_TONE_MAPPING",[Ws]:"CUSTOM_TONE_MAPPING"};function Mx(i,e,t,n,r,s){let o=new kt(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new ht;u.setAttribute("position",new De([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new De([0,2,0,0,2,0],2));let d=new Or({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new rt(u,d),f=new nr(-1,1,1,-1,0,1),p=null,y=null,m=!1,g,v=null,T=[],b=!1;this.setSize=function(_,M){o.setSize(_,M),a!==null&&a.setSize(_,M),l!==null&&l.setSize(_,M);for(let x=0;x<T.length;x++){let S=T[x];S.setSize&&S.setSize(_,M)}},this.setEffects=function(_){T=_,b=T.length>0&&T[0].isRenderPass===!0;let M=o.width,x=o.height;T.length>0&&a===null&&(a=new kt(M,x,{type:Ft,depthBuffer:!1,stencilBuffer:!1}),l=new kt(M,x,{type:Ft,depthBuffer:!1,stencilBuffer:!1}));let S=r===!0&&T.some(P=>P.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new ni(M,x),s===!0&&(c.format=si,c.type=wi)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let P=0;P<T.length;P++){let w=T[P];w.setSize&&w.setSize(M,x),S&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(c)}},this.begin=function(_,M){if(m||_.toneMapping===ui&&T.length===0)return!1;if(v=M,M!==null){let x=M.width,S=M.height;(o.width!==x||o.height!==S)&&this.setSize(x,S)}return b===!1&&_.setRenderTarget(o),g=_.toneMapping,_.toneMapping=ui,!0},this.hasRenderPass=function(){return b},this.end=function(_,M){_.toneMapping=g,m=!0;let x=o,S=a;for(let P=0;P<T.length;P++){let w=T[P];w.enabled!==!1&&(w.render(_,S,x,M),w.needsSwap!==!1&&(x=S,S=S===a?l:a))}if(p!==_.outputColorSpace||y!==_.toneMapping){p=_.outputColorSpace,y=_.toneMapping,d.defines={},pt.getTransfer(p)===_t&&(d.defines.SRGB_TRANSFER="");let P=_x[y];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,_.setRenderTarget(v),_.render(h,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var zf=new Xt,Gf=new ni(1,1),kf=new bs(1),Vf=new ds,Hf=new Dr,Wf=new ys,vf=[],yf=[],bf=new Float32Array(16),_f=new Float32Array(9),Mf=new Float32Array(4);function qr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=vf[r];if(s===void 0&&(s=new Float32Array(r),vf[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function $t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function en(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function xl(i,e){let t=yf[e];t===void 0&&(t=new Int32Array(e),yf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Sx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2fv(this.addr,e),en(t,e)}}function wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;i.uniform3fv(this.addr,e),en(t,e)}}function Ax(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4fv(this.addr,e),en(t,e)}}function Ex(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if($t(t,n))return;Mf.set(n),i.uniformMatrix2fv(this.addr,!1,Mf),en(t,n)}}function Rx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if($t(t,n))return;_f.set(n),i.uniformMatrix3fv(this.addr,!1,_f),en(t,n)}}function Cx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if($t(t,n))return;bf.set(n),i.uniformMatrix4fv(this.addr,!1,bf),en(t,n)}}function Px(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2iv(this.addr,e),en(t,e)}}function Dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3iv(this.addr,e),en(t,e)}}function Nx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4iv(this.addr,e),en(t,e)}}function Lx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2uiv(this.addr,e),en(t,e)}}function Fx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3uiv(this.addr,e),en(t,e)}}function Ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4uiv(this.addr,e),en(t,e)}}function vl(i){return i.version===0&&(i.compareFunction=Wc,i.needsUpdate=!0),i}function Bx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=vl(Gf):s=zf,t.setTexture2D(e||s,r)}function zx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Hf,r)}function Gx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=vl(kf):s=Wf,t.setTextureCube(e||s,r)}function kx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Vf,r)}function Vx(i){switch(i){case 5126:return Sx;case 35664:return Tx;case 35665:return wx;case 35666:return Ax;case 35674:return Ex;case 35675:return Rx;case 35676:return Cx;case 5124:case 35670:return Px;case 35667:case 35671:return Ix;case 35668:case 35672:return Dx;case 35669:case 35673:return Nx;case 5125:return Lx;case 36294:return Ux;case 36295:return Fx;case 36296:return Ox;case 35678:case 36198:case 36298:case 36306:case 35682:return Bx;case 35679:case 36299:case 36307:return zx;case 35680:case 36300:case 36308:case 36293:return Gx;case 36289:case 36303:case 36311:case 36292:return kx}}function Hx(i,e){i.uniform1fv(this.addr,e)}function Wx(i,e){let t=qr(e,this.size,2);i.uniform2fv(this.addr,t)}function Xx(i,e){let t=qr(e,this.size,3);i.uniform3fv(this.addr,t)}function qx(i,e){let t=qr(e,this.size,4);i.uniform4fv(this.addr,t)}function Yx(i,e){let t=qr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Zx(i,e){let t=qr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function jx(i,e){let t=qr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Kx(i,e){i.uniform1iv(this.addr,e)}function Jx(i,e){i.uniform2iv(this.addr,e)}function Qx(i,e){i.uniform3iv(this.addr,e)}function $x(i,e){i.uniform4iv(this.addr,e)}function ev(i,e){i.uniform1uiv(this.addr,e)}function tv(i,e){i.uniform2uiv(this.addr,e)}function nv(i,e){i.uniform3uiv(this.addr,e)}function iv(i,e){i.uniform4uiv(this.addr,e)}function rv(i,e,t){let n=this.cache,r=e.length,s=xl(t,r);$t(n,s)||(i.uniform1iv(this.addr,s),en(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=vl(Gf):o=zf;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function sv(i,e,t){let n=this.cache,r=e.length,s=xl(t,r);$t(n,s)||(i.uniform1iv(this.addr,s),en(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Hf,s[o])}function ov(i,e,t){let n=this.cache,r=e.length,s=xl(t,r);$t(n,s)||(i.uniform1iv(this.addr,s),en(n,s));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=vl(kf):o=Wf;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function av(i,e,t){let n=this.cache,r=e.length,s=xl(t,r);$t(n,s)||(i.uniform1iv(this.addr,s),en(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Vf,s[o])}function lv(i){switch(i){case 5126:return Hx;case 35664:return Wx;case 35665:return Xx;case 35666:return qx;case 35674:return Yx;case 35675:return Zx;case 35676:return jx;case 5124:case 35670:return Kx;case 35667:case 35671:return Jx;case 35668:case 35672:return Qx;case 35669:case 35673:return $x;case 5125:return ev;case 36294:return tv;case 36295:return nv;case 36296:return iv;case 35678:case 36198:case 36298:case 36306:case 35682:return rv;case 35679:case 36299:case 36307:return sv;case 35680:case 36300:case 36308:case 36293:return ov;case 36289:case 36303:case 36311:case 36292:return av}}var ou=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Vx(t.type)}},au=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=lv(t.type)}},lu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},ru=/(\w+)(\])?(\[|\.)?/g;function Sf(i,e){i.seq.push(e),i.map[e.id]=e}function cv(i,e,t){let n=i.name,r=n.length;for(ru.lastIndex=0;;){let s=ru.exec(n),o=ru.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Sf(t,c===void 0?new ou(a,i,e):new au(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new lu(a),Sf(t,d)),t=d}}}var Xr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);cv(a,l,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function Tf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var uv=37297,hv=0;function fv(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var wf=new lt;function dv(i){pt._getMatrix(wf,pt.workingColorSpace,i);let e=`mat3( ${wf.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(i)){case fs:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return st("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Af(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+fv(i.getShaderSource(e),a)}else return s}function pv(i,e){let t=dv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var mv={[Gs]:"Linear",[ks]:"Reinhard",[Vs]:"Cineon",[Hs]:"ACESFilmic",[rr]:"AgX",[Xs]:"Neutral",[Ws]:"Custom"};function gv(i,e){let t=mv[e];return t===void 0?(st("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var pl=new k;function xv(){pt.getLuminanceCoefficients(pl);let i=pl.x.toFixed(4),e=pl.y.toFixed(4),t=pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(to).join(`
`)}function yv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function bv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function to(i){return i!==""}function Ef(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Rf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var _v=/^[ \t]*#include +<([\w\d./]+)>/gm;function cu(i){return i.replace(_v,Mv)}function Mv(i,e){let t=ft[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return cu(t)}var Sv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cf(i){return i.replace(Sv,Tv)}function Tv(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Pf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var wv={[Os]:"SHADOWMAP_TYPE_PCF",[zr]:"SHADOWMAP_TYPE_VSM"};function Av(i){return wv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ev={[kr]:"ENVMAP_MODE_REFRACTION"};function Rv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ev[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Cv={[Nc]:"ENVMAP_BLENDING_MULTIPLY",[Hh]:"ENVMAP_BLENDING_MIX",[Wh]:"ENVMAP_BLENDING_ADD"};function Pv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Cv[i.combine]||"ENVMAP_BLENDING_NONE"}function Iv(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Av(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Rv(t),d=Pv(t),h=vv(t),f=yv(s),p=r.createProgram(),y,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(to).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(to).join(`
`),m.length>0&&(m+=`
`)):(y=[Pf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(to).join(`
`),m=[Pf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ui?"#define TONE_MAPPING":"",t.toneMapping!==ui?ft.tonemapping_pars_fragment:"",t.toneMapping!==ui?gv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,pv("linearToOutputTexel",t.outputColorSpace),xv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(to).join(`
`)),o=cu(o),o=Ef(o,t),o=Rf(o,t),a=cu(a),a=Ef(a,t),a=Rf(a,t),o=Cf(o),a=Cf(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===Xc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Xc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+y+o,T=g+m+a,b=Tf(r,r.VERTEX_SHADER,v),_=Tf(r,r.FRAGMENT_SHADER,T);r.attachShader(p,b),r.attachShader(p,_),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function M(w){if(i.debug.checkShaderErrors){let E=r.getProgramInfoLog(p)||"",R=r.getShaderInfoLog(b)||"",I=r.getShaderInfoLog(_)||"",A=E.trim(),L=R.trim(),O=I.trim(),F=!0,H=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,p,b,_);else{let G=Af(r,b,"vertex"),q=Af(r,_,"fragment");at("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+A+`
`+G+`
`+q)}else A!==""?st("WebGLProgram: Program Info Log:",A):(L===""||O==="")&&(H=!1);H&&(w.diagnostics={runnable:F,programLog:A,vertexShader:{log:L,prefix:y},fragmentShader:{log:O,prefix:m}})}r.deleteShader(b),r.deleteShader(_),x=new Xr(r,p),S=bv(r,p)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(p,uv)),P},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hv++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=_,this}var Dv=0,uu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new hu(e),t.set(e,n)),n}},hu=class{constructor(e){this.id=Dv++,this.code=e,this.usedTimes=0}};function Nv(i){return i===Vi||i===Js||i===Qs}function Lv(i,e,t,n,r,s){let o=new ps,a=new uu,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,S,P,w,E,R){let I=w.fog,A=E.geometry,L=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?w.environment:null,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,F=e.get(x.envMap||L,O),H=h[x.type],G=n.precision;x.precision!==null&&(G=n.getMaxPrecision(x.precision),G!==x.precision&&st("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));let q=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,j=q!==void 0?q.length:0,he=0;A.morphAttributes.position!==void 0&&(he=1),A.morphAttributes.normal!==void 0&&(he=2),A.morphAttributes.color!==void 0&&(he=3);let ne,z,xe,_e;if(H){let Oe=fi[H];ne=Oe.vertexShader,z=Oe.fragmentShader}else{ne=x.vertexShader,z=x.fragmentShader;let Oe=a.getVertexShaderStage(x),Mt=a.getFragmentShaderStage(x);a.update(x,Oe,Mt),xe=Oe.id,_e=Mt.id}let Ae=i.getRenderTarget(),be=i.state.buffers.depth.getReversed(),Le=E.isInstancedMesh===!0,Xe=E.isBatchedMesh===!0,ze=!!x.map,We=!!x.matcap,it=!!F,ee=it&&F.isPMREMTexture===!0,Me=!!x.aoMap,we=!!x.lightMap,Ne=!!x.bumpMap&&x.wireframe===!1,Ie=!!x.normalMap,Re=!!x.displacementMap,qe=!!x.emissiveMap,fe=!!x.metalnessMap,pe=!!x.roughnessMap,te=x.anisotropy>0,U=x.clearcoat>0,le=x.diffuseRoughness>0,ce=x.dispersion>0,me=x.retroreflectivity>0,K=x.iridescence>0,ge=x.sheen>0,J=x.transmission>0,de=te&&!!x.anisotropyMap,D=U&&!!x.clearcoatMap,C=U&&!!x.clearcoatNormalMap,V=U&&!!x.clearcoatRoughnessMap,$=le&&!!x.diffuseRoughnessMap,X=K&&!!x.iridescenceMap,se=K&&!!x.iridescenceThicknessMap,ae=ge&&!!x.sheenColorMap,W=ge&&!!x.sheenRoughnessMap,Q=!!x.specularMap,ye=!!x.specularColorMap,B=!!x.specularIntensityMap,ie=J&&!!x.transmissionMap,Z=J&&!!x.thicknessMap,Te=!!x.gradientMap,ve=!!x.alphaMap,Pe=x.alphaTest>0,Ze=!!x.alphaHash,et=!!x.extensions,Ee=ui;x.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(Ee=i.toneMapping);let tt=ee?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,ot={shaderID:H,shaderType:x.type,shaderName:x.name,vertexShader:ne,fragmentShader:z,defines:x.defines,customVertexShaderID:xe,customFragmentShaderID:_e,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:Xe,batchingColor:Xe&&E._colorsTexture!==null,instancing:Le,instancingColor:Le&&E.instanceColor!==null,instancingMorph:Le&&E.morphTexture!==null,outputColorSpace:Ae===null?i.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ze,matcap:We,envMap:it,envMapMode:it&&F.mapping,envMapPMREM:ee,envMapMaxLod:ee?tt.length-1:null,envMapSize:ee?tt[0].width:null,aoMap:Me,lightMap:we,bumpMap:Ne,normalMap:Ie,displacementMap:Re,emissiveMap:qe,normalMapObjectSpace:Ie&&x.normalMapType===Yh,normalMapTangentSpace:Ie&&x.normalMapType===$s,packedNormalMap:Ie&&x.normalMapType===$s&&Nv(x.normalMap.format),metalnessMap:fe,roughnessMap:pe,anisotropy:te,anisotropyMap:de,clearcoat:U,clearcoatMap:D,clearcoatNormalMap:C,clearcoatRoughnessMap:V,diffuseRoughness:le,diffuseRoughnessMap:$,dispersion:ce,retroreflection:me,iridescence:K,iridescenceMap:X,iridescenceThicknessMap:se,sheen:ge,sheenColorMap:ae,sheenRoughnessMap:W,specularMap:Q,specularColorMap:ye,specularIntensityMap:B,transmission:J,transmissionMap:ie,thicknessMap:Z,gradientMap:Te,opaque:x.transparent===!1&&x.blending===Gr&&x.alphaToCoverage===!1,alphaMap:ve,alphaTest:Pe,alphaHash:Ze,combine:x.combine,mapUv:ze&&f(x.map.channel),aoMapUv:Me&&f(x.aoMap.channel),lightMapUv:we&&f(x.lightMap.channel),bumpMapUv:Ne&&f(x.bumpMap.channel),normalMapUv:Ie&&f(x.normalMap.channel),displacementMapUv:Re&&f(x.displacementMap.channel),emissiveMapUv:qe&&f(x.emissiveMap.channel),metalnessMapUv:fe&&f(x.metalnessMap.channel),roughnessMapUv:pe&&f(x.roughnessMap.channel),anisotropyMapUv:de&&f(x.anisotropyMap.channel),clearcoatMapUv:D&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:C&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:$&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:X&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:se&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:W&&f(x.sheenRoughnessMap.channel),specularMapUv:Q&&f(x.specularMap.channel),specularColorMapUv:ye&&f(x.specularColorMap.channel),specularIntensityMapUv:B&&f(x.specularIntensityMap.channel),transmissionMapUv:ie&&f(x.transmissionMap.channel),thicknessMapUv:Z&&f(x.thicknessMap.channel),alphaMapUv:ve&&f(x.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(Ie||te),vertexNormals:!!A.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!A.attributes.uv&&(ze||ve),fog:!!I,useFog:x.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||A.attributes.normal===void 0&&Ie===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:be,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:he,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:R.filter(Oe=>Oe.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ee,decodeVideoTexture:ze&&x.map.isVideoTexture===!0&&pt.getTransfer(x.map.colorSpace)===_t,decodeVideoTextureEmissive:qe&&x.emissiveMap.isVideoTexture===!0&&pt.getTransfer(x.emissiveMap.colorSpace)===_t,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Yt,flipSided:x.side===fn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:et&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&x.extensions.multiDraw===!0||Xe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ot.vertexUv1s=l.has(1),ot.vertexUv2s=l.has(2),ot.vertexUv3s=l.has(3),l.clear(),ot}function y(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)S.push(P),S.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(m(S,x),g(S,x),S.push(i.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let S=h[x.type],P;if(S){let w=fi[S];P=cn.clone(w.uniforms)}else P=x.uniforms;return P}function T(x,S){let P=u.get(S);return P!==void 0?++P.usedTimes:(P=new Iv(i,S,x,r),c.push(P),u.set(S,P)),P}function b(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function _(x){a.remove(x)}function M(){a.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:v,acquireProgram:T,releaseProgram:b,releaseShaderCache:_,programs:c,dispose:M}}function Uv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Fv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function If(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Df(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,p,y,m,g){let v=i[e];return v===void 0?(v={id:h.id,object:h,geometry:f,material:p,materialVariant:o(h),groupOrder:y,renderOrder:h.renderOrder,z:m,group:g},i[e]=v):(v.id=h.id,v.object=h,v.geometry=f,v.material=p,v.materialVariant=o(h),v.groupOrder=y,v.renderOrder=h.renderOrder,v.z=m,v.group=g),e++,v}function l(h,f,p,y,m,g,v){v.reversedDepth===!0&&(m=-m);let T=a(h,f,p,y,m,g);p.transmission>0?n.push(T):p.transparent===!0?r.push(T):t.push(T)}function c(h,f,p,y,m,g){let v=a(h,f,p,y,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?r.unshift(v):t.unshift(v)}function u(h,f){t.length>1&&t.sort(h||Fv),n.length>1&&n.sort(f||If),r.length>1&&r.sort(f||If)}function d(){for(let h=e,f=i.length;h<f;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:d,sort:u}}function Ov(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new Df,i.set(n,[o])):r>=s.length?(o=new Df,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Bv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new He};break;case"SpotLight":t={position:new k,direction:new k,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function zv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Gv=0;function kv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Vv(i){let e=new Bv,t=zv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let r=new k,s=new ut,o=new ut;function a(c){let u=0,d=0,h=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let f=0,p=0,y=0,m=0,g=0,v=0,T=0,b=0,_=0,M=0,x=0,S=0,P=0,w=0;c.sort(kv);for(let R=0,I=c.length;R<I;R++){let A=c[R],L=A.color,O=A.intensity,F=A.distance,H=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===Vi?H=A.shadow.map.texture:H=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)u+=L.r*O,d+=L.g*O,h+=L.b*O;else if(A.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(A.sh.coefficients[G],O);w++}else if(A.isSunLight){let G=e.get(A);if(G.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let q=A.shadow,j=t.get(A);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[p]=j,n.sunShadowMap[p]=H;let he=q.getViewportCount();for(let ne=0;ne<he;ne++)n.sunShadowMatrix[y+ne]=q.getMatrix(ne),n.sunShadowCascade[y+ne]=q._cascadeData[ne];y+=he,p++}n.sun[f]=G,f++}else if(A.isDirectionalLight){let G=e.get(A);if(G.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let q=A.shadow,j=t.get(A);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,n.directionalShadow[m]=j,n.directionalShadowMap[m]=H,n.directionalShadowMatrix[m]=A.shadow.matrix,_++}n.directional[m]=G,m++}else if(A.isSpotLight){let G=e.get(A);G.position.setFromMatrixPosition(A.matrixWorld),G.color.copy(L).multiplyScalar(O),G.distance=F,G.coneCos=Math.cos(A.angle),G.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),G.decay=A.decay,n.spot[v]=G;let q=A.shadow;if(A.map&&(n.spotLightMap[S]=A.map,S++,q.updateMatrices(A),A.castShadow&&P++),n.spotLightMatrix[v]=q.matrix,A.castShadow){let j=t.get(A);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,n.spotShadow[v]=j,n.spotShadowMap[v]=H,x++}v++}else if(A.isRectAreaLight){let G=e.get(A);G.color.copy(L).multiplyScalar(O),G.halfWidth.set(A.width*.5,0,0),G.halfHeight.set(0,A.height*.5,0),n.rectArea[T]=G,T++}else if(A.isPointLight){let G=e.get(A);if(G.color.copy(A.color).multiplyScalar(A.intensity),G.distance=A.distance,G.decay=A.decay,A.castShadow){let q=A.shadow,j=t.get(A);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,j.shadowCameraNear=q.camera.near,j.shadowCameraFar=q.camera.far,n.pointShadow[g]=j,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=A.shadow.matrix,M++}n.point[g]=G,g++}else if(A.isHemisphereLight){let G=e.get(A);G.skyColor.copy(A.color).multiplyScalar(O),G.groundColor.copy(A.groundColor).multiplyScalar(O),n.hemi[b]=G,b++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ge.LTC_FLOAT_1,n.rectAreaLTC2=Ge.LTC_FLOAT_2):(n.rectAreaLTC1=Ge.LTC_HALF_1,n.rectAreaLTC2=Ge.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let E=n.hash;(E.sunLength!==f||E.directionalLength!==m||E.pointLength!==g||E.spotLength!==v||E.rectAreaLength!==T||E.hemiLength!==b||E.numSunShadows!==p||E.numDirectionalShadows!==_||E.numPointShadows!==M||E.numSpotShadows!==x||E.numSpotMaps!==S||E.numLightProbes!==w)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=T,n.point.length=g,n.hemi.length=b,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.directionalShadowMatrix.length=_,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-P,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=w,E.sunLength=f,E.directionalLength=m,E.pointLength=g,E.spotLength=v,E.rectAreaLength=T,E.hemiLength=b,E.numSunShadows=p,E.numDirectionalShadows=_,E.numPointShadows=M,E.numSpotShadows=x,E.numSpotMaps=S,E.numLightProbes=w,n.version=Gv++)}function l(c,u){let d=0,h=0,f=0,p=0,y=0,m=0,g=u.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){let b=c[v];if(b.isSunLight){let _=n.sun[d];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(g),d++}else if(b.isDirectionalLight){let _=n.directional[h];_.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(g),h++}else if(b.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(g),p++}else if(b.isRectAreaLight){let _=n.rectArea[y];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),o.identity(),s.copy(b.matrixWorld),s.premultiply(g),o.extractRotation(s),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),y++}else if(b.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){let _=n.hemi[m];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function Nf(i){let e=new Vv(i),t=[],n=[],r=[];function s(d){u.camera=d,t.length=0,n.length=0,r.length=0}function o(d){d.isLightProbeGrid?r.push(d):t.push(d)}function a(d){n.push(d)}function l(){e.setup(t),r.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Hv(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Nf(i),e.set(r,[a])):s>=o.length?(a=new Nf(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Wv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xv=`uniform sampler2D shadow_pass;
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
}`,qv=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Yv=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Lf=new ut,eo=new k,su=new k;function Zv(i,e,t){let n=new Oi,r=new Ce,s=new Ce,o=new Et,a=new ha,l=new fa,c={},u=t.maxTextureSize,d={[ci]:fn,[fn]:ci,[Yt]:Yt},h=new Pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:Wv,fragmentShader:Xv}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let p=new ht;p.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new rt(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Os;let g=this.type;this.render=function(M,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===Ea&&(st("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Os);let P=i.getRenderTarget(),w=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),R=i.state;R.setBlending(an),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let I=g!==this.type;I&&x.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(L=>L.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,L=M.length;A<L;A++){let O=M[A],F=O.shadow;if(F===void 0){st("WebGLShadowMap:",O,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;r.copy(F.mapSize);let H=F.getFrameExtents();r.multiply(H),s.copy(F.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/H.x),r.x=s.x*H.x,F.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/H.y),r.y=s.y*H.y,F.mapSize.y=s.y));let G=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=G,F.map===null||I===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===zr){if(O.isPointLight){st("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new kt(r.x,r.y,{format:Vi,type:Ft,minFilter:Ct,magFilter:Ct,generateMipmaps:!1}),F.map.texture.name=O.name+".shadowMap",F.map.depthTexture=new ni(r.x,r.y,Cn),F.map.depthTexture.name=O.name+".shadowMapDepth",F.map.depthTexture.format=Si,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Ot,F.map.depthTexture.magFilter=Ot}else O.isPointLight?(F.map=new ar(r.x),F.map.depthTexture=new bs(r.x,ri)):(F.map=new kt(r.x,r.y),F.map.depthTexture=new ni(r.x,r.y,ri)),F.map.depthTexture.name=O.name+".shadowMap",F.map.depthTexture.format=Si,this.type===Os?(F.map.depthTexture.compareFunction=G?Hc:Vc,F.map.depthTexture.minFilter=Ct,F.map.depthTexture.magFilter=Ct):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Ot,F.map.depthTexture.magFilter=Ot);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==r.x||F.map.height!==r.y)&&F.map.setSize(r.x,r.y);let q=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();O.isPointLight!==!0&&F.updateMatrices(O,S);let j=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:S.layers;for(let he=0;he<q;he++){let ne=F.getCamera(he);if(O.isPointLight){let z=F.camera,xe=F.matrix,_e=O.distance||z.far;_e!==z.far&&(z.far=_e,z.updateProjectionMatrix()),eo.setFromMatrixPosition(O.matrixWorld),z.position.copy(eo),su.copy(z.position),su.add(qv[he]),z.up.copy(Yv[he]),z.lookAt(su),z.updateMatrixWorld(),xe.makeTranslation(-eo.x,-eo.y,-eo.z),Lf.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Lf,z.coordinateSystem,z.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,he),i.clear();else{he===0&&(i.setRenderTarget(F.map),i.clear());let z=F.getViewport(he);o.set(s.x*z.x,s.y*z.y,s.x*z.z,s.y*z.w),R.viewport(o)}n=F.getFrustum(he),b(x,S,ne,O,j,this.type)}F.isPointLightShadow!==!0&&this.type===zr&&v(F,S),F.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(P,w,E)};function v(M,x){let S=e.update(y);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new kt(r.x,r.y,{format:Vi,type:Ft}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(x,null,S,h,y,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(x,null,S,f,y,null)}function T(M,x,S,P){let w=null,E=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(E!==void 0)w=E;else if(w=S.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let R=w.uuid,I=x.uuid,A=c[R];A===void 0&&(A={},c[R]=A);let L=A[I];L===void 0&&(L=w.clone(),A[I]=L,x.addEventListener("dispose",_)),w=L}if(w.visible=x.visible,w.wireframe=x.wireframe,P===zr?w.side=x.shadowSide!==null?x.shadowSide:x.side:w.side=x.shadowSide!==null?x.shadowSide:d[x.side],w.alphaMap=x.alphaMap,w.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,w.map=x.map,w.clipShadows=x.clipShadows,w.clippingPlanes=x.clippingPlanes,w.clipIntersection=x.clipIntersection,w.displacementMap=x.displacementMap,w.displacementScale=x.displacementScale,w.displacementBias=x.displacementBias,w.wireframeLinewidth=x.wireframeLinewidth,w.linewidth=x.linewidth,S.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let R=i.properties.get(w);R.light=S}return w}function b(M,x,S,P,w,E){if(M.visible===!1)return;if(M.layers.test(w)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&E===zr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let A=e.update(M),L=M.material;if(Array.isArray(L)){let O=A.groups;for(let F=0,H=O.length;F<H;F++){let G=O[F],q=L[G.materialIndex];if(q&&q.visible){let j=T(M,q,P,E);M.onBeforeShadow(i,M,x,S,A,j,G),i.renderBufferDirect(S,null,A,j,M,G),M.onAfterShadow(i,M,x,S,A,j,G)}}}else if(L.visible){let O=T(M,L,P,E);M.onBeforeShadow(i,M,x,S,A,O,null),i.renderBufferDirect(S,null,A,O,M,null),M.onAfterShadow(i,M,x,S,A,O,null)}}let I=M.children;for(let A=0,L=I.length;A<L;A++)b(I[A],x,S,P,w,E)}function _(M){M.target.removeEventListener("dispose",_);for(let S in c){let P=c[S],w=M.target.uuid;w in P&&(P[w].dispose(),delete P[w])}}}function jv(i,e){function t(){let B=!1,ie=new Et,Z=null,Te=new Et(0,0,0,0);return{setMask:function(ve){Z!==ve&&!B&&(i.colorMask(ve,ve,ve,ve),Z=ve)},setLocked:function(ve){B=ve},setClear:function(ve,Pe,Ze,et,Ee){Ee===!0&&(ve*=et,Pe*=et,Ze*=et),ie.set(ve,Pe,Ze,et),Te.equals(ie)===!1&&(i.clearColor(ve,Pe,Ze,et),Te.copy(ie))},reset:function(){B=!1,Z=null,Te.set(-1,0,0,0)}}}function n(){let B=!1,ie=!1,Z=null,Te=null,ve=null;return{setReversed:function(Pe){if(ie!==Pe){let Ze=e.get("EXT_clip_control");Pe?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),ie=Pe;let et=ve;ve=null,this.setClear(et)}},getReversed:function(){return ie},setTest:function(Pe){Pe?be(i.DEPTH_TEST):Le(i.DEPTH_TEST)},setMask:function(Pe){Z!==Pe&&!B&&(i.depthMask(Pe),Z=Pe)},setFunc:function(Pe){if(ie&&(Pe=sf[Pe]),Te!==Pe){switch(Pe){case Wo:i.depthFunc(i.NEVER);break;case Xo:i.depthFunc(i.ALWAYS);break;case qo:i.depthFunc(i.LESS);break;case Er:i.depthFunc(i.LEQUAL);break;case Yo:i.depthFunc(i.EQUAL);break;case Zo:i.depthFunc(i.GEQUAL);break;case jo:i.depthFunc(i.GREATER);break;case Ko:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Te=Pe}},setLocked:function(Pe){B=Pe},setClear:function(Pe){ve!==Pe&&(ve=Pe,ie&&(Pe=1-Pe),i.clearDepth(Pe))},reset:function(){B=!1,Z=null,Te=null,ve=null,ie=!1}}}function r(){let B=!1,ie=null,Z=null,Te=null,ve=null,Pe=null,Ze=null,et=null,Ee=null;return{setTest:function(tt){B||(tt?be(i.STENCIL_TEST):Le(i.STENCIL_TEST))},setMask:function(tt){ie!==tt&&!B&&(i.stencilMask(tt),ie=tt)},setFunc:function(tt,ot,Oe){(Z!==tt||Te!==ot||ve!==Oe)&&(i.stencilFunc(tt,ot,Oe),Z=tt,Te=ot,ve=Oe)},setOp:function(tt,ot,Oe){(Pe!==tt||Ze!==ot||et!==Oe)&&(i.stencilOp(tt,ot,Oe),Pe=tt,Ze=ot,et=Oe)},setLocked:function(tt){B=tt},setClear:function(tt){Ee!==tt&&(i.clearStencil(tt),Ee=tt)},reset:function(){B=!1,ie=null,Z=null,Te=null,ve=null,Pe=null,Ze=null,et=null,Ee=null}}}let s=new t,o=new n,a=new r,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,p=[],y=null,m=!1,g=null,v=null,T=null,b=null,_=null,M=null,x=null,S=new He(0,0,0),P=0,w=!1,E=null,R=null,I=null,A=null,L=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,H=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(G)[1]),F=H>=1):G.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),F=H>=2);let q=null,j={},he=i.getParameter(i.SCISSOR_BOX),ne=i.getParameter(i.VIEWPORT),z=new Et().fromArray(he),xe=new Et().fromArray(ne);function _e(B,ie,Z,Te){let ve=new Uint8Array(4),Pe=i.createTexture();i.bindTexture(B,Pe),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ze=0;Ze<Z;Ze++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(ie,0,i.RGBA,1,1,Te,0,i.RGBA,i.UNSIGNED_BYTE,ve):i.texImage2D(ie+Ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ve);return Pe}let Ae={};Ae[i.TEXTURE_2D]=_e(i.TEXTURE_2D,i.TEXTURE_2D,1),Ae[i.TEXTURE_CUBE_MAP]=_e(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[i.TEXTURE_2D_ARRAY]=_e(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ae[i.TEXTURE_3D]=_e(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),be(i.DEPTH_TEST),o.setFunc(Er),Ne(!1),Ie(Ec),be(i.CULL_FACE),Me(an);function be(B){u[B]!==!0&&(i.enable(B),u[B]=!0)}function Le(B){u[B]!==!1&&(i.disable(B),u[B]=!1)}function Xe(B,ie){return h[B]!==ie?(i.bindFramebuffer(B,ie),h[B]=ie,B===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ie),B===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ie),!0):!1}function ze(B,ie){let Z=p,Te=!1;if(B){Z=f.get(ie),Z===void 0&&(Z=[],f.set(ie,Z));let ve=B.textures;if(Z.length!==ve.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let Pe=0,Ze=ve.length;Pe<Ze;Pe++)Z[Pe]=i.COLOR_ATTACHMENT0+Pe;Z.length=ve.length,Te=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,Te=!0);Te&&i.drawBuffers(Z)}function We(B){return y!==B?(i.useProgram(B),y=B,!0):!1}let it={[Zn]:i.FUNC_ADD,[Ch]:i.FUNC_SUBTRACT,[Ph]:i.FUNC_REVERSE_SUBTRACT};it[Ih]=i.MIN,it[Dh]=i.MAX;let ee={[ir]:i.ZERO,[Nh]:i.ONE,[Lh]:i.SRC_COLOR,[Ic]:i.SRC_ALPHA,[Bh]:i.SRC_ALPHA_SATURATE,[zs]:i.DST_COLOR,[Bs]:i.DST_ALPHA,[Uh]:i.ONE_MINUS_SRC_COLOR,[Dc]:i.ONE_MINUS_SRC_ALPHA,[Oh]:i.ONE_MINUS_DST_COLOR,[Fh]:i.ONE_MINUS_DST_ALPHA,[zh]:i.CONSTANT_COLOR,[Gh]:i.ONE_MINUS_CONSTANT_COLOR,[kh]:i.CONSTANT_ALPHA,[Vh]:i.ONE_MINUS_CONSTANT_ALPHA};function Me(B,ie,Z,Te,ve,Pe,Ze,et,Ee,tt){if(B===an){m===!0&&(Le(i.BLEND),m=!1);return}if(m===!1&&(be(i.BLEND),m=!0),B!==Ra){if(B!==g||tt!==w){if((v!==Zn||_!==Zn)&&(i.blendEquation(i.FUNC_ADD),v=Zn,_=Zn),tt)switch(B){case Gr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rc:i.blendFunc(i.ONE,i.ONE);break;case Cc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:at("WebGLState: Invalid blending: ",B);break}else switch(B){case Gr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Cc:at("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pc:at("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:at("WebGLState: Invalid blending: ",B);break}T=null,b=null,M=null,x=null,S.set(0,0,0),P=0,g=B,w=tt}return}ve=ve||ie,Pe=Pe||Z,Ze=Ze||Te,(ie!==v||ve!==_)&&(i.blendEquationSeparate(it[ie],it[ve]),v=ie,_=ve),(Z!==T||Te!==b||Pe!==M||Ze!==x)&&(i.blendFuncSeparate(ee[Z],ee[Te],ee[Pe],ee[Ze]),T=Z,b=Te,M=Pe,x=Ze),(et.equals(S)===!1||Ee!==P)&&(i.blendColor(et.r,et.g,et.b,Ee),S.copy(et),P=Ee),g=B,w=!1}function we(B,ie){B.side===Yt?Le(i.CULL_FACE):be(i.CULL_FACE);let Z=B.side===fn;ie&&(Z=!Z),Ne(Z),B.blending===Gr&&B.transparent===!1?Me(an):Me(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),s.setMask(B.colorWrite);let Te=B.stencilWrite;a.setTest(Te),Te&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),qe(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?be(i.SAMPLE_ALPHA_TO_COVERAGE):Le(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(B){E!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),E=B)}function Ie(B){B!==Eh?(be(i.CULL_FACE),B!==R&&(B===Ec?i.cullFace(i.BACK):B===Rh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Le(i.CULL_FACE),R=B}function Re(B){B!==I&&(F&&i.lineWidth(B),I=B)}function qe(B,ie,Z){B?(be(i.POLYGON_OFFSET_FILL),(A!==ie||L!==Z)&&(A=ie,L=Z,o.getReversed()&&(ie=-ie,Z=-Z),i.polygonOffset(ie,Z))):Le(i.POLYGON_OFFSET_FILL)}function fe(B){B?be(i.SCISSOR_TEST):Le(i.SCISSOR_TEST)}function pe(B){B===void 0&&(B=i.TEXTURE0+O-1),q!==B&&(i.activeTexture(B),q=B)}function te(B,ie,Z){Z===void 0&&(q===null?Z=i.TEXTURE0+O-1:Z=q);let Te=j[Z];Te===void 0&&(Te={type:void 0,texture:void 0},j[Z]=Te),(Te.type!==B||Te.texture!==ie)&&(q!==Z&&(i.activeTexture(Z),q=Z),i.bindTexture(B,ie||Ae[B]),Te.type=B,Te.texture=ie)}function U(){let B=j[q];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function le(){try{i.compressedTexImage2D(...arguments)}catch(B){at("WebGLState:",B)}}function ce(){try{i.compressedTexImage3D(...arguments)}catch(B){at("WebGLState:",B)}}function me(){try{i.texSubImage2D(...arguments)}catch(B){at("WebGLState:",B)}}function K(){try{i.texSubImage3D(...arguments)}catch(B){at("WebGLState:",B)}}function ge(){try{i.compressedTexSubImage2D(...arguments)}catch(B){at("WebGLState:",B)}}function J(){try{i.compressedTexSubImage3D(...arguments)}catch(B){at("WebGLState:",B)}}function de(){try{i.texStorage2D(...arguments)}catch(B){at("WebGLState:",B)}}function D(){try{i.texStorage3D(...arguments)}catch(B){at("WebGLState:",B)}}function C(){try{i.texImage2D(...arguments)}catch(B){at("WebGLState:",B)}}function V(){try{i.texImage3D(...arguments)}catch(B){at("WebGLState:",B)}}function $(B){return d[B]!==void 0?d[B]:i.getParameter(B)}function X(B,ie){d[B]!==ie&&(i.pixelStorei(B,ie),d[B]=ie)}function se(B){z.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),z.copy(B))}function ae(B){xe.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),xe.copy(B))}function W(B,ie){let Z=c.get(ie);Z===void 0&&(Z=new WeakMap,c.set(ie,Z));let Te=Z.get(B);Te===void 0&&(Te=i.getUniformBlockIndex(ie,B.name),i.uniformBlockBinding(ie,Te,Te),Z.set(B,Te))}function Q(B,ie,Z){let ve=c.get(ie).get(B);l[ve]!==Z&&(i.bindBufferBase(i.UNIFORM_BUFFER,ve,Z),l[ve]=Z)}function ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},q=null,j={},h={},l={},f=new WeakMap,p=[],y=null,m=!1,g=null,v=null,T=null,b=null,_=null,M=null,x=null,S=new He(0,0,0),P=0,w=!1,E=null,R=null,I=null,A=null,L=null,z.set(0,0,i.canvas.width,i.canvas.height),xe.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:be,disable:Le,bindFramebuffer:Xe,drawBuffers:ze,useProgram:We,setBlending:Me,setMaterial:we,setFlipSided:Ne,setCullFace:Ie,setLineWidth:Re,setPolygonOffset:qe,setScissorTest:fe,activeTexture:pe,bindTexture:te,unbindTexture:U,compressedTexImage2D:le,compressedTexImage3D:ce,texImage2D:C,texImage3D:V,pixelStorei:X,getParameter:$,updateUBOMapping:W,uniformBlockBinding:Q,texStorage2D:de,texStorage3D:D,texSubImage2D:me,texSubImage3D:K,compressedTexSubImage2D:ge,compressedTexSubImage3D:J,scissor:se,viewport:ae,reset:ye}}function Kv(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ce,u=new WeakMap,d=new Set,h,f=new WeakMap,p=new Set,y=new FinalizationRegistry(D=>p.delete(D)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,C){return m?new OffscreenCanvas(D,C):Cr("canvas")}function v(D,C,V){let $=1,X=de(D);if((X.width>V||X.height>V)&&($=V/Math.max(X.width,X.height)),$<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let se=Math.floor($*X.width),ae=Math.floor($*X.height);h===void 0&&(h=g(se,ae));let W=C?g(se,ae):h;return W.width=se,W.height=ae,W.getContext("2d").drawImage(D,0,0,se,ae),st("WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+se+"x"+ae+")."),W}else return"data"in D&&st("WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),D;return D}function T(D){return D.generateMipmaps}function b(D){i.generateMipmap(D)}function _(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(D,C,V,$,X,se=!1){if(D!==null){if(i[D]!==void 0)return i[D];st("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ae;$&&(ae=e.get("EXT_texture_norm16"),ae||st("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let W=C;if(C===i.RED&&(V===i.FLOAT&&(W=i.R32F),V===i.HALF_FLOAT&&(W=i.R16F),V===i.UNSIGNED_BYTE&&(W=i.R8),V===i.UNSIGNED_SHORT&&ae&&(W=ae.R16_EXT),V===i.SHORT&&ae&&(W=ae.R16_SNORM_EXT)),C===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(W=i.R8UI),V===i.UNSIGNED_SHORT&&(W=i.R16UI),V===i.UNSIGNED_INT&&(W=i.R32UI),V===i.BYTE&&(W=i.R8I),V===i.SHORT&&(W=i.R16I),V===i.INT&&(W=i.R32I)),C===i.RG&&(V===i.FLOAT&&(W=i.RG32F),V===i.HALF_FLOAT&&(W=i.RG16F),V===i.UNSIGNED_BYTE&&(W=i.RG8),V===i.UNSIGNED_SHORT&&ae&&(W=ae.RG16_EXT),V===i.SHORT&&ae&&(W=ae.RG16_SNORM_EXT)),C===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(W=i.RG8UI),V===i.UNSIGNED_SHORT&&(W=i.RG16UI),V===i.UNSIGNED_INT&&(W=i.RG32UI),V===i.BYTE&&(W=i.RG8I),V===i.SHORT&&(W=i.RG16I),V===i.INT&&(W=i.RG32I)),C===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(W=i.RGB8UI),V===i.UNSIGNED_SHORT&&(W=i.RGB16UI),V===i.UNSIGNED_INT&&(W=i.RGB32UI),V===i.BYTE&&(W=i.RGB8I),V===i.SHORT&&(W=i.RGB16I),V===i.INT&&(W=i.RGB32I)),C===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),V===i.UNSIGNED_INT&&(W=i.RGBA32UI),V===i.BYTE&&(W=i.RGBA8I),V===i.SHORT&&(W=i.RGBA16I),V===i.INT&&(W=i.RGBA32I)),C===i.RGB&&(V===i.UNSIGNED_SHORT&&ae&&(W=ae.RGB16_EXT),V===i.SHORT&&ae&&(W=ae.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(W=i.R11F_G11F_B10F)),C===i.RGBA){let Q=se?fs:pt.getTransfer(X);V===i.FLOAT&&(W=i.RGBA32F),V===i.HALF_FLOAT&&(W=i.RGBA16F),V===i.UNSIGNED_BYTE&&(W=Q===_t?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&ae&&(W=ae.RGBA16_EXT),V===i.SHORT&&ae&&(W=ae.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function x(D,C){let V;return D?C===null||C===ri||C===wi?V=i.DEPTH24_STENCIL8:C===Cn?V=i.DEPTH32F_STENCIL8:C===Hr&&(V=i.DEPTH24_STENCIL8,st("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===ri||C===wi?V=i.DEPTH_COMPONENT24:C===Cn?V=i.DEPTH_COMPONENT32F:C===Hr&&(V=i.DEPTH_COMPONENT16),V}function S(D,C){return T(D)===!0||D.isFramebufferTexture&&D.minFilter!==Ot&&D.minFilter!==Ct?Math.log2(Math.max(C.width,C.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?C.mipmaps.length:1}function P(D){let C=new WeakRef(D);n.get(D).__ref=C,p.add(C),y.register(D,C,C)}function w(D){let C=n.get(D).__ref;C!==void 0&&(p.delete(C),y.unregister(C))}function E(D){I(D.target)}function R(D){A(D.target)}function I(D){D.removeEventListener("dispose",E),w(D),O(D),D.isVideoTexture&&u.delete(D),D.isHTMLTexture&&d.delete(D)}function A(D){D.removeEventListener("dispose",R),w(D),H(D)}function L(){for(let D of p){let C=D.deref();C!==void 0&&(C.isRenderTarget===!0?A(C):I(C))}p.clear(),d.clear()}function O(D){let C=n.get(D);if(C.__webglInit===void 0)return;let V=D.source,$=f.get(V);if($){let X=$[C.__cacheKey];X.usedTimes--,X.usedTimes===0&&F(D),Object.keys($).length===0&&f.delete(V)}n.remove(D)}function F(D){let C=n.get(D);i.deleteTexture(C.__webglTexture);let V=D.source,$=f.get(V);delete $[C.__cacheKey],o.memory.textures--}function H(D){let C=n.get(D);C.__depthDisposeCallback&&C.__depthDisposeCallback();let V=D.depthTexture;if(V&&V.renderTarget===D&&I(V),D.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(C.__webglFramebuffer[X]))for(let se=0;se<C.__webglFramebuffer[X].length;se++)i.deleteFramebuffer(C.__webglFramebuffer[X][se]);else i.deleteFramebuffer(C.__webglFramebuffer[X]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[X])}else{if(Array.isArray(C.__webglFramebuffer))for(let X=0;X<C.__webglFramebuffer.length;X++)i.deleteFramebuffer(C.__webglFramebuffer[X]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let X=0;X<C.__webglColorRenderbuffer.length;X++)C.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[X]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let $=D.textures;for(let X=0,se=$.length;X<se;X++){let ae=n.get($[X]);ae.__webglTexture&&(i.deleteTexture(ae.__webglTexture),o.memory.textures--),n.remove($[X])}n.remove(D)}let G=0;function q(){G=0}function j(){return G}function he(D){G=D}function ne(){let D=G;return D>=r.maxTextures&&st("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+r.maxTextures),G+=1,D}function z(D){let C=[];return C.push(D.wrapS),C.push(D.wrapT),C.push(D.wrapR||0),C.push(D.magFilter),C.push(D.minFilter),C.push(D.anisotropy),C.push(D.internalFormat),C.push(D.format),C.push(D.type),C.push(D.generateMipmaps),C.push(D.mipmapsAutoUpdate),C.push(D.premultiplyAlpha),C.push(D.flipY),C.push(D.unpackAlignment),C.push(D.colorSpace),C.join()}function xe(D,C){let V=n.get(D);if(D.isVideoTexture&&ge(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&V.__version!==D.version){let $=D.image;if($===null)st("WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)st("WebGLRenderer: Texture marked for update but image is incomplete");else{we(V,D,C);return}}else D.isExternalTexture&&(V.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+C)}function _e(D,C){let V=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&V.__version!==D.version){we(V,D,C);return}else D.isExternalTexture&&(V.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+C)}function Ae(D,C){let V=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&V.__version!==D.version){we(V,D,C);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+C)}function be(D,C){let V=n.get(D);if(D.version>0&&V.__version!==D.version){Ne(V,D,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+C)}let Le={[Gt]:i.REPEAT,[Xn]:i.CLAMP_TO_EDGE,[Jo]:i.MIRRORED_REPEAT},Xe={[Ot]:i.NEAREST,[Xh]:i.NEAREST_MIPMAP_NEAREST,[qs]:i.NEAREST_MIPMAP_LINEAR,[Ct]:i.LINEAR,[Pa]:i.LINEAR_MIPMAP_NEAREST,[ii]:i.LINEAR_MIPMAP_LINEAR},ze={[jh]:i.NEVER,[Wc]:i.ALWAYS,[Kh]:i.LESS,[Vc]:i.LEQUAL,[Jh]:i.EQUAL,[Hc]:i.GEQUAL,[Qh]:i.GREATER,[$h]:i.NOTEQUAL};function We(D,C){if(C.type===Cn&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Ct||C.magFilter===Pa||C.magFilter===qs||C.magFilter===ii||C.minFilter===Ct||C.minFilter===Pa||C.minFilter===qs||C.minFilter===ii)&&st("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,Le[C.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,Le[C.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,Le[C.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,Xe[C.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,Xe[C.minFilter]),C.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,ze[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Ot||C.minFilter!==qs&&C.minFilter!==ii||C.type===Cn&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function it(D,C){let V=!1;D.__webglInit===void 0&&(D.__webglInit=!0,C.addEventListener("dispose",E),P(C));let $=C.source,X=f.get($);X===void 0&&(X={},f.set($,X));let se=z(C);if(se!==D.__cacheKey){X[se]===void 0&&(X[se]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),X[se].usedTimes++;let ae=X[D.__cacheKey];ae!==void 0&&(X[D.__cacheKey].usedTimes--,ae.usedTimes===0&&F(C)),D.__cacheKey=se,D.__webglTexture=X[se].texture}return V}function ee(D,C,V){return Math.floor(Math.floor(D/V)/C)}function Me(D,C,V,$){let se=D.updateRanges;if(se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,V,$,C.data);else{se.sort((B,ie)=>B.start-ie.start);let ae=0;for(let B=1;B<se.length;B++){let ie=se[ae],Z=se[B],Te=ie.start+ie.count,ve=ee(Z.start,C.width,4),Pe=ee(ie.start,C.width,4);Z.start<=Te+1&&ve===Pe&&ee(Z.start+Z.count-1,C.width,4)===ve?ie.count=Math.max(ie.count,Z.start+Z.count-ie.start):(++ae,se[ae]=Z)}se.length=ae+1;let W=t.getParameter(i.UNPACK_ROW_LENGTH),Q=t.getParameter(i.UNPACK_SKIP_PIXELS),ye=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let B=0,ie=se.length;B<ie;B++){let Z=se[B],Te=Math.floor(Z.start/4),ve=Math.ceil(Z.count/4),Pe=Te%C.width,Ze=Math.floor(Te/C.width),et=ve,Ee=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ze),t.texSubImage2D(i.TEXTURE_2D,0,Pe,Ze,et,Ee,V,$,C.data)}D.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,W),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(i.UNPACK_SKIP_ROWS,ye)}}function we(D,C,V){let $=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&($=i.TEXTURE_3D);let X=it(D,C),se=C.source;t.bindTexture($,D.__webglTexture,i.TEXTURE0+V);let ae=n.get(se);if(se.version!==ae.__version||X===!0){if(t.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let Ee=pt.getPrimaries(pt.workingColorSpace),tt=C.colorSpace===zn?null:pt.getPrimaries(C.colorSpace),ot=C.colorSpace===zn||Ee===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot)}t.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment);let Q=v(C.image,!1,r.maxTextureSize);Q=J(C,Q);let ye=s.convert(C.format,C.colorSpace),B=s.convert(C.type),ie=M(C.internalFormat,ye,B,C.normalized,C.colorSpace,C.isVideoTexture);We($,C);let Z,Te=C.mipmaps,ve=C.isVideoTexture!==!0,Pe=ae.__version===void 0||X===!0,Ze=se.dataReady,et=S(C,Q);if(C.isDepthTexture)ie=x(C.format===si,C.type),Pe&&(ve?t.texStorage2D(i.TEXTURE_2D,1,ie,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,ie,Q.width,Q.height,0,ye,B,null));else if(C.isDataTexture)if(Te.length>0){ve&&Pe&&t.texStorage2D(i.TEXTURE_2D,et,ie,Te[0].width,Te[0].height);for(let Ee=0,tt=Te.length;Ee<tt;Ee++)Z=Te[Ee],ve?Ze&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,Z.width,Z.height,ye,B,Z.data):t.texImage2D(i.TEXTURE_2D,Ee,ie,Z.width,Z.height,0,ye,B,Z.data);C.generateMipmaps=!1}else ve?(Pe&&t.texStorage2D(i.TEXTURE_2D,et,ie,Q.width,Q.height),Ze&&Me(C,Q,ye,B)):t.texImage2D(i.TEXTURE_2D,0,ie,Q.width,Q.height,0,ye,B,Q.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){ve&&Pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,et,ie,Te[0].width,Te[0].height,Q.depth);for(let Ee=0,tt=Te.length;Ee<tt;Ee++)if(Z=Te[Ee],C.format!==ln)if(ye!==null)if(ve){if(Ze)if(C.layerUpdates.size>0){let ot=Qc(Z.width,Z.height,C.format,C.type);for(let Oe of C.layerUpdates){let Mt=Z.data.subarray(Oe*ot/Z.data.BYTES_PER_ELEMENT,(Oe+1)*ot/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,Oe,Z.width,Z.height,1,ye,Mt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,0,Z.width,Z.height,Q.depth,ye,Z.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ee,ie,Z.width,Z.height,Q.depth,0,Z.data,0,0);else st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?Ze&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,0,Z.width,Z.height,Q.depth,ye,B,Z.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ee,ie,Z.width,Z.height,Q.depth,0,ye,B,Z.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{ve&&Pe&&t.texStorage2D(i.TEXTURE_2D,et,ie,Te[0].width,Te[0].height);for(let Ee=0,tt=Te.length;Ee<tt;Ee++)Z=Te[Ee],C.format!==ln?ye!==null?ve?Ze&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ee,0,0,Z.width,Z.height,ye,Z.data):t.compressedTexImage2D(i.TEXTURE_2D,Ee,ie,Z.width,Z.height,0,Z.data):st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?Ze&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,Z.width,Z.height,ye,B,Z.data):t.texImage2D(i.TEXTURE_2D,Ee,ie,Z.width,Z.height,0,ye,B,Z.data)}else if(C.isDataArrayTexture)if(ve){if(Pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,et,ie,Q.width,Q.height,Q.depth),Ze)if(C.layerUpdates.size>0){let Ee=Qc(Q.width,Q.height,C.format,C.type);for(let tt of C.layerUpdates){let ot=Q.data.subarray(tt*Ee/Q.data.BYTES_PER_ELEMENT,(tt+1)*Ee/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,Q.width,Q.height,1,ye,B,ot)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ye,B,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ie,Q.width,Q.height,Q.depth,0,ye,B,Q.data);else if(C.isData3DTexture)ve?(Pe&&t.texStorage3D(i.TEXTURE_3D,et,ie,Q.width,Q.height,Q.depth),Ze&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ye,B,Q.data)):t.texImage3D(i.TEXTURE_3D,0,ie,Q.width,Q.height,Q.depth,0,ye,B,Q.data);else if(C.isFramebufferTexture){if(Pe)if(ve)t.texStorage2D(i.TEXTURE_2D,et,ie,Q.width,Q.height);else{let Ee=Q.width,tt=Q.height;for(let ot=0;ot<et;ot++)t.texImage2D(i.TEXTURE_2D,ot,ie,Ee,tt,0,ye,B,null),Ee>>=1,tt>>=1}}else if(C.isHTMLTexture){if("texElementImage2D"in i){let Ee=i.canvas;if(Ee.hasAttribute("layoutsubtree")||Ee.setAttribute("layoutsubtree","true"),Q.parentNode!==Ee){Ee.appendChild(Q),d.add(C),Ee.onpaint=tt=>{let ot=tt.changedElements;for(let Oe of d)ot.includes(Oe.image)&&(Oe.needsUpdate=!0)},Ee.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Q);else{let ot=i.RGBA,Oe=i.RGBA,Mt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ot,Oe,Mt,Q)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Te.length>0){if(ve&&Pe){let Ee=de(Te[0]);t.texStorage2D(i.TEXTURE_2D,et,ie,Ee.width,Ee.height)}for(let Ee=0,tt=Te.length;Ee<tt;Ee++)Z=Te[Ee],ve?Ze&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,ye,B,Z):t.texImage2D(i.TEXTURE_2D,Ee,ie,ye,B,Z);C.generateMipmaps=!1}else if(ve){if(Pe){let Ee=de(Q);t.texStorage2D(i.TEXTURE_2D,et,ie,Ee.width,Ee.height)}Ze&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,B,Q)}else t.texImage2D(i.TEXTURE_2D,0,ie,ye,B,Q);T(C)&&C.mipmapsAutoUpdate===!0&&b($),ae.__version=se.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function Ne(D,C,V){if(C.image.length!==6)return;let $=it(D,C),X=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+V);let se=n.get(X);if(X.version!==se.__version||$===!0){t.activeTexture(i.TEXTURE0+V);let ae=pt.getPrimaries(pt.workingColorSpace),W=C.colorSpace===zn?null:pt.getPrimaries(C.colorSpace),Q=C.colorSpace===zn||ae===W?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ye=C.isCompressedTexture||C.image[0].isCompressedTexture,B=C.image[0]&&C.image[0].isDataTexture,ie=[];for(let Oe=0;Oe<6;Oe++)!ye&&!B?ie[Oe]=v(C.image[Oe],!0,r.maxCubemapSize):ie[Oe]=B?C.image[Oe].image:C.image[Oe],ie[Oe]=J(C,ie[Oe]);let Z=ie[0],Te=s.convert(C.format,C.colorSpace),ve=s.convert(C.type),Pe=M(C.internalFormat,Te,ve,C.normalized,C.colorSpace),Ze=C.isVideoTexture!==!0,et=se.__version===void 0||$===!0,Ee=X.dataReady,tt=S(C,Z);We(i.TEXTURE_CUBE_MAP,C);let ot;if(C.isDepthTexture){if(Pe=x(C.format===si,C.type),et)if(Ze)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Pe,Z.width,Z.height);else for(let Oe=0;Oe<6;Oe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Pe,Z.width,Z.height,0,Te,ve,null)}else if(ye){Ze&&et&&t.texStorage2D(i.TEXTURE_CUBE_MAP,tt,Pe,Z.width,Z.height);for(let Oe=0;Oe<6;Oe++){ot=ie[Oe].mipmaps;for(let Mt=0;Mt<ot.length;Mt++){let Wt=ot[Mt];C.format!==ln?Te!==null?Ze?Ee&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Mt,0,0,Wt.width,Wt.height,Te,Wt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Mt,Pe,Wt.width,Wt.height,0,Wt.data):st("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ze?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Mt,0,0,Wt.width,Wt.height,Te,ve,Wt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Mt,Pe,Wt.width,Wt.height,0,Te,ve,Wt.data)}}}else{if(ot=C.mipmaps,Ze&&et){ot.length>0&&tt++;let Oe=de(ie[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,tt,Pe,Oe.width,Oe.height)}for(let Oe=0;Oe<6;Oe++)if(B){Ze?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,ie[Oe].width,ie[Oe].height,Te,ve,ie[Oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Pe,ie[Oe].width,ie[Oe].height,0,Te,ve,ie[Oe].data);for(let Mt=0;Mt<ot.length;Mt++){let Ei=ot[Mt].image[Oe].image;Ze?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Mt+1,0,0,Ei.width,Ei.height,Te,ve,Ei.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Mt+1,Pe,Ei.width,Ei.height,0,Te,ve,Ei.data)}}else{Ze?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,Te,ve,ie[Oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Pe,Te,ve,ie[Oe]);for(let Mt=0;Mt<ot.length;Mt++){let Wt=ot[Mt];Ze?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Mt+1,0,0,Te,ve,Wt.image[Oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Mt+1,Pe,Te,ve,Wt.image[Oe])}}}T(C)&&C.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),se.__version=X.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function Ie(D,C,V,$,X,se){let ae=s.convert(V.format,V.colorSpace),W=s.convert(V.type),Q=M(V.internalFormat,ae,W,V.normalized,V.colorSpace),ye=n.get(C),B=n.get(V);if(B.__renderTarget=C,!ye.__hasExternalTextures){let ie=Math.max(1,C.width>>se),Z=Math.max(1,C.height>>se);X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?t.texImage3D(X,se,Q,ie,Z,C.depth,0,ae,W,null):t.texImage2D(X,se,Q,ie,Z,0,ae,W,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),K(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,X,B.__webglTexture,0,me(C)):(X===i.TEXTURE_2D||X>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,X,B.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Re(D,C,V){if(i.bindRenderbuffer(i.RENDERBUFFER,D),C.depthBuffer){let $=C.depthTexture,X=$&&$.isDepthTexture?$.type:null,se=x(C.stencilBuffer,X),ae=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;K(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(C),se,C.width,C.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(C),se,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,se,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,D)}else{let $=C.textures;for(let X=0;X<$.length;X++){let se=$[X],ae=s.convert(se.format,se.colorSpace),W=s.convert(se.type),Q=M(se.internalFormat,ae,W,se.normalized,se.colorSpace);K(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(C),Q,C.width,C.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(C),Q,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Q,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function qe(D,C,V){let $=C.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let X=n.get(C.depthTexture);X.__renderTarget=C;let se=$?C.depthTexture.image[0]:C.depthTexture.image;(!X.__webglTexture||se.width!==C.width||se.height!==C.height)&&(se.width=C.width,se.height=C.height,C.depthTexture.needsUpdate=!0),$?be(C.depthTexture,0):xe(C.depthTexture,0);let ae=X.__webglTexture,W=me(C),Q=$?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,ye=C.depthTexture.format===si?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(C.depthTexture.format===Si)K(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,Q,ae,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,ye,Q,ae,0);else if(C.depthTexture.format===si)K(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,Q,ae,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,ye,Q,ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fe(D){let C=n.get(D),V=D.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==D.depthTexture){let $=D.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),$){let X=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,$.removeEventListener("dispose",X)};$.addEventListener("dispose",X),C.__depthDisposeCallback=X}C.__boundDepthTexture=$}if(D.depthTexture&&!C.__autoAllocateDepthBuffer)if(V)for(let $=0;$<6;$++)qe(C.__webglFramebuffer[$],D,$);else D.texture.mipmaps.length>0?qe(C.__webglFramebuffer[0],D,0):qe(C.__webglFramebuffer,D,0);else if(V){C.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[$]),C.__webglDepthbuffer[$]===void 0)C.__webglDepthbuffer[$]=i.createRenderbuffer(),Re(C.__webglDepthbuffer[$],D,!1);else{let X=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=C.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,se)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),Re(C.__webglDepthbuffer,D,!1);else{let X=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(D,C,V){let $=n.get(D);C!==void 0&&Ie($.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&fe(D)}function te(D){let C=D.texture,V=n.get(D),$=n.get(C);D.addEventListener("dispose",R),P(D);let X=D.textures,se=D.isWebGLCubeRenderTarget===!0,ae=X.length>1;if(ae||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=C.version,o.memory.textures++),se){V.__webglFramebuffer=[];for(let W=0;W<6;W++)if(C.mipmaps.length>0){V.__webglFramebuffer[W]=[];for(let Q=0;Q<C.mipmaps.length;Q++)V.__webglFramebuffer[W][Q]=i.createFramebuffer()}else V.__webglFramebuffer[W]=i.createFramebuffer()}else{if(C.mipmaps.length>0){V.__webglFramebuffer=[];for(let W=0;W<C.mipmaps.length;W++)V.__webglFramebuffer[W]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(ae)for(let W=0,Q=X.length;W<Q;W++){let ye=n.get(X[W]);ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&K(D)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let W=0;W<X.length;W++){let Q=X[W];V.__webglColorRenderbuffer[W]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[W]);let ye=s.convert(Q.format,Q.colorSpace),B=s.convert(Q.type),ie=M(Q.internalFormat,ye,B,Q.normalized,Q.colorSpace,D.isXRRenderTarget===!0),Z=me(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,ie,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,V.__webglColorRenderbuffer[W])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Re(V.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),We(i.TEXTURE_CUBE_MAP,C);for(let W=0;W<6;W++)if(C.mipmaps.length>0)for(let Q=0;Q<C.mipmaps.length;Q++)Ie(V.__webglFramebuffer[W][Q],D,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,Q);else Ie(V.__webglFramebuffer[W],D,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);T(C)?b(i.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}else if(ae){for(let W=0,Q=X.length;W<Q;W++){let ye=X[W],B=n.get(ye),ie=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ie=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,B.__webglTexture),We(ie,ye),Ie(V.__webglFramebuffer,D,ye,i.COLOR_ATTACHMENT0+W,ie,0),T(ye)&&b(ie)}t.unbindTexture()}else{let W=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(W=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(W,$.__webglTexture),We(W,C),C.mipmaps.length>0)for(let Q=0;Q<C.mipmaps.length;Q++)Ie(V.__webglFramebuffer[Q],D,C,i.COLOR_ATTACHMENT0,W,Q);else Ie(V.__webglFramebuffer,D,C,i.COLOR_ATTACHMENT0,W,0);T(C)?b(W):C.mipmaps.length>0&&i.texParameteri(W,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&fe(D)}function U(D){let C=D.textures;for(let V=0,$=C.length;V<$;V++){let X=C[V];if(T(X)&&X.mipmapsAutoUpdate===!0){let se=_(D),ae=n.get(X).__webglTexture;t.bindTexture(se,ae),b(se),t.unbindTexture()}}}let le=[];function ce(D){if(D.samples>0){if(K(D)===!1){let C=D.textures,V=D.width,$=D.height,X=i.COLOR_BUFFER_BIT,se=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=n.get(D),W=C.length>1;if(W)for(let ye=0;ye<C.length;ye++)t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ae.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let ye=0;ye<C.length;ye++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(X|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(X|=i.STENCIL_BUFFER_BIT)),W){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ae.__webglColorRenderbuffer[ye]);let B=n.get(C[ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,B,0)}i.blitFramebuffer(0,0,V,$,0,0,V,$,X,i.NEAREST),l===!0&&(le.length=0,le.push(i.COLOR_ATTACHMENT0+ye),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&le.push(se),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,le))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),W)for(let ye=0;ye<C.length;ye++){t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,ae.__webglColorRenderbuffer[ye]);let B=n.get(C[ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,B,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let C=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function me(D){return Math.min(r.maxSamples,D.samples)}function K(D){let C=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function ge(D){let C=o.render.frame;u.get(D)!==C&&(u.set(D,C),D.update())}function J(D,C){let V=D.colorSpace,$=D.format,X=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||V!==$i&&V!==zn&&(pt.getTransfer(V)===_t?($!==ln||X!==yn)&&st("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):at("WebGLTextures: Unsupported texture color space:",V)),C}function de(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=ne,this.resetTextureUnits=q,this.getTextureUnits=j,this.setTextureUnits=he,this.setTexture2D=xe,this.setTexture2DArray=_e,this.setTexture3D=Ae,this.setTextureCube=be,this.rebindTextures=pe,this.setupRenderTarget=te,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=Ie,this.useMultisampledRTT=K,this.dispose=L}function Jv(i,e){function t(n,r=zn){let s,o=pt.getTransfer(r);if(n===yn)return i.UNSIGNED_BYTE;if(n===Da)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Na)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Oc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Uc)return i.BYTE;if(n===Fc)return i.SHORT;if(n===Hr)return i.UNSIGNED_SHORT;if(n===Ia)return i.INT;if(n===ri)return i.UNSIGNED_INT;if(n===Cn)return i.FLOAT;if(n===Ft)return i.HALF_FLOAT;if(n===zc)return i.ALPHA;if(n===Gc)return i.RGB;if(n===ln)return i.RGBA;if(n===Si)return i.DEPTH_COMPONENT;if(n===si)return i.DEPTH_STENCIL;if(n===kc)return i.RED;if(n===La)return i.RED_INTEGER;if(n===Vi)return i.RG;if(n===Ua)return i.RG_INTEGER;if(n===Fa)return i.RGBA_INTEGER;if(n===Ys||n===Zs||n===js||n===Ks)if(o===_t)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ys)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===js)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ks)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ys)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===js)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ks)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Oa||n===Ba||n===za||n===Ga)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Oa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ba)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===za)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ga)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ka||n===Va||n===Ha||n===Wa||n===Xa||n===Js||n===qa)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ka||n===Va)return o===_t?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ha)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Wa)return s.COMPRESSED_R11_EAC;if(n===Xa)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Js)return s.COMPRESSED_RG11_EAC;if(n===qa)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ya||n===Za||n===ja||n===Ka||n===Ja||n===Qa||n===$a||n===el||n===tl||n===nl||n===il||n===rl||n===sl||n===ol)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ya)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Za)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ja)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ka)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ja)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qa)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$a)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===el)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tl)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nl)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===il)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rl)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sl)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ol)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===al||n===ll||n===cl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===al)return o===_t?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ll)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ul||n===hl||n===Qs||n===fl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===ul)return s.COMPRESSED_RED_RGTC1_EXT;if(n===hl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qs)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===wi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Qv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$v=`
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

}`,fu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new _s(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Pt({vertexShader:Qv,fragmentShader:$v,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rt(new vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},du=class extends li{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,p=null,y=typeof XRWebGLBinding<"u",m=new fu,g={},v=t.getContextAttributes(),T=null,b=null,_=[],M=[],x=new Ce,S=null,P=null,w=new An;w.viewport=new Et;let E=new An;E.viewport=new Et;let R=[w,E],I=new wa,A=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let xe=_[z];return xe===void 0&&(xe=new Nr,_[z]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(z){let xe=_[z];return xe===void 0&&(xe=new Nr,_[z]=xe),xe.getGripSpace()},this.getHand=function(z){let xe=_[z];return xe===void 0&&(xe=new Nr,_[z]=xe),xe.getHandSpace()};function O(z){let xe=M.indexOf(z.inputSource);if(xe===-1)return;let _e=_[xe];_e!==void 0&&(_e.update(z.inputSource,z.frame,c||o),_e.dispatchEvent({type:z.type,data:z.inputSource}))}function F(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",H);for(let z=0;z<_.length;z++){let xe=M[z];xe!==null&&(M[z]=null,_[z].disconnect(xe))}A=null,L=null,m.reset();for(let z in g)delete g[z];if(e.setRenderTarget(T),f=null,h=null,d=null,r=null,b=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),P!==null){let z=P.camera;z.fov=P.fov,z.zoom=P.zoom,z.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){s=z,n.isPresenting===!0&&st("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,n.isPresenting===!0&&st("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(z){if(r=z,r!==null){if(T=e.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",F),r.addEventListener("inputsourceschange",H),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,Ae=null,be=null;v.depth&&(be=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=v.stencil?si:Si,Ae=v.stencil?wi:ri);let Le={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(Le),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),b=new kt(h.textureWidth,h.textureHeight,{format:ln,type:yn,depthTexture:new ni(h.textureWidth,h.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let _e={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,_e),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new kt(f.framebufferWidth,f.framebufferHeight,{format:ln,type:yn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ne.setContext(r),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(z){for(let xe=0;xe<z.removed.length;xe++){let _e=z.removed[xe],Ae=M.indexOf(_e);Ae>=0&&(M[Ae]=null,_[Ae].disconnect(_e))}for(let xe=0;xe<z.added.length;xe++){let _e=z.added[xe],Ae=M.indexOf(_e);if(Ae===-1){for(let Le=0;Le<_.length;Le++)if(Le>=M.length){M.push(_e),Ae=Le;break}else if(M[Le]===null){M[Le]=_e,Ae=Le;break}if(Ae===-1)break}let be=_[Ae];be&&be.connect(_e)}}function G(z,xe){xe===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(xe.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(r===null)return;let xe=z.near,_e=z.far;m.texture!==null&&(m.depthNear>0&&(xe=m.depthNear),m.depthFar>0&&(_e=m.depthFar)),I.near=E.near=w.near=xe,I.far=E.far=w.far=_e,(A!==I.near||L!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),A=I.near,L=I.far),I.layers.mask=z.layers.mask|6,w.layers.mask=I.layers.mask&-5,E.layers.mask=I.layers.mask&-3;let Ae=z.parent,be=I.cameras;G(I,Ae);for(let Le=0;Le<be.length;Le++)G(be[Le],Ae);I.projectionMatrix.copy(w.projectionMatrix),I.projectionMatrixInverse.copy(w.projectionMatrixInverse),P===null&&z.isPerspectiveCamera&&(P={camera:z,fov:z.fov,zoom:z.zoom}),q(z,I,Ae)};function q(z,xe,_e){_e===null?z.matrix.copy(xe.matrixWorld):(z.matrix.copy(_e.matrixWorld),z.matrix.invert(),z.matrix.multiply(xe.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(xe.projectionMatrix),z.projectionMatrixInverse.copy(xe.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=$o*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(z){l=z,h!==null&&(h.fixedFoveation=z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(z){return g[z]};let j=null;function he(z,xe){if(u=xe.getViewerPose(c||o),p=xe,u!==null){let _e=u.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let Ae=!1;_e.length!==I.cameras.length&&(I.cameras.length=0,Ae=!0);for(let ze=0;ze<_e.length;ze++){let We=_e[ze],it=null;if(f!==null)it=f.getViewport(We);else{let Me=d.getViewSubImage(h,We);it=Me.viewport,ze===0&&(e.setRenderTargetTextures(b,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(b))}let ee=R[ze];ee===void 0&&(ee=new An,ee.layers.enable(ze),ee.viewport=new Et,R[ze]=ee),ee.matrix.fromArray(We.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(We.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(it.x,it.y,it.width,it.height),ze===0&&(I.matrix.copy(ee.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ae===!0&&I.cameras.push(ee)}let be=r.enabledFeatures;if(be&&be.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let ze=d.getDepthInformation(_e[0]);ze&&ze.isValid&&ze.texture&&m.init(ze,r.renderState)}if(be&&be.includes("camera-access")&&y){e.state.unbindTexture(),d=n.getBinding();for(let ze=0;ze<_e.length;ze++){let We=_e[ze].camera;if(We){let it=g[We];it||(it=new _s,g[We]=it);let ee=d.getCameraImage(We);it.sourceTexture=ee}}}}for(let _e=0;_e<_.length;_e++){let Ae=M[_e],be=_[_e];Ae!==null&&be!==void 0&&be.update(Ae,xe,c||o)}j&&j(z,xe),xe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xe}),p=null}let ne=new Uf;ne.setAnimationLoop(he),this.setAnimationLoop=function(z){j=z},this.dispose=function(){}}},e1=new ut,Xf=new lt;Xf.set(-1,0,0,0,1,0,0,0,1);function t1(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,jc(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function r(m,g,v,T,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),d(m,g)):g.isMeshPhongMaterial?(s(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),h(m,g),g.isMeshPhysicalMaterial&&f(m,g,b)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),y(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,v,T):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===fn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===fn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=e.get(g),T=v.envMap,b=v.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(e1.makeRotationFromEuler(b)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Xf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=T*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===fn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function n1(i,e,t,n){let r={},s={};function o(v,T){let b=T.program;n.uniformBlockBinding(v,b,r[v.id])}function a(v,T){let b=r[v.id];b===void 0&&(p(v),b=l(v),r[v.id]=b,v.addEventListener("dispose",m));let _=T.program;n.updateUBOMapping(v,_);let M=e.render.frame;s[v.id]!==M&&(c(v),s[v.id]=M)}function l(v){let T=i.createBuffer(),b=v.__size,_=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,b,_),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(v){let T=r[v.id],b=v.uniforms,_=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let M=0,x=b.length;M<x;M++){let S=b[M];if(Array.isArray(S))for(let P=0,w=S.length;P<w;P++)u(S[P],M,P,_);else u(S,M,0,_)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,T,b,_){if(h(v,T,b,_)===!0){let M=v.__offset,x=v.value;if(Array.isArray(x)){let S=0;for(let P=0;P<x.length;P++){let w=x[P],E=y(w,!0);d(w,v.__data,S),S+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,v.__data)}}function d(v,T,b){typeof v=="number"||typeof v=="boolean"?T[b]=v:v.isMatrix3?(T[b]=v.elements[0],T[b+1]=v.elements[1],T[b+2]=v.elements[2],T[b+3]=0,T[b+4]=v.elements[3],T[b+5]=v.elements[4],T[b+6]=v.elements[5],T[b+7]=0,T[b+8]=v.elements[6],T[b+9]=v.elements[7],T[b+10]=v.elements[8],T[b+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-b),b):v.toArray(T,b)}function h(v,T,b,_){let M=v.value,x=T+"_"+b;if(Array.isArray(M)){_[x]===void 0&&(_[x]=[]);let S=_[x],P=!1;for(let w=0;w<M.length;w++)f(M[w],S,w)===!0&&(P=!0);return P}return f(M,_,x)}function f(v,T,b){if(T[b]===void 0)return typeof v=="number"||typeof v=="boolean"?T[b]=v:ArrayBuffer.isView(v)?T[b]=v.slice():T[b]=v.clone(),!0;{let _=T[b];if(typeof v=="number"||typeof v=="boolean"){if(_!==v)return T[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(_.equals(v)===!1)return _.copy(v),!0}}return!1}function p(v){let T=v.uniforms,b=0,_=16;for(let x=0,S=T.length;x<S;x++){let P=Array.isArray(T[x])?T[x]:[T[x]];for(let w=0,E=P.length;w<E;w++){let R=P[w],I=Array.isArray(R.value)?R.value:[R.value],A=Array.isArray(T[x])||Array.isArray(R.value),L=b;for(let F=0,H=I.length;F<H;F++){let G=I[F],q=y(G,A),j=b%_,he=j%q.boundary,ne=j+he;b+=he,ne!==0&&_-ne<q.storage&&(b+=_-ne),F===0&&(L=b),b+=q.storage}let O=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new O((b-L)/Float32Array.BYTES_PER_ELEMENT),R.__offset=L}}let M=b%_;return M>0&&(b+=_-M),v.__size=b,v.__cache={},this}function y(v,T){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?st("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):st("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(v){let T=v.target;T.removeEventListener("dispose",m),i.deleteBuffer(r[T.id]),delete r[T.id],delete s[T.id]}function g(){for(let v in r)i.deleteBuffer(r[v]);r={},s={}}return{bind:o,update:a,dispose:g}}var i1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hi=null;function r1(){return hi===null&&(hi=new ti(i1,16,16,Vi,Ft),hi.name="DFG_LUT",hi.minFilter=Ct,hi.magFilter=Ct,hi.wrapS=Xn,hi.wrapT=Xn,hi.generateMipmaps=!1,hi.needsUpdate=!0),hi}var gl=class{constructor(e={}){let{canvas:t=tf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=yn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let y=f,m=new Set([Fa,Ua,La]),g=new Set([yn,ri,Hr,wi,Da,Na]),v=new Uint32Array(4),T=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},_=null,M=null,x=[],S=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,E=!1,R=null,I=null,A=null,L=null;this._outputColorSpace=Ut;let O=0,F=0,H=null,G=-1,q=null,j=new Et,he=new Et,ne=null,z=new He(0),xe=0,_e=t.width,Ae=t.height,be=1,Le=null,Xe=null,ze=new Et(0,0,_e,Ae),We=new Et(0,0,_e,Ae),it=!1,ee=new Oi,Me=new ra,we=!1,Ne=!1,Ie=new ut,Re=new k,qe=new Et,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pe=!1;function te(){return H===null?be:1}let U=n;function le(N,Y){return t.getContext(N,Y)}let ce,me,K,ge,J,de,D,C,V,$,X,se,ae,W,Q,ye,B,ie,Z,Te,ve,Pe,Ze;try{let N={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",tt,!1),t.addEventListener("webglcontextrestored",ot,!1),t.addEventListener("webglcontextcreationerror",Oe,!1),U===null){let Y="webgl2";if(U=le(Y,N),U===null)throw le(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}et()}catch(N){throw t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",ot,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),at("WebGLRenderer: "+N.message),N}function et(){ce=new mx(U),ce.init(),ve=new Jv(U,ce),me=new rx(U,ce,e,ve),K=new jv(U,ce),me.reversedDepthBuffer&&h&&K.buffers.depth.setReversed(!0),I=U.createFramebuffer(),A=U.createFramebuffer(),L=U.createFramebuffer(),ge=new vx(U),J=new Uv,de=new Kv(U,ce,K,J,me,ve,ge),D=new px(w),C=new bm(U),Pe=new nx(U,C),V=new gx(U,C,ge,Pe),$=new bx(U,V,C,Pe,ge),ie=new yx(U,me,de),Q=new sx(J),X=new Lv(w,D,ce,me,Pe,Q),se=new t1(w,J),ae=new Ov,W=new Hv(ce),B=new tx(w,D,K,$,p,l),ye=new Zv(w,$,me),Ze=new n1(U,ge,me,K),Z=new ix(U,ce,ge),Te=new xx(U,ce,ge),ge.programs=X.programs,w.capabilities=me,w.extensions=ce,w.properties=J,w.renderLists=ae,w.shadowMap=ye,w.state=K,w.info=ge}y!==yn&&(P=new Mx(y,t.width,t.height,a,r,s));let Ee=new du(w,U);this.xr=Ee,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let N=ce.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=ce.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(N){N!==void 0&&(be=N,this.setSize(_e,Ae,!1))},this.getSize=function(N){return N.set(_e,Ae)},this.setSize=function(N,Y,ue=!0){if(Ee.isPresenting){st("WebGLRenderer: Can't change size while VR device is presenting.");return}_e=N,Ae=Y,t.width=Math.floor(N*be),t.height=Math.floor(Y*be),ue===!0&&(t.style.width=N+"px",t.style.height=Y+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,N,Y)},this.getDrawingBufferSize=function(N){return N.set(_e*be,Ae*be).floor()},this.setDrawingBufferSize=function(N,Y,ue){_e=N,Ae=Y,be=ue,t.width=Math.floor(N*ue),t.height=Math.floor(Y*ue),this.setViewport(0,0,N,Y)},this.setEffects=function(N){if(y===yn){at("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let Y=0;Y<N.length;Y++)if(N[Y].isOutputPass===!0){st("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(j)},this.getViewport=function(N){return N.copy(ze)},this.setViewport=function(N,Y,ue,re){N.isVector4?ze.set(N.x,N.y,N.z,N.w):ze.set(N,Y,ue,re),K.viewport(j.copy(ze).multiplyScalar(te()).round())},this.getScissor=function(N){return N.copy(We)},this.setScissor=function(N,Y,ue,re){N.isVector4?We.set(N.x,N.y,N.z,N.w):We.set(N,Y,ue,re),K.scissor(he.copy(We).multiplyScalar(te()).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(N){K.setScissorTest(it=N)},this.setOpaqueSort=function(N){Le=N},this.setTransparentSort=function(N){Xe=N},this.getClearColor=function(N){return N.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(N=!0,Y=!0,ue=!0){let re=0;if(N){let oe=!1;if(H!==null){let Fe=H.texture.format;oe=m.has(Fe)}if(oe){let Fe=H.texture.type,Ye=g.has(Fe),Ue=B.getClearColor(),Ve=B.getClearAlpha(),Je=Ue.r,ct=Ue.g,xt=Ue.b;Ye?(v[0]=Je,v[1]=ct,v[2]=xt,v[3]=Ve,U.clearBufferuiv(U.COLOR,0,v)):(T[0]=Je,T[1]=ct,T[2]=xt,T[3]=Ve,U.clearBufferiv(U.COLOR,0,T))}else re|=U.COLOR_BUFFER_BIT}Y&&(re|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ue&&(re|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),re!==0&&U.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),R=N},this.dispose=function(){t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",ot,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),B.dispose(),ae.dispose(),W.dispose(),de.dispose(),J.dispose(),D.dispose(),$.dispose(),V.dispose(),Pe.dispose(),Ze.dispose(),X.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",ku),Ee.removeEventListener("sessionend",Vu),Xi.stop()};function tt(N){N.preventDefault(),qc("WebGLRenderer: Context Lost."),E=!0}function ot(){qc("WebGLRenderer: Context Restored."),E=!1;let N=ge.autoReset,Y=ye.enabled,ue=ye.autoUpdate,re=ye.needsUpdate,oe=ye.type;et(),ge.autoReset=N,ye.enabled=Y,ye.autoUpdate=ue,ye.needsUpdate=re,ye.type=oe}function Oe(N){at("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function Mt(N){let Y=N.target;Y.removeEventListener("dispose",Mt),Wt(Y)}function Wt(N){Ei(N),J.remove(N)}function Ei(N){let Y=J.get(N).programs;Y!==void 0&&(Y.forEach(function(ue){X.releaseProgram(ue)}),N.isShaderMaterial&&X.releaseShaderCache(N))}this.renderBufferDirect=function(N,Y,ue,re,oe,Fe){Y===null&&(Y=fe);let Ye=oe.isMesh&&oe.matrixWorld.determinantAffine()<0,Ue=Yd(N,Y,ue,re,oe);K.setMaterial(re,Ye);let Ve=ue.index,Je=1;if(re.wireframe===!0){if(Ve=V.getWireframeAttribute(ue),Ve===void 0)return;Je=2}let ct=ue.drawRange,xt=ue.attributes.position,je=ct.start*Je,vt=(ct.start+ct.count)*Je;Fe!==null&&(je=Math.max(je,Fe.start*Je),vt=Math.min(vt,(Fe.start+Fe.count)*Je)),Ve!==null?(je=Math.max(je,0),vt=Math.min(vt,Ve.count)):xt!=null&&(je=Math.max(je,0),vt=Math.min(vt,xt.count));let Kt=vt-je;if(Kt<0||Kt===1/0)return;Pe.setup(oe,re,Ue,ue,Ve);let Dt,Rt=Z;if(Ve!==null&&(Dt=C.get(Ve),Rt=Te,Rt.setIndex(Dt)),oe.isMesh)re.wireframe===!0?(K.setLineWidth(re.wireframeLinewidth*te()),Rt.setMode(U.LINES)):Rt.setMode(U.TRIANGLES);else if(oe.isLine){let pn=re.linewidth;pn===void 0&&(pn=1),K.setLineWidth(pn*te()),oe.isLineSegments?Rt.setMode(U.LINES):oe.isLineLoop?Rt.setMode(U.LINE_LOOP):Rt.setMode(U.LINE_STRIP)}else oe.isPoints?Rt.setMode(U.POINTS):oe.isSprite&&Rt.setMode(U.TRIANGLES);if(oe.isBatchedMesh)if(ce.get("WEBGL_multi_draw"))Rt.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else{let pn=oe._multiDrawStarts,Ke=oe._multiDrawCounts,wn=oe._multiDrawCount,St=Ve?C.get(Ve).bytesPerElement:1,qi=J.get(re).currentProgram.getUniforms();for(let mn=0;mn<wn;mn++)qi.setValue(U,"_gl_DrawID",mn),Rt.render(pn[mn]/St,Ke[mn])}else if(oe.isInstancedMesh)Rt.renderInstances(je,Kt,oe.count);else if(ue.isInstancedBufferGeometry){let pn=ue._maxInstanceCount!==void 0?ue._maxInstanceCount:1/0,Ke=Math.min(ue.instanceCount,pn);Rt.renderInstances(je,Kt,Ke)}else Rt.render(je,Kt)};function Gu(N,Y,ue,re){R!==null&&N.isNodeMaterial&&R.setObject(re,N),we===!0&&Q.setState(N,ue,!1),N.transparent===!0&&N.side===Yt&&N.forceSinglePass===!1?(N.side=fn,N.needsUpdate=!0,ns(N,Y,re),N.side=ci,N.needsUpdate=!0,ns(N,Y,re),N.side=Yt):ns(N,Y,re)}this.compile=function(N,Y,ue=null){ue===null&&(ue=N),R!==null&&R.renderStart(N,Y,ue),M=W.get(ue),M.init(Y),S.push(M),ue.traverseVisible(function(oe){oe.isLight&&oe.layers.test(Y.layers)&&(M.pushLight(oe),oe.castShadow&&M.pushShadow(oe))}),N!==ue&&N.traverseVisible(function(oe){oe.isLight&&oe.layers.test(Y.layers)&&(M.pushLight(oe),oe.castShadow&&M.pushShadow(oe))}),M.setupLights(),R!==null&&R.updateLights(M.state.lightsArray),Ne=this.localClippingEnabled,we=Q.init(this.clippingPlanes,Ne),we===!0&&Q.setGlobalState(this.clippingPlanes,Y),R!==null&&ye.render(M.state.shadowsArray,ue,Y);let re=new Set;return N.traverse(function(oe){if(!(oe.isMesh||oe.isPoints||oe.isLine||oe.isSprite))return;let Fe=oe.material;if(Fe)if(Array.isArray(Fe))for(let Ye=0;Ye<Fe.length;Ye++){let Ue=Fe[Ye];Gu(Ue,ue,Y,oe),re.add(Ue)}else Gu(Fe,ue,Y,oe),re.add(Fe)}),M=S.pop(),R!==null&&R.renderEnd(),re},this.compileAsync=function(N,Y,ue=null){let re=this.compile(N,Y,ue);return new Promise(oe=>{function Fe(){if(re.forEach(function(Ye){let Ve=J.get(Ye).currentProgram;(Ve===void 0||Ve.isReady())&&re.delete(Ye)}),re.size===0){oe(N);return}setTimeout(Fe,10)}ce.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let Hl=null;function Xd(N){Hl&&Hl(N)}function ku(){Xi.stop()}function Vu(){Xi.start()}let Xi=new Uf;Xi.setAnimationLoop(Xd),typeof self<"u"&&Xi.setContext(self),this.setAnimationLoop=function(N){Hl=N,Ee.setAnimationLoop(N),N===null?Xi.stop():Xi.start()},Ee.addEventListener("sessionstart",ku),Ee.addEventListener("sessionend",Vu),this.render=function(N,Y){if(Y!==void 0&&Y.isCamera!==!0){at("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;R!==null&&R.renderStart(N,Y);let ue=Ee.enabled===!0&&Ee.isPresenting===!0,re=P!==null&&(H===null||ue)&&P.begin(w,H);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera(Y),Y=Ee.getCamera()),N.isScene===!0&&N.onBeforeRender(w,N,Y,H),M=W.get(N,S.length),M.init(Y),M.state.textureUnits=de.getTextureUnits(),S.push(M),Ie.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?Me.setFromArrayCamera(Y):ee.setFromProjectionMatrix(Ie,qn,Y.reversedDepth),Ne=this.localClippingEnabled,we=Q.init(this.clippingPlanes,Ne),_=ae.get(N,x.length),_.init(),x.push(_),this.info.render.frame++,Ee.enabled===!0&&Ee.isPresenting===!0){let Ye=w.xr.getDepthSensingMesh();Ye!==null&&Wl(Ye,Y,-1/0,w.sortObjects)}Wl(N,Y,0,w.sortObjects),_.finish(),R!==null&&R.updateLights(M.state.lightsArray),w.sortObjects===!0&&_.sort(Le,Xe),pe=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,pe&&B.addToRenderList(_,N),this.info.autoReset===!0&&this.info.reset(),we===!0&&Q.beginShadows();let oe=M.state.shadowsArray;if(ye.render(oe,N,Y),we===!0&&Q.endShadows(),(re&&P.hasRenderPass())===!1){let Ye=_.opaque,Ue=_.transmissive;if(M.setupLights(),Y.isArrayCamera){let Ve=Y.cameras;if(Ue.length>0)for(let Je=0,ct=Ve.length;Je<ct;Je++){let xt=Ve[Je];Wu(Ye,Ue,N,xt)}pe&&B.render(N);for(let Je=0,ct=Ve.length;Je<ct;Je++){let xt=Ve[Je];Hu(_,N,xt,xt.viewport)}}else Ue.length>0&&Wu(Ye,Ue,N,Y),pe&&B.render(N),Hu(_,N,Y)}H!==null&&F===0&&(de.updateMultisampleRenderTarget(H),de.updateRenderTargetMipmap(H)),re&&P.end(w),N.isScene===!0&&N.onAfterRender(w,N,Y),Pe.resetDefaultState(),G=-1,q=null,S.pop(),S.length>0?(M=S[S.length-1],de.setTextureUnits(M.state.textureUnits),we===!0&&Q.setGlobalState(w.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?_=x[x.length-1]:_=null,R!==null&&R.renderEnd()};function Wl(N,Y,ue,re){if(N.visible===!1)return;if(N.layers.test(Y.layers)){if(N.isGroup)ue=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(Y);else if(N.isLight)M.pushLight(N),N.castShadow&&M.pushShadow(N);else if(N.isSprite){let Ye=Y.isArrayCamera?Me:ee;if(!N.frustumCulled||N.intersectsFrustum(Ye)){re&&qe.setFromMatrixPosition(N.matrixWorld).applyMatrix4(Ie);let Ue=$.update(N),Ve=N.material;Ve.visible&&_.push(N,Ue,Ve,ue,qe.z,null,Y)}}else if(N.isMesh||N.isLine||N.isPoints){let Ye=Y.isArrayCamera?Me:ee;if(!N.frustumCulled||N.intersectsFrustum(Ye)){let Ue=$.update(N),Ve=N.material;if(re&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),qe.copy(N.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),qe.copy(Ue.boundingSphere.center)),qe.applyMatrix4(N.matrixWorld).applyMatrix4(Ie)),Array.isArray(Ve)){let Je=Ue.groups;for(let ct=0,xt=Je.length;ct<xt;ct++){let je=Je[ct],vt=Ve[je.materialIndex];vt&&vt.visible&&_.push(N,Ue,vt,ue,qe.z,je,Y)}}else Ve.visible&&_.push(N,Ue,Ve,ue,qe.z,null,Y)}}}let Fe=N.children;for(let Ye=0,Ue=Fe.length;Ye<Ue;Ye++)Wl(Fe[Ye],Y,ue,re)}function Hu(N,Y,ue,re){let{opaque:oe,transmissive:Fe,transparent:Ye}=N;M.setupLightsView(ue),we===!0&&Q.setGlobalState(w.clippingPlanes,ue),re&&K.viewport(j.copy(re)),oe.length>0&&xo(oe,Y,ue),Fe.length>0&&xo(Fe,Y,ue),Ye.length>0&&xo(Ye,Y,ue),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function Wu(N,Y,ue,re){if((ue.isScene===!0?ue.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[re.id]===void 0){let je=ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[re.id]=new kt(1,1,{generateMipmaps:!0,type:je?Ft:yn,minFilter:ii,samples:Math.max(4,me.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}let Fe=M.state.transmissionRenderTarget[re.id],Ye=re.viewport||j;Fe.setSize(Ye.z*w.transmissionResolutionScale,Ye.w*w.transmissionResolutionScale);let Ue=w.getRenderTarget(),Ve=w.getActiveCubeFace(),Je=w.getActiveMipmapLevel();w.setRenderTarget(Fe),w.getClearColor(z),xe=w.getClearAlpha(),xe<1&&w.setClearColor(16777215,.5),w.clear(),pe&&B.render(ue);let ct=w.toneMapping;w.toneMapping=ui;let xt=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),M.setupLightsView(re),we===!0&&Q.setGlobalState(w.clippingPlanes,re),xo(N,ue,re),de.updateMultisampleRenderTarget(Fe),de.updateRenderTargetMipmap(Fe),ce.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let vt=0,Kt=Y.length;vt<Kt;vt++){let Dt=Y[vt],{object:Rt,geometry:pn,material:Ke,group:wn}=Dt;if(Ke.side===Yt&&Rt.layers.test(re.layers)){let St=Ke.side;Ke.side=fn,Ke.needsUpdate=!0,Xu(Rt,ue,re,pn,Ke,wn),Ke.side=St,Ke.needsUpdate=!0,je=!0}}je===!0&&(de.updateMultisampleRenderTarget(Fe),de.updateRenderTargetMipmap(Fe))}w.setRenderTarget(Ue,Ve,Je),w.setClearColor(z,xe),xt!==void 0&&(re.viewport=xt),w.toneMapping=ct}function xo(N,Y,ue){let re=Y.isScene===!0?Y.overrideMaterial:null;for(let oe=0,Fe=N.length;oe<Fe;oe++){let Ye=N[oe],{object:Ue,geometry:Ve,group:Je}=Ye,ct=Ye.material;ct.allowOverride===!0&&re!==null&&(ct=re),Ue.layers.test(ue.layers)&&Xu(Ue,Y,ue,Ve,ct,Je)}}function Xu(N,Y,ue,re,oe,Fe){R!==null&&oe.isNodeMaterial&&R.setObject(N,oe),N.onBeforeRender(w,Y,ue,re,oe,Fe),N.modelViewMatrix.multiplyMatrices(ue.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),oe.onBeforeRender(w,Y,ue,re,N,Fe),oe.transparent===!0&&oe.side===Yt&&oe.forceSinglePass===!1?(oe.side=fn,oe.needsUpdate=!0,w.renderBufferDirect(ue,Y,re,oe,N,Fe),oe.side=ci,oe.needsUpdate=!0,w.renderBufferDirect(ue,Y,re,oe,N,Fe),oe.side=Yt):w.renderBufferDirect(ue,Y,re,oe,N,Fe),N.onAfterRender(w,Y,ue,re,oe,Fe)}function qu(N){let Y=0;for(let ue of N)ue.texture!==null&&Y++;return Y}function ns(N,Y,ue){Y.isScene!==!0&&(Y=fe);let re=J.get(N),oe=M.state.lights,Fe=M.state.shadowsArray,Ye=oe.state.version,Ue=X.getParameters(N,oe.state,Fe,Y,ue,M.state.lightProbeGridArray),Ve=X.getProgramCacheKey(Ue),Je=re.programs;re.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?Y.environment:null,re.fog=Y.fog;let ct=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;re.envMap=D.get(N.envMap||re.environment,ct),re.envMapRotation=re.environment!==null&&N.envMap===null?Y.environmentRotation:N.envMapRotation,Je===void 0&&(N.addEventListener("dispose",Mt),Je=new Map,re.programs=Je,re.programVariants=new Map);let xt=Je.get(Ve);if(xt!==void 0){if(re.currentProgram===xt&&re.lightsStateVersion===Ye)return Zu(N,Ue),xt}else Ue.uniforms=X.getUniforms(N),R!==null&&N.isNodeMaterial&&R.build(N,ue,Ue),N.onBeforeCompile(Ue,w),xt=X.acquireProgram(Ue,Ve),Je.set(Ve,xt),re.uniforms=Ue.uniforms;let je=re.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(je.clippingPlanes=Q.uniform),Zu(N,Ue),re.needsLights=jd(N),re.lightsStateVersion=Ye,re.needsLights&&(je.ambientLightColor.value=oe.state.ambient,je.lightProbe.value=oe.state.probe,je.sunLights.value=oe.state.sun,je.sunLightShadows.value=oe.state.sunShadow,je.directionalLights.value=oe.state.directional,je.directionalLightShadows.value=oe.state.directionalShadow,je.spotLights.value=oe.state.spot,je.spotLightShadows.value=oe.state.spotShadow,je.rectAreaLights.value=oe.state.rectArea,je.ltc_1.value=oe.state.rectAreaLTC1,je.ltc_2.value=oe.state.rectAreaLTC2,je.pointLights.value=oe.state.point,je.pointLightShadows.value=oe.state.pointShadow,je.hemisphereLights.value=oe.state.hemi,je.sunShadowMatrix.value=oe.state.sunShadowMatrix,je.sunShadowCascade.value=oe.state.sunShadowCascade,je.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,je.spotLightMatrix.value=oe.state.spotLightMatrix,je.spotLightMap.value=oe.state.spotLightMap,je.pointShadowMatrix.value=oe.state.pointShadowMatrix),re.numLightProbeGrids=qu(M.state.lightProbeGridArray),re.currentProgram=xt,re.uniformsList=null,xt}function qd(N,Y,ue,re,oe){let Fe=J.get(N),Ye=Fe.currentProgram.id+","+re+","+oe,Ue=Fe.programVariants.get(Ye);return Ue===void 0?(Ue=ns(N,Y,ue),Fe.programVariants.set(Ye,Ue)):(Fe.currentProgram=Ue,Fe.uniformsList=null,Fe.outputColorSpace=re,Fe.toneMapping=oe),Ue}function Yu(N){if(N.uniformsList===null){let Y=N.currentProgram.getUniforms();N.uniformsList=Xr.seqWithValue(Y.seq,N.uniforms)}return N.uniformsList}function Zu(N,Y){let ue=J.get(N);ue.outputColorSpace=Y.outputColorSpace,ue.batching=Y.batching,ue.batchingColor=Y.batchingColor,ue.instancing=Y.instancing,ue.instancingColor=Y.instancingColor,ue.instancingMorph=Y.instancingMorph,ue.skinning=Y.skinning,ue.morphTargets=Y.morphTargets,ue.morphNormals=Y.morphNormals,ue.morphColors=Y.morphColors,ue.morphTargetsCount=Y.morphTargetsCount,ue.numClippingPlanes=Y.numClippingPlanes,ue.numIntersection=Y.numClipIntersection,ue.vertexAlphas=Y.vertexAlphas,ue.vertexTangents=Y.vertexTangents,ue.toneMapping=Y.toneMapping}function Yd(N,Y,ue,re,oe){Y.isScene!==!0&&(Y=fe),de.resetTextureUnits();let Fe=Y.fog,Ye=re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial?Y.environment:null,Ue=H===null?w.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:pt.workingColorSpace,Ve=re.isMeshStandardMaterial||re.isMeshLambertMaterial&&!re.envMap||re.isMeshPhongMaterial&&!re.envMap,Je=D.get(re.envMap||Ye,Ve),ct=re.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,xt=!!ue.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),je=!!ue.morphAttributes.position,vt=!!ue.morphAttributes.normal,Kt=!!ue.morphAttributes.color,Dt=ui;re.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Dt=w.toneMapping);let Rt=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,pn=Rt!==void 0?Rt.length:0,Ke=J.get(re),wn=M.state.lights;if(we===!0&&(Ne===!0||N!==q)){let Bt=N===q&&re.id===G;Q.setState(re,N,Bt)}let St=!1,qi=!1;re.version===Ke.__version?Ke.needsLights&&Ke.lightsStateVersion!==wn.state.version||oe.isBatchedMesh&&Ke.batching===!1||!oe.isBatchedMesh&&Ke.batching===!0||oe.isBatchedMesh&&Ke.batchingColor===!0&&oe._colorsTexture===null||oe.isBatchedMesh&&Ke.batchingColor===!1&&oe._colorsTexture!==null||oe.isInstancedMesh&&Ke.instancing===!1||!oe.isInstancedMesh&&Ke.instancing===!0||oe.isSkinnedMesh&&Ke.skinning===!1||!oe.isSkinnedMesh&&Ke.skinning===!0||oe.isInstancedMesh&&Ke.instancingColor===!0&&oe.instanceColor===null||oe.isInstancedMesh&&Ke.instancingColor===!1&&oe.instanceColor!==null||oe.isInstancedMesh&&Ke.instancingMorph===!0&&oe.morphTexture===null||oe.isInstancedMesh&&Ke.instancingMorph===!1&&oe.morphTexture!==null||Ke.envMap!==Je||re.fog===!0&&Ke.fog!==Fe||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==Q.numPlanes||Ke.numIntersection!==Q.numIntersection)||Ke.vertexAlphas!==ct||Ke.vertexTangents!==xt||Ke.morphTargets!==je||Ke.morphNormals!==vt||Ke.morphColors!==Kt||Ke.morphTargetsCount!==pn||Ke.numLightProbeGrids!==qu(M.state.lightProbeGridArray)?St=!0:(Ke.outputColorSpace!==Ue||Ke.toneMapping!==Dt)&&(qi=!0):(St=!0,Ke.__version=re.version);let mn=Ke.currentProgram;(St===!0||qi===!0)&&(mn=qi===!0?qd(re,Y,oe,Ue,Dt):ns(re,Y,oe),R&&re.isNodeMaterial&&R.onUpdateProgram(re,mn,Ke));let vo=!1,Ri=!1,Yi=!1,yt=mn.getUniforms(),un=Ke.uniforms;if(K.useProgram(mn.program)&&(vo=!0,Ri=!0,Yi=!0),re.id!==G&&(G=re.id,Ri=!0),vo||q!==N){K.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),yt.setValue(U,"projectionMatrix",N.projectionMatrix),yt.setValue(U,"viewMatrix",N.matrixWorldInverse);let sn=yt.map.cameraPosition;sn!==void 0&&sn.setValue(U,Re.setFromMatrixPosition(N.matrixWorld)),me.logarithmicDepthBuffer&&yt.setValue(U,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&yt.setValue(U,"isOrthographic",N.isOrthographicCamera===!0),q!==N&&(q=N,Ri=!0,Yi=!0)}if(Ke.needsLights&&(wn.state.sunShadowMap.length>0&&yt.setValue(U,"sunShadowMap",wn.state.sunShadowMap,de),wn.state.directionalShadowMap.length>0&&yt.setValue(U,"directionalShadowMap",wn.state.directionalShadowMap,de),wn.state.spotShadowMap.length>0&&yt.setValue(U,"spotShadowMap",wn.state.spotShadowMap,de),wn.state.pointShadowMap.length>0&&yt.setValue(U,"pointShadowMap",wn.state.pointShadowMap,de)),oe.isSkinnedMesh){yt.setOptional(U,oe,"bindMatrix"),yt.setOptional(U,oe,"bindMatrixInverse");let Bt=oe.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),yt.setValue(U,"boneTexture",Bt.boneTexture,de))}oe.isBatchedMesh&&(yt.setOptional(U,oe,"batchingTexture"),yt.setValue(U,"batchingTexture",oe._matricesTexture,de),yt.setOptional(U,oe,"batchingIdTexture"),yt.setValue(U,"batchingIdTexture",oe._indirectTexture,de),yt.setOptional(U,oe,"batchingColorTexture"),oe._colorsTexture!==null&&yt.setValue(U,"batchingColorTexture",oe._colorsTexture,de));let Jn=ue.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&ie.update(oe,ue,mn),(Ri||Ke.receiveShadow!==oe.receiveShadow)&&(Ke.receiveShadow=oe.receiveShadow,yt.setValue(U,"receiveShadow",oe.receiveShadow)),(re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial)&&re.envMap===null&&Y.environment!==null&&(un.envMapIntensity.value=Y.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=r1()),Ri){if(yt.setValue(U,"toneMappingExposure",w.toneMappingExposure),Ke.needsLights&&Zd(un,Yi),Fe&&re.fog===!0&&se.refreshFogUniforms(un,Fe),se.refreshMaterialUniforms(un,re,be,Ae,M.state.transmissionRenderTarget[N.id]),Ke.needsLights&&Ke.numLightProbeGrids>0){let Bt=b,sn=0;for(let mi of M.state.lightProbeGridArray)mi.texture!==null&&(Bt.textures[sn]=mi.texture,Bt.min[sn]=mi.boundingBox.min,Bt.max[sn]=mi.boundingBox.max,Bt.resolution[sn]=mi.resolution,sn++);for(let mi in Bt)Bt[mi].length=sn;un.probesSH.value=Bt.textures,un.probesMin.value=Bt.min,un.probesMax.value=Bt.max,un.probesResolution.value=Bt.resolution}Xr.upload(U,Yu(Ke),un,de)}if(re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(Xr.upload(U,Yu(Ke),un,de),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&yt.setValue(U,"center",oe.center),yt.setValue(U,"modelViewMatrix",oe.modelViewMatrix),yt.setValue(U,"normalMatrix",oe.normalMatrix),yt.setValue(U,"modelMatrix",oe.matrixWorld),re.uniformsGroups!==void 0){let Bt=re.uniformsGroups;for(let sn=0,mi=Bt.length;sn<mi;sn++){let Ku=Bt[sn];Ze.update(Ku,mn),Ze.bind(Ku,mn)}}return mn}function Zd(N,Y){N.ambientLightColor.needsUpdate=Y,N.lightProbe.needsUpdate=Y,N.sunLights.needsUpdate=Y,N.sunLightShadows.needsUpdate=Y,N.directionalLights.needsUpdate=Y,N.directionalLightShadows.needsUpdate=Y,N.pointLights.needsUpdate=Y,N.pointLightShadows.needsUpdate=Y,N.spotLights.needsUpdate=Y,N.spotLightShadows.needsUpdate=Y,N.rectAreaLights.needsUpdate=Y,N.hemisphereLights.needsUpdate=Y}function jd(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(N,Y,ue){let re=J.get(N);re.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),J.get(N.texture).__webglTexture=Y,J.get(N.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:ue,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,Y){let ue=J.get(N);ue.__webglFramebuffer=Y,ue.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(N,Y=0,ue=0){H=N,O=Y,F=ue;let re=null,oe=!1,Fe=!1;if(N){let Ue=J.get(N);if(Ue.__useDefaultFramebuffer!==void 0){K.bindFramebuffer(U.FRAMEBUFFER,Ue.__webglFramebuffer),j.copy(N.viewport),he.copy(N.scissor),ne=N.scissorTest,K.viewport(j),K.scissor(he),K.setScissorTest(ne),G=-1;return}else if(Ue.__webglFramebuffer===void 0)de.setupRenderTarget(N);else if(Ue.__hasExternalTextures)de.rebindTextures(N,J.get(N.texture).__webglTexture,J.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let ct=N.depthTexture;if(Ue.__boundDepthTexture!==ct){if(ct!==null&&J.has(ct)&&(N.width!==ct.image.width||N.height!==ct.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");de.setupDepthRenderbuffer(N)}}let Ve=N.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Fe=!0);let Je=J.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(Je[Y])?re=Je[Y][ue]:re=Je[Y],oe=!0):N.samples>0&&de.useMultisampledRTT(N)===!1?re=J.get(N).__webglMultisampledFramebuffer:Array.isArray(Je)?re=Je[ue]:re=Je,j.copy(N.viewport),he.copy(N.scissor),ne=N.scissorTest}else j.copy(ze).multiplyScalar(be).floor(),he.copy(We).multiplyScalar(be).floor(),ne=it;if(ue!==0&&(re=I),K.bindFramebuffer(U.FRAMEBUFFER,re)&&K.drawBuffers(N,re),K.viewport(j),K.scissor(he),K.setScissorTest(ne),oe){let Ue=J.get(N.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ue.__webglTexture,ue)}else if(Fe){let Ue=Y;for(let Ve=0;Ve<N.textures.length;Ve++){let Je=J.get(N.textures[Ve]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ve,Je.__webglTexture,ue,Ue)}}else if(N!==null&&ue!==0){let Ue=J.get(N.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ue.__webglTexture,ue)}G=-1};function ju(N){let Y=J.get(N);return(Y.__readFormat!==N.format||Y.__readType!==N.type)&&(Y.__readFormat=N.format,Y.__readType=N.type,Y.__formatReadable=me.textureFormatReadable(N.format),Y.__typeReadable=me.textureTypeReadable(N.type)),Y}this.readRenderTargetPixels=function(N,Y,ue,re,oe,Fe,Ye,Ue=0){if(!(N&&N.isWebGLRenderTarget)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=J.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ye!==void 0&&(Ve=Ve[Ye],Array.isArray(Ve)&&(Ve=Ve[0])),Ve){K.bindFramebuffer(U.FRAMEBUFFER,Ve);try{let Je=N.textures[Ue],ct=Je.format,xt=Je.type;N.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ue);let je=ju(Je);if(je.__formatReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(je.__typeReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=N.width-re&&ue>=0&&ue<=N.height-oe&&U.readPixels(Y,ue,re,oe,ve.convert(ct),ve.convert(xt),Fe)}finally{let Je=H!==null?J.get(H).__webglFramebuffer:null;K.bindFramebuffer(U.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(N,Y,ue,re,oe,Fe,Ye,Ue=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=J.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ye!==void 0&&(Ve=Ve[Ye],Array.isArray(Ve)&&(Ve=Ve[0])),Ve)if(Y>=0&&Y<=N.width-re&&ue>=0&&ue<=N.height-oe){K.bindFramebuffer(U.FRAMEBUFFER,Ve);let Je=N.textures[Ue],ct=Je.format,xt=Je.type;N.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ue);let je=ju(Je);if(je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let vt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,vt),U.bufferData(U.PIXEL_PACK_BUFFER,Fe.byteLength,U.STREAM_READ),U.readPixels(Y,ue,re,oe,ve.convert(ct),ve.convert(xt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let Kt=H!==null?J.get(H).__webglFramebuffer:null;K.bindFramebuffer(U.FRAMEBUFFER,Kt);let Dt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await rf(U,Dt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,vt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Fe),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(vt),U.deleteSync(Dt),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,Y=null,ue=0){let re=Math.pow(2,-ue),oe=Math.floor(N.image.width*re),Fe=Math.floor(N.image.height*re),Ye=Y!==null?Y.x:0,Ue=Y!==null?Y.y:0;de.setTexture2D(N,0),U.copyTexSubImage2D(U.TEXTURE_2D,ue,0,0,Ye,Ue,oe,Fe),K.unbindTexture()},this.copyTextureToTexture=function(N,Y,ue=null,re=null,oe=0,Fe=0){let Ye,Ue,Ve,Je,ct,xt,je,vt,Kt,Dt=N.isCompressedTexture?N.mipmaps[Fe]:N.image;if(ue!==null)Ye=ue.max.x-ue.min.x,Ue=ue.max.y-ue.min.y,Ve=ue.isBox3?ue.max.z-ue.min.z:1,Je=ue.min.x,ct=ue.min.y,xt=ue.isBox3?ue.min.z:0;else{let yt=Math.pow(2,-oe);Ye=Math.floor(Dt.width*yt),Ue=Math.floor(Dt.height*yt),N.isDataArrayTexture?Ve=Dt.depth:N.isData3DTexture?Ve=Math.floor(Dt.depth*yt):Ve=1,Je=0,ct=0,xt=0}re!==null?(je=re.x,vt=re.y,Kt=re.z):(je=0,vt=0,Kt=0);let Rt=ve.convert(Y.format),pn=ve.convert(Y.type),Ke;Y.isData3DTexture?(de.setTexture3D(Y,0),Ke=U.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(de.setTexture2DArray(Y,0),Ke=U.TEXTURE_2D_ARRAY):(de.setTexture2D(Y,0),Ke=U.TEXTURE_2D),K.activeTexture(U.TEXTURE0),K.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,Y.flipY),K.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),K.pixelStorei(U.UNPACK_ALIGNMENT,Y.unpackAlignment);let wn=K.getParameter(U.UNPACK_ROW_LENGTH),St=K.getParameter(U.UNPACK_IMAGE_HEIGHT),qi=K.getParameter(U.UNPACK_SKIP_PIXELS),mn=K.getParameter(U.UNPACK_SKIP_ROWS),vo=K.getParameter(U.UNPACK_SKIP_IMAGES);K.pixelStorei(U.UNPACK_ROW_LENGTH,Dt.width),K.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Dt.height),K.pixelStorei(U.UNPACK_SKIP_PIXELS,Je),K.pixelStorei(U.UNPACK_SKIP_ROWS,ct),K.pixelStorei(U.UNPACK_SKIP_IMAGES,xt);let Ri=N.isDataArrayTexture||N.isData3DTexture,Yi=Y.isDataArrayTexture||Y.isData3DTexture;if(N.isDepthTexture){let yt=J.get(N),un=J.get(Y),Jn=J.get(yt.__renderTarget),Bt=J.get(un.__renderTarget);K.bindFramebuffer(U.READ_FRAMEBUFFER,Jn.__webglFramebuffer),K.bindFramebuffer(U.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let sn=0;sn<Ve;sn++)Ri&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,J.get(N).__webglTexture,oe,xt+sn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,J.get(Y).__webglTexture,Fe,Kt+sn)),U.blitFramebuffer(Je,ct,Je+Ye,ct+Ue,je,vt,je+Ye,vt+Ue,U.DEPTH_BUFFER_BIT,U.NEAREST);K.bindFramebuffer(U.READ_FRAMEBUFFER,null),K.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(oe!==0||N.isRenderTargetTexture||J.has(N)){let yt=J.get(N),un=J.get(Y);K.bindFramebuffer(U.READ_FRAMEBUFFER,A),K.bindFramebuffer(U.DRAW_FRAMEBUFFER,L);for(let Jn=0;Jn<Ve;Jn++)Ri?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,yt.__webglTexture,oe,xt+Jn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,yt.__webglTexture,oe),Yi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,un.__webglTexture,Fe,Kt+Jn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,un.__webglTexture,Fe),oe!==0?U.blitFramebuffer(Je,ct,Je+Ye,ct+Ue,je,vt,je+Ye,vt+Ue,U.COLOR_BUFFER_BIT,U.NEAREST):Yi?U.copyTexSubImage3D(Ke,Fe,je,vt,Kt+Jn,Je,ct,Ye,Ue):U.copyTexSubImage2D(Ke,Fe,je,vt,Je,ct,Ye,Ue);K.bindFramebuffer(U.READ_FRAMEBUFFER,null),K.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Yi?N.isDataTexture||N.isData3DTexture?U.texSubImage3D(Ke,Fe,je,vt,Kt,Ye,Ue,Ve,Rt,pn,Dt.data):Y.isCompressedArrayTexture?U.compressedTexSubImage3D(Ke,Fe,je,vt,Kt,Ye,Ue,Ve,Rt,Dt.data):U.texSubImage3D(Ke,Fe,je,vt,Kt,Ye,Ue,Ve,Rt,pn,Dt):N.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Fe,je,vt,Ye,Ue,Rt,pn,Dt.data):N.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Fe,je,vt,Dt.width,Dt.height,Rt,Dt.data):U.texSubImage2D(U.TEXTURE_2D,Fe,je,vt,Ye,Ue,Rt,pn,Dt);K.pixelStorei(U.UNPACK_ROW_LENGTH,wn),K.pixelStorei(U.UNPACK_IMAGE_HEIGHT,St),K.pixelStorei(U.UNPACK_SKIP_PIXELS,qi),K.pixelStorei(U.UNPACK_SKIP_ROWS,mn),K.pixelStorei(U.UNPACK_SKIP_IMAGES,vo),Fe===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&U.generateMipmap(Ke),K.unbindTexture()},this.initRenderTarget=function(N){J.get(N).__webglFramebuffer===void 0&&de.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?de.setTextureCube(N,0):N.isData3DTexture?de.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?de.setTexture2DArray(N,0):de.setTexture2D(N,0),K.unbindTexture()},this.resetState=function(){O=0,F=0,H=null,K.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}};var Yr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Rn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},s1=new nr(-1,1,1,-1,0,1),pu=class extends ht{constructor(){super(),this.setAttribute("position",new De([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new De([0,2,0,0,2,0],2))}},o1=new pu,di=class{constructor(e){this._mesh=new rt(o1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,s1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Zr=class extends Rn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Pt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=cn.clone(e.uniforms),this.material=new Pt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new di(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var io=class extends Rn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}},yl=class extends Rn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var bl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Ce);this._width=n.width,this._height=n.height,t=new kt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ft}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Zr(Yr),this.copyPass.material.blending=an,this.timer=new Fs}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let r=0,s=this.passes.length;r<s;r++){let o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}io!==void 0&&(o instanceof io?n=!0:o instanceof yl&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ce);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var _l=class extends Rn{constructor(e,t,n=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new He}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}};var ro={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Ce},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new ut},cameraProjectionMatrixInverse:{value:new ut},cameraWorldMatrix:{value:new ut},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new k(-1,-1,-1)},sceneBoxMax:{value:new k(1,1,1)}},vertexShader:`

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
		}`},so={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},Ml={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function qf(i=5){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=a1(e),n=t.length,r=new Uint8Array(n*4);for(let o=0;o<n;++o){let a=t[o],l=2*Math.PI*a/n,c=new k(Math.cos(l),Math.sin(l),0).normalize();r[o*4]=(c.x*.5+.5)*255,r[o*4+1]=(c.y*.5+.5)*255,r[o*4+2]=127,r[o*4+3]=255}let s=new ti(r,e,e);return s.wrapS=Gt,s.wrapT=Gt,s.needsUpdate=!0,s}function a1(i){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0),r=Math.floor(e/2),s=e-1;for(let o=1;o<=t;){if(r===-1&&s===e?(s=e-2,r=0):(s===e&&(s=0),r<0&&(r=e-1)),n[r*e+s]!==0){s-=2,r++;continue}else n[r*e+s]=o++;s++,r--}return n}var oo={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:mu(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Ce},cameraProjectionMatrixInverse:{value:new ut},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function mu(i,e,t){let n=l1(i,e,t),r="vec3[SAMPLES](";for(let s=0;s<i;s++){let o=n[s];r+=`vec3(${o.x}, ${o.y}, ${o.z})${s<i-1?",":")"}`}return r}function l1(i,e,t){let n=[];for(let r=0;r<i;r++){let s=2*Math.PI*e*r/i,o=Math.pow(r/(i-1),t);n.push(new k(Math.cos(s),Math.sin(s),o))}return n}var Sl=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,r,s,o=.5*(Math.sqrt(3)-1),a=(e+t)*o,l=Math.floor(e+a),c=Math.floor(t+a),u=(3-Math.sqrt(3))/6,d=(l+c)*u,h=l-d,f=c-d,p=e-h,y=t-f,m,g;p>y?(m=1,g=0):(m=0,g=1);let v=p-m+u,T=y-g+u,b=p-1+2*u,_=y-1+2*u,M=l&255,x=c&255,S=this.perm[M+this.perm[x]]%12,P=this.perm[M+m+this.perm[x+g]]%12,w=this.perm[M+1+this.perm[x+1]]%12,E=.5-p*p-y*y;E<0?n=0:(E*=E,n=E*E*this._dot(this.grad3[S],p,y));let R=.5-v*v-T*T;R<0?r=0:(R*=R,r=R*R*this._dot(this.grad3[P],v,T));let I=.5-b*b-_*_;return I<0?s=0:(I*=I,s=I*I*this._dot(this.grad3[w],b,_)),70*(n+r+s)}noise3d(e,t,n){let r,s,o,a,c=(e+t+n)*.3333333333333333,u=Math.floor(e+c),d=Math.floor(t+c),h=Math.floor(n+c),f=1/6,p=(u+d+h)*f,y=u-p,m=d-p,g=h-p,v=e-y,T=t-m,b=n-g,_,M,x,S,P,w;v>=T?T>=b?(_=1,M=0,x=0,S=1,P=1,w=0):v>=b?(_=1,M=0,x=0,S=1,P=0,w=1):(_=0,M=0,x=1,S=1,P=0,w=1):T<b?(_=0,M=0,x=1,S=0,P=1,w=1):v<b?(_=0,M=1,x=0,S=0,P=1,w=1):(_=0,M=1,x=0,S=1,P=1,w=0);let E=v-_+f,R=T-M+f,I=b-x+f,A=v-S+2*f,L=T-P+2*f,O=b-w+2*f,F=v-1+3*f,H=T-1+3*f,G=b-1+3*f,q=u&255,j=d&255,he=h&255,ne=this.perm[q+this.perm[j+this.perm[he]]]%12,z=this.perm[q+_+this.perm[j+M+this.perm[he+x]]]%12,xe=this.perm[q+S+this.perm[j+P+this.perm[he+w]]]%12,_e=this.perm[q+1+this.perm[j+1+this.perm[he+1]]]%12,Ae=.6-v*v-T*T-b*b;Ae<0?r=0:(Ae*=Ae,r=Ae*Ae*this._dot3(this.grad3[ne],v,T,b));let be=.6-E*E-R*R-I*I;be<0?s=0:(be*=be,s=be*be*this._dot3(this.grad3[z],E,R,I));let Le=.6-A*A-L*L-O*O;Le<0?o=0:(Le*=Le,o=Le*Le*this._dot3(this.grad3[xe],A,L,O));let Xe=.6-F*F-H*H-G*G;return Xe<0?a=0:(Xe*=Xe,a=Xe*Xe*this._dot3(this.grad3[_e],F,H,G)),32*(r+s+o+a)}noise4d(e,t,n,r){let s=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,u,d,h,f,p,y=(e+t+n+r)*l,m=Math.floor(e+y),g=Math.floor(t+y),v=Math.floor(n+y),T=Math.floor(r+y),b=(m+g+v+T)*c,_=m-b,M=g-b,x=v-b,S=T-b,P=e-_,w=t-M,E=n-x,R=r-S,I=P>w?32:0,A=P>E?16:0,L=w>E?8:0,O=P>R?4:0,F=w>R?2:0,H=E>R?1:0,G=I+A+L+O+F+H,q=o[G][0]>=3?1:0,j=o[G][1]>=3?1:0,he=o[G][2]>=3?1:0,ne=o[G][3]>=3?1:0,z=o[G][0]>=2?1:0,xe=o[G][1]>=2?1:0,_e=o[G][2]>=2?1:0,Ae=o[G][3]>=2?1:0,be=o[G][0]>=1?1:0,Le=o[G][1]>=1?1:0,Xe=o[G][2]>=1?1:0,ze=o[G][3]>=1?1:0,We=P-q+c,it=w-j+c,ee=E-he+c,Me=R-ne+c,we=P-z+2*c,Ne=w-xe+2*c,Ie=E-_e+2*c,Re=R-Ae+2*c,qe=P-be+3*c,fe=w-Le+3*c,pe=E-Xe+3*c,te=R-ze+3*c,U=P-1+4*c,le=w-1+4*c,ce=E-1+4*c,me=R-1+4*c,K=m&255,ge=g&255,J=v&255,de=T&255,D=a[K+a[ge+a[J+a[de]]]]%32,C=a[K+q+a[ge+j+a[J+he+a[de+ne]]]]%32,V=a[K+z+a[ge+xe+a[J+_e+a[de+Ae]]]]%32,$=a[K+be+a[ge+Le+a[J+Xe+a[de+ze]]]]%32,X=a[K+1+a[ge+1+a[J+1+a[de+1]]]]%32,se=.6-P*P-w*w-E*E-R*R;se<0?u=0:(se*=se,u=se*se*this._dot4(s[D],P,w,E,R));let ae=.6-We*We-it*it-ee*ee-Me*Me;ae<0?d=0:(ae*=ae,d=ae*ae*this._dot4(s[C],We,it,ee,Me));let W=.6-we*we-Ne*Ne-Ie*Ie-Re*Re;W<0?h=0:(W*=W,h=W*W*this._dot4(s[V],we,Ne,Ie,Re));let Q=.6-qe*qe-fe*fe-pe*pe-te*te;Q<0?f=0:(Q*=Q,f=Q*Q*this._dot4(s[$],qe,fe,pe,te));let ye=.6-U*U-le*le-ce*ce-me*me;return ye<0?p=0:(ye*=ye,p=ye*ye*this._dot4(s[X],U,le,ce,me)),27*(u+d+h+f+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,r){return e[0]*t+e[1]*n+e[2]*r}_dot4(e,t,n,r,s){return e[0]*t+e[1]*n+e[2]*r+e[3]*s}};var ao=class i extends Rn{constructor(e,t,n=512,r=512,s,o,a){super(),this.width=n,this.height=r,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=qf(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new kt(this.width,this.height,{type:Ft,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Pt({defines:Object.assign({},ro.defines),uniforms:cn.clone(ro.uniforms),vertexShader:ro.vertexShader,fragmentShader:ro.fragmentShader,blending:an,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Is,this.normalMaterial.blending=an,this.pdMaterial=new Pt({defines:Object.assign({},oo.defines),uniforms:cn.clone(oo.uniforms),vertexShader:oo.vertexShader,fragmentShader:oo.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Pt({defines:Object.assign({},so.defines),uniforms:cn.clone(so.uniforms),vertexShader:so.vertexShader,fragmentShader:so.fragmentShader,blending:an}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Pt({uniforms:cn.clone(Yr.uniforms),vertexShader:Yr.vertexShader,fragmentShader:Yr.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:zs,blendDst:ir,blendEquation:Zn,blendSrcAlpha:Bs,blendDstAlpha:ir,blendEquationAlpha:Zn}),this.blendMaterial=new Pt({uniforms:cn.clone(Ml.uniforms),vertexShader:Ml.vertexShader,fragmentShader:Ml.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Ra,blendSrc:zs,blendDst:ir,blendEquation:Zn,blendSrcAlpha:Bs,blendDstAlpha:ir,blendEquationAlpha:Zn}),this._fsQuad=new di(null),this._originalClearColor=new He,this.setGBuffer(s?s.depthTexture:void 0,s?s.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let r=new ni;r.format=si,r.type=wi,this.normalRenderTarget=new kt(this.width,this.height,{minFilter:Ot,magFilter:Ot,type:Ft,depthTexture:r})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=mu(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=an,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=an,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=an,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=an,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=an,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,r,s){e.getClearColor(this._originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r!=null&&(e.setClearColor(r),e.setClearAlpha(s||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_renderOverride(e,t,n,r,s){e.getClearColor(this._originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r=t.clearColor||r,s=t.clearAlpha||s,r!=null&&(e.setClearColor(r),e.setClearAlpha(s||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new Sl,n=e*e*4,r=new Uint8Array(n);for(let o=0;o<e;o++)for(let a=0;a<e;a++){let l=o,c=a;r[(o*e+a)*4]=(t.noise(l,c)*.5+.5)*255,r[(o*e+a)*4+1]=(t.noise(l+e,c)*.5+.5)*255,r[(o*e+a)*4+2]=(t.noise(l,c+e)*.5+.5)*255,r[(o*e+a)*4+3]=(t.noise(l+e,c+e)*.5+.5)*255}let s=new ti(r,e,e,ln,yn);return s.wrapS=Gt,s.wrapT=Gt,s.needsUpdate=!0,s}};ao.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var lo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Tl=class extends Rn{constructor(){super(),this.isOutputPass=!0,this.uniforms=cn.clone(lo.uniforms),this.material=new Or({name:lo.name,uniforms:this.uniforms,vertexShader:lo.vertexShader,fragmentShader:lo.fragmentShader}),this._fsQuad=new di(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},pt.getTransfer(this._outputColorSpace)===_t&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Gs?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ks?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Vs?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Hs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===rr?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Xs?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ws&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var co={name:"SMAAEdgesShader",defines:{SMAA_THRESHOLD:"0.1"},uniforms:{tDiffuse:{value:null},resolution:{value:new Ce(1/1024,1/512)}},vertexShader:`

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

		}`},uo={name:"SMAAWeightsShader",defines:{SMAA_MAX_SEARCH_STEPS:"8",SMAA_AREATEX_MAX_DISTANCE:"16",SMAA_AREATEX_PIXEL_SIZE:"( 1.0 / vec2( 160.0, 560.0 ) )",SMAA_AREATEX_SUBTEX_SIZE:"( 1.0 / 7.0 )"},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new Ce(1/1024,1/512)}},vertexShader:`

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

		}`},wl={name:"SMAABlendShader",uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new Ce(1/1024,1/512)}},vertexShader:`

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

		}`};var Al=class extends Rn{constructor(){super(),this._edgesRT=new kt(1,1,{depthBuffer:!1,type:Ft}),this._edgesRT.texture.name="SMAAPass.edges",this._weightsRT=new kt(1,1,{depthBuffer:!1,type:Ft}),this._weightsRT.texture.name="SMAAPass.weights";let e=this,t=new Image;t.src=this._getAreaTexture(),t.onload=function(){e._areaTexture.needsUpdate=!0},this._areaTexture=new Xt,this._areaTexture.name="SMAAPass.area",this._areaTexture.image=t,this._areaTexture.minFilter=Ct,this._areaTexture.generateMipmaps=!1,this._areaTexture.flipY=!1;let n=new Image;n.src=this._getSearchTexture(),n.onload=function(){e._searchTexture.needsUpdate=!0},this._searchTexture=new Xt,this._searchTexture.name="SMAAPass.search",this._searchTexture.image=n,this._searchTexture.magFilter=Ot,this._searchTexture.minFilter=Ot,this._searchTexture.generateMipmaps=!1,this._searchTexture.flipY=!1,this._uniformsEdges=cn.clone(co.uniforms),this._materialEdges=new Pt({defines:Object.assign({},co.defines),uniforms:this._uniformsEdges,vertexShader:co.vertexShader,fragmentShader:co.fragmentShader}),this._uniformsWeights=cn.clone(uo.uniforms),this._uniformsWeights.tDiffuse.value=this._edgesRT.texture,this._uniformsWeights.tArea.value=this._areaTexture,this._uniformsWeights.tSearch.value=this._searchTexture,this._materialWeights=new Pt({defines:Object.assign({},uo.defines),uniforms:this._uniformsWeights,vertexShader:uo.vertexShader,fragmentShader:uo.fragmentShader}),this._uniformsBlend=cn.clone(wl.uniforms),this._uniformsBlend.tDiffuse.value=this._weightsRT.texture,this._materialBlend=new Pt({uniforms:this._uniformsBlend,vertexShader:wl.vertexShader,fragmentShader:wl.fragmentShader}),this._fsQuad=new di(null)}render(e,t,n){this._uniformsEdges.tDiffuse.value=n.texture,this._fsQuad.material=this._materialEdges,e.setRenderTarget(this._edgesRT),this.clear&&e.clear(),this._fsQuad.render(e),this._fsQuad.material=this._materialWeights,e.setRenderTarget(this._weightsRT),this.clear&&e.clear(),this._fsQuad.render(e),this._uniformsBlend.tColor.value=n.texture,this._fsQuad.material=this._materialBlend,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(),this._fsQuad.render(e))}setSize(e,t){this._edgesRT.setSize(e,t),this._weightsRT.setSize(e,t),this._materialEdges.uniforms.resolution.value.set(1/e,1/t),this._materialWeights.uniforms.resolution.value.set(1/e,1/t),this._materialBlend.uniforms.resolution.value.set(1/e,1/t)}dispose(){this._edgesRT.dispose(),this._weightsRT.dispose(),this._areaTexture.dispose(),this._searchTexture.dispose(),this._materialEdges.dispose(),this._materialWeights.dispose(),this._materialBlend.dispose(),this._fsQuad.dispose()}_getAreaTexture(){return"data:image/png;base64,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"}_getSearchTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII="}};var ho=class i extends rt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,r=t.color!==void 0?new He(t.color):new He(8355711),s=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,u=new Nn,d=new k,h=new k,f=new k,p=new ut,y=new k(0,0,-1),m=new Et,g=new k,v=new k,T=new Et,b=new ut,_=new kt(s,o,{samples:c,type:Ft}),M=new Pt({name:l.name!==void 0?l.name:"unspecified",uniforms:cn.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});M.uniforms.tDiffuse.value=_.texture,M.uniforms.color.value=r,M.uniforms.textureMatrix.value=b,this.material=M,this.onBeforeRender=function(x,S,P){let w=this.getReflectionCamera(P);if(h.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(P.matrixWorld),p.extractRotation(n.matrixWorld),d.set(0,0,1),d.applyMatrix4(p),g.subVectors(h,f),g.dot(d)>0===!0&&this.forceUpdate===!1)return;g.reflect(d).negate(),g.add(h),p.extractRotation(P.matrixWorld),y.set(0,0,-1),y.applyMatrix4(p),y.add(f),v.subVectors(h,y),v.reflect(d).negate(),v.add(h),w.position.copy(g),w.up.set(0,1,0),w.up.applyMatrix4(p),w.up.reflect(d),w.lookAt(v),w.far=P.far,w.updateMatrixWorld(),w.projectionMatrix.copy(P.projectionMatrix),w.projectionMatrix.elements[8]*=-1,w.projectionMatrix.elements[12]*=-1,b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(w.projectionMatrix),b.multiply(w.matrixWorldInverse),b.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(d,h),u.applyMatrix4(w.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let R=w.projectionMatrix;w.isOrthographicCamera?(T.x=(Math.sign(m.x)+R.elements[8])/R.elements[0],T.y=(Math.sign(m.y)+R.elements[9])/R.elements[5],T.z=-P.far,T.w=1):(T.x=(Math.sign(m.x)+R.elements[8])/R.elements[0],T.y=(Math.sign(m.y)+R.elements[9])/R.elements[5],T.z=-1,T.w=(1+R.elements[10])/R.elements[14]),m.multiplyScalar(2/m.dot(T)),R.elements[2]=m.x,R.elements[6]=m.y,w.isOrthographicCamera?(R.elements[10]=m.z-a,R.elements[14]=m.w-1):(R.elements[10]=m.z+1-a,R.elements[14]=m.w),n.visible=!1;let I=x.getRenderTarget(),A=x.xr.enabled,L=x.shadowMap.autoUpdate;x.xr.enabled=!1,x.shadowMap.autoUpdate=!1,x.setRenderTarget(_),x.state.buffers.depth.setMask(!0),x.autoClear===!1&&x.clear(),x.render(S,w),x.xr.enabled=A,x.shadowMap.autoUpdate=L,x.setRenderTarget(I);let O=P.viewport;O!==void 0&&x.state.viewport(O),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return _},this.dispose=function(){_.dispose(),n.material.dispose()},this.getReflectionCamera=function(x){let S=this._reflectionCameras.get(x);return S===void 0&&(S=x.clone(),this._reflectionCameras.set(x,S)),S}}};ho.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function Hi(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new ht;l.morphTargetsRelative=a;let c=0;for(let u=0;u<i.length;++u){let d=i[u],h=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(d.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.morphAttributes[p]),f++}if(f!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,d=[];for(let h=0;h<i.length;++h){let f=i[h].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+u);u+=i[h].attributes.position.count}l.setIndex(d)}for(let u in s){let d=Yf(s[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in o){let d=o[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){let f=[];for(let y=0;y<o[u].length;++y)f.push(o[u][y][h]);let p=Yf(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function Yf(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new hn(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let d=l/t;for(let h=0,f=u.count;h<f;h++)for(let p=0;p<t;p++){let y=u.getComponent(h,p);a.setComponent(h+d,p,y)}}else o.set(u.array,l);l+=u.count*t}return r!==void 0&&(a.gpuType=r),a}var c1="summer";function ed(i){c1=i}var Wi=new Map,u1=["asphalt_02","ballast","ballast_light","concrete_floor","concrete_floor_worn_001","concrete_moss","corrugated_iron","forest_floor","rusty_metal_04"],h1=["asphalt_02_nor","concrete_floor_nor","corrugated_iron_nor"];async function td(i,e=!1){for(let t of u1)Wi.has(t)||Wi.set(t,await i(t));if(e)for(let t of h1)Wi.has(t)||Wi.set(t,await i(t))}function f1(i){let e=Wi.get(i);if(!e)throw Error("surface not loaded: "+i);return e}var Zf=new Map;function Qe(i,e={}){let t=JSON.stringify([new He(i).getHex(),e]),n=Zf.get(t);return n||(n=new Vt({color:i,roughness:e.rough??.8,metalness:e.metal??0,map:e.map?f1(e.map):null,side:e.side??ci}),e.map&&Wi.has(e.map+"_nor")&&(n.normalMap=Wi.get(e.map+"_nor")),e.emissive!==void 0&&(n.emissive=new He(e.emissive),n.emissiveIntensity=e.glow??1),e.opacity!==void 0&&e.opacity<1&&(n.transparent=!0,n.opacity=e.opacity,n.depthWrite=!1),e.lamp&&(n.userData.lamp=!0),e.indoor&&(n.userData.indoor=!0),e.organic&&(n.userData.organic=!0),e.finish&&(n.userData.finish=e.finish),Zf.set(t,n)),n}var Rl='"Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans CJK JP","Noto Sans JP","Yu Gothic",sans-serif';function tn(i,e,t,n={}){let r=document.createElement("canvas");r.width=i,r.height=e,t(r.getContext("2d"),i,e);let s=new Un(r);s.colorSpace=Ut,n.repeat&&(s.wrapS=s.wrapT=Gt);let o=new Vt({map:s,roughness:n.rough??.7});return n.glow&&(o.emissive=new He(16777215),o.emissiveMap=s,o.emissiveIntensity=n.glow),n.lamp&&(o.userData.lamp=!0),n.indoor&&(o.userData.indoor=!0),n.clean&&(o.userData.clean=!0),n.metal&&(o.metalness=n.metal),o}function Zt(i,e,t,n){let r=It(n.seed??97);for(let s=0;s<(n.stains??0)*18;s++){let o=r()*e,a=r()*t,l=6+r()*e*.18,c=4+r()*t*.12,u=i.createRadialGradient(o,a,0,o,a,Math.max(l,c)),d=.04+r()*.08;u.addColorStop(0,`rgba(40,34,28,${d})`),u.addColorStop(1,"rgba(40,34,28,0)"),i.fillStyle=u,i.beginPath(),i.ellipse(o,a,l,c,r()*3,0,7),i.fill()}for(let s=0;s<(n.streaks??0)*30;s++){let o=r()*e,a=t*(.2+r()*.8),l=1+r()*3,c=i.createLinearGradient(0,0,0,a);c.addColorStop(0,`rgba(30,28,24,${.1+r()*.14})`),c.addColorStop(1,"rgba(30,28,24,0)"),i.fillStyle=c,i.fillRect(o,0,l,a)}i.lineCap="round";for(let s=0;s<(n.cracks??0)*8;s++){let o=r()*e,a=r()*t,l=r()*6.28;i.strokeStyle=`rgba(25,22,20,${.25+r()*.25})`,i.lineWidth=.6+r()*.8,i.beginPath(),i.moveTo(o,a);for(let c=0;c<6+r()*14;c++)l+=(r()-.5)*1.2,o+=Math.cos(l)*(3+r()*6),a+=Math.sin(l)*(3+r()*6),i.lineTo(o,a);i.stroke()}for(let s=0;s<(n.gum??0)*60;s++){let o=r()*e,a=r()*t,l=1+r()*2.2;i.fillStyle=r()<.7?`rgba(40,38,36,${.35+r()*.3})`:`rgba(210,205,195,${.3+r()*.3})`,i.beginPath(),i.ellipse(o,a,l,l*(.7+r()*.3),r()*3,0,7),i.fill()}for(let s=0;s<(n.rust??0)*24;s++){let o=r()*e,a=r()*t,l=1+r()*4;if(i.fillStyle=`rgba(${120+r()*40|0},${60+r()*20|0},${30+r()*15|0},${.25+r()*.35})`,i.beginPath(),i.ellipse(o,a,l,l*.7,r()*3,0,7),i.fill(),r()<.5){let c=i.createLinearGradient(0,a,0,a+12+r()*30);c.addColorStop(0,"rgba(120,60,30,.25)"),c.addColorStop(1,"rgba(120,60,30,0)"),i.fillStyle=c,i.fillRect(o-1,a,2,40)}}if(n.moss){let s=i.createLinearGradient(0,t*.7,0,t);s.addColorStop(0,"rgba(60,80,40,0)"),s.addColorStop(1,`rgba(60,80,40,${.25*n.moss})`),i.fillStyle=s,i.fillRect(0,t*.7,e,t*.3);for(let o=0;o<40*n.moss;o++)i.fillStyle=`rgba(${50+r()*30|0},${80+r()*30|0},${35+r()*15|0},${.2+r()*.3})`,i.beginPath(),i.ellipse(r()*e,t*(.8+r()*.2),2+r()*6,1+r()*3,0,0,7),i.fill()}}function Cl(i="#77736d"){return gu("wa"+i,()=>tn(512,512,(e,t,n)=>{let r=Wi.get("asphalt_02")?.image;r?e.drawImage(r,0,0,t,n):(e.fillStyle="#555",e.fillRect(0,0,t,n)),e.globalCompositeOperation="multiply",e.fillStyle=i,e.fillRect(0,0,t,n),e.globalCompositeOperation="source-over";let s=It(5);for(let o=0;o<5;o++)e.fillStyle=`rgba(${s()<.5?"25,25,25":"120,112,100"},${.07+s()*.08})`,e.fillRect(s()*t*.8,s()*n*.8,30+s()*140,20+s()*90);Zt(e,t,n,{stains:1.6,cracks:2.2,gum:1,moss:.3,seed:31});for(let o=0;o<7;o++){let a=s()*t,l=s()*n,c=20+s()*60,u=e.createRadialGradient(a,l,0,a,l,c);u.addColorStop(0,`rgba(15,14,12,${.25+s()*.25})`),u.addColorStop(1,"rgba(15,14,12,0)"),e.fillStyle=u,e.fillRect(a-c,l-c,2*c,2*c)}{let o=e.createLinearGradient(t*.3,0,t*.7,0);o.addColorStop(0,"rgba(230,225,215,0)"),o.addColorStop(.5,"rgba(230,225,215,.12)"),o.addColorStop(1,"rgba(230,225,215,0)"),e.fillStyle=o,e.fillRect(0,0,t,n)}},{repeat:!0,rough:.85}),!0)}function nd(i="#6d7678"){return gu("ps"+i,()=>tn(128,128,(e,t,n)=>{e.fillStyle=i,e.fillRect(0,0,t,n),id(e,t,n,600,.06,13),Zt(e,t,n,{stains:.8,rust:1.4,streaks:.6,seed:17})},{repeat:!0,rough:.72,metal:.25}))}var jf=new Map;function gu(i,e,t=!1){let n=jf.get(i);return n||(n=e(),t&&(n.userData.cleared=!0),jf.set(i,n)),n}function id(i,e,t,n,r,s){let o=It(s);for(let a=0;a<n;a++)i.fillStyle=o()<.5?`rgba(0,0,0,${r*o()})`:`rgba(255,255,255,${r*o()})`,i.fillRect(o()*e,o()*t,1+o()*2,1+o()*2)}function rd(i,e=8,t={}){return gu("sd"+i+e+t.roof,()=>tn(128,128,(n,r,s)=>{n.fillStyle=i,n.fillRect(0,0,r,s);let o=r/e;for(let l=0;l<r;l+=o){let c=t.roof?n.createLinearGradient(0,l,0,l+o):n.createLinearGradient(l,0,l+o,0);c.addColorStop(0,"rgba(255,255,255,.12)"),c.addColorStop(.5,"rgba(0,0,0,.14)"),c.addColorStop(1,"rgba(255,255,255,.12)"),n.fillStyle=c,t.roof?n.fillRect(0,l,r,o):n.fillRect(l,0,o,s)}let a=It(i.length*7+e);for(let l=0;l<10;l++)n.fillStyle=`rgba(${t.roof?110:90},${t.roof?60:70},40,${.03+a()*.05})`,n.fillRect(a()*r,a()*s,2+a()*6,10+a()*40);id(n,r,s,600,.05,9),n.fillStyle=`rgba(255,250,240,${.05+a()*.05})`,n.fillRect(0,0,r,s);{let l=Math.floor(a()*4)*r/4;n.fillStyle=`rgba(${a()<.5?"40,30,25":"150,140,125"},${.12+a()*.1})`,n.fillRect(l,a()*s*.5,r/4,s*.5)}Zt(n,r,s,{rust:1.2,streaks:.6,stains:.7,seed:i.length*5+e})},{repeat:!0,rough:.74,metal:.2}))}var Kf=new Map;function nn(i="#bdbab3",e=!0){let t=i+e,n=Kf.get(t);if(!n){let r=It(7);n=tn(256,256,(s,o,a)=>{s.fillStyle=i,s.fillRect(0,0,o,a);for(let l=0;l<5e3;l++){let c=r();s.fillStyle=c<.5?`rgba(0,0,0,${.03+r()*.05})`:`rgba(255,255,255,${.03+r()*.05})`,s.fillRect(r()*o,r()*a,1+r()*2,1+r()*2)}for(let l=0;l<8;l++)s.fillStyle=`rgba(80,70,60,${.03+r()*.04})`,s.beginPath(),s.ellipse(r()*o,r()*a,20+r()*50,10+r()*30,r()*3,0,7),s.fill();e&&(s.fillStyle="rgba(0,0,0,.18)",s.fillRect(0,0,o,2),s.fillRect(0,0,2,a)),Zt(s,o,a,{stains:2,cracks:1.2,streaks:1.3,moss:1.2,seed:i.length*13+(e?1:0)});for(let l=0;l<60;l++)s.fillStyle=r()<.5?`rgba(225,220,210,${.25+r()*.3})`:`rgba(40,36,32,${.25+r()*.3})`,s.fillRect(r()*o,r()*a,1+r()*4,1+r()*3)},{repeat:!0,rough:.85}),Kf.set(t,n)}return n}function sd(i,e){let t=i.attributes.position,n=i.attributes.normal,r=new Float32Array(t.count*2);for(let s=0;s<t.count;s++){let o=Math.abs(n.getX(s)),a=Math.abs(n.getY(s)),l=Math.abs(n.getZ(s)),c,u;a>=o&&a>=l?(c=t.getX(s),u=t.getZ(s)):o>=l?(c=t.getZ(s),u=t.getY(s)):(c=t.getX(s),u=t.getY(s)),r[s*2]=c/e,r[s*2+1]=u/e}return i.setAttribute("uv",new hn(r,2)),i}var HM=new k(0,1,0);function It(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}var Pl=[],xu=[],od=!0;function vu(i){od=i}var El=null;var Jf=i=>El?El.ax-i:i,Qf=i=>El?El.az-i:i;function Il(i,e,t,n,r){i=Jf(i),t=Jf(t),e=Qf(e),n=Qf(n),od&&Pl.push({x0:Math.min(i,t),z0:Math.min(e,n),x1:Math.max(i,t),z1:Math.max(e,n),y0:r,y1:r,axis:-1})}function Dl(i,e,t){if(!t.length)return;let n=Hi(t.map(r=>(r.userData.keepUV||(r.deleteAttribute("uv"),r.setAttribute("uv",new De(new Float32Array(r.attributes.position.count*2),2))),r.index?r.toNonIndexed():r)),!1);n&&i.add(new rt(n,e))}var fo=(i,e,t,n,r=1,s=1,o=1,a=0,l=0,c=0)=>{let u=new ut().compose(new k(e,t,n),new Qt().setFromEuler(new Ln(c,a,l)),new k(r,s,o)),d=i.clone().applyMatrix4(u);return d.userData={...i.userData},d},$f=new Map;function yu(i,e="leaf"){let t=i+e,n=$f.get(t);if(!n){let r=It(e==="needle"?5:9);n=tn(128,128,(s,o,a)=>{s.clearRect(0,0,o,a);let l={r:(i>>16&255)/255,g:(i>>8&255)/255,b:(i&255)/255},c=u=>`rgb(${Math.min(255,l.r*255*u)|0},${Math.min(255,l.g*255*u)|0},${Math.min(255,l.b*255*u)|0})`;if(e==="needle")for(let u=0;u<9;u++){let d=16+r()*96,h=16+r()*96;for(let f=0;f<40;f++){let p=r()*6.283,y=8+r()*16;s.strokeStyle=c(.6+r()*.7),s.lineWidth=1.2+r()*.8,s.beginPath(),s.moveTo(d,h),s.lineTo(d+Math.cos(p)*y,h+Math.sin(p)*y),s.stroke()}}else for(let u=0;u<70;u++){let d=12+r()*104,h=12+r()*104,f=r()*6.283,p=5+r()*7;s.fillStyle=c(.55+r()*.8),s.beginPath(),s.ellipse(d,h,p,p*.5,f,0,7),s.fill()}},{rough:.9}),n.alphaTest=.5,n.side=Yt,n.userData.organic=!0,n.map.generateMipmaps=!1,n.map.minFilter=Ct,$f.set(t,n)}return n}function ad(i,e,t,n,r,s,o,a){let l=new vn(1,1);l.userData.keepUV=!0;let c=Math.round(8+s*a*o*7),u=n+o*.45;for(let d=0;d<c;d++){let h=e()*6.283,f=Math.acos(1-e()*1.6),p=.5+.5*Math.sqrt(e()),y=Math.sin(f)*Math.cos(h)*p,m=Math.cos(f)*p,g=Math.sin(f)*Math.sin(h)*p,v=(.35+e()*.35)*Math.min(s,a,1.6),T=m<.3?0:m<.7?1:2,b=t+y*s*.5,_=n+m*o,M=r+g*a*.5;for(let x of[0,1.5708]){let S=fo(l,b,_,M,v,v,v,e()*6.283+x,(e()-.5)*1.2,(e()-.5)*1.2),P=new k(b-t,(_-u)*1.5,M-r).normalize(),w=S.attributes.normal;for(let E=0;E<w.count;E++)w.setXYZ(E,P.x,P.y,P.z);i[Math.min(3,T+(e()<.25?1:0))].push(S)}}}function _u(i){let e=new DataView(i),t=e.getUint32(4,!0),n=e.getFloat32(8,!0),r=e.getFloat32(12,!0);return{n:t,spacing:n,half:r,h:new Float32Array(i,16,t*t)}}function ld(i,e,t){let n=(e+i.half)/i.spacing,r=(t+i.half)/i.spacing;if(n<0||r<0||n>i.n-1.001||r>i.n-1.001)return NaN;let s=Math.floor(n),o=Math.floor(r),a=n-s,l=r-o,c=i.n,u=i.h[o*c+s],d=i.h[o*c+s+1],h=i.h[(o+1)*c+s],f=i.h[(o+1)*c+s+1];return(u*(1-a)+d*a)*(1-l)+(h*(1-a)+f*a)*l}var Ll=class{constructor(e,t){this.near=e;this.far=t;Ci(this,"base",0);Ci(this,"override",null);Ci(this,"hole",null)}raw(e,t){let n=ld(this.near,e,t);return n!==n&&(n=ld(this.far,e,t)),n!==n&&(n=5),n}flatten(e){let t=this.near,n=t.n,r=2,s=new Uint8Array(n*n);for(let o=0;o<n;o++)for(let a=0;a<n;a++)s[o*n+a]=e(-t.half+a*t.spacing,-t.half+o*t.spacing)?1:0;for(let o=0;o<2;o++){let a=t.h.slice();for(let l=r;l<n-r;l++)for(let c=r;c<n-r;c++){if(s[l*n+c])continue;let u=0,d=0;for(let h=-r;h<=r;h++)for(let f=-r;f<=r;f++){let p=(l+h)*n+c+f;if(s[p])continue;let y=3-Math.max(Math.abs(f),Math.abs(h));u+=a[p]*y,d+=y}d&&(t.h[l*n+c]=u/d)}}}height(e,t){let n=this.raw(e,t);return this.override?this.override(e,t,n):n}};function cd(i,e,t,n,r){let s=Math.round(2*e/t)+1,o=new Float32Array(s*s*3),a=new Float32Array(s*s*2);for(let u=0;u<s;u++)for(let d=0;d<s;d++){let h=-e+d*t,f=-e+u*t,p=u*s+d,y=i.height(h,f);n>0&&Math.abs(h)<n&&Math.abs(f)<n&&(y-=r),o[p*3]=h,o[p*3+1]=y,o[p*3+2]=f,a[p*2]=d/(s-1),a[p*2+1]=1-u/(s-1)}let l=[];for(let u=0;u<s-1;u++)for(let d=0;d<s-1;d++){let h=u*s+d,f=h+1,p=h+s,y=p+1;if(i.hole){let m=-e+(d+.5)*t,g=-e+(u+.5)*t,v=t*.5;if(i.hole(m-v,g-v)||i.hole(m+v,g-v)||i.hole(m-v,g+v)||i.hole(m+v,g+v)||i.hole(m,g))continue}l.push(h,p,f,f,p,y)}let c=new ht;return c.setAttribute("position",new hn(o,3)),c.setAttribute("uv",new hn(a,2)),c.setIndex(l),c.computeVertexNormals(),c}function jn(i,e){let t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)}function Nl(i,e){let t=Math.floor(i),n=Math.floor(e),r=i-t,s=e-n;r=r*r*(3-2*r),s=s*s*(3-2*s);let o=jn(t,n),a=jn(t+1,n),l=jn(t,n+1),c=jn(t+1,n+1);return o+(a-o)*r+(l-o)*s+(o-a-l+c)*r*s}var d1=i=>(i/=255,i<=.04045?i/12.92:Math.pow((i+.055)/1.055,2.4)),bu=i=>(i=Math.max(0,Math.min(1,i)),255*(i<=.0031308?i*12.92:1.055*Math.pow(i,1/2.4)-.055));function Mu(i,e,t){let n=i.width,r=i.height,s=document.createElement("canvas");s.width=n,s.height=r;let o=s.getContext("2d");o.drawImage(i,0,0);let a=o.getImageData(0,0,n,r),l=a.data,c=new Float32Array(256);for(let u=0;u<256;u++)c[u]=d1(u);for(let u=0;u<r;u++)for(let d=0;d<n;d++){let h=(u*n+d)*4,f=c[l[h]],p=c[l[h+1]],y=c[l[h+2]],m=.2126*f+.7152*p+.0722*y;f=(m+(f-m)*.8)*.9+.012,p=(m+(p-m)*.8)*.9+.013,y=(m+(y-m)*.8)*.9+.013;let g=.2126*f+.7152*p+.0722*y;if(g>.1){let v=(.1+(g-.1)*.35)/g;f*=v,p*=v,y*=v}if(e<1e3&&!(p>f*1.1&&p>y*1.06&&p>.02)){let v=-e+(d+.5)*2*e/n,T=-e+(u+.5)*2*e/r,b=jn(Math.floor(v/3),Math.floor(T/3)),_=.95+.1*jn(d,u),M=(.2+.035*b)*_;f=M*1.02*.8+f*.2,p=M*.8+p*.2,y=M*.94*.8+y*.2}else if(e<1e3&&(()=>{let v=-e+(d+.5)*2*e/n,T=-e+(u+.5)*2*e/r;if(v<-10||v>120||T<-50||T>35)return!1;let b=t.height(v,T);return b>4.5&&b<12})()){let v=-e+(d+.5)*2*e/n,T=-e+(u+.5)*2*e/r,b=.85+.3*jn(d,u);if(Nl(v*.35,T*.35)>.5)f=.034*b,p=.058*b,y=.022*b;else{let M=Math.floor(t.height(v,T)*2.5)%2?1:.86;f=.13*M*b,p=.118*M*b,y=.098*M*b}}else if(e<1e3){let v=-e+(d+.5)*2*e/n,T=-e+(u+.5)*2*e/r,b=Nl(v*.22+11,T*.22+5)*.7+Nl(v*.6,T*.6)*.3,_=.8+.4*jn(d,u);if(b>.6)f=(.045*.7+f*.3)*_,p=(.085*.7+p*.3)*_,y=(.03*.7+y*.3)*_;else if(b>.57){let M=.26*(.95+.1*jn(d,u));f=M*1.01,p=M,y=M*.96}else{let M=jn(Math.floor(v/3),Math.floor(T/3)),x=.95+.1*jn(d,u),S=(.2+.035*M)*x;f=S*1.02*.85+f*.15,p=S*.85+p*.15,y=S*.94*.85+y*.15}}l[h]=bu(f),l[h+1]=bu(p),l[h+2]=bu(y),l[h+3]=255}return o.putImageData(a,0,0),s}function ud(i,e){let t=new Un(i);t.colorSpace=Ut,t.anisotropy=8,t.name=e;let n=new Vt({map:t,roughness:.95,metalness:0});return n.userData.canopy=e==="photo_far",n.onBeforeCompile=r=>{r.uniforms.canSun={value:new Ce(-.709,.497)},r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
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
      }`)},n.customProgramCacheKey=()=>"canopy",n}function hd(i,e,t,n=1){let r=new At,s=new rt(cd(i,5e3,25*n,630,4),ud(t,"photo_far"));s.receiveShadow=!0,r.add(s);let o=new rt(cd(i,640,2.5*n,0,0),ud(e,"photo_near"));return o.receiveShadow=!0,r.add(o),r}var Gn=class i{constructor(e){Ci(this,"pts");Ci(this,"cum");Ci(this,"len");let t=[];for(let n of e)(!t.length||Math.hypot(n[0]-t[t.length-1][0],n[1]-t[t.length-1][1])>.05)&&t.push([n[0],n[1]]);this.pts=t,this.cum=[0];for(let n=1;n<t.length;n++)this.cum.push(this.cum[n-1]+Math.hypot(t[n][0]-t[n-1][0],t[n][1]-t[n-1][1]));this.len=this.cum[this.cum.length-1]}at(e){let t=this.cum,n=this.pts,r=1;if(e<=0)r=1;else if(e>=this.len)r=n.length-1;else{let d=1,h=t.length-1;for(;d<h;){let f=d+h>>1;t[f]<e?d=f+1:h=f}r=d}let s=n[r-1],o=n[r],a=t[r]-t[r-1]||1e-6,l=(e-t[r-1])/a,c=(o[0]-s[0])/a,u=(o[1]-s[1])/a;return{x:s[0]+(o[0]-s[0])*l,z:s[1]+(o[1]-s[1])*l,dx:c,dz:u}}dir(e,t=3){let n=this.at(e-t),r=this.at(e+t),s=Math.hypot(r.x-n.x,r.z-n.z)||1;return{dx:(r.x-n.x)/s,dz:(r.z-n.z)/s}}smooth(e=2,t=3){let n=[],r=Math.max(2,Math.ceil(this.len/e));for(let s=0;s<=r;s++){let o=this.at(this.len*s/r);n.push([o.x,o.z])}for(let s=0;s<t;s++){let o=[n[0]];for(let a=1;a<n.length-1;a++)o.push([(n[a-1][0]+2*n[a][0]+n[a+1][0])/4,(n[a-1][1]+2*n[a][1]+n[a+1][1])/4]);o.push(n[n.length-1]),n=o}return new i(n)}offset(e,t=1){let n=[],r=Math.max(2,Math.ceil(this.len/t));for(let s=0;s<=r;s++){let o=this.len*s/r,a=this.at(o),l=this.dir(o,Math.min(2,t*2)),c=typeof e=="number"?e:e(o);n.push([a.x+l.dz*c,a.z-l.dx*c])}return new i(n)}slice(e,t,n=1){let r=[],s=Math.max(1,Math.ceil(Math.abs(t-e)/n));for(let o=0;o<=s;o++){let a=this.at(e+(t-e)*o/s);r.push([a.x,a.z])}return new i(r)}reversed(){return new i([...this.pts].reverse())}project(e,t){let n=1e18,r=0,s=0;for(let o=1;o<this.pts.length;o++){let a=this.pts[o-1],l=this.pts[o],c=l[0]-a[0],u=l[1]-a[1],d=c*c+u*u||1e-9,h=((e-a[0])*c+(t-a[1])*u)/d;h=Math.max(0,Math.min(1,h));let f=a[0]+c*h,p=a[1]+u*h,y=(e-f)**2+(t-p)**2;if(y<n){n=y,r=this.cum[o-1]+Math.sqrt(d)*h;let m=Math.sqrt(d);s=((e-a[0])*u-(t-a[1])*c)/m*-1}}return{s:r,lat:-s,dist:Math.sqrt(n)}}};function gt(i,e,t,n={}){let r=n.step??2,s=n.tile??2,o=n.s0??0,a=n.s1??i.len,l=Math.max(1,Math.ceil((a-o)/r)),c=e.length,u=n.closed?[...e,e[0]]:e,d=u.length,h=[0];for(let g=1;g<d;g++)h.push(h[g-1]+Math.hypot(u[g][0]-u[g-1][0],u[g][1]-u[g-1][1]));let f=[],p=[],y=[];for(let g=0;g<=l;g++){let v=o+(a-o)*g/l,T=i.at(v),b=i.dir(v,Math.min(3,r)),_=t(v),M=n.lateral?n.lateral(v):0;for(let x=0;x<d;x++){let S=u[x][0]+M;f.push(T.x+b.dz*S,_+u[x][1],T.z-b.dx*S),p.push(v/s,h[x]/s)}}for(let g=0;g<l;g++)for(let v=0;v<d-1;v++){let T=g*d+v,b=T+1,_=T+d,M=_+1;y.push(T,b,_,b,M,_)}let m=new ht;return m.setAttribute("position",new De(f,3)),m.setAttribute("uv",new De(p,2)),m.setIndex(y),m.computeVertexNormals(),m}function kn(i,e,t=0,n=i.len,r){let s=[];for(let o=t;o<=n;o+=e){let a=o+(r?r():0),l=i.at(a),c=i.dir(a,1.5);s.push({s:a,x:l.x,z:l.z,dx:c.dx,dz:c.dz})}return s}function jr(i,e){let t=[];for(let n of e){let r=n.startsWith("-"),s=i.rails.find(a=>a.id===Number(r?n.slice(1):n));if(!s)throw Error("no way "+n);let o=r?[...s.g].reverse():s.g;for(let a of o)(!t.length||Math.hypot(a[0]-t[t.length-1][0],a[1]-t[t.length-1][1])>.3)&&t.push(a)}return new Gn(t)}function fd(i){let e=jr(i,["1414342138","645982034","1565065314","638655475","638655473","137964516","171225090","143819527"]).smooth(2,4),t=jr(i,["-211148725","-1565099677","-645982052","-638655476","-638655472","-28728110","-171225087","-171225089"]).smooth(2,4),n=jr(i,["746751547","1433501319","249149387","496678289","137958727","1410539132","1410539131"]).smooth(2,4),r=jr(i,["-171216007","-1433501320","-1565444286","-645982045","-496678290","-181579928","-1410539134","-1410539133"]).smooth(2,4),s=jr(i,["-665043832","-495005748","-171491644","-495005745","171491638"]).smooth(2,4),o=jr(i,["184693566","171491642","495005747","171491643","495005746","171491641"]).smooth(2,4),a=i.water.filter(g=>g.role==="outer"),l=g=>{let v=[];for(let T of a){let b=T.g.filter(_=>_[0]>-400&&_[0]<1200&&Math.abs(_[1])<600);b.length>v.length&&g(b)&&(v=b)}return v},c=a.map(g=>g.g.filter(v=>v[0]>-400&&v[0]<1e3&&Math.abs(v[1])<600)).filter(g=>g.length>10),u=g=>{let v=g[0];for(let T of g)Math.abs(T[0])<Math.abs(v[0])&&(v=T);return v[1]};c.sort((g,v)=>u(g)-u(v));let d=g=>g[0][0]<g[g.length-1][0]?g:[...g].reverse(),h=new Gn(d(c[0])).smooth(2,2),f=new Gn(d(c[c.length-1])).smooth(2,2),p=i.platforms.filter(g=>!g.tunnel&&(g.ref==="1;2"||g.ref==="3;4")).map(g=>g.g),y=i.roads.find(g=>g.id===254325088),m=new Gn(y?[...y.g].sort((g,v)=>g[0]-v[0]):[[-60,-50],[120,4]]).smooth(2,3);return{chuoN:e,chuoS:t,sobuA:n,sobuB:r,maruA:s,maruB:o,riverN:h,riverS:f,platforms:p,sotobori:m}}var Su={x:1,z:0},Tu={x:0,z:-1};var Nt=1.2,wu=11.1,jt=wu+1.1,Ht=18.9,wt={x0:-11.5,x1:10.6,z0:-46,z1:50},pi={x:10.55,z:-8,y:Ht+1.55,yaw:.53,pitch:-.065,fov:50},dd=(i,e=pi.fov)=>i<1?e*1.6:2*Math.atan(Math.tan(e*Math.PI/360)*Math.min(1.2,Math.max(.6,1.333/i)))*180/Math.PI;function Au(i,e){return new k(Math.cos(i)*Math.cos(e),Math.sin(e),Math.sin(i)*Math.cos(e))}function Ul(i,e){let t=(Math.imul(i,1597334677)^Math.imul(e,3812015801))>>>0;return t^=t>>>16,t=Math.imul(t,2246822519)>>>0,t^=t>>>13,(t&65535)/65535}function Jr(i,e){let t=Math.floor(i),n=Math.floor(e),r=i-t,s=e-n;r=r*r*(3-2*r),s=s*s*(3-2*s);let o=Ul(t,n),a=Ul(t+1,n),l=Ul(t,n+1),c=Ul(t+1,n+1);return o+(a-o)*r+(l-o)*s+(o-a-l+c)*r*s}var Ai=(i,e)=>Jr(i,e)*.55+Jr(i*2.1+7,e*2.1+3)*.3+Jr(i*4.3+1,e*4.3+11)*.15,Mn=i=>wu-6e-4*Math.max(0,i-60),Qr=i=>{let e=Mn(Math.min(i,60));if(i<60)return e;if(i<190){let t=(i-60)/130;return e+4.4*t*t*(3-2*t)}return e+4.4+Math.min(3.5,(i-190)*.0075)},nt=6.3,$r=28,rn=6.2,es=86;var Hn=4.1,Vn=2.1,ur=-1.3,pd=new WeakMap;function Ol(i){let e=pd.get(i);if(e)return e;let t=i.riverS,n=Math.ceil(t.len/2)+1,r=new Float32Array(n);for(let o=0;o<n;o++){let a=t.at(o*2),l=i.chuoN.project(a.x,a.z).dist,c=Math.min(5.5,Math.max(1.6,l-3.4)),u=a.x<62?Math.min(1,(62-a.x)/14):a.x>112?Math.min(1,(a.x-112)/14):0;r[o]=a.x<-60||a.x>210?1.6:1.6+(c-1.6)*u*u*(3-2*u)}let s=r.map((o,a)=>{let l=0,c=0;for(let u=-3;u<=3;u++){let d=a+u;d>=0&&d<n&&(l+=r[d],c++)}return l/c});return e=o=>{let a=Math.max(0,Math.min(n-1.001,o/2)),l=Math.floor(a);return s[l]+(s[l+1]-s[l])*(a-l)},pd.set(i,e),e}function Bl(i){let e=i.riverS,t=(o,a)=>{let l=p=>{let y=o.at(p);return e.project(y.x+y.dz*a,y.z-y.dx*a).lat-ur},c=0,u=o.len;for(let p=0;p<50;p++){let y=(c+u)/2;o.at(y).x<70?c=y:u=y}let d=c;for(;d<o.len&&l(d)>0;)d+=.5;let h=d-.5,f=d;for(let p=0;p<30;p++){let y=(h+f)/2;l(y)>0?h=y:f=y}return(h+f)/2},n=(o,a)=>{let l=t(o,a),c=o.at(l);return e.project(c.x+c.dz*a,c.z-c.dx*a).s},r=[n(i.maruA,-Vn),n(i.maruB,Vn)],s=[n(i.maruA,Vn),n(i.maruB,-Vn)];return{h0:Math.min(...r),h1:Math.max(...r),p0:Math.min(...s),p1:Math.max(...s),cross:t}}function p1(i){let e=Bl(i),t=i.maruA,n=i.maruB,r=i.riverS;return s=>{if(s.x<-40||s.x>140)return!1;let o=s.y-nt,a=r.project(s.x,s.z);if(a.s>e.h0-2.8&&a.s<e.h1+2.8&&a.lat>-8&&a.lat<4&&o>-2&&o<Hn+.85+1.6)return!0;if(o>-1&&o<3.7+.5+.6){for(let l of[t,n])if(l.project(s.x,s.z).dist<1.4+.3+.5)return!0}return!1}}function gd(i,e){let t=(s,o,a)=>{let l=Math.ceil(s.len/2)+1,c=new Float32Array(l);for(let d=0;d<l;d++){let h=d*2,f=s.at(h),p=s.dir(h),y=0;for(let m of[7,9,11])y+=e.raw(f.x+p.dz*m*o,f.z-p.dx*m*o);c[d]=a(f.x,Math.max(Nt+2.2,Math.min(16,y/3)),f.z)}let u=new Float32Array(l);for(let d=0;d<l;d++){let h=0,f=0;for(let p=-4;p<=4;p++){let y=d+p;y>=0&&y<l&&(h+=c[y],f++)}u[d]=h/f}return d=>{let h=Math.max(0,Math.min(l-1.001,d/2)),f=Math.floor(h);return u[f]+(u[f+1]-u[f])*(h-f)}},n=t(i.riverN,1,(s,o)=>s<74&&s>10?4.6:o),r=t(i.riverS,-1,(s,o)=>s<205?Mn(s)-.6:s<285?Math.max(o,9.6):o);return{north:n,south:r}}var Cu=90,Pu=300,Eu=1.3,cr=1.75;function xd(i){let e=Ol(i);return(t,n)=>{if(t<-120||t>700)return!1;let r=i.riverN.project(t,n),s=i.riverS.project(t,n),o=t>Cu-2&&t<Pu+2?cr+1.6:1.2;return r.lat<o&&r.dist<120&&s.dist<120?s.lat>-Math.max(1.2,e(s.s)-.2):!1}}function Iu(i,e,t){return tn(512,512,(n,r,s)=>{let o=It(e);n.fillStyle=i,n.fillRect(0,0,r,s);for(let a=0;a<9e3;a++){let l=o();n.fillStyle=l<.5?`rgba(0,0,0,${.04+o()*.06})`:`rgba(255,255,255,${.03+o()*.05})`,n.fillRect(o()*r,o()*s,1+o()*2.5,1+o()*2.5)}if(t){let a=s/8,l=r/5;for(let c=0;c<8;c++)for(let u=-1;u<6;u++){let d=c%2*l/2,h=o();n.fillStyle=`rgba(${h<.5?"30,28,25":"235,230,220"},${.05+o()*.08})`,n.fillRect(u*l+d+2,c*a+2,l-4,a-4),n.fillStyle="rgba(20,18,16,.45)",n.fillRect(u*l+d,c*a,l,2.5),n.fillRect(u*l+d,c*a,2.5,a)}}else{for(let a=0;a<s;a+=s/8)n.fillStyle="rgba(25,22,20,.25)",n.fillRect(0,a,r,2);for(let a=0;a<40;a++)n.fillStyle="rgba(30,28,26,.5)",n.beginPath(),n.arc(o()*r,Math.floor(o()*8)*s/8+s/16,2.5,0,7),n.fill()}Zt(n,r,s,{stains:3,streaks:3.5,cracks:1.5,moss:1.5,rust:.6,seed:e+5});for(let a=0;a<70;a++){let l=o()*r,c=s*(.2+o()*.9),u=n.createLinearGradient(0,0,0,c);u.addColorStop(0,`rgba(18,18,16,${.18+o()*.25})`),u.addColorStop(1,"rgba(18,18,16,0)"),n.fillStyle=u,n.fillRect(l,0,2+o()*7,c)}},{repeat:!0,rough:.92})}var m1=null;function vd(){return m1??(m1=Iu("#57544e",12,!0))}var md=new Map;function g1(i,e=3){let t=i+":"+e,n=md.get(t);if(n)return n;let r={r:(i>>16&255)/255,g:(i>>8&255)/255,b:(i&255)/255};return n=tn(256,256,(s,o,a)=>{let l=It(e);s.clearRect(0,0,o,a);let c=(u,d=0)=>`rgb(${Math.min(255,r.r*255*u+d*10)|0},${Math.min(255,r.g*255*u+d*6)|0},${Math.min(255,r.b*255*u)|0})`;s.strokeStyle="rgba(70,60,40,.9)",s.lineWidth=1.4;for(let u=0;u<10;u++){s.beginPath();let d=l()*o,h=l()*a;s.moveTo(d,h);for(let f=0;f<5;f++)d+=(l()-.5)*60,h+=(l()-.5)*60,s.lineTo(d,h);s.stroke()}for(let u=0;u<46;u++){let d=22+l()*(o-44),h=22+l()*(a-44),f=10+l()*15,p=l()*6.283,y=.55+l()*.75,m=l()<.15?1:0;s.save(),s.translate(d,h),s.rotate(p),s.scale(1,.55+l()*.45),s.fillStyle=c(y,m),s.beginPath(),s.moveTo(0,f*.9),s.bezierCurveTo(-f*1.1,f*.3,-f*1,-f*.6,-f*.35,-f*.55),s.bezierCurveTo(-f*.2,-f*1.05,f*.2,-f*1.05,f*.35,-f*.55),s.bezierCurveTo(f*1,-f*.6,f*1.1,f*.3,0,f*.9),s.fill(),s.strokeStyle=`rgba(255,255,220,${.12+l()*.12})`,s.lineWidth=1,s.beginPath(),s.moveTo(0,f*.8),s.lineTo(0,-f*.6),s.stroke(),s.restore()}},{rough:.8}),n.alphaTest=.5,n.side=Yt,n.userData.organic=!0,n.userData.gain=2.4,n.map.generateMipmaps=!1,n.map.minFilter=Ct,md.set(t,n),n}var Ru=new vn(1,1);function Kr(i,e,t,n,r){let s=It(r.seed),o=r.avoid??(()=>!1),a=r.density??2.6,l=r.scale??1,c=new ut,u=new Qt,d=new Ln,h=new k,f=new k;for(let p=t;p<n;p+=.45){let y=e(p,0),m=y.h,g=Math.max(1,Math.round(m*a/2.2));for(let v=0;v<g;v++){let T=Math.min(1.08,(v+s())/g*1.08),b=T*m,_=Ai(p*.07+r.seed,b*.12)*.75+Ai(p*.3,b*.3)*.25,M=Ai(p*.022+r.seed*1.3,b*.05+2),x=Ai(p*.05+7+r.seed,b*.09+5),S=Ai(p*.06+11,b*.11+r.seed),P=r.cover-(T<.15?(.15-T)*2.5:0)-(M>.55?(M-.55)*2.4:0);if(_>P)continue;let w=.12+1*Math.pow(Math.max(0,(P-_)/Math.max(.05,P)),.7)*(.6+.8*Ai(p*.15+3,b*.2+9)),E=e(p+(s()-.5)*.4,T),R=w>.55?3:w>.3?2:1;for(let I=0;I<R;I++){let A=w*(I+.4+s()*.6)/R,L=(.55+s()*.65)*l*(I===R-1?1.15:.9);h.copy(E.p).addScaledVector(E.n,A),h.y+=(s()-.5)*.3;let O=Math.atan2(E.n.x,E.n.z)+(s()-.5)*1.4;d.set(-(.2+s()*.9),O,(s()-.5)*3,"YXZ"),u.setFromEuler(d),f.set(L,L,L),c.compose(h,u,f);let F=Ru.clone().applyMatrix4(c),H=new k().copy(E.n).multiplyScalar(.8).add(new k(s()-.5,.55+s()*.3,s()-.5).multiplyScalar(.6)).normalize(),G=F.attributes.normal;for(let j=0;j<G.count;j++)G.setXYZ(j,H.x,H.y,H.z);F.userData.keepUV=!0;let q=I<R-1?0:s()<.12?3:T>.6||s()<.45?2:1;I===R-1&&(x<.36||T<.35&&s()<.6-T?q=s()<.6?4:0:S>.64&&s()<.55&&(q=5)),o(h)||i[q].push(F)}if(r.curtains&&v===g-1&&Ai(p*.045+r.seed*3,1.7)>1-r.curtains){let I=Math.min(m*.7,2.5+Ai(p*.13,4.1)*6);for(let A=0;A<I;A+=.32){let L=e(p+(s()-.5)*.8,1-A/m),O=.25+.75*Math.sin(Math.PI*Math.min(1,A/I))*(.6+.6*Ai(p*.3,A*.2));for(let F=0;F<3;F++){h.copy(L.p).addScaledVector(L.n,O*(.5+s()*.7)),h.y+=(s()-.5)*.25,d.set(-(.1+s()*.6),Math.atan2(L.n.x,L.n.z)+(s()-.5)*1.6,(s()-.5)*3,"YXZ"),u.setFromEuler(d),f.setScalar((.6+s()*.5)*l),c.compose(h,u,f);let H=Ru.clone().applyMatrix4(c);H.userData.keepUV=!0;let G=new k(L.n.x,.5+s()*.4,L.n.z).normalize(),q=H.attributes.normal;for(let j=0;j<q.count;j++)q.setXYZ(j,G.x,G.y,G.z);o(h)||i[s()<.25?3:s()<.8?2:1].push(H)}}}if(r.drape&&T>.92&&s()<r.drape)for(let I=0;I<3;I++){let A=e(p+(s()-.5)*.6,1-I*.07-s()*.05);h.copy(A.p).addScaledVector(A.n,.25+s()*.2),d.set(-.1,Math.atan2(A.n.x,A.n.z)+(s()-.5),(s()-.5)*2,"YXZ"),u.setFromEuler(d),f.setScalar(.6+s()*.4),c.compose(h,u,f);let L=Ru.clone().applyMatrix4(c);L.userData.keepUV=!0;let O=L.attributes.normal;for(let F=0;F<O.count;F++)O.setXYZ(F,A.n.x,.3,A.n.z);o(h)||i[1].push(L)}}}}function Kn(i,e,t,n=1500){for(let r=0;r<t.length;r+=n){let s=Hi(t.slice(r,r+n).map(o=>o.index?o.toNonIndexed():o),!1);if(s){let o=new rt(s,e);o.castShadow=!0,o.receiveShadow=!0,i.add(o)}}}function lr(i,e,t,n,r,s,o,a,l){let c=typeof s=="number"?()=>s:s,u=[],d=[],h=[],f=7,p=Math.ceil((r-n)/1.5);for(let M=0;M<=p;M++){let x=n+(r-n)*M/p,S=i.at(x),P=i.dir(x,2),w=P.dz*e,E=-P.dx*e,R=t(x),I=c(x);for(let A=0;A<=f;A++){let L=l?Math.max(Nt-1.5,l[0]):Nt-1.5,O=l?Math.min(R,l[1]):R,F=L+(O-L)*A/f,H=(F-(Nt-1.5))/(R-(Nt-1.5)),G=I*Math.pow(Math.max(0,H),1.3);u.push(S.x+w*G,F,S.z+E*G),d.push(x/4,F/4)}}let y=f+1;for(let M=0;M<p;M++)for(let x=0;x<f;x++){let S=M*y+x,P=S+1,w=S+y,E=w+1;e>0?h.push(S,w,P,P,w,E):h.push(S,P,w,P,E,w)}let m=new ht;m.setAttribute("position",new De(u,3)),m.setAttribute("uv",new De(d,2)),m.setIndex(h),m.computeVertexNormals();let g=new At;if(g.add(new rt(m,o)),l&&l[1]<99)return g;let v=[],T=[],b=[];for(let M=0;M<=p;M++){let x=n+(r-n)*M/p,S=i.at(x),P=i.dir(x,2),w=P.dz*e,E=-P.dx*e,R=t(x),I=c(x);for(let A of[I-.05,I+.45,I+3])v.push(S.x+w*A,R+(A<I+.4?.05:0),S.z+E*A),T.push(x/2,A/2)}for(let M=0;M<p;M++)for(let x=0;x<2;x++){let S=M*3+x,P=S+1,w=S+3,E=w+1;e>0?b.push(S,w,P,P,w,E):b.push(S,P,w,P,E,w)}let _=new ht;return _.setAttribute("position",new De(v,3)),_.setAttribute("uv",new De(T,2)),_.setIndex(b),_.computeVertexNormals(),g.add(new rt(_,a)),g}function Fl(i,e,t,n){let r=typeof n=="number"?()=>n:n;return(s,o)=>{let a=r(s),l=i.at(s),c=i.dir(s,2),u=c.dz*e,d=-c.dx*e,h=t(s),f=Nt-.2,p=f+(h-f)*Math.min(1,o),y=a*Math.pow(Math.min(1,(p-(Nt-1.5))/(h-(Nt-1.5))),1.3);return{p:new k(l.x+u*y,p,l.z+d*y),n:new k(-u,0,-d),h:h-f}}}var x1=()=>{let i=new Vt({color:2304539,roughness:.04,metalness:0});return i.userData.water=!0,i.name="water",i};function v1(i){let e=i.riverN,t=i.riverS,n=[],r=[],s=[],o=Math.ceil(e.len/2);for(let c=0;c<=o;c++){let u=e.at(e.len*c/o),d=t.project(u.x,u.z),h=t.at(d.s);for(let[f,p]of[[u,0],[h,1]]){let y=(u.x+h.x)/2,m=(u.z+h.z)/2,g=f.x-y,v=f.z-m,T=Math.hypot(g,v)||1;n.push(f.x+g/T*.6,Nt,f.z+v/T*.6),r.push(f.x/8,f.z/8)}}for(let c=0;c<o;c++){let u=c*2,d=u+1,h=u+2,f=u+3;s.push(u,d,h,d,f,h)}let a=new ht;return a.setAttribute("position",new De(n,3)),a.setAttribute("uv",new De(r,2)),a.setIndex(s),a.computeVertexNormals(),a.attributes.normal.getY(0)<0&&(a.setIndex(s.map((c,u)=>s[u-u%3+[0,2,1][u%3]])),a.computeVertexNormals()),a}function yd(i,e){let t=new At;t.add(new rt(v1(i),x1()));let n=Iu("#8d8a82",11,!0),r=Iu("#7f7c75",23,!1),s=nn("#8f8b83",!1),o=i.riverN.project(-110,-45).s,a=i.riverN.project(680,300).s,l=i.riverS.project(-110,-30).s,c=i.riverS.project(680,320).s,u=(T,b)=>{let _=0,M=T.len;for(let x=0;x<40;x++){let S=(_+M)/2;T.at(S).x<b?_=S:M=S}return _},d=u(i.riverN,Cu),h=u(i.riverN,Pu);t.add(lr(i.riverN,1,e.north,o,d,.9,n,s)),t.add(lr(i.riverN,1,e.north,h,a,.9,n,s));{let T=w=>e.north(w)-Eu;t.add(lr(i.riverN,1,T,d,h,.25,n,nn("#6f6a60",!1)));let b=[[cr,-Eu-.05],[cr,.55],[cr+.3,.55],[cr+.3,0],[cr+1.8,0]],_=gt(i.riverN,b,w=>e.north(w),{s0:d,s1:h,step:1.5,tile:2});t.add(new rt(_,s));let M=It(91),x=[12888168,11045458,14205064,9731662],S=[7109180,5793838],P=[[],[],[],[],[],[]];for(let w=d+1;w<h-1;w+=.45+M()*.9){if(Jr(w*.08,3)<.25)continue;let E=i.riverN.at(w),R=i.riverN.dir(w,2),I=.55+M()*(cr-.8),A=T(w)+.05,L=E.x+R.dz*I,O=E.z-R.dx*I,F=M()<.6,H=F?18+Math.floor(M()*14):7+Math.floor(M()*7),G=F?1.2+M()*.9:.3+M()*.4;for(let q=0;q<H;q++){let j=M()*6.283,he=(M()*.6+.1)*(F?1:.6),ne=.03+M()*.03,z=G*(.6+M()*.5),xe=L+(M()-.5)*.3,_e=O+(M()-.5)*.3,Ae=xe+Math.cos(j)*z*he,be=_e+Math.sin(j)*z*he,Le=-Math.sin(j)*ne,Xe=Math.cos(j)*ne,ze=P[M()<(F?.8:.4)?Math.floor(M()*4):4+Math.floor(M()*2)],We=[xe-Le,A,_e-Xe,xe+Le,A,_e+Xe,Ae,A+z*(1-he*he*.5),be];ze.push(...We,We[0],We[1],We[2],We[6],We[7],We[8],We[3],We[4],We[5])}}P.forEach((w,E)=>{if(!w.length)return;let R=new ht;R.setAttribute("position",new De(w,3)),R.computeVertexNormals(),R.setAttribute("uv",new De(new Float32Array(w.length/3*2),2));let I=new Vt({color:E<4?x[E]:S[E-4],roughness:.9});I.userData.weather=0,t.add(new rt(R,I))})}let f=Ol(i);{let T=Bl(i);t.add(lr(i.riverS,-1,e.south,l,T.h0,f,r,s)),t.add(lr(i.riverS,-1,e.south,T.h1,c,f,r,s)),t.add(lr(i.riverS,-1,e.south,T.h0,T.h1,1.6,r,s,[Nt-1.5,nt-.75])),t.add(lr(i.riverS,-1,e.south,T.h0,T.h1,1.6,r,s,[nt+Hn,999]))}{let T=Fl(i.riverS,-1,e.south,f),b=[];for(let _=i.riverS.project(-30,0).s;_<i.riverS.project(215,100).s;_+=5.5){let M=T(_,0),x=T(_,.86),S=M.p.clone().add(x.p).multiplyScalar(.5).addScaledVector(M.n,.12),P=M.p.distanceTo(x.p),w=new dt(1.1,P,.45),E=x.p.clone().sub(M.p).normalize(),R=new Qt().setFromRotationMatrix(new ut().makeBasis(new k().crossVectors(E,M.n).normalize(),E,M.n));w.applyQuaternion(R),w.translate(S.x,S.y,S.z);let I=w.attributes.position,A=w.attributes.uv;for(let L=0;L<I.count;L++)A.setXY(L,(I.getX(L)+I.getZ(L))/4,I.getY(L)/4);b.push(w.toNonIndexed())}Kn(t,nn("#a29e95"),b)}let p=[6319142,8295474,11189316,13153362,4082722,11840632],y=[[],[],[],[],[],[]],m=Fl(i.riverS,-1,e.south,f),g=Fl(i.riverN,1,e.north,.9),v=p1(i);Kr(y,m,i.riverS.project(-40,0).s,i.riverS.project(300,170).s,{cover:.76,seed:5,drape:.6,density:2.6,curtains:.45,avoid:v}),Kr(y,m,i.riverS.project(300,170).s,i.riverS.project(560,320).s,{cover:.42,seed:6,density:1.6,avoid:v}),Kr(y,g,i.riverN.project(-30,-25).s,i.riverN.project(80,15).s,{cover:.55,seed:7,drape:.3,avoid:v});{let T=(x,S)=>{let P=0,w=x.len;for(let E=0;E<40;E++){let R=(P+w)/2;x.at(R).x<S?P=R:w=R}return P},b=T(i.riverN,Cu),_=T(i.riverN,Pu),M=Fl(i.riverN,1,x=>e.north(x)-Eu,.25);Kr(y,g,i.riverN.project(80,15).s,b,{cover:.38,seed:8,density:1.8,avoid:v}),Kr(y,M,b,_,{cover:.3,seed:9,density:1.6,avoid:v}),Kr(y,g,_,i.riverN.project(560,290).s,{cover:.38,seed:10,density:1.8,avoid:v})}return console.log("ivy cards",y.map(T=>T.length).join(" ")),y.forEach((T,b)=>Kn(t,g1(p[b],3+b),T)),t.traverse(T=>{T instanceof rt&&(T.receiveShadow=!0,T.castShadow=!0)}),t}var Tt=(i,e)=>{let t=0,n=i.len;for(let r=0;r<40;r++){let s=(t+n)/2;i.at(s).x<e?t=s:n=s}return(t+n)/2},Se=(i,e,t)=>{t.attributes.uv||t.setAttribute("uv",new De(new Float32Array(t.attributes.position.count*2),2));let n=i.get(e);n||(n=[],i.set(e,n)),n.push(t)},bt=(i,e,t,n,r,s,o=0,a=0,l=0)=>{let c=new dt(i,e,t);return c.rotateZ(l),c.rotateX(a),c.rotateY(o),c.translate(n,r,s),c},oi=(i,e,t,n=4)=>{let r=new k().subVectors(e,i),s=new qt(t,t,r.length(),n,1,!0);return s.applyQuaternion(new Qt().setFromUnitVectors(new k(0,1,0),r.clone().normalize())),s.translate((i.x+e.x)/2,(i.y+e.y)/2,(i.z+e.z)/2),s},Tn=(i,e)=>Math.atan2(i,e);function Sn(i,e,t,n,r){let s=new k().subVectors(e,i),o=s.length();s.divideScalar(o);let a=r.clone().addScaledVector(s,-r.dot(s));a.lengthSq()<1e-6&&a.set(0,1,0).addScaledVector(s,-s.y),a.normalize();let l=new k().crossVectors(s,a),c=new dt(t,n,o);return c.applyMatrix4(new ut().makeBasis(a,l,s).setPosition((i.x+e.x)/2,(i.y+e.y)/2,(i.z+e.z)/2)),c}var po=312,mo=36,y1=()=>({ballast:Qe(11046522,{map:"ballast_light",rough:.95}),ballastDark:Qe(4866619,{map:"ballast",rough:.95}),sleeper:nn("#7a756e",!1),rail:Qe(6109736,{rough:.8,metal:.3}),head:Qe(12105392,{rough:.25,metal:.9}),steel:nd("#7c8480"),galv:Qe(13948626,{rough:.45,metal:.25}),wire:Qe(2762274,{rough:.5,metal:.6}),copper:Qe(5982776,{rough:.45,metal:.7}),insul:Qe(7031354,{rough:.4}),fence:Qe(7106668,{rough:.6,metal:.4}),conc:nn("#a19d95"),concDark:nn("#7c7871",!1),girder:(()=>{let i=tn(256,256,(e,t,n)=>{e.fillStyle="#f3f2ee",e.fillRect(0,0,t,n);let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,"rgba(255,255,255,.05)"),r.addColorStop(1,"rgba(90,86,80,.06)"),e.fillStyle=r,e.fillRect(0,0,t,n),Zt(e,t,n,{stains:.06,streaks:.08,rust:0,seed:71}),e.fillStyle="rgba(60,55,50,.16)",e.fillRect(0,0,1.5,n),e.fillStyle="rgba(255,255,255,.25)",e.fillRect(2,0,1,n)},{repeat:!0,rough:.3});return i.userData.weather=.08,i.userData.gain=1.7,i})(),archGreen:(()=>{let i=tn(128,128,(e,t,n)=>{e.fillStyle="#4f8c62",e.fillRect(0,0,t,n),Zt(e,t,n,{stains:.4,rust:.15,streaks:.3,seed:13})},{repeat:!0,rough:.5,metal:.15});return i.userData.weather=.1,i})(),blue:tn(128,128,(i,e,t)=>{i.fillStyle="#4f6b80",i.fillRect(0,0,e,t),Zt(i,e,t,{stains:1,rust:1.2,streaks:1,seed:19})},{repeat:!0,rough:.65,metal:.2}),brick:tn(256,256,(i,e,t)=>{let n=It(33);i.fillStyle="#5b3a2e",i.fillRect(0,0,e,t);for(let r=0;r<16;r++)for(let s=-1;s<9;s++){let o=n();i.fillStyle=`rgb(${120+o*50|0},${62+o*30|0},${48+o*20|0})`,i.fillRect(s*32+r%2*16+1,r*16+1,30,14)}Zt(i,e,t,{stains:2.5,streaks:2,seed:35})},{repeat:!0,rough:.9}),asphalt:Cl("#bcae98"),paving:(()=>{let i=tn(512,512,(e,t,n)=>{let r=It(57);e.fillStyle="#ab9686",e.fillRect(0,0,t,n);for(let s=0;s<16;s++)for(let o=0;o<16;o++){let a=r();e.fillStyle=`rgba(${a<.5?"255,255,255":"70,66,60"},${.02+r()*.05})`,e.fillRect(s*32,o*32,32,32)}for(let s=0;s<4e3;s++)e.fillStyle=`rgba(${r()<.5?"255,255,255":"40,38,34"},${r()*.08})`,e.fillRect(r()*t,r()*n,1.5,1.5);Zt(e,t,n,{stains:.5,gum:.35,seed:58});for(let s=0;s<=16;s++)e.fillStyle="rgba(70,68,64,.35)",e.fillRect(s*32-.75,0,1.5,n),e.fillRect(0,s*32-.75,t,1.5)},{repeat:!0,rough:.85});return i.userData.weather=.25,i})(),platSide:nn("#8d8981"),white:Qe(15000284,{rough:.8}),yellow:Qe(14463532,{rough:.75}),canopyRoof:Qe(5198162,{rough:.6,metal:.3}),canopyUnder:Qe(14276300,{rough:.8}),column:Qe(14207370,{rough:.6,metal:.1}),lamp:(()=>{let i=Qe(16776175,{emissive:16774364,glow:1.6,rough:.5});return i.userData.clean=!0,i})(),red:Qe(10107692,{rough:.7}),dark:Qe(789774,{rough:.95})});function zl(i,e,t,n,r,s,o={}){let a=(o.gauge??1.067)/2+0,l=o.gauge&&o.gauge>1.3?2.4:2;o.ballast!==!1&&Se(i,e.ballast,gt(t,[[2.2,-.85],[1.45,-.33],[-1.45,-.33],[-2.2,-.85]],s,{s0:n,s1:r,step:3,tile:3}));let c=o.detail!==!1;if(o.sleepers!==!1&&c)for(let u of kn(t,.62,Math.min(n,r)+.3,Math.max(n,r))){let d=bt(l,.16,.24,u.x,s(u.s)-.24,u.z,Tn(u.dx,u.dz));Se(i,e.sleeper,d)}for(let u of[a,-a])Se(i,e.rail,gt(t,[[.07,-.17],[.07,-.15],[.012,-.13],[.012,-.04],[-.012,-.04],[-.012,-.13],[-.07,-.15],[-.07,-.17]].map(([d,h])=>[d+u,h]),s,{s0:n,s1:r,step:4,tile:4})),Se(i,e.head,gt(t,[[.034,-.04],[.034,0],[-.034,0],[-.034,-.04]].map(([d,h])=>[d+u,h]),s,{s0:n,s1:r,step:4,tile:4,closed:!1}));if(o.third&&(Se(i,e.steel,gt(t,[[.05,-.02],[.05,.12],[-.05,.12],[-.05,-.02]].map(([u,d])=>[u+o.third,d]),s,{s0:n,s1:r,step:4})),Se(i,e.sleeper,gt(t,[[.16,.2],[.16,.24],[-.14,.24],[-.14,.2]].map(([u,d])=>[u+o.third,d]),s,{s0:n,s1:r,step:4,closed:!0})),c))for(let u of kn(t,5,n+1,r))Se(i,e.steel,bt(.08,.4,.12,u.x+u.dz*o.third,s(u.s)+.02,u.z-u.dx*o.third,Tn(u.dx,u.dz)))}var bd=i=>Qr(i);function Du(i,e,t,n,r,s,o,a,l){let c=It(41),u=kn(a,o,n,r),d=[];for(let h of u){let f=h.dz,p=-h.dx,y=t.map(M=>{let x=M.project(h.x,h.z);return x.dist<12?(M.at(x.s).x-h.x)*f+(M.at(x.s).z-h.z)*p:NaN}).filter(M=>M===M);if(!y.length)continue;let m=Math.min(...y)-3.1,g=Math.max(...y)+3.1,v=s(h.x)-.4,T=7,b=(M,x)=>new k(h.x+f*M,v+x,h.z+p*M),_=Math.abs(h.x-po)<mo-2&&a.project(h.x,h.z).dist<12&&s===bd;for(let M of _?[]:[m,g]){Se(i,e.galv,bt(.32,T,.22,h.x+f*M,v+T/2,h.z+p*M,Tn(h.dx,h.dz))),Se(i,e.concDark,bt(.7,.5,.7,h.x+f*M,v+.1,h.z+p*M,Tn(h.dx,h.dz)));for(let x=.6;x<T-.4;x+=.55)Se(i,e.galv,oi(b(M-.14,x),b(M+.14,x+.5),.018))}for(let M of[T-.15,T-.85])Se(i,e.galv,oi(b(m,M),b(g,M),.05,5));for(let M=m;M<g-.6;M+=.7)Se(i,e.galv,oi(b(M,T-.85),b(M+.7,T-.15),.02));d.push(y.map(M=>({x:h.x+f*M,z:h.z+p*M})));for(let M of y)Se(i,e.galv,oi(b(M+.2,T-.85),b(M+.2,5.95),.03)),Se(i,e.insul,oi(b(M+.2,6.2),b(M+.2,5.85),.05,6)),Se(i,e.galv,oi(b(M+.2,5.85),b(M,5.25),.022))}for(let h of t){let f=h.project(a.at(n).x,a.at(n).z).s,p=h.project(a.at(r).x,a.at(r).z).s,y=2.5,m=null,g=null;for(let v=f;v<=p;v+=y){let T=h.at(v),b=s(T.x),_=(v-f)%o/o,M=4*_*(1-_)*.55,x=Math.sin((v-f)/o*Math.PI)*.2,S=h.dir(v),P=S.dz,w=-S.dx,E=new k(T.x+P*x*.3,b+6.35-M,T.z+w*x*.3),R=new k(T.x+P*x,b+5.1,T.z+w*x);m&&(Se(i,e.wire,oi(m,E,.014,3)),Se(i,e.copper,oi(g,R,.012,3))),Math.round(v/y)%2===0&&Se(i,e.wire,oi(E,R,.005,3)),m=E,g=R}}}function b1(i,e,t,n){for(let r of t.platforms){let s=r.slice(0,-1),o=new On(s.map(O=>new Ce(O[0],-O[1]))),a=new Yn(o,{depth:jt-(Mn(0)-1.2),bevelEnabled:!1});a.rotateX(-Math.PI/2),a.translate(0,Mn(0)-1.2,0);let l=a.attributes.position,c=a.attributes.uv,u=a.attributes.normal;for(let O=0;O<l.count;O++)Math.abs(u.getY(O))>.5?c.setXY(O,l.getX(O)/5,l.getZ(O)/5):c.setXY(O,(l.getX(O)+l.getZ(O))/3,l.getY(O)/3);let d=a.clone(),h=a.clone(),f=(O,F)=>{let H=O.toNonIndexed(),G=H.attributes.position,q=H.attributes.normal,j=H.attributes.uv,he=[],ne=[],z=[];for(let _e=0;_e<G.count;_e+=3)if(q.getY(_e)>.5===F)for(let be=0;be<3;be++)he.push(G.getX(_e+be),G.getY(_e+be),G.getZ(_e+be)),ne.push(q.getX(_e+be),q.getY(_e+be),q.getZ(_e+be)),z.push(j.getX(_e+be),j.getY(_e+be));let xe=new ht;return xe.setAttribute("position",new De(he,3)),xe.setAttribute("normal",new De(ne,3)),xe.setAttribute("uv",new De(z,2)),xe};n.add(new rt(f(h,!1),e.platSide));let p=0,y=1,m=0;for(let O=0;O<s.length;O++){let F=s[O],H=s[(O+1)%s.length],G=Math.hypot(H[0]-F[0],H[1]-F[1]);G>p&&(p=G,y=(H[0]-F[0])/G,m=(H[1]-F[1])/G)}let g=0,v=0;for(let O of s)g+=O[0],v+=O[1];g/=s.length,v/=s.length;let T=1e9,b=-1e9,_=1e9,M=-1e9;for(let O of s){let F=(O[0]-g)*y+(O[1]-v)*m,H=-(O[0]-g)*m+(O[1]-v)*y;T=Math.min(T,F),b=Math.max(b,F),_=Math.min(_,H),M=Math.max(M,H)}let x=Tn(y,m),S=(O,F)=>({x:g+y*O-m*F,z:v+m*O+y*F}),P=b-T,w=M-_;for(let O of[_,M]){let F=S((T+b)/2,O-Math.sign(O)*.15),H=S((T+b)/2,O-Math.sign(O)*.9);Se(i,e.white,bt(.18,.02,P-1,F.x,jt+.01,F.z,x)),Se(i,e.yellow,bt(.3,.02,P-1,H.x,jt+.012,H.z,x))}let E=O=>{let F=1e9,H=-1e9;for(let G=0;G<s.length;G++){let q=s[G],j=s[(G+1)%s.length],he=(q[0]-g)*y+(q[1]-v)*m,ne=(j[0]-g)*y+(j[1]-v)*m;if((he-O)*(ne-O)>0||he===ne)continue;let z=(O-he)/(ne-he),xe=-(q[0]-g)*m+(q[1]-v)*y,_e=-(j[0]-g)*m+(j[1]-v)*y,Ae=xe+(_e-xe)*z;F=Math.min(F,Ae),H=Math.max(H,Ae)}return F<H?[(F+H)/2,H-F]:[(_+M)/2,w]};{let O=[],F=[],H=[],j=(ne,z)=>{let xe=S(ne,z);return[xe.x,jt,xe.z]};for(let ne=T;ne<b-.001;ne+=1.5){let z=Math.min(b,ne+1.5),[xe,_e]=E(ne+.01),[Ae,be]=E(z-.01);for(let Le=0;Le<6;Le++){let Xe=xe-_e/2+_e*Le/6,ze=xe-_e/2+_e*(Le+1)/6,We=Ae-be/2+be*Le/6,it=Ae-be/2+be*(Le+1)/6,ee=[j(ne,Xe),j(z,We),j(z,it),j(ne,ze)];for(let Me of[0,2,3,0,1,2])O.push(...ee[Me]),F.push(0,1,0),H.push(ee[Me][0]/5,ee[Me][2]/5)}}let he=new ht;he.setAttribute("position",new De(O,3)),he.setAttribute("normal",new De(F,3)),he.setAttribute("uv",new De(H,2));{let ne=he.attributes.position,z=new k,xe=new k,_e=new k;for(let Ae=0;Ae<ne.count;Ae+=3)z.fromBufferAttribute(ne,Ae),xe.fromBufferAttribute(ne,Ae+1),_e.fromBufferAttribute(ne,Ae+2),(xe.z-z.z)*(_e.x-z.x)-(xe.x-z.x)*(_e.z-z.z)<0&&(ne.setXYZ(Ae+1,_e.x,_e.y,_e.z),ne.setXYZ(Ae+2,xe.x,xe.y,xe.z))}n.add(new rt(he,e.paving))}let R=T+3,I=b-3,A=rd("#8a725c",10,{roof:!0}),L=4.5;for(let O=R;O<I-.1;O+=L){let F=Math.min(I,O+L),H=(O+F)/2,[G,q]=E(O),[j,he]=E(F),[ne,z]=E(H),xe=S(O,G),_e=S(F,j),Ae=_e.x-xe.x,be=_e.z-xe.z,Le=Math.hypot(Ae,be),Xe=Tn(Ae/Le,be/Le),ze={x:(xe.x+_e.x)/2,z:(xe.z+_e.z)/2},We=Math.max(2.5,Math.min(q,he,z));for(let ee of[-1,1]){let Me=(We-.1)/2,we=new dt(Me,.1,Le+.05);we.translate(ee*Me/2,0,0),we.rotateZ(ee*.07),we.translate(0,jt+3.62,0),sd(we,2),we.rotateY(Xe),we.translate(ze.x,0,ze.z),Se(i,A,we);let Ne=Math.cos(Xe)*ee*Me,Ie=-Math.sin(Xe)*ee*Me;Se(i,e.steel,bt(.1,.38,Le+.05,ze.x+Ne,jt+3.7,ze.z+Ie,Xe))}Se(i,e.canopyUnder,bt(We-.4,.04,Le+.05,ze.x,jt+3.46,ze.z,Xe));for(let ee of[-We*.22,We*.22]){let Me=Math.cos(Xe)*ee,we=-Math.sin(Xe)*ee;Se(i,e.lamp,bt(.12,.05,1.2,ze.x+Me,jt+3.42,ze.z+we,Xe))}let it=Math.round((O-R)/L);if(it%2===0){let ee=S(O,G);if(Se(i,e.column,bt(.3,3.4,.3,ee.x,jt+1.7,ee.z,Xe)),Se(i,e.red,bt(.34,.5,.34,ee.x,jt+.25,ee.z,Xe)),Se(i,e.steel,bt(q-.6,.25,.2,ee.x,jt+3.35,ee.z,Xe)),it%8!==6)for(let Me of[-1,1]){let we=E(O+3.2)[0]+Me*.45,Ne=S(O+3.2,we),Ie=Math.cos(Xe)*Me*.2,Re=-Math.sin(Xe)*Me*.2;Se(i,e.red,bt(.42,.08,2.2,Ne.x,jt+.42,Ne.z,Xe)),Se(i,e.red,bt(.06,.4,2.2,Ne.x-Ie,jt+.66,Ne.z-Re,Xe)),Se(i,e.steel,bt(.3,.38,.06,Ne.x,jt+.19,Ne.z,Xe))}if(it%4===2){let Me=S(O+2,E(O+2)[0]);Se(i,e.white,bt(.08,.45,1.8,Me.x,jt+2.95,Me.z,Xe)),Se(i,e.dark,bt(.09,.1,1.8,Me.x,jt+3.1,Me.z,Xe))}it%8===4&&Se(i,e.yellow,bt(.42,1.1,.06,ee.x,jt+1.9,ee.z,Xe))}}}}function _1(i,e,t,n){let r=t.maruA,s=t.maruB,o=Tt(r,$r)-12,a=Tt(r,es)+24,l=Tt(s,$r)-12,c=Tt(s,es+4)+22,u=new Gn(r.pts.map((y,m)=>{let g=s.at(s.project(y[0],y[1]).s);return[(y[0]+g.x)/2,(y[1]+g.z)/2]})).smooth(1.5,3),d=(y,m)=>{let g=t.riverN.project(y,m),v=t.riverS.project(y,m);return g.lat<.5&&v.lat>-.5},h=()=>nt;for(let[y,m,g]of[[r,o,a],[s,l,c]])zl(i,e,y,m,g,h,{third:-1.45,gauge:1.435});{let y=u.project(r.at(o).x,r.at(o).z).s,m=u.project(r.at(a).x,r.at(a).z).s;Se(i,e.ballast,gt(u,[[3.2,-.44],[-3.2,-.44]],()=>nt,{s0:Math.min(y,m),s1:Math.max(y,m),step:2,tile:3}))}{let y=t.riverN,m=y.project(12,-30).s,g=y.project(76,0).s,v=Math.min(m,g),T=Math.max(m,g),b=[],_=[],M=[],x=F=>{let H=y.at(F),G=H.dz,q=-H.dx,j=Math.min(r.project(H.x,H.z).dist,s.project(H.x,H.z).dist),he=Math.max(1.2,Math.min(13,j-2.2));return[{x:H.x+G*(he+.8),z:H.z+q*(he+.8),y:nt-.42},{x:H.x+G*he,z:H.z+q*he,y:nt-.42},{x:H.x-G*.05,z:H.z-q*.05,y:4.64}]},S=x(v),P=v;M.push(S[1]);for(let F=v+1.5;F<=T+1e-6;F+=1.5){let H=x(F);for(let G=0;G<2;G++){let q=S[G],j=S[G+1],he=H[G],ne=H[G+1],z=Math.hypot(j.x-q.x,j.y-q.y,j.z-q.z)/3,xe=G?.27:0;b.push(q.x,q.y,q.z,he.x,he.y,he.z,j.x,j.y,j.z,j.x,j.y,j.z,he.x,he.y,he.z,ne.x,ne.y,ne.z),_.push(P/3,xe,F/3,xe,P/3,xe+z,P/3,xe+z,F/3,xe,F/3,xe+z)}M.push(H[1]),S=H,P=F}let w=new ht;if(w.setAttribute("position",new De(b,3)),w.setAttribute("uv",new De(_,2)),w.computeVertexNormals(),w.attributes.normal.getY(0)<0){let F=w.attributes.position;for(let H=0;H<F.count;H+=3){for(let q of[0,1,2]){let j=F.getComponent(H+1,q);F.setComponent(H+1,q,F.getComponent(H+2,q)),F.setComponent(H+2,q,j)}let G=w.attributes.uv;for(let q of[0,1]){let j=G.getComponent(H+1,q);G.setComponent(H+1,q,G.getComponent(H+2,q)),G.setComponent(H+2,q,j)}}w.computeVertexNormals()}Se(i,vd(),w);let E=Qe(13159110,{rough:.5,metal:.3}),R=tn(64,64,(F,H,G)=>{F.clearRect(0,0,H,G),F.strokeStyle="rgba(150,154,150,1)",F.lineWidth=2.2;for(let q=-H;q<H*2;q+=11)F.beginPath(),F.moveTo(q,0),F.lineTo(q+G,G),F.stroke(),F.beginPath(),F.moveTo(q,G),F.lineTo(q+G,0),F.stroke()},{repeat:!0});R.transparent=!0,R.alphaTest=.3,R.side=Yt;let I=[],A=[],L=0;for(let F=0;F+1<M.length;F++){let H=M[F],G=M[F+1],q=Math.hypot(G.x-H.x,G.z-H.z),j=Tn(G.x-H.x,G.z-H.z);for(let xe of[1.6,.12])Se(i,E,bt(.05,.05,q+.02,(H.x+G.x)/2,H.y+xe,(H.z+G.z)/2,j));Se(i,E,bt(.07,1.62,.07,H.x,H.y+.81,H.z));let he=H.y+.15,ne=H.y+1.58,z=L+q/.45;I.push(H.x,he,H.z,G.x,he,G.z,H.x,ne,H.z,H.x,ne,H.z,G.x,he,G.z,G.x,ne,G.z),A.push(L,0,z,0,L,3.2,L,3.2,z,0,z,3.2),L=z}let O=new ht;O.setAttribute("position",new De(I,3)),O.setAttribute("uv",new De(A,2)),O.computeVertexNormals(),Se(i,R,O)}let f=-1,p=-1;for(let y=0;y<u.len;y+=.5){let m=u.at(y);d(m.x,m.z)&&(f<0&&(f=y),p=y)}f-=2.5,p+=2.5;{let T=[[4.4,.12]];for(let b=0;b<=5;b++){let _=b/5*Math.PI/2;T.push([4.4-.4+.4*Math.cos(_),-1.85+.4-.4*Math.sin(_)])}for(let b=0;b<=5;b++){let _=Math.PI/2+b/5*Math.PI/2;T.push([-(4.4-.4)+.4*Math.cos(_),-1.85+.4-.4*Math.sin(_)])}T.push([-4.4,.12]),Se(i,e.girder,gt(u,[...T].reverse(),()=>nt,{s0:f+.3,s1:p-.3,step:1,tile:3})),Se(i,e.concDark,gt(u,[[4.3,-.42],[4.3,-.6],[-4.3,-.6],[-4.3,-.42],[4.3,-.42]].reverse(),()=>nt,{s0:f-.9,s1:p+.9,step:2,tile:3}));for(let b of[f,p]){let _=u.at(b),M=u.dir(b),x=1,S=4.4,P=1,w=new On;w.moveTo(-S+x,-P),w.lineTo(S-x,-P),w.absarc(S-x,-P+x,x,-Math.PI/2,0,!1),w.lineTo(S,P-x),w.absarc(S-x,P-x,x,0,Math.PI/2,!1),w.lineTo(-S+x,P),w.absarc(-S+x,P-x,x,Math.PI/2,Math.PI,!1),w.lineTo(-S,-P+x),w.absarc(-S+x,-P+x,x,Math.PI,Math.PI*1.5,!1);let E=new Yn(w,{depth:-.5- -1.85,bevelEnabled:!0,bevelSize:.12,bevelThickness:.12,bevelSegments:3,curveSegments:10});E.rotateX(-Math.PI/2),E.translate(0,nt+-1.85,0),E.rotateY(Tn(M.dx,M.dz)),E.translate(_.x,0,_.z);let R=E.attributes.uv;for(let I=0;I<R.count;I++)R.setXY(I,R.getX(I)/3,R.getY(I)/3);Se(i,e.girder,E.toNonIndexed())}for(let b of[f+.4,p-.4]){let _=u.at(b),M=u.dir(b),x=nt+-1.85-.12;Se(i,e.concDark,bt(9,x-Nt+1.5,1.8,_.x,(x+Nt-1.5)/2,_.z,Tn(M.dx,M.dz)+Math.PI/2))}}for(let y of[4.5,-4.5]){let m=u.offset(y,1),g=f-14,v=m.project(u.at(g).x,u.at(g).z).s,T=m.project(u.at(p).x,u.at(p).z).s;for(let _ of[1.05,.55])Se(i,e.fence,gt(m,[[.025,_-.025],[.025,_+.025],[-.025,_+.025],[-.025,_-.025]],h,{s0:v,s1:T,step:3,closed:!0}));for(let _ of kn(m,2,v,T))Se(i,e.fence,bt(.05,1.1,.05,_.x,nt+.55-.4,_.z));let b=m.project(u.at(f+.3).x,u.at(f+.3).z).s;Se(i,e.concDark,gt(m,[[.25,-.4],[.25,0],[-.25,0],[-.25,-.4]],()=>nt-.35,{s0:v,s1:Math.min(T,b),step:3})),Se(i,e.girder,gt(m,[[.16,-.1],[.16,.05],[-.16,.05],[-.16,-.1]],()=>nt+.12,{s0:Math.min(T,b),s1:T,step:2}))}{let y=Bl(t),m=t.riverS,g=nn("#8a867e"),v=Hn,T=(x,S)=>m.project(x,S).lat<ur+.35,b=(x,S,P,w,E=ur+.4,R=ur-3)=>{let I=m.at((x+S)/2),A=m.dir((x+S)/2),L=A.dz,O=-A.dx,F=(E+R)/2;Se(i,g,bt(Math.abs(E-R),w-P,S-x,I.x+L*F,(P+w)/2,I.z+O*F,Tn(A.dx,A.dz)))},_=Mn(m.at(y.h0).x)-.6;b(y.h0-1.2,y.h0,nt-.9,nt+v),b(y.h1,y.h1+1.2,nt-.9,nt+v),b(y.p0-.1,y.p1+.1,nt-.9,nt+v,ur+.2,ur-2.5),b(y.h0-1.2,y.h1+1.2,nt+v,Math.max(_,nt+v+.6)+.5);let M=26;for(let x of[r,s]){for(let E of[-Vn,Vn]){let R=y.cross(x,E)-.2;for(let I of[[[E,nt-.7],[E,nt+v]],[[E,nt+v],[E,nt-.7]]])Se(i,e.dark,gt(x,I,()=>0,{s0:R,s1:R+M,step:1}))}let S=y.cross(x,0);for(let[E,R]of[[nt+v,!1],[nt-.47,!0]]){let I=[],A=S-6;for(let O=A;O<S+M;O+=.5)for(let F=-Vn;F<Vn-.001;F+=Vn/6){let H=(he,ne)=>{let z=x.at(he);return[z.x+z.dz*ne,z.z-z.dx*ne]},G=[H(O,F),H(O+.5,F),H(O+.5,F+Vn/6),H(O,F+Vn/6)];if(!G.every(([he,ne])=>T(he,ne)))continue;let q=G.map(([he,ne])=>[he,E,ne]),j=R?[0,3,2,0,2,1]:[0,1,2,0,2,3];for(let he of j)I.push(...q[he]);for(let he of[...j].reverse())I.push(...q[he])}let L=new ht;L.setAttribute("position",new De(I,3)),L.computeVertexNormals(),Se(i,e.dark,L)}let P=x.at(S+M),w=x.dir(S+M);Se(i,e.dark,bt(2*Vn,v+1,.3,P.x,nt-.7+(v+1)/2,P.z,Tn(w.dx,w.dz)))}}{let y=t.sotobori,m=y.offset(-rn,1),g=nn("#a29d94"),v=(I,A)=>t.sbY(I,A),T=(I,A)=>{let L=r.project(I,A),O=s.project(I,A);return Math.min(Math.abs(L.lat),Math.abs(O.lat))>2.6||L.dist>30},b=m.project(-8,-40).s,_=m.project(76,22).s,M=-1,x=-1;for(let I=b;I<_;I+=1){let A=m.at(I),L=m.dir(I),O=Tn(L.dx,L.dz)+Math.PI/2;if(A.x<14)continue;let F=T(A.x,A.z);F||(M<0&&(M=I),x=I);let H=r.project(A.x,A.z),G=s.project(A.x,A.z);if(!(H.lat<12&&G.lat>-12&&H.dist<30))continue;let j=F?nt-.6:nt+Hn+.2,he=v(A.x,A.z);Se(i,g,bt(1.05,he+.2-j,.7,A.x,(he+.2+j)/2,A.z,O))}if(M>=0){let I=y.project(m.at(M).x,m.at(M).z).s-3,A=y.project(m.at(x).x,m.at(x).z).s+3;for(let L of[[[-rn,nt+Hn+.2],[rn,nt+Hn+.2]],[[rn,nt+Hn+.2],[-rn,nt+Hn+.2]]])Se(i,e.dark,gt(y,L,()=>0,{s0:I,s1:A,step:1}));for(let L of[[[rn,nt+Hn+.3],[rn,nt-.7]],[[rn,nt-.7],[rn,nt+Hn+.3]]])Se(i,e.dark,gt(y,L,()=>0,{s0:I,s1:A,step:1}))}for(let[I,A]of[[r,-4.9],[s,4.9]]){let L=-1,O=-1;for(let F=0;F<I.len;F+=.5){let H=I.at(F),G={x:H.x+H.dz*A,z:H.z-H.dx*A};if(G.x<-20||G.x>70)continue;let q=y.project(G.x,G.z);q.lat>-rn-.5&&q.lat<rn+.5&&q.dist<12&&(L<0&&(L=F),O=F)}if(L>=0){let F=[[[A,nt+Hn+.3],[A,nt-.7]],[[A,nt-.7],[A,nt+Hn+.3]]];A<0&&F.reverse(),Se(i,e.dark,gt(I,F[0],()=>0,{s0:L,s1:O+1,step:1})),Se(i,g,gt(I,F[1],()=>0,{s0:L,s1:O+1,step:1,tile:3}))}}let S=Qe(14869212,{rough:.5,metal:.3}),P=y.offset(-rn+.25,1),w=P.project(-8,-40).s,E=P.project(76,22).s,R=I=>{let A=P.at(I);return A.x>-15&&A.x<85?v(A.x,A.z):n(A.x,A.z)};Se(i,g,gt(P,[[.15,0],[.15,.45],[-.15,.45],[-.15,0],[.15,0]],R,{s0:w,s1:E,step:1.5,tile:3}));for(let I of[1.15,.8])Se(i,S,gt(P,[[.035,I-.035],[.035,I+.035],[-.035,I+.035],[-.035,I-.035]],R,{s0:w,s1:E,step:1.5,closed:!0}));for(let I of kn(P,2,w,E))Se(i,S,bt(.07,.75,.07,I.x,R(I.s)+.45+.37,I.z))}}function M1(i,e,t){let n=t.sobuA,r=t.sobuB,s=new Gn(n.pts.map(d=>{let h=r.at(r.project(d[0],d[1]).s);return[(d[0]+h.x)/2,(d[1]+h.z)/2]})).smooth(2,3),o=d=>Qr(s.at(d).x),a=Tt(s,196),l=Tt(s,640);Se(i,e.blue,gt(s,[[4.4,-.6],[4.4,-2.6],[-4.4,-2.6],[-4.4,-.6],[4.4,-.6]].reverse(),o,{s0:a,s1:Tt(s,262),step:2,tile:3}));let c=Tt(s,po-mo),u=Tt(s,po+mo);Se(i,e.concDark,gt(s,[[4.4,-.6],[4.4,-1.9],[-4.4,-1.9],[-4.4,-.6],[4.4,-.6]].reverse(),o,{s0:Tt(s,262),s1:c,step:3,tile:3})),Se(i,e.concDark,gt(s,[[4.4,-.6],[4.4,-1.9],[-4.4,-1.9],[-4.4,-.6],[4.4,-.6]].reverse(),o,{s0:u,s1:l,step:3,tile:3})),Se(i,e.concDark,gt(s,[[3.9,-.6],[3.9,-1.2],[-3.9,-1.2],[-3.9,-.6],[3.9,-.6]].reverse(),o,{s0:c,s1:u,step:3,tile:3}));for(let d of[4.5,-4.5])for(let[h,f]of[[a,c],[u,l]])Se(i,e.concDark,gt(s.offset(d,2),[[.15,-.6],[.15,.9],[-.15,.9],[-.15,-.6],[.15,-.6]].reverse(),o,{s0:h,s1:f,step:3,tile:3}));for(let d of kn(s,16,Tt(s,262),l)){if(Math.abs(d.x-po)<mo+3)continue;let h=o(d.s)-2.6;Se(i,e.concDark,bt(8,h-3,1.6,d.x,(h+3)/2,d.z,Tn(d.dx,d.dz)+Math.PI/2))}{let d=Tt(s,po),h=mo,f=o(d),p=4.25,y=s.at(d-h),m=s.at(d+h),g=(m.x-y.x)/(2*h),v=(m.z-y.z)/(2*h),T=v,b=-g,_=(I,A,L)=>new k(y.x+g*2*h*I+T*A,f+L,y.z+v*2*h*I+b*A),M=new k(T,0,b),x=e.archGreen,S=I=>4*I*(1-I),P=I=>.4+6.3*S(I),w=I=>.4+1.5+7.6*S(I),E=16;for(let I of[p,-p]){Se(i,x,Sn(_(-.012,I,-.8),_(1.012,I,-.8),.6,2.4,M)),Se(i,x,Sn(_(-.012,I,.42),_(1.012,I,.42),.85,.1,M));for(let A=0;A<=E*2;A++){let L=A/(E*2);Se(i,x,Sn(_(L,I+Math.sign(I)*.33,-1.95),_(L,I+Math.sign(I)*.33,.35),.12,.08,M))}for(let A=0;A<E;A++){let L=A/E,O=(A+1)/E;Se(i,x,Sn(_(L,I,w(L)),_(O,I,w(O)),.62,.62,M)),Se(i,x,Sn(_(L,I,P(L)),_(O,I,P(O)),.58,.55,M));let[F,H]=A%2?[L,O]:[O,L];Se(i,x,Sn(_(F,I,w(F)-.2),_(H,I,P(H)+.2),.32,.22,M)),A>0&&Se(i,x,Sn(_(L,I,P(L)),_(L,I,w(L)),.36,.26,M)),A>0&&Se(i,x,Sn(_(L,I,.45),_(L,I,P(L)-.2),.22,.18,M))}for(let A of[0,1])Se(i,x,Sn(_(A,I,-.6),_(A,I,w(A)+.3),.8,.9,M))}for(let I=1;I<E;I++){let A=I/E,L=(I+1)/E;P(A)<5.6||(Se(i,x,Sn(_(A,p,w(A)),_(A,-p,w(A)),.4,.45,M.clone().set(g,0,v))),Se(i,x,Sn(_(A,p,P(A)),_(A,-p,P(A)),.3,.35,M.clone().set(g,0,v))),P(L)>=5.6&&(Se(i,x,Sn(_(A,p,w(A)),_(L,-p,w(L)),.2,.18,M.clone().set(g,0,v))),Se(i,x,Sn(_(A,-p,w(A)),_(L,p,w(L)),.2,.18,M.clone().set(g,0,v)))))}for(let I of[3/E,1-3/E]){let A=new k(g,0,v);Se(i,x,Sn(_(I,p,P(I)-.6),_(I,-p,P(I)-.6),.35,1.1,A));for(let L of[p,-p])Se(i,x,Sn(_(I,L,P(I)-2.2),_(I,L-Math.sign(L)*1.6,P(I)-.6),.25,.2,A))}for(let I=0;I<=E;I++){let A=I/E;Se(i,x,Sn(_(A,p,-1.4),_(A,-p,-1.4),.3,1,new k(g,0,v)))}let R=nn("#8f877b",!1);for(let[I,A]of[[0,-1],[1,1]]){let L=_(I,0,0),O=Tn(g,v)+Math.PI/2,F=L.x+g*A*1.6,H=L.z+v*A*1.6;Se(i,R,bt(11.2,f-2.6,4.4,F,(f-2.6)/2,H,O)),Se(i,R,bt(11.8,.5,5,F,f-2.6+.1,H,O))}}for(let d of[n,r])zl(i,e,d,Tt(d,60),Tt(d,640),h=>Qr(d.at(h).x),{detail:!0});{let d=Tt(s,70),h=Tt(s,196);Se(i,e.concDark,gt(s,[[4.4,-.6],[4.4,-1.7],[-4.4,-1.7],[-4.4,-.6],[4.4,-.6]].reverse(),o,{s0:d,s1:h,step:2,tile:3}));for(let f of[4.5,-4.5])Se(i,e.concDark,gt(s.offset(f,2),[[.15,-.6],[.15,.9],[-.15,.9],[-.15,-.6],[.15,-.6]].reverse(),o,{s0:d,s1:h,step:3,tile:3}));for(let f of kn(s,14,d+10,h-4)){let p=o(f.s)-1.7,y=Mn(f.x)-1;p-y>.5&&Se(i,e.concDark,bt(1.4,p-y,1.4,f.x,(p+y)/2,f.z))}}}function _d(i,e,t,n,r,s,o=1.5){let a=t/2,l=(a*a+r*r)/(2*r),c=n+r-l,u=new On;u.moveTo(-i/2,0),u.lineTo(-t/2,0),u.lineTo(-t/2,n),u.absarc(0,c,l,Math.atan2(n-c,-a),Math.atan2(n-c,a),!0),u.lineTo(t/2,0),u.lineTo(i/2,0),u.lineTo(i/2,e),u.lineTo(-i/2,e),u.closePath();let d=new Yn(u,{depth:s,bevelEnabled:!1,curveSegments:12});d.translate(0,0,-s/2);let h=d.attributes.position,f=d.attributes.uv,p=d.attributes.normal;for(let y=0;y<h.count;y++){let m=Math.abs(p.getZ(y));f.setXY(y,(m>.5?h.getX(y):h.getX(y)+h.getZ(y))/o,h.getY(y)/o)}return d}var dn=(i,e,t,n,r)=>(i.rotateY(r),i.translate(e,t,n),i);function S1(i,e,t,n){let r=new Gn(t.chuoN.pts.map(d=>{let h=t.chuoS.at(t.chuoS.project(d[0],d[1]).s);return[(d[0]+h.x)/2,(d[1]+h.z)/2]})).smooth(2,3),s=d=>Mn(r.at(d).x),o=Tt(r,300),a=Tt(r,560),l=nn("#9a9286",!1),c=Qe(2827810,{rough:.8});Se(i,e.brick,gt(r,[[5.2,-.4],[5.2,-1.2],[-5.2,-1.2],[-5.2,-.4],[5.2,-.4]].reverse(),s,{s0:o,s1:a,step:3,tile:4}));let u=10.5;for(let d of kn(r,u,o+u/2,a-u/2)){let h=s(d.s)-1.2,f=Math.min(n(d.x,d.z),h-4)-.3,p=h-f,y=Tn(d.dx,d.dz)+Math.PI/2;for(let m of[5.3,-5.3]){let g=d.x+d.dz*m,v=d.z-d.dx*m;Se(i,e.brick,dn(_d(u,p,7.2,Math.min(p-1,5.4)-3.6,3.6,.9),g,f,v,y)),Se(i,c,dn(new dt(7.2,Math.min(p-1,5.4),.2),g-d.dz*Math.sign(m)*.6,f+Math.min(p-1,5.4)/2,v+d.dx*Math.sign(m)*.6,y)),Se(i,e.brick,dn(new dt(1.2,p,.5),g+d.dx*u/2+d.dz*Math.sign(m)*.35,f+p/2,v+d.dz*u/2-d.dx*Math.sign(m)*.35,y)),Se(i,l,dn(new dt(u,.25,1.1),g,f+Math.min(p-1,5.4)-3.6,v,y)),Se(i,l,dn(new dt(u,.4,1.3),g,h-.1,v,y))}}}function T1(i,e,t){let n=[[299,136],[289,158],[293,162],[301,168],[304,170],[314,147],[311,144],[303,139]],r=0,s=0;for(let _ of n)r+=_[0],s+=_[1];r/=n.length,s/=n.length;let o=-10/26,a=24/26,l=a,c=-o,u=4.9,d=34,h=15,f=Math.atan2(o,a),p=nn("#8a8172",!1),y=nn("#a39b8e",!1),m=(_,M)=>({x:r+o*_+l*M,z:s+a*_+c*M}),g=m(0,0);Se(i,p,dn(new dt(h,1.1,d),g.x,u-.6,g.z,f)),Se(i,Qe(14473940,{map:"asphalt_02",rough:.9}),dn(new dt(h-5,.12,d),g.x,u,g.z,f));let v=24,T=2.6,b=Nt+.4;for(let _ of[-1,1]){let M=_*(h/2-.3),x=m(0,M);Se(i,p,dn(_d(v+6,u-.1-(Nt-.5),v,b-(Nt-.5),T,.6,1.2),x.x,Nt-.5,x.z,f+Math.PI/2));for(let S=0;S<=14;S++){let P=S/14,w=-v/2+v*P,E=b+T*(1-Math.pow(2*P-1,2)),R=m(w,M+_*.05);Se(i,y,dn(new dt(.65,.5,1.9),R.x,E+.25,R.z,f))}for(let S=-d/2+.6;S<=d/2-.6;S+=1.1){let P=m(S,M);Se(i,y,dn(new dt(.3,.8,.3),P.x,u+.4,P.z,f))}{let S=m(0,M);Se(i,y,dn(new dt(.4,.22,d),S.x,u+.9,S.z,f))}for(let S of[-d/2+1,d/2-1]){let P=m(S,M);Se(i,y,dn(new dt(1,1.5,1),P.x,u+.75,P.z,f));let w=new qt(.07,.1,3.4,8);w.translate(P.x,u+1.5+1.7,P.z),Se(i,e.steel,w)}}{let _=[],M=[];for(let P=0;P<=16;P++){let w=P/16,E=-v/2+v*w,R=b+T*(1-Math.pow(2*w-1,2));for(let I of[-h/2+.3,h/2-.3]){let A=m(E,I);_.push(A.x,R,A.z)}}for(let P=0;P<16;P++){let w=P*2;M.push(w,w+2,w+1,w+1,w+2,w+3)}let S=new ht;S.setAttribute("position",new De(_,3)),S.setIndex(M),S.computeVertexNormals(),S.attributes.normal.getY(0)>0&&(S.setIndex(M.map((P,w)=>M[w-w%3+[0,2,1][w%3]])),S.computeVertexNormals()),Se(i,p,S.toNonIndexed())}for(let[_,M]of[[[290,131],[283,154]],[[318,149],[309,175]]]){let x=Math.hypot(M[0]-_[0],M[1]-_[1]),S=(_[0]+M[0])/2,P=(_[1]+M[1])/2,w=Math.atan2(M[0]-_[0],M[1]-_[1]);Se(i,e.blue,dn(new dt(2.6,1.1,x+4),S,4.2,P,w));for(let E of[-1.2,1.2]){let R=new qt(.35,.35,x+4,10);R.rotateX(Math.PI/2),Se(i,e.galv,dn(R,S+Math.cos(w)*E,5.1,P-Math.sin(w)*E,w))}}}function Md(i,e){let t=new At,n=new Map,r=y1(),s=o=>a=>Mn(o.at(a).x);for(let o of[i.chuoN,i.chuoS])zl(n,r,o,Tt(o,-140),Tt(o,560),s(o),{detail:!0});for(let o of[i.sobuA,i.sobuB])zl(n,r,o,Tt(o,-140),Tt(o,62),s(o));if(b1(n,r,i,t),i.platforms.find(a=>a.some(l=>l[1]<10))){let l=i.sobuB.at(Tt(i.sobuB,45)),c=i.chuoS.at(Tt(i.chuoS,45)),u=(l.z+c.z)/2,d=i.chuoS.dir(Tt(i.chuoS,45)),h=Tn(d.dx,d.dz),f=tn(128,128,(_,M,x)=>{_.fillStyle="#e7e5de",_.fillRect(0,0,M,x);for(let S=0;S<x;S+=8)_.fillStyle="rgba(0,0,0,.18)",_.fillRect(0,S,M,1.5),_.fillStyle="rgba(255,255,255,.3)",_.fillRect(0,S+2,M,1);Zt(_,M,x,{streaks:.6,stains:.4,seed:91})},{repeat:!0,rough:.85}),p=9.2,y=9,m=6,g=2.1,v=new dt(m,p,y),T=v.attributes.position,b=v.attributes.uv;for(let _=0;_<T.count;_++)b.setXY(_,(T.getX(_)+T.getZ(_))/4.2,T.getY(_)/3.1);Se(n,f,dn(v,45,jt+p/2,u,h));for(let _ of[-m/2,m/2]){let M=_<0?[_,0,y/2,_,0,-y/2,_,g,0]:[_,0,-y/2,_,0,y/2,_,g,0],x=new ht;x.setAttribute("position",new De(M,3)),x.computeVertexNormals(),x.setAttribute("uv",new De([0,0,y/4.2,0,y/8.4,g/3.1],2)),Se(n,f,dn(x,45,jt+p,u,h))}{let _=Qe(10132632,{rough:.55,metal:.3}),M=Math.atan2(g,y/2),x=Math.hypot(g,y/2)+.35;for(let S of[-1,1]){let P=new dt(m+.5,.08,x);P.translate(0,.06,S*x/2),P.rotateX(S*M),P.translate(0,g,0),Se(n,_,dn(P,45,jt+p,u,h))}}}Du(n,r,[i.chuoN,i.sobuA,i.sobuB,i.chuoS],Tt(i.chuoN,-130),Tt(i.chuoN,62),o=>Mn(o),48,i.chuoN,"beam"),Du(n,r,[i.chuoN,i.chuoS],Tt(i.chuoN,100),Tt(i.chuoN,520),o=>Mn(o),50,i.chuoN,"beam"),Du(n,r,[i.sobuA,i.sobuB],Tt(i.sobuA,100),Tt(i.sobuA,600),bd,50,i.sobuA,"beam"),_1(n,r,i,e),M1(n,r,i),S1(n,r,i,e),T1(n,r,i);{let o=Ol(i),a=i.riverS.offset(f=>-(o(f)+.3),1),l=a.project(-30,8).s,c=a.project(210,110).s,u=Qe(4016964,{rough:.6,metal:.35}),d=f=>Mn(a.at(f).x)-.55;Se(n,r.concDark,gt(a,[[.2,0],[.2,.35],[-.2,.35],[-.2,0]],d,{s0:l,s1:c,step:3,tile:2}));for(let f of[1.15,.75])Se(n,u,gt(a,[[.03,f-.03],[.03,f+.03],[-.03,f+.03],[-.03,f-.03]],d,{s0:l,s1:c,step:3}));for(let f of kn(a,1.8,l,c))Se(n,u,bt(.05,1.15,.05,f.x,d(f.s)+.35+.4,f.z));let h=Qe(9212047,{rough:.45,metal:.55});for(let f of kn(a,44,l+10,c)){let p=d(f.s),y=new qt(.16,.2,8.6,10);y.translate(f.x,p+4.3,f.z),Se(n,h,y),Se(n,r.concDark,bt(.9,.6,.9,f.x,p+.2,f.z));let m=i.chuoN.at(i.chuoN.project(f.x,f.z).s);Se(n,h,oi(new k(f.x,p+7.2,f.z),new k(m.x,p+7.2,m.z),.06,6)),Se(n,h,oi(new k(f.x,p+5.8,f.z),new k(m.x,p+7.1,m.z),.04,5)),Se(n,r.galv,bt(.5,.5,.4,f.x,p+2.2,f.z))}}for(let[o,a]of n)Kn(t,o,a,800);return t.traverse(o=>{o instanceof rt&&(o.castShadow=!0,o.receiveShadow=!0)}),t}var Nu=["flats","office","tile","panel","old","hotel","grid","band"],Sd={flats:[3.4,3],office:[3.2,3.9],tile:[2.7,3.3],panel:[3,3.1],old:[2.6,3.1],hotel:[2.9,3.05],grid:[3.2,3.8],band:[3.6,3.5]},w1={flats:{lit:.06,blind:.55,depth:1.4},office:{lit:.3,blind:.35,depth:2},tile:{lit:.12,blind:.4,depth:1.3},panel:{lit:.1,blind:.5,depth:1.4},old:{lit:.12,blind:.45,depth:1.3},hotel:{lit:.14,blind:.7,depth:1.6},grid:{lit:.28,blind:.3,depth:2},band:{lit:.22,blind:.4,depth:1.8}},$e=512,ke=$e/4;function Td(i,e){let t=document.createElement("canvas");t.width=t.height=$e;let n=document.createElement("canvas");n.width=n.height=$e;let r=t.getContext("2d"),s=n.getContext("2d"),o=It(e);s.fillStyle="#fff",s.fillRect(0,0,$e,$e);let a=(p,y,m,g)=>{let v=o(),T=r.createLinearGradient(0,y,0,y+g);T.addColorStop(0,`rgb(${120+v*30|0},${130+v*30|0},${140+v*28|0})`),T.addColorStop(1,`rgb(${92+v*26|0},${100+v*26|0},${108+v*24|0})`),r.fillStyle=T,r.fillRect(p,y,m,g),o()<.4&&(r.fillStyle=`rgba(232,228,216,${.5+o()*.3})`,r.fillRect(p,y,m,g*(.15+o()*.5))),s.fillStyle="#000",s.fillRect(p,y,m,g)},l=(p,y,m,g,v)=>{r.fillStyle=v,r.fillRect(p,y,m,g),s.fillStyle="#fff",s.fillRect(p,y,m,g)},c=(p,y)=>{for(let m=0;m<p;m++)r.fillStyle=`rgba(${o()<.5?"0,0,0":"255,255,255"},${o()*y})`,r.fillRect(o()*$e,o()*$e,2,2)},u=o()<.5?"#b4b8bb":"#8a8e90";if(i==="flats"){r.fillStyle="#ebe8e1",r.fillRect(0,0,$e,$e),c(1200,.03);let p=e%2===0;for(let y=0;y<4;y++){let m=y*ke;r.fillStyle="#7d8288",r.fillRect(0,m+8,$e,ke-44);for(let g=0;g<4;g++){let v=g*ke;a(v+12,m+14,ke-24,ke-62),l(v+ke/2-2,m+14,4,ke-62,u),l(v+12,m+12,ke-24,3,u),l(v,m+8,7,ke-40,"#d9d6ce")}if(p){r.fillStyle="rgba(168,184,196,.85)",r.fillRect(0,m+ke-38,$e,32);for(let g=0;g<8;g++)r.fillStyle="#c8ccd0",r.fillRect(g*ke/2,m+ke-38,2,32);r.fillStyle="#d4d8dc",r.fillRect(0,m+ke-40,$e,4)}else{r.fillStyle="#f2f0ea",r.fillRect(0,m+ke-38,$e,32),r.fillStyle="rgba(0,0,0,.06)";for(let g=0;g<4;g++)r.fillRect(g*ke,m+ke-38,1.5,32)}r.fillStyle="rgba(0,0,0,.2)",r.fillRect(0,m+ke-38,$e,3),r.fillStyle="rgba(0,0,0,.28)",r.fillRect(0,m+ke-5,$e,5);for(let g=0;g<4;g++)o()<.5&&(r.fillStyle="#d2d0c8",r.fillRect(g*ke+ke-48,m+ke-60,34,22),r.fillStyle="#9a9892",r.fillRect(g*ke+ke-44,m+ke-56,14,14))}}else if(i==="office"){r.fillStyle="#e2e0da",r.fillRect(0,0,$e,$e),c(1e3,.03);for(let p=0;p<4;p++){let y=p*ke,m=y+ke*.3,g=ke*.5;for(let v=0;v<16;v++)r.fillStyle="rgba(0,0,0,.07)",r.fillRect(v*ke/4,y,1.5,m-y-4),r.fillRect(v*ke/4,m+g+4,1.5,y+ke-m-g-4);l(0,m-4,$e,g+8,u);for(let v=0;v<8;v++)a(v*ke/2+3,m+2,ke/2-6,g-4);r.fillStyle="rgba(0,0,0,.25)",r.fillRect(0,m-4,$e,4),r.fillStyle="rgba(255,255,255,.3)",r.fillRect(0,m+g+4,$e,3)}}else if(i==="tile"){r.fillStyle="#d6ccba",r.fillRect(0,0,$e,$e);for(let p=0;p<$e;p+=4)r.fillStyle="rgba(0,0,0,.06)",r.fillRect(0,p,$e,1);for(let p=0;p<$e;p+=4)for(let y=p/4%2*5;y<$e;y+=10)r.fillStyle="rgba(0,0,0,.035)",r.fillRect(y,p,1,4);for(let p=0;p<3e3;p++){let y=o();r.fillStyle=`rgba(${y<.5?"90,70,50":"255,250,240"},${o()*.06})`,r.fillRect(o()*$e,(o()*$e/4|0)*4,9,3)}for(let p=0;p<4;p++){let y=p*ke,m=y+ke*.26,g=ke*.5;for(let v=0;v<4;v++){let T=ke*.7,b=v*ke+(ke-T)/2;l(b-4,m-4,T+8,g+8,u),a(b,m,T/2-2,g*.78),a(b+T/2+2,m,T/2-2,g*.78),a(b,m+g*.82,T,g*.18),r.fillStyle="rgba(20,22,24,.4)",r.fillRect(b,m,T,5),r.fillStyle="#c8bca6",r.fillRect(b-8,m+g+4,T+16,6)}}}else if(i==="panel"){r.fillStyle="#e4e2e6",r.fillRect(0,0,$e,$e),c(1500,.035);for(let p=0;p<$e;p+=ke/2)r.fillStyle="rgba(0,0,0,.09)",r.fillRect(p,0,1.5,$e);for(let p=0;p<$e;p+=ke/2)r.fillStyle="rgba(0,0,0,.08)",r.fillRect(0,p,$e,1.5);for(let p=0;p<4;p++){let y=p*ke;for(let m=0;m<4;m++){let g=1+(o()<.6?1:0);for(let v=0;v<g;v++){let T=ke*(.14+o()*.06),b=m*ke+ke*(g===1?.43:.18+v*.46)+(o()-.5)*6,_=y+ke*.16,M=ke*.68;l(b-3,_-3,T+6,M+6,u),a(b,_,T,M),r.fillStyle="rgba(20,22,24,.35)",r.fillRect(b,_,T,6)}}}}else if(i==="old"){r.fillStyle="#d8d2c6",r.fillRect(0,0,$e,$e),c(2500,.05);for(let p=0;p<4;p++){let y=p*ke;for(let m=0;m<4;m++){if(o()<.08)continue;let g=ke*(.5+o()*.15),v=m*ke+(ke-g)/2,T=y+ke*.24,b=ke*.48;if(l(v-4,T-4,g+8,b+8,u),a(v,T,g/2-1.5,b),a(v+g/2+1.5,T,g/2-1.5,b),r.fillStyle="rgba(20,22,24,.45)",r.fillRect(v,T,g,b*.14),r.fillStyle="rgba(255,255,255,.35)",r.fillRect(v-6,T+b+4,g+12,4),o()<.35&&(r.fillStyle="#c4c3bd",r.fillRect(v+g+8,T+b*.55,30,20),r.fillStyle="#8a8985",r.fillRect(v+g+10,T+b*.55+4,12,12)),o()<.35){let _=r.createLinearGradient(0,T+b,0,T+b+44);_.addColorStop(0,"rgba(70,66,60,.16)"),_.addColorStop(1,"rgba(70,66,60,0)"),r.fillStyle=_,r.fillRect(v+o()*g,T+b+8,2.5,44)}}r.fillStyle="rgba(60,55,50,.12)",r.fillRect(0,y+ke-5,$e,5)}}else if(i==="hotel"){r.fillStyle="#f0efea",r.fillRect(0,0,$e,$e),c(900,.025);for(let p=0;p<4;p++){let y=p*ke;for(let m=0;m<4;m++){let g=ke*.42,v=m*ke+(ke-g)/2,T=y+ke*.3,b=ke*.42;l(v-3,T-3,g+6,b+6,"#c0c2c4"),a(v,T,g,b),r.fillStyle="rgba(20,22,24,.35)",r.fillRect(v,T,g,5),r.fillRect(v,T,4,b)}}for(let p=0;p<=4;p+=2)r.fillStyle="rgba(0,0,0,.08)",r.fillRect(p*ke-3,0,6,$e)}else if(i==="grid"){r.fillStyle="#d4d6d8",r.fillRect(0,0,$e,$e),c(1200,.04);for(let p=0;p<4;p++)for(let y=0;y<4;y++){let m=y*ke,g=p*ke;a(m+16,g+14,ke-32,ke-40),l(m+ke/2-2,g+14,4,ke-40,"#6a6e72"),r.fillStyle="rgba(0,0,0,.4)",r.fillRect(m+16,g+14,ke-32,6),r.fillRect(m+16,g+14,5,ke-40),r.fillStyle="rgba(255,255,255,.15)",r.fillRect(m+12,g+ke-26,ke-24,4)}}else{r.fillStyle="#eeeeec",r.fillRect(0,0,$e,$e),c(800,.025);for(let p=0;p<4;p++){let y=p*ke,m=y+ke*.22,g=ke*.6;for(let v=0;v<12;v++)a(v*$e/12+2,m,$e/12-4,g);for(let v=0;v<=12;v++)l(v*$e/12-2,m,4,g,"#9ea4a8");r.fillStyle="rgba(0,0,0,.3)",r.fillRect(0,m,$e,8),r.fillStyle="#f6f6f4",r.fillRect(0,y+ke-14,$e,10),r.fillStyle="rgba(0,0,0,.25)",r.fillRect(0,y+ke-4,$e,4)}}Zt(r,$e,$e,{streaks:i==="old"?.25:i==="tile"?.12:.05,stains:i==="old"?.15:.03,cracks:0,seed:e+3});let d=r.getImageData(0,0,$e,$e),h=s.getImageData(0,0,$e,$e).data;for(let p=0;p<$e*$e;p++)d.data[p*4+3]=128+(h[p*4]>>1);r.putImageData(d,0,0);let f=new Un(t);return f.colorSpace=Ut,f.wrapS=f.wrapT=Gt,f.anisotropy=8,f.name="win:"+i+e,f.premultiplyAlpha=!1,f}function wd(i){let e=w1[i];return{winBays:4,winStoreys:4,winLit:e.lit,winBlind:e.blind,winDepth:e.depth}}function Lu(i){let e=0;for(let t=0;t<i.length-1;t++)e+=i[t][0]*i[t+1][1]-i[t+1][0]*i[t][1];return e/2}var Be=(i,e,t=0)=>Math.abs(Math.sin(i*12.9898+e*78.233+t*37.719)*43758.5453)%1;function Uu(i,e,t,n,r){let s=i.slice(0,-1),o=[],a=l=>(l[0]-e)*n+(l[1]-t)*r;for(let l=0;l<s.length;l++){let c=s[l],u=s[(l+1)%s.length],d=a(c),h=a(u);if(d>=0&&o.push(c),d>=0!=h>=0){let f=d/(d-h);o.push([c[0]+(u[0]-c[0])*f,c[1]+(u[1]-c[1])*f])}}return o.length<3?null:(o.push(o[0]),o)}var ts=[];function A1(i,e){let t=i.g,n=1e9,r=-1e9;for(let u of t){let d=u[0]*e.tx+u[1]*e.tz;n=Math.min(n,d),r=Math.max(r,d)}if(r-n<8.5)return[i];let s=(()=>{let u=7,d=i.key??String(i.id);for(let h=0;h<d.length;h++)u=u*31+d.charCodeAt(h)|0;return u})(),o=[n],a=n,l=0;for(;;){let u=4.5+3*Be(s*.013,l++,140);if(a+u>r-4)break;a+=u,o.push(a)}o.push(r);let c=[];for(let u=0;u<o.length-1;u++){let d=t;if(d=Uu(d,e.tx*o[u],e.tz*o[u],e.tx,e.tz),!d||(d=Uu(d,e.tx*o[u+1],e.tz*o[u+1],-e.tx,-e.tz),!d))continue;let h=Be(s*.017,u,141),f=3.05,p=i.h??10,y=Math.max(6.6,Math.min(p+3.2,p+(h<.3?-f:h<.75?0:h<.92?f:-2*f)));c.push({...i,key:(i.key??"o"+i.id)+"#"+u,g:d,h:y})}return c}function E1(){let i=document.createElement("canvas");i.width=512,i.height=256;let e=i.getContext("2d"),t=It(77),n=["#f2f0ea","#b8312a","#1f4f8a","#e8c330","#2f6a3c","#eeeeee","#d8641f","#3a3a3a"];for(let o=0;o<8;o++){let a=o*64;e.fillStyle=n[o],e.fillRect(a+3,2,58,252),e.strokeStyle="rgba(0,0,0,.4)",e.lineWidth=3,e.strokeRect(a+4,3,56,250);let l=o===0||o===5||o===3?"#2a2a2a":"#f4f2ea";e.fillStyle=l;for(let c=18;c<236;c+=30){let u=3+Math.floor(t()*4);for(let d=0;d<u;d++)t()<.5?e.fillRect(a+14+t()*24,c+t()*18,14+t()*14,3):e.fillRect(a+16+t()*28,c+t()*6,3,10+t()*14)}}let r=new Un(i);r.colorSpace=Ut;let s=new Vt({map:r,roughness:.6,side:Yt});return s.userData.weather=.15,s}function R1(){let t=document.createElement("canvas");t.width=512,t.height=384;let n=t.getContext("2d"),r=It(303),s=["#b8312a","#1f4f8a","#2f6a3c","#e8c330","#3a3a3a","#d8641f","#f2f0ea","#6a3a6a"],o=c=>(2-c)*128;{let c=o(0);n.fillStyle="#c8c6c0",n.fillRect(0,c,512,128);for(let u=0;u<4;u++){let d=u*128,h=s[Math.floor(r()*s.length)];n.fillStyle=h,n.fillRect(d+2,c+2,124,22),n.fillStyle=h==="#f2f0ea"||h==="#e8c330"?"#2a2a2a":"#f4f2ea";for(let p=0;p<5+r()*4;p++)n.fillRect(d+10+p*12+r()*3,c+7,8,3),n.fillRect(d+12+p*12,c+9+r()*4,3,8);let f=n.createLinearGradient(0,c+30,0,c+128);f.addColorStop(0,"#8c867a"),f.addColorStop(1,"#5a564e"),n.fillStyle=f,n.fillRect(d+6,c+34,116,90);for(let p=0;p<14;p++)n.fillStyle=`hsl(${r()*360|0},${30+r()*40|0}%,${45+r()*30|0}%)`,n.fillRect(d+10+r()*100,c+60+r()*50,6+r()*10,8+r()*14);if(n.fillStyle="rgba(255,245,225,.5)",n.fillRect(d+6,c+34,116,5),r()<.5){n.fillStyle=h;for(let p=0;p<8;p++)n.fillStyle=p%2?h:"#f2f0ea",n.fillRect(d+6+p*14.5,c+24,14.5,10)}n.fillStyle="#b0b2b4",n.fillRect(d+62,c+34,3,90),n.fillStyle="rgba(255,255,255,.12)",n.fillRect(d+8,c+36,40,86)}}{let c=o(1);n.fillStyle="#c4c8cc",n.fillRect(0,c,512,128);for(let u=0;u<8;u++){let d=u*64,h=n.createLinearGradient(0,c+10,0,c+128);h.addColorStop(0,"#5a5e60"),h.addColorStop(.5,"#8a8274"),h.addColorStop(1,"#4a4844"),n.fillStyle=h,n.fillRect(d+3,c+10,58,116),n.fillStyle="rgba(255,240,210,.55)",n.fillRect(d+3,c+10,58,6),r()<.5&&(n.fillStyle=`rgba(${180+r()*60|0},${170+r()*50|0},${150+r()*40|0},.5)`,n.fillRect(d+8+r()*20,c+70+r()*20,20+r()*20,30)),n.fillStyle="rgba(255,255,255,.12)",n.fillRect(d+3,c+10,58*.4,116)}n.fillStyle="#d0d4d8",n.fillRect(0,c,512,10)}{let c=o(2);n.fillStyle="#b4b2ac",n.fillRect(0,c,512,128);for(let u=0;u<4;u++){let d=u*128,h=r();if(h<.5){n.fillStyle="#a8aaac",n.fillRect(d+6,c+20,116,108);for(let f=c+20;f<c+128;f+=4)n.fillStyle="rgba(0,0,0,.12)",n.fillRect(d+6,f,116,1.5)}else if(h<.8)n.fillStyle="#3a3c3e",n.fillRect(d+40,c+30,44,98),n.fillStyle="#8a8c8e",n.fillRect(d+44,c+34,36,90);else{n.fillStyle="#e8e8e4",n.fillRect(d+30,c+40,34,88),n.fillStyle="#3a6aa8",n.fillRect(d+33,c+44,28,40);for(let f=0;f<6;f++)n.fillStyle=`hsl(${r()*360|0},60%,55%)`,n.fillRect(d+35+f%3*8,c+48+Math.floor(f/3)*14,6,10)}n.fillStyle="rgba(0,0,0,.25)",n.fillRect(d,c+12,128,4)}}let a=new Un(t);a.colorSpace=Ut,a.wrapS=Gt,a.anisotropy=8;let l=new Vt({map:a,roughness:.3,metalness:.05,emissive:new He(.2,.18,.15),emissiveMap:a});return l.name="lobby",l.userData.weather=0,l}function C1(i,e){let n=document.createElement("canvas");n.width=512,n.height=512;let r=n.getContext("2d"),s=It(e),o=512,a=512,l=a/4,c=()=>{let d=s();return d<.2?`rgb(${160+s()*25|0},${166+s()*25|0},${172+s()*25|0})`:`rgb(${108+d*30|0},${116+d*30|0},${124+d*30|0})`};if(i==="glass"){r.fillStyle="#38434b",r.fillRect(0,0,o,a);for(let d=0;d<4;d++)for(let h=0;h<8;h++){let f=h*o/8,p=d*l,y=s();r.fillStyle=`rgb(${52+y*8|0},${63+y*8|0},${72+y*9|0})`,r.fillRect(f+2,p+3,o/8-4,l-6),s()<.015&&(r.fillStyle="rgba(120,124,120,.25)",r.fillRect(f+2,p+3,o/8-4,(l-6)*(.3+s()*.5)))}for(let d=0;d<4;d++)r.fillStyle="rgb(112,122,128)",r.fillRect(0,d*l+l-9,o,7);for(let d=0;d<=8;d++)r.fillStyle="rgba(150,158,164,.5)",r.fillRect(d*o/8-1,0,2,a)}else if(i==="wood"){let d=e%3===0;if(r.fillStyle="#ddd6c8",r.fillRect(0,0,o,a),d)for(let h=0;h<o;h+=6)r.fillStyle="rgba(0,0,0,.08)",r.fillRect(h,0,2,a),r.fillStyle="rgba(255,255,255,.08)",r.fillRect(h+3,0,1,a);else for(let h=0;h<2500;h++)r.fillStyle=`rgba(${s()<.5?"0,0,0":"255,255,255"},${s()*.06})`,r.fillRect(s()*o,s()*a,3,3);for(let h=0;h<4;h++){let f=h*l;for(let p=0;p<4;p++){let y=p*o/4,m=s();if(m<.35){let g=o/4*.6,v=y+(o/4-g)/2,T=f+l*.3,b=l*.35;r.fillStyle="#b4b6b4",r.fillRect(v-3,T-3,g+6,b+6),r.fillStyle=s()<.5?"#c8ccc8":"#8e969c",r.fillRect(v,T,g,b),r.fillStyle="#a2a4a2",r.fillRect(v+g/2-1.5,T,3,b);for(let M=v+6;M<v+g;M+=8)r.fillStyle="rgba(90,90,88,.5)",r.fillRect(M,T,1.5,b);let _=r.createLinearGradient(0,T+b,0,T+b+50);_.addColorStop(0,"rgba(60,56,50,.22)"),_.addColorStop(1,"rgba(60,56,50,0)"),r.fillStyle=_,r.fillRect(v+s()*g,T+b+4,3,50)}else if(m<.6){let g=o/4*.7,v=y+(o/4-g)/2,T=f+l*.12,b=l*.72;r.fillStyle="#a8aaa8",r.fillRect(v-3,T-3,g+6,b+6),r.fillStyle="#6e767c",r.fillRect(v,T,g,b),s()<.6&&(r.fillStyle="rgba(225,220,205,.85)",r.fillRect(v,T,g*.5,b)),r.fillStyle="#9a9c9a",r.fillRect(v+g/2-1.5,T,3,b)}else m<.7&&(r.fillStyle="#8a8c8a",r.fillRect(y+o/8-8,f+l*.3,16,16))}r.fillStyle="rgba(50,46,40,.18)",r.fillRect(0,f+l-4,o,4)}Zt(r,o,a,{streaks:.35,stains:.22,cracks:d?0:.15,seed:e+3})}else{let d=i==="tile"?"#d8cfbe":i==="old"?"#d2ccbf":i==="flats"?"#e6e3dc":"#dcd9d2";if(r.fillStyle=d,r.fillRect(0,0,o,a),i==="tile"||i==="old")for(let h=0;h<a;h+=6)r.fillStyle="rgba(0,0,0,.05)",r.fillRect(0,h,o,1);for(let h=0;h<1500;h++)r.fillStyle=`rgba(${s()<.5?"0,0,0":"255,255,255"},${s()*.025})`,r.fillRect(s()*o,s()*a,2,2);for(let h=0;h<4;h++){let f=h*l;if(i==="flats"){r.fillStyle="#8c9196",r.fillRect(0,f+6,o,l-40);for(let p=0;p<4;p++){let y=p*o/4;r.fillStyle=c(),r.fillRect(y+14,f+12,o/4-28,l-56),r.fillStyle="rgba(230,230,225,.8)",r.fillRect(y+o/8-2,f+12,4,l-56),s()<.35&&(r.fillStyle="rgba(235,230,215,.85)",r.fillRect(y+14,f+12,(o/4-28)*.5,l-56)),r.fillStyle="#d9d6ce",r.fillRect(y,f+6,6,l-40)}if(e%2===0){r.fillStyle="rgba(176,192,204,.8)",r.fillRect(0,f+l-36,o,32);for(let p=0;p<8;p++)r.fillStyle="rgba(200,206,210,.9)",r.fillRect(p*o/8,f+l-36,2,32);r.fillStyle="#d4d8dc",r.fillRect(0,f+l-38,o,4)}else r.fillStyle="#f0eee8",r.fillRect(0,f+l-36,o,32);r.fillStyle="rgba(0,0,0,.18)",r.fillRect(0,f+l-36,o,3),r.fillStyle="rgba(0,0,0,.25)",r.fillRect(0,f+l-4,o,4);for(let p=0;p<4;p++)s()<.5&&(r.fillStyle="#cfcdc6",r.fillRect(p*o/4+o/4-46,f+l-58,34,22))}else if(i==="office"){let p=f+l*.28,y=l*.5;r.fillStyle="#b8bdc2",r.fillRect(0,p-3,o,y+6);for(let m=0;m<16;m++)r.fillStyle="rgba(0,0,0,.07)",r.fillRect(m*o/16,f,1.5,p-f-3),r.fillRect(m*o/16,p+y+3,1.5,f+l-p-y-3);r.fillStyle="rgba(0,0,0,.06)",r.fillRect(0,f+(p-f)*.5,o,1.5),r.fillStyle="rgba(20,22,24,.4)",r.fillRect(0,p-3,o,8);for(let m=0;m<8;m++)r.fillStyle=c(),r.fillRect(m*o/8+3,p+5,o/8-6,y-5),s()<.3&&(r.fillStyle="rgba(235,232,222,.75)",r.fillRect(m*o/8+3,p,o/8-6,y*(.15+s()*.5)));r.fillStyle="rgba(255,255,255,.12)",r.fillRect(0,p,o,4),r.fillStyle="rgba(60,55,50,.15)",r.fillRect(0,f+l-5,o,5)}else{for(let p=0;p<4;p++){if(i==="old"&&s()<.1)continue;let y=o/4*.58,m=p*o/4+(o/4-y)/2,g=f+l*.24,v=l*.48;if(r.fillStyle="#a9aca9",r.fillRect(m-4,g-4,y+8,v+8),r.fillStyle=c(),r.fillRect(m,g,y,v),r.fillStyle="#b9bcba",r.fillRect(m+y/2-2,g,4,v),r.fillStyle="rgba(20,22,24,.45)",r.fillRect(m,g,y,v*.16),r.fillRect(m,g,y*.06,v),r.fillStyle="rgba(255,255,255,.35)",r.fillRect(m-5,g+v+4,y+10,4),s()<.3&&(r.fillStyle="rgba(235,230,215,.8)",r.fillRect(m,g,y,v*(.2+s()*.5))),s()<.35)r.fillStyle="#c4c3bd",r.fillRect(m+y+8,g+v*.55,30,20),r.fillStyle="#8a8985",r.fillRect(m+y+10,g+v*.55+4,12,12);else if(s()<.25){r.fillStyle="#c9ccce",r.fillRect(m+y+8,g+v*.2,26,v*.7);for(let T=0;T<v*.7;T+=5)r.fillStyle="rgba(60,62,64,.35)",r.fillRect(m+y+8,g+v*.2+T,26,2)}if(i==="old"&&s()<.3){let T=r.createLinearGradient(0,g+v,0,g+v+40);T.addColorStop(0,"rgba(70,68,64,.12)"),T.addColorStop(1,"rgba(70,68,64,0)"),r.fillStyle=T,r.fillRect(m+s()*y,g+v+8,2,40)}}r.fillStyle="rgba(60,55,50,.12)",r.fillRect(0,f+l-5,o,5)}}Zt(r,o,a,{streaks:i==="old"?.25:.08,stains:i==="old"?.15:.04,cracks:0,seed:e+3})}let u=new Un(n);return u.colorSpace=Ut,u.wrapS=u.wrapT=Gt,u.anisotropy=8,u}var P1={glass:[6259844,10269880,12635348,8033960,9085112,5207156,12109004,6851216],office:[14210768,12632771,11843770,13682874,10659498,13025460,12371148,9343636,10261126],flats:[14867661,13944494,12760220,14339768,11707020,9863274,13288118,12634320,9073764,12099724],old:[13944492,12629148,11840670,14208178,10655364,12496534,11975356,10128508,9341574],wood:[14735560,13682876,15525594,11839640,12893876,11048064,14471356,12365984],tile:[13417632,12232330,11179130,13943464,9864306,12759710,11707540,9204322,10783350],panel:[14210778,13289678,12500162,14473424,12106944,13618114,11052724],hotel:[15526630,14868698,14211804,15131352,13488079],grid:[9080466,7238262,10131604,6053988,11053736,8025192],band:[15790318,14869734,14080732,15394526]},Ad=[10257778,9073764,8022106,11049094,11839120,9342088,10657946,8157814,12629668,7234138,12104358,9732204],I1={"13101-bldg-9607":{fins:4869716},"13101-bldg-9349":{kind:"panel",tone:4608620},"13101-bldg-8475":{kind:"grid",tone:6975090},"13101-bldg-8174":{kind:"grid",tone:5922402},"13101-bldg-9348":{kind:"grid",tone:7369848},"13101-bldg-8372":{kind:"hotel",tone:15921386},"13101-bldg-9230":{kind:"office",tone:13159116},"13101-bldg-9019":{kind:"office",tone:12370114},"13101-bldg-9315":{kind:"flats",tone:14997700},"13101-bldg-9265":{kind:"flats",tone:14471356},"13101-bldg-9016":{kind:"flats",tone:10124388},"13101-bldg-11664":{kind:"band",tone:15132386},"13101-bldg-11666":{kind:"office",tone:14079698},"13105-bldg-35587":{kind:"old",tone:10521208},"13105-bldg-42":{kind:"old",tone:14734524},"13105-bldg-66002":{kind:"tile",tone:14207148},"13101-bldg-9438":{kind:"old",tone:13945526},"13101-bldg-9380":{kind:"tile",tone:13417634}};function Ed(i,e,t,n){let r={};for(let v of["glass","wood",...Nu])for(let T=0;T<3;T++)r[v+T]=[];let s=[],o=[],a=[];ts.length=0;let l=[],c=[],u=i.filter(v=>v.part),d=new Set,h=(v,T)=>{let b=!1;for(let _=0,M=T.length-1;_<T.length;M=_++){let x=T[_],S=T[M];x[1]>v[1]!=S[1]>v[1]&&v[0]<(S[0]-x[0])*(v[1]-x[1])/(S[1]-x[1])+x[0]&&(b=!b)}return b};for(let v of u){let T=0,b=0;for(let _ of v.g)T+=_[0],b+=_[1];T/=v.g.length,b/=v.g.length;for(let _ of i)!_.part&&Math.abs(_.g[0][0]-T)<300&&Math.abs(_.g[0][1]-b)<300&&h([T,b],_.g)&&d.add(_.id)}if(n.riverside){let v=[];for(let T of i){if(T.part||T.key==="13105-bldg-35587"){v.push(T);continue}let b=0,_=0;for(let x of T.g)b+=x[0],_+=x[1];b/=T.g.length,_/=T.g.length;let M=n.riverside(b,_);M&&(T.h??0)<20?v.push(...A1(T,M)):v.push(T)}i=v}let f=new He,p=0;for(let v of i){if(!v.part&&d.has(v.id))continue;let T=v.g;if(T.length<4)continue;let b=0,_=0;for(let fe of T)b+=fe[0],_+=fe[1];b/=T.length,_/=T.length;let M=Math.hypot(b,_);if(M>n.radius||!n.keep(b,_)||t(b,_))continue;let x=Math.abs(Lu(T));if(x<8)continue;let S=T.map(fe=>e.height(fe[0],fe[1])).sort((fe,pe)=>fe-pe),P=S[Math.floor(S.length/4)],w=v.key?(()=>{let fe=7;for(let pe=0;pe<v.key.length;pe++)fe=fe*31+v.key.charCodeAt(pe)|0;return fe})():0,E=v.key?w*.0137:b,R=v.key?w*.0071:_,I=Be(E,R),A=v.h??(v.lv?v.lv*3.35+1.2:0);A||(A=(x<60?2+Math.floor(I*3):x<250?3+Math.floor(I*5):x<900?5+Math.floor(I*6):6+Math.floor(I*7))*3.3+1);let L=v.mh??(v.ml?v.ml*3.35:0);if(A-L<1)continue;let O=A<20&&x<420?n.riverside?.(b,_)??null:null,F=!!O&&!v.key?.startsWith("13105-bldg-35587"),H=Be(E,R,142)<.42?"old":Be(E,R,143)<.4?"tile":Be(E,R,144)<.6||A>10.5?"flats":"wood";F&&H==="wood"&&(A=Math.min(10,Math.max(6,A)));let q=v.key==="13101-bldg-7903",j=fe=>{let pe=0;for(let[te,U]of fe)if(pe+=U,I<pe)return te;return fe[fe.length-1][0]},he=v.key?I1[v.key]:void 0,ne=he?.kind??(q?"office":F?H:A>55||A>35&&x>1500?"glass":A>24?j([["office",.28],["band",.18],["grid",.14],["flats",.24],["tile",.16]]):x<200?j([["old",.42],["tile",.25],["flats",.15],["hotel",.18]]):j([["office",.2],["tile",.2],["flats",.2],["old",.15],["panel",.1],["hotel",.1],["grid",.05]])),z=T.slice(0,-1);Lu(T)<0&&(z=[...z].reverse());let xe=Math.floor(Be(E,R,8)*3),_e=ne==="glass"?[1.6,3.9]:ne==="wood"?[2.6,3.1]:Sd[ne],Ae=_e[1]*(ne==="glass"?1:.96+.08*Be(E,R,6)),be=_e[0]*(ne==="glass"?1:.92+.16*Be(E,R,5)),Le=Math.floor(Be(E,R,4)*4)/4,Xe=P1[ne],ze=Xe[Math.floor(Be(E,R,2)*Xe.length)],We={"13101-bldg-8611":5603466,"13101-bldg-11322":6069432,"13101-bldg-9067":12374232,"13101-bldg-9607":3159096,"13101-bldg-9346":3422268};ne==="glass"&&v.key&&We[v.key]!==void 0&&(ze=We[v.key]),he?.tone!==void 0&&(ze=he.tone),F&&(ze=Ad[Math.floor(Be(E,R,145)*Ad.length)]),q&&(ze=15131870),f.setHex(ze).lerp(new He(11052188),.1*Be(E,R,3)),ne!=="glass"&&!F&&he?.tone===void 0&&!q&&f.multiplyScalar(.86+.08*Be(E,R,171)),ne==="wood"&&f.lerp(new He(9078139),.12+.2*Be(E,R,3));let it=new He(ne==="glass"?5593178:7828332).multiplyScalar(.8+.3*Be(b,_,4)),ee=P+A,Me=P+L-(L>0?0:.5),we=(fe,pe,te,U=ne,le=f)=>{let ce=.01+.03*(Math.abs(Math.sin(b*12.7+_*4.3)*9631.7)%1),me=1-ce/(Math.sqrt(x)/2),K=fe.map(Z=>[b+(Z[0]-b)*me,_+(Z[1]-_)*me]),ge=new On;ge.moveTo(K[0][0],-K[0][1]);for(let Z of K.slice(1))ge.lineTo(Z[0],-Z[1]);let J=new Yn(ge,{depth:te-pe,bevelEnabled:!1});J.rotateX(-Math.PI/2),J.translate(0,pe,0);let de=J.attributes.position,D=J.attributes.normal,C=J.attributes.uv;for(let Z=0;Z<de.count;Z++){let Te=D.getX(Z),ve=D.getZ(Z);if(Math.abs(D.getY(Z))>.5){C.setXY(Z,0,0);continue}let Pe=Math.abs(Te)>Math.abs(ve)?de.getZ(Z)*Math.sign(Te):-de.getX(Z)*Math.sign(ve);C.setXY(Z,Pe/(be*4)+Le,(de.getY(Z)-P-.8)/(Ae*4))}let V=J.index?J.toNonIndexed():J,$=V.attributes.position,X=V.attributes.normal,se=V.attributes.uv,ae=[],W=[],Q=[],ye=[];for(let Z=0;Z<$.count;Z+=3){let Te=X.getY(Z);if(Math.abs(Te)>.5){if(Te>0)for(let ve=0;ve<3;ve++)ye.push($.getX(Z+ve),$.getY(Z+ve),$.getZ(Z+ve));continue}for(let ve=0;ve<3;ve++)ae.push($.getX(Z+ve),$.getY(Z+ve),$.getZ(Z+ve)),W.push(X.getX(Z+ve),X.getY(Z+ve),X.getZ(Z+ve)),Q.push(se.getX(Z+ve),se.getY(Z+ve))}let B=new ht;B.setAttribute("position",new De(ae,3)),B.setAttribute("normal",new De(W,3)),B.setAttribute("uv",new De(Q,2)),B.setAttribute("color",new De(new Float32Array(ae.length).map((Z,Te)=>[le.r,le.g,le.b][Te%3]),3)),r[U+xe].push(B);let ie=new ht;ie.setAttribute("position",new De(ye,3)),ie.computeVertexNormals(),ie.setAttribute("color",new De(new Float32Array(ye.length).map((Z,Te)=>[it.r,it.g,it.b][Te%3]),3)),ie.setAttribute("uv",new De(new Float32Array(ye.length/3*2),2)),l.push(ie)},Ne=F&&ne!=="wood"&&A>9&&x>25&&Be(E,R,146)<.5,Ie=ne!=="glass"&&!F&&A>17&&x>150&&!v.part&&Be(E,R,7)<.45;if(Ie){let fe=Ae*(1+Math.floor(Be(E,R,9)*2)),pe=Math.sqrt(x/Math.PI),te=Math.max(.55,1-1.8/pe);we(z,Me,ee-fe),we(z.map(U=>[b+(U[0]-b)*te,_+(U[1]-_)*te]),ee-fe,ee)}else if(Ne){let fe=1e9;for(let U of z)fe=Math.min(fe,(U[0]-b)*O.nx+(U[1]-_)*O.nz);let pe=1.4+Be(E,R,147)*1.4,te=Uu([...z,z[0]],b+O.nx*(fe+pe),_+O.nz*(fe+pe),O.nx,O.nz);we(z,Me,ee-Ae),te&&we(te.slice(0,-1),ee-Ae,ee)}else we(z,Me,ee);if(v.key==="13101-bldg-8611"&&!v.part){let fe=[74.4,93.6],pe=[154.3,121.1],te=pe[0]-fe[0],U=pe[1]-fe[1],le=Math.hypot(te,U),ce=te/le,me=U/le,K=me,ge=-ce,J=(se,ae)=>[fe[0]+ce*se+K*ae,fe[1]+me*se+ge*ae],de=se=>Lu([...se,se[0]])<0?[...se].reverse():se,D=20.4,C=16.9,V=new He(7236712);we(de([J(1,-.5),J(le-1,-.5),J(le-2.5,9),J(2.5,9)]),Me,D,"band",V),we(de([J(4,9),J(le-4,9),J(le-5,15.5),J(5.5,15.5)]),Me,C,"band",V.clone().multiplyScalar(.9));let $=(se,ae,W,Q,ye,B,ie)=>{let Z=new dt(se,ae,W);Z.rotateY(Math.atan2(ce,me)-Math.PI/2);let[Te,ve]=J(Q,ye);Z.translate(Te,B,ve),Z.deleteAttribute("uv"),Z.setAttribute("uv",new De(new Float32Array(Z.attributes.position.count*2),2));let Pe=new He(ie);Z.setAttribute("color",new De(new Float32Array(Z.attributes.position.count*3).map((Ze,et)=>[Pe.r,Pe.g,Pe.b][et%3]),3)),c.push(Z.toNonIndexed())};$(le-5,.9,.35,le/2,8.8,D+.45,10131600),$(le-10,.9,.35,le/2,15.3,C+.45,10131600),$(le-6,.5,7.5,le/2,4.6,D+.25,4866098),$(le-11,.5,5.5,le/2,12.2,C+.25,4866098),we(de([J(2,0),J(le-2,0),J(le-2,.35),J(2,.35)]),D,D+9.5,"glass",new He(9069632));let X=It(8611);for(let se of[0,1])for(let ae=4+se*1.7;ae<le-4;ae+=3+X()*2.2){let W=se?6+X()*2:1.5+X()*2.5,[Q,ye]=J(ae,W),B=X();ts.push({x:Q,z:ye,y:D+.4,h:4.5+X()*4,w:1.9+X()*1.4,tone:B<.45?"autumn":B<.85?"green":"dark"})}for(let se=3.5;se<le-3.5;se+=1.8+X()*1.4){let[ae,W]=J(se,7.8+X()*.8),Q=X();ts.push({x:ae,z:W,y:D+.3,h:1.3+X()*1.2,w:1.4+X()*1.1,tone:Q<.35?"autumn":Q<.75?"green":"dark"})}for(let se of[0,1,2])for(let ae=6+se*.9;ae<le-5;ae+=(se===1?3.5:1.7)+X()*1.3){let W=se===0?10.3+X():se===1?12+X()*1.5:14.4+X()*.8,[Q,ye]=J(ae,W),B=X(),ie=se===1&&X()<.5;ts.push({x:Q,z:ye,y:C+.3,h:ie?4+X()*2.5:1.1+X()*1.4,w:ie?1.6+X():1.3+X()*1.2,tone:B<.4?"autumn":B<.8?"green":"dark"})}}if(ne==="wood"){let fe=0,pe=0;for(let B=0;B<z.length;B++){let ie=z[B],Z=z[(B+1)%z.length],Te=Math.hypot(Z[0]-ie[0],Z[1]-ie[1]);Te>pe&&(pe=Te,fe=B)}let te=z[fe],U=z[(fe+1)%z.length],le=(U[0]-te[0])/pe,ce=(U[1]-te[1])/pe,me=-ce,K=le,ge=1e9,J=-1e9,de=1e9,D=-1e9;for(let B of z){let ie=(B[0]-b)*le+(B[1]-_)*ce,Z=(B[0]-b)*me+(B[1]-_)*K;ge=Math.min(ge,ie),J=Math.max(J,ie),de=Math.min(de,Z),D=Math.max(D,Z)}let C=.35;ge-=C,J+=C,de-=C,D+=C;let V=(B,ie)=>[b+le*B[0]+me*B[1],ie,_+ce*B[0]+K*B[1]],$=Be(E,R,60)<.3,X=Math.min(2.2,(D-de)*($?.18:.3)),se=[],ae=(B,ie,Z)=>{se.push(...B,...ie,...Z,...B,...Z,...ie)},W=ee-.1;if($){let B=V([ge,de],W),ie=V([J,de],W),Z=V([J,D],W+X),Te=V([ge,D],W+X);ae(B,ie,Z),ae(B,Z,Te),ae(V([ge,de],W),V([ge,D],W),Te),ae(V([J,de],W),Z,V([J,D],W)),ae(V([ge,D],W),V([J,D],W),Z),ae(V([ge,D],W),Z,Te)}else{let B=(de+D)/2,ie=V([ge,B],W+X),Z=V([J,B],W+X);ae(V([ge,de],W),V([J,de],W),Z),ae(V([ge,de],W),Z,ie),ae(V([J,D],W),V([ge,D],W),ie),ae(V([J,D],W),ie,Z),ae(V([ge,de],W),ie,V([ge,D],W)),ae(V([J,de],W),V([J,D],W),Z)}let Q=new ht;Q.setAttribute("position",new De(se,3)),Q.computeVertexNormals(),Q.setAttribute("uv",new De(new Float32Array(se.length/3*2),2));let ye=new He([9343636,8224900,10791082,6055536,4869200,7233106,10133148,8022622][Math.floor(Be(E,R,61)*8)]).multiplyScalar(.85+.3*Be(E,R,62));Q.setAttribute("color",new De(new Float32Array(se.length).map((B,ie)=>[ye.r,ye.g,ye.b][ie%3]),3)),a.push(Q)}if(M<380&&ne!=="glass"&&!v.part&&A<40&&x>40){let fe=-1,pe=0;for(let te=0;te<z.length;te++){let U=z[te],le=z[(te+1)%z.length],ce=le[0]-U[0],me=le[1]-U[1],K=Math.hypot(ce,me);if(K<5)continue;let ge=me/K,J=-ce/K,de=10-U[0],D=-8-U[1],C=(ge*de+J*D)/Math.hypot(de,D);C>fe&&(fe=C,pe=te)}if(fe>0){let te=z[pe],U=z[(pe+1)%z.length],le=Math.hypot(U[0]-te[0],U[1]-te[1]),ce=(U[0]-te[0])/le,me=(U[1]-te[1])/le,K=me,ge=-ce,J=(de,D,C,V,$,X,se)=>{let ae=new dt(de,D,C);ae.rotateY(Math.atan2(ce,me)-Math.PI/2),ae.translate(V,$,X),ae.deleteAttribute("uv"),ae.setAttribute("uv",new De(new Float32Array(ae.attributes.position.count*2),2));let W=new He(se);ae.setAttribute("color",new De(new Float32Array(ae.attributes.position.count*3).map((Q,ye)=>[W.r,W.g,W.b][ye%3]),3)),c.push(ae)};for(let de of[.15+Be(E,R,15)*.2,.6+Be(E,R,16)*.3]){let D=te[0]+ce*le*de+K*.18,C=te[1]+me*le*de+ge*.18;J(.12,A,.12,D,P+A/2,C,Be(E,R,17)<.5?9211014:7237740)}if(Be(E,R,18)<.4&&A<26){let de=te[0]+ce*(le-1.3)+K*1,D=te[1]+me*(le-1.3)+ge*1,C=Be(E,R,19)<.5?7305844:9078912,V=Math.max(1,Math.floor(A/3.1));for(let $=1;$<=V;$++){let X=P+$*3.1;J(2.4,.12,1.6,de,X,D,C),J(2.4,1,.06,de+K*.8,X+.55,D+ge*.8,C)}for(let[$,X]of[[-1.15,-.75],[1.15,-.75],[-1.15,.75],[1.15,.75]])J(.1,A,.1,de+ce*$+K*X,P+A/2,D+me*$+ge*X,C)}}}if(M<500&&!v.part&&L===0&&ne!=="wood"&&!F&&v.key!=="13105-bldg-35587"&&x>(ne==="old"?40:80)&&A>6)for(let fe=0;fe<z.length;fe++){let pe=z[fe],te=z[(fe+1)%z.length],U=Math.hypot(te[0]-pe[0],te[1]-pe[1]);if(U<2.5)continue;let le=(te[0]-pe[0])/U,ce=(te[1]-pe[1])/U,me=ce,K=-le,ge=ne==="glass"?5.5:3.6,J=(pe[0]+te[0])/2+me*.08,de=(pe[1]+te[1])/2+K*.08,D=new vn(U,ge+.6);D.rotateY(Math.atan2(me,K)),D.translate(J,P-.6+(ge+.6)/2,de);let C=ne==="glass"||ne==="office"||ne==="band"||ne==="grid"?Be(E,R,80)<.75?1:0:Be(E+fe,R,81)<.7?0:Be(E+fe,R,82)<.5?2:1,V=D.attributes.uv;for(let $=0;$<V.count;$++)V.setXY($,V.getX($)*U/12+Be(E+fe,R,83),(C+V.getY($))/3);o.push(D.toNonIndexed())}if(M<480&&A<45&&ne!=="glass"&&!v.part&&Be(E,R,12)<(ne==="old"||ne==="tile"?.7:.45)){let fe=-1,pe=0;for(let te=0;te<z.length;te++){let U=z[te],le=z[(te+1)%z.length],ce=le[0]-U[0],me=le[1]-U[1],K=Math.hypot(ce,me);if(K<4)continue;let ge=me/K,J=-ce/K,de=10-U[0],D=-8-U[1],C=(ge*de+J*D)/Math.hypot(de,D);C>fe&&(fe=C,pe=te)}if(fe>.2){let te=z[pe],U=z[(pe+1)%z.length],le=Math.hypot(U[0]-te[0],U[1]-te[1]),ce=(U[0]-te[0])/le,me=(U[1]-te[1])/le,K=me,ge=-ce,J=Math.min(A-5,3+Be(E,R,13)*5),de=P+3.2+J/2,D=te[0]+ce*.7+K*.55,C=te[1]+me*.7+ge*.55,V=new vn(.9,J);V.rotateY(Math.atan2(ce,me)),V.translate(D,de,C);let $=Math.floor(Be(E,R,14)*8),X=V.attributes.uv;for(let se=0;se<X.count;se++)X.setXY(se,($+X.getX(se))/8,X.getY(se));s.push(V.toNonIndexed())}}if(M<420&&A>10&&A<50&&ne!=="glass"&&ne!=="wood"&&!v.part&&(Be(E,R,90)<.35||v.key==="13105-bldg-35587")){let fe=-1,pe=0;for(let te=0;te<z.length;te++){let U=z[te],le=z[(te+1)%z.length],ce=le[0]-U[0],me=le[1]-U[1],K=Math.hypot(ce,me);if(K<6)continue;let ge=me/K,J=-ce/K,de=10-U[0],D=-8-U[1],C=(ge*de+J*D)/Math.hypot(de,D);C>fe&&(fe=C,pe=te)}if(fe>.3){let te=z[pe],U=z[(pe+1)%z.length],le=Math.hypot(U[0]-te[0],U[1]-te[1]),ce=(U[0]-te[0])/le,me=(U[1]-te[1])/le,K=me,ge=-ce,J=Math.min(le*.5,3+Be(E,R,91)*4),de=1.1,D=le*(.3+.4*Be(E,R,92)),C=new vn(de,J);C.rotateZ(Math.PI/2),C.rotateY(Math.atan2(K,ge)),C.translate(te[0]+ce*D+K*.12,ee-1.6,te[1]+me*D+ge*.12);let V=v.key==="13105-bldg-35587"?0:Math.floor(Be(E,R,93)*8),$=C.attributes.uv;for(let X=0;X<$.count;X++)$.setXY(X,(V+$.getX(X))/8,$.getY(X));s.push(C.toNonIndexed())}}if(M<450&&x>40&&!v.part){let fe=Math.min(10,2+Math.floor(x/90));for(let pe=0;pe<fe;pe++){let te=z[Math.floor(Be(b,_,10+pe)*z.length)],U=.25+.5*Be(b,_,20+pe),le=b+(te[0]-b)*U,ce=_+(te[1]-_)*U,me=pe===0&&x>200,K=me?3+Be(b,_,30)*4:.8+Be(b,_,31+pe)*1.2,ge=me?2.4+Be(b,_,32)*1.5:.7+Be(b,_,33+pe)*.6,J=new dt(K,ge,me?K*.8:K*.6);J.rotateY(Be(b,_,34)*3),J.translate(le,ee+ge/2,ce);let de=new He(me?10525844:12763320).multiplyScalar(.85+.2*Be(b,_,35+pe));J.deleteAttribute("uv"),J.setAttribute("uv",new De(new Float32Array(J.attributes.position.count*2),2)),J.setAttribute("color",new De(new Float32Array(J.attributes.position.count*3).map((D,C)=>[de.r,de.g,de.b][C%3]),3)),c.push(J)}}let Re=(fe,pe,te,U,le,ce,me,K)=>{let ge=new dt(fe,pe,te);ge.rotateY(me),ge.translate(U,le,ce),ge.deleteAttribute("uv"),ge.setAttribute("uv",new De(new Float32Array(ge.attributes.position.count*2),2));let J=K instanceof He?K:new He(K);ge.setAttribute("color",new De(new Float32Array(ge.attributes.position.count*3).map((de,D)=>[J.r,J.g,J.b][D%3]),3)),c.push(ge)},qe=(fe,pe,te,U,le,ce)=>{let me=new qt(fe,fe,pe,10);me.translate(te,U,le),me.deleteAttribute("uv"),me.setAttribute("uv",new De(new Float32Array(me.attributes.position.count*2),2));let K=new He(ce);me.setAttribute("color",new De(new Float32Array(me.attributes.position.count*3).map((ge,J)=>[K.r,K.g,K.b][J%3]),3)),c.push(me.toNonIndexed())};if((M<450||ne==="glass"&&M<900)&&!v.part){let fe=Ie?z.map(U=>{let le=Math.sqrt(x/Math.PI),ce=Math.max(.55,1-1.8/le);return[b+(U[0]-b)*ce,_+(U[1]-_)*ce]}):z,pe=ne==="glass"?new He(6975604):f.clone().multiplyScalar(.9),te=ne==="glass"?2.2:.9+.4*Be(E,R,40);for(let U=0;U<fe.length;U++){let le=fe[U],ce=fe[(U+1)%fe.length],me=Math.hypot(ce[0]-le[0],ce[1]-le[1]);me<.5||Re(me+.2,te,.22,(le[0]+ce[0])/2,ee+te/2,(le[1]+ce[1])/2,Math.atan2(ce[0]-le[0],ce[1]-le[1])+Math.PI/2,pe)}if(ne!=="glass"&&x>40&&x<500&&Be(E,R,41)<.4){let U=b+(Be(E,R,42)-.5)*2,le=_+(Be(E,R,43)-.5)*2;qe(.85,1.5,U,ee+1.2+.75,le,12105390);for(let[ce,me]of[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]])Re(.1,1.2,.1,U+ce,ee+.6,le+me,0,7105640)}if(A>24&&Be(E,R,44)<.35){let U=b+(Be(E,R,45)-.5)*3,le=_+(Be(E,R,46)-.5)*3,ce=3+Be(E,R,47)*6;qe(.05,ce,U,ee+ce/2,le,9079430)}if(ne!=="glass"&&M<600&&A<40&&Be(E,R,48)<.2){let U=Be(E,R,49)*3;Re(5.5,2.4,.15,b,ee+2.6,_,U,[15263456,12073518,2775690][Math.floor(Be(E,R,50)*3)]);for(let le of[-2.2,0,2.2])Re(.12,1.4,.12,b+Math.cos(U)*le,ee+.7,_-Math.sin(U)*le,U,5921366)}}if(he?.fins!==void 0)for(let fe=0;fe<z.length;fe++){let pe=z[fe],te=z[(fe+1)%z.length],U=Math.hypot(te[0]-pe[0],te[1]-pe[1]);if(U<3)continue;let le=(te[0]-pe[0])/U,ce=(te[1]-pe[1])/U,me=ce,K=-le,ge=Math.atan2(le,ce)-Math.PI/2;for(let J=.75;J<U-.3;J+=1.5)Re(.12,A,.55,pe[0]+le*J+me*.28,P+A/2,pe[1]+ce*J+K*.28,ge,he.fins)}if(v.key==="13101-bldg-9348"){let fe=Math.min(9,Math.sqrt(x)*.5),pe=9,te=5921886;for(let[U,le]of[[-1,-1],[1,-1],[-1,1],[1,1]])Re(.18,pe,.18,b+U*fe/2,ee+pe/2,_+le*fe/2,0,te);for(let U=ee+1.5;U<=ee+pe;U+=1.5){for(let ce of[-1,1])Re(fe,.1,.1,b,U,_+ce*fe/2,0,te),Re(.1,.1,fe,b+ce*fe/2,U,_,0,te);let le=Math.hypot(fe,1.5);for(let ce of[-1,1]){let me=new dt(.07,le,.07);me.rotateZ(Math.atan2(fe,1.5)*(ce>0?1:-1)),me.translate(b,U-.75,_+ce*fe/2),me.deleteAttribute("uv"),me.setAttribute("uv",new De(new Float32Array(me.attributes.position.count*2),2));let K=new He(te);me.setAttribute("color",new De(new Float32Array(me.attributes.position.count*3).map((ge,J)=>[K.r,K.g,K.b][J%3]),3)),c.push(me)}}}if(v.key==="13101-bldg-9349"){let fe=[],pe=[b,ee+6.5,_];for(let W=0;W<z.length;W++){let Q=z[W],ye=z[(W+1)%z.length];fe.push(Q[0],ee,Q[1],ye[0],ee,ye[1],pe[0],pe[1],pe[2])}let te=new ht;te.setAttribute("position",new De(fe,3)),te.computeVertexNormals(),te.setAttribute("uv",new De(new Float32Array(fe.length/3*2),2));let U=new He(9212054);te.setAttribute("color",new De(new Float32Array(fe.length).map((W,Q)=>[U.r,U.g,U.b][Q%3]),3)),a.push(te);let le=0,ce=1;for(let W=0;W<z.length;W++){let Q=z[W],ye=z[(W+1)%z.length],B=Math.hypot(ye[0]-Q[0],ye[1]-Q[1]);if(B<3)continue;let ie=(ye[1]-Q[1])/B;ie<ce&&(ce=ie,le=W)}let me=z[le],K=z[(le+1)%z.length],ge=Math.hypot(K[0]-me[0],K[1]-me[1]),J=(K[0]-me[0])/ge,de=(K[1]-me[1])/ge,D=de,C=-J,V=Math.atan2(J,de)-Math.PI/2,$=7314636,X=ge*.22,se=me[0]+J*X+D*1.1,ae=me[1]+de*X+C*1.1;for(let W=P+3;W<ee-.5;W+=3)Re(3.2,.12,2,se,W,ae,V,8225416),Re(3.2,1.1,.05,se+D*1,W+.6,ae+C*1,V,$),Re(.05,1.1,2,se+J*1.6,W+.6,ae+de*1.6,V,$),Re(.05,1.1,2,se-J*1.6,W+.6,ae-de*1.6,V,$);for(let[W,Q]of[[-1.6,-1],[1.6,-1],[-1.6,1],[1.6,1]])Re(.12,ee-P,.12,se+J*W+D*Q,P+(ee-P)/2,ae+de*W+C*Q,V,$)}if(M<320&&!v.part&&L===0&&A<70&&(ne==="office"||ne==="tile"||ne==="old"||ne==="flats"||ne==="grid"||ne==="hotel")||q){let fe=f.clone().lerp(new He(15921386),.25),pe=f.clone().multiplyScalar(.92);for(let te=0;te<z.length;te++){let U=z[te],le=z[(te+1)%z.length],ce=Math.hypot(le[0]-U[0],le[1]-U[1]);if(ce<4)continue;let me=(le[0]-U[0])/ce,K=(le[1]-U[1])/ce,ge=K,J=-me,de=Math.atan2(me,K)-Math.PI/2,D=10-U[0],C=-8-U[1];if((ge*D+J*C)/Math.hypot(D,C)<-.25)continue;let V=(se,ae)=>Math.abs(ge)>Math.abs(J)?ae*Math.sign(ge):-se*Math.sign(J),$=V(U[0],U[1]),X=V(le[0],le[1]);if(ne!=="flats"||Be(E,R,70)<.5){let se=Math.min($,X),ae=Math.max($,X),W=-Le*4*be;for(let Q=Math.ceil((se+.4-W)/be);Q*be+W<ae-.4;Q++){let ye=(Q*be+W-$)/(X-$)*ce;ye<.4||ye>ce-.4||Re(.32,A-.4,.2,U[0]+me*ye+ge*.1,P+(A-.4)/2,U[1]+K*ye+J*.1,de,fe)}}if(!q)for(let se=P+.8+Ae;se<ee-1.5;se+=Ae)Re(ce,.22,.16,(U[0]+le[0])/2+ge*.08,se-.11,(U[1]+le[1])/2+J*.08,de,pe);Re(ce+.3,.45,.4,(U[0]+le[0])/2+ge*.18,ee-.25,(U[1]+le[1])/2+J*.18,de,fe)}}if(M<320&&!v.part&&!F&&(ne==="old"||ne==="tile"||ne==="office"||ne==="grid")&&A<45){let fe=0;for(let pe=0;pe<z.length&&fe<36;pe++){let te=z[pe],U=z[(pe+1)%z.length],le=Math.hypot(U[0]-te[0],U[1]-te[1]);if(le<4)continue;let ce=(U[0]-te[0])/le,me=(U[1]-te[1])/le,K=me,ge=-ce,J=Math.atan2(ce,me)-Math.PI/2,de=10-te[0],D=-8-te[1];if((K*de+ge*D)/Math.hypot(de,D)<-.1)continue;let C=Math.floor((A-.8)/Ae);for(let V=1;V<C&&fe<36;V++)for(let $=be*.5;$<le-.6&&fe<36;$+=be){if(Be(E+$*1.3,R+V*2.1+pe,176)>.16)continue;let X=te[0]+ce*$+K*.22,se=te[1]+me*$+ge*.22,ae=P+.8+V*Ae-Ae*.08;Re(.78,.56,.3,X,ae,se,J,13289664),Re(.7,.04,.45,X+K*.02,ae-.3,se+ge*.02,J,5921366),fe++}}}if((ne==="flats"||ne==="wood")&&M<360&&!v.part){let fe=-1,pe=0;for(let te=0;te<z.length;te++){let U=z[te],le=z[(te+1)%z.length],ce=le[0]-U[0],me=le[1]-U[1],K=Math.hypot(ce,me);if(K<(ne==="wood"?3:5))continue;let ge=me/K,J=-ce/K,de=10-U[0],D=-8-U[1],C=(ge*de+J*D)/Math.hypot(de,D);C>fe&&(fe=C,pe=te)}if(fe>0){let te=z[pe],U=z[(pe+1)%z.length],le=Math.hypot(U[0]-te[0],U[1]-te[1]),ce=(U[0]-te[0])/le,me=(U[1]-te[1])/le,K=me,ge=-ce,J=Math.atan2(ce,me)-Math.PI/2,de=(te[0]+U[0])/2,D=(te[1]+U[1])/2,C=Math.floor((ee-P)/Ae);for(let V=1;V<C;V++){let $=P+.8+V*Ae;if(ne==="wood"){if(Be(E,R+V,52)<.3)continue;let X=Math.min(le-.6,3.6);Re(X,.08,.8,de+K*.4,$,D+ge*.4,J,9079428),Re(X,.05,.05,de+K*.8,$+.95,D+ge*.8,J,10132632);for(let se of[-X/2,0,X/2])Re(.04,.95,.04,de+ce*se+K*.8,$+.48,D+me*se+ge*.8,J,10132632);Re(X*.9,.035,.035,de+K*.55,$+1.75,D+ge*.55,J,13158592),Be(E,R+V,53)<.6&&Re(.75,.55,.28,de+ce*(X/2-.5)+K*.3,$+.32,D+me*(X/2-.5)+ge*.3,J,13947594);continue}Re(le-.4,.16,1,de+K*.5,$,D+ge*.5,J,14210768),Re(le-.4,1,.1,de+K*1,$+.55,D+ge*1,J,f.clone().lerp(new He(15789800),.5));for(let X=-le/2+1;X<le/2-1;X+=be){Be(E+X,R+V,51)<.45&&Re(.8,.55,.3,de+ce*X+K*.35,$+.36,D+me*X+ge*.35,J,13684422);let se=Be(E+X,R+V,172);if(se<.3&&M<300){let ae=.5+se*1.2,W=.4+Be(E+X,R+V,173)*.5;Re(ae,W,.04,de+ce*(X+.6)+K*.75,$+1.6-W/2,D+me*(X+.6)+ge*.75,J,[15263456,11058384,14198952,9079952,3819104,14208176][Math.floor(Be(E+X,R+V,174)*6)])}else se<.45&&Re(.6,.7,.5,de+ce*(X-.5)+K*.45,$+.43,D+me*(X-.5)+ge*.45,J,[6974576,9075298,4872810][Math.floor(Be(E+X,R+V,175)*3)])}}}}if(F&&M<420&&ne!=="wood"){let fe=[15263456,11058384,14198952,9079952,3819104,14208176,15790314,6978138];for(let pe=0;pe<z.length;pe++){let te=z[pe],U=z[(pe+1)%z.length],le=Math.hypot(U[0]-te[0],U[1]-te[1]);if(le<3)continue;let ce=(U[0]-te[0])/le,me=(U[1]-te[1])/le,K=me,ge=-ce,J=Math.atan2(ce,me)-Math.PI/2,de=-(K*O.nx+ge*O.nz),D=10-te[0],C=-8-te[1],V=(K*D+ge*C)/Math.hypot(D,C);if(de<.5&&V<.4)continue;let $=(te[0]+U[0])/2,X=(te[1]+U[1])/2,se=Math.floor((A-.8)/Ae),ae=(W,Q)=>Be(E+pe*3.1,R+W*1.7,Q);for(let W=1;W<=se-(Ne&&de>.5?1:0);W++){let Q=P+.8+W*Ae-Ae+.05;if(W===1)continue;let ye=ae(W,150);if(de>.5&&ye<.62){let B=Math.min(le-.5,2.4+ae(W,151)*3),ie=(ae(W,152)-.5)*(le-B)*.8,Z=$+ce*ie,Te=X+me*ie,ve=.75+ae(W,153)*.35;Re(B,.14,ve,Z+K*ve/2,Q,Te+ge*ve/2,J,10131086);let Pe=ae(W,154)<.45,Ze=Pe?f.clone().lerp(new He(14210252),.4):new He(6185054);if(Pe)Re(B,1,.06,Z+K*ve,Q+.55,Te+ge*ve,J,Ze);else{Re(B,.05,.06,Z+K*ve,Q+1.05,Te+ge*ve,J,Ze);for(let et=-B/2;et<=B/2+.01;et+=.12)Re(.025,1,.025,Z+ce*et+K*ve,Q+.55,Te+me*et+ge*ve,J,Ze);for(let et of[-1,1])Re(.05,1,ve,Z+ce*et*B/2+K*ve/2,Q+.55,Te+me*et*B/2+ge*ve/2,J,Ze)}if(ae(W,155)<.75){let et=B/2-.5;Re(.78,.58,.3,Z+ce*et+K*.3,Q+.36,Te+me*et+ge*.3,J,13618372)}if(ae(W,156)<.6){let et=B*.85,Ee=ve*.55;Re(et,.035,.035,Z+K*Ee,Q+1.85,Te+ge*Ee,J,12105904);let tt=2+Math.floor(ae(W,157)*4);for(let ot=0;ot<tt;ot++){let Oe=-et/2+.3+(et-.6)*(ot+.5)/tt,Mt=.35+ae(W+ot,158)*.35,Wt=.45+ae(W+ot,159)*.5;Re(Mt,Wt,.03,Z+ce*Oe+K*Ee,Q+1.83-Wt/2,Te+me*Oe+ge*Ee,J,fe[Math.floor(ae(W+ot,160)*fe.length)])}}}else if(ye<.85){let B=(ae(W,161)-.5)*(le-1.2);Re(.78,.56,.3,$+ce*B+K*.2,Q+.45,X+me*B+ge*.2,J,13289664),Re(.7,.04,.4,$+ce*B+K*.22,Q+.15,X+me*B+ge*.22,J,6974054)}}if(de>.5||V>.6){let W=(Be(E+pe,R,162)-.5)*(le-.6);if(Re(.1,A-.4,.1,$+ce*W+K*.1,P+(A-.4)/2,X+me*W+ge*.1,J,9079428),Re(.06,A*.6,.06,$+ce*(W+.25)+K*.08,P+A*.3,X+me*(W+.25)+ge*.08,J,10127978),Be(E+pe,R,163)<.35&&le>3.5){let Q=new vn(.55,1.4+Be(E+pe,R,164)*1.2);Q.rotateZ(Math.PI/2),Q.rotateY(Math.atan2(K,ge)),Q.translate($+ce*(-W*.5)+K*.08,P+3.4+Be(E+pe,R,165)*1.5,X+me*(-W*.5)+ge*.08);let ye=Math.floor(Be(E+pe,R,166)*8),B=Q.attributes.uv;for(let ie=0;ie<B.count;ie++)B.setXY(ie,(ye+B.getX(ie))/8,B.getY(ie));s.push(Q.toNonIndexed())}}}if(Ne){let pe=1e9,te=0;for(let $=0;$<z.length;$++){let X=z[$],se=z[($+1)%z.length];if(Math.hypot(se[0]-X[0],se[1]-X[1])<2)continue;let W=((X[0]+se[0])/2-b)*O.nx+((X[1]+se[1])/2-_)*O.nz;W<pe&&(pe=W,te=$)}let U=z[te],le=z[(te+1)%z.length],ce=Math.hypot(le[0]-U[0],le[1]-U[1]),me=(le[0]-U[0])/ce,K=(le[1]-U[1])/ce,ge=K,J=-me,de=Math.atan2(me,K)-Math.PI/2,D=(U[0]+le[0])/2,C=(U[1]+le[1])/2,V=ee-Ae;Re(ce,.05,.05,D+ge*.1,V+1.1,C+J*.1,de,6974570);for(let $=-ce/2;$<=ce/2;$+=1.2)Re(.04,1.1,.04,D+me*$+ge*.1,V+.55,C+K*$+J*.1,de,6974570);Be(E,R,167)<.5&&Re(.9,.6,.35,D+me*ce*.25+ge*.6,V+.3,C+K*ce*.25+J*.6,de,13158078)}if(Be(E,R,168)<.45&&x>30){let te=(Be(E,R,169)-.5)*2,U=(Be(E,R,170)-.5)*2;Re(2.2,2.5,2.2*1.2,b+te,ee+1.25,_+U,Math.atan2(O.tx,O.tz),f.clone().multiplyScalar(.92))}}p++}let y=new At,m=(v,T)=>{for(let b=0;b<v.length;b+=500){let _=Hi(v.slice(b,b+500).map(x=>x.index?x.toNonIndexed():x),!1);if(!_)continue;let M=new rt(_,T);M.castShadow=!0,M.receiveShadow=!0,y.add(M)}};["glass","wood",...Nu].forEach((v,T)=>{for(let b=0;b<3;b++){if(!r[v+b].length)continue;let _=v==="glass"||v==="wood"?C1(v,11+T*7+b*101):Td(v,11+T*7+b*101),M=new Vt({vertexColors:!0,map:_,roughness:v==="glass"?.06:.85,metalness:v==="glass"?.75:0});M.name="facade_"+v,M.userData.weather=v==="wood"?.45:v==="old"?.15:v==="tile"?.1:.06,v!=="glass"&&v!=="wood"&&Object.assign(M.userData,wd(v)),m(r[v+b],M)}});{let v=new Vt({vertexColors:!0,roughness:.75,metalness:.15,side:Yt});v.userData.weather=.8,m(a,v)}m(s,E1()),m(o,R1());{let v=new Vt({vertexColors:!0,roughness:.9});v.userData.weather=.3,m(l,v)}{let v=new Vt({vertexColors:!0,roughness:.7,metalness:.1});v.userData.weather=.15,m(c,v)}return console.log("town:",p,"buildings"),y}function Rd(){let i=new At,e=nn("#b3aea4"),t=nn("#8f8a82",!1),n=Qe(14868698,{map:"asphalt_02",rough:.9}),r=nn("#8a857c"),s=new Map,o=(u,d,h,f,p,y,m)=>{let g=new dt(Math.abs(p-d),Math.abs(y-h),Math.abs(m-f),Math.max(1,Math.ceil(Math.abs(p-d)/3)),1,Math.max(1,Math.ceil(Math.abs(m-f)/3)));g.translate((d+p)/2,(h+y)/2,(f+m)/2);let v=g.attributes.position,T=g.attributes.normal,b=g.attributes.uv;for(let M=0;M<v.count;M++){let x=Math.abs(T.getY(M)),S=Math.abs(T.getX(M));b.setXY(M,(x>.5?v.getX(M):S>.5?v.getZ(M):v.getX(M))/3,(x>.5?v.getZ(M):v.getY(M))/3)}let _=s.get(u);_||(_=[],s.set(u,_)),_.push(g.toNonIndexed())},a=wt.z0-14,l=wt.z1+4;o(t,wt.x0,Ht-1.6,a,wt.x1,Ht-.25,l),o(n,wt.x0+3.6,Ht-.3,a,wt.x1-3.6,Ht-.1,l);for(let[u,d]of[[wt.x0,wt.x0+3.6],[wt.x1-3.6,wt.x1]])o(r,u,Ht-.3,a,d,Ht,l);for(let u of[wt.x0+.15,wt.x1-.15]){o(e,u-.22,Ht,a,u+.22,Ht+.35,l),o(e,u-.25,Ht+.95,a,u+.25,Ht+1.18,l);for(let d=a+.6;d<l;d+=1.25)o(e,u-.16,Ht+.35,d-.18,u+.16,Ht+.95,d+.18);for(let d=a+4;d<l;d+=18)o(e,u-.4,Ht,d-.45,u+.4,Ht+1.5,d+.45)}let c=Qe(3092787,{rough:.5,metal:.5});for(let u=a+4;u<l;u+=36)for(let d of[wt.x0+.15,wt.x1-.15]){let h=new qt(.09,.12,4.2,8);h.translate(d,Ht+1.5+2.1,u);let f=s.get(c);f||(f=[],s.set(c,f)),f.push(h.toNonIndexed());let p=new dt(.5,.5,.5);p.translate(d,Ht+5.9,u),f.push(p.toNonIndexed())}{let f=Nt+3.2,p=[],y=[],m=[],g=32;for(let b=0;b<=g;b++){let _=b/g,M=0-64/2+64*_,x=f+11*(1-Math.pow(2*_-1,2));for(let S of[wt.x0+.6,wt.x1-.6])p.push(S,x,M),m.push(S/3,M/3)}for(let b=0;b<g;b++){let _=b*2,M=_+1,x=_+2,S=_+3;y.push(_,x,M,M,x,S)}let v=new ht;v.setAttribute("position",new De(p,3)),v.setAttribute("uv",new De(m,2)),v.setIndex(y),v.computeVertexNormals();let T=e.clone();T.side=Yt,i.add(new rt(v,T));for(let b of[wt.x0+.6,wt.x1-.6])for(let _=0;_<g;_++){let M=(_+.5)/g,x=0-64/2+64*M,S=f+11*(1-Math.pow(2*M-1,2));o(e,b-.5,S-1.2,x-64/g/2-.05,b+.5,S+.3,x+64/g/2+.05),_%3===1&&S<Ht-3&&o(e,b-.45,S,x-.5,b+.45,Ht-1.6,x+.5)}for(let b of[0-64/2,0+64/2])o(t,wt.x0,Nt-1,b-3,wt.x1,Ht-1.6,b+3)}for(let[u,d]of s)Kn(i,u,d,400);return i.traverse(u=>{u instanceof rt&&(u.castShadow=!0,u.receiveShadow=!0)}),Il(-(wt.z1+4),wt.x0+.5,-(wt.z0-14),wt.x1+.1,Ht),i}var Fu={kept:0,dropped:0,trees:[]};function Cd(i,e,t=()=>!0){let n=It(91),r=[],s=i.riverN.offset(19,2);for(let m=s.project(-60,-50).s;m<s.project(330,120).s;m+=13+n()*9){let g=s.at(m);r.push({x:g.x,z:g.z,h:7+n()*3,w:2.3+n()*1.1,tone:n()<.3?"autumn":"green"})}{let m=i.sotobori.offset(9.8,2);for(let g=m.project(-10,-40).s;g<m.len;g+=12+n()*6){let v=m.at(g);if(v.x>330)break;r.push({x:v.x,z:v.z,h:7+n()*3,w:2.3+n()*1.1,tone:n()<.3?"autumn":"green"})}}for(let m=-5;m<110;m+=3.2)for(let g=-45;g<30;g+=3.2){let v=m+(n()-.5)*2.4,T=g+(n()-.5)*2.4,b=i.maruB.project(v,T),_=i.maruA.project(v,T),M=i.sotobori.project(v,T);if(b.dist>40||M.dist>40)continue;let x=Math.min(Math.abs(_.lat),Math.abs(b.lat))>4.5&&b.lat>0==_.lat>0,S=i.riverN.project(v,T);if(!x||M.lat>-6.5||S.lat<1.5||e.height(v,T)<4.5)continue;let P=n()<.12;r.push({x:v,z:T,h:P?6+n()*4:1.4+n()*1.8,w:P?2.6+n()*1.5:1.4+n()*1.4,tone:n()<.2?"autumn":P?"green":"dark"})}let o=i.maruB.offset(7,2);for(let m=o.project(40,-14).s;m<o.project(75,25).s;m+=9+n()*8){let g=o.at(m);r.push({x:g.x,z:g.z,h:1.2+n()*1.5,w:1.5+n()*1.5,tone:n()<.25?"autumn":"dark"})}for(let[m,g]of[[-30,62],[-18,66],[40,70],[70,78],[100,92]])r.push({x:m,z:g,h:7+n()*4,w:3+n()*2,tone:"green"});for(let[m,g,v,T,b]of[[85,-6,10,3.6,"green"],[66,-12,8,3.6,"autumn"]]){let _=null,M=1e9;for(let x=-12;x<=12;x+=1.5)for(let S=-12;S<=12;S+=1.5){let P=Math.hypot(x,S);P<M&&t(m+x,g+S,1.5)&&(M=P,_=[m+x,g+S])}_&&r.push({x:_[0],z:_[1],h:v,w:T,tone:b})}let a=r.length;for(let m=r.length-1;m>=0;m--)t(r[m].x,r[m].z,1)||r.splice(m,1);r.push(...ts);{let m=i.riverN,g=m.project(14,-28).s,v=m.project(72,0).s;for(let T=Math.min(g,v);T<Math.max(g,v);T+=2.5+n()*4){let b=m.at(T),_=b.dz,M=-b.dx,x=Math.min(i.maruA.project(b.x,b.z).dist,i.maruB.project(b.x,b.z).dist),S=Math.max(1.2,Math.min(13,x-2.2)),P=.15+n()*.7,w=n()<.25;r.push({x:b.x+_*S*P,z:b.z+M*S*P,y:4.64+(nt-.42-4.64)*P,h:w?1.6+n()*1.2:.6+n()*.7,w:w?1.6+n()*1.2:.8+n()*.8,tone:n()<.15?"autumn":n()<.6?"dark":"green"})}}Fu.kept=r.length,Fu.dropped=a-r.length,Fu.trees=r.map(m=>[m.x,m.z]);let l=[[],[],[],[]],c=[[],[],[],[]],u=[],d=new qt(.09,.16,1,6);d.translate(0,.5,0);let h=new vn(1,1);h.userData.keepUV=!0;for(let m of r){let g=m.y!==void 0?m.y:m.x>-12&&m.x<82&&m.h<7?nt-.4+Math.max(0,e.height(m.x,m.z)-nt)*.5:e.height(m.x,m.z);u.push(fo(d,m.x,g,m.z,1.6,m.h*.55,1.6));let v=m.tone==="autumn"?c:l;if(m.h>=5){let b=m.w,_=m.h*.62,M=g+m.h-_*.55,x=m.x,S=m.z,P=m.tone==="autumn"?.6:1,w=Math.round(b*b*_*5.5*P),E=new k(.45,.75,.48).normalize();for(let R=0;R<w;R++){let I=n()*6.283,A=1-n()*1.75,L=Math.sqrt(Math.max(0,1-A*A)),O=.86+.14*Math.sin(I*3+m.x)*Math.cos(A*4+m.z),F=Math.pow(n(),.35),H=(.55+.45*F)*O,G=Math.cos(I)*L*H,q=A*H,j=Math.sin(I)*L*H,he=x+G*b,ne=M+q*_*.55,z=S+j*b,xe=new k(G,q*1.3+.15,j).normalize(),_e=xe.dot(E),Ae=F<.55?0:_e<-.1?1:_e<.45?2:3,be=.55+n()*.45;for(let Le of[0,1.5708]){let Xe=fo(h,he,ne,z,be,be,be,n()*6.283+Le,(n()-.5)*1.4,(n()-.5)*1.4),ze=Xe.attributes.normal;for(let We=0;We<ze.count;We++)ze.setXYZ(We,xe.x,xe.y,xe.z);v[Ae].push(Xe)}}for(let R=0;R<6;R++){let I=n()*6.283,A=b*(.4+n()*.35),L=_*(.2+n()*.3),O=Math.hypot(A,L),F=new qt(.05,.11,O,5);F.translate(0,O/2,0),u.push(fo(F,m.x,g+m.h*.42,m.z,1,1,1,-I,-Math.atan2(A,L)))}continue}let T=3+Math.floor(n()*3);for(let b=0;b<T;b++){let _=n()*6.283,M=m.w*(.2+n()*.4),x=m.x+Math.cos(_)*M,S=m.z+Math.sin(_)*M,P=g+m.h*(.3+n()*.4),w=m.w*(.4+n()*.3),E=m.h*(.4+n()*.3);ad(v,n,x,P-E*.3,S,w,E,w*(.7+n()*.5))}}let f=new At,p=[2372380,3821354,5203510,6781002],y=[4863526,7228464,9070136,8024134];return l.forEach((m,g)=>Dl(f,yu(p[g]),m)),c.forEach((m,g)=>Dl(f,yu(y[g]),m)),Dl(f,new Vt({color:3879208,roughness:.9}),u),f.traverse(m=>{m instanceof rt&&(m.castShadow=!0,m.receiveShadow=!0)}),f}var Gl={trunk:15,primary:14,secondary:12,tertiary:9,unclassified:6,residential:5.5,living_street:4.5,service:3.5,pedestrian:5};function Pd(i,e,t,n){let r=new At,s=Qe(15658214,{map:"asphalt_02",rough:.92}),o=Qe(12434098,{rough:.8}),a=Qe(14211282,{rough:.5,metal:.3}),l=[],c=[],u=[],d=[],h=[];for(let f of i.roads){let p=Gl[f.k];if(!p||f.bridge)continue;let y=(f.id===254325088?e.sotobori.pts:f.g).filter(_=>Math.hypot(_[0],_[1])<700);if(y.length<2)continue;let m=new Gn(y);if(m.len<4)continue;let g=f.id===254325088,v=_=>{let M=m.at(_),x=t.height(M.x,M.z);return(g&&M.x>-15&&M.x<85?e.sbY(M.x,M.z):x)+.06},T=-1,b=_=>{if(T>=0&&_-T>2){if(l.push(gt(m,[[p/2,0],[-p/2,0]],v,{s0:T,s1:_,step:3,tile:6})),p>=9)for(let M of[p/2-.4,-(p/2-.4)])c.push(gt(m,[[M+.08,.01],[M-.08,.01]],v,{s0:T,s1:_,step:3}));if(p>=8)for(let M=T+2;M+5<_;M+=10)c.push(gt(m,[[.07,.012],[-.07,.012]],v,{s0:M,s1:M+5,step:2.5}));if(p>=6)for(let M of[1,-1]){let x=M*p/2,S=M>0?[[x+.22,-.05],[x+.22,.15],[x,.15],[x,-.05]]:[[x,-.05],[x,.15],[x-.22,.15],[x-.22,-.05]];d.push(gt(m,S,v,{s0:T,s1:_,step:3}))}for(let M=T+7;M<_;M+=23+M*7.3%11){let x=m.at(M),S=(M*3.1%1-.5)*p*.5,P=new qt(.32,.32,.02,14);P.translate(x.x+x.dz*S,v(M)+.012,x.z-x.dx*S),h.push(P.toNonIndexed())}if(p>=6){for(let[M,x]of[[T,1],[_,-1]])if(!(_-T<30))for(let S=-p/2+.6;S<p/2-.5;S+=.9)c.push(gt(m,[[S+.225,.013],[S-.225,.013]],v,{s0:M+x*3.5-1.5,s1:M+x*3.5+1.5,step:1.5}))}}T=-1};for(let _=0;_<=m.len;_+=2){let M=m.at(_);n(M.x,M.z)?b(_):T<0&&(T=_)}b(m.len);for(let _=0;_<=m.len;_+=2){let M=m.at(_);if(Math.hypot(M.x,M.z)>300||n(M.x,M.z))continue;let x=Math.min(p,8)/2,S=f.id===254325088&&M.x>-15&&M.x<85?e.sbY(M.x,M.z):t.height(M.x,M.z);Il(-M.z-x,M.x-x,-M.z+x,M.x+x,S)}}{let f=e.riverN.offset(13.5,2),p=f.project(-60,-40).s,y=f.project(-8,-40).s,m=g=>{let v=f.at(g);return t.height(v.x,v.z)};for(let g of[.75,.4])u.push(gt(f,[[.04,g-.05],[.04,g+.05],[-.04,g+.05],[-.04,g-.05]],m,{s0:p,s1:y,step:2,closed:!0}));for(let g of kn(f,2,p,y)){let v=new dt(.08,.85,.08);v.translate(g.x,m(g.s)+.42,g.z),u.push(v.toNonIndexed())}}return Kn(r,s,l,300),Kn(r,o,c,300),Kn(r,a,u,300),Kn(r,Qe(10262672,{rough:.8}),d,300),Kn(r,Qe(3815734,{rough:.6,metal:.4}),h,300),r.traverse(f=>{f instanceof rt&&(f.receiveShadow=!0,f.castShadow=!1)}),r}var Id={jr:[[1.36,.98],[1.42,1.1],[1.468,1.45],[1.475,1.9],[1.466,2.5],[1.44,3],[1.39,3.22],[1.28,3.4],[1.08,3.53],[.7,3.62],[.3,3.66],[0,3.67]],maru:[[1.34,.98],[1.38,1.08],[1.395,1.5],[1.398,2.4],[1.385,2.95],[1.34,3.18],[1.22,3.34],[1,3.44],[.6,3.5],[.25,3.53],[0,3.535]]},Dd={jr:3.22,maru:3.18},Ou={jr:1.475,maru:1.398},Nd=i=>i==="maru"?Id.maru:Id.jr,go=i=>i==="maru"?"maru":"jr";function Ld(i){let e=0;for(let t=1;t<i.length;t++)e+=Math.hypot(i[t][0]-i[t-1][0],i[t][1]-i[t-1][1]);return e}function D1(i){let e=[i[0]];for(let t=1;t<i.length;t++){let[n,r]=i[t-1],[s,o]=i[t],a=Math.max(1,Math.ceil(Math.hypot(s-n,o-r)/.16));for(let l=1;l<=a;l++)e.push([n+(s-n)*l/a,r+(o-r)*l/a])}return e}var Ud={chuo:"#ec6a1c",sobu:"#f5c81a"},Fd=i=>i==="maru"?18:20,N1=(i,e)=>i==="maru"?e?[-5.9,-.3,4.95]:[-5.9,0,5.9]:[-7,-2.35,2.35,7];function L1(i,e,t){let n=Math.min(1,Math.abs(e)/Ou[go(i)]);if(i==="maru"){let a=.85*(1-Math.sqrt(Math.max(0,1-n*n))),l=Math.max(0,(t-2.9)/.64),c=.42*(1-Math.sqrt(Math.max(0,1-l*l)));return .62-a-c-Math.max(0,t-1.4)*.07-Math.max(0,1.15-t)*.35}let r=.3*(1-Math.sqrt(Math.max(0,1-Math.pow(n,6))))+.06*n*n,s=Math.max(0,(t-3.2)/.47),o=.28*(1-Math.sqrt(Math.max(0,1-s*s)));return .32-r-o-Math.max(0,t-2)*.12-Math.max(0,1.2-t)*.2}function kl(i,e,t,n,r,s,o,a,l="#0e1113"){n<e&&([e,n]=[n,e]),i.fillStyle=l,i.beginPath(),i.roundRect(e-4*o,t-4*o,n-e+8*o,r-t+8*o,s+3*o),i.fill(),i.save(),i.beginPath(),i.roundRect(e,t,n-e,r-t,s),i.clip();let c=i.createLinearGradient(0,t,0,r);c.addColorStop(0,"#3c464a"),c.addColorStop(.5,"#283034"),c.addColorStop(1,"#1a2124"),i.fillStyle=c,i.fillRect(e,t,n-e,r-t),i.fillStyle="rgba(150,170,175,.32)",i.fillRect(e,t+(r-t)*.2,n-e,(r-t)*.42),i.fillStyle="rgba(255,250,235,.6)",i.fillRect(e,t+2*o,n-e,3.5*o);for(let d=e+7*o;d<n-4*o;d+=13*o)i.fillStyle="rgba(20,22,24,.7)",i.fillRect(d,t+7*o,1.4*o,9*o),i.beginPath(),i.arc(d+.7*o,t+19*o,2.6*o,0,7),i.strokeStyle="rgba(30,30,30,.7)",i.lineWidth=1.1*o,i.stroke();i.fillStyle=a,i.fillRect(e,r-(r-t)*.2,n-e,(r-t)*.2);let u=i.createLinearGradient(e,t,n,r);u.addColorStop(0,"rgba(225,235,242,.34)"),u.addColorStop(.45,"rgba(225,235,242,.08)"),u.addColorStop(.6,"rgba(225,235,242,.16)"),u.addColorStop(1,"rgba(225,235,242,0)"),i.fillStyle=u,i.fillRect(e,t,n-e,r-t),i.restore()}function U1(i,e){let t=Nd(i),n=Ld(t),r=Fd(i),s=i==="maru",o=tn(4096,1024,(a,l,c)=>{let u=l/2048,d=It(i.length*13+(e?5:0)),h=x=>{let S=0;for(let P=1;P<t.length;P++){let[w,E]=t[P-1],[R,I]=t[P],A=Math.hypot(R-w,I-E);if(x<=I){S+=A*Math.max(0,Math.min(1,(x-E)/(I-E)));break}S+=A}return c-S/n*c},f=x=>(x/r+.5)*l,p=Dd[go(i)],y=N1(i,e),m=s?.64:.67,g=s?"rgba(150,40,50,.8)":i==="chuo"?"rgba(170,60,40,.75)":"rgba(60,90,140,.75)";if(s){let x=a.createLinearGradient(0,h(3.15),0,h(1));x.addColorStop(0,"#d72d24"),x.addColorStop(.55,"#c9261e"),x.addColorStop(1,"#b0201a"),a.fillStyle=x,a.fillRect(0,0,l,c),a.fillStyle="#5a5754",a.fillRect(0,0,l,h(p));for(let S=0;S<300;S++)a.fillStyle=`rgba(60,60,58,${.03+d()*.05})`,a.fillRect(d()*l,d()*h(p),20+d()*200,2+d()*6)}else{let x=a.createLinearGradient(0,h(3.2),0,h(1));x.addColorStop(0,"#d9dcde"),x.addColorStop(.3,"#c6cacd"),x.addColorStop(.48,"#d6d9db"),x.addColorStop(.62,"#bfc3c6"),x.addColorStop(1,"#a9adb0"),a.fillStyle=x,a.fillRect(0,0,l,c);for(let S=0;S<5e3;S++)a.fillStyle=`rgba(${d()<.5?"255,255,255":"70,72,74"},${.025+d()*.045})`,a.fillRect(d()*l,d()*c,40+d()*300,u*.8);for(let S=-r/2+1.6;S<r/2;S+=2.4)a.fillStyle="rgba(60,62,64,.10)",a.fillRect(f(S),h(3.15),1.2*u,h(1.05)-h(3.15));a.fillStyle="#8e9295",a.fillRect(0,0,l,h(p));for(let S=0;S<300;S++)a.fillStyle=`rgba(50,50,48,${.03+d()*.05})`,a.fillRect(d()*l,d()*h(p),20+d()*200,2+d()*6)}a.fillStyle="rgba(30,30,30,.4)",a.fillRect(0,h(p),l,2.5*u);let v=s?2.88:2.86,T=s?1.96:1.92,b=[-r/2+(s?1.75:.7),r/2-(e?s?2.35:2.6:s?1.75:.7)],_=[b[0],...y.flatMap(x=>[x-m-.32,x+m+.32]),b[1]];for(let x=0;x<_.length;x+=2){let S=_[x]+.2,P=_[x+1]-.2;if(P-S<.45)continue;let w=Math.max(1,Math.round((P-S)/1.75));for(let E=0;E<w;E++){let R=S+(P-S)*E/w+(E?.07:0),I=S+(P-S)*(E+1)/w-(E<w-1?.07:0);kl(a,f(R),h(v),f(I),h(T),(s?9:5)*u,u,g)}}for(let x of y){let S=f(x-m),P=f(x+m),w=h(s?3:3.08),E=h(1);if(a.fillStyle=s?"#c4241d":"#bcc0c3",a.fillRect(S,w,P-S,E-w),!s){let R=a.createLinearGradient(S,0,P,0);R.addColorStop(0,"rgba(255,255,255,.08)"),R.addColorStop(.5,"rgba(0,0,0,.06)"),R.addColorStop(1,"rgba(255,255,255,.08)"),a.fillStyle=R,a.fillRect(S,w,P-S,E-w)}a.strokeStyle="rgba(20,20,20,.8)",a.lineWidth=2.4*u,a.strokeRect(S,w,P-S,E-w),a.lineWidth=2*u,a.beginPath(),a.moveTo((S+P)/2,w),a.lineTo((S+P)/2,E),a.stroke();for(let R of[-1,1])kl(a,f(x+R*m*.5-.15),h(s?2.92:2.88),f(x+R*m*.5+.15),h(s?1.6:1.7),5*u,u,g)}if(s){let x=h(3.115),S=h(3.025);a.fillStyle="#f4f2ec",a.fillRect(0,x,l,S-x),a.strokeStyle="#c9261e",a.lineWidth=1.5*u,a.beginPath();for(let P=0;P<=l;P+=2){let w=(x+S)/2+Math.sin(P/l*r/.5*Math.PI*2)*(S-x)*.26;P?a.lineTo(P,w):a.moveTo(P,w)}a.stroke();for(let P of[-r/2+.95,...e?[]:[r/2-.95]]){let w=f(P),E=h(2.42),R=(h(2.18)-h(2.66))/2;a.fillStyle="#e8e6e0",a.beginPath(),a.arc(w,E,R+7*u,0,7),a.fill(),a.fillStyle="#0f1214",a.beginPath(),a.arc(w,E,R+3*u,0,7),a.fill();let I=a.createLinearGradient(w-R,E-R,w+R,E+R);I.addColorStop(0,"#5c6a70"),I.addColorStop(.5,"#283236"),I.addColorStop(1,"#1a2023"),a.fillStyle=I,a.beginPath(),a.arc(w,E,R,0,7),a.fill()}if(e){let P=r/2-1.15;a.fillStyle="#0e1012",a.beginPath(),a.roundRect(f(P),h(3.28),l-f(P)+60*u,h(1.34)-h(3.28),[80*u,0,0,80*u]),a.fill();let w=a.createLinearGradient(0,h(3),0,h(2));w.addColorStop(0,"#55636b"),w.addColorStop(.5,"#232d33"),w.addColorStop(1,"#151b1f"),a.fillStyle=w,a.beginPath(),a.roundRect(f(P+.28),h(2.98),l-f(P+.28)+40*u,h(2.02)-h(2.98),[50*u,0,0,50*u]),a.fill();let E=r/2-1.5,R=f(E-.27),I=f(E+.27);a.strokeStyle="rgba(20,20,20,.8)",a.lineWidth=2.4*u,a.beginPath(),a.roundRect(R,h(3),I-R,h(1.05)-h(3),8*u),a.stroke(),kl(a,f(E-.19),h(2.88),f(E+.19),h(2.1),8*u,u,g),a.fillStyle="#cfd1d2",a.fillRect(I+6*u,h(2.2),4*u,h(1.4)-h(2.2)),a.fillStyle="#f4f2ec",a.beginPath(),a.moveTo(f(r/2-3.15),h(3.11)),a.lineTo(f(r/2-2.8),h(3.11)),a.bezierCurveTo(f(r/2-2.6),h(2.4),f(r/2-2.1),h(1.6),f(r/2-1.95),h(.98)),a.lineTo(f(r/2-2.75),h(.98)),a.bezierCurveTo(f(r/2-2.85),h(1.6),f(r/2-3.05),h(2.4),f(r/2-3.15),h(3.11)),a.fill(),a.strokeStyle="#f4f2ec",a.lineWidth=5*u,a.beginPath(),a.moveTo(f(r/2-3.4),h(3.07)),a.bezierCurveTo(f(r/2-3.32),h(2.4),f(r/2-3.1),h(1.6),f(r/2-3),h(.98)),a.stroke()}}else{let x=Ud[i];if(a.fillStyle=x,a.fillRect(0,h(1.86),l,h(1.64)-h(1.86)),a.fillStyle="rgba(255,255,255,.18)",a.fillRect(0,h(1.86),l,2*u),a.fillStyle=x,a.fillRect(0,h(3.08),l,h(2.99)-h(3.08)),a.fillStyle="#141617",a.fillRect(f(y[1]+1.2),h(3.04),70*u,h(2.9)-h(3.04)),a.fillStyle="rgba(255,170,60,.85)",a.fillRect(f(y[1]+1.2)+8*u,h(3),50*u,4*u),e){let S=r/2-.75;a.fillStyle="#0e1012",a.fillRect(f(S),h(3.12),l,h(1.95)-h(3.12));let P=r/2-1.6,w=f(P-.3),E=f(P+.3);a.strokeStyle="rgba(20,20,20,.75)",a.lineWidth=2.4*u,a.strokeRect(w,h(3.05),E-w,h(1.05)-h(3.05)),kl(a,f(P-.22),h(2.86),f(P+.22),h(2.1),5*u,u,g)}}a.fillStyle="rgba(25,25,25,.45)",a.fillRect(0,h(1.02),l,3*u);let M=a.createLinearGradient(0,h(1.45),0,h(.98));M.addColorStop(0,"rgba(70,58,48,0)"),M.addColorStop(1,"rgba(70,58,48,.32)"),a.fillStyle=M,a.fillRect(0,h(1.45),l,h(.98)-h(1.45)),Zt(a,l,c,{streaks:.35,stains:.25,rust:.05,seed:71+i.length})},{rough:s?.3:.2,metal:s?.08:.5,clean:!0});return o.map.userData.maxTex=4096,o.map.anisotropy=8,o}function F1(i){return tn(1024,1024,(e,t,n)=>{let r=t/512,s=Ou[go(i)],o=l=>(l/(2*s)+.5)*t,a=l=>n-(l-.95)/2.75*n;if(i==="maru"){let l=e.createLinearGradient(0,a(3.5),0,a(1));l.addColorStop(0,"#d42c23"),l.addColorStop(1,"#b3211b"),e.fillStyle=l,e.fillRect(0,0,t,n),e.fillStyle="#5a5754",e.fillRect(0,0,t,a(3.5)),e.fillStyle="#0e1012",e.beginPath(),e.roundRect(o(-1.36),a(3.4),o(1.36)-o(-1.36),a(1.3)-a(3.4),[170*r,170*r,110*r,110*r]),e.fill();let c=e.createLinearGradient(0,a(3),0,a(2));c.addColorStop(0,"#62717a"),c.addColorStop(.35,"#2c3840"),c.addColorStop(1,"#141a1e"),e.fillStyle=c,e.beginPath(),e.roundRect(o(-1.14),a(3),o(1.14)-o(-1.14),a(2.02)-a(3),[110*r,110*r,40*r,40*r]),e.fill(),e.fillStyle="rgba(0,0,0,.6)",e.fillRect(o(-.42),a(3),5*r,a(2.02)-a(3)),e.fillStyle="rgba(230,238,245,.18)",e.beginPath(),e.ellipse(o(-.4),a(2.8),110*r,34*r,-.15,0,7),e.fill(),e.fillStyle="#050607",e.fillRect(o(-.75),a(3.24),o(.75)-o(-.75),a(3.05)-a(3.24)),e.fillStyle="#ffb43a",e.font=`700 ${20*r}px ${Rl}`,e.textAlign="center",e.fillText("\u6C60\u888B",o(.25),a(3.09)),e.fillStyle="#ff8a2a",e.font=`700 ${14*r}px ${Rl}`,e.fillText("A",o(-.55),a(3.09));for(let d of[-1,1]){e.fillStyle="#24272a",e.beginPath(),e.roundRect(o(d*.98)-34*r,a(1.58)-13*r,68*r,26*r,12*r),e.fill();for(let h of[-1,1])e.fillStyle="#fffbe8",e.beginPath(),e.arc(o(d*.98)+h*12*r,a(1.58),7.5*r,0,7),e.fill();e.fillStyle="#5a1210",e.beginPath(),e.arc(o(d*.72),a(1.58),6*r,0,7),e.fill()}e.fillStyle="#e9e7e2",e.fillRect(o(-.18),a(1.25),o(.18)-o(-.18),4*r);let u=e.createLinearGradient(0,a(1.3),0,a(.95));u.addColorStop(0,"rgba(60,45,35,0)"),u.addColorStop(1,"rgba(40,30,25,.45)"),e.fillStyle=u,e.fillRect(0,a(1.3),t,a(.95)-a(1.3))}else{e.fillStyle="#cfd2d4",e.fillRect(0,0,t,n),e.fillStyle="#8e9295",e.fillRect(0,0,t,a(3.5)),e.fillStyle="#101315",e.beginPath(),e.roundRect(o(-1.42),a(3.42),o(1.42)-o(-1.42),a(1.95)-a(3.42),30*r),e.fill();let l=e.createLinearGradient(0,a(3.2),0,a(2.1));l.addColorStop(0,"#5a6870"),l.addColorStop(.45,"#25303a"),l.addColorStop(1,"#141a1d"),e.fillStyle=l,e.fillRect(o(-1.3),a(3.12),o(1.3)-o(-1.3),a(2.05)-a(3.12)),e.fillStyle="#0a0b0c",e.fillRect(o(-.36),a(3.12),o(.36)-o(-.36),a(2.05)-a(3.12)),e.fillStyle="rgba(60,72,80,.8)",e.fillRect(o(-.3),a(3),o(.3)-o(-.3),a(2.3)-a(3)),e.fillStyle="#050607",e.fillRect(o(-.78),a(3.37),o(.78)-o(-.78),a(3.17)-a(3.37)),e.fillStyle=i==="chuo"?"#ff8a2a":"#ffd23a",e.font=`700 ${20*r}px ${Rl}`,e.textAlign="center",e.fillText(i==="chuo"?"\u5FEB\u901F":"\u5404\u99C5\u505C\u8ECA",o(0),a(3.21)),e.fillStyle=Ud[i],e.fillRect(0,a(1.95),t,a(1.62)-a(1.95));for(let u of[-1,1])e.fillStyle="#1d1f21",e.beginPath(),e.roundRect(o(u*1.02)-34*r,a(1.47)-13*r,68*r,26*r,6*r),e.fill(),e.fillStyle="#fff6dc",e.fillRect(o(u*1.02)-26*r,a(1.47)-7*r,28*r,14*r),e.fillStyle="#6a1512",e.fillRect(o(u*1.02)+8*r,a(1.47)-6*r,16*r,12*r);let c=e.createLinearGradient(0,a(1.4),0,a(.95));c.addColorStop(0,"rgba(60,50,40,0)"),c.addColorStop(1,"rgba(50,42,35,.4)"),e.fillStyle=c,e.fillRect(0,a(1.4),t,a(.95)-a(1.4))}Zt(e,t,n,{streaks:.3,stains:.2,seed:81})},{rough:i==="maru"?.3:.32,metal:i==="maru"?.08:.3,clean:!0})}function Od(i,e){let t=Nd(i),n=D1(t),r=Ld(t),s=Fd(i),o=s-.5,a=o/2,l=i==="maru",c=Dd[go(i)],u=Ou[go(i)],d=new At,h=new Map,f=(x,S)=>{S.attributes.uv||S.setAttribute("uv",new De(new Float32Array(S.attributes.position.count*2),2));let P=h.get(x);P||(P=[],h.set(x,P)),P.push(S.index?S.toNonIndexed():S)},p=(x,S,P,w,E,R,I,A=0)=>{let L=new dt(E,R,I);A&&L.rotateX(A),L.translate(S,P,w),f(x,L)},y=(x,S,P,w,E,R,I,A)=>{let L=new On,O=E/2-A,F=I/2-A;L.moveTo(-O,-I/2),L.lineTo(O,-I/2),L.absarc(O,-F,A,-Math.PI/2,0,!1),L.lineTo(E/2,F),L.absarc(O,F,A,0,Math.PI/2,!1),L.lineTo(-O,I/2),L.absarc(-O,F,A,Math.PI/2,Math.PI,!1),L.lineTo(-E/2,-F),L.absarc(-O,-F,A,Math.PI,Math.PI*1.5,!1);let H=new Yn(L,{depth:R,bevelEnabled:!0,bevelSize:Math.min(.04,R*.3),bevelThickness:Math.min(.04,R*.3),bevelSegments:2,curveSegments:4});H.rotateX(-Math.PI/2),H.translate(S,P-R/2,w),f(x,H)},m=(x,S,P,w,E,R,I,A=12)=>{let L=new qt(E,E,R,A);I==="x"?L.rotateZ(Math.PI/2):I==="z"&&L.rotateX(Math.PI/2),L.translate(S,P,w),f(x,L)},g=(x,S,P,w,E)=>{let R=[],I=[],A=[];for(let j=0;j<S;j++)for(let he=0;he<x;he++){let ne=P(he,j);R.push(ne[0],ne[1],ne[2]),I.push(ne[3],ne[4])}for(let j=0;j+1<S;j++)for(let he=0;he+1<x;he++){let ne=j*x+he,z=ne+1,xe=ne+x,_e=xe+1;A.push(ne,z,_e,ne,_e,xe)}let L=new ht;L.setAttribute("position",new De(R,3)),L.setAttribute("uv",new De(I,2)),L.setIndex(A),L.computeVertexNormals();let O=0,F=L.attributes.normal,H=L.attributes.position,G=new k,q=new k;for(let j=0;j<F.count;j++)G.fromBufferAttribute(H,j),q.fromBufferAttribute(F,j),O+=Math.sign(E(G,q));if(O<0){for(let j=0;j<A.length;j+=3){let he=A[j+1];A[j+1]=A[j+2],A[j+2]=he}L.setIndex(A),L.computeVertexNormals()}f(w,L)},v=U1(i,e),T=Qe(l?5920596:9080465,{rough:.6,metal:l?.15:.35}),b=(x,S,P)=>P>0&&e?a+L1(i,x,S):P*a;{let x=[0];for(let w=1;w<n.length;w++)x.push(x[w-1]+Math.hypot(n[w][0]-n[w-1][0],n[w][1]-n[w-1][1]));let S=n.findIndex(w=>w[1]>=c-.01),P=4;for(let w of[1,-1])for(let[E,R,I]of[[0,S,v],[S,n.length-1,T]])g(P+1,R-E+1,(A,L)=>{let O=n[E+L],F=A/P,H=F<=0?b(O[0],O[1],-1):F>=1?b(O[0],O[1],1):-a+o*F;return[w*O[0],O[1],H,H/s+.5,x[E+L]/r]},I,(A,L)=>L.x*A.x+L.y*(A.y-2))}let _=Qe(l?12067613:11843771,{rough:.45,metal:l?.1:.5}),M=F1(i);for(let x of[-1,1])if(e&&x>0){g(23,n.length,(E,R)=>{let[I,A]=n[R],L=I*(-1+2*E/22);return[L,A,b(L,A,1),L/(2*u)+.5,(A-.95)/2.75]},M,(E,R)=>R.z);let w=Qe(2763822,{rough:.6,metal:.4});l?(g(23,2,(E,R)=>{let I=n[0][0]*.92*(-1+2*E/22);return[I,R?1:.42,b(I,1,1)-.06-(1-R)*.05,0,0]},w,(E,R)=>R.z),p(Qe(3815478,{rough:.5,metal:.6}),0,.78,a+.55,.28,.2,.5)):(p(w,0,.6,a+.12,2.4,.5,.1,.3),p(Qe(3815478,{rough:.5,metal:.6}),0,.82,a+.35,.3,.22,.55));for(let E of[-1,1])p(Qe(1118481),E*.55,2.12,b(E*.55,2.12,1)+.02,.03,.5,.02)}else{let P=[...t.map(([L,O])=>[-L,O]),...[...t].reverse().map(([L,O])=>[L,O])];P.push(P[0]);let w=[],E=[],R=0,I=2.2;for(let L=0;L+1<P.length;L++){let O=P[L],F=P[L+1],H=[O,F,[R,I]],G=x>0?[0,1,2]:[0,2,1];for(let q of G){let j=H[q];w.push(j[0],j[1],x*a),E.push(0,0)}}for(let L=0;L<w.length;L+=9){let O=w[L+3]-w[L],F=w[L+4]-w[L+1],H=w[L+6]-w[L],G=w[L+7]-w[L+1];if((O*G-F*H)*x<0)for(let q=0;q<3;q++){let j=w[L+3+q];w[L+3+q]=w[L+6+q],w[L+6+q]=j}}let A=new ht;A.setAttribute("position",new De(w,3)),A.setAttribute("uv",new De(E,2)),A.computeVertexNormals(),f(_,A),p(Qe(1842462,{rough:.9}),0,2,x*(a+.12),1.05,2.05,.24);for(let L=0;L<4;L++)p(Qe(2895150,{rough:.8}),0,2,x*(a+.03+L*.055),1.09,2.09,.015)}{let x=t[t.length-1][1];if(l){let S=Qe(8224897,{rough:.6,metal:.2}),P=Qe(6975089,{rough:.6,metal:.3});for(let w of[-4.4,4.4]){y(S,0,x+.08,w,1.9,.16,3.3,.35);for(let E=-5;E<=5;E++)p(P,0,x+.165,w+E*.26,1.4,.01,.07)}}else{let S=Qe(12172736,{rough:.45,metal:.55}),P=Qe(4869713,{rough:.6,metal:.4});for(let w of[-4.6,4.6]){y(S,0,x+.14,w,1.9,.28,2.6,.2);for(let E of[-1,1])m(P,E*.45,x+.29,w,.32,.03,"y",16)}}for(let S of[-1,1])p(Qe(7238261,{rough:.5,metal:.6}),S*(t[5][0]-.02),c,0,.05,.05,o);if(!l&&!e){let S=Qe(3948353,{rough:.5,metal:.6}),P=Qe(14078664,{rough:.4}),w=1.2;for(let I of[-1,1])m(P,I*.5,x+.12,w,.08,.22,"y",8);p(S,0,x+.26,w,1.2,.06,.6);let E=(I,A,L,O,F,H,G)=>{let q=new k(I,A,L),j=new k(O,F,H),he=q.distanceTo(j),ne=new qt(G,G,he,6);ne.applyQuaternion(new Qt().setFromUnitVectors(new k(0,1,0),j.clone().sub(q).normalize())),ne.translate((I+O)/2,(A+F)/2,(L+H)/2),f(S,ne)},R=4.95;E(0,x+.3,w-.3,0,x+.85,w+.9,.05),E(0,x+.85,w+.9,0,R-.05,w-.2,.035),p(S,0,R,w-.2,1.8,.05,.1),p(S,0,R-.06,w-.2,1.4,.04,.3)}}{let x=Qe(1513498,{rough:.85}),S=Qe(5001041,{rough:.6,metal:.4}),P=Qe(2763564,{rough:.7,metal:.3});p(x,0,.94,0,2.5,.1,o-6.4);let w=It(i.length*3+(e?1:0));for(let E=-a+4.6;E<a-4.6;){let R=.8+w()*1.8,I=(w()<.5?-1:1)*(.55+w()*.35);p(w()<.5?S:P,I,.68,E+R/2,.7+w()*.4,.45+w()*.15,R),E+=R+.2+w()*.6}l&&p(Qe(3948096,{rough:.6,metal:.3}),0,.9,0,t[0][0]*2-.04,.16,o-5.6)}{let x=Qe(2960169,{rough:.6,metal:.5}),S=Qe(3814448,{rough:.4,metal:.7}),P=Qe(10131606,{rough:.25,metal:.9}),w=Qe(4867908,{rough:.5,metal:.5}),E=l?.7175:.5335;for(let R of[-a+2.6,a-2.6]){for(let I of[-1,1]){p(x,I*(E+.3),.62,R,.14,.22,2.5);for(let A of[-1.05,1.05])p(x,I*(E+.3),.46,R+A,.2,.24,.36),m(w,I*(E+.3),.66,R+A,.09,.22,"y",8),m(S,I*(E+.02),.43,R+A,.43,.1,"x",18),m(P,I*E,.43,R+A,.43,.04,"x",18);l&&(p(x,I*1.25,.45,R,.5,.08,.35),p(Qe(5920336,{rough:.5,metal:.6}),I*1.45,.22,R,.3,.05,.4))}for(let I of[-1.05,1.05])m(x,0,.43,R+I,.08,2*E,"x",8);p(x,0,.78,R,2,.16,.5)}}for(let[x,S]of h){let P=Hi(S.map(w=>{let E=w.clone();for(let R of Object.keys(E.attributes))R!=="position"&&R!=="normal"&&R!=="uv"&&E.deleteAttribute(R);return E}),!1);P&&d.add(new rt(P,x))}return d.traverse(x=>{x instanceof rt&&(x.castShadow=!0,x.receiveShadow=!0)}),{name:i+(e?"_cab":""),kind:i,cab:e,len:s,group:d}}function Vl(i,e,t,n,r,s,o){let a=n*n/(2*r),l=n/r;return c=>{let u=c-s;if(u<-l){let y=e-a+(u+l)*n;return y<i?null:y}if(u<0){let y=u+l;return e-a+n*y-.5*r*y*y}if(u<o)return e;let d=u-o,h=22,f=h/r,p=d<f?e+.5*r*d*d:e+.5*r*f*f+h*(d-f);return p>t?null:p}}function Bd(i){let t=(_,M)=>{let x=0,S=_.len;for(let P=0;P<40;P++){let w=(x+S)/2;_.at(w).x<M?x=w:S=w}return(x+S)/2},n=(_,M)=>{let x=0,S=_.len;for(let P=0;P<40;P++){let w=(x+S)/2;_.at(w).x>M?x=w:S=w}return(x+S)/2},r=i.maruA.reversed(),s=i.maruB,o=n(r,$r),a=n(r,es),l=t(s,$r),c=t(s,es),u=t(s,51)+108+5*.5,d=_=>{let M=u+11*_;return M<l-30||M>c+150?null:M},h=_=>{let M=_-78,x=a-20+(M>0?8*M+.12*M*M:8*M);return x<a-150||x>o+150?null:x},f=i.chuoN,p=i.chuoS.reversed(),y=i.sobuA,m=i.sobuB.reversed(),g=_=>M=>Mn(_.at(M).x),v=_=>M=>Qr(_.at(M).x),T=[{kind:"maru",path:r,y:()=>nt,cars:6,len:18,gap:.5,visible:_=>_>a-16&&_<o+16,head:h},{kind:"maru",path:s,y:()=>nt,cars:6,len:18,gap:.5,visible:_=>_>l-16&&_<c+16,head:d},{kind:"chuo",path:f,y:g(f),cars:10,len:20,gap:.5,head:Vl(t(f,-420),t(f,64),t(f,1200),16,1,-55,35)},{kind:"chuo",path:p,y:g(p),cars:10,len:20,gap:.5,head:Vl(n(p,900),n(p,-128),n(p,-700),16,1,55,35)},{kind:"sobu",path:y,y:v(y),cars:10,len:20,gap:.5,head:Vl(t(y,-420),t(y,62),t(y,1500),16,.9,-62,35)},{kind:"sobu",path:m,y:v(m),cars:10,len:20,gap:.5,head:Vl(n(m,1100),n(m,-128),n(m,-700),15,.9,100,30)}],b=[...T];for(let _ of T)if(_.kind!=="maru"){let M=_.head;b.push({..._,head:x=>M(x-150/2)})}return{runs:b,period:150}}function zd(i,e){let t=[];for(let n of i.runs){let r=(e%i.period+i.period)%i.period;for(let s of[r-i.period,r,r+i.period]){let o=n.head(s);if(o!==null)for(let a=0;a<n.cars;a++){let l=o-a*(n.len+n.gap)-1.6,c=l-n.len+3.2;if(c<-50||l>n.path.len+50||n.visible&&!n.visible((l+c)/2))continue;let u=n.path.at(l),d=n.path.at(c),h=n.y(l),f=n.y(c),p=new k((u.x+d.x)/2,(h+f)/2,(u.z+d.z)/2),y=new k(u.x-d.x,h-f,u.z-d.z).normalize(),m=new k().crossVectors(y,new k(0,1,0)).normalize(),g=new k().crossVectors(m,y),v=new ut().makeBasis(m.multiplyScalar(-1),g,y).setPosition(p),T=a===0||a===n.cars-1;a===n.cars-1&&v.multiply(new ut().makeRotationY(Math.PI)),t.push({kind:n.kind,cab:T,front:a===0,m:v})}}}return t}function O1(i){return(e,t,n)=>{if(e>-160&&e<300){let r=i.riverS.project(e,t);if(r.lat<0&&r.dist<80){let s=i.chuoS.project(e,t);if(s.lat>-4&&s.dist<60)return Mn(e)-.6}}if(e>-20&&e<82){let r=i.sotobori.project(e,t),s=i.maruA.project(e,t),o=i.maruB.project(e,t),a=s.lat>-8.5&&o.lat<8.5&&s.dist<30;if(r.dist<10&&r.lat>=-rn-1&&r.lat<rn+2.5&&a&&e>8)return Math.min(n,nt-.5);if(r.dist<10&&r.lat>=-rn+1.5&&r.lat<rn+1)return i.sbY(e,t);let l=i.riverN.project(e,t);if(e>8&&r.lat<-rn+1.5&&l.lat>0&&l.dist<40&&s.lat>-11&&o.lat<9&&s.dist<30)return Math.min(n,nt-.5,4.6+Math.max(0,l.lat-.8)*.6)}return n}}function B1(i,e,t){let n=i.roads.filter(a=>Gl[a.k]&&!a.bridge).map(a=>({w:Gl[a.k],g:a.g})),r=(a,l,c)=>{let u=1e9;for(let d=1;d<c.length;d++){let h=c[d-1][0],f=c[d-1][1],p=c[d][0]-h,y=c[d][1]-f,m=p*p+y*y||1,g=Math.max(0,Math.min(1,((a-h)*p+(l-f)*y)/m));u=Math.min(u,Math.hypot(a-h-p*g,l-f-y*g))}return u},s=(a,l,c)=>{let u=!1;for(let d=0,h=c.length-1;d<c.length;h=d++){let[f,p]=c[d],[y,m]=c[h];p>l!=m>l&&a<(y-f)*(l-p)/(m-p)+f&&(u=!u)}return u},o=t.filter(a=>Math.hypot(a.g[0][0],a.g[0][1])<900);return(a,l,c)=>{for(let h of n)if(r(a,l,h.g)<h.w/2+c)return!1;for(let h of i.rails)if(r(a,l,h.g)<3+c)return!1;let u=e.riverN.project(a,l),d=e.riverS.project(a,l);if(u.dist<60&&d.dist<60&&u.lat<c&&d.lat>-c)return!1;for(let h of o)if(Math.abs(h.g[0][0]-a)<150&&Math.abs(h.g[0][1]-l)<150&&s(a,l,h.g))return!1;return!0}}function z1(i,e){let t=i.sotobori,n=2,r=Math.ceil(t.len/n)+1,s=[];for(let d=0;d<r;d++){let h=t.at(d*n);s.push(e.raw(h.x,h.z))}let o=12,a=s.map((d,h)=>{let f=0,p=0;for(let y=-o;y<=o;y++){let m=s[Math.min(r-1,Math.max(0,h+y))],g=1-Math.abs(y)/(o+1);f+=m*g,p+=g}return f/p}),l=nt+4.6,c=0;for(let d=0;d<r;d++){let h=t.at(d*n).x;h>14&&h<42&&(c=Math.max(c,l-a[d]))}let u=a.map((d,h)=>{let f=t.at(h*n).x,p=f<14?14-f:f>42?f-42:0,y=Math.max(0,1-p/30);return d+c*y*y*(3-2*y)});return(d,h)=>{let f=Math.max(0,Math.min(t.len,t.project(d,h).s))/n,p=Math.min(r-2,Math.floor(f)),y=f-p;return u[p]*(1-y)+u[p+1]*y}}async function Gd(i,e=()=>{},t={}){ed("summer");let[n,r,s,o,a,l]=await Promise.all([i.bin("dem_near.bin"),i.bin("dem_far.bin"),i.json("osm.json"),i.json("plateau.json"),i.image("photo_near.jpg"),i.image("photo_far.jpg")]);await td(i.texture,t.normals),Pl.length=0,xu.length=0,vu(!0),await e("data");let c=new Ll(_u(n),_u(r)),u=fd(s);c.flatten((b,_)=>{if(b<-250||b>800)return!1;let M=u.riverN.project(b,_),x=u.riverS.project(b,_);return M.dist<28&&M.lat<26||x.dist<28&&x.lat>-26||M.lat<0&&x.lat>0&&M.dist<200});let d=gd(u,c);u.sbY=z1(u,c),c.override=O1(u);let h=xd(u);c.hole=(b,_)=>h(b,_)||b>wt.x0+.5&&b<wt.x1-.5&&_>wt.z0-12&&_<wt.z1+2&&c.raw(b,_)<17;let f=new At;f.add(hd(c,Mu(a,640,c),Mu(l,5e3,c),t.detail??1)),await e("ground"),f.add(yd(u,d)),f.add(Md(u,(b,_)=>c.height(b,_))),f.add(Rd()),await e("rail");let p=(b,_)=>Math.hypot(b,_)<450||b>0&&Math.abs(Math.atan2(_,b)-.35)<.75,y=(b,_)=>{if(h(b,_))return!0;if(b>-170&&b<300){let M=u.riverS.project(b,_),x=u.chuoS.project(b,_);if(M.lat<.5&&x.lat>-2.5&&x.dist<70)return!0}return!1},m=o.buildings.map((b,_)=>({id:-1-_,key:b.id,g:b.g,h:b.h,lv:null,mh:null,ml:null,part:!1,k:"yes"})),g=(b,_)=>{if(b<40||b>330)return null;let M=u.riverN.project(b,_);if(!(M.lat>0&&M.lat<22&&M.dist<40))return null;let x=u.riverN.dir(M.s,4),S=u.riverN.at(M.s),P=x.dz,w=-x.dx;return(b-S.x)*P+(_-S.z)*w<0&&(P=-P,w=-w),{tx:x.dx,tz:x.dz,nx:P,nz:w}};f.add(Ed(m,c,y,{radius:2600,keep:p,riverside:g})),f.add(Cd(u,c,B1(s,u,m))),f.add(Pd(s,u,c,(b,_)=>c.hole(b,_))),vu(!1),await e("town");let v=Bd(u),T=[];for(let b of["chuo","sobu","maru"])for(let _ of[!1,!0])T.push(Od(b,_));return{world:f,ground:c,lines:u,models:T,timetable:v,walkways:[...Pl],obstacles:[...xu]}}var hr={path:""};async function kd(i){let e=await fetch(hr.path+"textures/"+i+".jpg");if(!e.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC textures/"+i+".jpg");let t=await createImageBitmap(await e.blob()),n=document.createElement("canvas");n.width=t.width,n.height=t.height,n.getContext("2d",{willReadFrequently:!0}).drawImage(t,0,0);let r=new Xt(n);return r.name=i,r.colorSpace=i.endsWith("_nor")?zn:Ut,r.anisotropy=8,r.wrapS=r.wrapT=Gt,r.needsUpdate=!0,r}var Vd={bin:async i=>{let e=await fetch(hr.path+"data/"+i);if(!e.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+i);return e.arrayBuffer()},json:async i=>{let e=await fetch(hr.path+"data/"+i);if(!e.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+i);return e.json()},image:async i=>{let e=await fetch(hr.path+"data/"+i);if(!e.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+i);let t=await createImageBitmap(await e.blob()),n=document.createElement("canvas");return n.width=t.width,n.height=t.height,n.getContext("2d",{willReadFrequently:!0}).drawImage(t,0,0),n},texture:kd};function G1(i){let e=new Float32Array(i.length);for(let t=0;t<i.length;t++)e[t]=er.fromHalfFloat(i[t]);return e}function Hd(i){let e=new DataView(i),t=n=>e.getFloat32(16+n*4,!0);return{nu:e.getUint32(4,!0),nv:e.getUint32(8,!0),ny:e.getUint32(12,!0),u0:t(0),v0:t(1),y0:t(2),pu:t(3),pv:t(4),py:t(5),data:new Uint8Array(i,3,1)[0]===50?G1(new Uint16Array(i,40)):new Float32Array(i,40)}}function k1(i){let e=i.nu*i.nv*i.ny,t=[];for(let n=0;n<6;n++){let r=new Uint16Array(e*4);for(let o=0;o<e;o++){for(let a=0;a<3;a++)r[o*4+a]=er.toHalfFloat(Math.max(0,i.data[o*18+n*3+a]));r[o*4+3]=er.toHalfFloat(1)}let s=new Dr(r,i.nu,i.nv,i.ny);s.format=ln,s.type=Ft,s.minFilter=s.magFilter=Ct,s.wrapS=s.wrapT=s.wrapR=Xn,s.needsUpdate=!0,t.push(s)}return t}function Wd(i,e,t){let n=k1(e),r={giTex0:{value:n[0]},giTex1:{value:n[1]},giTex2:{value:n[2]},giTex3:{value:n[3]},giTex4:{value:n[4]},giTex5:{value:n[5]},giOrigin:{value:new k(e.u0,e.v0,e.y0)},giPitch:{value:new k(e.pu,e.pv,e.py)},giCount:{value:new k(e.nu,e.nv,e.ny)},giAxes:{value:new Et(Su.x,Su.z,Tu.x,Tu.z)},giScale:{value:t}},s=new Set;return i.traverse(o=>{if(!(o instanceof rt))return;let a=o.material;if(!(a instanceof Vt)||s.has(a))return;s.add(a);let l=a.onBeforeCompile,c=a.customProgramCacheKey(),u=a.userData,d=typeof u.weather=="number"?u.weather:1,h=!(u.organic||u.canopy||u.indoor||u.lamp||u.clean)&&!a.transparent&&a.emissive.r+a.emissive.g+a.emissive.b<=0&&d>0;a.onBeforeCompile=(f,p)=>{l?.call(a,f,p),Object.assign(f.uniforms,r,{weatherAmt:{value:d}}),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vGiWorld;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
          { vec4 gp=vec4(transformed,1.0);
            #ifdef USE_INSTANCING
              gp=instanceMatrix*gp;
            #endif
            vGiWorld=(modelMatrix*gp).xyz; }`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vGiWorld;
        uniform highp sampler3D giTex0,giTex1,giTex2,giTex3,giTex4,giTex5;
        uniform vec3 giOrigin,giPitch,giCount;uniform vec4 giAxes;uniform float giScale;uniform float weatherAmt;
        ${h?`
        float wvh(ivec2 p){uint h=uint(p.x)*1597334677u^uint(p.y)*3812015801u;h^=h>>16;h*=2246822519u;h^=h>>13;return float(h&65535u)/65535.;}
        float wvn(vec2 x){vec2 i=floor(x),f=x-i;f=f*f*(3.-2.*f);ivec2 k=ivec2(i);
          float a=wvh(k),b=wvh(k+ivec2(1,0)),c=wvh(k+ivec2(0,1)),d=wvh(k+ivec2(1,1));return a+(b-a)*f.x+(c-a)*f.y+(a-b-c+d)*f.x*f.y;}`:""}`).replace("#include <map_fragment>",h?`#include <map_fragment>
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
        }`)},a.customProgramCacheKey=()=>"gi"+(h?"w":"")+c,a.needsUpdate=!0}),s.size}var Pn=new URLSearchParams(location.search),V1=document.getElementById("status"),Bu=i=>{V1.textContent=i},zu=async i=>{let e=await fetch(i);if(!e.ok)throw Error(i);return e.arrayBuffer()};function H1(i){let e=new DataView(i),t=e.getUint32(4,!0),n=e.getUint32(8,!0),r=new Uint8Array(i,12),s=new Float32Array(t*n*4);for(let a=0;a<n;a++)for(let l=0;l<t;l++){let c=a*t+l,u=((n-1-a)*t+l)*4,d=r[c*4+3],h=d?Math.pow(2,d-136):0;s[u]=(r[c*4]+.5)*h,s[u+1]=(r[c*4+1]+.5)*h,s[u+2]=(r[c*4+2]+.5)*h,s[u+3]=1}let o=new ti(s,t,n,ln,Cn);return o.mapping=Vr,o.colorSpace=$i,o.magFilter=o.minFilter=Ct,o.generateMipmaps=!1,o.wrapS=Gt,o.needsUpdate=!0,o}async function W1(i,e,t,n,r){let s=await(await fetch(`../data/clouds_${t}.json`)).json(),o=await new Ns().loadAsync(`../data/clouds_${t}.webp`);o.colorSpace=zn,o.premultiplyAlpha=!1,o.generateMipmaps=!1,o.minFilter=o.magFilter=Ct,o.wrapS=Gt;let a=await zu(`../data/clouds_${t}_clear.bin`),l=new DataView(a),c=l.getUint32(4,!0),u=l.getUint32(8,!0),d=new Float32Array(a,12,c*u*3),h=new Float32Array(c*u*4);for(let m=0;m<c*u;m++)h[m*4]=d[m*3],h[m*4+1]=d[m*3+1],h[m*4+2]=d[m*3+2],h[m*4+3]=1;let f=new ti(h,c,u,ln,Cn);f.magFilter=f.minFilter=Ct,f.wrapS=Gt,f.needsUpdate=!0;let p=new Pt({side:fn,depthWrite:!1,fog:!1,uniforms:{pano:{value:i},layer:{value:o},clear:{value:f},sun:{value:e},e0:{value:s.e0},e1:{value:s.e1},S:{value:s.scale},view:{value:n},sat:{value:r}},vertexShader:`varying vec3 vDir;void main(){vDir=(modelMatrix*vec4(position,0.)).xyz;
      vec4 p=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);gl_Position=p.xyww;}`,fragmentShader:`precision highp float;varying vec3 vDir;
      uniform sampler2D pano,layer,clear;uniform vec3 sun;uniform float e0,e1,S,view,sat;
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
        gl_FragColor=vec4(v,1.);
      }`}),y=new rt(new Ps(8e3,64,32),p);return y.frustumCulled=!1,y.renderOrder=-1,y}async function X1(){let i=new gl({antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0});i.setPixelRatio(Math.min(devicePixelRatio,2)),i.setSize(innerWidth,innerHeight),i.toneMapping=rr,i.toneMappingExposure=Number(Pn.get("exposure")??1.6),i.shadowMap.enabled=!0,i.shadowMap.type=Ea,document.body.prepend(i.domElement),Bu("\u5730\u5F62\u3068\u5EFA\u7269\u306E\u30C7\u30FC\u30BF\u3092\u8AAD\u307F\u8FBC\u307F\u4E2D"),hr.path="../";let e=Pn.get("sky")==="overcast"?"overcast":"clear",t=await zu(`../data/sky_${e}.bin`),{world:n,models:r,timetable:s}=await Gd(Vd,R=>Bu("\u7D44\u307F\u7ACB\u3066\u4E2D: "+R),{normals:!0}),o=new gs,a=H1(t);o.environment=a,o.environmentIntensity=1;let l=e==="clear"?new k(-.7,.4,.58).normalize():new k(-.45,.75,.48).normalize();o.environmentRotation.set(0,Math.atan2(l.z,l.x),0);let c=await W1(a,l,e,e==="clear"?1.15:.62,e==="clear"?2.2:1.3);o.add(c);let u=new Us(16773856,e==="clear"?3.2:.6);u.castShadow=!0,u.shadow.mapSize.set(4096,4096);let d=220;if(Object.assign(u.shadow.camera,{left:-d,right:d,top:d,bottom:-d,near:1,far:1200}),u.shadow.bias=-4e-4,u.shadow.normalBias=.06,u.shadow.radius=6,o.add(u,u.target),o.fog=new ms(12106948,6e-4),o.add(n),Pn.get("gi")!=="0")try{let R=Hd(await zu(`../data/gi_${e}.bin`));console.log("gi materials",Wd(n,R,Number(Pn.get("gis")??.87)))}catch(R){console.warn("no gi",R)}n.traverse(R=>{if(R instanceof rt&&R.material.userData?.water){let I=R.geometry.clone();I.translate(0,-Nt,0),I.rotateX(Math.PI/2);let A=new ho(I,{textureWidth:innerWidth,textureHeight:innerHeight,color:10134432,clipBias:.003}),L=A.material;L.fragmentShader=L.fragmentShader.replace("gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );","vec3 body=vec3(.028,.036,.03);gl_FragColor=vec4(mix(body,base.rgb*color,.82),1.);"),A.rotation.x=-Math.PI/2,A.position.y=Nt,R.visible=!1,R.parent.add(A)}});{let R=[];if(n.traverse(I=>{I instanceof rt&&I.material.name==="facade_glass"&&R.push(I.material)}),R.length){let I=new ar(512,{type:Ft,generateMipmaps:!0,minFilter:ii}),A=new ki(4,4e3,I);A.position.set(40,55,25),o.add(A),n.traverse(L=>{L instanceof rt&&L.material.name==="facade_glass"&&(L.visible=!1)}),A.update(i,o),n.traverse(L=>{L instanceof rt&&L.material.name==="facade_glass"&&(L.visible=!0)});for(let L of R){L.envMap=I.texture,L.envMapIntensity=.4;let O=L.onBeforeCompile,F=L.customProgramCacheKey();L.onBeforeCompile=(H,G)=>{O?.call(L,H,G),H.fragmentShader=H.fragmentShader.replace("#include <color_fragment>",`
            float glassPane=1.-clamp(dot(diffuseColor.rgb,vec3(.2126,.7152,.0722))*6.,0.,.85);
            #include <color_fragment>
            { vec3 tn=vColor.rgb;float mx=max(tn.r,max(tn.g,tn.b))+1e-4;
              float tb=clamp(.38+dot(tn,vec3(.2126,.7152,.0722))*1.2,.38,1.15);
              diffuseColor.rgb=mix(diffuseColor.rgb,(.5+.5*tn/mx)*tb*.38,glassPane); }`).replace("#include <metalness_fragment>",`#include <metalness_fragment>
metalnessFactor=mix(.1,1.,glassPane);`).replace("#include <opaque_fragment>",`{ vec3 tn=vColor.rgb;float mx=max(tn.r,max(tn.g,tn.b))+1e-4;float tl=dot(tn,vec3(.2126,.7152,.0722));
              outgoingLight*=mix(vec3(1.),(.25+.75*tn/mx)*mix(.6,1.,clamp(tl*2.5,0.,1.)),glassPane); }
            #include <opaque_fragment>`)},L.customProgramCacheKey=()=>F+"|glass",L.needsUpdate=!0}}}n.traverse(R=>{if(!(R instanceof rt))return;let I=R.material;if(!I||!I.map||!I.userData?.winBays||I.userData.winPatched)return;I.userData.winPatched=!0;let A=I.userData,L=I.onBeforeCompile,O=I.customProgramCacheKey();I.onBeforeCompile=(F,H)=>{L?.call(I,F,H),F.uniforms.winLit={value:A.winLit??.1},F.uniforms.winDepth={value:A.winDepth??1.5},F.uniforms.winBlind={value:A.winBlind??.4},F.vertexShader=F.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWinP;`).replace("#include <project_vertex>",`#include <project_vertex>
vWinP=(modelMatrix*vec4(transformed,1.)).xyz;`),F.fragmentShader=F.fragmentShader.replace("#include <common>",`#include <common>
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
totalEmissiveRadiance+=roomEm*roomK;`)},I.customProgramCacheKey=()=>O+"|win",I.needsUpdate=!0});let h=new Map;for(let R of r)h.set(R.name,R.group);let f=new At;o.add(f);let p=Number(Pn.get("t")??-30),y=()=>{f.clear();for(let R of zd(s,p)){let I=h.get(R.kind+(R.cab?"_cab":"")).clone();I.matrixAutoUpdate=!1,I.matrix.copy(R.m),f.add(I)}};y();let m=()=>Pn.get("fov")?Number(Pn.get("fov")):dd(innerWidth/innerHeight),g=new An(m(),innerWidth/innerHeight,.1,9e3),v={yaw:pi.yaw,pitch:pi.pitch};g.position.set(pi.x,pi.y,pi.z);let b={photo:pi,aerial:{x:-120,y:160,z:-160,yaw:.7,pitch:-.6},bank:{x:120,y:14,z:-20,yaw:2.6,pitch:-.15},platform:{x:30,y:13.8,z:32,yaw:.35,pitch:0}}[Pn.get("view")??"photo"]??pi;g.position.set(b.x,b.y,b.z),v.yaw=b.yaw,v.pitch=b.pitch,Pn.get("yaw")&&(v.yaw=Number(Pn.get("yaw"))),Pn.get("pitch")&&(v.pitch=Number(Pn.get("pitch")));let _=new bl(i);_.addPass(new _l(o,g));let M=new ao(o,g,innerWidth,innerHeight);M.updateGtaoMaterial({radius:1.2,distanceExponent:1.4,thickness:1.2,scale:1,samples:16}),M.blendIntensity=.9,Pn.get("ao")!=="0"&&_.addPass(M),_.addPass(new Tl),_.addPass(new Zr({uniforms:{tDiffuse:{value:null},warm:{value:e==="clear"?new k(1.035,1,.95):new k(1,1,1)},curve:{value:e==="clear"?.35:.15}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D tDiffuse;uniform vec3 warm;uniform float curve;varying vec2 vUv;
      void main(){vec4 c=texture2D(tDiffuse,vUv);vec3 v=clamp(c.rgb*warm,0.,1.);v+=(v*v*(3.-2.*v)-v)*curve;
        vec2 d=vUv-.5;v*=1.-.35*dot(d,d);gl_FragColor=vec4(v,c.a);}`})),_.addPass(new Al),addEventListener("resize",()=>{g.aspect=innerWidth/innerHeight,g.fov=m(),g.updateProjectionMatrix(),i.setSize(innerWidth,innerHeight),_.setSize(innerWidth,innerHeight)});let x=new Set;addEventListener("keydown",R=>{if(x.add(R.code),R.code==="KeyT"&&(p=0,y()),R.code==="KeyY"){let I=new URLSearchParams(location.search);e==="clear"?I.set("sky","overcast"):I.delete("sky"),location.search=I.toString()}}),addEventListener("keyup",R=>x.delete(R.code)),i.domElement.addEventListener("click",()=>i.domElement.requestPointerLock?.()),addEventListener("mousemove",R=>{document.pointerLockElement===i.domElement&&(v.yaw+=R.movementX*.0022,v.pitch=Math.max(-1.4,Math.min(1.4,v.pitch-R.movementY*.0022)))});let S=Pn.get("still")===null,P=performance.now(),w=0;function E(R){let I=Math.min(.05,(R-P)/1e3);P=R;let A=(x.has("ShiftLeft")?14:4)*I,L=Au(v.yaw,0),O=new k(-L.z,0,L.x);x.has("KeyW")&&g.position.addScaledVector(L,A),x.has("KeyS")&&g.position.addScaledVector(L,-A),x.has("KeyD")&&g.position.addScaledVector(O,A),x.has("KeyA")&&g.position.addScaledVector(O,-A),x.has("KeyE")&&(g.position.y+=A),x.has("KeyQ")&&(g.position.y-=A),g.lookAt(g.position.clone().add(Au(v.yaw,v.pitch))),S&&w>4&&(p+=I,y());let F=g.position.clone().addScaledVector(L,d*.6);u.target.position.copy(F),u.position.copy(F).addScaledVector(l,500),c.position.copy(g.position),_.render(I),++w===4&&(document.body.classList.add("ready"),window.__ready=!0),requestAnimationFrame(E)}requestAnimationFrame(E)}X1().catch(i=>{console.error(i),Bu("\u30A8\u30E9\u30FC: "+(i?.message??i))});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
