/* Atlas tętnic 3D – silnik. three.js (MIT). Ciało: BodyParts3D, © The Database Center for Life Science, CC BY 4.0 */
var Atlas3D=(()=>{var ao=Object.defineProperty;var iu=Object.getOwnPropertyDescriptor;var nu=Object.getOwnPropertyNames;var su=Object.prototype.hasOwnProperty;var ru=(n,t)=>{for(var e in t)ao(n,e,{get:t[e],enumerable:!0})},au=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of nu(t))!su.call(n,s)&&s!==e&&ao(n,s,{get:()=>t[s],enumerable:!(i=iu(t,s))||i.enumerable});return n};var ou=n=>au(ao({},"__esModule",{value:!0}),n);var vg={};ru(vg,{OKOLICE:()=>$h,otworz:()=>yg});var _c=0,Fo=1,yc=2;var As=1,vc=2,Zn=3,Le=0,qe=1,De=2,xn=0,Kn=1,ko=2,Oo=3,Bo=4,$n=5;var Vi=100,Mc=101,Sc=102,bc=103,$r=104,jr=200,sn=201,wc=202,Ac=203,jn=204,_n=205,Tc=206,Ec=207,Rc=208,Cc=209,Pc=210,Ic=211,Lc=212,Dc=213,zc=214,Mr=0,Sr=1,br=2,Oi=3,wr=4,Ar=5,On=6,Tr=7,Go=0,Nc=1,Uc=2,Ri=0,Vo=1,Ho=2,Wo=3,Xo=4,qo=5,Yo=6,Ts=7;var Zo=300,Hi=301,rn=302,Es=303,Rs=304,Bn=1e3,Si=1001,Er=1002,re=1003,Jr=1004;var Ko=1005;var be=1006,Fc=1007;var Wi=1008;var Ye=1009,$o=1010,jo=1011,Jn=1012,Qr=1013,mi=1014,Oe=1015,ei=1016,ta=1017,ea=1018,yn=1020,Jo=35902,Qo=35899,tl=1021,el=1022,ze=1023,wi=1026,Ci=1027,Cs=1028,ia=1029,Pi=1030,na=1031;var sa=1033,Ps=33776,Is=33777,Ls=33778,Ds=33779,ra=35840,aa=35841,oa=35842,la=35843,ca=36196,ha=37492,ua=37496,da=37488,fa=37489,zs=37490,pa=37491,ma=37808,ga=37809,xa=37810,_a=37811,ya=37812,va=37813,Ma=37814,Sa=37815,ba=37816,wa=37817,Aa=37818,Ta=37819,Ea=37820,Ra=37821,Ca=36492,Pa=36494,Ia=36495,La=36283,Da=36284,Ns=36285,za=36286;var cs=2300,Rr=2301,yr=2302,Io=2303,Lo=2400,Do=2401,zo=2402;var kc=3200;var il=0,Oc=1,Xi="",Je="srgb",hs="srgb-linear",us="linear",oe="srgb";var vr=7680;var Bc=519,Gc=512,Vc=513,Hc=514,nl=515,Wc=516,Xc=517,sl=518,rl=519,qc=35044,Na=35048;var Be="300 es",ni=2e3,ds=2001;function lu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var cu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(cu.Float16Array=Float16Array);function hu(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function fs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Yc(){let n=fs("canvas");return n.style.display="block",n}var Zl={},Gn=null;function al(...n){let t="THREE."+n.shift();Gn?Gn("log",t,...n):console.log(t,...n)}function Zc(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Wt(...n){n=Zc(n);let t="THREE."+n.shift();if(Gn)Gn("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Gt(...n){n=Zc(n);let t="THREE."+n.shift();if(Gn)Gn("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function bi(...n){let t=n.join(" ");t in Zl||(Zl[t]=!0,Wt(...n))}function Kc(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var $c={[Mr]:Mr,[br]:On,[wr]:wr,[Oi]:Ar,[Sr]:Sr,[On]:br,[Tr]:Tr,[Ar]:Oi},Ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var oo=Math.PI/180,Cr=180/Math.PI;function Us(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Fe[n&255]+Fe[n>>8&255]+Fe[n>>16&255]+Fe[n>>24&255]+"-"+Fe[t&255]+Fe[t>>8&255]+"-"+Fe[t>>16&15|64]+Fe[t>>24&255]+"-"+Fe[e&63|128]+Fe[e>>8&255]+"-"+Fe[e>>16&255]+Fe[e>>24&255]+Fe[i&255]+Fe[i>>8&255]+Fe[i>>16&255]+Fe[i>>24&255]).toLowerCase()}function ie(n,t,e){return Math.max(t,Math.min(e,n))}function uu(n,t){return(n%t+t)%t}function lo(n,t,e){return(1-e)*n+e*t}function Ua(n){return Math.pow(2,Math.floor(Math.log2(n)))}function ol(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function du(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=ol(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function fu(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=ol(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var dl=class dl{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};dl.prototype.isVector2=!0;var Yt=dl,Ti=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],d=r[a+0],p=r[a+1],u=r[a+2],_=r[a+3];if(f!==_||l!==d||c!==p||h!==u){let m=l*d+c*p+h*u+f*_;m<0&&(d=-d,p=-p,u=-u,_=-_,m=-m);let g=1-o;if(m<.9995){let S=Math.acos(m),T=Math.sin(S);g=Math.sin(g*S)/T,o=Math.sin(o*S)/T,l=l*g+d*o,c=c*g+p*o,h=h*g+u*o,f=f*g+_*o}else{l=l*g+d*o,c=c*g+p*o,h=h*g+u*o,f=f*g+_*o;let S=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=S,c*=S,h*=S,f*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[a],d=r[a+1],p=r[a+2],u=r[a+3];return t[e]=o*u+h*f+l*p-c*d,t[e+1]=l*u+h*d+c*f-o*p,t[e+2]=c*u+h*p+o*d-l*f,t[e+3]=h*u-o*f-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),f=o(r/2),d=l(i/2),p=l(s/2),u=l(r/2);switch(a){case"XYZ":this._x=d*h*f+c*p*u,this._y=c*p*f-d*h*u,this._z=c*h*u+d*p*f,this._w=c*h*f-d*p*u;break;case"YXZ":this._x=d*h*f+c*p*u,this._y=c*p*f-d*h*u,this._z=c*h*u-d*p*f,this._w=c*h*f+d*p*u;break;case"ZXY":this._x=d*h*f-c*p*u,this._y=c*p*f+d*h*u,this._z=c*h*u+d*p*f,this._w=c*h*f-d*p*u;break;case"ZYX":this._x=d*h*f-c*p*u,this._y=c*p*f+d*h*u,this._z=c*h*u-d*p*f,this._w=c*h*f+d*p*u;break;case"YZX":this._x=d*h*f+c*p*u,this._y=c*p*f+d*h*u,this._z=c*h*u-d*p*f,this._w=c*h*f-d*p*u;break;case"XZY":this._x=d*h*f-c*p*u,this._y=c*p*f-d*h*u,this._z=c*h*u+d*p*f,this._w=c*h*f+d*p*u;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=i+o+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>f){let p=2*Math.sqrt(1+i-o-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-i-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},fl=class fl{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+l*c+a*f-o*h,this.y=i+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return co.copy(this).projectOnVector(t),this.sub(co)}reflect(t){return this.sub(co.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};fl.prototype.isVector3=!0;var H=fl,co=new H,Kl=new Ti,pl=class pl{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],d=i[2],p=i[5],u=i[8],_=s[0],m=s[3],g=s[6],S=s[1],T=s[4],y=s[7],b=s[2],w=s[5],x=s[8];return r[0]=a*_+o*S+l*b,r[3]=a*m+o*T+l*w,r[6]=a*g+o*y+l*x,r[1]=c*_+h*S+f*b,r[4]=c*m+h*T+f*w,r[7]=c*g+h*y+f*x,r[2]=d*_+p*S+u*b,r[5]=d*m+p*T+u*w,r[8]=d*g+p*y+u*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,d=o*l-h*r,p=c*r-a*l,u=e*f+i*d+s*p;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/u;return t[0]=f*_,t[1]=(s*c-h*i)*_,t[2]=(o*i-s*a)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=p*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return bi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ho.makeScale(t,e)),this}rotate(t){return bi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ho.makeRotation(-t)),this}translate(t,e){return bi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ho.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};pl.prototype.isMatrix3=!0;var qt=pl,ho=new qt,$l=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jl=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pu(){let n={enabled:!0,workingColorSpace:hs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===oe&&(s.r=ki(s.r),s.g=ki(s.g),s.b=ki(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===oe&&(s.r=kn(s.r),s.g=kn(s.g),s.b=kn(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xi?us:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[hs]:{primaries:t,whitePoint:i,transfer:us,toXYZ:$l,fromXYZ:jl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:i,transfer:oe,toXYZ:$l,fromXYZ:jl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),n}var ee=pu();function ki(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function kn(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var An,Pr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{An===void 0&&(An=fs("canvas")),An.width=t.width,An.height=t.height;let s=An.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=An}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=fs("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ki(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ki(e[i]/255)*255):e[i]=ki(e[i]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},mu=0,Vn=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mu++}),this.uuid=Us(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(uo(s[a].image)):r.push(uo(s[a]))}else r=uo(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function uo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Pr.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}var gu=0,fo=new H,Ke=class n extends Ai{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Si,s=Si,r=be,a=Wi,o=ze,l=Ye,c=n.DEFAULT_ANISOTROPY,h=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gu++}),this.uuid=Us(),this.name="",this.source=new Vn(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Yt(0,0),this.repeat=new Yt(1,1),this.center=new Yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fo).x}get height(){return this.source.getSize(fo).y}get depth(){return this.source.getSize(fo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zo)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Bn:t.x=t.x-Math.floor(t.x);break;case Si:t.x=t.x<0?0:1;break;case Er:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Bn:t.y=t.y-Math.floor(t.y);break;case Si:t.y=t.y<0?0:1;break;case Er:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=Zo;Ke.DEFAULT_ANISOTROPY=1;var ml=class ml{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ie(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],p=l[5],u=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-_)<.01&&Math.abs(u-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+_)<.1&&Math.abs(u+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,y=(p+1)/2,b=(g+1)/2,w=(h+d)/4,x=(f+_)/4,v=(u+m)/4;return T>y&&T>b?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=w/i,r=x/i):y>b?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=w/s,r=v/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=x/r,s=v/r),this.set(i,s,r,e),this}let S=Math.sqrt((m-u)*(m-u)+(f-_)*(f-_)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(m-u)/S,this.y=(f-_)/S,this.z=(d-h)/S,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ml.prototype.isVector4=!0;var ce=ml,Ir=class extends Ai{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:be,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Ke({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:be,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Vn(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pe=class extends Ir{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ps=class extends Ke{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=re,this.minFilter=re,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Hn=class extends Ke{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=re,this.minFilter=re,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Kr=class Kr{constructor(t,e,i,s,r,a,o,l,c,h,f,d,p,u,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,f,d,p,u,_,m)}set(t,e,i,s,r,a,o,l,c,h,f,d,p,u,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=d,g[3]=p,g[7]=u,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Kr().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Tn.setFromMatrixColumn(t,0).length(),r=1/Tn.setFromMatrixColumn(t,1).length(),a=1/Tn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*h,p=a*f,u=o*h,_=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+u*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=u+p*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,p=l*f,u=c*h,_=c*f;e[0]=d+_*o,e[4]=u*o-p,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=p*o-u,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,p=l*f,u=c*h,_=c*f;e[0]=d-_*o,e[4]=-a*f,e[8]=u+p*o,e[1]=p+u*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,p=a*f,u=o*h,_=o*f;e[0]=l*h,e[4]=u*c-p,e[8]=d*c+_,e[1]=l*f,e[5]=_*c+d,e[9]=p*c-u,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*c,u=o*l,_=o*c;e[0]=l*h,e[4]=_-d*f,e[8]=u*f+p,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*f+u,e[10]=d-_*f}else if(t.order==="XZY"){let d=a*l,p=a*c,u=o*l,_=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+_,e[5]=a*h,e[9]=p*f-u,e[2]=u*f-p,e[6]=o*h,e[10]=_*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xu,t,_u)}lookAt(t,e,i){let s=this.elements;return $e.subVectors(t,e),$e.lengthSq()===0&&($e.z=1),$e.normalize(),Zi.crossVectors(i,$e),Zi.lengthSq()===0&&(Math.abs(i.z)===1?$e.x+=1e-4:$e.z+=1e-4,$e.normalize(),Zi.crossVectors(i,$e)),Zi.normalize(),Zs.crossVectors($e,Zi),s[0]=Zi.x,s[4]=Zs.x,s[8]=$e.x,s[1]=Zi.y,s[5]=Zs.y,s[9]=$e.y,s[2]=Zi.z,s[6]=Zs.z,s[10]=$e.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],d=i[9],p=i[13],u=i[2],_=i[6],m=i[10],g=i[14],S=i[3],T=i[7],y=i[11],b=i[15],w=s[0],x=s[4],v=s[8],C=s[12],E=s[1],I=s[5],U=s[9],D=s[13],F=s[2],O=s[6],Y=s[10],k=s[14],X=s[3],B=s[7],K=s[11],st=s[15];return r[0]=a*w+o*E+l*F+c*X,r[4]=a*x+o*I+l*O+c*B,r[8]=a*v+o*U+l*Y+c*K,r[12]=a*C+o*D+l*k+c*st,r[1]=h*w+f*E+d*F+p*X,r[5]=h*x+f*I+d*O+p*B,r[9]=h*v+f*U+d*Y+p*K,r[13]=h*C+f*D+d*k+p*st,r[2]=u*w+_*E+m*F+g*X,r[6]=u*x+_*I+m*O+g*B,r[10]=u*v+_*U+m*Y+g*K,r[14]=u*C+_*D+m*k+g*st,r[3]=S*w+T*E+y*F+b*X,r[7]=S*x+T*I+y*O+b*B,r[11]=S*v+T*U+y*Y+b*K,r[15]=S*C+T*D+y*k+b*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],p=t[14],u=t[3],_=t[7],m=t[11],g=t[15],S=l*p-c*d,T=o*p-c*f,y=o*d-l*f,b=a*p-c*h,w=a*d-l*h,x=a*f-o*h;return e*(_*S-m*T+g*y)-i*(u*S-m*b+g*w)+s*(u*T-_*b+g*x)-r*(u*y-_*w+m*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],p=t[11],u=t[12],_=t[13],m=t[14],g=t[15],S=e*o-i*a,T=e*l-s*a,y=e*c-r*a,b=i*l-s*o,w=i*c-r*o,x=s*c-r*l,v=h*_-f*u,C=h*m-d*u,E=h*g-p*u,I=f*m-d*_,U=f*g-p*_,D=d*g-p*m,F=S*D-T*U+y*I+b*E-w*C+x*v;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/F;return t[0]=(o*D-l*U+c*I)*O,t[1]=(s*U-i*D-r*I)*O,t[2]=(_*x-m*w+g*b)*O,t[3]=(d*w-f*x-p*b)*O,t[4]=(l*E-a*D-c*C)*O,t[5]=(e*D-s*E+r*C)*O,t[6]=(m*y-u*x-g*T)*O,t[7]=(h*x-d*y+p*T)*O,t[8]=(a*U-o*E+c*v)*O,t[9]=(i*E-e*U-r*v)*O,t[10]=(u*w-_*y+g*S)*O,t[11]=(f*y-h*w-p*S)*O,t[12]=(o*C-a*I-l*v)*O,t[13]=(e*I-i*C+s*v)*O,t[14]=(_*T-u*b-m*S)*O,t[15]=(h*b-f*T+d*S)*O,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,d=r*c,p=r*h,u=r*f,_=a*h,m=a*f,g=o*f,S=l*c,T=l*h,y=l*f,b=i.x,w=i.y,x=i.z;return s[0]=(1-(_+g))*b,s[1]=(p+y)*b,s[2]=(u-T)*b,s[3]=0,s[4]=(p-y)*w,s[5]=(1-(d+g))*w,s[6]=(m+S)*w,s[7]=0,s[8]=(u+T)*x,s[9]=(m-S)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Tn.set(s[0],s[1],s[2]).length(),o=Tn.set(s[4],s[5],s[6]).length(),l=Tn.set(s[8],s[9],s[10]).length();r<0&&(a=-a),hi.copy(this);let c=1/a,h=1/o,f=1/l;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=h,hi.elements[5]*=h,hi.elements[6]*=h,hi.elements[8]*=f,hi.elements[9]*=f,hi.elements[10]*=f,e.setFromRotationMatrix(hi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=ni,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),d=(e+t)/(e-t),p=(i+s)/(i-s),u,_;if(l)u=r/(a-r),_=a*r/(a-r);else if(o===ni)u=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===ds)u=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=ni,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),d=-(e+t)/(e-t),p=-(i+s)/(i-s),u,_;if(l)u=1/(a-r),_=a/(a-r);else if(o===ni)u=-2/(a-r),_=-(a+r)/(a-r);else if(o===ds)u=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=u,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Kr.prototype.isMatrix4=!0;var ge=Kr,Tn=new H,hi=new ge,xu=new H(0,0,0),_u=new H(1,1,1),Zi=new H,Zs=new H,$e=new H,Jl=new ge,Ql=new Ti,Ji=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ie(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Jl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ql.setFromEuler(this),this.setFromQuaternion(Ql,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ji.DEFAULT_ORDER="XYZ";var ms=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},yu=0,tc=new H,En=new Ti,Di=new ge,Ks=new H,rs=new H,vu=new H,Mu=new Ti,ec=new H(1,0,0),ic=new H(0,1,0),nc=new H(0,0,1),sc={type:"added"},Su={type:"removed"},Rn={type:"childadded",child:null},po={type:"childremoved",child:null},mo=!0,go=!0,Ei=class n extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=Us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new H,e=new Ji,i=new Ti,s=new H(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new qt}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=mo,this.matrixWorldAutoUpdate=go,this.matrixWorldNeedsUpdate=!1,this.layers=new ms,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return En.setFromAxisAngle(t,e),this.quaternion.multiply(En),this}rotateOnWorldAxis(t,e){return En.setFromAxisAngle(t,e),this.quaternion.premultiply(En),this}rotateX(t){return this.rotateOnAxis(ec,t)}rotateY(t){return this.rotateOnAxis(ic,t)}rotateZ(t){return this.rotateOnAxis(nc,t)}translateOnAxis(t,e){return tc.copy(t).applyQuaternion(this.quaternion),this.position.add(tc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ec,t)}translateY(t){return this.translateOnAxis(ic,t)}translateZ(t){return this.translateOnAxis(nc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ks.copy(t):Ks.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(rs,Ks,this.up):Di.lookAt(Ks,rs,this.up),this.quaternion.setFromRotationMatrix(Di),s&&(Di.extractRotation(s.matrixWorld),En.setFromRotationMatrix(Di),this.quaternion.premultiply(En.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(sc),Rn.child=t,this.dispatchEvent(Rn),Rn.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Su),po.child=t,this.dispatchEvent(po),po.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Di.multiply(t.parent.matrixWorld)),t.applyMatrix4(Di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(sc),Rn.child=t,this.dispatchEvent(Rn),Rn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rs,t,vu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rs,Mu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),d=a(t.skeletons),p=a(t.animations),u=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),u.length>0&&(i.nodes=u)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mo}static set DEFAULT_MATRIX_AUTO_UPDATE(t){bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mo=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),go}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),go=t}};Ei.DEFAULT_UP=new H(0,1,0);var pn=class extends Ei{constructor(){super(),this.isGroup=!0,this.type="Group"}},bu={type:"move"},Wn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,i),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),p=.02,u=.005;c.inputState.pinching&&d>p+u?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-u&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bu)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new pn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},jc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},cn={h:0,s:0,l:0};function xo(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Qt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,ee.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ee.workingColorSpace){if(t=uu(t,1),e=ie(e,0,1),i=ie(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=xo(a,r,t+1/3),this.g=xo(a,r,t),this.b=xo(a,r,t-1/3)}return ee.colorSpaceToWorking(this,s),this}setStyle(t,e=Je){function i(r){r!==void 0&&parseFloat(r)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let i=jc[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ki(t.r),this.g=ki(t.g),this.b=ki(t.b),this}copyLinearToSRGB(t){return this.r=kn(t.r),this.g=kn(t.g),this.b=kn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return ee.workingToColorSpace(ke.copy(this),t),Math.round(ie(ke.r*255,0,255))*65536+Math.round(ie(ke.g*255,0,255))*256+Math.round(ie(ke.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(ke.copy(this),e);let i=ke.r,s=ke.g,r=ke.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(ke.copy(this),e),t.r=ke.r,t.g=ke.g,t.b=ke.b,t}getStyle(t=Je){ee.workingToColorSpace(ke.copy(this),t);let e=ke.r,i=ke.g,s=ke.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ui),this.setHSL(ui.h+t,ui.s+e,ui.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ui),t.getHSL(cn),ui.s===0&&(ui.h=cn.h),cn.s===0&&(cn.h=ui.h);let i=lo(ui.h,cn.h,e),s=lo(ui.s,cn.s,e),r=lo(ui.l,cn.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ke=new Qt;Qt.NAMES=jc;var Ie=class extends Ei{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ji,this.environmentIntensity=1,this.environmentRotation=new Ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},di=new H,zi=new H,_o=new H,Ni=new H,Cn=new H,Pn=new H,rc=new H,yo=new H,vo=new H,Mo=new H,So=new ce,bo=new ce,wo=new ce,gs=class n{constructor(t=new H,e=new H,i=new H){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),di.subVectors(t,e),s.cross(di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){di.subVectors(s,e),zi.subVectors(i,e),_o.subVectors(t,e);let a=di.dot(di),o=di.dot(zi),l=di.dot(_o),c=zi.dot(zi),h=zi.dot(_o),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,p=(c*l-o*h)*d,u=(a*h-o*l)*d;return r.set(1-p-u,u,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ni.x),l.addScaledVector(a,Ni.y),l.addScaledVector(o,Ni.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return So.setScalar(0),bo.setScalar(0),wo.setScalar(0),So.fromBufferAttribute(t,e),bo.fromBufferAttribute(t,i),wo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(So,r.x),a.addScaledVector(bo,r.y),a.addScaledVector(wo,r.z),a}static isFrontFacing(t,e,i,s){return di.subVectors(i,e),zi.subVectors(t,e),di.cross(zi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),di.cross(zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Cn.subVectors(s,i),Pn.subVectors(r,i),yo.subVectors(t,i);let l=Cn.dot(yo),c=Pn.dot(yo);if(l<=0&&c<=0)return e.copy(i);vo.subVectors(t,s);let h=Cn.dot(vo),f=Pn.dot(vo);if(h>=0&&f<=h)return e.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Cn,a);Mo.subVectors(t,r);let p=Cn.dot(Mo),u=Pn.dot(Mo);if(u>=0&&p<=u)return e.copy(r);let _=p*c-l*u;if(_<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(i).addScaledVector(Pn,o);let m=h*u-p*f;if(m<=0&&f-h>=0&&p-u>=0)return rc.subVectors(r,s),o=(f-h)/(f-h+(p-u)),e.copy(s).addScaledVector(rc,o);let g=1/(m+_+d);return a=_*g,o=d*g,e.copy(i).addScaledVector(Cn,a).addScaledVector(Pn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Qi=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,fi):fi.fromBufferAttribute(r,a),fi.applyMatrix4(t.matrixWorld),this.expandByPoint(fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$s.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),$s.copy(i.boundingBox)),$s.applyMatrix4(t.matrixWorld),this.union($s)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,fi),fi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(as),js.subVectors(this.max,as),In.subVectors(t.a,as),Ln.subVectors(t.b,as),Dn.subVectors(t.c,as),!Ao(wu,In,Ln,Dn,js)))return!1;Ki.subVectors(Ln,In),$i.subVectors(Dn,Ln),hn.subVectors(In,Dn);let e=[0,-Ki.z,Ki.y,0,-$i.z,$i.y,0,-hn.z,hn.y,Ki.z,0,-Ki.x,$i.z,0,-$i.x,hn.z,0,-hn.x,-Ki.y,Ki.x,0,-$i.y,$i.x,0,-hn.y,hn.x,0];return Ao(e,In,Ln,Dn,js)?(Js.crossVectors(Ki,$i),e=[Js.x,Js.y,Js.z],Ao(e,In,Ln,Dn,js)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ui=[new H,new H,new H,new H,new H,new H,new H,new H],fi=new H,$s=new Qi,In=new H,Ln=new H,Dn=new H,Ki=new H,$i=new H,hn=new H,as=new H,js=new H,Js=new H,un=new H,wu=[1,0,0,0,1,0,0,0,1];function Ao(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){un.fromArray(n,r);let o=s.x*Math.abs(un.x)+s.y*Math.abs(un.y)+s.z*Math.abs(un.z),l=t.dot(un),c=e.dot(un),h=i.dot(un);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Se=new H,Qs=new Yt,Au=0,le=class extends Ai{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Au++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=qc,this.updateRanges=[],this.gpuType=Oe,this.version=0,this._normalizationScale=t!==void 0?ol(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Qs.fromBufferAttribute(this,e),Qs.applyMatrix3(t),this.setXY(e,Qs.x,Qs.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):du(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):fu(t,this.array)}};var xs=class extends le{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var _s=class extends le{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var si=class extends le{constructor(t,e,i){super(new Float32Array(t),e,i)}},Tu=new Qi,os=new H,To=new H,Qe=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Tu.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;os.subVectors(t,this.center);let e=os.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(os,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(To.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(os.copy(t.center).add(To)),this.expandByPoint(os.copy(t.center).sub(To))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Eu=0,ii=new ge,Eo=new Ei,zn=new H,je=new Qi,ls=new Qi,vi=new H,tr=new H,er=new H,ye=class n extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=Us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(lu(t)?_s:xs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new qt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ii.makeRotationFromQuaternion(t),this.applyMatrix4(ii),this}rotateX(t){return ii.makeRotationX(t),this.applyMatrix4(ii),this}rotateY(t){return ii.makeRotationY(t),this.applyMatrix4(ii),this}rotateZ(t){return ii.makeRotationZ(t),this.applyMatrix4(ii),this}translate(t,e,i){return ii.makeTranslation(t,e,i),this.applyMatrix4(ii),this}scale(t,e,i){return ii.makeScale(t,e,i),this.applyMatrix4(ii),this}lookAt(t){return Eo.lookAt(t),Eo.updateMatrix(),this.applyMatrix4(Eo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zn).negate(),this.translate(zn.x,zn.y,zn.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new si(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];je.setFromBufferAttribute(r),this.morphTargetsRelative?(tr.addVectors(this.boundingBox.min,je.min),er.addVectors(this.boundingBox.max,je.max),this.boundingBox.expandByPoint(tr),this.boundingBox.expandByPoint(er)):(this.boundingBox.expandByPoint(je.min),this.boundingBox.expandByPoint(je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qe);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let i=this.boundingSphere.center;if(je.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ls.setFromBufferAttribute(o),this.morphTargetsRelative?(tr.addVectors(je.min,ls.min),er.addVectors(je.max,ls.max),je.expandByPoint(tr),je.expandByPoint(er)):(je.expandByPoint(ls.min),je.expandByPoint(ls.max))}je.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)vi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(vi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)vi.fromBufferAttribute(o,c),l&&(zn.fromBufferAttribute(t,c),vi.add(zn)),s=Math.max(s,i.distanceToSquared(vi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new le(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new H,l[C]=new H;let h=new H,f=new H,d=new H,p=new Yt,u=new Yt,_=new Yt,m=new H,g=new H;function S(C,E,I){c[C]=c[E]=c[I]=1,h.fromBufferAttribute(i,C),f.fromBufferAttribute(i,E),d.fromBufferAttribute(i,I),p.fromBufferAttribute(r,C),u.fromBufferAttribute(r,E),_.fromBufferAttribute(r,I),f.sub(h),d.sub(h),u.sub(p),_.sub(p);let U=1/(u.x*_.y-_.x*u.y);isFinite(U)&&(m.copy(f).multiplyScalar(_.y).addScaledVector(d,-u.y).multiplyScalar(U),g.copy(d).multiplyScalar(u.x).addScaledVector(f,-_.x).multiplyScalar(U),o[C].add(m),o[E].add(m),o[I].add(m),l[C].add(g),l[E].add(g),l[I].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let C=0,E=T.length;C<E;++C){let I=T[C],U=I.start,D=I.count;for(let F=U,O=Math.min(t.count,U+D);F<O;F+=3)S(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let y=new H,b=new H,w=new H,x=new H;function v(C){w.fromBufferAttribute(s,C),x.copy(w);let E=o[C];y.copy(E),y.sub(w.multiplyScalar(w.dot(E))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),b.crossVectors(x,E);let U=b.dot(l[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,U)}for(let C=0,E=i.count;C<E;++C)c[C]&&v(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new le(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new H,r=new H,a=new H,o=new H,l=new H,c=new H,h=new H,f=new H;if(t)for(let d=0,p=t.count;d<p;d+=3){let u=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,u),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,u),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(u,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)vi.fromBufferAttribute(t,e),vi.normalize(),t.setXYZ(e,vi.x,vi.y,vi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h),p=0,u=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*h;for(let g=0;g<h;g++)d[u++]=c[p++]}return new le(d,h,f)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let d=c[h],p=t(d,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,p=f.length;d<p;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ro=new H,Ru=new H,Cu=new qt,pi=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Ro.subVectors(i,e).cross(Ru.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Ro),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Cu.getNormalMatrix(t),s=this.coplanarPoint(Ro).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Pu=0,mn=class extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pu++}),this.uuid=Us(),this.name="",this.type="Material",this.blending=Kn,this.side=Le,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jn,this.blendDst=_n,this.blendEquation=Vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=Oi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vr,this.stencilZFail=vr,this.stencilZPass=vr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new pi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Yt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Yt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Fi=new H,Co=new H,ir=new H,nr=new H,Lr=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fi.copy(this.origin).addScaledVector(this.direction,e),Fi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Co.copy(t).add(e).multiplyScalar(.5),ir.copy(e).sub(t).normalize(),nr.copy(this.origin).sub(Co);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ir),o=nr.dot(this.direction),l=-nr.dot(ir),c=nr.lengthSq(),h=Math.abs(1-a*a),f,d,p,u;if(h>0)if(f=a*l-o,d=a*o-l,u=r*h,f>=0)if(d>=-u)if(d<=u){let _=1/h;f*=_,d*=_,p=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;else d<=-u?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c):d<=u?(f=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Co).addScaledVector(ir,d),p}intersectSphere(t,e){if(t.radius<0)return null;Fi.subVectors(t.center,this.origin);let i=Fi.dot(this.direction),s=Fi.dot(Fi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Fi)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,d=t.y-a.y,p=t.z-a.z,u=e.x-a.x,_=e.y-a.y,m=e.z-a.z,g=i.x-a.x,S=i.y-a.y,T=i.z-a.z,y=Math.abs(l),b=Math.abs(c),w=Math.abs(h),x,v,C,E,I,U,D,F,O,Y,k,X;if(y>=b&&y>=w?(C=l,U=f,O=u,X=g,l>=0?(x=c,v=h,E=d,I=p,D=_,F=m,Y=S,k=T):(x=h,v=c,E=p,I=d,D=m,F=_,Y=T,k=S)):b>=w?(C=c,U=d,O=_,X=S,c>=0?(x=h,v=l,E=p,I=f,D=m,F=u,Y=T,k=g):(x=l,v=h,E=f,I=p,D=u,F=m,Y=g,k=T)):(C=h,U=p,O=m,X=T,h>=0?(x=l,v=c,E=f,I=d,D=u,F=_,Y=g,k=S):(x=c,v=l,E=d,I=f,D=_,F=u,Y=S,k=g)),C===0)return null;let B=x/C,K=v/C,st=1/C,at=E-B*U,ft=I-K*U,V=D-B*O,ht=F-K*O,nt=Y-B*X,ut=k-K*X,z=nt*ht-ut*V,j=at*ut-ft*nt,pt=V*ft-ht*at;if(s){if(z<0||j<0||pt<0)return null}else if((z<0||j<0||pt<0)&&(z>0||j>0||pt>0))return null;let gt=z+j+pt;if(gt===0)return null;let It=st*(z*U+j*O+pt*X);return(gt>0?It<0:It>0)?null:this.at(It/gt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Dr=class extends mn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=Go,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ac=new ge,dn=new Lr,sr=new Qe,oc=new H,rr=new H,ar=new H,or=new H,lc=new H,cc=new H,hc=new H,lr=new Yt,cr=new Yt,hr=new Yt,Po=new ce,ur=new ce,uc=new H,dr=new H,me=class extends Ei{constructor(t=new ye,e=new Dr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ur.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Po.fromBufferAttribute(a[c],e),o?ur.addScaledVector(Po,f):ur.addScaledVector(Po.sub(i),f))}i.add(ur)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),sr.copy(i.boundingSphere),sr.applyMatrix4(r),dn.copy(t.ray).recast(t.near),!(sr.containsPoint(dn.origin)===!1&&(dn.intersectSphere(sr,oc)===null||dn.origin.distanceToSquared(oc)>(t.far-t.near)**2))&&(ac.copy(r).invert(),dn.copy(t.ray).applyMatrix4(ac),!(i.boundingBox!==null&&dn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,dn)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let u=0,_=d.length;u<_;u++){let m=d[u],g=a[m.materialIndex],S=Math.max(m.start,p.start),T=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=S,b=T;y<b;y+=3){let w=o.getX(y),x=o.getX(y+1),v=o.getX(y+2);s=fr(this,g,t,i,c,h,f,w,x,v),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let u=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=u,g=_;m<g;m+=3){let S=o.getX(m),T=o.getX(m+1),y=o.getX(m+2);s=fr(this,a,t,i,c,h,f,S,T,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let u=0,_=d.length;u<_;u++){let m=d[u],g=a[m.materialIndex],S=Math.max(m.start,p.start),T=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=S,b=T;y<b;y+=3){let w=y,x=y+1,v=y+2;s=fr(this,g,t,i,c,h,f,w,x,v),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let u=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=u,g=_;m<g;m+=3){let S=m,T=m+1,y=m+2;s=fr(this,a,t,i,c,h,f,S,T,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Iu(n,t,e,i,s,r,a,o){let l;if(t.side===qe?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Le,o),l===null)return null;dr.copy(o),dr.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(dr);return c<e.near||c>e.far?null:{distance:c,point:dr.clone(),object:n}}function fr(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,rr),n.getVertexAttribute("position",l,ar),n.getVertexAttribute("position",c,or);let h=Iu(n,t,e,i,rr,ar,or,uc);if(h){let f=new H;gs.getBarycoord(uc,rr,ar,or,f),s&&(n.getVertexAttribute("uv",o,lr),n.getVertexAttribute("uv",l,cr),n.getVertexAttribute("uv",c,hr),h.uv=new Yt().addScaledVector(lr,f.x).addScaledVector(cr,f.y).addScaledVector(hr,f.z)),r&&(n.getVertexAttribute("uv1",o,lr),n.getVertexAttribute("uv1",l,cr),n.getVertexAttribute("uv1",c,hr),h.uv1=new Yt().addScaledVector(lr,f.x).addScaledVector(cr,f.y).addScaledVector(hr,f.z)),a&&(n.getVertexAttribute("normal",o,lc),n.getVertexAttribute("normal",l,cc),n.getVertexAttribute("normal",c,hc),h.normal=new H().addScaledVector(lc,f.x).addScaledVector(cc,f.y).addScaledVector(hc,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new H,materialIndex:0};gs.getNormal(rr,ar,or,d.normal),h.face=d,h.barycoord=f}return h}var ri=class extends Ke{constructor(t=null,e=1,i=1,s,r,a,o,l,c=re,h=re,f,d){super(null,a,o,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xn=class extends le{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var fn=new Qe,Lu=new Yt(.5,.5),pr=new H,Bi=class{constructor(t=new pi,e=new pi,i=new pi,s=new pi,r=new pi,a=new pi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ni,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],p=r[7],u=r[8],_=r[9],m=r[10],g=r[11],S=r[12],T=r[13],y=r[14],b=r[15];if(s[0].setComponents(c-a,p-h,g-u,b-S).normalize(),s[1].setComponents(c+a,p+h,g+u,b+S).normalize(),s[2].setComponents(c+o,p+f,g+_,b+T).normalize(),s[3].setComponents(c-o,p-f,g-_,b-T).normalize(),i)s[4].setComponents(l,d,m,y).normalize(),s[5].setComponents(c-l,p-d,g-m,b-y).normalize();else if(s[4].setComponents(c-l,p-d,g-m,b-y).normalize(),e===ni)s[5].setComponents(c+l,p+d,g+m,b+y).normalize();else if(e===ds)s[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fn)}intersectsSprite(t){fn.center.set(0,0,0);let e=Lu.distanceTo(t.center);return fn.radius=.7071067811865476+e,fn.applyMatrix4(t.matrixWorld),this.intersectsSphere(fn)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(pr.x=s.normal.x>0?t.max.x:t.min.x,pr.y=s.normal.y>0?t.max.y:t.min.y,pr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(pr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},dc=new ge,zr=class n{constructor(){this.coordinateSystem=ni,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];dc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Bi),i[s].setFromProjectionMatrix(dc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Bi),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var ys=class extends Ke{constructor(t=[],e=Hi,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Gi=class extends Ke{constructor(t,e,i=mi,s,r,a,o=re,l=re,c,h=wi,f=1){if(h!==wi&&h!==Ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vn(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},vs=class extends Gi{constructor(t,e=mi,i=Hi,s,r,a=re,o=re,l,c=wi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ms=class extends Ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},qn=class n extends ye{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],d=0,p=0;u("z","y","x",-1,-1,i,e,t,a,r,0),u("z","y","x",1,-1,i,e,-t,a,r,1),u("x","z","y",1,1,t,i,e,s,a,2),u("x","z","y",1,-1,t,i,-e,s,a,3),u("x","y","z",1,-1,t,e,i,s,r,4),u("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new si(c,3)),this.setAttribute("normal",new si(h,3)),this.setAttribute("uv",new si(f,2));function u(_,m,g,S,T,y,b,w,x,v,C){let E=y/x,I=b/v,U=y/2,D=b/2,F=w/2,O=x+1,Y=v+1,k=0,X=0,B=new H;for(let K=0;K<Y;K++){let st=K*I-D;for(let at=0;at<O;at++){let ft=at*E-U;B[_]=ft*S,B[m]=st*T,B[g]=F,c.push(B.x,B.y,B.z),B[_]=0,B[m]=0,B[g]=w>0?1:-1,h.push(B.x,B.y,B.z),f.push(at/x),f.push(1-K/v),k+=1}}for(let K=0;K<v;K++)for(let st=0;st<x;st++){let at=d+st+O*K,ft=d+st+O*(K+1),V=d+(st+1)+O*(K+1),ht=d+(st+1)+O*K;l.push(at,ft,ht),l.push(ft,V,ht),X+=6}o.addGroup(p,X,C),p+=X,d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var gn=class n extends ye{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,f=t/o,d=e/l,p=[],u=[],_=[],m=[];for(let g=0;g<h;g++){let S=g*d-a;for(let T=0;T<c;T++){let y=T*f-r;u.push(y,-S,0),_.push(0,0,1),m.push(T/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let S=0;S<o;S++){let T=S+c*g,y=S+c*(g+1),b=S+1+c*(g+1),w=S+1+c*g;p.push(T,y,w),p.push(y,b,w)}this.setIndex(p),this.setAttribute("position",new si(u,3)),this.setAttribute("normal",new si(_,3)),this.setAttribute("uv",new si(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};function vn(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(fc(s))s.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(fc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Ge(n){let t={};for(let e=0;e<n.length;e++){let i=vn(n[e]);for(let s in i)t[s]=i[s]}return t}function fc(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Du(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ll(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var Jc={clone:vn,merge:Ge},zu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ai=class extends mn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zu,this.fragmentShader=Nu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vn(t.uniforms),this.uniformsGroups=Du(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Qt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Yt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new H().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ce().fromArray(s.value);break;case"m3":this.uniforms[i].value=new qt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ge().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ce=class extends ai{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Nr=class extends mn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ur=class extends mn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Nn(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function mr(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var tn=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fr=class extends tn{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lo,endingEnd:Lo}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Do:r=t,o=2*e-i;break;case zo:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Do:a=t,l=2*i-e;break;case zo:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,u=(i-e)/(s-e),_=u*u,m=_*u,g=-d*m+2*d*_-d*u,S=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*u+1,T=(-1-p)*m+(1.5+p)*_+.5*u,y=p*m-p*_;for(let b=0;b!==o;++b)r[b]=g*a[h+b]+S*a[c+b]+T*a[l+b]+y*a[f+b];return r}},kr=class extends tn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),f=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*h;return r}},Or=class extends tn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Br=class extends tn{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let u=(i-e)/(s-e),_=1-u;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*u;return r}let d=o*2,p=t-1;for(let u=0;u!==o;++u){let _=a[c+u],m=a[l+u],g=p*d+u*2,S=f[g],T=f[g+1],y=t*d+u*2,b=h[y],w=h[y+1],x=Fu(i,e,S,b,s);r[u]=Qc(x,_,T,w,m)}return r}};function Qc(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Uu(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Fu(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Qc(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Uu(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ti=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Nn(e,this.TimeBufferType),this.values=Nn(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Nn(t.times,Array),values:Nn(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),mr(t.settings)&&(i.settings={inTangents:Nn(t.settings.inTangents,Array),outTangents:Nn(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Or(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new kr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Br(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case cs:e=this.InterpolantFactoryMethodDiscrete;break;case Rr:e=this.InterpolantFactoryMethodLinear;break;case yr:e=this.InterpolantFactoryMethodSmooth;break;case Io:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Wt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return cs;case this.InterpolantFactoryMethodLinear:return Rr;case this.InterpolantFactoryMethodSmooth:return yr;case this.InterpolantFactoryMethodBezier:return Io}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;mr(this.settings)&&(pc(this.settings.inTangents,t),pc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;mr(this.settings)&&(mc(this.settings.inTangents,t),mc(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Gt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Gt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Gt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&hu(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Gt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===yr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*i,d=f-i,p=f+i;for(let u=0;u!==i;++u){let _=e[f+u];if(_!==e[d+u]||_!==e[p+u]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*i,d=a*i;for(let p=0;p!==i;++p)e[d+p]=e[f+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,mr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function pc(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function mc(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}ti.prototype.ValueTypeName="";ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=Rr;var en=class extends ti{constructor(t,e,i){super(t,e,i)}};en.prototype.ValueTypeName="bool";en.prototype.ValueBufferType=Array;en.prototype.DefaultInterpolation=cs;en.prototype.InterpolantFactoryMethodLinear=void 0;en.prototype.InterpolantFactoryMethodSmooth=void 0;var Gr=class extends ti{constructor(t,e,i,s){super(t,e,i,s)}};Gr.prototype.ValueTypeName="color";var Vr=class extends ti{constructor(t,e,i,s){super(t,e,i,s)}};Vr.prototype.ValueTypeName="number";var Hr=class extends tn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ti.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ss=class extends ti{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Hr(this.times,this.values,this.getValueSize(),t)}};Ss.prototype.ValueTypeName="quaternion";Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var nn=class extends ti{constructor(t,e,i){super(t,e,i)}};nn.prototype.ValueTypeName="string";nn.prototype.ValueBufferType=Array;nn.prototype.DefaultInterpolation=cs;nn.prototype.InterpolantFactoryMethodLinear=void 0;nn.prototype.InterpolantFactoryMethodSmooth=void 0;var Wr=class extends ti{constructor(t,e,i,s){super(t,e,i,s)}};Wr.prototype.ValueTypeName="vector";var Xr=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let p=c[f],u=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return u}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},th=new Xr,qr=class{constructor(t){this.manager=t!==void 0?t:th,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};qr.DEFAULT_MATERIAL_NAME="__DEFAULT";var gr=new H,xr=new Ti,Mi=new H,bs=class extends Ei{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(gr,xr,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gr,xr,Mi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(gr,xr,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gr,xr,Mi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ji=new H,gc=new Yt,xc=new Yt,Xe=class extends bs{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Cr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(oo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cr*2*Math.atan(Math.tan(oo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ji.x,ji.y).multiplyScalar(-t/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ji.x,ji.y).multiplyScalar(-t/ji.z)}getViewSize(t,e){return this.getViewBounds(t,gc,xc),e.subVectors(xc,gc)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(oo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Yr=class extends bs{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ws=class extends ye{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Un=-90,Fn=1,Yn=class extends Ei{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xe(Un,Fn,t,e);s.layers=this.layers,this.add(s);let r=new Xe(Un,Fn,t,e);r.layers=this.layers,this.add(r);let a=new Xe(Un,Fn,t,e);a.layers=this.layers,this.add(a);let o=new Xe(Un,Fn,t,e);o.layers=this.layers,this.add(o);let l=new Xe(Un,Fn,t,e);l.layers=this.layers,this.add(l);let c=new Xe(Un,Fn,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ni)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ds)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),u=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,p),t.xr.enabled=u,i.texture.needsPMREMUpdate=!0}},Zr=class extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var cl="\\[\\]\\.:\\/",ku=new RegExp("["+cl+"]","g"),hl="[^"+cl+"]",Ou="[^"+cl.replace("\\.","")+"]",Bu=/((?:WC+[\/:])*)/.source.replace("WC",hl),Gu=/(WCOD+)?/.source.replace("WCOD",Ou),Vu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hl),Hu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hl),Wu=new RegExp("^"+Bu+Gu+Vu+Hu+"$"),Xu=["material","materials","bones","map"],_r=["__proto__","constructor","prototype"],No=class{constructor(t,e,i){let s=i||pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},pe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ku,"")}static parseTrackName(t){let e=Wu.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Xu.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(_r.includes(i)||_r.includes(e.objectIndex)||_r.includes(s)||_r.includes(r)){Gt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Gt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Gt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pe.Composite=No;pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pe.prototype.GetterByBindingType=[pe.prototype._getValue_direct,pe.prototype._getValue_array,pe.prototype._getValue_arrayElement,pe.prototype._getValue_toArray];pe.prototype.SetterByBindingTypeAndVersioning=[[pe.prototype._setValue_direct,pe.prototype._setValue_direct_setNeedsUpdate,pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_array,pe.prototype._setValue_array_setNeedsUpdate,pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_arrayElement,pe.prototype._setValue_arrayElement_setNeedsUpdate,pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_fromArray,pe.prototype._setValue_fromArray_setNeedsUpdate,pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Sg=new Float32Array(1);var gl=class gl{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};gl.prototype.isMatrix2=!0;var Uo=gl;function ul(n,t,e,i){let s=qu(i);switch(e){case tl:return n*t;case Cs:return n*t/s.components*s.byteLength;case ia:return n*t/s.components*s.byteLength;case Pi:return n*t*2/s.components*s.byteLength;case na:return n*t*2/s.components*s.byteLength;case el:return n*t*3/s.components*s.byteLength;case ze:return n*t*4/s.components*s.byteLength;case sa:return n*t*4/s.components*s.byteLength;case Ps:case Is:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ls:case Ds:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case aa:case la:return Math.max(n,16)*Math.max(t,8)/4;case ra:case oa:return Math.max(n,8)*Math.max(t,8)/2;case ca:case ha:case da:case fa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ua:case zs:case pa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ma:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ga:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case xa:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case _a:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ya:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case va:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ma:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Sa:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case ba:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case wa:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Aa:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ta:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ea:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ra:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ca:case Pa:case Ia:return Math.ceil(n/4)*Math.ceil(t/4)*16;case La:case Da:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ns:case za:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function qu(n){switch(n){case Ye:case $o:return{byteLength:1,components:1};case Jn:case jo:case ei:return{byteLength:2,components:1};case ta:case ea:return{byteLength:2,components:4};case mi:case Qr:case Oe:return{byteLength:4,components:1};case Jo:case Qo:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Sh(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Zu(n){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,d=h.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,h,f),l.onUploadCallback();let u;if(h instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)u=n.HALF_FLOAT;else if(h instanceof Uint16Array)u=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)u=n.SHORT;else if(h instanceof Uint32Array)u=n.UNSIGNED_INT;else if(h instanceof Int32Array)u=n.INT;else if(h instanceof Int8Array)u=n.BYTE;else if(h instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:u,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let f=c.array,d=c.updateRanges;if(n.bindBuffer(h,l),d.length===0)n.bufferSubData(h,0,f);else{d.sort(s);let p=0;for(let u=1;u<d.length;u++){let _=d[p],m=d[u];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++p,d[p]=m)}d.length=p+1;for(let u=0,_=d.length;u<_;u++){let m=d[u];n.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Ku=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$u=`#ifdef USE_ALPHAHASH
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
#endif`,ju=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ju=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,td=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ed=`#ifdef USE_AOMAP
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
#endif`,id=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nd=`#ifdef USE_BATCHING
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
#endif`,sd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ad=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,od=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ld=`#ifdef USE_IRIDESCENCE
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
#endif`,cd=`#ifdef USE_BUMPMAP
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
#endif`,hd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ud=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,md=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,xd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_d=`#define PI 3.141592653589793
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
} // validated`,yd=`vec3 transformedNormal = objectNormal;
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
#endif`,vd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Md=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ad=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Td=`#ifdef USE_ENVMAP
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
#endif`,Ed=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Rd=`#ifdef USE_ENVMAP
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
#endif`,Cd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pd=`#ifdef USE_ENVMAP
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
#endif`,Id=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ld=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nd=`#ifdef USE_GRADIENTMAP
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
}`,Ud=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Od=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Bd=`#ifdef USE_ANISOTROPY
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
#endif`,Gd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xd=`PhysicalMaterial material;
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
#endif`,qd=`uniform sampler2D dfgLUT;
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
}`,Yd=`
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
#endif`,Zd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Kd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$d=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,jd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ef=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rf=`#if defined( USE_POINTS_UV )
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
#endif`,af=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,of=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cf=`#if defined( USE_MORPHCOLORS )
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
#endif`,hf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uf=`#ifdef USE_MORPHTARGETS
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
#endif`,df=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ff=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_f=`#ifdef USE_NORMALMAP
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
#endif`,yf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Af=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ef=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,If=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Df=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zf=`float getShadowMask() {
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
}`,Nf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Uf=`#ifdef USE_SKINNING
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
#endif`,Ff=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kf=`#ifdef USE_SKINNING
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
#endif`,Of=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hf=`#ifdef USE_TRANSMISSION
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
#endif`,Wf=`#ifdef USE_TRANSMISSION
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
#endif`,Xf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Kf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$f=`uniform sampler2D t2D;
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
}`,jf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jf=`uniform float backgroundBlurriness;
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
}`,Qf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ep=`#include <common>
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
}`,ip=`#if DEPTH_PACKING == 3200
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
}`,np=`#define DISTANCE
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
}`,sp=`#define DISTANCE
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
}`,rp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ap=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,op=`uniform float scale;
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
}`,lp=`uniform vec3 diffuse;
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
}`,cp=`#include <common>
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
}`,hp=`uniform vec3 diffuse;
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
}`,up=`#define LAMBERT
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
}`,dp=`#define LAMBERT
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
}`,fp=`#define MATCAP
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
}`,pp=`#define MATCAP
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
}`,mp=`#define NORMAL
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
}`,gp=`#define NORMAL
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
}`,xp=`#define PHONG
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
}`,_p=`#define PHONG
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
}`,yp=`#define STANDARD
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
}`,vp=`#define STANDARD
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
}`,Mp=`#define TOON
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
}`,Sp=`#define TOON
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
}`,bp=`uniform float size;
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
}`,wp=`uniform vec3 diffuse;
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
}`,Ap=`#include <common>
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
}`,Tp=`uniform vec3 color;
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
}`,Ep=`uniform float rotation;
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
}`,Rp=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:Ku,alphahash_pars_fragment:$u,alphamap_fragment:ju,alphamap_pars_fragment:Ju,alphatest_fragment:Qu,alphatest_pars_fragment:td,aomap_fragment:ed,aomap_pars_fragment:id,batching_pars_vertex:nd,batching_vertex:sd,begin_vertex:rd,beginnormal_vertex:ad,bsdfs:od,iridescence_fragment:ld,bumpmap_pars_fragment:cd,clipping_planes_fragment:hd,clipping_planes_pars_fragment:ud,clipping_planes_pars_vertex:dd,clipping_planes_vertex:fd,color_fragment:pd,color_pars_fragment:md,color_pars_vertex:gd,color_vertex:xd,common:_d,defaultnormal_vertex:yd,displacementmap_pars_vertex:vd,displacementmap_vertex:Md,emissivemap_fragment:Sd,emissivemap_pars_fragment:bd,colorspace_fragment:wd,colorspace_pars_fragment:Ad,envmap_fragment:Td,envmap_common_pars_fragment:Ed,envmap_pars_fragment:Rd,envmap_pars_vertex:Cd,envmap_physical_pars_fragment:Bd,envmap_vertex:Pd,fog_vertex:Id,fog_pars_vertex:Ld,fog_fragment:Dd,fog_pars_fragment:zd,gradientmap_pars_fragment:Nd,lightmap_pars_fragment:Ud,lights_lambert_fragment:Fd,lights_lambert_pars_fragment:kd,lights_pars_begin:Od,lights_toon_fragment:Gd,lights_toon_pars_fragment:Vd,lights_phong_fragment:Hd,lights_phong_pars_fragment:Wd,lights_physical_fragment:Xd,lights_physical_pars_fragment:qd,lights_fragment_begin:Yd,lights_fragment_maps:Zd,lights_fragment_end:Kd,lightprobes_pars_fragment:$d,logdepthbuf_fragment:jd,logdepthbuf_pars_fragment:Jd,logdepthbuf_pars_vertex:Qd,logdepthbuf_vertex:tf,map_fragment:ef,map_pars_fragment:nf,map_particle_fragment:sf,map_particle_pars_fragment:rf,metalnessmap_fragment:af,metalnessmap_pars_fragment:of,morphinstance_vertex:lf,morphcolor_vertex:cf,morphnormal_vertex:hf,morphtarget_pars_vertex:uf,morphtarget_vertex:df,normal_fragment_begin:ff,normal_fragment_maps:pf,normal_pars_fragment:mf,normal_pars_vertex:gf,normal_vertex:xf,normalmap_pars_fragment:_f,clearcoat_normal_fragment_begin:yf,clearcoat_normal_fragment_maps:vf,clearcoat_pars_fragment:Mf,iridescence_pars_fragment:Sf,opaque_fragment:bf,packing:wf,premultiplied_alpha_fragment:Af,project_vertex:Tf,dithering_fragment:Ef,dithering_pars_fragment:Rf,roughnessmap_fragment:Cf,roughnessmap_pars_fragment:Pf,shadowmap_pars_fragment:If,shadowmap_pars_vertex:Lf,shadowmap_vertex:Df,shadowmask_pars_fragment:zf,skinbase_vertex:Nf,skinning_pars_vertex:Uf,skinning_vertex:Ff,skinnormal_vertex:kf,specularmap_fragment:Of,specularmap_pars_fragment:Bf,tonemapping_fragment:Gf,tonemapping_pars_fragment:Vf,transmission_fragment:Hf,transmission_pars_fragment:Wf,uv_pars_fragment:Xf,uv_pars_vertex:qf,uv_vertex:Yf,worldpos_vertex:Zf,background_vert:Kf,background_frag:$f,backgroundCube_vert:jf,backgroundCube_frag:Jf,cube_vert:Qf,cube_frag:tp,depth_vert:ep,depth_frag:ip,distance_vert:np,distance_frag:sp,equirect_vert:rp,equirect_frag:ap,linedashed_vert:op,linedashed_frag:lp,meshbasic_vert:cp,meshbasic_frag:hp,meshlambert_vert:up,meshlambert_frag:dp,meshmatcap_vert:fp,meshmatcap_frag:pp,meshnormal_vert:mp,meshnormal_frag:gp,meshphong_vert:xp,meshphong_frag:_p,meshphysical_vert:yp,meshphysical_frag:vp,meshtoon_vert:Mp,meshtoon_frag:Sp,points_vert:bp,points_frag:wp,shadow_vert:Ap,shadow_frag:Tp,sprite_vert:Ep,sprite_frag:Rp},Os=class extends Pe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ys(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qn(5,5,5),r=new ai({name:"CubemapFromEquirect",uniforms:vn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qe,blending:xn});r.uniforms.tEquirect.value=e;let a=new me(s,r),o=e.minFilter;return e.minFilter===Wi&&(e.minFilter=be),new Yn(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Oa=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Yn(1,10,null),this._boxMesh=new me(new qn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Hi||t.mapping===rn?(this._cubemapMaterial===null&&(this._cubemapMaterial=ih(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=eh(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ih(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=eh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ba(n,t,e){return new Os(n,{minFilter:Wi,generateMipmaps:t,type:ei,colorSpace:hs,depthBuffer:e})}function ts(n,t,e){return new ai({name:n,uniforms:t,vertexShader:$t.cube_vert,fragmentShader:e,side:qe,blending:xn,depthTest:!1,depthWrite:!1})}function eh(n){return ts(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ih(n){return ts(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Cp=256,nh=256,Pp=512,yl=class{constructor(t){this._cubeMapGenerator=new Oa(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ua(6/r),16),Cp),o=Math.min(2*a,nh),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Ba(a,!1,!1),i.texture.minFilter=be);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Ip());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(f.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Hi||t.mapping===rn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ua(s),nh),Pp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ba(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Ip(){return ts("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var bt={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new Yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new Yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Li={basic:{uniforms:Ge([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Ge([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Qt(0)},envMapIntensity:{value:1}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Ge([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Ge([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Ge([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Ge([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Ge([bt.points,bt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Ge([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Ge([bt.common,bt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Ge([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Ge([bt.sprite,bt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distance:{uniforms:Ge([bt.common,bt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distance_vert,fragmentShader:$t.distance_frag},shadow:{uniforms:Ge([bt.lights,bt.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};Li.physical={uniforms:Ge([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new Yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new Yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new Yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var Fa={r:0,b:0,g:0},Lp=new ge,bh=new qt;bh.set(-1,0,0,0,1,0,0,0,1);function Dp(n,t,e,i,s,r){let a=new Qt(0),o=s===!0?0:1,l,c,h=null,f=0,d=null,p=new WeakMap,u=null;function _(b){let w=b.isScene===!0?b.background:null;if(w&&w.isTexture){let x=w.mapping;(x===Hi||x===rn||x===Es||x===Rs)&&b.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(b):w=t.get(w)}return w}function m(b){let w=b.background,x=p.get(b);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(b,x));let v=b.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==v){let C=w.image;if(!(C&&(w.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;u===null&&(u=new yl(n)),x.renderTarget=u.fromTexture(w,v,x.renderTarget),x.texture!==w&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),w.addEventListener("dispose",x.onTextureDispose),x.texture=w),x.version=w.pmremVersion,x.blurriness=v}return x.renderTarget.texture}function g(b){let w=!1,x=_(b);x===null?T(a,o):x&&x.isColor&&(T(x,1),w=!0);let v=n.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(b,w){let x=_(w);x&&x.isCubeTexture?(c===void 0&&(c=new me(new qn(1,1,1),new ai({name:"BackgroundCubeMaterial",uniforms:vn(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,C,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Lp.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(bh),c.material.toneMapped=ee.getTransfer(x.colorSpace)!==oe,(h!==x||f!==x.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,d=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new me(new gn(2,2),new ai({name:"BackgroundMaterial",uniforms:vn(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:Le,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ee.getTransfer(x.colorSpace)!==oe,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,d=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function T(b,w){b.getRGB(Fa,ll(n)),e.buffers.color.setClear(Fa.r,Fa.g,Fa.b,w,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,u!==null&&(u.dispose(),u=null)}return{getClearColor:function(){return a},setClearColor:function(b,w=1){a.set(b),o=w,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,T(a,o)},render:g,addToRenderList:S,dispose:y}}function zp(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(I,U,D,F,O){let Y=!1,k=f(I,F,D,U);r!==k&&(r=k,c(r.object)),Y=p(I,F,D,O),Y&&u(I,F,D,O),O!==null&&t.update(O,n.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,y(I,U,D,F),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function h(I){return n.deleteVertexArray(I)}function f(I,U,D,F){let O=F.wireframe===!0,Y=i[U.id];Y===void 0&&(Y={},i[U.id]=Y);let k=I.isInstancedMesh===!0?I.id:0,X=Y[k];X===void 0&&(X={},Y[k]=X);let B=X[D.id];B===void 0&&(B={},X[D.id]=B);let K=B[O];return K===void 0&&(K=d(l()),B[O]=K),K}function d(I){let U=[],D=[],F=[];for(let O=0;O<e;O++)U[O]=0,D[O]=0,F[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:D,attributeDivisors:F,object:I,attributes:{},index:null}}function p(I,U,D,F){let O=r.attributes,Y=U.attributes,k=0,X=D.getAttributes();for(let B in X)if(X[B].location>=0){let st=O[B],at=Y[B];if(at===void 0&&(B==="instanceMatrix"&&I.instanceMatrix&&(at=I.instanceMatrix),B==="instanceColor"&&I.instanceColor&&(at=I.instanceColor)),st===void 0||st.attribute!==at||at&&st.data!==at.data)return!0;k++}return r.attributesNum!==k||r.index!==F}function u(I,U,D,F){let O={},Y=U.attributes,k=0,X=D.getAttributes();for(let B in X)if(X[B].location>=0){let st=Y[B];st===void 0&&(B==="instanceMatrix"&&I.instanceMatrix&&(st=I.instanceMatrix),B==="instanceColor"&&I.instanceColor&&(st=I.instanceColor));let at={};at.attribute=st,st&&st.data&&(at.data=st.data),O[B]=at,k++}r.attributes=O,r.attributesNum=k,r.index=F}function _(){let I=r.newAttributes;for(let U=0,D=I.length;U<D;U++)I[U]=0}function m(I){g(I,0)}function g(I,U){let D=r.newAttributes,F=r.enabledAttributes,O=r.attributeDivisors;D[I]=1,F[I]===0&&(n.enableVertexAttribArray(I),F[I]=1),O[I]!==U&&(n.vertexAttribDivisor(I,U),O[I]=U)}function S(){let I=r.newAttributes,U=r.enabledAttributes;for(let D=0,F=U.length;D<F;D++)U[D]!==I[D]&&(n.disableVertexAttribArray(D),U[D]=0)}function T(I,U,D,F,O,Y,k){k===!0?n.vertexAttribIPointer(I,U,D,O,Y):n.vertexAttribPointer(I,U,D,F,O,Y)}function y(I,U,D,F){_();let O=F.attributes,Y=D.getAttributes(),k=U.defaultAttributeValues;for(let X in Y){let B=Y[X];if(B.location>=0){let K=O[X];if(K===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(K=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(K=I.instanceColor)),K!==void 0){let st=K.normalized,at=K.itemSize,ft=t.get(K);if(ft===void 0)continue;let V=ft.buffer,ht=ft.type,nt=ft.bytesPerElement,ut=ht===n.INT||ht===n.UNSIGNED_INT||K.gpuType===Qr;if(K.isInterleavedBufferAttribute){let z=K.data,j=z.isInterleavedBuffer===!0?z.stride:z.itemSize,pt=K.offset;if(z.isInstancedInterleavedBuffer||z.isInstancedBufferAttribute){for(let gt=0;gt<B.locationSize;gt++)g(B.location+gt,z.meshPerAttribute);I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let gt=0;gt<B.locationSize;gt++)m(B.location+gt);n.bindBuffer(n.ARRAY_BUFFER,V);for(let gt=0;gt<B.locationSize;gt++)T(B.location+gt,at/B.locationSize,ht,st,j*nt,(pt+at/B.locationSize*gt)*nt,ut)}else{if(K.isInstancedBufferAttribute){for(let z=0;z<B.locationSize;z++)g(B.location+z,K.meshPerAttribute);I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let z=0;z<B.locationSize;z++)m(B.location+z);n.bindBuffer(n.ARRAY_BUFFER,V);for(let z=0;z<B.locationSize;z++)T(B.location+z,at/B.locationSize,ht,st,at*nt,at/B.locationSize*z*nt,ut)}}else if(k!==void 0){let st=k[X];if(st!==void 0)switch(st.length){case 2:n.vertexAttrib2fv(B.location,st);break;case 3:n.vertexAttrib3fv(B.location,st);break;case 4:n.vertexAttrib4fv(B.location,st);break;default:n.vertexAttrib1fv(B.location,st)}}}}S()}function b(){C();for(let I in i){let U=i[I];for(let D in U){let F=U[D];for(let O in F){let Y=F[O];for(let k in Y)h(Y[k].object),delete Y[k];delete F[O]}}delete i[I]}}function w(I){if(i[I.id]===void 0)return;let U=i[I.id];for(let D in U){let F=U[D];for(let O in F){let Y=F[O];for(let k in Y)h(Y[k].object),delete Y[k];delete F[O]}}delete i[I.id]}function x(I){for(let U in i){let D=i[U];for(let F in D){let O=D[F];if(O[I.id]===void 0)continue;let Y=O[I.id];for(let k in Y)h(Y[k].object),delete Y[k];delete O[I.id]}}}function v(I){for(let U in i){let D=i[U],F=I.isInstancedMesh===!0?I.id:0,O=D[F];if(O!==void 0){for(let Y in O){let k=O[Y];for(let X in k)h(k[X].object),delete k[X];delete O[Y]}delete D[F],Object.keys(D).length===0&&delete i[U]}}}function C(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:E,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:v,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:S}}function Np(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Up(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==ze&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let v=x===ei&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Ye&&x!==Oe&&!v&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Wt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:u,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:S,maxVaryings:T,maxFragmentUniforms:y,maxSamples:b,samples:w}}function Fp(n){let t=this,e=null,i=0,s=!1,r=!1,a=new pi,o=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||i!==0||s;return s=d,i=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,p){let u=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,g=n.get(f);if(!s||u===null||u.length===0||r&&!m)r?h(null):c();else{let S=r?0:i,T=S*4,y=g.clippingState||null;l.value=y,y=h(u,d,T,p);for(let b=0;b!==T;++b)y[b]=e[b];g.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,d,p,u){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=l.value,u!==!0||m===null){let g=p+_*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,y=p;T!==_;++T,y+=4)a.copy(f[T]).applyMatrix4(S,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var sh=256,kp=3,Op=20,wh=256,Ah=16,Bp=3,Gp=new H,Vp=new Qt,Ga=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Oa(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=Gp}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,u=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Vp));let m=new Yn(i,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=u,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(sh,Ua(t))}_fromTexture(t,e){t.mapping===Hi||t.mapping===rn?this._setSize(t.image.length===0?sh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Ba(t,!1,!1),i=Math.log2(t)-kp;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ba(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Hp(),this._integrationMaterial=Wp());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ah);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Bp)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(wh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Xp());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Hp(){return ts("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wh}u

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
	`)}function Wp(){return ts("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ah}},`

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
	`)}function Xp(){return ts("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Op}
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
	`)}function qp(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===Es||p===Rs)if(t.has(d)){let u=t.get(d).texture;return o(u,d.mapping)}else{let u=d.image;if(u&&u.height>0){let _=new Os(u.height);return _.fromEquirectangularTexture(n,d),t.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,u=p===Es||p===Rs,_=p===Hi||p===rn;if(u||_){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Ga(n)),m=u?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let S=d.image;return u&&S&&S.height>0||_&&S&&l(S)?(i===null&&(i=new Ga(n)),m=u?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,p){return p===Es?d.mapping=Hi:p===Rs&&(d.mapping=rn),d}function l(d){let p=0,u=6;for(let _=0;_<u;_++)d[_]!==void 0&&p++;return p===u}function c(d){let p=d.target;p.removeEventListener("dispose",c);let u=t.get(p);u!==void 0&&(t.delete(p),u.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let u=e.get(p);u!==void 0&&(e.delete(p),u.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function Yp(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&bi("WebGLRenderer: "+i+" extension not supported."),s}}}function Zp(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(u=>delete s[u]);function o(u){l(u.target)}function l(u){u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete s[u.id],a.unregister(u);let _=r.get(u);_&&(t.remove(_),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function c(u,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(u){let _=u.attributes;for(let m in _)t.update(_[m],n.ARRAY_BUFFER)}function f(u){let _=u.index,m=u.attributes.position,g=0;if(m===void 0)return;let S=_!==null?_.count:m.count-1,T=m.count>=65535?_s:xs,y=new T(Math.ceil(S/3)*6,1),b=y.array;if(_!==null){let x=_.array;g=_.version;for(let v=0,C=0;v<S;v+=3){let E=x[v+0],I=x[v+1],U=x[v+2];b[C++]=E,b[C++]=I,b[C++]=I,b[C++]=U,b[C++]=U,b[C++]=E}}else{g=m.version;for(let x=0,v=0;x<S;x+=3){let C=x+0,E=x+1,I=x+2;b[v++]=C,b[v++]=E,b[v++]=E,b[v++]=I,b[v++]=I,b[v++]=C}}y.version=g;let w=r.get(u);w&&t.remove(w),r.set(u,y)}function d(u){let _=r.get(u);if(_){let m=u.index;m!==null&&_.version<m.version&&f(u)}else f(u);return r.get(u)}function p(){for(let u in s){let _=s[u].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function Kp(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*a),e.update(d,i,1)}function c(f,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,f*a,p),e.update(d,i,p))}function h(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,p);let _=0;for(let m=0;m<p;m++)_+=d[m];e.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function $p(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Gt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function jp(n,t,e){let i=new WeakMap,s=new ce;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==f){let C=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,u=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],T=0;p===!0&&(T=1),u===!0&&(T=2),_===!0&&(T=3);let y=o.attributes.position.count*T,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*b*4*f),x=new ps(w,y,b,f);x.type=Oe,x.needsUpdate=!0;let v=T*4;for(let E=0;E<f;E++){let I=m[E],U=g[E],D=S[E],F=y*b*4*E;for(let O=0;O<I.count;O++){let Y=O*v;p===!0&&(s.fromBufferAttribute(I,O),w[F+Y+0]=s.x,w[F+Y+1]=s.y,w[F+Y+2]=s.z,w[F+Y+3]=0),u===!0&&(s.fromBufferAttribute(U,O),w[F+Y+4]=s.x,w[F+Y+5]=s.y,w[F+Y+6]=s.z,w[F+Y+7]=0),_===!0&&(s.fromBufferAttribute(D,O),w[F+Y+8]=s.x,w[F+Y+9]=s.y,w[F+Y+10]=s.z,w[F+Y+11]=D.itemSize===4?s.w:1)}}d={count:f,texture:x,size:new Yt(y,b)},i.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let u=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",u),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Jp(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Qp={[Vo]:"LINEAR_TONE_MAPPING",[Ho]:"REINHARD_TONE_MAPPING",[Wo]:"CINEON_TONE_MAPPING",[Xo]:"ACES_FILMIC_TONE_MAPPING",[Yo]:"AGX_TONE_MAPPING",[Ts]:"NEUTRAL_TONE_MAPPING",[qo]:"CUSTOM_TONE_MAPPING"};function tm(n,t,e,i,s,r){let a=new Pe(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ye;h.setAttribute("position",new si([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new si([0,2,0,0,2,0],2));let f=new Ce({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new me(h,f),p=new Yr(-1,1,1,-1,0,1),u=null,_=null,m=!1,g,S=null,T=[],y=!1,b=performance.now();this.setSize=function(w,x){a.setSize(w,x),o!==null&&o.setSize(w,x),l!==null&&l.setSize(w,x);for(let v=0;v<T.length;v++){let C=T[v];C.setSize&&C.setSize(w,x)}},this.setEffects=function(w){T=w,y=T.length>0&&T[0].isRenderPass===!0;let x=a.width,v=a.height;T.length>0&&o===null&&(o=new Pe(x,v,{type:ei,depthBuffer:!1,stencilBuffer:!1}),l=new Pe(x,v,{type:ei,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&T.some(E=>E.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new Gi(x,v),r===!0&&(c.format=Ci,c.type=yn)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let E=0;E<T.length;E++){let I=T[E];I.setSize&&I.setSize(x,v),C&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(w,x){if(m||w.toneMapping===Ri&&T.length===0)return!1;if(S=x,x!==null){let v=x.width,C=x.height;(a.width!==v||a.height!==C)&&this.setSize(v,C)}return y===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=Ri,!0},this.hasRenderPass=function(){return y},this.end=function(w){w.toneMapping=g,m=!0;let x=performance.now(),v=(x-b)/1e3;b=x;let C=a,E=o;for(let I=0;I<T.length;I++){let U=T[I];U.enabled!==!1&&(U.render(w,E,C,v),U.needsSwap!==!1&&(C=E,E=E===o?l:o))}if(u!==w.outputColorSpace||_!==w.toneMapping){u=w.outputColorSpace,_=w.toneMapping,f.defines={},ee.getTransfer(u)===oe&&(f.defines.SRGB_TRANSFER="");let I=Qp[_];I&&(f.defines[I]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=C.texture,w.setRenderTarget(S),w.render(d,p),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Th=new Ke,Eh=new Gi(1,1),Rh=new vs(1),Ch=new ps,Ph=new Hn,Ih=new ys,rh=[],ah=[],oh=new Float32Array(16),lh=new Float32Array(9),ch=new Float32Array(4);function es(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=rh[s];if(r===void 0&&(r=new Float32Array(s),rh[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ae(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Te(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ha(n,t){let e=ah[t];e===void 0&&(e=new Int32Array(t),ah[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function em(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function im(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;n.uniform2fv(this.addr,t),Te(e,t)}}function nm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;n.uniform3fv(this.addr,t),Te(e,t)}}function sm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;n.uniform4fv(this.addr,t),Te(e,t)}}function rm(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ae(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Te(e,t)}else{if(Ae(e,i))return;ch.set(i),n.uniformMatrix2fv(this.addr,!1,ch),Te(e,i)}}function am(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ae(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Te(e,t)}else{if(Ae(e,i))return;lh.set(i),n.uniformMatrix3fv(this.addr,!1,lh),Te(e,i)}}function om(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ae(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Te(e,t)}else{if(Ae(e,i))return;oh.set(i),n.uniformMatrix4fv(this.addr,!1,oh),Te(e,i)}}function lm(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function cm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;n.uniform2iv(this.addr,t),Te(e,t)}}function hm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;n.uniform3iv(this.addr,t),Te(e,t)}}function um(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;n.uniform4iv(this.addr,t),Te(e,t)}}function dm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function fm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;n.uniform2uiv(this.addr,t),Te(e,t)}}function pm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;n.uniform3uiv(this.addr,t),Te(e,t)}}function mm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;n.uniform4uiv(this.addr,t),Te(e,t)}}function Wa(n){return n.version===0&&(n.compareFunction=rl,n.needsUpdate=!0),n}function gm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Wa(Eh):r=Th,e.setTexture2D(t||r,s)}function xm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Ph,s)}function _m(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Wa(Rh):r=Ih,e.setTextureCube(t||r,s)}function ym(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Ch,s)}function vm(n){switch(n){case 5126:return em;case 35664:return im;case 35665:return nm;case 35666:return sm;case 35674:return rm;case 35675:return am;case 35676:return om;case 5124:case 35670:return lm;case 35667:case 35671:return cm;case 35668:case 35672:return hm;case 35669:case 35673:return um;case 5125:return dm;case 36294:return fm;case 36295:return pm;case 36296:return mm;case 35678:case 36198:case 36298:case 36306:case 35682:return gm;case 35679:case 36299:case 36307:return xm;case 35680:case 36300:case 36308:case 36293:return _m;case 36289:case 36303:case 36311:case 36292:return ym}}function Mm(n,t){n.uniform1fv(this.addr,t)}function Sm(n,t){let e=es(t,this.size,2);n.uniform2fv(this.addr,e)}function bm(n,t){let e=es(t,this.size,3);n.uniform3fv(this.addr,e)}function wm(n,t){let e=es(t,this.size,4);n.uniform4fv(this.addr,e)}function Am(n,t){let e=es(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Tm(n,t){let e=es(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Em(n,t){let e=es(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Rm(n,t){n.uniform1iv(this.addr,t)}function Cm(n,t){n.uniform2iv(this.addr,t)}function Pm(n,t){n.uniform3iv(this.addr,t)}function Im(n,t){n.uniform4iv(this.addr,t)}function Lm(n,t){n.uniform1uiv(this.addr,t)}function Dm(n,t){n.uniform2uiv(this.addr,t)}function zm(n,t){n.uniform3uiv(this.addr,t)}function Nm(n,t){n.uniform4uiv(this.addr,t)}function Um(n,t,e){let i=this.cache,s=t.length,r=Ha(e,s);Ae(i,r)||(n.uniform1iv(this.addr,r),Te(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Wa(Eh):a=Th;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Fm(n,t,e){let i=this.cache,s=t.length,r=Ha(e,s);Ae(i,r)||(n.uniform1iv(this.addr,r),Te(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ph,r[a])}function km(n,t,e){let i=this.cache,s=t.length,r=Ha(e,s);Ae(i,r)||(n.uniform1iv(this.addr,r),Te(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Wa(Rh):a=Ih;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Om(n,t,e){let i=this.cache,s=t.length,r=Ha(e,s);Ae(i,r)||(n.uniform1iv(this.addr,r),Te(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ch,r[a])}function Bm(n){switch(n){case 5126:return Mm;case 35664:return Sm;case 35665:return bm;case 35666:return wm;case 35674:return Am;case 35675:return Tm;case 35676:return Em;case 5124:case 35670:return Rm;case 35667:case 35671:return Cm;case 35668:case 35672:return Pm;case 35669:case 35673:return Im;case 5125:return Lm;case 36294:return Dm;case 36295:return zm;case 36296:return Nm;case 35678:case 36198:case 36298:case 36306:case 35682:return Um;case 35679:case 36299:case 36307:return Fm;case 35680:case 36300:case 36308:case 36293:return km;case 36289:case 36303:case 36311:case 36292:return Om}}var vl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=vm(e.type)}},Ml=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Bm(e.type)}},Sl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},xl=/(\w+)(\])?(\[|\.)?/g;function hh(n,t){n.seq.push(t),n.map[t.id]=t}function Gm(n,t,e){let i=n.name,s=i.length;for(xl.lastIndex=0;;){let r=xl.exec(i),a=xl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){hh(e,c===void 0?new vl(o,n,t):new Ml(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new Sl(o),hh(e,f)),e=f}}}var Qn=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Gm(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function uh(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Vm=37297,Hm=0;function Wm(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var dh=new qt;function Xm(n){ee._getMatrix(dh,ee.workingColorSpace,n);let t=`mat3( ${dh.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(n)){case us:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function fh(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Wm(n.getShaderSource(t),o)}else return r}function qm(n,t){let e=Xm(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ym={[Vo]:"Linear",[Ho]:"Reinhard",[Wo]:"Cineon",[Xo]:"ACESFilmic",[Yo]:"AgX",[Ts]:"Neutral",[qo]:"Custom"};function Zm(n,t){let e=Ym[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ka=new H;function Km(){ee.getLuminanceCoefficients(ka);let n=ka.x.toFixed(4),t=ka.y.toFixed(4),e=ka.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $m(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ks).join(`
`)}function jm(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Jm(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function ks(n){return n!==""}function ph(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function mh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Qm=/^[ \t]*#include +<([\w\d./]+)>/gm;function bl(n){return n.replace(Qm,t0)}function t0(n,t){let e=$t[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return bl(e)}var e0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gh(n){return n.replace(e0,i0)}function i0(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xh(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var n0={[As]:"SHADOWMAP_TYPE_PCF",[Zn]:"SHADOWMAP_TYPE_VSM"};function s0(n){return n0[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var r0={[rn]:"ENVMAP_MODE_REFRACTION"};function a0(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":r0[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var o0={[Go]:"ENVMAP_BLENDING_MULTIPLY",[Nc]:"ENVMAP_BLENDING_MIX",[Uc]:"ENVMAP_BLENDING_ADD"};function l0(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":o0[n.combine]||"ENVMAP_BLENDING_NONE"}function c0(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=s0(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=a0(e),f=l0(e),d=$m(e),p=jm(r),u=s.createProgram(),_,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ks).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ks).join(`
`),m.length>0&&(m+=`
`)):(_=[xh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ks).join(`
`),m=[xh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?$t.tonemapping_pars_fragment:"",e.toneMapping!==Ri?Zm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,qm("linearToOutputTexel",e.outputColorSpace),Km(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ks).join(`
`)),a=bl(a),a=ph(a,e),a=mh(a,e),o=bl(o),o=ph(o,e),o=mh(o,e),a=gh(a),o=gh(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===Be?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Be?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=g+_+a,T=g+m+o,y=uh(s,s.VERTEX_SHADER,S),b=uh(s,s.FRAGMENT_SHADER,T);s.attachShader(u,y),s.attachShader(u,b),e.index0AttributeName!==void 0?s.bindAttribLocation(u,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(u,0,"position"),s.linkProgram(u);function w(E){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(u)||"",U=s.getShaderInfoLog(y)||"",D=s.getShaderInfoLog(b)||"",F=I.trim(),O=U.trim(),Y=D.trim(),k=!0,X=!0;if(s.getProgramParameter(u,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,u,y,b);else{let B=fh(s,y,"vertex"),K=fh(s,b,"fragment");Gt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(u,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+F+`
`+B+`
`+K)}else F!==""?Wt("WebGLProgram: Program Info Log:",F):(O===""||Y==="")&&(X=!1);X&&(E.diagnostics={runnable:k,programLog:F,vertexShader:{log:O,prefix:_},fragmentShader:{log:Y,prefix:m}})}s.deleteShader(y),s.deleteShader(b),x=new Qn(s,u),v=Jm(s,u)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let v;this.getAttributes=function(){return v===void 0&&w(this),v};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(u,Vm)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(u),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Hm++,this.cacheKey=t,this.usedTimes=1,this.program=u,this.vertexShader=y,this.fragmentShader=b,this}var h0=0,wl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Al(t),e.set(t,i)),i}},Al=class{constructor(t){this.id=h0++,this.code=t,this.usedTimes=0}};function u0(n){return n===Pi||n===zs||n===Ns}function d0(n,t,e,i,s,r){let a=new ms,o=new wl,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function u(x,v,C,E,I,U){let D=E.fog,F=I.geometry,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=t.get(x.envMap||O,Y),X=d[x.type],B=i.precision;x.precision!==null&&(B=i.getMaxPrecision(x.precision),B!==x.precision&&Wt("WebGLProgram.getParameters:",x.precision,"not supported, using",B,"instead."));let K=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,st=K!==void 0?K.length:0,at=0;F.morphAttributes.position!==void 0&&(at=1),F.morphAttributes.normal!==void 0&&(at=2),F.morphAttributes.color!==void 0&&(at=3);let ft,V,ht,nt;if(X){let St=Li[X];ft=St.vertexShader,V=St.fragmentShader}else{ft=x.vertexShader,V=x.fragmentShader;let St=o.getVertexShaderStage(x),Kt=o.getFragmentShaderStage(x);o.update(x,St,Kt),ht=St.id,nt=Kt.id}let ut=n.getRenderTarget(),z=n.state.buffers.depth.getReversed(),j=I.isInstancedMesh===!0,pt=I.isBatchedMesh===!0,gt=!!x.map,It=!!x.matcap,Rt=!!k,Ct=Rt&&k.isPMREMTexture===!0,Ot=!!x.aoMap,Pt=!!x.lightMap,xe=!!x.bumpMap&&x.wireframe===!1,ne=!!x.normalMap,ve=!!x.displacementMap,he=!!x.emissiveMap,Ee=!!x.metalnessMap,He=!!x.roughnessMap,wt=x.anisotropy>0,L=x.clearcoat>0,Xt=x.diffuseRoughness>0,Vt=x.dispersion>0,Tt=x.retroreflectivity>0,ot=x.iridescence>0,Jt=x.sheen>0,Et=x.transmission>0,Ft=wt&&!!x.anisotropyMap,R=L&&!!x.clearcoatMap,M=L&&!!x.clearcoatNormalMap,G=L&&!!x.clearcoatRoughnessMap,J=Xt&&!!x.diffuseRoughnessMap,$=ot&&!!x.iridescenceMap,rt=ot&&!!x.iridescenceThicknessMap,it=Jt&&!!x.sheenColorMap,Q=Jt&&!!x.sheenRoughnessMap,et=!!x.specularMap,mt=!!x.specularColorMap,Lt=!!x.specularIntensityMap,P=Et&&!!x.transmissionMap,tt=Et&&!!x.thicknessMap,lt=!!x.gradientMap,dt=!!x.alphaMap,yt=x.alphaTest>0,Mt=!!x.alphaHash,Bt=!!x.extensions,ct=Ri;x.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(ct=n.toneMapping);let Zt=Ct?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Ut={shaderID:X,shaderType:x.type,shaderName:x.name,vertexShader:ft,fragmentShader:V,defines:x.defines,customVertexShaderID:ht,customFragmentShaderID:nt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:B,batching:pt,batchingColor:pt&&I._colorsTexture!==null,instancing:j,instancingColor:j&&I.instanceColor!==null,instancingMorph:j&&I.morphTexture!==null,outputColorSpace:ut===null?n.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:ee.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:gt,matcap:It,envMap:Rt,envMapMode:Rt&&k.mapping,envMapPMREM:Ct,envMapMaxLod:Ct?Zt.length-1:null,envMapSize:Ct?Zt[0].width:null,aoMap:Ot,lightMap:Pt,bumpMap:xe,normalMap:ne,displacementMap:ve,emissiveMap:he,normalMapObjectSpace:ne&&x.normalMapType===Oc,normalMapTangentSpace:ne&&x.normalMapType===il,packedNormalMap:ne&&x.normalMapType===il&&u0(x.normalMap.format),metalnessMap:Ee,roughnessMap:He,anisotropy:wt,anisotropyMap:Ft,clearcoat:L,clearcoatMap:R,clearcoatNormalMap:M,clearcoatRoughnessMap:G,diffuseRoughness:Xt,diffuseRoughnessMap:J,dispersion:Vt,retroreflection:Tt,iridescence:ot,iridescenceMap:$,iridescenceThicknessMap:rt,sheen:Jt,sheenColorMap:it,sheenRoughnessMap:Q,specularMap:et,specularColorMap:mt,specularIntensityMap:Lt,transmission:Et,transmissionMap:P,thicknessMap:tt,gradientMap:lt,opaque:x.transparent===!1&&x.blending===Kn&&x.alphaToCoverage===!1,alphaMap:dt,alphaTest:yt,alphaHash:Mt,combine:x.combine,mapUv:gt&&p(x.map.channel),aoMapUv:Ot&&p(x.aoMap.channel),lightMapUv:Pt&&p(x.lightMap.channel),bumpMapUv:xe&&p(x.bumpMap.channel),normalMapUv:ne&&p(x.normalMap.channel),displacementMapUv:ve&&p(x.displacementMap.channel),emissiveMapUv:he&&p(x.emissiveMap.channel),metalnessMapUv:Ee&&p(x.metalnessMap.channel),roughnessMapUv:He&&p(x.roughnessMap.channel),anisotropyMapUv:Ft&&p(x.anisotropyMap.channel),clearcoatMapUv:R&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:J&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:$&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:it&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&p(x.sheenRoughnessMap.channel),specularMapUv:et&&p(x.specularMap.channel),specularColorMapUv:mt&&p(x.specularColorMap.channel),specularIntensityMapUv:Lt&&p(x.specularIntensityMap.channel),transmissionMapUv:P&&p(x.transmissionMap.channel),thicknessMapUv:tt&&p(x.thicknessMap.channel),alphaMapUv:dt&&p(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ne||wt),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!F.attributes.uv&&(gt||dt),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&ne===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:z,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:at,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:ct,decodeVideoTexture:gt&&x.map.isVideoTexture===!0&&ee.getTransfer(x.map.colorSpace)===oe,decodeVideoTextureEmissive:he&&x.emissiveMap.isVideoTexture===!0&&ee.getTransfer(x.emissiveMap.colorSpace)===oe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===De,flipSided:x.side===qe,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Bt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&x.extensions.multiDraw===!0||pt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ut.vertexUv1s=l.has(1),Ut.vertexUv2s=l.has(2),Ut.vertexUv3s=l.has(3),l.clear(),Ut}function _(x){let v=[];if(x.shaderID?v.push(x.shaderID):(v.push(x.customVertexShaderID),v.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)v.push(C),v.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(m(v,x),g(v,x)),v.push(x.customProgramCacheKey),v.join()}function m(x,v){x.push(v.precision),x.push(v.outputColorSpace),x.push(v.envMapMode),x.push(v.envMapPMREM),x.push(v.envMapMaxLod),x.push(v.envMapSize),x.push(v.mapUv),x.push(v.alphaMapUv),x.push(v.lightMapUv),x.push(v.aoMapUv),x.push(v.bumpMapUv),x.push(v.normalMapUv),x.push(v.displacementMapUv),x.push(v.emissiveMapUv),x.push(v.metalnessMapUv),x.push(v.roughnessMapUv),x.push(v.anisotropyMapUv),x.push(v.clearcoatMapUv),x.push(v.clearcoatNormalMapUv),x.push(v.clearcoatRoughnessMapUv),x.push(v.diffuseRoughnessMapUv),x.push(v.iridescenceMapUv),x.push(v.iridescenceThicknessMapUv),x.push(v.sheenColorMapUv),x.push(v.sheenRoughnessMapUv),x.push(v.specularMapUv),x.push(v.specularColorMapUv),x.push(v.specularIntensityMapUv),x.push(v.transmissionMapUv),x.push(v.thicknessMapUv),x.push(v.combine),x.push(v.fogExp2),x.push(v.sizeAttenuation),x.push(v.morphTargetsCount),x.push(v.numSunLights),x.push(v.numDirLights),x.push(v.numPointLights),x.push(v.numSpotLights),x.push(v.numSpotLightMaps),x.push(v.numHemiLights),x.push(v.numRectAreaLights),x.push(v.numSunLightShadows),x.push(v.numDirLightShadows),x.push(v.numPointLightShadows),x.push(v.numSpotLightShadows),x.push(v.numSpotLightShadowsWithMaps),x.push(v.numLightProbeGrids),x.push(v.shadowMapType),x.push(v.toneMapping),x.push(v.numClippingPlanes),x.push(v.numClipIntersection),x.push(v.depthPacking)}function g(x,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function S(x){let v=d[x.type],C;if(v){let E=Li[v];C=Jc.clone(E.uniforms)}else C=x.uniforms;return C}function T(x,v){let C=h.get(v);return C!==void 0?++C.usedTimes:(C=new c0(n,v,x,s),c.push(C),h.set(v,C)),C}function y(x){if(--x.usedTimes===0){let v=c.indexOf(x);c[v]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function b(x){o.remove(x)}function w(){o.dispose()}return{getParameters:u,getProgramCacheKey:_,getUniforms:S,acquireProgram:T,releaseProgram:y,releaseShaderCache:b,programs:c,dispose:w}}function f0(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function p0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function _h(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function yh(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,u,_,m,g){let S=n[t];return S===void 0?(S={id:d.id,object:d,geometry:p,material:u,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:g},n[t]=S):(S.id=d.id,S.object=d,S.geometry=p,S.material=u,S.materialVariant=a(d),S.groupOrder=_,S.renderOrder=d.renderOrder,S.z=m,S.group=g),t++,S}function l(d,p,u,_,m,g,S){S.reversedDepth===!0&&(m=-m);let T=o(d,p,u,_,m,g);u.transmission>0?i.push(T):u.transparent===!0?s.push(T):e.push(T)}function c(d,p,u,_,m,g){let S=o(d,p,u,_,m,g);u.transmission>0?i.unshift(S):u.transparent===!0?s.unshift(S):e.unshift(S)}function h(d,p){e.length>1&&e.sort(d||p0),i.length>1&&i.sort(p||_h),s.length>1&&s.sort(p||_h)}function f(){for(let d=t,p=n.length;d<p;d++){let u=n[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function m0(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new yh,n.set(i,[a])):s>=r.length?(a=new yh,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function g0(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new Qt};break;case"SpotLight":e={position:new H,direction:new H,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new H,halfWidth:new H,halfHeight:new H};break}return n[t.id]=e,e}}}function x0(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var _0=0;function y0(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function v0(n){let t=new g0,e=x0(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new ge,a=new ge;function o(c){let h=0,f=0,d=0,p=0,u=0,_=0,m=0,g=0,S=0,T=0,y=0,b=0,w=0,x=0,v=0,C=0;c.sort(y0);for(let I=0,U=c.length;I<U;I++){let D=c[I],F=D.color,O=D.intensity,Y=D.distance,k=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Pi?k=D.shadow.map.texture:k=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=F.r*O,f+=F.g*O,d+=F.b*O;else if(D.isSunLight){let X=t.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let B=D.shadow,K=e.get(D);K.shadowIntensity=B.intensity,K.shadowBias=B.bias,K.shadowNormalBias=B.normalBias,K.shadowRadius=B.radius,K.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),i.sunShadow[u]=K,i.sunShadowMap[u]=k;let st=B.getViewportCount();for(let at=0;at<st;at++)i.sunShadowMatrix[_+at]=B.getMatrix(at),i.sunShadowCascade[_+at]=B._cascadeData[at];_+=st,u++}i.sun[p]=X,p++}else if(D.isDirectionalLight){let X=t.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let B=D.shadow,K=e.get(D);K.shadowIntensity=B.intensity,K.shadowBias=B.bias,K.shadowNormalBias=B.normalBias,K.shadowRadius=B.radius,K.shadowMapSize=B.mapSize,i.directionalShadow[m]=K,i.directionalShadowMap[m]=k,i.directionalShadowMatrix[m]=D.shadow.matrix,b++}i.directional[m]=X,m++}else if(D.isSpotLight){let X=t.get(D);X.position.setFromMatrixPosition(D.matrixWorld),X.color.copy(F).multiplyScalar(O),X.distance=Y,X.coneCos=Math.cos(D.angle),X.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),X.decay=D.decay,i.spot[S]=X;let B=D.shadow;if(D.map&&(i.spotLightMap[v]=D.map,v++,B.updateMatrices(D),D.castShadow&&C++),i.spotLightMatrix[S]=B.matrix,D.castShadow){let K=e.get(D);K.shadowIntensity=B.intensity,K.shadowBias=B.bias,K.shadowNormalBias=B.normalBias,K.shadowRadius=B.radius,K.shadowMapSize=B.mapSize,i.spotShadow[S]=K,i.spotShadowMap[S]=k,x++}S++}else if(D.isRectAreaLight){let X=t.get(D);X.color.copy(F).multiplyScalar(O),X.halfWidth.set(D.width*.5,0,0),X.halfHeight.set(0,D.height*.5,0),i.rectArea[T]=X,T++}else if(D.isPointLight){let X=t.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),X.distance=D.distance,X.decay=D.decay,D.castShadow){let B=D.shadow,K=e.get(D);K.shadowIntensity=B.intensity,K.shadowBias=B.bias,K.shadowNormalBias=B.normalBias,K.shadowRadius=B.radius,K.shadowMapSize=B.mapSize,K.shadowCameraNear=B.camera.near,K.shadowCameraFar=B.camera.far,i.pointShadow[g]=K,i.pointShadowMap[g]=k,i.pointShadowMatrix[g]=D.shadow.matrix,w++}i.point[g]=X,g++}else if(D.isHemisphereLight){let X=t.get(D);X.skyColor.copy(D.color).multiplyScalar(O),X.groundColor.copy(D.groundColor).multiplyScalar(O),i.hemi[y]=X,y++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=bt.LTC_FLOAT_1,i.rectAreaLTC2=bt.LTC_FLOAT_2):(i.rectAreaLTC1=bt.LTC_HALF_1,i.rectAreaLTC2=bt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;let E=i.hash;(E.sunLength!==p||E.directionalLength!==m||E.pointLength!==g||E.spotLength!==S||E.rectAreaLength!==T||E.hemiLength!==y||E.numSunShadows!==u||E.numDirectionalShadows!==b||E.numPointShadows!==w||E.numSpotShadows!==x||E.numSpotMaps!==v)&&(i.sun.length=p,i.directional.length=m,i.spot.length=S,i.rectArea.length=T,i.point.length=g,i.hemi.length=y,i.sunShadow.length=u,i.sunShadowMap.length=u,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+v-C,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=C,E.sunLength=p,E.directionalLength=m,E.pointLength=g,E.spotLength=S,E.rectAreaLength=T,E.hemiLength=y,E.numSunShadows=u,E.numDirectionalShadows=b,E.numPointShadows=w,E.numSpotShadows=x,E.numSpotMaps=v,i.version=_0++)}function l(c,h){let f=0,d=0,p=0,u=0,_=0,m=0,g=h.matrixWorldInverse;for(let S=0,T=c.length;S<T;S++){let y=c[S];if(y.isSunLight){let b=i.sun[f];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(g),f++}else if(y.isDirectionalLight){let b=i.directional[d];b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),d++}else if(y.isSpotLight){let b=i.spot[u];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),u++}else if(y.isRectAreaLight){let b=i.rectArea[_];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){let b=i.point[p];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),p++}else if(y.isHemisphereLight){let b=i.hemi[m];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function vh(n){let t=new v0(n),e=[],i=[],s=[];function r(f){h.camera=f,e.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){i.push(f)}function l(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function M0(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new vh(n),t.set(s,[o])):r>=a.length?(o=new vh(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var S0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,b0=`uniform sampler2D shadow_pass;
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
}`,w0=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],A0=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Mh=new ge,Fs=new H,_l=new H;function T0(n,t,e){let i=new Bi,s=new Yt,r=new Yt,a=new ce,o=new Nr,l=new Ur,c={},h=e.maxTextureSize,f={[Le]:qe,[qe]:Le,[De]:De},d=new ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Yt},radius:{value:4}},vertexShader:S0,fragmentShader:b0}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let u=new ye;u.setAttribute("position",new le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new me(u,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=As;let g=this.type;this.render=function(w,x,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===vc&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=As);let C=n.getRenderTarget(),E=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),U=n.state;U.setBlending(xn),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let D=g!==this.type;D&&x.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(O=>O.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,O=w.length;F<O;F++){let Y=w[F],k=Y.shadow;if(k===void 0){Wt("WebGLShadowMap:",Y,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let X=k.getFrameExtents();s.multiply(X),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,k.mapSize.y=r.y));let B=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=B,k.map===null||D===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Zn){if(Y.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Pe(s.x,s.y,{format:Pi,type:ei,minFilter:be,magFilter:be,generateMipmaps:!1}),k.map.texture.name=Y.name+".shadowMap",k.map.depthTexture=new Gi(s.x,s.y,Oe),k.map.depthTexture.name=Y.name+".shadowMapDepth",k.map.depthTexture.format=wi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=re,k.map.depthTexture.magFilter=re}else Y.isPointLight?(k.map=new Os(s.x),k.map.depthTexture=new vs(s.x,mi)):(k.map=new Pe(s.x,s.y),k.map.depthTexture=new Gi(s.x,s.y,mi)),k.map.depthTexture.name=Y.name+".shadowMap",k.map.depthTexture.format=wi,this.type===As?(k.map.depthTexture.compareFunction=B?sl:nl,k.map.depthTexture.minFilter=be,k.map.depthTexture.magFilter=be):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=re,k.map.depthTexture.magFilter=re);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let K=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();Y.isPointLight!==!0&&k.updateMatrices(Y,v);let st=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:v.layers;for(let at=0;at<K;at++){let ft=k.getCamera(at);if(Y.isPointLight){let V=k.camera,ht=k.matrix,nt=Y.distance||V.far;nt!==V.far&&(V.far=nt,V.updateProjectionMatrix()),Fs.setFromMatrixPosition(Y.matrixWorld),V.position.copy(Fs),_l.copy(V.position),_l.add(w0[at]),V.up.copy(A0[at]),V.lookAt(_l),V.updateMatrixWorld(),ht.makeTranslation(-Fs.x,-Fs.y,-Fs.z),Mh.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Mh,V.coordinateSystem,V.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,at),n.clear();else{at===0&&(n.setRenderTarget(k.map),n.clear());let V=k.getViewport(at);a.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),U.viewport(a)}i=k.getFrustum(at),y(x,v,ft,Y,st,this.type)}k.isPointLightShadow!==!0&&this.type===Zn&&S(k,v),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(C,E,I)};function S(w,x){let v=t.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new Pe(s.x,s.y,{format:Pi,type:ei}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(x,null,v,d,_,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(x,null,v,p,_,null)}function T(w,x,v,C){let E=null,I=v.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)E=I;else if(E=v.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let U=E.uuid,D=x.uuid,F=c[U];F===void 0&&(F={},c[U]=F);let O=F[D];O===void 0&&(O=E.clone(),F[D]=O,x.addEventListener("dispose",b)),E=O}if(E.visible=x.visible,E.wireframe=x.wireframe,C===Zn?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:f[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,v.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let U=n.properties.get(E);U.light=v}return E}function y(w,x,v,C,E,I){if(w.visible===!1)return;if(w.layers.test(E)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&I===Zn)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,w.matrixWorld);let F=t.update(w),O=w.material;if(Array.isArray(O)){let Y=F.groups;for(let k=0,X=Y.length;k<X;k++){let B=Y[k],K=O[B.materialIndex];if(K&&K.visible){let st=T(w,K,C,I);w.onBeforeShadow(n,w,x,v,F,st,B),n.renderBufferDirect(v,null,F,st,w,B),w.onAfterShadow(n,w,x,v,F,st,B)}}}else if(O.visible){let Y=T(w,O,C,I);w.onBeforeShadow(n,w,x,v,F,Y,null),n.renderBufferDirect(v,null,F,Y,w,null),w.onAfterShadow(n,w,x,v,F,Y,null)}}let D=w.children;for(let F=0,O=D.length;F<O;F++)y(D[F],x,v,C,E,I)}function b(w){w.target.removeEventListener("dispose",b);for(let v in c){let C=c[v],E=w.target.uuid;E in C&&(C[E].dispose(),delete C[E])}}}function E0(n,t){function e(){let P=!1,tt=new ce,lt=null,dt=new ce(0,0,0,0);return{setMask:function(yt){lt!==yt&&!P&&(n.colorMask(yt,yt,yt,yt),lt=yt)},setLocked:function(yt){P=yt},setClear:function(yt,Mt,Bt,ct,Zt){Zt===!0&&(yt*=ct,Mt*=ct,Bt*=ct),tt.set(yt,Mt,Bt,ct),dt.equals(tt)===!1&&(n.clearColor(yt,Mt,Bt,ct),dt.copy(tt))},reset:function(){P=!1,lt=null,dt.set(-1,0,0,0)}}}function i(){let P=!1,tt=!1,lt=null,dt=null,yt=null;return{setReversed:function(Mt){if(tt!==Mt){let Bt=t.get("EXT_clip_control");Mt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),tt=Mt;let ct=yt;yt=null,this.setClear(ct)}},getReversed:function(){return tt},setTest:function(Mt){Mt?z(n.DEPTH_TEST):j(n.DEPTH_TEST)},setMask:function(Mt){lt!==Mt&&!P&&(n.depthMask(Mt),lt=Mt)},setFunc:function(Mt){if(tt&&(Mt=$c[Mt]),dt!==Mt){switch(Mt){case Mr:n.depthFunc(n.NEVER);break;case Sr:n.depthFunc(n.ALWAYS);break;case br:n.depthFunc(n.LESS);break;case Oi:n.depthFunc(n.LEQUAL);break;case wr:n.depthFunc(n.EQUAL);break;case Ar:n.depthFunc(n.GEQUAL);break;case On:n.depthFunc(n.GREATER);break;case Tr:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}dt=Mt}},setLocked:function(Mt){P=Mt},setClear:function(Mt){yt!==Mt&&(yt=Mt,tt&&(Mt=1-Mt),n.clearDepth(Mt))},reset:function(){P=!1,lt=null,dt=null,yt=null,tt=!1}}}function s(){let P=!1,tt=null,lt=null,dt=null,yt=null,Mt=null,Bt=null,ct=null,Zt=null;return{setTest:function(Ut){P||(Ut?z(n.STENCIL_TEST):j(n.STENCIL_TEST))},setMask:function(Ut){tt!==Ut&&!P&&(n.stencilMask(Ut),tt=Ut)},setFunc:function(Ut,St,Kt){(lt!==Ut||dt!==St||yt!==Kt)&&(n.stencilFunc(Ut,St,Kt),lt=Ut,dt=St,yt=Kt)},setOp:function(Ut,St,Kt){(Mt!==Ut||Bt!==St||ct!==Kt)&&(n.stencilOp(Ut,St,Kt),Mt=Ut,Bt=St,ct=Kt)},setLocked:function(Ut){P=Ut},setClear:function(Ut){Zt!==Ut&&(n.clearStencil(Ut),Zt=Ut)},reset:function(){P=!1,tt=null,lt=null,dt=null,yt=null,Mt=null,Bt=null,ct=null,Zt=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},f={},d={},p=new WeakMap,u=[],_=null,m=!1,g=null,S=null,T=null,y=null,b=null,w=null,x=null,v=new Qt(0,0,0),C=0,E=!1,I=null,U=null,D=null,F=null,O=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,X=0,B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(B)[1]),k=X>=1):B.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),k=X>=2);let K=null,st={},at=n.getParameter(n.SCISSOR_BOX),ft=n.getParameter(n.VIEWPORT),V=new ce().fromArray(at),ht=new ce().fromArray(ft);function nt(P,tt,lt,dt){let yt=new Uint8Array(4),Mt=n.createTexture();n.bindTexture(P,Mt),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Bt=0;Bt<lt;Bt++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(tt,0,n.RGBA,1,1,dt,0,n.RGBA,n.UNSIGNED_BYTE,yt):n.texImage2D(tt+Bt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,yt);return Mt}let ut={};ut[n.TEXTURE_2D]=nt(n.TEXTURE_2D,n.TEXTURE_2D,1),ut[n.TEXTURE_CUBE_MAP]=nt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[n.TEXTURE_2D_ARRAY]=nt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ut[n.TEXTURE_3D]=nt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),z(n.DEPTH_TEST),a.setFunc(Oi),ne(!1),ve(Fo),z(n.CULL_FACE),Pt(xn);function z(P){h[P]!==!0&&(n.enable(P),h[P]=!0)}function j(P){h[P]!==!1&&(n.disable(P),h[P]=!1)}function pt(P,tt){return P===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===tt&&d[n.READ_FRAMEBUFFER]===tt?!1:(n.bindFramebuffer(n.FRAMEBUFFER,tt),d[n.DRAW_FRAMEBUFFER]=tt,d[n.READ_FRAMEBUFFER]=tt,!0):d[P]===tt?!1:(n.bindFramebuffer(P,tt),d[P]=tt,!0)}function gt(P){return P===n.FRAMEBUFFER&&(P=n.DRAW_FRAMEBUFFER),d[P]||null}function It(P,tt){let lt=u,dt=!1;if(P){lt=p.get(tt),lt===void 0&&(lt=[],p.set(tt,lt));let yt=P.textures;if(lt.length!==yt.length||lt[0]!==n.COLOR_ATTACHMENT0){for(let Mt=0,Bt=yt.length;Mt<Bt;Mt++)lt[Mt]=n.COLOR_ATTACHMENT0+Mt;lt.length=yt.length,dt=!0}}else lt[0]!==n.BACK&&(lt[0]=n.BACK,dt=!0);dt&&n.drawBuffers(lt)}function Rt(P){return _!==P?(n.useProgram(P),_=P,!0):!1}let Ct={[Vi]:n.FUNC_ADD,[Mc]:n.FUNC_SUBTRACT,[Sc]:n.FUNC_REVERSE_SUBTRACT};Ct[bc]=n.MIN,Ct[$r]=n.MAX;let Ot={[jr]:n.ZERO,[sn]:n.ONE,[wc]:n.SRC_COLOR,[jn]:n.SRC_ALPHA,[Pc]:n.SRC_ALPHA_SATURATE,[Rc]:n.DST_COLOR,[Tc]:n.DST_ALPHA,[Ac]:n.ONE_MINUS_SRC_COLOR,[_n]:n.ONE_MINUS_SRC_ALPHA,[Cc]:n.ONE_MINUS_DST_COLOR,[Ec]:n.ONE_MINUS_DST_ALPHA,[Ic]:n.CONSTANT_COLOR,[Lc]:n.ONE_MINUS_CONSTANT_COLOR,[Dc]:n.CONSTANT_ALPHA,[zc]:n.ONE_MINUS_CONSTANT_ALPHA};function Pt(P,tt,lt,dt,yt,Mt,Bt,ct,Zt,Ut){if(P===xn){m===!0&&(j(n.BLEND),m=!1);return}if(m===!1&&(z(n.BLEND),m=!0),P!==$n){if(P!==g||Ut!==E){if((S!==Vi||b!==Vi)&&(n.blendEquation(n.FUNC_ADD),S=Vi,b=Vi),Ut)switch(P){case Kn:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ko:n.blendFunc(n.ONE,n.ONE);break;case Oo:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Bo:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Gt("WebGLState: Invalid blending: ",P);break}else switch(P){case Kn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ko:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Oo:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bo:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",P);break}T=null,y=null,w=null,x=null,v.set(0,0,0),C=0,g=P,E=Ut}return}yt=yt||tt,Mt=Mt||lt,Bt=Bt||dt,(tt!==S||yt!==b)&&(n.blendEquationSeparate(Ct[tt],Ct[yt]),S=tt,b=yt),(lt!==T||dt!==y||Mt!==w||Bt!==x)&&(n.blendFuncSeparate(Ot[lt],Ot[dt],Ot[Mt],Ot[Bt]),T=lt,y=dt,w=Mt,x=Bt),(ct.equals(v)===!1||Zt!==C)&&(n.blendColor(ct.r,ct.g,ct.b,Zt),v.copy(ct),C=Zt),g=P,E=!1}function xe(P,tt){P.side===De?j(n.CULL_FACE):z(n.CULL_FACE);let lt=P.side===qe;tt&&(lt=!lt),ne(lt),P.blending===Kn&&P.transparent===!1?Pt(xn):Pt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let dt=P.stencilWrite;o.setTest(dt),dt&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Ee(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?z(n.SAMPLE_ALPHA_TO_COVERAGE):j(n.SAMPLE_ALPHA_TO_COVERAGE)}function ne(P){I!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),I=P)}function ve(P){P!==_c?(z(n.CULL_FACE),P!==U&&(P===Fo?n.cullFace(n.BACK):P===yc?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):j(n.CULL_FACE),U=P}function he(P){P!==D&&(k&&n.lineWidth(P),D=P)}function Ee(P,tt,lt){P?(z(n.POLYGON_OFFSET_FILL),(F!==tt||O!==lt)&&(F=tt,O=lt,a.getReversed()&&(tt=-tt,lt=-lt),n.polygonOffset(tt,lt))):j(n.POLYGON_OFFSET_FILL)}function He(P){P?z(n.SCISSOR_TEST):j(n.SCISSOR_TEST)}function wt(P){P===void 0&&(P=n.TEXTURE0+Y-1),K!==P&&(n.activeTexture(P),K=P)}function L(P,tt,lt){lt===void 0&&(K===null?lt=n.TEXTURE0+Y-1:lt=K);let dt=st[lt];dt===void 0&&(dt={type:void 0,texture:void 0},st[lt]=dt),(dt.type!==P||dt.texture!==tt)&&(K!==lt&&(n.activeTexture(lt),K=lt),n.bindTexture(P,tt||ut[P]),dt.type=P,dt.texture=tt)}function Xt(){let P=st[K];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Vt(){try{n.compressedTexImage2D(...arguments)}catch(P){Gt("WebGLState:",P)}}function Tt(){try{n.compressedTexImage3D(...arguments)}catch(P){Gt("WebGLState:",P)}}function ot(){try{n.texSubImage2D(...arguments)}catch(P){Gt("WebGLState:",P)}}function Jt(){try{n.texSubImage3D(...arguments)}catch(P){Gt("WebGLState:",P)}}function Et(){try{n.compressedTexSubImage2D(...arguments)}catch(P){Gt("WebGLState:",P)}}function Ft(){try{n.compressedTexSubImage3D(...arguments)}catch(P){Gt("WebGLState:",P)}}function R(){try{n.texStorage2D(...arguments)}catch(P){Gt("WebGLState:",P)}}function M(){try{n.texStorage3D(...arguments)}catch(P){Gt("WebGLState:",P)}}function G(){try{n.texImage2D(...arguments)}catch(P){Gt("WebGLState:",P)}}function J(){try{n.texImage3D(...arguments)}catch(P){Gt("WebGLState:",P)}}function $(P){return f[P]!==void 0?f[P]:n.getParameter(P)}function rt(P,tt){f[P]!==tt&&(n.pixelStorei(P,tt),f[P]=tt)}function it(P){V.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),V.copy(P))}function Q(P){ht.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),ht.copy(P))}function et(P,tt){let lt=c.get(tt);lt===void 0&&(lt=new WeakMap,c.set(tt,lt));let dt=lt.get(P);dt===void 0&&(dt=n.getUniformBlockIndex(tt,P.name),n.uniformBlockBinding(tt,dt,dt),lt.set(P,dt))}function mt(P,tt,lt){let yt=c.get(tt).get(P);l[yt]!==lt&&(n.bindBufferBase(n.UNIFORM_BUFFER,yt,lt),l[yt]=lt)}function Lt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},K=null,st={},d={},l={},p=new WeakMap,u=[],_=null,m=!1,g=null,S=null,T=null,y=null,b=null,w=null,x=null,v=new Qt(0,0,0),C=0,E=!1,I=null,U=null,D=null,F=null,O=null,V.set(0,0,n.canvas.width,n.canvas.height),ht.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:z,disable:j,bindFramebuffer:pt,getBoundFramebuffer:gt,drawBuffers:It,useProgram:Rt,setBlending:Pt,setMaterial:xe,setFlipSided:ne,setCullFace:ve,setLineWidth:he,setPolygonOffset:Ee,setScissorTest:He,activeTexture:wt,bindTexture:L,unbindTexture:Xt,compressedTexImage2D:Vt,compressedTexImage3D:Tt,texImage2D:G,texImage3D:J,pixelStorei:rt,getParameter:$,updateUBOMapping:et,uniformBlockBinding:mt,texStorage2D:R,texStorage3D:M,texSubImage2D:ot,texSubImage3D:Jt,compressedTexSubImage2D:Et,compressedTexSubImage3D:Ft,scissor:it,viewport:Q,reset:Lt}}function R0(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Yt,h=new WeakMap,f=new Set,d,p=new WeakMap,u=new Set,_=new FinalizationRegistry(R=>u.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return m?new OffscreenCanvas(R,M):fs("canvas")}function S(R,M,G){let J=1,$=Ft(R);if(($.width>G||$.height>G)&&(J=G/Math.max($.width,$.height)),J<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let rt=Math.floor(J*$.width),it=Math.floor(J*$.height);d===void 0&&(d=g(rt,it));let Q=M?g(rt,it):d;return Q.width=rt,Q.height=it,Q.getContext("2d").drawImage(R,0,0,rt,it),Wt("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+rt+"x"+it+")."),Q}else return"data"in R&&Wt("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),R;return R}function T(R){return R.type===Oe&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function y(R){n.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(R,M,G,J,$,rt=!1){if(R!==null){if(n[R]!==void 0)return n[R];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let it;J&&(it=t.get("EXT_texture_norm16"),it||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=M;if(M===n.RED&&(G===n.FLOAT&&(Q=n.R32F),G===n.HALF_FLOAT&&(Q=n.R16F),G===n.UNSIGNED_BYTE&&(Q=n.R8),G===n.UNSIGNED_SHORT&&it&&(Q=it.R16_EXT),G===n.SHORT&&it&&(Q=it.R16_SNORM_EXT)),M===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.R8UI),G===n.UNSIGNED_SHORT&&(Q=n.R16UI),G===n.UNSIGNED_INT&&(Q=n.R32UI),G===n.BYTE&&(Q=n.R8I),G===n.SHORT&&(Q=n.R16I),G===n.INT&&(Q=n.R32I)),M===n.RG&&(G===n.FLOAT&&(Q=n.RG32F),G===n.HALF_FLOAT&&(Q=n.RG16F),G===n.UNSIGNED_BYTE&&(Q=n.RG8),G===n.UNSIGNED_SHORT&&it&&(Q=it.RG16_EXT),G===n.SHORT&&it&&(Q=it.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RG8UI),G===n.UNSIGNED_SHORT&&(Q=n.RG16UI),G===n.UNSIGNED_INT&&(Q=n.RG32UI),G===n.BYTE&&(Q=n.RG8I),G===n.SHORT&&(Q=n.RG16I),G===n.INT&&(Q=n.RG32I)),M===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),G===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),G===n.UNSIGNED_INT&&(Q=n.RGB32UI),G===n.BYTE&&(Q=n.RGB8I),G===n.SHORT&&(Q=n.RGB16I),G===n.INT&&(Q=n.RGB32I)),M===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),G===n.UNSIGNED_INT&&(Q=n.RGBA32UI),G===n.BYTE&&(Q=n.RGBA8I),G===n.SHORT&&(Q=n.RGBA16I),G===n.INT&&(Q=n.RGBA32I)),M===n.RGB&&(G===n.UNSIGNED_SHORT&&it&&(Q=it.RGB16_EXT),G===n.SHORT&&it&&(Q=it.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),M===n.RGBA){let et=rt?us:ee.getTransfer($);G===n.FLOAT&&(Q=n.RGBA32F),G===n.HALF_FLOAT&&(Q=n.RGBA16F),G===n.UNSIGNED_BYTE&&(Q=et===oe?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&it&&(Q=it.RGBA16_EXT),G===n.SHORT&&it&&(Q=it.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function x(R,M){let G;return R?M===null||M===mi||M===yn?G=n.DEPTH24_STENCIL8:M===Oe?G=n.DEPTH32F_STENCIL8:M===Jn&&(G=n.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===mi||M===yn?G=n.DEPTH_COMPONENT24:M===Oe?G=n.DEPTH_COMPONENT32F:M===Jn&&(G=n.DEPTH_COMPONENT16),G}function v(R,M){return T(R)===!0||R.isFramebufferTexture&&R.minFilter!==re&&R.minFilter!==be?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function C(R){let M=new WeakRef(R);i.get(R).__ref=M,u.add(M),_.register(R,M,M)}function E(R){let M=i.get(R).__ref;M!==void 0&&(u.delete(M),_.unregister(M))}function I(R){D(R.target)}function U(R){F(R.target)}function D(R){R.removeEventListener("dispose",I),E(R),Y(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&f.delete(R)}function F(R){R.removeEventListener("dispose",U),E(R),X(R)}function O(){for(let R of u){let M=R.deref();M!==void 0&&(M.isRenderTarget===!0?F(M):D(M))}u.clear(),f.clear()}function Y(R){let M=i.get(R);if(M.__webglInit===void 0)return;let G=R.source,J=p.get(G);if(J){let $=J[M.__cacheKey];$.usedTimes--,$.usedTimes===0&&k(R),Object.keys(J).length===0&&p.delete(G)}i.remove(R)}function k(R){let M=i.get(R);n.deleteTexture(M.__webglTexture);let G=R.source,J=p.get(G);delete J[M.__cacheKey],a.memory.textures--}function X(R){let M=i.get(R);M.__depthDisposeCallback&&M.__depthDisposeCallback();let G=R.depthTexture;if(G&&G.renderTarget===R&&D(G),R.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(M.__webglFramebuffer[$]))for(let rt=0;rt<M.__webglFramebuffer[$].length;rt++)n.deleteFramebuffer(M.__webglFramebuffer[$][rt]);else n.deleteFramebuffer(M.__webglFramebuffer[$]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[$])}else{if(Array.isArray(M.__webglFramebuffer))for(let $=0;$<M.__webglFramebuffer.length;$++)n.deleteFramebuffer(M.__webglFramebuffer[$]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let $=0;$<M.__webglColorRenderbuffer.length;$++)M.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[$]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let J=R.textures;for(let $=0,rt=J.length;$<rt;$++){let it=i.get(J[$]);it.__webglTexture&&(n.deleteTexture(it.__webglTexture),a.memory.textures--),i.remove(J[$])}i.remove(R)}let B=0;function K(){B=0}function st(){return B}function at(R){B=R}function ft(){let R=B;return R>=s.maxTextures&&Wt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,R}function V(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.mipmapsAutoUpdate),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function ht(R,M){let G=i.get(R);if(R.isVideoTexture&&Jt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){let J=R.image;if(J===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{Pt(G,R,M);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+M)}function nt(R,M){let G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){Pt(G,R,M);return}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+M)}function ut(R,M){let G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){Pt(G,R,M);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+M)}function z(R,M){let G=i.get(R);if(R.version>0&&G.__version!==R.version){xe(G,R,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+M)}let j={[Bn]:n.REPEAT,[Si]:n.CLAMP_TO_EDGE,[Er]:n.MIRRORED_REPEAT},pt={[re]:n.NEAREST,[Jr]:n.NEAREST_MIPMAP_NEAREST,[Ko]:n.NEAREST_MIPMAP_LINEAR,[be]:n.LINEAR,[Fc]:n.LINEAR_MIPMAP_NEAREST,[Wi]:n.LINEAR_MIPMAP_LINEAR},gt={[Gc]:n.NEVER,[rl]:n.ALWAYS,[Vc]:n.LESS,[nl]:n.LEQUAL,[Hc]:n.EQUAL,[sl]:n.GEQUAL,[Wc]:n.GREATER,[Xc]:n.NOTEQUAL};function It(R,M){let G=M.magFilter,J=M.minFilter;if(M.type===Oe&&M.format!==wi&&M.format!==Ci&&t.has("OES_texture_float_linear")===!1&&((G!==re||J!==re&&J!==Jr)&&bi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=re,J=J!==re&&J!==be&&M.mipmaps.length>0?Jr:re),n.texParameteri(R,n.TEXTURE_WRAP_S,j[M.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,j[M.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,j[M.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,pt[G]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,pt[J]),M.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,gt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===re||M.minFilter!==Ko&&M.minFilter!==Wi||M.type===Oe&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Rt(R,M){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",I),C(M));let J=M.source,$=p.get(J);$===void 0&&($={},p.set(J,$));let rt=V(M);if(rt!==R.__cacheKey){$[rt]===void 0&&($[rt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),$[rt].usedTimes++;let it=$[R.__cacheKey];it!==void 0&&($[R.__cacheKey].usedTimes--,it.usedTimes===0&&k(M)),R.__cacheKey=rt,R.__webglTexture=$[rt].texture}return G}function Ct(R,M,G){return Math.floor(Math.floor(R/G)/M)}function Ot(R,M,G,J){let rt=R.updateRanges;if(rt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,G,J,M.data);else{rt.sort((Lt,P)=>Lt.start-P.start);let it=0;for(let Lt=1;Lt<rt.length;Lt++){let P=rt[it],tt=rt[Lt],lt=P.start+P.count,dt=Ct(tt.start,M.width,4),yt=Ct(P.start,M.width,4);tt.start<=lt+1&&dt===yt&&Ct(tt.start+tt.count-1,M.width,4)===dt?P.count=Math.max(P.count,tt.start+tt.count-P.start):(++it,rt[it]=tt)}rt.length=it+1;let Q=e.getParameter(n.UNPACK_ROW_LENGTH),et=e.getParameter(n.UNPACK_SKIP_PIXELS),mt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let Lt=0,P=rt.length;Lt<P;Lt++){let tt=rt[Lt],lt=Math.floor(tt.start/4),dt=Math.ceil(tt.count/4),yt=lt%M.width,Mt=Math.floor(lt/M.width),Bt=dt,ct=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Mt),e.texSubImage2D(n.TEXTURE_2D,0,yt,Mt,Bt,ct,G,J,M.data)}R.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Q),e.pixelStorei(n.UNPACK_SKIP_PIXELS,et),e.pixelStorei(n.UNPACK_SKIP_ROWS,mt)}}function Pt(R,M,G){let J=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(J=n.TEXTURE_3D);let $=Rt(R,M),rt=M.source;e.bindTexture(J,R.__webglTexture,n.TEXTURE0+G);let it=i.get(rt);if(rt.version!==it.__version||$===!0){if(e.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ct=ee.getPrimaries(ee.workingColorSpace),Zt=M.colorSpace===Xi?null:ee.getPrimaries(M.colorSpace),Ut=M.colorSpace===Xi||ct===Zt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut)}e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let et=S(M.image,!1,s.maxTextureSize);et=Et(M,et);let mt=r.convert(M.format,M.colorSpace),Lt=r.convert(M.type),P=w(M.internalFormat,mt,Lt,M.normalized,M.colorSpace,M.isVideoTexture);It(J,M);let tt,lt=M.mipmaps,dt=M.isVideoTexture!==!0,yt=it.__version===void 0||$===!0,Mt=rt.dataReady,Bt=v(M,et);if(M.isDepthTexture)P=x(M.format===Ci,M.type),yt&&(dt?e.texStorage2D(n.TEXTURE_2D,1,P,et.width,et.height):e.texImage2D(n.TEXTURE_2D,0,P,et.width,et.height,0,mt,Lt,null));else if(M.isDataTexture)if(lt.length>0){dt&&yt&&e.texStorage2D(n.TEXTURE_2D,Bt,P,lt[0].width,lt[0].height);for(let ct=0,Zt=lt.length;ct<Zt;ct++)tt=lt[ct],dt?Mt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,tt.width,tt.height,mt,Lt,tt.data):e.texImage2D(n.TEXTURE_2D,ct,P,tt.width,tt.height,0,mt,Lt,tt.data);M.generateMipmaps=!1}else dt?(yt&&e.texStorage2D(n.TEXTURE_2D,Bt,P,et.width,et.height),Mt&&Ot(M,et,mt,Lt)):e.texImage2D(n.TEXTURE_2D,0,P,et.width,et.height,0,mt,Lt,et.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){dt&&yt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Bt,P,lt[0].width,lt[0].height,et.depth);for(let ct=0,Zt=lt.length;ct<Zt;ct++)if(tt=lt[ct],M.format!==ze)if(mt!==null)if(dt){if(Mt)if(M.layerUpdates.size>0){let Ut=ul(tt.width,tt.height,M.format,M.type);for(let St of M.layerUpdates){let Kt=tt.data.subarray(St*Ut/tt.data.BYTES_PER_ELEMENT,(St+1)*Ut/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,St,tt.width,tt.height,1,mt,Kt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,tt.width,tt.height,et.depth,mt,tt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ct,P,tt.width,tt.height,et.depth,0,tt.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?Mt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,tt.width,tt.height,et.depth,mt,Lt,tt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ct,P,tt.width,tt.height,et.depth,0,mt,Lt,tt.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{dt&&yt&&e.texStorage2D(n.TEXTURE_2D,Bt,P,lt[0].width,lt[0].height);for(let ct=0,Zt=lt.length;ct<Zt;ct++)tt=lt[ct],M.format!==ze?mt!==null?dt?Mt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ct,0,0,tt.width,tt.height,mt,tt.data):e.compressedTexImage2D(n.TEXTURE_2D,ct,P,tt.width,tt.height,0,tt.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?Mt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,tt.width,tt.height,mt,Lt,tt.data):e.texImage2D(n.TEXTURE_2D,ct,P,tt.width,tt.height,0,mt,Lt,tt.data)}else if(M.isDataArrayTexture)if(dt){if(yt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Bt,P,et.width,et.height,et.depth),Mt)if(M.layerUpdates.size>0){let ct=ul(et.width,et.height,M.format,M.type);for(let Zt of M.layerUpdates){let Ut=et.data.subarray(Zt*ct/et.data.BYTES_PER_ELEMENT,(Zt+1)*ct/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Zt,et.width,et.height,1,mt,Lt,Ut)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,mt,Lt,et.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,P,et.width,et.height,et.depth,0,mt,Lt,et.data);else if(M.isData3DTexture)dt?(yt&&e.texStorage3D(n.TEXTURE_3D,Bt,P,et.width,et.height,et.depth),Mt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,mt,Lt,et.data)):e.texImage3D(n.TEXTURE_3D,0,P,et.width,et.height,et.depth,0,mt,Lt,et.data);else if(M.isFramebufferTexture){if(yt)if(dt)e.texStorage2D(n.TEXTURE_2D,Bt,P,et.width,et.height);else{let ct=et.width,Zt=et.height;for(let Ut=0;Ut<Bt;Ut++)e.texImage2D(n.TEXTURE_2D,Ut,P,ct,Zt,0,mt,Lt,null),ct>>=1,Zt>>=1}}else if(M.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ct=n.canvas;if(ct.getAttribute("content")!=="drawable"&&ct.setAttribute("content","drawable"),et.hasAttribute("drawable")||et.setAttribute("drawable",""),et.parentNode!==ct){ct.appendChild(et),f.add(M),ct.onpaint=Kt=>{let Me=Kt.changedElements;for(let li of f)Me.includes(li.image)&&(li.needsUpdate=!0)},ct.requestPaint();return}let Zt;try{Zt=ct.getElementImageDefaultSize(et)}catch(Kt){if(Kt.name!=="InvalidStateError")throw Kt;ct.requestPaint();return}let Ut=Math.ceil(Zt.width),St=Math.ceil(Zt.height);if(Ut===0||St===0)return;(yt||R.__width!==Ut||R.__height!==St)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ut,St,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=Ut,R.__height=St),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,et,{width:Ut,height:St}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(lt.length>0){if(dt&&yt){let ct=Ft(lt[0]);e.texStorage2D(n.TEXTURE_2D,Bt,P,ct.width,ct.height)}for(let ct=0,Zt=lt.length;ct<Zt;ct++)tt=lt[ct],dt?Mt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,mt,Lt,tt):e.texImage2D(n.TEXTURE_2D,ct,P,mt,Lt,tt);M.generateMipmaps=!1}else if(dt){if(yt){let ct=Ft(et);e.texStorage2D(n.TEXTURE_2D,Bt,P,ct.width,ct.height)}Mt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,mt,Lt,et)}else e.texImage2D(n.TEXTURE_2D,0,P,mt,Lt,et);T(M)&&M.mipmapsAutoUpdate===!0&&y(J),it.__version=rt.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function xe(R,M,G){if(M.image.length!==6)return;let J=Rt(R,M),$=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+G);let rt=i.get($);if($.version!==rt.__version||J===!0){e.activeTexture(n.TEXTURE0+G);let it=ee.getPrimaries(ee.workingColorSpace),Q=M.colorSpace===Xi?null:ee.getPrimaries(M.colorSpace),et=M.colorSpace===Xi||it===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let mt=M.isCompressedTexture||M.image[0].isCompressedTexture,Lt=M.image[0]&&M.image[0].isDataTexture,P=[];for(let St=0;St<6;St++)!mt&&!Lt?P[St]=S(M.image[St],!0,s.maxCubemapSize):P[St]=Lt?M.image[St].image:M.image[St],P[St]=Et(M,P[St]);let tt=P[0],lt=r.convert(M.format,M.colorSpace),dt=r.convert(M.type),yt=w(M.internalFormat,lt,dt,M.normalized,M.colorSpace),Mt=M.isVideoTexture!==!0,Bt=rt.__version===void 0||J===!0,ct=$.dataReady,Zt=v(M,tt);It(n.TEXTURE_CUBE_MAP,M);let Ut;if(M.isDepthTexture){if(yt=x(M.format===Ci,M.type),Bt)if(Mt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,yt,tt.width,tt.height);else for(let St=0;St<6;St++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,yt,tt.width,tt.height,0,lt,dt,null)}else if(mt){Mt&&Bt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Zt,yt,tt.width,tt.height);for(let St=0;St<6;St++){Ut=P[St].mipmaps;for(let Kt=0;Kt<Ut.length;Kt++){let Me=Ut[Kt];M.format!==ze?lt!==null?Mt?ct&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt,0,0,Me.width,Me.height,lt,Me.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt,yt,Me.width,Me.height,0,Me.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt,0,0,Me.width,Me.height,lt,dt,Me.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt,yt,Me.width,Me.height,0,lt,dt,Me.data)}}}else{if(Ut=M.mipmaps,Mt&&Bt){Ut.length>0&&Zt++;let St=Ft(P[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Zt,yt,St.width,St.height)}for(let St=0;St<6;St++)if(Lt){Mt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,P[St].width,P[St].height,lt,dt,P[St].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,yt,P[St].width,P[St].height,0,lt,dt,P[St].data);for(let Kt=0;Kt<Ut.length;Kt++){let li=Ut[Kt].image[St].image;Mt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt+1,0,0,li.width,li.height,lt,dt,li.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt+1,yt,li.width,li.height,0,lt,dt,li.data)}}else{Mt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,lt,dt,P[St]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,yt,lt,dt,P[St]);for(let Kt=0;Kt<Ut.length;Kt++){let Me=Ut[Kt];Mt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt+1,0,0,lt,dt,Me.image[St]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt+1,yt,lt,dt,Me.image[St])}}}T(M)&&M.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),rt.__version=$.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function ne(R,M,G,J,$,rt){let it=r.convert(G.format,G.colorSpace),Q=r.convert(G.type),et=w(G.internalFormat,it,Q,G.normalized,G.colorSpace),mt=i.get(M),Lt=i.get(G);if(Lt.__renderTarget=M,!mt.__hasExternalTextures){let P=Math.max(1,M.width>>rt),tt=Math.max(1,M.height>>rt);$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?e.texImage3D($,rt,et,P,tt,M.depth,0,it,Q,null):e.texImage2D($,rt,et,P,tt,0,it,Q,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),ot(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,$,Lt.__webglTexture,0,Tt(M)):($===n.TEXTURE_2D||$>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,$,Lt.__webglTexture,rt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ve(R,M,G){if(n.bindRenderbuffer(n.RENDERBUFFER,R),M.depthBuffer){let J=M.depthTexture,$=J&&J.isDepthTexture?J.type:null,rt=x(M.stencilBuffer,$),it=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ot(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Tt(M),rt,M.width,M.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Tt(M),rt,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,rt,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,R)}else{let J=M.textures;for(let $=0;$<J.length;$++){let rt=J[$],it=r.convert(rt.format,rt.colorSpace),Q=r.convert(rt.type),et=w(rt.internalFormat,it,Q,rt.normalized,rt.colorSpace);ot(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Tt(M),et,M.width,M.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Tt(M),et,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,et,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function he(R,M,G){let J=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=i.get(M.depthTexture);$.__renderTarget=M;let rt=J?M.depthTexture.image[0]:M.depthTexture.image;(!$.__webglTexture||rt.width!==M.width||rt.height!==M.height)&&(rt.width=M.width,rt.height=M.height,M.depthTexture.needsUpdate=!0),J?z(M.depthTexture,0):ht(M.depthTexture,0);let it=$.__webglTexture,Q=Tt(M),et=J?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,mt=M.depthTexture.format===Ci?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===wi)ot(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,mt,et,it,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,mt,et,it,0);else if(M.depthTexture.format===Ci)ot(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,mt,et,it,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,mt,et,it,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ee(R){let M=i.get(R),G=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let J=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),J){let $=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,J.removeEventListener("dispose",$)};J.addEventListener("dispose",$),M.__depthDisposeCallback=$}M.__boundDepthTexture=J}if(R.depthTexture&&!M.__autoAllocateDepthBuffer)if(G)for(let J=0;J<6;J++)he(M.__webglFramebuffer[J],R,J);else R.texture.mipmaps.length>0?he(M.__webglFramebuffer[0],R,0):he(M.__webglFramebuffer,R,0);else if(G){M.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[J]),M.__webglDepthbuffer[J]===void 0)M.__webglDepthbuffer[J]=n.createRenderbuffer(),ve(M.__webglDepthbuffer[J],R,!1);else{let $=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=M.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,rt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),ve(M.__webglDepthbuffer,R,!1);else{let $=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,rt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function He(R,M,G){let J=i.get(R);M!==void 0&&ne(J.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Ee(R)}function wt(R){let M=R.texture,G=i.get(R),J=i.get(M);R.addEventListener("dispose",U),C(R);let $=R.textures,rt=R.isWebGLCubeRenderTarget===!0,it=$.length>1;if(it||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=M.version,a.memory.textures++),rt){G.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(M.mipmaps.length>0){G.__webglFramebuffer[Q]=[];for(let et=0;et<M.mipmaps.length;et++)G.__webglFramebuffer[Q][et]=n.createFramebuffer()}else G.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(M.mipmaps.length>0){G.__webglFramebuffer=[];for(let Q=0;Q<M.mipmaps.length;Q++)G.__webglFramebuffer[Q]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(it)for(let Q=0,et=$.length;Q<et;Q++){let mt=i.get($[Q]);mt.__webglTexture===void 0&&(mt.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&ot(R)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Q=0;Q<$.length;Q++){let et=$[Q];G.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[Q]);let mt=r.convert(et.format,et.colorSpace),Lt=r.convert(et.type),P=w(et.internalFormat,mt,Lt,et.normalized,et.colorSpace,R.isXRRenderTarget===!0),tt=Tt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,tt,P,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,G.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),ve(G.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(rt){e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),It(n.TEXTURE_CUBE_MAP,M);for(let Q=0;Q<6;Q++)if(M.mipmaps.length>0)for(let et=0;et<M.mipmaps.length;et++)ne(G.__webglFramebuffer[Q][et],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,et);else ne(G.__webglFramebuffer[Q],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);T(M)?y(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(it){for(let Q=0,et=$.length;Q<et;Q++){let mt=$[Q],Lt=i.get(mt),P=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(P=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(P,Lt.__webglTexture),It(P,mt),ne(G.__webglFramebuffer,R,mt,n.COLOR_ATTACHMENT0+Q,P,0),T(mt)&&y(P)}e.unbindTexture()}else{let Q=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Q=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Q,J.__webglTexture),It(Q,M),M.mipmaps.length>0)for(let et=0;et<M.mipmaps.length;et++)ne(G.__webglFramebuffer[et],R,M,n.COLOR_ATTACHMENT0,Q,et);else ne(G.__webglFramebuffer,R,M,n.COLOR_ATTACHMENT0,Q,0);T(M)?y(Q):M.mipmaps.length>0&&n.texParameteri(Q,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&Ee(R)}function L(R){let M=R.textures;for(let G=0,J=M.length;G<J;G++){let $=M[G];if(T($)&&$.mipmapsAutoUpdate===!0){let rt=b(R),it=i.get($).__webglTexture;e.bindTexture(rt,it),y(rt),e.unbindTexture()}}}let Xt=[];function Vt(R){if(R.samples>0){if(ot(R)===!1){let M=R.textures,G=R.width,J=R.height,$=n.COLOR_BUFFER_BIT,rt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,it=i.get(R),Q=M.length>1;if(Q)for(let mt=0;mt<M.length;mt++)e.bindFramebuffer(n.FRAMEBUFFER,it.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,it.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,it.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,it.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,it.__webglFramebuffer);for(let mt=0;mt<M.length;mt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&($|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&($|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,it.__webglColorRenderbuffer[mt]);let Lt=i.get(M[mt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Lt,0)}n.blitFramebuffer(0,0,G,J,0,0,G,J,$,n.NEAREST),l===!0&&(Xt.length=0,Xt.push(n.COLOR_ATTACHMENT0+mt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Xt.push(rt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Xt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let mt=0;mt<M.length;mt++){e.bindFramebuffer(n.FRAMEBUFFER,it.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,it.__webglColorRenderbuffer[mt]);let Lt=i.get(M[mt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,it.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,Lt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,it.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let M=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Tt(R){return Math.min(s.maxSamples,R.samples)}function ot(R){let M=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Jt(R){let M=a.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function Et(R,M){let G=R.colorSpace,J=R.format,$=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==hs&&G!==Xi&&(ee.getTransfer(G)===oe?(J!==ze||$!==Ye)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",G)),M}function Ft(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=ft,this.resetTextureUnits=K,this.getTextureUnits=st,this.setTextureUnits=at,this.setTexture2D=ht,this.setTexture2DArray=nt,this.setTexture3D=ut,this.setTextureCube=z,this.rebindTextures=He,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=Vt,this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=ot,this.dispose=O}function C0(n,t){function e(i,s=Xi){let r,a=ee.getTransfer(s);if(i===Ye)return n.UNSIGNED_BYTE;if(i===ta)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ea)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Jo)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Qo)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===$o)return n.BYTE;if(i===jo)return n.SHORT;if(i===Jn)return n.UNSIGNED_SHORT;if(i===Qr)return n.INT;if(i===mi)return n.UNSIGNED_INT;if(i===Oe)return n.FLOAT;if(i===ei)return n.HALF_FLOAT;if(i===tl)return n.ALPHA;if(i===el)return n.RGB;if(i===ze)return n.RGBA;if(i===wi)return n.DEPTH_COMPONENT;if(i===Ci)return n.DEPTH_STENCIL;if(i===Cs)return n.RED;if(i===ia)return n.RED_INTEGER;if(i===Pi)return n.RG;if(i===na)return n.RG_INTEGER;if(i===sa)return n.RGBA_INTEGER;if(i===Ps||i===Is||i===Ls||i===Ds)if(a===oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ps)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Is)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ls)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ds)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ps)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Is)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ls)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ds)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ra||i===aa||i===oa||i===la)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ra)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===aa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===oa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===la)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ca||i===ha||i===ua||i===da||i===fa||i===zs||i===pa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ca||i===ha)return a===oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ua)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===da)return r.COMPRESSED_R11_EAC;if(i===fa)return r.COMPRESSED_SIGNED_R11_EAC;if(i===zs)return r.COMPRESSED_RG11_EAC;if(i===pa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ma||i===ga||i===xa||i===_a||i===ya||i===va||i===Ma||i===Sa||i===ba||i===wa||i===Aa||i===Ta||i===Ea||i===Ra)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ma)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ga)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===xa)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===_a)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ya)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===va)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ma)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Sa)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ba)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===wa)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Aa)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ta)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ea)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ra)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ca||i===Pa||i===Ia)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ca)return a===oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Pa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ia)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===La||i===Da||i===Ns||i===za)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===La)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Da)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ns)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===za)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===yn?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var P0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,I0=`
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

}`,Tl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ms(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ai({vertexShader:P0,fragmentShader:I0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new gn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},El=class extends Ai{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,p=null,u=null,_=typeof XRWebGLBinding<"u",m=new Tl,g={},S=e.getContextAttributes(),T=null,y=null,b=[],w=[],x=new Yt,v=null,C=null,E=new Xe;E.viewport=new ce;let I=new Xe;I.viewport=new ce;let U=[E,I],D=new Zr,F=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let ht=b[V];return ht===void 0&&(ht=new Wn,b[V]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(V){let ht=b[V];return ht===void 0&&(ht=new Wn,b[V]=ht),ht.getGripSpace()},this.getHand=function(V){let ht=b[V];return ht===void 0&&(ht=new Wn,b[V]=ht),ht.getHandSpace()};function Y(V){let ht=w.indexOf(V.inputSource);if(ht===-1)return;let nt=b[ht];nt!==void 0&&(nt.update(V.inputSource,V.frame,c||a),nt.dispatchEvent({type:V.type,data:V.inputSource}))}function k(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",X);for(let V=0;V<b.length;V++){let ht=w[V];ht!==null&&(w[V]=null,b[V].disconnect(ht))}F=null,O=null,m.reset();for(let V in g)delete g[V];if(t.setRenderTarget(T),p=null,d=null,f=null,s=null,y=null,ft.stop(),i.isPresenting=!1,t.setPixelRatio(v),t.setSize(x.width,x.height,!1),C!==null){let V=C.camera;V.fov=C.fov,V.zoom=C.zoom,V.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,i.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,i.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return u},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",k),s.addEventListener("inputsourceschange",X),S.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let nt=null,ut=null,z=null;S.depth&&(z=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=S.stencil?Ci:wi,ut=S.stencil?yn:mi);let j={colorFormat:e.RGBA8,depthFormat:z,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(j),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Pe(d.textureWidth,d.textureHeight,{format:ze,type:Ye,depthTexture:new Gi(d.textureWidth,d.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let nt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Pe(p.framebufferWidth,p.framebufferHeight,{format:ze,type:Ye,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ft.setContext(s),ft.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(V){for(let ht=0;ht<V.removed.length;ht++){let nt=V.removed[ht],ut=w.indexOf(nt);ut>=0&&(w[ut]=null,b[ut].disconnect(nt))}for(let ht=0;ht<V.added.length;ht++){let nt=V.added[ht],ut=w.indexOf(nt);if(ut===-1){for(let j=0;j<b.length;j++)if(j>=w.length){w.push(nt),ut=j;break}else if(w[j]===null){w[j]=nt,ut=j;break}if(ut===-1)break}let z=b[ut];z&&z.connect(nt)}}function B(V,ht){ht===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(ht.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let ht=V.near,nt=V.far;m.texture!==null&&(m.depthNear>0&&(ht=m.depthNear),m.depthFar>0&&(nt=m.depthFar)),D.near=I.near=E.near=ht,D.far=I.far=E.far=nt,(F!==D.near||O!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),F=D.near,O=D.far),D.layers.mask=V.layers.mask|6,E.layers.mask=D.layers.mask&-5,I.layers.mask=D.layers.mask&-3;let ut=V.parent,z=D.cameras;B(D,ut);for(let j=0;j<z.length;j++)B(z[j],ut);D.projectionMatrix.copy(E.projectionMatrix),D.projectionMatrixInverse.copy(E.projectionMatrixInverse),C===null&&V.isPerspectiveCamera&&(C={camera:V,fov:V.fov,zoom:V.zoom}),K(V,D,ut)};function K(V,ht,nt){nt===null?V.matrix.copy(ht.matrixWorld):(V.matrix.copy(nt.matrixWorld),V.matrix.invert(),V.matrix.multiply(ht.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(ht.projectionMatrix),V.projectionMatrixInverse.copy(ht.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Cr*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(V){l=V,d!==null&&(d.fixedFoveation=V),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=V)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(V){return g[V]};let st=null;function at(V,ht){if(h=ht.getViewerPose(c||a),u=ht,h!==null){let nt=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let ut=!1;nt.length!==D.cameras.length&&(D.cameras.length=0,ut=!0);for(let gt=0;gt<nt.length;gt++){let It=nt[gt],Rt=null;if(p!==null)Rt=p.getViewport(It);else{let Ot=f.getViewSubImage(d,It);Rt=Ot.viewport,gt===0&&(t.setRenderTargetTextures(y,Ot.colorTexture,Ot.depthStencilTexture),t.setRenderTarget(y))}let Ct=U[gt];Ct===void 0&&(Ct=new Xe,Ct.layers.enable(gt),Ct.viewport=new ce,U[gt]=Ct),Ct.matrix.fromArray(It.transform.matrix),Ct.matrix.decompose(Ct.position,Ct.quaternion,Ct.scale),Ct.projectionMatrix.fromArray(It.projectionMatrix),Ct.projectionMatrixInverse.copy(Ct.projectionMatrix).invert(),Ct.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),gt===0&&(D.matrix.copy(Ct.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ut===!0&&D.cameras.push(Ct)}let z=s.enabledFeatures;if(z&&z.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=i.getBinding();let gt=f.getDepthInformation(nt[0]);gt&&gt.isValid&&gt.texture&&m.init(gt,s.renderState)}if(z&&z.includes("camera-access")&&_){t.state.unbindTexture(),f=i.getBinding();for(let gt=0;gt<nt.length;gt++){let It=nt[gt].camera;if(It){let Rt=g[It];Rt||(Rt=new Ms,g[It]=Rt);let Ct=f.getCameraImage(It);Rt.sourceTexture=Ct}}}}for(let nt=0;nt<b.length;nt++){let ut=w[nt],z=b[nt];ut!==null&&z!==void 0&&z.update(ut,ht,c||a)}st&&st(V,ht),ht.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ht}),u=null}let ft=new Sh;ft.setAnimationLoop(at),this.setAnimationLoop=function(V){st=V},this.dispose=function(){}}},L0=new ge,Lh=new qt;Lh.set(-1,0,0,0,1,0,0,0,1);function D0(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,ll(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,S,T,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&p(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),u(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,S,T):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===qe&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===qe&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let S=t.get(g),T=S.envMap,y=S.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(L0.makeRotationFromEuler(y)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Lh),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,S,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*S,m.scale.value=T*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,S){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===qe&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function u(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let S=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function z0(n,t,e,i){let s={},r={};function a(S,T){let y=T.program;i.uniformBlockBinding(S,y,s[S.id])}function o(S,T){let y=s[S.id];y===void 0&&(u(S),y=l(S),s[S.id]=y,S.addEventListener("dispose",m));let b=T.program;i.updateUBOMapping(S,b);let w=t.render.frame;r[S.id]!==w&&(c(S),r[S.id]=w)}function l(S){let T=n.createBuffer(),y=S.__size,b=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,y,b),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function c(S){let T=s[S.id],y=S.uniforms,b=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let w=0,x=y.length;w<x;w++){let v=y[w];if(Array.isArray(v))for(let C=0,E=v.length;C<E;C++)h(v[C],w,C,b);else h(v,w,0,b)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(S,T,y,b){if(d(S,T,y,b)===!0){let w=S.__offset,x=S.value;if(Array.isArray(x)){let v=0;for(let C=0;C<x.length;C++){let E=x[C],I=_(E,!0);f(E,S.__data,v),v+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,S.__data)}}function f(S,T,y){typeof S=="number"||typeof S=="boolean"?T[y]=S:S.isMatrix3?(T[y]=S.elements[0],T[y+1]=S.elements[1],T[y+2]=S.elements[2],T[y+3]=0,T[y+4]=S.elements[3],T[y+5]=S.elements[4],T[y+6]=S.elements[5],T[y+7]=0,T[y+8]=S.elements[6],T[y+9]=S.elements[7],T[y+10]=S.elements[8],T[y+11]=0):ArrayBuffer.isView(S)?T.set(S.subarray(0,T.length-y),y):S.toArray(T,y)}function d(S,T,y,b){let w=S.value,x=T+"_"+y;if(Array.isArray(w)){b[x]===void 0&&(b[x]=[]);let v=b[x],C=!1;for(let E=0;E<w.length;E++)p(w[E],v,E)===!0&&(C=!0);return C}return p(w,b,x)}function p(S,T,y){if(T[y]===void 0)return typeof S=="number"||typeof S=="boolean"?T[y]=S:ArrayBuffer.isView(S)?T[y]=S.slice():T[y]=S.clone(),!0;{let b=T[y];if(typeof S=="number"||typeof S=="boolean"){if(b!==S)return T[y]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(b.equals(S)===!1)return b.copy(S),!0}}return!1}function u(S){let T=S.uniforms,y=0,b=16;for(let x=0,v=T.length;x<v;x++){let C=Array.isArray(T[x])?T[x]:[T[x]];for(let E=0,I=C.length;E<I;E++){let U=C[E],D=Array.isArray(U.value)?U.value:[U.value],F=Array.isArray(T[x])||Array.isArray(U.value),O=y;for(let k=0,X=D.length;k<X;k++){let B=D[k],K=_(B,F),st=y%b,at=st%K.boundary,ft=st+at;y+=at,ft!==0&&b-ft<K.storage&&(y+=b-ft),k===0&&(O=y),y+=K.storage}let Y=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new Y((y-O)/Float32Array.BYTES_PER_ELEMENT),U.__offset=O}}let w=y%b;return w>0&&(y+=b-w),S.__size=y,S.__cache={},this}function _(S,T){let y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=16,y.storage=48):S.isMatrix4?(y.boundary=16,y.storage=64):S.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(y.boundary=16,y.storage=S.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",S),T===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(S){let T=S.target;T.removeEventListener("dispose",m),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let S in s)n.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:g}}var N0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ii=null;function U0(){return Ii===null&&(Ii=new ri(N0,16,16,Pi,ei),Ii.name="DFG_LUT",Ii.minFilter=be,Ii.magFilter=be,Ii.wrapS=Si,Ii.wrapT=Si,Ii.generateMipmaps=!1,Ii.needsUpdate=!0),Ii}var Va=class{constructor(t={}){let{canvas:e=Yc(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Ye}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=a;let _=p,m=new Set([sa,na,ia]),g=new Set([Ye,mi,Jn,yn,ta,ea]),S=new Uint32Array(4),T=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,w=null,x=[],v=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,I=!1,U=null,D=null,F=null,O=null;this._outputColorSpace=Je;let Y=0,k=0,X=null,B=-1,K=null,st=new ce,at=new ce,ft=null,V=new Qt(0),ht=0,nt=e.width,ut=e.height,z=1,j=null,pt=null,gt=new ce(0,0,nt,ut),It=new ce(0,0,nt,ut),Rt=!1,Ct=new Bi,Ot=new zr,Pt=!1,xe=!1,ne=new ge,ve=new H,he=new ce,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},He=!1;function wt(){return X===null?z:1}let L=i;function Xt(A,N){return e.getContext(A,N)}let Vt,Tt,ot,Jt,Et,Ft,R,M,G,J,$,rt,it,Q,et,mt,Lt,P,tt,lt,dt,yt,Mt;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Zt,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",St,!1),L===null){let N="webgl2";if(L=Xt(N,A),L===null)throw Xt(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Bt()}catch(A){throw e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Gt("WebGLRenderer: "+A.message),A}function Bt(){Vt=new Yp(L),Vt.init(),dt=new C0(L,Vt),Tt=new Up(L,Vt,t,dt),ot=new E0(L,Vt),Tt.reversedDepthBuffer&&d&&ot.buffers.depth.setReversed(!0),D=L.createFramebuffer(),F=L.createFramebuffer(),O=L.createFramebuffer(),Jt=new $p(L),Et=new f0,Ft=new R0(L,Vt,ot,Et,Tt,dt,Jt),R=new qp(E),M=new Zu(L),yt=new zp(L,M),G=new Zp(L,M,Jt,yt),J=new Jp(L,G,M,yt,Jt),P=new jp(L,Tt,Ft),et=new Fp(Et),$=new d0(E,R,Vt,Tt,yt,et),rt=new D0(E,Et),it=new m0,Q=new M0(Vt),Lt=new Dp(E,R,ot,J,u,l),mt=new T0(E,J,Tt),Mt=new z0(L,Jt,Tt,ot),tt=new Np(L,Vt,Jt),lt=new Kp(L,Vt,Jt),Jt.programs=$.programs,E.capabilities=Tt,E.extensions=Vt,E.properties=Et,E.renderLists=it,E.shadowMap=mt,E.state=ot,E.info=Jt}_!==Ye&&(C=new tm(_,e.width,e.height,o,s,r));let ct=new El(E,L);this.xr=ct,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let A=Vt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Vt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(A){A===void 0||A===z||(z=A,this.setSize(nt,ut,!1))},this.getSize=function(A){return A.set(nt,ut)},this.setSize=function(A,N,Z=!0){if(ct.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}nt=A,ut=N,e.width=Math.floor(A*z),e.height=Math.floor(N*z),Z===!0&&(e.style.width=A+"px",e.style.height=N+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,A,N)},this.getDrawingBufferSize=function(A){return A.set(nt*z,ut*z).floor()},this.setDrawingBufferSize=function(A,N,Z){nt=A,ut=N,z=Z,e.width=Math.floor(A*Z),e.height=Math.floor(N*Z),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,A,N)},this.setEffects=function(A){if(_===Ye){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let N=0;N<A.length;N++)if(A[N].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(st)},this.getViewport=function(A){return A.copy(gt)},this.setViewport=function(A,N,Z,W){A.isVector4?gt.set(A.x,A.y,A.z,A.w):gt.set(A,N,Z,W),ot.viewport(st.copy(gt).multiplyScalar(wt()).round())},this.getScissor=function(A){return A.copy(It)},this.setScissor=function(A,N,Z,W){A.isVector4?It.set(A.x,A.y,A.z,A.w):It.set(A,N,Z,W),ot.scissor(at.copy(It).multiplyScalar(wt()).round())},this.getScissorTest=function(){return Rt},this.setScissorTest=function(A){ot.setScissorTest(Rt=A)},this.setOpaqueSort=function(A){j=A},this.setTransparentSort=function(A){pt=A},this.getClearColor=function(A){return A.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(A=!0,N=!0,Z=!0){let W=0;if(A){let q=!1;if(X!==null){let xt=X.texture.format;q=m.has(xt)}if(q){let xt=X.texture.type,Dt=g.has(xt),_t=Lt.getClearColor(),At=Lt.getClearAlpha(),kt=_t.r,Ht=_t.g,te=_t.b;Dt?(S[0]=kt,S[1]=Ht,S[2]=te,S[3]=At,L.clearBufferuiv(L.COLOR,0,S)):(T[0]=kt,T[1]=Ht,T[2]=te,T[3]=At,L.clearBufferiv(L.COLOR,0,T))}else W|=L.COLOR_BUFFER_BIT}N&&(W|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(W|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&L.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),U=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",St,!1),C!==null&&C.dispose(),Lt.dispose(),it.dispose(),Q.dispose(),Ft.dispose(),Et.dispose(),R.dispose(),J.dispose(),G.dispose(),yt.dispose(),Mt.dispose(),$.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",kl),ct.removeEventListener("sessionend",Ol),an.stop()};function Zt(A){A.preventDefault(),al("WebGLRenderer: Context Lost."),I=!0}function Ut(){al("WebGLRenderer: Context Restored."),I=!1;let A=Jt.autoReset,N=mt.enabled,Z=mt.autoUpdate,W=mt.needsUpdate,q=mt.type;Bt(),Jt.autoReset=A,mt.enabled=N,mt.autoUpdate=Z,mt.needsUpdate=W,mt.type=q}function St(A){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Kt(A){let N=A.target;N.removeEventListener("dispose",Kt),Me(N)}function Me(A){li(A),Et.remove(A)}function li(A){let N=Et.get(A).programs;N!==void 0&&(N.forEach(function(Z){$.releaseProgram(Z)}),(A.isShaderMaterial||A.isNodeMaterial)&&$.releaseShaderCache(A))}this.renderBufferDirect=function(A,N,Z,W,q,xt){N===null&&(N=Ee);let Dt=q.isMesh&&q.matrixWorld.determinantAffine()<0,_t=Qh(A,N,Z,W,q);ot.setMaterial(W,Dt);let At=Z.index,kt=1;if(W.wireframe===!0){if(At=G.getWireframeAttribute(Z),At===void 0)return;kt=2}let Ht=Z.drawRange,te=Z.attributes.position,Nt=Ht.start*kt,jt=(Ht.start+Ht.count)*kt;xt!==null&&(Nt=Math.max(Nt,xt.start*kt),jt=Math.min(jt,(xt.start+xt.count)*kt)),At!==null?(Nt=Math.max(Nt,0),jt=Math.min(jt,At.count)):te!=null&&(Nt=Math.max(Nt,0),jt=Math.min(jt,te.count));let _e=jt-Nt;if(_e<0||_e===1/0)return;yt.setup(q,W,_t,Z,At);let de,ue=tt;if(At!==null&&(de=M.get(At),ue=lt,ue.setIndex(de)),q.isMesh)W.wireframe===!0?(ot.setLineWidth(W.wireframeLinewidth*wt()),ue.setMode(L.LINES)):ue.setMode(L.TRIANGLES);else if(q.isLine){let Ne=W.linewidth;Ne===void 0&&(Ne=1),ot.setLineWidth(Ne*wt()),q.isLineSegments?ue.setMode(L.LINES):q.isLineLoop?ue.setMode(L.LINE_LOOP):ue.setMode(L.LINE_STRIP)}else q.isPoints?ue.setMode(L.POINTS):q.isSprite&&ue.setMode(L.TRIANGLES);if(q.isBatchedMesh)if(Vt.get("WEBGL_multi_draw"))ue.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Ne=q._multiDrawStarts,zt=q._multiDrawCounts,We=q._multiDrawCount,ae=At?M.get(At).bytesPerElement:1,on=Et.get(W).currentProgram.getUniforms();for(let Ue=0;Ue<We;Ue++)on.setValue(L,"_gl_DrawID",Ue),ue.render(Ne[Ue]/ae,zt[Ue])}else if(q.isInstancedMesh)ue.renderInstances(Nt,_e,q.count);else if(Z.isInstancedBufferGeometry){let Ne=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,zt=Math.min(Z.instanceCount,Ne);ue.renderInstances(Nt,_e,zt)}else ue.render(Nt,_e)};function Fl(A,N,Z,W){U!==null&&A.isNodeMaterial&&U.setObject(W,A),Pt===!0&&et.setState(A,Z,!1),A.transparent===!0&&A.side===De&&A.forceSinglePass===!1?(A.side=qe,A.needsUpdate=!0,ss(A,N,W),A.side=Le,A.needsUpdate=!0,ss(A,N,W),A.side=De):ss(A,N,W)}this.compile=function(A,N,Z=null){Z===null&&(Z=A),U!==null&&U.renderStart(A,N,Z),w=Q.get(Z),w.init(N),v.push(w),Z.traverseVisible(function(q){q.isLight&&q.layers.test(N.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),A!==Z&&A.traverseVisible(function(q){q.isLight&&q.layers.test(N.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),w.setupLights(),U!==null&&U.updateLights(w.state.lightsArray),xe=this.localClippingEnabled,Pt=et.init(this.clippingPlanes,xe),Pt===!0&&et.setGlobalState(this.clippingPlanes,N),U!==null&&mt.render(w.state.shadowsArray,Z,N);let W=new Set;return A.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let xt=q.material;if(xt)if(Array.isArray(xt))for(let Dt=0;Dt<xt.length;Dt++){let _t=xt[Dt];Fl(_t,Z,N,q),W.add(_t)}else Fl(xt,Z,N,q),W.add(xt)}),w=v.pop(),U!==null&&U.renderEnd(),W},this.compileAsync=function(A,N,Z=null){let W=this.compile(A,N,Z);return new Promise(q=>{function xt(){if(W.forEach(function(Dt){let At=Et.get(Dt).currentProgram;(At===void 0||At.isReady())&&W.delete(Dt)}),W.size===0){q(A);return}setTimeout(xt,10)}Vt.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let so=null;function jh(A){so&&so(A)}function kl(){an.stop()}function Ol(){an.start()}let an=new Sh;an.setAnimationLoop(jh),typeof self<"u"&&an.setContext(self),this.setAnimationLoop=function(A){so=A,ct.setAnimationLoop(A),A===null?an.stop():an.start()},ct.addEventListener("sessionstart",kl),ct.addEventListener("sessionend",Ol),this.render=function(A,N){if(N!==void 0&&N.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;U!==null&&U.renderStart(A,N);let Z=ct.enabled===!0&&ct.isPresenting===!0,W=C!==null&&(X===null||Z)&&C.begin(E,X);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(N),N=ct.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,N,X),w=Q.get(A,v.length),w.init(N),w.state.textureUnits=Ft.getTextureUnits(),v.push(w),ne.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Ot.setFromArrayCamera(N):Ct.setFromProjectionMatrix(ne,ni,N.reversedDepth),xe=this.localClippingEnabled,Pt=et.init(this.clippingPlanes,xe),b=it.get(A,x.length),b.init(),x.push(b),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let Dt=E.xr.getDepthSensingMesh();Dt!==null&&ro(Dt,N,-1/0,E.sortObjects)}ro(A,N,0,E.sortObjects),b.finish(),U!==null&&U.updateLights(w.state.lightsArray),E.sortObjects===!0&&b.sort(j,pt),He=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,He&&Lt.addToRenderList(b,A),this.info.autoReset===!0&&this.info.reset(),Pt===!0&&et.beginShadows();let q=w.state.shadowsArray;if(mt.render(q,A,N),Pt===!0&&et.endShadows(),(W&&C.hasRenderPass())===!1){let Dt=b.opaque,_t=b.transmissive;if(w.setupLights(),N.isArrayCamera){let At=N.cameras;if(_t.length>0)for(let kt=0,Ht=At.length;kt<Ht;kt++){let te=At[kt];Gl(Dt,_t,A,te)}He&&Lt.render(A);for(let kt=0,Ht=At.length;kt<Ht;kt++){let te=At[kt];Bl(b,A,te,te.viewport)}}else _t.length>0&&Gl(Dt,_t,A,N),He&&Lt.render(A),Bl(b,A,N)}X!==null&&k===0&&(Ft.updateMultisampleRenderTarget(X),Ft.updateRenderTargetMipmap(X)),W&&C.end(E),A.isScene===!0&&A.onAfterRender(E,A,N),yt.resetDefaultState(),B=-1,K=null,v.pop(),v.length>0?(w=v[v.length-1],Ft.setTextureUnits(w.state.textureUnits),Pt===!0&&et.setGlobalState(E.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,U!==null&&U.renderEnd()};function ro(A,N,Z,W){if(A.visible===!1)return;if(A.layers.test(N.layers)){if(A.isGroup)Z=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(N);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){let Dt=N.isArrayCamera?Ot:Ct;if(!A.frustumCulled||A.intersectsFrustum(Dt)){W&&he.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ne);let _t=J.update(A),At=A.material;At.visible&&b.push(A,_t,At,Z,he.z,null,N)}}else if(A.isMesh||A.isLine||A.isPoints){let Dt=N.isArrayCamera?Ot:Ct;if(!A.frustumCulled||A.intersectsFrustum(Dt)){let _t=J.update(A),At=A.material;if(W&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),he.copy(A.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),he.copy(_t.boundingSphere.center)),he.applyMatrix4(A.matrixWorld).applyMatrix4(ne)),Array.isArray(At)){let kt=_t.groups;for(let Ht=0,te=kt.length;Ht<te;Ht++){let Nt=kt[Ht],jt=At[Nt.materialIndex];jt&&jt.visible&&b.push(A,_t,jt,Z,he.z,Nt,N)}}else At.visible&&b.push(A,_t,At,Z,he.z,null,N)}}}let xt=A.children;for(let Dt=0,_t=xt.length;Dt<_t;Dt++)ro(xt[Dt],N,Z,W)}function Bl(A,N,Z,W){let{opaque:q,transmissive:xt,transparent:Dt}=A;w.setupLightsView(Z),Pt===!0&&et.setGlobalState(E.clippingPlanes,Z),W&&ot.viewport(st.copy(W)),q.length>0&&qs(q,N,Z),xt.length>0&&qs(xt,N,Z),Dt.length>0&&qs(Dt,N,Z),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function Gl(A,N,Z,W){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[W.id]===void 0){let Nt=Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[W.id]=new Pe(1,1,{generateMipmaps:!0,type:Nt?ei:Ye,minFilter:Wi,samples:Math.max(4,Tt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ee.workingColorSpace})}let xt=w.state.transmissionRenderTarget[W.id],Dt=W.viewport||st;xt.setSize(Dt.z*E.transmissionResolutionScale,Dt.w*E.transmissionResolutionScale);let _t=E.getRenderTarget(),At=E.getActiveCubeFace(),kt=E.getActiveMipmapLevel();E.setRenderTarget(xt),E.getClearColor(V),ht=E.getClearAlpha(),ht<1&&E.setClearColor(16777215,.5),E.clear(),He&&Lt.render(Z);let Ht=E.toneMapping;E.toneMapping=Ri;let te=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),w.setupLightsView(W),Pt===!0&&et.setGlobalState(E.clippingPlanes,W),qs(A,Z,W),Ft.updateMultisampleRenderTarget(xt),Ft.updateRenderTargetMipmap(xt),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let jt=0,_e=N.length;jt<_e;jt++){let de=N[jt],{object:ue,geometry:Ne,material:zt,group:We}=de;if(zt.side===De&&ue.layers.test(W.layers)){let ae=zt.side;zt.side=qe,zt.needsUpdate=!0,Vl(ue,Z,W,Ne,zt,We),zt.side=ae,zt.needsUpdate=!0,Nt=!0}}Nt===!0&&(Ft.updateMultisampleRenderTarget(xt),Ft.updateRenderTargetMipmap(xt))}E.setRenderTarget(_t,At,kt),E.setClearColor(V,ht),te!==void 0&&(W.viewport=te),E.toneMapping=Ht}function qs(A,N,Z){let W=N.isScene===!0?N.overrideMaterial:null;for(let q=0,xt=A.length;q<xt;q++){let Dt=A[q],{object:_t,geometry:At,group:kt}=Dt,Ht=Dt.material;Ht.allowOverride===!0&&W!==null&&(Ht=W),_t.layers.test(Z.layers)&&Vl(_t,N,Z,At,Ht,kt)}}function Vl(A,N,Z,W,q,xt){U!==null&&q.isNodeMaterial&&U.setObject(A,q),A.onBeforeRender(E,N,Z,W,q,xt),A.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),q.onBeforeRender(E,N,Z,W,A,xt),q.transparent===!0&&q.side===De&&q.forceSinglePass===!1?(q.side=qe,q.needsUpdate=!0,E.renderBufferDirect(Z,N,W,q,A,xt),q.side=Le,q.needsUpdate=!0,E.renderBufferDirect(Z,N,W,q,A,xt),q.side=De):E.renderBufferDirect(Z,N,W,q,A,xt),A.onAfterRender(E,N,Z,W,q,xt)}function Hl(A){let N=0;for(let Z of A)Z.texture!==null&&N++;return N}function ss(A,N,Z){N.isScene!==!0&&(N=Ee);let W=Et.get(A),q=w.state.lights,xt=w.state.shadowsArray,Dt=q.state.version,_t=$.getParameters(A,q.state,xt,N,Z,w.state.lightProbeGridArray),At=$.getProgramCacheKey(_t),kt=W.programs;W.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?N.environment:null,W.fog=N.fog;let Ht=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;W.envMap=R.get(A.envMap||W.environment,Ht),W.envMapRotation=W.environment!==null&&A.envMap===null?N.environmentRotation:A.envMapRotation,kt===void 0&&(A.addEventListener("dispose",Kt),kt=new Map,W.programs=kt,W.programVariants=new Map);let te=kt.get(At);if(te!==void 0){if(W.currentProgram===te&&W.lightsStateVersion===Dt)return Xl(A,_t),te}else _t.uniforms=$.getUniforms(A),U!==null&&A.isNodeMaterial&&U.build(A,Z,_t),A.onBeforeCompile(_t,E),te=$.acquireProgram(_t,At),kt.set(At,te),W.uniforms=_t.uniforms;let Nt=W.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Nt.clippingPlanes=et.uniform),Xl(A,_t),W.needsLights=eu(A),W.lightsStateVersion=Dt,W.needsLights&&(Nt.ambientLightColor.value=q.state.ambient,Nt.sunLights.value=q.state.sun,Nt.sunLightShadows.value=q.state.sunShadow,Nt.directionalLights.value=q.state.directional,Nt.directionalLightShadows.value=q.state.directionalShadow,Nt.spotLights.value=q.state.spot,Nt.spotLightShadows.value=q.state.spotShadow,Nt.rectAreaLights.value=q.state.rectArea,Nt.ltc_1.value=q.state.rectAreaLTC1,Nt.ltc_2.value=q.state.rectAreaLTC2,Nt.pointLights.value=q.state.point,Nt.pointLightShadows.value=q.state.pointShadow,Nt.hemisphereLights.value=q.state.hemi,Nt.sunShadowMatrix.value=q.state.sunShadowMatrix,Nt.sunShadowCascade.value=q.state.sunShadowCascade,Nt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Nt.spotLightMatrix.value=q.state.spotLightMatrix,Nt.spotLightMap.value=q.state.spotLightMap,Nt.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=Hl(w.state.lightProbeGridArray),W.currentProgram=te,W.uniformsList=null,te}function Jh(A,N,Z,W,q){let xt=Et.get(A),Dt=xt.currentProgram.id+","+W+","+q,_t=xt.programVariants.get(Dt);return _t===void 0?(_t=ss(A,N,Z),xt.programVariants.set(Dt,_t)):(xt.currentProgram=_t,xt.uniformsList=null,xt.outputColorSpace=W,xt.toneMapping=q),_t}function Wl(A){if(A.uniformsList===null){let N=A.currentProgram.getUniforms();A.uniformsList=Qn.seqWithValue(N.seq,A.uniforms)}return A.uniformsList}function Xl(A,N){let Z=Et.get(A);Z.outputColorSpace=N.outputColorSpace,Z.batching=N.batching,Z.batchingColor=N.batchingColor,Z.instancing=N.instancing,Z.instancingColor=N.instancingColor,Z.instancingMorph=N.instancingMorph,Z.skinning=N.skinning,Z.morphTargets=N.morphTargets,Z.morphNormals=N.morphNormals,Z.morphColors=N.morphColors,Z.morphTargetsCount=N.morphTargetsCount,Z.numClippingPlanes=N.numClippingPlanes,Z.numIntersection=N.numClipIntersection,Z.vertexAlphas=N.vertexAlphas,Z.vertexTangents=N.vertexTangents,Z.toneMapping=N.toneMapping}function Qh(A,N,Z,W,q){N.isScene!==!0&&(N=Ee),Ft.resetTextureUnits();let xt=N.fog,Dt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?N.environment:null,_t=X===null?E.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:ee.workingColorSpace,At=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,kt=R.get(W.envMap||Dt,At),Ht=W.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,te=!!Z.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Nt=!!Z.morphAttributes.position,jt=!!Z.morphAttributes.normal,_e=!!Z.morphAttributes.color,de=Ri;W.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(de=E.toneMapping);let ue=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ne=ue!==void 0?ue.length:0,zt=Et.get(W),We=w.state.lights;if(Pt===!0&&(xe===!0||A!==K)){let fe=A===K&&W.id===B;et.setState(W,A,fe)}let ae=!1,on=!1;W.version===zt.__version?zt.needsLights&&zt.lightsStateVersion!==We.state.version||q.isBatchedMesh&&zt.batching===!1||!q.isBatchedMesh&&zt.batching===!0||q.isBatchedMesh&&zt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&zt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&zt.instancing===!1||!q.isInstancedMesh&&zt.instancing===!0||q.isSkinnedMesh&&zt.skinning===!1||!q.isSkinnedMesh&&zt.skinning===!0||q.isInstancedMesh&&zt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&zt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&zt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&zt.instancingMorph===!1&&q.morphTexture!==null||zt.envMap!==kt||W.fog===!0&&zt.fog!==xt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==et.numPlanes||zt.numIntersection!==et.numIntersection)||zt.vertexAlphas!==Ht||zt.vertexTangents!==te||zt.morphTargets!==Nt||zt.morphNormals!==jt||zt.morphColors!==_e||zt.morphTargetsCount!==Ne||zt.numLightProbeGrids!==Hl(w.state.lightProbeGridArray)?ae=!0:(zt.outputColorSpace!==_t||zt.toneMapping!==de)&&(on=!0):(ae=!0,zt.__version=W.version);let Ue=zt.currentProgram;(ae===!0||on===!0)&&(Ue=on===!0?Jh(W,N,q,_t,de):ss(W,N,q),U&&W.isNodeMaterial&&U.onUpdateProgram(W,Ue,zt));let Ys=!1,Yi=!1,ln=!1,se=Ue.getUniforms(),Re=zt.uniforms;if(ot.useProgram(Ue.program)&&(Ys=!0,Yi=!0,ln=!0),W.id!==B&&(B=W.id,Yi=!0),Ys||K!==A){ot.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),se.setValue(L,"projectionMatrix",A.projectionMatrix),se.setValue(L,"viewMatrix",A.matrixWorldInverse);let we=se.map.cameraPosition;we!==void 0&&we.setValue(L,ve.setFromMatrixPosition(A.matrixWorld)),Tt.logarithmicDepthBuffer&&se.setValue(L,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&se.setValue(L,"isOrthographic",A.isOrthographicCamera===!0),K!==A&&(K=A,Yi=!0,ln=!0)}if(zt.needsLights&&(We.state.sunShadowMap.length>0&&se.setValue(L,"sunShadowMap",We.state.sunShadowMap,Ft),We.state.directionalShadowMap.length>0&&se.setValue(L,"directionalShadowMap",We.state.directionalShadowMap,Ft),We.state.spotShadowMap.length>0&&se.setValue(L,"spotShadowMap",We.state.spotShadowMap,Ft),We.state.pointShadowMap.length>0&&se.setValue(L,"pointShadowMap",We.state.pointShadowMap,Ft)),q.isSkinnedMesh){se.setOptional(L,q,"bindMatrix"),se.setOptional(L,q,"bindMatrixInverse");let fe=q.skeleton;fe&&(fe.boneTexture===null&&fe.computeBoneTexture(),se.setValue(L,"boneTexture",fe.boneTexture,Ft))}q.isBatchedMesh&&(se.setOptional(L,q,"batchingTexture"),se.setValue(L,"batchingTexture",q._matricesTexture,Ft),se.setOptional(L,q,"batchingIdTexture"),se.setValue(L,"batchingIdTexture",q._indirectTexture,Ft),se.setOptional(L,q,"batchingColorTexture"),q._colorsTexture!==null&&se.setValue(L,"batchingColorTexture",q._colorsTexture,Ft));let ci=Z.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&P.update(q,Z,Ue),(Yi||zt.receiveShadow!==q.receiveShadow)&&(zt.receiveShadow=q.receiveShadow,se.setValue(L,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&N.environment!==null&&(Re.envMapIntensity.value=N.environmentIntensity),Re.dfgLUT!==void 0&&(Re.dfgLUT.value=U0()),Yi){if(se.setValue(L,"toneMappingExposure",E.toneMappingExposure),zt.needsLights&&tu(Re,ln),xt&&W.fog===!0&&rt.refreshFogUniforms(Re,xt),rt.refreshMaterialUniforms(Re,W,z,ut,w.state.transmissionRenderTarget[A.id]),zt.needsLights&&zt.numLightProbeGrids>0){let fe=y,we=0;for(let yi of w.state.lightProbeGridArray)yi.texture!==null&&(fe.textures[we]=yi.texture,fe.min[we]=yi.boundingBox.min,fe.max[we]=yi.boundingBox.max,fe.resolution[we]=yi.resolution,fe.intensity[we]=yi.intensity,we++);for(let yi in fe)fe[yi].length=we;Re.probesSH.value=fe.textures,Re.probesMin.value=fe.min,Re.probesMax.value=fe.max,Re.probesResolution.value=fe.resolution,Re.probesIntensity.value=fe.intensity}Qn.upload(L,Wl(zt),Re,Ft)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Qn.upload(L,Wl(zt),Re,Ft),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&se.setValue(L,"center",q.center),se.setValue(L,"modelViewMatrix",q.modelViewMatrix),se.setValue(L,"normalMatrix",q.normalMatrix),se.setValue(L,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let fe=W.uniformsGroups;for(let we=0,yi=fe.length;we<yi;we++){let Yl=fe[we];Mt.update(Yl,Ue),Mt.bind(Yl,Ue)}}return Ue}function tu(A,N){A.ambientLightColor.needsUpdate=N,A.sunLights.needsUpdate=N,A.sunLightShadows.needsUpdate=N,A.directionalLights.needsUpdate=N,A.directionalLightShadows.needsUpdate=N,A.pointLights.needsUpdate=N,A.pointLightShadows.needsUpdate=N,A.spotLights.needsUpdate=N,A.spotLightShadows.needsUpdate=N,A.rectAreaLights.needsUpdate=N,A.hemisphereLights.needsUpdate=N}function eu(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(A,N,Z){let W=Et.get(A);W.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Et.get(A.texture).__webglTexture=N,Et.get(A.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Z,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,N){let Z=Et.get(A);Z.__webglFramebuffer=N,Z.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(A,N=0,Z=0){X=A,Y=N,k=Z;let W=null,q=!1,xt=!1;if(A){let _t=Et.get(A);if(_t.__useDefaultFramebuffer!==void 0){ot.bindFramebuffer(L.FRAMEBUFFER,_t.__webglFramebuffer),st.copy(A.viewport),at.copy(A.scissor),ft=A.scissorTest,ot.viewport(st),ot.scissor(at),ot.setScissorTest(ft),B=-1;return}else if(_t.__webglFramebuffer===void 0)Ft.setupRenderTarget(A);else if(_t.__hasExternalTextures)Ft.rebindTextures(A,Et.get(A.texture).__webglTexture,Et.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ht=A.depthTexture;if(_t.__boundDepthTexture!==Ht){if(Ht!==null&&Et.has(Ht)&&(A.width!==Ht.image.width||A.height!==Ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ft.setupDepthRenderbuffer(A)}}let At=A.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(xt=!0);let kt=Et.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(kt[N])?W=kt[N][Z]:W=kt[N],q=!0):A.samples>0&&Ft.useMultisampledRTT(A)===!1?W=Et.get(A).__webglMultisampledFramebuffer:Array.isArray(kt)?W=kt[Z]:W=kt,st.copy(A.viewport),at.copy(A.scissor),ft=A.scissorTest}else st.copy(gt).multiplyScalar(z).round(),at.copy(It).multiplyScalar(z).round(),ft=Rt;if(Z!==0&&(W=D),ot.bindFramebuffer(L.FRAMEBUFFER,W)&&ot.drawBuffers(A,W),ot.viewport(st),ot.scissor(at),ot.setScissorTest(ft),q){let _t=Et.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+N,_t.__webglTexture,Z)}else if(xt){let _t=N;for(let At=0;At<A.textures.length;At++){let kt=Et.get(A.textures[At]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+At,kt.__webglTexture,Z,_t)}}else if(A!==null&&Z!==0){let _t=Et.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,_t.__webglTexture,Z)}B=-1};function ql(A){let N=Et.get(A);return(N.__readFormat!==A.format||N.__readType!==A.type)&&(N.__readFormat=A.format,N.__readType=A.type,N.__formatReadable=Tt.textureFormatReadable(A.format),N.__typeReadable=Tt.textureTypeReadable(A.type)),N}this.readRenderTargetPixels=function(A,N,Z,W,q,xt,Dt,_t=0){if(!(A&&A.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Et.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Dt!==void 0&&(At=At[Dt]),Array.isArray(At)&&(At=At[0]),At){let kt=ot.getBoundFramebuffer(L.READ_FRAMEBUFFER);ot.bindFramebuffer(L.READ_FRAMEBUFFER,At);try{let Ht=A.textures[_t],te=Ht.format,Nt=Ht.type;A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+_t);let jt=ql(Ht);if(jt.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(jt.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=A.width-W&&Z>=0&&Z<=A.height-q&&L.readPixels(N,Z,W,q,dt.convert(te),dt.convert(Nt),xt)}finally{ot.bindFramebuffer(L.READ_FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(A,N,Z,W,q,xt,Dt,_t=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Et.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Dt!==void 0&&(At=At[Dt]),Array.isArray(At)&&(At=At[0]),At)if(N>=0&&N<=A.width-W&&Z>=0&&Z<=A.height-q){let kt=ot.getBoundFramebuffer(L.READ_FRAMEBUFFER);ot.bindFramebuffer(L.READ_FRAMEBUFFER,At);let Ht=A.textures[_t],te=Ht.format,Nt=Ht.type;A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+_t);let jt=ql(Ht);if(jt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(jt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _e=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,_e),L.bufferData(L.PIXEL_PACK_BUFFER,xt.byteLength,L.STREAM_READ),L.readPixels(N,Z,W,q,dt.convert(te),dt.convert(Nt),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),ot.bindFramebuffer(L.READ_FRAMEBUFFER,kt);let de=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Kc(L,de,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,_e),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,xt),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(_e),L.deleteSync(de),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,N=null,Z=0){let W=Math.pow(2,-Z),q=Math.floor(A.image.width*W),xt=Math.floor(A.image.height*W),Dt=N!==null?N.x:0,_t=N!==null?N.y:0;Ft.setTexture2D(A,0),ot.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,Z,0,0,Dt,_t,q,xt),ot.unbindTexture()},this.copyTextureToTexture=function(A,N,Z=null,W=null,q=0,xt=0){let Dt,_t,At,kt,Ht,te,Nt,jt,_e,de=A.isCompressedTexture?A.mipmaps[xt]:A.image;if(Z!==null)Dt=Z.max.x-Z.min.x,_t=Z.max.y-Z.min.y,At=Z.isBox3?Z.max.z-Z.min.z:1,kt=Z.min.x,Ht=Z.min.y,te=Z.isBox3?Z.min.z:0;else{let se=Math.pow(2,-q);Dt=Math.floor(A.width*se),_t=Math.floor(A.height*se),A.isDataArrayTexture?At=de.depth:A.isData3DTexture?At=Math.floor(de.depth*se):At=1,kt=0,Ht=0,te=0}W!==null?(Nt=W.x,jt=W.y,_e=W.z):(Nt=0,jt=0,_e=0);let ue=dt.convert(N.format),Ne=dt.convert(N.type),zt;N.isData3DTexture?(Ft.setTexture3D(N,0),zt=L.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ft.setTexture2DArray(N,0),zt=L.TEXTURE_2D_ARRAY):(Ft.setTexture2D(N,0),zt=L.TEXTURE_2D),ot.activeTexture(L.TEXTURE0),ot.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,N.flipY),ot.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ot.pixelStorei(L.UNPACK_ALIGNMENT,N.unpackAlignment);let We=ot.getParameter(L.UNPACK_ROW_LENGTH),ae=ot.getParameter(L.UNPACK_IMAGE_HEIGHT),on=ot.getParameter(L.UNPACK_SKIP_PIXELS),Ue=ot.getParameter(L.UNPACK_SKIP_ROWS),Ys=ot.getParameter(L.UNPACK_SKIP_IMAGES);ot.pixelStorei(L.UNPACK_ROW_LENGTH,de.width),ot.pixelStorei(L.UNPACK_IMAGE_HEIGHT,de.height),ot.pixelStorei(L.UNPACK_SKIP_PIXELS,kt),ot.pixelStorei(L.UNPACK_SKIP_ROWS,Ht),ot.pixelStorei(L.UNPACK_SKIP_IMAGES,te);let Yi=A.isDataArrayTexture||A.isData3DTexture,ln=N.isDataArrayTexture||N.isData3DTexture;if(A.isDepthTexture){let se=Et.get(A),Re=Et.get(N),ci=Et.get(se.__renderTarget),fe=Et.get(Re.__renderTarget);ot.bindFramebuffer(L.READ_FRAMEBUFFER,ci.__webglFramebuffer),ot.bindFramebuffer(L.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let we=0;we<At;we++)Yi&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Et.get(A).__webglTexture,q,te+we),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Et.get(N).__webglTexture,xt,_e+we)),L.blitFramebuffer(kt,Ht,kt+Dt,Ht+_t,Nt,jt,Nt+Dt,jt+_t,L.DEPTH_BUFFER_BIT,L.NEAREST);ot.bindFramebuffer(L.READ_FRAMEBUFFER,null),ot.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(q!==0||A.isRenderTargetTexture||Et.has(A)){let se=Et.get(A),Re=Et.get(N);ot.bindFramebuffer(L.READ_FRAMEBUFFER,F),ot.bindFramebuffer(L.DRAW_FRAMEBUFFER,O);for(let ci=0;ci<At;ci++)Yi?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,se.__webglTexture,q,te+ci):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,se.__webglTexture,q),ln?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Re.__webglTexture,xt,_e+ci):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Re.__webglTexture,xt),q!==0?L.blitFramebuffer(kt,Ht,kt+Dt,Ht+_t,Nt,jt,Nt+Dt,jt+_t,L.COLOR_BUFFER_BIT,L.NEAREST):ln?L.copyTexSubImage3D(zt,xt,Nt,jt,_e+ci,kt,Ht,Dt,_t):L.copyTexSubImage2D(zt,xt,Nt,jt,kt,Ht,Dt,_t);ot.bindFramebuffer(L.READ_FRAMEBUFFER,null),ot.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else ln?A.isDataTexture||A.isData3DTexture?L.texSubImage3D(zt,xt,Nt,jt,_e,Dt,_t,At,ue,Ne,de.data):N.isCompressedArrayTexture?L.compressedTexSubImage3D(zt,xt,Nt,jt,_e,de.width,de.height,At,ue,de.data):L.texSubImage3D(zt,xt,Nt,jt,_e,Dt,_t,At,ue,Ne,de):A.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,xt,Nt,jt,Dt,_t,ue,Ne,de.data):A.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,xt,Nt,jt,de.width,de.height,ue,de.data):L.texSubImage2D(L.TEXTURE_2D,xt,Nt,jt,Dt,_t,ue,Ne,de);ot.pixelStorei(L.UNPACK_ROW_LENGTH,We),ot.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ae),ot.pixelStorei(L.UNPACK_SKIP_PIXELS,on),ot.pixelStorei(L.UNPACK_SKIP_ROWS,Ue),ot.pixelStorei(L.UNPACK_SKIP_IMAGES,Ys),xt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&L.generateMipmap(zt),ot.unbindTexture()},this.initRenderTarget=function(A){Et.get(A).__webglFramebuffer===void 0&&Ft.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ft.setTextureCube(A,0):A.isData3DTexture?Ft.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ft.setTexture2DArray(A,0):Ft.setTexture2D(A,0),ot.unbindTexture()},this.resetState=function(){Y=0,k=0,X=null,ot.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var F0=new Set(`aorta-wstepujaca luk-aorty aorta-piersiowa aorta-brzuszna pien-ramienno-glowowy t-szyjna-wspolna t-szyjna-wspolna-prawa t-szyjna-zewnetrzna t-szyjna-wewnetrzna t-twarzowa t-skroniowa-powierzchowna t-kregowa
 t-podobojczykowa t-podobojczykowa-prawa t-pachowa t-ramienna t-gleboka-ramienia t-promieniowa t-lokciowa luk-dloniowy-powierzchowny tt-dloniowe-wspolne-palcow
 pien-trzewny t-sledzionowa t-watrobowa-wspolna t-krezkowa-gorna t-krezkowa-dolna t-nerkowa t-biodrowa-wspolna t-biodrowa-zewnetrzna t-biodrowa-wewnetrzna
 t-udowa t-gleboka-uda t-podkolanowa t-piszczelowa-przednia t-piszczelowa-tylna t-strzalkowa t-grzbietowa-stopy`.split(/\s+/)),k0=[[0,0],[0,0],[1.3,2.4],[2.2,5],[4.2,11]],Xa=(n,t,e)=>Math.min(e,Math.max(t,n));function Dh(n,t){let e=t||{},i=n.e.map((l,c)=>{let h=l.os.length/3,f=new Float32Array(l.os.length),d=new Float32Array(h),p=new Float32Array(h),u=l.r.length;for(let m=0;m<f.length;m++)f[m]=l.os[m]/20;for(let m=0;m<h;m++)d[m]=Math.max(.2,(u===h?l.r[m]:l.r[Math.min(u-1,Math.round(m*(u-1)/Math.max(1,h-1)))])/50);for(let m=1;m<h;m++)p[m]=p[m-1]+Math.hypot(f[3*m]-f[3*m-3],f[3*m+1]-f[3*m-2],f[3*m+2]-f[3*m-1]);let _=0;for(let m of d)_+=m;return{nr:c,id:l.i,str:l.s||"S",cz:l.cz||0,rod:l.od?l.od[0]:-1,ul:l.od?l.od[1]:0,n:h,P:f,r:d,s:p,dl:p[h-1]||.01,rs:_/h,dz:[],p:l.p||0,widok:l.widok||null,plec:l.plec||null,wk:!!l.w_kosci,ciag:!1,kon:p[h-1]||.01,m0:0,m1:0,gl:0}});for(let l of i)l.rod>=0&&(i[l.rod]&&l.rod!==l.nr?i[l.rod].dz.push(l.nr):l.rod=-1);let s=[],r=new Uint8Array(i.length),a=(l,c)=>{if(r[l])return;r[l]=1;let h=i[l];h.gl=c,s.push(l),h.dz.sort((f,d)=>i[f].ul-i[d].ul);for(let f of h.dz)a(f,c+1)};for(let l of i)l.rod<0&&a(l.nr,0);for(let l of i)r[l.nr]||(l.rod=-1,a(l.nr,0));for(let l of s){let c=i[l],h=c.rod>=0?i[c.rod]:null,f=e[c.id]&&e[c.id].u;h&&c.ul>.965&&(f==="dalej"||c.r[0]>h.r[h.n-1]*.8)&&(h.ciag=!0,h.kon=Math.max(c.ul*h.dl,.5)),c.p||(c.p=F0.has(c.id)?1:0);let d=1.3*Math.pow(2.05/c.rs,1.25)*Xa(Math.pow(80/c.dl,.22),.8,1.3);c.p?d=c.p===1?0:Xa(d,...k0[Math.min(4,c.p)]):(d=Xa(d,1.35,11),c.p=d<2.2?2:d<4.4?3:4),c.p===1&&h&&h.m0>0&&(d=h.m0,c.p=Math.max(2,h.p)),h&&d>0&&(d*=1+.12*c.ul,d=Math.max(d,h.m0>0?h.m0*Math.pow(h.m1/h.m0,.35+.55*c.ul):0)),c.d0=h?h.d0+c.ul*h.dl:0,c.m0=d,c.m1=d*1.42,c.l0=d>0?Math.log(d):-99,c.lk=1/Math.log(1.42);let p=[1e9,1e9,1e9],u=[-1e9,-1e9,-1e9];for(let _=0;_<c.P.length;_++){let m=_%3;c.P[_]<p[m]&&(p[m]=c.P[_]),c.P[_]>u[m]&&(u[m]=c.P[_])}c.b=[(p[0]+u[0])/2,(p[1]+u[1])/2,(p[2]+u[2])/2,Math.hypot(u[0]-p[0],u[1]-p[1],u[2]-p[2])/2+c.r[0]]}let o=new Map;for(let l of i)o.has(l.id)||o.set(l.id,[]),o.get(l.id).push(l.nr);return{E:i,D:e,poId:o,kolej:s}}function is(n,t,e,i){let s=(n.poId.get(t)||[]).filter(a=>!n.E[a].plec||!i||n.E[a].plec===i),r=a=>s.filter(o=>n.E[o].str===a);if(!s.length)return{str:e||"S",nry:[]};for(let a of[e,"S","L","P"])if(a){let o=r(a);if(o.length)return{str:a,nry:o}}return{str:"S",nry:s}}function zh(n,t){let e=[],i=t,s=n.E[t].dl;for(;i>=0&&e.length<40;){e.unshift({nr:i,od:0,do:s});let a=n.E[i];s=a.rod>=0?a.ul*n.E[a.rod].dl:0,i=a.rod}let r=0;for(let a of e)a.od=r,r+=a.do;return e.razem=r,e}function oi(n,t,e){let i=0,s=n.n-1;for(t=Xa(t,0,n.dl);s-i>1;){let l=i+s>>1;n.s[l]<=t?i=l:s=l}let r=(t-n.s[i])/Math.max(1e-6,n.s[s]-n.s[i]),a=3*i,o=3*s;return e[0]=n.P[a]+(n.P[o]-n.P[a])*r,e[1]=n.P[a+1]+(n.P[o+1]-n.P[a+1])*r,e[2]=n.P[a+2]+(n.P[o+2]-n.P[a+2])*r,e[3]=n.r[i]+(n.r[s]-n.r[i])*r,e}var Bs={noc:{tloA:"#33241f",tloB:"#0d090a",podloga:"#e8b48c",podlogaMoc:.16,cien:.75,zywy:"#e0232c",gleb:"#7d0a14",obrys:"#1d0204",polysk:1,tlum:"#6b3a37",tlumMoc:.8,tlumA:.4,duch:"#8f1720",duchJ:"#ff9f8a",duchT:"#d9464a",duchMoc:.74,zloto:"#ffcf6b",poswiata:"#ff5a3c",poswiataMoc:.75,skora:"#f0b394",skoraMoc:.62,wlos:"rgba(255,226,206,.62)",wlosT:"rgba(12,7,7,.55)",kropka:"#ffe9d8"},dzien:{tloA:"#fffaf0",tloB:"#ecdcc0",podloga:"#7b5a3f",podlogaMoc:.2,cien:.32,zywy:"#cf1f2a",gleb:"#86101b",obrys:"#4a0a10",polysk:.8,tlum:"#d9a99c",tlumMoc:.78,tlumA:.5,duch:"#a01f2a",duchJ:"#ffcdbb",duchT:"#c93841",duchMoc:.74,zloto:"#f0a019",poswiata:"#ff8a4a",poswiataMoc:.6,skora:"#c98a6a",skoraMoc:.55,wlos:"rgba(91,68,53,.75)",wlosT:"rgba(255,250,240,.8)",kropka:"#5b2a25"}},Nh=`
.a3d{position:relative;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;cursor:grab;outline:0}
.a3d.ciag,.a3d.ciag *{cursor:grabbing!important}.a3d.nad{cursor:pointer}
.a3d>canvas{position:absolute;left:0;top:0;width:100%;height:100%;display:block}.a3d>.a3d-linie{pointer-events:none}
.a3d-nap{position:absolute;inset:0;overflow:hidden;pointer-events:none;contain:strict}
.a3d-n{position:absolute;left:0;top:0;opacity:0;will-change:transform,opacity;font-size:13px;line-height:1.16;font-weight:600;letter-spacing:.002em;padding:3px 5px;max-width:150px;width:max-content;box-sizing:border-box;text-wrap:balance;cursor:pointer;border-radius:7px;visibility:hidden;transition:color .4s,background-color .4s}
.a3d-n.w{opacity:1;pointer-events:auto;visibility:visible}.a3d-n.znika{visibility:visible}.a3d-n.pr{text-align:right}
.a3d.noc .a3d-n{color:#fbeadd;text-shadow:0 0 2px #120a0a,0 0 4px #120a0a,0 0 7px #120a0a,0 1px 10px #120a0a}.a3d.dzien .a3d-n{color:#6f1720;text-shadow:0 0 2px #fffaf0,0 0 4px #fffaf0,0 0 7px #fffaf0,0 0 9px #fffaf0}
.a3d-n.m2{font-weight:500}.a3d-n.tl{opacity:.0}.a3d.noc .a3d-n.rodz{color:#ffd9a0}.a3d.dzien .a3d-n.rodz{color:#8a5a12}
.a3d.noc .a3d-n.akt{background:#b3202b;color:#fff6ee;text-shadow:none;box-shadow:0 2px 14px #0008;padding:4px 9px;font-size:14px}.a3d.dzien .a3d-n.akt{background:#a81f2b;color:#fffaf0;text-shadow:none;box-shadow:0 2px 10px #4a221233;padding:4px 9px;font-size:14px}
.a3d-n.num,.a3d-n.zak{min-width:24px;padding:0 6px;height:24px;line-height:22px;border-radius:12px;text-align:center;text-shadow:none!important;font-size:12.5px;font-weight:700}
.a3d.noc .a3d-n.num:not(.akt){background:#1d1212e6;border:1.5px solid #e2646a;color:#ffe4d6}.a3d.dzien .a3d-n.num:not(.akt){background:#fffaf0;border:1.5px solid #9d2c37;color:#7c1a23}
.a3d-n.zak{height:26px;line-height:25px;min-width:26px;border-radius:13px;font-size:15px;background:#a81f2b!important;color:#fffaf0!important}
.a3d-roz .a3d-n{font-size:14px;max-width:170px}
@media (hover:hover){.a3d-n:hover{text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:1px}.a3d-n.num:hover,.a3d-n.zak:hover{text-decoration:none}}
.a3d-dym{position:absolute;left:0;top:0;pointer-events:none;opacity:0;transition:opacity .12s;font-size:12.5px;font-weight:600;padding:5px 10px;border-radius:8px;white-space:nowrap;background:#2b1a17f2;color:#ffeede;box-shadow:0 3px 16px #0006}.a3d-dym.w{opacity:1}.a3d.dzien .a3d-dym{background:#3d2b20f2;color:#fffaf0}
@media (max-width:719px){.a3d-roz .a3d-n{font-size:12px;max-width:118px}.a3d-n{font-size:11.5px;max-width:122px;padding:3px 4px}.a3d.noc .a3d-n.akt,.a3d.dzien .a3d-n.akt{font-size:12.5px}}
@media (prefers-reduced-motion:reduce){.a3d-n,.a3d-dym{transition:none}}`,ns=n=>{let t=parseInt(n.slice(1,7),16);return[t>>16&255,t>>8&255,t&255].map(e=>(e/=255,e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)))};var Uh=-9e3,Rl=220,Ya="uniform highp sampler2D uSoczT;uniform vec2 uSoczE;uniform float uSoczD,uSoczM,uSzklo;",Za="float soczewka(vec3 pk){if(uSoczM<.001)return 1.;vec2 c=texture(uSoczT,gl_FragCoord.xy/uSoczE).rg;if(c.g<-8000.)return 1.;float d=-pk.z-uSoczD;return smoothstep(0.,1.,clamp((d-c.r)/max(c.g-c.r,.5),0.,1.));}",qa=class{constructor(){this.rt=new Pe(4,4,{format:Pi,type:ei,minFilter:be,magFilter:be,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1});let t=this.geo=new ws;t.setAttribute("position",new le(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),t.setIndex([0,1,2,0,2,3]),this.a=new Xn(new Float32Array(4*Rl),4),this.b=new Xn(new Float32Array(4*Rl),4),this.a.setUsage(Na),this.b.setUsage(Na),t.setAttribute("iA",this.a),t.setAttribute("iB",this.b),t.instanceCount=0,this.mat=new Ce({glslVersion:Be,uniforms:{uPx:{value:1},uE:{value:new Yt},uD:{value:0}},depthTest:!1,depthWrite:!1,transparent:!0,blending:$n,blendEquation:$r,blendSrc:sn,blendDst:sn,vertexShader:"precision highp float;in vec3 position;in vec4 iA;in vec4 iB;uniform mat4 viewMatrix,projectionMatrix;uniform float uPx;uniform vec2 uE;uniform float uD;out vec2 vU;flat out vec4 vQ;void main(){vec4 c=viewMatrix*vec4(iA.xyz,1.);float d=-c.z;vec4 p=projectionMatrix*c;p.xy+=position.xy*iA.w*2./uE*p.w;gl_Position=p;vU=position.xy;vQ=vec4(d-uD,iB.x,iA.w*d/uPx,iB.y);}",fragmentShader:"precision highp float;in vec2 vU;flat in vec4 vQ;out vec4 w;float ciecie(float f){float b=smoothstep(.58,1.,f);return vQ.x-vQ.y-.95*vQ.z*f-1500.*b*b*b-(1.-vQ.w)*1500.;}void main(){float f=length(vU);if(f>=1.||vQ.w<=0.)discard;w=vec4(ciecie(f)-1.,ciecie(max(0.,f-.22))+2.5,0.,1.);}"});let e=this.siatka=new me(t,this.mat);e.frustumCulled=!1,this.scena=new Ie,this.scena.add(e),this.scena.matrixWorldAutoUpdate=!1,this.u={uSoczT:{value:this.rt.texture},uSoczE:{value:new Yt(1,1)},uSoczD:{value:0},uSoczM:{value:0},uSzklo:{value:.3}},this.lista=[],this.sila=0}rozmiar(t,e,i){this.rt.setSize(Math.max(8,Math.ceil(t/4)),Math.max(8,Math.ceil(e/4))),this.W=t,this.H=e,this.u.uSoczE.value.set(t*i,e*i)}ustaw(t){this.lista=t;let e=0,i=Math.min(Rl,t.length);for(let s=0;s<i;s++){let r=t[s];this.a.setXYZW(s,r.x,r.y,r.z,r.R),this.b.setXYZW(s,r.zapas,r.sila,0,0),r.sila>e&&(e=r.sila)}this.geo.instanceCount=i,this.a.needsUpdate=this.b.needsUpdate=!0,this.sila=i?e:0}rysuj(t,e){let i=this.u;if(i.uSoczD.value=e.D,i.uSoczM.value=this.sila,this.sila<.001)return;this.mat.uniforms.uPx.value=e.f,this.mat.uniforms.uE.value.set(e.W,e.H),this.mat.uniforms.uD.value=e.D;let s=t.getClearColor(new Qt),r=t.getClearAlpha();t.setRenderTarget(this.rt),t.setClearColor(0,1);let a=t.getContext();if(this.ok===void 0&&(this.ok=a.checkFramebufferStatus(a.FRAMEBUFFER)===a.FRAMEBUFFER_COMPLETE),!this.ok){t.setRenderTarget(null),t.setClearColor(s,r),this.sila=i.uSoczM.value=0;return}t.state.buffers.color.setMask(!0),a.clearBufferfv(a.COLOR,0,[Uh,Uh,0,1]),t.render(this.scena,e.kam),t.setRenderTarget(null),t.setClearColor(s,r)}zwolnij(){this.rt.dispose(),this.geo.dispose(),this.mat.dispose()}};var Sn=1024,O0=`precision highp float;precision highp int;
in vec3 aS;in vec4 aR;in vec4 aK;in vec4 aT;
#ifdef MORF
in vec3 aS2,aK2,aT2,aR2,aO1,aO2;uniform float uMorf,uMs,uDpr;uniform vec3 uMr,uMu,uMf,uMc;
#endif
uniform mat4 viewMatrix,projectionMatrix;uniform highp sampler2D uStan;uniform float uPx,uGrub,uObrys,uNad;uniform vec2 uEkr;
out vec3 vN;out vec3 vT;out vec3 vP;out vec3 vR;flat out vec4 vA;flat out vec4 vB;
void main(){int nr=int(aR.w+.5);ivec2 q=ivec2(2*(nr/${Sn}),nr%${Sn});vec4 a=texelFetch(uStan,q,0),b=texelFetch(uStan,q+ivec2(1,0),0);
 float r=aR.x,s=aR.y,dl=aR.z,g=a.x;
#ifdef PELNE
 if(a.y>.5)g=0.;
#endif
#ifdef TLUM
 if(a.y<=.5)g=0.;
#endif
 vec3 S=aS,K=aK.xyz,Tn=aT.xyz;
#ifdef MORF
 float mo=smoothstep(0.,1.,clamp(uMorf*1.5-aR2.y*.5,0.,1.));S=mix(aS,uMc+(uMr*aS2.x+uMu*aS2.y+uMf*aS2.z)*uMs,mo)-uMf*sin(mo*3.14159)*46.;
 {float m0=smoothstep(0.,1.,clamp(uMorf*1.5,0.,1.)),wz=1.-clamp(aR.y/aR.z,0.,1.);vec3 O2=uMc+(uMr*aO2.x+uMu*aO2.y+uMf*aO2.z)*uMs;S+=((O2-aO1)*(m0-mo)-uMf*(sin(m0*3.14159)-sin(mo*3.14159))*46.)*wz*wz;}       // pocz\u0105tek ga\u0142\u0119zi trzyma si\u0119 pnia przez ca\u0142y lot
 K=normalize(mix(aK.xyz,uMr*aK2.x+uMu*aK2.y+uMf*aK2.z,mo)+1e-5);Tn=normalize(mix(aT.xyz,uMr*aT2.x+uMu*aT2.y+uMf*aT2.z,mo)+1e-5);
#endif
 vec4 c=viewMatrix*vec4(S,1.);float px=uPx/max(1.,-c.z);                 // piksele na mm w tym miejscu
 float zw=r*2.6+3./px+1.;float kon=g*(dl+aT.w*zw*1.02);                  // aT.w=1: naczynie przechodzi w nast\u0119pne, koniec bez zw\u0119\u017Cenia

#ifdef MORF
 zw=aR2.x*(aR2.z>1.5?1.1:1.9);kon=dl+(abs(aR2.z-1.)<.1?zw*1.02:0.);r=mix(r,aR2.x*uDpr/px,mo);
#endif
 float t=clamp((kon-s)/zw,0.,1.),kap=sqrt(max(0.,1.-(1.-t)*(1.-t)));
#ifdef MORF
 if(aR2.z>1.5){float t0=clamp(s/zw,0.,1.);kap*=sqrt(max(0.,1.-(1.-t0)*(1.-t0)));}
#endif
 float rp=r*px,gr=uGrub*(1.+.35*a.z);rp=sqrt(rp*rp+gr*gr)*mix(.62,1.,smoothstep(0.,.8,g));
 rp=(rp+uObrys+uNad*(.35+.65*max(a.z,a.w)))*kap;
#ifdef TYLKO_WYR
 if(max(max(a.z,a.w),b.w)<.02)g=0.;
#endif
 vec3 p=S+K*(rp/px);vec4 e=viewMatrix*vec4(p,1.);vP=e.xyz;vN=mat3(viewMatrix)*K;vT=mat3(viewMatrix)*Tn;vR=vec3(max(rp,.001),s,px);vA=a;vB=b;
 gl_Position=projectionMatrix*e;if(g<=.0005)gl_Position=vec4(2.,2.,2.,1.);}`,Cl=`precision highp float;precision highp int;in vec3 vN;in vec3 vT;in vec3 vP;in vec3 vR;flat in vec4 vA;flat in vec4 vB;out vec4 wy;
uniform vec3 uZywy,uGleb,uObrysK,uTlum,uDuch,uDuchJ,uDuchT,uZloto,uPosw;uniform float uTlumM,uDuchM,uPoswM,uObrys,uImp,uImpM,uPolysk,uMgla;
vec3 sr(vec3 c){return mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));}
float bok(out vec3 N,out vec3 V){N=normalize(vN);V=normalize(-vP);vec3 t=normalize(vT);vec3 w=V-t*dot(V,t);float l=length(w);float c=l>.02?dot(N,w/l):1.;c=mix(1.,c,smoothstep(.05,.3,l));return sqrt(max(0.,1.-c*c));}
float impuls(){if(vB.y<0.||uImpM<=0.)return 0.;float s=vR.y;if(s>vB.y+2.)return 0.;float d=vB.x+s-uImp;return uImpM*(d>0.?exp(-d*d/160.):exp(-d*d/9000.));}`,Fh=Cl+`
#ifdef TLUM
${Ya}uniform float uTlumA;${Za}
#endif
void main(){vec3 N,V;float x=bok(N,V);float R=max(vR.x,.6),ob=uObrys/R,aa=.75/R;float k=smoothstep(1.-ob-aa,1.-ob+aa,x)*smoothstep(1.,2.2,R);
 float prz=vA.y,wyr=vA.z,naj=vA.w;
 vec3 L=normalize(vec3(-.46,.66,.62)),L2=normalize(vec3(.8,-.15,.35)),H=normalize(L+V),Rf=reflect(-V,N);
 float d=clamp((dot(N,L)+.42)/1.42,0.,1.),d2=clamp(dot(N,L2)*.5+.5,0.,1.),fr=pow(1.-max(dot(N,V),0.),3.);
 vec3 zy=uZywy,gl=uGleb;
 vec3 c=mix(gl*.55,zy,smoothstep(.05,.95,d))*(.62+.55*d)+gl*.25*d2;                         // mi\u0105\u017Csz: ciemny, nasycony cie\u0144 i \u017Cywe \u015Bwiat\u0142o
 float sp=pow(max(dot(N,H),0.),70.)*.95+pow(max(dot(N,H),0.),16.)*.20,okno=smoothstep(.50,.62,Rf.y)*smoothstep(.93,.80,Rf.y)*smoothstep(-.6,.1,-Rf.x+.25)*.20;
 c+=vec3(1.,.90,.84)*(sp+okno)*uPolysk*smoothstep(1.2,4.,R);c+=zy*fr*.25;
 c=mix(c,zy*1.02,smoothstep(3.2,1.1,R)*.72);                                                 // cienkie na ekranie: czysty kolor zamiast cieniowania
 float im=impuls();
 vec3 tl=mix(uTlum*(.55+.6*d),uTlum,smoothstep(3.,1.2,R));c=mix(c,tl,prz*uTlumM);
 c=mix(c,c*1.18+zy*.22,wyr*.7);c=mix(c,uZloto*(.75+.5*d),vB.w*.82);c+=uZloto*(naj*.22);c=mix(c,uZloto*1.5+.25,clamp(im,0.,1.)*.92);
 vec3 o=mix(uObrysK,uTlum*.35,prz*.5);c=mix(c,o,k*(1.-.35*im));
 float al=1.;
#ifdef TLUM
 al=mix(1.,uTlumA,clamp(prz*2.-1.,0.,1.))*mix(.16,1.,soczewka(vP))*(1.-.45*pow(max(1.-x,0.),2.)*smoothstep(3.,9.,R));   // niezwi\u0105zane naczynia: p\xF3\u0142przezroczyste, przed ogl\u0105dan\u0105 t\u0119tnic\u0105 prawie znikaj\u0105
#endif
 wy=vec4(sr(c),al);}`,B0=Cl+`
void main(){vec3 N,V;float x=bok(N,V);if(!gl_FrontFacing)discard;float R=max(vR.x,.6);
 float okr=13./vR.z,lg=log2(okr),f=fract(lg),o1=exp2(floor(lg)),q1=abs(fract(vR.y/o1)-.5)*2.,q2=abs(fract(vR.y/(o1*2.))-.5)*2.;float w=.5*vR.z*o1;   // kreski sta\u0142ej wielko\u015Bci na ekranie, p\u0142ynnie przechodz\u0105ce przy zoomie
 float k1=clamp((q1-.36)*w+.5,0.,1.),k2=clamp((q2-.36)*w*2.+.5,0.,1.),kr=mix(k1,k2,f);
 float im=impuls(),prz=vA.y,wyr=max(vA.z,max(vB.w,vA.w));float gr=1.35*uObrys/R,br=smoothstep(1.-gr*1.5,1.-gr*.9,x);br=mix(br,1.,smoothstep(3.4,1.8,R));   // brzegi kreskowane jak w podr\u0119czniku, \u015Brodek ledwie zabarwiony
 float al=uDuchM*mix(1.,.16,prz)*mix(1.,1.35,wyr)*max(br*mix(mix(.22,.60,smoothstep(2.6,5.5,R/uObrys)),1.,kr),mix(.34,.24,smoothstep(3.,16.,R/uObrys))-.2*prz);
 vec3 c=mix(uDuch,mix(uDuchT,uDuchJ,smoothstep(2.6,5.5,R/uObrys)),br*kr);c=mix(c,uTlum,prz*.7);c=mix(c,uZywy,wyr*.35);c=mix(c,uZloto,max(im,vB.w*.8));al*=mix(mix(.42,1.,smoothstep(.9,3.2,R/uObrys)),1.,wyr);al=max(al,im*.85);wy=vec4(sr(c),clamp(al,0.,1.)*uMgla);}`,G0=Cl+`
void main(){vec3 N,V;float x=bok(N,V);if(!gl_FrontFacing)discard;float g=1.-x;float w=max(vA.z*.55,max(vA.w,vB.w*.9));float a=uPoswM*w*g*g*(.55+.45*g);vec3 c=mix(uPosw,uZloto,max(vB.w,vA.w*.45));wy=vec4(sr(c)*a,a*.35);}`;function $a(n,t){let e=new Float32Array(3*t),i=new Float32Array(3*t),s=new Float32Array(3*t),r=0,a=0,o=0;for(let l=0;l<t;l++){let c=3*Math.max(0,l-1),h=3*Math.min(t-1,l+1),f=3*l,d=n[h]-n[c],p=n[h+1]-n[c+1],u=n[h+2]-n[c+2],_=Math.hypot(d,p,u)||1;d/=_,p/=_,u/=_,l||(Math.abs(u)<.9?(r=p,a=-d,o=0):(r=0,a=u,o=-p));let m=r*d+a*p+o*u;r-=m*d,a-=m*p,o-=m*u,_=Math.hypot(r,a,o),_<1e-4&&(r=p,a=-d,o=.001,_=Math.hypot(r,a,o)||1),r/=_,a/=_,o/=_,e[f]=d,e[f+1]=p,e[f+2]=u,i[f]=r,i[f+1]=a,i[f+2]=o,s[f]=p*o-u*a,s[f+1]=u*r-d*o,s[f+2]=d*a-p*r}return{Tn:e,Nn:i,Bn:s}}function V0(n){let t=Array.from(n.P),e=Array.from(n.r),i=Array.from(n.s);if(n.kon<n.dl-.01){let c=1;for(;c<i.length-1&&i[c]<n.kon;)c++;let h=(n.kon-i[c-1])/Math.max(1e-6,i[c]-i[c-1]);for(let f=0;f<3;f++)t[3*c+f]=t[3*c-3+f]+(t[3*c+f]-t[3*c-3+f])*h;e[c]=e[c-1]+(e[c]-e[c-1])*h,i[c]=n.kon,t.length=3*c+3,e.length=i.length=c+1}for(let c=0;c<2;c++){let h=i.length,f=new Float32Array(h);if(h<3)break;for(let m=1;m<h-1;m++){let g=3*m-3,S=3*m,T=3*m+3,y=t[S]-t[g],b=t[S+1]-t[g+1],w=t[S+2]-t[g+2],x=t[T]-t[S],v=t[T+1]-t[S+1],C=t[T+2]-t[S+2];f[m]=Math.acos(Math.max(-1,Math.min(1,(y*x+b*v+w*C)/(Math.hypot(y,b,w)*Math.hypot(x,v,C)||1))))}let d=[],p=[],u=[],_=0;for(let m=0;m<h;m++)if(d.push(t[3*m],t[3*m+1],t[3*m+2]),p.push(e[m]),u.push(i[m]),m<h-1&&Math.max(f[m],f[m+1])>.2&&i[m+1]-i[m]>.45*e[m]+.2){let g=3*Math.max(0,m-1),S=3*m,T=S+3,y=3*Math.min(h-1,m+2);for(let b=0;b<3;b++){let w=m?t[g+b]:2*t[S+b]-t[T+b],x=m<h-2?t[y+b]:2*t[T+b]-t[S+b];d.push((-w+9*t[S+b]+9*t[T+b]-x)/16)}p.push((e[m]+e[m+1])/2),u.push((i[m]+i[m+1])/2),_++}if(t=d,e=p,i=u,!_)break}let s=i.length,r=[0],a=0;for(let c=1;c<s-1;c++){let h=i[c+1]-i[a]>Math.max(7,e[c]*2)||c<=1||c>=s-2;if(!h){let f=3*a,d=3*(c+1),p=t[d]-t[f],u=t[d+1]-t[f+1],_=t[d+2]-t[f+2],m=p*p+u*u+_*_||1,g=.02+e[c]*.045;for(let S=a+1;S<=c&&!h;S++){let T=3*S,y=t[T]-t[f],b=t[T+1]-t[f+1],w=t[T+2]-t[f+2],x=(y*p+b*u+w*_)/m;(Math.hypot(y-x*p,b-x*u,w-x*_)>g||Math.abs(e[S]-(e[a]+(e[c+1]-e[a])*x))>.09*e[S]+.03)&&(h=!0)}}h&&(r.push(c),a=c)}r.push(s-1);let o=r.length,l={n:o,P:new Float32Array(3*o),r:new Float32Array(o),s:new Float32Array(o)};if(r.forEach((c,h)=>{l.P.set([t[3*c],t[3*c+1],t[3*c+2]],3*h),l.r[h]=e[c],l.s[h]=i[c]}),n.ciag&&o>1){let c=3*o-6,h=3*o-3,f=Math.hypot(l.P[h]-l.P[c],l.P[h+1]-l.P[c+1],l.P[h+2]-l.P[c+2])||1,d=.5*l.r[o-1]/f;for(let p=0;p<3;p++)l.P[h+p]+=(l.P[h+p]-l.P[c+p])*d;l.r[o-1]*=.985}return l}var kh=n=>n>6?20:n>2.6?16:n>1.2?12:10;function H0(n,t,e=n){let i=n.rod>=0?t[n.rod]:null,s=Float32Array.from(e.r);if(!i)return s;let r=Math.min(i.n-1,Math.round(n.ul*(i.n-1))),a=i.r[r];if(n.r[0]<a*.92&&n.ul<.985)for(let o=0;o<e.n;o++)s[o]*=1+.55*Math.exp(-Math.max(0,e.s[o]-a*.85)/(.95*n.r[0]+.25));return s}var Ka=class{constructor(t,e){this.A=t,this.socz=e;let i=t.E,s=i.length;this.N=s;let r=Math.max(1,Math.ceil(s/Sn));this.tab=new Float32Array(2*r*Sn*4),this.kol=r,this.tex=new ri(this.tab,2*r,Sn,ze,Oe),this.tex.magFilter=this.tex.minFilter=re,this.tex.needsUpdate=!0;for(let v=0;v<s;v++)this.ust(v,1,1,-1);let a=v=>v.m0<=1?0:v.m0<2?1:v.m0<3.4?2:v.m0<6?3:4,o=v=>Math.floor(v.b[2]/260)*16+(v.b[0]<-150?0:v.b[0]>150?2:1),l=i.map(v=>v.nr).sort((v,C)=>a(i[v])-a(i[C])||o(i[v])-o(i[C])||v-C),c=i.map(V0),h=0,f=0,d=0;for(let v of i){let C=kh(v.rs),E=c[v.nr].n;h+=(C+1)*E,f+=6*C*(E-1),d+=3*C*Math.ceil((E-1)/2)}let p=new Float32Array(3*h),u=new Float32Array(4*h),_=new Int8Array(4*h),m=new Int8Array(4*h),g=new Uint32Array(f+d),S=0,T=0,y=f;this.kaw=[];let b=null;for(let v of l){let C=i[v],E=c[v],I=E.n,U=kh(C.rs),{Tn:D,Nn:F,Bn:O}=$a(E.P,I),Y=H0(C,i,E),k=S,X=a(C)*1e4+o(C);(!b||b.key!==X||T-b.start>9e4)&&(b={key:X,start:T,count:0,ls:y,lc:0,rm:0,m0:1e9,nry:[],b:null,poz:a(C)},this.kaw.push(b));for(let B=0;B<I;B++){let K=B,st=3*K;for(let at=0;at<=U;at++){let ft=at/U*2*Math.PI,V=Math.cos(ft),ht=Math.sin(ft),nt=3*S,ut=4*S;p[nt]=E.P[st],p[nt+1]=E.P[st+1],p[nt+2]=E.P[st+2],u[ut]=Y[K],u[ut+1]=E.s[K],u[ut+2]=C.kon,u[ut+3]=v;for(let z=0;z<3;z++)_[ut+z]=Math.round(127*(V*F[st+z]+ht*O[st+z])),m[ut+z]=Math.round(127*D[st+z]);m[ut+3]=C.ciag?127:0,S++}}for(let B=0;B<I-1;B++)for(let K=0;K<U;K++){let st=k+B*(U+1)+K,at=st+U+1;g[T++]=st,g[T++]=st+1,g[T++]=at,g[T++]=st+1,g[T++]=at+1,g[T++]=at}for(let B=0;B<I-1;B+=2){let K=Math.min(I-1,B+2);for(let st=0;st<U;st+=2){let at=k+B*(U+1)+st,ft=k+K*(U+1)+st;g[y++]=at,g[y++]=at+2,g[y++]=ft,g[y++]=at+2,g[y++]=ft+2,g[y++]=ft}}b.lc=y-b.ls,b.rm=Math.max(b.rm,C.r[0]),b.count=T-b.start,b.m0=Math.min(b.m0,C.m0),b.nry.push(v),b.b=b.b?W0(b.b,C.b):C.b.slice(),C.trk=[T-6*U*(I-1),6*U*(I-1)]}this.nv=h,this.nt=f/3,this.pier=c.reduce((v,C)=>v+C.n,0);let w=this.geo=new ye;w.setAttribute("aS",new le(p,3)),w.setAttribute("aR",new le(u,4)),w.setAttribute("aK",new le(_,4,!0)),w.setAttribute("aT",new le(m,4,!0)),w.setIndex(new le(g,1)),this.u={uStan:{value:this.tex},uPx:{value:1},uGrub:{value:1},uObrys:{value:1},uEkr:{value:new Yt(1,1)},uZywy:{value:new H},uGleb:{value:new H},uObrysK:{value:new H},uTlum:{value:new H},uDuch:{value:new H},uDuchJ:{value:new H},uDuchT:{value:new H},uZloto:{value:new H},uPosw:{value:new H},uTlumM:{value:.8},uTlumA:{value:.4},uDuchM:{value:.6},uPoswM:{value:.7},uPolysk:{value:1},uImp:{value:0},uImpM:{value:0},uMgla:{value:1}},this.mat=this.material("rury",{PELNE:1}),this.matT=this.material("tlum",{TLUM:1}),this.matD=this.material("duch"),this.matP=this.material("poswiata");let x=v=>{let C=new ye;for(let I in w.attributes)C.setAttribute(I,w.attributes[I]);C.setIndex(w.index);let E=new me(C,[v]);return E.frustumCulled=!1,E.matrixAutoUpdate=!1,E};this.rury=x(this.mat),this.tlum=x(this.matT),this.duch=x(this.matD),this.posw=x(this.matP)}material(t,e={},i={}){let s={glslVersion:Be,vertexShader:O0,uniforms:{...this.u,...i,uNad:{value:t==="poswiata"?13:0}},defines:{...e,...t==="poswiata"?{TYLKO_WYR:1}:{}}};if(t==="rury")return new Ce({...s,fragmentShader:Fh,side:Le});let r={blending:$n,blendEquation:Vi,blendSrcAlpha:jr,blendDstAlpha:sn,transparent:!0,depthWrite:!1};return t==="tlum"?(Object.assign(s.uniforms,this.socz.u,{uTlumA:this.u.uTlumA}),new Ce({...s,...r,blendSrc:jn,blendDst:_n,fragmentShader:Fh,side:Le})):t==="duch"?new Ce({...s,...r,blendSrc:jn,blendDst:_n,fragmentShader:B0,depthFunc:On,side:Le}):new Ce({...s,...r,blendSrc:sn,blendDst:_n,fragmentShader:G0,depthTest:!1,side:Le})}motyw(t,e=t,i=0){let s=this.u,r=(o,l)=>{let c=ns(t[l]),h=ns(e[l]);o.value.set(...c.map((f,d)=>f+(h[d]-f)*i))},a=(o,l)=>{o.value=t[l]+(e[l]-t[l])*i};r(s.uZywy,"zywy"),r(s.uGleb,"gleb"),r(s.uObrysK,"obrys"),r(s.uTlum,"tlum"),r(s.uDuch,"duch"),r(s.uDuchJ,"duchJ"),r(s.uDuchT,"duchT"),r(s.uZloto,"zloto"),r(s.uPosw,"poswiata"),a(s.uTlumM,"tlumMoc"),a(s.uTlumA,"tlumA"),a(s.uDuchM,"duchMoc"),a(s.uPoswM,"poswiataMoc"),a(s.uPolysk,"polysk")}poz(t,e,i){return(t%Sn*2*this.kol+2*Math.floor(t/Sn)+e)*4+i}ust(t,e,i,s){this.tab[this.poz(t,e,i)]=s}wyslij(){this.tex.needsUpdate=!0}odsiej(t,e,i,s,r=1e9){let a=[],o=[],l=!1,c=new Qe;for(let h of this.kaw){let f=!1,d=!1;for(let g of h.nry)e[g]>5e-4&&(f=!0,s[g]>.5&&(l=!0),i[g]&&(d=!0));if(!f||(c.center.set(h.b[0],h.b[1],h.b[2]),c.radius=h.b[3]+12,!t.intersectsSphere(c)))continue;let p=a[a.length-1],u=h.rm*r<4.2,_=u?h.ls:h.start,m=u?h.lc:h.count;if(p&&p.start+p.count===_?p.count+=m:a.push({start:_,count:m,materialIndex:0}),d)for(let g of h.nry)i[g]&&o.push({start:this.A.E[g].trk[0],count:this.A.E[g].trk[1],materialIndex:0})}this.rury.geometry.groups=a,this.tlum.geometry.groups=a,this.tlum.visible=l&&a.length>0,this.duch.geometry.groups=a,this.posw.geometry.groups=o,this.rury.visible=this.duch.visible=a.length>0,this.posw.visible=o.length>0}zwolnij(){for(let t of[this.rury,this.tlum,this.duch,this.posw])t.geometry.dispose();this.geo.dispose(),this.tex.dispose();for(let t of[this.mat,this.matT,this.matD,this.matP])t.dispose()}};function W0(n,t){let e=t[0]-n[0],i=t[1]-n[1],s=t[2]-n[2],r=Math.hypot(e,i,s);if(r+t[3]<=n[3])return n;if(r+n[3]<=t[3])return t.slice();let a=(r+n[3]+t[3])/2,o=(a-n[3])/r;return[n[0]+e*o,n[1]+i*o,n[2]+s*o,a]}var Oh=4200,X0=1150,Pl=Math.PI/180,gi=(n,t,e)=>Math.min(e,Math.max(t,n)),bn=[0,-92,782],q0=1735,Y0=930,Bh=[[-430,430],[-240,110],[-75,1640]],ja=class{constructor(t,e){this.el=t,this.hak=e,this.kam=new Xe(24,1,10,9e3),this.kam.matrixAutoUpdate=!1,this.kam.up.set(0,0,1),this.az=0,this.elw=0,this.cel=bn.slice(),this.W=this.H=1,this.mar={lewy:0,prawy:0,gora:0,dol:0},this.marC={...this.mar},this.lnS=0,this.lnC=null,this.kot=null,this.v={az:0,el:0,x:0,y:0},this.lot=null,this.pal=new Map,this.R=[1,0,0],this.U=[0,0,1],this.F=[0,1,0],this.P=[0,-Oh,800],this.bezRuchu=!1,this.gestem=!1,this.licz(),this.nasl=[];let i=(s,r,a)=>{t.addEventListener(s,r,a),this.nasl.push(()=>t.removeEventListener(s,r,a))};i("pointerdown",s=>this.dol(s)),i("pointermove",s=>this.rusz(s)),i("pointerup",s=>this.gora(s)),i("pointercancel",s=>this.gora(s,!0)),i("lostpointercapture",s=>this.pal.has(s.pointerId)&&this.gora(s,!0)),i("pointerleave",()=>this.hak.najazd(null)),i("wheel",s=>this.kolko(s),{passive:!1}),i("contextmenu",s=>s.preventDefault()),i("dblclick",s=>s.preventDefault()),i("gesturestart",s=>s.preventDefault())}get skala(){return Math.exp(this.lnS)}get m(){return this.skala/this.calosc()}calosc(){let t=this.marC;return Math.max(.05,Math.min((this.H-t.gora-t.dol)*.93/q0,(this.W-t.lewy-t.prawy)*.94/Y0))}srodekEkranu(){let t=this.mar;return[(t.lewy+this.W-t.prawy)/2,(t.gora+this.H-t.dol)/2]}wolne(){let t=this.marC;return[Math.max(60,this.W-t.lewy-t.prawy),Math.max(60,this.H-t.gora-t.dol)]}odleglosc(t=this.skala){return Math.hypot(Oh*this.calosc()/t,X0)}licz(){let t=this.az*Pl,e=this.elw*Pl,i=Math.cos(t),s=Math.sin(t),r=Math.cos(e),a=Math.sin(e),o=this.skala,l=this.D=this.odleglosc(o),c=this.f=o*l,h=this.cel;this.R=[i,s,0],this.U=[-s*a,i*a,r],this.F=[-s*r,i*r,-a];let{R:f,U:d,F:p}=this;this.P=[h[0]-p[0]*l,h[1]-p[1]*l,h[2]-p[2]*l],[this.cx,this.cy]=this.srodekEkranu();let u=this.kam,_=Math.max(20,l-1900),m=l+2300;this.near=_,this.far=m,u.matrix.set(f[0],d[0],-p[0],this.P[0],f[1],d[1],-p[1],this.P[1],f[2],d[2],-p[2],this.P[2],0,0,0,1),u.matrixWorld.copy(u.matrix),u.matrixWorldInverse.copy(u.matrix).invert(),u.position.set(...this.P),u.matrixWorldNeedsUpdate=!1,u.projectionMatrix.set(2*c/this.W,0,1-2*this.cx/this.W,0,0,2*c/this.H,2*this.cy/this.H-1,0,0,0,-(m+_)/(m-_),-2*m*_/(m-_),0,0,-1,0),u.projectionMatrixInverse.copy(u.projectionMatrix).invert()}rzut(t,e,i,s){let{P:r,R:a,U:o,F:l}=this,c=t-r[0],h=e-r[1],f=i-r[2],d=c*l[0]+h*l[1]+f*l[2],p=this.f/Math.max(1,d);return s[0]=this.cx+(c*a[0]+h*a[1])*p,s[1]=this.cy-(c*o[0]+h*o[1]+f*o[2])*p,s[2]=d,s}zEkranu(t,e,i){let{P:s,R:r,U:a,F:o}=this,l=(t-this.cx)/this.f*i,c=-(e-this.cy)/this.f*i;return[0,1,2].map(h=>s[h]+r[h]*l+a[h]*c+o[h]*i)}glebokosc(t){let{P:e,F:i}=this;return(t[0]-e[0])*i[0]+(t[1]-e[1])*i[1]+(t[2]-e[2])*i[2]}przypnij(t,e,i,s){this.licz();let{R:r,U:a,F:o}=this,l=this.D+s,c=(e-this.cx)/this.f*l,h=-(i-this.cy)/this.f*l;for(let f=0;f<3;f++)this.cel[f]=t[f]-r[f]*c-a[f]*h-o[f]*s;this.licz()}granice(){let t=this.calosc();return[Math.log(t*.82),Math.log(Math.max(t*14,Math.min(t*75,42)))]}poz(t){let e=this.el.getBoundingClientRect();return[(t.clientX-e.left)*(this.W/(e.width||1)),(t.clientY-e.top)*(this.H/(e.height||1))]}dol(t){if(t.pointerType==="mouse"&&t.button>2)return;let e=this.poz(t);this.pal.set(t.pointerId,{x:e[0],y:e[1],x0:e[0],y0:e[1],t0:t.timeStamp,typ:t.pointerType,prz:t.button===1||t.button===2||t.shiftKey,cel:t.target});try{this.el.setPointerCapture(t.pointerId)}catch{}this.przerwij(),this.v={az:0,el:0,x:0,y:0},this.pal.size===1?(this.ruszone=!1,this.kotOb=null):(this.ruszone=!0,this.dwa=null),this.tOst=t.timeStamp}rusz(t){let e=this.poz(t),i=this.pal.get(t.pointerId);if(!i){t.pointerType!=="touch"&&this.hak.najazd(e,t);return}let s=e[0]-i.x,r=e[1]-i.y;if(!this.ruszone&&Math.hypot(e[0]-i.x0,e[1]-i.y0)<(i.typ==="touch"?9:4))return;if(!this.ruszone){this.ruszone=!0,i.x=e[0],i.y=e[1],this.el.classList.add("ciag"),this.hak.najazd(null),this.hak.poczatek();return}i.x=e[0],i.y=e[1];let a=Math.max(4,t.timeStamp-this.tOst);if(this.gestem=!0,this.pal.size===1)if(this.tOst=t.timeStamp,i.prz)this.przesun(s,r),this.pred(a,0,0,s,r);else{let o=this.czulosc();this.obrot(-s*o,r*o),this.pred(a,-s*o,r*o,0,0)}else this.pal.size===2&&this.palce(t.timeStamp);this.hak.zadanie()}czulosc(){return gi(205/Math.min(this.W,this.H),.2,.52)}pred(t,e,i,s,r){let a=Math.min(1,t/45),o=this.v;o.az+=(e/t-o.az)*a,o.el+=(i/t-o.el)*a,o.x+=(s/t-o.x)*a,o.y+=(r/t-o.y)*a}palce(t){let[e,i]=[...this.pal.values()],s=(e.x+i.x)/2,r=(e.y+i.y)/2,a=Math.max(20,Math.hypot(e.x-i.x,e.y-i.y)),o=Math.atan2(i.y-e.y,i.x-e.x),l=this.dwa;if(!l){let u=this.hak.punktPod(s,r);this.dwa={mx:s,my:r,r:a,k:o,p:u,dl:this.glebokosc(u)-this.D};return}let c=o-l.k;c>Math.PI&&(c-=2*Math.PI),c<-Math.PI&&(c+=2*Math.PI);let[h,f]=this.granice(),d=Math.log(a/l.r);(this.lnS<h&&d<0||this.lnS>f&&d>0)&&(d*=.25),this.lnS+=d,l.dl*=Math.min(1,Math.exp(-Math.abs(d)*1.2)),this.az+=c/Pl*.9;let p=Math.max(4,t-this.tOst);this.tOst=t,this.pred(p,0,0,s-l.mx,r-l.my),this.przypnij(l.p,s,r,l.dl),l.mx=s,l.my=r,l.r=a,l.k=o,this.lnC=null}gora(t,e){let i=this.pal.get(t.pointerId);if(i){this.pal.delete(t.pointerId);try{this.el.releasePointerCapture(t.pointerId)}catch{}if(this.pal.size){this.dwa=null,this.kotOb=null;for(let s of this.pal.values())s.x0=s.x,s.y0=s.y;return}this.el.classList.remove("ciag"),this.dwa=null,(t.timeStamp-this.tOst>90||this.bezRuchu)&&(this.v={az:0,el:0,x:0,y:0});{let s=this.v;s.az=gi(s.az,-.2,.2),s.el=gi(s.el,-.12,.12),s.x=gi(s.x,-2.2,2.2),s.y=gi(s.y,-2.2,2.2)}if(!this.ruszone&&!e&&t.timeStamp-i.t0<650){this.v={az:0,el:0,x:0,y:0};let s=this.ostKlik,r=[i.x0,i.y0],a=s&&t.timeStamp-s.t<340&&Math.hypot(s.p[0]-r[0],s.p[1]-r[1])<26;this.ostKlik=a?null:{t:t.timeStamp,p:r},t.button!==2&&this.hak.klik(r,i.typ,a,i.cel)}this.hak.zadanie()}}kolko(t){t.preventDefault();let e=this.poz(t),i=t.deltaY*(t.deltaMode===1?32:t.deltaMode===2?400:1);i=gi(i,-240,240)*(t.ctrlKey?.0085:.00165),this.lot&&this.przerwij();let[s,r]=this.granice(),a=this.kot,o=performance.now();if(this.lnC=gi((this.lnC??this.lnS)-i,s,r),this.v.x=this.v.y=0,!a||o-a.t>420||Math.hypot(a.sx-e[0],a.sy-e[1])>10){let l=this.hak.punktPod(e[0],e[1]);this.kot={p:l,sx:e[0],sy:e[1],dl:this.glebokosc(l)-this.D,t:o}}else a.t=o;this.gestem=!0,this.bezRuchu&&this.krok(1e4),this.hak.zadanie()}przesun(t,e){let i=this.skala,{R:s,U:r}=this;for(let a=0;a<3;a++)this.cel[a]-=(s[a]*t-r[a]*e)/i;this.licz()}obrot(t,e){if(!this.kotOb){let r=this.hak.osObrotu(),a=this.rzut(r[0],r[1],r[2],[]);this.kotOb={p:r,sx:a[0],sy:a[1],dl:this.glebokosc(r)-this.D}}let i=this.elw+e;i>78&&(i=this.elw+e*Math.max(0,(90-this.elw)/24)),i<-78&&(i=this.elw+e*Math.max(0,(90+this.elw)/24)),this.elw=gi(i,-88,88),this.az=this.az+t;let s=this.kotOb;s.dl*=Math.exp(-(Math.abs(t)+Math.abs(e))/14),this.przypnij(s.p,s.sx,s.sy,s.dl)}przerwij(){let t=this.lot;this.lot=null,this.lnC=null,this.kot=null,t&&t.ok(!1)}lec(t,e){let i={az:this.az,el:this.elw,cel:this.cel.slice(),w:1/this.skala},s=t.az==null?0:((t.az-i.az+540)%360+360)%360-180,r={az:i.az+s,el:t.el??i.el,cel:t.cel||i.cel,w:1/(t.skala||this.skala)};if(this.przerwij(),this.v={az:0,el:0,x:0,y:0},this.kotOb=null,this.bezRuchu||e===0)return this.az=r.az,this.elw=r.el,this.cel=r.cel.slice(),this.lnS=-Math.log(r.w),this.licz(),this.hak.zadanie(),Promise.resolve(!0);let a=Math.hypot(...r.cel.map((_,m)=>_-i.cel[m]))*.001,o=i.w,l=r.w,c=1.25,h=c*c,f=h*h,d,p;if(a<1e-4)d=Math.log(l/o)/c,p=_=>[_,o*Math.exp(c*_*d)];else{let _=(l*l-o*o+f*a*a)/(2*o*h*a),m=(l*l-o*o-f*a*a)/(2*l*h*a),g=Math.log(Math.sqrt(_*_+1)-_);d=(Math.log(Math.sqrt(m*m+1)-m)-g)/c,p=T=>{let y=T*d;return[o/(h*a)*(Math.cosh(g)*Math.tanh(c*y+g)-Math.sinh(g)),o*Math.cosh(g)/Math.cosh(c*y+g)]}}let u=e||gi(520+330*Math.abs(d)+3.2*Math.abs(s),620,1900);return new Promise(_=>{this.lot={A:i,b:r,f:p,t:0,T:u,ok:_},this.hak.zadanie()})}krok(t){let e=!1,i=this.mar,s=this.marC;for(let r in s)if(i[r]!==s[r]){let a=this.bezRuchu?1:1-Math.exp(-t/110);i[r]+=(s[r]-i[r])*a,Math.abs(s[r]-i[r])<.3&&(i[r]=s[r]),e=!0}if(this.lot){let r=this.lot;r.t=Math.min(1,r.t+t/r.T);let a=r.t,o=a<.5?8*a*a*a*a:1-Math.pow(-2*a+2,4)/2,l=.35*(a*a*(3-2*a))+.65*o,[c,h]=r.f(l);this.az=r.A.az+(r.b.az-r.A.az)*l,this.elw=r.A.el+(r.b.el-r.A.el)*l;for(let f=0;f<3;f++)this.cel[f]=r.A.cel[f]+(r.b.cel[f]-r.A.cel[f])*c;this.lnS=-Math.log(h),e=!0,r.t>=1&&(this.az=((r.b.az+180)%360+360)%360-180,this.elw=r.b.el,this.cel=r.b.cel.slice(),this.lnS=-Math.log(r.b.w),this.lot=null,r.ok(!0))}else{if(this.lnC!=null){let r=this.lnC-this.lnS,a=1-Math.exp(-t/62),o=this.kot,l=r*a;Math.abs(r)<.0012&&(l=r,this.lnC=null),this.lnS+=l,o&&(o.dl*=Math.exp(-Math.abs(l)*1.3),this.przypnij(o.p,o.sx,o.sy,o.dl)),e=!0}if(!this.pal.size){let r=this.v,a=Math.exp(-t/290);Math.abs(r.az)+Math.abs(r.el)>.0035?(this.obrot(r.az*t,r.el*t),e=!0):r.az=r.el=0,Math.abs(r.x)+Math.abs(r.y)>.012?(this.przesun(r.x*t,r.y*t),e=!0):r.x=r.y=0,r.az*=a,r.el*=a,r.x*=a,r.y*=a;let[o,l]=this.granice();if(this.lnC==null){let h=Math.log(this.calosc()),f=this.lnS<h?h:this.lnS>l?l:null;if(f!=null){let d=1-Math.exp(-t/90);this.lnS+=(f-this.lnS)*d,Math.abs(f-this.lnS)<.001?this.lnS=f:e=!0}}let c=gi((this.m-1.02)/1.1,0,1);for(let h=0;h<3;h++){let f=bn[h]+(Bh[h][0]-bn[h])*c,d=bn[h]+(Bh[h][1]-bn[h])*c,p=this.cel[h],u=gi(p,f,d);if(Math.abs(u-p)>.05){let _=1-Math.exp(-t/150);this.cel[h]+=(u-p)*_,Math.abs(u-this.cel[h])<.3&&(this.cel[h]=u),e=!0}}}}return this.licz(),e}wRuchu(){return!!this.lot||this.lnC!=null||this.pal.size&&this.ruszone||Math.abs(this.v.az)+Math.abs(this.v.el)+Math.abs(this.v.x)+Math.abs(this.v.y)>.004}rozmiar(t,e){let i=this.m,s=this.W<=1;this.W=Math.max(1,t),this.H=Math.max(1,e),s||!isFinite(i)||i<=0?(this.lnS=Math.log(this.calosc()),this.cel=bn.slice()):this.lnS=Math.log(i*this.calosc()),this.licz()}margines(t,e){let i=this.m;Object.assign(this.marC,t),(e||this.bezRuchu)&&Object.assign(this.mar,this.marC),i<1.12&&!this.lot?this.lnC=Math.log(this.calosc()*Math.max(1,i)):this.lot,this.hak.zadanie()}zwolnij(){for(let t of this.nasl)t()}},Il={cel:bn};var Z0=n=>{if(Uint8Array.fromBase64)return Uint8Array.fromBase64(n);let t=atob(n),e=new Uint8Array(t.length);for(let i=0;i<e.length;i++)e[i]=t.charCodeAt(i);return e},K0=async n=>{let t=Z0(n);return typeof DecompressionStream>"u"?$0(t):new Uint8Array(await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())};function $0(n){let t=10,e=0,i=0,s=new Uint8Array(n[n.length-4]|n[n.length-3]<<8|n[n.length-2]<<16|n[n.length-1]<<24>>>0),r=0,a=p=>{for(;e<p;)i|=n[t++]<<e,e+=8;let u=i&(1<<p)-1;return i>>>=p,e-=p,u},o=p=>{let u=new Uint16Array(16),_=new Uint16Array(16),m=new Uint16Array(p.length);for(let g of p)u[g]++;u[0]=0;for(let g=1;g<16;g++)_[g]=_[g-1]+u[g-1];return p.forEach((g,S)=>{g&&(m[_[g]++]=S)}),{c:u,s:m}},l=p=>{let u=0,_=0,m=0;for(let g=1;g<16;g++){u|=a(1);let S=p.c[g];if(u-S<_)return p.s[m+u-_];m+=S,_=_+S<<1,u<<=1}throw Error("gzip")},c=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],h=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],f=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],d=p=>p<2?0:(p>>1)-1;for(let p=0;!p;){p=a(1);let u=a(2);if(!u){e=i=0;let g=n[t]|n[t+1]<<8;t+=4,s.set(n.subarray(t,t+g),r),r+=g,t+=g;continue}let _,m;if(u===1)_=o(Array.from({length:288},(g,S)=>S<144?8:S<256?9:S<280?7:8)),m=o(Array(30).fill(5));else{let g=a(5)+257,S=a(5)+1,T=a(4)+4,y=Array(19).fill(0),b=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];for(let v=0;v<T;v++)y[b[v]]=a(3);let w=o(y),x=[];for(;x.length<g+S;){let v=l(w);if(v<16)x.push(v);else{let C=v===16?x[x.length-1]:0,E=v===16?3+a(2):v===17?3+a(3):11+a(7);for(;E--;)x.push(C)}}_=o(x.slice(0,g)),m=o(x.slice(g))}for(;;){let g=l(_);if(g<256)s[r++]=g;else{if(g===256)break;{let S=c[g-257]+a(h[g-257]),T=l(m),y=f[T]+a(d(T));for(;S--;)s[r]=s[r-y],r++}}}}return s}var j0=()=>new Promise(n=>setTimeout(n));function J0(n,t,e,i,s,r,a){a.fill(0,e*3,(e+i)*3);for(let o=s;o<r;o+=3){let l=t[o]*3,c=t[o+1]*3,h=t[o+2]*3,f=n[l],d=n[l+1],p=n[l+2],u=n[c]-f,_=n[c+1]-d,m=n[c+2]-p,g=n[h]-f,S=n[h+1]-d,T=n[h+2]-p,y=_*T-m*S,b=m*g-u*T,w=u*S-_*g;a[l]+=y,a[l+1]+=b,a[l+2]+=w,a[c]+=y,a[c+1]+=b,a[c+2]+=w,a[h]+=y,a[h+1]+=b,a[h+2]+=w}for(let o=e*3,l=(e+i)*3;o<l;o+=3){let c=Math.hypot(a[o],a[o+1],a[o+2]);c>1e-12?(a[o]/=c,a[o+1]/=c,a[o+2]/=c):(a[o]=a[o+1]=0,a[o+2]=1)}}function Q0(n,t,e,i){let s=e>=0?1:-1,r=-1/(s+e),a=n*t*r;i[0]=1+s*n*n*r,i[1]=s*a,i[2]=-s*n,i[3]=a,i[4]=s+t*t*r,i[5]=-t}var Gh=1/100;async function Ja(n,{plynnie:t=!0}={}){let e={};await Promise.all(Object.keys(n.s).map(async z=>{e[z]=await K0(n.s[z])}));let i=0,s=0;for(let z of n.ob){let j=z.l==null?1:2;i+=z.nv*j,s+=z.nt*j}let r=new Float32Array(i*3),a=new Float32Array(i*3),o=new Uint8Array(i),l=new Uint8Array(i),c=new Uint8Array(i),h=n.wl?new Uint8Array(i*4):null,f=new Uint16Array(i),d=new Uint32Array(s*3),p=[],{sy:u,od:_,pl:m,ph:g,no:S}=e,T=0,y=0,b=0,w=0,x=0,v=0,C=0,E=0,I=0,U=0,D=performance.now(),F=()=>{b||(y=u[T++],b=3);let z=y%5;return y=(y-z)/5,b--,z},O=()=>{let z=0,j=1,pt;do pt=_[w++],z+=(pt&127)*j,j*=128;while(pt&128);return z},Y=Math.max(...n.ob.map(z=>z.nv)),k=Math.max(...n.ob.map(z=>z.nt)),X=new Int32Array(Y*3),B=new Float64Array(6),K=new Int32Array(k*3+9),st=new Int32Array(k*3+9),at=new Int32Array(k*3+9),ft=new Int32Array(k*3+9),V=new Int32Array(k*3+9),ht=new Uint8Array(k*3+9),nt=new Int32Array(k*3+9),ut=[e.a0,e.a1,e.a2,e.w0,e.w1,e.w2,e.w3];for(let z of n.ob){let j=I,pt=U,gt=!!z.w,It=p.length,Rt=0,Ct=0,Ot=0,Pt=0,xe=(wt,L,Xt)=>{let Vt=Rt++,Tt=Vt*3,ot=wt*3,Jt=L*3,Et=Xt*3,Ft=x*3;x++;for(let J=0;J<3;J++){let $=m[Ft+J]|g[Ft+J]<<8,rt=$>>>1^-($&1);X[Tt+J]=rt+(Xt>=0?X[ot+J]+X[Jt+J]-X[Et+J]:wt>=0?X[ot+J]:0)}let R=j+Vt,M=(J,$,rt)=>Xt>=0?J[(j+wt)*$+rt]+J[(j+L)*$+rt]+1>>1:wt>=0?J[(j+wt)*$+rt]:128,G=(J,$,rt)=>{let it=J[$];return rt+(it>>>1^-(it&1))&255};if(o[R]=G(ut[0],C,M(o,1,0)),l[R]=G(ut[1],C,M(l,1,0)),c[R]=G(ut[2],C,M(c,1,0)),C++,gt){for(let J=0;J<4;J++)h[R*4+J]=G(ut[3+J],E,M(h,4,J));E++}return Vt},ne=(wt,L,Xt)=>{d[U++]=j+wt,d[U++]=j+L,d[U++]=j+Xt,Ct++},ve=(wt,L,Xt)=>(K[Ot]=wt,st[Ot]=L,at[Ot]=Xt,ht[Ot]=1,Ot++),he=wt=>{ht[wt]=0,ft[V[wt]]=ft[wt],V[ft[wt]]=V[wt]},Ee=wt=>{let L=V[wt];if(L!==wt&&K[L]===st[wt]&&st[L]===K[wt]){he(L),he(wt);return}L=ft[wt],L!==wt&&K[L]===st[wt]&&st[L]===K[wt]&&(he(L),he(wt))};for(;Ct<z.nt;){let wt=[0,0,0];for(let Tt=0;Tt<3;Tt++){let ot=O();wt[Tt]=ot?Rt-ot:xe(Rt-1,-1,-1)}ne(wt[0],wt[1],wt[2]);let L=ve(wt[0],wt[1],wt[2]),Xt=ve(wt[1],wt[2],wt[0]),Vt=ve(wt[2],wt[0],wt[1]);for(ft[L]=Xt,ft[Xt]=Vt,ft[Vt]=L,V[L]=Vt,V[Xt]=L,V[Vt]=Xt,Pt=0,nt[Pt++]=L,nt[Pt++]=Xt,nt[Pt++]=Vt;Pt;){let Tt=nt[--Pt];if(!ht[Tt])continue;let ot=F(),Jt=K[Tt],Et=st[Tt];if(ot===0){he(Tt);continue}if(ot===2){let $=ft[Tt],rt=st[$];ne(Et,Jt,rt),he($);let it=ve(Jt,rt,Et);ft[it]=ft[Tt],V[it]=V[Tt],ft[V[Tt]]=it,V[ft[Tt]]=it,ft[it]===Tt&&(ft[it]=it),V[it]===Tt&&(V[it]=it),ht[Tt]=0,Ee(it),ht[it]&&(nt[Pt++]=it);continue}if(ot===3){let $=V[Tt],rt=K[$];ne(Et,Jt,rt),he($);let it=ve(rt,Et,Jt);ft[it]=ft[Tt],V[it]=V[Tt],ft[V[Tt]]=it,V[ft[Tt]]=it,ft[it]===Tt&&(ft[it]=it),V[it]===Tt&&(V[it]=it),ht[Tt]=0,Ee(it),ht[it]&&(nt[Pt++]=it);continue}let Ft=ot===1?xe(Jt,Et,at[Tt]):Rt-O();ne(Et,Jt,Ft);let R=ve(Jt,Ft,Et),M=ve(Ft,Et,Jt),G=V[Tt],J=ft[Tt];ft[R]=M,V[M]=R,G===Tt?(ft[M]=R,V[R]=M):(V[R]=G,ft[G]=R,ft[M]=J,V[J]=M),ht[Tt]=0,ot===4&&(Ee(R),ht[M]&&Ee(M)),ht[R]&&(nt[Pt++]=R),ht[M]&&(nt[Pt++]=M)}}for(let wt=0,L=j*3;wt<Rt*3;wt+=3,L+=3)r[L]=z.q[0]+X[wt]*z.q[3],r[L+1]=z.q[1]+X[wt+1]*z.q[3],r[L+2]=z.q[2]+X[wt+2]*z.q[3];J0(r,d,j,Rt,pt,U,a);for(let wt=j*3,L=(j+Rt)*3;wt<L;wt+=3,v+=2){let Xt=S[v],Vt=S[v+1];if(!Xt&&!Vt)continue;let Tt=(Xt>>>1^-(Xt&1))*Gh,ot=(Vt>>>1^-(Vt&1))*Gh,Jt=a[wt],Et=a[wt+1],Ft=a[wt+2],R=Math.sqrt(Math.max(0,1-Tt*Tt-ot*ot));Q0(Jt,Et,Ft,B);let M=B[0]*Tt+B[3]*ot+Jt*R,G=B[1]*Tt+B[4]*ot+Et*R,J=B[2]*Tt+B[5]*ot+Ft*R,$=Math.hypot(M,G,J)||1;a[wt]=M/$,a[wt+1]=G/$,a[wt+2]=J/$}f.fill(It,j,j+Rt),I+=Rt;let He=(wt,L,Xt,Vt)=>{let Tt=[1e9,1e9,1e9],ot=[-1e9,-1e9,-1e9],Jt=0;for(let rt=L*3;rt<(L+Rt)*3;rt+=3)for(let it=0;it<3;it++){let Q=r[rt+it];Q<Tt[it]&&(Tt[it]=Q),Q>ot[it]&&(ot[it]=Q)}let Et=Tt.map((rt,it)=>(rt+ot[it])/2);for(let rt=L*3;rt<(L+Rt)*3;rt+=3)Jt=Math.max(Jt,Math.hypot(r[rt]-Et[0],r[rt+1]-Et[1],r[rt+2]-Et[2]));let{id:Ft,n:R,la:M,g:G,mat:J,gleb:$}=z;p.push({id:Ft,n:R,la:M,g:G,mat:J,gleb:$,str:wt,...z.d,t:[Xt,z.nt*3],w:[L,Rt],b:[...Et,Jt],...Vt?{lustro:!0}:{}})};if(He(z.str||"S",j,pt),z.l!=null){let wt=I-j,L=U;for(let Xt=j*3,Vt=I*3,Tt=I*3;Xt<Tt;Xt+=3,Vt+=3)r[Vt]=z.l-r[Xt],r[Vt+1]=r[Xt+1],r[Vt+2]=r[Xt+2],a[Vt]=-a[Xt],a[Vt+1]=a[Xt+1],a[Vt+2]=a[Xt+2];o.copyWithin(I,j,j+Rt),l.copyWithin(I,j,j+Rt),c.copyWithin(I,j,j+Rt),h&&h.copyWithin(I*4,j*4,(j+Rt)*4),f.fill(It+1,I,I+Rt);for(let Xt=pt;Xt<L;Xt+=3)d[U++]=d[Xt]+wt,d[U++]=d[Xt+2]+wt,d[U++]=d[Xt+1]+wt;I+=Rt,He("P",I-Rt,L,1)}t&&performance.now()-D>9&&(await j0(),D=performance.now())}return{pak:n.pak,n:i,poz:r,nor:a,ao:o,go:l,kr:c,wl:h,nr:f,idx:d,obiekty:p}}function zl(n,t){let e=new n.BufferGeometry,i=t.n,s=new Int16Array(i*4),r=new Uint8Array(i*4),a=new Uint16Array(i*2);for(let c=0;c<i;c++)s[c*4]=t.nor[c*3]*32767,s[c*4+1]=t.nor[c*3+1]*32767,s[c*4+2]=t.nor[c*3+2]*32767,r[c*4]=t.ao[c],r[c*4+1]=t.go[c],r[c*4+2]=t.kr[c],a[c*2]=t.nr[c];e.setAttribute("position",new n.BufferAttribute(t.poz,3)),e.setAttribute("normal",new n.BufferAttribute(s,4,!0)),e.setAttribute("aSw",new n.BufferAttribute(r,4,!0)),e.setAttribute("aNr",new n.BufferAttribute(a,2)),t.wl&&e.setAttribute("aWl",new n.BufferAttribute(t.wl,4,!0)),e.setIndex(new n.BufferAttribute(t.idx,1));let o=[];for(let c of t.obiekty)o[o.length-1]!==c.mat&&(o.push(c.mat),e.addGroup(c.t[0],0,o.length-1)),e.groups[e.groups.length-1].count+=c.t[1];e.userData.maty=o;let l=0;for(let c of t.obiekty)l=Math.max(l,Math.hypot(c.b[0],c.b[1],c.b[2]-780)+c.b[3]);return e.boundingSphere=new n.Sphere(new n.Vector3(0,0,780),l),e}function tg(n,t=64){let e=new Uint8Array(t*t*t*4),i=(u,_,m,g)=>{let S=Math.imul(u,374761393)^Math.imul(_,668265263)^Math.imul(m,873357470)^Math.imul(g,1103515245);return S=Math.imul(S^S>>>13,1274126177),((S^S>>>16)>>>0)/4294967296},s=(u,_)=>{let m=new Float32Array(u*u*u);for(let b=0;b<m.length;b++)m[b]=i(b%u,(b/u|0)%u,b/u/u|0,_);let g=t/u,S=b=>b*b*b*(b*(b*6-15)+10),T=new Float32Array(t*t*t),y=0;for(let b=0;b<t;b++){let w=b/g|0,x=S(b/g-w),v=(w+1)%u;for(let C=0;C<t;C++){let E=C/g|0,I=S(C/g-E),U=(E+1)%u;for(let D=0;D<t;D++){let F=D/g|0,O=S(D/g-F),Y=(F+1)%u,k=(ft,V)=>{let ht=m[F+ft*u+V*u*u];return ht+(m[Y+ft*u+V*u*u]-ht)*O},X=k(E,w),B=k(U,w),K=k(E,v),st=k(U,v),at=X+(B-X)*I;T[y++]=at+(K+(st-K)*I-at)*x}}}return T},r=s(4,1),a=s(8,2),o=s(16,3),l=s(32,4),c=8,h=t/c,f=new Float32Array(c*c*c*3);for(let u=0;u<c*c*c;u++)for(let _=0;_<3;_++)f[u*3+_]=.04+.92*i(u%c,(u/c|0)%c,u/c/c|0,9+_);let d=0;for(let u=0;u<t;u++)for(let _=0;_<t;_++)for(let m=0;m<t;m++,d++){let g=(m+.5)/h,S=(_+.5)/h,T=(u+.5)/h,y=g|0,b=S|0,w=T|0,x=9,v=9;for(let C=-1;C<2;C++)for(let E=-1;E<2;E++)for(let I=-1;I<2;I++){let U=((y+I+c)%c+(b+E+c)%c*c+(w+C+c)%c*c*c)*3,D=y+I+f[U]-g,F=b+E+f[U+1]-S,O=w+C+f[U+2]-T,Y=D*D+F*F+O*O;Y<x?(v=x,x=Y):Y<v&&(v=Y)}e[d*4]=255*(r[d]*.55+a[d]*.3+o[d]*.15),e[d*4+1]=255*(o[d]*.5+l[d]*.5),e[d*4+2]=255*Math.min(1,Math.sqrt(x)),e[d*4+3]=255*Math.min(1,(Math.sqrt(v)-Math.sqrt(x))*1.6)}let p=new n.Data3DTexture(e,t,t,t);return p.format=n.RGBAFormat,p.type=n.UnsignedByteType,p.wrapS=p.wrapT=p.wrapR=n.RepeatWrapping,p.magFilter=n.LinearFilter,p.minFilter=n.LinearMipmapLinearFilter,p.generateMipmaps=!0,p.needsUpdate=!0,p}var Vh={noc:{klucz:[1,.925,.82],sila:1.22,wyp:[.62,.7,.82],silaW:.085,tyl:[1,.7,.48],silaT:.62,niebo:[1,.92,.84],silaN:.34,ziemia:[.55,.3,.2],silaZ:.1,mgla:[.03,.021,.018],skora:[1,.7,.52],skoraSila:1.35},dzien:{klucz:[1,.96,.89],sila:1.02,wyp:[.75,.83,.95],silaW:.17,tyl:[1,.93,.84],silaT:.1,niebo:[1,.985,.96],silaN:.52,ziemia:[.86,.66,.52],silaZ:.2,mgla:[.9,.855,.77],skora:[.72,.43,.3],skoraSila:.8}},Hh=`
uniform vec3 uKlucz, uKluczK, uWyp, uWypK, uTylK, uNiebo, uZiemia;
/* alb \u2013 kolor (liniowy), N, V \u2013 uk\u0142ad kamery, ao/go \u2013 zapisane w wierzcho\u0142kach, r \u2013 szorstko\u015B\u0107 0\u20131, f0 \u2013 si\u0142a odbicia, gleb \u2013 barwa \u015Bwiat\u0142a prze\u015Bwituj\u0105cego przez brzeg cienia */
vec3 oswietl(vec3 alb, vec3 N, vec3 V, float ao, float go, float r, float f0, vec3 pod, float owin){
  float nl = dot(N, uKlucz), nv = clamp(dot(N, V), 0., 1.), d = max((nl + owin) / (1. + owin), 0.), c = mix(1., ao, .62);
  vec3 dyf = uKluczK * d * c + pod * (smoothstep(-owin - .15, .12, nl) * (1. - smoothstep(.02, .55, nl))) * c;
  dyf += uWypK * (dot(N, uWyp) * .5 + .5) * ao + uNiebo * go + uZiemia * ao * ao;
  vec3 H = normalize(uKlucz + V); float nh = max(dot(N, H), 0.), lh = max(dot(uKlucz, H), 0.), a = max(r * r, .02), a2 = a * a, q = nh * nh * (a2 - 1.) + 1.;
  float D = a2 / (q * q), sp = min(D / (lh * lh * (r + .5) * 4.), 14.) * max(nl, 0.) * c;
  float fr = f0 + (1. - f0) * pow(1. - nv, 5.) * (1. - r * .75);
  vec3 R = reflect(-V, N); float okno = smoothstep(.20 - r * .5, .95, dot(R, normalize(uKlucz + vec3(-.35, .1, 0.)))) * (1. - r) + .35 * smoothstep(-.4, 1., R.y);
  vec3 s = uKluczK * (sp * f0 * .32) + (uNiebo * okno) * fr * ao;
  float rim = pow(1. - nv, 3.2) * smoothstep(-.35, .75, N.y * .8 + N.x * .35 + .15); s += uTylK * rim * ao * (.35 + .65 * go);
  return alb * dyf + s;
}`,eg=`
in vec4 aSw; in vec2 aNr;
#ifdef WLOKNA
in vec4 aWl; out vec4 vWl;
#endif
uniform highp sampler2D tStan;
out vec3 vPk, vPs, vN; out vec3 vSw; flat out vec4 vSt; flat out vec4 vKo; out float vGl; flat out vec3 vWi;
void main(){
  int nr = int(aNr.x + .5); vSt = texelFetch(tStan, ivec2(nr, 0), 0); vKo = texelFetch(tStan, ivec2(nr, 1), 0); vGl = vSt.w * 255. / 60.; vec4 wi = texelFetch(tStan, ivec2(nr, 2), 0); vWi = vec3(wi.x * 255., wi.y * 1020., wi.z * 7.);
  vec4 p = modelMatrix * vec4(position, 1.); vPs = p.xyz; p = viewMatrix * p; vPk = p.xyz; vN = normalMatrix * normal; vSw = vec3(aSw.xy, (aSw.z * 255. - 128.) / 124.);
  #ifdef WLOKNA
  vWl = vec4(aWl.x, aWl.yz * 2. - 1., aWl.w);
  #endif
  gl_Position = projectionMatrix * p; if (vSt.x < .004) gl_Position = vec4(3., 3., 3., 1.);
}`,ig=`
precision highp float; precision highp sampler3D;
uniform sampler3D tSzum; uniform float uKrycie; uniform vec3 uMglaK; uniform vec2 uMgla; uniform vec4 uBarwa, uBarwa2;
in vec3 vPk, vPs, vN; in vec3 vSw; flat in vec4 vSt; flat in vec4 vKo; in float vGl; flat in vec3 vWi;
#ifdef WLOKNA
in vec4 vWl;
#endif
layout(location = 0) out vec4 wyjscie;
#define gl_FragColor wyjscie
${Hh}
/*WSTAWKA_FRAG*/
vec4 sz(vec3 p){ return texture(tSzum, p); }
/* g\u0142adkie pr\xF3bkowanie z bliska (bez kratki przy pochylaniu normalnej) */
vec4 szg(vec3 p){ vec3 t = p * 64. + .5, i = floor(t), f = t - i; f = f * f * f * (f * (f * 6. - 15.) + 10.); return texture(tSzum, (i + f - .5) / 64.); }
/* wypuk\u0142o\u015B\u0107 z pola wysoko\u015Bci h (mm) \u2013 pochyla normaln\u0105 bez dodatkowych tekstur */
vec3 relief(vec3 N, float h, float sila){ vec3 dx = dFdx(vPk), dy = dFdy(vPk), a = cross(dy, N), b = cross(N, dx); float w = dot(dx, a); vec3 g = sign(w) * (dFdx(h) * a + dFdy(h) * b); return normalize(abs(w) * N - g * sila); }
void main(){
  float alfa = uKrycie * vSt.x; vec3 V = normalize(-vPk), N = normalize(vN); if (!gl_FrontFacing) N = -N;
  float ao = vSw.x, go = vSw.y, kr = vSw.z, r = .6, f0 = .04, owin = .18, mm = length(fwidth(vPs)) * .6; vec3 alb, pod = vec3(0.), P = vPs; float bl = 1. - smoothstep(.10, .55, mm); /* bl: 1 = z bliska wida\u0107 drobny rysunek */
  /*MATERIAL*/
  vec3 kolor = oswietl(alb, N, V, ao, go, r, f0, pod, owin);
  kolor *= 1. - .72 * vSt.y; kolor = mix(kolor, kolor * 1.25 + vec3(.55, .22, .10) * (.15 + pow(1. - max(dot(N, V), 0.), 2.)), vSt.z);
  if (uMgla.y > 0.) kolor = mix(kolor, uMglaK, smoothstep(uMgla.x, uMgla.x + uMgla.y, -vPk.z) * .55);
  /*WSTAWKA_ALFA*/
  gl_FragColor = vec4(kolor, alfa);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,ng=n=>{let t=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4;return[16,8,0].map(e=>t((n>>e&255)/255))},vt=n=>`vec3(${ng(n).map(t=>t.toFixed(4)).join(",")})`,Dl={kosc:{frag:`
    vec4 a = sz(P * .0085), b = sz(P * .041 + a.r * .15); float por = sz(P * .5).g;
    alb = mix(${vt(15261128)}, ${vt(14403750)}, smoothstep(.34, .70, a.r) * .85); alb = mix(alb, ${vt(15854300)}, smoothstep(.52, .72, b.r) * .30); alb *= .94 + .12 * b.g;
    alb *= 1. + .22 * max(kr, 0.) - .16 * smoothstep(.55, .78, por) * bl; float zag = clamp((1. - ao) * 1.15 - kr * .30, 0., 1.); alb = mix(alb, ${vt(8145448)}, smoothstep(.12, .95, zag) * .88); alb *= mix(1., .78, smoothstep(.1, -.8, kr));
    N = relief(N, szg(P * .8).g * .045 + b.g * .09, bl * .6); r = .50 + .14 * b.r; f0 = .040; pod = ${vt(11027231)} * alb * .42; owin = .14;`},zab:{frag:`alb = mix(${vt(15986401)}, ${vt(14468241)}, smoothstep(.08, .7, 1. - ao)); alb *= 1. + .08 * kr; r = .24; f0 = .06; owin = .28; pod = ${vt(14723192)} * .10;`},chrzastka:{frag:`float a = sz(P * .02).r; alb = mix(${vt(13686223)}, ${vt(14867659)}, a); alb = mix(alb, ${vt(8810588)}, (1. - ao) * .6); r = .38; f0 = .045; owin = .30; pod = ${vt(13216140)} * .08;`},miesien:{wlokna:!0,frag:`
    vec4 w = sz(vec3(vWl.yz * vWi.x * .046, vWl.x * vWi.y * .0022 + vWi.z)), d = sz(vec3(vWl.yz * vWi.x * .15, vWl.x * vWi.y * .005 + vWi.z)); float peczek = smoothstep(.32, .68, w.r), wlo = mix(.5, w.g, 1. - smoothstep(.35, 1.3, mm)), wlo2 = mix(.5, d.g, bl);
    alb = mix(${vt(6957866)}, ${vt(9654345)}, peczek * .55 + .45 * wlo); alb *= .80 + .26 * wlo + .16 * wlo2; alb = mix(alb, ${vt(12488576)}, (1. - smoothstep(.0, .04, abs(w.r - .5))) * .11 * (1. - smoothstep(.5, 1.6, mm)));
    float sc = smoothstep(.30, .70, vWl.w + (wlo - .5) * .40 + (w.r - .5) * .60); vec3 sci = mix(${vt(11313551)}, ${vt(14472389)}, wlo * .6 + .4 * wlo2); alb = mix(alb, sci, sc);
    ao = ao * mix(1., ao, .55); float zag = clamp((1. - ao) * 1.15 - kr * .25, 0., 1.); alb = mix(alb, alb * ${vt(9195592)}, smoothstep(.12, 1., zag)); alb *= 1. + .16 * kr;
    N = relief(N, w.r * .65 + wlo * .14 + wlo2 * .04, .50 * (1. - smoothstep(.5, 1.8, mm)) * (1. - sc * .6)); r = mix(.50, .36, sc); f0 = .042; pod = mix(${vt(11550762)} * .10, ${vt(13212272)} * .10, sc); owin = .15;`},sciegno:{wlokna:!0,frag:`
    vec4 w = sz(vec3(vWl.yz * vWi.x * .046, vWl.x * vWi.y * .0022 + vWi.z)), d = sz(vec3(vWl.yz * vWi.x * .15, vWl.x * vWi.y * .005 + vWi.z)); float wlo = mix(.5, w.g, 1. - smoothstep(.35, 1.4, mm)), wlo2 = mix(.5, d.g, bl);
    alb = mix(${vt(10721930)}, ${vt(14538440)}, w.r * .45 + wlo * .38 + wlo2 * .17); ao *= mix(1., ao, .4); alb = mix(alb, ${vt(8017988)}, clamp((1. - ao) * .7, 0., 1.)); N = relief(N, w.r * .45 + wlo * .16, .4 * (1. - smoothstep(.5, 1.8, mm))); r = .36; f0 = .048; pod = ${vt(13212272)} * .08; owin = .20;`},blona:{przezr:!0,dwustronny:!0,frag:`
    vec4 w = sz(P * vec3(.05, .05, .012)), d = sz(P * vec3(.16, .16, .03)); alb = mix(${vt(14727590)}, ${vt(15983315)}, w.g * .6 + d.g * .4 * bl); r = .32; f0 = .05; owin = .4; alfa *= .50 + .35 * pow(1. - abs(dot(N, V)), 1.5) + .12 * (w.g - .5);`},serce:{wlokna:!0,frag:`
    vec4 a = sz(P * .02), w = szg(vec3(vWl.yz * vWi.x * .050, vWl.x * vWi.y * .0040 + vWi.z)); float wlo = mix(.5, w.g, 1. - smoothstep(.35, 1.2, mm)); alb = mix(${vt(7023144)}, ${vt(9982026)}, w.r * .55 + a.r * .25 + wlo * .20); alb *= .86 + .28 * wlo;
    vec4 g = sz(P * .034 + a.gba * .05); float tl = smoothstep(.34, .70, vWl.w * .95 + (a.r - .5) * .60 + (g.r - .5) * .35 + (1. - ao) * .25 - kr * .20), zr = smoothstep(.0, .5, g.b); vec3 tlu = mix(${vt(14200950)}, ${vt(15718828)}, g.r * .55 + g.g * .45); tlu *= .90 + .12 * zr; alb = mix(alb, tlu, tl * .88);
    alb = mix(alb, alb * ${vt(10115664)}, smoothstep(.2, 1., 1. - ao)); alb *= 1. + .12 * kr; N = relief(N, mix(w.r * .35 + wlo * .10, g.b * .55 + g.r * .5, tl), .50 * (1. - smoothstep(.3, 1.2, mm))); r = mix(.34, .30, tl); f0 = .05; pod = mix(${vt(11546654)} * .09, ${vt(14721104)} * .12, tl); owin = .16;`},krezka:{przezr:!0,dwustronny:!0,frag:`vec4 w = sz(P * .03); alb = mix(${vt(14925734)}, ${vt(15982790)}, w.r); r = .36; f0 = .05; owin = .4; alfa *= .10 + .42 * pow(1. - abs(dot(N, V)), 2.) + .10 * smoothstep(.5, .75, w.r);`},naczynie:{frag:`vec4 a = sz(P * .05); alb = mix(${vt(6184838)}, ${vt(8158112)}, a.r); alb = mix(alb, ${vt(3089208)}, (1. - ao) * .6); N = relief(N, sz(P * .16).g * .12, bl * .5); r = .30; f0 = .05; pod = ${vt(9058912)} * .10; owin = .18;`},zyla:{frag:`vec4 a = sz(P * .05); alb = mix(${vt(4611206)}, ${vt(6717608)}, a.r); alb = mix(alb, ${vt(1844280)}, (1. - ao) * .6); N = relief(N, sz(P * .16).g * .12, bl * .5); r = .30; f0 = .05; pod = ${vt(5913200)} * .08; owin = .18;`},pluco:{frag:`
    vec4 a = sz(P * .012), k = sz(P * .021 + a.rgb * .05), m = sz(P * .062); alb = mix(${vt(12615800)}, ${vt(14528420)}, a.r * .6 + m.b * .55); float ln = (1. - smoothstep(.02, .16, k.a)) * .55 + (1. - smoothstep(.02, .22, m.a)) * .30 * (1. - smoothstep(.6, 2., mm)); alb = mix(alb, ${vt(5124152)}, ln * (.35 + .5 * a.g)); alb = mix(alb, ${vt(7221036)}, smoothstep(.2, 1., 1. - ao) * .8); alb *= 1. + .10 * kr;
    N = relief(N, m.b * .9 + k.b * .8, .35 * (1. - smoothstep(.8, 2.6, mm))); r = .42; f0 = .05; pod = ${vt(13652026)} * .13; owin = .24;`},narzad:{frag:`
    int od = int(vKo.w * 255. + .5); vec3 bz = pow(vKo.rgb, vec3(2.2)); vec4 a = sz(P * .014), b = sz(P * .05); alb = bz * (.82 + .36 * a.r) * (.90 + .20 * b.g); float h = b.r * .5; r = .30 + .10 * a.g; f0 = .055;
    if (od == 1) { float z1 = 1. - smoothstep(.35, 1.1, mm); vec4 k = szg(P * .036 + sz(P * .016 + .3).rgb * .14); float kb = mix(.5, smoothstep(.1, .85, k.b), z1); alb *= .86 + .22 * (1. - kb); h = -kb * .45; r = .36; }                       /* gruczo\u0142: zraziki */
    else if (od == 2) { vec4 k = sz(vec3(P.xy * .035, P.z * .035) + a.rgb * .12); float zy = 1. - smoothstep(.0, .05, abs(k.r - .5)); alb = mix(alb, ${vt(11547948)}, zy * .30 * bl); h += k.g * .3; r = .28; }                /* jelito: naczy\u0144ka */
    else if (od == 3) { vec4 k = sz(P * vec3(.10, .10, .022)); alb *= .86 + .26 * k.g; h = k.g * .5; r = .33; }                                                             /* \u015Bciana mi\u0119\u015Bniowa */
    else if (od == 4) { alb *= .93 + .14 * sz(P * .3).g; r = .38; }
    alb = mix(alb, alb * alb * 1.1 + ${vt(2755594)} * .35, smoothstep(.12, 1., 1. - ao) * .85); alb *= 1. + .14 * kr; N = relief(N, h, .36 * (1. - smoothstep(.25, 1.1, mm))); pod = alb * vec3(.45, .17, .12) * .45; owin = .18;`},mozg:{frag:`
    vec4 a = sz(P * .02), b = sz(P * .07); alb = mix(${vt(13870228)}, ${vt(15124662)}, a.r * .7 + b.g * .3); float br = clamp((1. - ao) * 1.35 - kr * .45, 0., 1.); alb = mix(alb, ${vt(8272436)}, smoothstep(.15, 1., br) * .9); float zy = 1. - smoothstep(.0, .035, abs(sz(P * .045 + 3.).r - .5)); alb = mix(alb, ${vt(10893876)}, zy * .22 * bl); alb *= 1. + .12 * max(kr, 0.);
    N = relief(N, b.g * .22, .4 * bl); r = .26 + .1 * a.g; f0 = .06; pod = ${vt(14703176)} * .12; owin = .22;`},istota:{frag:`vec4 a = sz(P * .03), b = sz(P * .10); alb = mix(${vt(14468786)}, ${vt(15721170)}, a.r * .7 + b.g * .3); alb = mix(alb, ${vt(9329228)}, smoothstep(.1, 1., 1. - ao) * .8); alb *= 1. + .12 * kr; N = relief(N, b.g * .2, .35 * bl); r = .32; f0 = .055; pod = ${vt(14711384)} * .10; owin = .24;`},mozdzek:{frag:`vec4 a = sz(P * .03); vec2 q = vec2(length(vec2(vPs.y + 82., vPs.z - 1482.)), atan(vPs.z - 1482., vPs.y + 82.)); float fo = sin((q.y * 46. + vPs.x * .012 + a.r * 2.2) + q.x * .25), li = smoothstep(-.2, -.95, fo) * (1. - smoothstep(.35, 1.4, mm)); alb = mix(${vt(12947072)}, ${vt(14529442)}, a.r); alb = mix(alb, ${vt(7615534)}, clamp(smoothstep(.12, 1., 1. - ao + max(-kr, 0.) * .5) * .85 + li * .45, 0., 1.)); alb *= 1. + .14 * max(kr, 0.); N = relief(N, fo * .22, .5 * (1. - smoothstep(.35, 1.4, mm))); r = .30; f0 = .055; pod = ${vt(14703176)} * .11; owin = .22;`},oko:{frag:`
    int od = int(vKo.w * 255. + .5); vec3 bz = pow(vKo.rgb, vec3(2.2)); vec4 a = sz(P * .12); alb = bz * (.93 + .14 * a.r); r = .12; f0 = .08; owin = .3; if (od == 1) { alb = mix(alb, ${vt(12076604)}, (1. - smoothstep(0., .03, abs(a.r - .5))) * .22 * bl); } if (od == 2) { alb *= .55 + .9 * sz(P * .45).g; r = .3; }`},rogowka:{przezr:!0,frag:"alb = vec3(.02); r = .06; f0 = .10; owin = .1; alfa *= .10 + .9 * pow(1. - abs(dot(N, V)), 3.) + 1.2 * pow(max(dot(N, normalize(uKlucz + V)), 0.), 180.);"},przepona:{wlokna:!0,dwustronny:!0,frag:`
    vec4 w = sz(vec3(vWl.yz * vWi.x * .05, vWl.x * vWi.y * .0030 + vWi.z)); float wlo = mix(.5, w.g, 1. - smoothstep(.4, 1.6, mm)); vec2 q = (vPs.xy - vec2(0., -112.)) / vec2(74., 40.); float srod = 1. - smoothstep(.55, 1.05, length(q) + (wlo - .5) * .3); srod *= smoothstep(1118., 1150., vPs.z); alb = mix(mix(${vt(7221036)}, ${vt(9851466)}, w.r * .6 + wlo * .4), mix(${vt(11313551)}, ${vt(14472389)}, w.r), srod); ao *= mix(1., ao, .4); alb *= mix(1., .7, smoothstep(.2, 1., 1. - ao)); N = relief(N, w.r * .5, .4 * (1. - smoothstep(.5, 1.8, mm))); r = .44; pod = ${vt(11550762)} * .10; owin = .2;`},ucho:{frag:`vec4 a = sz(P * .03); alb = mix(${vt(13209464)}, ${vt(14528666)}, a.r); alb = mix(alb, ${vt(8010286)}, clamp((1. - ao) * .9, 0., 1.)); r = .48; f0 = .04; pod = ${vt(13649194)} * .20; owin = .3;`},dziaslo:{frag:`vec4 a = sz(P * .08); alb = mix(${vt(12946048)}, ${vt(14528678)}, a.r); alb = mix(alb, ${vt(9062978)}, (1. - ao) * .6); r = .24; f0 = .055; pod = ${vt(13647914)} * .12; owin = .22;`},skora:{przezr:!0,frag:""}};Dl.skora.caly=`
precision highp float; uniform float uKrycie; uniform vec3 uSkora; uniform float uSkoraSila, uJasne;
in vec3 vPk, vPs, vN; in vec3 vSw; flat in vec4 vSt; flat in vec4 vKo; in float vGl; layout(location = 0) out vec4 wyjscie;
#define gl_FragColor wyjscie
${Hh}
/*WSTAWKA_FRAG*/
void main(){
  vec3 V = normalize(-vPk), N = normalize(vN); float nv = abs(dot(N, V)), k = 1. - nv, alfa = uKrycie * vSt.x;
  float brzeg = pow(k, 2.5) , cien = pow(k, 1.25); vec3 H = normalize(uKlucz + V); float bl = pow(max(dot(N, H), 0.), 60.) * .22 + pow(max(dot(N, H), 0.), 9.) * .05;
  float gora = .55 + .45 * N.y; vec3 kolor = uSkora * (brzeg * (.85 + .5 * gora) + cien * .16 * gora + .012) + uKluczK * bl * .35;
  float a = clamp(brzeg * .80 + cien * .20 + bl * .8 + .018, 0., 1.) * uSkoraSila; kolor = mix(kolor / max(brzeg * .80 + cien * .20 + bl * .8 + .018, .02), uSkora * (.35 + .65 * nv), uJasne); alfa *= a;
  /*WSTAWKA_ALFA*/
  gl_FragColor = vec4(kolor, alfa);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;var Ll={watroba:[8276032,0],"pecherzyk-zolciowy":[7306821,0],zoladek:[13208188,3],sledziona:[7620170,0],nerka:[9853520,0],"pecherz-moczowy":[13081222,3],nadnercze:[13673038,1],trzustka:[14530460,1],dwunastnica:[13339252,2],"jelito-czcze":[13866629,2],"jelito-krete":[13671052,2],katnica:[12619386,2],okreznica:[12487800,2],odbytnica:[12354676,3],"wyrostek-robaczkowy":[13340800,2],"wiezadla-macicy":[13803660,3],przelyk:[12615794,3],gruczol:[13803648,1],tarczyca:[12087910,1],"slinianka-przyuszna":[14532526,1],"slinianka-podzuchwowa":[14266518,1],"slinianka-podjezykowa":[14266518,1],grasica:[14201996,1],jezyk:[12607578,4],macica:[13866120,3],"szyjka-macicy":[14264218,3],jajnik:[15259332,1],jajowod:[14391948,0],pochwa:[13667972,3],jadro:[14467240,0],najadrze:[13539972,1],prostata:[12747372,1],"pecherzyk-nasienny":[13672576,1],nasieniowod:[14204836,0],moczowod:[13804686,0],cewka:[13209472,0],pracie:[11832454,3],twardowka:[14538442,1],teczowka:[8018488,2],naczyniowka:[788488,0],soczewka:[1182730,0],"nerw-wzrokowy":[15260084,0],"gruczol-lzowy":[13214356,1],przysadka:[13208184,0],szyszynka:[12091504,0]},sg=n=>Ll[n]||Ll[Object.keys(Ll).find(t=>n.startsWith(t))]||[12619904,0],rg=null;function Gs(n,{motyw:t="noc",wstawki:e={},tekstura:i,przezroczyste:s=!1}={}){let r=l=>new n.Vector3(...l),a={uKlucz:{value:r([-.46,.62,.64]).normalize()},uKluczK:{value:r([1,1,1])},uWyp:{value:r([.85,.05,.5]).normalize()},uWypK:{value:r([0,0,0])},uTylK:{value:r([0,0,0])},uNiebo:{value:r([0,0,0])},uZiemia:{value:r([0,0,0])},uMglaK:{value:r([0,0,0])},uMgla:{value:new n.Vector2(0,0)},uSkora:{value:r([1,.7,.5])},uSkoraSila:{value:1},uJasne:{value:0},tSzum:{value:i||(rg||=tg(n))}},o={wspolne:a,zrobione:new Map,nazwaMotywu:t};return o.motyw=(l,c=l,h=0)=>{let f=Vh[l],d=Vh[c],p=(u,_,m)=>u.value.fromArray(f[_].map((g,S)=>g*(m?f[m]:1)*(1-h)+d[_][S]*(m?d[m]:1)*h));p(a.uKluczK,"klucz","sila"),p(a.uWypK,"wyp","silaW"),p(a.uTylK,"tyl","silaT"),p(a.uNiebo,"niebo","silaN"),p(a.uZiemia,"ziemia","silaZ"),p(a.uMglaK,"mgla"),p(a.uSkora,"skora"),a.uSkoraSila.value=f.skoraSila*(1-h)+d.skoraSila*h,a.uJasne.value=(l==="dzien")*(1-h)+(c==="dzien")*h,o.nazwaMotywu=h<.5?l:c},o.motyw(t),o.material=(l,c)=>{let h=Dl[l]||Dl.narzad,f=!!h.wlokna,d=(h.caly||ig).replace("/*MATERIAL*/",h.frag||"").replace("/*WSTAWKA_FRAG*/",e.frag||"").replace("/*WSTAWKA_ALFA*/",e.alfa||""),p=new n.ShaderMaterial({glslVersion:n.GLSL3,vertexShader:eg,fragmentShader:d.replace(/^\s*precision highp float;/m,""),uniforms:{...a,tStan:{value:c},uKrycie:{value:1},...e.uniformy||{}},defines:f?{WLOKNA:1}:{},transparent:s||!!h.przezr,depthWrite:!s&&!h.przezr,side:h.dwustronny?n.DoubleSide:n.FrontSide});return p.name=l,p.toneMapped=!0,p},o.stan=l=>{if(l._stan)return l._stan;let c=l.obiekty.length,h=new Uint8Array(c*12);l.obiekty.forEach((d,p)=>{h[p*4]=255,h[p*4+3]=d.gleb*60;let u=sg(d.id);h[(2*c+p)*4]=Math.min(255,d.sz||20),h[(2*c+p)*4+1]=Math.min(255,(d.dl||100)/4),h[(2*c+p)*4+2]=p*73&255,h[(c+p)*4]=u[0]>>16,h[(c+p)*4+1]=u[0]>>8&255,h[(c+p)*4+2]=u[0]&255,h[(c+p)*4+3]=u[1]});let f=new n.DataTexture(h,c,3,n.RGBAFormat,n.UnsignedByteType);return f.minFilter=f.magFilter=n.NearestFilter,f.generateMipmaps=!1,f.unpackAlignment=1,f.needsUpdate=!0,l._stan={tekstura:f,dane:h,ustaw(d,{alfa:p,ton:u,blask:_}){p!=null&&(h[d*4]=Math.round(p*255)),u!=null&&(h[d*4+1]=Math.round(u*255)),_!=null&&(h[d*4+2]=Math.round(_*255))},odswiez(){f.needsUpdate=!0}}},o.lista=l=>{let c=o.stan(l).tekstura,h=[];for(let f of l.obiekty)h[h.length-1]!==f.mat&&h.push(f.mat);return h.map(f=>o.material(f,c))},o}var Vs={Mesh:me,BufferGeometry:ye,BufferAttribute:le,Sphere:Qe,Vector3:H,Data3DTexture:Hn,RGBAFormat:ze,UnsignedByteType:Ye,RepeatWrapping:Bn,LinearFilter:be,LinearMipmapLinearFilter:Wi,Vector2:Yt,ShaderMaterial:ai,GLSL3:Be,DoubleSide:De,FrontSide:Le,DataTexture:ri,NearestFilter:re};var qh=".996",Qa=(n,t,e)=>(e=Math.min(1,Math.max(0,(e-n)/(t-n))),e*e*(3-2*e)),ag=[[/serc|przedsion|komory|pien-pluc|nerka/,1],[/^pluc/,.06],[/krezk|wiezadlo-szer|siec/,.035],[/watrob/,.17],[/zolad/,.2],[/jelit/,.1],[/okrezn|tasm|wyrost/,.16],[/grasic/,.1],[/sledz|trzust|dwunast|pecherz|przelyk|odbyt/,.3],[/nadnercz|jadro|najadrz|jajnik|macic|przewod|moczow|nasien|prostat/,.55],[/praci|cewk|pochw|jajowod/,.34]],og=/^(jadro|najadrze|pracie|prostata|pecherzyk-nas|nasieniowod|cewka-moczowa|moszna)/,lg=[[/sledzion|zoladkowe-krot/,/sledz/],[/watrobow/,/watrob/],[/pecherzykow/,/pecherzyk-z/],[/zoladkow/,/zolad/],[/trzustk|zoladkowo-dwun/,/trzust|dwunast/],[/krezkowa-gorna|jelita/,/jelit/],[/okrez|krezkowa-dolna|esicz/,/okrezn/],[/wyrostk/,/wyrost/],[/odbytn/,/odbyt/],[/nadnercz/,/nadnercz/],[/nerkow/,/nerka/],[/jadrow|dzwigacz/,/jadro|najadrz|jajnik/],[/^t-pecherzowa|gg-pecherz|pepkow/,/pecherz-m/],[/nasieniow|macicz/,/nasien|macic|jajowod/],[/pracia|cewk/,/praci|cewk/],[/tarczow/,/tarczyc/],[/przelyk/,/przelyk/],[/oskrzel/,/pluc|oskrz|tchaw/],[/grasic/,/grasic/],[/przepon/,/przepon/],[/^t-jezyk|grzbietowe-jez|gleboka-jez|podjezyk/,/jezyk|podjezyk/],[/krtan/,/krtan/]],cg=n=>{if(n.g==="mozg"||n.g==="oko")return 1;for(let[t,e]of ag)if(t.test(n.id))return e;return .5},Wh=Ya+Za,hg="{float soB=uSkK.y*vSt.x;if(soB>.004){kolor=mix(kolor,oswietl(vec3(.60,.33,.235)*mix(.72,1.,vSw.x),N,V,vSw.x,vSw.y,.52,.035,vec3(.42,.07,.03),.30),min(1.,soB*1.6));alfa=max(alfa*uSkK.x,soB);}else alfa*=uSkK.x;}if(alfa<.004)discard;",ug="alfa=1.;if(!gl_FrontFacing)kolor=alb*vec3(.46,.40,.36);",dg=`if(!gl_FrontFacing&&uSoczM<.001)discard;float soT0=soczewka(vPk);if(vSt.x*soT0<${qh})discard;`,fg=`float soT=soczewka(vPk);if(vSt.x<.99)soT=mix(.40,1.,soT);if(vSt.x*soT>=${qh}||vSt.x<.004)discard;`,Xh=(n,t)=>(n.fragmentShader=n.fragmentShader.replace("void main(){","void main(){"+t),n),pg="float soW=alfa*soT;{float soF=1.-abs(dot(normalize(N),normalize(vPk)));float soG=uSzklo*(.035+.95*soF*soF*soF)*min(1.,alfa*3.);alfa=max(soW,max(soG*(1.-soW),0.));}if(alfa<.012)discard;",to=class{constructor(t,e){this.socz=t,this.pelne=new Ie,this.szklo=new Ie,this.skora=new Ie,this.gleb=new Ie;for(let s of[this.pelne,this.szklo,this.skora,this.gleb])s.matrixWorldAutoUpdate=!1;let i=s=>({uniformy:t.u,frag:Wh,alfa:s});this.M1=Gs(Vs,{motyw:e,wstawki:i(ug)}),this.M2=Gs(Vs,{motyw:e,wstawki:i(pg),przezroczyste:!0,tekstura:this.M1.wspolne&&this.M1.wspolne.tSzum&&this.M1.wspolne.tSzum.value}),this.uSk={value:new Yt(1,0)},this.M3=Gs(Vs,{motyw:e,wstawki:{uniformy:{uSkK:this.uSk},frag:"uniform vec2 uSkK;",alfa:hg},tekstura:this.M1.wspolne&&this.M1.wspolne.tSzum&&this.M1.wspolne.tSzum.value}),this.paczki=[],this.war={skora:1,miesnie:1,kosci:1,narzady:1,zyly:0},this.gl=.75,this.plec="m",this.mSk=1,this.aSk=-1,this.trojkaty=0,this.zenskie=new Set,this.matG=new Ce({glslVersion:Be,uniforms:{...t.u,uAl:{value:null},uZ:{value:new Yt(1,2)}},side:De,vertexShader:"precision highp float;in vec3 position;in float aNr;uniform mat4 viewMatrix,projectionMatrix;uniform highp sampler2D uAl;out vec3 vPk;out float vA;void main(){vec4 c=viewMatrix*vec4(position,1.);vPk=c.xyz;vA=texelFetch(uAl,ivec2(int(aNr+.5),0),0).r;gl_Position=vA<.6?vec4(2.,2.,2.,1.):projectionMatrix*c;}",fragmentShader:`precision highp float;in vec3 vPk;in float vA;out vec4 w;uniform vec2 uZ;${Wh}void main(){if(soczewka(vPk)<.5)discard;float z=clamp((-vPk.z-uZ.x)/(uZ.y-uZ.x),0.,.99999);vec3 e=fract(z*vec3(1.,255.,65025.));e-=e.yzz*vec3(1./255.,1./255.,0.);w=vec4(e,1.);}`})}dodaj(t,e){let i=t.geo=zl(Vs,t);{let g=i.attributes.aSw;if(g){for(let S of t.obiekty)if(S.id==="skora-krocze"&&S.plec==="k")for(let T=S.w[0];T<S.w[0]+S.w[1];T++)g.array[4*T]+=(236-g.array[4*T])*.85,g.array[4*T+1]+=(150-g.array[4*T+1])*.6,g.array[4*T+2]=128}}let s=i.userData.maty,r=new Set(t.obiekty.filter(g=>g.g==="skora").map(g=>g.mat)),a=(g,S,T)=>{let y=new ye;for(let w in g.attributes)y.setAttribute(w,g.attributes[w]);y.setIndex(g.index),y.groups=T,y.boundingSphere=new Qe(new H(0,-90,780),1400);let b=new me(y,S);return b.frustumCulled=!1,b.matrixAutoUpdate=!1,b},o=i.groups.map(g=>({...g})),l=this.M1.lista(t),c=this.M2.lista(t);for(let g of l)Xh(g,dg),g.side=De;for(let g of c)Xh(g,fg),g.transparent=!0,g.depthWrite=!1,g.side=Le;let h={d:t,nazwa:e,wiek:0,s1:this.M1.stan(t),s2:this.M2.stan(t),alfa:new Float32Array(t.obiekty.length).fill(-1),cel:new Float32Array(t.obiekty.length),kula:t.obiekty.map(g=>g.b),mi:t.obiekty.map(g=>s.indexOf(g.mat)),sk:t.obiekty.map(g=>g.g==="skora")};h.siat=a(i,l,[]),this.pelne.add(h.siat);let f=o.filter(g=>r.has(s[g.materialIndex]));if(f.length){let g=this.M3.lista(t);for(let S of f){let T=g[S.materialIndex];T.polygonOffset=!0}this.matSk=f.map(S=>g[S.materialIndex]),this.M3.stan(t),h.s3=this.M3.stan(t),h.sko=a(i,g,f),this.skora.add(h.sko),h.sko0=a(i,g,f),h.sko0.renderOrder=-1,h.sko0.onBeforeRender=(S,T,y,b,w)=>{w.colorWrite=!1,w.depthWrite=!0},h.sko.onBeforeRender=(S,T,y,b,w)=>{w.colorWrite=!0,w.depthWrite=!1,w.depthFunc=Oi},this.skora.add(h.sko0),this.sko0=h.sko0;for(let S of f){let T=g[S.materialIndex];T.transparent=!0,T.depthWrite=!1}}let d=(g,S,T,y,b)=>{b.colorWrite=!1,b.depthWrite=!0},p=(g,S,T,y,b)=>{b.colorWrite=!0,b.depthWrite=!1,b.depthFunc=Oi};h.sz=[0,1,2,3,4].map(g=>{let S=a(i,c,[]);return S.renderOrder=g+1,S.onBeforeRender=g===0||g===2?d:p,this.szklo.add(S),S});let u=h.al=new ri(new Uint8Array(t.obiekty.length),t.obiekty.length,1,Cs);u.needsUpdate=!0;let _=new ye;_.setAttribute("position",i.attributes.position),_.setAttribute("aNr",new le(t.nr,1)),_.setIndex(i.index),_.groups=[];let m=new me(_,[this.matG]);m.frustumCulled=!1,m.matrixAutoUpdate=!1,m.onBeforeRender=()=>{this.matG.uniforms.uAl.value=u,this.matG.uniformsNeedUpdate=!0},this.gleb.add(m),h.sg=m,this.trojkaty+=t.idx.length/3;for(let g of t.obiekty)g.plec==="k"&&this.zenskie.add(g.id);return this.paczki.push(h),t.poz=t.nor=t.ao=null,this.przelicz(),h}waga(t){let e=this.gl,i=this.war,s=1-Qa(.27,.48,e),r=1-Qa(.52,.73,e),a=1-Qa(.77,.98,e),o=this.plec==="k";if(t.plec&&t.plec!==this.plec||o&&t.plec!=="k"&&t.g!=="zenskie"&&(this.zenskie.has(t.id)||og.test(t.id)))return 0;switch(t.g){case"skora":return i.skora;case"miesien":case"sciegno":return(t.gleb>1?r:s)*i.miesnie;case"chrzastka":if(t.gleb<2)return s*i.miesnie;case"kosc":return a*i.kosci;case"oko":return Math.min(1,i.narzady)*a*(this.oczy||i.narzady>1?1:1-Qa(.04,.22,e));case"zyla":return a*(i.zyly||0);case"zenskie":if(this.plec!=="k")return 0;default:{let l=t.kr??(t.kr=cg(t)),c=i.narzady;return l<.5&&this.wazny&&this.wazny.test(t.id)&&(l=.5),a*(c<=1?c*l:l+(Math.min(2,c)-1)*(1-l))}}}narzadDla(t){let e=t&&lg.find(([s])=>s.test(t)),i=e?e[1]:null;i!==(this.wazny||null)&&(this.wazny=i,this.przelicz())}przelicz(){for(let t of this.paczki)t.d.obiekty.forEach((e,i)=>{t.cel[i]=this.waga(e)});this.zmiana=!0}krok(t,e){if(!this.zmiana)return!1;let i=e?1:1-Math.exp(-t/95),s=!1;for(let r of this.paczki){let a=!1;if(r.gotowe)r.wiek+=t;else if(!e){s=!0;continue}for(let o=0;o<r.cel.length;o++){let l=r.alfa[o],c=r.cel[o];l!==c&&(l<0&&(l=0),l+=(c-l)*(r.wiek<900?Math.min(i,t/420):i),Math.abs(c-l)<.004?l=c:s=!0,r.alfa[o]=l,a=!0,r.s1.ustaw(o,{alfa:l}),r.s2.ustaw(o,{alfa:l}),r.s3&&r.s3.ustaw(o,{alfa:l}),r.al.image.data[o]=Math.round(l*255))}a&&(r.s1.odswiez(),r.s2.odswiez(),r.s3&&r.s3.odswiez(),r.al.needsUpdate=!0)}return this.zmiana=s,!0}odsiej(t,e){let i=this.socz.lista,s=[],r=[],a=i.length>40?Math.ceil(i.length/40):1;if(this.socz.sila>.002)for(let h=0;h<i.length;h+=a){let f=i[h];f.sila<.002||(t.rzut(f.x,f.y,f.z,r),s.push([r[0],r[1],f.R+(a>1?f.R*.5:0),r[2]+4]))}let o=new Qe,l=this.socz.sila>.002||this.waga({g:"kosc"})<.996,c=0;for(let h of this.paczki){if(!h.gotowe){h.siat.visible=h.sg.visible=!1;for(let u of h.sz)u.visible=!1;h.sko&&(h.sko.visible=!1);continue}h.sko&&(h.sko.visible=!0);let f=[[],[],[]],d=[],p=0;for(let u=0;u<h.alfa.length;u++){let _=h.alfa[u];if(_<.004||h.sk[u])continue;let m=h.kula[u],g=h.d.obiekty[u];o.center.set(m[0],m[1],m[2]),o.radius=m[3];let S=e.intersectsSphere(o);if(_>=.996&&S&&(l||g.g!=="mozg")){let x=d[d.length-1],v=x?g.t[0]-x.start-x.count:0;x&&v>=0&&v<=p&&x.materialIndex===h.mi[u]?x.count=g.t[0]+g.t[1]-x.start:d.push({start:g.t[0],count:g.t[1],materialIndex:h.mi[u]})}if(!S)continue;let T=_<.996;if(!T&&s.length){t.rzut(m[0],m[1],m[2],r);let x=m[3]*t.f/Math.max(1,r[2]),v=r[2]-m[3];for(let C of s)if(v<C[3]&&Math.hypot(r[0]-C[0],r[1]-C[1])<x+C[2]){T=!0;break}}if(!T)continue;let y=g,b=f[_<.06?2:_<.25?1:0],w=b[b.length-1];w&&w.start+w.count===y.t[0]&&w.materialIndex===h.mi[u]?w.count+=y.t[1]:b.push({start:y.t[0],count:y.t[1],materialIndex:h.mi[u]})}h.siat.geometry.groups=d,h.siat.visible=d.length>0,h.sg.geometry.groups=d.map(u=>({start:u.start,count:u.count,materialIndex:0})),h.sg.visible=d.length>0,h.sz.forEach((u,_)=>{let m=f[_>>1];u.geometry.groups=m,u.visible=m.length>0,c+=m.length})}if(this.jestSzklo=c>0,this.sko0){this.sko0.visible=this.uSk.value.y>.004;let h=t.near,f=t.far,d=-6*h*f/((f-h)*t.D*t.D)*16777216;for(let p of this.matSk)p.polygonOffsetUnits=this.sko0.visible?d:0,p.polygonOffsetFactor=0}}motyw(...t){this.M1.motyw(...t),this.M2.motyw(...t),this.M3.motyw(...t)}zwolnij(){for(let t of[this.pelne,this.szklo,this.skora,this.gleb])t.traverse(e=>{if(e.geometry&&e.geometry.dispose(),e.material)for(let i of[].concat(e.material))i.dispose()});for(let t of this.paczki)t.al.dispose(),t.d.geo.dispose();this.matG.dispose()}};var eo=class{constructor(){this.rt=new Pe(4,4,{minFilter:re,magFilter:re,depthBuffer:!0,generateMipmaps:!1}),this.w=this.h=0,this.nr=0}rozmiar(t,e){let i=Math.min(1,300/Math.max(t,e));this.w=Math.max(8,Math.round(t*i)),this.h=Math.max(8,Math.round(e*i)),this.rt.setSize(this.w,this.h),this.buf=new Uint8Array(this.w*this.h*4),this.jest=!1}async licz(t,e,i,s){let r=++this.nr,a=[Math.max(i.near,i.D-1300),i.D+1300],o=s.u.uSoczE.value.clone();e.matG.uniforms.uZ.value.set(a[0],a[1]),s.u.uSoczE.value.set(this.w,this.h);let l=t.getClearColor(new Qt),c=t.getClearAlpha();t.setRenderTarget(this.rt),t.setClearColor(0,0),t.clear(),t.render(e.gleb,i.kam),t.setRenderTarget(null),t.setClearColor(l,c),s.u.uSoczE.value.copy(o);let h=new Uint8Array(this.buf.length);try{await t.readRenderTargetPixelsAsync(this.rt,0,0,this.w,this.h,h)}catch{return!1}return r!==this.nr?!1:(this.buf=h,this.z=a,this.W=i.W,this.H=i.H,this.jest=!0,!0)}w_(t,e){if(!this.jest)return 1/0;let i=Math.floor(t/this.W*this.w),s=this.h-1-Math.floor(e/this.H*this.h);if(i<0||s<0||i>=this.w||s>=this.h)return 1/0;let r=(s*this.w+i)*4,a=this.buf;return a[r+3]?this.z[0]+(a[r]/255+a[r+1]/65025+a[r+2]/16581375)*(this.z[1]-this.z[0]):1/0}zwolnij(){this.rt.dispose()}};var mg="vec3 sr(vec3 c){return mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));}",io=class{constructor(){this.scena=new Ie,this.scena.matrixWorldAutoUpdate=!1;let t=this.u={uA:{value:new H},uB:{value:new H},uS:{value:new ce(.5,.5,1,1)},uP:{value:new H},uPm:{value:.2},uC:{value:.5},uZ:{value:1},uPc:{value:0}},e=new ye;e.setAttribute("position",new le(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.m1=new Ce({glslVersion:Be,uniforms:t,depthTest:!1,depthWrite:!1,vertexShader:"precision highp float;in vec3 position;out vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`precision highp float;in vec2 v;out vec4 w;uniform vec3 uA,uB;uniform vec4 uS;uniform float uPc;${mg}float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}void main(){vec2 d=(v-uS.xy)*uS.zw;float r=length(d*vec2(1.,.82));float k=exp(-r*r*2.1);vec3 c=mix(uB,uA,k);c*=1.-uPc;w=vec4(sr(c)+(h(gl_FragCoord.xy)-.5)/200.,1.);}`});let i=new me(e,this.m1);i.frustumCulled=!1,i.renderOrder=0;let s=new gn(1700,1700);this.m2=new Ce({glslVersion:Be,uniforms:t,transparent:!0,depthWrite:!1,depthTest:!1,side:De,vertexShader:"precision highp float;in vec3 position;uniform mat4 viewMatrix,projectionMatrix;out vec2 v;void main(){v=position.xy;gl_Position=projectionMatrix*viewMatrix*vec4(position.x,position.y-70.,-80.,1.);}",fragmentShader:"precision highp float;in vec2 v;out vec4 w;uniform vec3 uP;uniform float uPm,uC,uZ,uPc;void main(){float r=length(v);vec2 q=vec2((abs(v.x)-92.)/72.,(v.y+36.)/150.);float ci=uC*(.72*exp(-dot(q,q)*1.35)+.42*exp(-r*r/68000.));float a=atan(v.y,v.x)*57.29578;float px=fwidth(r)+.001;float ob=smoothstep(1.6*px+.8,0.,abs(r-372.))+.5*smoothstep(1.3*px+.5,0.,abs(r-404.));float k=abs(fract(a/10.+.5)-.5)*10.*r/57.3,k9=abs(fract(a/90.+.5)-.5)*90.*r/57.3;float kr=smoothstep(px*1.2+.7,0.,k)*step(380.,r)*step(r,397.)*.75+smoothstep(px*1.4+1.5,0.,k9)*step(380.,r)*step(r,424.);float po=.10*exp(-r*r/210000.);float al=uPm*(ob+kr)+po*uPm*2.;al*=uZ;ci*=uZ;float A=al+ci*(1.-al);w=vec4(uP*al/max(A,1e-4),A*(1.-uPc));}"});let r=this.pod=new me(s,this.m2);r.frustumCulled=!1,r.renderOrder=1;for(let a of[i,r])a.matrixAutoUpdate=!1,this.scena.add(a)}motyw(t,e=t,i=0){let s=(a,o=l=>l)=>{let l=ns(t[a]),c=ns(e[a]);return l.map((h,f)=>o(h+(c[f]-h)*i))},r=a=>t[a]+(e[a]-t[a])*i;this.u.uA.value.set(...s("tloA")),this.u.uB.value.set(...s("tloB")),this.u.uP.value.set(...s("podloga",a=>Math.pow(a,1/2.2))),this.u.uPm.value=r("podlogaMoc")*3.2,this.u.uC.value=r("cien")}ustaw(t){let e=t.m,i=Math.min(1,Math.max(0,(3-e)/1.4));this.u.uZ.value=i*i*(3-2*i),this.pod.visible=i>.01&&t.elw>-8;let s=Math.max(t.W,t.H)/Math.min(t.W,t.H);this.u.uS.value.set(t.cx/t.W,1-t.cy/t.H+.04,t.W>t.H?1.25*s*.72:1.25,t.W>t.H?1.25*.9:1*s*.72)}zwolnij(){this.m1.dispose(),this.m2.dispose(),this.scena.traverse(t=>t.geometry&&t.geometry.dispose())}};var Ve=11,xi=(n,t,e)=>Math.min(e,Math.max(t,n)),Hs=[20,34,54,80,112,150,195,245,300],gg=[0,-15,15,-32,32,-52,52,-76,76,-104,104,-136,136].map(n=>[n,Math.abs(n)*.27]),no=class{constructor(t,e){this.S=e,this.el=document.createElement("div"),this.el.className="a3d-nap",this.pl=document.createElement("canvas"),this.pl.className="a3d-linie",this.c=this.pl.getContext("2d"),t.append(this.pl,this.el),this.m=new Map,this.tryb=!0,this.zak=null,this.t=1e9,this.o=[0,0,0],this.q=[0,0,0,0],this.lista=[],this.pusto=!0}rozmiar(t,e,i){this.mas=null,this.W=t,this.H=e,this.d=Math.min(i,2.5),this.pl.width=Math.round(t*this.d),this.pl.height=Math.round(e*this.d),this.t=1e9}odswiez(){for(let t of this.m.values())t.tekst=null;this.t=1e9}tresc(t){let e=this.S,i=!!(this.zak&&this.zak(t.id,t.str)),s=this.tryb==="numerki",r=i?"?":s?String(e.numer(t.id,t.str)):Nl(e.nazwa(t.id,t.str)),a="a3d-n"+(i?" zak":s?" num":"")+(t.akt?" akt":"")+(t.rodz?" rodz":"")+(t.p>2&&!t.akt?" m2":"")+(t.st<0?" pr":"");if(r!==t.tekst&&(t.e.textContent=r,t.tekst=r,t.w=0),a!==t.kl){let o=t.wid_;t.e.className=a+(o?" w":""),(!t.kl||a.replace(" pr","").replace(" rodz","")!==t.kl.replace(" pr","").replace(" rodz",""))&&(t.w=0),t.kl=a}}mierz(t){if(!t.length)return;for(let i of t)i.e.style.width="";let e=t.map(i=>{let s=document.createRange();return s.selectNodeContents(i.e),[s.getBoundingClientRect().width,i.e.offsetWidth,i.e.offsetHeight,i.e.classList.contains("num")||i.e.classList.contains("zak")?0:parseFloat(getComputedStyle(i.e).paddingLeft)||0]});t.forEach((i,s)=>{let[r,a,o,l]=e[s];i.h=o,i.w=l?Math.min(a,Math.ceil(r+2*l+1)):a,i.w<a&&(i.e.style.width=i.w+"px")})}kandydaci(){let{S:t,o:e,q:i}=this,{A:s,K:r,wz:a}=t,o=this.W,l=this.H,c=r.marC,h=c.lewy+6,f=o-c.prawy-6,d=c.gora+8,p=l-c.dol-8,[u,_]=r.srodekEkranu(),m=new Map,g=Math.hypot(f-h,p-d)/2;for(let y of s.E){let b=y.nr;if(a[b]<.72||t.ukryte(b))continue;let w=t.priorytet(b);if(w<0)continue;let x=y.id+"|"+y.str,v=m.get(x);v||m.set(x,v={kl:x,id:y.id,str:y.str,p:y.p,dl:0,prio:w,pkt:[],st:0}),w>v.prio&&(v.prio=w);let C=xi(Math.round(y.dl*r.skala/34),2,9),E=null;for(let I=0;I<=C;I++){let U=.12+.78*I/C,D=U*y.dl;oi(y,D,i),r.rzut(i[0],i[1],i[2],e);let F=e[0]>h&&e[0]<f&&e[1]>d&&e[1]<p&&e[2]>r.near;E&&(F||E.w)&&(v.dl+=Math.hypot(e[0]-E.x,e[1]-E.y)),E={x:e[0],y:e[1],w:F},F&&v.pkt.push({n:b,s:D,f:U,x:e[0],y:e[1],h:t.zaslon(e,i[3])||this.przykryte(e[0],e[1])})}}let S=[],T=r.m<2.2;for(let y of m.values()){if(!y.pkt.length)continue;let b=this.m.get(y.kl),w=null,x=0;for(let v of y.pkt){v.h||x++;let C=(v.h?26:0)+Math.abs(v.f-.52)*26-xi(Math.abs(v.x-u)*.02,0,12);b&&b.a>.02&&b.n===v.n&&(C+=Math.min(30,Math.abs(b.s-v.s)*r.skala*.1)-16);let E=Math.min(v.x-h,f-v.x,v.y-d,p-v.y);E<40&&(C+=(40-E)*.5),(!w||C<w.c)&&(w={c:C,p:v})}y.k=w.p,y.wid=x/y.pkt.length,!(y.dl<15&&y.prio<400)&&(y.wart=y.prio+Math.min(34,y.dl*.085)+13*(1-Math.min(1,Math.hypot(y.k.x-u,y.k.y-_)/g))-(1-y.wid)*24+(b&&b.cel?15:0),y.prio<400&&y.wid<.12&&(y.wart-=30),S.push(y))}for(let y of S)if(y.str!=="S"&&y.prio<400){let b=m.get(y.id+"|"+(y.str==="L"?"P":"L"));b&&b.k&&b.pkt.length&&(b.wart>y.wart+(y.str==="L"?26:-14)||T&&y.str==="P")&&(y.wart=-1)}return S.filter(y=>y.wart>0).sort((y,b)=>b.wart-y.wart)}maska(){let t=performance.now();if(this.mas&&t-this.tm<500)return;this.tm=t;let e=this.S.el.getBoundingClientRect(),i=this.W<720?17:30,s=Math.ceil(this.W/i),r=Math.ceil(this.H/i),a=new Uint8Array(s*r),o=0;for(let l=0;l<r;l++)for(let c=0;c<s;c++){let h=document.elementFromPoint(e.left+Math.min(this.W-1,(c+.5)*i),e.top+Math.min(this.H-1,(l+.5)*i));h&&!this.S.el.contains(h)&&!h.contains(this.S.el)&&(a[l*s+c]=1,o++)}this.mas={k:i,nx:s,ny:r,M:a,ile:o}}przykryte(t,e){let i=this.mas;return!!(i&&i.ile)&&i.M[Math.floor(e/i.k)*i.nx+Math.floor(t/i.k)]===1}siatka(){let{S:t,o:e}=this,{A:i,K:s,wz:r}=t,a=this.gw=Math.ceil(this.W/Ve)+1,o=this.gh=Math.ceil(this.H/Ve)+1,l=new Float32Array(a*o),c=t.G;for(let p of i.E){let u=p.nr;if(r[u]<.5||t.ukryte(u))continue;let _=t.przyg[u]>.5?.35:1.6,m=Math.max(1,Math.floor(9/(p.dl/p.n*s.skala+.01))),g=0,S=0,T=!1;for(let y=0;y<p.n;y+=m){if(s.rzut(p.P[3*y],p.P[3*y+1],p.P[3*y+2],e),T){let b=Math.hypot(e[0]-g,e[1]-S),w=Math.min(60,Math.ceil(b/9));for(let x=1;x<=w;x++){let v=Math.floor((g+(e[0]-g)*x/w)/Ve),C=Math.floor((S+(e[1]-S)*x/w)/Ve);v>=0&&C>=0&&v<a&&C<o&&(l[C*a+v]=Math.max(l[C*a+v],_))}}g=e[0],S=e[1],T=!0}}let h=c.jest&&s.m<2.4?.85*xi(2.4-s.m,0,1):0;if(h)for(let p=0;p<o;p++)for(let u=0;u<a;u++)c.w_(u*Ve+4,p*Ve+4)<1e8&&(l[p*a+u]+=h);let f=this.mas;if(f&&f.ile)for(let p=0;p<o;p++)for(let u=0;u<a;u++)this.przykryte(u*Ve+Ve/2,p*Ve+Ve/2)&&(l[p*a+u]+=9);let d=new Float32Array((a+1)*(o+1));for(let p=0;p<o;p++){let u=0;for(let _=0;_<a;_++)u+=l[p*a+_],d[(p+1)*(a+1)+_+1]=d[p*(a+1)+_+1]+u}this.sat=d}suma(t,e,i,s){let r=this.gw+1,a=xi(Math.floor(t/Ve),0,this.gw),o=xi(Math.ceil((t+i)/Ve),0,this.gw),l=xi(Math.floor(e/Ve),0,this.gh),c=xi(Math.ceil((e+s)/Ve),0,this.gh),h=this.sat;return h[c*r+o]-h[l*r+o]-h[c*r+a]+h[l*r+a]}uloz(){for(let t of this.kroki());}*kroki(){let{S:t}=this,e=t.K,i=e.marC,s=i.lewy+8,r=this.W-i.prawy-8,a=i.gora+8,o=this.H-i.dol-8,[l]=e.srodekEkranu(),c=Math.max(1,(r-s)*(o-a)),h=this.tryb?this.tryb==="numerki"?Math.round(xi(c/15e3,12,60)):Math.round(xi(c/5e4,7,24)):0,f=.09+.1*xi((e.m-1.2)/1.4,0,1),d=!(t.rozkl&&t.rozkl.cel)&&!t.wejscie&&(this.tryb||t.wyb)?this.kandydaci():[],p=new Set,u=[],_=[];yield,this.siatka(),yield;for(let T of d){let y=this.m.get(T.kl);if(!y){let b=document.createElement("div");b.className="a3d-n",b.dataset.id=T.id,b.dataset.str=T.str,this.el.append(b),y={kl:null,klucz:T.kl,id:T.id,str:T.str,e:b,a:0,cel:0,ox:0,oy:0,cx:0,cy:0,st:0,w:0,h:0,tekst:null},this.m.set(T.kl,y)}T.l=y,y.p=T.p,y.akt=T.prio>=1e3,y.rodz=T.prio>=380&&T.prio<400,(_.length<h*2.4||T.prio>=400)&&(_.push(T),this.tresc(y))}this.mierz(_.map(T=>T.l).filter(T=>!T.w));let m=0,g=0;yield;for(let T of _){if(++g%5===0&&(yield),m>=h&&T.prio<400)break;let y=T.l,b=T.k,w=Math.abs(b.x-l)<34&&y.st?y.st:b.x>=l?1:-1,x=y.w+4,v=y.h,C=null,E=this.tryb==="numerki"||y.e.classList.contains("zak");for(let F of[w,-w])for(let O=0;O<Hs.length+u.length;O++){let Y;if(O<Hs.length)Y=E?Hs[O]*.55:Hs[O];else{let B=u[O-Hs.length];if(B.st!==F||(Y=F>0?B.x-b.x:b.x-(B.x+B.w),Y<16||Y>330))continue}let k=Y*f+(F===w?0:T.str==="S"?14:70),X=F>0?b.x+Y:b.x-Y-x;if(!(X<s||X+x>r))for(let[B,K]of gg){if(C&&k+K-26>=C.c)break;let st=E?B*.8:B,at=b.y+st-v/2;if(at<a||at+v>o)continue;let ft=!1;for(let nt of u)if(X<nt.x+nt.w+7&&X+x+7>nt.x&&at<nt.y+nt.h+2&&at+v+2>nt.y){ft=!0;break}if(ft)continue;let V=k+K+this.suma(X-2,at-1,x+4,v+2)*(Ve*Ve*34/(x*v+400));if(C&&V-26>=C.c)continue;let ht=F>0?X:X+x;for(let nt of u)xg(b.x,b.y,ht,at+v/2,nt.kx,nt.ky,nt.lx,nt.ly)&&(V+=24),nt.kx>X-5&&nt.kx<X+x+5&&nt.ky>at-3&&nt.ky<at+v+3&&(V+=14),nt.st===F&&Math.abs((F>0?X:X+x)-(F>0?nt.x:nt.x+nt.w))<2&&(V-=5);y.cel&&y.st===F&&(V-=Math.max(0,13-Math.hypot(F*Y-y.cx,st-y.cy)*.5)),(!C||V<C.c)&&(C={c:V,st:F,dx:Y,dy:st,x:X,y:at,lx:ht})}}let I=T.prio>=400?1e9:17+T.wart*.42;if(!C||C.c>I)continue;m++,u.push({x:C.x,y:C.y,w:x,h:v,st:C.st,kx:b.x,ky:b.y,lx:C.lx,ly:C.y+v/2}),p.add(y);let U=C.st*C.dx,D=C.dy;if(y.st!==C.st&&y.a>.05&&!t.K.bezRuchu){y.cel=0,y.zmien={st:C.st,nx:U,ny:D,n:b.n,s:b.s};continue}if(y.a<.05&&(y.ox=U,y.oy=D,y.n=b.n,y.s=b.s),y.zmien=null,y.st=C.st,y.cx=U,y.cy=D,y.n!==b.n){if(y.a>.05){y.cel=0,y.zmien={st:C.st,nx:U,ny:D,n:b.n,s:b.s};continue}y.n=b.n,y.s=b.s}y.sc=b.s,y.cel=1,y.wid=T.wid,this.tresc(y)}for(let T of this.m.values())p.has(T)||(T.cel=0,T.zmien=null);let S=[...p].map(T=>T.klucz).sort().join();S!==this.zestaw&&(this.zestaw=S,t.zmianaListy())}klatka(t,e){let{S:i,o:s,q:r,c:a,d:o}=this,l=i.K,c=i.A.E,h=i.mot,f=!1;if(this.t+=t,this.t>(e?this.co||130:20)&&(e||this.trzeba)&&(!this.gen||!e)&&(this.t=0,this.trzeba=e,e||this.maska(),this.gen=this.kroki(),this.cz=0),this.gen){let u=performance.now(),_;do _=this.gen.next();while(!_.done&&(!e||performance.now()-u<2.5));this.cz+=performance.now()-u,_.done?(this.gen=null,this.co=xi(14*this.cz,130,480)):f=!0}a.setTransform(o,0,0,o,0,0),this.pusto||a.clearRect(0,0,this.W,this.H),this.pusto=!0;let d=l.bezRuchu?1:1-Math.exp(-t/85),p=l.bezRuchu?1:1-Math.exp(-t/80);this.lista.length=0,a.lineCap="round";for(let u of this.m.values()){let _=u.cel-u.a;if(Math.abs(_)>.01?(u.a+=_*p,f=!0):u.a=u.cel,u.a<.012&&!u.cel)if(u.a=0,u.zmien){let w=u.zmien;u.zmien=null,Object.assign(u,{st:w.st,ox:w.nx,oy:w.ny,cx:w.nx,cy:w.ny,n:w.n,s:w.s,sc:w.s,cel:1}),this.tresc(u),u.w||this.mierz([u]),f=!0}else{u.wid_&&(u.e.classList.remove("w"),u.e.style.opacity=0,u.wid_=!1);continue}if(u.n==null)continue;let m=c[u.n];u.sc!=null&&Math.abs(u.sc-u.s)>.05&&(u.s+=(u.sc-u.s)*d,f=!0),Math.abs(u.cx-u.ox)+Math.abs(u.cy-u.oy)>.3?(u.ox+=(u.cx-u.ox)*d,u.oy+=(u.cy-u.oy)*d,f=!0):(u.ox=u.cx,u.oy=u.cy),oi(m,u.s,r),l.rzut(r[0],r[1],r[2],s);let g=u.st>0?s[0]+u.ox:s[0]+u.ox-u.w,S=s[1]+u.oy-u.h/2;!e&&!f&&(g=Math.round(g),S=Math.round(S)),u.wid_||(u.e.classList.add("w"),u.wid_=!0),u.e.style.opacity=u.a.toFixed(3),u.e.style.transform=`translate3d(${g.toFixed(1)}px,${S.toFixed(1)}px,0)`;let T=u.st>0?g+3:g+u.w-3,y=S+u.h/2,b=T-u.st*Math.min(9,Math.abs(T-s[0])*.3);this.pusto=!1,a.globalAlpha=u.a,a.beginPath(),a.moveTo(s[0],s[1]),a.lineTo(b,y),a.lineTo(T,y),a.strokeStyle=h.wlosT,a.lineWidth=3,a.stroke(),a.strokeStyle=u.akt?h.zloto:h.wlos,a.lineWidth=u.akt?1.5:1,a.stroke(),a.beginPath(),a.arc(s[0],s[1],u.akt?3.4:2.3,0,7),a.fillStyle=u.akt?h.zloto:h.kropka,a.strokeStyle=h.wlosT,a.lineWidth=1.5,a.stroke(),a.fill(),u.cel&&this.lista.push({id:u.id,str:u.str,x:Math.round(s[0]),y:Math.round(s[1]),nr:this.tryb==="numerki"?i.numer(u.id,u.str):void 0})}return a.globalAlpha=1,f||this.trzeba}zwolnij(){this.el.remove(),this.pl.remove()}},Nl=n=>String(n).replace(/(^|\s)(tt?|gg?|mm?|nn?|r|a|aa|rr)\. /g,"$1$2.\xA0");function xg(n,t,e,i,s,r,a,o){let l=(c,h,f,d,p,u)=>(f-c)*(u-h)-(d-h)*(p-c);return l(n,t,e,i,s,r)*l(n,t,e,i,a,o)<0&&l(s,r,a,o,n,t)*l(s,r,a,o,e,i)<0}function Yh(n,t,e,i,s){let r=i.str==="P"&&(n.poId.get(i.id)||[]).map(_=>n.E[_]).find(_=>_.str==="L"&&_.widok),a=i.widok;if(r&&(!a||a[0]===r.widok[0]&&a[1]===r.widok[1]))return[-r.widok[0],r.widok[1]];if(a)return[a[0],a[1]];let o=e.length,l=[0,0,0];for(let _ of e)for(let m=0;m<3;m++)l[m]+=_[m]/o;let c=null,h=l[2]>1400,f=h?-80:l[2]<800?-55:-90,d=l[0],p=l[1]-f,u=Math.hypot(d,p)||1;for(let _=-180;_<180;_+=15)for(let m of[0,12,-10,28]){let g=_*Math.PI/180,S=m*Math.PI/180,T=[Math.sin(g)*Math.cos(S),-Math.cos(g)*Math.cos(S),Math.sin(S)],y=[Math.cos(g),Math.sin(g),0],b=[-Math.sin(g)*Math.sin(S),Math.cos(g)*Math.sin(S),Math.cos(S)],w=0,x=0,v=0;for(let D of e){let F=D[0]-l[0],O=D[1]-l[1],Y=D[2]-l[2];w+=(F*y[0]+O*y[1])**2,x+=(F*b[0]+O*b[1]+Y*b[2])**2,v+=(F*T[0]+O*T[1]+Y*T[2])**2}let C=Math.sqrt((w+x)/Math.max(1e-6,w+x+v)),E=(T[0]*d+T[1]*p)/u*Math.min(1,u/(h?45:55)),I=_;for(;I-s>180;)I-=360;for(;I-s<-180;)I+=360;let U=C*1.5+E*.85+Math.cos(g)*.42-Math.abs(m)*.006+(_%90===0?.05:0)-Math.abs(I-s)*6e-4;(!c||U>c[0])&&(c=[U,_,m])}return[c[1],c[2]]}var _i=(n,t,e)=>Math.min(e,Math.max(t,n)),Zh=(n,t,e)=>(e=_i((e-n)/(t-n),0,1),e*e*(3-2*e)),wn=16,_g=1250,Ws=class{constructor(t,e,i){this.S=t,this.opc=i||{},this.t=0,this.cel=1,this.wyb=e,this.naj=-1;let s=t.A.E,r=this.X=s[e.gl],a=t.K;this.uklad(r,s,a);let o=this.czesci,l=o.map(E=>_i(Math.ceil((E.b-E.a)/3),14,90)),c=0,h=0;l.forEach(E=>{c+=(wn+1)*E,h+=6*wn*(E-1)});let f=E=>new Float32Array(E*c),d={aS:f(3),aS2:f(3),aR:f(4),aR2:f(3),aK:f(3),aK2:f(3),aT:f(3),aT2:f(3),aO1:f(3),aO2:f(3)},p=new Uint32Array(h),u=0,_=0,m=[0,0,0,0],{R:g,U:S,F:T}=a,y=(E,I,U)=>[E*g[0]+I*g[1]+U*g[2],E*S[0]+I*S[1]+U*S[2],E*T[0]+I*T[1]+U*T[2]];o.forEach((E,I)=>{let U=l[I],D=s[E.n],F=new Float32Array(3*U),O=new Float32Array(3*U),Y=u,k=Kh(E.K,U);for(let nt=0;nt<U;nt++)oi(D,E.a+(E.b-E.a)*nt/(U-1),m),F.set([m[0],m[1],m[2]],3*nt),O.set([k[nt][0],k[nt][1],E.z||0],3*nt);let X=$a(F,U),B=$a(O,U),K=E.b-E.a,st=0,at=0;for(let nt=0;nt<U;nt++){let ut=3*nt,z=y(X.Nn[ut],X.Nn[ut+1],X.Nn[ut+2]);for(let j=0;j<3;j++)st+=z[j]*B.Nn[ut+j],at-=z[j]*B.Bn[ut+j]}let ft=Math.atan2(at,st),V=Math.cos(ft),ht=Math.sin(ft);for(let nt=0;nt<U;nt++){let ut=3*nt,z=nt/(U-1);oi(D,E.a+K*z,m);let j=E.r*(1-(1-E.kon)*z)*(1+(E.lej||0)*Math.exp(-Math.max(0,z*E.dlPx-(E.rod||0))/(E.r*1.1+1)));for(let pt=0;pt<=wn;pt++){let gt=pt/wn*2*Math.PI,It=Math.cos(gt),Rt=Math.sin(gt),Ct=3*u,Ot=4*u;for(let Pt=0;Pt<3;Pt++){let xe=B.Nn[ut+Pt],ne=-B.Bn[ut+Pt],ve=xe*V+ne*ht,he=ne*V-xe*ht;d.aS[Ct+Pt]=F[ut+Pt],d.aS2[Ct+Pt]=O[ut+Pt],d.aK[Ct+Pt]=It*X.Nn[ut+Pt]+Rt*X.Bn[ut+Pt],d.aK2[Ct+Pt]=It*ve+Rt*he,d.aT[Ct+Pt]=X.Tn[ut+Pt],d.aT2[Ct+Pt]=B.Tn[ut+Pt],d.aO1[Ct+Pt]=F[Pt],d.aO2[Ct+Pt]=O[Pt]}d.aR[Ot]=m[3],d.aR[Ot+1]=z*E.dlPx,d.aR[Ot+2]=E.dlPx,d.aR[Ot+3]=I,d.aR2[Ct]=j,d.aR2[Ct+1]=E.zw,d.aR2[Ct+2]=E.kap||0,u++}}for(let nt=0;nt<U-1;nt++)for(let ut=0;ut<wn;ut++){let z=Y+nt*(wn+1)+ut,j=z+wn+1;p[_++]=z,p[_++]=z+1,p[_++]=j,p[_++]=z+1,p[_++]=j+1,p[_++]=j}});let b=this.geo=new ye;for(let E in d)b.setAttribute(E,new le(d[E],E==="aR"?4:3));b.setIndex(new le(p,1));let w=1024;this.st=new Float32Array(2*w*4),this.tex=new ri(this.st,2,w,ze,Oe),this.tex.magFilter=this.tex.minFilter=re,o.forEach((E,I)=>{this.st[8*I]=1,this.st[8*I+1]=E.tlo?.75:0,this.st[8*I+2]=E.pien?.5:0,this.st[8*I+4]=E.imp0,this.st[8*I+5]=E.tlo?-1:E.dlPx}),this.tex.needsUpdate=!0,this.u={uMorf:{value:0},uMr:{value:new H},uMu:{value:new H},uMf:{value:new H},uMc:{value:new H},uMs:{value:1},uDpr:{value:1},uStan:{value:this.tex},uImp:{value:0},uImpM:{value:0}},this.mat=t.rury.material("rury",{MORF:1},this.u);let x=new me(b,this.mat);x.frustumCulled=!1,x.matrixAutoUpdate=!1,this.sc=new Ie,this.sc.matrixWorldAutoUpdate=!1,this.sc.add(x);let v=new ye;v.setAttribute("position",new le(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.uZ={uC:{value:new H},uA:{value:0},uS:{value:new ce}},this.mz=new Ce({glslVersion:Be,uniforms:this.uZ,depthTest:!1,depthWrite:!1,transparent:!0,vertexShader:"precision highp float;in vec3 position;out vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"precision highp float;in vec2 v;out vec4 w;uniform vec3 uC;uniform float uA;uniform vec4 uS;void main(){vec2 d=(v-uS.xy)*uS.zw;w=vec4(uC,uA*(.80+.17*exp(-dot(d,d)*2.2)));}"});let C=new me(v,this.mz);C.frustumCulled=!1,C.matrixAutoUpdate=!1,this.sz=new Ie,this.sz.matrixWorldAutoUpdate=!1,this.sz.add(C),this.g3=v,this.el=document.createElement("div"),this.el.className="a3d-nap a3d-roz",t.el.append(this.el),this.podpisz()}uklad(t,e,i){let s=this.S,[r,a]=i.wolne(),o=r<620,l=[0,0,0],c=[0,0,0,0],h=(z,j)=>(oi(z,j,c),i.rzut(c[0],c[1],c[2],l),[l[0],-l[1]]),f=h(t,0),d=h(t,t.dl),p=this.opc.strony||{},u=this.kier=this.opc.kier?-Math.sign(this.opc.kier):d[1]>f[1]+Math.abs(d[0]-f[0])*.2?1:-1,_=s.wyb.gal.map(z=>e[z]).filter(z=>z.rod===t.nr||s.wyb.nry.includes(z.rod)).sort((z,j)=>z.ul-j.ul),m=z=>z.ul>.955||s.A.D[z.id]&&s.A.D[z.id].u==="dalej"&&z.ul>.8,g=_.filter(m),S=_.filter(z=>!m(z)),T=new Set,y=o?32:40,b=0,w=z=>{if(p[z.id])return p[z.id];let j=e[z.rod],pt=h(j,Math.max(0,z.ul-.06)*j.dl),gt=h(j,Math.min(1,z.ul+.06)*j.dl),It=h(z,0),Rt=h(z,Math.min(z.dl,Math.max(12,z.dl*.35))),Ct=gt[0]-pt[0],Ot=gt[1]-pt[1],Pt=(Rt[0]-It[0])*Ot-(Rt[1]-It[1])*Ct,xe=Math.hypot(Ct,Ot)*Math.hypot(Rt[0]-It[0],Rt[1]-It[1])||1;return Pt/xe*u},x=0,v=S.map(z=>{let j=w(z),pt=!T.has(z.id+z.str);T.add(z.id+z.str);let gt=Math.abs(j)<.16?x>0?-1:1:Math.sign(j);return x+=gt,pt&&b++,{e:z,s:gt,pod:pt}}),C=_i(210+y*Math.max(3,b)*.9,280,a*(g.length?.68:.78)),E=v.map(z=>z.e.ul*C),I=(z,j)=>z.s===j.s?j.pod&&z.pod?y:j.pod?y*.72:13:9;if((()=>{for(let z=0;z<v.length;z++)for(let j=0;j<z;j++)E[z]=Math.max(E[z],E[j]+I(v[j],v[z])*(z-j===1||v[j].s===v[z].s?1:0))})(),v.length&&E[v.length-1]>C*.95){let z=E[v.length-1];if(z<=a*.7)C=z/.93;else{C=Math.max(C,a*.7),E[v.length-1]=C*.95;for(let pt=v.length-2;pt>=0;pt--){let gt=E[pt];for(let It=pt+1;It<v.length;It++)(v[It].s===v[pt].s||It===pt+1)&&(gt=Math.min(gt,E[It]-I(v[pt],v[It])));E[pt]=gt}let j=Math.min(...E);if(j<14)for(let pt=0;pt<E.length;pt++)E[pt]=14+(E[pt]-j)*(C*.95-14)/Math.max(1,C*.95-j)}}let D=_i(5.5+t.r[0]*1.6,7.5,o?12:16),F=D/Math.max(.4,t.r[0]),O=-u*C/2-u*(g.length?22:0),Y=z=>_i(z.r[0]*F,2.1,D*.86),k=Math.max(1,...v.map(z=>z.e.dl)),X=Math.min(o?74:230,r*.19),B=o?34:78,K=this.czesci=[],st=this.nap=[],at=0,ft=v.length+g.length+1;K.push({n:t.nr,a:0,b:t.dl,K:[[0,O],[0,O+u*C*.33],[0,O+u*C*.66],[0,O+u*C]],r:D,kon:_i(t.r[t.n-1]/t.r[0],.55,1),zw:0,pien:!0,kap:g.length?1:0,imp0:0,dlPx:C,z:0}),v.forEach((z,j)=>{let pt=z.e,gt=Y(pt),It=B+(X-B)*Math.sqrt(pt.dl/k),Rt=O+u*E[j],Ct=u*(o?11:20),Ot=z.s,Pt=[[0,Rt-Ct*.4],[Ot*It*.34,Rt-Ct*.1],[Ot*It*.55,Rt+Ct],[Ot*It,Rt+Ct]];K.push({n:pt.nr,a:0,b:pt.dl,K:Pt,r:gt,kon:.5,zw:++at/ft,imp0:E[j],dlPx:It*1.12,z:0,lej:.5,rod:D}),z.pod&&st.push({id:pt.id,str:pt.str,x:Ot*(It+7),y:Rt+Ct,s:Ot,zw:at/ft})});let V=g.length===1?g[0]:g.length===2&&!g.some(z=>(s.A.D[z.id]||{}).u==="dalej")?null:g.slice().sort((z,j)=>((s.A.D[j.id]||{}).u==="dalej")-((s.A.D[z.id]||{}).u==="dalej")||j.r[0]-z.r[0])[0],ht={},nt=0;if(g.forEach(z=>{let j=Math.min(D,Y(z)),pt=O+u*C,gt=z===V,It=gt?0:Math.sign(w(z))||1;V||(It=nt&&!(p[z.id]&&g.length===2&&p[g[0].id]!==p[g[1].id])?-nt:It,nt=It);let Rt=gt?0:ht[It]=(ht[It]||0)+1,Ct=gt?o?54:84:o?50:92,Ot=It*Ct,Pt=u*(gt?Ct:V?(o?14:20)+(Rt-1)*y:Ct*.74),xe=gt?[[0,pt],[0,pt+Pt*.33],[0,pt+Pt*.66],[0,pt+Pt]]:[[0,pt-u*(V?8:2)],[Ot*.1,pt+Pt*.42],[Ot*.66,pt+Pt*(V?1:.6)],[Ot,pt+Pt]],ne=!T.has(z.id+z.str);T.add(z.id+z.str),K.push({n:z.nr,a:0,b:Math.min(z.dl,Math.max(20,t.dl*.5)),K:xe,r:j,kon:.82,zw:++at/ft,imp0:C,dlPx:Ct*1.15,z:0}),ne&&st.push({id:z.id,str:z.str,x:gt?14+j:Ot+It*9,y:pt+Pt*(gt?g.length>2?1:.62:1),s:gt?1:It,zw:at/ft})}),t.rod>=0){let z=e[t.rod],j=Math.min(z.dl*.5,26+t.dl*.1),pt=_i(t.ul*z.dl-j,0,z.dl),gt=_i(t.ul*z.dl+j,0,z.dl),It=_i(z.r[0]*F,D*1.08,D*1.7),Rt=o?62:92;if(gt-pt>2&&!(t.ul>.95&&!s.A.E[t.rod].dz.some(Ot=>Ot!==t.nr&&e[Ot].ul>.95))){let Ot=h(z,gt)[0]-h(z,pt)[0]>=0?1:-1;K.push({n:t.rod,a:pt,b:gt,K:[[-Ot*Rt,O-u*3],[-Ot*Rt*.33,O],[Ot*Rt*.33,O],[Ot*Rt,O-u*3]],r:It,kon:.96,zw:0,tlo:!0,kap:2,imp0:0,dlPx:2*Rt,z:6}),st.push({id:z.id,str:z.str,x:(b&&v[0].s>0?-1:1)*(Rt+8),y:O-u*3,s:b&&v[0].s>0?-1:1,zw:0,rodz:!0})}}st.unshift({id:t.id,str:t.str,x:D+12,y:0,s:1,zw:0,akt:!0,wolne:!0}),this.h=C,this.rX=D,this.zbior=new Set(K.filter(z=>!z.tlo).map(z=>z.n)),this.dalej=Math.max(1,...K.map(z=>z.imp0+z.dlPx));let ut=[];for(let z of[1,-1]){let j=[0,...v.map((pt,gt)=>pt.s===z?E[gt]:null).filter(pt=>pt!=null),C];for(let pt=1;pt<j.length;pt++)ut.push({s:z,d:j[pt]-j[pt-1]+(z>0?3:0),y:(j[pt]+j[pt-1])/2})}ut.sort((z,j)=>j.d-z.d),ut[0]&&(st[0].s=ut[0].s,st[0].x=ut[0].s*(D+12),st[0].y=O+u*ut[0].y,st[0].ciasno=ut[0].d<30)}podpisz(){let t=this.S;this.el.textContent="";for(let e of this.nap){let i=document.createElement("div"),s=t.napisy.zak&&t.napisy.zak(e.id,e.str),r=t.napisy.tryb==="numerki";i.className="a3d-n w"+(e.akt?" akt":"")+(e.rodz?" rodz":"")+(e.s<0?" pr":"")+(s?" zak":r?" num":""),i.dataset.id=e.id,i.dataset.str=e.str,i.textContent=s?"?":r?t.numer(e.id,e.str):Nl(t.nazwa(e.id,e.str)),i.style.opacity=0,this.el.append(i),e.e=i,e.w=0}t.napisy.mierz(this.nap)}ukryte(t){return this.zbior.has(t)}srodek(){let t=this.S.K;return[t.cx,t.cy]}traf(t,e,i){if(this.t<.9)return null;let[s,r]=this.srodek(),a=null;return this.czesci.forEach((o,l)=>{let c=o.L||(o.L=Kh(o.K,24));for(let h of c){let f=Math.hypot(s+h[0]-t,r-h[1]-e)-o.r;f<i&&(!a||f<a.d)&&(a={d:f,k:l,n:o.n})}}),a}najedz(t){t!==this.naj&&(this.naj>=0&&(this.st[8*this.naj+3]=0),this.naj=t,t>=0&&(this.st[8*t+3]=1),this.tex.needsUpdate=!0,this.S.brud=!0,this.S.zadanie())}krok(t){let e=this.S,i=e.bez,s=!1,r=this.cel;if(this.t!==r&&(this.t=i?r:_i(this.t+(r?1:-1)*t/_g,0,1),s=!0,this.t===1&&(this.ti=0)),this.ti!=null&&this.t===1&&!i){this.ti+=t;let a=this.ti/1500,o=Math.floor(a);o<2?(this.u.uImp.value=-30+(a-o)*(this.dalej+260),this.u.uImpM.value=Zh(0,.05,a-o),s=!0):(this.ti=null,this.u.uImpM.value=0,s=!0)}return r===0&&(this.u.uImpM.value=0),this.t===0&&r===0?(e.rozkladKoniec(),!0):s}rysuj(t){let{S:e,u:i}=this,s=e.K,[r,a]=this.srodek(),o=s.skala,l=e.mot,c=this.t,h=c*c*(3-2*c);i.uMorf.value=h,i.uMr.value.set(...s.R),i.uMu.value.set(...s.U),i.uMf.value.set(...s.F),i.uMc.value.set(...s.zEkranu(r,a,s.D)),i.uMs.value=1/o,i.uDpr.value=e.dpr;let f=e.mNazwa==="noc"?l.tloB:l.tloA,d=[1,3,5].map(p=>parseInt(f.slice(p,p+2),16)/255);this.uZ.uC.value.set(...d),this.uZ.uA.value=h,this.uZ.uS.value.set(r/s.W,1-a/s.H,1.6*s.W/Math.max(s.W,s.H),1.6*s.H/Math.max(s.W,s.H)),t.render(this.sz,s.kam),t.clearDepth(),t.render(this.sc,s.kam);for(let p of this.nap){let u=Zh(.8,1,_i(c*1.35-p.zw*.35,0,1)),_=r+p.x-(p.s<0?p.w:0),m=a-p.y-p.h/2;p.e.style.opacity=u.toFixed(3),p.e.style.pointerEvents=u>.5?"auto":"none",p.e.style.transform=`translate3d(${Math.round(_)}px,${Math.round(m+(1-u)*8)}px,0)`}}zwolnij(){this.geo.dispose(),this.g3.dispose(),this.mat.dispose(),this.mz.dispose(),this.tex.dispose(),this.el.remove()}};function Kh([n,t,e,i],s){let a=[],o=[0];for(let h=0;h<=60;h++){let f=h/60,d=1-f,p=[d*d*d,3*d*d*f,3*d*f*f,f*f*f];a.push([0,1].map(u=>n[u]*p[0]+t[u]*p[1]+e[u]*p[2]+i[u]*p[3])),h&&o.push(o[h-1]+Math.hypot(a[h][0]-a[h-1][0],a[h][1]-a[h-1][1]))}let l=[],c=1;for(let h=0;h<s;h++){let f=o[60]*h/(s-1);for(;c<60&&o[c]<f;)c++;let d=(f-o[c-1])/Math.max(1e-6,o[c]-o[c-1]);l.push([a[c-1][0]+(a[c][0]-a[c-1][0])*d,a[c-1][1]+(a[c][1]-a[c-1][1])*d])}return l}var Ze=(n,t,e)=>Math.min(e,Math.max(t,n)),qi=(n,t,e)=>(e=Ze((e-n)/(t-n),0,1),e*e*(3-2*e)),$h={calosc:null,glowa:[[4,-88,1492],32,4,330,400],kg:[[285,-78,1050],14,4,420,860],klatka:[[4,-168,1228],0,3,420,420],brzuch:[[0,-72,1020],0,3,360,380],miednica:[[0,-122,848],0,6,350,300],kd:[[105,-70,395],16,4,380,960]},Ul=async n=>{let t=await fetch(n);if(!t.ok)throw Object.assign(new Error("Nie uda\u0142o si\u0119 wczyta\u0107: "+n),{kod:"dane"});return t.json()},Xs=class{constructor(t,e,i){if(this.el=t,this.o=e,this.na=e.na||{},this.bez=matchMedia("(prefers-reduced-motion: reduce)").matches,t.classList.add("a3d"),!document.getElementById("a3d-css")){let l=document.createElement("style");l.id="a3d-css",l.textContent=Nh,document.head.append(l)}let s;try{s=this.R=new Va({antialias:!0,powerPreference:"high-performance",stencil:!1})}catch(l){throw Object.assign(new Error("Ta przegl\u0105darka nie potrafi pokaza\u0107 modelu 3D (brak WebGL 2)."),{kod:"brak-webgl",powod:l})}s.autoClear=!1,s.toneMapping=Ts,s.info.autoReset=!1,t.prepend(s.domElement),this.A=Dh(i,e.drzewo);let r=this.N=this.A.E.length;this.wz=new Float32Array(r),this.wzC=new Float32Array(r),this.przyg=new Float32Array(r),this.wyr=new Float32Array(r),this.naj=new Float32Array(r),this.zlo=new Float32Array(r),this.rola=new Uint8Array(r),this.zlC=new Uint8Array(r),this.wyrJest=new Uint8Array(r),this.nazwaF=e.nazwa||(l=>this.A.D[l]&&this.A.D[l].n||l),this.numF=e.numer||null,this.numery=new Map,[...this.A.poId.keys()].forEach((l,c)=>this.numery.set(l,c+1)),this.K=new ja(t,{zadanie:()=>this.zadanie(),klik:(l,c,h,f)=>this.klik(l,c,h,f),najazd:(l,c)=>this.najazdNa(l,c),poczatek:()=>{this.oglPocz=!0},punktPod:(l,c)=>this.punktPod(l,c),osObrotu:()=>this.osObrotu()}),this.K.bezRuchu=this.bez,this.socz=new qa;let a=performance.now();this.rury=new Ka(this.A,this.socz),this.czasBud=Math.round(performance.now()-a),this.tlo=new io,this.C=new to(this.socz,e.motyw||"noc"),this.G=new eo,this.napisy=new no(t,this),this.dym=document.createElement("div"),this.dym.className="a3d-dym",t.append(this.dym);let o=l=>{let c=new Ie;return c.matrixWorldAutoUpdate=!1,c.add(l),c};this.sR=o(this.rury.rury),this.sT=o(this.rury.tlum),this.sD=o(this.rury.duch),this.sP=o(this.rury.posw),this.wyb=null,this.rozw=!1,this.pl=e.plec||"m",this.C.plec=this.pl,this.krazki=[],this.diskS=0,this.imp=null,this.brud=!0,this.klatek=0,this.jakosc=0,this.czasy=[],this.fr=new Bi,this.mx=new ge,this.oN=null,this.ost3=[0,0,0],this.ustMotyw(e.motyw||"noc"),this.rozmiar(),this.progi(!0),s.domElement.addEventListener("webglcontextlost",this.fUtr=l=>{l.preventDefault(),this.utr=!0,clearTimeout(this.tUtr),this.tUtr=setTimeout(()=>this.utr&&this.blad(Object.assign(new Error("Karta graficzna przerwa\u0142a rysowanie modelu 3D."),{kod:"utrata"})),2500)}),s.domElement.addEventListener("webglcontextrestored",this.fWr=()=>{this.utr=!1,clearTimeout(this.tUtr),this.rozmiar(),this.rury.wyslij(),this.zadanie()}),typeof ResizeObserver=="function"&&(this.ob=new ResizeObserver(()=>this.rozmiar()),this.ob.observe(t)),this.fWid=()=>{document.hidden||this.zadanie()},document.addEventListener("visibilitychange",this.fWid),e.stan?this.ustaw(e.stan):e.wejscie!==!1&&!this.bez&&(this.wejscie={t:0},this.K.az=-34,this.K.lnS-=.1,this.K.licz()),this.zadanie()}krokWejscia(t){let e=this.wejscie;if(!e)return!1;if(this.wyb||this.K.pal.size)return this.koniecWejscia();e.t||this.K.lec({az:0,el:0,cel:Il.cel,skala:this.K.calosc()},2300),e.t+=t;let i=2300,s=Math.min(1,e.t/i),r=(1-Math.pow(1-s,1.7))*1900;return s>=1?this.koniecWejscia():(this.wejF=r,!0)}koniecWejscia(){return this.wejscie&&(this.wejscie=null,this.wejF=null,this.rosnie=!0,this.napisy.trzeba=!0,this.brud=!0),!0}blad(t){this.na.blad?this.na.blad(t):console.error(t)}nazwa(t,e){return this.nazwaF(t,e)}numer(t,e){return this.numF?this.numF(t,e):this.numery.get(t)}async wczytajCialo(t){if(!t)return;t=t.replace(/\/?$/,"/");let e;try{e=await Ul(t+"spis.json")}catch(r){this.blad(r);return}let i=e.paczki||e,s=(Array.isArray(i)?i:Object.entries(i).map(([r,a])=>({...a,n:r}))).map(r=>typeof r=="string"?{n:r}:r);this.odloz=s.filter(r=>(r.n||r.nazwa)==="zyly").map(r=>({...r,adres:t})),await this.wczytajPaczki(s.filter(r=>(r.n||r.nazwa)!=="zyly"),t)}async wczytajPaczki(t,e){let i=this.C.paczki.length?1:0,s=i;for(let r of t){if(this.koniec)return;let a=r.n||r.nazwa||r.id||r.pak||r.plik;try{let o=await Ul(e+(r.plik||a+".json"));if(this.koniec)return;let l=await Ja(o);if(this.koniec)return;let c=this.C.dodaj(l,a);if(await this.skompiluj(c),this.koniec)return;!i&&this.bez&&this.C.krok(0,!0),i++,this.brud=!0,this.gotGl=!1,this.zadanie(),this.wyb&&this.C.przelicz(),this.na.gotowe&&this.na.gotowe(a,i-s,t.length)}catch(o){this.blad(Object.assign(o,{kod:o.kod||"dane"}))}await new Promise(o=>setTimeout(o,30))}}async skompiluj(t){let{R:e,C:i,K:s}=this;try{e.compileAsync&&await Promise.race([Promise.all([e.compileAsync(i.pelne,s.kam),e.compileAsync(i.szklo,s.kam),e.compileAsync(i.skora,s.kam)]),new Promise(r=>setTimeout(r,4e3))])}catch{}t.gotowe=!0,i.zmiana=!0,this.brud=!0}rozmiar(){if(this.koniec)return;let t=this.el.clientWidth||1,e=this.el.clientHeight||1,i=Math.min(window.devicePixelRatio||1,2);t===this.K.W&&e===this.K.H&&i===this.dprM||(this.dprM=i,this.K.rozmiar(t,e),this.R.setPixelRatio(i),this.R.setSize(t,e,!1),this.dpr=i,this.socz.rozmiar(t,e,i),this.G.rozmiar(t,e),this.napisy.rozmiar(t,e,i),this.napisy.trzeba=!0,this.brud=!0,this.gotGl=!1,this.odnowR(),this.zadanie())}ustDpr(t){Math.abs(t-this.dpr)<.01||(this.dpr=t,this.R.setPixelRatio(t),this.socz.u.uSoczE.value.set(Math.floor(this.K.W*t),Math.floor(this.K.H*t)),this.brud=!0)}ustMotyw(t){let e=this.mNazwa,i=Bs[t]?t:"noc";this.mNazwa=i,this.mot=Bs[i],this.el.classList.toggle("noc",i==="noc"),this.el.classList.toggle("dzien",i==="dzien"),this.mPrz=e&&e!==i&&!this.bez&&this.klatek?{a:e,b:i,t:0}:null,this.barwy(this.mPrz?e:i,i,0),this.napisy.trzeba=!0,this.zadanie()}barwy(t,e,i){let s=Bs[t],r=Bs[e];this.rury.motyw(s,r,i),this.tlo.motyw(s,r,i),this.C.motyw(t,e,i);let a=o=>o==="noc"?.34:.42;this.socz.u.uSzklo.value=a(t)+(a(e)-a(t))*i,this.brud=!0}krokMotywu(t){let e=this.mPrz;return e?(e.t=Math.min(1,e.t+t/420),e.t>=1?(this.mPrz=null,this.barwy(e.b,e.b,0)):this.barwy(e.a,e.b,qi(0,1,e.t)),!0):!1}progi(t){let{E:e,kolej:i}=this.A,s=Math.log(Math.max(.01,this.K.m)),r=this.wyb&&!this.rozw?.95:0;for(let a of i){let o=e[a],l=this.rola[a],c=this.rozw||o.m0<=0||l||this.zlC[a]?1:Ze((s-r-o.l0)*o.lk,0,1);if(o.plec&&o.plec!==this.pl&&(c=0),c>0&&o.rod>=0&&!(o.m0<=0)){let h=this.wz[o.rod];!t&&h<o.ul-.015&&(c=0)}this.wzC[a]=c,t&&(this.wz[a]=c,this.rury.ust(a,0,0,c*c*(3-2*c)))}t&&this.rury.wyslij()}krokStanu(t){let e=this.N,i=this.rury,s=this.rozkl?this.rozkl.zbior:null,r=this.bez,a=r?1:1-Math.exp(-t/135),o=r?1:1-Math.exp(-t/105),l=t/430,c=!!this.wyb,h=this.wejscie?this.wejF||0:null,f=!1;for(let d=0;d<e;d++){let p=this.wzC[d],u=this.wz[d];if(h!=null){let b=this.A.E[d];p=Math.min(p,Ze((h-b.d0)/b.dl,0,1)),u=p,this.wz[d]!==u&&(this.wz[d]=u,i.ust(d,0,0,u),f=!0)}if(u!==p){let b=(p-u)*a;r||(b=Ze(b,-l,l)),u+=b,Math.abs(p-u)<.002&&(u=p),this.wz[d]=u,i.ust(d,0,0,s&&s.has(d)?0:u*u*(3-2*u)),f=!0}let _=this.rola[d],m=Math.fround(c&&_<4&&!this.zlC[d]?_===3?.3:_===2?.12:this.najN===d?.45:1:0),g=Math.fround(_===5?1:_===4?.5:_===2?.22:0),S=this.zlC[d],T=this.najN===d||this.najZ&&this.najZ.has(d)?1:0,y=this.przyg[d];y!==m&&(y+=(m-y)*o,Math.abs(m-y)<.01&&(y=m),this.przyg[d]=y,i.ust(d,0,1,y),f=!0),y=this.wyr[d],y!==g&&(y+=(g-y)*o,Math.abs(g-y)<.01&&(y=g),this.wyr[d]=y,i.ust(d,0,2,y),f=!0),y=this.naj[d],y!==T&&(y+=(T-y)*(r?1:1-Math.exp(-t/60)),Math.abs(T-y)<.01&&(y=T),this.naj[d]=y,i.ust(d,0,3,y),f=!0),y=this.zlo[d],y!==S&&(y+=(S-y)*o,Math.abs(S-y)<.01&&(y=S),this.zlo[d]=y,i.ust(d,1,3,y),f=!0),this.wyrJest[d]=this.wyr[d]>.3||this.naj[d]>.02||this.zlo[d]>.02?1:0}return f&&i.wyslij(),f}krokImpulsu(t){let e=this.imp,i=this.rury.u;if(!e)return i.uImpM.value=0,!1;e.t+=t;let s=e.t/e.T,r=Math.floor(s);return r>=e.razy?(this.imp=null,i.uImpM.value=0,!0):(i.uImp.value=-60+(s-r)*(e.dl+420),i.uImpM.value=qi(0,.06,s-r)*(r===e.razy-1?1-.3*(s-r):1),!0)}ukryte(t){return!!(this.rozkl&&this.rozkl.ukryte(t))}priorytet(t){let e=this.A.E[t],i=this.rola[t];return this.wyb?i===5?1e3:this.zlC[t]||this.najN===t?700:i===4?520-e.ul*20:i===3?390:-1:this.zlC[t]?700:[0,62,46,32,20][e.p]}zaslon(t,e){return this.G.w_(t[0],t[1])<t[2]-e-3.5}krokSoczewki(t){let e=this.K,[i,s]=e.wolne(),r=Math.min(i,s),a=this.bez,o=[],l=!1;{let p=this.C.uSk.value;p.x=1-.86*qi(1.5,4.2,e.m),p.y=.93*(1-qi(.02,.25,this.C.gl))*(1-.25*qi(2,5,e.m))}let c=qi(1.75,3.3,e.m)*(this.wyb?0:1)*(this.ognT?1:0)*(this.C.gl>.97?0:1)*(this.rozkl?0:1),h=c-this.diskS;Math.abs(h)>.002?(this.diskS+=h*(a?1:1-Math.exp(-t/160)),l=!0):this.diskS=c,this.diskS>.01&&o.push({x:e.cel[0],y:e.cel[1],z:e.cel[2],R:r*(.3+.05*qi(3,9,e.m)),zapas:7/Math.max(1,e.m*.35)+1.5,sila:this.diskS});let f=e.skala,d=9+27*f;for(let p of this.krazki){let u=p.cel-p.sila;Math.abs(u)>.003?(p.sila+=a?u:Ze(u*(1-Math.exp(-t/190)),-t/260,t/520),l=!0):p.sila=p.cel;let _=p.sila*p.sila*(3-2*p.sila);for(let m of p.L)o.push({x:m.x,y:m.y,z:m.z,zapas:m.zapas,R:Math.min(m.R0,d)+m.r*1.25*f,sila:_})}return this.krazki=this.krazki.filter(p=>p.cel||p.sila>.004),this.socz.ustaw(o),l}korytarz(){for(let l of this.krazki)l.cel=0;if(!this.wyb)return;let t=[],e=[0,0,0,0],i=this.K,s=this.A.E,r=Math.max(.2,this.skalaCel||i.skala),a=(l,c,h,f)=>{let d=s[l],p=Math.max(3,(h-c)/60,f/3/r);for(let u=c;u<=h+.01;u+=p)oi(d,u,e),t.push({x:e[0],y:e[1],z:e[2],R0:f,r:e[3],zapas:e[3]+1.6})},o=Ze(Math.min(...i.wolne())*.085,30,74);for(let l of this.wyb.nry)a(l,0,s[l].dl,o);for(let l of this.wyb.gal)a(l,0,Math.min(s[l].dl,Math.max(30,s[l].dl*.55)),o*.62);for(;t.length>190;)for(let l=t.length-1;l>0;l-=2)t.splice(l,1);this.krazki.push({sila:0,cel:1,L:t})}traf(t,e,i,s){let r=this.K,a=this.A.E,o=this.oT||(this.oT=[0,0,0]),l=null,c=-1e9;for(let h of a){let f=h.nr,d=this.wz[f];if(d<.25||this.ukryte(f))continue;r.rzut(h.b[0],h.b[1],h.b[2],o);let p=r.f/Math.max(1,o[2]);if(o[2]<r.near||Math.hypot(o[0]-t,o[1]-e)>h.b[3]*p*1.05+i+6)continue;let u=0,_=0,m=0,g=1e9,S=0,T=0,y=0,b=h.dl*d;for(let C=0;C<h.n&&!(h.s[C]>b&&C);C++){if(r.rzut(h.P[3*C],h.P[3*C+1],h.P[3*C+2],o),C){let E=o[0]-u,I=o[1]-_,U=E*E+I*I,D=U>1e-6?Ze(((t-u)*E+(e-_)*I)/U,0,1):0,F=Math.hypot(u+E*D-t,_+I*D-e),O=m+(o[2]-m)*D,Y=Math.max(1.2,h.r[C]*r.f/Math.max(1,O));F-Y<g&&(g=F-Y,S=h.s[C-1]+(h.s[C]-h.s[C-1])*D,T=O,y=h.r[C])}u=o[0],_=o[1],m=o[2]}if(g>i)continue;let w=Math.max(0,g),x=this.zaslon([t,e,T],y),v=-w*1.6-(x?7:0)-T*.02*(s||1)-(this.wyb&&this.przyg[f]>.6?6:0)+(h.rs<1.2?1.2:0);v>c&&(c=v,l={n:f,s:S,d:w,z:T,zasl:x})}return l}punktPod(t,e){let i=this.K,s=this.traf(t,e,26);if(this.ognT=!!s,s)return i.zEkranu(t,e,s.z);let r=this.gotGl?this.G.w_(t,e):1/0;return isFinite(r)||(r=i.D),i.m<1.6&&(r=i.D+(r-i.D)*qi(1,1.6,i.m)),i.zEkranu(t,e,r)}osObrotu(){let t=this.K,e=[0,-92,t.cel[2]];if(t.m<1.35)return e;let[i,s]=t.srodekEkranu(),r=null,a=[0,0,0];if(this.wyb){let l=this.wyb.srodek;t.rzut(l[0],l[1],l[2],a),a[0]>0&&a[0]<t.W&&a[1]>0&&a[1]<t.H&&(r=l.slice())}if(!r){let l=this.traf(i,s,Math.min(...t.wolne())*.13);this.ognT=!!l,l&&(oi(this.A.E[l.n],l.s,this.q4||(this.q4=[0,0,0,0])),r=this.q4.slice(0,3))}if(!r){let l=this.gotGl?this.G.w_(i,s):1/0;r=isFinite(l)?t.zEkranu(i,s,l+12):t.cel.slice()}let o=qi(1.35,2.2,t.m);return r.map((l,c)=>e[c]+(l-e[c])*o)}klik(t,e,i,s){let r=s&&s.closest&&s.closest(".a3d-n"),a=null,o=null,l=null;if(r)a=r.dataset.id,o=r.dataset.str;else if(l=this.rozkl?this.rozkl.traf(t[0],t[1],e==="touch"?18:8):this.traf(t[0],t[1],e==="touch"?22:8),l){let c=this.A.E[l.n];a=c.id,o=c.str}if(clearTimeout(this.tKlik),i){let c=this.punktPod(t[0],t[1]);this.K.lec({cel:c,skala:Math.min(Math.exp(this.K.granice()[1]),this.K.skala*2.4)},620);return}if(!a&&this.rozkl&&this.rozkl.cel){this.rozklad(null);return}if(a){if(this.na.wybor&&this.na.wybor(a,o,r?"podpis":"cialo")===!1)return;this.wybierz(a,{str:o})}else this.tKlik=setTimeout(()=>{this.koniec||this.na.wybor&&this.na.wybor(null,null,"tlo")===!1||this.wybierz(null)},330)}najazdNa(t,e){if(!t){this.ustNaj(-1),this.rozkl&&this.rozkl.najedz(-1);return}if(this.K.wRuchu())return;if(this.rozkl){let r=this.rozkl.traf(t[0],t[1],7);this.rozkl.najedz(r?r.k:-1),this.ustNaj(r?r.n:-1,null);return}let i=e&&e.target&&e.target.closest&&e.target.closest(".a3d-n"),s=-1;if(i){let r=is(this.A,i.dataset.id,i.dataset.str,this.pl);s=r.nry.length?r.nry[0]:-1}else{let r=this.traf(t[0],t[1],7);s=r?r.n:-1}this.ustNaj(s,i?null:t)}ustNaj(t,e){if(t!==this.najN){this.najN=t;let i=t>=0?this.A.E[t]:null;this.najZ=i?new Set(is(this.A,i.id,i.str,this.pl).nry):null,this.el.classList.toggle("nad",t>=0);let s=i?i.id+"|"+i.str:"";s!==this.najK&&(this.najK=s,this.na.najazd&&this.na.najazd(i?i.id:null,i?i.str:null)),this.zadanie()}if(t>=0&&e){let i=this.A.E[t],s=this.napisy.m.get(i.id+"|"+i.str),r=this.napisy.zak&&this.napisy.zak(i.id,i.str);if(s&&s.cel&&this.napisy.tryb===!0)this.dym.classList.remove("w");else{this.dym.textContent=r?"?":this.nazwa(i.id,i.str),this.dym.classList.add("w");let a=this.dym.offsetWidth;this.dym.style.transform=`translate(${Ze(e[0]+14,4,this.K.W-a-6)}px,${Ze(e[1]-34,4,this.K.H-34)}px)`}}else this.dym.classList.remove("w")}wybierz(t,{str:e,lot:i=!0}={}){if(clearTimeout(this.tKlik),t==null)return this.wyb&&(this.rozkl&&this.rozklad(null),this.wyb=null,this.oczy(null),this.rola.fill(0),this.imp=null,this.drogaZero(),this.korytarz(),this.napisy.trzeba=!0,this.zadanie()),!0;let s=is(this.A,t,e,this.pl);if(!s.nry.length)return!1;if(this.wyb&&this.wyb.id===t&&this.wyb.str===s.str)return this.zadanie(),!0;this.rozkl&&this.rozklad(null);let r=this.A.E,a=new Set(s.nry),o=[];for(let _ of s.nry)for(let m of r[_].dz)!a.has(m)&&(!r[m].plec||r[m].plec===this.pl)&&o.push(m);let l=o.slice();for(let _=0;_<o.length&&o.length<900;_++)for(let m of r[o[_]].dz)r[m].id===r[o[_]].id&&r[m].p<=3&&!a.has(m)&&(!r[m].plec||r[m].plec===this.pl)&&o.push(m);this.oczy(t),this.rola.fill(0);let c=s.nry.reduce((_,m)=>r[m].cz<r[_].cz?m:_,s.nry[0]),h=zh(this.A,c);for(let _ of h)this.rola[_.nr]=2;r[c].rod>=0&&(this.rola[r[c].rod]=3);for(let _ of o)this.rola[_]=4;for(let _ of s.nry)this.rola[_]=5;let f=[0,0,0,0];oi(r[c],r[c].dl*.45,f),this.wyb={id:t,str:s.str,nry:s.nry,gal:o,gl:c,droga:h,srodek:f.slice(0,3)},this.drogaZero();let d=0;for(let _ of h)this.rury.ust(_.nr,1,0,_.od),this.rury.ust(_.nr,1,1,_.do),d=_.od+_.do;let p=h[h.length-1].od;for(let _ of s.nry)_!==c&&(this.rury.ust(_,1,0,p),this.rury.ust(_,1,1,r[_].dl));let u=d;for(let _ of o)this.rury.ust(_,1,0,r[_].d0),this.rury.ust(_,1,1,r[_].dl),u=Math.max(u,r[_].d0+Math.min(r[_].dl,150));return this.rury.wyslij(),this.imp=this.bez?null:{t:i?-350:0,T:Ze(900+u*1.15,1300,2600),razy:3,dl:u},this.skalaCel=null,i&&this.lotDo(s.nry,l,h),this.korytarz(),this.napisy.trzeba=!0,this.zadanie(),!0}oczy(t){let e=!1;for(let i=t,s=0;i&&s<20;s++){if(i==="t-oczna"){e=!0;break}i=this.A.D[i]&&this.A.D[i].od}this.C.narzadDla(t),e!==!!this.C.oczy&&(this.C.oczy=e,this.C.przelicz(),this.gotGl=!1)}drogaZero(){for(let t=0;t<this.N;t++)this.rury.ust(t,1,1,-1);this.rury.wyslij()}lotDo(t,e,i,s){let r=this.A.E,a=this.K,[o,l]=a.wolne(),c=[],h=[0,0,0,0],f=(k,X,B,K)=>{let st=r[k],at=Math.max(2,Math.min(24,Math.ceil((B-X)/8)));for(let ft=0;ft<=at;ft++)oi(st,X+(B-X)*ft/at,h),c.push([h[0],h[1],h[2],K])},d=0;for(let k of t)f(k,0,r[k].dl,1),d=Math.max(d,r[k].dl);for(let k of e)f(k,0,Math.min(r[k].dl,Math.max(18,d*.3)),.7);let p=r[t[0]],[u,_]=Yh(this.A,t,c,p,a.az),m=u*Math.PI/180,g=_*Math.PI/180,S=[Math.cos(m),Math.sin(m),0],T=[-Math.sin(m)*Math.sin(g),Math.cos(m)*Math.sin(g),Math.cos(g)],y=[-Math.sin(m)*Math.cos(g),Math.cos(m)*Math.cos(g),-Math.sin(g)],b=(k,X)=>k[0]*X[0]+k[1]*X[1]+k[2]*X[2],w=1e9,x=-1e9,v=1e9,C=-1e9,E=0;for(let k of c){let X=b(k,S),B=b(k,T);w=Math.min(w,X),x=Math.max(x,X),v=Math.min(v,B),C=Math.max(C,B),E+=b(k,y)/c.length}let I=(w+x)/2,U=(v+C)/2,D=[0,1,2].map(k=>S[k]*I+T[k]*U+y[k]*E),F=a.calosc(),O=Math.max(...t.map(k=>r[k].r[0])),Y=Ze(Math.min(o*.6/Math.max(14,x-w),l*.66/Math.max(14,C-v),44/O,Math.min(o,l)/(62+1.15*Math.max(x-w,C-v))),F*1.02,Math.min(F*34,26));return this.skalaCel=Y,a.lec({az:u,el:_,cel:D,skala:Y},s)}lec(t,{czas:e,str:i}={}){if(this.koniecWejscia(),this.ognT=["klatka","brzuch","miednica"].includes(t),t==="calosc"||t==null)return this.K.lec({az:Math.abs(((this.K.az+180)%360+360)%360-180)<60?0:this.K.az,el:0,cel:Il.cel,skala:this.K.calosc()},e);let s=typeof t=="string"&&$h[t];if(s){let[a,o]=this.K.wolne(),l=Math.min(a*.86/s[3],o*.88/s[4]);return this.K.lec({cel:s[0],az:s[1],el:s[2],skala:Math.max(l,this.K.calosc())},e)}let r=[].concat(t).flatMap(a=>is(this.A,a,i,this.pl).nry);return r.length?this.lotDo(r,[],null,e):Promise.resolve(!1)}widok(t,{czas:e}={}){this.koniecWejscia();let i={przod:[0,0],tyl:[180,0],lewy:[90,0],prawy:[-90,0],gora:[null,80],dol:[null,-70]}[t];if(i)return this.K.lec({az:i[0]==null?this.K.az:i[0],el:i[1]},e??700)}obroc(t,e=0){this.koniecWejscia();let i=this.K,s=i.lot?i.lot.b:{az:i.az,el:i.elw,cel:i.cel,w:1/i.skala};return i.lec({az:s.az+t,el:Ze(s.el+e,-88,88),cel:s.cel.slice(),skala:1/s.w},420)}przybliz(t){this.koniecWejscia();let e=this.K,i=e.lot?e.lot.b:{az:e.az,el:e.elw,cel:e.cel,w:1/e.skala},[s,r]=e.granice();return e.lec({az:i.az,el:i.el,cel:i.cel.slice(),skala:Ze(t/i.w,Math.max(Math.exp(s),e.calosc()),Math.exp(r))},380)}warstwy(t){if(t){if(t.zyly>0&&this.odloz&&this.odloz.length){let e=this.odloz;this.odloz=null,this.wczytajPaczki(e,e[0].adres)}Object.assign(this.C.war,t),this.C.przelicz(),this.gotGl=!1,this.zadanie()}return{...this.C.war}}glebokosc(t){return t!=null&&(this.C.gl=Ze(t,0,1),this.C.przelicz(),this.gotGl=!1,this.zadanie()),this.C.gl}podswietl(t,{str:e}={}){this.zlC.fill(0);for(let i of t||[])for(let s of is(this.A,i,e||this.wyb&&this.wyb.str,this.pl).nry)this.zlC[s]=1;this.rosnie=!0,this.napisy.trzeba=!0,this.zadanie()}podpisy(t=!0){this.napisy.tryb=t,this.napisy.odswiez(),this.napisy.trzeba=!0,this.zadanie()}zakryj(t){this.napisy.zak=t||null,this.napisy.odswiez(),this.napisy.trzeba=!0,this.zadanie()}rozwin(t=!0){this.rozw=!!t,this.zadanie()}plec(t){return t&&(this.pl=t,this.C.plec=t,this.C.przelicz(),this.gotGl=!1,this.napisy.trzeba=!0,this.zadanie()),this.pl}motyw(t){return t&&t!==this.mNazwa&&this.ustMotyw(t),this.mNazwa}margines(t){this.K.margines(t),this.napisy.trzeba=!0,this.odnowR(),this.zadanie()}widoczne(){return this.napisy.lista.map(t=>({...t}))}zmianaListy(){this.listaZm=!0}kam(){let t=this.K;return{az:+(((t.az+180)%360+360)%360-180).toFixed(2),el:+t.elw.toFixed(2),skala:+t.skala.toFixed(4),powiekszenie:+t.m.toFixed(3),srodek:t.cel.map(e=>+e.toFixed(1)),w_ruchu:t.wRuchu()}}stan(){return{kamera:this.kam(),wybor:this.wyb?{id:this.wyb.id,str:this.wyb.str}:null,warstwy:{...this.C.war},glebokosc:this.C.gl,plec:this.pl,motyw:this.mNazwa,rozklad:!!(this.rozkl&&this.rozkl.cel),rozwin:this.rozw,podpisy:this.napisy.tryb,...this.kam()}}ustaw(t){if(!t)return;this.koniecWejscia(),t.motyw&&this.motyw(t.motyw),t.plec&&this.plec(t.plec),t.warstwy&&this.warstwy(t.warstwy),t.glebokosc!=null&&this.glebokosc(t.glebokosc),t.rozwin!=null&&this.rozwin(t.rozwin),t.podpisy!=null&&this.podpisy(t.podpisy),t.wybor!==void 0&&this.wybierz(t.wybor&&t.wybor.id,{str:t.wybor&&t.wybor.str,lot:!1});let e=t.kamera;e&&this.K.lec({az:e.az,el:e.el,cel:e.srodek,skala:Ze((e.powiekszenie||1)*this.K.calosc(),...this.K.granice().map(Math.exp))},0),this.zadanie()}rozklad(t,e){if(t==null||t===!1)return this.rozkl&&this.rozkl.cel&&(this.rozkl.cel=0,this.rozkl.najedz(-1),this.wyb&&this.korytarz(),this.zglosR(!1),this.zadanie()),!0;if(typeof t=="string"&&!(this.wyb&&this.wyb.id===t)&&!this.wybierz(t)||!this.wyb)return!1;if(this.rozkl){if(this.rozkl.wyb===this.wyb)return this.rozkl.cel=1,this.zglosR(!0),this.zadanie(),!0;this.rozkladKoniec()}this.opcR=e,this.rozkl=new Ws(this,this.wyb,e);for(let i of this.rozkl.zbior)this.rury.ust(i,0,0,0);this.rury.wyslij();for(let i of this.krazki)i.cel=0;return this.imp=null,this.napisy.trzeba=!0,this.brud=!0,this.zglosR(!0),this.zadanie(),!0}zglosR(t){this.na.rozklad&&this.na.rozklad(t)}odnowR(){let t=this.rozkl;if(!t||!t.cel||t.wyb!==this.wyb)return;let e=t.t;t.zwolnij(),this.rozkl=new Ws(this,this.wyb,this.opcR),this.rozkl.t=e;for(let i of this.rozkl.zbior)this.rury.ust(i,0,0,0);this.rury.wyslij(),this.brud=!0}rozkladKoniec(){let t=this.rozkl;if(this.rozkl=null,!!t){for(let e of t.zbior){let i=this.wz[e];this.rury.ust(e,0,0,i*i*(3-2*i))}this.rury.wyslij(),t.zwolnij(),this.napisy.trzeba=!0,this.brud=!0,this.zadanie()}}zadanie(){this.praca=!0,!(this.raf||this.koniec||this.utr)&&(this.raf=requestAnimationFrame(t=>this.klatka(t)))}klatka(t){if(this.raf=0,this.koniec||this.utr)return;let e=this.oN==null,i=e?16:Math.max(1,t-this.oN);this.oN=t;let s=Math.min(i,500),r=this.K;this.praca=!1;let a=this.krokWejscia(s)|this.krokMotywu(s),o=r.krok(s)|(r.pal.size&&r.gestem?1:0),l=r.m;(l!==this.mOst||this.rozw!==this.rwO||this.wyb!==this.wyO||this.pl!==this.plO||this.rosnie)&&(this.mOst=l,this.rwO=this.rozw,this.wyO=this.wyb,this.plO=this.pl,this.progi());let c=this.krokStanu(s);this.rosnie=c;let h=this.C.krok(s,this.bez),f=this.krokSoczewki(s),d=this.krokImpulsu(s),p=this.rozkl?this.rozkl.krok(s):!1,u=!!(o||c||h||f||d||p||a);(u||this.brud)&&(u&&e&&this.dprR&&this.ustDpr(Math.min(this.dprM,this.dprR)),u&&!e&&this.pomiar(i),this.rysuj()),(o||c||h||f)&&(this.gotGl=!1);let _=this.napisy.klatka(s,!!(o||c));this.listaZm&&(this.listaZm=!1,this.na.widoczne&&this.na.widoczne(this.widoczne())),this.na.kamera&&(o||!this.kamD)&&(this.kamD=!o,this.na.kamera(this.kam())),r.gestem=!1,u||_||this.praca?this.zadanie():this.cisza()}cisza(){this.na.kamera&&!this.kamD&&(this.kamD=!0,this.na.kamera(this.kam())),this.dpr!==this.dprM&&(this.ustDpr(this.dprM),this.rysuj()),this.czasy.length=0,this.oN=null,!this.gotGl&&!this.glT&&(this.glT=setTimeout(async()=>{if(this.glT=0,this.koniec||this.utr||this.raf)return;let t=await this.G.licz(this.R,this.C,this.K,this.socz);this.koniec||!t||this.raf||(this.gotGl=!0,this.napisy.trzeba=!0,this.napisy.t=1e9,this.zadanie())},40))}pomiar(t){let e=this.czasy;if(e.push(t),e.length<9)return;e.sort((s,r)=>s-r);let i=e[4];e.length=0,i>26&&this.dpr>.62?(this.dprR=Math.max(.6,this.dpr*(i>55?.62:.82)),this.ustDpr(this.dprR)):i<13&&this.dprR&&this.dprR<this.dprM&&(this.dprR=Math.min(this.dprM,this.dprR*1.12))}rysuj(){let{R:t,K:e,rury:i,C:s,socz:r}=this,a=i.u,o=this.dpr,l=e.W;this.brud=!1,this.klatek++,t.info.reset(),a.uPx.value=e.f*o,a.uGrub.value=(l<720?.95:1.1)*o,a.uObrys.value=(l<720?.85:.9)*o,i.matP.uniforms.uNad.value=11*o,a.uEkr.value.set(l*o,e.H*o),this.fr.setFromProjectionMatrix(this.mx.multiplyMatrices(e.kam.projectionMatrix,e.kam.matrixWorldInverse)),i.odsiej(this.fr,this.wz,this.wyrJest,this.przyg,e.skala*o*1.25),r.rysuj(t,e),s.odsiej(e,this.fr),this.tlo.ustaw(e),t.clear(),t.render(this.tlo.scena,e.kam),t.render(s.pelne,e.kam),t.render(this.sD,e.kam),i.posw.visible&&t.render(this.sP,e.kam),t.render(this.sR,e.kam),i.tlum.visible&&t.render(this.sT,e.kam),s.jestSzklo&&t.render(s.szklo,e.kam),t.render(s.skora,e.kam),this.rozkl&&this.rozkl.rysuj(t)}diag(){return{klatki:this.klatek,trojkaty:this.R.info.render.triangles,wywolania:this.R.info.render.calls,dpr:this.dpr,egz:this.N,rury:this.rury.nt,pierscieni:this.rury.pier,budowa_ms:this.czasBud,wierzch:this.rury.nv,cialo:this.C.trojkaty,praca:!!(this.raf||this.glT||this.laduje),wyrosle:this.wz.reduce((t,e)=>t+(e>.5),0)}}zamknij(){if(this.koniec)return;this.koniec=!0,cancelAnimationFrame(this.raf),this.rozkl&&(this.rozkl.zwolnij(),this.rozkl=null),clearTimeout(this.glT),clearTimeout(this.tKlik),clearTimeout(this.tUtr),this.ob&&this.ob.disconnect(),document.removeEventListener("visibilitychange",this.fWid);let t=this.R.domElement;t.removeEventListener("webglcontextlost",this.fUtr),t.removeEventListener("webglcontextrestored",this.fWr),this.K.zwolnij(),this.rury.zwolnij(),this.socz.zwolnij(),this.C.zwolnij(),this.G.zwolnij(),this.tlo.zwolnij(),this.napisy.zwolnij(),this.dym.remove(),this.R.dispose(),this.R.forceContextLoss(),t.remove(),this.el.classList.remove("a3d","noc","dzien","nad","ciag")}};Xs.prototype.le\u0107=Xs.prototype.lec;async function yg(n,t={}){let e=t.na||{};try{let i=typeof t.dane=="string"?await Ul(t.dane):t.dane;if(!i||!Array.isArray(i.e))throw Object.assign(new Error("Brak danych t\u0119tnic."),{kod:"dane"});let s=new Xs(n,t,i);return s.laduje=!!t.cialo,s.wczytajCialo(t.cialo).finally(()=>{s.laduje=!1}),s}catch(i){throw e.blad&&e.blad(i),i}}return ou(vg);})();
