/* Wzorzec atlasu układu nerwowego. three.js (MIT). Modele: patrz dane/LICENCJE.md */
(()=>{var Pc=0,ja=1,kc=2;var Ns=1,Lc=2,rs=3,rn=0,Ge=1,zn=2,qn=0,oi=1,Ya=2,$a=3,Za=4,Dc=5;var Ai=100,Nc=101,Fc=102,Uc=103,Oc=104,Bc=200,Vc=201,Gc=202,Hc=203,Ja=204,Ka=205,Wc=206,Xc=207,qc=208,jc=209,Yc=210,$c=211,Zc=212,Jc=213,Kc=214,Ir=0,Pr=1,kr=2,$i=3,Lr=4,Dr=5,Zi=6,Nr=7,Qa=0,Qc=1,th=2,In=0,tl=1,el=2,nl=3,il=4,sl=5,rl=6,ol=7;var al=300,jn=301,ai=302,Fs=303,Us=304,Fr=1e3,bn=1001,Ur=1002,oe=1003,lo=1004;var ll=1005;var Ee=1006,eh=1007;var Ti=1008;var Qe=1009,cl=1010,hl=1011,os=1012,co=1013,tn=1014,De=1015,_n=1016,ho=1017,uo=1018,Ei=1020,ul=35902,dl=35899,fl=1021,pl=1022,He=1023,Tn=1026,Pn=1027,ml=1028,fo=1029,li=1030,po=1031;var mo=1033,Os=33776,Bs=33777,Vs=33778,Gs=33779,go=35840,_o=35841,xo=35842,yo=35843,vo=36196,Mo=37492,wo=37496,So=37488,bo=37489,Hs=37490,Ao=37491,To=37808,Eo=37809,Co=37810,Ro=37811,zo=37812,Io=37813,Po=37814,ko=37815,Lo=37816,Do=37817,No=37818,Fo=37819,Uo=37820,Oo=37821,Bo=36492,Vo=36494,Go=36495,Ho=36283,Wo=36284,Ws=36285,Xo=36286;var Ms=2300,Or=2301,Cr=2302,Va=2303,Ga=2400,Ha=2401,Wa=2402;var nh=3200;var gl=0,ih=1,xn="",Je="srgb",Mi="srgb-linear",ws="linear",ne="srgb";var Rr=7680;var sh=519,rh=512,oh=513,ah=514,_l=515,lh=516,ch=517,xl=518,yl=519,hh=35044;var vl="300 es",nn=2e3,Ss=2001;function Gu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Hu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Hu.Float16Array=Float16Array);function Wu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ji(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function uh(){let i=Ji("canvas");return i.style.display="block",i}var ac={},Ki=null;function Ml(...i){let t="THREE."+i.shift();Ki?Ki("log",t,...i):console.log(t,...i)}function dh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Bt(...i){i=dh(i);let t="THREE."+i.shift();if(Ki)Ki("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ut(...i){i=dh(i);let t="THREE."+i.shift();if(Ki)Ki("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function An(...i){let t=i.join(" ");t in ac||(ac[t]=!0,Bt(...i))}function fh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ph={[Ir]:Ir,[kr]:Zi,[Lr]:Lr,[$i]:Dr,[Pr]:Pr,[Zi]:kr,[Nr]:Nr,[Dr]:$i},En=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Pe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var xa=Math.PI/180,Br=180/Math.PI;function Xs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pe[i&255]+Pe[i>>8&255]+Pe[i>>16&255]+Pe[i>>24&255]+"-"+Pe[t&255]+Pe[t>>8&255]+"-"+Pe[t>>16&15|64]+Pe[t>>24&255]+"-"+Pe[e&63|128]+Pe[e>>8&255]+"-"+Pe[e>>16&255]+Pe[e>>24&255]+Pe[n&255]+Pe[n>>8&255]+Pe[n>>16&255]+Pe[n>>24&255]).toLowerCase()}function Kt(i,t,e){return Math.max(t,Math.min(e,i))}function Xu(i,t){return(i%t+t)%t}function ya(i,t,e){return(1-e)*i+e*t}function qo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function wl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function qu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=wl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function ju(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=wl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Gt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Cn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],p=n[s+3],d=r[o+0],g=r[o+1],x=r[o+2],_=r[o+3];if(p!==_||l!==d||c!==g||h!==x){let f=l*d+c*g+h*x+p*_;f<0&&(d=-d,g=-g,x=-x,_=-_,f=-f);let u=1-a;if(f<.9995){let M=Math.acos(f),b=Math.sin(M);u=Math.sin(u*M)/b,a=Math.sin(a*M)/b,l=l*u+d*a,c=c*u+g*a,h=h*u+x*a,p=p*u+_*a}else{l=l*u+d*a,c=c*u+g*a,h=h*u+x*a,p=p*u+_*a;let M=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=M,c*=M,h*=M,p*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],p=r[o],d=r[o+1],g=r[o+2],x=r[o+3];return t[e]=a*x+h*p+l*g-c*d,t[e+1]=l*x+h*d+c*p-a*g,t[e+2]=c*x+h*g+a*d-l*p,t[e+3]=h*x-a*p-l*d-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),p=a(r/2),d=l(n/2),g=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=d*h*p+c*g*x,this._y=c*g*p-d*h*x,this._z=c*h*x+d*g*p,this._w=c*h*p-d*g*x;break;case"YXZ":this._x=d*h*p+c*g*x,this._y=c*g*p-d*h*x,this._z=c*h*x-d*g*p,this._w=c*h*p+d*g*x;break;case"ZXY":this._x=d*h*p-c*g*x,this._y=c*g*p+d*h*x,this._z=c*h*x+d*g*p,this._w=c*h*p-d*g*x;break;case"ZYX":this._x=d*h*p-c*g*x,this._y=c*g*p+d*h*x,this._z=c*h*x-d*g*p,this._w=c*h*p+d*g*x;break;case"YZX":this._x=d*h*p+c*g*x,this._y=c*g*p+d*h*x,this._z=c*h*x-d*g*p,this._w=c*h*p-d*g*x;break;case"XZY":this._x=d*h*p-c*g*x,this._y=c*g*p-d*h*x,this._z=c*h*x+d*g*p,this._w=c*h*p+d*g*x;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],p=e[10],d=n+a+p;if(d>0){let g=.5/Math.sqrt(d+1);this._w=.25/g,this._x=(h-l)*g,this._y=(r-c)*g,this._z=(o-s)*g}else if(n>a&&n>p){let g=2*Math.sqrt(1+n-a-p);this._w=(h-l)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+c)/g}else if(a>p){let g=2*Math.sqrt(1+a-n-p);this._w=(r-c)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(l+h)/g}else{let g=2*Math.sqrt(1+p-n-a);this._w=(o-s)/g,this._x=(r+c)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),p=2*(r*n-o*e);return this.x=e+l*c+o*p-a*h,this.y=n+l*h+a*c-r*p,this.z=s+l*p+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return va.copy(this).projectOnVector(t),this.sub(va)}reflect(t){return this.sub(va.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},va=new B,lc=new Cn,Vt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],p=n[7],d=n[2],g=n[5],x=n[8],_=s[0],f=s[3],u=s[6],M=s[1],b=s[4],E=s[7],S=s[2],w=s[5],m=s[8];return r[0]=o*_+a*M+l*S,r[3]=o*f+a*b+l*w,r[6]=o*u+a*E+l*m,r[1]=c*_+h*M+p*S,r[4]=c*f+h*b+p*w,r[7]=c*u+h*E+p*m,r[2]=d*_+g*M+x*S,r[5]=d*f+g*b+x*w,r[8]=d*u+g*E+x*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],p=h*o-a*c,d=a*l-h*r,g=c*r-o*l,x=e*p+n*d+s*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return t[0]=p*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=g*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return An("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ma.makeScale(t,e)),this}rotate(t){return An("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ma.makeRotation(-t)),this}translate(t,e){return An("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ma.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ma=new Vt,cc=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hc=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yu(){let i={enabled:!0,workingColorSpace:Mi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ne&&(s.r=Xn(s.r),s.g=Xn(s.g),s.b=Xn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ne&&(s.r=Yi(s.r),s.g=Yi(s.g),s.b=Yi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xn?ws:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Mi]:{primaries:t,whitePoint:n,transfer:ws,toXYZ:cc,fromXYZ:hc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:n,transfer:ne,toXYZ:cc,fromXYZ:hc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),i}var Jt=Yu();function Xn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Yi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Li,Vr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Li===void 0&&(Li=Ji("canvas")),Li.width=t.width,Li.height=t.height;let s=Li.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Li}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ji("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Xn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Xn(e[n]/255)*255):e[n]=Xn(e[n]);return{data:e,width:t.width,height:t.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},$u=0,Qi=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$u++}),this.uuid=Xs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(wa(s[o].image)):r.push(wa(s[o]))}else r=wa(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function wa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Vr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Bt("Texture: Unable to serialize Texture."),{})}var Zu=0,Sa=new B,Ve=class i extends En{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=bn,s=bn,r=Ee,o=Ti,a=He,l=Qe,c=i.DEFAULT_ANISOTROPY,h=xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=Xs(),this.name="",this.source=new Qi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sa).x}get height(){return this.source.getSize(Sa).y}get depth(){return this.source.getSize(Sa).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Bt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Bt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==al)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fr:t.x=t.x-Math.floor(t.x);break;case bn:t.x=t.x<0?0:1;break;case Ur:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fr:t.y=t.y-Math.floor(t.y);break;case bn:t.y=t.y<0?0:1;break;case Ur:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ve.DEFAULT_IMAGE=null;Ve.DEFAULT_MAPPING=al;Ve.DEFAULT_ANISOTROPY=1;var de=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Kt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],p=l[8],d=l[1],g=l[5],x=l[9],_=l[2],f=l[6],u=l[10];if(Math.abs(h-d)<.01&&Math.abs(p-_)<.01&&Math.abs(x-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(p+_)<.1&&Math.abs(x+f)<.1&&Math.abs(c+g+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,E=(g+1)/2,S=(u+1)/2,w=(h+d)/4,m=(p+_)/4,y=(x+f)/4;return b>E&&b>S?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=w/n,r=m/n):E>S?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=w/s,r=y/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=m/r,s=y/r),this.set(n,s,r,e),this}let M=Math.sqrt((f-x)*(f-x)+(p-_)*(p-_)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(f-x)/M,this.y=(p-_)/M,this.z=(d-h)/M,this.w=Math.acos((c+g+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Gr=class extends En{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ee,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ve({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ee,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Qi(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Le=class extends Gr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},bs=class extends Ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=oe,this.minFilter=oe,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Hr=class extends Ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=oe,this.minFilter=oe,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var pe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,p,d,g,x,_,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,p,d,g,x,_,f)}set(t,e,n,s,r,o,a,l,c,h,p,d,g,x,_,f){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=h,u[10]=p,u[14]=d,u[3]=g,u[7]=x,u[11]=_,u[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Di.setFromMatrixColumn(t,0).length(),r=1/Di.setFromMatrixColumn(t,1).length(),o=1/Di.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let d=o*h,g=o*p,x=a*h,_=a*p;e[0]=l*h,e[4]=-l*p,e[8]=c,e[1]=g+x*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=x+g*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,g=l*p,x=c*h,_=c*p;e[0]=d+_*a,e[4]=x*a-g,e[8]=o*c,e[1]=o*p,e[5]=o*h,e[9]=-a,e[2]=g*a-x,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,g=l*p,x=c*h,_=c*p;e[0]=d-_*a,e[4]=-o*p,e[8]=x+g*a,e[1]=g+x*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,g=o*p,x=a*h,_=a*p;e[0]=l*h,e[4]=x*c-g,e[8]=d*c+_,e[1]=l*p,e[5]=_*c+d,e[9]=g*c-x,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,g=o*c,x=a*l,_=a*c;e[0]=l*h,e[4]=_-d*p,e[8]=x*p+g,e[1]=p,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=g*p+x,e[10]=d-_*p}else if(t.order==="XZY"){let d=o*l,g=o*c,x=a*l,_=a*c;e[0]=l*h,e[4]=-p,e[8]=c*h,e[1]=d*p+_,e[5]=o*h,e[9]=g*p-x,e[2]=x*p-g,e[6]=a*h,e[10]=_*p+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ju,t,Ku)}lookAt(t,e,n){let s=this.elements;return $e.subVectors(t,e),$e.lengthSq()===0&&($e.z=1),$e.normalize(),Zn.crossVectors(n,$e),Zn.lengthSq()===0&&(Math.abs(n.z)===1?$e.x+=1e-4:$e.z+=1e-4,$e.normalize(),Zn.crossVectors(n,$e)),Zn.normalize(),ir.crossVectors($e,Zn),s[0]=Zn.x,s[4]=ir.x,s[8]=$e.x,s[1]=Zn.y,s[5]=ir.y,s[9]=$e.y,s[2]=Zn.z,s[6]=ir.z,s[10]=$e.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],p=n[5],d=n[9],g=n[13],x=n[2],_=n[6],f=n[10],u=n[14],M=n[3],b=n[7],E=n[11],S=n[15],w=s[0],m=s[4],y=s[8],C=s[12],R=s[1],P=s[5],F=s[9],I=s[13],U=s[2],O=s[6],W=s[10],D=s[14],Y=s[3],X=s[7],et=s[11],ct=s[15];return r[0]=o*w+a*R+l*U+c*Y,r[4]=o*m+a*P+l*O+c*X,r[8]=o*y+a*F+l*W+c*et,r[12]=o*C+a*I+l*D+c*ct,r[1]=h*w+p*R+d*U+g*Y,r[5]=h*m+p*P+d*O+g*X,r[9]=h*y+p*F+d*W+g*et,r[13]=h*C+p*I+d*D+g*ct,r[2]=x*w+_*R+f*U+u*Y,r[6]=x*m+_*P+f*O+u*X,r[10]=x*y+_*F+f*W+u*et,r[14]=x*C+_*I+f*D+u*ct,r[3]=M*w+b*R+E*U+S*Y,r[7]=M*m+b*P+E*O+S*X,r[11]=M*y+b*F+E*W+S*et,r[15]=M*C+b*I+E*D+S*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],p=t[6],d=t[10],g=t[14],x=t[3],_=t[7],f=t[11],u=t[15],M=l*g-c*d,b=a*g-c*p,E=a*d-l*p,S=o*g-c*h,w=o*d-l*h,m=o*p-a*h;return e*(_*M-f*b+u*E)-n*(x*M-f*S+u*w)+s*(x*b-_*S+u*m)-r*(x*E-_*w+f*m)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],p=t[9],d=t[10],g=t[11],x=t[12],_=t[13],f=t[14],u=t[15],M=e*a-n*o,b=e*l-s*o,E=e*c-r*o,S=n*l-s*a,w=n*c-r*a,m=s*c-r*l,y=h*_-p*x,C=h*f-d*x,R=h*u-g*x,P=p*f-d*_,F=p*u-g*_,I=d*u-g*f,U=M*I-b*F+E*P+S*R-w*C+m*y;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/U;return t[0]=(a*I-l*F+c*P)*O,t[1]=(s*F-n*I-r*P)*O,t[2]=(_*m-f*w+u*S)*O,t[3]=(d*w-p*m-g*S)*O,t[4]=(l*R-o*I-c*C)*O,t[5]=(e*I-s*R+r*C)*O,t[6]=(f*E-x*m-u*b)*O,t[7]=(h*m-d*E+g*b)*O,t[8]=(o*F-a*R+c*y)*O,t[9]=(n*R-e*F-r*y)*O,t[10]=(x*w-_*E+u*M)*O,t[11]=(p*E-h*w-g*M)*O,t[12]=(a*C-o*P-l*y)*O,t[13]=(e*P-n*C+s*y)*O,t[14]=(_*b-x*S-f*M)*O,t[15]=(h*S-p*b+d*M)*O,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,p=a+a,d=r*c,g=r*h,x=r*p,_=o*h,f=o*p,u=a*p,M=l*c,b=l*h,E=l*p,S=n.x,w=n.y,m=n.z;return s[0]=(1-(_+u))*S,s[1]=(g+E)*S,s[2]=(x-b)*S,s[3]=0,s[4]=(g-E)*w,s[5]=(1-(d+u))*w,s[6]=(f+M)*w,s[7]=0,s[8]=(x+b)*m,s[9]=(f-M)*m,s[10]=(1-(d+_))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Di.set(s[0],s[1],s[2]).length(),a=Di.set(s[4],s[5],s[6]).length(),l=Di.set(s[8],s[9],s[10]).length();r<0&&(o=-o),hn.copy(this);let c=1/o,h=1/a,p=1/l;return hn.elements[0]*=c,hn.elements[1]*=c,hn.elements[2]*=c,hn.elements[4]*=h,hn.elements[5]*=h,hn.elements[6]*=h,hn.elements[8]*=p,hn.elements[9]*=p,hn.elements[10]*=p,e.setFromRotationMatrix(hn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=nn,l=!1){let c=this.elements,h=2*r/(e-t),p=2*r/(n-s),d=(e+t)/(e-t),g=(n+s)/(n-s),x,_;if(l)x=r/(o-r),_=o*r/(o-r);else if(a===nn)x=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Ss)x=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=p,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=nn,l=!1){let c=this.elements,h=2/(e-t),p=2/(n-s),d=-(e+t)/(e-t),g=-(n+s)/(n-s),x,_;if(l)x=1/(o-r),_=o/(o-r);else if(a===nn)x=-2/(o-r),_=-(o+r)/(o-r);else if(a===Ss)x=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=p,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Di=new B,hn=new pe,Ju=new B(0,0,0),Ku=new B(1,1,1),Zn=new B,ir=new B,$e=new B,uc=new pe,dc=new Cn,ti=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],p=s[2],d=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,g),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Kt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return uc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(uc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return dc.setFromEuler(this),this.setFromQuaternion(dc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ti.DEFAULT_ORDER="XYZ";var As=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Qu=0,fc=new B,Ni=new Cn,Bn=new pe,sr=new B,_s=new B,td=new B,ed=new Cn,pc=new B(1,0,0),mc=new B(0,1,0),gc=new B(0,0,1),_c={type:"added"},nd={type:"removed"},Fi={type:"childadded",child:null},ba={type:"childremoved",child:null},Aa=!0,Ta=!0,Rn=class i extends En{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=Xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new ti,n=new Cn,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new Vt}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=Aa,this.matrixWorldAutoUpdate=Ta,this.matrixWorldNeedsUpdate=!1,this.layers=new As,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ni.setFromAxisAngle(t,e),this.quaternion.multiply(Ni),this}rotateOnWorldAxis(t,e){return Ni.setFromAxisAngle(t,e),this.quaternion.premultiply(Ni),this}rotateX(t){return this.rotateOnAxis(pc,t)}rotateY(t){return this.rotateOnAxis(mc,t)}rotateZ(t){return this.rotateOnAxis(gc,t)}translateOnAxis(t,e){return fc.copy(t).applyQuaternion(this.quaternion),this.position.add(fc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(pc,t)}translateY(t){return this.translateOnAxis(mc,t)}translateZ(t){return this.translateOnAxis(gc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?sr.copy(t):sr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),_s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bn.lookAt(_s,sr,this.up):Bn.lookAt(sr,_s,this.up),this.quaternion.setFromRotationMatrix(Bn),s&&(Bn.extractRotation(s.matrixWorld),Ni.setFromRotationMatrix(Bn),this.quaternion.premultiply(Ni.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ut("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_c),Fi.child=t,this.dispatchEvent(Fi),Fi.child=null):Ut("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(nd),ba.child=t,this.dispatchEvent(ba),ba.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_c),Fi.child=t,this.dispatchEvent(Fi),Fi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,t,td),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,ed,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),p=o(t.shapes),d=o(t.skeletons),g=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),d.length>0&&(n.skeletons=d),g.length>0&&(n.animations=g),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return An('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Aa}static set DEFAULT_MATRIX_AUTO_UPDATE(t){An('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Aa=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return An('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ta}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){An('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ta=t}};Rn.DEFAULT_UP=new B(0,1,0);var mn=class extends Rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},id={type:"move"},ts=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let f=e.getJointPose(_,n),u=this._getHandJoint(c,_);f!==null&&(u.matrix.fromArray(f.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=f.radius),u.visible=f!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],d=h.position.distanceTo(p.position),g=.02,x=.005;c.inputState.pinching&&d>g+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=g-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(id)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new mn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},mh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},un={h:0,s:0,l:0},gi={h:0,s:0,l:0};function Ea(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ht=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Jt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Jt.workingColorSpace){if(t=Xu(t,1),e=Kt(e,0,1),n=Kt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ea(o,r,t+1/3),this.g=Ea(o,r,t),this.b=Ea(o,r,t-1/3)}return Jt.colorSpaceToWorking(this,s),this}setStyle(t,e=Je){function n(r){r!==void 0&&parseFloat(r)<1&&Bt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Bt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Bt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let n=mh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Bt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xn(t.r),this.g=Xn(t.g),this.b=Xn(t.b),this}copyLinearToSRGB(t){return this.r=Yi(t.r),this.g=Yi(t.g),this.b=Yi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return Jt.workingToColorSpace(ke.copy(this),t),Math.round(Kt(ke.r*255,0,255))*65536+Math.round(Kt(ke.g*255,0,255))*256+Math.round(Kt(ke.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.workingToColorSpace(ke.copy(this),e);let n=ke.r,s=ke.g,r=ke.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let p=o-a;switch(c=h<=.5?p/(o+a):p/(2-o-a),o){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.workingToColorSpace(ke.copy(this),e),t.r=ke.r,t.g=ke.g,t.b=ke.b,t}getStyle(t=Je){Jt.workingToColorSpace(ke.copy(this),t);let e=ke.r,n=ke.g,s=ke.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(un),this.setHSL(un.h+t,un.s+e,un.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(un),t.getHSL(gi),un.s===0&&(un.h=gi.h),gi.s===0&&(gi.h=un.h);let n=ya(un.h,gi.h,e),s=ya(un.s,gi.s,e),r=ya(un.l,gi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ke=new Ht;Ht.NAMES=mh;var wi=class extends Rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},dn=new B,Vn=new B,Ca=new B,Gn=new B,Ui=new B,Oi=new B,xc=new B,Ra=new B,za=new B,Ia=new B,Pa=new de,ka=new de,La=new de,Ts=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),dn.subVectors(t,e),s.cross(dn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){dn.subVectors(s,e),Vn.subVectors(n,e),Ca.subVectors(t,e);let o=dn.dot(dn),a=dn.dot(Vn),l=dn.dot(Ca),c=Vn.dot(Vn),h=Vn.dot(Ca),p=o*c-a*a;if(p===0)return r.set(0,0,0),null;let d=1/p,g=(c*l-a*h)*d,x=(o*h-a*l)*d;return r.set(1-g-x,x,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Gn.x),l.addScaledVector(o,Gn.y),l.addScaledVector(a,Gn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Pa.setScalar(0),ka.setScalar(0),La.setScalar(0),Pa.fromBufferAttribute(t,e),ka.fromBufferAttribute(t,n),La.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Pa,r.x),o.addScaledVector(ka,r.y),o.addScaledVector(La,r.z),o}static isFrontFacing(t,e,n,s){return dn.subVectors(n,e),Vn.subVectors(t,e),dn.cross(Vn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return dn.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),dn.cross(Vn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ui.subVectors(s,n),Oi.subVectors(r,n),Ra.subVectors(t,n);let l=Ui.dot(Ra),c=Oi.dot(Ra);if(l<=0&&c<=0)return e.copy(n);za.subVectors(t,s);let h=Ui.dot(za),p=Oi.dot(za);if(h>=0&&p<=h)return e.copy(s);let d=l*p-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Ui,o);Ia.subVectors(t,r);let g=Ui.dot(Ia),x=Oi.dot(Ia);if(x>=0&&g<=x)return e.copy(r);let _=g*c-l*x;if(_<=0&&c>=0&&x<=0)return a=c/(c-x),e.copy(n).addScaledVector(Oi,a);let f=h*x-g*p;if(f<=0&&p-h>=0&&g-x>=0)return xc.subVectors(r,s),a=(p-h)/(p-h+(g-x)),e.copy(s).addScaledVector(xc,a);let u=1/(f+_+d);return o=_*u,a=d*u,e.copy(n).addScaledVector(Ui,o).addScaledVector(Oi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ei=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,fn):fn.fromBufferAttribute(r,o),fn.applyMatrix4(t.matrixWorld),this.expandByPoint(fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),rr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),rr.copy(n.boundingBox)),rr.applyMatrix4(t.matrixWorld),this.union(rr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,fn),fn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(xs),or.subVectors(this.max,xs),Bi.subVectors(t.a,xs),Vi.subVectors(t.b,xs),Gi.subVectors(t.c,xs),!Da(sd,Bi,Vi,Gi,or)))return!1;Jn.subVectors(Vi,Bi),Kn.subVectors(Gi,Vi),_i.subVectors(Bi,Gi);let e=[0,-Jn.z,Jn.y,0,-Kn.z,Kn.y,0,-_i.z,_i.y,Jn.z,0,-Jn.x,Kn.z,0,-Kn.x,_i.z,0,-_i.x,-Jn.y,Jn.x,0,-Kn.y,Kn.x,0,-_i.y,_i.x,0];return Da(e,Bi,Vi,Gi,or)?(ar.crossVectors(Jn,Kn),e=[ar.x,ar.y,ar.z],Da(e,Bi,Vi,Gi,or)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Hn=[new B,new B,new B,new B,new B,new B,new B,new B],fn=new B,rr=new ei,Bi=new B,Vi=new B,Gi=new B,Jn=new B,Kn=new B,_i=new B,xs=new B,or=new B,ar=new B,xi=new B,sd=[1,0,0,0,1,0,0,0,1];function Da(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){xi.fromArray(i,r);let a=s.x*Math.abs(xi.x)+s.y*Math.abs(xi.y)+s.z*Math.abs(xi.z),l=t.dot(xi),c=e.dot(xi),h=n.dot(xi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var xe=new B,lr=new Gt,rd=0,ie=class extends En{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=hh,this.updateRanges=[],this.gpuType=De,this.version=0,this._normalizationScale=t!==void 0?wl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)lr.fromBufferAttribute(this,e),lr.applyMatrix3(t),this.setXY(e,lr.x,lr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix3(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix4(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyNormalMatrix(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.transformDirection(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):qu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ju(t,this.array)}};var Es=class extends ie{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Cs=class extends ie{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var sn=class extends ie{constructor(t,e,n){super(new Float32Array(t),e,n)}},od=new ei,ys=new B,Na=new B,es=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):od.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ys.subVectors(t,this.center);let e=ys.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ys,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Na.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ys.copy(t.center).add(Na)),this.expandByPoint(ys.copy(t.center).sub(Na))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ad=0,en=new pe,Fa=new Rn,Hi=new B,Ze=new ei,vs=new ei,wn=new B,cr=new B,hr=new B,Ce=class i extends En{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=Xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gu(t)?Cs:Es)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return en.makeRotationFromQuaternion(t),this.applyMatrix4(en),this}rotateX(t){return en.makeRotationX(t),this.applyMatrix4(en),this}rotateY(t){return en.makeRotationY(t),this.applyMatrix4(en),this}rotateZ(t){return en.makeRotationZ(t),this.applyMatrix4(en),this}translate(t,e,n){return en.makeTranslation(t,e,n),this.applyMatrix4(en),this}scale(t,e,n){return en.makeScale(t,e,n),this.applyMatrix4(en),this}lookAt(t){return Fa.lookAt(t),Fa.updateMatrix(),this.applyMatrix4(Fa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hi).negate(),this.translate(Hi.x,Hi.y,Hi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new sn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ze.setFromBufferAttribute(r),this.morphTargetsRelative?(cr.addVectors(this.boundingBox.min,Ze.min),hr.addVectors(this.boundingBox.max,Ze.max),this.boundingBox.expandByPoint(cr),this.boundingBox.expandByPoint(hr)):(this.boundingBox.expandByPoint(Ze.min),this.boundingBox.expandByPoint(Ze.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new es);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(Ze.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];vs.setFromBufferAttribute(a),this.morphTargetsRelative?(cr.addVectors(Ze.min,vs.min),hr.addVectors(Ze.max,vs.max),Ze.expandByPoint(cr),Ze.expandByPoint(hr)):(Ze.expandByPoint(vs.min),Ze.expandByPoint(vs.max))}Ze.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)wn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(wn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)wn.fromBufferAttribute(a,c),l&&(Hi.fromBufferAttribute(t,c),wn.add(Hi)),s=Math.max(s,n.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ie(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new B,l[C]=new B;let h=new B,p=new B,d=new B,g=new Gt,x=new Gt,_=new Gt,f=new B,u=new B;function M(C,R,P){c[C]=c[R]=c[P]=1,h.fromBufferAttribute(n,C),p.fromBufferAttribute(n,R),d.fromBufferAttribute(n,P),g.fromBufferAttribute(r,C),x.fromBufferAttribute(r,R),_.fromBufferAttribute(r,P),p.sub(h),d.sub(h),x.sub(g),_.sub(g);let F=1/(x.x*_.y-_.x*x.y);isFinite(F)&&(f.copy(p).multiplyScalar(_.y).addScaledVector(d,-x.y).multiplyScalar(F),u.copy(d).multiplyScalar(x.x).addScaledVector(p,-_.x).multiplyScalar(F),a[C].add(f),a[R].add(f),a[P].add(f),l[C].add(u),l[R].add(u),l[P].add(u))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let C=0,R=b.length;C<R;++C){let P=b[C],F=P.start,I=P.count;for(let U=F,O=Math.min(t.count,F+I);U<O;U+=3)M(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let E=new B,S=new B,w=new B,m=new B;function y(C){w.fromBufferAttribute(s,C),m.copy(w);let R=a[C];E.copy(R),E.sub(w.multiplyScalar(w.dot(R))).normalize(),E.lengthSq()===0&&(Math.abs(m.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(m,E).normalize()),S.crossVectors(m,R);let F=S.dot(l[C])<0?-1:1;o.setXYZW(C,E.x,E.y,E.z,F)}for(let C=0,R=n.count;C<R;++C)c[C]&&y(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,g=n.count;d<g;d++)n.setXYZ(d,0,0,0);let s=new B,r=new B,o=new B,a=new B,l=new B,c=new B,h=new B,p=new B;if(t)for(let d=0,g=t.count;d<g;d+=3){let x=t.getX(d+0),_=t.getX(d+1),f=t.getX(d+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,f),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,f),a.add(h),l.add(h),c.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,g=e.count;d<g;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)wn.fromBufferAttribute(t,e),wn.normalize(),t.setXYZ(e,wn.x,wn.y,wn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,p=a.normalized,d=new c.constructor(l.length*h),g=0,x=0;for(let _=0,f=l.length;_<f;_++){a.isInterleavedBufferAttribute?g=l[_]*a.data.stride+a.offset:g=l[_]*h;for(let u=0;u<h;u++)d[x++]=c[g++]}return new ie(d,h,p)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,p=c.length;h<p;h++){let d=c[h],g=t(d,n);l.push(g)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,d=c.length;p<d;p++){let g=c[p];h.push(g.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],p=r[c];for(let d=0,g=p.length;d<g;d++)h.push(p[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let p=o[c];this.addGroup(p.start,p.count,p.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ua=new B,ld=new B,cd=new Vt,pn=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ua.subVectors(n,e).cross(ld.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Ua),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||cd.getNormalMatrix(t),s=this.coplanarPoint(Ua).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},hd=0,Si=class extends En{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=Xs(),this.name="",this.type="Material",this.blending=oi,this.side=rn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ja,this.blendDst=Ka,this.blendEquation=Ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=$i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rr,this.stencilZFail=Rr,this.stencilZPass=Rr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Bt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Bt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ht().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new pn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Gt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Wn=new B,Oa=new B,ur=new B,dr=new B,Wr=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Wn.copy(this.origin).addScaledVector(this.direction,e),Wn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Oa.copy(t).add(e).multiplyScalar(.5),ur.copy(e).sub(t).normalize(),dr.copy(this.origin).sub(Oa);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ur),a=dr.dot(this.direction),l=-dr.dot(ur),c=dr.lengthSq(),h=Math.abs(1-o*o),p,d,g,x;if(h>0)if(p=o*l-a,d=o*a-l,x=r*h,p>=0)if(d>=-x)if(d<=x){let _=1/h;p*=_,d*=_,g=p*(p+o*d+2*a)+d*(o*p+d+2*l)+c}else d=r,p=Math.max(0,-(o*d+a)),g=-p*p+d*(d+2*l)+c;else d=-r,p=Math.max(0,-(o*d+a)),g=-p*p+d*(d+2*l)+c;else d<=-x?(p=Math.max(0,-(-o*r+a)),d=p>0?-r:Math.min(Math.max(-r,-l),r),g=-p*p+d*(d+2*l)+c):d<=x?(p=0,d=Math.min(Math.max(-r,-l),r),g=d*(d+2*l)+c):(p=Math.max(0,-(o*r+a)),d=p>0?r:Math.min(Math.max(-r,-l),r),g=-p*p+d*(d+2*l)+c);else d=o>0?-r:r,p=Math.max(0,-(o*d+a)),g=-p*p+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Oa).addScaledVector(ur,d),g}intersectSphere(t,e){if(t.radius<0)return null;Wn.subVectors(t.center,this.origin);let n=Wn.dot(this.direction),s=Wn.dot(Wn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(t.min.z-d.z)*p,l=(t.max.z-d.z)*p):(a=(t.max.z-d.z)*p,l=(t.min.z-d.z)*p),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Wn)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,p=t.x-o.x,d=t.y-o.y,g=t.z-o.z,x=e.x-o.x,_=e.y-o.y,f=e.z-o.z,u=n.x-o.x,M=n.y-o.y,b=n.z-o.z,E=Math.abs(l),S=Math.abs(c),w=Math.abs(h),m,y,C,R,P,F,I,U,O,W,D,Y;if(E>=S&&E>=w?(C=l,F=p,O=x,Y=u,l>=0?(m=c,y=h,R=d,P=g,I=_,U=f,W=M,D=b):(m=h,y=c,R=g,P=d,I=f,U=_,W=b,D=M)):S>=w?(C=c,F=d,O=_,Y=M,c>=0?(m=h,y=l,R=g,P=p,I=f,U=x,W=b,D=u):(m=l,y=h,R=p,P=g,I=x,U=f,W=u,D=b)):(C=h,F=g,O=f,Y=b,h>=0?(m=l,y=c,R=p,P=d,I=x,U=_,W=u,D=M):(m=c,y=l,R=d,P=p,I=_,U=x,W=M,D=u)),C===0)return null;let X=m/C,et=y/C,ct=1/C,ut=R-X*F,_t=P-et*F,q=I-X*O,ht=U-et*O,xt=W-X*Y,Tt=D-et*Y,mt=xt*ht-Tt*q,Dt=ut*Tt-_t*xt,Qt=q*_t-ht*ut;if(s){if(mt<0||Dt<0||Qt<0)return null}else if((mt<0||Dt<0||Qt<0)&&(mt>0||Dt>0||Qt>0))return null;let Lt=mt+Dt+Qt;if(Lt===0)return null;let $t=ct*(mt*F+Dt*O+Qt*Y);return(Lt>0?$t<0:$t>0)?null:this.at($t/Lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xr=class extends Si{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=Qa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},yc=new pe,yi=new Wr,fr=new es,vc=new B,pr=new B,mr=new B,gr=new B,Mc=new B,wc=new B,Sc=new B,_r=new Gt,xr=new Gt,yr=new Gt,Ba=new de,vr=new de,bc=new B,Mr=new B,Re=class extends Rn{constructor(t=new Ce,e=new Xr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){vr.setScalar(0);for(let c=0,h=o.length;c<h;c++){let p=l[c];p!==0&&(Ba.fromBufferAttribute(o[c],e),a?vr.addScaledVector(Ba,p):vr.addScaledVector(Ba.sub(n),p))}n.add(vr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fr.copy(n.boundingSphere),fr.applyMatrix4(r),yi.copy(t.ray).recast(t.near),!(fr.containsPoint(yi.origin)===!1&&(yi.intersectSphere(fr,vc)===null||yi.origin.distanceToSquared(vc)>(t.far-t.near)**2))&&(yc.copy(r).invert(),yi.copy(t.ray).applyMatrix4(yc),!(n.boundingBox!==null&&yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,yi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,d=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,_=d.length;x<_;x++){let f=d[x],u=o[f.materialIndex],M=Math.max(f.start,g.start),b=Math.min(a.count,Math.min(f.start+f.count,g.start+g.count));for(let E=M,S=b;E<S;E+=3){let w=a.getX(E),m=a.getX(E+1),y=a.getX(E+2);s=wr(this,u,t,n,c,h,p,w,m,y),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let x=Math.max(0,g.start),_=Math.min(a.count,g.start+g.count);for(let f=x,u=_;f<u;f+=3){let M=a.getX(f),b=a.getX(f+1),E=a.getX(f+2);s=wr(this,o,t,n,c,h,p,M,b,E),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,_=d.length;x<_;x++){let f=d[x],u=o[f.materialIndex],M=Math.max(f.start,g.start),b=Math.min(l.count,Math.min(f.start+f.count,g.start+g.count));for(let E=M,S=b;E<S;E+=3){let w=E,m=E+1,y=E+2;s=wr(this,u,t,n,c,h,p,w,m,y),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let x=Math.max(0,g.start),_=Math.min(l.count,g.start+g.count);for(let f=x,u=_;f<u;f+=3){let M=f,b=f+1,E=f+2;s=wr(this,o,t,n,c,h,p,M,b,E),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function ud(i,t,e,n,s,r,o,a){let l;if(t.side===Ge?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===rn,a),l===null)return null;Mr.copy(a),Mr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Mr);return c<e.near||c>e.far?null:{distance:c,point:Mr.clone(),object:i}}function wr(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,pr),i.getVertexAttribute("position",l,mr),i.getVertexAttribute("position",c,gr);let h=ud(i,t,e,n,pr,mr,gr,bc);if(h){let p=new B;Ts.getBarycoord(bc,pr,mr,gr,p),s&&(i.getVertexAttribute("uv",a,_r),i.getVertexAttribute("uv",l,xr),i.getVertexAttribute("uv",c,yr),h.uv=new Gt().addScaledVector(_r,p.x).addScaledVector(xr,p.y).addScaledVector(yr,p.z)),r&&(i.getVertexAttribute("uv1",a,_r),i.getVertexAttribute("uv1",l,xr),i.getVertexAttribute("uv1",c,yr),h.uv1=new Gt().addScaledVector(_r,p.x).addScaledVector(xr,p.y).addScaledVector(yr,p.z)),o&&(i.getVertexAttribute("normal",a,Mc),i.getVertexAttribute("normal",l,wc),i.getVertexAttribute("normal",c,Sc),h.normal=new B().addScaledVector(Mc,p.x).addScaledVector(wc,p.y).addScaledVector(Sc,p.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new B,materialIndex:0};Ts.getNormal(pr,mr,gr,d.normal),h.face=d,h.barycoord=p}return h}var ni=class extends Ve{constructor(t=null,e=1,n=1,s,r,o,a,l,c=oe,h=oe,p,d){super(null,o,a,l,c,h,s,r,p,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vi=new es,dd=new Gt(.5,.5),Sr=new B,bi=class{constructor(t=new pn,e=new pn,n=new pn,s=new pn,r=new pn,o=new pn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=nn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],p=r[5],d=r[6],g=r[7],x=r[8],_=r[9],f=r[10],u=r[11],M=r[12],b=r[13],E=r[14],S=r[15];if(s[0].setComponents(c-o,g-h,u-x,S-M).normalize(),s[1].setComponents(c+o,g+h,u+x,S+M).normalize(),s[2].setComponents(c+a,g+p,u+_,S+b).normalize(),s[3].setComponents(c-a,g-p,u-_,S-b).normalize(),n)s[4].setComponents(l,d,f,E).normalize(),s[5].setComponents(c-l,g-d,u-f,S-E).normalize();else if(s[4].setComponents(c-l,g-d,u-f,S-E).normalize(),e===nn)s[5].setComponents(c+l,g+d,u+f,S+E).normalize();else if(e===Ss)s[5].setComponents(l,d,f,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vi)}intersectsSprite(t){vi.center.set(0,0,0);let e=dd.distanceTo(t.center);return vi.radius=.7071067811865476+e,vi.applyMatrix4(t.matrixWorld),this.intersectsSphere(vi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Sr.x=s.normal.x>0?t.max.x:t.min.x,Sr.y=s.normal.y>0?t.max.y:t.min.y,Sr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Sr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ac=new pe,qr=class i{constructor(){this.coordinateSystem=nn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ac.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new bi),n[s].setFromProjectionMatrix(Ac,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new bi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Rs=class extends Ve{constructor(t=[],e=jn,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var gn=class extends Ve{constructor(t,e,n=tn,s,r,o,a=oe,l=oe,c,h=Tn,p=1){if(h!==Tn&&h!==Pn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:p};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Qi(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},zs=class extends gn{constructor(t,e=tn,n=jn,s,r,o=oe,a=oe,l,c=Tn){let h={width:t,height:t,depth:1},p=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Is=class extends Ve{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ns=class i extends Ce{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],p=[],d=0,g=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new sn(c,3)),this.setAttribute("normal",new sn(h,3)),this.setAttribute("uv",new sn(p,2));function x(_,f,u,M,b,E,S,w,m,y,C){let R=E/m,P=S/y,F=E/2,I=S/2,U=w/2,O=m+1,W=y+1,D=0,Y=0,X=new B;for(let et=0;et<W;et++){let ct=et*P-I;for(let ut=0;ut<O;ut++){let _t=ut*R-F;X[_]=_t*M,X[f]=ct*b,X[u]=U,c.push(X.x,X.y,X.z),X[_]=0,X[f]=0,X[u]=w>0?1:-1,h.push(X.x,X.y,X.z),p.push(ut/m),p.push(1-et/y),D+=1}}for(let et=0;et<y;et++)for(let ct=0;ct<m;ct++){let ut=d+ct+O*et,_t=d+ct+O*(et+1),q=d+(ct+1)+O*(et+1),ht=d+(ct+1)+O*et;l.push(ut,_t,ht),l.push(_t,q,ht),Y+=6}a.addGroup(g,Y,C),g+=Y,d+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ps=class i extends Ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,p=t/a,d=e/l,g=[],x=[],_=[],f=[];for(let u=0;u<h;u++){let M=u*d-o;for(let b=0;b<c;b++){let E=b*p-r;x.push(E,-M,0),_.push(0,0,1),f.push(b/a),f.push(1-u/l)}}for(let u=0;u<l;u++)for(let M=0;M<a;M++){let b=M+c*u,E=M+c*(u+1),S=M+1+c*(u+1),w=M+1+c*u;g.push(b,E,w),g.push(E,S,w)}this.setIndex(g),this.setAttribute("position",new sn(x,3)),this.setAttribute("normal",new sn(_,3)),this.setAttribute("uv",new sn(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function Ci(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Tc(s))s.isRenderTargetTexture?(Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Tc(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ne(i){let t={};for(let e=0;e<i.length;e++){let n=Ci(i[e]);for(let s in n)t[s]=n[s]}return t}function Tc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function fd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Sl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}var gh={clone:Ci,merge:Ne},pd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,md=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ae=class extends Si{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pd,this.fragmentShader=md,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ci(t.uniforms),this.uniformsGroups=fd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ht().setHex(s.value);break;case"v2":this.uniforms[n].value=new Gt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new de().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Vt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new pe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},jr=class extends Ae{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Yr=class extends Si{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},$r=class extends Si{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Wi(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function br(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ii=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Zr=class extends ii{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ga,endingEnd:Ga}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ha:r=t,a=2*e-n;break;case Wa:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ha:o=t,l=2*n-e;break;case Wa:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,g=this._weightNext,x=(n-e)/(s-e),_=x*x,f=_*x,u=-d*f+2*d*_-d*x,M=(1+d)*f+(-1.5-2*d)*_+(-.5+d)*x+1,b=(-1-g)*f+(1.5+g)*_+.5*x,E=g*f-g*_;for(let S=0;S!==a;++S)r[S]=u*o[h+S]+M*o[c+S]+b*o[l+S]+E*o[p+S];return r}},Jr=class extends ii{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),p=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*p+o[l+d]*h;return r}},Kr=class extends ii{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Qr=class extends ii{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,p=this.outTangents;if(!h||!p){let x=(n-e)/(s-e),_=1-x;for(let f=0;f!==a;++f)r[f]=o[c+f]*_+o[l+f]*x;return r}let d=a*2,g=t-1;for(let x=0;x!==a;++x){let _=o[c+x],f=o[l+x],u=g*d+x*2,M=p[u],b=p[u+1],E=t*d+x*2,S=h[E],w=h[E+1],m=_d(n,e,M,S,s);r[x]=_h(m,_,b,w,f)}return r}};function _h(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function gd(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function _d(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=_h(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=gd(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Ke=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Wi(e,this.TimeBufferType),this.values=Wi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Wi(t.times,Array),values:Wi(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),br(t.settings)&&(n.settings={inTangents:Wi(t.settings.inTangents,Array),outTangents:Wi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Kr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Jr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Zr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Qr(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ms:e=this.InterpolantFactoryMethodDiscrete;break;case Or:e=this.InterpolantFactoryMethodLinear;break;case Cr:e=this.InterpolantFactoryMethodSmooth;break;case Va:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Bt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ms;case this.InterpolantFactoryMethodLinear:return Or;case this.InterpolantFactoryMethodSmooth:return Cr;case this.InterpolantFactoryMethodBezier:return Va}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;br(this.settings)&&(Ec(this.settings.inTangents,t),Ec(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;br(this.settings)&&(Cc(this.settings.inTangents,t),Cc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ut("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ut("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ut("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Ut("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Wu(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ut("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Cr,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let p=a*n,d=p-n,g=p+n;for(let x=0;x!==n;++x){let _=e[p+x];if(_!==e[d+x]||_!==e[g+x]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let p=a*n,d=o*n;for(let g=0;g!==n;++g)e[d+g]=e[p+g]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,br(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ec(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Cc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ke.prototype.ValueTypeName="";Ke.prototype.TimeBufferType=Float32Array;Ke.prototype.ValueBufferType=Float32Array;Ke.prototype.DefaultInterpolation=Or;var si=class extends Ke{constructor(t,e,n){super(t,e,n)}};si.prototype.ValueTypeName="bool";si.prototype.ValueBufferType=Array;si.prototype.DefaultInterpolation=Ms;si.prototype.InterpolantFactoryMethodLinear=void 0;si.prototype.InterpolantFactoryMethodSmooth=void 0;var to=class extends Ke{constructor(t,e,n,s){super(t,e,n,s)}};to.prototype.ValueTypeName="color";var eo=class extends Ke{constructor(t,e,n,s){super(t,e,n,s)}};eo.prototype.ValueTypeName="number";var no=class extends ii{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Cn.slerpFlat(r,0,o,c-a,o,c,l);return r}},ks=class extends Ke{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new no(this.times,this.values,this.getValueSize(),t)}};ks.prototype.ValueTypeName="quaternion";ks.prototype.InterpolantFactoryMethodSmooth=void 0;var ri=class extends Ke{constructor(t,e,n){super(t,e,n)}};ri.prototype.ValueTypeName="string";ri.prototype.ValueBufferType=Array;ri.prototype.DefaultInterpolation=Ms;ri.prototype.InterpolantFactoryMethodLinear=void 0;ri.prototype.InterpolantFactoryMethodSmooth=void 0;var io=class extends Ke{constructor(t,e,n,s){super(t,e,n,s)}};io.prototype.ValueTypeName="vector";var zr={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Rc(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Rc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Rc(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var so=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,d=c.length;p<d;p+=2){let g=c[p],x=c[p+1];if(g.global&&(g.lastIndex=0),g.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},xh=new so,is=class{constructor(t){this.manager=t!==void 0?t:xh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};is.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xi=new WeakMap,ro=class extends is{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=zr.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let p=Xi.get(o);p===void 0&&(p=[],Xi.set(o,p)),p.push({onLoad:e,onError:s})}return o}let a=Ji("img");function l(){h(),e&&e(this);let p=Xi.get(this)||[];for(let d=0;d<p.length;d++){let g=p[d];g.onLoad&&g.onLoad(this)}Xi.delete(this),r.manager.itemEnd(t)}function c(p){h(),s&&s(p),zr.remove(`image:${t}`);let d=Xi.get(this)||[];for(let g=0;g<d.length;g++){let x=d[g];x.onError&&x.onError(p)}Xi.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),zr.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var Ls=class extends is{constructor(t){super(t)}load(t,e,n,s){let r=new Ve,o=new ro(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}};var Ar=new B,Tr=new Cn,Sn=new B,Ds=class extends Rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ar,Tr,Sn),Sn.x===1&&Sn.y===1&&Sn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ar,Tr,Sn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ar,Tr,Sn),Sn.x===1&&Sn.y===1&&Sn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ar,Tr,Sn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Qn=new B,zc=new Gt,Ic=new Gt,Be=class extends Ds{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Br*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(xa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Br*2*Math.atan(Math.tan(xa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qn.x,Qn.y).multiplyScalar(-t/Qn.z),Qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qn.x,Qn.y).multiplyScalar(-t/Qn.z)}getViewSize(t,e){return this.getViewBounds(t,zc,Ic),e.subVectors(Ic,zc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(xa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var oo=class extends Ds{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var qi=-90,ji=1,ss=class extends Rn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Be(qi,ji,t,e);s.layers=this.layers,this.add(s);let r=new Be(qi,ji,t,e);r.layers=this.layers,this.add(r);let o=new Be(qi,ji,t,e);o.layers=this.layers,this.add(o);let a=new Be(qi,ji,t,e);a.layers=this.layers,this.add(a);let l=new Be(qi,ji,t,e);l.layers=this.layers,this.add(l);let c=new Be(qi,ji,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ss)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,p=t.getRenderTarget(),d=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(p,d,g),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},ao=class extends Be{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var bl="\\[\\]\\.:\\/",xd=new RegExp("["+bl+"]","g"),Al="[^"+bl+"]",yd="[^"+bl.replace("\\.","")+"]",vd=/((?:WC+[\/:])*)/.source.replace("WC",Al),Md=/(WCOD+)?/.source.replace("WCOD",yd),wd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Al),Sd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Al),bd=new RegExp("^"+vd+Md+wd+Sd+"$"),Ad=["material","materials","bones","map"],Er=["__proto__","constructor","prototype"],Xa=class{constructor(t,e,n){let s=n||ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ue=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(xd,"")}static parseTrackName(t){let e=bd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ad.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Er.includes(n)||Er.includes(e.objectIndex)||Er.includes(s)||Er.includes(r)){Ut("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ut("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Ut("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Ut("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ue.Composite=Xa;ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ue.prototype.GetterByBindingType=[ue.prototype._getValue_direct,ue.prototype._getValue_array,ue.prototype._getValue_arrayElement,ue.prototype._getValue_toArray];ue.prototype.SetterByBindingTypeAndVersioning=[[ue.prototype._setValue_direct,ue.prototype._setValue_direct_setNeedsUpdate,ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_array,ue.prototype._setValue_array_setNeedsUpdate,ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_arrayElement,ue.prototype._setValue_arrayElement_setNeedsUpdate,ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_fromArray,ue.prototype._setValue_fromArray_setNeedsUpdate,ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $0=new Float32Array(1);var qa=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Tl(i,t,e,n){let s=Td(n);switch(e){case fl:return i*t;case ml:return i*t/s.components*s.byteLength;case fo:return i*t/s.components*s.byteLength;case li:return i*t*2/s.components*s.byteLength;case po:return i*t*2/s.components*s.byteLength;case pl:return i*t*3/s.components*s.byteLength;case He:return i*t*4/s.components*s.byteLength;case mo:return i*t*4/s.components*s.byteLength;case Os:case Bs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Vs:case Gs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _o:case yo:return Math.max(i,16)*Math.max(t,8)/4;case go:case xo:return Math.max(i,8)*Math.max(t,8)/2;case vo:case Mo:case So:case bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wo:case Hs:case Ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case To:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Eo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Co:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ro:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case zo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Io:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Po:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ko:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Lo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Do:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case No:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Fo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Uo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Oo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Bo:case Vo:case Go:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ho:case Wo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ws:case Xo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Td(i){switch(i){case Qe:case cl:return{byteLength:1,components:1};case os:case hl:case _n:return{byteLength:2,components:1};case ho:case uo:return{byteLength:2,components:4};case tn:case co:case De:return{byteLength:4,components:1};case ul:case dl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Bh(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Cd(i){let t=new WeakMap;function e(l,c){let h=l.array,p=l.usage,d=h.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,h,p),l.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=i.HALF_FLOAT;else if(h instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let p=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,p);else{d.sort(s);let g=0;for(let x=1;x<d.length;x++){let _=d[g],f=d[x];f.start<=_.start+_.count+1?_.count=Math.max(_.count,f.start+f.count-_.start):(++g,d[g]=f)}d.length=g+1;for(let x=0,_=d.length;x<_;x++){let f=d[x];i.bufferSubData(h,f.start*p.BYTES_PER_ELEMENT,p,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=t.get(l);(!p||p.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Rd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zd=`#ifdef USE_ALPHAHASH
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
#endif`,Id=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ld=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Nd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fd=`#ifdef USE_BATCHING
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
#endif`,Ud=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Od=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gd=`#ifdef USE_IRIDESCENCE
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
#endif`,Hd=`#ifdef USE_BUMPMAP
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
#endif`,Wd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$d=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Jd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Kd=`#define PI 3.141592653589793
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
} // validated`,Qd=`vec3 transformedNormal = objectNormal;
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
#endif`,tf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ef=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rf="gl_FragColor = linearToOutputTexel( gl_FragColor );",of=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,af=`#ifdef USE_ENVMAP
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
#endif`,lf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,cf=`#ifdef USE_ENVMAP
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
#endif`,hf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,uf=`#ifdef USE_ENVMAP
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
#endif`,df=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ff=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,_f=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Mf=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,wf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Af=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tf=`PhysicalMaterial material;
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
#endif`,Ef=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Cf=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Rf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,zf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,If=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Pf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Df=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Nf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ff=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Uf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Of=`#if defined( USE_POINTS_UV )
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
#endif`,Bf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hf=`#if defined( USE_MORPHCOLORS )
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
#endif`,Wf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xf=`#ifdef USE_MORPHTARGETS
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
#endif`,qf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$f=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Kf=`#ifdef USE_NORMALMAP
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
#endif`,Qf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ep=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,np=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ip=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,op=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ap=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,up=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,dp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pp=`float getShadowMask() {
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
}`,mp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gp=`#ifdef USE_SKINNING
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
#endif`,_p=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xp=`#ifdef USE_SKINNING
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
#endif`,yp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sp=`#ifdef USE_TRANSMISSION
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
#endif`,bp=`#ifdef USE_TRANSMISSION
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
#endif`,Ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zp=`uniform sampler2D t2D;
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
}`,Ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pp=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dp=`#include <common>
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
}`,Np=`#if DEPTH_PACKING == 3200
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
}`,Fp=`#define DISTANCE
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
}`,Up=`#define DISTANCE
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
}`,Op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vp=`uniform float scale;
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
}`,Gp=`uniform vec3 diffuse;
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
}`,Hp=`#include <common>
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
}`,Wp=`uniform vec3 diffuse;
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
}`,Xp=`#define LAMBERT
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
}`,qp=`#define LAMBERT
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
}`,jp=`#define MATCAP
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
}`,Yp=`#define MATCAP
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
}`,$p=`#define NORMAL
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
}`,Zp=`#define NORMAL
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
}`,Jp=`#define PHONG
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
}`,Kp=`#define PHONG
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
}`,Qp=`#define STANDARD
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
}`,tm=`#define STANDARD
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
}`,em=`#define TOON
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
}`,nm=`#define TOON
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
}`,im=`uniform float size;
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
}`,sm=`uniform vec3 diffuse;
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
}`,rm=`#include <common>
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
}`,om=`uniform vec3 color;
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
}`,am=`uniform float rotation;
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
}`,lm=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:Rd,alphahash_pars_fragment:zd,alphamap_fragment:Id,alphamap_pars_fragment:Pd,alphatest_fragment:kd,alphatest_pars_fragment:Ld,aomap_fragment:Dd,aomap_pars_fragment:Nd,batching_pars_vertex:Fd,batching_vertex:Ud,begin_vertex:Od,beginnormal_vertex:Bd,bsdfs:Vd,iridescence_fragment:Gd,bumpmap_pars_fragment:Hd,clipping_planes_fragment:Wd,clipping_planes_pars_fragment:Xd,clipping_planes_pars_vertex:qd,clipping_planes_vertex:jd,color_fragment:Yd,color_pars_fragment:$d,color_pars_vertex:Zd,color_vertex:Jd,common:Kd,defaultnormal_vertex:Qd,displacementmap_pars_vertex:tf,displacementmap_vertex:ef,emissivemap_fragment:nf,emissivemap_pars_fragment:sf,colorspace_fragment:rf,colorspace_pars_fragment:of,envmap_fragment:af,envmap_common_pars_fragment:lf,envmap_pars_fragment:cf,envmap_pars_vertex:hf,envmap_physical_pars_fragment:Mf,envmap_vertex:uf,fog_vertex:df,fog_pars_vertex:ff,fog_fragment:pf,fog_pars_fragment:mf,gradientmap_pars_fragment:gf,lightmap_pars_fragment:_f,lights_lambert_fragment:xf,lights_lambert_pars_fragment:yf,lights_pars_begin:vf,lights_toon_fragment:wf,lights_toon_pars_fragment:Sf,lights_phong_fragment:bf,lights_phong_pars_fragment:Af,lights_physical_fragment:Tf,lights_physical_pars_fragment:Ef,lights_fragment_begin:Cf,lights_fragment_maps:Rf,lights_fragment_end:zf,lightprobes_pars_fragment:If,logdepthbuf_fragment:Pf,logdepthbuf_pars_fragment:kf,logdepthbuf_pars_vertex:Lf,logdepthbuf_vertex:Df,map_fragment:Nf,map_pars_fragment:Ff,map_particle_fragment:Uf,map_particle_pars_fragment:Of,metalnessmap_fragment:Bf,metalnessmap_pars_fragment:Vf,morphinstance_vertex:Gf,morphcolor_vertex:Hf,morphnormal_vertex:Wf,morphtarget_pars_vertex:Xf,morphtarget_vertex:qf,normal_fragment_begin:jf,normal_fragment_maps:Yf,normal_pars_fragment:$f,normal_pars_vertex:Zf,normal_vertex:Jf,normalmap_pars_fragment:Kf,clearcoat_normal_fragment_begin:Qf,clearcoat_normal_fragment_maps:tp,clearcoat_pars_fragment:ep,iridescence_pars_fragment:np,opaque_fragment:ip,packing:sp,premultiplied_alpha_fragment:rp,project_vertex:op,dithering_fragment:ap,dithering_pars_fragment:lp,roughnessmap_fragment:cp,roughnessmap_pars_fragment:hp,shadowmap_pars_fragment:up,shadowmap_pars_vertex:dp,shadowmap_vertex:fp,shadowmask_pars_fragment:pp,skinbase_vertex:mp,skinning_pars_vertex:gp,skinning_vertex:_p,skinnormal_vertex:xp,specularmap_fragment:yp,specularmap_pars_fragment:vp,tonemapping_fragment:Mp,tonemapping_pars_fragment:wp,transmission_fragment:Sp,transmission_pars_fragment:bp,uv_pars_fragment:Ap,uv_pars_vertex:Tp,uv_vertex:Ep,worldpos_vertex:Cp,background_vert:Rp,background_frag:zp,backgroundCube_vert:Ip,backgroundCube_frag:Pp,cube_vert:kp,cube_frag:Lp,depth_vert:Dp,depth_frag:Np,distance_vert:Fp,distance_frag:Up,equirect_vert:Op,equirect_frag:Bp,linedashed_vert:Vp,linedashed_frag:Gp,meshbasic_vert:Hp,meshbasic_frag:Wp,meshlambert_vert:Xp,meshlambert_frag:qp,meshmatcap_vert:jp,meshmatcap_frag:Yp,meshnormal_vert:$p,meshnormal_frag:Zp,meshphong_vert:Jp,meshphong_frag:Kp,meshphysical_vert:Qp,meshphysical_frag:tm,meshtoon_vert:em,meshtoon_frag:nm,points_vert:im,points_frag:sm,shadow_vert:rm,shadow_frag:om,sprite_vert:am,sprite_frag:lm},Ys=class extends Le{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Rs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ns(5,5,5),r=new Ae({name:"CubemapFromEquirect",uniforms:Ci(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ge,blending:qn});r.uniforms.tEquirect.value=e;let o=new Re(s,r),a=e.minFilter;return e.minFilter===Ti&&(e.minFilter=Ee),new ss(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},$o=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ss(1,10,null),this._boxMesh=new Re(new ns(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===jn||t.mapping===ai?(this._cubemapMaterial===null&&(this._cubemapMaterial=vh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Zo(i,t,e){return new Ys(i,{minFilter:Ti,generateMipmaps:t,type:_n,colorSpace:Mi,depthBuffer:e})}function ls(i,t,e){return new Ae({name:i,uniforms:t,vertexShader:jt.cube_vert,fragmentShader:e,side:Ge,blending:qn,depthTest:!1,depthWrite:!1})}function yh(i){return ls(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function vh(i){return ls(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var cm=256,Mh=256,hm=512,Rl=class{constructor(t){this._cubeMapGenerator=new $o(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(qo(6/r),16),cm),a=Math.min(2*o,Mh),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Zo(o,!1,!1),n.texture.minFilter=Ee);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=um());let d=this._blurMaterial.uniforms;return d.envMap.value=p.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(p.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===jn||t.mapping===ai?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(qo(s),Mh),hm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Zo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function um(){return ls("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var bt={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},Ln={basic:{uniforms:Ne([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:Ne([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Ht(0)},envMapIntensity:{value:1}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:Ne([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:Ne([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:Ne([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:Ne([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:Ne([bt.points,bt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:Ne([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:Ne([bt.common,bt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:Ne([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:Ne([bt.sprite,bt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distance:{uniforms:Ne([bt.common,bt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distance_vert,fragmentShader:jt.distance_frag},shadow:{uniforms:Ne([bt.lights,bt.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Ln.physical={uniforms:Ne([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var jo={r:0,b:0,g:0},dm=new pe,Vh=new Vt;Vh.set(-1,0,0,0,1,0,0,0,1);function fm(i,t,e,n,s,r){let o=new Ht(0),a=s===!0?0:1,l,c,h=null,p=0,d=null,g=new WeakMap,x=null;function _(S){let w=S.isScene===!0?S.background:null;if(w&&w.isTexture){let m=w.mapping;(m===jn||m===ai||m===Fs||m===Us)&&S.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=f(S):w=t.get(w)}return w}function f(S){let w=S.background,m=g.get(S);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},g.set(S,m));let y=S.backgroundBlurriness;if(m.texture!==w||m.version!==w.pmremVersion||m.blurriness!==y){let C=w.image;if(!(C&&(w.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;x===null&&(x=new Rl(i)),m.renderTarget=x.fromTexture(w,y,m.renderTarget),m.texture!==w&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),w.addEventListener("dispose",m.onTextureDispose),m.texture=w),m.version=w.pmremVersion,m.blurriness=y}return m.renderTarget.texture}function u(S){let w=!1,m=_(S);m===null?b(o,a):m&&m.isColor&&(b(m,1),w=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(S,w){let m=_(w);m&&m.isCubeTexture?(c===void 0&&(c=new Re(new ns(1,1,1),new Ae({name:"BackgroundCubeMaterial",uniforms:Ci(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(dm.makeRotationFromEuler(w.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Vh),c.material.toneMapped=Jt.getTransfer(m.colorSpace)!==ne,(h!==m||p!==m.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=m,p=m.version,d=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new Re(new Ps(2,2),new Ae({name:"BackgroundMaterial",uniforms:Ci(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Jt.getTransfer(m.colorSpace)!==ne,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||p!==m.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=m,p=m.version,d=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function b(S,w){S.getRGB(jo,Sl(i)),e.buffers.color.setClear(jo.r,jo.g,jo.b,w,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return o},setClearColor:function(S,w=1){o.set(S),a=w,b(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,b(o,a)},render:u,addToRenderList:M,dispose:E}}function pm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(P,F,I,U,O){let W=!1,D=p(P,U,I,F);r!==D&&(r=D,c(r.object)),W=g(P,U,I,O),W&&x(P,U,I,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,E(P,F,I,U),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function p(P,F,I,U){let O=U.wireframe===!0,W=n[F.id];W===void 0&&(W={},n[F.id]=W);let D=P.isInstancedMesh===!0?P.id:0,Y=W[D];Y===void 0&&(Y={},W[D]=Y);let X=Y[I.id];X===void 0&&(X={},Y[I.id]=X);let et=X[O];return et===void 0&&(et=d(l()),X[O]=et),et}function d(P){let F=[],I=[],U=[];for(let O=0;O<e;O++)F[O]=0,I[O]=0,U[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:I,attributeDivisors:U,object:P,attributes:{},index:null}}function g(P,F,I,U){let O=r.attributes,W=F.attributes,D=0,Y=I.getAttributes();for(let X in Y)if(Y[X].location>=0){let ct=O[X],ut=W[X];if(ut===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(ut=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(ut=P.instanceColor)),ct===void 0||ct.attribute!==ut||ut&&ct.data!==ut.data)return!0;D++}return r.attributesNum!==D||r.index!==U}function x(P,F,I,U){let O={},W=F.attributes,D=0,Y=I.getAttributes();for(let X in Y)if(Y[X].location>=0){let ct=W[X];ct===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(ct=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(ct=P.instanceColor));let ut={};ut.attribute=ct,ct&&ct.data&&(ut.data=ct.data),O[X]=ut,D++}r.attributes=O,r.attributesNum=D,r.index=U}function _(){let P=r.newAttributes;for(let F=0,I=P.length;F<I;F++)P[F]=0}function f(P){u(P,0)}function u(P,F){let I=r.newAttributes,U=r.enabledAttributes,O=r.attributeDivisors;I[P]=1,U[P]===0&&(i.enableVertexAttribArray(P),U[P]=1),O[P]!==F&&(i.vertexAttribDivisor(P,F),O[P]=F)}function M(){let P=r.newAttributes,F=r.enabledAttributes;for(let I=0,U=F.length;I<U;I++)F[I]!==P[I]&&(i.disableVertexAttribArray(I),F[I]=0)}function b(P,F,I,U,O,W,D){D===!0?i.vertexAttribIPointer(P,F,I,O,W):i.vertexAttribPointer(P,F,I,U,O,W)}function E(P,F,I,U){_();let O=U.attributes,W=I.getAttributes(),D=F.defaultAttributeValues;for(let Y in W){let X=W[Y];if(X.location>=0){let et=O[Y];if(et===void 0&&(Y==="instanceMatrix"&&P.instanceMatrix&&(et=P.instanceMatrix),Y==="instanceColor"&&P.instanceColor&&(et=P.instanceColor)),et!==void 0){let ct=et.normalized,ut=et.itemSize,_t=t.get(et);if(_t===void 0)continue;let q=_t.buffer,ht=_t.type,xt=_t.bytesPerElement,Tt=ht===i.INT||ht===i.UNSIGNED_INT||et.gpuType===co;if(et.isInterleavedBufferAttribute){let mt=et.data,Dt=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,Qt=et.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let Lt=0;Lt<X.locationSize;Lt++)u(X.location+Lt,mt.meshPerAttribute);P.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Lt=0;Lt<X.locationSize;Lt++)f(X.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Lt=0;Lt<X.locationSize;Lt++)b(X.location+Lt,ut/X.locationSize,ht,ct,Dt*xt,(Qt+ut/X.locationSize*Lt)*xt,Tt)}else{if(et.isInstancedBufferAttribute){for(let mt=0;mt<X.locationSize;mt++)u(X.location+mt,et.meshPerAttribute);P.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let mt=0;mt<X.locationSize;mt++)f(X.location+mt);i.bindBuffer(i.ARRAY_BUFFER,q);for(let mt=0;mt<X.locationSize;mt++)b(X.location+mt,ut/X.locationSize,ht,ct,ut*xt,ut/X.locationSize*mt*xt,Tt)}}else if(D!==void 0){let ct=D[Y];if(ct!==void 0)switch(ct.length){case 2:i.vertexAttrib2fv(X.location,ct);break;case 3:i.vertexAttrib3fv(X.location,ct);break;case 4:i.vertexAttrib4fv(X.location,ct);break;default:i.vertexAttrib1fv(X.location,ct)}}}}M()}function S(){C();for(let P in n){let F=n[P];for(let I in F){let U=F[I];for(let O in U){let W=U[O];for(let D in W)h(W[D].object),delete W[D];delete U[O]}}delete n[P]}}function w(P){if(n[P.id]===void 0)return;let F=n[P.id];for(let I in F){let U=F[I];for(let O in U){let W=U[O];for(let D in W)h(W[D].object),delete W[D];delete U[O]}}delete n[P.id]}function m(P){for(let F in n){let I=n[F];for(let U in I){let O=I[U];if(O[P.id]===void 0)continue;let W=O[P.id];for(let D in W)h(W[D].object),delete W[D];delete O[P.id]}}}function y(P){for(let F in n){let I=n[F],U=P.isInstancedMesh===!0?P.id:0,O=I[U];if(O!==void 0){for(let W in O){let D=O[W];for(let Y in D)h(D[Y].object),delete D[Y];delete O[W]}delete I[U],Object.keys(I).length===0&&delete n[F]}}}function C(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:R,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:m,initAttributes:_,enableAttribute:f,disableUnusedAttributes:M}}function mm(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let g=0;g<h;g++)d+=c[g];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function gm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(m){return!(m!==He&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){let y=m===_n&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==Qe&&m!==De&&!y&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Bt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&Bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&Bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:g,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:f,maxAttributes:u,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:E,maxSamples:S,samples:w}}function _m(i){let t=this,e=null,n=0,s=!1,r=!1,o=new pn,a=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let g=p.length!==0||d||n!==0||s;return s=d,n=p.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){e=h(p,d,0)},this.setState=function(p,d,g){let x=p.clippingPlanes,_=p.clipIntersection,f=p.clipShadows,u=i.get(p);if(!s||x===null||x.length===0||r&&!f)r?h(null):c();else{let M=r?0:n,b=M*4,E=u.clippingState||null;l.value=E,E=h(x,d,b,g);for(let S=0;S!==b;++S)E[S]=e[S];u.clippingState=E,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(p,d,g,x){let _=p!==null?p.length:0,f=null;if(_!==0){if(f=l.value,x!==!0||f===null){let u=g+_*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(f===null||f.length<u)&&(f=new Float32Array(u));for(let b=0,E=g;b!==_;++b,E+=4)o.copy(p[b]).applyMatrix4(M,a),o.normal.toArray(f,E),f[E+3]=o.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,f}}var wh=256,xm=3,ym=20,Gh=256,Hh=16,vm=3,Mm=new B,wm=new Ht,Jo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new $o(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Mm}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,d=l.autoClearColor,g=l.autoClearDepth,x=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(wm));let f=new ss(n,s,h);return f.position.copy(a),f.update(l,t),l.autoClear=p,l.autoClearColor=d,l.autoClearDepth=g,l.autoClearStencil=x,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(wh,qo(t))}_fromTexture(t,e){t.mapping===jn||t.mapping===ai?this._setSize(t.image.length===0?wh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Zo(t,!1,!1),n=Math.log2(t)-xm;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Zo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Sm(),this._integrationMaterial=bm());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Hh);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-vm)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Gh*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Am());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Sm(){return ls("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gh}u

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
	`)}function bm(){return ls("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Hh}},`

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
	`)}function Am(){return ls("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ym}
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
	`)}function Tm(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,g=!1){return d==null?null:g?o(d):r(d)}function r(d){if(d&&d.isTexture){let g=d.mapping;if(g===Fs||g===Us)if(t.has(d)){let x=t.get(d).texture;return a(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let _=new Ys(x.height);return _.fromEquirectangularTexture(i,d),t.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let g=d.mapping,x=g===Fs||g===Us,_=g===jn||g===ai;if(x||_){let f=e.get(d),u=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==u)return n===null&&(n=new Jo(i)),f=x?n.fromEquirectangular(d,f):n.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,e.set(d,f),f.texture;if(f!==void 0)return f.texture;{let M=d.image;return x&&M&&M.height>0||_&&M&&l(M)?(n===null&&(n=new Jo(i)),f=x?n.fromEquirectangular(d):n.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,e.set(d,f),d.addEventListener("dispose",h),f.texture):null}}}return d}function a(d,g){return g===Fs?d.mapping=jn:g===Us&&(d.mapping=ai),d}function l(d){let g=0,x=6;for(let _=0;_<x;_++)d[_]!==void 0&&g++;return g===x}function c(d){let g=d.target;g.removeEventListener("dispose",c);let x=t.get(g);x!==void 0&&(t.delete(g),x.dispose())}function h(d){let g=d.target;g.removeEventListener("dispose",h);let x=e.get(g);x!==void 0&&(e.delete(g),x.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function Em(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&An("WebGLRenderer: "+n+" extension not supported."),s}}}function Cm(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let f in x.attributes)t.remove(x.attributes[f]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let _=r.get(x);_&&(t.remove(_),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(x){let _=x.attributes;for(let f in _)t.update(_[f],i.ARRAY_BUFFER)}function p(x){let _=x.index,f=x.attributes.position,u=0;if(f===void 0)return;let M=_!==null?_.count:f.count-1,b=f.count>=65535?Cs:Es,E=new b(Math.ceil(M/3)*6,1),S=E.array;if(_!==null){let m=_.array;u=_.version;for(let y=0,C=0;y<M;y+=3){let R=m[y+0],P=m[y+1],F=m[y+2];S[C++]=R,S[C++]=P,S[C++]=P,S[C++]=F,S[C++]=F,S[C++]=R}}else{u=f.version;for(let m=0,y=0;m<M;m+=3){let C=m+0,R=m+1,P=m+2;S[y++]=C,S[y++]=R,S[y++]=R,S[y++]=P,S[y++]=P,S[y++]=C}}E.version=u;let w=r.get(x);w&&t.remove(w),r.set(x,E)}function d(x){let _=r.get(x);if(_){let f=x.index;f!==null&&_.version<f.version&&p(x)}else p(x);return r.get(x)}function g(){for(let x in s){let _=s[x].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:g}}function Rm(i,t,e){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,d){i.drawElements(n,d,r,p*o),e.update(d,n,1)}function c(p,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,p*o,g),e.update(d,n,g))}function h(p,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,g);let _=0;for(let f=0;f<g;f++)_+=d[f];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function zm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Ut("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Im(i,t,e){let n=new WeakMap,s=new de;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==p){let C=function(){m.dispose(),n.delete(a),a.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],b=0;g===!0&&(b=1),x===!0&&(b=2),_===!0&&(b=3);let E=a.attributes.position.count*b,S=1;E>t.maxTextureSize&&(S=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let w=new Float32Array(E*S*4*p),m=new bs(w,E,S,p);m.type=De,m.needsUpdate=!0;let y=b*4;for(let R=0;R<p;R++){let P=f[R],F=u[R],I=M[R],U=E*S*4*R;for(let O=0;O<P.count;O++){let W=O*y;g===!0&&(s.fromBufferAttribute(P,O),w[U+W+0]=s.x,w[U+W+1]=s.y,w[U+W+2]=s.z,w[U+W+3]=0),x===!0&&(s.fromBufferAttribute(F,O),w[U+W+4]=s.x,w[U+W+5]=s.y,w[U+W+6]=s.z,w[U+W+7]=0),_===!0&&(s.fromBufferAttribute(I,O),w[U+W+8]=s.x,w[U+W+9]=s.y,w[U+W+10]=s.z,w[U+W+11]=I.itemSize===4?s.w:1)}}d={count:p,texture:m,size:new Gt(E,S)},n.set(a,d),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let _=0;_<c.length;_++)g+=c[_];let x=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Pm(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,p=c.geometry,d=t.get(c,p);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var km={[tl]:"LINEAR_TONE_MAPPING",[el]:"REINHARD_TONE_MAPPING",[nl]:"CINEON_TONE_MAPPING",[il]:"ACES_FILMIC_TONE_MAPPING",[rl]:"AGX_TONE_MAPPING",[ol]:"NEUTRAL_TONE_MAPPING",[sl]:"CUSTOM_TONE_MAPPING"};function Lm(i,t,e,n,s,r){let o=new Le(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ce;h.setAttribute("position",new sn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new sn([0,2,0,0,2,0],2));let p=new jr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Re(h,p),g=new oo(-1,1,1,-1,0,1),x=null,_=null,f=!1,u,M=null,b=[],E=!1,S=performance.now();this.setSize=function(w,m){o.setSize(w,m),a!==null&&a.setSize(w,m),l!==null&&l.setSize(w,m);for(let y=0;y<b.length;y++){let C=b[y];C.setSize&&C.setSize(w,m)}},this.setEffects=function(w){b=w,E=b.length>0&&b[0].isRenderPass===!0;let m=o.width,y=o.height;b.length>0&&a===null&&(a=new Le(m,y,{type:_n,depthBuffer:!1,stencilBuffer:!1}),l=new Le(m,y,{type:_n,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&b.some(R=>R.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&c===null&&(c=new gn(m,y),r===!0&&(c.format=Pn,c.type=Ei)),o.dispose(),o.depthTexture=C?c:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let R=0;R<b.length;R++){let P=b[R];P.setSize&&P.setSize(m,y),C&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(w,m){if(f||w.toneMapping===In&&b.length===0)return!1;if(M=m,m!==null){let y=m.width,C=m.height;(o.width!==y||o.height!==C)&&this.setSize(y,C)}return E===!1&&w.setRenderTarget(o),u=w.toneMapping,w.toneMapping=In,!0},this.hasRenderPass=function(){return E},this.end=function(w){w.toneMapping=u,f=!0;let m=performance.now(),y=(m-S)/1e3;S=m;let C=o,R=a;for(let P=0;P<b.length;P++){let F=b[P];F.enabled!==!1&&(F.render(w,R,C,y),F.needsSwap!==!1&&(C=R,R=R===a?l:a))}if(x!==w.outputColorSpace||_!==w.toneMapping){x=w.outputColorSpace,_=w.toneMapping,p.defines={},Jt.getTransfer(x)===ne&&(p.defines.SRGB_TRANSFER="");let P=km[_];P&&(p.defines[P]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=C.texture,w.setRenderTarget(M),w.render(d,g),M=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),p.dispose()}}var Wh=new Ve,Xh=new gn(1,1),qh=new zs(1),jh=new bs,Yh=new Hr,$h=new Rs,Sh=[],bh=[],Ah=new Float32Array(16),Th=new Float32Array(9),Eh=new Float32Array(4);function cs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Sh[s];if(r===void 0&&(r=new Float32Array(s),Sh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Me(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function we(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Qo(i,t){let e=bh[t];e===void 0&&(e=new Int32Array(t),bh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Dm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Nm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2fv(this.addr,t),we(e,t)}}function Fm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Me(e,t))return;i.uniform3fv(this.addr,t),we(e,t)}}function Um(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4fv(this.addr,t),we(e,t)}}function Om(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),we(e,t)}else{if(Me(e,n))return;Eh.set(n),i.uniformMatrix2fv(this.addr,!1,Eh),we(e,n)}}function Bm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),we(e,t)}else{if(Me(e,n))return;Th.set(n),i.uniformMatrix3fv(this.addr,!1,Th),we(e,n)}}function Vm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),we(e,t)}else{if(Me(e,n))return;Ah.set(n),i.uniformMatrix4fv(this.addr,!1,Ah),we(e,n)}}function Gm(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Hm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2iv(this.addr,t),we(e,t)}}function Wm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;i.uniform3iv(this.addr,t),we(e,t)}}function Xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4iv(this.addr,t),we(e,t)}}function qm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function jm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2uiv(this.addr,t),we(e,t)}}function Ym(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;i.uniform3uiv(this.addr,t),we(e,t)}}function $m(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4uiv(this.addr,t),we(e,t)}}function ta(i){return i.version===0&&(i.compareFunction=yl,i.needsUpdate=!0),i}function Zm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ta(Xh):r=Wh,e.setTexture2D(t||r,s)}function Jm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Yh,s)}function Km(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ta(qh):r=$h,e.setTextureCube(t||r,s)}function Qm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||jh,s)}function tg(i){switch(i){case 5126:return Dm;case 35664:return Nm;case 35665:return Fm;case 35666:return Um;case 35674:return Om;case 35675:return Bm;case 35676:return Vm;case 5124:case 35670:return Gm;case 35667:case 35671:return Hm;case 35668:case 35672:return Wm;case 35669:case 35673:return Xm;case 5125:return qm;case 36294:return jm;case 36295:return Ym;case 36296:return $m;case 35678:case 36198:case 36298:case 36306:case 35682:return Zm;case 35679:case 36299:case 36307:return Jm;case 35680:case 36300:case 36308:case 36293:return Km;case 36289:case 36303:case 36311:case 36292:return Qm}}function eg(i,t){i.uniform1fv(this.addr,t)}function ng(i,t){let e=cs(t,this.size,2);i.uniform2fv(this.addr,e)}function ig(i,t){let e=cs(t,this.size,3);i.uniform3fv(this.addr,e)}function sg(i,t){let e=cs(t,this.size,4);i.uniform4fv(this.addr,e)}function rg(i,t){let e=cs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function og(i,t){let e=cs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ag(i,t){let e=cs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function lg(i,t){i.uniform1iv(this.addr,t)}function cg(i,t){i.uniform2iv(this.addr,t)}function hg(i,t){i.uniform3iv(this.addr,t)}function ug(i,t){i.uniform4iv(this.addr,t)}function dg(i,t){i.uniform1uiv(this.addr,t)}function fg(i,t){i.uniform2uiv(this.addr,t)}function pg(i,t){i.uniform3uiv(this.addr,t)}function mg(i,t){i.uniform4uiv(this.addr,t)}function gg(i,t,e){let n=this.cache,s=t.length,r=Qo(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),we(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=ta(Xh):o=Wh;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function _g(i,t,e){let n=this.cache,s=t.length,r=Qo(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),we(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Yh,r[o])}function xg(i,t,e){let n=this.cache,s=t.length,r=Qo(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),we(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=ta(qh):o=$h;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function yg(i,t,e){let n=this.cache,s=t.length,r=Qo(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),we(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||jh,r[o])}function vg(i){switch(i){case 5126:return eg;case 35664:return ng;case 35665:return ig;case 35666:return sg;case 35674:return rg;case 35675:return og;case 35676:return ag;case 5124:case 35670:return lg;case 35667:case 35671:return cg;case 35668:case 35672:return hg;case 35669:case 35673:return ug;case 5125:return dg;case 36294:return fg;case 36295:return pg;case 36296:return mg;case 35678:case 36198:case 36298:case 36306:case 35682:return gg;case 35679:case 36299:case 36307:return _g;case 35680:case 36300:case 36308:case 36293:return xg;case 36289:case 36303:case 36311:case 36292:return yg}}var zl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=tg(e.type)}},Il=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=vg(e.type)}},Pl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},El=/(\w+)(\])?(\[|\.)?/g;function Ch(i,t){i.seq.push(t),i.map[t.id]=t}function Mg(i,t,e){let n=i.name,s=n.length;for(El.lastIndex=0;;){let r=El.exec(n),o=El.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ch(e,c===void 0?new zl(a,i,t):new Il(a,i,t));break}else{let p=e.map[a];p===void 0&&(p=new Pl(a),Ch(e,p)),e=p}}}var as=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Mg(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Rh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var wg=37297,Sg=0;function bg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var zh=new Vt;function Ag(i){Jt._getMatrix(zh,Jt.workingColorSpace,i);let t=`mat3( ${zh.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(i)){case ws:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return Bt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ih(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+bg(i.getShaderSource(t),a)}else return r}function Tg(i,t){let e=Ag(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Eg={[tl]:"Linear",[el]:"Reinhard",[nl]:"Cineon",[il]:"ACESFilmic",[rl]:"AgX",[ol]:"Neutral",[sl]:"Custom"};function Cg(i,t){let e=Eg[t];return e===void 0?(Bt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Yo=new B;function Rg(){Jt.getLuminanceCoefficients(Yo);let i=Yo.x.toFixed(4),t=Yo.y.toFixed(4),e=Yo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(js).join(`
`)}function Ig(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Pg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function js(i){return i!==""}function Ph(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function kh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var kg=/^[ \t]*#include +<([\w\d./]+)>/gm;function kl(i){return i.replace(kg,Lg)}function Lg(i,t){let e=jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return kl(e)}var Dg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lh(i){return i.replace(Dg,Ng)}function Ng(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Dh(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Fg={[Ns]:"SHADOWMAP_TYPE_PCF",[rs]:"SHADOWMAP_TYPE_VSM"};function Ug(i){return Fg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Og={[ai]:"ENVMAP_MODE_REFRACTION"};function Bg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Og[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Vg={[Qa]:"ENVMAP_BLENDING_MULTIPLY",[Qc]:"ENVMAP_BLENDING_MIX",[th]:"ENVMAP_BLENDING_ADD"};function Gg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Vg[i.combine]||"ENVMAP_BLENDING_NONE"}function Hg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Ug(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Bg(e),p=Gg(e),d=zg(e),g=Ig(r),x=s.createProgram(),_,f,u=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(js).join(`
`),_.length>0&&(_+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(js).join(`
`),f.length>0&&(f+=`
`)):(_=[Dh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(js).join(`
`),f=[Dh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==In?"#define TONE_MAPPING":"",e.toneMapping!==In?jt.tonemapping_pars_fragment:"",e.toneMapping!==In?Cg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,Tg("linearToOutputTexel",e.outputColorSpace),Rg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(js).join(`
`)),o=kl(o),o=Ph(o,e),o=kh(o,e),a=kl(a),a=Ph(a,e),a=kh(a,e),o=Lh(o),a=Lh(a),e.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,f=["#define varying in",e.glslVersion===vl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=u+_+o,b=u+f+a,E=Rh(s,s.VERTEX_SHADER,M),S=Rh(s,s.FRAGMENT_SHADER,b);s.attachShader(x,E),s.attachShader(x,S),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(R){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(x)||"",F=s.getShaderInfoLog(E)||"",I=s.getShaderInfoLog(S)||"",U=P.trim(),O=F.trim(),W=I.trim(),D=!0,Y=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,E,S);else{let X=Ih(s,E,"vertex"),et=Ih(s,S,"fragment");Ut("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+X+`
`+et)}else U!==""?Bt("WebGLProgram: Program Info Log:",U):(O===""||W==="")&&(Y=!1);Y&&(R.diagnostics={runnable:D,programLog:U,vertexShader:{log:O,prefix:_},fragmentShader:{log:W,prefix:f}})}s.deleteShader(E),s.deleteShader(S),m=new as(s,x),y=Pg(s,x)}let m;this.getUniforms=function(){return m===void 0&&w(this),m};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(x,wg)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Sg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=S,this}var Wg=0,Ll=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Dl(t),e.set(t,n)),n}},Dl=class{constructor(t){this.id=Wg++,this.code=t,this.usedTimes=0}};function Xg(i){return i===li||i===Hs||i===Ws}function qg(i,t,e,n,s,r){let o=new As,a=new Ll,l=new Set,c=[],h=new Map,p=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){return l.add(m),m===0?"uv":`uv${m}`}function x(m,y,C,R,P,F){let I=R.fog,U=P.geometry,O=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?R.environment:null,W=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,D=t.get(m.envMap||O,W),Y=d[m.type],X=n.precision;m.precision!==null&&(X=n.getMaxPrecision(m.precision),X!==m.precision&&Bt("WebGLProgram.getParameters:",m.precision,"not supported, using",X,"instead."));let et=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ct=et!==void 0?et.length:0,ut=0;U.morphAttributes.position!==void 0&&(ut=1),U.morphAttributes.normal!==void 0&&(ut=2),U.morphAttributes.color!==void 0&&(ut=3);let _t,q,ht,xt;if(Y){let St=Ln[Y];_t=St.vertexShader,q=St.fragmentShader}else{_t=m.vertexShader,q=m.fragmentShader;let St=a.getVertexShaderStage(m),qt=a.getFragmentShaderStage(m);a.update(m,St,qt),ht=St.id,xt=qt.id}let Tt=i.getRenderTarget(),mt=i.state.buffers.depth.getReversed(),Dt=P.isInstancedMesh===!0,Qt=P.isBatchedMesh===!0,Lt=!!m.map,$t=!!m.matcap,se=!!D,Wt=se&&D.isPMREMTexture===!0,ye=!!m.aoMap,ce=!!m.lightMap,Se=!!m.bumpMap&&m.wireframe===!1,ae=!!m.normalMap,Ue=!!m.displacementMap,ge=!!m.emissiveMap,me=!!m.metalnessMap,je=!!m.roughnessMap,Ye=m.anisotropy>0,L=m.clearcoat>0,tt=m.diffuseRoughness>0,ot=m.dispersion>0,it=m.retroreflectivity>0,$=m.iridescence>0,Ct=m.sheen>0,gt=m.transmission>0,Rt=Ye&&!!m.anisotropyMap,T=L&&!!m.clearcoatMap,v=L&&!!m.clearcoatNormalMap,N=L&&!!m.clearcoatRoughnessMap,nt=tt&&!!m.diffuseRoughnessMap,Q=$&&!!m.iridescenceMap,rt=$&&!!m.iridescenceThicknessMap,ft=Ct&&!!m.sheenColorMap,Z=Ct&&!!m.sheenRoughnessMap,J=!!m.specularMap,dt=!!m.specularColorMap,Et=!!m.specularIntensityMap,z=gt&&!!m.transmissionMap,K=gt&&!!m.thicknessMap,at=!!m.gradientMap,pt=!!m.alphaMap,Mt=m.alphaTest>0,wt=!!m.alphaHash,Ft=!!m.extensions,lt=In;m.toneMapped&&(Tt===null||Tt.isXRRenderTarget===!0)&&(lt=i.toneMapping);let Xt=Wt?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,kt={shaderID:Y,shaderType:m.type,shaderName:m.name,vertexShader:_t,fragmentShader:q,defines:m.defines,customVertexShaderID:ht,customFragmentShaderID:xt,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:X,batching:Qt,batchingColor:Qt&&P._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&P.instanceColor!==null,instancingMorph:Dt&&P.morphTexture!==null,outputColorSpace:Tt===null?i.outputColorSpace:Tt.isXRRenderTarget===!0?Tt.texture.colorSpace:Jt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Lt,matcap:$t,envMap:se,envMapMode:se&&D.mapping,envMapPMREM:Wt,envMapMaxLod:Wt?Xt.length-1:null,envMapSize:Wt?Xt[0].width:null,aoMap:ye,lightMap:ce,bumpMap:Se,normalMap:ae,displacementMap:Ue,emissiveMap:ge,normalMapObjectSpace:ae&&m.normalMapType===ih,normalMapTangentSpace:ae&&m.normalMapType===gl,packedNormalMap:ae&&m.normalMapType===gl&&Xg(m.normalMap.format),metalnessMap:me,roughnessMap:je,anisotropy:Ye,anisotropyMap:Rt,clearcoat:L,clearcoatMap:T,clearcoatNormalMap:v,clearcoatRoughnessMap:N,diffuseRoughness:tt,diffuseRoughnessMap:nt,dispersion:ot,retroreflection:it,iridescence:$,iridescenceMap:Q,iridescenceThicknessMap:rt,sheen:Ct,sheenColorMap:ft,sheenRoughnessMap:Z,specularMap:J,specularColorMap:dt,specularIntensityMap:Et,transmission:gt,transmissionMap:z,thicknessMap:K,gradientMap:at,opaque:m.transparent===!1&&m.blending===oi&&m.alphaToCoverage===!1,alphaMap:pt,alphaTest:Mt,alphaHash:wt,combine:m.combine,mapUv:Lt&&g(m.map.channel),aoMapUv:ye&&g(m.aoMap.channel),lightMapUv:ce&&g(m.lightMap.channel),bumpMapUv:Se&&g(m.bumpMap.channel),normalMapUv:ae&&g(m.normalMap.channel),displacementMapUv:Ue&&g(m.displacementMap.channel),emissiveMapUv:ge&&g(m.emissiveMap.channel),metalnessMapUv:me&&g(m.metalnessMap.channel),roughnessMapUv:je&&g(m.roughnessMap.channel),anisotropyMapUv:Rt&&g(m.anisotropyMap.channel),clearcoatMapUv:T&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:v&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&g(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&g(m.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:Z&&g(m.sheenRoughnessMap.channel),specularMapUv:J&&g(m.specularMap.channel),specularColorMapUv:dt&&g(m.specularColorMap.channel),specularIntensityMapUv:Et&&g(m.specularIntensityMap.channel),transmissionMapUv:z&&g(m.transmissionMap.channel),thicknessMapUv:K&&g(m.thicknessMap.channel),alphaMapUv:pt&&g(m.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ae||Ye),vertexNormals:!!U.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!U.attributes.uv&&(Lt||pt),fog:!!I,useFog:m.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||U.attributes.normal===void 0&&ae===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:mt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:ut,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:lt,decodeVideoTexture:Lt&&m.map.isVideoTexture===!0&&Jt.getTransfer(m.map.colorSpace)===ne,decodeVideoTextureEmissive:ge&&m.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(m.emissiveMap.colorSpace)===ne,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===zn,flipSided:m.side===Ge,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Ft&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&m.extensions.multiDraw===!0||Qt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return kt.vertexUv1s=l.has(1),kt.vertexUv2s=l.has(2),kt.vertexUv3s=l.has(3),l.clear(),kt}function _(m){let y=[];if(m.shaderID?y.push(m.shaderID):(y.push(m.customVertexShaderID),y.push(m.customFragmentShaderID)),m.defines!==void 0)for(let C in m.defines)y.push(C),y.push(m.defines[C]);return m.isRawShaderMaterial===!1&&(f(y,m),u(y,m)),y.push(m.customProgramCacheKey),y.join()}function f(m,y){m.push(y.precision),m.push(y.outputColorSpace),m.push(y.envMapMode),m.push(y.envMapPMREM),m.push(y.envMapMaxLod),m.push(y.envMapSize),m.push(y.mapUv),m.push(y.alphaMapUv),m.push(y.lightMapUv),m.push(y.aoMapUv),m.push(y.bumpMapUv),m.push(y.normalMapUv),m.push(y.displacementMapUv),m.push(y.emissiveMapUv),m.push(y.metalnessMapUv),m.push(y.roughnessMapUv),m.push(y.anisotropyMapUv),m.push(y.clearcoatMapUv),m.push(y.clearcoatNormalMapUv),m.push(y.clearcoatRoughnessMapUv),m.push(y.diffuseRoughnessMapUv),m.push(y.iridescenceMapUv),m.push(y.iridescenceThicknessMapUv),m.push(y.sheenColorMapUv),m.push(y.sheenRoughnessMapUv),m.push(y.specularMapUv),m.push(y.specularColorMapUv),m.push(y.specularIntensityMapUv),m.push(y.transmissionMapUv),m.push(y.thicknessMapUv),m.push(y.combine),m.push(y.fogExp2),m.push(y.sizeAttenuation),m.push(y.morphTargetsCount),m.push(y.numSunLights),m.push(y.numDirLights),m.push(y.numPointLights),m.push(y.numSpotLights),m.push(y.numSpotLightMaps),m.push(y.numHemiLights),m.push(y.numRectAreaLights),m.push(y.numSunLightShadows),m.push(y.numDirLightShadows),m.push(y.numPointLightShadows),m.push(y.numSpotLightShadows),m.push(y.numSpotLightShadowsWithMaps),m.push(y.numLightProbeGrids),m.push(y.shadowMapType),m.push(y.toneMapping),m.push(y.numClippingPlanes),m.push(y.numClipIntersection),m.push(y.depthPacking)}function u(m,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function M(m){let y=d[m.type],C;if(y){let R=Ln[y];C=gh.clone(R.uniforms)}else C=m.uniforms;return C}function b(m,y){let C=h.get(y);return C!==void 0?++C.usedTimes:(C=new Hg(i,y,m,s),c.push(C),h.set(y,C)),C}function E(m){if(--m.usedTimes===0){let y=c.indexOf(m);c[y]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function S(m){a.remove(m)}function w(){a.dispose()}return{getParameters:x,getProgramCacheKey:_,getUniforms:M,acquireProgram:b,releaseProgram:E,releaseShaderCache:S,programs:c,dispose:w}}function jg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Yg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Nh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Fh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let g=0;return d.isInstancedMesh&&(g+=2),d.isSkinnedMesh&&(g+=1),g}function a(d,g,x,_,f,u){let M=i[t];return M===void 0?(M={id:d.id,object:d,geometry:g,material:x,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:f,group:u},i[t]=M):(M.id=d.id,M.object=d,M.geometry=g,M.material=x,M.materialVariant=o(d),M.groupOrder=_,M.renderOrder=d.renderOrder,M.z=f,M.group=u),t++,M}function l(d,g,x,_,f,u,M){M.reversedDepth===!0&&(f=-f);let b=a(d,g,x,_,f,u);x.transmission>0?n.push(b):x.transparent===!0?s.push(b):e.push(b)}function c(d,g,x,_,f,u){let M=a(d,g,x,_,f,u);x.transmission>0?n.unshift(M):x.transparent===!0?s.unshift(M):e.unshift(M)}function h(d,g){e.length>1&&e.sort(d||Yg),n.length>1&&n.sort(g||Nh),s.length>1&&s.sort(g||Nh)}function p(){for(let d=t,g=i.length;d<g;d++){let x=i[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:h}}function $g(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Fh,i.set(n,[o])):s>=r.length?(o=new Fh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Zg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new Ht};break;case"SpotLight":e={position:new B,direction:new B,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function Jg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Kg=0;function Qg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function t0(i){let t=new Zg,e=Jg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new pe,o=new pe;function a(c){let h=0,p=0,d=0,g=0,x=0,_=0,f=0,u=0,M=0,b=0,E=0,S=0,w=0,m=0,y=0,C=0;c.sort(Qg);for(let P=0,F=c.length;P<F;P++){let I=c[P],U=I.color,O=I.intensity,W=I.distance,D=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===li?D=I.shadow.map.texture:D=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=U.r*O,p+=U.g*O,d+=U.b*O;else if(I.isSunLight){let Y=t.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let X=I.shadow,et=e.get(I);et.shadowIntensity=X.intensity,et.shadowBias=X.bias,et.shadowNormalBias=X.normalBias,et.shadowRadius=X.radius,et.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[x]=et,n.sunShadowMap[x]=D;let ct=X.getViewportCount();for(let ut=0;ut<ct;ut++)n.sunShadowMatrix[_+ut]=X.getMatrix(ut),n.sunShadowCascade[_+ut]=X._cascadeData[ut];_+=ct,x++}n.sun[g]=Y,g++}else if(I.isDirectionalLight){let Y=t.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let X=I.shadow,et=e.get(I);et.shadowIntensity=X.intensity,et.shadowBias=X.bias,et.shadowNormalBias=X.normalBias,et.shadowRadius=X.radius,et.shadowMapSize=X.mapSize,n.directionalShadow[f]=et,n.directionalShadowMap[f]=D,n.directionalShadowMatrix[f]=I.shadow.matrix,S++}n.directional[f]=Y,f++}else if(I.isSpotLight){let Y=t.get(I);Y.position.setFromMatrixPosition(I.matrixWorld),Y.color.copy(U).multiplyScalar(O),Y.distance=W,Y.coneCos=Math.cos(I.angle),Y.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Y.decay=I.decay,n.spot[M]=Y;let X=I.shadow;if(I.map&&(n.spotLightMap[y]=I.map,y++,X.updateMatrices(I),I.castShadow&&C++),n.spotLightMatrix[M]=X.matrix,I.castShadow){let et=e.get(I);et.shadowIntensity=X.intensity,et.shadowBias=X.bias,et.shadowNormalBias=X.normalBias,et.shadowRadius=X.radius,et.shadowMapSize=X.mapSize,n.spotShadow[M]=et,n.spotShadowMap[M]=D,m++}M++}else if(I.isRectAreaLight){let Y=t.get(I);Y.color.copy(U).multiplyScalar(O),Y.halfWidth.set(I.width*.5,0,0),Y.halfHeight.set(0,I.height*.5,0),n.rectArea[b]=Y,b++}else if(I.isPointLight){let Y=t.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),Y.distance=I.distance,Y.decay=I.decay,I.castShadow){let X=I.shadow,et=e.get(I);et.shadowIntensity=X.intensity,et.shadowBias=X.bias,et.shadowNormalBias=X.normalBias,et.shadowRadius=X.radius,et.shadowMapSize=X.mapSize,et.shadowCameraNear=X.camera.near,et.shadowCameraFar=X.camera.far,n.pointShadow[u]=et,n.pointShadowMap[u]=D,n.pointShadowMatrix[u]=I.shadow.matrix,w++}n.point[u]=Y,u++}else if(I.isHemisphereLight){let Y=t.get(I);Y.skyColor.copy(I.color).multiplyScalar(O),Y.groundColor.copy(I.groundColor).multiplyScalar(O),n.hemi[E]=Y,E++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=d;let R=n.hash;(R.sunLength!==g||R.directionalLength!==f||R.pointLength!==u||R.spotLength!==M||R.rectAreaLength!==b||R.hemiLength!==E||R.numSunShadows!==x||R.numDirectionalShadows!==S||R.numPointShadows!==w||R.numSpotShadows!==m||R.numSpotMaps!==y)&&(n.sun.length=g,n.directional.length=f,n.spot.length=M,n.rectArea.length=b,n.point.length=u,n.hemi.length=E,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+y-C,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=C,R.sunLength=g,R.directionalLength=f,R.pointLength=u,R.spotLength=M,R.rectAreaLength=b,R.hemiLength=E,R.numSunShadows=x,R.numDirectionalShadows=S,R.numPointShadows=w,R.numSpotShadows=m,R.numSpotMaps=y,n.version=Kg++)}function l(c,h){let p=0,d=0,g=0,x=0,_=0,f=0,u=h.matrixWorldInverse;for(let M=0,b=c.length;M<b;M++){let E=c[M];if(E.isSunLight){let S=n.sun[p];S.direction.setFromMatrixPosition(E.matrixWorld),S.direction.transformDirection(u),p++}else if(E.isDirectionalLight){let S=n.directional[d];S.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(u),d++}else if(E.isSpotLight){let S=n.spot[x];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(u),S.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(u),x++}else if(E.isRectAreaLight){let S=n.rectArea[_];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(u),o.identity(),r.copy(E.matrixWorld),r.premultiply(u),o.extractRotation(r),S.halfWidth.set(E.width*.5,0,0),S.halfHeight.set(0,E.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),_++}else if(E.isPointLight){let S=n.point[g];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(u),g++}else if(E.isHemisphereLight){let S=n.hemi[f];S.direction.setFromMatrixPosition(E.matrixWorld),S.direction.transformDirection(u),f++}}}return{setup:a,setupView:l,state:n}}function Uh(i){let t=new t0(i),e=[],n=[],s=[];function r(p){h.camera=p,e.length=0,n.length=0,s.length=0}function o(p){p.isLightProbeGrid?s.push(p):e.push(p)}function a(p){n.push(p)}function l(){t.setup(e),s.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function c(p){t.setupView(e,p)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function e0(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Uh(i),t.set(s,[a])):r>=o.length?(a=new Uh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var n0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i0=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,s0=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],r0=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Oh=new pe,qs=new B,Cl=new B;function o0(i,t,e){let n=new bi,s=new Gt,r=new Gt,o=new de,a=new Yr,l=new $r,c={},h=e.maxTextureSize,p={[rn]:Ge,[Ge]:rn,[zn]:zn},d=new Ae({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:n0,fragmentShader:i0}),g=d.clone();g.defines.HORIZONTAL_PASS=1;let x=new Ce;x.setAttribute("position",new ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Re(x,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ns;let u=this.type;this.render=function(w,m,y){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||w.length===0)return;this.type===Lc&&(Bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ns);let C=i.getRenderTarget(),R=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),F=i.state;F.setBlending(qn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let I=u!==this.type;I&&m.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(O=>O.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,O=w.length;U<O;U++){let W=w[U],D=W.shadow;if(D===void 0){Bt("WebGLShadowMap:",W,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let Y=D.getFrameExtents();s.multiply(Y),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,D.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(D.camera._reversedDepth=X,D.map===null||I===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===rs){if(W.isPointLight){Bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new Le(s.x,s.y,{format:li,type:_n,minFilter:Ee,magFilter:Ee,generateMipmaps:!1}),D.map.texture.name=W.name+".shadowMap",D.map.depthTexture=new gn(s.x,s.y,De),D.map.depthTexture.name=W.name+".shadowMapDepth",D.map.depthTexture.format=Tn,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=oe,D.map.depthTexture.magFilter=oe}else W.isPointLight?(D.map=new Ys(s.x),D.map.depthTexture=new zs(s.x,tn)):(D.map=new Le(s.x,s.y),D.map.depthTexture=new gn(s.x,s.y,tn)),D.map.depthTexture.name=W.name+".shadowMap",D.map.depthTexture.format=Tn,this.type===Ns?(D.map.depthTexture.compareFunction=X?xl:_l,D.map.depthTexture.minFilter=Ee,D.map.depthTexture.magFilter=Ee):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=oe,D.map.depthTexture.magFilter=oe);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let et=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();W.isPointLight!==!0&&D.updateMatrices(W,y);let ct=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:y.layers;for(let ut=0;ut<et;ut++){let _t=D.getCamera(ut);if(W.isPointLight){let q=D.camera,ht=D.matrix,xt=W.distance||q.far;xt!==q.far&&(q.far=xt,q.updateProjectionMatrix()),qs.setFromMatrixPosition(W.matrixWorld),q.position.copy(qs),Cl.copy(q.position),Cl.add(s0[ut]),q.up.copy(r0[ut]),q.lookAt(Cl),q.updateMatrixWorld(),ht.makeTranslation(-qs.x,-qs.y,-qs.z),Oh.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),D._frustum.setFromProjectionMatrix(Oh,q.coordinateSystem,q.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)i.setRenderTarget(D.map,ut),i.clear();else{ut===0&&(i.setRenderTarget(D.map),i.clear());let q=D.getViewport(ut);o.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),F.viewport(o)}n=D.getFrustum(ut),E(m,y,_t,W,ct,this.type)}D.isPointLightShadow!==!0&&this.type===rs&&M(D,y),D.needsUpdate=!1}u=this.type,f.needsUpdate=!1,i.setRenderTarget(C,R,P)};function M(w,m){let y=t.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,g.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0),w.mapPass===null?w.mapPass=new Le(s.x,s.y,{format:li,type:_n}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(m,null,y,d,_,null),g.uniforms.shadow_pass.value=w.mapPass.texture,g.uniforms.resolution.value.set(w.map.width,w.map.height),g.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(m,null,y,g,_,null)}function b(w,m,y,C){let R=null,P=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)R=P;else if(R=y.isPointLight===!0?l:a,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let F=R.uuid,I=m.uuid,U=c[F];U===void 0&&(U={},c[F]=U);let O=U[I];O===void 0&&(O=R.clone(),U[I]=O,m.addEventListener("dispose",S)),R=O}if(R.visible=m.visible,R.wireframe=m.wireframe,C===rs?R.side=m.shadowSide!==null?m.shadowSide:m.side:R.side=m.shadowSide!==null?m.shadowSide:p[m.side],R.alphaMap=m.alphaMap,R.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,R.map=m.map,R.clipShadows=m.clipShadows,R.clippingPlanes=m.clippingPlanes,R.clipIntersection=m.clipIntersection,R.displacementMap=m.displacementMap,R.displacementScale=m.displacementScale,R.displacementBias=m.displacementBias,R.wireframeLinewidth=m.wireframeLinewidth,R.linewidth=m.linewidth,y.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=i.properties.get(R);F.light=y}return R}function E(w,m,y,C,R,P){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&P===rs)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);let U=t.update(w),O=w.material;if(Array.isArray(O)){let W=U.groups;for(let D=0,Y=W.length;D<Y;D++){let X=W[D],et=O[X.materialIndex];if(et&&et.visible){let ct=b(w,et,C,P);w.onBeforeShadow(i,w,m,y,U,ct,X),i.renderBufferDirect(y,null,U,ct,w,X),w.onAfterShadow(i,w,m,y,U,ct,X)}}}else if(O.visible){let W=b(w,O,C,P);w.onBeforeShadow(i,w,m,y,U,W,null),i.renderBufferDirect(y,null,U,W,w,null),w.onAfterShadow(i,w,m,y,U,W,null)}}let I=w.children;for(let U=0,O=I.length;U<O;U++)E(I[U],m,y,C,R,P)}function S(w){w.target.removeEventListener("dispose",S);for(let y in c){let C=c[y],R=w.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function a0(i,t){function e(){let z=!1,K=new de,at=null,pt=new de(0,0,0,0);return{setMask:function(Mt){at!==Mt&&!z&&(i.colorMask(Mt,Mt,Mt,Mt),at=Mt)},setLocked:function(Mt){z=Mt},setClear:function(Mt,wt,Ft,lt,Xt){Xt===!0&&(Mt*=lt,wt*=lt,Ft*=lt),K.set(Mt,wt,Ft,lt),pt.equals(K)===!1&&(i.clearColor(Mt,wt,Ft,lt),pt.copy(K))},reset:function(){z=!1,at=null,pt.set(-1,0,0,0)}}}function n(){let z=!1,K=!1,at=null,pt=null,Mt=null;return{setReversed:function(wt){if(K!==wt){let Ft=t.get("EXT_clip_control");wt?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT),K=wt;let lt=Mt;Mt=null,this.setClear(lt)}},getReversed:function(){return K},setTest:function(wt){wt?mt(i.DEPTH_TEST):Dt(i.DEPTH_TEST)},setMask:function(wt){at!==wt&&!z&&(i.depthMask(wt),at=wt)},setFunc:function(wt){if(K&&(wt=ph[wt]),pt!==wt){switch(wt){case Ir:i.depthFunc(i.NEVER);break;case Pr:i.depthFunc(i.ALWAYS);break;case kr:i.depthFunc(i.LESS);break;case $i:i.depthFunc(i.LEQUAL);break;case Lr:i.depthFunc(i.EQUAL);break;case Dr:i.depthFunc(i.GEQUAL);break;case Zi:i.depthFunc(i.GREATER);break;case Nr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pt=wt}},setLocked:function(wt){z=wt},setClear:function(wt){Mt!==wt&&(Mt=wt,K&&(wt=1-wt),i.clearDepth(wt))},reset:function(){z=!1,at=null,pt=null,Mt=null,K=!1}}}function s(){let z=!1,K=null,at=null,pt=null,Mt=null,wt=null,Ft=null,lt=null,Xt=null;return{setTest:function(kt){z||(kt?mt(i.STENCIL_TEST):Dt(i.STENCIL_TEST))},setMask:function(kt){K!==kt&&!z&&(i.stencilMask(kt),K=kt)},setFunc:function(kt,St,qt){(at!==kt||pt!==St||Mt!==qt)&&(i.stencilFunc(kt,St,qt),at=kt,pt=St,Mt=qt)},setOp:function(kt,St,qt){(wt!==kt||Ft!==St||lt!==qt)&&(i.stencilOp(kt,St,qt),wt=kt,Ft=St,lt=qt)},setLocked:function(kt){z=kt},setClear:function(kt){Xt!==kt&&(i.clearStencil(kt),Xt=kt)},reset:function(){z=!1,K=null,at=null,pt=null,Mt=null,wt=null,Ft=null,lt=null,Xt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},p={},d={},g=new WeakMap,x=[],_=null,f=!1,u=null,M=null,b=null,E=null,S=null,w=null,m=null,y=new Ht(0,0,0),C=0,R=!1,P=null,F=null,I=null,U=null,O=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,Y=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(X)[1]),D=Y>=1):X.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),D=Y>=2);let et=null,ct={},ut=i.getParameter(i.SCISSOR_BOX),_t=i.getParameter(i.VIEWPORT),q=new de().fromArray(ut),ht=new de().fromArray(_t);function xt(z,K,at,pt){let Mt=new Uint8Array(4),wt=i.createTexture();i.bindTexture(z,wt),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ft=0;Ft<at;Ft++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,pt,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(K+Ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return wt}let Tt={};Tt[i.TEXTURE_2D]=xt(i.TEXTURE_2D,i.TEXTURE_2D,1),Tt[i.TEXTURE_CUBE_MAP]=xt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Tt[i.TEXTURE_2D_ARRAY]=xt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Tt[i.TEXTURE_3D]=xt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),mt(i.DEPTH_TEST),o.setFunc($i),ae(!1),Ue(ja),mt(i.CULL_FACE),ce(qn);function mt(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function Dt(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function Qt(z,K){return z===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===K&&d[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),d[i.DRAW_FRAMEBUFFER]=K,d[i.READ_FRAMEBUFFER]=K,!0):d[z]===K?!1:(i.bindFramebuffer(z,K),d[z]=K,!0)}function Lt(z){return z===i.FRAMEBUFFER&&(z=i.DRAW_FRAMEBUFFER),d[z]||null}function $t(z,K){let at=x,pt=!1;if(z){at=g.get(K),at===void 0&&(at=[],g.set(K,at));let Mt=z.textures;if(at.length!==Mt.length||at[0]!==i.COLOR_ATTACHMENT0){for(let wt=0,Ft=Mt.length;wt<Ft;wt++)at[wt]=i.COLOR_ATTACHMENT0+wt;at.length=Mt.length,pt=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,pt=!0);pt&&i.drawBuffers(at)}function se(z){return _!==z?(i.useProgram(z),_=z,!0):!1}let Wt={[Ai]:i.FUNC_ADD,[Nc]:i.FUNC_SUBTRACT,[Fc]:i.FUNC_REVERSE_SUBTRACT};Wt[Uc]=i.MIN,Wt[Oc]=i.MAX;let ye={[Bc]:i.ZERO,[Vc]:i.ONE,[Gc]:i.SRC_COLOR,[Ja]:i.SRC_ALPHA,[Yc]:i.SRC_ALPHA_SATURATE,[qc]:i.DST_COLOR,[Wc]:i.DST_ALPHA,[Hc]:i.ONE_MINUS_SRC_COLOR,[Ka]:i.ONE_MINUS_SRC_ALPHA,[jc]:i.ONE_MINUS_DST_COLOR,[Xc]:i.ONE_MINUS_DST_ALPHA,[$c]:i.CONSTANT_COLOR,[Zc]:i.ONE_MINUS_CONSTANT_COLOR,[Jc]:i.CONSTANT_ALPHA,[Kc]:i.ONE_MINUS_CONSTANT_ALPHA};function ce(z,K,at,pt,Mt,wt,Ft,lt,Xt,kt){if(z===qn){f===!0&&(Dt(i.BLEND),f=!1);return}if(f===!1&&(mt(i.BLEND),f=!0),z!==Dc){if(z!==u||kt!==R){if((M!==Ai||S!==Ai)&&(i.blendEquation(i.FUNC_ADD),M=Ai,S=Ai),kt)switch(z){case oi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ya:i.blendFunc(i.ONE,i.ONE);break;case $a:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Za:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ut("WebGLState: Invalid blending: ",z);break}else switch(z){case oi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ya:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case $a:Ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Za:Ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ut("WebGLState: Invalid blending: ",z);break}b=null,E=null,w=null,m=null,y.set(0,0,0),C=0,u=z,R=kt}return}Mt=Mt||K,wt=wt||at,Ft=Ft||pt,(K!==M||Mt!==S)&&(i.blendEquationSeparate(Wt[K],Wt[Mt]),M=K,S=Mt),(at!==b||pt!==E||wt!==w||Ft!==m)&&(i.blendFuncSeparate(ye[at],ye[pt],ye[wt],ye[Ft]),b=at,E=pt,w=wt,m=Ft),(lt.equals(y)===!1||Xt!==C)&&(i.blendColor(lt.r,lt.g,lt.b,Xt),y.copy(lt),C=Xt),u=z,R=!1}function Se(z,K){z.side===zn?Dt(i.CULL_FACE):mt(i.CULL_FACE);let at=z.side===Ge;K&&(at=!at),ae(at),z.blending===oi&&z.transparent===!1?ce(qn):ce(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let pt=z.stencilWrite;a.setTest(pt),pt&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),me(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?mt(i.SAMPLE_ALPHA_TO_COVERAGE):Dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ae(z){P!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),P=z)}function Ue(z){z!==Pc?(mt(i.CULL_FACE),z!==F&&(z===ja?i.cullFace(i.BACK):z===kc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Dt(i.CULL_FACE),F=z}function ge(z){z!==I&&(D&&i.lineWidth(z),I=z)}function me(z,K,at){z?(mt(i.POLYGON_OFFSET_FILL),(U!==K||O!==at)&&(U=K,O=at,o.getReversed()&&(K=-K,at=-at),i.polygonOffset(K,at))):Dt(i.POLYGON_OFFSET_FILL)}function je(z){z?mt(i.SCISSOR_TEST):Dt(i.SCISSOR_TEST)}function Ye(z){z===void 0&&(z=i.TEXTURE0+W-1),et!==z&&(i.activeTexture(z),et=z)}function L(z,K,at){at===void 0&&(et===null?at=i.TEXTURE0+W-1:at=et);let pt=ct[at];pt===void 0&&(pt={type:void 0,texture:void 0},ct[at]=pt),(pt.type!==z||pt.texture!==K)&&(et!==at&&(i.activeTexture(at),et=at),i.bindTexture(z,K||Tt[z]),pt.type=z,pt.texture=K)}function tt(){let z=ct[et];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function ot(){try{i.compressedTexImage2D(...arguments)}catch(z){Ut("WebGLState:",z)}}function it(){try{i.compressedTexImage3D(...arguments)}catch(z){Ut("WebGLState:",z)}}function $(){try{i.texSubImage2D(...arguments)}catch(z){Ut("WebGLState:",z)}}function Ct(){try{i.texSubImage3D(...arguments)}catch(z){Ut("WebGLState:",z)}}function gt(){try{i.compressedTexSubImage2D(...arguments)}catch(z){Ut("WebGLState:",z)}}function Rt(){try{i.compressedTexSubImage3D(...arguments)}catch(z){Ut("WebGLState:",z)}}function T(){try{i.texStorage2D(...arguments)}catch(z){Ut("WebGLState:",z)}}function v(){try{i.texStorage3D(...arguments)}catch(z){Ut("WebGLState:",z)}}function N(){try{i.texImage2D(...arguments)}catch(z){Ut("WebGLState:",z)}}function nt(){try{i.texImage3D(...arguments)}catch(z){Ut("WebGLState:",z)}}function Q(z){return p[z]!==void 0?p[z]:i.getParameter(z)}function rt(z,K){p[z]!==K&&(i.pixelStorei(z,K),p[z]=K)}function ft(z){q.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),q.copy(z))}function Z(z){ht.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),ht.copy(z))}function J(z,K){let at=c.get(K);at===void 0&&(at=new WeakMap,c.set(K,at));let pt=at.get(z);pt===void 0&&(pt=i.getUniformBlockIndex(K,z.name),i.uniformBlockBinding(K,pt,pt),at.set(z,pt))}function dt(z,K,at){let Mt=c.get(K).get(z);l[Mt]!==at&&(i.bindBufferBase(i.UNIFORM_BUFFER,Mt,at),l[Mt]=at)}function Et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},et=null,ct={},d={},l={},g=new WeakMap,x=[],_=null,f=!1,u=null,M=null,b=null,E=null,S=null,w=null,m=null,y=new Ht(0,0,0),C=0,R=!1,P=null,F=null,I=null,U=null,O=null,q.set(0,0,i.canvas.width,i.canvas.height),ht.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:mt,disable:Dt,bindFramebuffer:Qt,getBoundFramebuffer:Lt,drawBuffers:$t,useProgram:se,setBlending:ce,setMaterial:Se,setFlipSided:ae,setCullFace:Ue,setLineWidth:ge,setPolygonOffset:me,setScissorTest:je,activeTexture:Ye,bindTexture:L,unbindTexture:tt,compressedTexImage2D:ot,compressedTexImage3D:it,texImage2D:N,texImage3D:nt,pixelStorei:rt,getParameter:Q,updateUBOMapping:J,uniformBlockBinding:dt,texStorage2D:T,texStorage3D:v,texSubImage2D:$,texSubImage3D:Ct,compressedTexSubImage2D:gt,compressedTexSubImage3D:Rt,scissor:ft,viewport:Z,reset:Et}}function l0(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Gt,h=new WeakMap,p=new Set,d,g=new WeakMap,x=new Set,_=new FinalizationRegistry(T=>x.delete(T)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(T,v){return f?new OffscreenCanvas(T,v):Ji("canvas")}function M(T,v,N){let nt=1,Q=Rt(T);if((Q.width>N||Q.height>N)&&(nt=N/Math.max(Q.width,Q.height)),nt<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let rt=Math.floor(nt*Q.width),ft=Math.floor(nt*Q.height);d===void 0&&(d=u(rt,ft));let Z=v?u(rt,ft):d;return Z.width=rt,Z.height=ft,Z.getContext("2d").drawImage(T,0,0,rt,ft),Bt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+rt+"x"+ft+")."),Z}else return"data"in T&&Bt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),T;return T}function b(T){return T.type===De&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function E(T){i.generateMipmap(T)}function S(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(T,v,N,nt,Q,rt=!1){if(T!==null){if(i[T]!==void 0)return i[T];Bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ft;nt&&(ft=t.get("EXT_texture_norm16"),ft||Bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=v;if(v===i.RED&&(N===i.FLOAT&&(Z=i.R32F),N===i.HALF_FLOAT&&(Z=i.R16F),N===i.UNSIGNED_BYTE&&(Z=i.R8),N===i.UNSIGNED_SHORT&&ft&&(Z=ft.R16_EXT),N===i.SHORT&&ft&&(Z=ft.R16_SNORM_EXT)),v===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(Z=i.R8UI),N===i.UNSIGNED_SHORT&&(Z=i.R16UI),N===i.UNSIGNED_INT&&(Z=i.R32UI),N===i.BYTE&&(Z=i.R8I),N===i.SHORT&&(Z=i.R16I),N===i.INT&&(Z=i.R32I)),v===i.RG&&(N===i.FLOAT&&(Z=i.RG32F),N===i.HALF_FLOAT&&(Z=i.RG16F),N===i.UNSIGNED_BYTE&&(Z=i.RG8),N===i.UNSIGNED_SHORT&&ft&&(Z=ft.RG16_EXT),N===i.SHORT&&ft&&(Z=ft.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(Z=i.RG8UI),N===i.UNSIGNED_SHORT&&(Z=i.RG16UI),N===i.UNSIGNED_INT&&(Z=i.RG32UI),N===i.BYTE&&(Z=i.RG8I),N===i.SHORT&&(Z=i.RG16I),N===i.INT&&(Z=i.RG32I)),v===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),N===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),N===i.UNSIGNED_INT&&(Z=i.RGB32UI),N===i.BYTE&&(Z=i.RGB8I),N===i.SHORT&&(Z=i.RGB16I),N===i.INT&&(Z=i.RGB32I)),v===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),N===i.UNSIGNED_INT&&(Z=i.RGBA32UI),N===i.BYTE&&(Z=i.RGBA8I),N===i.SHORT&&(Z=i.RGBA16I),N===i.INT&&(Z=i.RGBA32I)),v===i.RGB&&(N===i.UNSIGNED_SHORT&&ft&&(Z=ft.RGB16_EXT),N===i.SHORT&&ft&&(Z=ft.RGB16_SNORM_EXT),N===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),v===i.RGBA){let J=rt?ws:Jt.getTransfer(Q);N===i.FLOAT&&(Z=i.RGBA32F),N===i.HALF_FLOAT&&(Z=i.RGBA16F),N===i.UNSIGNED_BYTE&&(Z=J===ne?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT&&ft&&(Z=ft.RGBA16_EXT),N===i.SHORT&&ft&&(Z=ft.RGBA16_SNORM_EXT),N===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function m(T,v){let N;return T?v===null||v===tn||v===Ei?N=i.DEPTH24_STENCIL8:v===De?N=i.DEPTH32F_STENCIL8:v===os&&(N=i.DEPTH24_STENCIL8,Bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===tn||v===Ei?N=i.DEPTH_COMPONENT24:v===De?N=i.DEPTH_COMPONENT32F:v===os&&(N=i.DEPTH_COMPONENT16),N}function y(T,v){return b(T)===!0||T.isFramebufferTexture&&T.minFilter!==oe&&T.minFilter!==Ee?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function C(T){let v=new WeakRef(T);n.get(T).__ref=v,x.add(v),_.register(T,v,v)}function R(T){let v=n.get(T).__ref;v!==void 0&&(x.delete(v),_.unregister(v))}function P(T){I(T.target)}function F(T){U(T.target)}function I(T){T.removeEventListener("dispose",P),R(T),W(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&p.delete(T)}function U(T){T.removeEventListener("dispose",F),R(T),Y(T)}function O(){for(let T of x){let v=T.deref();v!==void 0&&(v.isRenderTarget===!0?U(v):I(v))}x.clear(),p.clear()}function W(T){let v=n.get(T);if(v.__webglInit===void 0)return;let N=T.source,nt=g.get(N);if(nt){let Q=nt[v.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&D(T),Object.keys(nt).length===0&&g.delete(N)}n.remove(T)}function D(T){let v=n.get(T);i.deleteTexture(v.__webglTexture);let N=T.source,nt=g.get(N);delete nt[v.__cacheKey],o.memory.textures--}function Y(T){let v=n.get(T);v.__depthDisposeCallback&&v.__depthDisposeCallback();let N=T.depthTexture;if(N&&N.renderTarget===T&&I(N),T.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(v.__webglFramebuffer[Q]))for(let rt=0;rt<v.__webglFramebuffer[Q].length;rt++)i.deleteFramebuffer(v.__webglFramebuffer[Q][rt]);else i.deleteFramebuffer(v.__webglFramebuffer[Q]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[Q])}else{if(Array.isArray(v.__webglFramebuffer))for(let Q=0;Q<v.__webglFramebuffer.length;Q++)i.deleteFramebuffer(v.__webglFramebuffer[Q]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Q=0;Q<v.__webglColorRenderbuffer.length;Q++)v.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[Q]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let nt=T.textures;for(let Q=0,rt=nt.length;Q<rt;Q++){let ft=n.get(nt[Q]);ft.__webglTexture&&(i.deleteTexture(ft.__webglTexture),o.memory.textures--),n.remove(nt[Q])}n.remove(T)}let X=0;function et(){X=0}function ct(){return X}function ut(T){X=T}function _t(){let T=X;return T>=s.maxTextures&&Bt("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,T}function q(T){let v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.mipmapsAutoUpdate),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function ht(T,v){let N=n.get(T);if(T.isVideoTexture&&Ct(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&N.__version!==T.version){let nt=T.image;if(nt===null)Bt("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Bt("WebGLRenderer: Texture marked for update but image is incomplete");else{ce(N,T,v);return}}else T.isExternalTexture&&(N.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+v)}function xt(T,v){let N=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&N.__version!==T.version){ce(N,T,v);return}else T.isExternalTexture&&(N.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+v)}function Tt(T,v){let N=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&N.__version!==T.version){ce(N,T,v);return}e.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+v)}function mt(T,v){let N=n.get(T);if(T.version>0&&N.__version!==T.version){Se(N,T,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+v)}let Dt={[Fr]:i.REPEAT,[bn]:i.CLAMP_TO_EDGE,[Ur]:i.MIRRORED_REPEAT},Qt={[oe]:i.NEAREST,[lo]:i.NEAREST_MIPMAP_NEAREST,[ll]:i.NEAREST_MIPMAP_LINEAR,[Ee]:i.LINEAR,[eh]:i.LINEAR_MIPMAP_NEAREST,[Ti]:i.LINEAR_MIPMAP_LINEAR},Lt={[rh]:i.NEVER,[yl]:i.ALWAYS,[oh]:i.LESS,[_l]:i.LEQUAL,[ah]:i.EQUAL,[xl]:i.GEQUAL,[lh]:i.GREATER,[ch]:i.NOTEQUAL};function $t(T,v){let N=v.magFilter,nt=v.minFilter;if(v.type===De&&v.format!==Tn&&v.format!==Pn&&t.has("OES_texture_float_linear")===!1&&((N!==oe||nt!==oe&&nt!==lo)&&An("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),N=oe,nt=nt!==oe&&nt!==Ee&&v.mipmaps.length>0?lo:oe),i.texParameteri(T,i.TEXTURE_WRAP_S,Dt[v.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Dt[v.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Dt[v.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Qt[N]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Qt[nt]),v.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Lt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===oe||v.minFilter!==ll&&v.minFilter!==Ti||v.type===De&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function se(T,v){let N=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",P),C(v));let nt=v.source,Q=g.get(nt);Q===void 0&&(Q={},g.set(nt,Q));let rt=q(v);if(rt!==T.__cacheKey){Q[rt]===void 0&&(Q[rt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,N=!0),Q[rt].usedTimes++;let ft=Q[T.__cacheKey];ft!==void 0&&(Q[T.__cacheKey].usedTimes--,ft.usedTimes===0&&D(v)),T.__cacheKey=rt,T.__webglTexture=Q[rt].texture}return N}function Wt(T,v,N){return Math.floor(Math.floor(T/N)/v)}function ye(T,v,N,nt){let rt=T.updateRanges;if(rt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,N,nt,v.data);else{rt.sort((Et,z)=>Et.start-z.start);let ft=0;for(let Et=1;Et<rt.length;Et++){let z=rt[ft],K=rt[Et],at=z.start+z.count,pt=Wt(K.start,v.width,4),Mt=Wt(z.start,v.width,4);K.start<=at+1&&pt===Mt&&Wt(K.start+K.count-1,v.width,4)===pt?z.count=Math.max(z.count,K.start+K.count-z.start):(++ft,rt[ft]=K)}rt.length=ft+1;let Z=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),dt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Et=0,z=rt.length;Et<z;Et++){let K=rt[Et],at=Math.floor(K.start/4),pt=Math.ceil(K.count/4),Mt=at%v.width,wt=Math.floor(at/v.width),Ft=pt,lt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,wt),e.texSubImage2D(i.TEXTURE_2D,0,Mt,wt,Ft,lt,N,nt,v.data)}T.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,dt)}}function ce(T,v,N){let nt=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(nt=i.TEXTURE_3D);let Q=se(T,v),rt=v.source;e.bindTexture(nt,T.__webglTexture,i.TEXTURE0+N);let ft=n.get(rt);if(rt.version!==ft.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+N),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let lt=Jt.getPrimaries(Jt.workingColorSpace),Xt=v.colorSpace===xn?null:Jt.getPrimaries(v.colorSpace),kt=v.colorSpace===xn||lt===Xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let J=M(v.image,!1,s.maxTextureSize);J=gt(v,J);let dt=r.convert(v.format,v.colorSpace),Et=r.convert(v.type),z=w(v.internalFormat,dt,Et,v.normalized,v.colorSpace,v.isVideoTexture);$t(nt,v);let K,at=v.mipmaps,pt=v.isVideoTexture!==!0,Mt=ft.__version===void 0||Q===!0,wt=rt.dataReady,Ft=y(v,J);if(v.isDepthTexture)z=m(v.format===Pn,v.type),Mt&&(pt?e.texStorage2D(i.TEXTURE_2D,1,z,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,z,J.width,J.height,0,dt,Et,null));else if(v.isDataTexture)if(at.length>0){pt&&Mt&&e.texStorage2D(i.TEXTURE_2D,Ft,z,at[0].width,at[0].height);for(let lt=0,Xt=at.length;lt<Xt;lt++)K=at[lt],pt?wt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,K.width,K.height,dt,Et,K.data):e.texImage2D(i.TEXTURE_2D,lt,z,K.width,K.height,0,dt,Et,K.data);v.generateMipmaps=!1}else pt?(Mt&&e.texStorage2D(i.TEXTURE_2D,Ft,z,J.width,J.height),wt&&ye(v,J,dt,Et)):e.texImage2D(i.TEXTURE_2D,0,z,J.width,J.height,0,dt,Et,J.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){pt&&Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,z,at[0].width,at[0].height,J.depth);for(let lt=0,Xt=at.length;lt<Xt;lt++)if(K=at[lt],v.format!==He)if(dt!==null)if(pt){if(wt)if(v.layerUpdates.size>0){let kt=Tl(K.width,K.height,v.format,v.type);for(let St of v.layerUpdates){let qt=K.data.subarray(St*kt/K.data.BYTES_PER_ELEMENT,(St+1)*kt/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,St,K.width,K.height,1,dt,qt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,K.width,K.height,J.depth,dt,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,lt,z,K.width,K.height,J.depth,0,K.data,0,0);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pt?wt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,K.width,K.height,J.depth,dt,Et,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,lt,z,K.width,K.height,J.depth,0,dt,Et,K.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{pt&&Mt&&e.texStorage2D(i.TEXTURE_2D,Ft,z,at[0].width,at[0].height);for(let lt=0,Xt=at.length;lt<Xt;lt++)K=at[lt],v.format!==He?dt!==null?pt?wt&&e.compressedTexSubImage2D(i.TEXTURE_2D,lt,0,0,K.width,K.height,dt,K.data):e.compressedTexImage2D(i.TEXTURE_2D,lt,z,K.width,K.height,0,K.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?wt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,K.width,K.height,dt,Et,K.data):e.texImage2D(i.TEXTURE_2D,lt,z,K.width,K.height,0,dt,Et,K.data)}else if(v.isDataArrayTexture)if(pt){if(Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,z,J.width,J.height,J.depth),wt)if(v.layerUpdates.size>0){let lt=Tl(J.width,J.height,v.format,v.type);for(let Xt of v.layerUpdates){let kt=J.data.subarray(Xt*lt/J.data.BYTES_PER_ELEMENT,(Xt+1)*lt/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xt,J.width,J.height,1,dt,Et,kt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,dt,Et,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,z,J.width,J.height,J.depth,0,dt,Et,J.data);else if(v.isData3DTexture)pt?(Mt&&e.texStorage3D(i.TEXTURE_3D,Ft,z,J.width,J.height,J.depth),wt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,dt,Et,J.data)):e.texImage3D(i.TEXTURE_3D,0,z,J.width,J.height,J.depth,0,dt,Et,J.data);else if(v.isFramebufferTexture){if(Mt)if(pt)e.texStorage2D(i.TEXTURE_2D,Ft,z,J.width,J.height);else{let lt=J.width,Xt=J.height;for(let kt=0;kt<Ft;kt++)e.texImage2D(i.TEXTURE_2D,kt,z,lt,Xt,0,dt,Et,null),lt>>=1,Xt>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let lt=i.canvas;if(lt.getAttribute("content")!=="drawable"&&lt.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==lt){lt.appendChild(J),p.add(v),lt.onpaint=qt=>{let _e=qt.changedElements;for(let ln of p)_e.includes(ln.image)&&(ln.needsUpdate=!0)},lt.requestPaint();return}let Xt;try{Xt=lt.getElementImageDefaultSize(J)}catch(qt){if(qt.name!=="InvalidStateError")throw qt;lt.requestPaint();return}let kt=Math.ceil(Xt.width),St=Math.ceil(Xt.height);if(kt===0||St===0)return;(Mt||T.__width!==kt||T.__height!==St)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,kt,St,0,i.RGBA,i.UNSIGNED_BYTE,null),T.__width=kt,T.__height=St),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:kt,height:St}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(at.length>0){if(pt&&Mt){let lt=Rt(at[0]);e.texStorage2D(i.TEXTURE_2D,Ft,z,lt.width,lt.height)}for(let lt=0,Xt=at.length;lt<Xt;lt++)K=at[lt],pt?wt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,dt,Et,K):e.texImage2D(i.TEXTURE_2D,lt,z,dt,Et,K);v.generateMipmaps=!1}else if(pt){if(Mt){let lt=Rt(J);e.texStorage2D(i.TEXTURE_2D,Ft,z,lt.width,lt.height)}wt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,Et,J)}else e.texImage2D(i.TEXTURE_2D,0,z,dt,Et,J);b(v)&&v.mipmapsAutoUpdate===!0&&E(nt),ft.__version=rt.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function Se(T,v,N){if(v.image.length!==6)return;let nt=se(T,v),Q=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+N);let rt=n.get(Q);if(Q.version!==rt.__version||nt===!0){e.activeTexture(i.TEXTURE0+N);let ft=Jt.getPrimaries(Jt.workingColorSpace),Z=v.colorSpace===xn?null:Jt.getPrimaries(v.colorSpace),J=v.colorSpace===xn||ft===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let dt=v.isCompressedTexture||v.image[0].isCompressedTexture,Et=v.image[0]&&v.image[0].isDataTexture,z=[];for(let St=0;St<6;St++)!dt&&!Et?z[St]=M(v.image[St],!0,s.maxCubemapSize):z[St]=Et?v.image[St].image:v.image[St],z[St]=gt(v,z[St]);let K=z[0],at=r.convert(v.format,v.colorSpace),pt=r.convert(v.type),Mt=w(v.internalFormat,at,pt,v.normalized,v.colorSpace),wt=v.isVideoTexture!==!0,Ft=rt.__version===void 0||nt===!0,lt=Q.dataReady,Xt=y(v,K);$t(i.TEXTURE_CUBE_MAP,v);let kt;if(v.isDepthTexture){if(Mt=m(v.format===Pn,v.type),Ft)if(wt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Mt,K.width,K.height);else for(let St=0;St<6;St++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,Mt,K.width,K.height,0,at,pt,null)}else if(dt){wt&&Ft&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,Mt,K.width,K.height);for(let St=0;St<6;St++){kt=z[St].mipmaps;for(let qt=0;qt<kt.length;qt++){let _e=kt[qt];v.format!==He?at!==null?wt?lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,qt,0,0,_e.width,_e.height,at,_e.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,qt,Mt,_e.width,_e.height,0,_e.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):wt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,qt,0,0,_e.width,_e.height,at,pt,_e.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,qt,Mt,_e.width,_e.height,0,at,pt,_e.data)}}}else{if(kt=v.mipmaps,wt&&Ft){kt.length>0&&Xt++;let St=Rt(z[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,Mt,St.width,St.height)}for(let St=0;St<6;St++)if(Et){wt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,z[St].width,z[St].height,at,pt,z[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,Mt,z[St].width,z[St].height,0,at,pt,z[St].data);for(let qt=0;qt<kt.length;qt++){let ln=kt[qt].image[St].image;wt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,qt+1,0,0,ln.width,ln.height,at,pt,ln.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,qt+1,Mt,ln.width,ln.height,0,at,pt,ln.data)}}else{wt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,at,pt,z[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,Mt,at,pt,z[St]);for(let qt=0;qt<kt.length;qt++){let _e=kt[qt];wt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,qt+1,0,0,at,pt,_e.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,qt+1,Mt,at,pt,_e.image[St])}}}b(v)&&v.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),rt.__version=Q.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function ae(T,v,N,nt,Q,rt){let ft=r.convert(N.format,N.colorSpace),Z=r.convert(N.type),J=w(N.internalFormat,ft,Z,N.normalized,N.colorSpace),dt=n.get(v),Et=n.get(N);if(Et.__renderTarget=v,!dt.__hasExternalTextures){let z=Math.max(1,v.width>>rt),K=Math.max(1,v.height>>rt);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,rt,J,z,K,v.depth,0,ft,Z,null):e.texImage2D(Q,rt,J,z,K,0,ft,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),$(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,Q,Et.__webglTexture,0,it(v)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,Q,Et.__webglTexture,rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ue(T,v,N){if(i.bindRenderbuffer(i.RENDERBUFFER,T),v.depthBuffer){let nt=v.depthTexture,Q=nt&&nt.isDepthTexture?nt.type:null,rt=m(v.stencilBuffer,Q),ft=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;$(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it(v),rt,v.width,v.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,it(v),rt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,rt,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,T)}else{let nt=v.textures;for(let Q=0;Q<nt.length;Q++){let rt=nt[Q],ft=r.convert(rt.format,rt.colorSpace),Z=r.convert(rt.type),J=w(rt.internalFormat,ft,Z,rt.normalized,rt.colorSpace);$(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it(v),J,v.width,v.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,it(v),J,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,J,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ge(T,v,N){let nt=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(v.depthTexture);Q.__renderTarget=v;let rt=nt?v.depthTexture.image[0]:v.depthTexture.image;(!Q.__webglTexture||rt.width!==v.width||rt.height!==v.height)&&(rt.width=v.width,rt.height=v.height,v.depthTexture.needsUpdate=!0),nt?mt(v.depthTexture,0):ht(v.depthTexture,0);let ft=Q.__webglTexture,Z=it(v),J=nt?i.TEXTURE_CUBE_MAP_POSITIVE_X+N:i.TEXTURE_2D,dt=v.depthTexture.format===Pn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Tn)$(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,J,ft,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,dt,J,ft,0);else if(v.depthTexture.format===Pn)$(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,J,ft,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,dt,J,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function me(T){let v=n.get(T),N=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){let nt=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),nt){let Q=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,nt.removeEventListener("dispose",Q)};nt.addEventListener("dispose",Q),v.__depthDisposeCallback=Q}v.__boundDepthTexture=nt}if(T.depthTexture&&!v.__autoAllocateDepthBuffer)if(N)for(let nt=0;nt<6;nt++)ge(v.__webglFramebuffer[nt],T,nt);else T.texture.mipmaps.length>0?ge(v.__webglFramebuffer[0],T,0):ge(v.__webglFramebuffer,T,0);else if(N){v.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[nt]),v.__webglDepthbuffer[nt]===void 0)v.__webglDepthbuffer[nt]=i.createRenderbuffer(),Ue(v.__webglDepthbuffer[nt],T,!1);else{let Q=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=v.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,rt)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Ue(v.__webglDepthbuffer,T,!1);else{let Q=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function je(T,v,N){let nt=n.get(T);v!==void 0&&ae(nt.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&me(T)}function Ye(T){let v=T.texture,N=n.get(T),nt=n.get(v);T.addEventListener("dispose",F),C(T);let Q=T.textures,rt=T.isWebGLCubeRenderTarget===!0,ft=Q.length>1;if(ft||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=v.version,o.memory.textures++),rt){N.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0){N.__webglFramebuffer[Z]=[];for(let J=0;J<v.mipmaps.length;J++)N.__webglFramebuffer[Z][J]=i.createFramebuffer()}else N.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(v.mipmaps.length>0){N.__webglFramebuffer=[];for(let Z=0;Z<v.mipmaps.length;Z++)N.__webglFramebuffer[Z]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(ft)for(let Z=0,J=Q.length;Z<J;Z++){let dt=n.get(Q[Z]);dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&$(T)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let Z=0;Z<Q.length;Z++){let J=Q[Z];N.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[Z]);let dt=r.convert(J.format,J.colorSpace),Et=r.convert(J.type),z=w(J.internalFormat,dt,Et,J.normalized,J.colorSpace,T.isXRRenderTarget===!0),K=it(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,z,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,N.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),Ue(N.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(rt){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),$t(i.TEXTURE_CUBE_MAP,v);for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)ae(N.__webglFramebuffer[Z][J],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else ae(N.__webglFramebuffer[Z],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);b(v)?E(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let Z=0,J=Q.length;Z<J;Z++){let dt=Q[Z],Et=n.get(dt),z=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(z=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(z,Et.__webglTexture),$t(z,dt),ae(N.__webglFramebuffer,T,dt,i.COLOR_ATTACHMENT0+Z,z,0),b(dt)&&E(z)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Z=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,nt.__webglTexture),$t(Z,v),v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)ae(N.__webglFramebuffer[J],T,v,i.COLOR_ATTACHMENT0,Z,J);else ae(N.__webglFramebuffer,T,v,i.COLOR_ATTACHMENT0,Z,0);b(v)?E(Z):v.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&me(T)}function L(T){let v=T.textures;for(let N=0,nt=v.length;N<nt;N++){let Q=v[N];if(b(Q)&&Q.mipmapsAutoUpdate===!0){let rt=S(T),ft=n.get(Q).__webglTexture;e.bindTexture(rt,ft),E(rt),e.unbindTexture()}}}let tt=[];function ot(T){if(T.samples>0){if($(T)===!1){let v=T.textures,N=T.width,nt=T.height,Q=i.COLOR_BUFFER_BIT,rt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=n.get(T),Z=v.length>1;if(Z)for(let dt=0;dt<v.length;dt++)e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let dt=0;dt<v.length;dt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ft.__webglColorRenderbuffer[dt]);let Et=n.get(v[dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Et,0)}i.blitFramebuffer(0,0,N,nt,0,0,N,nt,Q,i.NEAREST),l===!0&&(tt.length=0,tt.push(i.COLOR_ATTACHMENT0+dt),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&tt.push(rt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,tt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let dt=0;dt<v.length;dt++){e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,ft.__webglColorRenderbuffer[dt]);let Et=n.get(v[dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,Et,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let v=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function it(T){return Math.min(s.maxSamples,T.samples)}function $(T){let v=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ct(T){let v=o.render.frame;h.get(T)!==v&&(h.set(T,v),T.update())}function gt(T,v){let N=T.colorSpace,nt=T.format,Q=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||N!==Mi&&N!==xn&&(Jt.getTransfer(N)===ne?(nt!==He||Q!==Qe)&&Bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ut("WebGLTextures: Unsupported texture color space:",N)),v}function Rt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=_t,this.resetTextureUnits=et,this.getTextureUnits=ct,this.setTextureUnits=ut,this.setTexture2D=ht,this.setTexture2DArray=xt,this.setTexture3D=Tt,this.setTextureCube=mt,this.rebindTextures=je,this.setupRenderTarget=Ye,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=$,this.dispose=O}function c0(i,t){function e(n,s=xn){let r,o=Jt.getTransfer(s);if(n===Qe)return i.UNSIGNED_BYTE;if(n===ho)return i.UNSIGNED_SHORT_4_4_4_4;if(n===uo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ul)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===dl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===cl)return i.BYTE;if(n===hl)return i.SHORT;if(n===os)return i.UNSIGNED_SHORT;if(n===co)return i.INT;if(n===tn)return i.UNSIGNED_INT;if(n===De)return i.FLOAT;if(n===_n)return i.HALF_FLOAT;if(n===fl)return i.ALPHA;if(n===pl)return i.RGB;if(n===He)return i.RGBA;if(n===Tn)return i.DEPTH_COMPONENT;if(n===Pn)return i.DEPTH_STENCIL;if(n===ml)return i.RED;if(n===fo)return i.RED_INTEGER;if(n===li)return i.RG;if(n===po)return i.RG_INTEGER;if(n===mo)return i.RGBA_INTEGER;if(n===Os||n===Bs||n===Vs||n===Gs)if(o===ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Os)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Bs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Vs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Gs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Os)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Bs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Vs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Gs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===go||n===_o||n===xo||n===yo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===go)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_o)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vo||n===Mo||n===wo||n===So||n===bo||n===Hs||n===Ao)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vo||n===Mo)return o===ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wo)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===So)return r.COMPRESSED_R11_EAC;if(n===bo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Hs)return r.COMPRESSED_RG11_EAC;if(n===Ao)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===To||n===Eo||n===Co||n===Ro||n===zo||n===Io||n===Po||n===ko||n===Lo||n===Do||n===No||n===Fo||n===Uo||n===Oo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===To)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Eo)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Co)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ro)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zo)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Io)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Po)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ko)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Lo)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Do)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===No)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fo)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Uo)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Oo)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bo||n===Vo||n===Go)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Bo)return o===ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Go)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ho||n===Wo||n===Ws||n===Xo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ho)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ws)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ei?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var h0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,u0=`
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

}`,Nl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Is(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ae({vertexShader:h0,fragmentShader:u0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Re(new Ps(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fl=class extends En{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,p=null,d=null,g=null,x=null,_=typeof XRWebGLBinding<"u",f=new Nl,u={},M=e.getContextAttributes(),b=null,E=null,S=[],w=[],m=new Gt,y=null,C=null,R=new Be;R.viewport=new de;let P=new Be;P.viewport=new de;let F=[R,P],I=new ao,U=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ht=S[q];return ht===void 0&&(ht=new ts,S[q]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(q){let ht=S[q];return ht===void 0&&(ht=new ts,S[q]=ht),ht.getGripSpace()},this.getHand=function(q){let ht=S[q];return ht===void 0&&(ht=new ts,S[q]=ht),ht.getHandSpace()};function W(q){let ht=w.indexOf(q.inputSource);if(ht===-1)return;let xt=S[ht];xt!==void 0&&(xt.update(q.inputSource,q.frame,c||o),xt.dispatchEvent({type:q.type,data:q.inputSource}))}function D(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",Y);for(let q=0;q<S.length;q++){let ht=w[q];ht!==null&&(w[q]=null,S[q].disconnect(ht))}U=null,O=null,f.reset();for(let q in u)delete u[q];if(t.setRenderTarget(b),g=null,d=null,p=null,s=null,E=null,_t.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(m.width,m.height,!1),C!==null){let q=C.camera;q.fov=C.fov,q.zoom=C.zoom,q.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&Bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:g},this.getBinding=function(){return p===null&&_&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",D),s.addEventListener("inputsourceschange",Y),M.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(m),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,Tt=null,mt=null;M.depth&&(mt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=M.stencil?Pn:Tn,Tt=M.stencil?Ei:tn);let Dt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};p=this.getBinding(),d=p.createProjectionLayer(Dt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),E=new Le(d.textureWidth,d.textureHeight,{format:He,type:Qe,depthTexture:new gn(d.textureWidth,d.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let xt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,xt),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),E=new Le(g.framebufferWidth,g.framebufferHeight,{format:He,type:Qe,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),_t.setContext(s),_t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function Y(q){for(let ht=0;ht<q.removed.length;ht++){let xt=q.removed[ht],Tt=w.indexOf(xt);Tt>=0&&(w[Tt]=null,S[Tt].disconnect(xt))}for(let ht=0;ht<q.added.length;ht++){let xt=q.added[ht],Tt=w.indexOf(xt);if(Tt===-1){for(let Dt=0;Dt<S.length;Dt++)if(Dt>=w.length){w.push(xt),Tt=Dt;break}else if(w[Dt]===null){w[Dt]=xt,Tt=Dt;break}if(Tt===-1)break}let mt=S[Tt];mt&&mt.connect(xt)}}function X(q,ht){ht===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ht.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let ht=q.near,xt=q.far;f.texture!==null&&(f.depthNear>0&&(ht=f.depthNear),f.depthFar>0&&(xt=f.depthFar)),I.near=P.near=R.near=ht,I.far=P.far=R.far=xt,(U!==I.near||O!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),U=I.near,O=I.far),I.layers.mask=q.layers.mask|6,R.layers.mask=I.layers.mask&-5,P.layers.mask=I.layers.mask&-3;let Tt=q.parent,mt=I.cameras;X(I,Tt);for(let Dt=0;Dt<mt.length;Dt++)X(mt[Dt],Tt);I.projectionMatrix.copy(R.projectionMatrix),I.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&q.isPerspectiveCamera&&(C={camera:q,fov:q.fov,zoom:q.zoom}),et(q,I,Tt)};function et(q,ht,xt){xt===null?q.matrix.copy(ht.matrixWorld):(q.matrix.copy(xt.matrixWorld),q.matrix.invert(),q.matrix.multiply(ht.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ht.projectionMatrix),q.projectionMatrixInverse.copy(ht.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Br*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&g===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=q)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(I)},this.getCameraTexture=function(q){return u[q]};let ct=null;function ut(q,ht){if(h=ht.getViewerPose(c||o),x=ht,h!==null){let xt=h.views;g!==null&&(t.setRenderTargetFramebuffer(E,g.framebuffer),t.setRenderTarget(E));let Tt=!1;xt.length!==I.cameras.length&&(I.cameras.length=0,Tt=!0);for(let Lt=0;Lt<xt.length;Lt++){let $t=xt[Lt],se=null;if(g!==null)se=g.getViewport($t);else{let ye=p.getViewSubImage(d,$t);se=ye.viewport,Lt===0&&(t.setRenderTargetTextures(E,ye.colorTexture,ye.depthStencilTexture),t.setRenderTarget(E))}let Wt=F[Lt];Wt===void 0&&(Wt=new Be,Wt.layers.enable(Lt),Wt.viewport=new de,F[Lt]=Wt),Wt.matrix.fromArray($t.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray($t.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(se.x,se.y,se.width,se.height),Lt===0&&(I.matrix.copy(Wt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Tt===!0&&I.cameras.push(Wt)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){p=n.getBinding();let Lt=p.getDepthInformation(xt[0]);Lt&&Lt.isValid&&Lt.texture&&f.init(Lt,s.renderState)}if(mt&&mt.includes("camera-access")&&_){t.state.unbindTexture(),p=n.getBinding();for(let Lt=0;Lt<xt.length;Lt++){let $t=xt[Lt].camera;if($t){let se=u[$t];se||(se=new Is,u[$t]=se);let Wt=p.getCameraImage($t);se.sourceTexture=Wt}}}}for(let xt=0;xt<S.length;xt++){let Tt=w[xt],mt=S[xt];Tt!==null&&mt!==void 0&&mt.update(Tt,ht,c||o)}ct&&ct(q,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),x=null}let _t=new Bh;_t.setAnimationLoop(ut),this.setAnimationLoop=function(q){ct=q},this.dispose=function(){}}},d0=new pe,Zh=new Vt;Zh.set(-1,0,0,0,1,0,0,0,1);function f0(i,t){function e(f,u){f.matrixAutoUpdate===!0&&f.updateMatrix(),u.value.copy(f.matrix)}function n(f,u){u.color.getRGB(f.fogColor.value,Sl(i)),u.isFog?(f.fogNear.value=u.near,f.fogFar.value=u.far):u.isFogExp2&&(f.fogDensity.value=u.density)}function s(f,u,M,b,E){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?r(f,u):u.isMeshLambertMaterial?(r(f,u),u.envMap&&(f.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(r(f,u),p(f,u)):u.isMeshPhongMaterial?(r(f,u),h(f,u),u.envMap&&(f.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(r(f,u),d(f,u),u.isMeshPhysicalMaterial&&g(f,u,E)):u.isMeshMatcapMaterial?(r(f,u),x(f,u)):u.isMeshDepthMaterial?r(f,u):u.isMeshDistanceMaterial?(r(f,u),_(f,u)):u.isMeshNormalMaterial?r(f,u):u.isLineBasicMaterial?(o(f,u),u.isLineDashedMaterial&&a(f,u)):u.isPointsMaterial?l(f,u,M,b):u.isSpriteMaterial?c(f,u):u.isShadowMaterial?(f.color.value.copy(u.color),f.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(f,u){f.opacity.value=u.opacity,u.color&&f.diffuse.value.copy(u.color),u.emissive&&f.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(f.map.value=u.map,e(u.map,f.mapTransform)),u.alphaMap&&(f.alphaMap.value=u.alphaMap,e(u.alphaMap,f.alphaMapTransform)),u.bumpMap&&(f.bumpMap.value=u.bumpMap,e(u.bumpMap,f.bumpMapTransform),f.bumpScale.value=u.bumpScale,u.side===Ge&&(f.bumpScale.value*=-1)),u.normalMap&&(f.normalMap.value=u.normalMap,e(u.normalMap,f.normalMapTransform),f.normalScale.value.copy(u.normalScale),u.side===Ge&&f.normalScale.value.negate()),u.displacementMap&&(f.displacementMap.value=u.displacementMap,e(u.displacementMap,f.displacementMapTransform),f.displacementScale.value=u.displacementScale,f.displacementBias.value=u.displacementBias),u.emissiveMap&&(f.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,f.emissiveMapTransform)),u.specularMap&&(f.specularMap.value=u.specularMap,e(u.specularMap,f.specularMapTransform)),u.alphaTest>0&&(f.alphaTest.value=u.alphaTest);let M=t.get(u),b=M.envMap,E=M.envMapRotation;b&&(f.envMap.value=b,f.envMapRotation.value.setFromMatrix4(d0.makeRotationFromEuler(E)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Zh),f.reflectivity.value=u.reflectivity,f.ior.value=u.ior,f.refractionRatio.value=u.refractionRatio),u.lightMap&&(f.lightMap.value=u.lightMap,f.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,f.lightMapTransform)),u.aoMap&&(f.aoMap.value=u.aoMap,f.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,f.aoMapTransform))}function o(f,u){f.diffuse.value.copy(u.color),f.opacity.value=u.opacity,u.map&&(f.map.value=u.map,e(u.map,f.mapTransform))}function a(f,u){f.dashSize.value=u.dashSize,f.totalSize.value=u.dashSize+u.gapSize,f.scale.value=u.scale}function l(f,u,M,b){f.diffuse.value.copy(u.color),f.opacity.value=u.opacity,f.size.value=u.size*M,f.scale.value=b*.5,u.map&&(f.map.value=u.map,e(u.map,f.uvTransform)),u.alphaMap&&(f.alphaMap.value=u.alphaMap,e(u.alphaMap,f.alphaMapTransform)),u.alphaTest>0&&(f.alphaTest.value=u.alphaTest)}function c(f,u){f.diffuse.value.copy(u.color),f.opacity.value=u.opacity,f.rotation.value=u.rotation,u.map&&(f.map.value=u.map,e(u.map,f.mapTransform)),u.alphaMap&&(f.alphaMap.value=u.alphaMap,e(u.alphaMap,f.alphaMapTransform)),u.alphaTest>0&&(f.alphaTest.value=u.alphaTest)}function h(f,u){f.specular.value.copy(u.specular),f.shininess.value=Math.max(u.shininess,1e-4)}function p(f,u){u.gradientMap&&(f.gradientMap.value=u.gradientMap)}function d(f,u){f.metalness.value=u.metalness,u.metalnessMap&&(f.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,f.metalnessMapTransform)),f.roughness.value=u.roughness,u.roughnessMap&&(f.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,f.roughnessMapTransform)),u.envMap&&(f.envMapIntensity.value=u.envMapIntensity)}function g(f,u,M){f.ior.value=u.ior,u.diffuseRoughness>0&&(f.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=u.diffuseRoughnessMap,e(u.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),u.sheen>0&&(f.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),f.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(f.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,f.sheenColorMapTransform)),u.sheenRoughnessMap&&(f.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,f.sheenRoughnessMapTransform))),u.clearcoat>0&&(f.clearcoat.value=u.clearcoat,f.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(f.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,f.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(f.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Ge&&f.clearcoatNormalScale.value.negate())),u.dispersion>0&&(f.dispersion.value=u.dispersion),u.retroreflectivity>0&&(f.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(f.iridescence.value=u.iridescence,f.iridescenceIOR.value=u.iridescenceIOR,f.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(f.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,f.iridescenceMapTransform)),u.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),u.transmission>0&&(f.transmission.value=u.transmission,f.transmissionSamplerMap.value=M.texture,f.transmissionSamplerSize.value.set(M.width,M.height),u.transmissionMap&&(f.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,f.transmissionMapTransform)),f.thickness.value=u.thickness,u.thicknessMap&&(f.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=u.attenuationDistance,f.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(f.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(f.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=u.specularIntensity,f.specularColor.value.copy(u.specularColor),u.specularColorMap&&(f.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,f.specularColorMapTransform)),u.specularIntensityMap&&(f.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,f.specularIntensityMapTransform))}function x(f,u){u.matcap&&(f.matcap.value=u.matcap)}function _(f,u){let M=t.get(u).light;f.referencePosition.value.setFromMatrixPosition(M.matrixWorld),f.nearDistance.value=M.shadow.camera.near,f.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function p0(i,t,e,n){let s={},r={};function o(M,b){let E=b.program;n.uniformBlockBinding(M,E,s[M.id])}function a(M,b){let E=s[M.id];E===void 0&&(x(M),E=l(M),s[M.id]=E,M.addEventListener("dispose",f));let S=b.program;n.updateUBOMapping(M,S);let w=t.render.frame;r[M.id]!==w&&(c(M),r[M.id]=w)}function l(M){let b=i.createBuffer(),E=M.__size,S=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,E,S),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(M){let b=s[M.id],E=M.uniforms,S=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let w=0,m=E.length;w<m;w++){let y=E[w];if(Array.isArray(y))for(let C=0,R=y.length;C<R;C++)h(y[C],w,C,S);else h(y,w,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,b,E,S){if(d(M,b,E,S)===!0){let w=M.__offset,m=M.value;if(Array.isArray(m)){let y=0;for(let C=0;C<m.length;C++){let R=m[C],P=_(R,!0);p(R,M.__data,y),y+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else p(m,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,M.__data)}}function p(M,b,E){typeof M=="number"||typeof M=="boolean"?b[E]=M:M.isMatrix3?(b[E]=M.elements[0],b[E+1]=M.elements[1],b[E+2]=M.elements[2],b[E+3]=0,b[E+4]=M.elements[3],b[E+5]=M.elements[4],b[E+6]=M.elements[5],b[E+7]=0,b[E+8]=M.elements[6],b[E+9]=M.elements[7],b[E+10]=M.elements[8],b[E+11]=0):ArrayBuffer.isView(M)?b.set(M.subarray(0,b.length-E),E):M.toArray(b,E)}function d(M,b,E,S){let w=M.value,m=b+"_"+E;if(Array.isArray(w)){S[m]===void 0&&(S[m]=[]);let y=S[m],C=!1;for(let R=0;R<w.length;R++)g(w[R],y,R)===!0&&(C=!0);return C}return g(w,S,m)}function g(M,b,E){if(b[E]===void 0)return typeof M=="number"||typeof M=="boolean"?b[E]=M:ArrayBuffer.isView(M)?b[E]=M.slice():b[E]=M.clone(),!0;{let S=b[E];if(typeof M=="number"||typeof M=="boolean"){if(S!==M)return b[E]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(S.equals(M)===!1)return S.copy(M),!0}}return!1}function x(M){let b=M.uniforms,E=0,S=16;for(let m=0,y=b.length;m<y;m++){let C=Array.isArray(b[m])?b[m]:[b[m]];for(let R=0,P=C.length;R<P;R++){let F=C[R],I=Array.isArray(F.value)?F.value:[F.value],U=Array.isArray(b[m])||Array.isArray(F.value),O=E;for(let D=0,Y=I.length;D<Y;D++){let X=I[D],et=_(X,U),ct=E%S,ut=ct%et.boundary,_t=ct+ut;E+=ut,_t!==0&&S-_t<et.storage&&(E+=S-_t),D===0&&(O=E),E+=et.storage}let W=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new W((E-O)/Float32Array.BYTES_PER_ELEMENT),F.__offset=O}}let w=E%S;return w>0&&(E+=S-w),M.__size=E,M.__cache={},this}function _(M,b){let E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=16,E.storage=48):M.isMatrix4?(E.boundary=16,E.storage=64):M.isTexture?Bt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(E.boundary=16,E.storage=M.byteLength):Bt("WebGLRenderer: Unsupported uniform value type.",M),b===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function f(M){let b=M.target;b.removeEventListener("dispose",f),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function u(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:u}}var m0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),kn=null;function g0(){return kn===null&&(kn=new ni(m0,16,16,li,_n),kn.name="DFG_LUT",kn.minFilter=Ee,kn.magFilter=Ee,kn.wrapS=bn,kn.wrapT=bn,kn.generateMipmaps=!1,kn.needsUpdate=!0),kn}var Ko=class{constructor(t={}){let{canvas:e=uh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:g=Qe}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let _=g,f=new Set([mo,po,fo]),u=new Set([Qe,tn,os,Ei,ho,uo]),M=new Uint32Array(4),b=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,w=null,m=[],y=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=In,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,P=!1,F=null,I=null,U=null,O=null;this._outputColorSpace=Je;let W=0,D=0,Y=null,X=-1,et=null,ct=new de,ut=new de,_t=null,q=new Ht(0),ht=0,xt=e.width,Tt=e.height,mt=1,Dt=null,Qt=null,Lt=new de(0,0,xt,Tt),$t=new de(0,0,xt,Tt),se=!1,Wt=new bi,ye=new qr,ce=!1,Se=!1,ae=new pe,Ue=new B,ge=new de,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function Ye(){return Y===null?mt:1}let L=n;function tt(A,k){return e.getContext(A,k)}let ot,it,$,Ct,gt,Rt,T,v,N,nt,Q,rt,ft,Z,J,dt,Et,z,K,at,pt,Mt,wt;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Xt,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",St,!1),L===null){let k="webgl2";if(L=tt(k,A),L===null)throw tt(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ft()}catch(A){throw e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Ut("WebGLRenderer: "+A.message),A}function Ft(){ot=new Em(L),ot.init(),pt=new c0(L,ot),it=new gm(L,ot,t,pt),$=new a0(L,ot),it.reversedDepthBuffer&&d&&$.buffers.depth.setReversed(!0),I=L.createFramebuffer(),U=L.createFramebuffer(),O=L.createFramebuffer(),Ct=new zm(L),gt=new jg,Rt=new l0(L,ot,$,gt,it,pt,Ct),T=new Tm(R),v=new Cd(L),Mt=new pm(L,v),N=new Cm(L,v,Ct,Mt),nt=new Pm(L,N,v,Mt,Ct),z=new Im(L,it,Rt),J=new _m(gt),Q=new qg(R,T,ot,it,Mt,J),rt=new f0(R,gt),ft=new $g,Z=new e0(ot),Et=new fm(R,T,$,nt,x,l),dt=new o0(R,nt,it),wt=new p0(L,Ct,it,$),K=new mm(L,ot,Ct),at=new Rm(L,ot,Ct),Ct.programs=Q.programs,R.capabilities=it,R.extensions=ot,R.properties=gt,R.renderLists=ft,R.shadowMap=dt,R.state=$,R.info=Ct}_!==Qe&&(C=new Lm(_,e.width,e.height,a,s,r));let lt=new Fl(R,L);this.xr=lt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let A=ot.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ot.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(A){A===void 0||A===mt||(mt=A,this.setSize(xt,Tt,!1))},this.getSize=function(A){return A.set(xt,Tt)},this.setSize=function(A,k,j=!0){if(lt.isPresenting){Bt("WebGLRenderer: Can't change size while VR device is presenting.");return}xt=A,Tt=k,e.width=Math.floor(A*mt),e.height=Math.floor(k*mt),j===!0&&(e.style.width=A+"px",e.style.height=k+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,A,k)},this.getDrawingBufferSize=function(A){return A.set(xt*mt,Tt*mt).floor()},this.setDrawingBufferSize=function(A,k,j){xt=A,Tt=k,mt=j,e.width=Math.floor(A*j),e.height=Math.floor(k*j),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,A,k)},this.setEffects=function(A){if(_===Qe){Ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let k=0;k<A.length;k++)if(A[k].isOutputPass===!0){Bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ct)},this.getViewport=function(A){return A.copy(Lt)},this.setViewport=function(A,k,j,G){A.isVector4?Lt.set(A.x,A.y,A.z,A.w):Lt.set(A,k,j,G),$.viewport(ct.copy(Lt).multiplyScalar(Ye()).round())},this.getScissor=function(A){return A.copy($t)},this.setScissor=function(A,k,j,G){A.isVector4?$t.set(A.x,A.y,A.z,A.w):$t.set(A,k,j,G),$.scissor(ut.copy($t).multiplyScalar(Ye()).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(A){$.setScissorTest(se=A)},this.setOpaqueSort=function(A){Dt=A},this.setTransparentSort=function(A){Qt=A},this.getClearColor=function(A){return A.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(A=!0,k=!0,j=!0){let G=0;if(A){let H=!1;if(Y!==null){let yt=Y.texture.format;H=f.has(yt)}if(H){let yt=Y.texture.type,zt=u.has(yt),vt=Et.getClearColor(),At=Et.getClearAlpha(),Nt=vt.r,Ot=vt.g,Zt=vt.b;zt?(M[0]=Nt,M[1]=Ot,M[2]=Zt,M[3]=At,L.clearBufferuiv(L.COLOR,0,M)):(b[0]=Nt,b[1]=Ot,b[2]=Zt,b[3]=At,L.clearBufferiv(L.COLOR,0,b))}else G|=L.COLOR_BUFFER_BIT}k&&(G|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(G|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&L.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),F=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),C!==null&&C.dispose(),Et.dispose(),ft.dispose(),Z.dispose(),Rt.dispose(),gt.dispose(),T.dispose(),nt.dispose(),N.dispose(),Mt.dispose(),wt.dispose(),Q.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Jl),lt.removeEventListener("sessionend",Kl),fi.stop()};function Xt(A){A.preventDefault(),Ml("WebGLRenderer: Context Lost."),P=!0}function kt(){Ml("WebGLRenderer: Context Restored."),P=!1;let A=Ct.autoReset,k=dt.enabled,j=dt.autoUpdate,G=dt.needsUpdate,H=dt.type;Ft(),Ct.autoReset=A,dt.enabled=k,dt.autoUpdate=j,dt.needsUpdate=G,dt.type=H}function St(A){Ut("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function qt(A){let k=A.target;k.removeEventListener("dispose",qt),_e(k)}function _e(A){ln(A),gt.remove(A)}function ln(A){let k=gt.get(A).programs;k!==void 0&&(k.forEach(function(j){Q.releaseProgram(j)}),(A.isShaderMaterial||A.isNodeMaterial)&&Q.releaseShaderCache(A))}this.renderBufferDirect=function(A,k,j,G,H,yt){k===null&&(k=me);let zt=H.isMesh&&H.matrixWorld.determinantAffine()<0,vt=Ou(A,k,j,G,H);$.setMaterial(G,zt);let At=j.index,Nt=1;if(G.wireframe===!0){if(At=N.getWireframeAttribute(j),At===void 0)return;Nt=2}let Ot=j.drawRange,Zt=j.attributes.position,Pt=Ot.start*Nt,Yt=(Ot.start+Ot.count)*Nt;yt!==null&&(Pt=Math.max(Pt,yt.start*Nt),Yt=Math.min(Yt,(yt.start+yt.count)*Nt)),At!==null?(Pt=Math.max(Pt,0),Yt=Math.min(Yt,At.count)):Zt!=null&&(Pt=Math.max(Pt,0),Yt=Math.min(Yt,Zt.count));let fe=Yt-Pt;if(fe<0||fe===1/0)return;Mt.setup(H,G,vt,j,At);let le,re=K;if(At!==null&&(le=v.get(At),re=at,re.setIndex(le)),H.isMesh)G.wireframe===!0?($.setLineWidth(G.wireframeLinewidth*Ye()),re.setMode(L.LINES)):re.setMode(L.TRIANGLES);else if(H.isLine){let ze=G.linewidth;ze===void 0&&(ze=1),$.setLineWidth(ze*Ye()),H.isLineSegments?re.setMode(L.LINES):H.isLineLoop?re.setMode(L.LINE_LOOP):re.setMode(L.LINE_STRIP)}else H.isPoints?re.setMode(L.POINTS):H.isSprite&&re.setMode(L.TRIANGLES);if(H.isBatchedMesh)if(ot.get("WEBGL_multi_draw"))re.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let ze=H._multiDrawStarts,It=H._multiDrawCounts,Oe=H._multiDrawCount,ee=At?v.get(At).bytesPerElement:1,pi=gt.get(G).currentProgram.getUniforms();for(let Ie=0;Ie<Oe;Ie++)pi.setValue(L,"_gl_DrawID",Ie),re.render(ze[Ie]/ee,It[Ie])}else if(H.isInstancedMesh)re.renderInstances(Pt,fe,H.count);else if(j.isInstancedBufferGeometry){let ze=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,It=Math.min(j.instanceCount,ze);re.renderInstances(Pt,fe,It)}else re.render(Pt,fe)};function Zl(A,k,j,G){F!==null&&A.isNodeMaterial&&F.setObject(G,A),ce===!0&&J.setState(A,j,!1),A.transparent===!0&&A.side===zn&&A.forceSinglePass===!1?(A.side=Ge,A.needsUpdate=!0,gs(A,k,G),A.side=rn,A.needsUpdate=!0,gs(A,k,G),A.side=zn):gs(A,k,G)}this.compile=function(A,k,j=null){j===null&&(j=A),F!==null&&F.renderStart(A,k,j),w=Z.get(j),w.init(k),y.push(w),j.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(w.pushLight(H),H.castShadow&&w.pushShadow(H))}),A!==j&&A.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(w.pushLight(H),H.castShadow&&w.pushShadow(H))}),w.setupLights(),F!==null&&F.updateLights(w.state.lightsArray),Se=this.localClippingEnabled,ce=J.init(this.clippingPlanes,Se),ce===!0&&J.setGlobalState(this.clippingPlanes,k),F!==null&&dt.render(w.state.shadowsArray,j,k);let G=new Set;return A.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let yt=H.material;if(yt)if(Array.isArray(yt))for(let zt=0;zt<yt.length;zt++){let vt=yt[zt];Zl(vt,j,k,H),G.add(vt)}else Zl(yt,j,k,H),G.add(yt)}),w=y.pop(),F!==null&&F.renderEnd(),G},this.compileAsync=function(A,k,j=null){let G=this.compile(A,k,j);return new Promise(H=>{function yt(){if(G.forEach(function(zt){let At=gt.get(zt).currentProgram;(At===void 0||At.isReady())&&G.delete(zt)}),G.size===0){H(A);return}setTimeout(yt,10)}ot.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let ga=null;function Fu(A){ga&&ga(A)}function Jl(){fi.stop()}function Kl(){fi.start()}let fi=new Bh;fi.setAnimationLoop(Fu),typeof self<"u"&&fi.setContext(self),this.setAnimationLoop=function(A){ga=A,lt.setAnimationLoop(A),A===null?fi.stop():fi.start()},lt.addEventListener("sessionstart",Jl),lt.addEventListener("sessionend",Kl),this.render=function(A,k){if(k!==void 0&&k.isCamera!==!0){Ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;F!==null&&F.renderStart(A,k);let j=lt.enabled===!0&&lt.isPresenting===!0,G=C!==null&&(Y===null||j)&&C.begin(R,Y);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(k),k=lt.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,k,Y),w=Z.get(A,y.length),w.init(k),w.state.textureUnits=Rt.getTextureUnits(),y.push(w),ae.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?ye.setFromArrayCamera(k):Wt.setFromProjectionMatrix(ae,nn,k.reversedDepth),Se=this.localClippingEnabled,ce=J.init(this.clippingPlanes,Se),S=ft.get(A,m.length),S.init(),m.push(S),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let zt=R.xr.getDepthSensingMesh();zt!==null&&_a(zt,k,-1/0,R.sortObjects)}_a(A,k,0,R.sortObjects),S.finish(),F!==null&&F.updateLights(w.state.lightsArray),R.sortObjects===!0&&S.sort(Dt,Qt),je=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,je&&Et.addToRenderList(S,A),this.info.autoReset===!0&&this.info.reset(),ce===!0&&J.beginShadows();let H=w.state.shadowsArray;if(dt.render(H,A,k),ce===!0&&J.endShadows(),(G&&C.hasRenderPass())===!1){let zt=S.opaque,vt=S.transmissive;if(w.setupLights(),k.isArrayCamera){let At=k.cameras;if(vt.length>0)for(let Nt=0,Ot=At.length;Nt<Ot;Nt++){let Zt=At[Nt];tc(zt,vt,A,Zt)}je&&Et.render(A);for(let Nt=0,Ot=At.length;Nt<Ot;Nt++){let Zt=At[Nt];Ql(S,A,Zt,Zt.viewport)}}else vt.length>0&&tc(zt,vt,A,k),je&&Et.render(A),Ql(S,A,k)}Y!==null&&D===0&&(Rt.updateMultisampleRenderTarget(Y),Rt.updateRenderTargetMipmap(Y)),G&&C.end(R),A.isScene===!0&&A.onAfterRender(R,A,k),Mt.resetDefaultState(),X=-1,et=null,y.pop(),y.length>0?(w=y[y.length-1],Rt.setTextureUnits(w.state.textureUnits),ce===!0&&J.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,m.pop(),m.length>0?S=m[m.length-1]:S=null,F!==null&&F.renderEnd()};function _a(A,k,j,G){if(A.visible===!1)return;if(A.layers.test(k.layers)){if(A.isGroup)j=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(k);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){let zt=k.isArrayCamera?ye:Wt;if(!A.frustumCulled||A.intersectsFrustum(zt)){G&&ge.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ae);let vt=nt.update(A),At=A.material;At.visible&&S.push(A,vt,At,j,ge.z,null,k)}}else if(A.isMesh||A.isLine||A.isPoints){let zt=k.isArrayCamera?ye:Wt;if(!A.frustumCulled||A.intersectsFrustum(zt)){let vt=nt.update(A),At=A.material;if(G&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ge.copy(A.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),ge.copy(vt.boundingSphere.center)),ge.applyMatrix4(A.matrixWorld).applyMatrix4(ae)),Array.isArray(At)){let Nt=vt.groups;for(let Ot=0,Zt=Nt.length;Ot<Zt;Ot++){let Pt=Nt[Ot],Yt=At[Pt.materialIndex];Yt&&Yt.visible&&S.push(A,vt,Yt,j,ge.z,Pt,k)}}else At.visible&&S.push(A,vt,At,j,ge.z,null,k)}}}let yt=A.children;for(let zt=0,vt=yt.length;zt<vt;zt++)_a(yt[zt],k,j,G)}function Ql(A,k,j,G){let{opaque:H,transmissive:yt,transparent:zt}=A;w.setupLightsView(j),ce===!0&&J.setGlobalState(R.clippingPlanes,j),G&&$.viewport(ct.copy(G)),H.length>0&&er(H,k,j),yt.length>0&&er(yt,k,j),zt.length>0&&er(zt,k,j),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function tc(A,k,j,G){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[G.id]===void 0){let Pt=ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[G.id]=new Le(1,1,{generateMipmaps:!0,type:Pt?_n:Qe,minFilter:Ti,samples:Math.max(4,it.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Jt.workingColorSpace})}let yt=w.state.transmissionRenderTarget[G.id],zt=G.viewport||ct;yt.setSize(zt.z*R.transmissionResolutionScale,zt.w*R.transmissionResolutionScale);let vt=R.getRenderTarget(),At=R.getActiveCubeFace(),Nt=R.getActiveMipmapLevel();R.setRenderTarget(yt),R.getClearColor(q),ht=R.getClearAlpha(),ht<1&&R.setClearColor(16777215,.5),R.clear(),je&&Et.render(j);let Ot=R.toneMapping;R.toneMapping=In;let Zt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),w.setupLightsView(G),ce===!0&&J.setGlobalState(R.clippingPlanes,G),er(A,j,G),Rt.updateMultisampleRenderTarget(yt),Rt.updateRenderTargetMipmap(yt),ot.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let Yt=0,fe=k.length;Yt<fe;Yt++){let le=k[Yt],{object:re,geometry:ze,material:It,group:Oe}=le;if(It.side===zn&&re.layers.test(G.layers)){let ee=It.side;It.side=Ge,It.needsUpdate=!0,ec(re,j,G,ze,It,Oe),It.side=ee,It.needsUpdate=!0,Pt=!0}}Pt===!0&&(Rt.updateMultisampleRenderTarget(yt),Rt.updateRenderTargetMipmap(yt))}R.setRenderTarget(vt,At,Nt),R.setClearColor(q,ht),Zt!==void 0&&(G.viewport=Zt),R.toneMapping=Ot}function er(A,k,j){let G=k.isScene===!0?k.overrideMaterial:null;for(let H=0,yt=A.length;H<yt;H++){let zt=A[H],{object:vt,geometry:At,group:Nt}=zt,Ot=zt.material;Ot.allowOverride===!0&&G!==null&&(Ot=G),vt.layers.test(j.layers)&&ec(vt,k,j,At,Ot,Nt)}}function ec(A,k,j,G,H,yt){F!==null&&H.isNodeMaterial&&F.setObject(A,H),A.onBeforeRender(R,k,j,G,H,yt),A.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),H.onBeforeRender(R,k,j,G,A,yt),H.transparent===!0&&H.side===zn&&H.forceSinglePass===!1?(H.side=Ge,H.needsUpdate=!0,R.renderBufferDirect(j,k,G,H,A,yt),H.side=rn,H.needsUpdate=!0,R.renderBufferDirect(j,k,G,H,A,yt),H.side=zn):R.renderBufferDirect(j,k,G,H,A,yt),A.onAfterRender(R,k,j,G,H,yt)}function nc(A){let k=0;for(let j of A)j.texture!==null&&k++;return k}function gs(A,k,j){k.isScene!==!0&&(k=me);let G=gt.get(A),H=w.state.lights,yt=w.state.shadowsArray,zt=H.state.version,vt=Q.getParameters(A,H.state,yt,k,j,w.state.lightProbeGridArray),At=Q.getProgramCacheKey(vt),Nt=G.programs;G.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?k.environment:null,G.fog=k.fog;let Ot=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;G.envMap=T.get(A.envMap||G.environment,Ot),G.envMapRotation=G.environment!==null&&A.envMap===null?k.environmentRotation:A.envMapRotation,Nt===void 0&&(A.addEventListener("dispose",qt),Nt=new Map,G.programs=Nt,G.programVariants=new Map);let Zt=Nt.get(At);if(Zt!==void 0){if(G.currentProgram===Zt&&G.lightsStateVersion===zt)return sc(A,vt),Zt}else vt.uniforms=Q.getUniforms(A),F!==null&&A.isNodeMaterial&&F.build(A,j,vt),A.onBeforeCompile(vt,R),Zt=Q.acquireProgram(vt,At),Nt.set(At,Zt),G.uniforms=vt.uniforms;let Pt=G.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Pt.clippingPlanes=J.uniform),sc(A,vt),G.needsLights=Vu(A),G.lightsStateVersion=zt,G.needsLights&&(Pt.ambientLightColor.value=H.state.ambient,Pt.sunLights.value=H.state.sun,Pt.sunLightShadows.value=H.state.sunShadow,Pt.directionalLights.value=H.state.directional,Pt.directionalLightShadows.value=H.state.directionalShadow,Pt.spotLights.value=H.state.spot,Pt.spotLightShadows.value=H.state.spotShadow,Pt.rectAreaLights.value=H.state.rectArea,Pt.ltc_1.value=H.state.rectAreaLTC1,Pt.ltc_2.value=H.state.rectAreaLTC2,Pt.pointLights.value=H.state.point,Pt.pointLightShadows.value=H.state.pointShadow,Pt.hemisphereLights.value=H.state.hemi,Pt.sunShadowMatrix.value=H.state.sunShadowMatrix,Pt.sunShadowCascade.value=H.state.sunShadowCascade,Pt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Pt.spotLightMatrix.value=H.state.spotLightMatrix,Pt.spotLightMap.value=H.state.spotLightMap,Pt.pointShadowMatrix.value=H.state.pointShadowMatrix),G.numLightProbeGrids=nc(w.state.lightProbeGridArray),G.currentProgram=Zt,G.uniformsList=null,Zt}function Uu(A,k,j,G,H){let yt=gt.get(A),zt=yt.currentProgram.id+","+G+","+H,vt=yt.programVariants.get(zt);return vt===void 0?(vt=gs(A,k,j),yt.programVariants.set(zt,vt)):(yt.currentProgram=vt,yt.uniformsList=null,yt.outputColorSpace=G,yt.toneMapping=H),vt}function ic(A){if(A.uniformsList===null){let k=A.currentProgram.getUniforms();A.uniformsList=as.seqWithValue(k.seq,A.uniforms)}return A.uniformsList}function sc(A,k){let j=gt.get(A);j.outputColorSpace=k.outputColorSpace,j.batching=k.batching,j.batchingColor=k.batchingColor,j.instancing=k.instancing,j.instancingColor=k.instancingColor,j.instancingMorph=k.instancingMorph,j.skinning=k.skinning,j.morphTargets=k.morphTargets,j.morphNormals=k.morphNormals,j.morphColors=k.morphColors,j.morphTargetsCount=k.morphTargetsCount,j.numClippingPlanes=k.numClippingPlanes,j.numIntersection=k.numClipIntersection,j.vertexAlphas=k.vertexAlphas,j.vertexTangents=k.vertexTangents,j.toneMapping=k.toneMapping}function Ou(A,k,j,G,H){k.isScene!==!0&&(k=me),Rt.resetTextureUnits();let yt=k.fog,zt=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?k.environment:null,vt=Y===null?R.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Jt.workingColorSpace,At=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Nt=T.get(G.envMap||zt,At),Ot=G.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Zt=!!j.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Pt=!!j.morphAttributes.position,Yt=!!j.morphAttributes.normal,fe=!!j.morphAttributes.color,le=In;G.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(le=R.toneMapping);let re=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ze=re!==void 0?re.length:0,It=gt.get(G),Oe=w.state.lights;if(ce===!0&&(Se===!0||A!==et)){let he=A===et&&G.id===X;J.setState(G,A,he)}let ee=!1,pi=!1;G.version===It.__version?It.needsLights&&It.lightsStateVersion!==Oe.state.version||H.isBatchedMesh&&It.batching===!1||!H.isBatchedMesh&&It.batching===!0||H.isBatchedMesh&&It.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&It.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&It.instancing===!1||!H.isInstancedMesh&&It.instancing===!0||H.isSkinnedMesh&&It.skinning===!1||!H.isSkinnedMesh&&It.skinning===!0||H.isInstancedMesh&&It.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&It.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&It.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&It.instancingMorph===!1&&H.morphTexture!==null||It.envMap!==Nt||G.fog===!0&&It.fog!==yt||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==J.numPlanes||It.numIntersection!==J.numIntersection)||It.vertexAlphas!==Ot||It.vertexTangents!==Zt||It.morphTargets!==Pt||It.morphNormals!==Yt||It.morphColors!==fe||It.morphTargetsCount!==ze||It.numLightProbeGrids!==nc(w.state.lightProbeGridArray)?ee=!0:(It.outputColorSpace!==vt||It.toneMapping!==le)&&(pi=!0):(ee=!0,It.__version=G.version);let Ie=It.currentProgram;(ee===!0||pi===!0)&&(Ie=pi===!0?Uu(G,k,H,vt,le):gs(G,k,H),F&&G.isNodeMaterial&&F.onUpdateProgram(G,Ie,It));let nr=!1,$n=!1,mi=!1,te=Ie.getUniforms(),be=It.uniforms;if($.useProgram(Ie.program)&&(nr=!0,$n=!0,mi=!0),G.id!==X&&(X=G.id,$n=!0),nr||et!==A){$.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),te.setValue(L,"projectionMatrix",A.projectionMatrix),te.setValue(L,"viewMatrix",A.matrixWorldInverse);let ve=te.map.cameraPosition;ve!==void 0&&ve.setValue(L,Ue.setFromMatrixPosition(A.matrixWorld)),it.logarithmicDepthBuffer&&te.setValue(L,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&te.setValue(L,"isOrthographic",A.isOrthographicCamera===!0),et!==A&&(et=A,$n=!0,mi=!0)}if(It.needsLights&&(Oe.state.sunShadowMap.length>0&&te.setValue(L,"sunShadowMap",Oe.state.sunShadowMap,Rt),Oe.state.directionalShadowMap.length>0&&te.setValue(L,"directionalShadowMap",Oe.state.directionalShadowMap,Rt),Oe.state.spotShadowMap.length>0&&te.setValue(L,"spotShadowMap",Oe.state.spotShadowMap,Rt),Oe.state.pointShadowMap.length>0&&te.setValue(L,"pointShadowMap",Oe.state.pointShadowMap,Rt)),H.isSkinnedMesh){te.setOptional(L,H,"bindMatrix"),te.setOptional(L,H,"bindMatrixInverse");let he=H.skeleton;he&&(he.boneTexture===null&&he.computeBoneTexture(),te.setValue(L,"boneTexture",he.boneTexture,Rt))}H.isBatchedMesh&&(te.setOptional(L,H,"batchingTexture"),te.setValue(L,"batchingTexture",H._matricesTexture,Rt),te.setOptional(L,H,"batchingIdTexture"),te.setValue(L,"batchingIdTexture",H._indirectTexture,Rt),te.setOptional(L,H,"batchingColorTexture"),H._colorsTexture!==null&&te.setValue(L,"batchingColorTexture",H._colorsTexture,Rt));let cn=j.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&z.update(H,j,Ie),($n||It.receiveShadow!==H.receiveShadow)&&(It.receiveShadow=H.receiveShadow,te.setValue(L,"receiveShadow",H.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&k.environment!==null&&(be.envMapIntensity.value=k.environmentIntensity),be.dfgLUT!==void 0&&(be.dfgLUT.value=g0()),$n){if(te.setValue(L,"toneMappingExposure",R.toneMappingExposure),It.needsLights&&Bu(be,mi),yt&&G.fog===!0&&rt.refreshFogUniforms(be,yt),rt.refreshMaterialUniforms(be,G,mt,Tt,w.state.transmissionRenderTarget[A.id]),It.needsLights&&It.numLightProbeGrids>0){let he=E,ve=0;for(let Mn of w.state.lightProbeGridArray)Mn.texture!==null&&(he.textures[ve]=Mn.texture,he.min[ve]=Mn.boundingBox.min,he.max[ve]=Mn.boundingBox.max,he.resolution[ve]=Mn.resolution,he.intensity[ve]=Mn.intensity,ve++);for(let Mn in he)he[Mn].length=ve;be.probesSH.value=he.textures,be.probesMin.value=he.min,be.probesMax.value=he.max,be.probesResolution.value=he.resolution,be.probesIntensity.value=he.intensity}as.upload(L,ic(It),be,Rt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(as.upload(L,ic(It),be,Rt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&te.setValue(L,"center",H.center),te.setValue(L,"modelViewMatrix",H.modelViewMatrix),te.setValue(L,"normalMatrix",H.normalMatrix),te.setValue(L,"modelMatrix",H.matrixWorld),G.uniformsGroups!==void 0){let he=G.uniformsGroups;for(let ve=0,Mn=he.length;ve<Mn;ve++){let oc=he[ve];wt.update(oc,Ie),wt.bind(oc,Ie)}}return Ie}function Bu(A,k){A.ambientLightColor.needsUpdate=k,A.sunLights.needsUpdate=k,A.sunLightShadows.needsUpdate=k,A.directionalLights.needsUpdate=k,A.directionalLightShadows.needsUpdate=k,A.pointLights.needsUpdate=k,A.pointLightShadows.needsUpdate=k,A.spotLights.needsUpdate=k,A.spotLightShadows.needsUpdate=k,A.rectAreaLights.needsUpdate=k,A.hemisphereLights.needsUpdate=k}function Vu(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(A,k,j){let G=gt.get(A);G.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),gt.get(A.texture).__webglTexture=k,gt.get(A.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:j,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,k){let j=gt.get(A);j.__webglFramebuffer=k,j.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(A,k=0,j=0){Y=A,W=k,D=j;let G=null,H=!1,yt=!1;if(A){let vt=gt.get(A);if(vt.__useDefaultFramebuffer!==void 0){$.bindFramebuffer(L.FRAMEBUFFER,vt.__webglFramebuffer),ct.copy(A.viewport),ut.copy(A.scissor),_t=A.scissorTest,$.viewport(ct),$.scissor(ut),$.setScissorTest(_t),X=-1;return}else if(vt.__webglFramebuffer===void 0)Rt.setupRenderTarget(A);else if(vt.__hasExternalTextures)Rt.rebindTextures(A,gt.get(A.texture).__webglTexture,gt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ot=A.depthTexture;if(vt.__boundDepthTexture!==Ot){if(Ot!==null&&gt.has(Ot)&&(A.width!==Ot.image.width||A.height!==Ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Rt.setupDepthRenderbuffer(A)}}let At=A.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(yt=!0);let Nt=gt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Nt[k])?G=Nt[k][j]:G=Nt[k],H=!0):A.samples>0&&Rt.useMultisampledRTT(A)===!1?G=gt.get(A).__webglMultisampledFramebuffer:Array.isArray(Nt)?G=Nt[j]:G=Nt,ct.copy(A.viewport),ut.copy(A.scissor),_t=A.scissorTest}else ct.copy(Lt).multiplyScalar(mt).round(),ut.copy($t).multiplyScalar(mt).round(),_t=se;if(j!==0&&(G=I),$.bindFramebuffer(L.FRAMEBUFFER,G)&&$.drawBuffers(A,G),$.viewport(ct),$.scissor(ut),$.setScissorTest(_t),H){let vt=gt.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+k,vt.__webglTexture,j)}else if(yt){let vt=k;for(let At=0;At<A.textures.length;At++){let Nt=gt.get(A.textures[At]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+At,Nt.__webglTexture,j,vt)}}else if(A!==null&&j!==0){let vt=gt.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,vt.__webglTexture,j)}X=-1};function rc(A){let k=gt.get(A);return(k.__readFormat!==A.format||k.__readType!==A.type)&&(k.__readFormat=A.format,k.__readType=A.type,k.__formatReadable=it.textureFormatReadable(A.format),k.__typeReadable=it.textureTypeReadable(A.type)),k}this.readRenderTargetPixels=function(A,k,j,G,H,yt,zt,vt=0){if(!(A&&A.isWebGLRenderTarget)){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=gt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&zt!==void 0&&(At=At[zt]),Array.isArray(At)&&(At=At[0]),At){let Nt=$.getBoundFramebuffer(L.READ_FRAMEBUFFER);$.bindFramebuffer(L.READ_FRAMEBUFFER,At);try{let Ot=A.textures[vt],Zt=Ot.format,Pt=Ot.type;A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+vt);let Yt=rc(Ot);if(Yt.__formatReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Yt.__typeReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=A.width-G&&j>=0&&j<=A.height-H&&L.readPixels(k,j,G,H,pt.convert(Zt),pt.convert(Pt),yt)}finally{$.bindFramebuffer(L.READ_FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(A,k,j,G,H,yt,zt,vt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=gt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&zt!==void 0&&(At=At[zt]),Array.isArray(At)&&(At=At[0]),At)if(k>=0&&k<=A.width-G&&j>=0&&j<=A.height-H){let Nt=$.getBoundFramebuffer(L.READ_FRAMEBUFFER);$.bindFramebuffer(L.READ_FRAMEBUFFER,At);let Ot=A.textures[vt],Zt=Ot.format,Pt=Ot.type;A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+vt);let Yt=rc(Ot);if(Yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let fe=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,fe),L.bufferData(L.PIXEL_PACK_BUFFER,yt.byteLength,L.STREAM_READ),L.readPixels(k,j,G,H,pt.convert(Zt),pt.convert(Pt),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),$.bindFramebuffer(L.READ_FRAMEBUFFER,Nt);let le=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await fh(L,le,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,fe),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,yt),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(fe),L.deleteSync(le),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,k=null,j=0){let G=Math.pow(2,-j),H=Math.floor(A.image.width*G),yt=Math.floor(A.image.height*G),zt=k!==null?k.x:0,vt=k!==null?k.y:0;Rt.setTexture2D(A,0),$.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,j,0,0,zt,vt,H,yt),$.unbindTexture()},this.copyTextureToTexture=function(A,k,j=null,G=null,H=0,yt=0){let zt,vt,At,Nt,Ot,Zt,Pt,Yt,fe,le=A.isCompressedTexture?A.mipmaps[yt]:A.image;if(j!==null)zt=j.max.x-j.min.x,vt=j.max.y-j.min.y,At=j.isBox3?j.max.z-j.min.z:1,Nt=j.min.x,Ot=j.min.y,Zt=j.isBox3?j.min.z:0;else{let te=Math.pow(2,-H);zt=Math.floor(A.width*te),vt=Math.floor(A.height*te),A.isDataArrayTexture?At=le.depth:A.isData3DTexture?At=Math.floor(le.depth*te):At=1,Nt=0,Ot=0,Zt=0}G!==null?(Pt=G.x,Yt=G.y,fe=G.z):(Pt=0,Yt=0,fe=0);let re=pt.convert(k.format),ze=pt.convert(k.type),It;k.isData3DTexture?(Rt.setTexture3D(k,0),It=L.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Rt.setTexture2DArray(k,0),It=L.TEXTURE_2D_ARRAY):(Rt.setTexture2D(k,0),It=L.TEXTURE_2D),$.activeTexture(L.TEXTURE0),$.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,k.flipY),$.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),$.pixelStorei(L.UNPACK_ALIGNMENT,k.unpackAlignment);let Oe=$.getParameter(L.UNPACK_ROW_LENGTH),ee=$.getParameter(L.UNPACK_IMAGE_HEIGHT),pi=$.getParameter(L.UNPACK_SKIP_PIXELS),Ie=$.getParameter(L.UNPACK_SKIP_ROWS),nr=$.getParameter(L.UNPACK_SKIP_IMAGES);$.pixelStorei(L.UNPACK_ROW_LENGTH,le.width),$.pixelStorei(L.UNPACK_IMAGE_HEIGHT,le.height),$.pixelStorei(L.UNPACK_SKIP_PIXELS,Nt),$.pixelStorei(L.UNPACK_SKIP_ROWS,Ot),$.pixelStorei(L.UNPACK_SKIP_IMAGES,Zt);let $n=A.isDataArrayTexture||A.isData3DTexture,mi=k.isDataArrayTexture||k.isData3DTexture;if(A.isDepthTexture){let te=gt.get(A),be=gt.get(k),cn=gt.get(te.__renderTarget),he=gt.get(be.__renderTarget);$.bindFramebuffer(L.READ_FRAMEBUFFER,cn.__webglFramebuffer),$.bindFramebuffer(L.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let ve=0;ve<At;ve++)$n&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,gt.get(A).__webglTexture,H,Zt+ve),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,gt.get(k).__webglTexture,yt,fe+ve)),L.blitFramebuffer(Nt,Ot,Nt+zt,Ot+vt,Pt,Yt,Pt+zt,Yt+vt,L.DEPTH_BUFFER_BIT,L.NEAREST);$.bindFramebuffer(L.READ_FRAMEBUFFER,null),$.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(H!==0||A.isRenderTargetTexture||gt.has(A)){let te=gt.get(A),be=gt.get(k);$.bindFramebuffer(L.READ_FRAMEBUFFER,U),$.bindFramebuffer(L.DRAW_FRAMEBUFFER,O);for(let cn=0;cn<At;cn++)$n?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,te.__webglTexture,H,Zt+cn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,te.__webglTexture,H),mi?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,be.__webglTexture,yt,fe+cn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,be.__webglTexture,yt),H!==0?L.blitFramebuffer(Nt,Ot,Nt+zt,Ot+vt,Pt,Yt,Pt+zt,Yt+vt,L.COLOR_BUFFER_BIT,L.NEAREST):mi?L.copyTexSubImage3D(It,yt,Pt,Yt,fe+cn,Nt,Ot,zt,vt):L.copyTexSubImage2D(It,yt,Pt,Yt,Nt,Ot,zt,vt);$.bindFramebuffer(L.READ_FRAMEBUFFER,null),$.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else mi?A.isDataTexture||A.isData3DTexture?L.texSubImage3D(It,yt,Pt,Yt,fe,zt,vt,At,re,ze,le.data):k.isCompressedArrayTexture?L.compressedTexSubImage3D(It,yt,Pt,Yt,fe,le.width,le.height,At,re,le.data):L.texSubImage3D(It,yt,Pt,Yt,fe,zt,vt,At,re,ze,le):A.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,yt,Pt,Yt,zt,vt,re,ze,le.data):A.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,yt,Pt,Yt,le.width,le.height,re,le.data):L.texSubImage2D(L.TEXTURE_2D,yt,Pt,Yt,zt,vt,re,ze,le);$.pixelStorei(L.UNPACK_ROW_LENGTH,Oe),$.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ee),$.pixelStorei(L.UNPACK_SKIP_PIXELS,pi),$.pixelStorei(L.UNPACK_SKIP_ROWS,Ie),$.pixelStorei(L.UNPACK_SKIP_IMAGES,nr),yt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&L.generateMipmap(It),$.unbindTexture()},this.initRenderTarget=function(A){gt.get(A).__webglFramebuffer===void 0&&Rt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Rt.setTextureCube(A,0):A.isData3DTexture?Rt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Rt.setTexture2DArray(A,0):Rt.setTexture2D(A,0),$.unbindTexture()},this.resetState=function(){W=0,D=0,Y=null,$.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}};var ea="vec2 mcUV(vec3 n, vec3 v){ vec3 x = normalize(vec3(v.z, 0., -v.x)), y = cross(v, x); return vec2(dot(x, n), dot(y, n)) * .492 + .5; }",_0=`uniform highp sampler2D glebia; uniform vec2 rozm; uniform vec2 zakres;
float gl(vec2 u){ float d = texture2D(glebia, u).r; return zakres.x * zakres.y / (zakres.y - d * (zakres.y - zakres.x)); }
// mi\u0119kki cie\u0144, kt\xF3ry nerw rzuca na to, co pod nim le\u017Cy (liczony z g\u0142\u0119bi, wi\u0119c dzia\u0142a przy ka\u017Cdym obrocie)
float cienNerwu(float z, float px){ vec2 u = gl_FragCoord.xy / rozm; float R = clamp(5.5 / px, 1.4, 30.), s = 0.; vec2 o = vec2(-.42, .62) * R;
  for (int i = 0; i < 12; i++){ float f = float(i) + .5, a = f * 2.39996, q = sqrt(f / 12.) * R; float d = z - gl(u + (o + vec2(cos(a), sin(a)) * q) / rozm); s += smoothstep(.1, 1.6, d) * exp(-max(d, 0.) / 38.); }
  return s / 12.; }`,na={dzien:{cien:"#8D74BE",cienN:"#7A5A86",skora:"#7E5FBF",skoraSila:.62,duch:"#B79BE0",napis:"#2A1A47",linia:"#7C69A6",silaCienia:.62},noc:{cien:"#140A2C",cienN:"#0A0418",skora:"#9C7BFF",skoraSila:.55,duch:"#6E57A8",napis:"#F1EAFF",linia:"#A794D6",silaCienia:.75}};function Ul({mcap:i,motyw:t,wspolne:e,stan:n,wst:s,szklo:r=!1,barwa:o="#ffffff",cienAO:a,jasnosc:l=1}){let c=na[t];return new Ae({transparent:r,depthWrite:!0,side:rn,uniforms:{...e,mcap:{value:i},uMin:{value:new B},uSk:{value:1},cien:{value:new Ht(a||c.cien).convertLinearToSRGB()},silaC:{value:c.silaCienia},stan:{value:n},wst:{value:new Gt(...s)},barwa:{value:new Ht(o).convertLinearToSRGB().multiplyScalar(l)},cienN:{value:new Ht(c.cienN).convertLinearToSRGB()}},vertexShader:`attribute vec2 oc; attribute float ao, ob; uniform vec3 uMin; uniform float uSk; uniform sampler2D stan; uniform vec2 wst; varying vec3 vN, vV; varying float vA; varying vec4 vS;
      vec3 dek(vec2 e){ vec3 n = vec3(e, 1. - abs(e.x) - abs(e.y)); if (n.z < 0.) n.xy = (1. - abs(n.yx)) * vec2(n.x >= 0. ? 1. : -1., n.y >= 0. ? 1. : -1.); return normalize(n); }
      void main(){ vS = texture2D(stan, (vec2(mod(ob, wst.x), floor(ob / wst.x)) + .5) / wst); vec4 p = modelViewMatrix * vec4(uMin + position * uSk, 1.); vN = normalMatrix * dek(oc); vV = -p.xyz; vA = ao; gl_Position = projectionMatrix * p; if (vS.x < .004) gl_Position = vec4(2., 2., 2., 1.); }`,fragmentShader:`uniform sampler2D mcap; uniform vec3 cien, barwa, cienN; uniform float silaC, pxMm; varying vec3 vN, vV; varying float vA; varying vec4 vS; ${ea} ${_0}
      void main(){ ${r?"if (vS.x > .995) discard;":"if (vS.x <= .995) discard;"}
        vec3 n = normalize(vN), v = normalize(vV); vec3 c = texture2D(mcap, mcUV(n, v)).rgb * barwa; float z = vV.z, nv = clamp(dot(n, v), 0., 1.);
        float a = smoothstep(.04, .86, vA); c *= mix(cien, vec3(1.), mix(1., a, .92)); 
        float s = cienNerwu(z, z * pxMm); c *= mix(vec3(1.), cienN, s * silaC);
        ${r?"float f = pow(1. - nv, 2.2); gl_FragColor = vec4(c, clamp(vS.x * (.35 + 1.2 * f), 0., 1.));":"gl_FragColor = vec4(c, 1.);"} }`})}function ia({zloto:i,porcelana:t,motyw:e,wspolne:n,stan:s,wst:r,przeswit:o=!1,glebia:a=!1}){let l=na[e];return new Ae({transparent:o,depthWrite:!o,...o?{depthFunc:Zi}:{},side:rn,uniforms:{...n,zloto:{value:i},porc:{value:t},stan:{value:s},wst:{value:new Gt(...r)},duch:{value:new Ht(l.duch).convertLinearToSRGB()},noc:{value:e==="noc"?1:0}},vertexShader:`attribute vec4 nn, tt, dd; uniform sampler2D stan; uniform vec2 wst; uniform float pxMm, minPx, grub, wzrost; varying vec3 vN, vV, vT; varying vec4 vS; varying float vS0, vK, vR, vPx;
      void main(){ vS = texture2D(stan, (vec2(mod(dd.z, wst.x), floor(dd.z / wst.x)) + .5) / wst); vec4 p = modelViewMatrix * vec4(position, 1.); float px = -p.z * pxMm; vec3 n = normalize(normalMatrix * nn.xyz);
        float r = dd.x * grub * mix(1., .72, vS.z) * mix(1., 1.16, vS.y); r = max(r, minPx * px * mix(1., .6, vS.z) * (dd.x > 1.4 ? 1.25 : dd.x > .8 ? 1. : .72)) * vS.x * smoothstep(wzrost, wzrost - 90., dd.y);
        ${a?"r = max(r, px * 1.1);":""}
        p.xyz += n * r; vN = n; vV = -p.xyz; vT = normalMatrix * tt.xyz; vS0 = dd.y; vK = dd.w; vR = r / px; vPx = px; gl_Position = projectionMatrix * p; if (vS.x < .01 || dd.y > wzrost) gl_Position = vec4(2., 2., 2., 1.); }`,fragmentShader:a?"void main(){ gl_FragColor = vec4(1.); }":`uniform sampler2D zloto, porc; uniform vec3 duch; uniform float noc, impuls; varying vec3 vN, vV, vT; varying vec4 vS; varying float vS0, vK, vR, vPx; ${ea}
      void main(){ vec3 n = normalize(vN), v = normalize(vV), t = normalize(vT), b = cross(t, n);
        float blisko = smoothstep(3.2, 9., vR), k = vK * 6.28318;                                   // p\u0119czki w\u0142\xF3kien: dopiero z bliska
        float w = sin(k * 7. + vS0 * .035) * .55 + sin(k * 13. - vS0 * .05 + 1.7) * .3 + sin(k * 23. + vS0 * .02) * .15; float dw = cos(k * 7. + vS0 * .035) * .55 + cos(k * 13. - vS0 * .05 + 1.7) * .45 + cos(k * 23. + vS0 * .02) * .4;
        n = normalize(n + b * dw * .30 * blisko); n = normalize(mix(n, normalize(v + vec3(-.12, .22, 0.)), smoothstep(1.7, .7, vR) * .75));   // bardzo cienkie nitki: r\xF3wny kolor zamiast migotania
        vec3 z = texture2D(zloto, mcUV(n, v)).rgb, p = texture2D(porc, mcUV(n, v)).rgb;
        z *= 1. - .16 * blisko * (.5 - .5 * w); z += .045 * blisko * smoothstep(.2, 1., sin(vS0 * .55 + sin(k * 3. + vS0 * .04) * 1.6 + sin(vS0 * .13) * 2.));   // poprzeczny po\u0142ysk jedwabiu
        float nv = clamp(dot(normalize(vN), v), 0., 1.); z *= mix(1., mix(.62, .9, noc), pow(1. - nv, 2.6));                 // ciemniejszy brzeg trzyma nerw na jasnym tle
        p = mix(p, duch, noc > .5 ? .55 : .42);
        vec3 c = mix(z, p, vS.z); float fi = exp(-pow((vS0 - impuls) / 26., 2.)) * vS.y; c = mix(c, vec3(1., .98, .88), fi * .85);
        ${o?"gl_FragColor = vec4(mix(c, duch, .55), mix(.20, .46, vS.y) * (1. - vS.z * .7));":"gl_FragColor = vec4(c, 1.);"} }`})}function Jh({szklo:i,motyw:t,wspolne:e}){let n=na[t];return new Ae({transparent:!0,depthWrite:!1,side:rn,blending:oi,uniforms:{...e,szklo:{value:i},uMin:{value:new B},uSk:{value:1},barwa:{value:new Ht(n.skora).convertLinearToSRGB()},sila:{value:n.skoraSila},noc:{value:t==="noc"?1:0}},vertexShader:`attribute vec2 oc; uniform vec3 uMin; uniform float uSk; varying vec3 vN, vV;
      vec3 dek(vec2 e){ vec3 n = vec3(e, 1. - abs(e.x) - abs(e.y)); if (n.z < 0.) n.xy = (1. - abs(n.yx)) * vec2(n.x >= 0. ? 1. : -1., n.y >= 0. ? 1. : -1.); return normalize(n); }
      void main(){ vec4 p = modelViewMatrix * vec4(uMin + position * uSk, 1.); vN = normalMatrix * dek(oc); vV = -p.xyz; gl_Position = projectionMatrix * p; }`,fragmentShader:`uniform sampler2D szklo; uniform vec3 barwa; uniform float sila, noc, skoraK; varying vec3 vN, vV; ${ea}
      void main(){ vec3 n = normalize(vN), v = normalize(vV); float nv = clamp(dot(n, v), 0., 1.), f = pow(1. - nv, 2.4), g = pow(1. - nv, 9.);
        vec3 s = texture2D(szklo, mcUV(n, v)).rgb; float bl = smoothstep(.78, 1., dot(s, vec3(.3, .5, .2)));
        float a = (f * .62 + g * .35 + .035) * sila; vec3 c = mix(barwa, vec3(1.), noc > .5 ? bl * .5 : bl * .85); a = max(a, bl * mix(.22, .12, noc));
        gl_FragColor = vec4(c, a * skoraK); }`})}function Kh({wspolne:i,szklo:t}){return new Ae({transparent:!0,depthWrite:!1,uniforms:{...i,szklo:{value:t},uMin:{value:new B},uSk:{value:1},kr:{value:0},wypel:{value:.22},barwa:{value:new Ht("#2C6BC9").convertLinearToSRGB()}},vertexShader:`attribute vec2 oc; attribute float waga; uniform vec3 uMin; uniform float uSk; varying vec3 vN, vV; varying float vW;
      vec3 dek(vec2 e){ vec3 n = vec3(e, 1. - abs(e.x) - abs(e.y)); if (n.z < 0.) n.xy = (1. - abs(n.yx)) * vec2(n.x >= 0. ? 1. : -1., n.y >= 0. ? 1. : -1.); return normalize(n); }
      void main(){ vec4 p = modelViewMatrix * vec4(uMin + position * uSk, 1.); vN = normalMatrix * dek(oc); vV = -p.xyz; vW = waga; gl_Position = projectionMatrix * p; }`,fragmentShader:`uniform sampler2D szklo; uniform vec3 barwa; uniform float kr, wypel; varying vec3 vN, vV; varying float vW; ${ea}
      void main(){ vec3 n = normalize(vN), v = normalize(vV); float nv = clamp(dot(n, v), 0., 1.), w = smoothstep(.44, .56, vW), b = 1. - smoothstep(.0, .11, abs(vW - .5)); if (w + b < .01) discard;
        vec3 s = texture2D(szklo, mcUV(n, v)).rgb; float bl = smoothstep(.8, 1., dot(s, vec3(.3, .5, .2))); vec3 c = mix(barwa, vec3(1.), max(bl * .5 * w, 0.)); float a = w * wypel * (.42 + .5 * pow(1. - nv, 1.8)) + b * mix(.62, .85, wypel) + w * bl * .12; gl_FragColor = vec4(c, clamp(a, 0., .9) * kr); }`})}function Qh({wspolne:i,stan:t,wst:e}){return new Ae({uniforms:{...i,stan:{value:t},wst:{value:new Gt(...e)},uMin:{value:new B},uSk:{value:1}},vertexShader:"attribute float ob; uniform vec3 uMin; uniform float uSk; uniform sampler2D stan; uniform vec2 wst; varying float vZ; void main(){ vec4 S = texture2D(stan, (vec2(mod(ob, wst.x), floor(ob / wst.x)) + .5) / wst); vec4 p = modelViewMatrix * vec4(uMin + position * uSk, 1.); vZ = -p.z; gl_Position = projectionMatrix * p; if (S.x < .8) gl_Position = vec4(2., 2., 2., 1.); }",fragmentShader:"varying float vZ; void main(){ float v = clamp(vZ / 8192., 0., .9999) * 255.; float a = floor(v), b = floor(fract(v) * 255.); gl_FragColor = vec4(a / 255., b / 255., 0., 1.); }"})}function tu(i){let t=i.e,e=t.length,n=y=>y.r[0]>1.8?9:y.r[0]>.85?7:5,s=0,r=0;for(let y of t){let C=n(y);s+=y.n*(C+1)+1,r+=(y.n-1)*C*2+C}let o=new Float32Array(s*3),a=new Int8Array(s*4),l=new Int8Array(s*4),c=new Float32Array(s*4),h=new Uint32Array(r*3),p=0,d=0,g=new B,x=new B,_=new B,f=new B,u=new B,M=new B;for(let y of t)y.s0=y.od?t[y.od[0]].s0+y.od[1]*t[y.od[0]].dl:0;for(let y of t){let C=n(y),R=O=>f.fromArray(i.P,(y.o+O)*3).clone(),P=p,F=null;for(let O=0;O<y.n;O++){let W=R(O),D=R(Math.max(0,O-1)),Y=R(Math.min(y.n-1,O+1));g.copy(Y).sub(D).normalize(),F?x.copy(F).addScaledVector(g,-F.dot(g)).normalize():(x.set(Math.abs(g.x)>.8?0:1,0,Math.abs(g.x)>.8?1:0),x.addScaledVector(g,-x.dot(g)).normalize()),F=x.clone(),_.crossVectors(g,x);let X=i.U[y.o+O]/65535,et=y.r[0]+(y.r[1]-y.r[0])*Math.pow(X,.8),ct=y.r[2]?Math.exp(-X*y.dl/9):0,ut=et+((y.r[2]||0)-et)*ct;for(let _t=0;_t<=C;_t++){let q=_t/C*Math.PI*2,ht=Math.cos(q),xt=Math.sin(q);o.set([W.x,W.y,W.z],p*3),a.set([(x.x*ht+_.x*xt)*127,(x.y*ht+_.y*xt)*127,(x.z*ht+_.z*xt)*127,0],p*4),l.set([g.x*127,g.y*127,g.z*127,0],p*4),c.set([ut,y.s0+X*y.dl,y.nr,_t/C],p*4),p++}}let I=R(y.n-1);o.set([I.x,I.y,I.z],p*3),a.set([g.x*127,g.y*127,g.z*127,127],p*4),l.set([g.x*127,g.y*127,g.z*127,0],p*4),c.set([y.r[1],y.s0+y.dl,y.nr,0],p*4);let U=p++;y.t0=d;for(let O=0;O<y.n-1;O++)for(let W=0;W<C;W++){let D=P+O*(C+1)+W,Y=D+C+1;h.set([D,D+1,Y,D+1,Y+1,Y],d),d+=6}for(let O=0;O<C;O++){let W=P+(y.n-1)*(C+1)+O;h.set([W,W+1,U],d),d+=3}y.t1=d}let b=new Ce;b.setAttribute("position",new ie(o,3)),b.setAttribute("nn",new ie(a,4,!0)),b.setAttribute("tt",new ie(l,4,!0)),b.setAttribute("dd",new ie(c,4)),b.setIndex(new ie(h,1)),b.computeBoundingSphere();let E=64,S=Math.ceil(e/E),w=new Float32Array(E*S*4);for(let y=0;y<e;y++)w.set([1,0,0,1],y*4);let m=new ni(w,E,S,He,De);return m.minFilter=m.magFilter=oe,m.needsUpdate=!0,{g:b,st:w,tex:m,wym:[E,S],tr:r}}var x0=new Ls,eu=i=>new Promise((t,e)=>x0.load(i,n=>{n.colorSpace=xn,n.generateMipmaps=!1,n.minFilter=n.magFilter=Ee,t(n)},void 0,e)),sa=class{constructor(t,{motyw:e="dzien",mc:n,dpr:s}={}){this.el=t,this.motyw=e,this.mc=n;let r=this.g=new Ko({antialias:!0,alpha:!0,premultipliedAlpha:!0,powerPreference:"high-performance"});r.outputColorSpace=Mi,r.autoClear=!1,r.setClearColor(0,0),r.info.autoReset=!1,this.dprMax=s||Math.min(devicePixelRatio||1,2),this.dprRuch=Math.min(this.dprMax,Math.max(1,this.dprMax*.62)),t.appendChild(r.domElement),r.domElement.className="plotno",this.sc=new wi,this.sc3=new wi,this.root=new mn,this.root.rotation.x=-Math.PI/2,this.root.updateMatrixWorld(!0),this.sc.add(this.root),this.kam=new Be(20,1,40,14e3),this.rt=new Le(4,4,{depthBuffer:!0}),this.rt.depthTexture=new gn(4,4,tn),this.wsp={glebia:{value:this.rt.depthTexture},rozm:{value:new Gt(1,1)},zakres:{value:new Gt(40,14e3)},pxMm:{value:1},minPx:{value:.8},grub:{value:1},skoraK:{value:1},wzrost:{value:1e5},impuls:{value:-1e4}},this.sc4=new wi,this.rt2=new Le(320,200),this.k={cx:0,cy:10,cz:850,az:-14,el:4,d:4700},this.kc={...this.k},this.prz={x:0,y:0},this.brud=!0,this.sluch=[],this.anim=new Set,this.w=this.h=1,this.paczki={},new ResizeObserver(()=>this.rozmiar()).observe(t),this.rozmiar(),this.petla=this.petla.bind(this),requestAnimationFrame(this.petla)}rozmiar(){let t=this.el.getBoundingClientRect();!t.width||!t.height||(this.w=t.width,this.h=t.height,this.ustDpr(this.dpr||this.dprMax))}ustDpr(t){this.dpr=t,this.g.setPixelRatio(t),this.g.setSize(this.w,this.h);let e=Math.max(2,Math.round(this.w*t/2)),n=Math.max(2,Math.round(this.h*t/2));this.rt.setSize(e,n),this.wsp.rozm.value.set(this.w*t,this.h*t),this.odrysuj()}odrysuj(){this.brud=!0}bryly(t,e,{mcap:n="porcelana",skora:s=!1,tylkoSzklo:r=!1,barwa:o,cienAO:a,jasnosc:l=1,zaslania:c=!1}={}){let h=new Ce;h.setAttribute("position",new ie(e.poz,3,!0)),h.setAttribute("oc",new ie(e.nor,2,!0)),h.setAttribute("ao",new ie(e.ao,1,!0)),h.setIndex(new ie(e.idx.slice(),1));let p=new Float32Array(e.n);e.o.forEach((b,E)=>p.fill(E,b.v[0],b.v[0]+b.v[1])),h.setAttribute("ob",new ie(p,1));let d=e.o.length,g=32,x=Math.ceil(d/g),_=new Float32Array(g*x*4);for(let b=0;b<d;b++)_.set([1,0,0,0],b*4);let f=new ni(_,g,x,He,De);f.minFilter=f.magFilter=oe,f.needsUpdate=!0;let u={p:e,st:_,tex:f,siatki:[]};this.paczki[t]=u;let M=(b,E,S=h)=>{b.uniforms.uMin.value.fromArray(e.min),b.uniforms.uSk.value=e.skala;let w=new Re(S,b);return w.frustumCulled=!1,w.renderOrder=E,this.root.add(w),u.siatki.push(w),w};if(s){let b=Jh({szklo:this.mc.ametyst,motyw:this.motyw,wspolne:this.wsp}),E=b.clone();E.uniforms=b.uniforms,E.colorWrite=!1,E.depthWrite=!0,E.blending=qn,u.przed=M(E,20),M(b,21)}else{let b={mcap:this.mc[n],motyw:this.motyw,wspolne:this.wsp,stan:f,wst:[g,x],barwa:o,cienAO:a,jasnosc:l},E=new Ce;for(let S of["position","oc","ao","ob"])E.setAttribute(S,h.getAttribute(S));if(E.setIndex(new ie(new Uint32Array(e.idx.length),1)),r||(u.pel=M(Ul(b),1)),u.szkl=M(Ul({...b,szklo:!0}),12,E),u.szkl.visible=!1,c){let S=new Ce;for(let C of["position","ob"])S.setAttribute(C,h.getAttribute(C));S.setIndex(new ie(e.idx,1));let w=Qh(b),m=new Re(S,w),y=new mn;w.uniforms.uMin.value.fromArray(e.min),w.uniforms.uSk.value=e.skala,m.frustumCulled=!1,y.rotation.x=-Math.PI/2,y.add(m),this.sc4.add(y)}}return this.odrysuj(),u}nerwy(t){let e=this.N=tu(t);e.D=t;let n={zloto:this.mc.zloto,porcelana:this.mc.porcelana,motyw:this.motyw,wspolne:this.wsp,stan:e.tex,wst:e.wym},s=(r,o,a)=>{let l=new Re(e.g,r);if(l.frustumCulled=!1,l.renderOrder=o,a){let c=new mn;c.rotation.x=-Math.PI/2,c.add(l),a.add(c)}else this.root.add(l);return l};return e.s=s(ia(n),2),e.x=s(ia({...n,przeswit:!0}),6),e.g3=s(ia({...n,glebia:!0}),0,this.sc3),this.odrysuj(),e}pola(t,e){let n=new Ce;n.setAttribute("position",new ie(t.poz,3,!0)),n.setAttribute("oc",new ie(t.nor,2,!0)),n.setIndex(new ie(t.idx,1));let s=new Float32Array(t.n),r=new ie(s,1);n.setAttribute("waga",r);let o=Kh({wspolne:this.wsp,szklo:this.mc.ametyst});o.uniforms.uMin.value.fromArray(t.min),o.uniforms.uSk.value=t.skala;let a=new Re(n,o);a.frustumCulled=!1,a.renderOrder=23,a.visible=!1,this.root.add(a);let l=t.idx;this.pole={s:a,m:o,ustaw:c=>{let h=new Uint8Array(256);c.forEach(g=>h[g]=1);let p=Float32Array.from(e,g=>h[g]),d=new Float32Array(t.n);for(let g=0;g<9;g++){let x=new Float32Array(t.n);d.fill(0);for(let _=0;_<l.length;_+=3){let f=l[_],u=l[_+1],M=l[_+2],b=p[f]+p[u]+p[M];x[f]+=b,x[u]+=b,x[M]+=b,d[f]+=3,d[u]+=3,d[M]+=3}for(let _=0;_<t.n;_++)x[_]=d[_]?x[_]/d[_]:p[_];p=x}s.set(p),r.needsUpdate=!0}}}wartosc(t,e,n=500,s){let r=t.value,o=performance.now(),a=l=>{let c=Math.min(1,(l-o)/n),h=c*c*(3-2*c);return t.value=r+(e-r)*h,c>=1&&s&&s(),c<1};return this.anim.add(a),this.odrysuj(),a}mapaGlebi(){let t=this.g,e=320,n=200,s=new Uint8Array(e*n*4);this.ustawKamere(),t.setRenderTarget(this.rt2);let r=t.getClearColor(new Ht),o=t.getClearAlpha();return t.setClearColor(0,0),t.clear(),t.render(this.sc4,this.kam),t.readRenderTargetPixels(this.rt2,0,0,e,n,s),t.setRenderTarget(null),t.setClearColor(r,o),(a,l)=>{let c=Math.floor(a/this.w*e),h=Math.floor((1-l/this.h)*n);if(c<0||h<0||c>=e||h>=n)return 1/0;let p=(h*e+c)*4;return s[p+3]?(s[p]+s[p+1]/255)/255*8192:1/0}}krycie(t,e){let n=this.paczki[t];if(!n)return;let s=0,r=0,o=n.p.idx,a=n.pel&&n.pel.geometry.index,l=n.szkl&&n.szkl.geometry.index;n.p.o.forEach((c,h)=>{let p=e(c),d=c.t[0]*3,g=d+c.t[1]*3;n.st[h*4]=p,!(p<=.003)&&(p>=.996&&a?(a.array.set(o.subarray(d,g),s),s+=g-d):l&&(l.array.set(o.subarray(d,g),r),r+=g-d))}),n.tex.needsUpdate=!0,a&&(a.needsUpdate=!0,n.pel.geometry.setDrawRange(0,s),n.pel.visible=s>0),l&&(l.needsUpdate=!0,n.szkl.geometry.setDrawRange(0,r),n.szkl.visible=r>0),this.odrysuj()}stanNerwow(t,e=0){let n=this.N,s=new Float32Array(n.st.length);if(n.D.e.forEach((a,l)=>{let c=t(a);s.set([c[0],c[1],c[2],1],l*4)}),!e){n.st.set(s),n.tex.needsUpdate=!0,this.odrysuj();return}let r=n.st.slice(),o=performance.now();this.anim.delete(this.aN),this.aN=a=>{let l=Math.min(1,(a-o)/e),c=l*l*(3-2*l);for(let h=0;h<s.length;h++)n.st[h]=r[h]+(s[h]-r[h])*c;return n.tex.needsUpdate=!0,l<1},this.anim.add(this.aN),this.odrysuj()}lec(t,e=900){let n={...this.k},s=performance.now();Object.assign(this.kc,this.k,t);let r=this.kc.az-n.az;r=((r+180)%360+360)%360-180;let o={...this.kc,az:n.az+r};if(this.anim.delete(this.aK),!e){Object.assign(this.k,this.kc),this.odrysuj();return}this.aK=a=>{let l=Math.min(1,(a-s)/e),c=l<.5?4*l*l*l:1-Math.pow(-2*l+2,3)/2;for(let h of["cx","cy","cz","az","el"])this.k[h]=n[h]+(o[h]-n[h])*c;return this.k.d=Math.exp(Math.log(n.d)+(Math.log(o.d)-Math.log(n.d))*c),l<1},this.anim.add(this.aK),this.odrysuj()}ustawKamere(){let{cx:t,cy:e,cz:n,az:s,el:r,d:o}=this.k,a=s*Math.PI/180,l=r*Math.PI/180,c=this.cel=new B(t,n,-e),h=this.kam;h.aspect=this.w/this.h,h.position.set(c.x+o*Math.sin(a)*Math.cos(l),c.y+o*Math.sin(l),c.z+o*Math.cos(a)*Math.cos(l)),h.lookAt(c),h.near=Math.max(8,o*.12),h.far=o+2600,h.setViewOffset(this.w,this.h,-this.prz.x*this.w,this.prz.y*this.h,this.w,this.h),h.updateProjectionMatrix(),h.updateMatrixWorld(!0),this.wsp.zakres.value.set(h.near,h.far),this.wsp.pxMm.value=2*Math.tan(h.fov*Math.PI/360)/(this.h*this.dpr),this.mmPx=o*2*Math.tan(h.fov*Math.PI/360)/this.h}rysuj(){let t=this.g;this.ustawKamere(),t.info.reset(),this.N&&(this.wsp.glebia.value=null,t.setRenderTarget(this.rt),t.clear(!0,!0,!1),t.render(this.sc3,this.kam),this.wsp.glebia.value=this.rt.depthTexture),t.setRenderTarget(null),t.clear(!0,!0,!1),t.render(this.sc,this.kam),this.klatek=(this.klatek||0)+1;for(let e of this.sluch)e(this)}petla(t){requestAnimationFrame(this.petla);for(let n of[...this.anim])this.brud=!0,n(t)||this.anim.delete(n);if(!this.brud){this.dpr<this.dprMax&&t-this.tR>130&&(this.ustDpr(this.dprMax),this.brud=!1,this.rysuj());return}this.brud=!1;let e=t-(this.tR||0);e<90&&this.dpr===this.dprMax&&this.dprMax>this.dprRuch?(this.srk=(this.srk||e)*.8+e*.2,this.srk>20&&this.ustDpr(this.dprRuch)):e>130&&(this.srk=0),this.brud=!1,this.tR=t,this.rysuj()}rzut(t,e,n){let s=new B(t,n,-e),r=s.clone().applyMatrix4(this.kam.matrixWorldInverse).z;return s.project(this.kam),[(s.x*.5+.5)*this.w,(-s.y*.5+.5)*this.h,-r]}};var y0=i=>{let t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e};async function ra(i){return new Response(new Blob([y0(i)]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}async function hs(i){let t=await ra(i.z),e=i.n,n=new Uint16Array(t,0,e*3),s=new Int8Array(t,e*6,e*2),r=new Uint8Array(t,e*8,e),o=e*9;return o+=(4-o%4)%4,{...i,poz:n,nor:s,ao:r,idx:new Uint32Array(t,o,i.t*3)}}async function nu(i){let t=await ra(i.z),e=new Int32Array(t,0,i.n*3),n=new Uint16Array(t,i.n*12,i.n),s=new Float32Array(i.n*3);for(let r=0;r<e.length;r++)s[r]=e[r]/20;return{P:s,U:n,nazwy:i.nazwy,e:i.e.map(([r,o,a,l,c,h,p,d,g],x)=>({nr:x,i:r,s:o,p:a,od:l,gal:c,r:h,dl:p,o:d,n:g,g:i.nazwy[r][2]}))}}function iu(i,t,{klik:e,ruch:n,dMin:s=260,dMax:r=5600}={}){let o=new Map,a=0,l=0,c=0,h=0,p=0,d=0,g=0,x=null,_=null,f=0,u=(m,y)=>{let C=180/Math.max(520,Math.min(i.w,i.h)*1.15);i.k.az-=m*C,i.k.el=Math.max(-75,Math.min(80,i.k.el+y*C)),i.odrysuj()},M=(m,y)=>{let C=i.mmPx||1,R=i.k.az*Math.PI/180,P=i.k.el*Math.PI/180;i.k.cx-=m*C*Math.cos(R),i.k.cy-=m*C*Math.sin(R),i.k.cz+=y*C*Math.cos(P),i.odrysuj()},b=(m,y,C)=>{let R=Math.max(s,Math.min(r,i.k.d*m)),P=R/i.k.d,F=i.mmPx||1,I=i.k.az*Math.PI/180,U=(y-i.w*(.5+i.prz.x))*F*(1-P),O=(C-i.h*(.5-i.prz.y))*F*(1-P);i.k.cx+=U*Math.cos(I),i.k.cy+=U*Math.sin(I),i.k.cz-=O,i.k.d=R,i.odrysuj()};t.style.touchAction="none";let E=()=>{i.anim.delete(i.aK),i.anim.delete(S)},S=m=>{let y=Math.min(40,m-(S.t||m));S.t=m;let C=Math.exp(-y/260);return p*=C,d*=C,u(p*y,d*y),Math.hypot(p,d)>.012};t.addEventListener("pointerdown",m=>{t.setPointerCapture?.(m.pointerId),o.set(m.pointerId,[m.clientX,m.clientY]),E(),o.size===1?(a=performance.now(),l=m.clientX,c=m.clientY,h=0,p=d=0,g=a):_=null}),t.addEventListener("pointermove",m=>{if(!o.has(m.pointerId))return;let y=o.get(m.pointerId),C=[m.clientX,m.clientY],R=C[0]-y[0],P=C[1]-y[1];if(o.set(m.pointerId,C),o.size===1){if(h=Math.max(h,Math.hypot(C[0]-l,C[1]-c)),h<6)return;if(m.buttons===2||m.shiftKey)M(R,P);else{u(R,P);let F=performance.now(),I=Math.max(4,F-g);g=F,p=p*.6+R/I*.4,d=d*.6+P/I*.4}n&&n()}else if(o.size===2){h=99;let[F,I]=[...o.values()],U=Math.hypot(F[0]-I[0],F[1]-I[1]),O=[(F[0]+I[0])/2,(F[1]+I[1])/2];_&&(b(_.d/U,O[0],O[1]),M(O[0]-_.m[0],O[1]-_.m[1])),_={d:U,m:O},n&&n()}});let w=m=>{if(!o.delete(m.pointerId))return;_=null;let y=performance.now();if(o.size===0)if(h<6&&y-a<420)if(x&&y-x.t<300&&Math.hypot(x.x-m.clientX,x.y-m.clientY)<30)b(.62,m.clientX,m.clientY),x=null;else{x={t:y,x:m.clientX,y:m.clientY};let C=t.getBoundingClientRect();e&&e(m.clientX-C.left,m.clientY-C.top)}else y-g<60&&Math.hypot(p,d)>.05&&(S.t=0,i.anim.add(S),i.odrysuj())};return t.addEventListener("pointerup",w),t.addEventListener("pointercancel",m=>{o.delete(m.pointerId),_=null}),t.addEventListener("contextmenu",m=>m.preventDefault()),t.addEventListener("wheel",m=>{m.preventDefault(),E(),b(Math.exp(m.deltaY*.0012),m.clientX,m.clientY),n&&n()},{passive:!1}),{zoom:b,stop:E}}var su="http://www.w3.org/2000/svg",oa=class{constructor(t,e,{klik:n}={}){this.S=t,this.klik=n,this.w=document.createElement("div"),this.w.className="podpisy",this.svg=document.createElementNS(su,"svg"),this.w.append(this.svg),e.append(this.w),this.E=new Map,this.lista=[],this.prawy=0,t.sluch.push(()=>this.ustaw())}pokaz(t){this.lista=t;let e=new Set(t.map(n=>n.id));for(let[n,s]of this.E)e.has(n)||(s.b.classList.add("znika"),s.g.classList.add("znika"),this.E.delete(n),setTimeout(()=>{s.b.remove(),s.g.remove()},260));for(let n of t){let s=this.E.get(n.id);if(!s){let r=document.createElement("button");r.className="podpis "+(n.kl||""),r.innerHTML=`<span>${n.t}</span>`+(n.la?`<i lang="la">${n.la}</i>`:""),r.addEventListener("click",()=>this.klik&&this.klik(n.id,n));let o=document.createElementNS(su,"g");o.setAttribute("class","odn "+(n.kl||"")),o.innerHTML='<path class="t"/><path/><circle r="4"/>',this.svg.append(o),this.w.append(r),s={b:r,g:o,y:null},this.E.set(n.id,s)}s.l=n,s.szer=s.b.offsetWidth,s.wys=s.b.offsetHeight}this.ustaw(!0)}ustaw(){let t=this.S,e=t.w-this.prawy,n=[[],[]],s=t.w<700,r=s?10:26;if(!this.lista.length)return;let o=t.w*(.5+t.prz.x);for(let l of this.lista){let c=this.E.get(l.id);if(!c)continue;let h=t.rzut(...l.p);c.a=h;let p=h[0]<4||h[0]>e-4||h[1]<4||h[1]>t.h-4;if(c.b.classList.toggle("poza",p),c.g.classList.toggle("poza",p),p)continue;let d=l.s?0:t.rzut(0,l.p[1],l.p[2])[0];n[(l.s||0)<0||!l.s&&h[0]<d-4?0:1].push(c)}let a=s?5:7;n[1].length>a&&!this.lista[0].s&&(n[1].sort((l,c)=>l.a[0]-c.a[0]),n[0].push(...n[1].splice(0,n[1].length-a)));for(let l of[0,1]){let c=n[l].sort((x,_)=>x.a[1]-_.a[1]),h=s?5:9;if(!c.length)continue;let p=0,d=c.map(x=>Math.max(this.gora||84,Math.min(t.h-30,x.a[1])));for(let x=0;x<24;x++)for(let _=1;_<c.length;_++){let f=(c[_].wys+c[_-1].wys)/2+h,u=d[_]-d[_-1];if(u<f){let M=(f-u)/2;d[_-1]-=M,d[_]+=M}d[0]<(this.gora||84)&&(d[0]=this.gora||84)}let g=this.kol?this.kol(l,e,c):l?e-r:r;c.forEach((x,_)=>{let f=this.kol?g:l?g-x.szer:g,u=d[_];x.b.style.transform=`translate(${Math.round(this.kol&&!l?f-x.szer:f)}px, ${Math.round(u-x.wys/2)}px)`,x.b.classList.toggle("lewy",!l&&!!this.kol);let M=this.kol?l?f-8:f+8:l?f-8:f+x.szer+8,b=M+(l?-16:16),E=`M${M} ${u}H${b}L${x.a[0].toFixed(1)} ${x.a[1].toFixed(1)}`;for(let S of x.g.children)S.tagName==="path"?S.setAttribute("d",E):(S.setAttribute("cx",x.a[0].toFixed(1)),S.setAttribute("cy",x.a[1].toFixed(1)))})}}};var st=(i,t={},...e)=>{let n=document.createElement(i);for(let s in t)s==="class"?n.className=t[s]:s.startsWith("on")?n.addEventListener(s.slice(2),t[s]):s==="html"?n.innerHTML=t[s]:t[s]!=null&&t[s]!==!1&&n.setAttribute(s,t[s]===!0?"":t[s]);for(let s of e.flat())s!=null&&s!==!1&&n.append(s.nodeType?s:document.createTextNode(s));return n},v0={wroc:'<path d="M15 4.5 7.5 12l7.5 7.5"/>',szukaj:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/>',zamknij:'<path d="M6 6l12 12M18 6 6 18"/>',postac:'<circle cx="12" cy="4.6" r="2.4"/><path d="M12 9v6M7 10.5c2-.9 3.3-1.4 5-1.4s3 .5 5 1.4M9.3 21 12 15l2.7 6"/>',nozyczki:'<circle cx="6" cy="6.5" r="2.7"/><circle cx="6" cy="17.5" r="2.7"/><path d="M8.3 8 20 17M8.3 16 20 7"/>',schemat:'<path d="M3 6c5 0 5 6 9 6s4-6 9-6M3 18c5 0 5-6 9-6s4 6 9 6"/>',spis:'<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>',oko:'<path d="M4 12h16"/>',dalej:'<path d="m9 5 7 7-7 7"/>',warstwy:'<path d="M12 4 3.5 8.5 12 13l8.5-4.5zM3.5 13 12 17.5 20.5 13"/>',wyzej:'<path d="m5 14.500 7-7 7 7"/>',nizej:'<path d="m5 9.500 7 7 7-7"/>',impuls:'<path d="M3 12h5l2.500-6 4 12 2.500-6h4"/>',calosc:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'},We=i=>{let t=document.createElementNS("http://www.w3.org/2000/svg","svg");return t.setAttribute("viewBox","0 0 24 24"),t.setAttribute("class","ik"),t.setAttribute("aria-hidden","true"),t.innerHTML=v0[i],t},Ri={ruch:'<svg class="znak" viewBox="0 0 26 26"><path d="M13 1.5c5 4.6 6.4 8 6.4 11.5S18 19.9 13 24.500C8 19.900 6.600 16.500 6.600 13S8 6.100 13 1.500Z" fill="#D9486F" stroke="#8A1839" stroke-width="1.100"/><path d="M13 4c-2.300 4-2.300 14 0 18M13 4c2.300 4 2.300 14 0 18" stroke="#FBC4D1" stroke-width="1" fill="none" opacity=".85"/></svg>',czucie:'<svg class="znak" viewBox="0 0 26 26"><path d="M2.500 9.500q5.200-4 10.500 0t10.500 0V18q-5.200 4-10.500 0T2.500 18Z" fill="#4384DC" stroke="#194690" stroke-width="1.100"/><path d="M4.500 13q4.200-3.200 8.500 0t8.500 0" stroke="#C9DEFA" stroke-width="1.200" fill="none"/></svg>',galaz:'<svg class="znak" viewBox="0 0 26 26"><path d="M3 13h7c5 0 5-7 13-7M10 13c5 0 5 7 13 7" fill="none" stroke="#9A640F" stroke-width="4.600" stroke-linecap="round"/><path d="M3 13h7c5 0 5-7 13-7M10 13c5 0 5 7 13 7" fill="none" stroke="#F1BE4C" stroke-width="2.700" stroke-linecap="round"/></svg>',gruczol:'<svg class="znak" viewBox="0 0 26 26"><path d="M13 2.500c4.500 6 7 9.200 7 13a7 7 0 0 1-14 0c0-3.800 2.500-7 7-13Z" fill="#F08C2E" stroke="#9A4C08" stroke-width="1.100"/><path d="M9.500 15.500a3.600 3.600 0 0 0 2.600 3.500" stroke="#FFE6CC" stroke-width="1.500" fill="none" stroke-linecap="round"/></svg>',trasa:'<svg class="znak" viewBox="0 0 26 26"><path d="M6 21c0-7 14-4 14-10 0-3.500-2.800-6-6-6" fill="none" stroke="#8E7BB5" stroke-width="2.200" stroke-dasharray="1 4.200" stroke-linecap="round"/><circle cx="6" cy="21" r="3" fill="#F1BE4C" stroke="#9A640F"/><circle cx="13" cy="5" r="3" fill="#F1BE4C" stroke="#9A640F"/></svg>',brak:'<svg class="znak" viewBox="0 0 26 26"><path d="M2 13h7M17 13h7" stroke="#8E7BB5" stroke-width="4" stroke-linecap="round"/><path d="m10.500 8 1.500 10M15.500 8 14 18" stroke="#8E7BB5" stroke-width="1.400" stroke-linecap="round"/></svg>'};function on({tytul:i,la:t,wroc:e,prawe:n=[]}){return st("header",{class:"gora"},st("button",{class:"guzik sam szklo","aria-label":"Wr\xF3\u0107",onclick:e},We("wroc")),st("div",{class:"tytul-ekranu"},st("h1",{},i),t&&st("p",{lang:"la"},t)),n)}var an=(i,t,e,n={})=>st("button",{class:"guzik szklo"+(t?"":" sam"),onclick:e,...n},We(i),t);var Dn={calosc:{n:"Ca\u0142a posta\u0107",k:{cx:0,cy:10,cz:836,d:5420,az:0,el:2}},"splot-ramienny":{n:"Splot ramienny",la:"plexus brachialis",k:{cx:118,cy:8,cz:1372,d:1010,az:14,el:3},sch:"splot",gr:["kg"],nerwy:["n-mskorny","n-posrodkowy","n-promieniowy","n-lokciowy","n-pachowy","n-nadlop","n-piers-dl","sr-pien-g","sr-pien-s","sr-pien-d","n-piers-b","n-piers-grzb","n-sk-prz-przed","n-grzb-lop"]},"nerwy-reki":{n:"Nerwy ko\u0144czyny g\xF3rnej",k:{cx:232,cy:5,cz:1060,d:2350,az:10,el:2},sch:"splot",gr:["kg"],nerwy:["n-posrodkowy","n-lokciowy","n-promieniowy","n-mskorny","n-mskorny-s","n-sk-prz-przed","n-promieniowy-p","n-posrodkowy-mk"]},glowa:{n:"Nerwy czaszkowe",la:"nervi craniales",k:{cx:6,cy:-4,cz:1592,d:930,az:66,el:4},sch:"vii",gr:["glowa"],kol:[.24,.74],nerwy:["n7","n5-3-zeb","n5-2","n5-1","n5-3-jez","n10","n11","n12","n9","n2","n5"]},mozgowie:{n:"M\xF3zgowie",la:"encephalon",k:{cx:0,cy:8,cz:1628,d:760,az:66,el:8},gr:[]},tulow:{n:"Nerwy mi\u0119dzy\u017Cebrowe",la:"nervi intercostales",k:{cx:0,cy:0,cz:1290,d:1560,az:-24,el:4},gr:["tulow"],nerwy:["nn-miedzyzebr","pien-wsp","korz-brz","korz-grz"]},wspolczulny:{n:"Pie\u0144 wsp\xF3\u0142czulny",la:"truncus sympathicus",k:{cx:0,cy:20,cz:1240,d:1150,az:-26,el:5},gr:["tulow"],nerwy:["pien-wsp","nn-wsp","nn-miedzyzebr","korz-brz","korz-grz"]},ledzwie:{n:"Splot l\u0119d\u017Awiowo-krzy\u017Cowy",la:"plexus lumbosacralis",k:{cx:24,cy:0,cz:950,d:1180,az:8,el:6},gr:["kd"],nerwy:["n-udowy","n-zaslonowy","n-sk-b-uda","n-bp","n-bpach","n-pu","n-kulszowy","n-sromowy","n-posl-g"]},noga:{n:"Nerw kulszowy i jego ga\u0142\u0119zie",k:{cx:90,cy:20,cz:500,d:2800,az:158,el:3},gr:["kd"],nerwy:["n-kulszowy","n-piszcz","n-strz-wsp","n-sk-t-uda","n-lydkowy","n-sk-pr-lydki","n-posl-g"]}},ru=[["m\xF3zgowie","mozgowie",[26,-42,1672],1],["splot ramienny","splot-ramienny",[92,4,1432],1],["nerwy mi\u0119dzy\u017Cebrowe","tulow",[104,-34,1262],1],["nerwy ko\u0144czyny g\xF3rnej","nerwy-reki",[246,0,1010],1],["nerw kulszowy","noga",[76,34,640],1],["nerwy czaszkowe","glowa",[-44,-46,1556],-1],["rdze\u0144 kr\u0119gowy","wspolczulny",[0,24,1330],-1],["pie\u0144 wsp\xF3\u0142czulny","wspolczulny",[-22,8,1196],-1],["splot l\u0119d\u017Awiowo-krzy\u017Cowy","ledzwie",[-40,16,985],-1]],ou={"n-promieniowy":{seg:["C5","C6","C7","C8","Th1"],z:"p\u0119czek tylny splotu ramiennego",cel:"prom",ruch:["mi\u0119\u015Bnie tylne ramienia i przedramienia",["m. tr\xF3jg\u0142owy ramienia, m. \u0142okciowy","m. ramienno-promieniowy","mm. prostowniki promieniowe nadgarstka","m. odwracacz i wszystkie prostowniki"]],czucie:["ty\u0142 ramienia i przedramienia, bok grzbietu r\u0119ki",null],galezie:["n-promieniowy-m","n-promieniowy-st","n-promieniowy-g","n-promieniowy-p"],droga:["w jamie pachowej \u2013 za t\u0119tnic\u0105 pachow\u0105","na tyle ramienia \u2013 w bru\u017Adzie n. promieniowego ko\u015Bci ramiennej","przebija przegrod\u0119 mi\u0119dzymi\u0119\u015Bniow\u0105 boczn\u0105","w dole \u0142okciowym dzieli si\u0119 na ga\u0142\u0105\u017A g\u0142\u0119bok\u0105 i powierzchown\u0105"],uszk:"r\u0119ka opadaj\u0105ca \u2013 nie da si\u0119 wyprostowa\u0107 r\u0119ki i palc\xF3w",str:"72\u201382"},"n-posrodkowy":{seg:["C5","C6","C7","C8","Th1"],z:"p\u0119czek boczny i przy\u015Brodkowy",cel:"po",ruch:["zginacze przedramienia, k\u0142\u0105b kciuka",["mi\u0119\u015Bnie przednie przedramienia (bez zginacza \u0142okciowego nadgarstka)","mi\u0119\u015Bnie k\u0142\u0119bu kciuka (bez przywodziciela)","mm. glistowate I i II"]],czucie:["boczna cz\u0119\u015B\u0107 d\u0142oni",null],galezie:["n-posrodkowy-m","n-posrodkowy-mk","n-posrodkowy-d","n-posrodkowy-pw"],droga:["dwa korzenie obejmuj\u0105 od przodu t\u0119tnic\u0119 pachow\u0105","na ramieniu \u2013 w bru\u017Adzie przy\u015Brodkowej m. dwug\u0142owego, przy t. ramiennej","przechodzi przez d\xF3\u0142 \u0142okciowy, mi\u0119dzy g\u0142owami m. nawrotnego ob\u0142ego","przez kana\u0142 nadgarstka na d\u0142o\u0144"],uszk:"r\u0119ka b\u0142ogos\u0142awi\u0105ca \u2013 nie da si\u0119 zacisn\u0105\u0107 pi\u0119\u015Bci po stronie kciuka",str:"51\u201361"},"n-lokciowy":{seg:["C8","Th1"],z:"p\u0119czek przy\u015Brodkowy splotu ramiennego",cel:"lok",ruch:["drobne mi\u0119\u015Bnie r\u0119ki",["m. zginacz \u0142okciowy nadgarstka","przy\u015Brodkowa cz\u0119\u015B\u0107 zginacza g\u0142\u0119bokiego palc\xF3w","mi\u0119\u015Bnie k\u0142\u0119bu palca V, mm. mi\u0119dzykostne","m. przywodziciel kciuka, mm. glistowate III i IV"]],czucie:["przy\u015Brodkowa cz\u0119\u015B\u0107 r\u0119ki",null],galezie:["n-lokciowy-m","n-lokciowy-g","n-lokciowy-gl","n-lokciowy-pw"],droga:["po przy\u015Brodkowej stronie t\u0119tnicy pachowej","przebija przegrod\u0119 mi\u0119dzymi\u0119\u015Bniow\u0105 przy\u015Brodkow\u0105","w bru\u017Adzie za nadk\u0142ykciem przy\u015Brodkowym","mi\u0119dzy g\u0142owami zginacza \u0142okciowego, dalej przy t. \u0142okciowej na r\u0119k\u0119"],uszk:"r\u0119ka szponiasta",str:"62\u201368"},"n-mskorny":{seg:["C5","C6","C7"],z:"p\u0119czek boczny splotu ramiennego",cel:"ms",ruch:["przednie mi\u0119\u015Bnie ramienia",["m. kruczo-ramienny","m. dwug\u0142owy ramienia","m. ramienny"]],czucie:["boczna strona przedramienia",null],galezie:["n-mskorny-s"],droga:["przebija m. kruczo-ramienny","biegnie mi\u0119dzy m. dwug\u0142owym a m. ramiennym","nad \u0142okciem wychodzi pod sk\xF3r\u0119 jako n. sk\xF3rny boczny przedramienia"],uszk:"s\u0142absze zginanie w \u0142okciu",str:"47\u201351"},"n-pachowy":{seg:["C5","C6"],z:"p\u0119czek tylny splotu ramiennego",cel:"pach",ruch:["m. naramienny, m. ob\u0142y mniejszy",null],czucie:["sk\xF3ra nad m. naramiennym",null],galezie:["n-pachowy-m","n-pachowy-s"],droga:["przed m. pod\u0142opatkowym","przez otw\xF3r czworoboczny, z t. tyln\u0105 okalaj\u0105c\u0105 rami\u0119","wok\xF3\u0142 szyjki chirurgicznej ko\u015Bci ramiennej"],uszk:"nie da si\u0119 odwie\u015B\u0107 ramienia",str:"45\u201346"},"n-kulszowy":{seg:[],segt:"L4\u2013S3",z:"przed\u0142u\u017Cenie splotu krzy\u017Cowego",ruch:["wszystkie zginacze uda",["m. dwug\u0142owy uda","m. p\xF3\u0142\u015Bci\u0119gnisty","m. p\xF3\u0142b\u0142oniasty","m. przywodziciel wielki (z n. zas\u0142onowym)"]],czucie:["przez ga\u0142\u0119zie ko\u0144cowe: podudzie i stopa",null],galezie:["n-piszcz","n-strz-wsp"],droga:["wychodzi z miednicy przez otw\xF3r podgruszkowy","mi\u0119dzy guzem kulszowym a kr\u0119tarzem wi\u0119kszym","na m. przywodzicielu wielkim, przykryty zginaczami uda","nad do\u0142em podkolanowym dzieli si\u0119 na dwa nerwy ko\u0144cowe"],str:"120\u2013125"},"n-piszcz":{seg:[],segt:"L4\u2013S3",z:"silniejsza ga\u0142\u0105\u017A ko\u0144cowa n. kulszowego",ruch:["zginacze podudzia i mi\u0119\u015Bnie podeszwy",null],czucie:["ty\u0142 podudzia, pi\u0119ta i podeszwa",null],galezie:["n-sk-pr-lydki","n-lydkowy","n-pod-prz","n-pod-b"],droga:["pionowo przez d\xF3\u0142 podkolanowy","pod \u0142ukiem \u015Bci\u0119gnistym m. p\u0142aszczkowatego","mi\u0119dzy powierzchown\u0105 a g\u0142\u0119bok\u0105 grup\u0105 zginaczy","w kanale kostki przy\u015Brodkowej dzieli si\u0119 na nerwy podeszwowe"],str:"126\u2013134"},"n-strz-wsp":{seg:[],segt:"L4\u2013S2",z:"s\u0142absza ga\u0142\u0105\u017A ko\u0144cowa n. kulszowego",ruch:["mi\u0119\u015Bnie boczne i przednie goleni, grzbiet stopy",null],czucie:["przednio-boczna strona podudzia, grzbiet stopy",null],galezie:["n-strz-p","n-strz-g","n-strz-lacz"],droga:["bocznie w dole podkolanowym","owija si\u0119 wok\xF3\u0142 szyjki strza\u0142ki","w m. strza\u0142kowym d\u0142ugim dzieli si\u0119 na nerw powierzchowny i g\u0142\u0119boki"],uszk:"stopa opadaj\u0105ca",str:"134\u2013141"},n7:{seg:[],segt:"nerw czaszkowy VII",z:"most, k\u0105t mostowo-m\xF3\u017Cd\u017Ckowy",cel:"n7",ruch:["mi\u0119\u015Bnie wyrazowe",["m. strzemi\u0105czkowy","brzusiec tylny m. dwubrzu\u015Bcowego, m. rylcowo-gnykowy","mi\u0119\u015Bnie wyrazowe i m. szeroki szyi"]],czucie:["smak z przednich 2/3 j\u0119zyka",null],galezie:["n7-struna"],droga:["otw\xF3r s\u0142uchowy wewn\u0119trzny","kana\u0142 nerwu twarzowego: kolanko, potem w d\xF3\u0142","otw\xF3r rylcowo-sutkowy","w \u015Bliniance przyusznej dzieli si\u0119 na splot przyuszniczy"],uszk:"oko si\u0119 nie zamyka, k\u0105t ust opada",str:"212\u2013220",sch:"vii"}};var us=/^(Frontal|Parietal|Occipital|Temporal|Sphenoid|Ethmoid|Vomer|Palatine|Lacrimal|Inferior nasal)/,au=/^(Maxilla|Mandible|Zygomatic|Nasal|Upper|Lower|Major alar|Lateral process)/,lu=/(rib|sternum|Xiphoid)/,cu=/^(Vertebra|Atlas|Axis|Sacrum|Coccyx)/,hu=/^Scapula/,uu=/^Clavicle/,ds=i=>fetch(i).then(t=>t.json()),du=i=>i[0].toUpperCase()+i.slice(1),M0=i=>i==="Th1"?"Th\u2081":"C"+"\u2080\u2081\u2082\u2083\u2084\u2085\u2086\u2087\u2088\u2089"[i[1]];async function fu(i,{dane:t="dane/",motyw:e="dzien",schemat:n,zmysly:s,mozg:r,wroc:o}={}){let a=st("div",{class:"warstwa scena-"+e}),l=st("div",{class:"warstwa plotno-host"}),c=e[0],h=st("div",{class:"warstwa kartka kartka-tlo"});a.append(st("div",{class:"podloga"}),h,l),i.append(a);let[p,d,g,x]=await Promise.all(["porcelana","zloto","ametyst","miesien"].map(tt=>eu(`${t}matcap/${tt}-${c}.webp`))),_=new sa(l,{motyw:e,mc:{porcelana:p,zloto:d,ametyst:g,miesien:x}}),f={ok:"calosc",wyb:null,str:"L",gleb:1},[u,M,b,E]=await Promise.all([ds(t+"nerwy.json").then(nu),ds(t+"mozgowie.json").then(hs),ds(t+"skora.json").then(hs),ds(t+"kosci.json").then(hs)]);_.bryly("kosci",E,{zaslania:!0}),_.bryly("mozg",M,{mcap:"ametyst",cienAO:e==="noc"?"#4A2A9A":"#7E5CC6",barwa:"#ffffff",jasnosc:e==="noc"?1.3:1.1});let S=_.nerwy(u),w=u.e;_.bryly("skora",b,{skora:!0});let m=Promise.all([ds(t+"miesnie.json").then(hs).then(tt=>{_.bryly("miesnie",tt,{mcap:"miesien",tylkoSzklo:!0,barwa:e==="noc"?"#E8607F":"#E9809A"}),_.krycie("miesnie",()=>0)}),ds(t+"pola.json").then(async tt=>{let ot=await hs(tt);_.pola(ot,new Uint8Array(await ra(tt.pole))),f.pola=tt.pola})]).then(()=>{f.wyb&&Qt(f.wyb,{lot:!1})}),y=tt=>[...new Set(w.filter(ot=>ot.od&&w[ot.od[0]].i===tt&&ot.i!==tt).map(ot=>ot.i))],C=tt=>{let ot=[],it=tt;for(;it&&it.od;)it=w[it.od[0]],ot.push(it.nr);return ot},R=(tt,ot)=>{let it=new Set(w.filter(Ct=>Ct.i===tt&&(!ot||Ct.s===ot)).map(Ct=>Ct.nr)),$=!0;for(;$;){$=!1;for(let Ct of w)!it.has(Ct.nr)&&Ct.od&&it.has(Ct.od[0])&&(it.add(Ct.nr),$=!0)}return it},P=()=>{let tt=f.ok,ot=f.gleb;_.krycie("kosci",it=>{let $=it.id;return ot===0?0:tt==="calosc"||tt==="noga"||tt==="nerwy-reki"?us.test($)?.13:au.test($)?.34:lu.test($)?.24:cu.test($)?.42:hu.test($)?.3:uu.test($)?.55:1:tt==="mozgowie"?us.test($)?.1:au.test($)?.3:1:tt==="glowa"?us.test($)?.2:1:tt==="splot-ramienny"?uu.test($)?.42:us.test($)?.13:1:tt==="wspolczulny"||tt==="tulow"?lu.test($)||hu.test($)?.2:cu.test($)?.5:us.test($)?.13:1:us.test($)?.13:1})},F=()=>{let tt=_.k.d;return tt>3300?1.5:tt>1500?2:tt>760?3:4},I=null,U=null,O=null;function W(tt=0){let ot=F();I=ot,_.stanNerwow(it=>{let $=it.p<=ot&&!(ot===1.5&&it.p>1&&it.g==="glowa")||ot===1.5&&it.p===2&&it.g!=="glowa";if(U&&U.has(it.nr))return[1,1,0];if(O&&O.has(it.nr))return[1,.5,0];if(it.i==="n1"&&ot<4)return[0,0,0];if(f.wyb)return[$&&it.p<=2?1:0,0,1];let Ct=Dn[f.ok].gr;return[$?1:0,0,Ct&&!Ct.includes(it.g)?.9:0]},tt)}let D=new oa(_,a,{klik:(tt,ot)=>ot.ok==="mozgowie"&&r?r():ot.ok?mt(ot.ok):Qt(tt)}),Y=()=>{let tt=f.ok==="calosc"?0:_.k.d<Dn[f.ok].k.d*.72?2:1;return _.w<700?[5,4,5][tt]:_.w<1400&&_.h<1e3||_.w<1e3?[9,7,8][tt]:[9,10,14][tt]};D.kol=(tt,ot,it)=>{let $=_.w<700?8:22;if(f.ok!=="calosc"||f.wyb){let Rt=Dn[f.ok].kol;if(Rt&&_.w>=700&&f.ok!=="calosc")return _.w*(Rt[tt]+_.prz.x*(tt?.9:.5));let T=it.map(N=>N.a[0]),v=Math.max(...it.map(N=>N.szer));return tt?Math.min(ot-$-v,Math.max(...T)+(_.w<700?26:74)):Math.max($+v,Math.min(...T)-(_.w<700?26:74))}let Ct=_.w*(.5+_.prz.x),gt=Math.max(150,330/_.mmPx);return tt?Math.min(_.w-200,Ct+gt):Math.max(200,Ct-gt)};let X=tt=>u.nazwy[tt],et=new Map;function ct(tt,ot,it="L",$=[]){let Ct=null,gt=_.w*(.5+_.prz.x),Rt=_.h*.5,T=_.w-D.prawy;for(let v of w)if(!(v.i!==tt||v.s!==it))for(let N=1;N<v.n;N++){let nt=(v.o+N)*3,Q=[u.P[nt],u.P[nt+1],u.P[nt+2]],rt=_.rzut(...Q);if(rt[0]<90||rt[0]>T-90||rt[1]<96||rt[1]>_.h-46||ot&&ot(rt[0],rt[1])<rt[2]-7)continue;let ft=150;for(let J of $)ft=Math.min(ft,Math.hypot(J[0]-rt[0],(J[1]-rt[1])*1.4));let Z=Math.abs(rt[0]-gt)*.35+Math.abs(rt[1]-Rt)*.55-ft*2.2+(et.get(tt)===nt?-70:0);(!Ct||Z<Ct[0])&&(Ct=[Z,Q,nt])}return Ct&&(et.set(tt,Ct[2]),$.push(_.rzut(...Ct[1]))),Ct&&Ct[1]}let ut=0;function _t(){if(clearTimeout(ut),a.classList.contains("rozwijanie"))return;if(f.ok==="calosc"&&!f.wyb&&_.k.d>3e3){let gt=ru.slice(0,9).filter((Rt,T)=>_.w>=700||["m\xF3zgowie","splot ramienny","rdze\u0144 kr\u0119gowy","nerwy mi\u0119dzy\u017Cebrowe","nerw kulszowy"].includes(Rt[0]));D.pokaz(gt.map(([Rt,T,v,N])=>({id:"o-"+Rt,t:Rt,p:v,s:N,ok:T,kl:"okolica"})));return}let tt=_.mapaGlebi(),ot=[],it=[],$=Y(),Ct=(gt,Rt)=>{if(ot.length>=$||ot.some(v=>v.id===gt))return;let T=ct(gt,tt,f.str,it);T&&ot.push({id:gt,t:q(X(gt)[0]),la:Rt==="wybrany"?X(gt)[1]:null,p:T,kl:Rt})};if(f.wyb){Ct(f.wyb,"wybrany");for(let gt of y(f.wyb))Ct(gt,"galaz")}else{for(let T of Dn[f.ok].nerwy||[])Ct(T);let gt=Dn[f.ok].gr,Rt=[...new Set(w.filter(T=>T.p<=Math.min(3,F())&&!T.gal&&(!gt||gt.includes(T.g))).sort((T,v)=>T.p-v.p||v.r[0]-T.r[0]).map(T=>T.i))];for(let T of Rt){if(ot.length>=$)break;Ct(T)}}D.pokaz(ot)}let q=tt=>tt.replace(/^nerwy /,"nn. ").replace(/^nerw /,"n. ").replace(/^gałęzie /,"gg. ").replace(/^gałąź /,"g. ");_.sluch.push(()=>{a.classList.contains("rozwijanie")||(I!==F()&&W(260),clearTimeout(ut),ut=setTimeout(_t,140))});let ht=()=>_.w<700,xt=tt=>{_.wsp;let ot=ht()?{x:0,y:tt?.24:0}:{x:tt?-.13:0,y:0},it={..._.prz},$=performance.now();_.anim.add(Ct=>{let gt=Math.min(1,(Ct-$)/700),Rt=gt*gt*(3-2*gt);return _.prz.x=it.x+(ot.x-it.x)*Rt,_.prz.y=it.y+(ot.y-it.y)*Rt,gt<1}),D.prawy=tt&&!ht()?340:0,_.odrysuj()},Tt=tt=>{let ot=_.h>_.w;return{...tt,d:tt.d*(ot?Math.max(1,.62*_.h/_.w):1)}};function mt(tt,ot=1300){f.ok=tt,f.wyb&&Qt(null,{lot:!1}),P(),_.lec(Tt(Dn[tt].k),ot),D.pokaz([]),Se(),_.wartosc(_.wsp.skoraK,tt==="calosc"?1:.5,600)}let Dt=(tt="oba")=>{if(!f.wyb||f.str!=="L")return;let ot=new Set([f.wyb,...[...U].map(it=>w[it].i)]);_.krycie("miesnie",it=>ot.has(it.g)?tt==="czucie"?.14:.5:0),_.pole&&_.wartosc(_.pole.m.uniforms.wypel,tt==="czucie"?1:.22,350)};function Qt(tt,{lot:ot=!0,str:it="L"}={}){if(f.wyb=tt,f.str=it,!tt){U=O=null,se.classList.remove("jest"),xt(!1),_.krycie("miesnie",()=>0),_.pole&&_.wartosc(_.pole.m.uniforms.kr,0,350,()=>{_.pole.s.visible=!1}),W(420),_t(),Se();return}U=R(tt,it);let $=w.filter(T=>T.i===tt&&T.s===it).sort((T,v)=>v.dl-T.dl)[0];O=new Set;for(let T of U)for(let v of C(w[T]))U.has(v)||O.add(v);W(420);let Ct=new Set([tt,...[...U].map(T=>w[T].i)]);if(it==="L"&&(_.krycie("miesnie",T=>Ct.has(T.g)?.5:0),_.pole&&f.pola)){let T=f.pola.map((v,N)=>v&&Ct.has(v)?N:0).filter(Boolean);T.length?(_.pole.ustaw(T),_.pole.s.visible=!0,_.pole.m.uniforms.wypel.value=.22,_.wartosc(_.pole.m.uniforms.kr,1,700)):_.pole.s.visible=!1}if(ye(tt),xt(!0),ot&&$){let T=[1e9,1e9,1e9],v=[-1e9,-1e9,-1e9];for(let ft of U){let Z=w[ft];for(let J=0;J<Z.n;J++)for(let dt=0;dt<3;dt++){let Et=u.P[(Z.o+J)*3+dt];T[dt]=Math.min(T[dt],Et),v[dt]=Math.max(v[dt],Et)}}let N=v[2]-T[2],nt=Math.max(v[0]-T[0],v[1]-T[1]),Q={cx:(T[0]+v[0])/2,cy:(T[1]+v[1])/2,cz:(T[2]+v[2])/2},rt=Math.max(480,Math.min(5e3,Math.max(N*3.35,nt*3.35*_.h/(_.w*(ht()?1:.6)))));_.lec({...Q,d:ht()?rt*1.7:rt,az:Lt[tt]??_.k.az,el:4},1300)}let gt=Math.min(...[...U].map(T=>w[T].s0)),Rt=Math.max(...[...U].map(T=>w[T].s0+w[T].dl));_.wsp.impuls.value=gt-120,setTimeout(()=>_.wartosc(_.wsp.impuls,Rt+160,1700,()=>{_.wsp.impuls.value=-1e4}),ot?900:100),Se()}let Lt={"n-promieniowy":128,"n-kulszowy":168,"n-piszcz":168,"n-strz-wsp":58,"n-pachowy":150,"n-udowy":12,"n-posrodkowy":4,"n-lokciowy":-34,"n-mskorny":12,n7:74,n10:40,"n-zaslonowy":6,"n-nadlop":160,"n-piers-dl":70};function $t(tt,ot){let it=_.mapaGlebi(),$=ht()?26:20,Ct=null;for(let gt of w){let Rt=gt.nr*4;if(S.st[Rt]<.5)continue;let T=null;for(let v=0;v<gt.n;v++){let N=(gt.o+v)*3,nt=_.rzut(u.P[N],u.P[N+1],u.P[N+2]);if(T){let Q=nt[0]-T[0],rt=nt[1]-T[1],ft=Q*Q+rt*rt||1,Z=Math.max(0,Math.min(1,((tt-T[0])*Q+(ot-T[1])*rt)/ft)),J=Math.hypot(T[0]+Q*Z-tt,T[1]+rt*Z-ot);if(J<$){let dt=T[2]+(nt[2]-T[2])*Z,Et=it(tt,ot)<dt-8?14:0,z=J+Et-gt.r[0]*1.6+dt*.004;(!Ct||z<Ct[0])&&(Ct=[z,gt])}}T=nt}}return Ct&&Ct[1]}_.traf=$t,iu(_,l,{klik:(tt,ot)=>{let it=$t(tt,ot);it?Qt(it.i,{str:it.s,lot:f.ok==="calosc"}):f.wyb&&Qt(null,{lot:!1})}});let se=st("aside",{class:"karta mleko","aria-live":"polite"}),Wt=(tt,ot,it,$,Ct)=>it?st("details",{class:"co war",open:Ct||null,onclick:tt==="czucie"||tt==="ruch"?()=>Dt(tt):null},st("summary",{html:Ri[tt]||""},st("h3",{},ot),st("p",{},it),$&&$.length?We("nizej"):null),$&&$.length?st("ul",{},$.map(gt=>st("li",{},gt))):null):null;function ye(tt){let ot=X(tt),it=ou[tt],$=y(tt),Ct=gt=>st("button",{class:"do-galezi",onclick:()=>Qt(gt,{str:f.str})},du(X(gt)[0]));se.replaceChildren(...[st("button",{class:"zamknij","aria-label":"Zamknij",onclick:()=>Qt(null)},We("zamknij")),st("h2",{},du(ot[0])),st("p",{class:"la",lang:"la"},ot[1].replace(/^n\. /,"nervus ").replace(/^nn\. /,"nervi ").replace(/^rr\. /,"rami ").replace(/^r\. /,"ramus ")),st("div",{class:"tresc"},[it&&st("div",{class:"skad"},it.seg.length?st("div",{class:"segmenty"},it.seg.map((gt,Rt)=>st("b",{class:"s-z"+(["C5","C6","C7","C8","Th1"].indexOf(gt)+1)},M0(gt)))):st("div",{class:"segmenty"},st("b",{class:"s-z2"},it.segt)),st("p",{},it.z)),it&&Wt("ruch","Porusza",it.ruch[0],it.ruch[1]),it&&Wt("czucie","Czuje",it.czucie[0],it.czucie[1]),$.length?Wt("galaz","Ga\u0142\u0119zie",$.length===1?X($[0])[0]:$.length+($.length<5?" ga\u0142\u0119zie":" ga\u0142\u0119zi"),$.map(Ct)):null,it&&Wt("trasa","Kt\xF3r\u0119dy biegnie",it.droga[0]+"\u2026",it.droga),it&&it.uszk&&Wt("brak","Po uszkodzeniu",it.uszk),it&&st("p",{class:"zrodlo"},"Bochenek, s. "+it.str)]),it&&(it.cel||it.sch)?st("div",{class:"przejscia"},st("button",{class:"przejscie",onclick:()=>n&&n(it.sch||"splot",it.cel)},We("schemat"),"Roz\u0142\xF3\u017C na schemat")):null].filter(Boolean)),se.classList.add("jest")}let ce=st("header",{class:"gora"}),Se=()=>{let tt=Dn[f.ok],ot=f.ok==="calosc";a.classList.toggle("w-okolicy",!ot),ce.replaceChildren(...[st("button",{class:"guzik sam szklo","aria-label":ot?"Wr\xF3\u0107":"Ca\u0142a posta\u0107",onclick:()=>ot?o&&o():f.wyb?Qt(null):mt("calosc")},We("wroc")),ot?st("div",{class:"tryby szklo",role:"tablist"},st("button",{role:"tab","aria-selected":"true"},"Uk\u0142ad nerwowy"),st("button",{role:"tab","aria-selected":"false",onclick:()=>s&&s()},"Zmys\u0142y")):st("div",{class:"tytul-ekranu"},st("h1",{},tt.n),tt.la&&st("p",{lang:"la"},tt.la)),st("span",{class:"rozporka"}),f.wyb?null:ot||!tt.sch?an("schemat",ht()?"":"Schematy",()=>n&&n("spis"),{"aria-label":"Schematy"}):an("schemat",(ht(),"Schemat"),()=>n&&n(tt.sch)),f.wyb&&!ht()?null:an("szukaj","",()=>{},{"aria-label":"Szukaj"})].filter(Boolean))},ae=[["sk\xF3ra",3],["mi\u0119\u015Bnie",2],["ko\u015Bci",1],["nerwy",0]],Ue=st("div",{class:"glebokosc",role:"slider","aria-label":"G\u0142\u0119boko\u015B\u0107","aria-valuetext":"ko\u015Bci"},st("i"),ae.map(([tt,ot])=>st("button",{"data-v":ot,onclick:()=>ge(ot)},st("span",{},tt))));function ge(tt){f.gleb=tt,Ue.dataset.v=tt,P(),_.wartosc(_.wsp.skoraK,tt===3?2.1:tt===0?.55:f.ok==="calosc"?1:.5,400)}a.append(ce,Ue,se),Ue.dataset.v=1,Se(),P(),W(),Object.assign(_.k,Tt(Dn.calosc.k)),_.odrysuj();let me=null;return{el:a,S:_,D:u,cialo:tt=>{if(!me){me=new Map;for(let ot of["kosci","mozg"])me.set(ot,_.paczki[ot].p.o.map((it,$)=>_.paczki[ot].st[$*4]));me.sk=_.wsp.skoraK.value}for(let ot of["kosci","mozg"]){let it=me.get(ot),$=0;_.krycie(ot,()=>{let Ct=it[$++];return tt>=.999?Ct:Ct*tt*(Ct>.99?.92:1)})}_.wsp.skoraK.value=me.sk*tt,h.style.opacity=1-tt,tt>=.999&&(me=null)},znikaj:tt=>{a.classList.toggle("rozwijanie",tt),tt?(_.stanNerwow(()=>[0,0,0]),D.pokaz([])):W()},doRozwiniecia:async tt=>{let ot=f.ok!=="splot-ramienny"||tt;if(f.wyb&&Qt(null,{lot:!1}),tt){f.ok="splot-ramienny",_.k={..._.k,...Tt(Dn["splot-ramienny"].k)},_.prz.x=_.prz.y=0,P(),_.wsp.skoraK.value=.5,Se(),_.rysuj();return}ot&&mt("splot-ramienny",900),await new Promise(it=>setTimeout(it,ot?950:720))},st:f,wybierz:Qt,okolica:mt,ustGleb:ge,napisy:_t,pozniej:m,P:D,wzrost(tt=2400){_.wsp.wzrost.value=0,_.wartosc(_.wsp.wzrost,2300,tt,()=>{_.wsp.wzrost.value=1e5})}}}var w0="http://www.w3.org/2000/svg",V=(i,t={},e)=>{let n=document.createElementNS(w0,i);for(let s in t)t[s]!=null&&n.setAttribute(s,t[s]);return e&&e.appendChild(n),n},hi=(i,t)=>Math.hypot(i[0]-t[0],i[1]-t[1]),Ol=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e],ci=i=>Math.round(i*10)/10;function Bl(i,t=4){if(i.length===2){let s=Math.max(2,Math.round(hi(i[0],i[1])/t));return Array.from({length:s+1},(r,o)=>Ol(i[0],i[1],o/s))}let e=[Ol(i[1],i[0],2).map((s,r)=>2*i[0][r]-i[1][r]),...i,i[i.length-1].map((s,r)=>2*s-i[i.length-2][r])],n=[];for(let s=1;s<e.length-2;s++){let[r,o,a,l]=[e[s-1],e[s],e[s+1],e[s+2]],c=0,h=c+Math.sqrt(hi(r,o))||.001,p=h+Math.sqrt(hi(o,a)),d=p+Math.sqrt(hi(a,l)),g=Math.max(2,Math.round(hi(o,a)/t));for(let x=0;x<g;x++){let _=h+(p-h)*x/g,f=(w,m,y,C)=>w.map((R,P)=>(C-_)/(C-y)*R+(_-y)/(C-y)*m[P]),u=f(r,o,c,h),M=f(o,a,h,p),b=f(a,l,p,d),E=f(u,M,c,p),S=f(M,b,h,d);n.push(f(E,S,h,p))}}return n.push(i[i.length-1]),n}function fs(i){if(i.length<3)return"M"+i.map(e=>ci(e[0])+" "+ci(e[1])).join("L");let t=`M${ci(i[0][0])} ${ci(i[0][1])}`;for(let e=1;e<i.length-1;e++){let n=e===i.length-2?i[e+1]:Ol(i[e],i[e+1],.5);t+=`Q${ci(i[e][0])} ${ci(i[e][1])} ${ci(n[0])} ${ci(n[1])}`}return t}var zi=(i,t)=>{let e=i[Math.max(0,t-1)],n=i[Math.min(i.length-1,t+1)],s=hi(e,n)||1;return[(n[0]-e[0])/s,(n[1]-e[1])/s]},pu=(i,t,e,n,s,r=.42)=>{let o=hi(i,e),a=o*r,l=[i[0]+t[0]*a,i[1]+t[1]*a],c=[e[0]-n[0]*a,e[1]-n[1]*a],h=Math.max(3,Math.round(o/s)),p=[];for(let d=1;d<h;d++){let g=d/h,x=1-g;p.push([x*x*x*i[0]+3*x*x*g*l[0]+3*x*g*g*c[0]+g*g*g*e[0],x*x*x*i[1]+3*x*x*g*l[1]+3*x*g*g*c[1]+g*g*g*e[1]])}return p},Nn=class{constructor(t,e){this.svg=t,this.o={szer:5.2,przerwa:.5,krok:5,...e},this.grupy={},this.policz()}get skok(){return this.o.szer+this.o.przerwa}policz(){let{odcinki:t,nici:e,krok:n}=this.o,s=this.skok;for(let r in t){let o=t[r];o.id=r,o.P=Bl(o.os,n),o.N=e.filter(c=>c.droga.includes(r));let a=o.kol||[],l=c=>{let h=a.indexOf(c.id);if(h>=0)return h;let p=a.indexOf(c.cel);return p<0?999:p};o.N.sort((c,h)=>l(c)-l(h)||(o.odwr?-1:1)*((c.nr??0)-(h.nr??0))),o.n=o.N.length,o.szer=o.n*s,o.poz=new Map(o.N.map((c,h)=>[c.id,(h-(o.n-1)/2)*s*(o.ciasno||1)])),o.szer*=1}for(let r of e){let o=[];r.znacz={},r.droga.forEach((l,c)=>{let h=t[l],p=h.poz.get(r.id),d=h.P.map((g,x)=>{let _=zi(h.P,x);return[g[0]-_[1]*p,g[1]+_[0]*p]});if(o.length){let g=o[o.length-1],x=zi(o,o.length-1);o.push(...pu(g,x,d[0],zi(d,0),n,h.sila||.42))}r.znacz[l]=[o.length,o.length+d.length-1],o.push(...d)}),r.P=o;let a=0;r.S=o.map((l,c)=>a+=c?hi(l,o[c-1]):0),r.dl=a,r.d=fs(o)}}rysuj(t=this.svg){let{nici:e,szer:n}=this.o,s={};this.r=t;for(let r of e)(s[r.war||0]||=[]).push(r);for(let r of Object.keys(s).map(Number).sort((o,a)=>o-a)){let o=this.grupy[r]=V("g",{class:"nici","data-w":r},t),a=V("g",{class:"nici-cien"},o);for(let l of s[r])l.ec=V("path",{d:l.d,"stroke-width":n+7},a),l.ec2=V("path",{d:l.d,"stroke-width":n+2.5},a);for(let l of s[r]){let c=l.e=V("g",{class:`nic ton-${l.ton}`+(l.kl?" "+l.kl:""),"data-cel":l.cel,"data-id":l.id},o);V("path",{class:"nb",d:l.d,"stroke-width":n+.5},c),V("path",{class:"ns",d:l.d,"stroke-width":n-1.1},c),V("path",{class:"nj",d:l.d,"stroke-width":n*.26},c)}}return this}wybierz(t){this.svg.classList.toggle("jest-wybor",!!t);for(let e of this.o.nici){let n=!t||t(e);e.wyb=!!t&&n,e.e.classList.toggle("cicha",!n),e.e.classList.toggle("wyb",!!t&&n),e.ec.classList.toggle("cicha",!n),e.ec2.classList.toggle("cicha",!n)}}osDrogi(t){let{odcinki:e,krok:n}=this.o,s=[];for(let r of t){let o=e[r].P;s.length&&s.push(...pu(s[s.length-1],zi(s,s.length-1),o[0],zi(o,0),n,e[r].sila||.42)),s.push(...o)}return s}przetnij(t,e=.5){for(let h of this.o.nici)if(h.em){h.em.remove(),h.em=null;for(let p of h.e.children)p.setAttribute("d",h.d)}if(this.svg.querySelectorAll(".ciecie").forEach(h=>h.remove()),!t)return null;let n=this.o.nici.filter(h=>h.droga.includes(t));for(let h of n){let[p,d]=h.znacz[t],g=Math.round(p+(d-p)*e),x=h.P.slice(0,g),_=h.P.slice(g+1);if(x.length>1){let f=fs(x);for(let u of h.e.children)u.setAttribute("d",f)}if(_.length>1){let f=fs(_),u=h.em=V("g",{class:"nic martwa"});V("path",{class:"nb",d:f,"stroke-width":this.o.szer+.5},u),V("path",{class:"ns",d:f,"stroke-width":this.o.szer-1.1},u),V("path",{class:"nj",d:f,"stroke-width":this.o.szer*.26},u),h.e.before(u)}}let s=this.punkt(t,e,0,0),r=this.o.odcinki[t],o=r.szer*(r.ciasno||1)/2+7,a=V("g",{class:"ciecie",transform:`translate(${s.x} ${s.y}) rotate(${s.k})`},this.r||this.svg);V("rect",{x:-4.5,y:-o,width:9,height:2*o,fill:"#FBF9FE"},a);for(let h of[-4.5,4.5])V("path",{d:`M${h} ${-o}V${o}`,stroke:"#6A4BA3","stroke-width":1.7,"stroke-dasharray":"3.2 3.2",fill:"none"},a);let l=[...new Set(n.map(h=>h.cel))],c=l.filter(h=>this.o.nici.every(p=>p.cel!==h||n.includes(p)));return{cale:c,czesc:l.filter(h=>!c.includes(h)),nici:n}}punkt(t,e,n=0,s=0){let r=this.o.odcinki[t],o=Math.min(r.P.length-1,Math.max(0,Math.round(e*(r.P.length-1)))),a=r.P[o],l=zi(r.P,o),c=n*(r.szer/2+s);return{x:a[0]-l[1]*c,y:a[1]+l[0]*c,k:Math.atan2(l[1],l[0])*180/Math.PI}}wzdluz(t,e=-1,n=6){let s=this.o.odcinki[t],r=e*(s.szer/2+n);return fs(s.P.map((o,a)=>{let l=zi(s.P,a);return[o[0]-l[1]*r,o[1]+l[0]*r]}))}};function ps(i){let t=V("defs",{},i);return t.innerHTML=`
  <radialGradient id="g-zwoj" cx=".36" cy=".28" r=".82"><stop offset="0" stop-color="#F4EEFC"/><stop offset=".28" stop-color="#C5B0EA"/><stop offset=".7" stop-color="#8F72C9"/><stop offset="1" stop-color="#5F4296"/></radialGradient>
  <radialGradient id="g-ruch" cx=".36" cy=".28" r=".82"><stop offset="0" stop-color="#FCE6EA"/><stop offset=".3" stop-color="#EE8FA4"/><stop offset=".72" stop-color="#C42B55"/><stop offset="1" stop-color="#861437"/></radialGradient>
  <radialGradient id="g-czucie" cx=".36" cy=".28" r=".82"><stop offset="0" stop-color="#E6F0FC"/><stop offset=".3" stop-color="#8FB8EE"/><stop offset=".72" stop-color="#2C6BC9"/><stop offset="1" stop-color="#163F86"/></radialGradient>
  <radialGradient id="g-pw" cx=".36" cy=".28" r=".82"><stop offset="0" stop-color="#FFF0DF"/><stop offset=".3" stop-color="#F9BE86"/><stop offset=".72" stop-color="#E57A18"/><stop offset="1" stop-color="#A24E07"/></radialGradient>
  <radialGradient id="g-ws" cx=".36" cy=".28" r=".82"><stop offset="0" stop-color="#E2F6EF"/><stop offset=".3" stop-color="#83D0B7"/><stop offset=".72" stop-color="#1F9470"/><stop offset="1" stop-color="#0D5A43"/></radialGradient>
  <linearGradient id="g-porc" x1="0" y1="0" x2=".35" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".5" stop-color="#F3EEFA"/><stop offset="1" stop-color="#D5C8EA"/></linearGradient>
  <linearGradient id="g-ametyst" x1="0" y1="0" x2="1" y2=".25"><stop offset="0" stop-color="#7A5CB8"/><stop offset=".35" stop-color="#B49CE2"/><stop offset=".55" stop-color="#A58AD9"/><stop offset="1" stop-color="#5E4196"/></linearGradient>
  <linearGradient id="g-tetnica" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6D3D6"/><stop offset=".3" stop-color="#FBE9EA"/><stop offset="1" stop-color="#DDA0A8"/></linearGradient>
  <filter id="f-cien" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="3" stdDeviation="3.2" flood-color="#4A2E88" flood-opacity=".28"/></filter>
  <filter id="f-cien2" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="7" stdDeviation="9" flood-color="#4A2E88" flood-opacity=".22"/></filter>`,t}var Ii=["C5","C6","C7","C8","Th1"],qe={grzb:{pl:"n. grzbietowy \u0142opatki",la:"n. dorsalis scapulae",seg:["C5"],rzadko:"C4, C6",m:["m. d\u017Awigacz \u0142opatki","mm. r\xF3wnoleg\u0142oboczne"],sk:[],str:42},podob:{pl:"n. podobojczykowy",la:"n. subclavius",seg:["C5"],rzadko:"C4, C6",m:["m. podobojczykowy"],sk:[],str:42},nadl:{pl:"n. nad\u0142opatkowy",la:"n. suprascapularis",seg:["C5","C6"],rzadko:"C4",m:["m. nadgrzebieniowy","m. podgrzebieniowy"],sk:[],str:43},dlugi:{pl:"n. piersiowy d\u0142ugi",la:"n. thoracicus longus",seg:["C5","C6","C7"],m:["m. z\u0119baty przedni"],sk:[],str:42},pb:{pl:"n. piersiowy boczny",la:"n. pectoralis lateralis",seg:["C5","C6","C7"],m:["m. piersiowy wi\u0119kszy","m. piersiowy mniejszy"],sk:[],str:44},pp:{pl:"n. piersiowy przy\u015Brodkowy",la:"n. pectoralis medialis",seg:["C8","Th1"],m:["m. piersiowy mniejszy","m. piersiowy wi\u0119kszy"],sk:[],str:44},podl:{pl:"nn. pod\u0142opatkowe",la:"nn. subscapulares",seg:["C5","C6","C7"],m:["m. pod\u0142opatkowy","m. ob\u0142y wi\u0119kszy"],sk:[],str:44},pgrz:{pl:"n. piersiowo-grzbietowy",la:"n. thoracodorsalis",seg:["C6","C7","C8"],m:["m. najszerszy grzbietu"],sk:[],str:44},ms:{pl:"n. mi\u0119\u015Bniowo-sk\xF3rny",la:"n. musculocutaneus",seg:["C5","C6","C7"],m:["m. kruczo-ramienny","m. dwug\u0142owy ramienia","m. ramienny"],sk:["boczna strona przedramienia"],str:47},pach:{pl:"n. pachowy",la:"n. axillaris",seg:["C5","C6"],m:["m. naramienny","m. ob\u0142y mniejszy"],sk:["nad m. naramiennym"],str:45},prom:{pl:"n. promieniowy",la:"n. radialis",seg:["C5","C6","C7","C8","Th1"],m:["mi\u0119\u015Bnie tylne ramienia i przedramienia","m. ramienno-promieniowy","mm. prostowniki promieniowe nadgarstka","m. odwracacz","m. odwodziciel d\u0142ugi kciuka"],sk:["ty\u0142 ramienia i przedramienia","boczna cz\u0119\u015B\u0107 grzbietu r\u0119ki"],str:76},po:{pl:"n. po\u015Brodkowy",la:"n. medianus",seg:["C5","C6","C7","C8","Th1"],m:["mi\u0119\u015Bnie przednie przedramienia (bez \u0142okciowych)","mi\u0119\u015Bnie k\u0142\u0119bu kciuka (bez przywodziciela)","mm. glistowate I i II"],sk:["boczna cz\u0119\u015B\u0107 d\u0142oni"],str:51},lok:{pl:"n. \u0142okciowy",la:"n. ulnaris",seg:["C7","C8","Th1"],m:["m. zginacz \u0142okciowy nadgarstka","przy\u015Brodkowa cz\u0119\u015B\u0107 zginacza g\u0142\u0119bokiego palc\xF3w","mi\u0119\u015Bnie k\u0142\u0119bu palca V","mm. mi\u0119dzykostne","m. przywodziciel kciuka","mm. glistowate III i IV"],sk:["przy\u015Brodkowa cz\u0119\u015B\u0107 r\u0119ki"],str:62},skp:{pl:"n. sk\xF3rny przy\u015Brodkowy przedramienia",la:"n. cutaneus antebrachii medialis",seg:["C8","Th1"],m:[],sk:["przy\u015Brodkowa strona przedramienia"],str:61},skr:{pl:"n. sk\xF3rny przy\u015Brodkowy ramienia",la:"n. cutaneus brachii medialis",seg:["C8","Th1"],m:[],sk:["przy\u015Brodkowa strona ramienia"],str:60}},S0={C5:"z1",C6:"z2",C7:"z3",C8:"z4",Th1:"z5"},b0={"C5>pach":2,"C6>ms":2,"C5>ms":1,"C7>prom":2,"C8>lok":2,"C6>prom":1,"C7>po":2,"C8>po":1,"C6>nadl":1,"C5>nadl":1,"Th1>lok":1};var _u=["pach","prom","podl","pgrz"];function A0(i,t){let e={C5:"pg",C6:"pg",C7:"ps",C8:"pd",Th1:"pd"}[i],n="C5C6C7".includes(i)?[i,i+"b"]:[i];return t==="grzb"?["C5","C5b","grzb"]:t==="dlugi"?[i,"dl"+i,"dlugi"]:t==="podob"?[...n,"pg","podob"]:t==="nadl"?[...n,"pg","nadl"]:_u.includes(t)?[...n,e,e+"t","pt",...t==="pach"||t==="prom"?[t]:[t]]:t==="po"?e==="pd"?[i,"pd","pdp","pp_","pp2","poP","po"]:[...n,e,e+"p","pb_","poB","po"]:t==="pb"||t==="ms"?[...n,e,e+"p","pb_",t]:t==="lok"&&i==="C7"?["C7","C7b","ps","psp","pb_","lokC7","lok"]:[i,"pd","pdp","pp_",...t==="pp"?[]:["pp2"],t]}function Vl(){let i=[],t=0;for(let e in qe)for(let n of qe[e].seg){let s=b0[n+">"+e]||1;for(let r=0;r<s;r++)i.push({id:`${n}-${e}${r||""}`,cel:e,korzen:n,nr:t++,ton:S0[n],droga:A0(n,e),war:e==="dlugi"?-2:_u.includes(e)?-1:1})}return i}function Gl(){let t={C5:200,C6:292,C7:402,C8:518,Th1:604};return{C5b:{os:[[244,t.C5+4],[304,216]],kol:["grzb","podob","nadl","pb","ms","po","pach","prom","podl"]},C6b:{os:[[244,t.C6-6],[304,266]],kol:["nadl","pb","ms","po","pach","prom","podl","pgrz"]},C7b:{os:[[244,t.C7-1],[304,t.C7-2]],kol:["pb","ms","po","lok","prom","podl","pgrz"]},C5:{os:[[98,t.C5],[192,t.C5+1]],kol:["grzb","podob","nadl","pb","ms","po","pach","prom","podl","dlugi"]},C6:{os:[[98,t.C6],[192,t.C6-1]],kol:["nadl","pb","ms","po","pach","prom","podl","pgrz","dlugi"]},C7:{os:[[98,t.C7],[192,t.C7]],kol:["pb","ms","po","lok","prom","podl","pgrz","dlugi"]},C8:{os:[[98,t.C8],[214,t.C8+4],[300,538]],kol:["prom","pgrz","po","lok","skp","skr","pp"]},Th1:{os:[[98,t.Th1],[214,t.Th1-4],[300,584]],kol:["prom","po","lok","skp","skr","pp"]},pg:{os:[[366,240],[446,243]],kol:["podob","nadl","pb","ms","po","pach","prom","podl","pgrz"]},ps:{os:[[366,400],[446,399]],kol:["pb","ms","po","lok","prom","podl","pgrz"]},pd:{os:[[366,562],[446,564]],kol:["prom","pgrz","po","lok","skp","skr","pp"]},pgp:{os:[[530,238],[576,240]],kol:["pb","ms","po"]},pgt:{os:[[522,286],[572,326]],kol:["pach","prom","podl","pgrz"]},psp:{os:[[522,370],[572,320]],kol:["pb","ms","po","lok"]},pst:{os:[[530,411],[576,410]],kol:["prom","podl","pgrz"]},pdt:{os:[[524,528],[574,480]],kol:["prom","pgrz"]},pdp:{os:[[530,574],[576,582]],kol:["po","lok","skp","skr","pp"]},pb_:{os:[[670,252],[776,252]],kol:["pb","ms","po","lok"]},pt:{os:[[670,396],[744,392]],kol:["pach","prom","podl","pgrz"]},pp_:{os:[[640,592],[700,594]],kol:["po","lok","skp","skr","pp"]},pp2:{os:[[748,588],[800,588]],kol:["po","lok","skp","skr"]},ms:{os:[[880,200],[940,178],[1e3,170]],kol:["C5-ms","C6-ms","C6-ms1","C7-ms"]},pach:{os:[[850,346],[930,288],[1e3,268]]},prom:{os:[[846,386],[930,376],[1e3,372]]},poB:{os:[[862,344],[896,404]],kol:["C5-po","C6-po","C7-po","C7-po1"]},poP:{os:[[866,552],[896,524]],kol:["C8-po","Th1-po"]},po:{os:[[952,480],[1e3,478]],kol:["C5-po","C6-po","C7-po","C7-po1","C8-po","Th1-po"]},lokC7:{os:[[856,412],[884,500]]},lok:{os:[[930,576],[1e3,575]],kol:["C7-lok","C8-lok","C8-lok1","Th1-lok"]},skp:{os:[[886,620],[940,634],[1e3,638]]},skr:{os:[[880,636],[940,678],[1e3,694]]},grzb:{os:[[322,176],[350,142]]},podob:{os:[[480,190],[506,142]]},nadl:{os:[[512,208],[590,182],[636,142]]},pb:{os:[[814,212],[838,176],[846,142]]},dlC5:{os:[[262,304],[296,392]]},dlC6:{os:[[254,352],[294,440]]},dlC7:{os:[[250,460],[292,530]]},dlugi:{os:[[316,640],[322,724]]},pp:{os:[[712,638],[722,680],[723,724]]},podl:{os:[[790,470],[806,560],[818,680],[820,724]]},pgrz:{os:[[812,452],[862,540],[918,640],[944,724]]}}}var T0=[["pg",-1,"pie\u0144 g\xF3rny"],["ps",-1,"pie\u0144 \u015Brodkowy"],["pd",1,"pie\u0144 dolny"],["pb_",-1,"p\u0119czek boczny"],["pt",-1,"p\u0119czek tylny"],["pp_",1,"p\u0119czek przy\u015Brodkowy"]],E0={ms:[1032,170],pach:[1032,268],prom:[1032,372],po:[1032,478],lok:[1032,575],skp:[1032,638],skr:[1032,694],grzb:[350,116,"middle"],podob:[506,116,"middle"],nadl:[636,116,"middle"],pb:[846,116,"middle"],dlugi:[322,762,"middle"],pp:[676,762,"middle"],podl:[828,762,"middle"],pgrz:[980,762,"middle"]},mu=["ms","pach","prom","po","lok","skp","skr"];function C0(i,t,e,n,s){let r=n.length,o=r===1?[[0,0]]:r<=6?Array.from({length:r},(h,p)=>{let d=-Math.PI/2+p/r*2*Math.PI,g=r===2?4.4:r===3?4.8:r===4?5.2:5.9;return[Math.cos(d)*g,Math.sin(d)*g]}):[[0,0],...Array.from({length:r-1},(h,p)=>{let d=p/(r-1)*2*Math.PI;return[Math.cos(d)*6.8,Math.sin(d)*6.8]})],a=s/9.8,l=Math.max(2.3,s*.25),c=V("g",{class:"przekroj",transform:`translate(${t} ${e})`},i);return V("circle",{r:s+3.2,fill:"#fff",filter:"url(#f-cien)"},c),V("circle",{r:s+1.6,fill:"#FBF3DF",stroke:"#B98A2C","stroke-width":1.5},c),o.forEach((h,p)=>V("circle",{cx:h[0]*a*1.02,cy:h[1]*a*1.02,r:l,class:"pk-"+n[p]},c)),c}function aa(i){let t=V("svg",{viewBox:"0 0 1280 800",class:"schemat splot",preserveAspectRatio:"xMidYMid meet",role:"img","aria-label":"Schemat splotu ramiennego lewego od przodu"},i);ps(t);let e=new Nn(t,{szer:5.4,przerwa:.3,odcinki:Gl(),nici:Vl()}),n=e.o.odcinki,s=V("g",{class:"tlo-schematu"},t),r=[200,292,402,518,604],o=V("g",{filter:"url(#f-cien2)"},s);V("path",{d:"M40 92C40 76 108 76 108 92L108 704C108 720 40 720 40 704Z",fill:"url(#g-ametyst)"},o),V("path",{d:"M58 88C64 84 72 84 74 90L74 706C72 712 62 712 58 706Z",fill:"#fff",opacity:.16},o);for(let f=0;f<4;f++)V("path",{d:`M41 ${(r[f]+r[f+1])/2}q33 9 66 0`,stroke:"#fff","stroke-opacity":.45,fill:"none","stroke-width":1.2},s);e.rysuj(V("g",{},t)),t.appendChild(s);let a=V("g",{class:"tetnica tlem"});t.querySelector('[data-w="1"]').before(a);let l=gu([[596,512],[680,494],[800,496],[920,520],[1010,540]]);V("linearGradient",{id:"g-tzanik",x1:0,x2:1},t.querySelector("defs")).innerHTML='<stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".08" stop-color="#fff" stop-opacity=".12"/><stop offset=".3" stop-color="#fff"/><stop offset=".72" stop-color="#fff"/><stop offset=".93" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>',V("mask",{id:"m-tet",maskUnits:"userSpaceOnUse",x:590,y:440,width:430,height:140},t.querySelector("defs")).innerHTML='<rect x="590" y="440" width="430" height="140" fill="url(#g-tzanik)"/>';let c=V("g",{mask:"url(#m-tet)"},a);for(let[f,u,M]of[[46,"#A94A5C",.22],[43,"#F3C9CE",.92],[30,"#F9DDE0",.9],[13,"#FFF4F4",.8]])V("path",{d:l,fill:"none",stroke:u,"stroke-width":f,opacity:M,transform:f<30?"translate(0 -6)":null},c);V("path",{id:"p-tet",d:gu([[596,517],[680,499],[800,501],[920,525]]),fill:"none"},a);let h=V("text",{class:"nap-os",style:"fill:#9A4453;font-weight:500"},a);V("textPath",{href:"#p-tet",startOffset:"20%"},h).textContent="t\u0119tnica pachowa";let p=V("g",{class:"korzenie"},t);r.forEach((f,u)=>{let M=V("g",{class:"cel korzen","data-korzen":Ii[u],tabindex:0,role:"button"},p);V("rect",{x:34,y:f-26,width:80,height:52,class:"traf"},M);let b=V("text",{x:70,y:f+6,"text-anchor":"middle",class:"nap-kor"},M);b.innerHTML=Ii[u][0]==="T"?'Th<tspan dy="4" font-size="12">1</tspan>':`C<tspan dy="4" font-size="12">${Ii[u][1]}</tspan>`});let d=V("g",{class:"rzeki"},t);for(let[f,u,M]of T0){let b=V("g",{class:"cel odcinek","data-odcinek":f,tabindex:0,role:"button"},d),E=e.wzdluz(f,u,u<0?8:19),S=n[f],w=S.P[0],m=S.P[S.P.length-1],y=Math.hypot(m[0]-w[0],m[1]-w[1]),C=Math.atan2(m[1]-w[1],m[0]-w[0])*180/Math.PI,R=e.punkt(f,.5,u,u<0?8:19);V("text",{x:R.x,y:R.y,"text-anchor":"middle",transform:`rotate(${Math.round(C*10)/10} ${R.x} ${R.y})`,class:"nap-os obrys"},b).textContent=M}let g=V("g",{class:"linijka"},t);for(let[f,u,M]of[[112,330,"korzenie"],[330,486,"pnie"],[486,616,"cz\u0119\u015Bci"],[616,846,"p\u0119czki"],[846,1016,"nerwy"]])V("text",{x:(f+u)/2,y:84,"text-anchor":"middle",class:"nap-cz"},g).textContent=M,f>112&&V("path",{d:`M${f} 70V92`},g);let x=V("g",{class:"nerwy"},t);for(let f in qe){let u=V("g",{class:"cel nerw"+(mu.includes(f)?" dlugi":" krotki"),"data-cel":f,tabindex:0,role:"button","aria-label":qe[f].pl},x),M=n[f],b=M.P[M.P.length-1],E=M.N.map(R=>R.ton).sort(),[S,w,m]=E0[f],y=mu.includes(f),C=[0,4.4,6.6,8.6,11.2,13.6,16.4][E.length]||16.4;C0(u,b[0]+(y?5:0),b[1],E,C),y?(V("text",{x:S,y:w-1,class:"nap"},u).textContent=qe[f].pl.replace("n. sk\xF3rny przy\u015Brodkowy","n. sk\xF3rny przy\u015Br."),V("text",{x:S,y:w+17,class:"nap-la"},u).textContent=qe[f].la,V("rect",{x:985,y:w-26,width:285,height:54,class:"traf"},u)):(V("text",{x:S,y:w,"text-anchor":m,class:"nap-m"},u).textContent=qe[f].pl,V("rect",{x:S-72,y:w>400?w-50:w-18,width:144,height:56,class:"traf"},u))}let _=V("g",{class:"pola"});t.querySelector(".korzenie").before(_);for(let f in qe)for(let u of new Set(e.o.nici.filter(M=>M.cel===f).flatMap(M=>M.droga.slice(-1))))V("path",{d:e.wzdluz(u,0,0),class:"traf-l","data-cel":f,"stroke-width":Math.max(26,n[u].szer+12)},_);return{svg:t,S:e}}function gu(i){let t=`M${i[0]}`,e=[i[0],...i,i[i.length-1]];for(let n=1;n<e.length-2;n++){let[s,r,o,a]=[e[n-1],e[n],e[n+1],e[n+2]];t+=`C${r[0]+(o[0]-s[0])/6} ${r[1]+(o[1]-s[1])/6} ${o[0]-(a[0]-r[0])/6} ${o[1]-(a[1]-r[1])/6} ${o[0]} ${o[1]}`}return t}var Hl=i=>i==="Th1"?"Th\u2081":"C"+"\u2080\u2081\u2082\u2083\u2084\u2085\u2086\u2087\u2088\u2089"[i[1]],R0=i=>i&&i.charAt(0).toUpperCase()+i.slice(1),z0=i=>i.replace(/^nn\. /,"Nerwy ").replace(/^n\. /,"Nerw "),I0=i=>i.replace(/^nn\. /,"nervi ").replace(/^n\. /,"nervus "),Wl={pg:["Pie\u0144 g\xF3rny","truncus superior","z korzeni C5 i C6"],ps:["Pie\u0144 \u015Brodkowy","truncus medius","przed\u0142u\u017Cenie C7"],pd:["Pie\u0144 dolny","truncus inferior","z korzeni C8 i Th1"],pb_:["P\u0119czek boczny","fasciculus lateralis","z cz\u0119\u015Bci przednich pnia g\xF3rnego i \u015Brodkowego"],pt:["P\u0119czek tylny","fasciculus posterior","z cz\u0119\u015Bci tylnych wszystkich trzech pni"],pp_:["P\u0119czek przy\u015Brodkowy","fasciculus medialis","z cz\u0119\u015Bci przedniej pnia dolnego"]},P0={pg:["Zesp\xF3\u0142 g\xF3rny (Erba-Duchenne\u2019a)",["m. naramienny","przednia grupa mi\u0119\u015Bni ramienia","niekiedy m. nadgrzebieniowy, m. ob\u0142y mniejszy i m. odwracacz"],"boczna strona ramienia i przedramienia","R\u0119ka zwisa przywiedziona i nawr\xF3cona."],ps:["Zesp\xF3\u0142 \u015Brodkowy",["s\u0142absze prostowanie w \u0142okciu","s\u0142absze prostowniki r\u0119ki i palc\xF3w"],"w\u0105ski pas na grzbiecie przedramienia i r\u0119ki","Sam zdarza si\u0119 rzadko \u2013 zwykle razem z pniem g\xF3rnym albo dolnym."],pd:["Zesp\xF3\u0142 dolny (Klumpkego)",["mi\u0119\u015Bnie przedramienia i palc\xF3w, zginacze bardziej ni\u017C prostowniki"],"przy\u015Brodkowa strona ramienia, przedramienia i r\u0119ki","Podobny do pora\u017Cenia n. po\u015Brodkowego i n. \u0142okciowego naraz; r\u0119ka zasiniona, zmiany paznokci."]};function xu(i,{naPostaci:t,wroc:e}={}){let n=st("div",{class:"warstwa kartka"}),s=st("div",{class:"warstwa plansza"}),{svg:r,S:o}=aa(s),a=st("aside",{class:"karta mleko","aria-live":"polite"}),l="ogladaj",c=an("nozyczki","Przetnij",()=>x(l==="tnij"?"ogladaj":"tnij"),{"aria-pressed":"false"});n.append(s,on({tytul:"Splot ramienny",la:"plexus brachialis",wroc:e,prawe:[c,an("postac","Na postaci",()=>t&&t(h.cel))]}),a),i.append(n);let h={cel:null},p=()=>_(null),d=(u,M,b)=>b&&b.length?st("section",{class:"co",html:Ri[u]},st("h3",{},M),st("ul",{},b.map(E=>st("li",{},E)))):null,g=u=>st("div",{class:"segmenty"},u.map(M=>st("b",{class:"s-z"+(Ii.indexOf(M)+1)},Hl(M))));function x(u){l=u,c.setAttribute("aria-pressed",u==="tnij"),r.classList.toggle("tnie",u==="tnij"),_(null)}function _(u,M){if(r.querySelectorAll(".wyb").forEach(S=>S.classList.remove("wyb")),o.przetnij(null),h.cel=u==="cel"?M:null,!u){o.wybierz(null),a.classList.remove("jest"),s.classList.remove("z-karta");return}if(l==="tnij"&&u!=="cel"){let S=M;o.wybierz(null);let{cale:w,czesc:m}=o.przetnij(S,u==="korzen"?.4:.55),y=P0[S];f(y?y[0]:"Przeci\u0119cie: "+(Wl[S]?Wl[S][0].toLowerCase():"korze\u0144 "+Hl(S)),null,[y?d("ruch","Nie dzia\u0142aj\u0105",y[1]):null,y?d("czucie","Gorzej czuje",[y[2]]):null,y?d("brak","Jak to wida\u0107",[y[3]]):null,!y&&w.length?d("brak","Zostaj\u0105 bez w\u0142\xF3kien",w.map(C=>qe[C].pl)):null,!y&&m.length?d("galaz","Trac\u0105 cz\u0119\u015B\u0107 w\u0142\xF3kien",m.map(C=>qe[C].pl)):null],y?"s. 39\u201340":null);return}let b=u==="cel"?S=>S.cel===M:u==="korzen"?S=>S.korzen===M:S=>S.droga.includes(M);o.wybierz(b);let E=new Set(o.o.nici.filter(b).map(S=>S.cel));if(r.querySelectorAll(".cel").forEach(S=>{let w=S.dataset;(w.cel?E.has(w.cel):w.korzen?o.o.nici.some(m=>b(m)&&m.korzen===w.korzen):u!=="cel"||o.o.nici.some(m=>b(m)&&m.droga.includes(w.odcinek)))&&S.classList.add("wyb")}),u==="cel"){let S=qe[M];f(z0(S.pl),I0(S.la),[g(S.seg),d("ruch","Porusza",S.m),d("czucie","Czuje",S.sk)],"s. "+S.str+(S.m.length?", 83\u201384":""),!0)}else if(u==="korzen")f("Korze\u0144 "+Hl(M),"radix plexus brachialis",[g([M]),d("galaz","W\u0142\xF3kna biegn\u0105 do",[...E].map(S=>qe[S].pl))],"s. 36\u201337, 83\u201384");else{let S=Wl[M];f(S[0],S[1],[g([...new Set(o.o.nici.filter(b).map(w=>w.korzen))].sort((w,m)=>Ii.indexOf(w)-Ii.indexOf(m))),st("p",{style:"margin:8px 0 0;font-size:15.5px;color:#3A2A5A"},R0(S[2])+"."),d("galaz","W\u0142\xF3kna biegn\u0105 do",[...E].map(w=>qe[w].pl))],"s. 36\u201338")}}function f(u,M,b,E,S){a.replaceChildren(st("button",{class:"zamknij","aria-label":"Zamknij",onclick:p},We("zamknij")),st("h2",{},u),...M?[st("p",{class:"la",lang:"la"},M)]:[],st("div",{class:"tresc"},b.filter(Boolean),E&&st("p",{class:"zrodlo"},"Bochenek, "+E)),...S?[st("div",{class:"przejscia"},st("button",{class:"przejscie",onclick:()=>t&&t(h.cel)},We("postac"),"Poka\u017C na postaci"))]:[]),a.classList.add("jest"),s.classList.add("z-karta")}return r.addEventListener("click",u=>{let M=u.target.closest("[data-cel],[data-korzen],[data-odcinek]");if(!M){p();return}let b=M.dataset;b.korzen?_("korzen",b.korzen):b.odcinek?_("odcinek",b.odcinek):_("cel",b.cel)}),{el:n,svg:r,S:o,pokaz:_,ustTryb:x}}function yu(i,t,e,n,s,r,o=7){let a=`translate(${e} ${n}) rotate(${s})`,l=r/2+5,c=Math.max(5,l*.3),h=V("g",{transform:a,class:"pierscien"},i),p=V("g",{transform:a,class:"pierscien"},t);return V("path",{d:`M0 ${-l}A${c} ${l} 0 0 1 0 ${l}`,fill:"none",stroke:"#8E78BC","stroke-width":o+1.6},h),V("path",{d:`M0 ${-l}A${c} ${l} 0 0 1 0 ${l}`,fill:"none",stroke:"#CFC2E6","stroke-width":o-.6},h),V("path",{d:`M0 ${-l}A${c} ${l} 0 0 0 0 ${l}`,fill:"none",stroke:"#8E78BC","stroke-width":o+1.8},p),V("path",{d:`M0 ${-l}A${c} ${l} 0 0 0 0 ${l}`,fill:"none",stroke:"#F7F3FC","stroke-width":o},p),V("path",{d:`M-1.2 ${-l+2}A${c} ${l} 0 0 0 -1.2 ${l-6}`,fill:"none",stroke:"#fff","stroke-width":o*.34,"stroke-linecap":"round"},p),[h,p]}var yn=(i,t,e,n,s="zwoj",r={})=>{let o=V("g",{transform:`translate(${t} ${e}) rotate(${r.kat||0})`,class:"zwoj"},i);return V("ellipse",{rx:n,ry:n*(r.sp||.82),fill:`url(#g-${s})`,filter:"url(#f-cien)",opacity:r.kr||1},o),V("ellipse",{cx:-n*.28,cy:-n*.34,rx:n*.36,ry:n*.17,fill:"#fff",opacity:.62,transform:"rotate(-18)"},o),o},la=(i,t,e,n=1,s=90)=>{let r=V("g",{transform:`translate(${t} ${e}) rotate(${s}) scale(${n})`,class:"wrzeciono",filter:"url(#f-cien)"},i);return V("path",{d:"M0-19C7-9 8.500-4 8.500 0S7 9 0 19C-7 9-8.500 4-8.500 0S-7-9 0-19Z",fill:"url(#g-miesien)",stroke:"#8A1839","stroke-width":1.1},r),V("path",{d:"M0-15C-3.600-6-3.600 6 0 15M0-15C3.600-6 3.600 6 0 15",stroke:"#FBC4D1","stroke-width":1,fill:"none",opacity:.85},r),r},$s=(i,t,e,n=1)=>{let s=V("g",{transform:`translate(${t} ${e}) scale(${n})`,class:"kropla",filter:"url(#f-cien)"},i);return V("path",{d:"M0-14C6-6 10-1.500 10 4a10 10 0 0 1-20 0C-10-1.500-6-6 0-14Z",fill:"url(#g-gruczol)",stroke:"#9A4C08","stroke-width":1.1},s),V("path",{d:"M-5.600 4.500a5.600 5.600 0 0 0 4 5.400",stroke:"#FFEBD6","stroke-width":2,fill:"none","stroke-linecap":"round"},s),s},Xl=(i,t,e,n=1)=>{let s=V("g",{transform:`translate(${t} ${e}) scale(${n})`,class:"platek",filter:"url(#f-cien)"},i);return V("path",{d:"M-14-7Q-7-12 0-7T14-7V7Q7 12 0 7T-14 7Z",fill:"url(#g-skora)",stroke:"#194690","stroke-width":1.1},s),V("path",{d:"M-12-1.500Q-6-6 0-1.500T12-1.500",stroke:"#D6E6FC","stroke-width":1.5,fill:"none"},s),s};function ca(i){i.insertAdjacentHTML("beforeend",`
  <linearGradient id="g-miesien" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#F08CA4"/><stop offset=".4" stop-color="#DC4B71"/><stop offset="1" stop-color="#A8234A"/></linearGradient>
  <linearGradient id="g-gruczol" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFC287"/><stop offset=".5" stop-color="#F08C2E"/><stop offset="1" stop-color="#C45F08"/></linearGradient>
  <linearGradient id="g-skora" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#86B3F0"/><stop offset=".5" stop-color="#4384DC"/><stop offset="1" stop-color="#245BB0"/></linearGradient>`)}function Fn(i,t,e,n,s,r,o={}){let a=V("text",{x:t,y:e,class:n,"text-anchor":r,...o},i),l=[].concat(s);return l.length===1?a.textContent=l[0]:l.forEach((c,h)=>{V("tspan",{x:t,dy:h?o.wys||16:0},a).textContent=c}),a}var Zs={skal:["gruczol","sucho w nosie po tej stronie, s\u0142abszy w\u0119ch"],strzem:["ruch","d\u017Awi\u0119ki s\u0105 zbyt g\u0142o\u015Bne, zw\u0142aszcza niskie"],struna:["czucie","brak smaku z przodu j\u0119zyka (dotyk zostaje \u2013 czuje go n. j\u0119zykowy)"],twarz:["ruch","oko si\u0119 nie zamyka, k\u0105t ust opada, policzek wydyma si\u0119 przy dmuchaniu"]},Js={skal:{pl:"nerw skalisty wi\u0119kszy",la:"nervus petrosus major",gr:"w kanale",opis:"Od kolanka przez rozw\xF3r kana\u0142u i otw\xF3r poszarpany do kana\u0142u skrzyd\u0142owego; razem z n. skalistym g\u0142\u0119bokim tworzy n. kana\u0142u skrzyd\u0142owego i dochodzi do zwoju skrzyd\u0142owo-podniebiennego.",przyw:["gruczo\u0142 \u0142zowy","gruczo\u0142y nosowe i podniebienne"],czucie:["b\u0142ona \u015Bluzowa tylnej cz\u0119\u015Bci jamy nosowej i podniebienia"],str:"215\u2013216"},strzem:{pl:"nerw strzemi\u0105czkowy",la:"nervus stapedius",gr:"w kanale",opis:"Od odcinka zst\u0119puj\u0105cego, przy wynios\u0142o\u015Bci piramidowej jamy b\u0119benkowej.",ruch:["m. strzemi\u0105czkowy"],str:"216"},struna:{pl:"struna b\u0119benkowa",la:"chorda tympani",gr:"w kanale",opis:"Odchodzi tu\u017C nad otworem rylcowo-sutkowym i cofa si\u0119 do jamy b\u0119benkowej; biegnie mi\u0119dzy r\u0119koje\u015Bci\u0105 m\u0142oteczka a odnog\u0105 d\u0142ug\u0105 kowade\u0142ka, przez szczelin\u0119 skalisto-b\u0119benkow\u0105 wychodzi do do\u0142u podskroniowego i \u0142\u0105czy si\u0119 z n. j\u0119zykowym.",czucie:["smak z przednich 2/3 j\u0119zyka"],przyw:["\u015Blinianka pod\u017Cuchwowa","\u015Blinianka podj\u0119zykowa","gruczo\u0142y j\u0119zykowe"],str:"216\u2013217"},uszny:{pl:"nerw uszny tylny",la:"nervus auricularis posterior",gr:"po wyj\u015Bciu",opis:"Tu\u017C za otworem rylcowo-sutkowym, przed wyrostkiem sutkowatym ku g\xF3rze i ku ty\u0142owi. Ga\u0142\u0105\u017A uszna i ga\u0142\u0105\u017A potyliczna.",ruch:["mi\u0119\u015Bnie ma\u0142\u017Cowiny usznej","brzusiec potyliczny m. potyliczno-czo\u0142owego"],str:"217\u2013218"},dwub:{pl:"ga\u0142\u0105\u017A dwubrzu\u015Bcowa",la:"ramus digastricus",gr:"po wyj\u015Bciu",opis:"Ku do\u0142owi; oddaje ga\u0142\u0105\u017A rylcowo-gnykow\u0105 i ga\u0142\u0105\u017A \u0142\u0105cz\u0105c\u0105 z n. j\u0119zykowo-gard\u0142owym.",ruch:["brzusiec tylny m. dwubrzu\u015Bcowego","m. rylcowo-gnykowy"],str:"218"},skron:{pl:"ga\u0142\u0119zie skroniowe",la:"rami temporales",gr:"splot przyuszniczy, ga\u0142\u0105\u017A g\xF3rna",ruch:["m. uszny przedni i cz\u0119\u015Bciowo g\xF3rny","brzusiec czo\u0142owy m. potyliczno-czo\u0142owego","g\xF3rna cz\u0119\u015B\u0107 m. okr\u0119\u017Cnego oka","m. marszcz\u0105cy brwi"],str:"218"},jarz:{pl:"ga\u0142\u0119zie jarzmowe",la:"rami zygomatici",gr:"splot przyuszniczy, ga\u0142\u0105\u017A g\xF3rna",ruch:["boczna i dolna cz\u0119\u015B\u0107 m. okr\u0119\u017Cnego oka","m. jarzmowy wi\u0119kszy i mniejszy"],str:"218"},polic:{pl:"ga\u0142\u0119zie policzkowe",la:"rami buccales",gr:"splot przyuszniczy, ga\u0142\u0105\u017A g\xF3rna",ruch:["m. policzkowy","mi\u0119\u015Bnie nosa i wargi g\xF3rnej"],str:"218\u2013219"},brzez:{pl:"ga\u0142\u0105\u017A brze\u017Cna \u017Cuchwy",la:"ramus marginalis mandibulae",gr:"splot przyuszniczy, ga\u0142\u0105\u017A dolna",ruch:["m. obni\u017Cacz wargi dolnej","m. br\xF3dkowy"],str:"219"},szyi:{pl:"ga\u0142\u0105\u017A szyi",la:"ramus colli",gr:"splot przyuszniczy, ga\u0142\u0105\u017A dolna",ruch:["m. szeroki szyi"],str:"219"}},ui=(i,t,e)=>Array.from({length:t},(n,s)=>({id:`m-${i}-${s}`,cel:i,ton:"ruch",nr:s,war:2,droga:["jr","kol","mR","mR2","pw",...e(s)]})),ha=(i,t,e,n)=>Array.from({length:e},(s,r)=>({id:`${t[0]}-${i}-${r}`,cel:i,ton:t,nr:r,war:2,droga:[t==="czucie"?"jc":"jp","pos","pw",...n(r)]}));function k0(){let i=["pw","gen","zst1"],t=["gen","zst1","zst2","zst3","otw"];return[...ha("skal","przyw",2,e=>["skal","skal2","skz"]),...ha("skal","czucie",1,e=>["skal","skal2","skz"]),...ha("struna","czucie",2,e=>["gen","zst1","zst2","zst3","str1","str2","jez","jezS"]),...ha("struna","przyw",2,e=>["gen","zst1","zst2","zst3","str1","str2","jez","jezZ"]),...ui("strzem",1,()=>["gen","zst1","strz"]),...ui("skron",2,()=>[...t,"pien","gora","skron"]),...ui("jarz",2,()=>[...t,"pien","gora","jarz"]),...ui("polic",2,()=>[...t,"pien","gora","polic"]),...ui("brzez",1,()=>[...t,"pien","dol","brzez"]),...ui("szyi",1,()=>[...t,"pien","dol","szyi"]),...ui("dwub",2,e=>[...t,"dwub",e?"dw2":"dw1"]),...ui("uszny",2,e=>[...t,"uszny",e?"usz2":"usz1"])]}var L0=["skal","struna","strzem","skron","jarz","polic","brzez","szyi","dwub","uszny"];function D0(){let i=L0;return{jr:{os:[[148,292],[136,246],[112,196]],kol:i,ciasno:.3,sila:.4},kol:{os:[[98,158],[112,132],[138,136],[160,164]],kol:i,ciasno:.3,sila:.5},mR:{os:[[190,226],[222,280],[252,300]],kol:i,ciasno:.42},mR2:{os:[[286,304],[316,296]],kol:i,ciasno:.8},jc:{os:[[212,184],[230,206]],kol:i,ciasno:.8},jp:{os:[[196,236],[220,242]],kol:i,ciasno:.8},pos:{os:[[262,252],[312,238]],kol:["p-skal","skal","struna"],ciasno:1},pw:{os:[[384,244],[440,226],[472,218]],kol:i},gen:{os:[[552,240],[562,262],[556,290]],kol:i,sila:.5},zst1:{os:[[540,322],[530,344]],kol:i},zst2:{os:[[512,396],[506,436]],kol:i},zst3:{os:[[502,466],[501,492]],kol:i},otw:{os:[[502,548],[510,584]],kol:i},skal:{os:[[580,178],[660,166]],kol:["p-skal-0","p-skal-1","c-skal-0"]},skal2:{os:[[720,164],[860,164]],kol:["p-skal-0","p-skal-1","c-skal-0"]},skz:{os:[[906,164],[924,164]],kol:["p-skal-0","p-skal-1","c-skal-0"]},strz:{os:[[588,372],[612,372],[634,368]],sila:.5},str1:{os:[[556,484],[588,436],[634,408]],kol:["c-struna-0","c-struna-1","p-struna-0","p-struna-1"],sila:.5},str2:{os:[[700,396],[760,400]],kol:["c-struna-0","c-struna-1","p-struna-0","p-struna-1"]},jez:{os:[[812,412],[858,430]],kol:["c-struna-0","c-struna-1","p-struna-0","p-struna-1"]},jezS:{os:[[920,420],[1e3,384]]},jezZ:{os:[[900,456],[922,466]]},pien:{os:[[578,648],[650,658],[700,652]],kol:i},gora:{os:[[762,632],[806,612]],kol:i},dol:{os:[[762,672],[806,690]],kol:i},skron:{os:[[884,566],[1e3,548]]},jarz:{os:[[884,602],[1e3,597]]},polic:{os:[[884,641],[1e3,646]]},brzez:{os:[[884,698],[1e3,695]]},szyi:{os:[[876,728],[1e3,744]]},dwub:{os:[[530,658],[534,684]],kol:i},dw1:{os:[[554,706],[566,726]]},dw2:{os:[[508,706],[492,726]]},uszny:{os:[[462,622],[424,626]],kol:i},usz1:{os:[[382,598],[370,566]]},usz2:{os:[[354,640],[318,626]]}}}function ua(i){let t=V("svg",{viewBox:"0 0 1280 800",class:"schemat drzewko",preserveAspectRatio:"xMidYMid meet",role:"img","aria-label":"Drzewko nerwu twarzowego prawego, widok z boku"},i),e=ps(t);ca(e);let n=new Nn(t,{szer:4.1,przerwa:.25,krok:4,odcinki:D0(),nici:k0()}),s=n.o.odcinki;e.insertAdjacentHTML("beforeend",'<linearGradient id="g-kosc" x1="0" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="#FDFBFF"/><stop offset=".55" stop-color="#EFE8F8"/><stop offset="1" stop-color="#D9CCEC"/></linearGradient><filter id="f-wglab" filterUnits="userSpaceOnUse" x="0" y="0" width="1280" height="800"><feOffset dx="0" dy="3" in="SourceAlpha" result="o"/><feGaussianBlur stdDeviation="3" in="o" result="b"/><feComposite in="SourceAlpha" in2="b" operator="out" result="c"/><feFlood flood-color="#4A2E88" flood-opacity=".5"/><feComposite in2="c" operator="in" result="d"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="d"/></feMerge></filter>');let r=V("g",{class:"tlo-schematu"},t),o=(S,w)=>{let m=V("g",{filter:"url(#f-cien2)"},r);V("path",{d:S,fill:w,stroke:"#fff","stroke-width":3.2,"stroke-linejoin":"round"},m),V("path",{d:S,fill:"none",stroke:"#C2B0DE","stroke-width":1},r)};o("M44 112C84 84 140 84 182 104C226 126 252 160 262 206C272 262 262 316 232 350C196 390 118 408 44 402Z","url(#g-porc)"),V("path",{d:"M52 122V392",stroke:"#B9A6DA","stroke-width":1.3,"stroke-dasharray":"1 5","stroke-linecap":"round"},r);let a="M376 158C402 114 490 92 582 102C664 110 726 132 736 192C744 240 734 300 738 356C742 420 726 468 670 498C624 522 580 528 554 552C538 570 476 570 460 548C436 516 418 470 400 420C374 350 348 220 376 158Z";o(a,"url(#g-kosc)"),V("path",{d:"M592 318C620 298 682 302 706 332C722 358 712 420 682 438C644 456 604 442 588 410C576 382 576 334 592 318Z",fill:"#E1D5F1",filter:"url(#f-wglab)"},r),V("clipPath",{id:"c-kosc"},e).innerHTML=`<path d="${a}"/>`;let l=n.osDrogi(["pw","gen","zst1","zst2","zst3","otw"]);V("path",{d:l.map((S,w)=>(w?"L":"M")+S[0].toFixed(1)+" "+S[1].toFixed(1)).join(""),fill:"none",stroke:"#D0C0E8","stroke-width":106,"stroke-linejoin":"round",filter:"url(#f-wglab)","clip-path":"url(#c-kosc)"},r),V("path",{d:"M632 592C690 560 782 562 826 588C860 612 860 668 842 706C818 744 730 744 678 722C622 700 588 628 632 592Z",fill:"url(#g-porc)",opacity:.92,stroke:"#fff","stroke-width":2,filter:"url(#f-cien2)"},r);let c=V("g",{class:"obcy"},r);for(let[S,w]of[[17,"#A995CE"],[14.5,"#E6DDF3"],[5,"#FFFFFF"]])V("path",{d:"M868 300C862 350 868 400 902 422C934 440 966 424 1004 398",fill:"none",stroke:w,"stroke-width":S,"stroke-linecap":"round",opacity:S<6?.8:1,transform:S<6?"translate(-2 -2)":null},c);let h=V("g",{},t),p=V("g",{},t),d=V("g",{},t),g=V("g",{class:"napisy"},t),x=V("g",{class:"pola"},t),_=V("g",{class:"jadra"},h);yn(_,150,306,25,"ruch",{sp:.7,kat:-20}),yn(_,124,166,12,"zwoj",{sp:.95});let f=V("g",{},p),u=(S,w,m,y)=>{let C=V("g",{class:`nic ton-${w}${y?" zazwojowe":""}`,"data-cel":m},f);return y||V("path",{class:"nb",d:S,"stroke-width":4.6},C),V("path",{class:"ns",d:S,"stroke-width":y?3.3:3},C),y||V("path",{class:"nj",d:S,"stroke-width":1.1},C),C},M=[u("M752 268C768 214 786 180 836 176L922 175","wspol","skal"),u("M922 170C962 188 982 222 1002 228","czucie","skal"),u("M950 156C976 138 988 124 1002 121","przyw","skal",1),u("M954 166C976 170 988 174 1002 175","przyw","skal",1),u("M950 466C970 466 984 456 1002 453","przyw","struna",1),u("M948 474C968 484 984 498 1002 502","przyw","struna",1)];n.rysuj(p);for(let S of[[356,250,-17,88,8],[502,556,88,74,8],[734,164,0,17,5.5],[812,166,0,22,5.5],[724,397,4,20,5.5]])yu(h,d,...S);yn(d,574,214,27,"czucie",{kr:.76,kat:42,sp:.74}),yn(d,938,164,19,"pw"),yn(d,936,470,15,"pw"),yn(d,204,174,14,"czucie",{sp:.8,kat:30}),yn(d,182,232,13,"pw",{sp:.8,kat:10}),$s(d,1016,122,.82),$s(d,1016,176,.82),Xl(d,1016,229,.86),Xl(d,1016,382,.86),$s(d,1016,454,.82),$s(d,1016,504,.82);for(let[S,w,m]of[[1012,548,90],[1012,597,90],[1012,646,90],[1012,695,90],[1012,744,90],[648,367,90],[570,738,24],[487,738,-24],[366,552,-16],[304,621,-72]])la(d,S,w,.8,m);let b=(S,w,m,y,C,R,P)=>{let F=Fn(g,S,w,m,y,C,P);return R&&(F.dataset.cel=R,F.classList.add("cel-n")),F};b(1040,127,"nap-m ciemny","gruczo\u0142 \u0142zowy",null,"skal"),b(1040,181,"nap-m ciemny","gruczo\u0142y nosa i podniebienia",null,"skal"),b(1040,234,"nap-m ciemny","b\u0142ona \u015Bluzowa nosa i podniebienia",null,"skal"),b(1040,387,"nap-m ciemny","smak: przednie 2/3 j\u0119zyka",null,"struna"),b(1040,459,"nap-m ciemny","\u015Blinianka pod\u017Cuchwowa",null,"struna"),b(1040,509,"nap-m ciemny","\u015Blinianka podj\u0119zykowa",null,"struna");for(let[S,w,m,y]of[[548,"skron","gg. skroniowe","czo\u0142o, m. okr\u0119\u017Cny oka u g\xF3ry"],[597,"jarz","gg. jarzmowe","m. okr\u0119\u017Cny oka, mm. jarzmowe"],[646,"polic","gg. policzkowe","m. policzkowy, nos, warga g\xF3rna"],[695,"brzez","g. brze\u017Cna \u017Cuchwy","warga dolna, m. br\xF3dkowy"],[744,"szyi","g. szyi","m. szeroki szyi"]])b(1040,S-2,"nap",m,null,w),b(1040,S+15,"nap-m",y,null,w);b(790,140,"nap","n. skalisty wi\u0119kszy","middle","skal"),b(938,116,"nap-cz",["zw\xF3j skrzyd\u0142owo-","podniebienny"],"middle"),b(744,290,"nap-cz","n. skalisty g\u0142\u0119boki","middle"),b(884,314,"nap-cz","n. j\u0119zykowy","start"),b(798,385,"nap","struna b\u0119benkowa","middle","struna",{transform:"rotate(4 798 385)"}),b(918,502,"nap-cz","zw\xF3j pod\u017Cuchwowy","middle"),b(650,346,"nap","n. strzemi\u0105czkowy","middle","strzem",{style:"font-size:14.5px"}),b(676,464,"nap-cz","jama b\u0119benkowa","middle"),b(612,236,"nap-cz","zw\xF3j kolanka","start"),b(338,338,"nap-cz",["otw\xF3r s\u0142uchowy","wewn\u0119trzny"],"middle"),b(560,566,"nap-cz","otw\xF3r rylcowo-sutkowy","start"),b(740,716,"nap-cz","splot przyuszniczy","middle"),b(470,132,"nap-cz","ko\u015B\u0107 skroniowa","middle"),b(68,384,"nap-cz","most"),b(436,666,"nap","n. uszny tylny","end","uszny"),b(588,772,"nap-m ciemny",["m. dwubrzu\u015Bcowy,","brzusiec tylny"],"middle","dwub",{wys:15,y:766}),b(476,766,"nap-m ciemny",["m. rylcowo-","-gnykowy"],"middle","dwub",{wys:15}),b(508,692,"nap","g. dwubrzu\u015Bcowa","end","dwub");let E=V("g",{class:"legenda"},g);[["ruch","j\u0105dro n. twarzowego","ruch"],["czucie","j\u0105dro pasma samotnego","czucie i smak"],["pw","j\u0105dro \u015Blinowe g\xF3rne","gruczo\u0142y (przywsp\xF3\u0142czulne)"],["zwoj","j\u0105dro n. odwodz\u0105cego","w\u0142\xF3kna ruchowe okr\u0105\u017Caj\u0105 je"]].forEach(([S,w,m],y)=>{yn(E,58,444+y*41,8.5,S,{sp:1}),Fn(E,77,442+y*41,"nap-m ciemny",w),Fn(E,77,458+y*41,"nap-m",m)});for(let S in Js)for(let w of new Set(n.o.nici.filter(m=>m.cel===S).flatMap(m=>m.droga.slice(S==="struna"?-4:S==="skal"?-3:S==="uszny"||S==="dwub"?-2:-1))))s[w]&&V("path",{d:n.wzdluz(w,0,0),class:"traf-l","data-cel":S,"stroke-width":30},x);return{svg:t,S:n,O:s,dod:M}}function vu(i,{naPostaci:t,wroc:e}={}){let n=st("div",{class:"warstwa kartka"}),s=st("div",{class:"warstwa plansza"}),{svg:r,S:o,dod:a}=ua(s),l="ogladaj",c=st("aside",{class:"karta mleko","aria-live":"polite"}),h=an("nozyczki","Przetnij",()=>g(l==="tnij"?"ogladaj":"tnij"),{"aria-pressed":"false"});n.append(s,on({tytul:"Nerw twarzowy",la:"nervus facialis (VII)",wroc:e,prawe:[h,an("postac","Na postaci",()=>t&&t("n7"))]}),c),i.append(n);let p=(M,b,E)=>E&&E.length?st("section",{class:"co",html:Ri[M]},st("h3",{},b),st("ul",{},E.map(S=>st("li",{},S)))):null,d=(M,b,E,S)=>{c.replaceChildren(st("button",{class:"zamknij","aria-label":"Zamknij",onclick:()=>_(null)},We("zamknij")),st("h2",{},M),...b?[st("p",{class:"la",lang:"la"},b)]:[],st("div",{class:"tresc"},E.filter(Boolean),S&&st("p",{class:"zrodlo"},"Bochenek, s. "+S))),c.classList.add("jest"),s.classList.add("z-karta")};function g(M){l=M,h.setAttribute("aria-pressed",M==="tnij"),r.classList.toggle("tnie",M==="tnij"),_(null)}function x(){o.przetnij(null),o.wybierz(null),a.forEach(M=>M.classList.remove("cicha","zgaszona")),r.querySelectorAll(".cel-n").forEach(M=>M.classList.remove("cichy"))}function _(M){if(x(),!M){c.classList.remove("jest"),s.classList.remove("z-karta");return}o.wybierz(E=>E.cel===M),a.forEach(E=>E.classList.toggle("cicha",E.dataset.cel!==M)),r.querySelectorAll(".cel-n").forEach(E=>E.classList.toggle("cichy",E.dataset.cel!==M));let b=Js[M];d(b.pl[0].toUpperCase()+b.pl.slice(1),b.la,[b.opis&&st("p",{class:"opis"},b.opis),p("ruch","Porusza",b.ruch),p("czucie","Czuje",b.czucie),p("gruczol","Pobudza",b.przyw)],b.str)}function f(M,b){x();let E=o.przetnij(M,b),S=E.cale,w=["skron","jarz","polic","brzez","szyi"].filter(y=>S.includes(y)),m=[];w.length&&m.push(["ruch","Mi\u0119\u015Bnie wyrazowe",w.length===5?Zs.twarz[1]:Js[w[0]].ruch.join(", ")]),S.includes("struna")&&m.push(["czucie","Smak i \u015Blina",Zs.struna[1]+"; s\u0142absze wydzielanie \u015Blinianek"]),S.includes("strzem")&&m.push(["ruch","M. strzemi\u0105czkowy",Zs.strzem[1]]),S.includes("skal")&&m.push(["gruczol","\u0141zy i nos","bez pobudzenia gruczo\u0142u \u0142zowego; "+Zs.skal[1]]),m.length||m.push(["ruch","Nie dzia\u0142a",S.flatMap(y=>Js[y].ruch||[]).join(", ")]),a.forEach(y=>y.classList.toggle("zgaszona",S.includes(y.dataset.cel)&&!y.classList.contains("ton-wspol"))),r.querySelectorAll(".cel-n").forEach(y=>y.classList.toggle("cichy",!S.includes(y.dataset.cel))),d("Czego zabraknie",null,m.map(([y,C,R])=>st("section",{class:"co",html:Ri[y]},st("h3",{},C),st("p",{},R))),"219\u2013220")}function u(M,b){let E=[1e9];for(let S in o.o.odcinki){let w=o.o.odcinki[S];w.P.forEach((m,y)=>{let C=Math.max(0,Math.hypot(m[0]-M,m[1]-b)-w.szer/2);C<E[0]&&(E=[C,S,y/(w.P.length-1)])})}return E}return r.addEventListener("click",M=>{let b=new DOMPoint(M.clientX,M.clientY).matrixTransform(r.getScreenCTM().inverse());if(l==="tnij"){let S=u(b.x,b.y);S[0]<22?f(S[1],Math.min(.9,Math.max(.1,S[2]))):_(null);return}let E=M.target.closest("[data-cel]");_(E?E.dataset.cel:null)}),{el:n,svg:r,S:o,pokaz:_,tnij:f,ustTryb:g}}function Un(i,t=1){let e=i.length,n=`M${i[0][0]} ${i[0][1]}`;for(let s=0;s<e;s++){let r=i[(s-1+e)%e],o=i[s],a=i[(s+1)%e],l=i[(s+2)%e],c=t/6;n+=`C${da(o[0]+(a[0]-r[0])*c)} ${da(o[1]+(a[1]-r[1])*c)} ${da(a[0]-(l[0]-o[0])*c)} ${da(a[1]-(l[1]-o[1])*c)} ${a[0]} ${a[1]}`}return n+"Z"}var da=i=>Math.round(i*10)/10,Mu=i=>i.map(([t,e])=>[-t,e]).reverse(),Yn=i=>[...i,...Mu(i).filter(([t])=>t<-.5)],Xe=(i,t,e,n,s=0)=>({e:[i,t,e,n,s]}),di={srod:{n:"\u015Ar\xF3dm\xF3zgowie",poz:"na wysoko\u015Bci wzg\xF3rk\xF3w g\xF3rnych",la:"mesencephalon",str:"239\u2013248",w:340,obrys:Yn([[0,-84],[18,-96],[52,-100],[86,-84],[112,-52],[140,-22],[160,14],[160,56],[138,92],[104,112],[70,112],[42,92],[22,66],[0,56]]),cz:[["wzg","sz",[[14,-74],[40,-84],[74,-70],[92,-46],[74,-40],[44,-58],[18,-62]],"wzg\xF3rek g\xF3rny"],["szs","sz2",[[0,-76],[22,-66],[30,-44],[18,-22],[0,-12]],"istota szara \u015Brodkowa",1],["wod","pl",[[0,-58],[7,-46],[0,-32]],"wodoci\u0105g m\xF3zgu",1],["okr","ru",Xe(9,-14,6,10,-28),"j\u0105dro n. okoruchowego"],["czer","rubin",Xe(42,26,25,25),"j\u0105dro czerwienne"],["wst","cz",[[72,8],[90,-20],[98,-44],[106,-40],[104,-10],[84,24],[72,26]],"wst\u0119ga przy\u015Brodkowa"],["ist","ci",[[38,66],[66,62],[98,36],[122,2],[132,12],[122,46],[92,78],[58,88],[40,82]],"istota czarna"],["odn","odn",[[134,8],[154,20],[152,54],[132,84],[102,102],[72,102],[50,86],[64,90],[96,82],[126,50]],"odnoga m\xF3zgu"]],droga:[[132,34],[146,50],[130,78],[104,94],[80,96],[92,82],[118,60]],os:[106,74],nap:{czer:-1,ist:-1,odn:-1,wzg:1,wod:1,szs:1,wst:1,okr:1}},most:{n:"Most",poz:"na wysoko\u015Bci wzg\xF3rka twarzowego",la:"pons",str:"159\u2013170",w:380,obrys:Yn([[0,-66],[16,-76],[48,-80],[66,-64],[84,-92],[140,-96],[152,-60],[150,-6],[166,22],[148,62],[104,100],[58,120],[22,118],[0,104]]),cz:[["kom","pl",[[0,-70],[22,-84],[54,-86],[76,-98],[40,-112],[0,-106]],"komora czwarta",1],["odw","ru",Xe(17,-54,9,7),"j\u0105dro n. odwodz\u0105cego"],["twa","ru",Xe(58,-18,11,9),"j\u0105dro n. twarzowego"],["v","cz",Xe(76,-40,10,14,20),"j\u0105dro pasma rdzeniowego n. V"],["wst","cz",[[4,6],[30,2],[64,12],[74,22],[40,26],[6,22]],"wst\u0119ga przy\u015Brodkowa"],["jm","sz2",[[8,36],[40,34],[80,42],[96,58],[74,88],[34,102],[8,92]],"j\u0105dra mostu"],["konar","wl",[[108,-84],[138,-84],[140,-20],[128,10],[112,-20]],"konar \u015Brodkowy m\xF3\u017Cd\u017Cku"]],peczki:[[34,56,15,11],[64,58,13,11],[48,76,13,9],[84,68,8,8],[22,76,8,8]],os:[50,64],nap:{odw:-1,wst:-1,jm:-1,kom:1,v:1,twa:1,konar:1}},oliw:{n:"Rdze\u0144 przed\u0142u\u017Cony",poz:"przez j\u0105dra oliwki",la:"medulla oblongata",str:"152\u2013158",w:300,obrys:Yn([[0,-62],[14,-82],[44,-98],[72,-92],[104,-76],[122,-44],[118,-8],[128,24],[122,58],[92,78],[66,96],[34,104],[8,96],[0,58]]),cz:[["pod","ru",Xe(14,-56,8,10),"j\u0105dro n. podj\u0119zykowego"],["gb","pw",Xe(33,-66,8,7),"j\u0105dro grzbietowe n. b\u0142\u0119dnego"],["sam","cz",Xe(52,-62,8,8),"j\u0105dro pasma samotnego"],["v","cz",Xe(88,-36,11,18,-14),"j\u0105dro pasma rdzeniowego n. V"],["dwu","ru",Xe(62,-10,5,6),"j\u0105dro dwuznaczne"],["wst","cz",[[3,-34],[15,-34],[18,10],[16,50],[4,52]],"wst\u0119ga przy\u015Brodkowa"],["oli","oliwka",null,"j\u0105dro oliwki"],["pir","odn",[[8,64],[30,60],[58,74],[54,90],[32,98],[10,92]],"piramida"],["kon","wl",[[92,-72],[108,-58],[112,-34],[104,-22],[100,-48]],"konar dolny m\xF3\u017Cd\u017Cku"]],droga:[[10,67],[30,64],[54,75],[50,87],[32,94],[12,89]],os:[32,80],nap:{gb:-1,wst:-1,oli:-1,pir:-1,pod:1,sam:1,v:1,dwu:1}},skrz:{n:"Skrzy\u017Cowanie piramid",poz:"granica rdzenia przed\u0142u\u017Conego i kr\u0119gowego",la:"decussatio pyramidum",str:"105, 147\u2013148",w:240,obrys:Yn([[0,-84],[10,-94],[44,-92],[80,-72],[102,-34],[106,8],[92,50],[62,82],[28,94],[6,86],[0,48]]),cz:[["smu","cz",[[8,-74],[20,-80],[24,-56],[18,-30],[10,-34]],"j\u0105dro smuk\u0142e"],["kli","cz",[[36,-76],[50,-68],[44,-42],[30,-26],[30,-48]],"j\u0105dro klinowate"],["v","cz",Xe(80,-28,14,12,18),"j\u0105dro pasma rdzeniowego n. V"],["szs","sz2",[[0,-28],[26,-24],[48,-12],[40,2],[18,2],[0,6]],"istota szara \u015Brodkowa",1],["kan","pl",Xe(0,-12,3.4,5),"kana\u0142 \u015Brodkowy",1],["rog","sz",[[30,14],[48,12],[60,26],[54,46],[38,50],[28,32]],"r\xF3g przedni"]],krzyz:1,os:[16,68],nap:{kan:-1,rog:-1,skrz:-1,smu:1,kli:1,v:1}},szyj:{n:"Rdze\u0144, cz\u0119\u015B\u0107 szyjna",poz:"zgrubienie szyjne",la:"pars cervicalis",str:"69\u201373, 106",w:270,obrys:Yn([[0,-78],[8,-84],[48,-84],[94,-62],[122,-22],[120,20],[92,58],[52,80],[16,84],[3,74],[0,26]]),cz:[["h","szH",[[0,-10],[14,-12],[28,-28],[46,-54],[60,-66],[66,-60],[58,-42],[42,-18],[44,-2],[66,6],[84,22],[80,44],[58,52],[38,46],[26,28],[16,12],[0,8]],"r\xF3g tylny|r\xF3g przedni",1],["kan","pl",Xe(0,-1,3,3.6),"kana\u0142 \u015Brodkowy",1],["smu","cz",[[3,-76],[16,-78],[16,-44],[8,-18],[3,-18]],"p\u0119czek smuk\u0142y"],["kli","cz",[[20,-78],[46,-74],[40,-52],[24,-28],[12,-18],[20,-46]],"p\u0119czek klinowaty"],["rw","cz",[[98,26],[110,20],[100,44],[86,56],[82,50]],"droga rdzeniowo-wzg\xF3rzowa boczna"]],droga:[[62,-30],[82,-44],[100,-26],[98,-4],[78,-4],[60,-14]],droga2:[[3,34],[12,40],[16,66],[12,78],[4,72]],os:[80,-22],os2:[9,58],rog:[66,32],nap:{smu:-1,rw:-1,h1:-1,dp:-1,kli:1,h2:1,db:1}},pier:{n:"Rdze\u0144, cz\u0119\u015B\u0107 piersiowa",poz:"segment Th5",la:"pars thoracica",str:"73, 106",w:210,obrys:Yn([[0,-72],[8,-78],[44,-74],[76,-48],[88,-8],[80,32],[52,64],[18,76],[3,68],[0,24]]),cz:[["h","szH",[[0,-8],[12,-10],[22,-30],[32,-56],[40,-64],[44,-56],[36,-32],[28,-8],[38,-2],[32,8],[38,24],[34,38],[22,36],[16,16],[0,8]],"r\xF3g boczny",1],["kan","pl",Xe(0,0,3,3.4),"kana\u0142 \u015Brodkowy",1],["smu","cz",[[3,-70],[24,-70],[20,-40],[8,-16],[3,-16]],"sznur tylny"]],droga:[[44,-28],[60,-34],[70,-16],[66,0],[48,-2],[42,-12]],droga2:[[3,32],[11,38],[13,58],[4,66]],os:[57,-16],os2:[8,50],rog:[30,28],nap:{smu:-1,dp:-1,h:1,db:1}},ledz:{n:"Rdze\u0144, cz\u0119\u015B\u0107 l\u0119d\u017Awiowa",poz:"zgrubienie l\u0119d\u017Awiowe",la:"pars lumbalis",str:"73, 106",w:230,obrys:Yn([[0,-74],[8,-80],[46,-76],[82,-50],[98,-8],[88,36],[56,70],[18,80],[3,70],[0,30]]),cz:[["h","szH",[[0,-10],[16,-14],[28,-34],[38,-58],[54,-64],[62,-52],[52,-30],[40,-10],[52,0],[70,12],[72,36],[54,50],[34,46],[22,28],[14,12],[0,10]],"r\xF3g przedni",1],["kan","pl",Xe(0,0,3,3.6),"kana\u0142 \u015Brodkowy",1],["smu","cz",[[3,-72],[28,-72],[24,-44],[10,-18],[3,-18]],"p\u0119czek smuk\u0142y"]],droga:[[60,-32],[78,-34],[88,-14],[80,0],[64,-4],[56,-16]],os:[74,-18],rog:[56,26],nap:{smu:-1,h:1,db:1}}},N0={sz:"url(#p-sz)",sz2:"url(#p-sz2)",szH:"url(#p-szH)",cz:"url(#p-cz)",ru:"url(#p-ru)",pw:"url(#p-pw)",pl:"url(#p-pl)",ci:"url(#p-ci)",wl:"url(#p-wl)",odn:"#FFFDF6",rubin:"url(#p-rubin)"};function wu(i){let t=(e,n,s,r)=>`<linearGradient id="${e}" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="${n}"/><stop offset="${r?.5:1}" stop-color="${s}"/>${r?`<stop offset="1" stop-color="${r}"/>`:""}</linearGradient>`;i.insertAdjacentHTML("beforeend",t("p-plyta","#FFFFFF","#F8F4FC","#E9E0F5")+t("p-sz","#D3C3EE","#B49FDD")+t("p-sz2","#E4DAF5","#CDBCEA")+t("p-szH","#CDBBEC","#A98FD8")+t("p-cz","#9CC1F3","#5E95E2")+t("p-ru","#EE8BA3","#D04A70")+t("p-pw","#FAC08A","#EE8F37")+t("p-pl","#C9ECF5","#86CADF")+t("p-ci","#6F5798","#3F2A63")+t("p-wl","#FBEBC4","#EFCB7C")+t("p-rubin","#E2BBD3","#B987B4")+'<radialGradient id="p-droga"><stop offset="0" stop-color="#E0456D"/><stop offset="1" stop-color="#C42B55"/></radialGradient>')}var Ks=(i,t,e)=>t.e?V("ellipse",{cx:t.e[0],cy:t.e[1],rx:t.e[2],ry:t.e[3],transform:t.e[4]?`rotate(${t.e[4]} ${t.e[0]} ${t.e[1]})`:null,...e},i):V("path",{d:Un(t),...e},i),ql=i=>i.e?{e:[-i.e[0],i.e[1],i.e[2],i.e[3],-i.e[4]]}:Mu(i);function F0(i){let t=[],n=(r,o)=>[i*(82+Math.cos(r)*o*1.05),31+Math.sin(r)*o*.86],s=r=>-2.62+r/46*5.1;for(let r=0;r<=46;r++){let o=s(r);t.push(n(o,27+3.6*Math.sin(o*7.5)))}for(let r=46;r>=0;r--){let o=s(r);t.push(n(o,20.5+3.6*Math.sin(o*7.5)))}return t}function fa(i,t,{strona:e=1,duzy:n=!1,droga:s=!0}={}){let r=di[t],o=V("g",{class:"przekroj-tkanki","data-poziom":t},i);V("path",{d:Un(r.obrys),fill:"url(#p-plyta)",stroke:"#fff","stroke-width":n?5:4,class:"plyta"},o),V("path",{d:Un(r.obrys),fill:"none",stroke:"#A893CF","stroke-width":n?1.4:2},o);for(let[c,h,p,,d]of r.cz){let g={fill:N0[h]||"#ddd",stroke:h==="odn"?"#E3D3A6":"#fff","stroke-opacity":.85,"stroke-width":h==="odn"?1:1.3,class:"st","data-st":c};if(c==="oli"){for(let x of[-1,1])V("path",{d:Un(F0(x),.9),fill:"url(#p-sz)",stroke:"#8E74C4","stroke-width":.9,class:"st","data-st":c},o);continue}d?(Ks(o,p.e?p:Yn(p),g),h==="szH"&&n&&V("path",{d:Un(Yn(p)),fill:"none",stroke:"#8E74C4","stroke-width":.8},o)):(Ks(o,p,g),Ks(o,ql(p),g))}let a=V("g",{class:"droga-w-przekroju"},o),l=c=>s&&c===e?{fill:"url(#p-droga)",stroke:"#fff","stroke-width":1.4}:{fill:"#F3C6D1",stroke:"#fff","stroke-width":1.2,opacity:.75};if(r.droga)for(let c of[-e,e])Ks(a,c>0?r.droga:ql(r.droga),l(c));if(r.droga2)for(let c of[e,-e])Ks(a,c>0?r.droga2:ql(r.droga2),c===-e&&s?{fill:"url(#p-droga)",stroke:"#fff","stroke-width":1.2}:l(0));if(r.peczki)for(let c of[-e,e])for(let[h,p,d,g]of r.peczki)V("ellipse",{cx:h*c,cy:p,rx:d,ry:g,...l(c)},a);if(r.krzyz){for(let c of[e,-e])for(let h=0;h<6;h++){let p=h*5.2;for(let[d,g]of c===e&&s?[[4.4,"#fff"],[3.3,"#C42B55"]]:[[4.4,"#fff"],[3.3,"#F0B9C7"]])V("path",{d:`M${-c*(31-p*.55)} ${80-p*.5}C${-c*(16-p*.3)} ${56-p} ${c*(2+p*.4)} ${40-p*.8} ${c*(50+p*.8)} ${14-p*1.05}`,fill:"none",stroke:g,"stroke-width":d,"stroke-linecap":"round"},a)}for(let c of[-1,1])V("ellipse",{cx:c*22,cy:76,rx:15,ry:10,...c===-e&&s?{fill:"url(#p-droga)",stroke:"#fff"}:{fill:"#F3C6D1",stroke:"#fff",opacity:.8}},a)}return o}var Su=i=>i.map(([t,e])=>[-t,e]).reverse(),bu=i=>[...i,...Su(i).filter(([t])=>t<-.5)],U0=[[6,-46],[6,-74],[14,-100],[44,-113],[84,-108],[122,-90],[152,-60],[169,-24],[170,10]],O0=[[166,44],[168,66],[154,90],[126,103],[94,100],[66,86]];function Au(i,t){let e=Bl(i,2),n=e.length,s=[],r=c=>{let h=e[Math.max(0,c-3)],p=e[Math.min(n-1,c+3)],d=Math.hypot(p[0]-h[0],p[1]-h[1])||1;return[(p[1]-h[1])/d,-(p[0]-h[0])/d]},o=(c,h)=>{let p=Math.max(0,Math.min(n-1,Math.round(c*(n-1)))),d=r(p);return[e[p][0]+d[0]*h,e[p][1]+d[1]*h]},a=0,l=(c,h)=>{let p=h-c;s.push(o(c+p*.24,3.6),o(c+p*.5,5.4),o(c+p*.76,3.6))};for(let[c,h]of t)l(a,c),s.push(o(c-.011,-1),o(c-.006,-h*.6),o(c,-h),o(c+.006,-h*.6),o(c+.011,-1)),a=c;return l(a,1),{W:s,p:o}}var Tu=Au(U0,[[.15,6],[.28,13],[.385,17],[.49,24],[.6,17],[.705,21],[.81,15],[.91,12]]),B0=Au(O0,[[.27,11],[.52,13],[.8,7]]),V0=bu([[0,-40],...Tu.W,[158,22],[134,14],[112,8],[101,8],[103,17],[120,22],[144,30],[160,36],...B0.W,[56,78],[46,66],[40,74],[30,78],[14,71],[0,67]]),jl=(i,t=7)=>Tu.p(i,-t),Yl=[["cialo","#FFF7E3",[[0,-40],[30,-42],[58,-54],[74,-56],[60,-44],[36,-33],[0,-30]],"cia\u0142o modzelowate",1],["komb","url(#p-pl)",[[4,-27],[22,-30],[44,-39],[53,-35],[40,-22],[20,-13],[5,-15]],"komora boczna"],["kom3","url(#p-pl)",[[0,-6],[3.4,6],[3,26],[0,34]],"komora trzecia",1],["ogon","url(#p-sz)",{e:[60,-27,8,12,34]},"j\u0105dro ogoniaste"],["wzg","url(#p-sz)",[[5,-8],[22,-14],[38,-8],[43,8],[32,24],[14,22],[5,12]],"wzg\xF3rze"],["gb","url(#p-sz2)",[[62,10],[76,-8],[82,6],[80,24],[68,24]],"ga\u0142ka blada"],["skor","url(#p-sz)",[[80,-14],[92,-20],[101,-8],[101,10],[92,28],[84,24],[86,6]],"skorupa"],["hip","url(#p-sz)",[[56,56],[68,50],[80,56],[78,68],[66,68],[70,60],[60,63]],"hipokamp"]];function pa(i,{duzy:t=!1}={}){let e=Un(V0,.92),n="c-pol"+(t?"d":""),s=V("g",{class:"przekroj-tkanki","data-poziom":"kora"},i);V("clipPath",{id:n},s).innerHTML=`<path d="${e}"/>`,V("path",{d:e,fill:"#fff",stroke:"#fff","stroke-width":5,class:"plyta"},s),V("path",{d:e,fill:"url(#p-plyta)"},s),V("path",{d:e,fill:"none",stroke:"url(#p-szH)","stroke-width":15,"clip-path":`url(#${n})`,class:"st","data-st":"kora"},s),V("path",{d:e,fill:"none",stroke:"#8E74C4","stroke-width":1.2},s);for(let[r,o,a,,l]of Yl){let c={fill:o,stroke:"#fff","stroke-width":1.2,class:"st","data-st":r};for(let h of l?[0]:[1,-1])a.e?V("ellipse",{cx:a.e[0]*h,cy:a.e[1],rx:a.e[2],ry:a.e[3],transform:`rotate(${a.e[4]*h} ${a.e[0]*h} ${a.e[1]})`,...c},s):V("path",{d:Un(h===0?bu(a):h>0?a:Su(a)),...c},s)}return s}var Fe=392,vn=.62,ms=.37,Pi=["kora","srod","most","oliw","skrz","szyj","pier","ledz"],Te={kora:202,srod:350,most:416,oliw:483,skrz:554,szyj:627,pier:690,ledz:746},Qs={kora:["Kora i torebka wewn\u0119trzna","przekr\xF3j czo\u0142owy p\xF3\u0142kul",["Wi\u0119kszo\u015B\u0107 w\u0142\xF3kien zaczyna si\u0119 w **zakr\u0119cie przed\u015Brodkowym**.","Przez **wieniec promienisty** schodz\u0105 do **torebki wewn\u0119trznej** \u2013 w przedniej cz\u0119\u015Bci jej tylnej odnogi."],"104, 391"],srod:["\u015Ar\xF3dm\xF3zgowie","na wysoko\u015Bci wzg\xF3rk\xF3w g\xF3rnych",["Droga zajmuje **\u015Brodkowe 3/5 odnogi m\xF3zgu**.","Po obu jej stronach biegn\u0105 w\u0142\xF3kna korowo-mostowe."],"239"],most:["Most","na wysoko\u015Bci wzg\xF3rka twarzowego",["W cz\u0119\u015Bci brzusznej wi\u0105zka rozdziela si\u0119 na **p\u0119czki pod\u0142u\u017Cne**, mi\u0119dzy kt\xF3rymi le\u017C\u0105 j\u0105dra mostu."],"104, 159\u2013161"],oliw:["Rdze\u0144 przed\u0142u\u017Cony","przez j\u0105dra oliwki",["W\u0142\xF3kna zbieraj\u0105 si\u0119 z powrotem w jedn\u0105 wi\u0105zk\u0119 \u2013 tworzy ona **piramid\u0119** na przedniej powierzchni."],"105"],skrz:["Skrzy\u017Cowanie piramid","na granicy z rdzeniem kr\u0119gowym",["**80\u201390%** w\u0142\xF3kien przechodzi na drug\u0105 stron\u0119 \u2013 to droga **boczna**.","**10\u201320%** zostaje po swojej stronie \u2013 to droga **przednia**.","Uszkodzenie powy\u017Cej tego miejsca os\u0142abia przeciwn\u0105 stron\u0119 cia\u0142a, a w rdzeniu \u2013 t\u0119 sam\u0105."],"105, 108"],szyj:["Rdze\u0144, cz\u0119\u015B\u0107 szyjna","zgrubienie szyjne",["Droga boczna le\u017Cy w tylnej cz\u0119\u015Bci sznura bocznego. Tu ko\u0144czy si\u0119 **55%** jej w\u0142\xF3kien.","Droga przednia le\u017Cy przy szczelinie po\u015Brodkowej; zwykle ko\u0144czy si\u0119 tutaj albo w cz\u0119\u015Bci piersiowej."],"106\u2013107"],pier:["Rdze\u0144, cz\u0119\u015B\u0107 piersiowa","",["Ko\u0144czy si\u0119 **20%** w\u0142\xF3kien drogi bocznej.","Od zewn\u0105trz przykrywa j\u0105 droga rdzeniowo-m\xF3\u017Cd\u017Ckowa tylna."],"106"],ledz:["Rdze\u0144, cz\u0119\u015B\u0107 l\u0119d\u017Awiowa","zgrubienie l\u0119d\u017Awiowe",["Zosta\u0142o **25%** w\u0142\xF3kien. Droga boczna le\u017Cy tu najbli\u017Cej powierzchni.","Jej koniec wypada zwykle na wysoko\u015Bci **trzeciego segmentu krzy\u017Cowego**."],"106"]},On=(i,t,e="os")=>{let n=di[i][e];return[Fe+t*n[0]*vn,Te[i]+n[1]*vn*ms]};function G0(){let i=[],t={},e=([a,l],c,h=9)=>({os:[[a,l-h],[a,l+h]],ciasno:c,sila:.46});for(let a=0;a<23;a++){let l=a<3?"przod":a<14?"szyj":a<18?"pier":"ledz",c=l==="ledz"?.3+(a-18)*.022:l==="pier"?.425+(a-14)*.022:l==="szyj"?.52+(a-3)*.022:.78+a*.022,h=jl(c,7),p=jl(c,24);t["k"+a]={os:[[Fe-h[0],Te.kora+h[1]],[Fe-p[0],Te.kora+p[1]]],sila:.5},i.push({id:"n"+a,nr:a,cel:l,ton:l==="ledz"?"ruch3":l==="pier"?"ruch2":"ruch",droga:["k"+a,"tor","srod","most","oliw",...l==="przod"?["skrzP","szyjP",...a===0?["pierP"]:[]]:["skrzA","skrz","szyj",...l==="szyj"?[]:["pier"],...l==="ledz"?["ledz"]:[]]]})}let n=i.map(a=>a.id),s=[...n].reverse();t.tor={os:[[Fe-62,Te.kora-18],[Fe-53,Te.kora+6],[Fe-47,Te.kora+34]],kol:s,ciasno:.66,sila:.5},t.srod={...e(On("srod",-1),.82),kol:s},t.most={...e(On("most",-1),1),kol:s},t.oliw={...e(On("oliw",-1),.62),kol:s};let[r,o]=On("oliw",-1);return t.skrzA={os:[[r+2,Te.skrz-26],[Fe-10,Te.skrz-6]],kol:s,ciasno:.62},t.skrz={os:[[Fe+10,Te.skrz+7],[Fe+24,Te.skrz+20]],kol:s,ciasno:.62},t.skrzP={os:[[r+6,Te.skrz+2],[Fe-8,Te.skrz+24]],kol:n,ciasno:.8},t.szyj={...e(On("szyj",1),.5),kol:s},t.pier={...e(On("pier",1),.62),kol:s},t.ledz={...e(On("ledz",1),1),kol:s},t.szyjP={...e(On("szyj",-1,"os2"),.8,7),kol:n},t.pierP={...e(On("pier",-1,"os2"),1,6)},{nici:i,odcinki:t}}function ma(i){let t=V("svg",{viewBox:"0 0 1280 800",class:"schemat pietra",preserveAspectRatio:"xMidYMid meet",role:"img","aria-label":"Droga korowo-rdzeniowa przez pi\u0119tra o\u015Brodkowego uk\u0142adu nerwowego"},i),e=ps(t);ca(e),wu(e),e.insertAdjacentHTML("beforeend",'<linearGradient id="p-bok" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#C3B1E0"/><stop offset=".35" stop-color="#EDE5F7"/><stop offset=".6" stop-color="#DDD0EF"/><stop offset="1" stop-color="#B29DD6"/></linearGradient>');let n=new Nn(t,{szer:2.3,przerwa:.2,krok:4,...G0()}),s=V("g",{class:"stos"},t),r={};n.kaw=[];let o=(h,p,d)=>{let g=V("g",{class:"nici"},h),x=V("g",{class:"nici-cien"},g);for(let _ of n.o.nici){let f=p.map(w=>_.znacz[w]).find(Boolean),u=d.map(w=>_.znacz[w]).find(Boolean);if(!u&&!d.includes("*"))continue;let M=f?Math.round((f[0]+f[1])/2):0,b=u?Math.round((u[0]+u[1])/2):_.P.length-1;if(b-M<2||!f&&p[0]!=="*")continue;let E=fs(_.P.slice(M,b+1));V("path",{d:E,"stroke-width":n.o.szer+6},x);let S=V("g",{class:`nic ton-${_.ton}`,"data-cel":_.cel},g);V("path",{class:"nb",d:E,"stroke-width":n.o.szer+.5},S),V("path",{class:"ns",d:E,"stroke-width":n.o.szer-.8},S),V("path",{class:"nj",d:E,"stroke-width":n.o.szer*.26},S),n.kaw.push({n:_,e:S,k:d[0]})}return g},a=h=>{let p=V("g",{class:"pietro","data-poziom":h,tabindex:0,role:"button","aria-label":Qs[h][0]},s),d=`translate(${Fe} ${Te[h]}) scale(${vn} ${vn*ms})`,g=Un(di[h].obrys);return V("path",{d:g,transform:`translate(${Fe} ${Te[h]+13}) scale(${vn*1.05} ${vn*ms*1.12})`,fill:"#5A3E9A",opacity:.13,class:"cien-p"},p),V("path",{d:g,transform:`translate(${Fe} ${Te[h]+7}) scale(${vn} ${vn*ms})`,fill:"url(#p-bok)",stroke:"#A893CF","stroke-width":1.6},p),fa(V("g",{transform:d},p),h,{strona:["szyj","pier","ledz","skrz"].includes(h)?1:-1}),r[h]=p},l=(h,p,d)=>{let g=di[h].rog,x=Fe+g[0]*vn,_=Te[h]+g[1]*vn*ms,f=V("g",{class:"neuron2","data-cel":h},s),u=`M${x} ${_}C${x+26} ${_+16} ${x+52} ${d} ${p-74} ${d}L${p-14} ${d}`,M=V("g",{class:"nic ton-ruch3","data-cel":h},f);return V("path",{class:"nb",d:u,"stroke-width":5.6},M),V("path",{class:"ns",d:u,"stroke-width":4},M),V("path",{class:"nj",d:u,"stroke-width":1.3},M),yn(f,x,_,6.5,"ruch",{sp:.8}),la(f,p,d,.82,90),f};a("ledz"),l("ledz",566,756),o(s,["pier"],["ledz"]),a("pier"),l("pier",566,701),o(s,["szyj"],["pier"]),o(s,["szyjP"],["pierP"]),a("szyj"),l("szyj",566,640),o(s,["skrzP"],["szyjP"]),o(s,["skrz"],["szyj"]),a("skrz"),o(s,["oliw"],["skrzP"]),o(s,["oliw"],["skrz"]),a("oliw"),o(s,["most"],["oliw"]),a("most"),o(s,["srod"],["most"]),a("srod");let c=r.kora=V("g",{class:"pietro","data-poziom":"kora",tabindex:0,role:"button","aria-label":Qs.kora[0],filter:"url(#f-cien2)"},s);return pa(V("g",{transform:`translate(${Fe} ${Te.kora})`},c)),o(s,["*"],["srod"]),{svg:t,S:n,E:r,stos:s,Y:Te,CX:Fe,SK:vn,KAT:ms,poz:On}}var H0=i=>i.split("**").map((t,e)=>e%2?st("b",{},t):t);function Eu(i,{naPostaci:t,wroc:e}={}){let n=st("div",{class:"warstwa kartka"}),s=st("div",{class:"warstwa plansza"}),r=ma(s),{svg:o,S:a,E:l,Y:c,CX:h}=r,p="skrz",d=st("div",{class:"opis-pietra"}),g=C=>w(Pi[Math.min(Pi.length-1,Math.max(0,Pi.indexOf(p)+C))]),x=st("div",{class:"ster-pietra"},st("button",{class:"guzik szklo",onclick:()=>g(-1)},We("wyzej"),"Wy\u017Cej"),st("button",{class:"guzik szklo",onclick:()=>g(1)},We("nizej"),"Ni\u017Cej"));n.append(s,on({tytul:"Droga korowo-rdzeniowa",la:"tractus corticospinalis",wroc:e,prawe:[an("impuls","Pu\u015B\u0107 impuls",y)]}),d,x),i.append(n);let _=V("g",{class:"winda"},o),f={};V("path",{d:`M40 ${c.kora}V${c.ledz}`,class:"winda-nic"},_);let u=V("path",{d:"",class:"winda-oslonka"},_);for(let C of Pi){let R=c[C],P=f[C]=V("g",{class:"przystanek","data-poziom":C,tabindex:0,role:"button"},_);V("circle",{cx:40,cy:R,r:8},P),Fn(P,60,R+5,"nap-pietro",C==="kora"?"kora":C==="szyj"?"cz\u0119\u015B\u0107 szyjna":C==="pier"?"cz\u0119\u015B\u0107 piersiowa":C==="ledz"?"cz\u0119\u015B\u0107 l\u0119d\u017Awiowa":Qs[C][0].toLowerCase()),V("rect",{x:22,y:R-27,width:190,height:54,class:"traf"},P)}let M=V("g",{class:"konce"},o);for(let[C,R,P]of[[640,"55%","mi\u0119\u015Bnie ko\u0144czyny g\xF3rnej"],[701,"20%","mi\u0119\u015Bnie tu\u0142owia"],[756,"25%","mi\u0119\u015Bnie ko\u0144czyny dolnej"]])Fn(M,590,C+6,"nap-ile",R),Fn(M,640,C+5,"nap-m ciemny",P);let b=V("g",{class:"duzy"},o);function E(C){b.replaceChildren();let R=852,P=292,F=1046,I=C==="kora"?.84:1.02,U=V("g",{transform:`translate(${R} ${P}) scale(${I})`,filter:"url(#f-cien2)"},b),O=["szyj","pier","ledz","skrz"].includes(C)?1:-1,W,D=C==="kora"?0:Math.max(...di[C].obrys.map(ut=>ut[1]))*I,Y=(ut,[_t,q])=>{let ht=R+_t*I,xt=P+q*I,Tt=P+D+20;V("path",{d:`M${ht} ${xt}V${Tt}`,class:"odnosnik wazny"},b),V("circle",{cx:ht,cy:xt,r:3.6,class:"kropka wazna"},b),Fn(b,ht,Tt+18,"nap droga-n",ut,"middle")};if(C==="kora"){pa(U,{duzy:!0});let ut=Yl.map(([_t,,q,ht])=>[ht,q.e?[q.e[0],q.e[1]]:S(q)]);W=[["zakr\u0119t przed\u015Brodkowy",[88,-100],1],["wieniec promienisty",[92,-56],1],...ut.filter(_t=>["komora boczna","j\u0105dro ogoniaste","wzg\xF3rze","skorupa","ga\u0142ka blada"].includes(_t[0])),["torebka wewn\u0119trzna",[55,4],1]],W.sort((_t,q)=>_t[1][1]-q[1][1]);for(let _t of[1])V("path",{d:"M96 -92C92 -66 80 -44 62 -22C56 -6 52 14 47 40",fill:"none",stroke:"#C42B55","stroke-width":7,opacity:.16,"stroke-linecap":"round"},U)}else{let ut=di[C];fa(U,C,{strona:O,duzy:!0}),W=[];for(let[q,ht,xt,Tt]of ut.cz)if(Tt){if(q==="oli"){W.push([Tt,[100,14]]);continue}if(Tt.includes("|")){let[mt,Dt]=Tt.split("|");W.push([mt,[52,-54]],[Dt,[66,36]]);continue}q==="odn"||q==="pir"||W.push([Tt,xt.e?[xt.e[0],xt.e[1]]:S(xt)])}let _t={srod:["odnoga m\xF3zgu",[124,68]],most:["p\u0119czki pod\u0142u\u017Cne",[64,60]],oliw:["piramida",[34,80]],skrz:["skrzy\u017Cowanie",[40,18]],szyj:["droga boczna",[82,-24]],pier:["droga boczna",[57,-16]],ledz:["droga boczna",[74,-18]]}[C];O<0||C==="skrz"?Y(_t[0],C==="skrz"?[0,40]:[-_t[1][0],_t[1][1]]):W.push([_t[0],_t[1],1]),(C==="szyj"||C==="pier")&&W.push(["droga przednia",[-9,60],1]),(C==="ledz"||C==="szyj")&&(W=W.filter(q=>q[0]!=="kana\u0142 \u015Brodkowy"))}W.sort((ut,_t)=>ut[1][1]-_t[1][1]);let X=W.length,et=Math.min(38,296/X),ct=P-(X-1)/2*et;W.forEach(([ut,[_t,q],ht],xt)=>{let Tt=R+_t*I,mt=P+q*I,Dt=ct+xt*et;V("path",{d:`M${Tt} ${mt}L${F-16} ${Dt}H${F-8}`,class:"odnosnik"+(ht?" wazny":"")},b),V("circle",{cx:Tt,cy:mt,r:ht?3.6:2.8,class:"kropka"+(ht?" wazna":"")},b),Fn(b,F,Dt+(ut.length>26?-3:5),ht?"nap droga-n":"nap-m ciemny",ut.length>26?[ut.slice(0,ut.lastIndexOf(" ",26)),ut.slice(ut.lastIndexOf(" ",26)+1)]:ut,null,{wys:15})})}let S=C=>{let R=C,P=0,F=0;for(let I of R)P+=I[0],F+=I[1];return[Math.max(3,P/R.length),F/R.length]};function w(C){p=C;for(let P in l)l[P].classList.toggle("akt",P===C);for(let P in f)f[P].classList.toggle("akt",P===C);u.setAttribute("d",`M40 ${c.kora}V${c[C]}`),E(C);let R=Qs[C];d.replaceChildren(st("h2",{},R[0]),st("p",{class:"gdzie"},R[1]),...R[2].map(P=>st("p",{},H0(P))),st("p",{class:"zrodlo"},"Bochenek, s. "+R[3])),x.children[0].disabled=C==="kora",x.children[1].disabled=C==="ledz"}let m=0;function y(){let C=++m,R=V("g",{class:"iskry"},o),P=["szyj","pier","ledz"].map(W=>{let D=a.o.nici.filter(ut=>ut.cel===W),Y=D[D.length>>1],X=o.querySelector(`.neuron2[data-cel=${W}] .ns`),et=X.getTotalLength(),ct=V("g",{},R);return V("circle",{r:11,fill:"#FFF3C4",opacity:.5},ct),V("circle",{r:5,fill:"#fff",stroke:"#F1BE4C","stroke-width":1.5},ct),{n:Y,q:X,d2:et,e:ct,c:W}}),F=performance.now(),I=.115,U=W=>Pi.findIndex(D=>D===W),O=W=>{if(C!==m){R.remove();return}let D=(W-F)*I,Y=!1,X=0;for(let ct of P){let ut;if(D<ct.n.dl){let _t=1;for(;_t<ct.n.S.length-1&&ct.n.S[_t]<D;)_t++;ut=ct.n.P[_t],X=Math.max(X,ut[1]),Y=!0}else if(D<ct.n.dl+ct.d2){let _t=ct.q.getPointAtLength(D-ct.n.dl);ut=[_t.x,_t.y],Y=!0}else{ct.e.setAttribute("opacity",0),o.querySelector(`.neuron2[data-cel=${ct.c}] .wrzeciono`)?.classList.add("drgnal");continue}ct.e.setAttribute("transform",`translate(${ut[0]} ${ut[1]})`)}let et="kora";for(let ct of Pi)X>=c[ct]-6&&(et=ct);X&&et!==p&&w(et),Y?requestAnimationFrame(O):(R.remove(),setTimeout(()=>o.querySelectorAll(".drgnal").forEach(ct=>ct.classList.remove("drgnal")),700))};w("kora"),requestAnimationFrame(O)}return o.addEventListener("click",C=>{let R=C.target.closest("[data-poziom]");R&&!R.closest(".duzy")&&w(R.dataset.poziom)}),w(p),{el:n,svg:o,S:a,ustaw:w,impuls:y}}var W0=[["Sploty",[["splot","Splot ramienny",aa],["","Splot szyjny"],["","Splot l\u0119d\u017Awiowy"],["","Splot krzy\u017Cowy"]]],["Nerwy czaszkowe",[["vii","Nerw twarzowy",ua],["","Nerw tr\xF3jdzielny"],["","Nerw j\u0119zykowo-gard\u0142owy"],["","Nerw b\u0142\u0119dny"]]],["Drogi",[["droga","Droga korowo-rdzeniowa",ma],["","Drogi rdzeniowo-wzg\xF3rzowe"],["","Drogi sznura tylnego"],["","Droga wzrokowa"]]]];function Cu(i,{wroc:t,otworz:e}){let n=st("div",{class:"warstwa kartka spis"}),s=st("div",{class:"spis-kolumny"});n.append(on({tytul:"Schematy",wroc:t}),s),i.append(n);for(let[r,o]of W0){let a=st("section",{},st("h2",{},r));for(let[l,c,h]of o)if(h){let p=st("span",{class:"mini"}),d=st("button",{class:"mleko mini-karta",onclick:()=>e(l)},p,st("b",{},c));a.append(d),h(p),p.querySelector("svg").removeAttribute("role")}else a.append(st("p",{class:"przyszly"},c));s.append(a)}return{el:n}}async function Ru(i,{wroc:t}){let e=st("div",{class:"warstwa kartka"},on({tytul:"Mozgowie",wroc:t}));return i.append(e),{el:e}}async function zu(i,{wroc:t}){let e=st("div",{class:"warstwa kartka"},on({tytul:"Oko",wroc:t}));return i.append(e),{el:e}}var ki=84,tr=6,Iu=i=>{let t=[0];for(let e=1;e<i.length;e++){let n=0;for(let s=0;s<i[e].length;s++)n+=(i[e][s]-i[e-1][s])**2;t.push(t[e-1]+Math.sqrt(n))}return t},Pu=(i,t,e)=>{let n=0,s=t.length-1;for(;s-n>1;){let o=n+s>>1;t[o]<=e?n=o:s=o}let r=Math.min(1,Math.max(0,(e-t[n])/(t[s]-t[n]||1)));return i[n].map((o,a)=>o+(i[s][a]-o)*r)};function ku(i,t,{szer:e=1280,wys:n=800}={}){let s=t.length*ki*(tr+1),r=y=>new Float32Array(s*y),o=r(3),a=r(3),l=r(2),c=r(2),h=r(4),p=r(3),d=r(3),g=r(3),x=[],_=0,f=new B,u=new B,M=new B,b=(y,C)=>{let R=y.length-1,P=C*R,F=Math.min(R-1,Math.floor(P));return y[F]+(y[F+1]-y[F])*(P-F)};for(let y of t){let C=Iu(y.P3),R=C[C.length-1],P=Iu(y.P2),F=P[P.length-1],I=[],U=[];for(let D=0;D<ki;D++){let Y=D/(ki-1);I.push(new B(...Pu(y.P3,C,b(y.w3,Y)*R))),U.push(Pu(y.P2,P,b(y.w2,Y)*F))}let O=null,W=[y.ton.g,y.ton.b,y.ton.j].map(D=>{let Y=new Ht(D).convertLinearToSRGB();return[Y.r,Y.g,Y.b]});for(let D=0;D<ki;D++){f.copy(I[Math.min(ki-1,D+1)]).sub(I[Math.max(0,D-1)]),f.lengthSq()<1e-6&&f.set(0,0,-1),f.normalize(),O?u.copy(O):u.set(Math.abs(f.x)>.8?0:1,0,Math.abs(f.x)>.8?1:0),u.addScaledVector(f,-u.dot(f)).normalize(),O=u.clone(),M.crossVectors(f,u);let Y=U[Math.max(0,D-1)],X=U[Math.min(ki-1,D+1)],et=Math.hypot(X[0]-Y[0],X[1]-Y[1])||1,ct=-(X[1]-Y[1])/et,ut=(X[0]-Y[0])/et,_t=y.przes,q=I[D].x+(u.x*Math.cos(_t[0])+M.x*Math.sin(_t[0]))*_t[1],ht=I[D].y+(u.y*Math.cos(_t[0])+M.y*Math.sin(_t[0]))*_t[1],xt=I[D].z+(u.z*Math.cos(_t[0])+M.z*Math.sin(_t[0]))*_t[1];for(let Tt=0;Tt<=tr;Tt++){let mt=Tt/tr*Math.PI*2,Dt=Math.cos(mt),Qt=Math.sin(mt);if(o.set([q,ht,xt],_*3),a.set([u.x*Dt+M.x*Qt,u.y*Dt+M.y*Qt,u.z*Dt+M.z*Qt],_*3),l.set(U[D],_*2),c.set([ct,ut],_*2),h.set([y.r3,y.r2,mt,y.war*100+y.nr],_*4),p.set(W[0],_*3),d.set(W[1],_*3),g.set(W[2],_*3),D<ki-1&&Tt<tr){let Lt=_,$t=_+tr+1;x.push(Lt,Lt+1,$t,Lt+1,$t+1,$t)}_++}}}let E=new Ce;for(let[y,C,R]of[["position",o,3],["nn",a,3],["c2",l,2],["n2",c,2],["rr",h,4],["kg",p,3],["kb",d,3],["kj",g,3]])E.setAttribute(y,new ie(C,R));E.setIndex(x);let S=new Ae({side:2,uniforms:{...i.wsp,zloto:{value:i.mc.zloto},k:{value:0},ek:{value:new Gt(i.w,i.h)},plan:{value:new B(1,0,0)}},vertexShader:`attribute vec3 nn, kg, kb, kj; attribute vec2 c2, n2; attribute vec4 rr; uniform float k, pxMm; uniform vec2 ek, rozm; uniform vec3 plan; varying vec3 vN, a1, a2, a3; varying float vB, vQ;
      void main(){ float op = fract(rr.w * .0731) * .28, q = clamp((k - op) / .72, 0., 1.); q = q * q * q * (q * (q * 6. - 15.) + 10.); vec4 p = modelViewMatrix * vec4(position, 1.); vec4 c = projectionMatrix * p; vec2 a = c.xy / c.w; float px = -p.z * pxMm * (rozm.x / ek.x); float r3 = max(rr.x / px, .8); vec3 n = normalize(normalMatrix * nn);
        vec2 s = plan.yz + c2 * plan.x, b = vec2(s.x / ek.x * 2. - 1., 1. - s.y / ek.y * 2.); float cs = cos(rr.z), sn = sin(rr.z); vec3 m = vec3(n2.x * cs, -n2.y * cs, sn); vN = normalize(mix(n, m, q)); vB = cs; vQ = q; a1 = kg; a2 = kb; a3 = kj;
        float r = mix(r3, rr.y * plan.x, q); vec2 o = mix(a, b, q) + vN.xy * r * 2. / ek; float z2 = .3 - rr.w * .0009 - (sn > 0. ? .0003 : 0.); gl_Position = vec4(o, mix(c.z / c.w - vN.z * .0006, z2, smoothstep(.1, .5, q)), 1.); }`,fragmentShader:"uniform sampler2D zloto; varying vec3 vN, a1, a2, a3; varying float vB, vQ; void main(){ vec3 n = normalize(vN); vec3 z = texture2D(zloto, n.xy * .49 + .5).rgb; z *= mix(1., .62, pow(1. - abs(n.z), 2.4)); float b = abs(vB); vec3 s = mix(a1, a2, smoothstep(.68, .84, b)); s = mix(s, a3, .8 * (1. - smoothstep(.16, .30, abs(vB + .24)))); gl_FragColor = vec4(mix(z, s, smoothstep(.35, .95, vQ)), 1.); }"}),w=new Re(E,S);w.frustumCulled=!1,w.renderOrder=30,i.root.add(w);let m=()=>{let y=Math.min(i.w/e,i.h/n);S.uniforms.plan.value.set(y,(i.w-e*y)/2,(i.h-n*y)/2),S.uniforms.ek.value.set(i.w,i.h)};return{s:w,m:S,ustaw(y){m(),S.uniforms.k.value=y,i.odrysuj()},usun(){i.root.remove(w),E.dispose(),S.dispose(),i.odrysuj()}}}var X0={C5:1490,C6:1473,C7:1458,C8:1448,Th1:1435},Lu={pg:"sr-pien-g",ps:"sr-pien-s",pd:"sr-pien-d",pgp:"sr-cz-pg",psp:"sr-cz-ps",pdp:"sr-cz-pd",pgt:"sr-cz-tg",pst:"sr-cz-ts",pdt:"sr-cz-td",pt:"sr-pecz-t",ms:"n-mskorny",po:"n-posrodkowy",prom:"n-promieniowy",pach:"n-pachowy",lok:"n-lokciowy",skp:"n-sk-prz-przed",skr:"n-sk-prz-ram",nadl:"n-nadlop",podob:"n-podobojcz",grzb:"n-grzb-lop",dlugi:"n-piers-dl",pb:"n-piers-b",pp:"n-piers-p",podl:"n-podlop-g",pgrz:"n-piers-grzb"},Du=i=>getComputedStyle(document.documentElement).getPropertyValue(i).trim(),q0={z1:"#FFF6D8",z2:"#FFE9AE",z3:"#FBD58C",z4:"#ECB56C",z5:"#DDA270"};function j0(i){let t=new Nn({classList:{toggle(){}}},{szer:5.4,przerwa:.3,odcinki:Gl(),nici:Vl()}),e=[],n=o=>i.e.find(a=>a.i===o&&a.s==="L"&&!a.gal),s=o=>i.e.find(a=>a.i==="sr-korzenie"&&a.s==="L"&&Math.abs(i.P[a.o*3+2]-X0[o])<4&&i.P[a.o*3]<20),r=o=>Array.from({length:o.n},(a,l)=>[i.P[(o.o+l)*3],i.P[(o.o+l)*3+1],i.P[(o.o+l)*3+2]]);return t.o.nici.forEach((o,a)=>{let l=[],c=[0],h=[0],p=()=>{let f=0;for(let u=1;u<l.length;u++)f+=Math.hypot(l[u][0]-l[u-1][0],l[u][1]-l[u-1][1],l[u][2]-l[u-1][2]);return f},d=2;o.droga.forEach((f,u)=>{let M=u===0?s(o.korzen):Lu[f]&&n(Lu[f]);if(!M)return;let b=r(M);if(u===o.droga.length-1){let E=0,S=1;for(;S<b.length&&E<330;)E+=Math.hypot(b[S][0]-b[S-1][0],b[S][1]-b[S-1][1],b[S][2]-b[S-1][2]),S++;b=b.slice(0,S)}l.push(...b),d=Math.max(1.2,M.r[0]),u<o.droga.length-1&&(c.push(p()),h.push(o.S[o.znacz[f][1]]/o.dl))});let g=p();for(let f=0;f<c.length;f++)c[f]/=g;c.push(1),h.push(1);let x=o.cel,_=t.o.nici.filter(f=>f.cel===x).length;e.push({P3:l,w3:c,P2:o.P,w2:h,r3:.82,r2:(5.4+.5)/2,przes:[a*2.39996,1.35*Math.sqrt((a%_+.4)/_)],ton:{g:Du("--"+o.ton),b:Du("--"+o.ton+"b"),j:q0[o.ton]},war:o.war||0,nr:a})}),e}var $l=(i,t)=>ku(i,j0(t));async function Nu(i,{dane:t="dane/",motyw:e="dzien"}={}){let n={},s={E:n},r=null,o=!1,a=matchMedia("(prefers-reduced-motion: reduce)").matches,l=(u,M=!0)=>{let b=n[u];b&&(b.el.style.visibility=M?"":"hidden")};async function c(u,M){if(r===u){M&&M(n[u]);return}let b=r;r=u,n[u]||await h(u);let E=n[u].el;i.append(E),l(u),E.style.transition="none",E.style.opacity=0,M&&M(n[u]),E.getBoundingClientRect(),E.style.transition="opacity .32s",E.style.opacity=1,setTimeout(()=>{b&&r===u&&l(b,!1)},340),location.hash=u}async function h(u){let M=()=>c("postac"),b={dane:t,motyw:e,wroc:M,naPostaci:E=>_(u,E)};u==="postac"&&(n.postac=await fu(i,{dane:t,motyw:e,schemat:x,zmysly:()=>c("oko"),mozg:()=>c("mozgowie"),wroc:()=>{}})),u==="splot"&&(n.splot=xu(i,b)),u==="vii"&&(n.vii=vu(i,b)),u==="droga"&&(n.droga=Eu(i,b)),u==="spis"&&(n.spis=Cu(i,{...b,otworz:E=>c(E)})),u==="mozgowie"&&(n.mozgowie=await Ru(i,{...b,droga:()=>c("droga")})),u==="oko"&&(n.oko=await zu(i,{...b,uklad:()=>c("postac")}))}let p=u=>new Promise(M=>setTimeout(M,u)),d={ms:"n-mskorny",pach:"n-pachowy",prom:"n-promieniowy",po:"n-posrodkowy",lok:"n-lokciowy",skp:"n-sk-prz-przed",skr:"n-sk-prz-ram",grzb:"n-grzb-lop",podob:"n-podobojcz",nadl:"n-nadlop",dlugi:"n-piers-dl",pb:"n-piers-b",pp:"n-piers-p",podl:"n-podlop-g",pgrz:"n-piers-grzb"},g=(u,M,b)=>new Promise(E=>{let S=performance.now(),w=m=>{let y=Math.min(1,(m-S)/M);return b(y),y>=1&&E(),y<1};u.anim.add(w),u.odrysuj()});async function x(u,M){if(u!=="splot"||a){await c(u==="splot"?"splot":u,y=>u==="splot"&&M&&setTimeout(()=>y.pokaz("cel",M),60));return}if(o)return;o=!0;let b=n.postac,E=b.S;n.splot||await h("splot"),l("splot",!1),await b.doRozwiniecia();let S=$l(E,b.D);S.ustaw(0),b.znikaj(!0),await g(E,2100,m=>{b.cialo(1-Math.min(1,m*2.2)),S.ustaw(m)});let w=n.splot.el;i.append(w),n.splot.pokaz(null),w.style.transition="none",w.style.opacity=0,l("splot"),w.getBoundingClientRect(),w.style.transition="opacity .3s",w.style.opacity=1,await p(330),l("postac",!1),S.usun(),r="splot",location.hash="splot",o=!1,M&&n.splot.pokaz("cel",M)}async function _(u,M){if(u!=="splot"||a||!n.postac){await c("postac",m=>{u==="vii"?(m.okolica("glowa",0),m.wybierz("n7",{lot:!1})):M&&d[M]&&(m.okolica("splot-ramienny",0),m.wybierz(d[M],{lot:!1}))});return}if(o)return;o=!0;let b=n.postac,E=b.S;n.splot.pokaz(null),await p(360),l("postac"),await b.doRozwiniecia(!0);let S=$l(E,b.D);b.znikaj(!0),b.cialo(0),S.ustaw(1),await p(60);let w=n.splot.el;i.insertBefore(b.el,w),w.style.transition="opacity .25s",w.style.opacity=0,await p(260),l("splot",!1),await g(E,1900,m=>{S.ustaw(1-m),b.cialo(Math.max(0,m*2-1))}),S.usun(),b.znikaj(!1),r="postac",location.hash="postac",o=!1,M&&d[M]?b.wybierz(d[M],{lot:!1}):b.napisy()}Object.assign(s,{pokaz:c,naSchemat:x,naPostac:_,get akt(){return r}});let f=location.hash.slice(1);return await c(["splot","vii","droga","spis","mozgowie","oko"].includes(f)?f:"postac"),r==="postac"&&!a&&!new URLSearchParams(location.search).has("bez")&&n.postac.wzrost(),s}var Y0=new URLSearchParams(location.search);Nu(document.getElementById("atlas"),{dane:"dane/",motyw:Y0.get("m")||"dzien"}).then(async i=>{window.A=i,i.E.postac&&await i.E.postac.pozniej,await document.fonts.ready,setTimeout(()=>window.gotowe=1,200)});})();
